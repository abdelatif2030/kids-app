(()=>{var Uc=["blue","red","yellow","green","purple"];function Rh(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function Lc(s,t=!1){let e={n:s,name:"",time:45,holes:[],clusters:[],walls:[],bumpers:[],belts:[],ramps:[],gates:[],start:{x:30,y:78,a:-Math.PI/2}},n=(a,o,c,l,u=5.2)=>e.holes.push({c:a,x:o,y:c,r:u,target:l}),i=(a,o,c,l)=>e.clusters.push({c:a,x:o,y:c,count:l}),r=(a,o,c,l,u=null)=>e.walls.push({x1:a,y1:o,x2:c,y2:l,move:u});switch(s){case 1:e.name="firstPush",e.time=50,n(0,40,8,30),i(0,27,50,30);break;case 2:e.name="twoColors",e.time=70,n(0,18,8,30),n(1,44,9,30),i(0,17,55,30),i(1,43,52,30),r(30,6,30,40);break;case 3:e.name="doubleUp",e.time=70,n(2,16,8,36),n(0,44,8,36),i(2,17,66,18),i(0,43,66,18),e.gates.push({id:1,x1:8,y1:44,x2:26,y2:44,mul:2},{id:2,x1:34,y1:44,x2:52,y2:44,mul:2}),r(30,40,30,56);break;case 4:e.name="movingWalls",e.time=75,n(0,14,8,24),n(1,46,8,24),i(0,17,66,24),i(1,43,66,24),r(8,36,24,36,{ax:14,ay:0,per:5,ph:0}),r(36,28,52,28,{ax:-14,ay:0,per:5,ph:1.5});break;case 5:e.name="bumpIt",e.time=75,n(0,30,8,28),n(2,12,9,20),i(0,30,66,28),i(2,46,62,20),e.bumpers.push({x:22,y:38,r:3.2},{x:38,y:38,r:3.2},{x:30,y:26,r:3.2});break;case 6:e.name="beltUp",e.time=80,n(1,44,8,26),n(0,16,8,26),i(1,20,66,26),i(0,42,66,26),e.belts.push({x:6,y:34,w:24,h:6,dx:1,dy:0,speed:9},{x:30,y:24,w:24,h:6,dx:-1,dy:0,speed:9});break;case 7:e.name="rampUp",e.time=80,n(2,46,8,26),n(0,14,8,26),i(2,18,68,26),i(0,42,68,26),e.ramps.push({x:8,y:36,w:14,h:12,dx:0,dy:-1,boost:28},{x:38,y:36,w:14,h:12,dx:0,dy:-1,boost:28}),r(30,34,30,58);break;case 8:e.name="tripleTrouble",e.time=85,n(0,14,8,36),n(1,46,8,36),i(0,17,66,12),i(1,43,66,12),e.gates.push({id:1,x1:6,y1:46,x2:26,y2:46,mul:3},{id:2,x1:34,y1:46,x2:54,y2:46,mul:3}),e.bumpers.push({x:30,y:30,r:3.4}),r(30,40,30,60);break;case 9:e.name="mixMaster",e.time=95,n(0,12,8,24),n(1,30,7,24),n(2,48,8,24),i(0,16,66,24),i(1,30,70,24),i(2,44,66,24),e.bumpers.push({x:20,y:34,r:3},{x:40,y:34,r:3}),r(10,24,22,24,{ax:12,ay:0,per:6,ph:0}),r(38,24,50,24,{ax:-12,ay:0,per:6,ph:2});break;default:e.name="marbleMaster",e.time=100,n(0,12,8,30),n(1,30,7,30),n(2,48,8,30),i(0,16,62,10),i(1,30,70,30),i(2,44,62,10),e.gates.push({id:1,x1:6,y1:52,x2:24,y2:52,mul:3},{id:2,x1:36,y1:52,x2:54,y2:52,mul:3}),e.bumpers.push({x:30,y:36,r:3.2}),e.belts.push({x:6,y:26,w:18,h:5,dx:1,dy:0,speed:8},{x:36,y:26,w:18,h:5,dx:-1,dy:0,speed:8}),e.ramps.push({x:24,y:30,w:12,h:10,dx:0,dy:-1,boost:24});break}for(let a of e.holes){let o=Math.min(...e.holes.filter(u=>u!==a).map(u=>Math.abs(u.x-a.x)),40),c=Math.max(6,Math.min(12,o/2-1.2)),l=u=>Math.max(3,Math.min(57,u));e.walls.push({x1:a.x-(a.r+.6),y1:a.y+.5,x2:l(a.x-(a.r+.6)-c),y2:a.y+c+3,move:null,funnel:!0}),e.walls.push({x1:a.x+(a.r+.6),y1:a.y+.5,x2:l(a.x+(a.r+.6)+c),y2:a.y+c+3,move:null,funnel:!0})}if(e.time=Math.round(e.time*1.25),t){e.time=Math.round(e.time*1.3);for(let a of e.holes)a.target=Math.max(8,Math.round(a.target*.75))}return e}var qn=(s,t,e)=>Math.max(t,Math.min(e,s)),Ts=class{constructor(t,e=1,n=!1){this.n=t,this.easy=n,this.def=Lc(t,n),this.r=Rh(e*7919+t*104729),this.t=0,this.timeLeft=this.def.time,this.state="play",this.marbles=[],this.counts=this.def.holes.map(()=>0),this.done=this.def.holes.map(()=>!1),this.holes=this.def.holes,this.walls=this.def.walls.map(i=>({...i,ax1:i.x1,ay1:i.y1,ax2:i.x2,ay2:i.y2})),this.dz={x:this.def.start.x,y:this.def.start.y,a:this.def.start.a,vx:0,vy:0,speed:0},this.id=0,this._spawnClusters(),this.total0=this.marbles.length}_spawnClusters(){for(let t of this.def.clusters){let e=Math.ceil(Math.sqrt(t.count)),n=0;for(let i=0;i<e&&n<t.count;i++)for(let r=0;r<e&&n<t.count;r++,n++)this.marbles.push({id:++this.id,c:t.c,x:t.x+(r-(e-1)/2)*1.2*2.02+i%2*1.2*.9,y:t.y+(i-(e-1)/2)*1.2*1.8,vx:0,vy:0,gates:null,py:0})}for(let t of this.marbles)t.py=t.y}_seg(t){if(!t.move)return t;let e=Math.sin((this.t+t.move.ph)/t.move.per*Math.PI*2),n=t.move.ax*e,i=t.move.ay*e;return{x1:t.x1+n,y1:t.y1+i,x2:t.x2+n,y2:t.y2+i,vx:t.move.ax*Math.cos((this.t+t.move.ph)/t.move.per*Math.PI*2)*Math.PI*2/t.move.per,vy:0}}get needed(){return this.holes.map((t,e)=>Math.max(0,t.target-this.counts[e]))}get stars(){let t=this.timeLeft/this.def.time;return t>=.5?3:t>=.25?2:1}get starsLive(){let t=this.timeLeft/this.def.time;return t>=.5?3:t>=.25?2:1}step(t,e={}){let n=[];if(this.state!=="play")return n;let i=Math.max(1,Math.ceil(t/(1/90))),r=t/i;for(let a=0;a<i;a++)this._sub(r,e,n);return this.t+=t,this.timeLeft-=t,this.state==="play"&&(this.counts.every((a,o)=>a>=this.holes[o].target)?(this.state="won",n.push({type:"won",stars:this.stars})):this.timeLeft<=0&&(this.timeLeft=0,this.state="lost",n.push({type:"lost"}))),n}_sub(t,e,n){let i=this.dz,r=e.sx||0,a=e.sy||0,o=Math.min(1,Math.hypot(r,a));if(o>.08){let p=Math.atan2(a,r)-i.a;for(;p>Math.PI;)p-=2*Math.PI;for(;p<-Math.PI;)p+=2*Math.PI;let m=7*t;i.a+=Math.max(-m,Math.min(m,p));let A=Math.max(0,Math.cos(p));i.speed+=(22*o*(.25+.75*A)-i.speed)*Math.min(1,t*8)}else i.speed+=(0-i.speed)*Math.min(1,t*10);i.vx=Math.cos(i.a)*i.speed,i.vy=Math.sin(i.a)*i.speed;let c=i.x,l=i.y;i.x+=i.vx*t,i.y+=i.vy*t,i.x=qn(i.x,3.4,60-3.4),i.y=qn(i.y,3.4,90-3.4);let u=this._dzCircles();for(let h of u){for(let p of this.walls){let m=this._seg(p);this._pushCircleFromSeg(i,h,m,1.1)}for(let p of this.def.bumpers){let m=h.x-p.x,A=h.y-p.y,g=Math.hypot(m,A),f=h.r+p.r;g<f&&g>1e-6&&(i.x+=m/g*(f-g),i.y+=A/g*(f-g))}}i.x=qn(i.x,3.4,60-3.4),i.y=qn(i.y,3.4,90-3.4),Math.hypot(i.x-c,i.y-l)>1e-6&&(i.vx=(i.x-c)/t,i.vy=(i.y-l)/t);let d=this.marbles;for(let h of d){h.py=h.y,h.px=h.x;for(let A of this.def.belts)if(h.x>A.x&&h.x<A.x+A.w&&h.y>A.y&&h.y<A.y+A.h){h.vx+=A.dx*A.speed*t*4,h.vy+=A.dy*A.speed*t*4;let g=Math.hypot(h.vx,h.vy),f=A.speed*1.4;g>f&&(h.vx*=f/g,h.vy*=f/g)}for(let A of this.def.ramps)h.x>A.x&&h.x<A.x+A.w&&h.y>A.y&&h.y<A.y+A.h&&(h.vx+=A.dx*A.boost*t*3,h.vy+=A.dy*A.boost*t*3);let p=Math.exp(-2.6*t);h.vx*=p,h.vy*=p;let m=Math.hypot(h.vx,h.vy);m>34&&(h.vx*=34/m,h.vy*=34/m),h.x+=h.vx*t,h.y+=h.vy*t}this._bulldozerPush(d,i,n),this._marblesCollide(d);for(let h of d){h.x<1.2&&(h.x=1.2,h.vx=Math.abs(h.vx)*.55),h.x>60-1.2&&(h.x=60-1.2,h.vx=-Math.abs(h.vx)*.55),h.y<1.2&&(h.y=1.2,h.vy=Math.abs(h.vy)*.55),h.y>90-1.2&&(h.y=90-1.2,h.vy=-Math.abs(h.vy)*.55);for(let p of this.walls){let m=this._seg(p);this._marbleVsSeg(h,m)}for(let p of this.def.bumpers){let m=h.x-p.x,A=h.y-p.y,g=Math.hypot(m,A),f=1.2+p.r;if(g<f&&g>1e-6){let _=m/g,v=A/g;h.x=p.x+_*f,h.y=p.y+v*f;let x=h.vx*_+h.vy*v;x<0?(h.vx-=(1+1.25)*x*_,h.vy-=(1+1.25)*x*v,n.push({type:"bump",x:h.x,y:h.y})):(h.vx+=_*6,h.vy+=v*6)}}for(let p=0;p<this.holes.length;p++){let m=this.holes[p],A=h.x-m.x,g=h.y-m.y,f=Math.hypot(A,g);if(h.c===m.c){if(f<m.r*2.8&&f>1e-6){let _=55*(1-f/(m.r*2.8));h.vx-=A/f*_*t,h.vy-=g/f*_*t}if(f<m.r*.85){h.dead=!0,this.counts[p]++,n.push({type:"score",c:h.c,i:p,x:m.x,y:m.y}),this.counts[p]>=m.target&&!this.done[p]&&(this.done[p]=!0,n.push({type:"done",c:h.c,i:p}));break}}else if(f<m.r+1.2*.5&&f>1e-6){let _=A/f,v=g/f;h.x=m.x+_*(m.r+1.2*.5),h.y=m.y+v*(m.r+1.2*.5);let x=h.vx*_+h.vy*v;x<0&&(h.vx-=1.6*x*_,h.vy-=1.6*x*v)}}}for(let h of d)if(!h.dead){for(let p of this.def.gates)if(!(h.gates&&h.gates.has(p.id))&&Ph(h.px,h.py,h.x,h.y,p.x1,p.y1,p.x2,p.y2)&&d.length<320){(h.gates=h.gates||new Set).add(p.id);for(let m=1;m<p.mul;m++){let A=this.r()*Math.PI*2;this.marbles.push({id:++this.id,c:h.c,x:h.x+Math.cos(A)*1.2*.7,y:h.y+Math.sin(A)*1.2*.7-.5,vx:h.vx+Math.cos(A)*4,vy:h.vy+Math.sin(A)*4-2,gates:new Set([p.id]),py:h.y,px:h.x})}n.push({type:"gate",x:h.x,y:h.y,mul:p.mul,c:h.c})}}this.marbles=this.marbles.filter(h=>!h.dead)}_dzCircles(){let t=this.dz,e=Math.cos(t.a),n=Math.sin(t.a);return[{x:t.x+e*2.6-n*2.4,y:t.y+n*2.6+e*2.4,r:1.1},{x:t.x+e*2.6+n*2.4,y:t.y+n*2.6-e*2.4,r:1.1},{x:t.x,y:t.y,r:2.2},{x:t.x-e*1.6,y:t.y-n*1.6,r:1.9}]}_pushCircleFromSeg(t,e,n,i){let{px:r,py:a,d:o}=Pc(e.x,e.y,n.x1,n.y1,n.x2,n.y2),c=e.r+i;if(o<c&&o>1e-6){let l=(e.x-r)/o,u=(e.y-a)/o;t.x+=l*(c-o),t.y+=u*(c-o),e.x+=l*(c-o),e.y+=u*(c-o)}}_marbleVsSeg(t,e){let{px:n,py:i,d:r}=Pc(t.x,t.y,e.x1,e.y1,e.x2,e.y2),a=1.2+.45;if(r<a&&r>1e-6){let o=(t.x-n)/r,c=(t.y-i)/r;t.x=n+o*a,t.y=i+c*a;let l=t.vx-(e.vx||0),u=t.vy-(e.vy||0),d=l*o+u*c;d<0&&(t.vx-=(1+.6)*d*o,t.vy-=(1+.6)*d*c)}}_bulldozerPush(t,e,n){let i=Math.cos(e.a),r=Math.sin(e.a),a=[{fx:2.9,hw:.55,hh:3.6,oy:0},{fx:4.3,hw:1.5,hh:.55,oy:-3.7},{fx:4.3,hw:1.5,hh:.55,oy:3.7},{fx:0,hw:2,hh:1.9,oy:0}];for(let o of t)for(let c of a){let l=o.x-e.x,u=o.y-e.y,d=l*i+u*r-c.fx,h=-l*r+u*i-c.oy,p=qn(d,-c.hw,c.hw),m=qn(h,-c.hh,c.hh),A=d-p,g=h-m,f=Math.hypot(A,g);if(f<1.2){let _,v;f<1e-6?(_=d>=0?1:-1,v=0,f=0):(_=A/f,v=g/f);let x=_*i-v*r,U=_*r+v*i,E=1.2-f;o.x+=x*E,o.y+=U*E;let w=o.vx*x+o.vy*U,V=e.vx*x+e.vy*U;if(w<V){let M=V-w;o.vx+=x*M,o.vy+=U*M}e.speed>4&&n.push({type:"push"})}}}_marblesCollide(t){let n=new Map;for(let i=0;i<t.length;i++){let r=`${Math.floor(t[i].x/2.4)},${Math.floor(t[i].y/2.4)}`;(n.get(r)||n.set(r,[]).get(r)).push(i)}for(let i=0;i<t.length;i++){let r=t[i],a=Math.floor(r.x/2.4),o=Math.floor(r.y/2.4);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let u=n.get(`${a+c},${o+l}`);if(u)for(let d of u){if(d<=i)continue;let h=t[d],p=h.x-r.x,m=h.y-r.y,A=p*p+m*m,g=1.2*2;if(A<g*g&&A>1e-8){let f=Math.sqrt(A),_=p/f,v=m/f,x=(g-f)/2;r.x-=_*x,r.y-=v*x,h.x+=_*x,h.y+=v*x;let U=(h.vx-r.vx)*_+(h.vy-r.vy)*v;if(U<0){let E=-1*U/2;r.vx-=E*_,r.vy-=E*v,h.vx+=E*_,h.vy+=E*v}}}}}}};function Pc(s,t,e,n,i,r){let a=i-e,o=r-n,c=a*a+o*o,l=c?qn(((s-e)*a+(t-n)*o)/c,0,1):0,u=e+a*l,d=n+o*l;return{px:u,py:d,d:Math.hypot(s-u,t-d)}}function Ph(s,t,e,n,i,r,a,o){let c=e-s,l=n-t,u=a-i,d=o-r,h=c*d-l*u;if(Math.abs(h)<1e-9)return!1;let p=((i-s)*d-(r-t)*u)/h,m=((i-s)*l-(r-t)*c)/h;return p>=0&&p<=1&&m>=0&&m<=1}function Dc(s){let t=s&&typeof s=="object"?s:{},e={};for(let n=1;n<=10;n++){let i=t.stars&&Number(t.stars[n]);i>=1&&i<=3&&(e[n]=Math.floor(i))}return{unlocked:Math.max(1,Math.min(10,Math.floor(Number(t.unlocked))||1)),stars:e,muted:!!t.muted}}function Nc(s,t,e={}){let n=s.prototype.play,i=s.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,c]of Object.entries(t))try{let l=atob(c.split(",")[1]),u=new Uint8Array(l.length);for(let h=0;h<l.length;h++)u[h]=l.charCodeAt(h);let d=a.ctx.decodeAudioData(u.buffer,h=>{a._smp[o]=h},()=>{});d&&d.catch&&d.catch(()=>{})}catch{}}}i&&(s.prototype.unlock=function(...a){let o=i.apply(this,a);return r(this),o}),s.prototype.play=function(a,o){let c=this.ctx;if(c&&c.state==="running"&&!this.muted&&this.on!==!1){r(this);let l=this._smp&&this._smp[a];if(l){let u=c.createBufferSource(),d=c.createGain();u.buffer=l,d.gain.value=e[a]||.8,u.connect(d),d.connect(this.sfx||this.master||c.destination),u.start(c.currentTime+.005);return}}return n.call(this,a,o)}}function Fc(s,{gain:t=.5,file:e="music.mp3"}={}){let n=s.prototype.unlock,i=s.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let c=a.ctx;fetch(o).then(l=>l.ok?l.arrayBuffer():Promise.reject()).then(l=>c.decodeAudioData(l)).then(l=>{if(a.ctx!==c)return;let u=c.createBufferSource(),d=c.createGain();u.buffer=l,u.loop=!0,d.gain.value=t,u.connect(d),d.connect(a.master||c.destination),u.start(),a._song=u,a.music&&a.music.gain&&(a.music.gain.value=0),i&&i.call(a,null)}).catch(()=>{a._song=null})}s.prototype.unlock=function(...a){let o=n?n.apply(this,a):void 0;return r(this),o},i&&(s.prototype.setTune=function(a){if(!this._song)return i.call(this,a)})}var Bc={bump:"data:audio/mpeg;base64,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",score:"data:audio/mpeg;base64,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gkaouWXZtXwaZ7IUiIO1AAaFj7YmqeO1a9spvUUoqQUVSN1RZ0yg7XaV/TT/+zjEVQMIdNUmRJxpQSMaY0CTDHj9FVTyoRd/e3vKvWPI3jHKgez33IQzdX7QM1NDkFUuUzlbE1vqcgoHgEHsEIomqRGKonvBkNYRnBZ7xjGAhtFnq5Gy9LcjbOKeiIbJxVdWrjbmrNtYxzkuf3FodsamdfQ+tQABhlbYQ+ntjvOBOMafaIL941lpTCPKqFvGtNi/BB9wU0g6oraaLmaj5u2vMRkFavqyTMopcfS8KTIWXLfq1Q/QgcqtGjvnvzqjkibLkyBABEOMO5YF67hyzkCmvvyI0rL/+zjEcAOIQK8YRgxNAPIIosSRgdKRy5d4sn/06/0f7NC69X035X3/Np/7Xk1/TpanbV6s1d39qcZQl3RM7RrVIBAagccKACaBIF2okuVbZ+TUujLp2toTbd9GVU7b0Zrq2nbTl9JO343/6/LZ9/l7H0dt/+jfRtmr294N8f7eWWcAYhNppbxFBmephSJ8JS8dM2kF3YrTv1FIj6DRWKicVhEmggBkjNsbZK7UyJA+AtcRUsDKjkTyI+sDhAfQgbH2dhKBWlGJ4xNFGYdCxBREhSKqg2hjizH/+zjEkgAJwNMSR6BNAPUqo1zAiai1JXZeR2pmnTbWhEZWWx87tavSGTX/QyjJ91KU5/rPufqX+1Fj5blzzlJy///9/xqdy3P/f/XlBaoxQsx1dapMyOVPO4b36/2VlgAACKrzDHor2eCKNazlqqlDL+TYmAxMYLlREwDqi7Eacm0yMHYFzYpcO4IQmJieMhyB0ls6VCuGrTIcQsQYlEiSTRRUkLGOoeBwF8+LgMQ1AF2FmSeD3Q1eJGLMSWhSOoouRc31IJugPgWSKCPERHoihFRyiNS1fU3/+zjErYAIIXMYdIEAClSyoccwkAD2/IqXjxkszTQTTQmv///T/6kkVIm5cOJh8FPsWAJAgIMAoCArGY1P2Y+rqpRm//Zur1VLjNsx6qXVUtmPjN1V4qlsx1T1X+Ns3VKNs3VLn//+zVVWMvszdXq/////+f/+pcY/ZmqiVhGhQViLxBfhVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEo4AUFW8/uPiAAU4sm2eGMAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",rumble:"data:audio/mpeg;base64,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I2Viza/+IBwjowfD5yWfmucAWmc31+vOc85w43LKUHRpahHbbo7W0kSx5If/+zjEBQAK3O9VvDOAEVIXa7Qlpi7A8INyqqp1ogmDZwksD0jtVVmGCs8sXHihhpIAoHpaqPRiRecd/7ZpqoyTt5zjY56HelOt0O7jweK3rsCaxj0W3iUXF5UtUbUnUgSu0CCjYaWtNIADm6YZaG/N72D+ecQY6L+VFuFWJDaB460eitsXTv/4VQtZ0xMT/3nciFImIiqkotXaBhpUNubI5C+RJeCho0a/GCR/c9wjCBc+CwsBA/UAAAAQcIACmed//5NAIwfVFkc75X/2Tl4SRUST70///wr/+zjEEIIKhWkxgJhRiRiVI8hijaABEkvstX9d8ehSaNCQoklT5X2tz/1/6bvoZTXmf5fqYyPQ2tDGVv3o9S5QFhRQYxvDPwazICckcATmQHNRJNsnE3LS6AY7nW3iyS9QIyBYkhYgUhqpGKFAT1CYzvEbWBjMMRhmmVCWDvnFfbcpjiLm7ez32NUsMJ9blXCZ6JMVUGAiXiIDaaE9jUWoxT+rmtV1WAamwuox7KWrZ+cnv+zkZGxQmI2YiMf/Mr8PNvg7+XBLQFqYw6VJziyvuaK0J6lirRH/+zjEJIMJ+NkUB6RjwQSXo0zAiegCohU192mwFEluB+60Cr3nS3OX2ta+e2PPCpLgyeefPrJMzOZa96q2Dev7m04Omi/TRqSKhNKiThbvXazO3XIcSsU4WMpkJhIRS8pGYigxl6r2aKyLBnViaDYbn3HqlFNW/05O2vTK2IccdUJYdUz0CG3Xju7VzSBovXdfYLGGHFG9hRwuMQ6pt9q1kwAKRG0w3JlNEEuox9QjfSnOHkBNaQk1kFnOnGIc/YjE0H2VUZGIvZr2RbO2+j5+MvoLss1ODbn/+zjEPYMIgNMWR4inwR4aYoqWIACnUdTM8245prcJj5KKFc5iWgABBBCLKRAAAE8eST9WIEQnOQoMyRbU3LSUXTskUB5pKoIY2EiOwk/LliUTYepWRgmonhr9SjA0MzhcHuXyMMpZFD8OMLyJ0qitklLdDQZ+NhRROmJiXFmhLq/6ambf7uXjqSLqc8ZJul//3UyGv/1Gx11eFkv8kSJGAYBYcAgpLmkSNkQCRyiSVMSJJOajPeZn1Vf1W/zn/mZlqJZRKteZlzSM+qqmJErIgFFiU5BX//j/+zjEWQAOvWcvOLaACUQW2UOMYAEv9NhDYrwUVkdwb/f6C8OhBXguIrlMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",gate:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAAA8AAA2AACAgICAgIDAwMDAwMDBAQEBAQEBQUFBQUFBQYGBgYGBgYHBwcHBwcICAgICAgICQkJCQkJCQoKCgoKCgsLCwsLCwsMDAwMDAwMDQ0NDQ0NDg4ODg4ODg8PDw8PDw8P///////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBUAAAAAAAAANgNSUCNQAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAIUYFltBEACdse8n8e0AIEBWNxOVEIADcgAABZmMcxkI1pCE5znOd2/yEJ+hCEIQn/6nOd/Oc5znf0I3///IT+c7/0IRv/5CN//P//9TgAAIAERWmZiZd6d3Z/9dZJGiUAJJ9ZpLLoFwZ4mqgQ1tlTpmq8eKRKpF1Y9gmpIpmbLKKBeRIJmdUyR5Z0uHzRE+5qoyTdBK7uxk1VBJbH1qQMUjJlvc3ZBlU9+tVSFabamfWmz7OibwOtFpqeduD4q79BB34gP0+LCJWa2+22yRogAQX/+zjEBIAL0Tt5vJOAEYQoLfxhirGE4kfFlNhwEBaS0nqwYduNWZY8A5j0Lsds5jqbQsdas5DnZDjjjUYx7cpYqrC07eeei3qUKzkdq7Weupm7brzf0tY7MJH/31ZWHTBwWV/4VYG1qB1xOIeZq7io2tAAATATEDEIPTRJUueSBMMIOT4JHN2eYpGlonThcP4ET+vk7JTET68IyU2CDfyfzk4bm5zM/P9y2/36eRfuhO/peh3YElcenXZn7KdAklOP45/z//av2euDNaVVdmdnhlusRJIedOL/+zjEBgALcJ2D4zzOEaAj7vzzDWNkcpiLJQkw6hJOjBH62kn5ld2pzYtFnzKJWBJ7REGXOuxpiyJgM7+f/LVPmXxcZJTx7wkaI+o6vIFtxLWIRgdEoJVAVQsSLPbsQzrfEzQCl2iGeGZVkaJAASCcjkrIejjhUPh2Q0CBhuoAPSE17f7SAWgaOK5C5RYBTgbA4uaZOiOaV/y0/OCBYRcvsy+9YAc3NF3ND/IRTCXL/Tyecv++SHFeKOokDwB94LXv/T1v8tU+/pA6k75lyr3M282f9UgCA+L/+zjEBYALwS1t5iRigYmTrPzDIZrpkqcZD55CqFbQEeFpAhRqAgTsBUmX+WGFWIZl50l2+UKNhTX2ZsqobDT/JV/M6sFMfsWpHltDqmpf/qVWSr7HtD2MmpZZhRKVbyuyzZa0FTCE7FVliJeHa2NEgjWVx7OeiHk8D02F4TFvUDyNiBQ3QpLzEnddm/2cOgFtQfiRDmhtcnkvumu6h/m2IuhBI1EipA4wyCikmlhdoSvYpVs84wFacmqweTBoMG3I6u4eIQCZBVI1yrdd9vrW0QAAmWVSXC7/+zjEBoALuUVtpIxTEZSnsfw0jY9OjRphaoWUQQiSBiYJrEijF14I0IDpauDTot5+mnXKvECJE/fvolcX/IzUMSd3p+xMkm6dGO/9p3RkIp3bTPSe7ox9gggQdpATkIQE461TTiWeYiYmojWxIgBZYqKEagFzRdYrPhUUClqoqhqINSP8jlVv9uUlDGsHXXNYpGRtwGIP//6WbUT+cp5TO+U9dtCYGJAihGeaBQg6BzUGgFSZx1IFebMaqCLBYT//9Liv/gNQ2hq9E5qajJqoz+tAACMV2NT/+zjEBoAMgUlh5hhjyXqdLTyTCbInnpsRImWRy8opLvNbKMAQhh1h02ssHGIKTGwYCNT325gkMlDNc3UnEvKXnt7KfSPUv/1/k4Z/Phr1IszeH+xsfDrfGUrFKMBCrAwmf/xn4wvyJJfBisJWZ2eGZm0iJAQUVEHwSEgNFkYXgQAOu/IE3T5jmRBNO8UqbJjXXCHztd+Ij+4h7Hn2/q5CEJyEa9f/kJ8h+hCThCNU4s7/UCETvB+CDgQctqgQDAZPu+gn2hgkoIlAwkVkh3hma1sgAjNnb1r/+zjEBoAK+Jtl55hJ0Xwb6faQgAPZrZHDCGnxrrOJuRRNBQ2y9XJu1v+pyzCgGjevnnLfKUrIWuYCAgxYpQR5ak8GgaWCvDp4Rf4KjAaKh3EQc1hIFVA0erDXlv5Y8Gk5JJbbWwCQBSIQIzwGyWZt6k4Q7vs49FJofA0bQlJB8CInCwC4g4WO+Jh7gq74cySkv/v/6leI+I7+OO+K7Z7vZWJY1GMIed7DDIc7MVs9wxx639wTE8k5930vS2t/9hYLQALbbbbbHI02o0AMDPgj/+/z9dymk2r/+zjEDIAN3YltuBQAGVoTan+MgAA/gbeYIYpfO1JSF2PcQjHNO/3iH/0Q/rXAYC8Pob40GDFuIqEaO4xMfPR5IgCv1F//wtRpT39XUZofkBOLXDygux6pSf/f/91SVX///h4Lh+DQuJn3Rm0vM1VRNsYACGONNAUWqUiMVoN2PWnqpOYYoioLFT+U3JNAwqs1+vPsVbM3UQzM0Xayqg6Qho7EQMrp7BdAusUPJYOeElCLxfLB02taJVoBAMGv/g0DVQZZLbdKgQAB/GgwIUneeVgm+1fJqWr/+zjECwBKzT1RpCRQ2UypqDQxDwmdJAbZ9Sc1f5QDxQXUXaqJFJ2O5CuT/9yMdxBAr1UzKoMiuQLnrvZSHOiuRjruhFejKdNuf/+V3IMHHEwIJ5GjgUgtl3+ZFdquGf6drZXv3rRe6TUGGNVICAgTSqqq3mcrOpf5W3KUM20a/VKKpfGoU/+qjBhVJlQCM9qoYVf5VUttjUm/n+sa0gIcBE0TCZQFk22lAGoyQQgJOLilSnJ0F3WVrz1La1Vg7BSLzZS7FUMZ52q3SjLqsVWPaFnZJkDUSR//+zjEF4IJ7P8q4QRjwUIWI8TDDHj5fMsqpMxhT/M6UATsFALEbVV0HgCGhEHVA0env0FXcsoAUgoEZuBA5Z93tFnpMmTWKLdZfjTrZQxIE+8MhQ6qUiTKTm5pbQp/m58NFrFfP8YBFBEXx7Q0efTNsIknqfOhZL7GsQMCgqNFllpYRK9TUAAFKTcRAIZBJR7EJs7RuD0WXmnhUGppB4NC7xC46owNaaekDAUWAgD0tPCx9h3TDvvYZo/7JtX93pkgqLwEBIEYQqKDZ3c7ezC2ZbbxxZDsiXz/+zjEKQIHUCMtRIRi4QkXJAiQifD+T1Nsmck/cyPnp5HmODEq2KZZ/S66NiSnTFHBxouRA1zjajiVkRIyYFpCAK1qiHAXFmlocSKGwWCLnPpqSBSjwFDuRYO5lpC46KDqdDUmiyqrW29uWrQrMXWKaldV9n+SfUKCBUvEjLALrvBL7DJPlFFUusWKz2ZndR1ckLB7QKC863ZUunnv6WLY29t0mxY4PI0I6Ei6ZeTOvVUriwuhwTSD2Q9TLhQx6xlMbBxcYNcyZGXQGaiMaz6X6wxdIF6hDzH/+zjETAIHDBEmxKRgIOADI5jDDEgX1sKOXqhajlpeC3uaSZetWFERa0VaclbJuJS16mKlXeonYIQ3piOZyIgSSG4AWRikfytP3JJ4TCp5DcSSGtSv8OR5ZXP6ev59P4+9MlbP6aaEvVTO3rcoNEWOUPh/KxHftlGhK3KqGgAFswBUt3FNom5O+PyKcy8eHoWCojCLb28S/FB2IEC4cC4oLkBAJzhM1mO+WKKee4kJcXBYr/xHEu9/7+nMVVfdR5gZQ9NQ3IS5/dyAs7LsiQ095qxQsAMMC6f/+zjEdQIKBNUSB4ytwPUWI5yQiXiszQEAAAABPCJwl4T7VBYBCBvLrNzJaTSUTJGZ8xJkuGEh4gqFnyAkOK1VQqyeIiWCGmJdICkzmilAjOAVAAkIAUQbyBYoTJcItUQKyWq4fgKgMoFhApQvgSOIATImtZijf/ccghpPpkPImT5MIqUkusx0v/61LLpuhpsYGjrbWjSSW3//86bk5QUtNNNMgZPl/6kktGiTNE9VAAMJAjNqpBgIgwpteMvGY6FAQKCrgaPCIGoKrBVxY8DT+sFSwcBoOrD/+zjEj4AK9NkcVIQAAnYzJisfMADRUFXfBVZ2VDeWBr/8seEQdgrBXg0//ER4FQKCtYbVTEFNRTMuMTAwVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEdgPI6Db0fDGAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",awesome:"data:audio/mpeg;base64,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GHziTJH9GMKqUjtEHR7yrY7v1Z7VUrSaGR0i+fNQim24iQruaQhdSM5xwtb/+zjE3IMKAMEcLSRkwSKWY8mUjFDbHBvzgAfGOVUqj1nHIFy5E9YZ0/crfNb2aIkSIOiiGgsWuo86ruWgzjXrWjbsytUa9Uct1iVHdGG2j8tFBnUj5222mZQ1NQtKnmDwWDN3MM44Us6hH0WaMqdRiMYqq8ZCZTVkxTPUiqWlaMFDcrwEpM0kdJ+ZGN6c95S6QhCEBgyZJuiA2sq2NGT1dQLeIVdhhuzZksdcGR1V0IEeGnoZcYQ+51IICuNiuZlAQ8jeVnT5i4Sa18q/31nqL5u6lLnqk73/+zjE8YIKnK8cx4zJwbOu4tjBmak+OVlvgd9Rmu1hGw/t11x429bxWkAGmevaHkLh3Ao/keS3JF+qJTUxGYp+EfgGNANrL+PT3ZsnC2/CzetDhr9R9bgpPc+UtZgBgQK2iOkaQAOZ83ygcqMFjBwwuCZBE6YsRl0CB0RpDAqtyzUDk+W2byfG6cxbU9Fa15eSbp7WRhL8bqJUydQ5WsT2E1t6QQ9DEWeh7n8jRik2IYJcNwS46Cbl4MlMHmeCDQw0zaR0jOgUcqXbpGg0FSyMyTEpocCAdDj/+zjE8gIMRXMSx4ytiY2vIgmCjjgrEhOUKoiYyJjLZQbGBGNkCN2/WTRMSkxKiVg0yy9lpzUaXXURoF0k1kKFEzqi6iay0dzauTLLTLTO/7rDbCNial3X9XUZbCcJpKpWsBPCnkEJeXg1iWkqM1TkiZYZKEZQuXQPZayyGUpGsnLKRrZUMmChgVFRGGaBVn+AgWFQTMgIXFRVPqF2Uq8XZMhIV3N0izOL1UxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE8IINVVcIDCUHSPmV5JhgibxVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE/YNYNY0UTL0viR4OIQD0jRhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",win:"data:audio/mpeg;base64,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18Xn1nGL6qzJgtzCrZsYvQsSGnNHrhhxTWLP1Im4GdWgff+Kw3LqqzDAgnclTlZl24NW4X/tjdLtyfiy6Q//oAIIEa1VkolFoFAtFt1ttsj/+zjEBYALmY1duFKAGZgtajcMgALcQAZiMAh94z1r7J/ev/k9voiHdUIiS7u09VOxz3DhxE2dmORKoQ5sk0TBTFD45gIQ6V2TsPSkkqFuJChUUXZ/YXF/z0f/VKKEQ8Yzup/01E5dtyOCQASUCyuRJlIkgDKmIwsiHOnpm/35Hf/61zGuKL//6jLwaiyNwzT6Wr0zCyigj3LUHosUXVIjRuoxqWZzYm/i+Giu//+pRb/8QRE+Cmv/yDyvf//uMVr5AaBgf1//7/1WV+q1AC3IgDUGEGyj7Er/+zjEBYIJ+S8k3DEACTsO4sSTDHCc+3XQravXzaK5cz1MzSs2BH0fMZzSsVqsXRVKz9DGd1NfXT8pbylq7sWpDtCsVpWMZ0LKFCgIDFCuBv6am+FvytmUXlQCJYkIOiPBEe9hoHE7OA9Y05sOSX5Uctgqrzpndzh7CuBcJsJIEYRVLrxomUHWAst5uWPZI+Ljq3NOvULmLai7iC0cc14sWlgqAYrTWhaVAUWHKsAUdxMUXnXpgM4HPSfRi0Li5Qf4f94cjVZqC3qisu/xligpaWUdmFoYXXL/+zjEF4MI9LcWRgypwQmaokj2FFiQzokixVRBhM0Pb006opayoMFbum1Z0i9oAEweNbibv7oy7GHphVq9cy0cdQ1I/d8F0eg7GNvoX+9WNFtGem4voZY/ju6xeO4utk9O/K5oB9idy9ZGbPSCjuPrAQrHHcpStURrXQ1fo3nTd6z+j+KDLtzUV6dOL04nQ9fNe2I0O8/EaPty6ahNOv1Xb319bpVsi3al/e5jLsm45Bl0+XoeWUuSDsSJQUiIGeFXW6RP9Jke7CiAAYs0kJ6ZoDc3MOyCMIv/+zjENAMI4VUSR6RDwUgjIoKeMAAnxv6zikSmW4ViZOsUBzw88zzhR92Twvz4jvf6l/fdi/po8iiyg1ytiAITyB+9+EXIAAAAFHbHWgwAozRsKks+/Eo75IP3jc+bSepEC6KxH5IP3YCi4LoBW+0RBIcekqCyKB7CS/8xqnuhgXQkiIBdHhOIoR/p8kPPJz7KeNQuRqKxEXHoxC9Ka+vz3tdT3PRmnFXNKGkROPjx6bqvT/q77K72f5KiEy5EaVKgAgFwCgEQgYCG/C8K+KaKt0FbFf03F3z/+zjESQAPTY8rOJUACT6A4HOGMAHeC/COyG4grYKaFDIQV0FOimwgng3/hfF///IKyG/FNxNyCmAo6KLxBfy///8v6K6C+FHQjugvikxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="};var Uh="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",Ae=null,Vs=!1;function Oc(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Kr(){Oc(),Vs=!0;try{if(Ae||(Ae=document.createElement("audio"),Ae.src=Uh,Ae.loop=!0,Ae.preload="auto",Ae.setAttribute("playsinline",""),Ae.setAttribute("webkit-playsinline",""),Ae.setAttribute("x-webkit-airplay","deny"),Ae.volume=.01,Ae.addEventListener("pause",()=>{Vs&&!document.hidden&&setTimeout(()=>Vs&&Ae.paused&&Ae.play().catch(()=>{}),300)})),Ae.paused){let s=Ae.play();s&&s.catch&&s.catch(()=>{})}}catch{}}function zc(){Vs=!1;try{Ae&&!Ae.paused&&Ae.pause()}catch{}}function kc(s,t){Oc();try{s.addEventListener("statechange",()=>{s.state==="interrupted"&&!t()&&!document.hidden&&s.resume().catch(()=>{})})}catch{}}var Ue=s=>440*Math.pow(2,(s-69)/12),Lh=[[48,[64,67,72]],[45,[64,69,72]],[41,[65,69,72]],[43,[62,67,71]],[48,[64,67,72]],[45,[60,64,69]],[41,[65,69,72]],[43,[62,67,71]]],Dh=[[0,0,84],[0,2,79],[0,4,84],[0,6,88],[1,0,86],[1,2,84],[1,4,81],[1,6,84],[2,0,84],[2,2,81],[2,4,77],[2,6,81],[3,0,83],[3,3,79],[3,6,74],[4,0,84],[4,2,79],[4,4,84],[4,6,91],[5,0,88],[5,2,84],[5,4,81],[5,6,79],[6,0,81],[6,2,84],[6,4,86],[6,6,84],[7,0,83],[7,4,79]],ui=class{constructor(){this.ctx=null,this.muted=!1,this.mode="off",this.plucks=new Map}unlock(){if(Kr(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;kc(this.ctx,()=>!!(this.held||this._held)),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=.4,this.music.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master);let i=e.createDelay(.8);i.delayTime.value=.36;let r=e.createGain();r.gain.value=.22;let a=e.createGain();a.gain.value=.18,this.music.connect(i),i.connect(r).connect(i),i.connect(a).connect(this.master);let o=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate),c=o.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1;this.noiseBuf=o,this._timer=setInterval(()=>this._schedule(),30),this.mode!=="off"&&this.setMode(this.mode,!0)}this.ctx.state!=="running"&&!this.held&&(this._silentTick(),this._mediaKick(),this.ctx.resume())}get on(){return!!this.ctx&&this.ctx.state==="running"}_silentTick(){try{let t=this.ctx,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,t.sampleRate),e.connect(t.destination),e.start(0)}catch{}}_mediaKick(){if(!this._kicked)try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01;let e=t.play();e&&e.then&&e.then(()=>{this._kicked=!0}).catch(()=>{})}catch{}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){zc(),this.held=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){Kr(),this.held=!1,this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}setMode(t,e){this.mode===t&&!e||(this.mode=t,this.ctx&&(this.tempo=t==="play"?116:100,this.step=0,this.nextTime=this.ctx.currentTime+.12))}dispose(){clearInterval(this._timer),this.ctx&&this.ctx.close(),this.ctx=null}_tone(t,e,n,i,r,a=this.sfx,o=.005){let c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,n);let u=c.createGain();return u.gain.setValueAtTime(1e-4,n),u.gain.exponentialRampToValueAtTime(r,n+o),u.gain.exponentialRampToValueAtTime(1e-4,n+i),l.connect(u).connect(a),l.start(n),l.stop(n+i+.05),l}_noise(t,e,n,i,r,a=1,o=this.sfx,c){let l=this.ctx,u=l.createBufferSource();u.buffer=this.noiseBuf;let d=l.createBiquadFilter();d.type=i,d.frequency.setValueAtTime(r,t),c&&d.frequency.exponentialRampToValueAtTime(c,t+e),d.Q.value=a;let h=l.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(n,t+Math.min(.02,e/4)),h.gain.exponentialRampToValueAtTime(1e-4,t+e),u.connect(d).connect(h).connect(o),u.start(t,Math.random()*.5),u.stop(t+e+.05)}_slide(t,e,n,i,r,a,o=this.sfx){let c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,i),l.frequency.exponentialRampToValueAtTime(n,i+r);let u=c.createGain();u.gain.setValueAtTime(1e-4,i),u.gain.exponentialRampToValueAtTime(a,i+.02),u.gain.exponentialRampToValueAtTime(1e-4,i+r),l.connect(u).connect(o),l.start(i),l.stop(i+r+.05)}mar(t,e,n,i=this.music){let r=Ue(t);this._tone("sine",r,e,.35,n,i,.003),this._tone("sine",r*4,e,.05,n*.3,i,.002)}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||this.mode==="off")return;let e=t.currentTime+.2,n=60/this.tempo/2,i=this.mode==="play";for(;this.nextTime<e;){let r=this.nextTime,a=this.step%64,o=Math.floor(a/8),c=a%8,[l,u]=Lh[o];c%4===0&&this._tone("triangle",Ue(l-12),r,n*2.4,.15,this.music,.006),c%4===2&&u.forEach(d=>this._tone("sine",Ue(d),r,.14,.026,this.music,.003)),i&&c%2===1&&this._noise(r,.025,.012,"highpass",7e3,1,this.music);for(let[d,h,p]of Dh)d===o&&h===c&&(this._tone("sine",Ue(p),r,.32,i?.07:.055,this.music,.002),this._tone("sine",Ue(p)*4,r,.05,.016,this.music,.002));this.step++,this.nextTime+=n}}play(t,e){if(typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t),!this.on)return;let n=this.ctx.currentTime+.005;switch(t){case"tap":this._tone("sine",880,n,.06,.05);break;case"no":this._tone("square",220,n,.1,.03);break;case"rumble":this._noise(n,.12,.035,"lowpass",220,1);break;case"click":this._tone("sine",1500+Math.random()*700,n,.025,.02);break;case"bump":this._slide("sine",220,520,n,.14,.09),this._tone("triangle",880,n+.05,.15,.04);break;case"score":{let i=79+Math.min(e||0,12);this._tone("sine",Ue(i),n,.14,.06),this._tone("sine",Ue(i+12),n+.04,.2,.04);break}case"gate":[76,83,88].forEach((i,r)=>this._tone("triangle",Ue(i),n+r*.05,.25,.05)),this._noise(n,.2,.03,"highpass",5e3,1);break;case"done":[72,76,79,84].forEach((i,r)=>this._tone("triangle",Ue(i),n+r*.07,.35,.07));break;case"awesome":[84,88,91,96].forEach((i,r)=>this._tone("sine",Ue(i),n+r*.05,.3,.06));break;case"tick":this._tone("square",1200,n,.03,.025);break;case"win":[[72,0],[76,.12],[79,.24],[84,.36],[79,.55],[84,.68],[88,.85],[91,1.05]].forEach(([i,r])=>{this._tone("triangle",Ue(i),n+r,.5,.08),this._tone("sine",Ue(i)*2,n+r,.2,.03)});for(let i=0;i<8;i++)this._noise(n+.2+i*.07,.05,.025,"highpass",7500,1);break;case"lose":[[67,0],[64,.25],[60,.5]].forEach(([i,r])=>this._tone("triangle",Ue(i),n+r,.45,.06));break;default:}}};Nc(ui,Bc);Fc(ui);var rc="170";var Nh=0,Hc=1,Fh=2;var jl=1,ac=2,mn=3,zn=0,Te=1,Qe=2,Fn=0,Ui=1,Gc=2,Wc=3,qc=4,Bh=5,$n=100,Oh=101,zh=102,kh=103,Hh=104,Gh=200,Wh=201,qh=202,Xh=203,Ra=204,Pa=205,Yh=206,Zh=207,Kh=208,Qh=209,jh=210,Jh=211,$h=212,tu=213,eu=214,Ua=0,La=1,Da=2,Fi=3,Na=4,Fa=5,Ba=6,Oa=7,Jl=0,nu=1,iu=2,Bn=0,su=1,ru=2,au=3,ou=4,cu=5,lu=6,hu=7;var $l=300,Bi=301,Oi=302,za=303,ka=304,zr=306,zi=1e3,ei=1001,Ha=1002,Ne=1003,uu=1004;var Rs=1005;var sn=1006,Qr=1007;var ni=1008;var vn=1009,th=1010,eh=1011,hs=1012,oc=1013,ii=1014,rn=1015,Cs=1016,cc=1017,lc=1018,ki=1020,nh=35902,ih=1021,sh=1022,je=1023,rh=1024,ah=1025,Li=1026,Hi=1027,hc=1028,uc=1029,oh=1030,dc=1031;var fc=1033,ar=33776,or=33777,cr=33778,lr=33779,Ga=35840,Wa=35841,qa=35842,Xa=35843,Ya=36196,Za=37492,Ka=37496,Qa=37808,ja=37809,Ja=37810,$a=37811,to=37812,eo=37813,no=37814,io=37815,so=37816,ro=37817,ao=37818,oo=37819,co=37820,lo=37821,hr=36492,ho=36494,uo=36495,ch=36283,fo=36284,po=36285,go=36286;var ur=2300,mo=2301,jr=2302,Xc=2400,Yc=2401,Zc=2402;var du=3200,fu=3201;var lh=0,pu=1,Dn="",we="srgb",Xi="srgb-linear",kr="linear",te="srgb";var di=7680;var Kc=519,gu=512,mu=513,Au=514,hh=515,xu=516,yu=517,Cu=518,vu=519,Ao=35044;var Qc="300 es",xn=2e3,dr=2001,kn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},Ce=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Jr=Math.PI/180,xo=180/Math.PI;function yn(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ce[s&255]+Ce[s>>8&255]+Ce[s>>16&255]+Ce[s>>24&255]+"-"+Ce[t&255]+Ce[t>>8&255]+"-"+Ce[t>>16&15|64]+Ce[t>>24&255]+"-"+Ce[e&63|128]+Ce[e>>8&255]+"-"+Ce[e>>16&255]+Ce[e>>24&255]+Ce[n&255]+Ce[n>>8&255]+Ce[n>>16&255]+Ce[n>>24&255]).toLowerCase()}function xe(s,t,e){return Math.max(t,Math.min(e,s))}function Iu(s,t){return(s%t+t)%t}function $r(s,t,e){return(1-e)*s+e*t}function nn(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ee(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var st=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let u=this.elements;return u[0]=t,u[1]=i,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=n,u[7]=a,u[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],u=n[4],d=n[7],h=n[2],p=n[5],m=n[8],A=i[0],g=i[3],f=i[6],_=i[1],v=i[4],x=i[7],U=i[2],E=i[5],w=i[8];return r[0]=a*A+o*_+c*U,r[3]=a*g+o*v+c*E,r[6]=a*f+o*x+c*w,r[1]=l*A+u*_+d*U,r[4]=l*g+u*v+d*E,r[7]=l*f+u*x+d*w,r[2]=h*A+p*_+m*U,r[5]=h*g+p*v+m*E,r[8]=h*f+p*x+m*w,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8];return e*a*u-e*o*l-n*r*u+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=u*a-o*l,h=o*c-u*r,p=l*r-a*c,m=e*d+n*h+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=d*A,t[1]=(i*l-u*n)*A,t[2]=(o*n-i*a)*A,t[3]=h*A,t[4]=(u*e-i*c)*A,t[5]=(i*r-o*e)*A,t[6]=p*A,t[7]=(n*c-l*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ta.makeScale(t,e)),this}rotate(t){return this.premultiply(ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ta=new zt;function uh(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function fr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function _u(){let s=fr("canvas");return s.style.display="block",s}var jc={};function rs(s){s in jc||(jc[s]=!0,console.warn(s))}function Mu(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Su(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function bu(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Yt={enabled:!0,workingColorSpace:Xi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===te&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===te&&(s.r=Di(s.r),s.g=Di(s.g),s.b=Di(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Dn?kr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Di(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Jc=[.64,.33,.3,.6,.15,.06],$c=[.2126,.7152,.0722],tl=[.3127,.329],el=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),nl=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Yt.define({[Xi]:{primaries:Jc,whitePoint:tl,transfer:kr,toXYZ:el,fromXYZ:nl,luminanceCoefficients:$c,workingColorSpaceConfig:{unpackColorSpace:we},outputColorSpaceConfig:{drawingBufferColorSpace:we}},[we]:{primaries:Jc,whitePoint:tl,transfer:te,toXYZ:el,fromXYZ:nl,luminanceCoefficients:$c,outputColorSpaceConfig:{drawingBufferColorSpace:we}}});var fi,yo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=fr("canvas")),fi.width=t.width,fi.height=t.height;let n=fi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=fr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Cn(e[n]/255)*255):e[n]=Cn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Eu=0,pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=yn(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(ea(i[a].image)):r.push(ea(i[a]))}else r=ea(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function ea(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?yo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var wu=0,Re=class s extends kn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ei,i=ei,r=sn,a=ni,o=je,c=vn,l=s.DEFAULT_ANISOTROPY,u=Dn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:wu++}),this.uuid=yn(),this.name="",this.source=new pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new st(0,0),this.repeat=new st(1,1),this.center=new st(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$l)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case zi:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ha:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case zi:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ha:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Re.DEFAULT_IMAGE=null;Re.DEFAULT_MAPPING=$l;Re.DEFAULT_ANISOTROPY=1;var de=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],u=c[4],d=c[8],h=c[1],p=c[5],m=c[9],A=c[2],g=c[6],f=c[10];if(Math.abs(u-h)<.01&&Math.abs(d-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+A)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let v=(l+1)/2,x=(p+1)/2,U=(f+1)/2,E=(u+h)/4,w=(d+A)/4,V=(m+g)/4;return v>x&&v>U?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=E/n,r=w/n):x>U?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=E/i,r=V/i):U<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(U),n=w/r,i=V/r),this.set(n,i,r,e),this}let _=Math.sqrt((g-m)*(g-m)+(d-A)*(d-A)+(h-u)*(h-u));return Math.abs(_)<.001&&(_=1),this.x=(g-m)/_,this.y=(d-A)/_,this.z=(h-u)/_,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Co=class extends kn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new de(0,0,t,e),this.scissorTest=!1,this.viewport=new de(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:sn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Re(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new pr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},In=class extends Co{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},gr=class extends Re{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var vo=class extends Re{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=Ne,this.minFilter=Ne,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var an=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],u=n[i+2],d=n[i+3],h=r[a+0],p=r[a+1],m=r[a+2],A=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=h,t[e+1]=p,t[e+2]=m,t[e+3]=A;return}if(d!==A||c!==h||l!==p||u!==m){let g=1-o,f=c*h+l*p+u*m+d*A,_=f>=0?1:-1,v=1-f*f;if(v>Number.EPSILON){let U=Math.sqrt(v),E=Math.atan2(U,f*_);g=Math.sin(g*E)/U,o=Math.sin(o*E)/U}let x=o*_;if(c=c*g+h*x,l=l*g+p*x,u=u*g+m*x,d=d*g+A*x,g===1-o){let U=1/Math.sqrt(c*c+l*l+u*u+d*d);c*=U,l*=U,u*=U,d*=U}}t[e]=c,t[e+1]=l,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],u=n[i+3],d=r[a],h=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+u*d+c*p-l*h,t[e+1]=c*m+u*h+l*d-o*p,t[e+2]=l*m+u*p+o*h-c*d,t[e+3]=u*m-o*d-c*h-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),u=o(i/2),d=o(r/2),h=c(n/2),p=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=h*u*d+l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d-h*p*m;break;case"YXZ":this._x=h*u*d+l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d+h*p*m;break;case"ZXY":this._x=h*u*d-l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d-h*p*m;break;case"ZYX":this._x=h*u*d-l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d+h*p*m;break;case"YZX":this._x=h*u*d+l*p*m,this._y=l*p*d+h*u*m,this._z=l*u*m-h*p*d,this._w=l*u*d-h*p*m;break;case"XZY":this._x=h*u*d-l*p*m,this._y=l*p*d-h*u*m,this._z=l*u*m+h*p*d,this._w=l*u*d+h*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],u=e[6],d=e[10],h=n+o+d;if(h>0){let p=.5/Math.sqrt(h+1);this._w=.25/p,this._x=(u-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>d){let p=2*Math.sqrt(1+n-o-d);this._w=(u-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>d){let p=2*Math.sqrt(1+o-n-d);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+u)/p}else{let p=2*Math.sqrt(1+d-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(xe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,u=e._w;return this._x=n*u+a*o+i*l-r*c,this._y=i*u+a*c+r*o-n*l,this._z=r*u+a*l+n*c-i*o,this._w=a*u-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),u=Math.atan2(l,o),d=Math.sin((1-e)*u)/l,h=Math.sin(e*u)/l;return this._w=a*d+this._w*h,this._x=n*d+this._x*h,this._y=i*d+this._y*h,this._z=r*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(il.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(il.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),u=2*(o*e-r*i),d=2*(r*n-a*e);return this.x=e+c*l+a*d-o*u,this.y=n+c*u+o*l-r*d,this.z=i+c*d+r*u-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return na.copy(this).projectOnVector(t),this.sub(na)}reflect(t){return this.sub(na.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(xe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},na=new R,il=new an,_n=class{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Ye.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Ye.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Ye.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ye):Ye.fromBufferAttribute(r,a),Ye.applyMatrix4(t.matrixWorld),this.expandByPoint(Ye);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ps.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Ps.copy(n.boundingBox)),Ps.applyMatrix4(t.matrixWorld),this.union(Ps)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ye),Ye.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Qi),Us.subVectors(this.max,Qi),pi.subVectors(t.a,Qi),gi.subVectors(t.b,Qi),mi.subVectors(t.c,Qi),Tn.subVectors(gi,pi),Vn.subVectors(mi,gi),Xn.subVectors(pi,mi);let e=[0,-Tn.z,Tn.y,0,-Vn.z,Vn.y,0,-Xn.z,Xn.y,Tn.z,0,-Tn.x,Vn.z,0,-Vn.x,Xn.z,0,-Xn.x,-Tn.y,Tn.x,0,-Vn.y,Vn.x,0,-Xn.y,Xn.x,0];return!ia(e,pi,gi,mi,Us)||(e=[1,0,0,0,1,0,0,0,1],!ia(e,pi,gi,mi,Us))?!1:(Ls.crossVectors(Tn,Vn),e=[Ls.x,Ls.y,Ls.z],ia(e,pi,gi,mi,Us))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ye).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ye).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(un[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),un[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),un[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),un[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),un[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),un[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),un[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),un[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(un),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},un=[new R,new R,new R,new R,new R,new R,new R,new R],Ye=new R,Ps=new _n,pi=new R,gi=new R,mi=new R,Tn=new R,Vn=new R,Xn=new R,Qi=new R,Us=new R,Ls=new R,Yn=new R;function ia(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Yn.fromArray(s,r);let o=i.x*Math.abs(Yn.x)+i.y*Math.abs(Yn.y)+i.z*Math.abs(Yn.z),c=t.dot(Yn),l=e.dot(Yn),u=n.dot(Yn);if(Math.max(-Math.max(c,l,u),Math.min(c,l,u))>o)return!1}return!0}var Tu=new _n,ji=new R,sa=new R,si=class{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Tu.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ji.subVectors(t,this.center);let e=ji.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(ji,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ji.copy(t.center).add(sa)),this.expandByPoint(ji.copy(t.center).sub(sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},dn=new R,ra=new R,Ds=new R,Rn=new R,aa=new R,Ns=new R,oa=new R,Io=class{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,dn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=dn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(dn.copy(this.origin).addScaledVector(this.direction,e),dn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){ra.copy(t).add(e).multiplyScalar(.5),Ds.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(ra);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ds),o=Rn.dot(this.direction),c=-Rn.dot(Ds),l=Rn.lengthSq(),u=Math.abs(1-a*a),d,h,p,m;if(u>0)if(d=a*c-o,h=a*o-c,m=r*u,d>=0)if(h>=-m)if(h<=m){let A=1/u;d*=A,h*=A,p=d*(d+a*h+2*o)+h*(a*d+h+2*c)+l}else h=r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h=-r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;else h<=-m?(d=Math.max(0,-(-a*r+o)),h=d>0?-r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l):h<=m?(d=0,h=Math.min(Math.max(-r,-c),r),p=h*(h+2*c)+l):(d=Math.max(0,-(a*r+o)),h=d>0?r:Math.min(Math.max(-r,-c),r),p=-d*d+h*(h+2*c)+l);else h=a>0?-r:r,d=Math.max(0,-(a*h+o)),p=-d*d+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,d),i&&i.copy(ra).addScaledVector(Ds,h),p}intersectSphere(t,e){dn.subVectors(t.center,this.origin);let n=dn.dot(this.direction),i=dn.dot(dn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,i=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,i=(t.min.x-h.x)*l),u>=0?(r=(t.min.y-h.y)*u,a=(t.max.y-h.y)*u):(r=(t.max.y-h.y)*u,a=(t.min.y-h.y)*u),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),d>=0?(o=(t.min.z-h.z)*d,c=(t.max.z-h.z)*d):(o=(t.max.z-h.z)*d,c=(t.min.z-h.z)*d),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,dn)!==null}intersectTriangle(t,e,n,i,r){aa.subVectors(e,t),Ns.subVectors(n,t),oa.crossVectors(aa,Ns);let a=this.direction.dot(oa),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);let c=o*this.direction.dot(Ns.crossVectors(Rn,Ns));if(c<0)return null;let l=o*this.direction.dot(aa.cross(Rn));if(l<0||c+l>a)return null;let u=-o*Rn.dot(oa);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class s{constructor(t,e,n,i,r,a,o,c,l,u,d,h,p,m,A,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,u,d,h,p,m,A,g)}set(t,e,n,i,r,a,o,c,l,u,d,h,p,m,A,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=u,f[10]=d,f[14]=h,f[3]=p,f[7]=m,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let h=a*u,p=a*d,m=o*u,A=o*d;e[0]=c*u,e[4]=-c*d,e[8]=l,e[1]=p+m*l,e[5]=h-A*l,e[9]=-o*c,e[2]=A-h*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let h=c*u,p=c*d,m=l*u,A=l*d;e[0]=h+A*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=p*o-m,e[6]=A+h*o,e[10]=a*c}else if(t.order==="ZXY"){let h=c*u,p=c*d,m=l*u,A=l*d;e[0]=h-A*o,e[4]=-a*d,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*u,e[9]=A-h*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let h=a*u,p=a*d,m=o*u,A=o*d;e[0]=c*u,e[4]=m*l-p,e[8]=h*l+A,e[1]=c*d,e[5]=A*l+h,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let h=a*c,p=a*l,m=o*c,A=o*l;e[0]=c*u,e[4]=A-h*d,e[8]=m*d+p,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-l*u,e[6]=p*d+m,e[10]=h-A*d}else if(t.order==="XZY"){let h=a*c,p=a*l,m=o*c,A=o*l;e[0]=c*u,e[4]=-d,e[8]=l*u,e[1]=h*d+A,e[5]=a*u,e[9]=p*d-m,e[2]=m*d-p,e[6]=o*u,e[10]=A*d+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vu,t,Ru)}lookAt(t,e,n){let i=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),Pn.crossVectors(n,Le),Pn.lengthSq()===0&&(Math.abs(n.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),Pn.crossVectors(n,Le)),Pn.normalize(),Fs.crossVectors(Le,Pn),i[0]=Pn.x,i[4]=Fs.x,i[8]=Le.x,i[1]=Pn.y,i[5]=Fs.y,i[9]=Le.y,i[2]=Pn.z,i[6]=Fs.z,i[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],u=n[1],d=n[5],h=n[9],p=n[13],m=n[2],A=n[6],g=n[10],f=n[14],_=n[3],v=n[7],x=n[11],U=n[15],E=i[0],w=i[4],V=i[8],M=i[12],C=i[1],T=i[5],k=i[9],F=i[13],z=i[2],Z=i[6],H=i[10],tt=i[14],G=i[3],ot=i[7],pt=i[11],Ct=i[15];return r[0]=a*E+o*C+c*z+l*G,r[4]=a*w+o*T+c*Z+l*ot,r[8]=a*V+o*k+c*H+l*pt,r[12]=a*M+o*F+c*tt+l*Ct,r[1]=u*E+d*C+h*z+p*G,r[5]=u*w+d*T+h*Z+p*ot,r[9]=u*V+d*k+h*H+p*pt,r[13]=u*M+d*F+h*tt+p*Ct,r[2]=m*E+A*C+g*z+f*G,r[6]=m*w+A*T+g*Z+f*ot,r[10]=m*V+A*k+g*H+f*pt,r[14]=m*M+A*F+g*tt+f*Ct,r[3]=_*E+v*C+x*z+U*G,r[7]=_*w+v*T+x*Z+U*ot,r[11]=_*V+v*k+x*H+U*pt,r[15]=_*M+v*F+x*tt+U*Ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],u=t[2],d=t[6],h=t[10],p=t[14],m=t[3],A=t[7],g=t[11],f=t[15];return m*(+r*c*d-i*l*d-r*o*h+n*l*h+i*o*p-n*c*p)+A*(+e*c*p-e*l*h+r*a*h-i*a*p+i*l*u-r*c*u)+g*(+e*l*d-e*o*p-r*a*d+n*a*p+r*o*u-n*l*u)+f*(-i*o*u-e*c*d+e*o*h+i*a*d-n*a*h+n*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],u=t[8],d=t[9],h=t[10],p=t[11],m=t[12],A=t[13],g=t[14],f=t[15],_=d*g*l-A*h*l+A*c*p-o*g*p-d*c*f+o*h*f,v=m*h*l-u*g*l-m*c*p+a*g*p+u*c*f-a*h*f,x=u*A*l-m*d*l+m*o*p-a*A*p-u*o*f+a*d*f,U=m*d*c-u*A*c-m*o*h+a*A*h+u*o*g-a*d*g,E=e*_+n*v+i*x+r*U;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let w=1/E;return t[0]=_*w,t[1]=(A*h*r-d*g*r-A*i*p+n*g*p+d*i*f-n*h*f)*w,t[2]=(o*g*r-A*c*r+A*i*l-n*g*l-o*i*f+n*c*f)*w,t[3]=(d*c*r-o*h*r-d*i*l+n*h*l+o*i*p-n*c*p)*w,t[4]=v*w,t[5]=(u*g*r-m*h*r+m*i*p-e*g*p-u*i*f+e*h*f)*w,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*f-e*c*f)*w,t[7]=(a*h*r-u*c*r+u*i*l-e*h*l-a*i*p+e*c*p)*w,t[8]=x*w,t[9]=(m*d*r-u*A*r-m*n*p+e*A*p+u*n*f-e*d*f)*w,t[10]=(a*A*r-m*o*r+m*n*l-e*A*l-a*n*f+e*o*f)*w,t[11]=(u*o*r-a*d*r-u*n*l+e*d*l+a*n*p-e*o*p)*w,t[12]=U*w,t[13]=(u*A*i-m*d*i+m*n*h-e*A*h-u*n*g+e*d*g)*w,t[14]=(m*o*i-a*A*i-m*n*c+e*A*c+a*n*g-e*o*g)*w,t[15]=(a*d*i-u*o*i+u*n*c-e*d*c-a*n*h+e*o*h)*w,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,u=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,u*o+n,u*c-i*a,0,l*c-i*o,u*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,u=a+a,d=o+o,h=r*l,p=r*u,m=r*d,A=a*u,g=a*d,f=o*d,_=c*l,v=c*u,x=c*d,U=n.x,E=n.y,w=n.z;return i[0]=(1-(A+f))*U,i[1]=(p+x)*U,i[2]=(m-v)*U,i[3]=0,i[4]=(p-x)*E,i[5]=(1-(h+f))*E,i[6]=(g+_)*E,i[7]=0,i[8]=(m+v)*w,i[9]=(g-_)*w,i[10]=(1-(h+A))*w,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=Ai.set(i[0],i[1],i[2]).length(),a=Ai.set(i[4],i[5],i[6]).length(),o=Ai.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Ze.copy(this);let l=1/r,u=1/a,d=1/o;return Ze.elements[0]*=l,Ze.elements[1]*=l,Ze.elements[2]*=l,Ze.elements[4]*=u,Ze.elements[5]*=u,Ze.elements[6]*=u,Ze.elements[8]*=d,Ze.elements[9]*=d,Ze.elements[10]*=d,e.setFromRotationMatrix(Ze),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=xn){let c=this.elements,l=2*r/(e-t),u=2*r/(n-i),d=(e+t)/(e-t),h=(n+i)/(n-i),p,m;if(o===xn)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===dr)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=xn){let c=this.elements,l=1/(e-t),u=1/(n-i),d=1/(a-r),h=(e+t)*l,p=(n+i)*u,m,A;if(o===xn)m=(a+r)*d,A=-2*d;else if(o===dr)m=r*d,A=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=A,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ai=new R,Ze=new ne,Vu=new R(0,0,0),Ru=new R(1,1,1),Pn=new R,Fs=new R,Le=new R,sl=new ne,rl=new an,ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],u=i[9],d=i[2],h=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(xe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-xe(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(xe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-xe(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(xe(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,l),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-xe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return sl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(sl,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return rl.setFromEuler(this),this.setFromQuaternion(rl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ke.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Pu=0,al=new R,xi=new an,fn=new ne,Bs=new R,Ji=new R,Uu=new R,Lu=new an,ol=new R(1,0,0),cl=new R(0,1,0),ll=new R(0,0,1),hl={type:"added"},Du={type:"removed"},yi={type:"childadded",child:null},ca={type:"childremoved",child:null},Ie=class s extends kn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=yn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new R,e=new ke,n=new an,i=new R(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ne},normalMatrix:{value:new zt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.multiply(xi),this}rotateOnWorldAxis(t,e){return xi.setFromAxisAngle(t,e),this.quaternion.premultiply(xi),this}rotateX(t){return this.rotateOnAxis(ol,t)}rotateY(t){return this.rotateOnAxis(cl,t)}rotateZ(t){return this.rotateOnAxis(ll,t)}translateOnAxis(t,e){return al.copy(t).applyQuaternion(this.quaternion),this.position.add(al.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ol,t)}translateY(t){return this.translateOnAxis(cl,t)}translateZ(t){return this.translateOnAxis(ll,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(fn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Bs.copy(t):Bs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?fn.lookAt(Ji,Bs,this.up):fn.lookAt(Bs,Ji,this.up),this.quaternion.setFromRotationMatrix(fn),i&&(fn.extractRotation(i.matrixWorld),xi.setFromRotationMatrix(fn),this.quaternion.premultiply(xi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(hl),yi.child=t,this.dispatchEvent(yi),yi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Du),ca.child=t,this.dispatchEvent(ca),ca.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),fn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),fn.multiply(t.parent.matrixWorld)),t.applyMatrix4(fn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(hl),yi.child=t,this.dispatchEvent(yi),yi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,t,Uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ji,Lu,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,u=c.length;l<u;l++){let d=c[l];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),u=a(t.images),d=a(t.shapes),h=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),u.length>0&&(n.images=u),d.length>0&&(n.shapes=d),h.length>0&&(n.skeletons=h),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let u=o[l];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};Ie.DEFAULT_UP=new R(0,1,0);Ie.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ie.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ke=new R,pn=new R,la=new R,gn=new R,Ci=new R,vi=new R,ul=new R,ha=new R,ua=new R,da=new R,fa=new de,pa=new de,ga=new de,Nn=class s{constructor(t=new R,e=new R,n=new R){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),Ke.subVectors(t,e),i.cross(Ke);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){Ke.subVectors(i,e),pn.subVectors(n,e),la.subVectors(t,e);let a=Ke.dot(Ke),o=Ke.dot(pn),c=Ke.dot(la),l=pn.dot(pn),u=pn.dot(la),d=a*l-o*o;if(d===0)return r.set(0,0,0),null;let h=1/d,p=(l*c-o*u)*h,m=(a*u-o*c)*h;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,gn)===null?!1:gn.x>=0&&gn.y>=0&&gn.x+gn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,gn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,gn.x),c.addScaledVector(a,gn.y),c.addScaledVector(o,gn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return fa.setScalar(0),pa.setScalar(0),ga.setScalar(0),fa.fromBufferAttribute(t,e),pa.fromBufferAttribute(t,n),ga.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(fa,r.x),a.addScaledVector(pa,r.y),a.addScaledVector(ga,r.z),a}static isFrontFacing(t,e,n,i){return Ke.subVectors(n,e),pn.subVectors(t,e),Ke.cross(pn).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ke.subVectors(this.c,this.b),pn.subVectors(this.a,this.b),Ke.cross(pn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;Ci.subVectors(i,n),vi.subVectors(r,n),ha.subVectors(t,n);let c=Ci.dot(ha),l=vi.dot(ha);if(c<=0&&l<=0)return e.copy(n);ua.subVectors(t,i);let u=Ci.dot(ua),d=vi.dot(ua);if(u>=0&&d<=u)return e.copy(i);let h=c*d-u*l;if(h<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(n).addScaledVector(Ci,a);da.subVectors(t,r);let p=Ci.dot(da),m=vi.dot(da);if(m>=0&&p<=m)return e.copy(r);let A=p*l-c*m;if(A<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(vi,o);let g=u*m-p*d;if(g<=0&&d-u>=0&&p-m>=0)return ul.subVectors(r,i),o=(d-u)/(d-u+(p-m)),e.copy(i).addScaledVector(ul,o);let f=1/(g+A+h);return a=A*f,o=h*f,e.copy(n).addScaledVector(Ci,a).addScaledVector(vi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Un={h:0,s:0,l:0},Os={h:0,s:0,l:0};function ma(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Gt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=we){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Yt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Yt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Yt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Yt.workingColorSpace){if(t=Iu(t,1),e=xe(e,0,1),n=xe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ma(a,r,t+1/3),this.g=ma(a,r,t),this.b=ma(a,r,t-1/3)}return Yt.toWorkingColorSpace(this,i),this}setStyle(t,e=we){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=we){let n=dh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=Di(t.r),this.g=Di(t.g),this.b=Di(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=we){return Yt.fromWorkingColorSpace(ve.copy(this),t),Math.round(xe(ve.r*255,0,255))*65536+Math.round(xe(ve.g*255,0,255))*256+Math.round(xe(ve.b*255,0,255))}getHexString(t=we){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Yt.workingColorSpace){Yt.fromWorkingColorSpace(ve.copy(this),e);let n=ve.r,i=ve.g,r=ve.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,u=(o+a)/2;if(o===a)c=0,l=0;else{let d=a-o;switch(l=u<=.5?d/(a+o):d/(2-a-o),a){case n:c=(i-r)/d+(i<r?6:0);break;case i:c=(r-n)/d+2;break;case r:c=(n-i)/d+4;break}c/=6}return t.h=c,t.s=l,t.l=u,t}getRGB(t,e=Yt.workingColorSpace){return Yt.fromWorkingColorSpace(ve.copy(this),e),t.r=ve.r,t.g=ve.g,t.b=ve.b,t}getStyle(t=we){Yt.fromWorkingColorSpace(ve.copy(this),t);let e=ve.r,n=ve.g,i=ve.b;return t!==we?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Un),this.setHSL(Un.h+t,Un.s+e,Un.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Un),t.getHSL(Os);let n=$r(Un.h,Os.h,e),i=$r(Un.s,Os.s,e),r=$r(Un.l,Os.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},ve=new Gt;Gt.NAMES=dh;var Nu=0,Hn=class extends kn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Nu++}),this.uuid=yn(),this.name="",this.blending=Ui,this.side=zn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ra,this.blendDst=Pa,this.blendEquation=$n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Gt(0,0,0),this.blendAlpha=0,this.depthFunc=Fi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Kc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ui&&(n.blending=this.blending),this.side!==zn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ra&&(n.blendSrc=this.blendSrc),this.blendDst!==Pa&&(n.blendDst=this.blendDst),this.blendEquation!==$n&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Fi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Kc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(n.stencilFail=this.stencilFail),this.stencilZFail!==di&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},He=class extends Hn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Gt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.combine=Jl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fe=new R,zs=new st,Ve=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ao,this.updateRanges=[],this.gpuType=rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)zs.fromBufferAttribute(this,e),zs.applyMatrix3(t),this.setXY(e,zs.x,zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=nn(e,this.array)),e}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=nn(e,this.array)),e}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=nn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=nn(e,this.array)),e}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ao&&(t.usage=this.usage),t}};var Ar=class extends Ve{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var xr=class extends Ve{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var he=class extends Ve{constructor(t,e,n){super(new Float32Array(t),e,n)}},Fu=0,ze=new ne,Aa=new Ie,Ii=new R,De=new _n,$i=new _n,me=new R,Fe=class s extends kn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Fu++}),this.uuid=yn(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uh(t)?xr:Ar)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new zt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ze.makeRotationFromQuaternion(t),this.applyMatrix4(ze),this}rotateX(t){return ze.makeRotationX(t),this.applyMatrix4(ze),this}rotateY(t){return ze.makeRotationY(t),this.applyMatrix4(ze),this}rotateZ(t){return ze.makeRotationZ(t),this.applyMatrix4(ze),this}translate(t,e,n){return ze.makeTranslation(t,e,n),this.applyMatrix4(ze),this}scale(t,e,n){return ze.makeScale(t,e,n),this.applyMatrix4(ze),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new he(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _n);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];De.setFromBufferAttribute(r),this.morphTargetsRelative?(me.addVectors(this.boundingBox.min,De.min),this.boundingBox.expandByPoint(me),me.addVectors(this.boundingBox.max,De.max),this.boundingBox.expandByPoint(me)):(this.boundingBox.expandByPoint(De.min),this.boundingBox.expandByPoint(De.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){let n=this.boundingSphere.center;if(De.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(me.addVectors(De.min,$i.min),De.expandByPoint(me),me.addVectors(De.max,$i.max),De.expandByPoint(me)):(De.expandByPoint($i.min),De.expandByPoint($i.max))}De.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)me.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(me));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,u=o.count;l<u;l++)me.fromBufferAttribute(o,l),c&&(Ii.fromBufferAttribute(t,l),me.add(Ii)),i=Math.max(i,n.distanceToSquared(me))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ve(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let V=0;V<n.count;V++)o[V]=new R,c[V]=new R;let l=new R,u=new R,d=new R,h=new st,p=new st,m=new st,A=new R,g=new R;function f(V,M,C){l.fromBufferAttribute(n,V),u.fromBufferAttribute(n,M),d.fromBufferAttribute(n,C),h.fromBufferAttribute(r,V),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,C),u.sub(l),d.sub(l),p.sub(h),m.sub(h);let T=1/(p.x*m.y-m.x*p.y);isFinite(T)&&(A.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(T),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(T),o[V].add(A),o[M].add(A),o[C].add(A),c[V].add(g),c[M].add(g),c[C].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let V=0,M=_.length;V<M;++V){let C=_[V],T=C.start,k=C.count;for(let F=T,z=T+k;F<z;F+=3)f(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let v=new R,x=new R,U=new R,E=new R;function w(V){U.fromBufferAttribute(i,V),E.copy(U);let M=o[V];v.copy(M),v.sub(U.multiplyScalar(U.dot(M))).normalize(),x.crossVectors(E,M);let T=x.dot(c[V])<0?-1:1;a.setXYZW(V,v.x,v.y,v.z,T)}for(let V=0,M=_.length;V<M;++V){let C=_[V],T=C.start,k=C.count;for(let F=T,z=T+k;F<z;F+=3)w(t.getX(F+0)),w(t.getX(F+1)),w(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ve(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,p=n.count;h<p;h++)n.setXYZ(h,0,0,0);let i=new R,r=new R,a=new R,o=new R,c=new R,l=new R,u=new R,d=new R;if(t)for(let h=0,p=t.count;h<p;h+=3){let m=t.getX(h+0),A=t.getX(h+1),g=t.getX(h+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),o.add(u),c.add(u),l.add(u),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,p=e.count;h<p;h+=3)i.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),a.fromBufferAttribute(e,h+2),u.subVectors(a,r),d.subVectors(i,r),u.cross(d),n.setXYZ(h+0,u.x,u.y,u.z),n.setXYZ(h+1,u.x,u.y,u.z),n.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)me.fromBufferAttribute(t,e),me.normalize(),t.setXYZ(e,me.x,me.y,me.z)}toNonIndexed(){function t(o,c){let l=o.array,u=o.itemSize,d=o.normalized,h=new l.constructor(c.length*u),p=0,m=0;for(let A=0,g=c.length;A<g;A++){o.isInterleavedBufferAttribute?p=c[A]*o.data.stride+o.offset:p=c[A]*u;for(let f=0;f<u;f++)h[m++]=l[p++]}return new Ve(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let u=0,d=l.length;u<d;u++){let h=l[u],p=t(h,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],u=[];for(let d=0,h=l.length;d<h;d++){let p=l[d];u.push(p.toJSON(t.data))}u.length>0&&(i[c]=u,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let u=i[l];this.setAttribute(l,u.clone(e))}let r=t.morphAttributes;for(let l in r){let u=[],d=r[l];for(let h=0,p=d.length;h<p;h++)u.push(d[h].clone(e));this.morphAttributes[l]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,u=a.length;l<u;l++){let d=a[l];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},dl=new ne,Zn=new Io,ks=new si,fl=new R,Hs=new R,Gs=new R,Ws=new R,xa=new R,qs=new R,pl=new R,Xs=new R,Ut=class extends Ie{constructor(t=new Fe,e=new He){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){qs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let u=o[c],d=r[c];u!==0&&(xa.fromBufferAttribute(d,t),a?qs.addScaledVector(xa,u):qs.addScaledVector(xa.sub(e),u))}e.add(qs)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ks.copy(n.boundingSphere),ks.applyMatrix4(r),Zn.copy(t.ray).recast(t.near),!(ks.containsPoint(Zn.origin)===!1&&(Zn.intersectSphere(ks,fl)===null||Zn.origin.distanceToSquared(fl)>(t.far-t.near)**2))&&(dl.copy(r).invert(),Zn.copy(t.ray).applyMatrix4(dl),!(n.boundingBox!==null&&Zn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Zn)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,h=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=h.length;m<A;m++){let g=h[m],f=a[g.materialIndex],_=Math.max(g.start,p.start),v=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,U=v;x<U;x+=3){let E=o.getX(x),w=o.getX(x+1),V=o.getX(x+2);i=Ys(this,f,t,n,l,u,d,E,w,V),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let _=o.getX(g),v=o.getX(g+1),x=o.getX(g+2);i=Ys(this,a,t,n,l,u,d,_,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,A=h.length;m<A;m++){let g=h[m],f=a[g.materialIndex],_=Math.max(g.start,p.start),v=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=_,U=v;x<U;x+=3){let E=x,w=x+1,V=x+2;i=Ys(this,f,t,n,l,u,d,E,w,V),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(c.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let _=g,v=g+1,x=g+2;i=Ys(this,a,t,n,l,u,d,_,v,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Bu(s,t,e,n,i,r,a,o){let c;if(t.side===Te?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===zn,o),c===null)return null;Xs.copy(o),Xs.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Xs);return l<e.near||l>e.far?null:{distance:l,point:Xs.clone(),object:s}}function Ys(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,Hs),s.getVertexPosition(c,Gs),s.getVertexPosition(l,Ws);let u=Bu(s,t,e,n,Hs,Gs,Ws,pl);if(u){let d=new R;Nn.getBarycoord(pl,Hs,Gs,Ws,d),i&&(u.uv=Nn.getInterpolatedAttribute(i,o,c,l,d,new st)),r&&(u.uv1=Nn.getInterpolatedAttribute(r,o,c,l,d,new st)),a&&(u.normal=Nn.getInterpolatedAttribute(a,o,c,l,d,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a:o,b:c,c:l,normal:new R,materialIndex:0};Nn.getNormal(Hs,Gs,Ws,h.normal),u.face=h,u.barycoord=d}return u}var Be=class s extends Fe{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],u=[],d=[],h=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new he(l,3)),this.setAttribute("normal",new he(u,3)),this.setAttribute("uv",new he(d,2));function m(A,g,f,_,v,x,U,E,w,V,M){let C=x/w,T=U/V,k=x/2,F=U/2,z=E/2,Z=w+1,H=V+1,tt=0,G=0,ot=new R;for(let pt=0;pt<H;pt++){let Ct=pt*T-F;for(let Ft=0;Ft<Z;Ft++){let Qt=Ft*C-k;ot[A]=Qt*_,ot[g]=Ct*v,ot[f]=z,l.push(ot.x,ot.y,ot.z),ot[A]=0,ot[g]=0,ot[f]=E>0?1:-1,u.push(ot.x,ot.y,ot.z),d.push(Ft/w),d.push(1-pt/V),tt+=1}}for(let pt=0;pt<V;pt++)for(let Ct=0;Ct<w;Ct++){let Ft=h+Ct+Z*pt,Qt=h+Ct+Z*(pt+1),Y=h+(Ct+1)+Z*(pt+1),nt=h+(Ct+1)+Z*pt;c.push(Ft,Qt,nt),c.push(Qt,Y,nt),G+=6}o.addGroup(p,G,M),p+=G,h+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Gi(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Me(s){let t={};for(let e=0;e<s.length;e++){let n=Gi(s[e]);for(let i in n)t[i]=n[i]}return t}function Ou(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fh(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Yt.workingColorSpace}var zu={clone:Gi,merge:Me},ku=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Hu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends Hn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ku,this.fragmentShader=Hu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Gi(t.uniforms),this.uniformsGroups=Ou(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},yr=class extends Ie{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new R,gl=new st,ml=new st,Se=class extends yr{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=xo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Jr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return xo*2*Math.atan(Math.tan(Jr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,gl,ml),e.subVectors(ml,gl)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Jr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},_i=-90,Mi=1,_o=class extends Ie{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Se(_i,Mi,t,e);i.layers=this.layers,this.add(i);let r=new Se(_i,Mi,t,e);r.layers=this.layers,this.add(r);let a=new Se(_i,Mi,t,e);a.layers=this.layers,this.add(a);let o=new Se(_i,Mi,t,e);o.layers=this.layers,this.add(o);let c=new Se(_i,Mi,t,e);c.layers=this.layers,this.add(c);let l=new Se(_i,Mi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===xn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===dr)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,u]=this.children,d=t.getRenderTarget(),h=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,i),t.render(e,u),t.setRenderTarget(d,h,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Cr=class extends Re{constructor(t,e,n,i,r,a,o,c,l,u){t=t!==void 0?t:[],e=e!==void 0?e:Bi,super(t,e,n,i,r,a,o,c,l,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Mo=class extends In{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Cr(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new Be(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Gi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Te,blending:Fn});r.uniforms.tEquirect.value=e;let a=new Ut(i,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=sn),new _o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},ya=new R,Gu=new R,Wu=new zt,An=class{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=ya.subVectors(n,e).cross(Gu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ya),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Wu.getNormalMatrix(t),i=this.coplanarPoint(ya).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Kn=new si,Zs=new R,us=class{constructor(t=new An,e=new An,n=new An,i=new An,r=new An,a=new An){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=xn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],u=i[5],d=i[6],h=i[7],p=i[8],m=i[9],A=i[10],g=i[11],f=i[12],_=i[13],v=i[14],x=i[15];if(n[0].setComponents(c-r,h-l,g-p,x-f).normalize(),n[1].setComponents(c+r,h+l,g+p,x+f).normalize(),n[2].setComponents(c+a,h+u,g+m,x+_).normalize(),n[3].setComponents(c-a,h-u,g-m,x-_).normalize(),n[4].setComponents(c-o,h-d,g-A,x-v).normalize(),e===xn)n[5].setComponents(c+o,h+d,g+A,x+v).normalize();else if(e===dr)n[5].setComponents(o,d,A,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Kn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Kn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Kn)}intersectsSprite(t){return Kn.center.set(0,0,0),Kn.radius=.7071067811865476,Kn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Kn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(Zs.x=i.normal.x>0?t.max.x:t.min.x,Zs.y=i.normal.y>0?t.max.y:t.min.y,Zs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(Zs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function ph(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function qu(s){let t=new WeakMap;function e(o,c){let l=o.array,u=o.usage,d=l.byteLength,h=s.createBuffer();s.bindBuffer(c,h),s.bufferData(c,l,u),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:d}}function n(o,c,l){let u=c.array,d=c.updateRanges;if(s.bindBuffer(l,o),d.length===0)s.bufferSubData(l,0,u);else{d.sort((p,m)=>p.start-m.start);let h=0;for(let p=1;p<d.length;p++){let m=d[h],A=d[p];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++h,d[h]=A)}d.length=h+1;for(let p=0,m=d.length;p<m;p++){let A=d[p];s.bufferSubData(l,A.start*u.BYTES_PER_ELEMENT,u,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let u=t.get(o);(!u||u.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var Mn=class s extends Fe{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,u=c+1,d=t/o,h=e/c,p=[],m=[],A=[],g=[];for(let f=0;f<u;f++){let _=f*h-a;for(let v=0;v<l;v++){let x=v*d-r;m.push(x,-_,0),A.push(0,0,1),g.push(v/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let _=0;_<o;_++){let v=_+l*f,x=_+l*(f+1),U=_+1+l*(f+1),E=_+1+l*f;p.push(v,x,E),p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(A,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Xu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Yu=`#ifdef USE_ALPHAHASH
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
#endif`,Zu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ku=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Qu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ju=`#ifdef USE_AOMAP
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
#endif`,$u=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,td=`#ifdef USE_BATCHING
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
#endif`,ed=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,nd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,id=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,rd=`#ifdef USE_IRIDESCENCE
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
#endif`,ad=`#ifdef USE_BUMPMAP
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
#endif`,od=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ld=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,hd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ud=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,fd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,pd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gd=`#define PI 3.141592653589793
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
} // validated`,md=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ad=`vec3 transformedNormal = objectNormal;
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
#endif`,xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,yd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Cd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,vd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Id="gl_FragColor = linearToOutputTexel( gl_FragColor );",_d=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Md=`#ifdef USE_ENVMAP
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
#endif`,Sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,bd=`#ifdef USE_ENVMAP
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
#endif`,Ed=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,wd=`#ifdef USE_ENVMAP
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
#endif`,Td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Vd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Rd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Pd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ud=`#ifdef USE_GRADIENTMAP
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
}`,Ld=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Dd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Nd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Fd=`uniform bool receiveShadow;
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
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,Od=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,zd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,kd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Gd=`PhysicalMaterial material;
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
#endif`,Wd=`struct PhysicalMaterial {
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
}`,qd=`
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
#endif`,Xd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Yd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Zd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Qd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Jd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,$d=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,tf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,ef=`#if defined( USE_POINTS_UV )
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
#endif`,nf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,sf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,rf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,af=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,of=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,cf=`#ifdef USE_MORPHTARGETS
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
#endif`,lf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,hf=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,uf=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,df=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ff=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,pf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,gf=`#ifdef USE_NORMALMAP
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
#endif`,mf=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Af=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,xf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,yf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Cf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,vf=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,If=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,_f=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Mf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Sf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,bf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Ef=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,wf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Tf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Rf=`float getShadowMask() {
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
}`,Pf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Uf=`#ifdef USE_SKINNING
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
#endif`,Lf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Df=`#ifdef USE_SKINNING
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
#endif`,Nf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ff=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Bf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Of=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,zf=`#ifdef USE_TRANSMISSION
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
#endif`,kf=`#ifdef USE_TRANSMISSION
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
#endif`,Hf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Gf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Wf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,qf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Xf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Yf=`uniform sampler2D t2D;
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
}`,Zf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Kf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,jf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Jf=`#include <common>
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
}`,$f=`#if DEPTH_PACKING == 3200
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
}`,tp=`#define DISTANCE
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
}`,ep=`#define DISTANCE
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
}`,np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ip=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sp=`uniform float scale;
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
}`,rp=`uniform vec3 diffuse;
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
}`,ap=`#include <common>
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
}`,op=`uniform vec3 diffuse;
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
}`,cp=`#define LAMBERT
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
}`,lp=`#define LAMBERT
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
}`,hp=`#define MATCAP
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
}`,up=`#define MATCAP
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
}`,dp=`#define NORMAL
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
}`,fp=`#define NORMAL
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
}`,pp=`#define PHONG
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
}`,gp=`#define PHONG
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
}`,mp=`#define STANDARD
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
}`,Ap=`#define STANDARD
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
}`,xp=`#define TOON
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
}`,yp=`#define TOON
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
}`,Cp=`uniform float size;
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
}`,vp=`uniform vec3 diffuse;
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
}`,Ip=`#include <common>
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
}`,_p=`uniform vec3 color;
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
}`,Mp=`uniform float rotation;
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
}`,Sp=`uniform vec3 diffuse;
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
}`,Ht={alphahash_fragment:Xu,alphahash_pars_fragment:Yu,alphamap_fragment:Zu,alphamap_pars_fragment:Ku,alphatest_fragment:Qu,alphatest_pars_fragment:ju,aomap_fragment:Ju,aomap_pars_fragment:$u,batching_pars_vertex:td,batching_vertex:ed,begin_vertex:nd,beginnormal_vertex:id,bsdfs:sd,iridescence_fragment:rd,bumpmap_pars_fragment:ad,clipping_planes_fragment:od,clipping_planes_pars_fragment:cd,clipping_planes_pars_vertex:ld,clipping_planes_vertex:hd,color_fragment:ud,color_pars_fragment:dd,color_pars_vertex:fd,color_vertex:pd,common:gd,cube_uv_reflection_fragment:md,defaultnormal_vertex:Ad,displacementmap_pars_vertex:xd,displacementmap_vertex:yd,emissivemap_fragment:Cd,emissivemap_pars_fragment:vd,colorspace_fragment:Id,colorspace_pars_fragment:_d,envmap_fragment:Md,envmap_common_pars_fragment:Sd,envmap_pars_fragment:bd,envmap_pars_vertex:Ed,envmap_physical_pars_fragment:Bd,envmap_vertex:wd,fog_vertex:Td,fog_pars_vertex:Vd,fog_fragment:Rd,fog_pars_fragment:Pd,gradientmap_pars_fragment:Ud,lightmap_pars_fragment:Ld,lights_lambert_fragment:Dd,lights_lambert_pars_fragment:Nd,lights_pars_begin:Fd,lights_toon_fragment:Od,lights_toon_pars_fragment:zd,lights_phong_fragment:kd,lights_phong_pars_fragment:Hd,lights_physical_fragment:Gd,lights_physical_pars_fragment:Wd,lights_fragment_begin:qd,lights_fragment_maps:Xd,lights_fragment_end:Yd,logdepthbuf_fragment:Zd,logdepthbuf_pars_fragment:Kd,logdepthbuf_pars_vertex:Qd,logdepthbuf_vertex:jd,map_fragment:Jd,map_pars_fragment:$d,map_particle_fragment:tf,map_particle_pars_fragment:ef,metalnessmap_fragment:nf,metalnessmap_pars_fragment:sf,morphinstance_vertex:rf,morphcolor_vertex:af,morphnormal_vertex:of,morphtarget_pars_vertex:cf,morphtarget_vertex:lf,normal_fragment_begin:hf,normal_fragment_maps:uf,normal_pars_fragment:df,normal_pars_vertex:ff,normal_vertex:pf,normalmap_pars_fragment:gf,clearcoat_normal_fragment_begin:mf,clearcoat_normal_fragment_maps:Af,clearcoat_pars_fragment:xf,iridescence_pars_fragment:yf,opaque_fragment:Cf,packing:vf,premultiplied_alpha_fragment:If,project_vertex:_f,dithering_fragment:Mf,dithering_pars_fragment:Sf,roughnessmap_fragment:bf,roughnessmap_pars_fragment:Ef,shadowmap_pars_fragment:wf,shadowmap_pars_vertex:Tf,shadowmap_vertex:Vf,shadowmask_pars_fragment:Rf,skinbase_vertex:Pf,skinning_pars_vertex:Uf,skinning_vertex:Lf,skinnormal_vertex:Df,specularmap_fragment:Nf,specularmap_pars_fragment:Ff,tonemapping_fragment:Bf,tonemapping_pars_fragment:Of,transmission_fragment:zf,transmission_pars_fragment:kf,uv_pars_fragment:Hf,uv_pars_vertex:Gf,uv_vertex:Wf,worldpos_vertex:qf,background_vert:Xf,background_frag:Yf,backgroundCube_vert:Zf,backgroundCube_frag:Kf,cube_vert:Qf,cube_frag:jf,depth_vert:Jf,depth_frag:$f,distanceRGBA_vert:tp,distanceRGBA_frag:ep,equirect_vert:np,equirect_frag:ip,linedashed_vert:sp,linedashed_frag:rp,meshbasic_vert:ap,meshbasic_frag:op,meshlambert_vert:cp,meshlambert_frag:lp,meshmatcap_vert:hp,meshmatcap_frag:up,meshnormal_vert:dp,meshnormal_frag:fp,meshphong_vert:pp,meshphong_frag:gp,meshphysical_vert:mp,meshphysical_frag:Ap,meshtoon_vert:xp,meshtoon_frag:yp,points_vert:Cp,points_frag:vp,shadow_vert:Ip,shadow_frag:_p,sprite_vert:Mp,sprite_frag:Sp},ct={common:{diffuse:{value:new Gt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new st(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Gt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Gt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Gt(16777215)},opacity:{value:1},center:{value:new st(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},en={basic:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.fog]),vertexShader:Ht.meshbasic_vert,fragmentShader:Ht.meshbasic_frag},lambert:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshlambert_vert,fragmentShader:Ht.meshlambert_frag},phong:{uniforms:Me([ct.common,ct.specularmap,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,ct.lights,{emissive:{value:new Gt(0)},specular:{value:new Gt(1118481)},shininess:{value:30}}]),vertexShader:Ht.meshphong_vert,fragmentShader:Ht.meshphong_frag},standard:{uniforms:Me([ct.common,ct.envmap,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.roughnessmap,ct.metalnessmap,ct.fog,ct.lights,{emissive:{value:new Gt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag},toon:{uniforms:Me([ct.common,ct.aomap,ct.lightmap,ct.emissivemap,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.gradientmap,ct.fog,ct.lights,{emissive:{value:new Gt(0)}}]),vertexShader:Ht.meshtoon_vert,fragmentShader:Ht.meshtoon_frag},matcap:{uniforms:Me([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,ct.fog,{matcap:{value:null}}]),vertexShader:Ht.meshmatcap_vert,fragmentShader:Ht.meshmatcap_frag},points:{uniforms:Me([ct.points,ct.fog]),vertexShader:Ht.points_vert,fragmentShader:Ht.points_frag},dashed:{uniforms:Me([ct.common,ct.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Ht.linedashed_vert,fragmentShader:Ht.linedashed_frag},depth:{uniforms:Me([ct.common,ct.displacementmap]),vertexShader:Ht.depth_vert,fragmentShader:Ht.depth_frag},normal:{uniforms:Me([ct.common,ct.bumpmap,ct.normalmap,ct.displacementmap,{opacity:{value:1}}]),vertexShader:Ht.meshnormal_vert,fragmentShader:Ht.meshnormal_frag},sprite:{uniforms:Me([ct.sprite,ct.fog]),vertexShader:Ht.sprite_vert,fragmentShader:Ht.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Ht.background_vert,fragmentShader:Ht.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Ht.backgroundCube_vert,fragmentShader:Ht.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Ht.cube_vert,fragmentShader:Ht.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Ht.equirect_vert,fragmentShader:Ht.equirect_frag},distanceRGBA:{uniforms:Me([ct.common,ct.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Ht.distanceRGBA_vert,fragmentShader:Ht.distanceRGBA_frag},shadow:{uniforms:Me([ct.lights,ct.fog,{color:{value:new Gt(0)},opacity:{value:1}}]),vertexShader:Ht.shadow_vert,fragmentShader:Ht.shadow_frag}};en.physical={uniforms:Me([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new st(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Gt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new st},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Gt(0)},specularColor:{value:new Gt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new st},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Ht.meshphysical_vert,fragmentShader:Ht.meshphysical_frag};var Ks={r:0,b:0,g:0},Qn=new ke,bp=new ne;function Ep(s,t,e,n,i,r,a){let o=new Gt(0),c=r===!0?0:1,l,u,d=null,h=0,p=null;function m(_){let v=_.isScene===!0?_.background:null;return v&&v.isTexture&&(v=(_.backgroundBlurriness>0?e:t).get(v)),v}function A(_){let v=!1,x=m(_);x===null?f(o,c):x&&x.isColor&&(f(x,1),v=!0);let U=s.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||v)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(_,v){let x=m(v);x&&(x.isCubeTexture||x.mapping===zr)?(u===void 0&&(u=new Ut(new Be(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Gi(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Te,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(U,E,w){this.matrixWorld.copyPosition(w.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),Qn.copy(v.backgroundRotation),Qn.x*=-1,Qn.y*=-1,Qn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Qn.y*=-1,Qn.z*=-1),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=v.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(bp.makeRotationFromEuler(Qn)),u.material.toneMapped=Yt.getTransfer(x.colorSpace)!==te,(d!==x||h!==x.version||p!==s.toneMapping)&&(u.material.needsUpdate=!0,d=x,h=x.version,p=s.toneMapping),u.layers.enableAll(),_.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Ut(new Mn(2,2),new on({name:"BackgroundMaterial",uniforms:Gi(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=v.backgroundIntensity,l.material.toneMapped=Yt.getTransfer(x.colorSpace)!==te,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(d!==x||h!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,d=x,h=x.version,p=s.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function f(_,v){_.getRGB(Ks,fh(s)),n.buffers.color.setClear(Ks.r,Ks.g,Ks.b,v,a)}return{getClearColor:function(){return o},setClearColor:function(_,v=1){o.set(_),c=v,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,f(o,c)},render:A,addToRenderList:g}}function wp(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=h(null),r=i,a=!1;function o(C,T,k,F,z){let Z=!1,H=d(F,k,T);r!==H&&(r=H,l(r.object)),Z=p(C,F,k,z),Z&&m(C,F,k,z),z!==null&&t.update(z,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(C,T,k,F),z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return s.createVertexArray()}function l(C){return s.bindVertexArray(C)}function u(C){return s.deleteVertexArray(C)}function d(C,T,k){let F=k.wireframe===!0,z=n[C.id];z===void 0&&(z={},n[C.id]=z);let Z=z[T.id];Z===void 0&&(Z={},z[T.id]=Z);let H=Z[F];return H===void 0&&(H=h(c()),Z[F]=H),H}function h(C){let T=[],k=[],F=[];for(let z=0;z<e;z++)T[z]=0,k[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:k,attributeDivisors:F,object:C,attributes:{},index:null}}function p(C,T,k,F){let z=r.attributes,Z=T.attributes,H=0,tt=k.getAttributes();for(let G in tt)if(tt[G].location>=0){let pt=z[G],Ct=Z[G];if(Ct===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(Ct=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(Ct=C.instanceColor)),pt===void 0||pt.attribute!==Ct||Ct&&pt.data!==Ct.data)return!0;H++}return r.attributesNum!==H||r.index!==F}function m(C,T,k,F){let z={},Z=T.attributes,H=0,tt=k.getAttributes();for(let G in tt)if(tt[G].location>=0){let pt=Z[G];pt===void 0&&(G==="instanceMatrix"&&C.instanceMatrix&&(pt=C.instanceMatrix),G==="instanceColor"&&C.instanceColor&&(pt=C.instanceColor));let Ct={};Ct.attribute=pt,pt&&pt.data&&(Ct.data=pt.data),z[G]=Ct,H++}r.attributes=z,r.attributesNum=H,r.index=F}function A(){let C=r.newAttributes;for(let T=0,k=C.length;T<k;T++)C[T]=0}function g(C){f(C,0)}function f(C,T){let k=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;k[C]=1,F[C]===0&&(s.enableVertexAttribArray(C),F[C]=1),z[C]!==T&&(s.vertexAttribDivisor(C,T),z[C]=T)}function _(){let C=r.newAttributes,T=r.enabledAttributes;for(let k=0,F=T.length;k<F;k++)T[k]!==C[k]&&(s.disableVertexAttribArray(k),T[k]=0)}function v(C,T,k,F,z,Z,H){H===!0?s.vertexAttribIPointer(C,T,k,z,Z):s.vertexAttribPointer(C,T,k,F,z,Z)}function x(C,T,k,F){A();let z=F.attributes,Z=k.getAttributes(),H=T.defaultAttributeValues;for(let tt in Z){let G=Z[tt];if(G.location>=0){let ot=z[tt];if(ot===void 0&&(tt==="instanceMatrix"&&C.instanceMatrix&&(ot=C.instanceMatrix),tt==="instanceColor"&&C.instanceColor&&(ot=C.instanceColor)),ot!==void 0){let pt=ot.normalized,Ct=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;let Qt=Ft.buffer,Y=Ft.type,nt=Ft.bytesPerElement,vt=Y===s.INT||Y===s.UNSIGNED_INT||ot.gpuType===oc;if(ot.isInterleavedBufferAttribute){let rt=ot.data,Tt=rt.stride,Dt=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let Pt=0;Pt<G.locationSize;Pt++)f(G.location+Pt,rt.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Pt=0;Pt<G.locationSize;Pt++)g(G.location+Pt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let Pt=0;Pt<G.locationSize;Pt++)v(G.location+Pt,Ct/G.locationSize,Y,pt,Tt*nt,(Dt+Ct/G.locationSize*Pt)*nt,vt)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,ot.meshPerAttribute);C.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<G.locationSize;rt++)g(G.location+rt);s.bindBuffer(s.ARRAY_BUFFER,Qt);for(let rt=0;rt<G.locationSize;rt++)v(G.location+rt,Ct/G.locationSize,Y,pt,Ct*nt,Ct/G.locationSize*rt*nt,vt)}}else if(H!==void 0){let pt=H[tt];if(pt!==void 0)switch(pt.length){case 2:s.vertexAttrib2fv(G.location,pt);break;case 3:s.vertexAttrib3fv(G.location,pt);break;case 4:s.vertexAttrib4fv(G.location,pt);break;default:s.vertexAttrib1fv(G.location,pt)}}}}_()}function U(){V();for(let C in n){let T=n[C];for(let k in T){let F=T[k];for(let z in F)u(F[z].object),delete F[z];delete T[k]}delete n[C]}}function E(C){if(n[C.id]===void 0)return;let T=n[C.id];for(let k in T){let F=T[k];for(let z in F)u(F[z].object),delete F[z];delete T[k]}delete n[C.id]}function w(C){for(let T in n){let k=n[T];if(k[C.id]===void 0)continue;let F=k[C.id];for(let z in F)u(F[z].object),delete F[z];delete k[C.id]}}function V(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:V,resetDefaultState:M,dispose:U,releaseStatesOfGeometry:E,releaseStatesOfProgram:w,initAttributes:A,enableAttribute:g,disableUnusedAttributes:_}}function Tp(s,t,e){let n;function i(l){n=l}function r(l,u){s.drawArrays(n,l,u),e.update(u,n,1)}function a(l,u,d){d!==0&&(s.drawArraysInstanced(n,l,u,d),e.update(u,n,d))}function o(l,u,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,u,0,d);let p=0;for(let m=0;m<d;m++)p+=u[m];e.update(p,n,1)}function c(l,u,d,h){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)a(l[m],u[m],h[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,u,0,h,0,d);let m=0;for(let A=0;A<d;A++)m+=u[A]*h[A];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function Vp(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let w=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(w.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(w){return!(w!==je&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(w){let V=w===Cs&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(w!==vn&&n.convert(w)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&w!==rn&&!V)}function c(w){if(w==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";w="mediump"}return w==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",u=c(l);u!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",u,"instead."),l=u);let d=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),_=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),v=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:_,maxVaryings:v,maxFragmentUniforms:x,vertexTextures:U,maxSamples:E}}function Rp(s){let t=this,e=null,n=0,i=!1,r=!1,a=new An,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){let p=d.length!==0||h||n!==0||i;return i=h,n=d.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,h){e=u(d,h,0)},this.setState=function(d,h,p){let m=d.clippingPlanes,A=d.clipIntersection,g=d.clipShadows,f=s.get(d);if(!i||m===null||m.length===0||r&&!g)r?u(null):l();else{let _=r?0:n,v=_*4,x=f.clippingState||null;c.value=x,x=u(m,h,v,p);for(let U=0;U!==v;++U)x[U]=e[U];f.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(d,h,p,m){let A=d!==null?d.length:0,g=null;if(A!==0){if(g=c.value,m!==!0||g===null){let f=p+A*4,_=h.matrixWorldInverse;o.getNormalMatrix(_),(g===null||g.length<f)&&(g=new Float32Array(f));for(let v=0,x=p;v!==A;++v,x+=4)a.copy(d[v]).applyMatrix4(_,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function Pp(s){let t=new WeakMap;function e(a,o){return o===za?a.mapping=Bi:o===ka&&(a.mapping=Oi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===za||o===ka)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Mo(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var vr=class extends yr{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ri=4,Al=[.125,.215,.35,.446,.526,.582],ti=20,Ca=new vr,xl=new Gt,va=null,Ia=0,_a=0,Ma=!1,Jn=(1+Math.sqrt(5))/2,Si=1/Jn,yl=[new R(-Jn,Si,0),new R(Jn,Si,0),new R(-Si,0,Jn),new R(Si,0,Jn),new R(0,Jn,-Si),new R(0,Jn,Si),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],Ir=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){va=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Il(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=vl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(va,Ia,_a),this._renderer.xr.enabled=Ma,t.scissorTest=!1,Qs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bi||t.mapping===Oi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),va=this._renderer.getRenderTarget(),Ia=this._renderer.getActiveCubeFace(),_a=this._renderer.getActiveMipmapLevel(),Ma=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:sn,minFilter:sn,generateMipmaps:!1,type:Cs,format:je,colorSpace:Xi,depthBuffer:!1},i=Cl(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Cl(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Up(r)),this._blurMaterial=Lp(r,t,e)}return i}_compileMaterial(t){let e=new Ut(this._lodPlanes[0],t);this._renderer.compile(e,Ca)}_sceneToCubeUV(t,e,n,i){let o=new Se(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(xl),u.toneMapping=Bn,u.autoClear=!1;let p=new He({name:"PMREM.Background",side:Te,depthWrite:!1,depthTest:!1}),m=new Ut(new Be,p),A=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,A=!0):(p.color.copy(xl),A=!0);for(let f=0;f<6;f++){let _=f%3;_===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):_===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let v=this._cubeSize;Qs(i,_*v,f>2?v:0,v,v),u.setRenderTarget(i),A&&u.render(m,o),u.render(t,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Bi||t.mapping===Oi;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Il()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=vl());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Ut(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Qs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Ca)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=yl[(i-r-1)%yl.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ut(this._lodPlanes[i],l),h=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ti-1),A=r/m,g=isFinite(r)?1+Math.floor(u*A):ti;g>ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ti}`);let f=[],_=0;for(let w=0;w<ti;++w){let V=w/A,M=Math.exp(-V*V/2);f.push(M),w===0?_+=M:w<g&&(_+=2*M)}for(let w=0;w<f.length;w++)f[w]=f[w]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=f,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);let{_lodMax:v}=this;h.dTheta.value=m,h.mipInt.value=v-n;let x=this._sizeLods[i],U=3*x*(i>v-Ri?i-v+Ri:0),E=4*(this._cubeSize-x);Qs(e,U,E,3*x,2*x),c.setRenderTarget(e),c.render(d,Ca)}};function Up(s){let t=[],e=[],n=[],i=s,r=s-Ri+1+Al.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ri?c=Al[a-s+Ri-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),u=-l,d=1+l,h=[u,u,d,u,d,d,u,u,d,d,u,d],p=6,m=6,A=3,g=2,f=1,_=new Float32Array(A*m*p),v=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let E=0;E<p;E++){let w=E%3*2/3-1,V=E>2?0:-1,M=[w,V,0,w+2/3,V,0,w+2/3,V+1,0,w,V,0,w+2/3,V+1,0,w,V+1,0];_.set(M,A*m*E),v.set(h,g*m*E);let C=[E,E,E,E,E,E];x.set(C,f*m*E)}let U=new Fe;U.setAttribute("position",new Ve(_,A)),U.setAttribute("uv",new Ve(v,g)),U.setAttribute("faceIndex",new Ve(x,f)),t.push(U),i>Ri&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Cl(s,t,e){let n=new In(s,t,e);return n.texture.mapping=zr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Qs(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Lp(s,t,e){let n=new Float32Array(ti),i=new R(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function vl(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:pc(),fragmentShader:`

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
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function Il(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Fn,depthTest:!1,depthWrite:!1})}function pc(){return`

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
	`}function Dp(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===za||c===ka,u=c===Bi||c===Oi;if(l||u){let d=t.get(o),h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return e===null&&(e=new Ir(s)),d=l?e.fromEquirectangular(o,d):e.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),d.texture;if(d!==void 0)return d.texture;{let p=o.image;return l&&p&&p.height>0||u&&p&&i(p)?(e===null&&(e=new Ir(s)),d=l?e.fromEquirectangular(o):e.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,t.set(o,d),o.addEventListener("dispose",r),d.texture):null}}}return o}function i(o){let c=0,l=6;for(let u=0;u<l;u++)o[u]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Np(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&rs("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Fp(s,t,e,n){let i={},r=new WeakMap;function a(d){let h=d.target;h.index!==null&&t.remove(h.index);for(let m in h.attributes)t.remove(h.attributes[m]);for(let m in h.morphAttributes){let A=h.morphAttributes[m];for(let g=0,f=A.length;g<f;g++)t.remove(A[g])}h.removeEventListener("dispose",a),delete i[h.id];let p=r.get(h);p&&(t.remove(p),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function o(d,h){return i[h.id]===!0||(h.addEventListener("dispose",a),i[h.id]=!0,e.memory.geometries++),h}function c(d){let h=d.attributes;for(let m in h)t.update(h[m],s.ARRAY_BUFFER);let p=d.morphAttributes;for(let m in p){let A=p[m];for(let g=0,f=A.length;g<f;g++)t.update(A[g],s.ARRAY_BUFFER)}}function l(d){let h=[],p=d.index,m=d.attributes.position,A=0;if(p!==null){let _=p.array;A=p.version;for(let v=0,x=_.length;v<x;v+=3){let U=_[v+0],E=_[v+1],w=_[v+2];h.push(U,E,E,w,w,U)}}else if(m!==void 0){let _=m.array;A=m.version;for(let v=0,x=_.length/3-1;v<x;v+=3){let U=v+0,E=v+1,w=v+2;h.push(U,E,E,w,w,U)}}else return;let g=new(uh(h)?xr:Ar)(h,1);g.version=A;let f=r.get(d);f&&t.remove(f),r.set(d,g)}function u(d){let h=r.get(d);if(h){let p=d.index;p!==null&&h.version<p.version&&l(d)}else l(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function Bp(s,t,e){let n;function i(h){n=h}let r,a;function o(h){r=h.type,a=h.bytesPerElement}function c(h,p){s.drawElements(n,p,r,h*a),e.update(p,n,1)}function l(h,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,h*a,m),e.update(p,n,m))}function u(h,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,h,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function d(h,p,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<h.length;f++)l(h[f]/a,p[f],A[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,h,0,A,0,m);let f=0;for(let _=0;_<m;_++)f+=p[_]*A[_];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function Op(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function zp(s,t,e){let n=new WeakMap,i=new de;function r(a,o,c){let l=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0,h=n.get(o);if(h===void 0||h.count!==d){let M=function(){w.dispose(),n.delete(o),o.removeEventListener("dispose",M)};h!==void 0&&h.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],_=o.morphAttributes.color||[],v=0;p===!0&&(v=1),m===!0&&(v=2),A===!0&&(v=3);let x=o.attributes.position.count*v,U=1;x>t.maxTextureSize&&(U=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*U*4*d),w=new gr(E,x,U,d);w.type=rn,w.needsUpdate=!0;let V=v*4;for(let C=0;C<d;C++){let T=g[C],k=f[C],F=_[C],z=x*U*4*C;for(let Z=0;Z<T.count;Z++){let H=Z*V;p===!0&&(i.fromBufferAttribute(T,Z),E[z+H+0]=i.x,E[z+H+1]=i.y,E[z+H+2]=i.z,E[z+H+3]=0),m===!0&&(i.fromBufferAttribute(k,Z),E[z+H+4]=i.x,E[z+H+5]=i.y,E[z+H+6]=i.z,E[z+H+7]=0),A===!0&&(i.fromBufferAttribute(F,Z),E[z+H+8]=i.x,E[z+H+9]=i.y,E[z+H+10]=i.z,E[z+H+11]=F.itemSize===4?i.w:1)}}h={count:d,texture:w,size:new st(x,U)},n.set(o,h),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<l.length;A++)p+=l[A];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",h.size)}return{update:r}}function kp(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,u=c.geometry,d=t.get(c,u);if(i.get(d)!==l&&(t.update(d),i.set(d,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;i.get(h)!==l&&(h.update(),i.set(h,l))}return d}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var _r=class extends Re{constructor(t,e,n,i,r,a,o,c,l,u=Li){if(u!==Li&&u!==Hi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===Li&&(n=ii),n===void 0&&u===Hi&&(n=ki),super(null,i,r,a,o,c,u,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ne,this.minFilter=c!==void 0?c:Ne,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gh=new Re,_l=new _r(1,1),mh=new gr,Ah=new vo,xh=new Cr,Ml=[],Sl=[],bl=new Float32Array(16),El=new Float32Array(9),wl=new Float32Array(4);function Yi(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Ml[i];if(r===void 0&&(r=new Float32Array(i),Ml[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function pe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ge(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Hr(s,t){let e=Sl[t];e===void 0&&(e=new Int32Array(t),Sl[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Hp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Gp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2fv(this.addr,t),ge(e,t)}}function Wp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;s.uniform3fv(this.addr,t),ge(e,t)}}function qp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4fv(this.addr,t),ge(e,t)}}function Xp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;wl.set(n),s.uniformMatrix2fv(this.addr,!1,wl),ge(e,n)}}function Yp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;El.set(n),s.uniformMatrix3fv(this.addr,!1,El),ge(e,n)}}function Zp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,n))return;bl.set(n),s.uniformMatrix4fv(this.addr,!1,bl),ge(e,n)}}function Kp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function Qp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2iv(this.addr,t),ge(e,t)}}function jp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3iv(this.addr,t),ge(e,t)}}function Jp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4iv(this.addr,t),ge(e,t)}}function $p(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function tg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2uiv(this.addr,t),ge(e,t)}}function eg(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3uiv(this.addr,t),ge(e,t)}}function ng(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4uiv(this.addr,t),ge(e,t)}}function ig(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(_l.compareFunction=hh,r=_l):r=gh,e.setTexture2D(t||r,i)}function sg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Ah,i)}function rg(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xh,i)}function ag(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||mh,i)}function og(s){switch(s){case 5126:return Hp;case 35664:return Gp;case 35665:return Wp;case 35666:return qp;case 35674:return Xp;case 35675:return Yp;case 35676:return Zp;case 5124:case 35670:return Kp;case 35667:case 35671:return Qp;case 35668:case 35672:return jp;case 35669:case 35673:return Jp;case 5125:return $p;case 36294:return tg;case 36295:return eg;case 36296:return ng;case 35678:case 36198:case 36298:case 36306:case 35682:return ig;case 35679:case 36299:case 36307:return sg;case 35680:case 36300:case 36308:case 36293:return rg;case 36289:case 36303:case 36311:case 36292:return ag}}function cg(s,t){s.uniform1fv(this.addr,t)}function lg(s,t){let e=Yi(t,this.size,2);s.uniform2fv(this.addr,e)}function hg(s,t){let e=Yi(t,this.size,3);s.uniform3fv(this.addr,e)}function ug(s,t){let e=Yi(t,this.size,4);s.uniform4fv(this.addr,e)}function dg(s,t){let e=Yi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function fg(s,t){let e=Yi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function pg(s,t){let e=Yi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function gg(s,t){s.uniform1iv(this.addr,t)}function mg(s,t){s.uniform2iv(this.addr,t)}function Ag(s,t){s.uniform3iv(this.addr,t)}function xg(s,t){s.uniform4iv(this.addr,t)}function yg(s,t){s.uniform1uiv(this.addr,t)}function Cg(s,t){s.uniform2uiv(this.addr,t)}function vg(s,t){s.uniform3uiv(this.addr,t)}function Ig(s,t){s.uniform4uiv(this.addr,t)}function _g(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||gh,r[a])}function Mg(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Ah,r[a])}function Sg(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xh,r[a])}function bg(s,t,e){let n=this.cache,i=t.length,r=Hr(e,i);pe(n,r)||(s.uniform1iv(this.addr,r),ge(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||mh,r[a])}function Eg(s){switch(s){case 5126:return cg;case 35664:return lg;case 35665:return hg;case 35666:return ug;case 35674:return dg;case 35675:return fg;case 35676:return pg;case 5124:case 35670:return gg;case 35667:case 35671:return mg;case 35668:case 35672:return Ag;case 35669:case 35673:return xg;case 5125:return yg;case 36294:return Cg;case 36295:return vg;case 36296:return Ig;case 35678:case 36198:case 36298:case 36306:case 35682:return _g;case 35679:case 36299:case 36307:return Mg;case 35680:case 36300:case 36308:case 36293:return Sg;case 36289:case 36303:case 36311:case 36292:return bg}}var So=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=og(e.type)}},bo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Eg(e.type)}},Eo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},Sa=/(\w+)(\])?(\[|\.)?/g;function Tl(s,t){s.seq.push(t),s.map[t.id]=t}function wg(s,t,e){let n=s.name,i=n.length;for(Sa.lastIndex=0;;){let r=Sa.exec(n),a=Sa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Tl(e,l===void 0?new So(o,s,t):new bo(o,s,t));break}else{let d=e.map[o];d===void 0&&(d=new Eo(o),Tl(e,d)),e=d}}}var Ni=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);wg(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Vl(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Tg=37297,Vg=0;function Rg(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Rl=new zt;function Pg(s){Yt._getMatrix(Rl,Yt.workingColorSpace,s);let t=`mat3( ${Rl.elements.map(e=>e.toFixed(4))} )`;switch(Yt.getTransfer(s)){case kr:return[t,"LinearTransferOETF"];case te:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Pl(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Rg(s.getShaderSource(t),a)}else return i}function Ug(s,t){let e=Pg(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Lg(s,t){let e;switch(t){case su:e="Linear";break;case ru:e="Reinhard";break;case au:e="Cineon";break;case ou:e="ACESFilmic";break;case lu:e="AgX";break;case hu:e="Neutral";break;case cu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var js=new R;function Dg(){Yt.getLuminanceCoefficients(js);let s=js.x.toFixed(4),t=js.y.toFixed(4),e=js.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ng(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(as).join(`
`)}function Fg(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Bg(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function as(s){return s!==""}function Ul(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Ll(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Og=/^[ \t]*#include +<([\w\d./]+)>/gm;function wo(s){return s.replace(Og,kg)}var zg=new Map;function kg(s,t){let e=Ht[t];if(e===void 0){let n=zg.get(t);if(n!==void 0)e=Ht[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return wo(e)}var Hg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Dl(s){return s.replace(Hg,Gg)}function Gg(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Nl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Wg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===jl?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ac?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===mn&&(t="SHADOWMAP_TYPE_VSM"),t}function qg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Bi:case Oi:t="ENVMAP_TYPE_CUBE";break;case zr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Xg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Oi:t="ENVMAP_MODE_REFRACTION";break}return t}function Yg(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Jl:t="ENVMAP_BLENDING_MULTIPLY";break;case nu:t="ENVMAP_BLENDING_MIX";break;case iu:t="ENVMAP_BLENDING_ADD";break}return t}function Zg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Kg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Wg(e),l=qg(e),u=Xg(e),d=Yg(e),h=Zg(e),p=Ng(e),m=Fg(r),A=i.createProgram(),g,f,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(as).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(as).join(`
`),f.length>0&&(f+=`
`)):(g=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(as).join(`
`),f=[Nl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Bn?"#define TONE_MAPPING":"",e.toneMapping!==Bn?Ht.tonemapping_pars_fragment:"",e.toneMapping!==Bn?Lg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Ht.colorspace_pars_fragment,Ug("linearToOutputTexel",e.outputColorSpace),Dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(as).join(`
`)),a=wo(a),a=Ul(a,e),a=Ll(a,e),o=wo(o),o=Ul(o,e),o=Ll(o,e),a=Dl(a),o=Dl(o),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Qc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Qc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let v=_+g+a,x=_+f+o,U=Vl(i,i.VERTEX_SHADER,v),E=Vl(i,i.FRAGMENT_SHADER,x);i.attachShader(A,U),i.attachShader(A,E),e.index0AttributeName!==void 0?i.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function w(T){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(A).trim(),F=i.getShaderInfoLog(U).trim(),z=i.getShaderInfoLog(E).trim(),Z=!0,H=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,A,U,E);else{let tt=Pl(i,U,"vertex"),G=Pl(i,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+k+`
`+tt+`
`+G)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(F===""||z==="")&&(H=!1);H&&(T.diagnostics={runnable:Z,programLog:k,vertexShader:{log:F,prefix:g},fragmentShader:{log:z,prefix:f}})}i.deleteShader(U),i.deleteShader(E),V=new Ni(i,A),M=Bg(i,A)}let V;this.getUniforms=function(){return V===void 0&&w(this),V};let M;this.getAttributes=function(){return M===void 0&&w(this),M};let C=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return C===!1&&(C=i.getProgramParameter(A,Tg)),C},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=U,this.fragmentShader=E,this}var Qg=0,To=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Vo(t),e.set(t,n)),n}},Vo=class{constructor(t){this.id=Qg++,this.code=t,this.usedTimes=0}};function jg(s,t,e,n,i,r,a){let o=new mr,c=new To,l=new Set,u=[],d=i.logarithmicDepthBuffer,h=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,C,T,k,F){let z=k.fog,Z=F.geometry,H=M.isMeshStandardMaterial?k.environment:null,tt=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),G=tt&&tt.mapping===zr?tt.image.height:null,ot=m[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let pt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ct=pt!==void 0?pt.length:0,Ft=0;Z.morphAttributes.position!==void 0&&(Ft=1),Z.morphAttributes.normal!==void 0&&(Ft=2),Z.morphAttributes.color!==void 0&&(Ft=3);let Qt,Y,nt,vt;if(ot){let $t=en[ot];Qt=$t.vertexShader,Y=$t.fragmentShader}else Qt=M.vertexShader,Y=M.fragmentShader,c.update(M),nt=c.getVertexShaderID(M),vt=c.getFragmentShaderID(M);let rt=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Pt=F.isBatchedMesh===!0,Xt=!!M.map,Q=!!M.matcap,et=!!tt,b=!!M.aoMap,bt=!!M.lightMap,J=!!M.bumpMap,At=!!M.normalMap,at=!!M.displacementMap,Vt=!!M.emissiveMap,gt=!!M.metalnessMap,S=!!M.roughnessMap,y=M.anisotropy>0,N=M.clearcoat>0,q=M.dispersion>0,j=M.iridescence>0,X=M.sheen>0,It=M.transmission>0,lt=y&&!!M.anisotropyMap,mt=N&&!!M.clearcoatMap,Wt=N&&!!M.clearcoatNormalMap,$=N&&!!M.clearcoatRoughnessMap,xt=j&&!!M.iridescenceMap,Rt=j&&!!M.iridescenceThicknessMap,Lt=X&&!!M.sheenColorMap,yt=X&&!!M.sheenRoughnessMap,qt=!!M.specularMap,kt=!!M.specularColorMap,ie=!!M.specularIntensityMap,P=It&&!!M.transmissionMap,ht=It&&!!M.thicknessMap,W=!!M.gradientMap,K=!!M.alphaMap,ft=M.alphaTest>0,ut=!!M.alphaHash,Bt=!!M.extensions,ue=Bn;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(ue=s.toneMapping);let ye={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Qt,fragmentShader:Y,defines:M.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Pt,batchingColor:Pt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:rt===null?s.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Xi,alphaToCoverage:!!M.alphaToCoverage,map:Xt,matcap:Q,envMap:et,envMapMode:et&&tt.mapping,envMapCubeUVHeight:G,aoMap:b,lightMap:bt,bumpMap:J,normalMap:At,displacementMap:h&&at,emissiveMap:Vt,normalMapObjectSpace:At&&M.normalMapType===pu,normalMapTangentSpace:At&&M.normalMapType===lh,metalnessMap:gt,roughnessMap:S,anisotropy:y,anisotropyMap:lt,clearcoat:N,clearcoatMap:mt,clearcoatNormalMap:Wt,clearcoatRoughnessMap:$,dispersion:q,iridescence:j,iridescenceMap:xt,iridescenceThicknessMap:Rt,sheen:X,sheenColorMap:Lt,sheenRoughnessMap:yt,specularMap:qt,specularColorMap:kt,specularIntensityMap:ie,transmission:It,transmissionMap:P,thicknessMap:ht,gradientMap:W,opaque:M.transparent===!1&&M.blending===Ui&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:ft,alphaHash:ut,combine:M.combine,mapUv:Xt&&A(M.map.channel),aoMapUv:b&&A(M.aoMap.channel),lightMapUv:bt&&A(M.lightMap.channel),bumpMapUv:J&&A(M.bumpMap.channel),normalMapUv:At&&A(M.normalMap.channel),displacementMapUv:at&&A(M.displacementMap.channel),emissiveMapUv:Vt&&A(M.emissiveMap.channel),metalnessMapUv:gt&&A(M.metalnessMap.channel),roughnessMapUv:S&&A(M.roughnessMap.channel),anisotropyMapUv:lt&&A(M.anisotropyMap.channel),clearcoatMapUv:mt&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:$&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:xt&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:Rt&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:Lt&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:yt&&A(M.sheenRoughnessMap.channel),specularMapUv:qt&&A(M.specularMap.channel),specularColorMapUv:kt&&A(M.specularColorMap.channel),specularIntensityMapUv:ie&&A(M.specularIntensityMap.channel),transmissionMapUv:P&&A(M.transmissionMap.channel),thicknessMapUv:ht&&A(M.thicknessMap.channel),alphaMapUv:K&&A(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(At||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!Z.attributes.uv&&(Xt||K),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Tt,skinning:F.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:Ct,morphTextureStride:Ft,numDirLights:C.directional.length,numPointLights:C.point.length,numSpotLights:C.spot.length,numSpotLightMaps:C.spotLightMap.length,numRectAreaLights:C.rectArea.length,numHemiLights:C.hemi.length,numDirLightShadows:C.directionalShadowMap.length,numPointLightShadows:C.pointShadowMap.length,numSpotLightShadows:C.spotShadowMap.length,numSpotLightShadowsWithMaps:C.numSpotLightShadowsWithMaps,numLightProbes:C.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&T.length>0,shadowMapType:s.shadowMap.type,toneMapping:ue,decodeVideoTexture:Xt&&M.map.isVideoTexture===!0&&Yt.getTransfer(M.map.colorSpace)===te,decodeVideoTextureEmissive:Vt&&M.emissiveMap.isVideoTexture===!0&&Yt.getTransfer(M.emissiveMap.colorSpace)===te,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Qe,flipSided:M.side===Te,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Bt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&M.extensions.multiDraw===!0||Pt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return ye.vertexUv1s=l.has(1),ye.vertexUv2s=l.has(2),ye.vertexUv3s=l.has(3),l.clear(),ye}function f(M){let C=[];if(M.shaderID?C.push(M.shaderID):(C.push(M.customVertexShaderID),C.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)C.push(T),C.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(_(C,M),v(C,M),C.push(s.outputColorSpace)),C.push(M.customProgramCacheKey),C.join()}function _(M,C){M.push(C.precision),M.push(C.outputColorSpace),M.push(C.envMapMode),M.push(C.envMapCubeUVHeight),M.push(C.mapUv),M.push(C.alphaMapUv),M.push(C.lightMapUv),M.push(C.aoMapUv),M.push(C.bumpMapUv),M.push(C.normalMapUv),M.push(C.displacementMapUv),M.push(C.emissiveMapUv),M.push(C.metalnessMapUv),M.push(C.roughnessMapUv),M.push(C.anisotropyMapUv),M.push(C.clearcoatMapUv),M.push(C.clearcoatNormalMapUv),M.push(C.clearcoatRoughnessMapUv),M.push(C.iridescenceMapUv),M.push(C.iridescenceThicknessMapUv),M.push(C.sheenColorMapUv),M.push(C.sheenRoughnessMapUv),M.push(C.specularMapUv),M.push(C.specularColorMapUv),M.push(C.specularIntensityMapUv),M.push(C.transmissionMapUv),M.push(C.thicknessMapUv),M.push(C.combine),M.push(C.fogExp2),M.push(C.sizeAttenuation),M.push(C.morphTargetsCount),M.push(C.morphAttributeCount),M.push(C.numDirLights),M.push(C.numPointLights),M.push(C.numSpotLights),M.push(C.numSpotLightMaps),M.push(C.numHemiLights),M.push(C.numRectAreaLights),M.push(C.numDirLightShadows),M.push(C.numPointLightShadows),M.push(C.numSpotLightShadows),M.push(C.numSpotLightShadowsWithMaps),M.push(C.numLightProbes),M.push(C.shadowMapType),M.push(C.toneMapping),M.push(C.numClippingPlanes),M.push(C.numClipIntersection),M.push(C.depthPacking)}function v(M,C){o.disableAll(),C.supportsVertexTextures&&o.enable(0),C.instancing&&o.enable(1),C.instancingColor&&o.enable(2),C.instancingMorph&&o.enable(3),C.matcap&&o.enable(4),C.envMap&&o.enable(5),C.normalMapObjectSpace&&o.enable(6),C.normalMapTangentSpace&&o.enable(7),C.clearcoat&&o.enable(8),C.iridescence&&o.enable(9),C.alphaTest&&o.enable(10),C.vertexColors&&o.enable(11),C.vertexAlphas&&o.enable(12),C.vertexUv1s&&o.enable(13),C.vertexUv2s&&o.enable(14),C.vertexUv3s&&o.enable(15),C.vertexTangents&&o.enable(16),C.anisotropy&&o.enable(17),C.alphaHash&&o.enable(18),C.batching&&o.enable(19),C.dispersion&&o.enable(20),C.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),C.fog&&o.enable(0),C.useFog&&o.enable(1),C.flatShading&&o.enable(2),C.logarithmicDepthBuffer&&o.enable(3),C.reverseDepthBuffer&&o.enable(4),C.skinning&&o.enable(5),C.morphTargets&&o.enable(6),C.morphNormals&&o.enable(7),C.morphColors&&o.enable(8),C.premultipliedAlpha&&o.enable(9),C.shadowMapEnabled&&o.enable(10),C.doubleSided&&o.enable(11),C.flipSided&&o.enable(12),C.useDepthPacking&&o.enable(13),C.dithering&&o.enable(14),C.transmission&&o.enable(15),C.sheen&&o.enable(16),C.opaque&&o.enable(17),C.pointsUvs&&o.enable(18),C.decodeVideoTexture&&o.enable(19),C.decodeVideoTextureEmissive&&o.enable(20),C.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let C=m[M.type],T;if(C){let k=en[C];T=zu.clone(k.uniforms)}else T=M.uniforms;return T}function U(M,C){let T;for(let k=0,F=u.length;k<F;k++){let z=u[k];if(z.cacheKey===C){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Kg(s,C,M,r),u.push(T)),T}function E(M){if(--M.usedTimes===0){let C=u.indexOf(M);u[C]=u[u.length-1],u.pop(),M.destroy()}}function w(M){c.remove(M)}function V(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:U,releaseProgram:E,releaseShaderCache:w,programs:u,dispose:V}}function Jg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function $g(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Fl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Bl(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(d,h,p,m,A,g){let f=s[t];return f===void 0?(f={id:d.id,object:d,geometry:h,material:p,groupOrder:m,renderOrder:d.renderOrder,z:A,group:g},s[t]=f):(f.id=d.id,f.object=d,f.geometry=h,f.material=p,f.groupOrder=m,f.renderOrder=d.renderOrder,f.z=A,f.group=g),t++,f}function o(d,h,p,m,A,g){let f=a(d,h,p,m,A,g);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function c(d,h,p,m,A,g){let f=a(d,h,p,m,A,g);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function l(d,h){e.length>1&&e.sort(d||$g),n.length>1&&n.sort(h||Fl),i.length>1&&i.sort(h||Fl)}function u(){for(let d=t,h=s.length;d<h;d++){let p=s[d];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:u,sort:l}}function tm(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Bl,s.set(n,[a])):i>=r.length?(a=new Bl,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function em(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new Gt};break;case"SpotLight":e={position:new R,direction:new R,color:new Gt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new Gt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new Gt,groundColor:new Gt};break;case"RectAreaLight":e={color:new Gt,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function nm(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new st,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var im=0;function sm(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function rm(s){let t=new em,e=nm(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new R);let i=new R,r=new ne,a=new ne;function o(l){let u=0,d=0,h=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,m=0,A=0,g=0,f=0,_=0,v=0,x=0,U=0,E=0,w=0;l.sort(sm);for(let M=0,C=l.length;M<C;M++){let T=l[M],k=T.color,F=T.intensity,z=T.distance,Z=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)u+=k.r*F,d+=k.g*F,h+=k.b*F;else if(T.isLightProbe){for(let H=0;H<9;H++)n.probe[H].addScaledVector(T.sh.coefficients[H],F);w++}else if(T.isDirectionalLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let tt=T.shadow,G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.directionalShadow[p]=G,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=T.shadow.matrix,_++}n.directional[p]=H,p++}else if(T.isSpotLight){let H=t.get(T);H.position.setFromMatrixPosition(T.matrixWorld),H.color.copy(k).multiplyScalar(F),H.distance=z,H.coneCos=Math.cos(T.angle),H.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),H.decay=T.decay,n.spot[A]=H;let tt=T.shadow;if(T.map&&(n.spotLightMap[U]=T.map,U++,tt.updateMatrices(T),T.castShadow&&E++),n.spotLightMatrix[A]=tt.matrix,T.castShadow){let G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,n.spotShadow[A]=G,n.spotShadowMap[A]=Z,x++}A++}else if(T.isRectAreaLight){let H=t.get(T);H.color.copy(k).multiplyScalar(F),H.halfWidth.set(T.width*.5,0,0),H.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=H,g++}else if(T.isPointLight){let H=t.get(T);if(H.color.copy(T.color).multiplyScalar(T.intensity),H.distance=T.distance,H.decay=T.decay,T.castShadow){let tt=T.shadow,G=e.get(T);G.shadowIntensity=tt.intensity,G.shadowBias=tt.bias,G.shadowNormalBias=tt.normalBias,G.shadowRadius=tt.radius,G.shadowMapSize=tt.mapSize,G.shadowCameraNear=tt.camera.near,G.shadowCameraFar=tt.camera.far,n.pointShadow[m]=G,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=T.shadow.matrix,v++}n.point[m]=H,m++}else if(T.isHemisphereLight){let H=t.get(T);H.skyColor.copy(T.color).multiplyScalar(F),H.groundColor.copy(T.groundColor).multiplyScalar(F),n.hemi[f]=H,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ct.LTC_FLOAT_1,n.rectAreaLTC2=ct.LTC_FLOAT_2):(n.rectAreaLTC1=ct.LTC_HALF_1,n.rectAreaLTC2=ct.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=d,n.ambient[2]=h;let V=n.hash;(V.directionalLength!==p||V.pointLength!==m||V.spotLength!==A||V.rectAreaLength!==g||V.hemiLength!==f||V.numDirectionalShadows!==_||V.numPointShadows!==v||V.numSpotShadows!==x||V.numSpotMaps!==U||V.numLightProbes!==w)&&(n.directional.length=p,n.spot.length=A,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=v,n.pointShadowMap.length=v,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=v,n.spotLightMatrix.length=x+U-E,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=w,V.directionalLength=p,V.pointLength=m,V.spotLength=A,V.rectAreaLength=g,V.hemiLength=f,V.numDirectionalShadows=_,V.numPointShadows=v,V.numSpotShadows=x,V.numSpotMaps=U,V.numLightProbes=w,n.version=im++)}function c(l,u){let d=0,h=0,p=0,m=0,A=0,g=u.matrixWorldInverse;for(let f=0,_=l.length;f<_;f++){let v=l[f];if(v.isDirectionalLight){let x=n.directional[d];x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),d++}else if(v.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(v.matrixWorld),i.setFromMatrixPosition(v.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(v.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(v.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(v.width*.5,0,0),x.halfHeight.set(0,v.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(v.isPointLight){let x=n.point[h];x.position.setFromMatrixPosition(v.matrixWorld),x.position.applyMatrix4(g),h++}else if(v.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(v.matrixWorld),x.direction.transformDirection(g),A++}}}return{setup:o,setupView:c,state:n}}function Ol(s){let t=new rm(s),e=[],n=[];function i(u){l.camera=u,e.length=0,n.length=0}function r(u){e.push(u)}function a(u){n.push(u)}function o(){t.setup(e)}function c(u){t.setupView(e,u)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function am(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Ol(s),t.set(i,[o])):r>=a.length?(o=new Ol(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Ro=class extends Hn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=du,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Po=class extends Hn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},om=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cm=`uniform sampler2D shadow_pass;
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
}`;function lm(s,t,e){let n=new us,i=new st,r=new st,a=new de,o=new Ro({depthPacking:fu}),c=new Po,l={},u=e.maxTextureSize,d={[zn]:Te,[Te]:zn,[Qe]:Qe},h=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new st},radius:{value:4}},vertexShader:om,fragmentShader:cm}),p=h.clone();p.defines.HORIZONTAL_PASS=1;let m=new Fe;m.setAttribute("position",new Ve(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ut(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jl;let f=this.type;this.render=function(E,w,V){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||E.length===0)return;let M=s.getRenderTarget(),C=s.getActiveCubeFace(),T=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Fn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let F=f!==mn&&this.type===mn,z=f===mn&&this.type!==mn;for(let Z=0,H=E.length;Z<H;Z++){let tt=E[Z],G=tt.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;i.copy(G.mapSize);let ot=G.getFrameExtents();if(i.multiply(ot),r.copy(G.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/ot.x),i.x=r.x*ot.x,G.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/ot.y),i.y=r.y*ot.y,G.mapSize.y=r.y)),G.map===null||F===!0||z===!0){let Ct=this.type!==mn?{minFilter:Ne,magFilter:Ne}:{};G.map!==null&&G.map.dispose(),G.map=new In(i.x,i.y,Ct),G.map.texture.name=tt.name+".shadowMap",G.camera.updateProjectionMatrix()}s.setRenderTarget(G.map),s.clear();let pt=G.getViewportCount();for(let Ct=0;Ct<pt;Ct++){let Ft=G.getViewport(Ct);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),k.viewport(a),G.updateMatrices(tt,Ct),n=G.getFrustum(),x(w,V,G.camera,tt,this.type)}G.isPointLightShadow!==!0&&this.type===mn&&_(G,V),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(M,C,T)};function _(E,w){let V=t.update(A);h.defines.VSM_SAMPLES!==E.blurSamples&&(h.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,h.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new In(i.x,i.y)),h.uniforms.shadow_pass.value=E.map.texture,h.uniforms.resolution.value=E.mapSize,h.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(w,null,V,h,A,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(w,null,V,p,A,null)}function v(E,w,V,M){let C=null,T=V.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(T!==void 0)C=T;else if(C=V.isPointLight===!0?c:o,s.localClippingEnabled&&w.clipShadows===!0&&Array.isArray(w.clippingPlanes)&&w.clippingPlanes.length!==0||w.displacementMap&&w.displacementScale!==0||w.alphaMap&&w.alphaTest>0||w.map&&w.alphaTest>0){let k=C.uuid,F=w.uuid,z=l[k];z===void 0&&(z={},l[k]=z);let Z=z[F];Z===void 0&&(Z=C.clone(),z[F]=Z,w.addEventListener("dispose",U)),C=Z}if(C.visible=w.visible,C.wireframe=w.wireframe,M===mn?C.side=w.shadowSide!==null?w.shadowSide:w.side:C.side=w.shadowSide!==null?w.shadowSide:d[w.side],C.alphaMap=w.alphaMap,C.alphaTest=w.alphaTest,C.map=w.map,C.clipShadows=w.clipShadows,C.clippingPlanes=w.clippingPlanes,C.clipIntersection=w.clipIntersection,C.displacementMap=w.displacementMap,C.displacementScale=w.displacementScale,C.displacementBias=w.displacementBias,C.wireframeLinewidth=w.wireframeLinewidth,C.linewidth=w.linewidth,V.isPointLight===!0&&C.isMeshDistanceMaterial===!0){let k=s.properties.get(C);k.light=V}return C}function x(E,w,V,M,C){if(E.visible===!1)return;if(E.layers.test(w.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&C===mn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,E.matrixWorld);let F=t.update(E),z=E.material;if(Array.isArray(z)){let Z=F.groups;for(let H=0,tt=Z.length;H<tt;H++){let G=Z[H],ot=z[G.materialIndex];if(ot&&ot.visible){let pt=v(E,ot,M,C);E.onBeforeShadow(s,E,w,V,F,pt,G),s.renderBufferDirect(V,null,F,pt,E,G),E.onAfterShadow(s,E,w,V,F,pt,G)}}}else if(z.visible){let Z=v(E,z,M,C);E.onBeforeShadow(s,E,w,V,F,Z,null),s.renderBufferDirect(V,null,F,Z,E,null),E.onAfterShadow(s,E,w,V,F,Z,null)}}let k=E.children;for(let F=0,z=k.length;F<z;F++)x(k[F],w,V,M,C)}function U(E){E.target.removeEventListener("dispose",U);for(let V in l){let M=l[V],C=E.target.uuid;C in M&&(M[C].dispose(),delete M[C])}}}var hm={[Ua]:La,[Da]:Ba,[Na]:Oa,[Fi]:Fa,[La]:Ua,[Ba]:Da,[Oa]:Na,[Fa]:Fi};function um(s,t){function e(){let P=!1,ht=new de,W=null,K=new de(0,0,0,0);return{setMask:function(ft){W!==ft&&!P&&(s.colorMask(ft,ft,ft,ft),W=ft)},setLocked:function(ft){P=ft},setClear:function(ft,ut,Bt,ue,ye){ye===!0&&(ft*=ue,ut*=ue,Bt*=ue),ht.set(ft,ut,Bt,ue),K.equals(ht)===!1&&(s.clearColor(ft,ut,Bt,ue),K.copy(ht))},reset:function(){P=!1,W=null,K.set(-1,0,0,0)}}}function n(){let P=!1,ht=!1,W=null,K=null,ft=null;return{setReversed:function(ut){if(ht!==ut){let Bt=t.get("EXT_clip_control");ht?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let ue=ft;ft=null,this.setClear(ue)}ht=ut},getReversed:function(){return ht},setTest:function(ut){ut?rt(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(ut){W!==ut&&!P&&(s.depthMask(ut),W=ut)},setFunc:function(ut){if(ht&&(ut=hm[ut]),K!==ut){switch(ut){case Ua:s.depthFunc(s.NEVER);break;case La:s.depthFunc(s.ALWAYS);break;case Da:s.depthFunc(s.LESS);break;case Fi:s.depthFunc(s.LEQUAL);break;case Na:s.depthFunc(s.EQUAL);break;case Fa:s.depthFunc(s.GEQUAL);break;case Ba:s.depthFunc(s.GREATER);break;case Oa:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ut}},setLocked:function(ut){P=ut},setClear:function(ut){ft!==ut&&(ht&&(ut=1-ut),s.clearDepth(ut),ft=ut)},reset:function(){P=!1,W=null,K=null,ft=null,ht=!1}}}function i(){let P=!1,ht=null,W=null,K=null,ft=null,ut=null,Bt=null,ue=null,ye=null;return{setTest:function($t){P||($t?rt(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function($t){ht!==$t&&!P&&(s.stencilMask($t),ht=$t)},setFunc:function($t,qe,ln){(W!==$t||K!==qe||ft!==ln)&&(s.stencilFunc($t,qe,ln),W=$t,K=qe,ft=ln)},setOp:function($t,qe,ln){(ut!==$t||Bt!==qe||ue!==ln)&&(s.stencilOp($t,qe,ln),ut=$t,Bt=qe,ue=ln)},setLocked:function($t){P=$t},setClear:function($t){ye!==$t&&(s.clearStencil($t),ye=$t)},reset:function(){P=!1,ht=null,W=null,K=null,ft=null,ut=null,Bt=null,ue=null,ye=null}}}let r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap,u={},d={},h=new WeakMap,p=[],m=null,A=!1,g=null,f=null,_=null,v=null,x=null,U=null,E=null,w=new Gt(0,0,0),V=0,M=!1,C=null,T=null,k=null,F=null,z=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,tt=0,G=s.getParameter(s.VERSION);G.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(G)[1]),H=tt>=1):G.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),H=tt>=2);let ot=null,pt={},Ct=s.getParameter(s.SCISSOR_BOX),Ft=s.getParameter(s.VIEWPORT),Qt=new de().fromArray(Ct),Y=new de().fromArray(Ft);function nt(P,ht,W,K){let ft=new Uint8Array(4),ut=s.createTexture();s.bindTexture(P,ut),s.texParameteri(P,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(P,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Bt=0;Bt<W;Bt++)P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY?s.texImage3D(ht,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ft):s.texImage2D(ht+Bt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ft);return ut}let vt={};vt[s.TEXTURE_2D]=nt(s.TEXTURE_2D,s.TEXTURE_2D,1),vt[s.TEXTURE_CUBE_MAP]=nt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[s.TEXTURE_2D_ARRAY]=nt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),vt[s.TEXTURE_3D]=nt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(s.DEPTH_TEST),a.setFunc(Fi),J(!1),At(Hc),rt(s.CULL_FACE),b(Fn);function rt(P){u[P]!==!0&&(s.enable(P),u[P]=!0)}function Tt(P){u[P]!==!1&&(s.disable(P),u[P]=!1)}function Dt(P,ht){return d[P]!==ht?(s.bindFramebuffer(P,ht),d[P]=ht,P===s.DRAW_FRAMEBUFFER&&(d[s.FRAMEBUFFER]=ht),P===s.FRAMEBUFFER&&(d[s.DRAW_FRAMEBUFFER]=ht),!0):!1}function Pt(P,ht){let W=p,K=!1;if(P){W=h.get(ht),W===void 0&&(W=[],h.set(ht,W));let ft=P.textures;if(W.length!==ft.length||W[0]!==s.COLOR_ATTACHMENT0){for(let ut=0,Bt=ft.length;ut<Bt;ut++)W[ut]=s.COLOR_ATTACHMENT0+ut;W.length=ft.length,K=!0}}else W[0]!==s.BACK&&(W[0]=s.BACK,K=!0);K&&s.drawBuffers(W)}function Xt(P){return m!==P?(s.useProgram(P),m=P,!0):!1}let Q={[$n]:s.FUNC_ADD,[Oh]:s.FUNC_SUBTRACT,[zh]:s.FUNC_REVERSE_SUBTRACT};Q[kh]=s.MIN,Q[Hh]=s.MAX;let et={[Gh]:s.ZERO,[Wh]:s.ONE,[qh]:s.SRC_COLOR,[Ra]:s.SRC_ALPHA,[jh]:s.SRC_ALPHA_SATURATE,[Kh]:s.DST_COLOR,[Yh]:s.DST_ALPHA,[Xh]:s.ONE_MINUS_SRC_COLOR,[Pa]:s.ONE_MINUS_SRC_ALPHA,[Qh]:s.ONE_MINUS_DST_COLOR,[Zh]:s.ONE_MINUS_DST_ALPHA,[Jh]:s.CONSTANT_COLOR,[$h]:s.ONE_MINUS_CONSTANT_COLOR,[tu]:s.CONSTANT_ALPHA,[eu]:s.ONE_MINUS_CONSTANT_ALPHA};function b(P,ht,W,K,ft,ut,Bt,ue,ye,$t){if(P===Fn){A===!0&&(Tt(s.BLEND),A=!1);return}if(A===!1&&(rt(s.BLEND),A=!0),P!==Bh){if(P!==g||$t!==M){if((f!==$n||x!==$n)&&(s.blendEquation(s.FUNC_ADD),f=$n,x=$n),$t)switch(P){case Ui:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gc:s.blendFunc(s.ONE,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case Ui:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Gc:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Wc:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case qc:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}_=null,v=null,U=null,E=null,w.set(0,0,0),V=0,g=P,M=$t}return}ft=ft||ht,ut=ut||W,Bt=Bt||K,(ht!==f||ft!==x)&&(s.blendEquationSeparate(Q[ht],Q[ft]),f=ht,x=ft),(W!==_||K!==v||ut!==U||Bt!==E)&&(s.blendFuncSeparate(et[W],et[K],et[ut],et[Bt]),_=W,v=K,U=ut,E=Bt),(ue.equals(w)===!1||ye!==V)&&(s.blendColor(ue.r,ue.g,ue.b,ye),w.copy(ue),V=ye),g=P,M=!1}function bt(P,ht){P.side===Qe?Tt(s.CULL_FACE):rt(s.CULL_FACE);let W=P.side===Te;ht&&(W=!W),J(W),P.blending===Ui&&P.transparent===!1?b(Fn):b(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let K=P.stencilWrite;o.setTest(K),K&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),Vt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function J(P){C!==P&&(P?s.frontFace(s.CW):s.frontFace(s.CCW),C=P)}function At(P){P!==Nh?(rt(s.CULL_FACE),P!==T&&(P===Hc?s.cullFace(s.BACK):P===Fh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),T=P}function at(P){P!==k&&(H&&s.lineWidth(P),k=P)}function Vt(P,ht,W){P?(rt(s.POLYGON_OFFSET_FILL),(F!==ht||z!==W)&&(s.polygonOffset(ht,W),F=ht,z=W)):Tt(s.POLYGON_OFFSET_FILL)}function gt(P){P?rt(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function S(P){P===void 0&&(P=s.TEXTURE0+Z-1),ot!==P&&(s.activeTexture(P),ot=P)}function y(P,ht,W){W===void 0&&(ot===null?W=s.TEXTURE0+Z-1:W=ot);let K=pt[W];K===void 0&&(K={type:void 0,texture:void 0},pt[W]=K),(K.type!==P||K.texture!==ht)&&(ot!==W&&(s.activeTexture(W),ot=W),s.bindTexture(P,ht||vt[P]),K.type=P,K.texture=ht)}function N(){let P=pt[ot];P!==void 0&&P.type!==void 0&&(s.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function q(){try{s.compressedTexImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function j(){try{s.compressedTexImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function X(){try{s.texSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function It(){try{s.texSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function lt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function mt(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function $(){try{s.texStorage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function xt(){try{s.texImage2D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Rt(){try{s.texImage3D.apply(s,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Lt(P){Qt.equals(P)===!1&&(s.scissor(P.x,P.y,P.z,P.w),Qt.copy(P))}function yt(P){Y.equals(P)===!1&&(s.viewport(P.x,P.y,P.z,P.w),Y.copy(P))}function qt(P,ht){let W=l.get(ht);W===void 0&&(W=new WeakMap,l.set(ht,W));let K=W.get(P);K===void 0&&(K=s.getUniformBlockIndex(ht,P.name),W.set(P,K))}function kt(P,ht){let K=l.get(ht).get(P);c.get(ht)!==K&&(s.uniformBlockBinding(ht,K,P.__bindingPointIndex),c.set(ht,K))}function ie(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),u={},ot=null,pt={},d={},h=new WeakMap,p=[],m=null,A=!1,g=null,f=null,_=null,v=null,x=null,U=null,E=null,w=new Gt(0,0,0),V=0,M=!1,C=null,T=null,k=null,F=null,z=null,Qt.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Tt,bindFramebuffer:Dt,drawBuffers:Pt,useProgram:Xt,setBlending:b,setMaterial:bt,setFlipSided:J,setCullFace:At,setLineWidth:at,setPolygonOffset:Vt,setScissorTest:gt,activeTexture:S,bindTexture:y,unbindTexture:N,compressedTexImage2D:q,compressedTexImage3D:j,texImage2D:xt,texImage3D:Rt,updateUBOMapping:qt,uniformBlockBinding:kt,texStorage2D:Wt,texStorage3D:$,texSubImage2D:X,texSubImage3D:It,compressedTexSubImage2D:lt,compressedTexSubImage3D:mt,scissor:Lt,viewport:yt,reset:ie}}function zl(s,t,e,n){let i=dm(n);switch(e){case ih:return s*t;case rh:return s*t;case ah:return s*t*2;case hc:return s*t/i.components*i.byteLength;case uc:return s*t/i.components*i.byteLength;case oh:return s*t*2/i.components*i.byteLength;case dc:return s*t*2/i.components*i.byteLength;case sh:return s*t*3/i.components*i.byteLength;case je:return s*t*4/i.components*i.byteLength;case fc:return s*t*4/i.components*i.byteLength;case ar:case or:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case cr:case lr:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Wa:case Xa:return Math.max(s,16)*Math.max(t,8)/4;case Ga:case qa:return Math.max(s,8)*Math.max(t,8)/2;case Ya:case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Qa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ja:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ja:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case $a:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case to:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case eo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case no:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case io:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case so:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case ro:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case ao:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case oo:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case co:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case lo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case hr:case ho:case uo:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ch:case fo:return Math.ceil(s/4)*Math.ceil(t/4)*8;case po:case go:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function dm(s){switch(s){case vn:case th:return{byteLength:1,components:1};case hs:case eh:case Cs:return{byteLength:2,components:1};case cc:case lc:return{byteLength:2,components:4};case ii:case oc:case rn:return{byteLength:4,components:1};case nh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function fm(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new st,u=new WeakMap,d,h=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,y){return p?new OffscreenCanvas(S,y):fr("canvas")}function A(S,y,N){let q=1,j=gt(S);if((j.width>N||j.height>N)&&(q=N/Math.max(j.width,j.height)),q<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let X=Math.floor(q*j.width),It=Math.floor(q*j.height);d===void 0&&(d=m(X,It));let lt=y?m(X,It):d;return lt.width=X,lt.height=It,lt.getContext("2d").drawImage(S,0,0,X,It),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+X+"x"+It+")."),lt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),S;return S}function g(S){return S.generateMipmaps}function f(S){s.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function v(S,y,N,q,j=!1){if(S!==null){if(s[S]!==void 0)return s[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let X=y;if(y===s.RED&&(N===s.FLOAT&&(X=s.R32F),N===s.HALF_FLOAT&&(X=s.R16F),N===s.UNSIGNED_BYTE&&(X=s.R8)),y===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.R8UI),N===s.UNSIGNED_SHORT&&(X=s.R16UI),N===s.UNSIGNED_INT&&(X=s.R32UI),N===s.BYTE&&(X=s.R8I),N===s.SHORT&&(X=s.R16I),N===s.INT&&(X=s.R32I)),y===s.RG&&(N===s.FLOAT&&(X=s.RG32F),N===s.HALF_FLOAT&&(X=s.RG16F),N===s.UNSIGNED_BYTE&&(X=s.RG8)),y===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RG8UI),N===s.UNSIGNED_SHORT&&(X=s.RG16UI),N===s.UNSIGNED_INT&&(X=s.RG32UI),N===s.BYTE&&(X=s.RG8I),N===s.SHORT&&(X=s.RG16I),N===s.INT&&(X=s.RG32I)),y===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RGB8UI),N===s.UNSIGNED_SHORT&&(X=s.RGB16UI),N===s.UNSIGNED_INT&&(X=s.RGB32UI),N===s.BYTE&&(X=s.RGB8I),N===s.SHORT&&(X=s.RGB16I),N===s.INT&&(X=s.RGB32I)),y===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(X=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(X=s.RGBA16UI),N===s.UNSIGNED_INT&&(X=s.RGBA32UI),N===s.BYTE&&(X=s.RGBA8I),N===s.SHORT&&(X=s.RGBA16I),N===s.INT&&(X=s.RGBA32I)),y===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(X=s.RGB9_E5),y===s.RGBA){let It=j?kr:Yt.getTransfer(q);N===s.FLOAT&&(X=s.RGBA32F),N===s.HALF_FLOAT&&(X=s.RGBA16F),N===s.UNSIGNED_BYTE&&(X=It===te?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(X=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(X=s.RGB5_A1)}return(X===s.R16F||X===s.R32F||X===s.RG16F||X===s.RG32F||X===s.RGBA16F||X===s.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function x(S,y){let N;return S?y===null||y===ii||y===ki?N=s.DEPTH24_STENCIL8:y===rn?N=s.DEPTH32F_STENCIL8:y===hs&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ii||y===ki?N=s.DEPTH_COMPONENT24:y===rn?N=s.DEPTH_COMPONENT32F:y===hs&&(N=s.DEPTH_COMPONENT16),N}function U(S,y){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ne&&S.minFilter!==sn?Math.log2(Math.max(y.width,y.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?y.mipmaps.length:1}function E(S){let y=S.target;y.removeEventListener("dispose",E),V(y),y.isVideoTexture&&u.delete(y)}function w(S){let y=S.target;y.removeEventListener("dispose",w),C(y)}function V(S){let y=n.get(S);if(y.__webglInit===void 0)return;let N=S.source,q=h.get(N);if(q){let j=q[y.__cacheKey];j.usedTimes--,j.usedTimes===0&&M(S),Object.keys(q).length===0&&h.delete(N)}n.remove(S)}function M(S){let y=n.get(S);s.deleteTexture(y.__webglTexture);let N=S.source,q=h.get(N);delete q[y.__cacheKey],a.memory.textures--}function C(S){let y=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(y.__webglFramebuffer[q]))for(let j=0;j<y.__webglFramebuffer[q].length;j++)s.deleteFramebuffer(y.__webglFramebuffer[q][j]);else s.deleteFramebuffer(y.__webglFramebuffer[q]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[q])}else{if(Array.isArray(y.__webglFramebuffer))for(let q=0;q<y.__webglFramebuffer.length;q++)s.deleteFramebuffer(y.__webglFramebuffer[q]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let q=0;q<y.__webglColorRenderbuffer.length;q++)y.__webglColorRenderbuffer[q]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[q]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let N=S.textures;for(let q=0,j=N.length;q<j;q++){let X=n.get(N[q]);X.__webglTexture&&(s.deleteTexture(X.__webglTexture),a.memory.textures--),n.remove(N[q])}n.remove(S)}let T=0;function k(){T=0}function F(){let S=T;return S>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+i.maxTextures),T+=1,S}function z(S){let y=[];return y.push(S.wrapS),y.push(S.wrapT),y.push(S.wrapR||0),y.push(S.magFilter),y.push(S.minFilter),y.push(S.anisotropy),y.push(S.internalFormat),y.push(S.format),y.push(S.type),y.push(S.generateMipmaps),y.push(S.premultiplyAlpha),y.push(S.flipY),y.push(S.unpackAlignment),y.push(S.colorSpace),y.join()}function Z(S,y){let N=n.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let q=S.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(N,S,y);return}}e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+y)}function H(S,y){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Y(N,S,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+y)}function tt(S,y){let N=n.get(S);if(S.version>0&&N.__version!==S.version){Y(N,S,y);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+y)}function G(S,y){let N=n.get(S);if(S.version>0&&N.__version!==S.version){nt(N,S,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+y)}let ot={[zi]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[Ha]:s.MIRRORED_REPEAT},pt={[Ne]:s.NEAREST,[uu]:s.NEAREST_MIPMAP_NEAREST,[Rs]:s.NEAREST_MIPMAP_LINEAR,[sn]:s.LINEAR,[Qr]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},Ct={[gu]:s.NEVER,[vu]:s.ALWAYS,[mu]:s.LESS,[hh]:s.LEQUAL,[Au]:s.EQUAL,[Cu]:s.GEQUAL,[xu]:s.GREATER,[yu]:s.NOTEQUAL};function Ft(S,y){if(y.type===rn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===sn||y.magFilter===Qr||y.magFilter===Rs||y.magFilter===ni||y.minFilter===sn||y.minFilter===Qr||y.minFilter===Rs||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(S,s.TEXTURE_WRAP_S,ot[y.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,ot[y.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,ot[y.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,pt[y.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,pt[y.minFilter]),y.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,Ct[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===Ne||y.minFilter!==Rs&&y.minFilter!==ni||y.type===rn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function Qt(S,y){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,y.addEventListener("dispose",E));let q=y.source,j=h.get(q);j===void 0&&(j={},h.set(q,j));let X=z(y);if(X!==S.__cacheKey){j[X]===void 0&&(j[X]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),j[X].usedTimes++;let It=j[S.__cacheKey];It!==void 0&&(j[S.__cacheKey].usedTimes--,It.usedTimes===0&&M(y)),S.__cacheKey=X,S.__webglTexture=j[X].texture}return N}function Y(S,y,N){let q=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(q=s.TEXTURE_3D);let j=Qt(S,y),X=y.source;e.bindTexture(q,S.__webglTexture,s.TEXTURE0+N);let It=n.get(X);if(X.version!==It.__version||j===!0){e.activeTexture(s.TEXTURE0+N);let lt=Yt.getPrimaries(Yt.workingColorSpace),mt=y.colorSpace===Dn?null:Yt.getPrimaries(y.colorSpace),Wt=y.colorSpace===Dn||lt===mt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let $=A(y.image,!1,i.maxTextureSize);$=Vt(y,$);let xt=r.convert(y.format,y.colorSpace),Rt=r.convert(y.type),Lt=v(y.internalFormat,xt,Rt,y.colorSpace,y.isVideoTexture);Ft(q,y);let yt,qt=y.mipmaps,kt=y.isVideoTexture!==!0,ie=It.__version===void 0||j===!0,P=X.dataReady,ht=U(y,$);if(y.isDepthTexture)Lt=x(y.format===Hi,y.type),ie&&(kt?e.texStorage2D(s.TEXTURE_2D,1,Lt,$.width,$.height):e.texImage2D(s.TEXTURE_2D,0,Lt,$.width,$.height,0,xt,Rt,null));else if(y.isDataTexture)if(qt.length>0){kt&&ie&&e.texStorage2D(s.TEXTURE_2D,ht,Lt,qt[0].width,qt[0].height);for(let W=0,K=qt.length;W<K;W++)yt=qt[W],kt?P&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,yt.width,yt.height,xt,Rt,yt.data):e.texImage2D(s.TEXTURE_2D,W,Lt,yt.width,yt.height,0,xt,Rt,yt.data);y.generateMipmaps=!1}else kt?(ie&&e.texStorage2D(s.TEXTURE_2D,ht,Lt,$.width,$.height),P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,$.width,$.height,xt,Rt,$.data)):e.texImage2D(s.TEXTURE_2D,0,Lt,$.width,$.height,0,xt,Rt,$.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){kt&&ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,Lt,qt[0].width,qt[0].height,$.depth);for(let W=0,K=qt.length;W<K;W++)if(yt=qt[W],y.format!==je)if(xt!==null)if(kt){if(P)if(y.layerUpdates.size>0){let ft=zl(yt.width,yt.height,y.format,y.type);for(let ut of y.layerUpdates){let Bt=yt.data.subarray(ut*ft/yt.data.BYTES_PER_ELEMENT,(ut+1)*ft/yt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,ut,yt.width,yt.height,1,xt,Bt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,yt.width,yt.height,$.depth,xt,yt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,W,Lt,yt.width,yt.height,$.depth,0,yt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else kt?P&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,W,0,0,0,yt.width,yt.height,$.depth,xt,Rt,yt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,W,Lt,yt.width,yt.height,$.depth,0,xt,Rt,yt.data)}else{kt&&ie&&e.texStorage2D(s.TEXTURE_2D,ht,Lt,qt[0].width,qt[0].height);for(let W=0,K=qt.length;W<K;W++)yt=qt[W],y.format!==je?xt!==null?kt?P&&e.compressedTexSubImage2D(s.TEXTURE_2D,W,0,0,yt.width,yt.height,xt,yt.data):e.compressedTexImage2D(s.TEXTURE_2D,W,Lt,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):kt?P&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,yt.width,yt.height,xt,Rt,yt.data):e.texImage2D(s.TEXTURE_2D,W,Lt,yt.width,yt.height,0,xt,Rt,yt.data)}else if(y.isDataArrayTexture)if(kt){if(ie&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ht,Lt,$.width,$.height,$.depth),P)if(y.layerUpdates.size>0){let W=zl($.width,$.height,y.format,y.type);for(let K of y.layerUpdates){let ft=$.data.subarray(K*W/$.data.BYTES_PER_ELEMENT,(K+1)*W/$.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,$.width,$.height,1,xt,Rt,ft)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,$.width,$.height,$.depth,xt,Rt,$.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Lt,$.width,$.height,$.depth,0,xt,Rt,$.data);else if(y.isData3DTexture)kt?(ie&&e.texStorage3D(s.TEXTURE_3D,ht,Lt,$.width,$.height,$.depth),P&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,$.width,$.height,$.depth,xt,Rt,$.data)):e.texImage3D(s.TEXTURE_3D,0,Lt,$.width,$.height,$.depth,0,xt,Rt,$.data);else if(y.isFramebufferTexture){if(ie)if(kt)e.texStorage2D(s.TEXTURE_2D,ht,Lt,$.width,$.height);else{let W=$.width,K=$.height;for(let ft=0;ft<ht;ft++)e.texImage2D(s.TEXTURE_2D,ft,Lt,W,K,0,xt,Rt,null),W>>=1,K>>=1}}else if(qt.length>0){if(kt&&ie){let W=gt(qt[0]);e.texStorage2D(s.TEXTURE_2D,ht,Lt,W.width,W.height)}for(let W=0,K=qt.length;W<K;W++)yt=qt[W],kt?P&&e.texSubImage2D(s.TEXTURE_2D,W,0,0,xt,Rt,yt):e.texImage2D(s.TEXTURE_2D,W,Lt,xt,Rt,yt);y.generateMipmaps=!1}else if(kt){if(ie){let W=gt($);e.texStorage2D(s.TEXTURE_2D,ht,Lt,W.width,W.height)}P&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,xt,Rt,$)}else e.texImage2D(s.TEXTURE_2D,0,Lt,xt,Rt,$);g(y)&&f(q),It.__version=X.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function nt(S,y,N){if(y.image.length!==6)return;let q=Qt(S,y),j=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+N);let X=n.get(j);if(j.version!==X.__version||q===!0){e.activeTexture(s.TEXTURE0+N);let It=Yt.getPrimaries(Yt.workingColorSpace),lt=y.colorSpace===Dn?null:Yt.getPrimaries(y.colorSpace),mt=y.colorSpace===Dn||It===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,mt);let Wt=y.isCompressedTexture||y.image[0].isCompressedTexture,$=y.image[0]&&y.image[0].isDataTexture,xt=[];for(let K=0;K<6;K++)!Wt&&!$?xt[K]=A(y.image[K],!0,i.maxCubemapSize):xt[K]=$?y.image[K].image:y.image[K],xt[K]=Vt(y,xt[K]);let Rt=xt[0],Lt=r.convert(y.format,y.colorSpace),yt=r.convert(y.type),qt=v(y.internalFormat,Lt,yt,y.colorSpace),kt=y.isVideoTexture!==!0,ie=X.__version===void 0||q===!0,P=j.dataReady,ht=U(y,Rt);Ft(s.TEXTURE_CUBE_MAP,y);let W;if(Wt){kt&&ie&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,qt,Rt.width,Rt.height);for(let K=0;K<6;K++){W=xt[K].mipmaps;for(let ft=0;ft<W.length;ft++){let ut=W[ft];y.format!==je?Lt!==null?kt?P&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Lt,ut.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,qt,ut.width,ut.height,0,ut.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,0,0,ut.width,ut.height,Lt,yt,ut.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft,qt,ut.width,ut.height,0,Lt,yt,ut.data)}}}else{if(W=y.mipmaps,kt&&ie){W.length>0&&ht++;let K=gt(xt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ht,qt,K.width,K.height)}for(let K=0;K<6;K++)if($){kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,xt[K].width,xt[K].height,Lt,yt,xt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,xt[K].width,xt[K].height,0,Lt,yt,xt[K].data);for(let ft=0;ft<W.length;ft++){let Bt=W[ft].image[K].image;kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Bt.width,Bt.height,Lt,yt,Bt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,qt,Bt.width,Bt.height,0,Lt,yt,Bt.data)}}else{kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Lt,yt,xt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,qt,Lt,yt,xt[K]);for(let ft=0;ft<W.length;ft++){let ut=W[ft];kt?P&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,0,0,Lt,yt,ut.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ft+1,qt,Lt,yt,ut.image[K])}}}g(y)&&f(s.TEXTURE_CUBE_MAP),X.__version=j.version,y.onUpdate&&y.onUpdate(y)}S.__version=y.version}function vt(S,y,N,q,j,X){let It=r.convert(N.format,N.colorSpace),lt=r.convert(N.type),mt=v(N.internalFormat,It,lt,N.colorSpace),Wt=n.get(y),$=n.get(N);if($.__renderTarget=y,!Wt.__hasExternalTextures){let xt=Math.max(1,y.width>>X),Rt=Math.max(1,y.height>>X);j===s.TEXTURE_3D||j===s.TEXTURE_2D_ARRAY?e.texImage3D(j,X,mt,xt,Rt,y.depth,0,It,lt,null):e.texImage2D(j,X,mt,xt,Rt,0,It,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,S),At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,j,$.__webglTexture,0,J(y)):(j===s.TEXTURE_2D||j>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,j,$.__webglTexture,X),e.bindFramebuffer(s.FRAMEBUFFER,null)}function rt(S,y,N){if(s.bindRenderbuffer(s.RENDERBUFFER,S),y.depthBuffer){let q=y.depthTexture,j=q&&q.isDepthTexture?q.type:null,X=x(y.stencilBuffer,j),It=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=J(y);At(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,X,y.width,y.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,X,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,X,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,It,s.RENDERBUFFER,S)}else{let q=y.textures;for(let j=0;j<q.length;j++){let X=q[j],It=r.convert(X.format,X.colorSpace),lt=r.convert(X.type),mt=v(X.internalFormat,It,lt,X.colorSpace),Wt=J(y);N&&At(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,mt,y.width,y.height):At(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,mt,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,mt,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(S,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,S),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(y.depthTexture);q.__renderTarget=y,(!q.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let j=q.__webglTexture,X=J(y);if(y.depthTexture.format===Li)At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,j,0);else if(y.depthTexture.format===Hi)At(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0,X):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function Dt(S){let y=n.get(S),N=S.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==S.depthTexture){let q=S.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),q){let j=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,q.removeEventListener("dispose",j)};q.addEventListener("dispose",j),y.__depthDisposeCallback=j}y.__boundDepthTexture=q}if(S.depthTexture&&!y.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Tt(y.__webglFramebuffer,S)}else if(N){y.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[q]),y.__webglDepthbuffer[q]===void 0)y.__webglDepthbuffer[q]=s.createRenderbuffer(),rt(y.__webglDepthbuffer[q],S,!1);else{let j=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[q];s.bindRenderbuffer(s.RENDERBUFFER,X),s.framebufferRenderbuffer(s.FRAMEBUFFER,j,s.RENDERBUFFER,X)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),rt(y.__webglDepthbuffer,S,!1);else{let q=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,j=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,j),s.framebufferRenderbuffer(s.FRAMEBUFFER,q,s.RENDERBUFFER,j)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Pt(S,y,N){let q=n.get(S);y!==void 0&&vt(q.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&Dt(S)}function Xt(S){let y=S.texture,N=n.get(S),q=n.get(y);S.addEventListener("dispose",w);let j=S.textures,X=S.isWebGLCubeRenderTarget===!0,It=j.length>1;if(It||(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=y.version,a.memory.textures++),X){N.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer[lt]=[];for(let mt=0;mt<y.mipmaps.length;mt++)N.__webglFramebuffer[lt][mt]=s.createFramebuffer()}else N.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){N.__webglFramebuffer=[];for(let lt=0;lt<y.mipmaps.length;lt++)N.__webglFramebuffer[lt]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(It)for(let lt=0,mt=j.length;lt<mt;lt++){let Wt=n.get(j[lt]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(S.samples>0&&At(S)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let lt=0;lt<j.length;lt++){let mt=j[lt];N.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[lt]);let Wt=r.convert(mt.format,mt.colorSpace),$=r.convert(mt.type),xt=v(mt.internalFormat,Wt,$,mt.colorSpace,S.isXRRenderTarget===!0),Rt=J(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,Rt,xt,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,N.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(X){e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),Ft(s.TEXTURE_CUBE_MAP,y);for(let lt=0;lt<6;lt++)if(y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)vt(N.__webglFramebuffer[lt][mt],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,mt);else vt(N.__webglFramebuffer[lt],S,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);g(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(It){for(let lt=0,mt=j.length;lt<mt;lt++){let Wt=j[lt],$=n.get(Wt);e.bindTexture(s.TEXTURE_2D,$.__webglTexture),Ft(s.TEXTURE_2D,Wt),vt(N.__webglFramebuffer,S,Wt,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),g(Wt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(lt=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,q.__webglTexture),Ft(lt,y),y.mipmaps&&y.mipmaps.length>0)for(let mt=0;mt<y.mipmaps.length;mt++)vt(N.__webglFramebuffer[mt],S,y,s.COLOR_ATTACHMENT0,lt,mt);else vt(N.__webglFramebuffer,S,y,s.COLOR_ATTACHMENT0,lt,0);g(y)&&f(lt),e.unbindTexture()}S.depthBuffer&&Dt(S)}function Q(S){let y=S.textures;for(let N=0,q=y.length;N<q;N++){let j=y[N];if(g(j)){let X=_(S),It=n.get(j).__webglTexture;e.bindTexture(X,It),f(X),e.unbindTexture()}}}let et=[],b=[];function bt(S){if(S.samples>0){if(At(S)===!1){let y=S.textures,N=S.width,q=S.height,j=s.COLOR_BUFFER_BIT,X=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,It=n.get(S),lt=y.length>1;if(lt)for(let mt=0;mt<y.length;mt++)e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,It.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglFramebuffer);for(let mt=0;mt<y.length;mt++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(j|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(j|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,It.__webglColorRenderbuffer[mt]);let Wt=n.get(y[mt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,N,q,0,0,N,q,j,s.NEAREST),c===!0&&(et.length=0,b.length=0,et.push(s.COLOR_ATTACHMENT0+mt),S.depthBuffer&&S.resolveDepthBuffer===!1&&(et.push(X),b.push(X),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,b)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,et))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let mt=0;mt<y.length;mt++){e.bindFramebuffer(s.FRAMEBUFFER,It.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.RENDERBUFFER,It.__webglColorRenderbuffer[mt]);let Wt=n.get(y[mt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,It.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+mt,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,It.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let y=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function J(S){return Math.min(i.maxSamples,S.samples)}function At(S){let y=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function at(S){let y=a.render.frame;u.get(S)!==y&&(u.set(S,y),S.update())}function Vt(S,y){let N=S.colorSpace,q=S.format,j=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==Xi&&N!==Dn&&(Yt.getTransfer(N)===te?(q!==je||j!==vn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),y}function gt(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=H,this.setTexture3D=tt,this.setTextureCube=G,this.rebindTextures=Pt,this.setupRenderTarget=Xt,this.updateRenderTargetMipmap=Q,this.updateMultisampleRenderTarget=bt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=At}function pm(s,t){function e(n,i=Dn){let r,a=Yt.getTransfer(i);if(n===vn)return s.UNSIGNED_BYTE;if(n===cc)return s.UNSIGNED_SHORT_4_4_4_4;if(n===lc)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nh)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===th)return s.BYTE;if(n===eh)return s.SHORT;if(n===hs)return s.UNSIGNED_SHORT;if(n===oc)return s.INT;if(n===ii)return s.UNSIGNED_INT;if(n===rn)return s.FLOAT;if(n===Cs)return s.HALF_FLOAT;if(n===ih)return s.ALPHA;if(n===sh)return s.RGB;if(n===je)return s.RGBA;if(n===rh)return s.LUMINANCE;if(n===ah)return s.LUMINANCE_ALPHA;if(n===Li)return s.DEPTH_COMPONENT;if(n===Hi)return s.DEPTH_STENCIL;if(n===hc)return s.RED;if(n===uc)return s.RED_INTEGER;if(n===oh)return s.RG;if(n===dc)return s.RG_INTEGER;if(n===fc)return s.RGBA_INTEGER;if(n===ar||n===or||n===cr||n===lr)if(a===te)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===ar)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===ar)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===or)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===lr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Ga||n===Wa||n===qa||n===Xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Wa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Ya||n===Za||n===Ka)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Ya||n===Za)return a===te?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Ka)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Qa||n===ja||n===Ja||n===$a||n===to||n===eo||n===no||n===io||n===so||n===ro||n===ao||n===oo||n===co||n===lo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Qa)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ja)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Ja)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$a)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===to)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===eo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===no)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===io)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===so)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ro)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ao)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===oo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===co)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===lo)return a===te?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===hr||n===ho||n===uo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===hr)return a===te?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ho)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===ch||n===fo||n===po||n===go)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===hr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===fo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===po)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===go)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ki?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var Uo=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},be=class extends Ie{constructor(){super(),this.isGroup=!0,this.type="Group"}},gm={type:"move"},os=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new be,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new be,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new be,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),f=this._getHandJoint(l,A);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let u=l.joints["index-finger-tip"],d=l.joints["thumb-tip"],h=u.position.distanceTo(d.position),p=.02,m=.005;l.inputState.pinching&&h>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(gm)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new be;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},mm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Am=`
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

}`,Lo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Re,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new on({vertexShader:mm,fragmentShader:Am,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ut(new Mn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Do=class extends kn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,u=null,d=null,h=null,p=null,m=null,A=new Lo,g=e.getContextAttributes(),f=null,_=null,v=[],x=[],U=new st,E=null,w=new Se;w.viewport=new de;let V=new Se;V.viewport=new de;let M=[w,V],C=new Uo,T=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let nt=v[Y];return nt===void 0&&(nt=new os,v[Y]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(Y){let nt=v[Y];return nt===void 0&&(nt=new os,v[Y]=nt),nt.getGripSpace()},this.getHand=function(Y){let nt=v[Y];return nt===void 0&&(nt=new os,v[Y]=nt),nt.getHandSpace()};function F(Y){let nt=x.indexOf(Y.inputSource);if(nt===-1)return;let vt=v[nt];vt!==void 0&&(vt.update(Y.inputSource,Y.frame,l||a),vt.dispatchEvent({type:Y.type,data:Y.inputSource}))}function z(){i.removeEventListener("select",F),i.removeEventListener("selectstart",F),i.removeEventListener("selectend",F),i.removeEventListener("squeeze",F),i.removeEventListener("squeezestart",F),i.removeEventListener("squeezeend",F),i.removeEventListener("end",z),i.removeEventListener("inputsourceschange",Z);for(let Y=0;Y<v.length;Y++){let nt=x[Y];nt!==null&&(x[Y]=null,v[Y].disconnect(nt))}T=null,k=null,A.reset(),t.setRenderTarget(f),p=null,h=null,d=null,i=null,_=null,Qt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){r=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Y){l=Y},this.getBaseLayer=function(){return h!==null?h:p},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(Y){if(i=Y,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",F),i.addEventListener("selectstart",F),i.addEventListener("selectend",F),i.addEventListener("squeeze",F),i.addEventListener("squeezestart",F),i.addEventListener("squeezeend",F),i.addEventListener("end",z),i.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(U),i.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,nt),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),_=new In(p.framebufferWidth,p.framebufferHeight,{format:je,type:vn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,vt=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Hi:Li,vt=g.stencil?ki:ii);let Tt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};d=new XRWebGLBinding(i,e),h=d.createProjectionLayer(Tt),i.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new In(h.textureWidth,h.textureHeight,{format:je,type:vn,depthTexture:new _r(h.textureWidth,h.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),Qt.setContext(i),Qt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Z(Y){for(let nt=0;nt<Y.removed.length;nt++){let vt=Y.removed[nt],rt=x.indexOf(vt);rt>=0&&(x[rt]=null,v[rt].disconnect(vt))}for(let nt=0;nt<Y.added.length;nt++){let vt=Y.added[nt],rt=x.indexOf(vt);if(rt===-1){for(let Dt=0;Dt<v.length;Dt++)if(Dt>=x.length){x.push(vt),rt=Dt;break}else if(x[Dt]===null){x[Dt]=vt,rt=Dt;break}if(rt===-1)break}let Tt=v[rt];Tt&&Tt.connect(vt)}}let H=new R,tt=new R;function G(Y,nt,vt){H.setFromMatrixPosition(nt.matrixWorld),tt.setFromMatrixPosition(vt.matrixWorld);let rt=H.distanceTo(tt),Tt=nt.projectionMatrix.elements,Dt=vt.projectionMatrix.elements,Pt=Tt[14]/(Tt[10]-1),Xt=Tt[14]/(Tt[10]+1),Q=(Tt[9]+1)/Tt[5],et=(Tt[9]-1)/Tt[5],b=(Tt[8]-1)/Tt[0],bt=(Dt[8]+1)/Dt[0],J=Pt*b,At=Pt*bt,at=rt/(-b+bt),Vt=at*-b;if(nt.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(Vt),Y.translateZ(at),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let gt=Pt+at,S=Xt+at,y=J-Vt,N=At+(rt-Vt),q=Q*Xt/S*gt,j=et*Xt/S*gt;Y.projectionMatrix.makePerspective(y,N,q,j,gt,S),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function ot(Y,nt){nt===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(nt.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(i===null)return;let nt=Y.near,vt=Y.far;A.texture!==null&&(A.depthNear>0&&(nt=A.depthNear),A.depthFar>0&&(vt=A.depthFar)),C.near=V.near=w.near=nt,C.far=V.far=w.far=vt,(T!==C.near||k!==C.far)&&(i.updateRenderState({depthNear:C.near,depthFar:C.far}),T=C.near,k=C.far),w.layers.mask=Y.layers.mask|2,V.layers.mask=Y.layers.mask|4,C.layers.mask=w.layers.mask|V.layers.mask;let rt=Y.parent,Tt=C.cameras;ot(C,rt);for(let Dt=0;Dt<Tt.length;Dt++)ot(Tt[Dt],rt);Tt.length===2?G(C,w,V):C.projectionMatrix.copy(w.projectionMatrix),pt(Y,C,rt)};function pt(Y,nt,vt){vt===null?Y.matrix.copy(nt.matrixWorld):(Y.matrix.copy(vt.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(nt.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(nt.projectionMatrix),Y.projectionMatrixInverse.copy(nt.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=xo*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return C},this.getFoveation=function(){if(!(h===null&&p===null))return c},this.setFoveation=function(Y){c=Y,h!==null&&(h.fixedFoveation=Y),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Y)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(C)};let Ct=null;function Ft(Y,nt){if(u=nt.getViewerPose(l||a),m=nt,u!==null){let vt=u.views;p!==null&&(t.setRenderTargetFramebuffer(_,p.framebuffer),t.setRenderTarget(_));let rt=!1;vt.length!==C.cameras.length&&(C.cameras.length=0,rt=!0);for(let Dt=0;Dt<vt.length;Dt++){let Pt=vt[Dt],Xt=null;if(p!==null)Xt=p.getViewport(Pt);else{let et=d.getViewSubImage(h,Pt);Xt=et.viewport,Dt===0&&(t.setRenderTargetTextures(_,et.colorTexture,h.ignoreDepthValues?void 0:et.depthStencilTexture),t.setRenderTarget(_))}let Q=M[Dt];Q===void 0&&(Q=new Se,Q.layers.enable(Dt),Q.viewport=new de,M[Dt]=Q),Q.matrix.fromArray(Pt.transform.matrix),Q.matrix.decompose(Q.position,Q.quaternion,Q.scale),Q.projectionMatrix.fromArray(Pt.projectionMatrix),Q.projectionMatrixInverse.copy(Q.projectionMatrix).invert(),Q.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),Dt===0&&(C.matrix.copy(Q.matrix),C.matrix.decompose(C.position,C.quaternion,C.scale)),rt===!0&&C.cameras.push(Q)}let Tt=i.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let Dt=d.getDepthInformation(vt[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(t,Dt,i.renderState)}}for(let vt=0;vt<v.length;vt++){let rt=x[vt],Tt=v[vt];rt!==null&&Tt!==void 0&&Tt.update(rt,nt,l||a)}Ct&&Ct(Y,nt),nt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Qt=new ph;Qt.setAnimationLoop(Ft),this.setAnimationLoop=function(Y){Ct=Y},this.dispose=function(){}}},jn=new ke,xm=new ne;function ym(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,fh(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,_,v,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),d(g,f)):f.isMeshPhongMaterial?(r(g,f),u(g,f)):f.isMeshStandardMaterial?(r(g,f),h(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),A(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,_,v):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===Te&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===Te&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let _=t.get(f),v=_.envMap,x=_.envMapRotation;v&&(g.envMap.value=v,jn.copy(x),jn.x*=-1,jn.y*=-1,jn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(jn.y*=-1,jn.z*=-1),g.envMapRotation.value.setFromMatrix4(xm.makeRotationFromEuler(jn)),g.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,_,v){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*_,g.scale.value=v*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function u(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function d(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function h(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,_){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===Te&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let _=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Cm(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,v){let x=v.program;n.uniformBlockBinding(_,x)}function l(_,v){let x=i[_.id];x===void 0&&(m(_),x=u(_),i[_.id]=x,_.addEventListener("dispose",g));let U=v.program;n.updateUBOMapping(_,U);let E=t.render.frame;r[_.id]!==E&&(h(_),r[_.id]=E)}function u(_){let v=d();_.__bindingPointIndex=v;let x=s.createBuffer(),U=_.__size,E=_.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,U,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,x),x}function d(){for(let _=0;_<o;_++)if(a.indexOf(_)===-1)return a.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let v=i[_.id],x=_.uniforms,U=_.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let E=0,w=x.length;E<w;E++){let V=Array.isArray(x[E])?x[E]:[x[E]];for(let M=0,C=V.length;M<C;M++){let T=V[M];if(p(T,E,M,U)===!0){let k=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],z=0;for(let Z=0;Z<F.length;Z++){let H=F[Z],tt=A(H);typeof H=="number"||typeof H=="boolean"?(T.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,k+z,T.__data)):H.isMatrix3?(T.__data[0]=H.elements[0],T.__data[1]=H.elements[1],T.__data[2]=H.elements[2],T.__data[3]=0,T.__data[4]=H.elements[3],T.__data[5]=H.elements[4],T.__data[6]=H.elements[5],T.__data[7]=0,T.__data[8]=H.elements[6],T.__data[9]=H.elements[7],T.__data[10]=H.elements[8],T.__data[11]=0):(H.toArray(T.__data,z),z+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,T.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(_,v,x,U){let E=_.value,w=v+"_"+x;if(U[w]===void 0)return typeof E=="number"||typeof E=="boolean"?U[w]=E:U[w]=E.clone(),!0;{let V=U[w];if(typeof E=="number"||typeof E=="boolean"){if(V!==E)return U[w]=E,!0}else if(V.equals(E)===!1)return V.copy(E),!0}return!1}function m(_){let v=_.uniforms,x=0,U=16;for(let w=0,V=v.length;w<V;w++){let M=Array.isArray(v[w])?v[w]:[v[w]];for(let C=0,T=M.length;C<T;C++){let k=M[C],F=Array.isArray(k.value)?k.value:[k.value];for(let z=0,Z=F.length;z<Z;z++){let H=F[z],tt=A(H),G=x%U,ot=G%tt.boundary,pt=G+ot;x+=ot,pt!==0&&U-pt<tt.storage&&(x+=U-pt),k.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=tt.storage}}}let E=x%U;return E>0&&(x+=U-E),_.__size=x,_.__cache={},this}function A(_){let v={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(v.boundary=4,v.storage=4):_.isVector2?(v.boundary=8,v.storage=8):_.isVector3||_.isColor?(v.boundary=16,v.storage=12):_.isVector4?(v.boundary=16,v.storage=16):_.isMatrix3?(v.boundary=48,v.storage=48):_.isMatrix4?(v.boundary=64,v.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),v}function g(_){let v=_.target;v.removeEventListener("dispose",g);let x=a.indexOf(v.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function f(){for(let _ in i)s.deleteBuffer(i[_]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var Mr=class{constructor(t={}){let{canvas:e=_u(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),A=new Int32Array(4),g=null,f=null,_=[],v=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=we,this.toneMapping=Bn,this.toneMappingExposure=1;let x=this,U=!1,E=0,w=0,V=null,M=-1,C=null,T=new de,k=new de,F=null,z=new Gt(0),Z=0,H=e.width,tt=e.height,G=1,ot=null,pt=null,Ct=new de(0,0,H,tt),Ft=new de(0,0,H,tt),Qt=!1,Y=new us,nt=!1,vt=!1,rt=new ne,Tt=new ne,Dt=new R,Pt=new de,Xt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Q=!1;function et(){return V===null?G:1}let b=n;function bt(I,L){return e.getContext(I,L)}try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${rc}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ft,!1),e.addEventListener("webglcontextcreationerror",ut,!1),b===null){let L="webgl2";if(b=bt(L,I),b===null)throw bt(L)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let J,At,at,Vt,gt,S,y,N,q,j,X,It,lt,mt,Wt,$,xt,Rt,Lt,yt,qt,kt,ie,P;function ht(){J=new Np(b),J.init(),kt=new pm(b,J),At=new Vp(b,J,t,kt),at=new um(b,J),At.reverseDepthBuffer&&h&&at.buffers.depth.setReversed(!0),Vt=new Op(b),gt=new Jg,S=new fm(b,J,at,gt,At,kt,Vt),y=new Pp(x),N=new Dp(x),q=new qu(b),ie=new wp(b,q),j=new Fp(b,q,Vt,ie),X=new kp(b,j,q,Vt),Lt=new zp(b,At,S),$=new Rp(gt),It=new jg(x,y,N,J,At,ie,$),lt=new ym(x,gt),mt=new tm,Wt=new am(J),Rt=new Ep(x,y,N,at,X,p,c),xt=new lm(x,X,At),P=new Cm(b,Vt,At,at),yt=new Tp(b,J,Vt),qt=new Bp(b,J,Vt),Vt.programs=It.programs,x.capabilities=At,x.extensions=J,x.properties=gt,x.renderLists=mt,x.shadowMap=xt,x.state=at,x.info=Vt}ht();let W=new Do(x,b);this.xr=W,this.getContext=function(){return b},this.getContextAttributes=function(){return b.getContextAttributes()},this.forceContextLoss=function(){let I=J.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=J.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(H,tt,!1))},this.getSize=function(I){return I.set(H,tt)},this.setSize=function(I,L,B=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=I,tt=L,e.width=Math.floor(I*G),e.height=Math.floor(L*G),B===!0&&(e.style.width=I+"px",e.style.height=L+"px"),this.setViewport(0,0,I,L)},this.getDrawingBufferSize=function(I){return I.set(H*G,tt*G).floor()},this.setDrawingBufferSize=function(I,L,B){H=I,tt=L,G=B,e.width=Math.floor(I*B),e.height=Math.floor(L*B),this.setViewport(0,0,I,L)},this.getCurrentViewport=function(I){return I.copy(T)},this.getViewport=function(I){return I.copy(Ct)},this.setViewport=function(I,L,B,O){I.isVector4?Ct.set(I.x,I.y,I.z,I.w):Ct.set(I,L,B,O),at.viewport(T.copy(Ct).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(Ft)},this.setScissor=function(I,L,B,O){I.isVector4?Ft.set(I.x,I.y,I.z,I.w):Ft.set(I,L,B,O),at.scissor(k.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(I){at.setScissorTest(Qt=I)},this.setOpaqueSort=function(I){ot=I},this.setTransparentSort=function(I){pt=I},this.getClearColor=function(I){return I.copy(Rt.getClearColor())},this.setClearColor=function(){Rt.setClearColor.apply(Rt,arguments)},this.getClearAlpha=function(){return Rt.getClearAlpha()},this.setClearAlpha=function(){Rt.setClearAlpha.apply(Rt,arguments)},this.clear=function(I=!0,L=!0,B=!0){let O=0;if(I){let D=!1;if(V!==null){let it=V.texture.format;D=it===fc||it===dc||it===uc}if(D){let it=V.texture.type,dt=it===vn||it===ii||it===hs||it===ki||it===cc||it===lc,_t=Rt.getClearColor(),Mt=Rt.getClearAlpha(),Nt=_t.r,Ot=_t.g,St=_t.b;dt?(m[0]=Nt,m[1]=Ot,m[2]=St,m[3]=Mt,b.clearBufferuiv(b.COLOR,0,m)):(A[0]=Nt,A[1]=Ot,A[2]=St,A[3]=Mt,b.clearBufferiv(b.COLOR,0,A))}else O|=b.COLOR_BUFFER_BIT}L&&(O|=b.DEPTH_BUFFER_BIT),B&&(O|=b.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),b.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ft,!1),e.removeEventListener("webglcontextcreationerror",ut,!1),mt.dispose(),Wt.dispose(),gt.dispose(),y.dispose(),N.dispose(),X.dispose(),ie.dispose(),P.dispose(),It.dispose(),W.dispose(),W.removeEventListener("sessionstart",Mc),W.removeEventListener("sessionend",Sc),Wn.stop()};function K(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ft(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let I=Vt.autoReset,L=xt.enabled,B=xt.autoUpdate,O=xt.needsUpdate,D=xt.type;ht(),Vt.autoReset=I,xt.enabled=L,xt.autoUpdate=B,xt.needsUpdate=O,xt.type=D}function ut(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Bt(I){let L=I.target;L.removeEventListener("dispose",Bt),ue(L)}function ue(I){ye(I),gt.remove(I)}function ye(I){let L=gt.get(I).programs;L!==void 0&&(L.forEach(function(B){It.releaseProgram(B)}),I.isShaderMaterial&&It.releaseShaderCache(I))}this.renderBufferDirect=function(I,L,B,O,D,it){L===null&&(L=Xt);let dt=D.isMesh&&D.matrixWorld.determinant()<0,_t=wh(I,L,B,O,D);at.setMaterial(O,dt);let Mt=B.index,Nt=1;if(O.wireframe===!0){if(Mt=j.getWireframeAttribute(B),Mt===void 0)return;Nt=2}let Ot=B.drawRange,St=B.attributes.position,Zt=Ot.start*Nt,se=(Ot.start+Ot.count)*Nt;it!==null&&(Zt=Math.max(Zt,it.start*Nt),se=Math.min(se,(it.start+it.count)*Nt)),Mt!==null?(Zt=Math.max(Zt,0),se=Math.min(se,Mt.count)):St!=null&&(Zt=Math.max(Zt,0),se=Math.min(se,St.count));let ae=se-Zt;if(ae<0||ae===1/0)return;ie.setup(D,O,_t,B,Mt);let Ee,jt=yt;if(Mt!==null&&(Ee=q.get(Mt),jt=qt,jt.setIndex(Ee)),D.isMesh)O.wireframe===!0?(at.setLineWidth(O.wireframeLinewidth*et()),jt.setMode(b.LINES)):jt.setMode(b.TRIANGLES);else if(D.isLine){let wt=O.linewidth;wt===void 0&&(wt=1),at.setLineWidth(wt*et()),D.isLineSegments?jt.setMode(b.LINES):D.isLineLoop?jt.setMode(b.LINE_LOOP):jt.setMode(b.LINE_STRIP)}else D.isPoints?jt.setMode(b.POINTS):D.isSprite&&jt.setMode(b.TRIANGLES);if(D.isBatchedMesh)if(D._multiDrawInstances!==null)jt.renderMultiDrawInstances(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount,D._multiDrawInstances);else if(J.get("WEBGL_multi_draw"))jt.renderMultiDraw(D._multiDrawStarts,D._multiDrawCounts,D._multiDrawCount);else{let wt=D._multiDrawStarts,hn=D._multiDrawCounts,Jt=D._multiDrawCount,Xe=Mt?q.get(Mt).bytesPerElement:1,hi=gt.get(O).currentProgram.getUniforms();for(let Pe=0;Pe<Jt;Pe++)hi.setValue(b,"_gl_DrawID",Pe),jt.render(wt[Pe]/Xe,hn[Pe])}else if(D.isInstancedMesh)jt.renderInstances(Zt,ae,D.count);else if(B.isInstancedBufferGeometry){let wt=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,hn=Math.min(B.instanceCount,wt);jt.renderInstances(Zt,ae,hn)}else jt.render(Zt,ae)};function $t(I,L,B){I.transparent===!0&&I.side===Qe&&I.forceSinglePass===!1?(I.side=Te,I.needsUpdate=!0,ws(I,L,B),I.side=zn,I.needsUpdate=!0,ws(I,L,B),I.side=Qe):ws(I,L,B)}this.compile=function(I,L,B=null){B===null&&(B=I),f=Wt.get(B),f.init(L),v.push(f),B.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),I!==B&&I.traverseVisible(function(D){D.isLight&&D.layers.test(L.layers)&&(f.pushLight(D),D.castShadow&&f.pushShadow(D))}),f.setupLights();let O=new Set;return I.traverse(function(D){if(!(D.isMesh||D.isPoints||D.isLine||D.isSprite))return;let it=D.material;if(it)if(Array.isArray(it))for(let dt=0;dt<it.length;dt++){let _t=it[dt];$t(_t,B,D),O.add(_t)}else $t(it,B,D),O.add(it)}),v.pop(),f=null,O},this.compileAsync=function(I,L,B=null){let O=this.compile(I,L,B);return new Promise(D=>{function it(){if(O.forEach(function(dt){gt.get(dt).currentProgram.isReady()&&O.delete(dt)}),O.size===0){D(I);return}setTimeout(it,10)}J.get("KHR_parallel_shader_compile")!==null?it():setTimeout(it,10)})};let qe=null;function ln(I){qe&&qe(I)}function Mc(){Wn.stop()}function Sc(){Wn.start()}let Wn=new ph;Wn.setAnimationLoop(ln),typeof self!="undefined"&&Wn.setContext(self),this.setAnimationLoop=function(I){qe=I,W.setAnimationLoop(I),I===null?Wn.stop():Wn.start()},W.addEventListener("sessionstart",Mc),W.addEventListener("sessionend",Sc),this.render=function(I,L){if(L!==void 0&&L.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),L.parent===null&&L.matrixWorldAutoUpdate===!0&&L.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(L),L=W.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,L,V),f=Wt.get(I,v.length),f.init(L),v.push(f),Tt.multiplyMatrices(L.projectionMatrix,L.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),vt=this.localClippingEnabled,nt=$.init(this.clippingPlanes,vt),g=mt.get(I,_.length),g.init(),_.push(g),W.enabled===!0&&W.isPresenting===!0){let it=x.xr.getDepthSensingMesh();it!==null&&Zr(it,L,-1/0,x.sortObjects)}Zr(I,L,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ot,pt),Q=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,Q&&Rt.addToRenderList(g,I),this.info.render.frame++,nt===!0&&$.beginShadows();let B=f.state.shadowsArray;xt.render(B,I,L),nt===!0&&$.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=g.opaque,D=g.transmissive;if(f.setupLights(),L.isArrayCamera){let it=L.cameras;if(D.length>0)for(let dt=0,_t=it.length;dt<_t;dt++){let Mt=it[dt];Ec(O,D,I,Mt)}Q&&Rt.render(I);for(let dt=0,_t=it.length;dt<_t;dt++){let Mt=it[dt];bc(g,I,Mt,Mt.viewport)}}else D.length>0&&Ec(O,D,I,L),Q&&Rt.render(I),bc(g,I,L);V!==null&&(S.updateMultisampleRenderTarget(V),S.updateRenderTargetMipmap(V)),I.isScene===!0&&I.onAfterRender(x,I,L),ie.resetDefaultState(),M=-1,C=null,v.pop(),v.length>0?(f=v[v.length-1],nt===!0&&$.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function Zr(I,L,B,O){if(I.visible===!1)return;if(I.layers.test(L.layers)){if(I.isGroup)B=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(L);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||Y.intersectsSprite(I)){O&&Pt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Tt);let dt=X.update(I),_t=I.material;_t.visible&&g.push(I,dt,_t,B,Pt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||Y.intersectsObject(I))){let dt=X.update(I),_t=I.material;if(O&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Pt.copy(I.boundingSphere.center)):(dt.boundingSphere===null&&dt.computeBoundingSphere(),Pt.copy(dt.boundingSphere.center)),Pt.applyMatrix4(I.matrixWorld).applyMatrix4(Tt)),Array.isArray(_t)){let Mt=dt.groups;for(let Nt=0,Ot=Mt.length;Nt<Ot;Nt++){let St=Mt[Nt],Zt=_t[St.materialIndex];Zt&&Zt.visible&&g.push(I,dt,Zt,B,Pt.z,St)}}else _t.visible&&g.push(I,dt,_t,B,Pt.z,null)}}let it=I.children;for(let dt=0,_t=it.length;dt<_t;dt++)Zr(it[dt],L,B,O)}function bc(I,L,B,O){let D=I.opaque,it=I.transmissive,dt=I.transparent;f.setupLightsView(B),nt===!0&&$.setGlobalState(x.clippingPlanes,B),O&&at.viewport(T.copy(O)),D.length>0&&Es(D,L,B),it.length>0&&Es(it,L,B),dt.length>0&&Es(dt,L,B),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function Ec(I,L,B,O){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new In(1,1,{generateMipmaps:!0,type:J.has("EXT_color_buffer_half_float")||J.has("EXT_color_buffer_float")?Cs:vn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Yt.workingColorSpace}));let it=f.state.transmissionRenderTarget[O.id],dt=O.viewport||T;it.setSize(dt.z,dt.w);let _t=x.getRenderTarget();x.setRenderTarget(it),x.getClearColor(z),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Q&&Rt.render(B);let Mt=x.toneMapping;x.toneMapping=Bn;let Nt=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),nt===!0&&$.setGlobalState(x.clippingPlanes,O),Es(I,B,O),S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it),J.has("WEBGL_multisampled_render_to_texture")===!1){let Ot=!1;for(let St=0,Zt=L.length;St<Zt;St++){let se=L[St],ae=se.object,Ee=se.geometry,jt=se.material,wt=se.group;if(jt.side===Qe&&ae.layers.test(O.layers)){let hn=jt.side;jt.side=Te,jt.needsUpdate=!0,wc(ae,B,O,Ee,jt,wt),jt.side=hn,jt.needsUpdate=!0,Ot=!0}}Ot===!0&&(S.updateMultisampleRenderTarget(it),S.updateRenderTargetMipmap(it))}x.setRenderTarget(_t),x.setClearColor(z,Z),Nt!==void 0&&(O.viewport=Nt),x.toneMapping=Mt}function Es(I,L,B){let O=L.isScene===!0?L.overrideMaterial:null;for(let D=0,it=I.length;D<it;D++){let dt=I[D],_t=dt.object,Mt=dt.geometry,Nt=O===null?dt.material:O,Ot=dt.group;_t.layers.test(B.layers)&&wc(_t,L,B,Mt,Nt,Ot)}}function wc(I,L,B,O,D,it){I.onBeforeRender(x,L,B,O,D,it),I.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),D.onBeforeRender(x,L,B,O,I,it),D.transparent===!0&&D.side===Qe&&D.forceSinglePass===!1?(D.side=Te,D.needsUpdate=!0,x.renderBufferDirect(B,L,O,D,I,it),D.side=zn,D.needsUpdate=!0,x.renderBufferDirect(B,L,O,D,I,it),D.side=Qe):x.renderBufferDirect(B,L,O,D,I,it),I.onAfterRender(x,L,B,O,D,it)}function ws(I,L,B){L.isScene!==!0&&(L=Xt);let O=gt.get(I),D=f.state.lights,it=f.state.shadowsArray,dt=D.state.version,_t=It.getParameters(I,D.state,it,L,B),Mt=It.getProgramCacheKey(_t),Nt=O.programs;O.environment=I.isMeshStandardMaterial?L.environment:null,O.fog=L.fog,O.envMap=(I.isMeshStandardMaterial?N:y).get(I.envMap||O.environment),O.envMapRotation=O.environment!==null&&I.envMap===null?L.environmentRotation:I.envMapRotation,Nt===void 0&&(I.addEventListener("dispose",Bt),Nt=new Map,O.programs=Nt);let Ot=Nt.get(Mt);if(Ot!==void 0){if(O.currentProgram===Ot&&O.lightsStateVersion===dt)return Vc(I,_t),Ot}else _t.uniforms=It.getUniforms(I),I.onBeforeCompile(_t,x),Ot=It.acquireProgram(_t,Mt),Nt.set(Mt,Ot),O.uniforms=_t.uniforms;let St=O.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(St.clippingPlanes=$.uniform),Vc(I,_t),O.needsLights=Vh(I),O.lightsStateVersion=dt,O.needsLights&&(St.ambientLightColor.value=D.state.ambient,St.lightProbe.value=D.state.probe,St.directionalLights.value=D.state.directional,St.directionalLightShadows.value=D.state.directionalShadow,St.spotLights.value=D.state.spot,St.spotLightShadows.value=D.state.spotShadow,St.rectAreaLights.value=D.state.rectArea,St.ltc_1.value=D.state.rectAreaLTC1,St.ltc_2.value=D.state.rectAreaLTC2,St.pointLights.value=D.state.point,St.pointLightShadows.value=D.state.pointShadow,St.hemisphereLights.value=D.state.hemi,St.directionalShadowMap.value=D.state.directionalShadowMap,St.directionalShadowMatrix.value=D.state.directionalShadowMatrix,St.spotShadowMap.value=D.state.spotShadowMap,St.spotLightMatrix.value=D.state.spotLightMatrix,St.spotLightMap.value=D.state.spotLightMap,St.pointShadowMap.value=D.state.pointShadowMap,St.pointShadowMatrix.value=D.state.pointShadowMatrix),O.currentProgram=Ot,O.uniformsList=null,Ot}function Tc(I){if(I.uniformsList===null){let L=I.currentProgram.getUniforms();I.uniformsList=Ni.seqWithValue(L.seq,I.uniforms)}return I.uniformsList}function Vc(I,L){let B=gt.get(I);B.outputColorSpace=L.outputColorSpace,B.batching=L.batching,B.batchingColor=L.batchingColor,B.instancing=L.instancing,B.instancingColor=L.instancingColor,B.instancingMorph=L.instancingMorph,B.skinning=L.skinning,B.morphTargets=L.morphTargets,B.morphNormals=L.morphNormals,B.morphColors=L.morphColors,B.morphTargetsCount=L.morphTargetsCount,B.numClippingPlanes=L.numClippingPlanes,B.numIntersection=L.numClipIntersection,B.vertexAlphas=L.vertexAlphas,B.vertexTangents=L.vertexTangents,B.toneMapping=L.toneMapping}function wh(I,L,B,O,D){L.isScene!==!0&&(L=Xt),S.resetTextureUnits();let it=L.fog,dt=O.isMeshStandardMaterial?L.environment:null,_t=V===null?x.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:Xi,Mt=(O.isMeshStandardMaterial?N:y).get(O.envMap||dt),Nt=O.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ot=!!B.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),St=!!B.morphAttributes.position,Zt=!!B.morphAttributes.normal,se=!!B.morphAttributes.color,ae=Bn;O.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ae=x.toneMapping);let Ee=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,jt=Ee!==void 0?Ee.length:0,wt=gt.get(O),hn=f.state.lights;if(nt===!0&&(vt===!0||I!==C)){let Oe=I===C&&O.id===M;$.setState(O,I,Oe)}let Jt=!1;O.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==hn.state.version||wt.outputColorSpace!==_t||D.isBatchedMesh&&wt.batching===!1||!D.isBatchedMesh&&wt.batching===!0||D.isBatchedMesh&&wt.batchingColor===!0&&D.colorTexture===null||D.isBatchedMesh&&wt.batchingColor===!1&&D.colorTexture!==null||D.isInstancedMesh&&wt.instancing===!1||!D.isInstancedMesh&&wt.instancing===!0||D.isSkinnedMesh&&wt.skinning===!1||!D.isSkinnedMesh&&wt.skinning===!0||D.isInstancedMesh&&wt.instancingColor===!0&&D.instanceColor===null||D.isInstancedMesh&&wt.instancingColor===!1&&D.instanceColor!==null||D.isInstancedMesh&&wt.instancingMorph===!0&&D.morphTexture===null||D.isInstancedMesh&&wt.instancingMorph===!1&&D.morphTexture!==null||wt.envMap!==Mt||O.fog===!0&&wt.fog!==it||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==$.numPlanes||wt.numIntersection!==$.numIntersection)||wt.vertexAlphas!==Nt||wt.vertexTangents!==Ot||wt.morphTargets!==St||wt.morphNormals!==Zt||wt.morphColors!==se||wt.toneMapping!==ae||wt.morphTargetsCount!==jt)&&(Jt=!0):(Jt=!0,wt.__version=O.version);let Xe=wt.currentProgram;Jt===!0&&(Xe=ws(O,L,D));let hi=!1,Pe=!1,Zi=!1,oe=Xe.getUniforms(),tn=wt.uniforms;if(at.useProgram(Xe.program)&&(hi=!0,Pe=!0,Zi=!0),O.id!==M&&(M=O.id,Pe=!0),hi||C!==I){at.buffers.depth.getReversed()?(rt.copy(I.projectionMatrix),Su(rt),bu(rt),oe.setValue(b,"projectionMatrix",rt)):oe.setValue(b,"projectionMatrix",I.projectionMatrix),oe.setValue(b,"viewMatrix",I.matrixWorldInverse);let En=oe.map.cameraPosition;En!==void 0&&En.setValue(b,Dt.setFromMatrixPosition(I.matrixWorld)),At.logarithmicDepthBuffer&&oe.setValue(b,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&oe.setValue(b,"isOrthographic",I.isOrthographicCamera===!0),C!==I&&(C=I,Pe=!0,Zi=!0)}if(D.isSkinnedMesh){oe.setOptional(b,D,"bindMatrix"),oe.setOptional(b,D,"bindMatrixInverse");let Oe=D.skeleton;Oe&&(Oe.boneTexture===null&&Oe.computeBoneTexture(),oe.setValue(b,"boneTexture",Oe.boneTexture,S))}D.isBatchedMesh&&(oe.setOptional(b,D,"batchingTexture"),oe.setValue(b,"batchingTexture",D._matricesTexture,S),oe.setOptional(b,D,"batchingIdTexture"),oe.setValue(b,"batchingIdTexture",D._indirectTexture,S),oe.setOptional(b,D,"batchingColorTexture"),D._colorsTexture!==null&&oe.setValue(b,"batchingColorTexture",D._colorsTexture,S));let Ki=B.morphAttributes;if((Ki.position!==void 0||Ki.normal!==void 0||Ki.color!==void 0)&&Lt.update(D,B,Xe),(Pe||wt.receiveShadow!==D.receiveShadow)&&(wt.receiveShadow=D.receiveShadow,oe.setValue(b,"receiveShadow",D.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(tn.envMap.value=Mt,tn.flipEnvMap.value=Mt.isCubeTexture&&Mt.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&L.environment!==null&&(tn.envMapIntensity.value=L.environmentIntensity),Pe&&(oe.setValue(b,"toneMappingExposure",x.toneMappingExposure),wt.needsLights&&Th(tn,Zi),it&&O.fog===!0&&lt.refreshFogUniforms(tn,it),lt.refreshMaterialUniforms(tn,O,G,tt,f.state.transmissionRenderTarget[I.id]),Ni.upload(b,Tc(wt),tn,S)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ni.upload(b,Tc(wt),tn,S),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&oe.setValue(b,"center",D.center),oe.setValue(b,"modelViewMatrix",D.modelViewMatrix),oe.setValue(b,"normalMatrix",D.normalMatrix),oe.setValue(b,"modelMatrix",D.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let Oe=O.uniformsGroups;for(let En=0,wn=Oe.length;En<wn;En++){let Rc=Oe[En];P.update(Rc,Xe),P.bind(Rc,Xe)}}return Xe}function Th(I,L){I.ambientLightColor.needsUpdate=L,I.lightProbe.needsUpdate=L,I.directionalLights.needsUpdate=L,I.directionalLightShadows.needsUpdate=L,I.pointLights.needsUpdate=L,I.pointLightShadows.needsUpdate=L,I.spotLights.needsUpdate=L,I.spotLightShadows.needsUpdate=L,I.rectAreaLights.needsUpdate=L,I.hemisphereLights.needsUpdate=L}function Vh(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return V},this.setRenderTargetTextures=function(I,L,B){gt.get(I.texture).__webglTexture=L,gt.get(I.depthTexture).__webglTexture=B;let O=gt.get(I);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=B===void 0,O.__autoAllocateDepthBuffer||J.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,L){let B=gt.get(I);B.__webglFramebuffer=L,B.__useDefaultFramebuffer=L===void 0},this.setRenderTarget=function(I,L=0,B=0){V=I,E=L,w=B;let O=!0,D=null,it=!1,dt=!1;if(I){let Mt=gt.get(I);if(Mt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(b.FRAMEBUFFER,null),O=!1;else if(Mt.__webglFramebuffer===void 0)S.setupRenderTarget(I);else if(Mt.__hasExternalTextures)S.rebindTextures(I,gt.get(I.texture).__webglTexture,gt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let St=I.depthTexture;if(Mt.__boundDepthTexture!==St){if(St!==null&&gt.has(St)&&(I.width!==St.image.width||I.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(I)}}let Nt=I.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(dt=!0);let Ot=gt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Ot[L])?D=Ot[L][B]:D=Ot[L],it=!0):I.samples>0&&S.useMultisampledRTT(I)===!1?D=gt.get(I).__webglMultisampledFramebuffer:Array.isArray(Ot)?D=Ot[B]:D=Ot,T.copy(I.viewport),k.copy(I.scissor),F=I.scissorTest}else T.copy(Ct).multiplyScalar(G).floor(),k.copy(Ft).multiplyScalar(G).floor(),F=Qt;if(at.bindFramebuffer(b.FRAMEBUFFER,D)&&O&&at.drawBuffers(I,D),at.viewport(T),at.scissor(k),at.setScissorTest(F),it){let Mt=gt.get(I.texture);b.framebufferTexture2D(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,b.TEXTURE_CUBE_MAP_POSITIVE_X+L,Mt.__webglTexture,B)}else if(dt){let Mt=gt.get(I.texture),Nt=L||0;b.framebufferTextureLayer(b.FRAMEBUFFER,b.COLOR_ATTACHMENT0,Mt.__webglTexture,B||0,Nt)}M=-1},this.readRenderTargetPixels=function(I,L,B,O,D,it,dt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let _t=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){at.bindFramebuffer(b.FRAMEBUFFER,_t);try{let Mt=I.texture,Nt=Mt.format,Ot=Mt.type;if(!At.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!At.textureTypeReadable(Ot)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}L>=0&&L<=I.width-O&&B>=0&&B<=I.height-D&&b.readPixels(L,B,O,D,kt.convert(Nt),kt.convert(Ot),it)}finally{let Mt=V!==null?gt.get(V).__webglFramebuffer:null;at.bindFramebuffer(b.FRAMEBUFFER,Mt)}}},this.readRenderTargetPixelsAsync=async function(I,L,B,O,D,it,dt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let _t=gt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&dt!==void 0&&(_t=_t[dt]),_t){let Mt=I.texture,Nt=Mt.format,Ot=Mt.type;if(!At.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!At.textureTypeReadable(Ot))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(L>=0&&L<=I.width-O&&B>=0&&B<=I.height-D){at.bindFramebuffer(b.FRAMEBUFFER,_t);let St=b.createBuffer();b.bindBuffer(b.PIXEL_PACK_BUFFER,St),b.bufferData(b.PIXEL_PACK_BUFFER,it.byteLength,b.STREAM_READ),b.readPixels(L,B,O,D,kt.convert(Nt),kt.convert(Ot),0);let Zt=V!==null?gt.get(V).__webglFramebuffer:null;at.bindFramebuffer(b.FRAMEBUFFER,Zt);let se=b.fenceSync(b.SYNC_GPU_COMMANDS_COMPLETE,0);return b.flush(),await Mu(b,se,4),b.bindBuffer(b.PIXEL_PACK_BUFFER,St),b.getBufferSubData(b.PIXEL_PACK_BUFFER,0,it),b.deleteBuffer(St),b.deleteSync(se),it}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,L=null,B=0){I.isTexture!==!0&&(rs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),L=arguments[0]||null,I=arguments[1]);let O=Math.pow(2,-B),D=Math.floor(I.image.width*O),it=Math.floor(I.image.height*O),dt=L!==null?L.x:0,_t=L!==null?L.y:0;S.setTexture2D(I,0),b.copyTexSubImage2D(b.TEXTURE_2D,B,0,0,dt,_t,D,it),at.unbindTexture()},this.copyTextureToTexture=function(I,L,B=null,O=null,D=0){I.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,I=arguments[1],L=arguments[2],D=arguments[3]||0,B=null);let it,dt,_t,Mt,Nt,Ot,St,Zt,se,ae=I.isCompressedTexture?I.mipmaps[D]:I.image;B!==null?(it=B.max.x-B.min.x,dt=B.max.y-B.min.y,_t=B.isBox3?B.max.z-B.min.z:1,Mt=B.min.x,Nt=B.min.y,Ot=B.isBox3?B.min.z:0):(it=ae.width,dt=ae.height,_t=ae.depth||1,Mt=0,Nt=0,Ot=0),O!==null?(St=O.x,Zt=O.y,se=O.z):(St=0,Zt=0,se=0);let Ee=kt.convert(L.format),jt=kt.convert(L.type),wt;L.isData3DTexture?(S.setTexture3D(L,0),wt=b.TEXTURE_3D):L.isDataArrayTexture||L.isCompressedArrayTexture?(S.setTexture2DArray(L,0),wt=b.TEXTURE_2D_ARRAY):(S.setTexture2D(L,0),wt=b.TEXTURE_2D),b.pixelStorei(b.UNPACK_FLIP_Y_WEBGL,L.flipY),b.pixelStorei(b.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),b.pixelStorei(b.UNPACK_ALIGNMENT,L.unpackAlignment);let hn=b.getParameter(b.UNPACK_ROW_LENGTH),Jt=b.getParameter(b.UNPACK_IMAGE_HEIGHT),Xe=b.getParameter(b.UNPACK_SKIP_PIXELS),hi=b.getParameter(b.UNPACK_SKIP_ROWS),Pe=b.getParameter(b.UNPACK_SKIP_IMAGES);b.pixelStorei(b.UNPACK_ROW_LENGTH,ae.width),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,ae.height),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Mt),b.pixelStorei(b.UNPACK_SKIP_ROWS,Nt),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Ot);let Zi=I.isDataArrayTexture||I.isData3DTexture,oe=L.isDataArrayTexture||L.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let tn=gt.get(I),Ki=gt.get(L),Oe=gt.get(tn.__renderTarget),En=gt.get(Ki.__renderTarget);at.bindFramebuffer(b.READ_FRAMEBUFFER,Oe.__webglFramebuffer),at.bindFramebuffer(b.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let wn=0;wn<_t;wn++)Zi&&b.framebufferTextureLayer(b.READ_FRAMEBUFFER,b.COLOR_ATTACHMENT0,gt.get(I).__webglTexture,D,Ot+wn),I.isDepthTexture?(oe&&b.framebufferTextureLayer(b.DRAW_FRAMEBUFFER,b.COLOR_ATTACHMENT0,gt.get(L).__webglTexture,D,se+wn),b.blitFramebuffer(Mt,Nt,it,dt,St,Zt,it,dt,b.DEPTH_BUFFER_BIT,b.NEAREST)):oe?b.copyTexSubImage3D(wt,D,St,Zt,se+wn,Mt,Nt,it,dt):b.copyTexSubImage2D(wt,D,St,Zt,se+wn,Mt,Nt,it,dt);at.bindFramebuffer(b.READ_FRAMEBUFFER,null),at.bindFramebuffer(b.DRAW_FRAMEBUFFER,null)}else oe?I.isDataTexture||I.isData3DTexture?b.texSubImage3D(wt,D,St,Zt,se,it,dt,_t,Ee,jt,ae.data):L.isCompressedArrayTexture?b.compressedTexSubImage3D(wt,D,St,Zt,se,it,dt,_t,Ee,ae.data):b.texSubImage3D(wt,D,St,Zt,se,it,dt,_t,Ee,jt,ae):I.isDataTexture?b.texSubImage2D(b.TEXTURE_2D,D,St,Zt,it,dt,Ee,jt,ae.data):I.isCompressedTexture?b.compressedTexSubImage2D(b.TEXTURE_2D,D,St,Zt,ae.width,ae.height,Ee,ae.data):b.texSubImage2D(b.TEXTURE_2D,D,St,Zt,it,dt,Ee,jt,ae);b.pixelStorei(b.UNPACK_ROW_LENGTH,hn),b.pixelStorei(b.UNPACK_IMAGE_HEIGHT,Jt),b.pixelStorei(b.UNPACK_SKIP_PIXELS,Xe),b.pixelStorei(b.UNPACK_SKIP_ROWS,hi),b.pixelStorei(b.UNPACK_SKIP_IMAGES,Pe),D===0&&L.generateMipmaps&&b.generateMipmap(wt),at.unbindTexture()},this.copyTextureToTexture3D=function(I,L,B=null,O=null,D=0){return I.isTexture!==!0&&(rs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,O=arguments[1]||null,I=arguments[2],L=arguments[3],D=arguments[4]||0),rs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,L,B,O,D)},this.initRenderTarget=function(I){gt.get(I).__webglFramebuffer===void 0&&S.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?S.setTextureCube(I,0):I.isData3DTexture?S.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?S.setTexture2DArray(I,0):S.setTexture2D(I,0),at.unbindTexture()},this.resetState=function(){E=0,w=0,V=null,at.reset(),ie.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Yt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Yt._getUnpackColorSpace()}};var Sr=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Gt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},br=class extends Ie{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ke,this.environmentIntensity=1,this.environmentRotation=new ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},No=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ao,this.updateRanges=[],this.version=0,this.uuid=yn()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let i=0,r=this.stride;i<r;i++)this.array[t+i]=e.array[n+i];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=yn()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},_e=new R,Er=class s{constructor(t,e,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=nn(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ee(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=nn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=nn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=nn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=nn(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=ee(e,this.array),n=ee(n,this.array),i=ee(i,this.array),r=ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=i,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return new Ve(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new s(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ds=class extends Hn{static get type(){return"SpriteMaterial"}constructor(t){super(),this.isSpriteMaterial=!0,this.color=new Gt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},bi,ts=new R,Ei=new R,wi=new R,Ti=new st,es=new st,yh=new ne,Js=new R,ns=new R,$s=new R,kl=new st,ba=new st,Hl=new st,wr=class extends Ie{constructor(t=new ds){if(super(),this.isSprite=!0,this.type="Sprite",bi===void 0){bi=new Fe;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new No(e,5);bi.setIndex([0,1,2,0,2,3]),bi.setAttribute("position",new Er(n,3,0,!1)),bi.setAttribute("uv",new Er(n,2,3,!1))}this.geometry=bi,this.material=t,this.center=new st(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ei.setFromMatrixScale(this.matrixWorld),yh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),wi.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ei.multiplyScalar(-wi.z);let n=this.material.rotation,i,r;n!==0&&(r=Math.cos(n),i=Math.sin(n));let a=this.center;tr(Js.set(-.5,-.5,0),wi,a,Ei,i,r),tr(ns.set(.5,-.5,0),wi,a,Ei,i,r),tr($s.set(.5,.5,0),wi,a,Ei,i,r),kl.set(0,0),ba.set(1,0),Hl.set(1,1);let o=t.ray.intersectTriangle(Js,ns,$s,!1,ts);if(o===null&&(tr(ns.set(-.5,.5,0),wi,a,Ei,i,r),ba.set(0,1),o=t.ray.intersectTriangle(Js,$s,ns,!1,ts),o===null))return;let c=t.ray.origin.distanceTo(ts);c<t.near||c>t.far||e.push({distance:c,point:ts.clone(),uv:Nn.getInterpolation(ts,Js,ns,$s,kl,ba,Hl,new st),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function tr(s,t,e,n,i,r){Ti.subVectors(s,e).addScalar(.5).multiply(n),i!==void 0?(es.x=r*Ti.x-i*Ti.y,es.y=i*Ti.x+r*Ti.y):es.copy(Ti),s.copy(t),s.x+=es.x,s.y+=es.y,s.applyMatrix4(yh)}var Fo=class extends Re{constructor(t=null,e=1,n=1,i,r,a,o,c,l=Ne,u=Ne,d,h){super(null,a,o,c,l,u,i,r,d,h),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tr=class extends Ve{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},Vi=new ne,Gl=new ne,er=[],Wl=new _n,vm=new ne,is=new Ut,ss=new si,fs=class extends Ut{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new Tr(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,vm)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new _n),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),Wl.copy(t.boundingBox).applyMatrix4(Vi),this.boundingBox.union(Wl)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new si),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,Vi),ss.copy(t.boundingSphere).applyMatrix4(Vi),this.boundingSphere.union(ss)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(is.geometry=this.geometry,is.material=this.material,is.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ss.copy(this.boundingSphere),ss.applyMatrix4(n),t.ray.intersectsSphere(ss)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Vi),Gl.multiplyMatrices(n,Vi),is.matrixWorld=Gl,is.raycast(t,er);for(let a=0,o=er.length;a<o;a++){let c=er[a];c.instanceId=r,c.object=this,e.push(c)}er.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new Tr(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new Fo(new Float32Array(i*this.count),i,this.count,hc,rn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var Vr=class extends Re{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}},Ge=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,i=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)n=this.getPoint(a/t),r+=n.distanceTo(i),e.push(r),i=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let n=this.getLengths(),i=0,r=n.length,a;e?a=e:a=t*n[r-1];let o=0,c=r-1,l;for(;o<=c;)if(i=Math.floor(o+(c-o)/2),l=n[i]-a,l<0)o=i+1;else if(l>0)c=i-1;else{c=i;break}if(i=c,n[i]===a)return i/(r-1);let u=n[i],h=n[i+1]-u,p=(a-u)/h;return(i+p)/(r-1)}getTangent(t,e){let i=t-1e-4,r=t+1e-4;i<0&&(i=0),r>1&&(r=1);let a=this.getPoint(i),o=this.getPoint(r),c=e||(a.isVector2?new st:new R);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e){let n=new R,i=[],r=[],a=[],o=new R,c=new ne;for(let p=0;p<=t;p++){let m=p/t;i[p]=this.getTangentAt(m,new R)}r[0]=new R,a[0]=new R;let l=Number.MAX_VALUE,u=Math.abs(i[0].x),d=Math.abs(i[0].y),h=Math.abs(i[0].z);u<=l&&(l=u,n.set(1,0,0)),d<=l&&(l=d,n.set(0,1,0)),h<=l&&n.set(0,0,1),o.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],o),a[0].crossVectors(i[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(i[p-1],i[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(xe(i[p-1].dot(i[p]),-1,1));r[p].applyMatrix4(c.makeRotationAxis(o,m))}a[p].crossVectors(i[p],r[p])}if(e===!0){let p=Math.acos(xe(r[0].dot(r[t]),-1,1));p/=t,i[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(i[m],p*m)),a[m].crossVectors(i[m],r[m])}return{tangents:i,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},ps=class extends Ge{constructor(t=0,e=0,n=1,i=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new st){let n=e,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(a?r=0:r=i),this.aClockwise===!0&&!a&&(r===i?r=-i:r=r-i);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let u=Math.cos(this.aRotation),d=Math.sin(this.aRotation),h=c-this.aX,p=l-this.aY;c=h*u-p*d+this.aX,l=h*d+p*u+this.aY}return n.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Bo=class extends ps{constructor(t,e,n,i,r,a){super(t,e,n,n,i,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function gc(){let s=0,t=0,e=0,n=0;function i(r,a,o,c){s=r,t=o,e=-3*r+3*a-2*o-c,n=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){i(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,u,d){let h=(a-r)/l-(o-r)/(l+u)+(o-a)/u,p=(o-a)/u-(c-a)/(u+d)+(c-o)/d;h*=u,p*=u,i(a,o,h,p)},calc:function(r){let a=r*r,o=a*r;return s+t*r+e*a+n*o}}}var nr=new R,Ea=new gc,wa=new gc,Ta=new gc,Oo=class extends Ge{constructor(t=[],e=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=i}getPoint(t,e=new R){let n=e,i=this.points,r=i.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,u;this.closed||o>0?l=i[(o-1)%r]:(nr.subVectors(i[0],i[1]).add(i[0]),l=nr);let d=i[o%r],h=i[(o+1)%r];if(this.closed||o+2<r?u=i[(o+2)%r]:(nr.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=nr),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(d),p),A=Math.pow(d.distanceToSquared(h),p),g=Math.pow(h.distanceToSquared(u),p);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),Ea.initNonuniformCatmullRom(l.x,d.x,h.x,u.x,m,A,g),wa.initNonuniformCatmullRom(l.y,d.y,h.y,u.y,m,A,g),Ta.initNonuniformCatmullRom(l.z,d.z,h.z,u.z,m,A,g)}else this.curveType==="catmullrom"&&(Ea.initCatmullRom(l.x,d.x,h.x,u.x,this.tension),wa.initCatmullRom(l.y,d.y,h.y,u.y,this.tension),Ta.initCatmullRom(l.z,d.z,h.z,u.z,this.tension));return n.set(Ea.calc(c),wa.calc(c),Ta.calc(c)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new R().fromArray(i))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function ql(s,t,e,n,i){let r=(n-t)*.5,a=(i-e)*.5,o=s*s,c=s*o;return(2*e-2*n+r+a)*c+(-3*e+3*n-2*r-a)*o+r*s+e}function Im(s,t){let e=1-s;return e*e*t}function _m(s,t){return 2*(1-s)*s*t}function Mm(s,t){return s*s*t}function cs(s,t,e,n){return Im(s,t)+_m(s,e)+Mm(s,n)}function Sm(s,t){let e=1-s;return e*e*e*t}function bm(s,t){let e=1-s;return 3*e*e*s*t}function Em(s,t){return 3*(1-s)*s*s*t}function wm(s,t){return s*s*s*t}function ls(s,t,e,n,i){return Sm(s,t)+bm(s,e)+Em(s,n)+wm(s,i)}var Rr=class extends Ge{constructor(t=new st,e=new st,n=new st,i=new st){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ls(t,i.x,r.x,a.x,o.x),ls(t,i.y,r.y,a.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},zo=class extends Ge{constructor(t=new R,e=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=i}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2,o=this.v3;return n.set(ls(t,i.x,r.x,a.x,o.x),ls(t,i.y,r.y,a.y,o.y),ls(t,i.z,r.z,a.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Pr=class extends Ge{constructor(t=new st,e=new st){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new st){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new st){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ko=class extends Ge{constructor(t=new R,e=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new R){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new R){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ur=class extends Ge{constructor(t=new st,e=new st,n=new st){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new st){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,i.x,r.x,a.x),cs(t,i.y,r.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ho=class extends Ge{constructor(t=new R,e=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new R){let n=e,i=this.v0,r=this.v1,a=this.v2;return n.set(cs(t,i.x,r.x,a.x),cs(t,i.y,r.y,a.y),cs(t,i.z,r.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Lr=class extends Ge{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new st){let n=e,i=this.points,r=(i.length-1)*t,a=Math.floor(r),o=r-a,c=i[a===0?a:a-1],l=i[a],u=i[a>i.length-2?i.length-1:a+1],d=i[a>i.length-3?i.length-1:a+2];return n.set(ql(o,c.x,l.x,u.x,d.x),ql(o,c.y,l.y,u.y,d.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let i=this.points[e];t.points.push(i.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let i=t.points[e];this.points.push(new st().fromArray(i))}return this}},Go=Object.freeze({__proto__:null,ArcCurve:Bo,CatmullRomCurve3:Oo,CubicBezierCurve:Rr,CubicBezierCurve3:zo,EllipseCurve:ps,LineCurve:Pr,LineCurve3:ko,QuadraticBezierCurve:Ur,QuadraticBezierCurve3:Ho,SplineCurve:Lr}),Wo=class extends Ge{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let n=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Go[n](e,t))}return this}getPoint(t,e){let n=t*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let a=i[r]-n,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let n=0,i=this.curves.length;n<i;n++)e+=this.curves[n].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],n;for(let i=0,r=this.curves;i<r.length;i++){let a=r[i],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let u=c[l];n&&n.equals(u)||(e.push(u),n=u)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(i.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,n=this.curves.length;e<n;e++){let i=this.curves[e];t.curves.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,n=t.curves.length;e<n;e++){let i=t.curves[e];this.curves.push(new Go[i.type]().fromJSON(i))}return this}},Wi=class extends Wo{constructor(t){super(),this.type="Path",this.currentPoint=new st,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,n=t.length;e<n;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let n=new Pr(this.currentPoint.clone(),new st(t,e));return this.curves.push(n),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,n,i){let r=new Ur(this.currentPoint.clone(),new st(t,e),new st(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(t,e,n,i,r,a){let o=new Rr(this.currentPoint.clone(),new st(t,e),new st(n,i),new st(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),n=new Lr(e);return this.curves.push(n),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,n,i,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,n,i,r,a),this}absarc(t,e,n,i,r,a){return this.absellipse(t,e,n,n,i,r,a),this}ellipse(t,e,n,i,r,a,o,c){let l=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(t+l,e+u,n,i,r,a,o,c),this}absellipse(t,e,n,i,r,a,o,c){let l=new ps(t,e,n,i,r,a,o,c);if(this.curves.length>0){let d=l.getPoint(0);d.equals(this.currentPoint)||this.lineTo(d.x,d.y)}this.curves.push(l);let u=l.getPoint(1);return this.currentPoint.copy(u),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}};var cn=class s extends Fe{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let u=[],d=[],h=[],p=[],m=0,A=[],g=n/2,f=0;_(),a===!1&&(t>0&&v(!0),e>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new he(d,3)),this.setAttribute("normal",new he(h,3)),this.setAttribute("uv",new he(p,2));function _(){let x=new R,U=new R,E=0,w=(e-t)/n;for(let V=0;V<=r;V++){let M=[],C=V/r,T=C*(e-t)+t;for(let k=0;k<=i;k++){let F=k/i,z=F*c+o,Z=Math.sin(z),H=Math.cos(z);U.x=T*Z,U.y=-C*n+g,U.z=T*H,d.push(U.x,U.y,U.z),x.set(Z,w,H).normalize(),h.push(x.x,x.y,x.z),p.push(F,1-C),M.push(m++)}A.push(M)}for(let V=0;V<i;V++)for(let M=0;M<r;M++){let C=A[M][V],T=A[M+1][V],k=A[M+1][V+1],F=A[M][V+1];(t>0||M!==0)&&(u.push(C,T,F),E+=3),(e>0||M!==r-1)&&(u.push(T,k,F),E+=3)}l.addGroup(f,E,0),f+=E}function v(x){let U=m,E=new st,w=new R,V=0,M=x===!0?t:e,C=x===!0?1:-1;for(let k=1;k<=i;k++)d.push(0,g*C,0),h.push(0,C,0),p.push(.5,.5),m++;let T=m;for(let k=0;k<=i;k++){let z=k/i*c+o,Z=Math.cos(z),H=Math.sin(z);w.x=M*H,w.y=g*C,w.z=M*Z,d.push(w.x,w.y,w.z),h.push(0,C,0),E.x=Z*.5+.5,E.y=H*.5*C+.5,p.push(E.x,E.y),m++}for(let k=0;k<i;k++){let F=U+k,z=T+k;x===!0?u.push(z,z+1,F):u.push(z+1,z,F),V+=3}l.addGroup(f,V,x===!0?1:2),f+=V}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Gn=class extends Wi{constructor(t){super(t),this.uuid=yn(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let n=0,i=this.holes.length;n<i;n++)e[n]=this.holes[n].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(i.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,n=this.holes.length;e<n;e++){let i=this.holes[e];t.holes.push(i.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,n=t.holes.length;e<n;e++){let i=t.holes[e];this.holes.push(new Wi().fromJSON(i))}return this}},Tm={triangulate:function(s,t,e=2){let n=t&&t.length,i=n?t[0]*e:s.length,r=Ch(s,0,i,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,u,d,h,p;if(n&&(r=Lm(s,t,r,e)),s.length>80*e){o=l=s[0],c=u=s[1];for(let m=e;m<i;m+=e)d=s[m],h=s[m+1],d<o&&(o=d),h<c&&(c=h),d>l&&(l=d),h>u&&(u=h);p=Math.max(l-o,u-c),p=p!==0?32767/p:0}return gs(r,a,e,o,c,p,0),a}};function Ch(s,t,e,n,i){let r,a;if(i===qm(s,t,e,n)>0)for(r=t;r<e;r+=n)a=Xl(r,s[r],s[r+1],a);else for(r=e-n;r>=t;r-=n)a=Xl(r,s[r],s[r+1],a);return a&&Gr(a,a.next)&&(As(a),a=a.next),a}function ri(s,t){if(!s)return s;t||(t=s);let e=s,n;do if(n=!1,!e.steiner&&(Gr(e,e.next)||le(e.prev,e,e.next)===0)){if(As(e),e=t=e.prev,e===e.next)break;n=!0}else e=e.next;while(n||e!==t);return t}function gs(s,t,e,n,i,r,a){if(!s)return;!a&&r&&Om(s,n,i,r);let o=s,c,l;for(;s.prev!==s.next;){if(c=s.prev,l=s.next,r?Rm(s,n,i,r):Vm(s)){t.push(c.i/e|0),t.push(s.i/e|0),t.push(l.i/e|0),As(s),s=l.next,o=l.next;continue}if(s=l,s===o){a?a===1?(s=Pm(ri(s),t,e),gs(s,t,e,n,i,r,2)):a===2&&Um(s,t,e,n,i,r):gs(ri(s),t,e,n,i,r,1);break}}}function Vm(s){let t=s.prev,e=s,n=s.next;if(le(t,e,n)>=0)return!1;let i=t.x,r=e.x,a=n.x,o=t.y,c=e.y,l=n.y,u=i<r?i<a?i:a:r<a?r:a,d=o<c?o<l?o:l:c<l?c:l,h=i>r?i>a?i:a:r>a?r:a,p=o>c?o>l?o:l:c>l?c:l,m=n.next;for(;m!==t;){if(m.x>=u&&m.x<=h&&m.y>=d&&m.y<=p&&Pi(i,o,r,c,a,l,m.x,m.y)&&le(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function Rm(s,t,e,n){let i=s.prev,r=s,a=s.next;if(le(i,r,a)>=0)return!1;let o=i.x,c=r.x,l=a.x,u=i.y,d=r.y,h=a.y,p=o<c?o<l?o:l:c<l?c:l,m=u<d?u<h?u:h:d<h?d:h,A=o>c?o>l?o:l:c>l?c:l,g=u>d?u>h?u:h:d>h?d:h,f=qo(p,m,t,e,n),_=qo(A,g,t,e,n),v=s.prevZ,x=s.nextZ;for(;v&&v.z>=f&&x&&x.z<=_;){if(v.x>=p&&v.x<=A&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Pi(o,u,c,d,l,h,v.x,v.y)&&le(v.prev,v,v.next)>=0||(v=v.prevZ,x.x>=p&&x.x<=A&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Pi(o,u,c,d,l,h,x.x,x.y)&&le(x.prev,x,x.next)>=0))return!1;x=x.nextZ}for(;v&&v.z>=f;){if(v.x>=p&&v.x<=A&&v.y>=m&&v.y<=g&&v!==i&&v!==a&&Pi(o,u,c,d,l,h,v.x,v.y)&&le(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;x&&x.z<=_;){if(x.x>=p&&x.x<=A&&x.y>=m&&x.y<=g&&x!==i&&x!==a&&Pi(o,u,c,d,l,h,x.x,x.y)&&le(x.prev,x,x.next)>=0)return!1;x=x.nextZ}return!0}function Pm(s,t,e){let n=s;do{let i=n.prev,r=n.next.next;!Gr(i,r)&&vh(i,n,n.next,r)&&ms(i,r)&&ms(r,i)&&(t.push(i.i/e|0),t.push(n.i/e|0),t.push(r.i/e|0),As(n),As(n.next),n=s=r),n=n.next}while(n!==s);return ri(n)}function Um(s,t,e,n,i,r){let a=s;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Hm(a,o)){let c=Ih(a,o);a=ri(a,a.next),c=ri(c,c.next),gs(a,t,e,n,i,r,0),gs(c,t,e,n,i,r,0);return}o=o.next}a=a.next}while(a!==s)}function Lm(s,t,e,n){let i=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*n,c=r<a-1?t[r+1]*n:s.length,l=Ch(s,o,c,n,!1),l===l.next&&(l.steiner=!0),i.push(km(l));for(i.sort(Dm),r=0;r<i.length;r++)e=Nm(i[r],e);return e}function Dm(s,t){return s.x-t.x}function Nm(s,t){let e=Fm(s,t);if(!e)return t;let n=Ih(e,s);return ri(n,n.next),ri(e,e.next)}function Fm(s,t){let e=t,n=-1/0,i,r=s.x,a=s.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let h=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(h<=r&&h>n&&(n=h,i=e.x<e.next.x?e:e.next,h===r))return i}e=e.next}while(e!==t);if(!i)return null;let o=i,c=i.x,l=i.y,u=1/0,d;e=i;do r>=e.x&&e.x>=c&&r!==e.x&&Pi(a<l?r:n,a,c,l,a<l?n:r,a,e.x,e.y)&&(d=Math.abs(a-e.y)/(r-e.x),ms(e,s)&&(d<u||d===u&&(e.x>i.x||e.x===i.x&&Bm(i,e)))&&(i=e,u=d)),e=e.next;while(e!==o);return i}function Bm(s,t){return le(s.prev,s,t.prev)<0&&le(t.next,s,s.next)<0}function Om(s,t,e,n){let i=s;do i.z===0&&(i.z=qo(i.x,i.y,t,e,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,zm(i)}function zm(s){let t,e,n,i,r,a,o,c,l=1;do{for(e=s,s=null,r=null,a=0;e;){for(a++,n=e,o=0,t=0;t<l&&(o++,n=n.nextZ,!!n);t++);for(c=l;o>0||c>0&&n;)o!==0&&(c===0||!n||e.z<=n.z)?(i=e,e=e.nextZ,o--):(i=n,n=n.nextZ,c--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;e=n}r.nextZ=null,l*=2}while(a>1);return s}function qo(s,t,e,n,i){return s=(s-e)*i|0,t=(t-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,s|t<<1}function km(s){let t=s,e=s;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==s);return e}function Pi(s,t,e,n,i,r,a,o){return(i-a)*(t-o)>=(s-a)*(r-o)&&(s-a)*(n-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(i-a)*(n-o)}function Hm(s,t){return s.next.i!==t.i&&s.prev.i!==t.i&&!Gm(s,t)&&(ms(s,t)&&ms(t,s)&&Wm(s,t)&&(le(s.prev,s,t.prev)||le(s,t.prev,t))||Gr(s,t)&&le(s.prev,s,s.next)>0&&le(t.prev,t,t.next)>0)}function le(s,t,e){return(t.y-s.y)*(e.x-t.x)-(t.x-s.x)*(e.y-t.y)}function Gr(s,t){return s.x===t.x&&s.y===t.y}function vh(s,t,e,n){let i=sr(le(s,t,e)),r=sr(le(s,t,n)),a=sr(le(e,n,s)),o=sr(le(e,n,t));return!!(i!==r&&a!==o||i===0&&ir(s,e,t)||r===0&&ir(s,n,t)||a===0&&ir(e,s,n)||o===0&&ir(e,t,n))}function ir(s,t,e){return t.x<=Math.max(s.x,e.x)&&t.x>=Math.min(s.x,e.x)&&t.y<=Math.max(s.y,e.y)&&t.y>=Math.min(s.y,e.y)}function sr(s){return s>0?1:s<0?-1:0}function Gm(s,t){let e=s;do{if(e.i!==s.i&&e.next.i!==s.i&&e.i!==t.i&&e.next.i!==t.i&&vh(e,e.next,s,t))return!0;e=e.next}while(e!==s);return!1}function ms(s,t){return le(s.prev,s,s.next)<0?le(s,t,s.next)>=0&&le(s,s.prev,t)>=0:le(s,t,s.prev)<0||le(s,s.next,t)<0}function Wm(s,t){let e=s,n=!1,i=(s.x+t.x)/2,r=(s.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&i<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(n=!n),e=e.next;while(e!==s);return n}function Ih(s,t){let e=new Xo(s.i,s.x,s.y),n=new Xo(t.i,t.x,t.y),i=s.next,r=t.prev;return s.next=t,t.prev=s,e.next=i,i.prev=e,n.next=e,e.prev=n,r.next=n,n.prev=r,n}function Xl(s,t,e,n){let i=new Xo(s,t,e);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function As(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Xo(s,t,e){this.i=s,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function qm(s,t,e,n){let i=0;for(let r=t,a=e-n;r<e;r+=n)i+=(s[a]-s[r])*(s[r+1]+s[a+1]),a=r;return i}var On=class s{static area(t){let e=t.length,n=0;for(let i=e-1,r=0;r<e;i=r++)n+=t[i].x*t[r].y-t[r].x*t[i].y;return n*.5}static isClockWise(t){return s.area(t)<0}static triangulateShape(t,e){let n=[],i=[],r=[];Yl(t),Zl(n,t);let a=t.length;e.forEach(Yl);for(let c=0;c<e.length;c++)i.push(a),a+=e[c].length,Zl(n,e[c]);let o=Tm.triangulate(n,i);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Yl(s){let t=s.length;t>2&&s[t-1].equals(s[0])&&s.pop()}function Zl(s,t){for(let e=0;e<t.length;e++)s.push(t[e].x),s.push(t[e].y)}var xs=class s extends Fe{constructor(t=new Gn([new st(.5,.5),new st(-.5,.5),new st(-.5,-.5),new st(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let n=this,i=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new he(i,3)),this.setAttribute("uv",new he(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,u=e.steps!==void 0?e.steps:1,d=e.depth!==void 0?e.depth:1,h=e.bevelEnabled!==void 0?e.bevelEnabled:!0,p=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:p-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,f=e.extrudePath,_=e.UVGenerator!==void 0?e.UVGenerator:Xm,v,x=!1,U,E,w,V;f&&(v=f.getSpacedPoints(u),x=!0,h=!1,U=f.computeFrenetFrames(u,!1),E=new R,w=new R,V=new R),h||(g=0,p=0,m=0,A=0);let M=o.extractPoints(l),C=M.shape,T=M.holes;if(!On.isClockWise(C)){C=C.reverse();for(let Q=0,et=T.length;Q<et;Q++){let b=T[Q];On.isClockWise(b)&&(T[Q]=b.reverse())}}let F=On.triangulateShape(C,T),z=C;for(let Q=0,et=T.length;Q<et;Q++){let b=T[Q];C=C.concat(b)}function Z(Q,et,b){return et||console.error("THREE.ExtrudeGeometry: vec does not exist"),Q.clone().addScaledVector(et,b)}let H=C.length,tt=F.length;function G(Q,et,b){let bt,J,At,at=Q.x-et.x,Vt=Q.y-et.y,gt=b.x-Q.x,S=b.y-Q.y,y=at*at+Vt*Vt,N=at*S-Vt*gt;if(Math.abs(N)>Number.EPSILON){let q=Math.sqrt(y),j=Math.sqrt(gt*gt+S*S),X=et.x-Vt/q,It=et.y+at/q,lt=b.x-S/j,mt=b.y+gt/j,Wt=((lt-X)*S-(mt-It)*gt)/(at*S-Vt*gt);bt=X+at*Wt-Q.x,J=It+Vt*Wt-Q.y;let $=bt*bt+J*J;if($<=2)return new st(bt,J);At=Math.sqrt($/2)}else{let q=!1;at>Number.EPSILON?gt>Number.EPSILON&&(q=!0):at<-Number.EPSILON?gt<-Number.EPSILON&&(q=!0):Math.sign(Vt)===Math.sign(S)&&(q=!0),q?(bt=-Vt,J=at,At=Math.sqrt(y)):(bt=at,J=Vt,At=Math.sqrt(y/2))}return new st(bt/At,J/At)}let ot=[];for(let Q=0,et=z.length,b=et-1,bt=Q+1;Q<et;Q++,b++,bt++)b===et&&(b=0),bt===et&&(bt=0),ot[Q]=G(z[Q],z[b],z[bt]);let pt=[],Ct,Ft=ot.concat();for(let Q=0,et=T.length;Q<et;Q++){let b=T[Q];Ct=[];for(let bt=0,J=b.length,At=J-1,at=bt+1;bt<J;bt++,At++,at++)At===J&&(At=0),at===J&&(at=0),Ct[bt]=G(b[bt],b[At],b[at]);pt.push(Ct),Ft=Ft.concat(Ct)}for(let Q=0;Q<g;Q++){let et=Q/g,b=p*Math.cos(et*Math.PI/2),bt=m*Math.sin(et*Math.PI/2)+A;for(let J=0,At=z.length;J<At;J++){let at=Z(z[J],ot[J],bt);rt(at.x,at.y,-b)}for(let J=0,At=T.length;J<At;J++){let at=T[J];Ct=pt[J];for(let Vt=0,gt=at.length;Vt<gt;Vt++){let S=Z(at[Vt],Ct[Vt],bt);rt(S.x,S.y,-b)}}}let Qt=m+A;for(let Q=0;Q<H;Q++){let et=h?Z(C[Q],Ft[Q],Qt):C[Q];x?(w.copy(U.normals[0]).multiplyScalar(et.x),E.copy(U.binormals[0]).multiplyScalar(et.y),V.copy(v[0]).add(w).add(E),rt(V.x,V.y,V.z)):rt(et.x,et.y,0)}for(let Q=1;Q<=u;Q++)for(let et=0;et<H;et++){let b=h?Z(C[et],Ft[et],Qt):C[et];x?(w.copy(U.normals[Q]).multiplyScalar(b.x),E.copy(U.binormals[Q]).multiplyScalar(b.y),V.copy(v[Q]).add(w).add(E),rt(V.x,V.y,V.z)):rt(b.x,b.y,d/u*Q)}for(let Q=g-1;Q>=0;Q--){let et=Q/g,b=p*Math.cos(et*Math.PI/2),bt=m*Math.sin(et*Math.PI/2)+A;for(let J=0,At=z.length;J<At;J++){let at=Z(z[J],ot[J],bt);rt(at.x,at.y,d+b)}for(let J=0,At=T.length;J<At;J++){let at=T[J];Ct=pt[J];for(let Vt=0,gt=at.length;Vt<gt;Vt++){let S=Z(at[Vt],Ct[Vt],bt);x?rt(S.x,S.y+v[u-1].y,v[u-1].x+b):rt(S.x,S.y,d+b)}}}Y(),nt();function Y(){let Q=i.length/3;if(h){let et=0,b=H*et;for(let bt=0;bt<tt;bt++){let J=F[bt];Tt(J[2]+b,J[1]+b,J[0]+b)}et=u+g*2,b=H*et;for(let bt=0;bt<tt;bt++){let J=F[bt];Tt(J[0]+b,J[1]+b,J[2]+b)}}else{for(let et=0;et<tt;et++){let b=F[et];Tt(b[2],b[1],b[0])}for(let et=0;et<tt;et++){let b=F[et];Tt(b[0]+H*u,b[1]+H*u,b[2]+H*u)}}n.addGroup(Q,i.length/3-Q,0)}function nt(){let Q=i.length/3,et=0;vt(z,et),et+=z.length;for(let b=0,bt=T.length;b<bt;b++){let J=T[b];vt(J,et),et+=J.length}n.addGroup(Q,i.length/3-Q,1)}function vt(Q,et){let b=Q.length;for(;--b>=0;){let bt=b,J=b-1;J<0&&(J=Q.length-1);for(let At=0,at=u+g*2;At<at;At++){let Vt=H*At,gt=H*(At+1),S=et+bt+Vt,y=et+J+Vt,N=et+J+gt,q=et+bt+gt;Dt(S,y,N,q)}}}function rt(Q,et,b){c.push(Q),c.push(et),c.push(b)}function Tt(Q,et,b){Pt(Q),Pt(et),Pt(b);let bt=i.length/3,J=_.generateTopUV(n,i,bt-3,bt-2,bt-1);Xt(J[0]),Xt(J[1]),Xt(J[2])}function Dt(Q,et,b,bt){Pt(Q),Pt(et),Pt(bt),Pt(et),Pt(b),Pt(bt);let J=i.length/3,At=_.generateSideWallUV(n,i,J-6,J-3,J-2,J-1);Xt(At[0]),Xt(At[1]),Xt(At[3]),Xt(At[1]),Xt(At[2]),Xt(At[3])}function Pt(Q){i.push(c[Q*3+0]),i.push(c[Q*3+1]),i.push(c[Q*3+2])}function Xt(Q){r.push(Q.x),r.push(Q.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,n=this.parameters.options;return Ym(e,n,t)}static fromJSON(t,e){let n=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];n.push(o)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new Go[i.type]().fromJSON(i)),new s(n,t.options)}},Xm={generateTopUV:function(s,t,e,n,i){let r=t[e*3],a=t[e*3+1],o=t[n*3],c=t[n*3+1],l=t[i*3],u=t[i*3+1];return[new st(r,a),new st(o,c),new st(l,u)]},generateSideWallUV:function(s,t,e,n,i,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[n*3],u=t[n*3+1],d=t[n*3+2],h=t[i*3],p=t[i*3+1],m=t[i*3+2],A=t[r*3],g=t[r*3+1],f=t[r*3+2];return Math.abs(o-u)<Math.abs(a-l)?[new st(a,1-c),new st(l,1-d),new st(h,1-m),new st(A,1-f)]:[new st(o,1-c),new st(u,1-d),new st(p,1-m),new st(g,1-f)]}};function Ym(s,t,e){if(e.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];e.shapes.push(r.uuid)}else e.shapes.push(s.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var ai=class s extends Fe{constructor(t=new Gn([new st(0,.5),new st(-.5,-.5),new st(.5,-.5)]),e=12){super(),this.type="ShapeGeometry",this.parameters={shapes:t,curveSegments:e};let n=[],i=[],r=[],a=[],o=0,c=0;if(Array.isArray(t)===!1)l(t);else for(let u=0;u<t.length;u++)l(t[u]),this.addGroup(o,c,u),o+=c,c=0;this.setIndex(n),this.setAttribute("position",new he(i,3)),this.setAttribute("normal",new he(r,3)),this.setAttribute("uv",new he(a,2));function l(u){let d=i.length/3,h=u.extractPoints(e),p=h.shape,m=h.holes;On.isClockWise(p)===!1&&(p=p.reverse());for(let g=0,f=m.length;g<f;g++){let _=m[g];On.isClockWise(_)===!0&&(m[g]=_.reverse())}let A=On.triangulateShape(p,m);for(let g=0,f=m.length;g<f;g++){let _=m[g];p=p.concat(_)}for(let g=0,f=p.length;g<f;g++){let _=p[g];i.push(_.x,_.y,0),r.push(0,0,1),a.push(_.x,_.y)}for(let g=0,f=A.length;g<f;g++){let _=A[g],v=_[0]+d,x=_[1]+d,U=_[2]+d;n.push(v,x,U),c+=3}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes;return Zm(e,t)}static fromJSON(t,e){let n=[];for(let i=0,r=t.shapes.length;i<r;i++){let a=e[t.shapes[i]];n.push(a)}return new s(n,t.curveSegments)}};function Zm(s,t){if(t.shapes=[],Array.isArray(s))for(let e=0,n=s.length;e<n;e++){let i=s[e];t.shapes.push(i.uuid)}else t.shapes.push(s.uuid);return t}var Sn=class s extends Fe{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,u=[],d=new R,h=new R,p=[],m=[],A=[],g=[];for(let f=0;f<=n;f++){let _=[],v=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let U=0;U<=e;U++){let E=U/e;d.x=-t*Math.cos(i+E*r)*Math.sin(a+v*o),d.y=t*Math.cos(a+v*o),d.z=t*Math.sin(i+E*r)*Math.sin(a+v*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),A.push(h.x,h.y,h.z),g.push(E+x,1-v),_.push(l++)}u.push(_)}for(let f=0;f<n;f++)for(let _=0;_<e;_++){let v=u[f][_+1],x=u[f][_],U=u[f+1][_],E=u[f+1][_+1];(f!==0||a>0)&&p.push(v,x,E),(f!==n-1||c<Math.PI)&&p.push(x,U,E)}this.setIndex(p),this.setAttribute("position",new he(m,3)),this.setAttribute("normal",new he(A,3)),this.setAttribute("uv",new he(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Dr=class s extends Fe{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],u=new R,d=new R,h=new R;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let A=m/i*r,g=p/n*Math.PI*2;d.x=(t+e*Math.cos(g))*Math.cos(A),d.y=(t+e*Math.cos(g))*Math.sin(A),d.z=e*Math.sin(g),o.push(d.x,d.y,d.z),u.x=t*Math.cos(A),u.y=t*Math.sin(A),h.subVectors(d,u).normalize(),c.push(h.x,h.y,h.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let A=(i+1)*p+m-1,g=(i+1)*(p-1)+m-1,f=(i+1)*(p-1)+m,_=(i+1)*p+m;a.push(A,g,_),a.push(g,f,_)}this.setIndex(a),this.setAttribute("position",new he(o,3)),this.setAttribute("normal",new he(c,3)),this.setAttribute("uv",new he(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Je=class extends Hn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Gt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Gt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lh,this.normalScale=new st(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ke,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},Nr=class extends Je{static get type(){return"MeshPhysicalMaterial"}constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new st(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return xe(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new Gt(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new Gt(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new Gt(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}};function rr(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Km(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qi=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Yo=class extends qi{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Xc,endingEnd:Xc}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case Yc:r=t,o=2*e-n;break;case Zc:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case Yc:a=t,c=2*n-e;break;case Zc:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,u=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=this._offsetPrev,d=this._offsetNext,h=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),A=m*m,g=A*m,f=-h*g+2*h*A-h*m,_=(1+h)*g+(-1.5-2*h)*A+(-.5+h)*m+1,v=(-1-p)*g+(1.5+p)*A+.5*m,x=p*g-p*A;for(let U=0;U!==o;++U)r[U]=f*a[u+U]+_*a[l+U]+v*a[c+U]+x*a[d+U];return r}},Zo=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,u=(n-e)/(i-e),d=1-u;for(let h=0;h!==o;++h)r[h]=a[l+h]*d+a[c+h]*u;return r}},Ko=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},$e=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=rr(e,this.TimeBufferType),this.values=rr(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:rr(t.times,Array),values:rr(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Ko(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Zo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Yo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ur:e=this.InterpolantFactoryMethodDiscrete;break;case mo:e=this.InterpolantFactoryMethodLinear;break;case jr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ur;case this.InterpolantFactoryMethodLinear:return mo;case this.InterpolantFactoryMethodSmooth:return jr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&Km(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===jr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],u=t[o+1];if(l!==u&&(o!==1||l!==t[0]))if(i)c=!0;else{let d=o*n,h=d-n,p=d+n;for(let m=0;m!==n;++m){let A=e[d+m];if(A!==e[h+m]||A!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*n,h=a*n;for(let p=0;p!==n;++p)e[h+p]=e[d+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};$e.prototype.TimeBufferType=Float32Array;$e.prototype.ValueBufferType=Float32Array;$e.prototype.DefaultInterpolation=mo;var oi=class extends $e{constructor(t,e,n){super(t,e,n)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=ur;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Qo=class extends $e{};Qo.prototype.ValueTypeName="color";var jo=class extends $e{};jo.prototype.ValueTypeName="number";var Jo=class extends qi{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let u=l+o;l!==u;l+=4)an.slerpFlat(r,0,a,l-o,a,l,c);return r}},Fr=class extends $e{InterpolantFactoryMethodLinear(t){return new Jo(this.times,this.values,this.getValueSize(),t)}};Fr.prototype.ValueTypeName="quaternion";Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var ci=class extends $e{constructor(t,e,n){super(t,e,n)}};ci.prototype.ValueTypeName="string";ci.prototype.ValueBufferType=Array;ci.prototype.DefaultInterpolation=ur;ci.prototype.InterpolantFactoryMethodLinear=void 0;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends $e{};$o.prototype.ValueTypeName="vector";var tc=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(u){o++,r===!1&&i.onStart!==void 0&&i.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,i.onProgress!==void 0&&i.onProgress(u,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return l.push(u,d),this},this.removeHandler=function(u){let d=l.indexOf(u);return d!==-1&&l.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=l.length;d<h;d+=2){let p=l[d],m=l[d+1];if(p.global&&(p.lastIndex=0),p.test(u))return m}return null}}},Qm=new tc,ec=class{constructor(t){this.manager=t!==void 0?t:Qm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};ec.DEFAULT_MATERIAL_NAME="__DEFAULT";var Br=class extends Ie{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Gt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Or=class extends Br{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Gt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Va=new ne,Kl=new R,Ql=new R,nc=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new st(512,512),this.map=null,this.mapPass=null,this.matrix=new ne,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new us,this._frameExtents=new st(1,1),this._viewportCount=1,this._viewports=[new de(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Kl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Kl),Ql.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ql),e.updateMatrixWorld(),Va.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Va),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Va)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ic=class extends nc{constructor(){super(new vr(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ys=class extends Br{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ie.DEFAULT_UP),this.updateMatrix(),this.target=new Ie,this.shadow=new ic}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var mc="\\[\\]\\.:\\/",jm=new RegExp("["+mc+"]","g"),Ac="[^"+mc+"]",Jm="[^"+mc.replace("\\.","")+"]",$m=/((?:WC+[\/:])*)/.source.replace("WC",Ac),tA=/(WCOD+)?/.source.replace("WCOD",Jm),eA=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ac),nA=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ac),iA=new RegExp("^"+$m+tA+eA+nA+"$"),sA=["material","materials","bones","map"],sc=class{constructor(t,e,n){let i=n||ce.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ce=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(jm,"")}static parseTrackName(t){let e=iA.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);sA.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===l){l=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ce.Composite=sc;ce.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ce.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ce.prototype.GetterByBindingType=[ce.prototype._getValue_direct,ce.prototype._getValue_array,ce.prototype._getValue_arrayElement,ce.prototype._getValue_toArray];ce.prototype.SetterByBindingTypeAndVersioning=[[ce.prototype._setValue_direct,ce.prototype._setValue_direct_setNeedsUpdate,ce.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_array,ce.prototype._setValue_array_setNeedsUpdate,ce.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_arrayElement,ce.prototype._setValue_arrayElement_setNeedsUpdate,ce.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ce.prototype._setValue_fromArray,ce.prototype._setValue_fromArray_setNeedsUpdate,ce.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var MA=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:rc}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=rc);var vs=new R;function We(s,t,e,n,i,r){let a=2*Math.PI*i/4,o=Math.max(r-2*i,0),c=Math.PI/4;vs.copy(t),vs[n]=0,vs.normalize();let l=.5*a/(a+o),u=1-vs.angleTo(s)/c;return Math.sign(vs[e])===1?u*l:o/(a+o)+l+l*(1-u)}var bn=class extends Be{constructor(t=1,e=1,n=1,i=2,r=.1){if(i=i*2+1,r=Math.min(t/2,e/2,n/2,r),super(1,1,1,i,i,i),i===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let o=new R,c=new R,l=new R(t,e,n).divideScalar(2).subScalar(r),u=this.attributes.position.array,d=this.attributes.normal.array,h=this.attributes.uv.array,p=u.length/6,m=new R,A=.5/i;for(let g=0,f=0;g<u.length;g+=3,f+=2)switch(o.fromArray(u,g),c.copy(o),c.x-=Math.sign(c.x)*A,c.y-=Math.sign(c.y)*A,c.z-=Math.sign(c.z)*A,c.normalize(),u[g+0]=l.x*Math.sign(o.x)+c.x*r,u[g+1]=l.y*Math.sign(o.y)+c.y*r,u[g+2]=l.z*Math.sign(o.z)+c.z*r,d[g+0]=c.x,d[g+1]=c.y,d[g+2]=c.z,Math.floor(g/p)){case 0:m.set(1,0,0),h[f+0]=We(m,c,"z","y",r,n),h[f+1]=1-We(m,c,"y","z",r,e);break;case 1:m.set(-1,0,0),h[f+0]=1-We(m,c,"z","y",r,n),h[f+1]=1-We(m,c,"y","z",r,e);break;case 2:m.set(0,1,0),h[f+0]=1-We(m,c,"x","z",r,t),h[f+1]=We(m,c,"z","x",r,n);break;case 3:m.set(0,-1,0),h[f+0]=1-We(m,c,"x","z",r,t),h[f+1]=1-We(m,c,"z","x",r,n);break;case 4:m.set(0,0,1),h[f+0]=1-We(m,c,"x","y",r,t),h[f+1]=1-We(m,c,"y","x",r,e);break;case 5:m.set(0,0,-1),h[f+0]=We(m,c,"x","y",r,t),h[f+1]=1-We(m,c,"y","x",r,e);break}}};var yc=Math.PI*2,aA=[["#6ad0ff","#1a78e8"],["#ff7a8a","#d8283a"],["#ffe86a","#e8a810"],["#7ae88a","#1a9a3a"],["#c89aff","#7a3ad8"]],_h=["#2a8ae8","#e8323a","#f0b010","#2fa85a","#8a4ad8"],oA=["#ff6a8a","#ffa84a","#5ac8ff","#ffe05a","#7ae88a","#b08aff"],xc=330,re=(s,t={})=>new Je({color:s,roughness:.45,metalness:.05,...t}),Is=(s,t,e,n)=>{let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new Vr(i);return r.colorSpace=we,r.anisotropy=4,n&&(r.wrapS=r.wrapT=zi,r.repeat.set(n[0],n[1])),r};function Wr(s,t){let e=[];if(s===0)for(let n=0;n<40;n++){let i=n/40*yc;e.push([Math.cos(i)*t,Math.sin(i)*t])}else if(s===1)e.push([0,-t],[t*.95,t*.7],[-t*.95,t*.7]);else if(s===2)for(let n=0;n<10;n++){let i=-Math.PI/2+n*Math.PI/5,r=n%2?t*.5:t;e.push([Math.cos(i)*r,Math.sin(i)*r])}else s===3?e.push([-t*.82,-t*.82],[t*.82,-t*.82],[t*.82,t*.82],[-t*.82,t*.82]):e.push([0,-t],[t,0],[0,t],[-t,0]);return e}var qr=s=>{let t=new Gn;return s.forEach(([e,n],i)=>i?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),t},cA=s=>{let t=new Wi;return s.forEach(([e,n],i)=>i?t.lineTo(e,-n):t.moveTo(e,-n)),t.closePath(),t},Xr=class{constructor(t,e,n,i){this.AW=e,this.AH=n,this.MR=i,this.r=new Mr({canvas:t,antialias:!0,powerPreference:"high-performance"}),this.r.shadowMap.enabled=!0,this.r.shadowMap.type=ac,this.r.setClearColor("#f0dcff"),this.scene=new br,this.scene.fog=new Sr("#ecd6ff",200,520),this.camera=new Se(36,1,5,900),this.scene.add(new Or(16774376,10123976,1.5));let r=new ys(16773336,2.5);r.position.set(e/2-40,90,n/2+40),r.target.position.set(e/2,0,n/2),r.castShadow=!0,r.shadow.mapSize.set(2048,2048),r.shadow.bias=-4e-4,r.shadow.normalBias=.05;let a=r.shadow.camera;a.left=-62,a.right=62,a.top=62,a.bottom=-62,a.near=10,a.far=260,this.scene.add(r,r.target);let o=new ys(12558591,.7);o.position.set(e+40,30,-30),this.scene.add(o),this._buildStatic(),this.level=new be,this.scene.add(this.level),this._buildMarbles(),this._buildDozer(),this.dist=120,this.time=0,this.wheel=0,this.tracks=[],this.w=1,this.h=1}_buildStatic(){let{AW:t,AH:e}=this,n=Is(1024,1024,(p,m)=>{let A=m/4,g=["#ffd8ea","#d8ecff","#fff3c4","#d8ffe4","#ead8ff","#ffe0c8"];for(let f=0;f<4;f++)for(let _=0;_<4;_++){let v=_*A,x=f*A;p.fillStyle=g[(_+f*2)%g.length],p.fillRect(v,x,A,A);let U=p.createLinearGradient(v,x,v+A,x+A);U.addColorStop(0,"rgba(255,255,255,.5)"),U.addColorStop(.5,"rgba(255,255,255,0)"),U.addColorStop(1,"rgba(90,60,140,.22)"),p.fillStyle=U,p.fillRect(v,x,A,A),p.strokeStyle="rgba(120,80,160,.3)",p.lineWidth=6,p.strokeRect(v+3,x+3,A-6,A-6),p.strokeStyle="rgba(255,255,255,.55)",p.lineWidth=3,p.strokeRect(v+A*.06,x+A*.06,A*.88,A*.88),p.fillStyle="rgba(255,255,255,.6)",p.beginPath();let E=v+A/2,w=x+A/2,V=A*.2,M=(_*3+f)%4;if(M===0)p.arc(E,w,V,0,yc);else if(M===1)p.rect(E-V,w-V,V*2,V*2);else if(M===2)p.moveTo(E,w-V),p.lineTo(E+V,w+V),p.lineTo(E-V,w+V),p.closePath();else for(let C=0;C<10;C++){let T=-Math.PI/2+C*Math.PI/5,k=C%2?V*.45:V;p.lineTo(E+Math.cos(T)*k,w+Math.sin(T)*k)}p.fill()}},[7,7]),i=new Ut(new Mn(520,520),new Je({map:n,roughness:.95}));i.rotation.x=-Math.PI/2,i.position.set(t/2,-2.2,e/2),i.receiveShadow=!0,this.scene.add(i);let r=Is(512,512,(p,m)=>{p.fillStyle="#f2d8a8",p.fillRect(0,0,m,m);for(let A=0;A<8;A++){let g=m/8*A;p.fillStyle=A%2?"rgba(170,120,60,.16)":"rgba(255,240,210,.3)",p.fillRect(g,0,m/8,m),p.fillStyle="rgba(120,80,40,.35)",p.fillRect(g,0,3,m)}for(let A=0;A<120;A++){p.strokeStyle=`rgba(150,100,50,${.05+Math.random()*.08})`,p.lineWidth=1+Math.random();let g=Math.random()*m;p.beginPath(),p.moveTo(g,0),p.lineTo(g+(Math.random()-.5)*6,m),p.stroke()}},[t/20,e/20]),a=new Ut(new Mn(t,e),new Je({map:r,roughness:.6}));a.rotation.x=-Math.PI/2,a.position.set(t/2,0,e/2),a.receiveShadow=!0,this.scene.add(a);let o=new Ut(new bn(t+7,2.4,e+7,3,1),re("#b07a40",{roughness:.7}));o.position.set(t/2,-1.25,e/2),o.receiveShadow=!0,this.scene.add(o);let c=new bn(1,1,1,3,.18),l=oA.map(p=>re(p,{roughness:.35})),u=(p,m,A,g,f)=>{let _=new Ut(c,l[f%l.length]);_.scale.set(A,3.2,g),_.position.set(p,1.6,m),_.castShadow=_.receiveShadow=!0,this.scene.add(_)},d=2.4,h=0;for(let p=0,m=t/10;p<10;p++)u(m*(p+.5),-d/2,m-.15,d,h),u(m*(p+.5),e+d/2,m-.15,d,h+2),h++;for(let p=0,m=e/14;p<14;p++)u(-d/2,m*(p+.5),d,m-.15,h),u(t+d/2,m*(p+.5),d,m-.15,h+3),h++;u(-d/2,-d/2,d,d,1),u(t+d/2,-d/2,d,d,2),u(-d/2,e+d/2,d,d,3),u(t+d/2,e+d/2,d,d,4)}_buildMarbles(){let t=new Sn(this.MR,22,16);this.marbles=aA.map(([n,i])=>{let r=new fs(t,new Nr({color:i,emissive:n,emissiveIntensity:.28,roughness:.14,metalness:0,clearcoat:1,clearcoatRoughness:.05}),xc);return r.castShadow=!0,r.count=0,r.frustumCulled=!1,this.scene.add(r),r});let e=new Mn(.8,1.5);e.rotateX(-Math.PI/2),this.treads=new fs(e,new He({color:"#6a4a30",transparent:!0,opacity:.35,depthWrite:!1}),360),this.treads.count=0,this.treads.frustumCulled=!1,this.scene.add(this.treads),this._m4=new ne,this._q=new an,this._v=new R,this._s=new R(1,1,1),this._e=new ke}_buildDozer(){let t=new be,e=new be;t.add(e);let n=re("#ffd23a",{roughness:.3}),i=re("#e8a820",{roughness:.4}),r=re("#2a2a3a",{roughness:.8}),a=re("#aab0c8",{metalness:.5,roughness:.3}),o=(g,f,_,v,x,U,E,w=.25)=>{let V=new Ut(new bn(g,f,_,3,w),v);return V.position.set(x,U,E),V.castShadow=!0,V.receiveShadow=!0,e.add(V),V};this.cleatTex=Is(128,64,(g,f,_)=>{g.fillStyle="#34344a",g.fillRect(0,0,f,_);for(let v=0;v<8;v++)g.fillStyle="#585872",g.fillRect(v*16+2,4,9,_-8)},[1,1]),this.cleatTex.wrapS=zi,this.cleatTex.repeat.set(2.2,1);let c=new Je({map:this.cleatTex,roughness:.85});this.wheels=[];for(let g of[-1,1]){o(5.4,1.5,1.35,c,0,.85,g*1.65,.6);for(let f of[-2.2,0,2.2]){let _=new Ut(new cn(.62,.62,1.42,16),a);_.rotation.x=Math.PI/2,_.position.set(f,.85,g*1.65),_.castShadow=!0,e.add(_),this.wheels.push(_);let v=new Ut(new cn(.28,.28,1.5,10),n);v.rotation.x=Math.PI/2,v.position.copy(_.position),e.add(v)}}o(4.4,1.2,2.6,n,-.1,1.55,0,.35),o(4.5,.25,2.7,i,-.1,.95,0,.1),o(2.2,.9,2.2,n,-.9,2.5,0,.3);let l=re("#9adfff",{roughness:.05,transparent:!0,opacity:.55,metalness:.1});o(1.9,1.35,2,l,-.95,3.45,0,.12);for(let g of[-1,1])for(let f of[-1,1])o(.18,1.5,.18,n,-.95+g*.95,3.45,f*1,.05);o(2.5,.2,2.5,n,-.95,4.25,0,.1);let u=new Ut(new Sn(.46,20,14),re("#f2c9a0"));u.position.set(-.85,3.45,0),u.castShadow=!0,e.add(u);let d=new Ut(new Sn(.5,20,10,0,yc,0,Math.PI*.5),re("#e8402a"));d.position.set(-.85,3.55,0),e.add(d);for(let g of[-1,1]){let f=new Ut(new Sn(.07,8,8),re("#222"));f.position.set(-.45,3.5,g*.17),e.add(f)}let h=new Ut(new cn(.4,.5,.7,12),re("#3a7ae8"));h.position.set(-.9,2.95,0),e.add(h),this.beacon=new Ut(new Sn(.28,12,10),new Je({color:"#ff5a3a",emissive:"#ff3a1a",emissiveIntensity:1})),this.beacon.position.set(-.95,4.65,0),e.add(this.beacon);let p=new Ut(new cn(.17,.2,1.2,10),r);p.position.set(1,2.8,.75),e.add(p),o(1.7,.9,2.2,n,1.25,2.4,0,.3);for(let g of[-1,1]){let f=new Ut(new Be(2.6,.32,.32),re("#6a7088",{metalness:.5}));f.position.set(3,1,g*2.7),f.castShadow=!0,e.add(f)}let m=new Ut(new bn(.8,2.2,7.4,3,.3),a);m.position.set(4.35,1.4,0),m.rotation.z=.12,m.castShadow=!0,e.add(m);for(let g of[-1,1]){let f=new Ut(new bn(1.5,2.4,.35,3,.12),i);f.position.set(4.1,1.45,g*3.65),f.castShadow=!0,e.add(f)}let A=new Ut(new Be(.5,.25,7.2),re("#dfe4f2",{metalness:.6,roughness:.2}));A.position.set(4.7,.35,0),e.add(A),this.dozer=t,this.dozerBody=e,this.scene.add(t)}setLevel(t){for(let i of[...this.level.children])this.level.remove(i),i.traverse(r=>{r.geometry&&!r.userData.shared&&r.geometry.dispose()});if(this.walls=[],this.bumpers=[],this.belts=[],this.holes=[],this.gates=[],this.tracks=[],!t)return;let e=this.level,n=new bn(1,1,1,3,.2);n.userData={shared:!1},t.holes.forEach((i,r)=>{let a=new be;a.position.set(i.x,0,i.y);let o=qr(Wr(i.c,i.r*1.18));o.holes.push(cA(Wr(i.c,i.r*.9)));let c=new xs(o,{depth:.9,bevelEnabled:!0,bevelSize:.18,bevelThickness:.18,bevelSegments:2});c.rotateX(-Math.PI/2);let l=new Ut(c,re(_h[i.c],{roughness:.3}));l.castShadow=l.receiveShadow=!0,a.add(l);let u=new ai(qr(Wr(i.c,i.r*.95)));u.rotateX(-Math.PI/2);let d=new Ut(u,new He({color:"#1a1030"}));d.position.y=.06,a.add(d);let h=new ai(qr(Wr(i.c,i.r*.55)));h.rotateX(-Math.PI/2);let p=new Ut(h,new He({color:_h[i.c],transparent:!0,opacity:.3}));p.position.y=.08,a.add(p),e.add(a),this.holes.push({grp:a,glow:p,i:r})});for(let i of t.walls){let r=i.funnel?"#4aa8f0":i.move?"#ff9a3a":"#a86af0",a=new be,o=new Ut(n,re(r,{roughness:.3}));o.castShadow=o.receiveShadow=!0,a.add(o);let c=new Ut(new Be(1,.12,.3),new He({color:"#ffffff",transparent:!0,opacity:.5}));a.add(c);let l=[-1,1].map(()=>{let u=new Ut(new cn(.95,.95,2.4,14),re(r,{roughness:.3}));return u.castShadow=!0,a.add(u),u});e.add(a),this.walls.push({w:i,grp:a,bar:o,top:c,caps:l})}for(let i of t.bumpers){let r=new be;r.position.set(i.x,0,i.y);let a=new Ut(new cn(i.r,i.r*1.08,2.2,28),re("#ff6a9a",{roughness:.25}));a.position.y=1.1,a.castShadow=a.receiveShadow=!0,r.add(a);let o=new Ut(new Dr(i.r*.95,.28,10,30),re("#ffffff"));o.rotation.x=Math.PI/2,o.position.y=2.2,r.add(o);let c=[];for(let d=0;d<10;d++){let h=-Math.PI/2+d*Math.PI/5,p=(d%2?.35:.72)*i.r;c.push([Math.cos(h)*p,Math.sin(h)*p])}let l=new ai(qr(c));l.rotateX(-Math.PI/2);let u=new Ut(l,new He({color:"#fff"}));u.position.y=2.24,r.add(u),e.add(r),this.bumpers.push({b:i,grp:r,k:0})}for(let i of t.belts){let r=Is(128,128,(c,l)=>{c.fillStyle="#4a4a6a",c.fillRect(0,0,l,l),c.strokeStyle="#ffd23a",c.lineWidth=16,c.lineCap="round",c.lineJoin="round",c.beginPath(),i.dx>0?(c.moveTo(34,20),c.lineTo(88,64),c.lineTo(34,108)):(c.moveTo(94,20),c.lineTo(40,64),c.lineTo(94,108)),c.stroke()},[i.w/6,1]),a=new Je({map:r,roughness:.7}),o=new Ut(new Be(i.w,.5,i.h),[re("#2a2a3a"),re("#2a2a3a"),a,re("#2a2a3a"),re("#2a2a3a"),re("#2a2a3a")]);o.position.set(i.x+i.w/2,.25,i.y+i.h/2),o.castShadow=o.receiveShadow=!0,e.add(o);for(let c of[-1,1]){let l=new Ut(new Be(i.w,.5,.45),re("#ffd23a"));l.position.set(i.x+i.w/2,.6,i.y+i.h/2+c*(i.h/2-.2)),l.castShadow=!0,e.add(l)}this.belts.push({b:i,tex:r})}for(let i of t.ramps){let r=i.h,a=1.9,o=new Gn;o.moveTo(-r/2,0),o.lineTo(r/2,0),o.lineTo(r/2,a),o.lineTo(-r/2,.15),o.closePath();let c=new xs(o,{depth:i.w,bevelEnabled:!1});c.rotateY(Math.PI/2);let l=new Ut(c,re("#ffd86a",{roughness:.4}));l.position.set(i.x,0,i.y+r/2),l.castShadow=l.receiveShadow=!0,e.add(l);let u=Math.atan2(a-.15,r),d=new be;d.position.set(i.x+i.w/2,.15+(a-.15)/2+.06,i.y+r/2),d.rotation.x=-u;for(let h=-1;h<=1;h++){let p=new Gn;p.moveTo(0,-1.6),p.lineTo(1.7,.7),p.lineTo(.8,.9),p.lineTo(0,-.4),p.lineTo(-.8,.9),p.lineTo(-1.7,.7),p.closePath();let m=new ai(p);m.rotateX(-Math.PI/2);let A=new Ut(m,new He({color:"#e8503a"}));A.position.set(0,0,h*(r*.28)),A.scale.setScalar(Math.min(1,i.w/9)),d.add(A)}e.add(d)}for(let i of t.gates){let r=new be,a=Math.hypot(i.x2-i.x1,i.y2-i.y1);for(let[l,u]of[[i.x1,i.y1],[i.x2,i.y2]]){let d=new Ut(new cn(.9,1.05,3.4,16),re("#4ad0e8",{roughness:.25}));d.position.set(l,1.7,u),d.castShadow=!0,r.add(d);let h=new Ut(new Sn(1,14,10),new Je({color:"#b8f4ff",emissive:"#4ad0e8",emissiveIntensity:.9}));h.position.set(l,3.5,u),r.add(h)}let o=new Ut(new Mn(a,2.6),new He({color:"#7ae8ff",transparent:!0,opacity:.26,side:Qe,depthWrite:!1}));o.position.set((i.x1+i.x2)/2,1.6,(i.y1+i.y2)/2),o.rotation.y=-Math.atan2(i.y2-i.y1,i.x2-i.x1),r.add(o);let c=new wr(new ds({map:Is(256,128,(l,u,d)=>{l.font="900 96px Tajawal, system-ui, sans-serif",l.textAlign="center",l.textBaseline="middle",l.lineWidth=14,l.strokeStyle="#1a6a8a",l.strokeText(`\xD7${i.mul}`,u/2,d/2),l.fillStyle="#fff",l.fillText(`\xD7${i.mul}`,u/2,d/2)}),transparent:!0,depthWrite:!1}));c.position.set((i.x1+i.x2)/2,5.4,(i.y1+i.y2)/2),c.scale.set(7,3.5,1),r.add(c),e.add(r),this.gates.push({grp:r,cur:o})}}resize(t,e,n){this.w=t,this.h=e,this.r.setPixelRatio(n),this.r.setSize(t,e,!1);let i=this.camera;i.aspect=t/e,i.clearViewOffset();let r=t>e,a=(r?54:60)*Math.PI/180,o=r?.2:.21,c=.015,l=new R(this.AW/2,0,this.AH/2+2),u=[];for(let[f,_]of[[-3,-3],[this.AW+3,-3],[-3,this.AH+3],[this.AW+3,this.AH+3]])u.push(new R(f,0,_),new R(f,3.4,_));let d=-1+2*c,h=1-2*o,p=0,m=0,A=40;for(;A<700;A+=1.5){i.position.set(l.x,l.y+Math.sin(a)*A,l.z+Math.cos(a)*A),i.lookAt(l),i.updateMatrixWorld(),i.updateProjectionMatrix();let f=9,_=-9,v=9,x=-9;for(let U of u){let E=U.clone().project(i);f=Math.min(f,E.x),_=Math.max(_,E.x),v=Math.min(v,E.y),x=Math.max(x,E.y)}if(p=v,m=x,_-f<=(r?1.28:1.94)&&(r||x-v<=h-d))break}this.dist=A,this.el=a,this.follow=r,this.tz=l.z,this.tx=l.x;let g=r?-.14:(d+h)/2-(p+m)/2;Math.abs(g)>1e-4&&i.setViewOffset(t,e,0,g*e/2,t,e),i.updateProjectionMatrix(),i.updateMatrixWorld()}project(t,e,n=1.5){let i=new R(t,n,e).project(this.camera);return[(i.x+1)/2*this.w,(1-i.y)/2*this.h]}bump(t,e){for(let n of this.bumpers)Math.hypot(n.b.x-t,n.b.y-e)<n.b.r+3&&(n.k=1)}update(t,e,n,i,r){this.time=n;for(let g of this.walls){let f=t?t._seg(g.w):g.w,_=f.x2-f.x1,v=f.y2-f.y1,x=Math.hypot(_,v)||.01;g.grp.position.set((f.x1+f.x2)/2,0,(f.y1+f.y2)/2),g.grp.rotation.y=-Math.atan2(v,_),g.bar.scale.set(x,2.4,1.9),g.bar.position.y=1.2,g.top.scale.x=x,g.top.position.y=2.42,g.caps[0].position.set(-x/2,1.2,0),g.caps[1].position.set(x/2,1.2,0)}for(let g of this.bumpers){g.k=Math.max(0,g.k-i*4);let f=1+.16*Math.sin(g.k*Math.PI);g.grp.scale.set(f,1+(f-1)*.6,f)}for(let g of this.belts)g.tex.offset.x-=g.b.dx*g.b.speed*i/6;for(let g of this.holes)g.glow.material.opacity=.22+.1*Math.sin(n*3+g.i);let a=[0,0,0,0,0],o=this._m4;if(t)for(let g of t.marbles){let f=this.marbles[g.c],_=a[g.c]++;_>=xc||(o.makeTranslation(g.x,this.MR,g.y),f.setMatrixAt(_,o))}this.marbles.forEach((g,f)=>{g.count=Math.min(a[f],xc),g.instanceMatrix.needsUpdate=!0});let c=e||{x:this.AW/2,y:this.AH*.72,a:-Math.PI/2,speed:0};this.dozer.position.set(c.x-Math.cos(c.a)*.4,0,c.y-Math.sin(c.a)*.4),this.dozer.rotation.y=-c.a;let l=c.speed||0;this.wheel+=l*i,this.cleatTex.offset.x=(this.cleatTex.offset.x-l*i*.09)%1;for(let g of this.wheels)g.rotation.z=-this.wheel*.9;this.dozerBody.position.y=Math.sin(n*28)*.025*Math.min(1,l/6),this.beacon.material.emissiveIntensity=.5+.5*Math.abs(Math.sin(n*6));let u=r||[],d=0,h=this._q,p=this._v,m=this._s,A=this._e;for(let g of u)for(let f of[-1,1]){if(d>=360)break;A.set(0,-g.a+Math.PI/2,0),h.setFromEuler(A),p.set(g.x-Math.sin(g.a)*f*1.65,.03,g.y+Math.cos(g.a)*f*1.65),m.set(1,1,1),o.compose(p,h,m),this.treads.setMatrixAt(d++,o)}if(this.treads.count=d,this.treads.instanceMatrix.needsUpdate=!0,this.follow){let g=Math.max(this.AH*.4,Math.min(this.AH*.7,c.y*.6+6));this.tz+=(g-this.tz)*Math.min(1,i*3);let f=this.camera;f.position.set(this.tx,Math.sin(this.el)*this.dist,this.tz+Math.cos(this.el)*this.dist),f.lookAt(this.tx,0,this.tz),f.updateMatrixWorld()}this.r.render(this.scene,this.camera)}dispose(){this.scene.traverse(t=>{t.geometry&&t.geometry.dispose(),t.material&&(Array.isArray(t.material)?t.material:[t.material]).forEach(e=>{e.map&&e.map.dispose(),e.dispose()})}),this.r.dispose()}};var Cc={title:["\u062C\u0631\u0651\u0627\u0641\u0629 \u0627\u0644\u0643\u0631\u0627\u062A","Marble Dozer"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","Play"],level:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629","Level"],levels:["\u0627\u0644\u0645\u0631\u0627\u062D\u0644","Levels"],drag:["\u0627\u0633\u062D\u0628 \u0639\u0634\u0627\u0646 \u062A\u0633\u0648\u0642","DRAG TO DRIVE"],firstPush:["\u0623\u0648\u0644 \u062F\u0641\u0639\u0629","First Push"],twoColors:["\u0644\u0648\u0646\u064A\u0646","Two Colors"],doubleUp:["\u0636\u0639\u0641 \u0627\u0644\u0636\u0639\u0641","Double Up"],movingWalls:["\u062D\u064A\u0637\u0627\u0646 \u0628\u062A\u062A\u062D\u0631\u0643","Moving Walls"],bumpIt:["\u0627\u0635\u0637\u062F\u0627\u0645!","Bump It"],beltUp:["\u0633\u064A\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","Belt Up"],rampUp:["\u0645\u0646\u062D\u062F\u0631\u0627\u062A","Ramp Up"],tripleTrouble:["\u062A\u0644\u0627\u062A \u0623\u0636\u0639\u0627\u0641","Triple Trouble"],mixMaster:["\u062E\u0644\u064A\u0637 \u0627\u0644\u0623\u0644\u0648\u0627\u0646","Mix Master"],marbleMaster:["\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0627\u062A","Marble Master"],awesome:["\u0631\u0627\u0626\u0639!","AWESOME!"],blue:["\u0627\u0644\u0623\u0632\u0631\u0642","BLUE"],red:["\u0627\u0644\u0623\u062D\u0645\u0631","RED"],yellow:["\u0627\u0644\u0623\u0635\u0641\u0631","YELLOW"],green:["\u0627\u0644\u0623\u062E\u0636\u0631","GREEN"],purple:["\u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A","PURPLE"],done:["\u062E\u0644\u0651\u0635!","DONE!"],complete:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u062E\u0644\u0635\u062A!","Level complete!"],timeup:["\u0627\u0644\u0648\u0642\u062A \u062E\u0644\u0635!","Time's up!"],timeupText:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0647\u062A\u0644\u062D\u0642 \u0627\u0644\u0645\u0631\u0629 \u062F\u064A!","Try again, you can make it!"],tryAgain:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A","Try again"],next:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Next level"],replay:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Replay"],allDone:["\u062E\u0644\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644!","All levels done!"],pause:["\u0648\u0642\u0641\u0629","Paused"],resume:["\u0643\u0645\u0651\u0644","Resume"],back:["\u0631\u062C\u0648\u0639","Back"],exit:["\u062E\u0631\u0648\u062C","Exit"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"]},Yr="ar",Mh=!1,Sh=s=>{Yr=s==="en"?"en":"ar"},bh=s=>{Mh=!!s},vc=()=>Yr,Kt=s=>{let t=`${s}_${Mh?"f":"m"}`,e=Cc[t]?t:s;return Cc[e]?Cc[e][Yr==="en"?1:0]:s},li=s=>Yr==="en"?String(s):String(s).replace(/[0-9]/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]);var dA=`
.md-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#3a2a5a;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#f6e6ff}
.md-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.md-layer{position:absolute;inset:0;pointer-events:none}
.md-layer button,.md-layer .md-card{pointer-events:auto}
.md-top{position:absolute;top:max(calc(var(--u)*1.5),env(safe-area-inset-top));left:calc(var(--u)*2);right:calc(var(--u)*2);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.2);direction:ltr}
.md-ribbon{background:linear-gradient(180deg,#ffb84a,#f08a1a);border:calc(var(--u)*.5) solid #fff;color:#fff;font-weight:900;font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.5) calc(var(--u)*5);border-radius:calc(var(--u)*1.4);text-shadow:0 2px 0 #a85a0a;box-shadow:0 calc(var(--u)*.5) 0 rgba(90,40,140,.4)}
.md-timer{display:flex;align-items:center;gap:calc(var(--u)*1.4);background:rgba(58,30,100,.9);border:calc(var(--u)*.4) solid #fff;border-radius:99px;padding:calc(var(--u)*.7) calc(var(--u)*2.4);color:#fff;font-weight:900;font-size:calc(var(--u)*4.4);min-width:calc(var(--u)*50)}
.md-timer .bar{flex:1;height:calc(var(--u)*2.4);border-radius:99px;background:rgba(255,255,255,.25);overflow:hidden;position:relative}
.md-timer .bar b{display:block;height:100%;background:linear-gradient(180deg,#7af05a,#3fb82a);border-radius:99px;transition:width .2s}
.md-timer .bar b.low{background:linear-gradient(180deg,#ff9a6a,#e8503a)}
.md-timer .st{letter-spacing:calc(var(--u)*.2);font-size:calc(var(--u)*3.2)}
.md-timer .st i{font-style:normal}.md-timer .st i.off{filter:grayscale(1);opacity:.35}
.md-counts{display:flex;gap:calc(var(--u)*2);flex-wrap:wrap;justify-content:center}
.md-pill{display:flex;align-items:center;gap:calc(var(--u)*1.2);background:#fff;border:calc(var(--u)*.5) solid #4a8ae8;border-radius:99px;padding:calc(var(--u)*.6) calc(var(--u)*2.6);font-weight:900;font-size:calc(var(--u)*4);box-shadow:0 calc(var(--u)*.5) 0 rgba(90,40,140,.3);min-width:calc(var(--u)*17)}
.md-pill i{width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);display:inline-block}
.md-pill.done{border-color:#3fb82a;background:#eaffea}
.md-round{position:absolute;top:max(calc(var(--u)*1.5),env(safe-area-inset-top));width:calc(var(--u)*8.6);height:calc(var(--u)*8.6);border-radius:50%;font-size:calc(var(--u)*4);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,#b88aff,#7a3ad8);border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.5) 0 rgba(58,30,100,.5);pointer-events:auto;z-index:3}
.md-round:active{transform:translateY(calc(var(--u)*.4))}
.md-say{position:absolute;left:50%;top:34%;transform:translate(-50%,-50%) scale(.9);font-weight:900;font-size:calc(var(--u)*8);color:#6ae84a;-webkit-text-stroke:calc(var(--u)*.7) #1a5a1a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #1a5a1a;white-space:nowrap;opacity:0;transition:opacity .25s,transform .25s;pointer-events:none;text-align:center}
.md-say.show{opacity:1;transform:translate(-50%,-50%) scale(1)}
.md-say.gold{color:#ffd23a;-webkit-text-stroke-color:#7a4a00;text-shadow:0 calc(var(--u)*.8) 0 #7a4a00}
.md-say small{display:block;font-size:calc(var(--u)*3.6);color:#fff;-webkit-text-stroke:calc(var(--u)*.4) #3a2a5a}
.md-hint{position:absolute;left:50%;bottom:calc(var(--u)*14);transform:translateX(-50%);font-weight:900;font-size:calc(var(--u)*5);color:#fff;-webkit-text-stroke:calc(var(--u)*.5) #3a2a5a;paint-order:stroke fill;opacity:0;transition:opacity .3s;pointer-events:none;white-space:nowrap}
.md-hint.show{opacity:1}
.md-dim{position:absolute;inset:0;background:rgba(58,30,100,.5);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*3);box-sizing:border-box;pointer-events:auto}
.md-card{background:linear-gradient(180deg,#a87af0,#6a3ad0);border:calc(var(--u)*.7) solid #fff;border-radius:calc(var(--u)*4.4);padding:calc(var(--u)*3.2) calc(var(--u)*4.4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1.8);width:calc(var(--u)*72);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*1.6) calc(var(--u)*5) rgba(30,10,70,.5)}
.md-logo{font-size:calc(var(--u)*10);font-weight:900;color:#ffd23a;-webkit-text-stroke:calc(var(--u)*.8) #7a1a4a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*1) 0 #4a0a2a;text-align:center;line-height:1.1}
.md-title{font-size:calc(var(--u)*6.4);font-weight:900;color:#ff6a9a;-webkit-text-stroke:calc(var(--u)*.6) #fff;paint-order:stroke fill;text-align:center}
.md-small{font-size:calc(var(--u)*3.6);font-weight:700;text-align:center}
.md-stars{font-size:calc(var(--u)*11)}.md-stars .off{filter:grayscale(1);opacity:.3}
.md-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.6) calc(var(--u)*6);min-height:calc(var(--u)*11.5);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.8) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.md-btn.alt{background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.8) 0 #a85a0a}
.md-btn.dark{background:linear-gradient(180deg,#8a6ad8,#5a3aa8);box-shadow:0 calc(var(--u)*.8) 0 #2a1a6a;font-size:calc(var(--u)*4.2)}
.md-btn:active{transform:translateY(calc(var(--u)*.5))}
.md-btn:focus-visible,.md-round:focus-visible,.md-lv:focus-visible{outline:calc(var(--u)*.7) solid #ffd23a;outline-offset:calc(var(--u)*.5)}
.md-grid{display:grid;grid-template-columns:repeat(5,minmax(0,1fr));gap:calc(var(--u)*1.6);width:100%}
.md-lv{aspect-ratio:1;border-radius:calc(var(--u)*2.6);border:none;font-family:inherit;font-weight:900;font-size:calc(var(--u)*6);color:#fff;background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.7) 0 #a85a0a;display:flex;flex-direction:column;align-items:center;justify-content:center;cursor:pointer}
.md-lv small{font-size:calc(var(--u)*2.4)}
.md-lv.lock{background:linear-gradient(180deg,#c8c8d8,#9a9aaa);box-shadow:0 calc(var(--u)*.7) 0 #6a6a7a}
@media (orientation:landscape){.md-card{width:calc(var(--u)*100);max-width:94vw}.md-lv{aspect-ratio:auto;min-height:calc(var(--u)*8)}}
.md-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`;function Et(s,t={},...e){let n=document.createElement(s);for(let[i,r]of Object.entries(t))r==null||r===!1||(i==="class"?n.className=r:i.startsWith("on")?n.addEventListener(i.slice(2).toLowerCase(),r):i==="style"?n.style.cssText=r:n.setAttribute(i,r===!0?"":r));for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n}var bs=Math.PI*2,Ms=(s,t="1em")=>{let e=document.createElement("span");return e.style.cssText="display:inline-flex;width:"+t+";height:"+t+";align-items:center;justify-content:center;vertical-align:-.12em",e.innerHTML=s,e},Ss={lock:'<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#eef2f8"/><path d="M8 11V8a4 4 0 018 0v3" stroke="#eef2f8" stroke-width="2.4" fill="none"/></svg>',star:'<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a" stroke="#b8860b" stroke-width="1"/></svg>',clock:'<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="13" r="8.5" fill="#fff"/><path d="M12 8v5l3.5 2" stroke="#3a2a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M9 2.5h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>'},fA=()=>pA.slice(0,3).map(([s,t])=>Et("i",{style:`display:inline-block;width:calc(var(--u)*3.2);height:calc(var(--u)*3.2);border-radius:50%;margin:0 calc(var(--u)*.7);background:radial-gradient(circle at 35% 30%,${s},${t})`})),pA=[["#6ad0ff","#1a78e8"],["#ff7a8a","#d8283a"],["#ffe86a","#e8a810"],["#7ae88a","#1a9a3a"],["#c89aff","#7a3ad8"]],Eh=["#2a8ae8","#e8323a","#f0b010","#2fa85a","#8a4ad8"];function gA(s,t,e,n,i){if(s.beginPath(),t===0)s.arc(e,n,i,0,bs);else if(t===1)s.moveTo(e,n-i),s.lineTo(e+i*.95,n+i*.7),s.lineTo(e-i*.95,n+i*.7),s.closePath();else if(t===2){for(let r=0;r<10;r++){let a=-Math.PI/2+r*Math.PI/5,o=r%2?i*.45:i;s.lineTo(e+Math.cos(a)*o,n+Math.sin(a)*o)}s.closePath()}else t===3?s.rect(e-i*.8,n-i*.8,i*1.6,i*1.6):(s.moveTo(e,n-i),s.lineTo(e+i,n),s.lineTo(e,n+i),s.lineTo(e-i,n),s.closePath())}var Ic=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),Sh(e.lang),bh(e.gender==="girl"),this.age=Number(e.age)||5,this.easy=this.age<=4,this.save=Dc(e.save),this.base=e.base||"./",this.sound=new ui,this.sound.muted=!!this.save.muted,document.getElementById("md-style")||document.head.append(Et("style",{id:"md-style"},dA)),this.root=Et("div",{class:"md-root",dir:vc()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=Et("canvas"),this.ov=Et("canvas",{style:"pointer-events:none"}),this.root.append(this.cv,this.ov),this.g=this.ov.getContext("2d");try{this.arena=new Xr(this.cv,60,90,1.2)}catch{this.arena=null,this.root.append(Et("div",{style:"position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-weight:900;font-size:24px"},Kt("noWebgl")))}this.layer=Et("div",{class:"md-layer"}),this.root.append(this.layer),this.mode="menu",this.gm=null,this.stick=null,this.fx=[],this.texts=[],this.tracks=[],this.keys=new Set,this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.t0=performance.now(),this.last=this.t0,this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=[new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"})];await Promise.race([Promise.all(t.map(e=>e.load().then(n=>document.fonts.add(n)))),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.ov.width=Math.round(this.cw*this.dpr),this.ov.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.cw,this.ch*.62)/100,this.root.style.setProperty("--u",`${this.u}px`),this.arena&&this.arena.resize(this.cw,this.ch,this.dpr)}P(t,e){return this.arena?this.arena.project(t,e):[this.cw/2,this.ch/2]}S(t){return this.cw/60}_bind(){let t=this.root;for(let n of["pointerdown","pointerup","touchend","click","keydown"])t.addEventListener(n,()=>this.sound.unlock(),{capture:!0,passive:!0});t.addEventListener("pointerdown",n=>{if(n.target.closest("button")||this.mode!=="play")return;let i=t.getBoundingClientRect();this.stick={x0:n.clientX-i.left,y0:n.clientY-i.top,x:n.clientX-i.left,y:n.clientY-i.top,id:n.pointerId},this._hideHint()}),t.addEventListener("pointermove",n=>{if(!this.stick||n.pointerId!==this.stick.id)return;let i=t.getBoundingClientRect();this.stick.x=n.clientX-i.left,this.stick.y=n.clientY-i.top});let e=n=>{this.stick&&n.pointerId===this.stick.id&&(this.stick=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),this._onKey=n=>{let i=n.key.toLowerCase();["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s"].includes(i)&&(n.preventDefault(),n.type==="keydown"?this.keys.add(i):this.keys.delete(i))},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&this._pause()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis),this.soundPill=Et("button",{class:"md-soundpill",onclick:n=>{n.stopPropagation(),this.sound.unlock()}},Kt("sound")),t.append(this.soundPill),this._tapped=!1,t.addEventListener("pointerup",()=>{this._tapped=!0},!0),this._pill=setInterval(()=>{this.soundPill.style.display=this._tapped&&!this.sound.muted&&!this.sound.on&&!document.hidden?"block":"none"},700)}_input(){if(this.stick){let e=this.u*12,n=this.stick.x-this.stick.x0,i=this.stick.y-this.stick.y0,r=Math.hypot(n,i);return r>e&&(n*=e/r,i*=e/r,this.stick.x0=this.stick.x-n,this.stick.y0=this.stick.y-i),{sx:n/e,sy:i/e}}let t=this.keys;return t.size?{sx:(t.has("arrowright")||t.has("d")?1:0)-(t.has("arrowleft")||t.has("a")?1:0),sy:(t.has("arrowdown")||t.has("s")?1:0)-(t.has("arrowup")||t.has("w")?1:0)}:{sx:0,sy:0}}_clear(){this.layer.replaceChildren(),this.hud=null}_saveNow(){this.post({type:"save",save:JSON.parse(JSON.stringify(this.save))})}_say(t,e="",n=1.6,i=!1){this.sayEl&&(this.sayEl.replaceChildren(t,e?Et("small",{},e):""),this.sayEl.className=`md-say show${i?" gold":""}`,clearTimeout(this._st),this._st=setTimeout(()=>this.sayEl&&this.sayEl.classList.remove("show"),n*1e3))}_hideHint(){this.hintEl&&this.hintEl.classList.remove("show")}_soundBtn(){let t=Et("button",{class:"md-round",style:"right:calc(var(--u)*2)","aria-label":"sound"},this.sound.muted?"\u{1F507}":"\u{1F50A}");return t.addEventListener("click",e=>{e.stopPropagation(),this.sound.unlock(),this.sound.setMuted(!this.sound.muted),this.save.muted=this.sound.muted,this._saveNow(),t.textContent=this.sound.muted?"\u{1F507}":"\u{1F50A}"}),t}_exitBtn(){return Et("button",{class:"md-round",style:"left:calc(var(--u)*2)","aria-label":Kt("exit"),onclick:()=>{this._saveNow(),this.post({type:"exit"})}},vc()==="en"?"\u2190":"\u2192")}showMenu(){this.mode="menu",this.gm=null,this.sound.setMode("menu"),this._clear();let t=Object.keys(this.save.stars).length;this.layer.append(this._exitBtn(),this._soundBtn(),Et("div",{class:"md-dim",style:"background:none"},Et("div",{class:"md-card"},Et("div",{class:"md-logo"},Kt("title")),Et("div",{class:"md-small"},fA()),Et("div",{class:"md-grid"},Array.from({length:10},(e,n)=>{var o;let i=n+1,r=i>this.save.unlocked,a=(o=this.save.stars[i])!=null?o:0;return Et("button",{class:`md-lv${r?" lock":""}`,"aria-label":`${Kt("level")} ${i}`,onclick:()=>{if(r){this.sound.play("no");return}this.startLevel(i)}},r?Ms(Ss.lock,"1.3em"):li(i),Et("small",{},r?"":a?Array.from({length:a},()=>Ms(Ss.star,"0.9em")):"\xB7"))})),Et("button",{class:"md-btn",onclick:()=>this.startLevel(Math.min(this.save.unlocked,10))},"\u25B6 ",Kt("play")),t>=10?Et("div",{class:"md-small"},Kt("allDone")):null)))}startLevel(t){this.n=t,this.gm=new Ts(t,Math.floor(Math.random()*1e9),this.easy),this.mode="play",this.fx=[],this.texts=[],this.tracks=[],this.stick=null,this.burst={n:0,t:0},this.lastTick=99,this.arena&&(this.arena.setLevel(this.gm.def),this._lvSet="play"),this._build(),this.sound.setMode("play");let e=this.gm.def;this._say(`${Kt("level").toUpperCase()} ${li(t)}`,Kt(e.name),2.2,!0),t===1&&(this.hintEl.classList.add("show"),this._hintT=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),9e3))}_build(){this._clear();let t=this.gm.def;this.hud={time:Et("span"),bar:Et("b"),stars:Et("span",{class:"st"}),counts:t.holes.map((n,i)=>({el:Et("span"),pill:null,i}))},this.sayEl=Et("div",{class:"md-say"}),this.hintEl=Et("div",{class:"md-hint"},Kt("drag"));let e=t.holes.map((n,i)=>{let r=Et("canvas",{width:44,height:44,style:"width:calc(var(--u)*4.4);height:calc(var(--u)*4.4)"}),a=r.getContext("2d");a.fillStyle=Eh[n.c],gA(a,n.c,22,22,18),a.fill(),a.lineWidth=4,a.strokeStyle="#fff",a.stroke();let o=Et("div",{class:"md-pill",style:`border-color:${Eh[n.c]}`},r,this.hud.counts[i].el);return this.hud.counts[i].pill=o,o});this.layer.append(this._exitBtn(),Et("button",{class:"md-round",style:"left:calc(var(--u)*22)","aria-label":Kt("pause"),onclick:()=>this._pause()},"\u23F8"),this._soundBtn(),Et("div",{class:"md-top"},Et("div",{class:"md-ribbon"},`${Kt("level").toUpperCase()} ${li(this.n)}`),Et("div",{class:"md-timer"},Ms(Ss.clock,"1.1em"),this.hud.time,Et("div",{class:"bar"},this.hud.bar),this.hud.stars),Et("div",{class:"md-counts"},e)),this.sayEl,this.hintEl),this._hud()}_hud(){let t=this.gm;if(!t||!this.hud)return;let e=Math.max(0,Math.ceil(t.timeLeft));this.hud.time.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;let n=t.timeLeft/t.def.time;this.hud.bar.style.width=`${n*100}%`,this.hud.bar.classList.toggle("low",n<.25);let i=t.starsLive;this.hud.stars.replaceChildren(...[1,2,3].map(r=>Et("i",{class:r<=i?"":"off"},Ms(Ss.star)))),this.hud.counts.forEach(r=>{let a=t.holes[r.i];r.el.textContent=`${li(Math.min(t.counts[r.i],a.target))}/${li(a.target)}`,r.pill.classList.toggle("done",t.done[r.i])})}_pause(){this.mode==="play"&&(this.mode="paused",this.layer.append(Et("div",{class:"md-dim",id:"md-pause"},Et("div",{class:"md-card"},Et("div",{class:"md-title"},Kt("pause")),Et("button",{class:"md-btn",onclick:()=>{var t;(t=document.getElementById("md-pause"))==null||t.remove(),this.mode="play",this.last=performance.now()}},"\u25B6 ",Kt("resume")),Et("button",{class:"md-btn alt",onclick:()=>this.startLevel(this.n)},"\u21BB ",Kt("replay")),Et("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Kt("levels"))))))}_winCard(t){var n;this.save.stars[this.n]=Math.max((n=this.save.stars[this.n])!=null?n:0,t),this.n+1>this.save.unlocked&&this.n<10&&(this.save.unlocked=this.n+1),this._saveNow(),this.sound.play("win"),this.mode="won";let e=this.n>=10;this.layer.append(Et("div",{class:"md-dim"},Et("div",{class:"md-card"},Et("div",{class:"md-title"},Kt("complete")),Et("div",{class:"md-small"},`${Kt("level")} ${li(this.n)} \xB7 ${Kt("win")}`),Et("div",{class:"md-stars"},[1,2,3].map(i=>Et("span",{class:i<=t?"":"off"},Ms(Ss.star,"1em")))),e?Et("div",{class:"md-small"},Kt("allDone")):Et("button",{class:"md-btn",onclick:()=>this.startLevel(this.n+1)},Kt("next")," \u25B6"),Et("button",{class:"md-btn alt",onclick:()=>this.startLevel(this.n)},"\u21BB ",Kt("replay")),Et("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Kt("levels")))))}_loseCard(){this.sound.play("lose"),this.mode="lost",this.layer.append(Et("div",{class:"md-dim"},Et("div",{class:"md-card"},Et("div",{class:"md-title"},Kt("timeup")),Et("div",{class:"md-small"},Kt("timeupText")),Et("button",{class:"md-btn",onclick:()=>this.startLevel(this.n)},"\u21BB ",Kt("tryAgain")),Et("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Kt("levels")))))}_loop(){this._raf=requestAnimationFrame(()=>this._loop());let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3);this.last=t;let n=(t-this.t0)/1e3;this.mode==="play"&&this.gm&&this._tick(e),this._draw(n,e)}_tick(t){let e=this.gm,n=this._input(),i=e.step(t,n),r=0;for(let o of i)if(o.type==="score")this.sound.play("score",this.burst.n=this.burst.t>0?this.burst.n+1:1),this.burst.t=1.2,this._confetti(o.x,o.y,o.c),this.burst.n===8&&(this._say(Kt("awesome"),"",1.2),this.sound.play("awesome"));else if(o.type==="done")this._say(`${Kt(Uc[o.c])} ${Kt("done")}`,"",1.5,!0),this.sound.play("done");else if(o.type==="gate"){this.sound.play("gate");let[c,l]=this.P(o.x,o.y);this.texts.push({x:c,y:l,text:`+${o.mul-1}`,k:0})}else o.type==="bump"?(!this._bumpGate||performance.now()-this._bumpGate>120)&&(this._bumpGate=performance.now(),this.sound.play("bump"),this.fx.push({k:0,kind:"bump",x:o.x,y:o.y})):o.type==="push"?r++:o.type==="won"?(this.mode="wait",setTimeout(()=>this._winCard(o.stars),900)):o.type==="lost"&&(this.mode="wait",setTimeout(()=>this._loseCard(),600));this.burst.t>0&&(this.burst.t-=t),r&&Math.random()<.3&&this.sound.play("click"),e.dz.speed>6&&(!this._rumble||performance.now()-this._rumble>160)&&(this._rumble=performance.now(),this.sound.play("rumble"));let a=e.dz;if(a.speed>3){let o=this.tracks[this.tracks.length-1];(!o||Math.hypot(o.x-a.x,o.y-a.y)>1.6)&&this.tracks.push({x:a.x-Math.cos(a.a)*2.2,y:a.y-Math.sin(a.a)*2.2,a:a.a,k:0})}for(let o of this.tracks)o.k+=t*.18;this.tracks=this.tracks.filter(o=>o.k<1).slice(-160),e.timeLeft<6&&e.state==="play"&&Math.ceil(e.timeLeft)!==this.lastTick&&(this.lastTick=Math.ceil(e.timeLeft),this.sound.play("tick")),this._hud()}_confetti(t,e,n){for(let i=0;i<6;i++)this.fx.push({k:0,kind:"spark",x:t,y:e,a:Math.random()*bs,c:n})}_draw(t,e){let n=this.gm;this.arena&&(!n&&this._lvSet!=="menu"&&(this.arena.setLevel(null),this._lvSet="menu"),this.arena.update(n,n?n.dz:null,t,e,this.tracks));let i=this.g;i.setTransform(1,0,0,1,0,0),i.clearRect(0,0,this.ov.width,this.ov.height),i.setTransform(this.dpr,0,0,this.dpr,0,0);let r=this.cw/60;for(let a of this.fx)if(a.k+=e*(a.kind==="bump"?4:2.2),a.kind==="bump"&&!a.sent&&(a.sent=!0,this.arena&&this.arena.bump(a.x,a.y)),a.kind==="spark"){let[o,c]=this.P(a.x,a.y),l=a.k*r*6;i.fillStyle=`rgba(255,${200+a.c*10%55},60,${1-a.k})`,i.beginPath(),i.arc(o+Math.cos(a.a)*l,c+Math.sin(a.a)*l-a.k*r*2,Math.max(.5,r*.7*(1-a.k)),0,bs),i.fill()}this.fx=this.fx.filter(a=>a.k<1),i.textAlign="center",i.textBaseline="middle",i.font=`900 ${Math.max(14,r*3.6)}px Tajawal, system-ui, sans-serif`,i.lineWidth=4,i.strokeStyle="#3a2a5a";for(let a of this.texts){a.k+=e*1.1,i.globalAlpha=Math.max(0,1-a.k),i.fillStyle="#6ae84a";let o=a.y-a.k*r*6;i.strokeText(a.text,a.x,o),i.fillText(a.text,a.x,o)}if(i.globalAlpha=1,this.texts=this.texts.filter(a=>a.k<1),this.stick){let a=this.stick;i.strokeStyle="rgba(255,255,255,0.8)",i.lineWidth=3,i.fillStyle="rgba(255,255,255,0.18)",i.beginPath(),i.arc(a.x0,a.y0,this.u*12,0,bs),i.fill(),i.stroke(),i.fillStyle="rgba(255,255,255,0.9)",i.beginPath(),i.arc(a.x,a.y,this.u*4.2,0,bs),i.fill()}}pause(){this.sound.suspend(),this.mode==="play"&&this._pause()}dispose(){cancelAnimationFrame(this._raf),clearInterval(this._pill),clearTimeout(this._st),clearTimeout(this._hintT),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),this.arena&&this.arena.dispose(),this.root.remove()}},_c={start(s,t,e){let n=new Ic(s,t||{},e);return _c.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.MarbleDozer=_c;var LA=_c;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
