(()=>{var Io=["blue","red","yellow","green","purple"];function fl(i){let t=i>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}function _o(i,t=!1){let e={n:i,name:"",time:45,holes:[],clusters:[],walls:[],bumpers:[],belts:[],ramps:[],gates:[],start:{x:30,y:78,a:-Math.PI/2}},n=(o,a,c,l,d=5.2)=>e.holes.push({c:o,x:a,y:c,r:d,target:l}),s=(o,a,c,l)=>e.clusters.push({c:o,x:a,y:c,count:l}),r=(o,a,c,l,d=null)=>e.walls.push({x1:o,y1:a,x2:c,y2:l,move:d});switch(i){case 1:e.name="firstPush",e.time=50,n(0,40,8,30),s(0,27,50,30);break;case 2:e.name="twoColors",e.time=70,n(0,18,8,30),n(1,44,9,30),s(0,17,55,30),s(1,43,52,30),r(30,6,30,40);break;case 3:e.name="doubleUp",e.time=70,n(2,16,8,36),n(0,44,8,36),s(2,17,66,18),s(0,43,66,18),e.gates.push({id:1,x1:8,y1:44,x2:26,y2:44,mul:2},{id:2,x1:34,y1:44,x2:52,y2:44,mul:2}),r(30,40,30,56);break;case 4:e.name="movingWalls",e.time=75,n(0,14,8,24),n(1,46,8,24),s(0,17,66,24),s(1,43,66,24),r(8,36,24,36,{ax:14,ay:0,per:5,ph:0}),r(36,28,52,28,{ax:-14,ay:0,per:5,ph:1.5});break;case 5:e.name="bumpIt",e.time=75,n(0,30,8,28),n(2,12,9,20),s(0,30,66,28),s(2,46,62,20),e.bumpers.push({x:22,y:38,r:3.2},{x:38,y:38,r:3.2},{x:30,y:26,r:3.2});break;case 6:e.name="beltUp",e.time=80,n(1,44,8,26),n(0,16,8,26),s(1,20,66,26),s(0,42,66,26),e.belts.push({x:6,y:34,w:24,h:6,dx:1,dy:0,speed:9},{x:30,y:24,w:24,h:6,dx:-1,dy:0,speed:9});break;case 7:e.name="rampUp",e.time=80,n(2,46,8,26),n(0,14,8,26),s(2,18,68,26),s(0,42,68,26),e.ramps.push({x:8,y:36,w:14,h:12,dx:0,dy:-1,boost:28},{x:38,y:36,w:14,h:12,dx:0,dy:-1,boost:28}),r(30,34,30,58);break;case 8:e.name="tripleTrouble",e.time=85,n(0,14,8,36),n(1,46,8,36),s(0,17,66,12),s(1,43,66,12),e.gates.push({id:1,x1:6,y1:46,x2:26,y2:46,mul:3},{id:2,x1:34,y1:46,x2:54,y2:46,mul:3}),e.bumpers.push({x:30,y:30,r:3.4}),r(30,40,30,60);break;case 9:e.name="mixMaster",e.time=95,n(0,12,8,24),n(1,30,7,24),n(2,48,8,24),s(0,16,66,24),s(1,30,70,24),s(2,44,66,24),e.bumpers.push({x:20,y:34,r:3},{x:40,y:34,r:3}),r(10,24,22,24,{ax:12,ay:0,per:6,ph:0}),r(38,24,50,24,{ax:-12,ay:0,per:6,ph:2});break;default:e.name="marbleMaster",e.time=100,n(0,12,8,30),n(1,30,7,30),n(2,48,8,30),s(0,16,62,10),s(1,30,70,30),s(2,44,62,10),e.gates.push({id:1,x1:6,y1:52,x2:24,y2:52,mul:3},{id:2,x1:36,y1:52,x2:54,y2:52,mul:3}),e.bumpers.push({x:30,y:36,r:3.2}),e.belts.push({x:6,y:26,w:18,h:5,dx:1,dy:0,speed:8},{x:36,y:26,w:18,h:5,dx:-1,dy:0,speed:8}),e.ramps.push({x:24,y:30,w:12,h:10,dx:0,dy:-1,boost:24});break}for(let o of e.holes){let a=Math.min(...e.holes.filter(d=>d!==o).map(d=>Math.abs(d.x-o.x)),40),c=Math.max(6,Math.min(12,a/2-1.2)),l=d=>Math.max(3,Math.min(57,d));e.walls.push({x1:o.x-(o.r+.6),y1:o.y+.5,x2:l(o.x-(o.r+.6)-c),y2:o.y+c+3,move:null,funnel:!0}),e.walls.push({x1:o.x+(o.r+.6),y1:o.y+.5,x2:l(o.x+(o.r+.6)+c),y2:o.y+c+3,move:null,funnel:!0})}if(e.time=Math.round(e.time*1.25),t){e.time=Math.round(e.time*1.3);for(let o of e.holes)o.target=Math.max(8,Math.round(o.target*.75))}return e}var Pn=(i,t,e)=>Math.max(t,Math.min(e,i)),ts=class{constructor(t,e=1,n=!1){this.n=t,this.easy=n,this.def=_o(t,n),this.r=fl(e*7919+t*104729),this.t=0,this.timeLeft=this.def.time,this.state="play",this.marbles=[],this.counts=this.def.holes.map(()=>0),this.done=this.def.holes.map(()=>!1),this.holes=this.def.holes,this.walls=this.def.walls.map(s=>({...s,ax1:s.x1,ay1:s.y1,ax2:s.x2,ay2:s.y2})),this.dz={x:this.def.start.x,y:this.def.start.y,a:this.def.start.a,vx:0,vy:0,speed:0},this.id=0,this._spawnClusters(),this.total0=this.marbles.length}_spawnClusters(){for(let t of this.def.clusters){let e=Math.ceil(Math.sqrt(t.count)),n=0;for(let s=0;s<e&&n<t.count;s++)for(let r=0;r<e&&n<t.count;r++,n++)this.marbles.push({id:++this.id,c:t.c,x:t.x+(r-(e-1)/2)*1.2*2.02+s%2*1.2*.9,y:t.y+(s-(e-1)/2)*1.2*1.8,vx:0,vy:0,gates:null,py:0})}for(let t of this.marbles)t.py=t.y}_seg(t){if(!t.move)return t;let e=Math.sin((this.t+t.move.ph)/t.move.per*Math.PI*2),n=t.move.ax*e,s=t.move.ay*e;return{x1:t.x1+n,y1:t.y1+s,x2:t.x2+n,y2:t.y2+s,vx:t.move.ax*Math.cos((this.t+t.move.ph)/t.move.per*Math.PI*2)*Math.PI*2/t.move.per,vy:0}}get needed(){return this.holes.map((t,e)=>Math.max(0,t.target-this.counts[e]))}get stars(){let t=this.timeLeft/this.def.time;return t>=.5?3:t>=.25?2:1}get starsLive(){let t=this.timeLeft/this.def.time;return t>=.5?3:t>=.25?2:1}step(t,e={}){let n=[];if(this.state!=="play")return n;let s=Math.max(1,Math.ceil(t/(1/90))),r=t/s;for(let o=0;o<s;o++)this._sub(r,e,n);return this.t+=t,this.timeLeft-=t,this.state==="play"&&(this.counts.every((o,a)=>o>=this.holes[a].target)?(this.state="won",n.push({type:"won",stars:this.stars})):this.timeLeft<=0&&(this.timeLeft=0,this.state="lost",n.push({type:"lost"}))),n}_sub(t,e,n){let s=this.dz,r=e.sx||0,o=e.sy||0,a=Math.min(1,Math.hypot(r,o));if(a>.08){let m=Math.atan2(o,r)-s.a;for(;m>Math.PI;)m-=2*Math.PI;for(;m<-Math.PI;)m+=2*Math.PI;let p=7*t;s.a+=Math.max(-p,Math.min(p,m));let A=Math.max(0,Math.cos(m));s.speed+=(22*a*(.25+.75*A)-s.speed)*Math.min(1,t*8)}else s.speed+=(0-s.speed)*Math.min(1,t*10);s.vx=Math.cos(s.a)*s.speed,s.vy=Math.sin(s.a)*s.speed;let c=s.x,l=s.y;s.x+=s.vx*t,s.y+=s.vy*t,s.x=Pn(s.x,3.4,60-3.4),s.y=Pn(s.y,3.4,90-3.4);let d=this._dzCircles();for(let h of d){for(let m of this.walls){let p=this._seg(m);this._pushCircleFromSeg(s,h,p,1.1)}for(let m of this.def.bumpers){let p=h.x-m.x,A=h.y-m.y,g=Math.hypot(p,A),u=h.r+m.r;g<u&&g>1e-6&&(s.x+=p/g*(u-g),s.y+=A/g*(u-g))}}s.x=Pn(s.x,3.4,60-3.4),s.y=Pn(s.y,3.4,90-3.4),Math.hypot(s.x-c,s.y-l)>1e-6&&(s.vx=(s.x-c)/t,s.vy=(s.y-l)/t);let f=this.marbles;for(let h of f){h.py=h.y,h.px=h.x;for(let A of this.def.belts)if(h.x>A.x&&h.x<A.x+A.w&&h.y>A.y&&h.y<A.y+A.h){h.vx+=A.dx*A.speed*t*4,h.vy+=A.dy*A.speed*t*4;let g=Math.hypot(h.vx,h.vy),u=A.speed*1.4;g>u&&(h.vx*=u/g,h.vy*=u/g)}for(let A of this.def.ramps)h.x>A.x&&h.x<A.x+A.w&&h.y>A.y&&h.y<A.y+A.h&&(h.vx+=A.dx*A.boost*t*3,h.vy+=A.dy*A.boost*t*3);let m=Math.exp(-2.6*t);h.vx*=m,h.vy*=m;let p=Math.hypot(h.vx,h.vy);p>34&&(h.vx*=34/p,h.vy*=34/p),h.x+=h.vx*t,h.y+=h.vy*t}this._bulldozerPush(f,s,n),this._marblesCollide(f);for(let h of f){h.x<1.2&&(h.x=1.2,h.vx=Math.abs(h.vx)*.55),h.x>60-1.2&&(h.x=60-1.2,h.vx=-Math.abs(h.vx)*.55),h.y<1.2&&(h.y=1.2,h.vy=Math.abs(h.vy)*.55),h.y>90-1.2&&(h.y=90-1.2,h.vy=-Math.abs(h.vy)*.55);for(let m of this.walls){let p=this._seg(m);this._marbleVsSeg(h,p)}for(let m of this.def.bumpers){let p=h.x-m.x,A=h.y-m.y,g=Math.hypot(p,A),u=1.2+m.r;if(g<u&&g>1e-6){let _=p/g,M=A/g;h.x=m.x+_*u,h.y=m.y+M*u;let y=h.vx*_+h.vy*M;y<0?(h.vx-=(1+1.25)*y*_,h.vy-=(1+1.25)*y*M,n.push({type:"bump",x:h.x,y:h.y})):(h.vx+=_*6,h.vy+=M*6)}}for(let m=0;m<this.holes.length;m++){let p=this.holes[m],A=h.x-p.x,g=h.y-p.y,u=Math.hypot(A,g);if(h.c===p.c){if(u<p.r*2.8&&u>1e-6){let _=55*(1-u/(p.r*2.8));h.vx-=A/u*_*t,h.vy-=g/u*_*t}if(u<p.r*.85){h.dead=!0,this.counts[m]++,n.push({type:"score",c:h.c,i:m,x:p.x,y:p.y}),this.counts[m]>=p.target&&!this.done[m]&&(this.done[m]=!0,n.push({type:"done",c:h.c,i:m}));break}}else if(u<p.r+1.2*.5&&u>1e-6){let _=A/u,M=g/u;h.x=p.x+_*(p.r+1.2*.5),h.y=p.y+M*(p.r+1.2*.5);let y=h.vx*_+h.vy*M;y<0&&(h.vx-=1.6*y*_,h.vy-=1.6*y*M)}}}for(let h of f)if(!h.dead){for(let m of this.def.gates)if(!(h.gates&&h.gates.has(m.id))&&pl(h.px,h.py,h.x,h.y,m.x1,m.y1,m.x2,m.y2)&&f.length<320){(h.gates=h.gates||new Set).add(m.id);for(let p=1;p<m.mul;p++){let A=this.r()*Math.PI*2;this.marbles.push({id:++this.id,c:h.c,x:h.x+Math.cos(A)*1.2*.7,y:h.y+Math.sin(A)*1.2*.7-.5,vx:h.vx+Math.cos(A)*4,vy:h.vy+Math.sin(A)*4-2,gates:new Set([m.id]),py:h.y,px:h.x})}n.push({type:"gate",x:h.x,y:h.y,mul:m.mul,c:h.c})}}this.marbles=this.marbles.filter(h=>!h.dead)}_dzCircles(){let t=this.dz,e=Math.cos(t.a),n=Math.sin(t.a);return[{x:t.x+e*2.6-n*2.4,y:t.y+n*2.6+e*2.4,r:1.1},{x:t.x+e*2.6+n*2.4,y:t.y+n*2.6-e*2.4,r:1.1},{x:t.x,y:t.y,r:2.2},{x:t.x-e*1.6,y:t.y-n*1.6,r:1.9}]}_pushCircleFromSeg(t,e,n,s){let{px:r,py:o,d:a}=vo(e.x,e.y,n.x1,n.y1,n.x2,n.y2),c=e.r+s;if(a<c&&a>1e-6){let l=(e.x-r)/a,d=(e.y-o)/a;t.x+=l*(c-a),t.y+=d*(c-a),e.x+=l*(c-a),e.y+=d*(c-a)}}_marbleVsSeg(t,e){let{px:n,py:s,d:r}=vo(t.x,t.y,e.x1,e.y1,e.x2,e.y2),o=1.2+.45;if(r<o&&r>1e-6){let a=(t.x-n)/r,c=(t.y-s)/r;t.x=n+a*o,t.y=s+c*o;let l=t.vx-(e.vx||0),d=t.vy-(e.vy||0),f=l*a+d*c;f<0&&(t.vx-=(1+.6)*f*a,t.vy-=(1+.6)*f*c)}}_bulldozerPush(t,e,n){let s=Math.cos(e.a),r=Math.sin(e.a),o=[{fx:2.9,hw:.55,hh:3.6,oy:0},{fx:4.3,hw:1.5,hh:.55,oy:-3.7},{fx:4.3,hw:1.5,hh:.55,oy:3.7},{fx:0,hw:2,hh:1.9,oy:0}];for(let a of t)for(let c of o){let l=a.x-e.x,d=a.y-e.y,f=l*s+d*r-c.fx,h=-l*r+d*s-c.oy,m=Pn(f,-c.hw,c.hw),p=Pn(h,-c.hh,c.hh),A=f-m,g=h-p,u=Math.hypot(A,g);if(u<1.2){let _,M;u<1e-6?(_=f>=0?1:-1,M=0,u=0):(_=A/u,M=g/u);let y=_*s-M*r,U=_*r+M*s,b=1.2-u;a.x+=y*b,a.y+=U*b;let E=a.vx*y+a.vy*U,L=e.vx*y+e.vy*U;if(E<L){let I=L-E;a.vx+=y*I,a.vy+=U*I}e.speed>4&&n.push({type:"push"})}}}_marblesCollide(t){let n=new Map;for(let s=0;s<t.length;s++){let r=`${Math.floor(t[s].x/2.4)},${Math.floor(t[s].y/2.4)}`;(n.get(r)||n.set(r,[]).get(r)).push(s)}for(let s=0;s<t.length;s++){let r=t[s],o=Math.floor(r.x/2.4),a=Math.floor(r.y/2.4);for(let c=-1;c<=1;c++)for(let l=-1;l<=1;l++){let d=n.get(`${o+c},${a+l}`);if(d)for(let f of d){if(f<=s)continue;let h=t[f],m=h.x-r.x,p=h.y-r.y,A=m*m+p*p,g=1.2*2;if(A<g*g&&A>1e-8){let u=Math.sqrt(A),_=m/u,M=p/u,y=(g-u)/2;r.x-=_*y,r.y-=M*y,h.x+=_*y,h.y+=M*y;let U=(h.vx-r.vx)*_+(h.vy-r.vy)*M;if(U<0){let b=-1*U/2;r.vx-=b*_,r.vy-=b*M,h.vx+=b*_,h.vy+=b*M}}}}}}};function vo(i,t,e,n,s,r){let o=s-e,a=r-n,c=o*o+a*a,l=c?Pn(((i-e)*o+(t-n)*a)/c,0,1):0,d=e+o*l,f=n+a*l;return{px:d,py:f,d:Math.hypot(i-d,t-f)}}function pl(i,t,e,n,s,r,o,a){let c=e-i,l=n-t,d=o-s,f=a-r,h=c*f-l*d;if(Math.abs(h)<1e-9)return!1;let m=((s-i)*f-(r-t)*d)/h,p=((s-i)*l-(r-t)*c)/h;return m>=0&&m<=1&&p>=0&&p<=1}function Mo(i){let t=i&&typeof i=="object"?i:{},e={};for(let n=1;n<=10;n++){let s=t.stars&&Number(t.stars[n]);s>=1&&s<=3&&(e[n]=Math.floor(s))}return{unlocked:Math.max(1,Math.min(10,Math.floor(Number(t.unlocked))||1)),stars:e,muted:!!t.muted}}function So(i,t,e={}){let n=i.prototype.play,s=i.prototype.unlock;function r(o){if(!(o._smp||!o.ctx)){o._smp={};for(let[a,c]of Object.entries(t))try{let l=atob(c.split(",")[1]),d=new Uint8Array(l.length);for(let h=0;h<l.length;h++)d[h]=l.charCodeAt(h);let f=o.ctx.decodeAudioData(d.buffer,h=>{o._smp[a]=h},()=>{});f&&f.catch&&f.catch(()=>{})}catch{}}}s&&(i.prototype.unlock=function(...o){let a=s.apply(this,o);return r(this),a}),i.prototype.play=function(o,a){let c=this.ctx;if(c&&c.state==="running"&&!this.muted&&this.on!==!1){r(this);let l=this._smp&&this._smp[o];if(l){let d=c.createBufferSource(),f=c.createGain();d.buffer=l,f.gain.value=e[o]||.8,d.connect(f),f.connect(this.sfx||this.master||c.destination),d.start(c.currentTime+.005);return}}return n.call(this,o,a)}}function bo(i,{gain:t=.5,file:e="music.mp3"}={}){let n=i.prototype.unlock,s=i.prototype.setTune;function r(o){if(o._song||!o.ctx)return;o._song="loading";let a;try{a=new URL(e,document.baseURI).href}catch{return}let c=o.ctx;fetch(a).then(l=>l.ok?l.arrayBuffer():Promise.reject()).then(l=>c.decodeAudioData(l)).then(l=>{if(o.ctx!==c)return;let d=c.createBufferSource(),f=c.createGain();d.buffer=l,d.loop=!0,f.gain.value=t,d.connect(f),f.connect(o.master||c.destination),d.start(),o._song=d,o.music&&o.music.gain&&(o.music.gain.value=0),s&&s.call(o,null)}).catch(()=>{o._song=null})}i.prototype.unlock=function(...o){let a=n?n.apply(this,o):void 0;return r(this),a},s&&(i.prototype.setTune=function(o){if(!this._song)return s.call(this,o)})}var Eo={bump:"data:audio/mpeg;base64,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",score:"data:audio/mpeg;base64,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gkaouWXZtXwaZ7IUiIO1AAaFj7YmqeO1a9spvUUoqQUVSN1RZ0yg7XaV/TT/+zjEVQMIdNUmRJxpQSMaY0CTDHj9FVTyoRd/e3vKvWPI3jHKgez33IQzdX7QM1NDkFUuUzlbE1vqcgoHgEHsEIomqRGKonvBkNYRnBZ7xjGAhtFnq5Gy9LcjbOKeiIbJxVdWrjbmrNtYxzkuf3FodsamdfQ+tQABhlbYQ+ntjvOBOMafaIL941lpTCPKqFvGtNi/BB9wU0g6oraaLmaj5u2vMRkFavqyTMopcfS8KTIWXLfq1Q/QgcqtGjvnvzqjkibLkyBABEOMO5YF67hyzkCmvvyI0rL/+zjEcAOIQK8YRgxNAPIIosSRgdKRy5d4sn/06/0f7NC69X035X3/Np/7Xk1/TpanbV6s1d39qcZQl3RM7RrVIBAagccKACaBIF2okuVbZ+TUujLp2toTbd9GVU7b0Zrq2nbTl9JO343/6/LZ9/l7H0dt/+jfRtmr294N8f7eWWcAYhNppbxFBmephSJ8JS8dM2kF3YrTv1FIj6DRWKicVhEmggBkjNsbZK7UyJA+AtcRUsDKjkTyI+sDhAfQgbH2dhKBWlGJ4xNFGYdCxBREhSKqg2hjizH/+zjEkgAJwNMSR6BNAPUqo1zAiai1JXZeR2pmnTbWhEZWWx87tavSGTX/QyjJ91KU5/rPufqX+1Fj5blzzlJy///9/xqdy3P/f/XlBaoxQsx1dapMyOVPO4b36/2VlgAACKrzDHor2eCKNazlqqlDL+TYmAxMYLlREwDqi7Eacm0yMHYFzYpcO4IQmJieMhyB0ls6VCuGrTIcQsQYlEiSTRRUkLGOoeBwF8+LgMQ1AF2FmSeD3Q1eJGLMSWhSOoouRc31IJugPgWSKCPERHoihFRyiNS1fU3/+zjErYAIIXMYdIEAClSyoccwkAD2/IqXjxkszTQTTQmv///T/6kkVIm5cOJh8FPsWAJAgIMAoCArGY1P2Y+rqpRm//Zur1VLjNsx6qXVUtmPjN1V4qlsx1T1X+Ns3VKNs3VLn//+zVVWMvszdXq/////+f/+pcY/ZmqiVhGhQViLxBfhVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEo4AUFW8/uPiAAU4sm2eGMAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",rumble:"data:audio/mpeg;base64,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I2Viza/+IBwjowfD5yWfmucAWmc31+vOc85w43LKUHRpahHbbo7W0kSx5If/+zjEBQAK3O9VvDOAEVIXa7Qlpi7A8INyqqp1ogmDZwksD0jtVVmGCs8sXHihhpIAoHpaqPRiRecd/7ZpqoyTt5zjY56HelOt0O7jweK3rsCaxj0W3iUXF5UtUbUnUgSu0CCjYaWtNIADm6YZaG/N72D+ecQY6L+VFuFWJDaB460eitsXTv/4VQtZ0xMT/3nciFImIiqkotXaBhpUNubI5C+RJeCho0a/GCR/c9wjCBc+CwsBA/UAAAAQcIACmed//5NAIwfVFkc75X/2Tl4SRUST70///wr/+zjEEIIKhWkxgJhRiRiVI8hijaABEkvstX9d8ehSaNCQoklT5X2tz/1/6bvoZTXmf5fqYyPQ2tDGVv3o9S5QFhRQYxvDPwazICckcATmQHNRJNsnE3LS6AY7nW3iyS9QIyBYkhYgUhqpGKFAT1CYzvEbWBjMMRhmmVCWDvnFfbcpjiLm7ez32NUsMJ9blXCZ6JMVUGAiXiIDaaE9jUWoxT+rmtV1WAamwuox7KWrZ+cnv+zkZGxQmI2YiMf/Mr8PNvg7+XBLQFqYw6VJziyvuaK0J6lirRH/+zjEJIMJ+NkUB6RjwQSXo0zAiegCohU192mwFEluB+60Cr3nS3OX2ta+e2PPCpLgyeefPrJMzOZa96q2Dev7m04Omi/TRqSKhNKiThbvXazO3XIcSsU4WMpkJhIRS8pGYigxl6r2aKyLBnViaDYbn3HqlFNW/05O2vTK2IccdUJYdUz0CG3Xju7VzSBovXdfYLGGHFG9hRwuMQ6pt9q1kwAKRG0w3JlNEEuox9QjfSnOHkBNaQk1kFnOnGIc/YjE0H2VUZGIvZr2RbO2+j5+MvoLss1ODbn/+zjEPYMIgNMWR4inwR4aYoqWIACnUdTM8245prcJj5KKFc5iWgABBBCLKRAAAE8eST9WIEQnOQoMyRbU3LSUXTskUB5pKoIY2EiOwk/LliUTYepWRgmonhr9SjA0MzhcHuXyMMpZFD8OMLyJ0qitklLdDQZ+NhRROmJiXFmhLq/6ambf7uXjqSLqc8ZJul//3UyGv/1Gx11eFkv8kSJGAYBYcAgpLmkSNkQCRyiSVMSJJOajPeZn1Vf1W/zn/mZlqJZRKteZlzSM+qqmJErIgFFiU5BX//j/+zjEWQAOvWcvOLaACUQW2UOMYAEv9NhDYrwUVkdwb/f6C8OhBXguIrlMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",gate:"data:audio/mpeg;base64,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",awesome:"data:audio/mpeg;base64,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GHziTJH9GMKqUjtEHR7yrY7v1Z7VUrSaGR0i+fNQim24iQruaQhdSM5xwtb/+zjE3IMKAMEcLSRkwSKWY8mUjFDbHBvzgAfGOVUqj1nHIFy5E9YZ0/crfNb2aIkSIOiiGgsWuo86ruWgzjXrWjbsytUa9Uct1iVHdGG2j8tFBnUj5222mZQ1NQtKnmDwWDN3MM44Us6hH0WaMqdRiMYqq8ZCZTVkxTPUiqWlaMFDcrwEpM0kdJ+ZGN6c95S6QhCEBgyZJuiA2sq2NGT1dQLeIVdhhuzZksdcGR1V0IEeGnoZcYQ+51IICuNiuZlAQ8jeVnT5i4Sa18q/31nqL5u6lLnqk73/+zjE8YIKnK8cx4zJwbOu4tjBmak+OVlvgd9Rmu1hGw/t11x429bxWkAGmevaHkLh3Ao/keS3JF+qJTUxGYp+EfgGNANrL+PT3ZsnC2/CzetDhr9R9bgpPc+UtZgBgQK2iOkaQAOZ83ygcqMFjBwwuCZBE6YsRl0CB0RpDAqtyzUDk+W2byfG6cxbU9Fa15eSbp7WRhL8bqJUydQ5WsT2E1t6QQ9DEWeh7n8jRik2IYJcNwS46Cbl4MlMHmeCDQw0zaR0jOgUcqXbpGg0FSyMyTEpocCAdDj/+zjE8gIMRXMSx4ytiY2vIgmCjjgrEhOUKoiYyJjLZQbGBGNkCN2/WTRMSkxKiVg0yy9lpzUaXXURoF0k1kKFEzqi6iay0dzauTLLTLTO/7rDbCNial3X9XUZbCcJpKpWsBPCnkEJeXg1iWkqM1TkiZYZKEZQuXQPZayyGUpGsnLKRrZUMmChgVFRGGaBVn+AgWFQTMgIXFRVPqF2Uq8XZMhIV3N0izOL1UxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE8IINVVcIDCUHSPmV5JhgibxVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE/YNYNY0UTL0viR4OIQD0jRhVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",win:"data:audio/mpeg;base64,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18Xn1nGL6qzJgtzCrZsYvQsSGnNHrhhxTWLP1Im4GdWgff+Kw3LqqzDAgnclTlZl24NW4X/tjdLtyfiy6Q//oAIIEa1VkolFoFAtFt1ttsj/+zjEBYALmY1duFKAGZgtajcMgALcQAZiMAh94z1r7J/ev/k9voiHdUIiS7u09VOxz3DhxE2dmORKoQ5sk0TBTFD45gIQ6V2TsPSkkqFuJChUUXZ/YXF/z0f/VKKEQ8Yzup/01E5dtyOCQASUCyuRJlIkgDKmIwsiHOnpm/35Hf/61zGuKL//6jLwaiyNwzT6Wr0zCyigj3LUHosUXVIjRuoxqWZzYm/i+Giu//+pRb/8QRE+Cmv/yDyvf//uMVr5AaBgf1//7/1WV+q1AC3IgDUGEGyj7Er/+zjEBYIJ+S8k3DEACTsO4sSTDHCc+3XQravXzaK5cz1MzSs2BH0fMZzSsVqsXRVKz9DGd1NfXT8pbylq7sWpDtCsVpWMZ0LKFCgIDFCuBv6am+FvytmUXlQCJYkIOiPBEe9hoHE7OA9Y05sOSX5Uctgqrzpndzh7CuBcJsJIEYRVLrxomUHWAst5uWPZI+Ljq3NOvULmLai7iC0cc14sWlgqAYrTWhaVAUWHKsAUdxMUXnXpgM4HPSfRi0Li5Qf4f94cjVZqC3qisu/xligpaWUdmFoYXXL/+zjEF4MI9LcWRgypwQmaokj2FFiQzokixVRBhM0Pb006opayoMFbum1Z0i9oAEweNbibv7oy7GHphVq9cy0cdQ1I/d8F0eg7GNvoX+9WNFtGem4voZY/ju6xeO4utk9O/K5oB9idy9ZGbPSCjuPrAQrHHcpStURrXQ1fo3nTd6z+j+KDLtzUV6dOL04nQ9fNe2I0O8/EaPty6ahNOv1Xb319bpVsi3al/e5jLsm45Bl0+XoeWUuSDsSJQUiIGeFXW6RP9Jke7CiAAYs0kJ6ZoDc3MOyCMIv/+zjENAMI4VUSR6RDwUgjIoKeMAAnxv6zikSmW4ViZOsUBzw88zzhR92Twvz4jvf6l/fdi/po8iiyg1ytiAITyB+9+EXIAAAAFHbHWgwAozRsKks+/Eo75IP3jc+bSepEC6KxH5IP3YCi4LoBW+0RBIcekqCyKB7CS/8xqnuhgXQkiIBdHhOIoR/p8kPPJz7KeNQuRqKxEXHoxC9Ka+vz3tdT3PRmnFXNKGkROPjx6bqvT/q77K72f5KiEy5EaVKgAgFwCgEQgYCG/C8K+KaKt0FbFf03F3z/+zjESQAPTY8rOJUACT6A4HOGMAHeC/COyG4grYKaFDIQV0FOimwgng3/hfF///IKyG/FNxNyCmAo6KLxBfy///8v6K6C+FHQjugvikxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="};var gl="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",ue=null,es=!1;function To(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function ir(){To(),es=!0;try{if(ue||(ue=document.createElement("audio"),ue.src=gl,ue.loop=!0,ue.preload="auto",ue.setAttribute("playsinline",""),ue.setAttribute("webkit-playsinline",""),ue.setAttribute("x-webkit-airplay","deny"),ue.volume=.01,ue.addEventListener("pause",()=>{es&&!document.hidden&&setTimeout(()=>es&&ue.paused&&ue.play().catch(()=>{}),300)})),ue.paused){let i=ue.play();i&&i.catch&&i.catch(()=>{})}}catch{}}function wo(){es=!1;try{ue&&!ue.paused&&ue.pause()}catch{}}function Vo(i,t){To();try{i.addEventListener("statechange",()=>{i.state==="interrupted"&&!t()&&!document.hidden&&i.resume().catch(()=>{})})}catch{}}var Se=i=>440*Math.pow(2,(i-69)/12),ml=[[48,[64,67,72]],[45,[64,69,72]],[41,[65,69,72]],[43,[62,67,71]],[48,[64,67,72]],[45,[60,64,69]],[41,[65,69,72]],[43,[62,67,71]]],Al=[[0,0,84],[0,2,79],[0,4,84],[0,6,88],[1,0,86],[1,2,84],[1,4,81],[1,6,84],[2,0,84],[2,2,81],[2,4,77],[2,6,81],[3,0,83],[3,3,79],[3,6,74],[4,0,84],[4,2,79],[4,4,84],[4,6,91],[5,0,88],[5,2,84],[5,4,81],[5,6,79],[6,0,81],[6,2,84],[6,4,86],[6,6,84],[7,0,83],[7,4,79]],ei=class{constructor(){this.ctx=null,this.muted=!1,this.mode="off",this.plucks=new Map}unlock(){if(ir(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;Vo(this.ctx,()=>!!(this.held||this._held)),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination),this.music=e.createGain(),this.music.gain.value=.4,this.music.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master);let s=e.createDelay(.8);s.delayTime.value=.36;let r=e.createGain();r.gain.value=.22;let o=e.createGain();o.gain.value=.18,this.music.connect(s),s.connect(r).connect(s),s.connect(o).connect(this.master);let a=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate),c=a.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1;this.noiseBuf=a,this._timer=setInterval(()=>this._schedule(),30),this.mode!=="off"&&this.setMode(this.mode,!0)}this.ctx.state!=="running"&&!this.held&&(this._silentTick(),this._mediaKick(),this.ctx.resume())}get on(){return!!this.ctx&&this.ctx.state==="running"}_silentTick(){try{let t=this.ctx,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,t.sampleRate),e.connect(t.destination),e.start(0)}catch{}}_mediaKick(){if(!this._kicked)try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01;let e=t.play();e&&e.then&&e.then(()=>{this._kicked=!0}).catch(()=>{})}catch{}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){wo(),this.held=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){ir(),this.held=!1,this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}setMode(t,e){this.mode===t&&!e||(this.mode=t,this.ctx&&(this.tempo=t==="play"?116:100,this.step=0,this.nextTime=this.ctx.currentTime+.12))}dispose(){clearInterval(this._timer),this.ctx&&this.ctx.close(),this.ctx=null}_tone(t,e,n,s,r,o=this.sfx,a=.005){let c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,n);let d=c.createGain();return d.gain.setValueAtTime(1e-4,n),d.gain.exponentialRampToValueAtTime(r,n+a),d.gain.exponentialRampToValueAtTime(1e-4,n+s),l.connect(d).connect(o),l.start(n),l.stop(n+s+.05),l}_noise(t,e,n,s,r,o=1,a=this.sfx,c){let l=this.ctx,d=l.createBufferSource();d.buffer=this.noiseBuf;let f=l.createBiquadFilter();f.type=s,f.frequency.setValueAtTime(r,t),c&&f.frequency.exponentialRampToValueAtTime(c,t+e),f.Q.value=o;let h=l.createGain();h.gain.setValueAtTime(1e-4,t),h.gain.exponentialRampToValueAtTime(n,t+Math.min(.02,e/4)),h.gain.exponentialRampToValueAtTime(1e-4,t+e),d.connect(f).connect(h).connect(a),d.start(t,Math.random()*.5),d.stop(t+e+.05)}_slide(t,e,n,s,r,o,a=this.sfx){let c=this.ctx,l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(n,s+r);let d=c.createGain();d.gain.setValueAtTime(1e-4,s),d.gain.exponentialRampToValueAtTime(o,s+.02),d.gain.exponentialRampToValueAtTime(1e-4,s+r),l.connect(d).connect(a),l.start(s),l.stop(s+r+.05)}mar(t,e,n,s=this.music){let r=Se(t);this._tone("sine",r,e,.35,n,s,.003),this._tone("sine",r*4,e,.05,n*.3,s,.002)}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||this.mode==="off")return;let e=t.currentTime+.2,n=60/this.tempo/2,s=this.mode==="play";for(;this.nextTime<e;){let r=this.nextTime,o=this.step%64,a=Math.floor(o/8),c=o%8,[l,d]=ml[a];c%4===0&&this._tone("triangle",Se(l-12),r,n*2.4,.15,this.music,.006),c%4===2&&d.forEach(f=>this._tone("sine",Se(f),r,.14,.026,this.music,.003)),s&&c%2===1&&this._noise(r,.025,.012,"highpass",7e3,1,this.music);for(let[f,h,m]of Al)f===a&&h===c&&(this._tone("sine",Se(m),r,.32,s?.07:.055,this.music,.002),this._tone("sine",Se(m)*4,r,.05,.016,this.music,.002));this.step++,this.nextTime+=n}}play(t,e){if(typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t),!this.on)return;let n=this.ctx.currentTime+.005;switch(t){case"tap":this._tone("sine",880,n,.06,.05);break;case"no":this._tone("square",220,n,.1,.03);break;case"rumble":this._noise(n,.12,.035,"lowpass",220,1);break;case"click":this._tone("sine",1500+Math.random()*700,n,.025,.02);break;case"bump":this._slide("sine",220,520,n,.14,.09),this._tone("triangle",880,n+.05,.15,.04);break;case"score":{let s=79+Math.min(e||0,12);this._tone("sine",Se(s),n,.14,.06),this._tone("sine",Se(s+12),n+.04,.2,.04);break}case"gate":[76,83,88].forEach((s,r)=>this._tone("triangle",Se(s),n+r*.05,.25,.05)),this._noise(n,.2,.03,"highpass",5e3,1);break;case"done":[72,76,79,84].forEach((s,r)=>this._tone("triangle",Se(s),n+r*.07,.35,.07));break;case"awesome":[84,88,91,96].forEach((s,r)=>this._tone("sine",Se(s),n+r*.05,.3,.06));break;case"tick":this._tone("square",1200,n,.03,.025);break;case"win":[[72,0],[76,.12],[79,.24],[84,.36],[79,.55],[84,.68],[88,.85],[91,1.05]].forEach(([s,r])=>{this._tone("triangle",Se(s),n+r,.5,.08),this._tone("sine",Se(s)*2,n+r,.2,.03)});for(let s=0;s<8;s++)this._noise(n+.2+s*.07,.05,.025,"highpass",7500,1);break;case"lose":[[67,0],[64,.25],[60,.5]].forEach(([s,r])=>this._tone("triangle",Se(s),n+r,.45,.06));break;default:}}};So(ei,Eo);bo(ei);var ja="170";var xl=0,Ro=1,Cl=2;var Uc=1,yl=2,an=3,bn=0,Ie=1,cn=2,Mn=0,Ai=1,Po=2,Uo=3,Lo=4,vl=5,zn=100,Il=101,_l=102,Ml=103,Sl=104,bl=200,El=201,Tl=202,wl=203,Dr=204,Nr=205,Vl=206,Rl=207,Pl=208,Ul=209,Ll=210,Dl=211,Nl=212,Fl=213,Ol=214,Fr=0,Or=1,Br=2,vi=3,zr=4,kr=5,Gr=6,Hr=7,Lc=0,Bl=1,zl=2,Sn=0,kl=1,Gl=2,Hl=3,Wl=4,ql=5,Xl=6,Yl=7;var Dc=300,Ii=301,_i=302,Wr=303,qr=304,Ks=306,Xr=1e3,Hn=1001,Yr=1002,He=1003,Zl=1004;var ns=1005;var Ye=1006,sr=1007;var Wn=1008;var fn=1009,Nc=1010,Fc=1011,ki=1012,Ja=1013,qn=1014,ln=1015,qi=1016,$a=1017,to=1018,Mi=1020,Oc=35902,Bc=1021,zc=1022,Ge=1023,kc=1024,Gc=1025,xi=1026,Si=1027,Hc=1028,eo=1029,Wc=1030,no=1031;var io=1033,Ms=33776,Ss=33777,bs=33778,Es=33779,Zr=35840,Kr=35841,Qr=35842,jr=35843,Jr=36196,$r=37492,ta=37496,ea=37808,na=37809,ia=37810,sa=37811,ra=37812,aa=37813,oa=37814,ca=37815,la=37816,ha=37817,ua=37818,da=37819,fa=37820,pa=37821,Ts=36492,ga=36494,ma=36495,qc=36283,Aa=36284,xa=36285,Ca=36286;var ws=2300,ya=2301,rr=2302,Do=2400,No=2401,Fo=2402;var Kl=3200,Ql=3201;var Xc=0,jl=1,_n="",Pe="srgb",wi="srgb-linear",Qs="linear",Zt="srgb";var ni=7680;var Oo=519,Jl=512,$l=513,th=514,Yc=515,eh=516,nh=517,ih=518,sh=519,Bo=35044;var zo="300 es",hn=2e3,Vs=2001,En=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,o=s.length;r<o;r++)s[r].call(this,t);t.target=null}}},fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var ar=Math.PI/180,va=180/Math.PI;function Xi(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(fe[i&255]+fe[i>>8&255]+fe[i>>16&255]+fe[i>>24&255]+"-"+fe[t&255]+fe[t>>8&255]+"-"+fe[t>>16&15|64]+fe[t>>24&255]+"-"+fe[e&63|128]+fe[e>>8&255]+"-"+fe[e>>16&255]+fe[e>>24&255]+fe[n&255]+fe[n>>8&255]+fe[n>>16&255]+fe[n>>24&255]).toLowerCase()}function ve(i,t,e){return Math.max(t,Math.min(e,i))}function rh(i,t){return(i%t+t)%t}function or(i,t,e){return(1-e)*i+e*t}function Ui(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function ye(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,o=this.y-t.y;return this.x=r*n-o*s+t.x,this.y=r*s+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Vt=class i{constructor(t,e,n,s,r,o,a,c,l){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l)}set(t,e,n,s,r,o,a,c,l){let d=this.elements;return d[0]=t,d[1]=s,d[2]=a,d[3]=e,d[4]=r,d[5]=c,d[6]=n,d[7]=o,d[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[3],c=n[6],l=n[1],d=n[4],f=n[7],h=n[2],m=n[5],p=n[8],A=s[0],g=s[3],u=s[6],_=s[1],M=s[4],y=s[7],U=s[2],b=s[5],E=s[8];return r[0]=o*A+a*_+c*U,r[3]=o*g+a*M+c*b,r[6]=o*u+a*y+c*E,r[1]=l*A+d*_+f*U,r[4]=l*g+d*M+f*b,r[7]=l*u+d*y+f*E,r[2]=h*A+m*_+p*U,r[5]=h*g+m*M+p*b,r[8]=h*u+m*y+p*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8];return e*o*d-e*a*l-n*r*d+n*a*c+s*r*l-s*o*c}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=d*o-a*l,h=a*c-d*r,m=l*r-o*c,p=e*f+n*h+s*m;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/p;return t[0]=f*A,t[1]=(s*l-d*n)*A,t[2]=(a*n-s*o)*A,t[3]=h*A,t[4]=(d*e-s*c)*A,t[5]=(s*r-a*e)*A,t[6]=m*A,t[7]=(n*c-l*e)*A,t[8]=(o*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,o,a){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*o+l*a)+o+t,-s*l,s*c,-s*(-l*o+c*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(cr.makeScale(t,e)),this}rotate(t){return this.premultiply(cr.makeRotation(-t)),this}translate(t,e){return this.premultiply(cr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},cr=new Vt;function Zc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Rs(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function ah(){let i=Rs("canvas");return i.style.display="block",i}var ko={};function Oi(i){i in ko||(ko[i]=!0,console.warn(i))}function oh(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function ch(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function lh(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var kt={enabled:!0,workingColorSpace:wi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Zt&&(i.r=dn(i.r),i.g=dn(i.g),i.b=dn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Zt&&(i.r=Ci(i.r),i.g=Ci(i.g),i.b=Ci(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===_n?Qs:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function dn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ci(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Go=[.64,.33,.3,.6,.15,.06],Ho=[.2126,.7152,.0722],Wo=[.3127,.329],qo=new Vt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Xo=new Vt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);kt.define({[wi]:{primaries:Go,whitePoint:Wo,transfer:Qs,toXYZ:qo,fromXYZ:Xo,luminanceCoefficients:Ho,workingColorSpaceConfig:{unpackColorSpace:Pe},outputColorSpaceConfig:{drawingBufferColorSpace:Pe}},[Pe]:{primaries:Go,whitePoint:Wo,transfer:Zt,toXYZ:qo,fromXYZ:Xo,luminanceCoefficients:Ho,outputColorSpaceConfig:{drawingBufferColorSpace:Pe}}});var ii,Ia=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ii===void 0&&(ii=Rs("canvas")),ii.width=t.width,ii.height=t.height;let n=ii.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=ii}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Rs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let o=0;o<r.length;o++)r[o]=dn(r[o]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(dn(e[n]/255)*255):e[n]=dn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},hh=0,Ps=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hh++}),this.uuid=Xi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let o=0,a=s.length;o<a;o++)s[o].isDataTexture?r.push(lr(s[o].image)):r.push(lr(s[o]))}else r=lr(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function lr(i){return typeof HTMLImageElement!="undefined"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&i instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&i instanceof ImageBitmap?Ia.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var uh=0,De=class i extends En{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Hn,s=Hn,r=Ye,o=Wn,a=Ge,c=fn,l=i.DEFAULT_ANISOTROPY,d=_n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uh++}),this.uuid=Xi(),this.name="",this.source=new Ps(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=o,this.anisotropy=l,this.format=a,this.internalFormat=null,this.type=c,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Vt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=d,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Dc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Xr:t.x=t.x-Math.floor(t.x);break;case Hn:t.x=t.x<0?0:1;break;case Yr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Xr:t.y=t.y-Math.floor(t.y);break;case Hn:t.y=t.y<0?0:1;break;case Yr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};De.DEFAULT_IMAGE=null;De.DEFAULT_MAPPING=Dc;De.DEFAULT_ANISOTROPY=1;var se=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*s+o[12]*r,this.y=o[1]*e+o[5]*n+o[9]*s+o[13]*r,this.z=o[2]*e+o[6]*n+o[10]*s+o[14]*r,this.w=o[3]*e+o[7]*n+o[11]*s+o[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,c=t.elements,l=c[0],d=c[4],f=c[8],h=c[1],m=c[5],p=c[9],A=c[2],g=c[6],u=c[10];if(Math.abs(d-h)<.01&&Math.abs(f-A)<.01&&Math.abs(p-g)<.01){if(Math.abs(d+h)<.1&&Math.abs(f+A)<.1&&Math.abs(p+g)<.1&&Math.abs(l+m+u-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(l+1)/2,y=(m+1)/2,U=(u+1)/2,b=(d+h)/4,E=(f+A)/4,L=(p+g)/4;return M>y&&M>U?M<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(M),s=b/n,r=E/n):y>U?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=b/s,r=L/s):U<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),n=E/r,s=L/r),this.set(n,s,r,e),this}let _=Math.sqrt((g-p)*(g-p)+(f-A)*(f-A)+(h-d)*(h-d));return Math.abs(_)<.001&&(_=1),this.x=(g-p)/_,this.y=(f-A)/_,this.z=(h-d)/_,this.w=Math.acos((l+m+u-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},_a=class extends En{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new se(0,0,t,e),this.scissorTest=!1,this.viewport=new se(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new De(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=r.clone(),this.textures[a].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ps(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},pn=class extends _a{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Us=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ma=class extends De{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=He,this.minFilter=He,this.wrapR=Hn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Tn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,o,a){let c=n[s+0],l=n[s+1],d=n[s+2],f=n[s+3],h=r[o+0],m=r[o+1],p=r[o+2],A=r[o+3];if(a===0){t[e+0]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f;return}if(a===1){t[e+0]=h,t[e+1]=m,t[e+2]=p,t[e+3]=A;return}if(f!==A||c!==h||l!==m||d!==p){let g=1-a,u=c*h+l*m+d*p+f*A,_=u>=0?1:-1,M=1-u*u;if(M>Number.EPSILON){let U=Math.sqrt(M),b=Math.atan2(U,u*_);g=Math.sin(g*b)/U,a=Math.sin(a*b)/U}let y=a*_;if(c=c*g+h*y,l=l*g+m*y,d=d*g+p*y,f=f*g+A*y,g===1-a){let U=1/Math.sqrt(c*c+l*l+d*d+f*f);c*=U,l*=U,d*=U,f*=U}}t[e]=c,t[e+1]=l,t[e+2]=d,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,s,r,o){let a=n[s],c=n[s+1],l=n[s+2],d=n[s+3],f=r[o],h=r[o+1],m=r[o+2],p=r[o+3];return t[e]=a*p+d*f+c*m-l*h,t[e+1]=c*p+d*h+l*f-a*m,t[e+2]=l*p+d*m+a*h-c*f,t[e+3]=d*p-a*f-c*h-l*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,o=t._order,a=Math.cos,c=Math.sin,l=a(n/2),d=a(s/2),f=a(r/2),h=c(n/2),m=c(s/2),p=c(r/2);switch(o){case"XYZ":this._x=h*d*f+l*m*p,this._y=l*m*f-h*d*p,this._z=l*d*p+h*m*f,this._w=l*d*f-h*m*p;break;case"YXZ":this._x=h*d*f+l*m*p,this._y=l*m*f-h*d*p,this._z=l*d*p-h*m*f,this._w=l*d*f+h*m*p;break;case"ZXY":this._x=h*d*f-l*m*p,this._y=l*m*f+h*d*p,this._z=l*d*p+h*m*f,this._w=l*d*f-h*m*p;break;case"ZYX":this._x=h*d*f-l*m*p,this._y=l*m*f+h*d*p,this._z=l*d*p-h*m*f,this._w=l*d*f+h*m*p;break;case"YZX":this._x=h*d*f+l*m*p,this._y=l*m*f+h*d*p,this._z=l*d*p-h*m*f,this._w=l*d*f-h*m*p;break;case"XZY":this._x=h*d*f-l*m*p,this._y=l*m*f-h*d*p,this._z=l*d*p+h*m*f,this._w=l*d*f+h*m*p;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],o=e[1],a=e[5],c=e[9],l=e[2],d=e[6],f=e[10],h=n+a+f;if(h>0){let m=.5/Math.sqrt(h+1);this._w=.25/m,this._x=(d-c)*m,this._y=(r-l)*m,this._z=(o-s)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(d-c)/m,this._x=.25*m,this._y=(s+o)/m,this._z=(r+l)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(r-l)/m,this._x=(s+o)/m,this._y=.25*m,this._z=(c+d)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-s)/m,this._x=(r+l)/m,this._y=(c+d)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,o=t._w,a=e._x,c=e._y,l=e._z,d=e._w;return this._x=n*d+o*a+s*l-r*c,this._y=s*d+o*c+r*a-n*l,this._z=r*d+o*l+n*c-s*a,this._w=o*d-n*a-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,o=this._w,a=o*t._w+n*t._x+s*t._y+r*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=s,this._z=r,this;let c=1-a*a;if(c<=Number.EPSILON){let m=1-e;return this._w=m*o+e*this._w,this._x=m*n+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),d=Math.atan2(l,a),f=Math.sin((1-e)*d)/l,h=Math.sin(e*d)/l;return this._w=o*f+this._w*h,this._x=n*f+this._x*h,this._y=s*f+this._y*h,this._z=r*f+this._z*h,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Yo.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Yo.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,o=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*o,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*o,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,o=t.y,a=t.z,c=t.w,l=2*(o*s-a*n),d=2*(a*e-r*s),f=2*(r*n-o*e);return this.x=e+c*l+o*f-a*d,this.y=n+c*d+a*l-r*f,this.z=s+c*f+r*d-o*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,o=e.x,a=e.y,c=e.z;return this.x=s*c-r*a,this.y=r*o-n*c,this.z=n*a-s*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return hr.copy(this).projectOnVector(t),this.sub(hr)}reflect(t){return this.sub(hr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},hr=new O,Yo=new Tn,Xn=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Be.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Be.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Be.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Be):Be.fromBufferAttribute(r,o),Be.applyMatrix4(t.matrixWorld),this.expandByPoint(Be);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),is.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),is.copy(n.boundingBox)),is.applyMatrix4(t.matrixWorld),this.union(is)}let s=t.children;for(let r=0,o=s.length;r<o;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Be),Be.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Li),ss.subVectors(this.max,Li),si.subVectors(t.a,Li),ri.subVectors(t.b,Li),ai.subVectors(t.c,Li),An.subVectors(ri,si),xn.subVectors(ai,ri),Un.subVectors(si,ai);let e=[0,-An.z,An.y,0,-xn.z,xn.y,0,-Un.z,Un.y,An.z,0,-An.x,xn.z,0,-xn.x,Un.z,0,-Un.x,-An.y,An.x,0,-xn.y,xn.x,0,-Un.y,Un.x,0];return!ur(e,si,ri,ai,ss)||(e=[1,0,0,0,1,0,0,0,1],!ur(e,si,ri,ai,ss))?!1:(rs.crossVectors(An,xn),e=[rs.x,rs.y,rs.z],ur(e,si,ri,ai,ss))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Be).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Be).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(tn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),tn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),tn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),tn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),tn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),tn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),tn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),tn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(tn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},tn=[new O,new O,new O,new O,new O,new O,new O,new O],Be=new O,is=new Xn,si=new O,ri=new O,ai=new O,An=new O,xn=new O,Un=new O,Li=new O,ss=new O,rs=new O,Ln=new O;function ur(i,t,e,n,s){for(let r=0,o=i.length-3;r<=o;r+=3){Ln.fromArray(i,r);let a=s.x*Math.abs(Ln.x)+s.y*Math.abs(Ln.y)+s.z*Math.abs(Ln.z),c=t.dot(Ln),l=e.dot(Ln),d=n.dot(Ln);if(Math.max(-Math.max(c,l,d),Math.min(c,l,d))>a)return!1}return!0}var dh=new Xn,Di=new O,dr=new O,Gi=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):dh.setFromPoints(t).getCenter(n);let s=0;for(let r=0,o=t.length;r<o;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Di.subVectors(t,this.center);let e=Di.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Di,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(dr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Di.copy(t.center).add(dr)),this.expandByPoint(Di.copy(t.center).sub(dr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},en=new O,fr=new O,as=new O,Cn=new O,pr=new O,os=new O,gr=new O,Sa=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,en)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=en.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(en.copy(this.origin).addScaledVector(this.direction,e),en.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){fr.copy(t).add(e).multiplyScalar(.5),as.copy(e).sub(t).normalize(),Cn.copy(this.origin).sub(fr);let r=t.distanceTo(e)*.5,o=-this.direction.dot(as),a=Cn.dot(this.direction),c=-Cn.dot(as),l=Cn.lengthSq(),d=Math.abs(1-o*o),f,h,m,p;if(d>0)if(f=o*c-a,h=o*a-c,p=r*d,f>=0)if(h>=-p)if(h<=p){let A=1/d;f*=A,h*=A,m=f*(f+o*h+2*a)+h*(o*f+h+2*c)+l}else h=r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h=-r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;else h<=-p?(f=Math.max(0,-(-o*r+a)),h=f>0?-r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l):h<=p?(f=0,h=Math.min(Math.max(-r,-c),r),m=h*(h+2*c)+l):(f=Math.max(0,-(o*r+a)),h=f>0?r:Math.min(Math.max(-r,-c),r),m=-f*f+h*(h+2*c)+l);else h=o>0?-r:r,f=Math.max(0,-(o*h+a)),m=-f*f+h*(h+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(fr).addScaledVector(as,h),m}intersectSphere(t,e){en.subVectors(t.center,this.origin);let n=en.dot(this.direction),s=en.dot(en)-n*n,r=t.radius*t.radius;if(s>r)return null;let o=Math.sqrt(r-s),a=n-o,c=n+o;return c<0?null:a<0?this.at(c,e):this.at(a,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,o,a,c,l=1/this.direction.x,d=1/this.direction.y,f=1/this.direction.z,h=this.origin;return l>=0?(n=(t.min.x-h.x)*l,s=(t.max.x-h.x)*l):(n=(t.max.x-h.x)*l,s=(t.min.x-h.x)*l),d>=0?(r=(t.min.y-h.y)*d,o=(t.max.y-h.y)*d):(r=(t.max.y-h.y)*d,o=(t.min.y-h.y)*d),n>o||r>s||((r>n||isNaN(n))&&(n=r),(o<s||isNaN(s))&&(s=o),f>=0?(a=(t.min.z-h.z)*f,c=(t.max.z-h.z)*f):(a=(t.max.z-h.z)*f,c=(t.min.z-h.z)*f),n>c||a>s)||((a>n||n!==n)&&(n=a),(c<s||s!==s)&&(s=c),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,en)!==null}intersectTriangle(t,e,n,s,r){pr.subVectors(e,t),os.subVectors(n,t),gr.crossVectors(pr,os);let o=this.direction.dot(gr),a;if(o>0){if(s)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Cn.subVectors(this.origin,t);let c=a*this.direction.dot(os.crossVectors(Cn,os));if(c<0)return null;let l=a*this.direction.dot(pr.cross(Cn));if(l<0||c+l>o)return null;let d=-a*Cn.dot(gr);return d<0?null:this.at(d/o,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ae=class i{constructor(t,e,n,s,r,o,a,c,l,d,f,h,m,p,A,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,o,a,c,l,d,f,h,m,p,A,g)}set(t,e,n,s,r,o,a,c,l,d,f,h,m,p,A,g){let u=this.elements;return u[0]=t,u[4]=e,u[8]=n,u[12]=s,u[1]=r,u[5]=o,u[9]=a,u[13]=c,u[2]=l,u[6]=d,u[10]=f,u[14]=h,u[3]=m,u[7]=p,u[11]=A,u[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/oi.setFromMatrixColumn(t,0).length(),r=1/oi.setFromMatrixColumn(t,1).length(),o=1/oi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,o=Math.cos(n),a=Math.sin(n),c=Math.cos(s),l=Math.sin(s),d=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let h=o*d,m=o*f,p=a*d,A=a*f;e[0]=c*d,e[4]=-c*f,e[8]=l,e[1]=m+p*l,e[5]=h-A*l,e[9]=-a*c,e[2]=A-h*l,e[6]=p+m*l,e[10]=o*c}else if(t.order==="YXZ"){let h=c*d,m=c*f,p=l*d,A=l*f;e[0]=h+A*a,e[4]=p*a-m,e[8]=o*l,e[1]=o*f,e[5]=o*d,e[9]=-a,e[2]=m*a-p,e[6]=A+h*a,e[10]=o*c}else if(t.order==="ZXY"){let h=c*d,m=c*f,p=l*d,A=l*f;e[0]=h-A*a,e[4]=-o*f,e[8]=p+m*a,e[1]=m+p*a,e[5]=o*d,e[9]=A-h*a,e[2]=-o*l,e[6]=a,e[10]=o*c}else if(t.order==="ZYX"){let h=o*d,m=o*f,p=a*d,A=a*f;e[0]=c*d,e[4]=p*l-m,e[8]=h*l+A,e[1]=c*f,e[5]=A*l+h,e[9]=m*l-p,e[2]=-l,e[6]=a*c,e[10]=o*c}else if(t.order==="YZX"){let h=o*c,m=o*l,p=a*c,A=a*l;e[0]=c*d,e[4]=A-h*f,e[8]=p*f+m,e[1]=f,e[5]=o*d,e[9]=-a*d,e[2]=-l*d,e[6]=m*f+p,e[10]=h-A*f}else if(t.order==="XZY"){let h=o*c,m=o*l,p=a*c,A=a*l;e[0]=c*d,e[4]=-f,e[8]=l*d,e[1]=h*f+A,e[5]=o*d,e[9]=m*f-p,e[2]=p*f-m,e[6]=a*d,e[10]=A*f+h}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(fh,t,ph)}lookAt(t,e,n){let s=this.elements;return be.subVectors(t,e),be.lengthSq()===0&&(be.z=1),be.normalize(),yn.crossVectors(n,be),yn.lengthSq()===0&&(Math.abs(n.z)===1?be.x+=1e-4:be.z+=1e-4,be.normalize(),yn.crossVectors(n,be)),yn.normalize(),cs.crossVectors(be,yn),s[0]=yn.x,s[4]=cs.x,s[8]=be.x,s[1]=yn.y,s[5]=cs.y,s[9]=be.y,s[2]=yn.z,s[6]=cs.z,s[10]=be.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,o=n[0],a=n[4],c=n[8],l=n[12],d=n[1],f=n[5],h=n[9],m=n[13],p=n[2],A=n[6],g=n[10],u=n[14],_=n[3],M=n[7],y=n[11],U=n[15],b=s[0],E=s[4],L=s[8],I=s[12],v=s[1],T=s[5],H=s[9],B=s[13],G=s[2],Q=s[6],W=s[10],$=s[14],k=s[3],it=s[7],lt=s[11],yt=s[15];return r[0]=o*b+a*v+c*G+l*k,r[4]=o*E+a*T+c*Q+l*it,r[8]=o*L+a*H+c*W+l*lt,r[12]=o*I+a*B+c*$+l*yt,r[1]=d*b+f*v+h*G+m*k,r[5]=d*E+f*T+h*Q+m*it,r[9]=d*L+f*H+h*W+m*lt,r[13]=d*I+f*B+h*$+m*yt,r[2]=p*b+A*v+g*G+u*k,r[6]=p*E+A*T+g*Q+u*it,r[10]=p*L+A*H+g*W+u*lt,r[14]=p*I+A*B+g*$+u*yt,r[3]=_*b+M*v+y*G+U*k,r[7]=_*E+M*T+y*Q+U*it,r[11]=_*L+M*H+y*W+U*lt,r[15]=_*I+M*B+y*$+U*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],o=t[1],a=t[5],c=t[9],l=t[13],d=t[2],f=t[6],h=t[10],m=t[14],p=t[3],A=t[7],g=t[11],u=t[15];return p*(+r*c*f-s*l*f-r*a*h+n*l*h+s*a*m-n*c*m)+A*(+e*c*m-e*l*h+r*o*h-s*o*m+s*l*d-r*c*d)+g*(+e*l*f-e*a*m-r*o*f+n*o*m+r*a*d-n*l*d)+u*(-s*a*d-e*c*f+e*a*h+s*o*f-n*o*h+n*c*d)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],o=t[4],a=t[5],c=t[6],l=t[7],d=t[8],f=t[9],h=t[10],m=t[11],p=t[12],A=t[13],g=t[14],u=t[15],_=f*g*l-A*h*l+A*c*m-a*g*m-f*c*u+a*h*u,M=p*h*l-d*g*l-p*c*m+o*g*m+d*c*u-o*h*u,y=d*A*l-p*f*l+p*a*m-o*A*m-d*a*u+o*f*u,U=p*f*c-d*A*c-p*a*h+o*A*h+d*a*g-o*f*g,b=e*_+n*M+s*y+r*U;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=_*E,t[1]=(A*h*r-f*g*r-A*s*m+n*g*m+f*s*u-n*h*u)*E,t[2]=(a*g*r-A*c*r+A*s*l-n*g*l-a*s*u+n*c*u)*E,t[3]=(f*c*r-a*h*r-f*s*l+n*h*l+a*s*m-n*c*m)*E,t[4]=M*E,t[5]=(d*g*r-p*h*r+p*s*m-e*g*m-d*s*u+e*h*u)*E,t[6]=(p*c*r-o*g*r-p*s*l+e*g*l+o*s*u-e*c*u)*E,t[7]=(o*h*r-d*c*r+d*s*l-e*h*l-o*s*m+e*c*m)*E,t[8]=y*E,t[9]=(p*f*r-d*A*r-p*n*m+e*A*m+d*n*u-e*f*u)*E,t[10]=(o*A*r-p*a*r+p*n*l-e*A*l-o*n*u+e*a*u)*E,t[11]=(d*a*r-o*f*r-d*n*l+e*f*l+o*n*m-e*a*m)*E,t[12]=U*E,t[13]=(d*A*s-p*f*s+p*n*h-e*A*h-d*n*g+e*f*g)*E,t[14]=(p*a*s-o*A*s-p*n*c+e*A*c+o*n*g-e*a*g)*E,t[15]=(o*f*s-d*a*s+d*n*c-e*f*c-o*n*h+e*a*h)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,o=t.x,a=t.y,c=t.z,l=r*o,d=r*a;return this.set(l*o+n,l*a-s*c,l*c+s*a,0,l*a+s*c,d*a+n,d*c-s*o,0,l*c-s*a,d*c+s*o,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,o){return this.set(1,n,r,0,t,1,o,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,o=e._y,a=e._z,c=e._w,l=r+r,d=o+o,f=a+a,h=r*l,m=r*d,p=r*f,A=o*d,g=o*f,u=a*f,_=c*l,M=c*d,y=c*f,U=n.x,b=n.y,E=n.z;return s[0]=(1-(A+u))*U,s[1]=(m+y)*U,s[2]=(p-M)*U,s[3]=0,s[4]=(m-y)*b,s[5]=(1-(h+u))*b,s[6]=(g+_)*b,s[7]=0,s[8]=(p+M)*E,s[9]=(g-_)*E,s[10]=(1-(h+A))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=oi.set(s[0],s[1],s[2]).length(),o=oi.set(s[4],s[5],s[6]).length(),a=oi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ze.copy(this);let l=1/r,d=1/o,f=1/a;return ze.elements[0]*=l,ze.elements[1]*=l,ze.elements[2]*=l,ze.elements[4]*=d,ze.elements[5]*=d,ze.elements[6]*=d,ze.elements[8]*=f,ze.elements[9]*=f,ze.elements[10]*=f,e.setFromRotationMatrix(ze),n.x=r,n.y=o,n.z=a,this}makePerspective(t,e,n,s,r,o,a=hn){let c=this.elements,l=2*r/(e-t),d=2*r/(n-s),f=(e+t)/(e-t),h=(n+s)/(n-s),m,p;if(a===hn)m=-(o+r)/(o-r),p=-2*o*r/(o-r);else if(a===Vs)m=-o/(o-r),p=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=l,c[4]=0,c[8]=f,c[12]=0,c[1]=0,c[5]=d,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=p,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,s,r,o,a=hn){let c=this.elements,l=1/(e-t),d=1/(n-s),f=1/(o-r),h=(e+t)*l,m=(n+s)*d,p,A;if(a===hn)p=(o+r)*f,A=-2*f;else if(a===Vs)p=r*f,A=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-h,c[1]=0,c[5]=2*d,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=A,c[14]=-p,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},oi=new O,ze=new ae,fh=new O(0,0,0),ph=new O(1,1,1),yn=new O,cs=new O,be=new O,Zo=new ae,Ko=new Tn,Ze=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],o=s[4],a=s[8],c=s[1],l=s[5],d=s[9],f=s[2],h=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-d,m),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(h,l),this._z=0);break;case"YXZ":this._x=Math.asin(-ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(h,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-o,l));break;case"YZX":this._z=Math.asin(ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-d,l),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(h,l),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-d,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Zo.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Zo,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ko.setFromEuler(this),this.setFromQuaternion(Ko,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ze.DEFAULT_ORDER="XYZ";var Ls=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},gh=0,Qo=new O,ci=new Tn,nn=new ae,ls=new O,Ni=new O,mh=new O,Ah=new Tn,jo=new O(1,0,0),Jo=new O(0,1,0),$o=new O(0,0,1),tc={type:"added"},xh={type:"removed"},li={type:"childadded",child:null},mr={type:"childremoved",child:null},xe=class i extends En{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:gh++}),this.uuid=Xi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new O,e=new Ze,n=new Tn,s=new O(1,1,1);function r(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ae},normalMatrix:{value:new Vt}}),this.matrix=new ae,this.matrixWorld=new ae,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ls,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.multiply(ci),this}rotateOnWorldAxis(t,e){return ci.setFromAxisAngle(t,e),this.quaternion.premultiply(ci),this}rotateX(t){return this.rotateOnAxis(jo,t)}rotateY(t){return this.rotateOnAxis(Jo,t)}rotateZ(t){return this.rotateOnAxis($o,t)}translateOnAxis(t,e){return Qo.copy(t).applyQuaternion(this.quaternion),this.position.add(Qo.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jo,t)}translateY(t){return this.translateOnAxis(Jo,t)}translateZ(t){return this.translateOnAxis($o,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(nn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?ls.copy(t):ls.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Ni.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?nn.lookAt(Ni,ls,this.up):nn.lookAt(ls,Ni,this.up),this.quaternion.setFromRotationMatrix(nn),s&&(nn.extractRotation(s.matrixWorld),ci.setFromRotationMatrix(nn),this.quaternion.premultiply(ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(tc),li.child=t,this.dispatchEvent(li),li.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xh),mr.child=t,this.dispatchEvent(mr),mr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),nn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),nn.multiply(t.parent.matrixWorld)),t.applyMatrix4(nn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(tc),li.child=t,this.dispatchEvent(li),li.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,t,mh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ni,Ah,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,o=s.length;r<o;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(a,c){return a[c.uuid]===void 0&&(a[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let c=a.shapes;if(Array.isArray(c))for(let l=0,d=c.length;l<d;l++){let f=c[l];r(t.shapes,f)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let c=0,l=this.material.length;c<l;c++)a.push(r(t.materials,this.material[c]));s.material=a}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let a=0;a<this.children.length;a++)s.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let a=0;a<this.animations.length;a++){let c=this.animations[a];s.animations.push(r(t.animations,c))}}if(e){let a=o(t.geometries),c=o(t.materials),l=o(t.textures),d=o(t.images),f=o(t.shapes),h=o(t.skeletons),m=o(t.animations),p=o(t.nodes);a.length>0&&(n.geometries=a),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),d.length>0&&(n.images=d),f.length>0&&(n.shapes=f),h.length>0&&(n.skeletons=h),m.length>0&&(n.animations=m),p.length>0&&(n.nodes=p)}return n.object=s,n;function o(a){let c=[];for(let l in a){let d=a[l];delete d.metadata,c.push(d)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xe.DEFAULT_UP=new O(0,1,0);xe.DEFAULT_MATRIX_AUTO_UPDATE=!0;xe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ke=new O,sn=new O,Ar=new O,rn=new O,hi=new O,ui=new O,ec=new O,xr=new O,Cr=new O,yr=new O,vr=new se,Ir=new se,_r=new se,kn=class i{constructor(t=new O,e=new O,n=new O){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),ke.subVectors(t,e),s.cross(ke);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){ke.subVectors(s,e),sn.subVectors(n,e),Ar.subVectors(t,e);let o=ke.dot(ke),a=ke.dot(sn),c=ke.dot(Ar),l=sn.dot(sn),d=sn.dot(Ar),f=o*l-a*a;if(f===0)return r.set(0,0,0),null;let h=1/f,m=(l*c-a*d)*h,p=(o*d-a*c)*h;return r.set(1-m-p,p,m)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,rn)===null?!1:rn.x>=0&&rn.y>=0&&rn.x+rn.y<=1}static getInterpolation(t,e,n,s,r,o,a,c){return this.getBarycoord(t,e,n,s,rn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,rn.x),c.addScaledVector(o,rn.y),c.addScaledVector(a,rn.z),c)}static getInterpolatedAttribute(t,e,n,s,r,o){return vr.setScalar(0),Ir.setScalar(0),_r.setScalar(0),vr.fromBufferAttribute(t,e),Ir.fromBufferAttribute(t,n),_r.fromBufferAttribute(t,s),o.setScalar(0),o.addScaledVector(vr,r.x),o.addScaledVector(Ir,r.y),o.addScaledVector(_r,r.z),o}static isFrontFacing(t,e,n,s){return ke.subVectors(n,e),sn.subVectors(t,e),ke.cross(sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ke.subVectors(this.c,this.b),sn.subVectors(this.a,this.b),ke.cross(sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,o,a;hi.subVectors(s,n),ui.subVectors(r,n),xr.subVectors(t,n);let c=hi.dot(xr),l=ui.dot(xr);if(c<=0&&l<=0)return e.copy(n);Cr.subVectors(t,s);let d=hi.dot(Cr),f=ui.dot(Cr);if(d>=0&&f<=d)return e.copy(s);let h=c*f-d*l;if(h<=0&&c>=0&&d<=0)return o=c/(c-d),e.copy(n).addScaledVector(hi,o);yr.subVectors(t,r);let m=hi.dot(yr),p=ui.dot(yr);if(p>=0&&m<=p)return e.copy(r);let A=m*l-c*p;if(A<=0&&l>=0&&p<=0)return a=l/(l-p),e.copy(n).addScaledVector(ui,a);let g=d*p-m*f;if(g<=0&&f-d>=0&&m-p>=0)return ec.subVectors(r,s),a=(f-d)/(f-d+(m-p)),e.copy(s).addScaledVector(ec,a);let u=1/(g+A+h);return o=A*u,a=h*u,e.copy(n).addScaledVector(hi,o).addScaledVector(ui,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},vn={h:0,s:0,l:0},hs={h:0,s:0,l:0};function Mr(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Pe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,kt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=kt.workingColorSpace){return this.r=t,this.g=e,this.b=n,kt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=kt.workingColorSpace){if(t=rh(t,1),e=ve(e,0,1),n=ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,o=2*n-r;this.r=Mr(o,r,t+1/3),this.g=Mr(o,r,t),this.b=Mr(o,r,t-1/3)}return kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Pe){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,o=s[1],a=s[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Pe){let n=Kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=dn(t.r),this.g=dn(t.g),this.b=dn(t.b),this}copyLinearToSRGB(t){return this.r=Ci(t.r),this.g=Ci(t.g),this.b=Ci(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Pe){return kt.fromWorkingColorSpace(pe.copy(this),t),Math.round(ve(pe.r*255,0,255))*65536+Math.round(ve(pe.g*255,0,255))*256+Math.round(ve(pe.b*255,0,255))}getHexString(t=Pe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=kt.workingColorSpace){kt.fromWorkingColorSpace(pe.copy(this),e);let n=pe.r,s=pe.g,r=pe.b,o=Math.max(n,s,r),a=Math.min(n,s,r),c,l,d=(a+o)/2;if(a===o)c=0,l=0;else{let f=o-a;switch(l=d<=.5?f/(o+a):f/(2-o-a),o){case n:c=(s-r)/f+(s<r?6:0);break;case s:c=(r-n)/f+2;break;case r:c=(n-s)/f+4;break}c/=6}return t.h=c,t.s=l,t.l=d,t}getRGB(t,e=kt.workingColorSpace){return kt.fromWorkingColorSpace(pe.copy(this),e),t.r=pe.r,t.g=pe.g,t.b=pe.b,t}getStyle(t=Pe){kt.fromWorkingColorSpace(pe.copy(this),t);let e=pe.r,n=pe.g,s=pe.b;return t!==Pe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(vn),this.setHSL(vn.h+t,vn.s+e,vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(vn),t.getHSL(hs);let n=or(vn.h,hs.h,e),s=or(vn.s,hs.s,e),r=or(vn.l,hs.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pe=new Ot;Ot.NAMES=Kc;var Ch=0,Yn=class extends En{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Ch++}),this.uuid=Xi(),this.name="",this.blending=Ai,this.side=bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Dr,this.blendDst=Nr,this.blendEquation=zn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oo,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ni,this.stencilZFail=ni,this.stencilZPass=ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Ai&&(n.blending=this.blending),this.side!==bn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Dr&&(n.blendSrc=this.blendSrc),this.blendDst!==Nr&&(n.blendDst=this.blendDst),this.blendEquation!==zn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==vi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oo&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let o=[];for(let a in r){let c=r[a];delete c.metadata,o.push(c)}return o}if(e){let r=s(t.textures),o=s(t.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},bi=class extends Yn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.combine=Lc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var oe=new O,us=new qt,Ue=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Bo,this.updateRanges=[],this.gpuType=ln,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)us.fromBufferAttribute(this,e),us.applyMatrix3(t),this.setXY(e,us.x,us.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix3(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyMatrix4(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.applyNormalMatrix(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)oe.fromBufferAttribute(this,e),oe.transformDirection(t),this.setXYZ(e,oe.x,oe.y,oe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ui(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=ye(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=ye(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=ye(e,this.array),n=ye(n,this.array),s=ye(s,this.array),r=ye(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Bo&&(t.usage=this.usage),t}};var Ds=class extends Ue{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ns=class extends Ue{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Le=class extends Ue{constructor(t,e,n){super(new Float32Array(t),e,n)}},yh=0,Re=new ae,Sr=new xe,di=new O,Ee=new Xn,Fi=new Xn,he=new O,wn=class i extends En{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:yh++}),this.uuid=Xi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Zc(t)?Ns:Ds)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Vt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Re.makeRotationFromQuaternion(t),this.applyMatrix4(Re),this}rotateX(t){return Re.makeRotationX(t),this.applyMatrix4(Re),this}rotateY(t){return Re.makeRotationY(t),this.applyMatrix4(Re),this}rotateZ(t){return Re.makeRotationZ(t),this.applyMatrix4(Re),this}translate(t,e,n){return Re.makeTranslation(t,e,n),this.applyMatrix4(Re),this}scale(t,e,n){return Re.makeScale(t,e,n),this.applyMatrix4(Re),this}lookAt(t){return Sr.lookAt(t),Sr.updateMatrix(),this.applyMatrix4(Sr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(di).negate(),this.translate(di.x,di.y,di.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let o=t[s];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Le(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ee.setFromBufferAttribute(r),this.morphTargetsRelative?(he.addVectors(this.boundingBox.min,Ee.min),this.boundingBox.expandByPoint(he),he.addVectors(this.boundingBox.max,Ee.max),this.boundingBox.expandByPoint(he)):(this.boundingBox.expandByPoint(Ee.min),this.boundingBox.expandByPoint(Ee.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let n=this.boundingSphere.center;if(Ee.setFromBufferAttribute(t),e)for(let r=0,o=e.length;r<o;r++){let a=e[r];Fi.setFromBufferAttribute(a),this.morphTargetsRelative?(he.addVectors(Ee.min,Fi.min),Ee.expandByPoint(he),he.addVectors(Ee.max,Fi.max),Ee.expandByPoint(he)):(Ee.expandByPoint(Fi.min),Ee.expandByPoint(Fi.max))}Ee.getCenter(n);let s=0;for(let r=0,o=t.count;r<o;r++)he.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(he));if(e)for(let r=0,o=e.length;r<o;r++){let a=e[r],c=this.morphTargetsRelative;for(let l=0,d=a.count;l<d;l++)he.fromBufferAttribute(a,l),c&&(di.fromBufferAttribute(t,l),he.add(di)),s=Math.max(s,n.distanceToSquared(he))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ue(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],c=[];for(let L=0;L<n.count;L++)a[L]=new O,c[L]=new O;let l=new O,d=new O,f=new O,h=new qt,m=new qt,p=new qt,A=new O,g=new O;function u(L,I,v){l.fromBufferAttribute(n,L),d.fromBufferAttribute(n,I),f.fromBufferAttribute(n,v),h.fromBufferAttribute(r,L),m.fromBufferAttribute(r,I),p.fromBufferAttribute(r,v),d.sub(l),f.sub(l),m.sub(h),p.sub(h);let T=1/(m.x*p.y-p.x*m.y);isFinite(T)&&(A.copy(d).multiplyScalar(p.y).addScaledVector(f,-m.y).multiplyScalar(T),g.copy(f).multiplyScalar(m.x).addScaledVector(d,-p.x).multiplyScalar(T),a[L].add(A),a[I].add(A),a[v].add(A),c[L].add(g),c[I].add(g),c[v].add(g))}let _=this.groups;_.length===0&&(_=[{start:0,count:t.count}]);for(let L=0,I=_.length;L<I;++L){let v=_[L],T=v.start,H=v.count;for(let B=T,G=T+H;B<G;B+=3)u(t.getX(B+0),t.getX(B+1),t.getX(B+2))}let M=new O,y=new O,U=new O,b=new O;function E(L){U.fromBufferAttribute(s,L),b.copy(U);let I=a[L];M.copy(I),M.sub(U.multiplyScalar(U.dot(I))).normalize(),y.crossVectors(b,I);let T=y.dot(c[L])<0?-1:1;o.setXYZW(L,M.x,M.y,M.z,T)}for(let L=0,I=_.length;L<I;++L){let v=_[L],T=v.start,H=v.count;for(let B=T,G=T+H;B<G;B+=3)E(t.getX(B+0)),E(t.getX(B+1)),E(t.getX(B+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ue(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let h=0,m=n.count;h<m;h++)n.setXYZ(h,0,0,0);let s=new O,r=new O,o=new O,a=new O,c=new O,l=new O,d=new O,f=new O;if(t)for(let h=0,m=t.count;h<m;h+=3){let p=t.getX(h+0),A=t.getX(h+1),g=t.getX(h+2);s.fromBufferAttribute(e,p),r.fromBufferAttribute(e,A),o.fromBufferAttribute(e,g),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),a.fromBufferAttribute(n,p),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),a.add(d),c.add(d),l.add(d),n.setXYZ(p,a.x,a.y,a.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let h=0,m=e.count;h<m;h+=3)s.fromBufferAttribute(e,h+0),r.fromBufferAttribute(e,h+1),o.fromBufferAttribute(e,h+2),d.subVectors(o,r),f.subVectors(s,r),d.cross(f),n.setXYZ(h+0,d.x,d.y,d.z),n.setXYZ(h+1,d.x,d.y,d.z),n.setXYZ(h+2,d.x,d.y,d.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)he.fromBufferAttribute(t,e),he.normalize(),t.setXYZ(e,he.x,he.y,he.z)}toNonIndexed(){function t(a,c){let l=a.array,d=a.itemSize,f=a.normalized,h=new l.constructor(c.length*d),m=0,p=0;for(let A=0,g=c.length;A<g;A++){a.isInterleavedBufferAttribute?m=c[A]*a.data.stride+a.offset:m=c[A]*d;for(let u=0;u<d;u++)h[p++]=l[m++]}return new Ue(h,d,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let a in s){let c=s[a],l=t(c,n);e.setAttribute(a,l)}let r=this.morphAttributes;for(let a in r){let c=[],l=r[a];for(let d=0,f=l.length;d<f;d++){let h=l[d],m=t(h,n);c.push(m)}e.morphAttributes[a]=c}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,c=o.length;a<c;a++){let l=o[a];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],d=[];for(let f=0,h=l.length;f<h;f++){let m=l[f];d.push(m.toJSON(t.data))}d.length>0&&(s[c]=d,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let l in s){let d=s[l];this.setAttribute(l,d.clone(e))}let r=t.morphAttributes;for(let l in r){let d=[],f=r[l];for(let h=0,m=f.length;h<m;h++)d.push(f[h].clone(e));this.morphAttributes[l]=d}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let l=0,d=o.length;l<d;l++){let f=o[l];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},nc=new ae,Dn=new Sa,ds=new Gi,ic=new O,fs=new O,ps=new O,gs=new O,br=new O,ms=new O,sc=new O,As=new O,Ae=class extends xe{constructor(t=new wn,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=s.length;r<o;r++){let a=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let a=this.morphTargetInfluences;if(r&&a){ms.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let d=a[c],f=r[c];d!==0&&(br.fromBufferAttribute(f,t),o?ms.addScaledVector(br,d):ms.addScaledVector(br.sub(e),d))}e.add(ms)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),ds.copy(n.boundingSphere),ds.applyMatrix4(r),Dn.copy(t.ray).recast(t.near),!(ds.containsPoint(Dn.origin)===!1&&(Dn.intersectSphere(ds,ic)===null||Dn.origin.distanceToSquared(ic)>(t.far-t.near)**2))&&(nc.copy(r).invert(),Dn.copy(t.ray).applyMatrix4(nc),!(n.boundingBox!==null&&Dn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Dn)))}_computeIntersections(t,e,n){let s,r=this.geometry,o=this.material,a=r.index,c=r.attributes.position,l=r.attributes.uv,d=r.attributes.uv1,f=r.attributes.normal,h=r.groups,m=r.drawRange;if(a!==null)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let g=h[p],u=o[g.materialIndex],_=Math.max(g.start,m.start),M=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let y=_,U=M;y<U;y+=3){let b=a.getX(y),E=a.getX(y+1),L=a.getX(y+2);s=xs(this,u,t,n,l,d,f,b,E,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),A=Math.min(a.count,m.start+m.count);for(let g=p,u=A;g<u;g+=3){let _=a.getX(g),M=a.getX(g+1),y=a.getX(g+2);s=xs(this,o,t,n,l,d,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(o))for(let p=0,A=h.length;p<A;p++){let g=h[p],u=o[g.materialIndex],_=Math.max(g.start,m.start),M=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let y=_,U=M;y<U;y+=3){let b=y,E=y+1,L=y+2;s=xs(this,u,t,n,l,d,f,b,E,L),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let p=Math.max(0,m.start),A=Math.min(c.count,m.start+m.count);for(let g=p,u=A;g<u;g+=3){let _=g,M=g+1,y=g+2;s=xs(this,o,t,n,l,d,f,_,M,y),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function vh(i,t,e,n,s,r,o,a){let c;if(t.side===Ie?c=n.intersectTriangle(o,r,s,!0,a):c=n.intersectTriangle(s,r,o,t.side===bn,a),c===null)return null;As.copy(a),As.applyMatrix4(i.matrixWorld);let l=e.ray.origin.distanceTo(As);return l<e.near||l>e.far?null:{distance:l,point:As.clone(),object:i}}function xs(i,t,e,n,s,r,o,a,c,l){i.getVertexPosition(a,fs),i.getVertexPosition(c,ps),i.getVertexPosition(l,gs);let d=vh(i,t,e,n,fs,ps,gs,sc);if(d){let f=new O;kn.getBarycoord(sc,fs,ps,gs,f),s&&(d.uv=kn.getInterpolatedAttribute(s,a,c,l,f,new qt)),r&&(d.uv1=kn.getInterpolatedAttribute(r,a,c,l,f,new qt)),o&&(d.normal=kn.getInterpolatedAttribute(o,a,c,l,f,new O),d.normal.dot(n.direction)>0&&d.normal.multiplyScalar(-1));let h={a,b:c,c:l,normal:new O,materialIndex:0};kn.getNormal(fs,ps,gs,h.normal),d.face=h,d.barycoord=f}return d}var Zn=class i extends wn{constructor(t=1,e=1,n=1,s=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:o};let a=this;s=Math.floor(s),r=Math.floor(r),o=Math.floor(o);let c=[],l=[],d=[],f=[],h=0,m=0;p("z","y","x",-1,-1,n,e,t,o,r,0),p("z","y","x",1,-1,n,e,-t,o,r,1),p("x","z","y",1,1,t,n,e,s,o,2),p("x","z","y",1,-1,t,n,-e,s,o,3),p("x","y","z",1,-1,t,e,n,s,r,4),p("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(c),this.setAttribute("position",new Le(l,3)),this.setAttribute("normal",new Le(d,3)),this.setAttribute("uv",new Le(f,2));function p(A,g,u,_,M,y,U,b,E,L,I){let v=y/E,T=U/L,H=y/2,B=U/2,G=b/2,Q=E+1,W=L+1,$=0,k=0,it=new O;for(let lt=0;lt<W;lt++){let yt=lt*T-B;for(let Ut=0;Ut<Q;Ut++){let Kt=Ut*v-H;it[A]=Kt*_,it[g]=yt*M,it[u]=G,l.push(it.x,it.y,it.z),it[A]=0,it[g]=0,it[u]=b>0?1:-1,d.push(it.x,it.y,it.z),f.push(Ut/E),f.push(1-lt/L),$+=1}}for(let lt=0;lt<L;lt++)for(let yt=0;yt<E;yt++){let Ut=h+yt+Q*lt,Kt=h+yt+Q*(lt+1),X=h+(yt+1)+Q*(lt+1),tt=h+(yt+1)+Q*lt;c.push(Ut,Kt,tt),c.push(Kt,X,tt),k+=6}a.addGroup(m,k,I),m+=k,h+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ei(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function me(i){let t={};for(let e=0;e<i.length;e++){let n=Ei(i[e]);for(let s in n)t[s]=n[s]}return t}function Ih(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Qc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:kt.workingColorSpace}var _h={clone:Ei,merge:me},Mh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ke=class extends Yn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Mh,this.fragmentShader=Sh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ei(t.uniforms),this.uniformsGroups=Ih(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let o=this.uniforms[s].value;o&&o.isTexture?e.uniforms[s]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[s]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[s]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[s]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[s]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[s]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[s]={type:"m4",value:o.toArray()}:e.uniforms[s]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Fs=class extends xe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ae,this.projectionMatrix=new ae,this.projectionMatrixInverse=new ae,this.coordinateSystem=hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},In=new O,rc=new qt,ac=new qt,Te=class extends Fs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=va*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(ar*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return va*2*Math.atan(Math.tan(ar*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){In.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(In.x,In.y).multiplyScalar(-t/In.z),In.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(In.x,In.y).multiplyScalar(-t/In.z)}getViewSize(t,e){return this.getViewBounds(t,rc,ac),e.subVectors(ac,rc)}setViewOffset(t,e,n,s,r,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(ar*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,o=this.view;if(this.view!==null&&this.view.enabled){let c=o.fullWidth,l=o.fullHeight;r+=o.offsetX*s/c,e-=o.offsetY*n/l,s*=o.width/c,n*=o.height/l}let a=this.filmOffset;a!==0&&(r+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},fi=-90,pi=1,ba=class extends xe{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Te(fi,pi,t,e);s.layers=this.layers,this.add(s);let r=new Te(fi,pi,t,e);r.layers=this.layers,this.add(r);let o=new Te(fi,pi,t,e);o.layers=this.layers,this.add(o);let a=new Te(fi,pi,t,e);a.layers=this.layers,this.add(a);let c=new Te(fi,pi,t,e);c.layers=this.layers,this.add(c);let l=new Te(fi,pi,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,o,a,c]=e;for(let l of e)this.remove(l);if(t===hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Vs)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,c,l,d]=this.children,f=t.getRenderTarget(),h=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),p=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,o),t.setRenderTarget(n,2,s),t.render(e,a),t.setRenderTarget(n,3,s),t.render(e,c),t.setRenderTarget(n,4,s),t.render(e,l),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,s),t.render(e,d),t.setRenderTarget(f,h,m),t.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},Os=class extends De{constructor(t,e,n,s,r,o,a,c,l,d){t=t!==void 0?t:[],e=e!==void 0?e:Ii,super(t,e,n,s,r,o,a,c,l,d),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ea=class extends pn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Os(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Zn(5,5,5),r=new Ke({name:"CubemapFromEquirect",uniforms:Ei(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ie,blending:Mn});r.uniforms.tEquirect.value=e;let o=new Ae(s,r),a=e.minFilter;return e.minFilter===Wn&&(e.minFilter=Ye),new ba(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,s);t.setRenderTarget(r)}},Er=new O,bh=new O,Eh=new Vt,on=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Er.subVectors(n,e).cross(bh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Er),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Eh.getNormalMatrix(t),s=this.coplanarPoint(Er).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Nn=new Gi,Cs=new O,Hi=class{constructor(t=new on,e=new on,n=new on,s=new on,r=new on,o=new on){this.planes=[t,e,n,s,r,o]}set(t,e,n,s,r,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(s),a[4].copy(r),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=hn){let n=this.planes,s=t.elements,r=s[0],o=s[1],a=s[2],c=s[3],l=s[4],d=s[5],f=s[6],h=s[7],m=s[8],p=s[9],A=s[10],g=s[11],u=s[12],_=s[13],M=s[14],y=s[15];if(n[0].setComponents(c-r,h-l,g-m,y-u).normalize(),n[1].setComponents(c+r,h+l,g+m,y+u).normalize(),n[2].setComponents(c+o,h+d,g+p,y+_).normalize(),n[3].setComponents(c-o,h-d,g-p,y-_).normalize(),n[4].setComponents(c-a,h-f,g-A,y-M).normalize(),e===hn)n[5].setComponents(c+a,h+f,g+A,y+M).normalize();else if(e===Vs)n[5].setComponents(a,f,A,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Nn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Nn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Nn)}intersectsSprite(t){return Nn.center.set(0,0,0),Nn.radius=.7071067811865476,Nn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Nn)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cs.x=s.normal.x>0?t.max.x:t.min.x,Cs.y=s.normal.y>0?t.max.y:t.min.y,Cs.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function jc(){let i=null,t=!1,e=null,n=null;function s(r,o){e(r,o),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function Th(i){let t=new WeakMap;function e(a,c){let l=a.array,d=a.usage,f=l.byteLength,h=i.createBuffer();i.bindBuffer(c,h),i.bufferData(c,l,d),a.onUploadCallback();let m;if(l instanceof Float32Array)m=i.FLOAT;else if(l instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(l instanceof Int16Array)m=i.SHORT;else if(l instanceof Uint32Array)m=i.UNSIGNED_INT;else if(l instanceof Int32Array)m=i.INT;else if(l instanceof Int8Array)m=i.BYTE;else if(l instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:h,type:m,bytesPerElement:l.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,c,l){let d=c.array,f=c.updateRanges;if(i.bindBuffer(l,a),f.length===0)i.bufferSubData(l,0,d);else{f.sort((m,p)=>m.start-p.start);let h=0;for(let m=1;m<f.length;m++){let p=f[h],A=f[m];A.start<=p.start+p.count+1?p.count=Math.max(p.count,A.start+A.count-p.start):(++h,f[h]=A)}f.length=h+1;for(let m=0,p=f.length;m<p;m++){let A=f[m];i.bufferSubData(l,A.start*d.BYTES_PER_ELEMENT,d,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function r(a){a.isInterleavedBufferAttribute&&(a=a.data);let c=t.get(a);c&&(i.deleteBuffer(c.buffer),t.delete(a))}function o(a,c){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let d=t.get(a);(!d||d.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let l=t.get(a);if(l===void 0)t.set(a,e(a,c));else if(l.version<a.version){if(l.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,a,c),l.version=a.version}}return{get:s,remove:r,update:o}}var Bs=class i extends wn{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,o=e/2,a=Math.floor(n),c=Math.floor(s),l=a+1,d=c+1,f=t/a,h=e/c,m=[],p=[],A=[],g=[];for(let u=0;u<d;u++){let _=u*h-o;for(let M=0;M<l;M++){let y=M*f-r;p.push(y,-_,0),A.push(0,0,1),g.push(M/a),g.push(1-u/c)}}for(let u=0;u<c;u++)for(let _=0;_<a;_++){let M=_+l*u,y=_+l*(u+1),U=_+1+l*(u+1),b=_+1+l*u;m.push(M,y,b),m.push(y,U,b)}this.setIndex(m),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(A,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},wh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Vh=`#ifdef USE_ALPHAHASH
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
#endif`,Rh=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Ph=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Uh=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Lh=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Dh=`#ifdef USE_AOMAP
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
#endif`,Nh=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Fh=`#ifdef USE_BATCHING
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
#endif`,Oh=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Bh=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,zh=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,kh=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Gh=`#ifdef USE_IRIDESCENCE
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
#endif`,Hh=`#ifdef USE_BUMPMAP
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
#endif`,Wh=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,qh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Xh=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Yh=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Zh=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Kh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qh=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jh=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Jh=`#define PI 3.141592653589793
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
} // validated`,$h=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,tu=`vec3 transformedNormal = objectNormal;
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
#endif`,eu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,nu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,iu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,su=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ru="gl_FragColor = linearToOutputTexel( gl_FragColor );",au=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ou=`#ifdef USE_ENVMAP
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
#endif`,cu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,lu=`#ifdef USE_ENVMAP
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
#endif`,hu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,uu=`#ifdef USE_ENVMAP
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
#endif`,du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,pu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,mu=`#ifdef USE_GRADIENTMAP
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
}`,Au=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xu=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yu=`uniform bool receiveShadow;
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
#endif`,vu=`#ifdef USE_ENVMAP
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
#endif`,Iu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,_u=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Su=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,bu=`PhysicalMaterial material;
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
#endif`,Eu=`struct PhysicalMaterial {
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
}`,Tu=`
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
#endif`,wu=`#if defined( RE_IndirectDiffuse )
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
#endif`,Vu=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ru=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pu=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Uu=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lu=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Du=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Nu=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Fu=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Ou=`#if defined( USE_POINTS_UV )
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
#endif`,Bu=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,zu=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ku=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Gu=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Hu=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wu=`#ifdef USE_MORPHTARGETS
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
#endif`,qu=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xu=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yu=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Zu=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ku=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qu=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ju=`#ifdef USE_NORMALMAP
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
#endif`,Ju=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$u=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,td=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ed=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,nd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,id=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,rd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ad=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,od=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,ld=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,hd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fd=`float getShadowMask() {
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
}`,pd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gd=`#ifdef USE_SKINNING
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
#endif`,md=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ad=`#ifdef USE_SKINNING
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
#endif`,xd=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,yd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Id=`#ifdef USE_TRANSMISSION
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
#endif`,_d=`#ifdef USE_TRANSMISSION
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
#endif`,Md=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Sd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ed=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Td=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,wd=`uniform sampler2D t2D;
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
}`,Vd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Rd=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pd=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ud=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ld=`#include <common>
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
}`,Dd=`#if DEPTH_PACKING == 3200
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
}`,Nd=`#define DISTANCE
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
}`,Fd=`#define DISTANCE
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
}`,Od=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bd=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zd=`uniform float scale;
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
}`,kd=`uniform vec3 diffuse;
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
}`,Gd=`#include <common>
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
}`,Hd=`uniform vec3 diffuse;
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
}`,Wd=`#define LAMBERT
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
}`,qd=`#define LAMBERT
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
}`,Xd=`#define MATCAP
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
}`,Yd=`#define MATCAP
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
}`,Zd=`#define NORMAL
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
}`,Kd=`#define NORMAL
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
}`,Qd=`#define PHONG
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
}`,jd=`#define PHONG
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
}`,Jd=`#define STANDARD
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
}`,$d=`#define STANDARD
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
}`,tf=`#define TOON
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
}`,ef=`#define TOON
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
}`,nf=`uniform float size;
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
}`,sf=`uniform vec3 diffuse;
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
}`,rf=`#include <common>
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
}`,af=`uniform vec3 color;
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
}`,of=`uniform float rotation;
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
}`,cf=`uniform vec3 diffuse;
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
}`,Pt={alphahash_fragment:wh,alphahash_pars_fragment:Vh,alphamap_fragment:Rh,alphamap_pars_fragment:Ph,alphatest_fragment:Uh,alphatest_pars_fragment:Lh,aomap_fragment:Dh,aomap_pars_fragment:Nh,batching_pars_vertex:Fh,batching_vertex:Oh,begin_vertex:Bh,beginnormal_vertex:zh,bsdfs:kh,iridescence_fragment:Gh,bumpmap_pars_fragment:Hh,clipping_planes_fragment:Wh,clipping_planes_pars_fragment:qh,clipping_planes_pars_vertex:Xh,clipping_planes_vertex:Yh,color_fragment:Zh,color_pars_fragment:Kh,color_pars_vertex:Qh,color_vertex:jh,common:Jh,cube_uv_reflection_fragment:$h,defaultnormal_vertex:tu,displacementmap_pars_vertex:eu,displacementmap_vertex:nu,emissivemap_fragment:iu,emissivemap_pars_fragment:su,colorspace_fragment:ru,colorspace_pars_fragment:au,envmap_fragment:ou,envmap_common_pars_fragment:cu,envmap_pars_fragment:lu,envmap_pars_vertex:hu,envmap_physical_pars_fragment:vu,envmap_vertex:uu,fog_vertex:du,fog_pars_vertex:fu,fog_fragment:pu,fog_pars_fragment:gu,gradientmap_pars_fragment:mu,lightmap_pars_fragment:Au,lights_lambert_fragment:xu,lights_lambert_pars_fragment:Cu,lights_pars_begin:yu,lights_toon_fragment:Iu,lights_toon_pars_fragment:_u,lights_phong_fragment:Mu,lights_phong_pars_fragment:Su,lights_physical_fragment:bu,lights_physical_pars_fragment:Eu,lights_fragment_begin:Tu,lights_fragment_maps:wu,lights_fragment_end:Vu,logdepthbuf_fragment:Ru,logdepthbuf_pars_fragment:Pu,logdepthbuf_pars_vertex:Uu,logdepthbuf_vertex:Lu,map_fragment:Du,map_pars_fragment:Nu,map_particle_fragment:Fu,map_particle_pars_fragment:Ou,metalnessmap_fragment:Bu,metalnessmap_pars_fragment:zu,morphinstance_vertex:ku,morphcolor_vertex:Gu,morphnormal_vertex:Hu,morphtarget_pars_vertex:Wu,morphtarget_vertex:qu,normal_fragment_begin:Xu,normal_fragment_maps:Yu,normal_pars_fragment:Zu,normal_pars_vertex:Ku,normal_vertex:Qu,normalmap_pars_fragment:ju,clearcoat_normal_fragment_begin:Ju,clearcoat_normal_fragment_maps:$u,clearcoat_pars_fragment:td,iridescence_pars_fragment:ed,opaque_fragment:nd,packing:id,premultiplied_alpha_fragment:sd,project_vertex:rd,dithering_fragment:ad,dithering_pars_fragment:od,roughnessmap_fragment:cd,roughnessmap_pars_fragment:ld,shadowmap_pars_fragment:hd,shadowmap_pars_vertex:ud,shadowmap_vertex:dd,shadowmask_pars_fragment:fd,skinbase_vertex:pd,skinning_pars_vertex:gd,skinning_vertex:md,skinnormal_vertex:Ad,specularmap_fragment:xd,specularmap_pars_fragment:Cd,tonemapping_fragment:yd,tonemapping_pars_fragment:vd,transmission_fragment:Id,transmission_pars_fragment:_d,uv_pars_fragment:Md,uv_pars_vertex:Sd,uv_vertex:bd,worldpos_vertex:Ed,background_vert:Td,background_frag:wd,backgroundCube_vert:Vd,backgroundCube_frag:Rd,cube_vert:Pd,cube_frag:Ud,depth_vert:Ld,depth_frag:Dd,distanceRGBA_vert:Nd,distanceRGBA_frag:Fd,equirect_vert:Od,equirect_frag:Bd,linedashed_vert:zd,linedashed_frag:kd,meshbasic_vert:Gd,meshbasic_frag:Hd,meshlambert_vert:Wd,meshlambert_frag:qd,meshmatcap_vert:Xd,meshmatcap_frag:Yd,meshnormal_vert:Zd,meshnormal_frag:Kd,meshphong_vert:Qd,meshphong_frag:jd,meshphysical_vert:Jd,meshphysical_frag:$d,meshtoon_vert:tf,meshtoon_frag:ef,points_vert:nf,points_frag:sf,shadow_vert:rf,shadow_frag:af,sprite_vert:of,sprite_frag:cf},et={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Vt}},envmap:{envMap:{value:null},envMapRotation:{value:new Vt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Vt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Vt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Vt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Vt},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Vt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Vt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Vt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Vt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0},uvTransform:{value:new Vt}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Vt},alphaMap:{value:null},alphaMapTransform:{value:new Vt},alphaTest:{value:0}}},Xe={basic:{uniforms:me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Pt.meshbasic_vert,fragmentShader:Pt.meshbasic_frag},lambert:{uniforms:me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Pt.meshlambert_vert,fragmentShader:Pt.meshlambert_frag},phong:{uniforms:me([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Pt.meshphong_vert,fragmentShader:Pt.meshphong_frag},standard:{uniforms:me([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag},toon:{uniforms:me([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Pt.meshtoon_vert,fragmentShader:Pt.meshtoon_frag},matcap:{uniforms:me([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Pt.meshmatcap_vert,fragmentShader:Pt.meshmatcap_frag},points:{uniforms:me([et.points,et.fog]),vertexShader:Pt.points_vert,fragmentShader:Pt.points_frag},dashed:{uniforms:me([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Pt.linedashed_vert,fragmentShader:Pt.linedashed_frag},depth:{uniforms:me([et.common,et.displacementmap]),vertexShader:Pt.depth_vert,fragmentShader:Pt.depth_frag},normal:{uniforms:me([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Pt.meshnormal_vert,fragmentShader:Pt.meshnormal_frag},sprite:{uniforms:me([et.sprite,et.fog]),vertexShader:Pt.sprite_vert,fragmentShader:Pt.sprite_frag},background:{uniforms:{uvTransform:{value:new Vt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Pt.background_vert,fragmentShader:Pt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Vt}},vertexShader:Pt.backgroundCube_vert,fragmentShader:Pt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Pt.cube_vert,fragmentShader:Pt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Pt.equirect_vert,fragmentShader:Pt.equirect_frag},distanceRGBA:{uniforms:me([et.common,et.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Pt.distanceRGBA_vert,fragmentShader:Pt.distanceRGBA_frag},shadow:{uniforms:me([et.lights,et.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Pt.shadow_vert,fragmentShader:Pt.shadow_frag}};Xe.physical={uniforms:me([Xe.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Vt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Vt},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Vt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Vt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Vt},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Vt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Vt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Vt},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Vt},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Vt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Vt},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Vt}}]),vertexShader:Pt.meshphysical_vert,fragmentShader:Pt.meshphysical_frag};var ys={r:0,b:0,g:0},Fn=new Ze,lf=new ae;function hf(i,t,e,n,s,r,o){let a=new Ot(0),c=r===!0?0:1,l,d,f=null,h=0,m=null;function p(_){let M=_.isScene===!0?_.background:null;return M&&M.isTexture&&(M=(_.backgroundBlurriness>0?e:t).get(M)),M}function A(_){let M=!1,y=p(_);y===null?u(a,c):y&&y.isColor&&(u(y,1),M=!0);let U=i.xr.getEnvironmentBlendMode();U==="additive"?n.buffers.color.setClear(0,0,0,1,o):U==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||M)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(_,M){let y=p(M);y&&(y.isCubeTexture||y.mapping===Ks)?(d===void 0&&(d=new Ae(new Zn(1,1,1),new Ke({name:"BackgroundCubeMaterial",uniforms:Ei(Xe.backgroundCube.uniforms),vertexShader:Xe.backgroundCube.vertexShader,fragmentShader:Xe.backgroundCube.fragmentShader,side:Ie,depthTest:!1,depthWrite:!1,fog:!1})),d.geometry.deleteAttribute("normal"),d.geometry.deleteAttribute("uv"),d.onBeforeRender=function(U,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(d.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(d)),Fn.copy(M.backgroundRotation),Fn.x*=-1,Fn.y*=-1,Fn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Fn.y*=-1,Fn.z*=-1),d.material.uniforms.envMap.value=y,d.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,d.material.uniforms.backgroundBlurriness.value=M.backgroundBlurriness,d.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,d.material.uniforms.backgroundRotation.value.setFromMatrix4(lf.makeRotationFromEuler(Fn)),d.material.toneMapped=kt.getTransfer(y.colorSpace)!==Zt,(f!==y||h!==y.version||m!==i.toneMapping)&&(d.material.needsUpdate=!0,f=y,h=y.version,m=i.toneMapping),d.layers.enableAll(),_.unshift(d,d.geometry,d.material,0,0,null)):y&&y.isTexture&&(l===void 0&&(l=new Ae(new Bs(2,2),new Ke({name:"BackgroundMaterial",uniforms:Ei(Xe.background.uniforms),vertexShader:Xe.background.vertexShader,fragmentShader:Xe.background.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=y,l.material.uniforms.backgroundIntensity.value=M.backgroundIntensity,l.material.toneMapped=kt.getTransfer(y.colorSpace)!==Zt,y.matrixAutoUpdate===!0&&y.updateMatrix(),l.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||h!==y.version||m!==i.toneMapping)&&(l.material.needsUpdate=!0,f=y,h=y.version,m=i.toneMapping),l.layers.enableAll(),_.unshift(l,l.geometry,l.material,0,0,null))}function u(_,M){_.getRGB(ys,Qc(i)),n.buffers.color.setClear(ys.r,ys.g,ys.b,M,o)}return{getClearColor:function(){return a},setClearColor:function(_,M=1){a.set(_),c=M,u(a,c)},getClearAlpha:function(){return c},setClearAlpha:function(_){c=_,u(a,c)},render:A,addToRenderList:g}}function uf(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=h(null),r=s,o=!1;function a(v,T,H,B,G){let Q=!1,W=f(B,H,T);r!==W&&(r=W,l(r.object)),Q=m(v,B,H,G),Q&&p(v,B,H,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(Q||o)&&(o=!1,y(v,T,H,B),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function c(){return i.createVertexArray()}function l(v){return i.bindVertexArray(v)}function d(v){return i.deleteVertexArray(v)}function f(v,T,H){let B=H.wireframe===!0,G=n[v.id];G===void 0&&(G={},n[v.id]=G);let Q=G[T.id];Q===void 0&&(Q={},G[T.id]=Q);let W=Q[B];return W===void 0&&(W=h(c()),Q[B]=W),W}function h(v){let T=[],H=[],B=[];for(let G=0;G<e;G++)T[G]=0,H[G]=0,B[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:H,attributeDivisors:B,object:v,attributes:{},index:null}}function m(v,T,H,B){let G=r.attributes,Q=T.attributes,W=0,$=H.getAttributes();for(let k in $)if($[k].location>=0){let lt=G[k],yt=Q[k];if(yt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),lt===void 0||lt.attribute!==yt||yt&&lt.data!==yt.data)return!0;W++}return r.attributesNum!==W||r.index!==B}function p(v,T,H,B){let G={},Q=T.attributes,W=0,$=H.getAttributes();for(let k in $)if($[k].location>=0){let lt=Q[k];lt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(lt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(lt=v.instanceColor));let yt={};yt.attribute=lt,lt&&lt.data&&(yt.data=lt.data),G[k]=yt,W++}r.attributes=G,r.attributesNum=W,r.index=B}function A(){let v=r.newAttributes;for(let T=0,H=v.length;T<H;T++)v[T]=0}function g(v){u(v,0)}function u(v,T){let H=r.newAttributes,B=r.enabledAttributes,G=r.attributeDivisors;H[v]=1,B[v]===0&&(i.enableVertexAttribArray(v),B[v]=1),G[v]!==T&&(i.vertexAttribDivisor(v,T),G[v]=T)}function _(){let v=r.newAttributes,T=r.enabledAttributes;for(let H=0,B=T.length;H<B;H++)T[H]!==v[H]&&(i.disableVertexAttribArray(H),T[H]=0)}function M(v,T,H,B,G,Q,W){W===!0?i.vertexAttribIPointer(v,T,H,G,Q):i.vertexAttribPointer(v,T,H,B,G,Q)}function y(v,T,H,B){A();let G=B.attributes,Q=H.getAttributes(),W=T.defaultAttributeValues;for(let $ in Q){let k=Q[$];if(k.location>=0){let it=G[$];if(it===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let lt=it.normalized,yt=it.itemSize,Ut=t.get(it);if(Ut===void 0)continue;let Kt=Ut.buffer,X=Ut.type,tt=Ut.bytesPerElement,mt=X===i.INT||X===i.UNSIGNED_INT||it.gpuType===Ja;if(it.isInterleavedBufferAttribute){let st=it.data,Mt=st.stride,Et=it.offset;if(st.isInstancedInterleavedBuffer){for(let Lt=0;Lt<k.locationSize;Lt++)u(k.location+Lt,st.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Lt=0;Lt<k.locationSize;Lt++)g(k.location+Lt);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let Lt=0;Lt<k.locationSize;Lt++)M(k.location+Lt,yt/k.locationSize,X,lt,Mt*tt,(Et+yt/k.locationSize*Lt)*tt,mt)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)u(k.location+st,it.meshPerAttribute);v.isInstancedMesh!==!0&&B._maxInstanceCount===void 0&&(B._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<k.locationSize;st++)g(k.location+st);i.bindBuffer(i.ARRAY_BUFFER,Kt);for(let st=0;st<k.locationSize;st++)M(k.location+st,yt/k.locationSize,X,lt,yt*tt,yt/k.locationSize*st*tt,mt)}}else if(W!==void 0){let lt=W[$];if(lt!==void 0)switch(lt.length){case 2:i.vertexAttrib2fv(k.location,lt);break;case 3:i.vertexAttrib3fv(k.location,lt);break;case 4:i.vertexAttrib4fv(k.location,lt);break;default:i.vertexAttrib1fv(k.location,lt)}}}}_()}function U(){L();for(let v in n){let T=n[v];for(let H in T){let B=T[H];for(let G in B)d(B[G].object),delete B[G];delete T[H]}delete n[v]}}function b(v){if(n[v.id]===void 0)return;let T=n[v.id];for(let H in T){let B=T[H];for(let G in B)d(B[G].object),delete B[G];delete T[H]}delete n[v.id]}function E(v){for(let T in n){let H=n[T];if(H[v.id]===void 0)continue;let B=H[v.id];for(let G in B)d(B[G].object),delete B[G];delete H[v.id]}}function L(){I(),o=!0,r!==s&&(r=s,l(r.object))}function I(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:a,reset:L,resetDefaultState:I,dispose:U,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:g,disableUnusedAttributes:_}}function df(i,t,e){let n;function s(l){n=l}function r(l,d){i.drawArrays(n,l,d),e.update(d,n,1)}function o(l,d,f){f!==0&&(i.drawArraysInstanced(n,l,d,f),e.update(d,n,f))}function a(l,d,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,d,0,f);let m=0;for(let p=0;p<f;p++)m+=d[p];e.update(m,n,1)}function c(l,d,f,h){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<l.length;p++)o(l[p],d[p],h[p]);else{m.multiDrawArraysInstancedWEBGL(n,l,0,d,0,h,0,f);let p=0;for(let A=0;A<f;A++)p+=d[A]*h[A];e.update(p,n,1)}}this.setMode=s,this.render=r,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=c}function ff(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function o(E){return!(E!==Ge&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let L=E===qi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==fn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==ln&&!L)}function c(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",d=c(l);d!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",d,"instead."),l=d);let f=e.logarithmicDepthBuffer===!0,h=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),p=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),u=i.getParameter(i.MAX_VERTEX_ATTRIBS),_=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),M=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),U=p>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:a,precision:l,logarithmicDepthBuffer:f,reverseDepthBuffer:h,maxTextures:m,maxVertexTextures:p,maxTextureSize:A,maxCubemapSize:g,maxAttributes:u,maxVertexUniforms:_,maxVaryings:M,maxFragmentUniforms:y,vertexTextures:U,maxSamples:b}}function pf(i){let t=this,e=null,n=0,s=!1,r=!1,o=new on,a=new Vt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(f,h){let m=f.length!==0||h||n!==0||s;return s=h,n=f.length,m},this.beginShadows=function(){r=!0,d(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,h){e=d(f,h,0)},this.setState=function(f,h,m){let p=f.clippingPlanes,A=f.clipIntersection,g=f.clipShadows,u=i.get(f);if(!s||p===null||p.length===0||r&&!g)r?d(null):l();else{let _=r?0:n,M=_*4,y=u.clippingState||null;c.value=y,y=d(p,h,M,m);for(let U=0;U!==M;++U)y[U]=e[U];u.clippingState=y,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=_}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function d(f,h,m,p){let A=f!==null?f.length:0,g=null;if(A!==0){if(g=c.value,p!==!0||g===null){let u=m+A*4,_=h.matrixWorldInverse;a.getNormalMatrix(_),(g===null||g.length<u)&&(g=new Float32Array(u));for(let M=0,y=m;M!==A;++M,y+=4)o.copy(f[M]).applyMatrix4(_,a),o.normal.toArray(g,y),g[y+3]=o.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function gf(i){let t=new WeakMap;function e(o,a){return a===Wr?o.mapping=Ii:a===qr&&(o.mapping=_i),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Wr||a===qr)if(t.has(o)){let c=t.get(o).texture;return e(c,o.mapping)}else{let c=o.image;if(c&&c.height>0){let l=new Ea(c.height);return l.fromEquirectangularTexture(i,o),t.set(o,l),o.addEventListener("dispose",s),e(l.texture,o.mapping)}else return null}}return o}function s(o){let a=o.target;a.removeEventListener("dispose",s);let c=t.get(a);c!==void 0&&(t.delete(a),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Kn=class extends Fs{constructor(t=-1,e=1,n=1,s=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,o=n+t,a=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,d=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,o=r+l*this.view.width,a-=d*this.view.offsetY,c=a-d*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},mi=4,oc=[.125,.215,.35,.446,.526,.582],Gn=20,Tr=new Kn,cc=new Ot,wr=null,Vr=0,Rr=0,Pr=!1,Bn=(1+Math.sqrt(5))/2,gi=1/Bn,lc=[new O(-Bn,gi,0),new O(Bn,gi,0),new O(-gi,0,Bn),new O(gi,0,Bn),new O(0,Bn,-gi),new O(0,Bn,gi),new O(-1,1,-1),new O(1,1,-1),new O(-1,1,1),new O(1,1,1)],zs=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=uc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(wr,Vr,Rr),this._renderer.xr.enabled=Pr,t.scissorTest=!1,vs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ii||t.mapping===_i?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),wr=this._renderer.getRenderTarget(),Vr=this._renderer.getActiveCubeFace(),Rr=this._renderer.getActiveMipmapLevel(),Pr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:qi,format:Ge,colorSpace:wi,depthBuffer:!1},s=hc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=hc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=mf(r)),this._blurMaterial=Af(r,t,e)}return s}_compileMaterial(t){let e=new Ae(this._lodPlanes[0],t);this._renderer.compile(e,Tr)}_sceneToCubeUV(t,e,n,s){let a=new Te(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],d=this._renderer,f=d.autoClear,h=d.toneMapping;d.getClearColor(cc),d.toneMapping=Sn,d.autoClear=!1;let m=new bi({name:"PMREM.Background",side:Ie,depthWrite:!1,depthTest:!1}),p=new Ae(new Zn,m),A=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,A=!0):(m.color.copy(cc),A=!0);for(let u=0;u<6;u++){let _=u%3;_===0?(a.up.set(0,c[u],0),a.lookAt(l[u],0,0)):_===1?(a.up.set(0,0,c[u]),a.lookAt(0,l[u],0)):(a.up.set(0,c[u],0),a.lookAt(0,0,l[u]));let M=this._cubeSize;vs(s,_*M,u>2?M:0,M,M),d.setRenderTarget(s),A&&d.render(p,a),d.render(t,a)}p.geometry.dispose(),p.material.dispose(),d.toneMapping=h,d.autoClear=f,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Ii||t.mapping===_i;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=uc());let r=s?this._cubemapMaterial:this._equirectMaterial,o=new Ae(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=t;let c=this._cubeSize;vs(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(o,Tr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let o=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),a=lc[(s-r-1)%lc.length];this._blur(t,r-1,r,o,a)}e.autoClear=n}_blur(t,e,n,s,r){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,s,"latitudinal",r),this._halfBlur(o,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,o,a){let c=this._renderer,l=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let d=3,f=new Ae(this._lodPlanes[s],l),h=l.uniforms,m=this._sizeLods[n]-1,p=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*Gn-1),A=r/p,g=isFinite(r)?1+Math.floor(d*A):Gn;g>Gn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Gn}`);let u=[],_=0;for(let E=0;E<Gn;++E){let L=E/A,I=Math.exp(-L*L/2);u.push(I),E===0?_+=I:E<g&&(_+=2*I)}for(let E=0;E<u.length;E++)u[E]=u[E]/_;h.envMap.value=t.texture,h.samples.value=g,h.weights.value=u,h.latitudinal.value=o==="latitudinal",a&&(h.poleAxis.value=a);let{_lodMax:M}=this;h.dTheta.value=p,h.mipInt.value=M-n;let y=this._sizeLods[s],U=3*y*(s>M-mi?s-M+mi:0),b=4*(this._cubeSize-y);vs(e,U,b,3*y,2*y),c.setRenderTarget(e),c.render(f,Tr)}};function mf(i){let t=[],e=[],n=[],s=i,r=i-mi+1+oc.length;for(let o=0;o<r;o++){let a=Math.pow(2,s);e.push(a);let c=1/a;o>i-mi?c=oc[o-i+mi-1]:o===0&&(c=0),n.push(c);let l=1/(a-2),d=-l,f=1+l,h=[d,d,f,d,f,f,d,d,f,f,d,f],m=6,p=6,A=3,g=2,u=1,_=new Float32Array(A*p*m),M=new Float32Array(g*p*m),y=new Float32Array(u*p*m);for(let b=0;b<m;b++){let E=b%3*2/3-1,L=b>2?0:-1,I=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];_.set(I,A*p*b),M.set(h,g*p*b);let v=[b,b,b,b,b,b];y.set(v,u*p*b)}let U=new wn;U.setAttribute("position",new Ue(_,A)),U.setAttribute("uv",new Ue(M,g)),U.setAttribute("faceIndex",new Ue(y,u)),t.push(U),s>mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function hc(i,t,e){let n=new pn(i,t,e);return n.texture.mapping=Ks,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function vs(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function Af(i,t,e){let n=new Float32Array(Gn),s=new O(0,1,0);return new Ke({name:"SphericalGaussianBlur",defines:{n:Gn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:so(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function uc(){return new Ke({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:so(),fragmentShader:`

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
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function dc(){return new Ke({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:so(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mn,depthTest:!1,depthWrite:!1})}function so(){return`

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
	`}function xf(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let c=a.mapping,l=c===Wr||c===qr,d=c===Ii||c===_i;if(l||d){let f=t.get(a),h=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==h)return e===null&&(e=new zs(i)),f=l?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return l&&m&&m.height>0||d&&m&&s(m)?(e===null&&(e=new zs(i)),f=l?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",r),f.texture):null}}}return a}function s(a){let c=0,l=6;for(let d=0;d<l;d++)a[d]!==void 0&&c++;return c===l}function r(a){let c=a.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function Cf(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Oi("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function yf(i,t,e,n){let s={},r=new WeakMap;function o(f){let h=f.target;h.index!==null&&t.remove(h.index);for(let p in h.attributes)t.remove(h.attributes[p]);for(let p in h.morphAttributes){let A=h.morphAttributes[p];for(let g=0,u=A.length;g<u;g++)t.remove(A[g])}h.removeEventListener("dispose",o),delete s[h.id];let m=r.get(h);m&&(t.remove(m),r.delete(h)),n.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,e.memory.geometries--}function a(f,h){return s[h.id]===!0||(h.addEventListener("dispose",o),s[h.id]=!0,e.memory.geometries++),h}function c(f){let h=f.attributes;for(let p in h)t.update(h[p],i.ARRAY_BUFFER);let m=f.morphAttributes;for(let p in m){let A=m[p];for(let g=0,u=A.length;g<u;g++)t.update(A[g],i.ARRAY_BUFFER)}}function l(f){let h=[],m=f.index,p=f.attributes.position,A=0;if(m!==null){let _=m.array;A=m.version;for(let M=0,y=_.length;M<y;M+=3){let U=_[M+0],b=_[M+1],E=_[M+2];h.push(U,b,b,E,E,U)}}else if(p!==void 0){let _=p.array;A=p.version;for(let M=0,y=_.length/3-1;M<y;M+=3){let U=M+0,b=M+1,E=M+2;h.push(U,b,b,E,E,U)}}else return;let g=new(Zc(h)?Ns:Ds)(h,1);g.version=A;let u=r.get(f);u&&t.remove(u),r.set(f,g)}function d(f){let h=r.get(f);if(h){let m=f.index;m!==null&&h.version<m.version&&l(f)}else l(f);return r.get(f)}return{get:a,update:c,getWireframeAttribute:d}}function vf(i,t,e){let n;function s(h){n=h}let r,o;function a(h){r=h.type,o=h.bytesPerElement}function c(h,m){i.drawElements(n,m,r,h*o),e.update(m,n,1)}function l(h,m,p){p!==0&&(i.drawElementsInstanced(n,m,r,h*o,p),e.update(m,n,p))}function d(h,m,p){if(p===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,r,h,0,p);let g=0;for(let u=0;u<p;u++)g+=m[u];e.update(g,n,1)}function f(h,m,p,A){if(p===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let u=0;u<h.length;u++)l(h[u]/o,m[u],A[u]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,r,h,0,A,0,p);let u=0;for(let _=0;_<p;_++)u+=m[_]*A[_];e.update(u,n,1)}}this.setMode=s,this.setIndex=a,this.render=c,this.renderInstances=l,this.renderMultiDraw=d,this.renderMultiDrawInstances=f}function If(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(r/3);break;case i.LINES:e.lines+=a*(r/2);break;case i.LINE_STRIP:e.lines+=a*(r-1);break;case i.LINE_LOOP:e.lines+=a*r;break;case i.POINTS:e.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function _f(i,t,e){let n=new WeakMap,s=new se;function r(o,a,c){let l=o.morphTargetInfluences,d=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=d!==void 0?d.length:0,h=n.get(a);if(h===void 0||h.count!==f){let I=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",I)};h!==void 0&&h.texture.dispose();let m=a.morphAttributes.position!==void 0,p=a.morphAttributes.normal!==void 0,A=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],u=a.morphAttributes.normal||[],_=a.morphAttributes.color||[],M=0;m===!0&&(M=1),p===!0&&(M=2),A===!0&&(M=3);let y=a.attributes.position.count*M,U=1;y>t.maxTextureSize&&(U=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let b=new Float32Array(y*U*4*f),E=new Us(b,y,U,f);E.type=ln,E.needsUpdate=!0;let L=M*4;for(let v=0;v<f;v++){let T=g[v],H=u[v],B=_[v],G=y*U*4*v;for(let Q=0;Q<T.count;Q++){let W=Q*L;m===!0&&(s.fromBufferAttribute(T,Q),b[G+W+0]=s.x,b[G+W+1]=s.y,b[G+W+2]=s.z,b[G+W+3]=0),p===!0&&(s.fromBufferAttribute(H,Q),b[G+W+4]=s.x,b[G+W+5]=s.y,b[G+W+6]=s.z,b[G+W+7]=0),A===!0&&(s.fromBufferAttribute(B,Q),b[G+W+8]=s.x,b[G+W+9]=s.y,b[G+W+10]=s.z,b[G+W+11]=B.itemSize===4?s.w:1)}}h={count:f,texture:E,size:new qt(y,U)},n.set(a,h),a.addEventListener("dispose",I)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)c.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let m=0;for(let A=0;A<l.length;A++)m+=l[A];let p=a.morphTargetsRelative?1:1-m;c.getUniforms().setValue(i,"morphTargetBaseInfluence",p),c.getUniforms().setValue(i,"morphTargetInfluences",l)}c.getUniforms().setValue(i,"morphTargetsTexture",h.texture,e),c.getUniforms().setValue(i,"morphTargetsTextureSize",h.size)}return{update:r}}function Mf(i,t,e,n){let s=new WeakMap;function r(c){let l=n.render.frame,d=c.geometry,f=t.get(c,d);if(s.get(f)!==l&&(t.update(f),s.set(f,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",a)===!1&&c.addEventListener("dispose",a),s.get(c)!==l&&(e.update(c.instanceMatrix,i.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,i.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let h=c.skeleton;s.get(h)!==l&&(h.update(),s.set(h,l))}return f}function o(){s=new WeakMap}function a(c){let l=c.target;l.removeEventListener("dispose",a),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:o}}var ks=class extends De{constructor(t,e,n,s,r,o,a,c,l,d=xi){if(d!==xi&&d!==Si)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&d===xi&&(n=qn),n===void 0&&d===Si&&(n=Mi),super(null,s,r,o,a,c,d,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=a!==void 0?a:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jc=new De,fc=new ks(1,1),$c=new Us,tl=new Ma,el=new Os,pc=[],gc=[],mc=new Float32Array(16),Ac=new Float32Array(9),xc=new Float32Array(4);function Vi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=pc[s];if(r===void 0&&(r=new Float32Array(s),pc[s]=r),t!==0){n.toArray(r,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(r,a)}return r}function ce(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function le(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function js(i,t){let e=gc[t];e===void 0&&(e=new Int32Array(t),gc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Sf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function bf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2fv(this.addr,t),le(e,t)}}function Ef(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ce(e,t))return;i.uniform3fv(this.addr,t),le(e,t)}}function Tf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4fv(this.addr,t),le(e,t)}}function wf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;xc.set(n),i.uniformMatrix2fv(this.addr,!1,xc),le(e,n)}}function Vf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;Ac.set(n),i.uniformMatrix3fv(this.addr,!1,Ac),le(e,n)}}function Rf(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ce(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),le(e,t)}else{if(ce(e,n))return;mc.set(n),i.uniformMatrix4fv(this.addr,!1,mc),le(e,n)}}function Pf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2iv(this.addr,t),le(e,t)}}function Lf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3iv(this.addr,t),le(e,t)}}function Df(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4iv(this.addr,t),le(e,t)}}function Nf(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Ff(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ce(e,t))return;i.uniform2uiv(this.addr,t),le(e,t)}}function Of(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ce(e,t))return;i.uniform3uiv(this.addr,t),le(e,t)}}function Bf(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ce(e,t))return;i.uniform4uiv(this.addr,t),le(e,t)}}function zf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(fc.compareFunction=Yc,r=fc):r=Jc,e.setTexture2D(t||r,s)}function kf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||tl,s)}function Gf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||el,s)}function Hf(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||$c,s)}function Wf(i){switch(i){case 5126:return Sf;case 35664:return bf;case 35665:return Ef;case 35666:return Tf;case 35674:return wf;case 35675:return Vf;case 35676:return Rf;case 5124:case 35670:return Pf;case 35667:case 35671:return Uf;case 35668:case 35672:return Lf;case 35669:case 35673:return Df;case 5125:return Nf;case 36294:return Ff;case 36295:return Of;case 36296:return Bf;case 35678:case 36198:case 36298:case 36306:case 35682:return zf;case 35679:case 36299:case 36307:return kf;case 35680:case 36300:case 36308:case 36293:return Gf;case 36289:case 36303:case 36311:case 36292:return Hf}}function qf(i,t){i.uniform1fv(this.addr,t)}function Xf(i,t){let e=Vi(t,this.size,2);i.uniform2fv(this.addr,e)}function Yf(i,t){let e=Vi(t,this.size,3);i.uniform3fv(this.addr,e)}function Zf(i,t){let e=Vi(t,this.size,4);i.uniform4fv(this.addr,e)}function Kf(i,t){let e=Vi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Qf(i,t){let e=Vi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jf(i,t){let e=Vi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Jf(i,t){i.uniform1iv(this.addr,t)}function $f(i,t){i.uniform2iv(this.addr,t)}function tp(i,t){i.uniform3iv(this.addr,t)}function ep(i,t){i.uniform4iv(this.addr,t)}function np(i,t){i.uniform1uiv(this.addr,t)}function ip(i,t){i.uniform2uiv(this.addr,t)}function sp(i,t){i.uniform3uiv(this.addr,t)}function rp(i,t){i.uniform4uiv(this.addr,t)}function ap(i,t,e){let n=this.cache,s=t.length,r=js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let o=0;o!==s;++o)e.setTexture2D(t[o]||Jc,r[o])}function op(i,t,e){let n=this.cache,s=t.length,r=js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let o=0;o!==s;++o)e.setTexture3D(t[o]||tl,r[o])}function cp(i,t,e){let n=this.cache,s=t.length,r=js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let o=0;o!==s;++o)e.setTextureCube(t[o]||el,r[o])}function lp(i,t,e){let n=this.cache,s=t.length,r=js(e,s);ce(n,r)||(i.uniform1iv(this.addr,r),le(n,r));for(let o=0;o!==s;++o)e.setTexture2DArray(t[o]||$c,r[o])}function hp(i){switch(i){case 5126:return qf;case 35664:return Xf;case 35665:return Yf;case 35666:return Zf;case 35674:return Kf;case 35675:return Qf;case 35676:return jf;case 5124:case 35670:return Jf;case 35667:case 35671:return $f;case 35668:case 35672:return tp;case 35669:case 35673:return ep;case 5125:return np;case 36294:return ip;case 36295:return sp;case 36296:return rp;case 35678:case 36198:case 36298:case 36306:case 35682:return ap;case 35679:case 36299:case 36307:return op;case 35680:case 36300:case 36308:case 36293:return cp;case 36289:case 36303:case 36311:case 36292:return lp}}var Ta=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Wf(e.type)}},wa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hp(e.type)}},Va=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,o=s.length;r!==o;++r){let a=s[r];a.setValue(t,e[a.id],n)}}},Ur=/(\w+)(\])?(\[|\.)?/g;function Cc(i,t){i.seq.push(t),i.map[t.id]=t}function up(i,t,e){let n=i.name,s=n.length;for(Ur.lastIndex=0;;){let r=Ur.exec(n),o=Ur.lastIndex,a=r[1],c=r[2]==="]",l=r[3];if(c&&(a=a|0),l===void 0||l==="["&&o+2===s){Cc(e,l===void 0?new Ta(a,i,t):new wa(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new Va(a),Cc(e,f)),e=f}}}var yi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),o=t.getUniformLocation(e,r.name);up(r,o,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,o=e.length;r!==o;++r){let a=e[r],c=n[a.id];c.needsUpdate!==!1&&a.setValue(t,c.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let o=t[s];o.id in e&&n.push(o)}return n}};function yc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var dp=37297,fp=0;function pp(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let o=s;o<r;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var vc=new Vt;function gp(i){kt._getMatrix(vc,kt.workingColorSpace,i);let t=`mat3( ${vc.elements.map(e=>e.toFixed(4))} )`;switch(kt.getTransfer(i)){case Qs:return[t,"LinearTransferOETF"];case Zt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ic(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let o=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pp(i.getShaderSource(t),o)}else return s}function mp(i,t){let e=gp(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Ap(i,t){let e;switch(t){case kl:e="Linear";break;case Gl:e="Reinhard";break;case Hl:e="Cineon";break;case Wl:e="ACESFilmic";break;case Xl:e="AgX";break;case Yl:e="Neutral";break;case ql:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Is=new O;function xp(){kt.getLuminanceCoefficients(Is);let i=Is.x.toFixed(4),t=Is.y.toFixed(4),e=Is.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Cp(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bi).join(`
`)}function yp(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function vp(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),o=r.name,a=1;r.type===i.FLOAT_MAT2&&(a=2),r.type===i.FLOAT_MAT3&&(a=3),r.type===i.FLOAT_MAT4&&(a=4),e[o]={type:r.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Bi(i){return i!==""}function _c(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Mc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ip=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ra(i){return i.replace(Ip,Mp)}var _p=new Map;function Mp(i,t){let e=Pt[t];if(e===void 0){let n=_p.get(t);if(n!==void 0)e=Pt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Ra(e)}var Sp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(i){return i.replace(Sp,bp)}function bp(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function bc(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function Ep(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Uc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===an&&(t="SHADOWMAP_TYPE_VSM"),t}function Tp(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ii:case _i:t="ENVMAP_TYPE_CUBE";break;case Ks:t="ENVMAP_TYPE_CUBE_UV";break}return t}function wp(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case _i:t="ENVMAP_MODE_REFRACTION";break}return t}function Vp(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Lc:t="ENVMAP_BLENDING_MULTIPLY";break;case Bl:t="ENVMAP_BLENDING_MIX";break;case zl:t="ENVMAP_BLENDING_ADD";break}return t}function Rp(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Pp(i,t,e,n){let s=i.getContext(),r=e.defines,o=e.vertexShader,a=e.fragmentShader,c=Ep(e),l=Tp(e),d=wp(e),f=Vp(e),h=Rp(e),m=Cp(e),p=yp(r),A=s.createProgram(),g,u,_=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bi).join(`
`),g.length>0&&(g+=`
`),u=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p].filter(Bi).join(`
`),u.length>0&&(u+=`
`)):(g=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+d:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bi).join(`
`),u=[bc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,p,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+d:"",e.envMap?"#define "+f:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Sn?"#define TONE_MAPPING":"",e.toneMapping!==Sn?Pt.tonemapping_pars_fragment:"",e.toneMapping!==Sn?Ap("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Pt.colorspace_pars_fragment,mp("linearToOutputTexel",e.outputColorSpace),xp(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bi).join(`
`)),o=Ra(o),o=_c(o,e),o=Mc(o,e),a=Ra(a),a=_c(a,e),a=Mc(a,e),o=Sc(o),a=Sc(a),e.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,u=["#define varying in",e.glslVersion===zo?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===zo?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+u);let M=_+g+o,y=_+u+a,U=yc(s,s.VERTEX_SHADER,M),b=yc(s,s.FRAGMENT_SHADER,y);s.attachShader(A,U),s.attachShader(A,b),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function E(T){if(i.debug.checkShaderErrors){let H=s.getProgramInfoLog(A).trim(),B=s.getShaderInfoLog(U).trim(),G=s.getShaderInfoLog(b).trim(),Q=!0,W=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(Q=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,A,U,b);else{let $=Ic(s,U,"vertex"),k=Ic(s,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+$+`
`+k)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(B===""||G==="")&&(W=!1);W&&(T.diagnostics={runnable:Q,programLog:H,vertexShader:{log:B,prefix:g},fragmentShader:{log:G,prefix:u}})}s.deleteShader(U),s.deleteShader(b),L=new yi(s,A),I=vp(s,A)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let I;this.getAttributes=function(){return I===void 0&&E(this),I};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(A,dp)),v},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=fp++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=U,this.fragmentShader=b,this}var Up=0,Pa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(s)===!1&&(o.add(s),s.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new Ua(t),e.set(t,n)),n}},Ua=class{constructor(t){this.id=Up++,this.code=t,this.usedTimes=0}};function Lp(i,t,e,n,s,r,o){let a=new Ls,c=new Pa,l=new Set,d=[],f=s.logarithmicDepthBuffer,h=s.vertexTextures,m=s.precision,p={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(I){return l.add(I),I===0?"uv":`uv${I}`}function g(I,v,T,H,B){let G=H.fog,Q=B.geometry,W=I.isMeshStandardMaterial?H.environment:null,$=(I.isMeshStandardMaterial?e:t).get(I.envMap||W),k=$&&$.mapping===Ks?$.image.height:null,it=p[I.type];I.precision!==null&&(m=s.getMaxPrecision(I.precision),m!==I.precision&&console.warn("THREE.WebGLProgram.getParameters:",I.precision,"not supported, using",m,"instead."));let lt=Q.morphAttributes.position||Q.morphAttributes.normal||Q.morphAttributes.color,yt=lt!==void 0?lt.length:0,Ut=0;Q.morphAttributes.position!==void 0&&(Ut=1),Q.morphAttributes.normal!==void 0&&(Ut=2),Q.morphAttributes.color!==void 0&&(Ut=3);let Kt,X,tt,mt;if(it){let Yt=Xe[it];Kt=Yt.vertexShader,X=Yt.fragmentShader}else Kt=I.vertexShader,X=I.fragmentShader,c.update(I),tt=c.getVertexShaderID(I),mt=c.getFragmentShaderID(I);let st=i.getRenderTarget(),Mt=i.state.buffers.depth.getReversed(),Et=B.isInstancedMesh===!0,Lt=B.isBatchedMesh===!0,ne=!!I.map,Bt=!!I.matcap,re=!!$,P=!!I.aoMap,we=!!I.lightMap,Dt=!!I.bumpMap,Nt=!!I.normalMap,It=!!I.displacementMap,Jt=!!I.emissiveMap,vt=!!I.metalnessMap,S=!!I.roughnessMap,x=I.anisotropy>0,D=I.clearcoat>0,Y=I.dispersion>0,K=I.iridescence>0,q=I.sheen>0,At=I.transmission>0,rt=x&&!!I.anisotropyMap,ht=D&&!!I.clearcoatMap,zt=D&&!!I.clearcoatNormalMap,j=D&&!!I.clearcoatRoughnessMap,ut=K&&!!I.iridescenceMap,_t=K&&!!I.iridescenceThicknessMap,St=q&&!!I.sheenColorMap,dt=q&&!!I.sheenRoughnessMap,Ft=!!I.specularMap,Rt=!!I.specularColorMap,Qt=!!I.specularIntensityMap,w=At&&!!I.transmissionMap,nt=At&&!!I.thicknessMap,z=!!I.gradientMap,Z=!!I.alphaMap,ct=I.alphaTest>0,at=!!I.alphaHash,Tt=!!I.extensions,ie=Sn;I.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(ie=i.toneMapping);let de={shaderID:it,shaderType:I.type,shaderName:I.name,vertexShader:Kt,fragmentShader:X,defines:I.defines,customVertexShaderID:tt,customFragmentShaderID:mt,isRawShaderMaterial:I.isRawShaderMaterial===!0,glslVersion:I.glslVersion,precision:m,batching:Lt,batchingColor:Lt&&B._colorsTexture!==null,instancing:Et,instancingColor:Et&&B.instanceColor!==null,instancingMorph:Et&&B.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:st===null?i.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:wi,alphaToCoverage:!!I.alphaToCoverage,map:ne,matcap:Bt,envMap:re,envMapMode:re&&$.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:we,bumpMap:Dt,normalMap:Nt,displacementMap:h&&It,emissiveMap:Jt,normalMapObjectSpace:Nt&&I.normalMapType===jl,normalMapTangentSpace:Nt&&I.normalMapType===Xc,metalnessMap:vt,roughnessMap:S,anisotropy:x,anisotropyMap:rt,clearcoat:D,clearcoatMap:ht,clearcoatNormalMap:zt,clearcoatRoughnessMap:j,dispersion:Y,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:q,sheenColorMap:St,sheenRoughnessMap:dt,specularMap:Ft,specularColorMap:Rt,specularIntensityMap:Qt,transmission:At,transmissionMap:w,thicknessMap:nt,gradientMap:z,opaque:I.transparent===!1&&I.blending===Ai&&I.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:at,combine:I.combine,mapUv:ne&&A(I.map.channel),aoMapUv:P&&A(I.aoMap.channel),lightMapUv:we&&A(I.lightMap.channel),bumpMapUv:Dt&&A(I.bumpMap.channel),normalMapUv:Nt&&A(I.normalMap.channel),displacementMapUv:It&&A(I.displacementMap.channel),emissiveMapUv:Jt&&A(I.emissiveMap.channel),metalnessMapUv:vt&&A(I.metalnessMap.channel),roughnessMapUv:S&&A(I.roughnessMap.channel),anisotropyMapUv:rt&&A(I.anisotropyMap.channel),clearcoatMapUv:ht&&A(I.clearcoatMap.channel),clearcoatNormalMapUv:zt&&A(I.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&A(I.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&A(I.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&A(I.iridescenceThicknessMap.channel),sheenColorMapUv:St&&A(I.sheenColorMap.channel),sheenRoughnessMapUv:dt&&A(I.sheenRoughnessMap.channel),specularMapUv:Ft&&A(I.specularMap.channel),specularColorMapUv:Rt&&A(I.specularColorMap.channel),specularIntensityMapUv:Qt&&A(I.specularIntensityMap.channel),transmissionMapUv:w&&A(I.transmissionMap.channel),thicknessMapUv:nt&&A(I.thicknessMap.channel),alphaMapUv:Z&&A(I.alphaMap.channel),vertexTangents:!!Q.attributes.tangent&&(Nt||x),vertexColors:I.vertexColors,vertexAlphas:I.vertexColors===!0&&!!Q.attributes.color&&Q.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!Q.attributes.uv&&(ne||Z),fog:!!G,useFog:I.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:I.flatShading===!0,sizeAttenuation:I.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:Mt,skinning:B.isSkinnedMesh===!0,morphTargets:Q.morphAttributes.position!==void 0,morphNormals:Q.morphAttributes.normal!==void 0,morphColors:Q.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:I.dithering,shadowMapEnabled:i.shadowMap.enabled&&T.length>0,shadowMapType:i.shadowMap.type,toneMapping:ie,decodeVideoTexture:ne&&I.map.isVideoTexture===!0&&kt.getTransfer(I.map.colorSpace)===Zt,decodeVideoTextureEmissive:Jt&&I.emissiveMap.isVideoTexture===!0&&kt.getTransfer(I.emissiveMap.colorSpace)===Zt,premultipliedAlpha:I.premultipliedAlpha,doubleSided:I.side===cn,flipSided:I.side===Ie,useDepthPacking:I.depthPacking>=0,depthPacking:I.depthPacking||0,index0AttributeName:I.index0AttributeName,extensionClipCullDistance:Tt&&I.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Tt&&I.extensions.multiDraw===!0||Lt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:I.customProgramCacheKey()};return de.vertexUv1s=l.has(1),de.vertexUv2s=l.has(2),de.vertexUv3s=l.has(3),l.clear(),de}function u(I){let v=[];if(I.shaderID?v.push(I.shaderID):(v.push(I.customVertexShaderID),v.push(I.customFragmentShaderID)),I.defines!==void 0)for(let T in I.defines)v.push(T),v.push(I.defines[T]);return I.isRawShaderMaterial===!1&&(_(v,I),M(v,I),v.push(i.outputColorSpace)),v.push(I.customProgramCacheKey),v.join()}function _(I,v){I.push(v.precision),I.push(v.outputColorSpace),I.push(v.envMapMode),I.push(v.envMapCubeUVHeight),I.push(v.mapUv),I.push(v.alphaMapUv),I.push(v.lightMapUv),I.push(v.aoMapUv),I.push(v.bumpMapUv),I.push(v.normalMapUv),I.push(v.displacementMapUv),I.push(v.emissiveMapUv),I.push(v.metalnessMapUv),I.push(v.roughnessMapUv),I.push(v.anisotropyMapUv),I.push(v.clearcoatMapUv),I.push(v.clearcoatNormalMapUv),I.push(v.clearcoatRoughnessMapUv),I.push(v.iridescenceMapUv),I.push(v.iridescenceThicknessMapUv),I.push(v.sheenColorMapUv),I.push(v.sheenRoughnessMapUv),I.push(v.specularMapUv),I.push(v.specularColorMapUv),I.push(v.specularIntensityMapUv),I.push(v.transmissionMapUv),I.push(v.thicknessMapUv),I.push(v.combine),I.push(v.fogExp2),I.push(v.sizeAttenuation),I.push(v.morphTargetsCount),I.push(v.morphAttributeCount),I.push(v.numDirLights),I.push(v.numPointLights),I.push(v.numSpotLights),I.push(v.numSpotLightMaps),I.push(v.numHemiLights),I.push(v.numRectAreaLights),I.push(v.numDirLightShadows),I.push(v.numPointLightShadows),I.push(v.numSpotLightShadows),I.push(v.numSpotLightShadowsWithMaps),I.push(v.numLightProbes),I.push(v.shadowMapType),I.push(v.toneMapping),I.push(v.numClippingPlanes),I.push(v.numClipIntersection),I.push(v.depthPacking)}function M(I,v){a.disableAll(),v.supportsVertexTextures&&a.enable(0),v.instancing&&a.enable(1),v.instancingColor&&a.enable(2),v.instancingMorph&&a.enable(3),v.matcap&&a.enable(4),v.envMap&&a.enable(5),v.normalMapObjectSpace&&a.enable(6),v.normalMapTangentSpace&&a.enable(7),v.clearcoat&&a.enable(8),v.iridescence&&a.enable(9),v.alphaTest&&a.enable(10),v.vertexColors&&a.enable(11),v.vertexAlphas&&a.enable(12),v.vertexUv1s&&a.enable(13),v.vertexUv2s&&a.enable(14),v.vertexUv3s&&a.enable(15),v.vertexTangents&&a.enable(16),v.anisotropy&&a.enable(17),v.alphaHash&&a.enable(18),v.batching&&a.enable(19),v.dispersion&&a.enable(20),v.batchingColor&&a.enable(21),I.push(a.mask),a.disableAll(),v.fog&&a.enable(0),v.useFog&&a.enable(1),v.flatShading&&a.enable(2),v.logarithmicDepthBuffer&&a.enable(3),v.reverseDepthBuffer&&a.enable(4),v.skinning&&a.enable(5),v.morphTargets&&a.enable(6),v.morphNormals&&a.enable(7),v.morphColors&&a.enable(8),v.premultipliedAlpha&&a.enable(9),v.shadowMapEnabled&&a.enable(10),v.doubleSided&&a.enable(11),v.flipSided&&a.enable(12),v.useDepthPacking&&a.enable(13),v.dithering&&a.enable(14),v.transmission&&a.enable(15),v.sheen&&a.enable(16),v.opaque&&a.enable(17),v.pointsUvs&&a.enable(18),v.decodeVideoTexture&&a.enable(19),v.decodeVideoTextureEmissive&&a.enable(20),v.alphaToCoverage&&a.enable(21),I.push(a.mask)}function y(I){let v=p[I.type],T;if(v){let H=Xe[v];T=_h.clone(H.uniforms)}else T=I.uniforms;return T}function U(I,v){let T;for(let H=0,B=d.length;H<B;H++){let G=d[H];if(G.cacheKey===v){T=G,++T.usedTimes;break}}return T===void 0&&(T=new Pp(i,v,I,r),d.push(T)),T}function b(I){if(--I.usedTimes===0){let v=d.indexOf(I);d[v]=d[d.length-1],d.pop(),I.destroy()}}function E(I){c.remove(I)}function L(){c.dispose()}return{getParameters:g,getProgramCacheKey:u,getUniforms:y,acquireProgram:U,releaseProgram:b,releaseShaderCache:E,programs:d,dispose:L}}function Dp(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function s(o,a,c){i.get(o)[a]=c}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Np(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Ec(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Tc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function o(f,h,m,p,A,g){let u=i[t];return u===void 0?(u={id:f.id,object:f,geometry:h,material:m,groupOrder:p,renderOrder:f.renderOrder,z:A,group:g},i[t]=u):(u.id=f.id,u.object=f,u.geometry=h,u.material=m,u.groupOrder=p,u.renderOrder=f.renderOrder,u.z=A,u.group=g),t++,u}function a(f,h,m,p,A,g){let u=o(f,h,m,p,A,g);m.transmission>0?n.push(u):m.transparent===!0?s.push(u):e.push(u)}function c(f,h,m,p,A,g){let u=o(f,h,m,p,A,g);m.transmission>0?n.unshift(u):m.transparent===!0?s.unshift(u):e.unshift(u)}function l(f,h){e.length>1&&e.sort(f||Np),n.length>1&&n.sort(h||Ec),s.length>1&&s.sort(h||Ec)}function d(){for(let f=t,h=i.length;f<h;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:a,unshift:c,finish:d,sort:l}}function Fp(){let i=new WeakMap;function t(n,s){let r=i.get(n),o;return r===void 0?(o=new Tc,i.set(n,[o])):s>=r.length?(o=new Tc,r.push(o)):o=r[s],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function Op(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new Ot};break;case"SpotLight":e={position:new O,direction:new O,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new O,halfWidth:new O,halfHeight:new O};break}return i[t.id]=e,e}}}function Bp(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var zp=0;function kp(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Gp(i){let t=new Op,e=Bp(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new O);let s=new O,r=new ae,o=new ae;function a(l){let d=0,f=0,h=0;for(let I=0;I<9;I++)n.probe[I].set(0,0,0);let m=0,p=0,A=0,g=0,u=0,_=0,M=0,y=0,U=0,b=0,E=0;l.sort(kp);for(let I=0,v=l.length;I<v;I++){let T=l[I],H=T.color,B=T.intensity,G=T.distance,Q=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)d+=H.r*B,f+=H.g*B,h+=H.b*B;else if(T.isLightProbe){for(let W=0;W<9;W++)n.probe[W].addScaledVector(T.sh.coefficients[W],B);E++}else if(T.isDirectionalLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let $=T.shadow,k=e.get(T);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.directionalShadow[m]=k,n.directionalShadowMap[m]=Q,n.directionalShadowMatrix[m]=T.shadow.matrix,_++}n.directional[m]=W,m++}else if(T.isSpotLight){let W=t.get(T);W.position.setFromMatrixPosition(T.matrixWorld),W.color.copy(H).multiplyScalar(B),W.distance=G,W.coneCos=Math.cos(T.angle),W.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),W.decay=T.decay,n.spot[A]=W;let $=T.shadow;if(T.map&&(n.spotLightMap[U]=T.map,U++,$.updateMatrices(T),T.castShadow&&b++),n.spotLightMatrix[A]=$.matrix,T.castShadow){let k=e.get(T);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,n.spotShadow[A]=k,n.spotShadowMap[A]=Q,y++}A++}else if(T.isRectAreaLight){let W=t.get(T);W.color.copy(H).multiplyScalar(B),W.halfWidth.set(T.width*.5,0,0),W.halfHeight.set(0,T.height*.5,0),n.rectArea[g]=W,g++}else if(T.isPointLight){let W=t.get(T);if(W.color.copy(T.color).multiplyScalar(T.intensity),W.distance=T.distance,W.decay=T.decay,T.castShadow){let $=T.shadow,k=e.get(T);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,n.pointShadow[p]=k,n.pointShadowMap[p]=Q,n.pointShadowMatrix[p]=T.shadow.matrix,M++}n.point[p]=W,p++}else if(T.isHemisphereLight){let W=t.get(T);W.skyColor.copy(T.color).multiplyScalar(B),W.groundColor.copy(T.groundColor).multiplyScalar(B),n.hemi[u]=W,u++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=et.LTC_FLOAT_1,n.rectAreaLTC2=et.LTC_FLOAT_2):(n.rectAreaLTC1=et.LTC_HALF_1,n.rectAreaLTC2=et.LTC_HALF_2)),n.ambient[0]=d,n.ambient[1]=f,n.ambient[2]=h;let L=n.hash;(L.directionalLength!==m||L.pointLength!==p||L.spotLength!==A||L.rectAreaLength!==g||L.hemiLength!==u||L.numDirectionalShadows!==_||L.numPointShadows!==M||L.numSpotShadows!==y||L.numSpotMaps!==U||L.numLightProbes!==E)&&(n.directional.length=m,n.spot.length=A,n.rectArea.length=g,n.point.length=p,n.hemi.length=u,n.directionalShadow.length=_,n.directionalShadowMap.length=_,n.pointShadow.length=M,n.pointShadowMap.length=M,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=_,n.pointShadowMatrix.length=M,n.spotLightMatrix.length=y+U-b,n.spotLightMap.length=U,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=E,L.directionalLength=m,L.pointLength=p,L.spotLength=A,L.rectAreaLength=g,L.hemiLength=u,L.numDirectionalShadows=_,L.numPointShadows=M,L.numSpotShadows=y,L.numSpotMaps=U,L.numLightProbes=E,n.version=zp++)}function c(l,d){let f=0,h=0,m=0,p=0,A=0,g=d.matrixWorldInverse;for(let u=0,_=l.length;u<_;u++){let M=l[u];if(M.isDirectionalLight){let y=n.directional[f];y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),f++}else if(M.isSpotLight){let y=n.spot[m];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),y.direction.setFromMatrixPosition(M.matrixWorld),s.setFromMatrixPosition(M.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(g),m++}else if(M.isRectAreaLight){let y=n.rectArea[p];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),o.identity(),r.copy(M.matrixWorld),r.premultiply(g),o.extractRotation(r),y.halfWidth.set(M.width*.5,0,0),y.halfHeight.set(0,M.height*.5,0),y.halfWidth.applyMatrix4(o),y.halfHeight.applyMatrix4(o),p++}else if(M.isPointLight){let y=n.point[h];y.position.setFromMatrixPosition(M.matrixWorld),y.position.applyMatrix4(g),h++}else if(M.isHemisphereLight){let y=n.hemi[A];y.direction.setFromMatrixPosition(M.matrixWorld),y.direction.transformDirection(g),A++}}}return{setup:a,setupView:c,state:n}}function wc(i){let t=new Gp(i),e=[],n=[];function s(d){l.camera=d,e.length=0,n.length=0}function r(d){e.push(d)}function o(d){n.push(d)}function a(){t.setup(e)}function c(d){t.setupView(e,d)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:a,setupLightsView:c,pushLight:r,pushShadow:o}}function Hp(i){let t=new WeakMap;function e(s,r=0){let o=t.get(s),a;return o===void 0?(a=new wc(i),t.set(s,[a])):r>=o.length?(a=new wc(i),o.push(a)):a=o[r],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var La=class extends Yn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Kl,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Da=class extends Yn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wp=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,qp=`uniform sampler2D shadow_pass;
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
}`;function Xp(i,t,e){let n=new Hi,s=new qt,r=new qt,o=new se,a=new La({depthPacking:Ql}),c=new Da,l={},d=e.maxTextureSize,f={[bn]:Ie,[Ie]:bn,[cn]:cn},h=new Ke({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Wp,fragmentShader:qp}),m=h.clone();m.defines.HORIZONTAL_PASS=1;let p=new wn;p.setAttribute("position",new Ue(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Ae(p,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Uc;let u=this.type;this.render=function(b,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let I=i.getRenderTarget(),v=i.getActiveCubeFace(),T=i.getActiveMipmapLevel(),H=i.state;H.setBlending(Mn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let B=u!==an&&this.type===an,G=u===an&&this.type!==an;for(let Q=0,W=b.length;Q<W;Q++){let $=b[Q],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;s.copy(k.mapSize);let it=k.getFrameExtents();if(s.multiply(it),r.copy(k.mapSize),(s.x>d||s.y>d)&&(s.x>d&&(r.x=Math.floor(d/it.x),s.x=r.x*it.x,k.mapSize.x=r.x),s.y>d&&(r.y=Math.floor(d/it.y),s.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||B===!0||G===!0){let yt=this.type!==an?{minFilter:He,magFilter:He}:{};k.map!==null&&k.map.dispose(),k.map=new pn(s.x,s.y,yt),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}i.setRenderTarget(k.map),i.clear();let lt=k.getViewportCount();for(let yt=0;yt<lt;yt++){let Ut=k.getViewport(yt);o.set(r.x*Ut.x,r.y*Ut.y,r.x*Ut.z,r.y*Ut.w),H.viewport(o),k.updateMatrices($,yt),n=k.getFrustum(),y(E,L,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===an&&_(k,L),k.needsUpdate=!1}u=this.type,g.needsUpdate=!1,i.setRenderTarget(I,v,T)};function _(b,E){let L=t.update(A);h.defines.VSM_SAMPLES!==b.blurSamples&&(h.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,h.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new pn(s.x,s.y)),h.uniforms.shadow_pass.value=b.map.texture,h.uniforms.resolution.value=b.mapSize,h.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(E,null,L,h,A,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(E,null,L,m,A,null)}function M(b,E,L,I){let v=null,T=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(T!==void 0)v=T;else if(v=L.isPointLight===!0?c:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let H=v.uuid,B=E.uuid,G=l[H];G===void 0&&(G={},l[H]=G);let Q=G[B];Q===void 0&&(Q=v.clone(),G[B]=Q,E.addEventListener("dispose",U)),v=Q}if(v.visible=E.visible,v.wireframe=E.wireframe,I===an?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let H=i.properties.get(v);H.light=L}return v}function y(b,E,L,I,v){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===an)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let B=t.update(b),G=b.material;if(Array.isArray(G)){let Q=B.groups;for(let W=0,$=Q.length;W<$;W++){let k=Q[W],it=G[k.materialIndex];if(it&&it.visible){let lt=M(b,it,I,v);b.onBeforeShadow(i,b,E,L,B,lt,k),i.renderBufferDirect(L,null,B,lt,b,k),b.onAfterShadow(i,b,E,L,B,lt,k)}}}else if(G.visible){let Q=M(b,G,I,v);b.onBeforeShadow(i,b,E,L,B,Q,null),i.renderBufferDirect(L,null,B,Q,b,null),b.onAfterShadow(i,b,E,L,B,Q,null)}}let H=b.children;for(let B=0,G=H.length;B<G;B++)y(H[B],E,L,I,v)}function U(b){b.target.removeEventListener("dispose",U);for(let L in l){let I=l[L],v=b.target.uuid;v in I&&(I[v].dispose(),delete I[v])}}}var Yp={[Fr]:Or,[Br]:Gr,[zr]:Hr,[vi]:kr,[Or]:Fr,[Gr]:Br,[Hr]:zr,[kr]:vi};function Zp(i,t){function e(){let w=!1,nt=new se,z=null,Z=new se(0,0,0,0);return{setMask:function(ct){z!==ct&&!w&&(i.colorMask(ct,ct,ct,ct),z=ct)},setLocked:function(ct){w=ct},setClear:function(ct,at,Tt,ie,de){de===!0&&(ct*=ie,at*=ie,Tt*=ie),nt.set(ct,at,Tt,ie),Z.equals(nt)===!1&&(i.clearColor(ct,at,Tt,ie),Z.copy(nt))},reset:function(){w=!1,z=null,Z.set(-1,0,0,0)}}}function n(){let w=!1,nt=!1,z=null,Z=null,ct=null;return{setReversed:function(at){if(nt!==at){let Tt=t.get("EXT_clip_control");nt?Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.ZERO_TO_ONE_EXT):Tt.clipControlEXT(Tt.LOWER_LEFT_EXT,Tt.NEGATIVE_ONE_TO_ONE_EXT);let ie=ct;ct=null,this.setClear(ie)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(i.DEPTH_TEST):Mt(i.DEPTH_TEST)},setMask:function(at){z!==at&&!w&&(i.depthMask(at),z=at)},setFunc:function(at){if(nt&&(at=Yp[at]),Z!==at){switch(at){case Fr:i.depthFunc(i.NEVER);break;case Or:i.depthFunc(i.ALWAYS);break;case Br:i.depthFunc(i.LESS);break;case vi:i.depthFunc(i.LEQUAL);break;case zr:i.depthFunc(i.EQUAL);break;case kr:i.depthFunc(i.GEQUAL);break;case Gr:i.depthFunc(i.GREATER);break;case Hr:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=at}},setLocked:function(at){w=at},setClear:function(at){ct!==at&&(nt&&(at=1-at),i.clearDepth(at),ct=at)},reset:function(){w=!1,z=null,Z=null,ct=null,nt=!1}}}function s(){let w=!1,nt=null,z=null,Z=null,ct=null,at=null,Tt=null,ie=null,de=null;return{setTest:function(Yt){w||(Yt?st(i.STENCIL_TEST):Mt(i.STENCIL_TEST))},setMask:function(Yt){nt!==Yt&&!w&&(i.stencilMask(Yt),nt=Yt)},setFunc:function(Yt,Fe,Je){(z!==Yt||Z!==Fe||ct!==Je)&&(i.stencilFunc(Yt,Fe,Je),z=Yt,Z=Fe,ct=Je)},setOp:function(Yt,Fe,Je){(at!==Yt||Tt!==Fe||ie!==Je)&&(i.stencilOp(Yt,Fe,Je),at=Yt,Tt=Fe,ie=Je)},setLocked:function(Yt){w=Yt},setClear:function(Yt){de!==Yt&&(i.clearStencil(Yt),de=Yt)},reset:function(){w=!1,nt=null,z=null,Z=null,ct=null,at=null,Tt=null,ie=null,de=null}}}let r=new e,o=new n,a=new s,c=new WeakMap,l=new WeakMap,d={},f={},h=new WeakMap,m=[],p=null,A=!1,g=null,u=null,_=null,M=null,y=null,U=null,b=null,E=new Ot(0,0,0),L=0,I=!1,v=null,T=null,H=null,B=null,G=null,Q=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,$=0,k=i.getParameter(i.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),W=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),W=$>=2);let it=null,lt={},yt=i.getParameter(i.SCISSOR_BOX),Ut=i.getParameter(i.VIEWPORT),Kt=new se().fromArray(yt),X=new se().fromArray(Ut);function tt(w,nt,z,Z){let ct=new Uint8Array(4),at=i.createTexture();i.bindTexture(w,at),i.texParameteri(w,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(w,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Tt=0;Tt<z;Tt++)w===i.TEXTURE_3D||w===i.TEXTURE_2D_ARRAY?i.texImage3D(nt,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ct):i.texImage2D(nt+Tt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ct);return at}let mt={};mt[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),mt[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),mt[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),mt[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),o.setClear(1),a.setClear(0),st(i.DEPTH_TEST),o.setFunc(vi),Dt(!1),Nt(Ro),st(i.CULL_FACE),P(Mn);function st(w){d[w]!==!0&&(i.enable(w),d[w]=!0)}function Mt(w){d[w]!==!1&&(i.disable(w),d[w]=!1)}function Et(w,nt){return f[w]!==nt?(i.bindFramebuffer(w,nt),f[w]=nt,w===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=nt),w===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=nt),!0):!1}function Lt(w,nt){let z=m,Z=!1;if(w){z=h.get(nt),z===void 0&&(z=[],h.set(nt,z));let ct=w.textures;if(z.length!==ct.length||z[0]!==i.COLOR_ATTACHMENT0){for(let at=0,Tt=ct.length;at<Tt;at++)z[at]=i.COLOR_ATTACHMENT0+at;z.length=ct.length,Z=!0}}else z[0]!==i.BACK&&(z[0]=i.BACK,Z=!0);Z&&i.drawBuffers(z)}function ne(w){return p!==w?(i.useProgram(w),p=w,!0):!1}let Bt={[zn]:i.FUNC_ADD,[Il]:i.FUNC_SUBTRACT,[_l]:i.FUNC_REVERSE_SUBTRACT};Bt[Ml]=i.MIN,Bt[Sl]=i.MAX;let re={[bl]:i.ZERO,[El]:i.ONE,[Tl]:i.SRC_COLOR,[Dr]:i.SRC_ALPHA,[Ll]:i.SRC_ALPHA_SATURATE,[Pl]:i.DST_COLOR,[Vl]:i.DST_ALPHA,[wl]:i.ONE_MINUS_SRC_COLOR,[Nr]:i.ONE_MINUS_SRC_ALPHA,[Ul]:i.ONE_MINUS_DST_COLOR,[Rl]:i.ONE_MINUS_DST_ALPHA,[Dl]:i.CONSTANT_COLOR,[Nl]:i.ONE_MINUS_CONSTANT_COLOR,[Fl]:i.CONSTANT_ALPHA,[Ol]:i.ONE_MINUS_CONSTANT_ALPHA};function P(w,nt,z,Z,ct,at,Tt,ie,de,Yt){if(w===Mn){A===!0&&(Mt(i.BLEND),A=!1);return}if(A===!1&&(st(i.BLEND),A=!0),w!==vl){if(w!==g||Yt!==I){if((u!==zn||y!==zn)&&(i.blendEquation(i.FUNC_ADD),u=zn,y=zn),Yt)switch(w){case Ai:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.ONE,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}else switch(w){case Ai:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Po:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Uo:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Lo:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",w);break}_=null,M=null,U=null,b=null,E.set(0,0,0),L=0,g=w,I=Yt}return}ct=ct||nt,at=at||z,Tt=Tt||Z,(nt!==u||ct!==y)&&(i.blendEquationSeparate(Bt[nt],Bt[ct]),u=nt,y=ct),(z!==_||Z!==M||at!==U||Tt!==b)&&(i.blendFuncSeparate(re[z],re[Z],re[at],re[Tt]),_=z,M=Z,U=at,b=Tt),(ie.equals(E)===!1||de!==L)&&(i.blendColor(ie.r,ie.g,ie.b,de),E.copy(ie),L=de),g=w,I=!1}function we(w,nt){w.side===cn?Mt(i.CULL_FACE):st(i.CULL_FACE);let z=w.side===Ie;nt&&(z=!z),Dt(z),w.blending===Ai&&w.transparent===!1?P(Mn):P(w.blending,w.blendEquation,w.blendSrc,w.blendDst,w.blendEquationAlpha,w.blendSrcAlpha,w.blendDstAlpha,w.blendColor,w.blendAlpha,w.premultipliedAlpha),o.setFunc(w.depthFunc),o.setTest(w.depthTest),o.setMask(w.depthWrite),r.setMask(w.colorWrite);let Z=w.stencilWrite;a.setTest(Z),Z&&(a.setMask(w.stencilWriteMask),a.setFunc(w.stencilFunc,w.stencilRef,w.stencilFuncMask),a.setOp(w.stencilFail,w.stencilZFail,w.stencilZPass)),Jt(w.polygonOffset,w.polygonOffsetFactor,w.polygonOffsetUnits),w.alphaToCoverage===!0?st(i.SAMPLE_ALPHA_TO_COVERAGE):Mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Dt(w){v!==w&&(w?i.frontFace(i.CW):i.frontFace(i.CCW),v=w)}function Nt(w){w!==xl?(st(i.CULL_FACE),w!==T&&(w===Ro?i.cullFace(i.BACK):w===Cl?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):Mt(i.CULL_FACE),T=w}function It(w){w!==H&&(W&&i.lineWidth(w),H=w)}function Jt(w,nt,z){w?(st(i.POLYGON_OFFSET_FILL),(B!==nt||G!==z)&&(i.polygonOffset(nt,z),B=nt,G=z)):Mt(i.POLYGON_OFFSET_FILL)}function vt(w){w?st(i.SCISSOR_TEST):Mt(i.SCISSOR_TEST)}function S(w){w===void 0&&(w=i.TEXTURE0+Q-1),it!==w&&(i.activeTexture(w),it=w)}function x(w,nt,z){z===void 0&&(it===null?z=i.TEXTURE0+Q-1:z=it);let Z=lt[z];Z===void 0&&(Z={type:void 0,texture:void 0},lt[z]=Z),(Z.type!==w||Z.texture!==nt)&&(it!==z&&(i.activeTexture(z),it=z),i.bindTexture(w,nt||mt[w]),Z.type=w,Z.texture=nt)}function D(){let w=lt[it];w!==void 0&&w.type!==void 0&&(i.bindTexture(w.type,null),w.type=void 0,w.texture=void 0)}function Y(){try{i.compressedTexImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function K(){try{i.compressedTexImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function q(){try{i.texSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function At(){try{i.texSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function rt(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ht(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function zt(){try{i.texStorage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function j(){try{i.texStorage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function ut(){try{i.texImage2D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function _t(){try{i.texImage3D.apply(i,arguments)}catch(w){console.error("THREE.WebGLState:",w)}}function St(w){Kt.equals(w)===!1&&(i.scissor(w.x,w.y,w.z,w.w),Kt.copy(w))}function dt(w){X.equals(w)===!1&&(i.viewport(w.x,w.y,w.z,w.w),X.copy(w))}function Ft(w,nt){let z=l.get(nt);z===void 0&&(z=new WeakMap,l.set(nt,z));let Z=z.get(w);Z===void 0&&(Z=i.getUniformBlockIndex(nt,w.name),z.set(w,Z))}function Rt(w,nt){let Z=l.get(nt).get(w);c.get(nt)!==Z&&(i.uniformBlockBinding(nt,Z,w.__bindingPointIndex),c.set(nt,Z))}function Qt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),d={},it=null,lt={},f={},h=new WeakMap,m=[],p=null,A=!1,g=null,u=null,_=null,M=null,y=null,U=null,b=null,E=new Ot(0,0,0),L=0,I=!1,v=null,T=null,H=null,B=null,G=null,Kt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),o.reset(),a.reset()}return{buffers:{color:r,depth:o,stencil:a},enable:st,disable:Mt,bindFramebuffer:Et,drawBuffers:Lt,useProgram:ne,setBlending:P,setMaterial:we,setFlipSided:Dt,setCullFace:Nt,setLineWidth:It,setPolygonOffset:Jt,setScissorTest:vt,activeTexture:S,bindTexture:x,unbindTexture:D,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:ut,texImage3D:_t,updateUBOMapping:Ft,uniformBlockBinding:Rt,texStorage2D:zt,texStorage3D:j,texSubImage2D:q,texSubImage3D:At,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:St,viewport:dt,reset:Qt}}function Vc(i,t,e,n){let s=Kp(n);switch(e){case Bc:return i*t;case kc:return i*t;case Gc:return i*t*2;case Hc:return i*t/s.components*s.byteLength;case eo:return i*t/s.components*s.byteLength;case Wc:return i*t*2/s.components*s.byteLength;case no:return i*t*2/s.components*s.byteLength;case zc:return i*t*3/s.components*s.byteLength;case Ge:return i*t*4/s.components*s.byteLength;case io:return i*t*4/s.components*s.byteLength;case Ms:case Ss:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case bs:case Es:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Kr:case jr:return Math.max(i,16)*Math.max(t,8)/4;case Zr:case Qr:return Math.max(i,8)*Math.max(t,8)/2;case Jr:case $r:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case ta:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ea:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case na:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case ia:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case sa:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ra:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case aa:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case oa:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case ca:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case la:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case ha:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case ua:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case da:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case fa:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case pa:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Ts:case ga:case ma:return Math.ceil(i/4)*Math.ceil(t/4)*16;case qc:case Aa:return Math.ceil(i/4)*Math.ceil(t/4)*8;case xa:case Ca:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Kp(i){switch(i){case fn:case Nc:return{byteLength:1,components:1};case ki:case Fc:case qi:return{byteLength:2,components:1};case $a:case to:return{byteLength:2,components:4};case qn:case Ja:case ln:return{byteLength:4,components:1};case Oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Qp(i,t,e,n,s,r,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new qt,d=new WeakMap,f,h=new WeakMap,m=!1;try{m=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function p(S,x){return m?new OffscreenCanvas(S,x):Rs("canvas")}function A(S,x,D){let Y=1,K=vt(S);if((K.width>D||K.height>D)&&(Y=D/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let q=Math.floor(Y*K.width),At=Math.floor(Y*K.height);f===void 0&&(f=p(q,At));let rt=x?p(q,At):f;return rt.width=q,rt.height=At,rt.getContext("2d").drawImage(S,0,0,q,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+q+"x"+At+")."),rt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function g(S){return S.generateMipmaps}function u(S){i.generateMipmap(S)}function _(S){return S.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?i.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function M(S,x,D,Y,K=!1){if(S!==null){if(i[S]!==void 0)return i[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let q=x;if(x===i.RED&&(D===i.FLOAT&&(q=i.R32F),D===i.HALF_FLOAT&&(q=i.R16F),D===i.UNSIGNED_BYTE&&(q=i.R8)),x===i.RED_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.R8UI),D===i.UNSIGNED_SHORT&&(q=i.R16UI),D===i.UNSIGNED_INT&&(q=i.R32UI),D===i.BYTE&&(q=i.R8I),D===i.SHORT&&(q=i.R16I),D===i.INT&&(q=i.R32I)),x===i.RG&&(D===i.FLOAT&&(q=i.RG32F),D===i.HALF_FLOAT&&(q=i.RG16F),D===i.UNSIGNED_BYTE&&(q=i.RG8)),x===i.RG_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RG8UI),D===i.UNSIGNED_SHORT&&(q=i.RG16UI),D===i.UNSIGNED_INT&&(q=i.RG32UI),D===i.BYTE&&(q=i.RG8I),D===i.SHORT&&(q=i.RG16I),D===i.INT&&(q=i.RG32I)),x===i.RGB_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGB8UI),D===i.UNSIGNED_SHORT&&(q=i.RGB16UI),D===i.UNSIGNED_INT&&(q=i.RGB32UI),D===i.BYTE&&(q=i.RGB8I),D===i.SHORT&&(q=i.RGB16I),D===i.INT&&(q=i.RGB32I)),x===i.RGBA_INTEGER&&(D===i.UNSIGNED_BYTE&&(q=i.RGBA8UI),D===i.UNSIGNED_SHORT&&(q=i.RGBA16UI),D===i.UNSIGNED_INT&&(q=i.RGBA32UI),D===i.BYTE&&(q=i.RGBA8I),D===i.SHORT&&(q=i.RGBA16I),D===i.INT&&(q=i.RGBA32I)),x===i.RGB&&D===i.UNSIGNED_INT_5_9_9_9_REV&&(q=i.RGB9_E5),x===i.RGBA){let At=K?Qs:kt.getTransfer(Y);D===i.FLOAT&&(q=i.RGBA32F),D===i.HALF_FLOAT&&(q=i.RGBA16F),D===i.UNSIGNED_BYTE&&(q=At===Zt?i.SRGB8_ALPHA8:i.RGBA8),D===i.UNSIGNED_SHORT_4_4_4_4&&(q=i.RGBA4),D===i.UNSIGNED_SHORT_5_5_5_1&&(q=i.RGB5_A1)}return(q===i.R16F||q===i.R32F||q===i.RG16F||q===i.RG32F||q===i.RGBA16F||q===i.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function y(S,x){let D;return S?x===null||x===qn||x===Mi?D=i.DEPTH24_STENCIL8:x===ln?D=i.DEPTH32F_STENCIL8:x===ki&&(D=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===qn||x===Mi?D=i.DEPTH_COMPONENT24:x===ln?D=i.DEPTH_COMPONENT32F:x===ki&&(D=i.DEPTH_COMPONENT16),D}function U(S,x){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==He&&S.minFilter!==Ye?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function b(S){let x=S.target;x.removeEventListener("dispose",b),L(x),x.isVideoTexture&&d.delete(x)}function E(S){let x=S.target;x.removeEventListener("dispose",E),v(x)}function L(S){let x=n.get(S);if(x.__webglInit===void 0)return;let D=S.source,Y=h.get(D);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&I(S),Object.keys(Y).length===0&&h.delete(D)}n.remove(S)}function I(S){let x=n.get(S);i.deleteTexture(x.__webglTexture);let D=S.source,Y=h.get(D);delete Y[x.__cacheKey],o.memory.textures--}function v(S){let x=n.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),n.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)i.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else i.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)i.deleteFramebuffer(x.__webglFramebuffer[Y]);else i.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&i.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&i.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&i.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&i.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let D=S.textures;for(let Y=0,K=D.length;Y<K;Y++){let q=n.get(D[Y]);q.__webglTexture&&(i.deleteTexture(q.__webglTexture),o.memory.textures--),n.remove(D[Y])}n.remove(S)}let T=0;function H(){T=0}function B(){let S=T;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),T+=1,S}function G(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function Q(S,x){let D=n.get(S);if(S.isVideoTexture&&It(S),S.isRenderTargetTexture===!1&&S.version>0&&D.__version!==S.version){let Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(D,S,x);return}}e.bindTexture(i.TEXTURE_2D,D.__webglTexture,i.TEXTURE0+x)}function W(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){X(D,S,x);return}e.bindTexture(i.TEXTURE_2D_ARRAY,D.__webglTexture,i.TEXTURE0+x)}function $(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){X(D,S,x);return}e.bindTexture(i.TEXTURE_3D,D.__webglTexture,i.TEXTURE0+x)}function k(S,x){let D=n.get(S);if(S.version>0&&D.__version!==S.version){tt(D,S,x);return}e.bindTexture(i.TEXTURE_CUBE_MAP,D.__webglTexture,i.TEXTURE0+x)}let it={[Xr]:i.REPEAT,[Hn]:i.CLAMP_TO_EDGE,[Yr]:i.MIRRORED_REPEAT},lt={[He]:i.NEAREST,[Zl]:i.NEAREST_MIPMAP_NEAREST,[ns]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[sr]:i.LINEAR_MIPMAP_NEAREST,[Wn]:i.LINEAR_MIPMAP_LINEAR},yt={[Jl]:i.NEVER,[sh]:i.ALWAYS,[$l]:i.LESS,[Yc]:i.LEQUAL,[th]:i.EQUAL,[ih]:i.GEQUAL,[eh]:i.GREATER,[nh]:i.NOTEQUAL};function Ut(S,x){if(x.type===ln&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===Ye||x.magFilter===sr||x.magFilter===ns||x.magFilter===Wn||x.minFilter===Ye||x.minFilter===sr||x.minFilter===ns||x.minFilter===Wn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(S,i.TEXTURE_WRAP_S,it[x.wrapS]),i.texParameteri(S,i.TEXTURE_WRAP_T,it[x.wrapT]),(S===i.TEXTURE_3D||S===i.TEXTURE_2D_ARRAY)&&i.texParameteri(S,i.TEXTURE_WRAP_R,it[x.wrapR]),i.texParameteri(S,i.TEXTURE_MAG_FILTER,lt[x.magFilter]),i.texParameteri(S,i.TEXTURE_MIN_FILTER,lt[x.minFilter]),x.compareFunction&&(i.texParameteri(S,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(S,i.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===He||x.minFilter!==ns&&x.minFilter!==Wn||x.type===ln&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||n.get(x).__currentAnisotropy){let D=t.get("EXT_texture_filter_anisotropic");i.texParameterf(S,D.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,s.getMaxAnisotropy())),n.get(x).__currentAnisotropy=x.anisotropy}}}function Kt(S,x){let D=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",b));let Y=x.source,K=h.get(Y);K===void 0&&(K={},h.set(Y,K));let q=G(x);if(q!==S.__cacheKey){K[q]===void 0&&(K[q]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,D=!0),K[q].usedTimes++;let At=K[S.__cacheKey];At!==void 0&&(K[S.__cacheKey].usedTimes--,At.usedTimes===0&&I(x)),S.__cacheKey=q,S.__webglTexture=K[q].texture}return D}function X(S,x,D){let Y=i.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=i.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=i.TEXTURE_3D);let K=Kt(S,x),q=x.source;e.bindTexture(Y,S.__webglTexture,i.TEXTURE0+D);let At=n.get(q);if(q.version!==At.__version||K===!0){e.activeTexture(i.TEXTURE0+D);let rt=kt.getPrimaries(kt.workingColorSpace),ht=x.colorSpace===_n?null:kt.getPrimaries(x.colorSpace),zt=x.colorSpace===_n||rt===ht?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,zt);let j=A(x.image,!1,s.maxTextureSize);j=Jt(x,j);let ut=r.convert(x.format,x.colorSpace),_t=r.convert(x.type),St=M(x.internalFormat,ut,_t,x.colorSpace,x.isVideoTexture);Ut(Y,x);let dt,Ft=x.mipmaps,Rt=x.isVideoTexture!==!0,Qt=At.__version===void 0||K===!0,w=q.dataReady,nt=U(x,j);if(x.isDepthTexture)St=y(x.format===Si,x.type),Qt&&(Rt?e.texStorage2D(i.TEXTURE_2D,1,St,j.width,j.height):e.texImage2D(i.TEXTURE_2D,0,St,j.width,j.height,0,ut,_t,null));else if(x.isDataTexture)if(Ft.length>0){Rt&&Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,Ft[0].width,Ft[0].height);for(let z=0,Z=Ft.length;z<Z;z++)dt=Ft[z],Rt?w&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,dt.width,dt.height,ut,_t,dt.data):e.texImage2D(i.TEXTURE_2D,z,St,dt.width,dt.height,0,ut,_t,dt.data);x.generateMipmaps=!1}else Rt?(Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,j.width,j.height),w&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,j.width,j.height,ut,_t,j.data)):e.texImage2D(i.TEXTURE_2D,0,St,j.width,j.height,0,ut,_t,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Rt&&Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,St,Ft[0].width,Ft[0].height,j.depth);for(let z=0,Z=Ft.length;z<Z;z++)if(dt=Ft[z],x.format!==Ge)if(ut!==null)if(Rt){if(w)if(x.layerUpdates.size>0){let ct=Vc(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let Tt=dt.data.subarray(at*ct/dt.data.BYTES_PER_ELEMENT,(at+1)*ct/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,at,dt.width,dt.height,1,ut,Tt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,dt.width,dt.height,j.depth,ut,dt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,z,St,dt.width,dt.height,j.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Rt?w&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,z,0,0,0,dt.width,dt.height,j.depth,ut,_t,dt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,z,St,dt.width,dt.height,j.depth,0,ut,_t,dt.data)}else{Rt&&Qt&&e.texStorage2D(i.TEXTURE_2D,nt,St,Ft[0].width,Ft[0].height);for(let z=0,Z=Ft.length;z<Z;z++)dt=Ft[z],x.format!==Ge?ut!==null?Rt?w&&e.compressedTexSubImage2D(i.TEXTURE_2D,z,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(i.TEXTURE_2D,z,St,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Rt?w&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,dt.width,dt.height,ut,_t,dt.data):e.texImage2D(i.TEXTURE_2D,z,St,dt.width,dt.height,0,ut,_t,dt.data)}else if(x.isDataArrayTexture)if(Rt){if(Qt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,nt,St,j.width,j.height,j.depth),w)if(x.layerUpdates.size>0){let z=Vc(j.width,j.height,x.format,x.type);for(let Z of x.layerUpdates){let ct=j.data.subarray(Z*z/j.data.BYTES_PER_ELEMENT,(Z+1)*z/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Z,j.width,j.height,1,ut,_t,ct)}x.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,_t,j.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,St,j.width,j.height,j.depth,0,ut,_t,j.data);else if(x.isData3DTexture)Rt?(Qt&&e.texStorage3D(i.TEXTURE_3D,nt,St,j.width,j.height,j.depth),w&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,_t,j.data)):e.texImage3D(i.TEXTURE_3D,0,St,j.width,j.height,j.depth,0,ut,_t,j.data);else if(x.isFramebufferTexture){if(Qt)if(Rt)e.texStorage2D(i.TEXTURE_2D,nt,St,j.width,j.height);else{let z=j.width,Z=j.height;for(let ct=0;ct<nt;ct++)e.texImage2D(i.TEXTURE_2D,ct,St,z,Z,0,ut,_t,null),z>>=1,Z>>=1}}else if(Ft.length>0){if(Rt&&Qt){let z=vt(Ft[0]);e.texStorage2D(i.TEXTURE_2D,nt,St,z.width,z.height)}for(let z=0,Z=Ft.length;z<Z;z++)dt=Ft[z],Rt?w&&e.texSubImage2D(i.TEXTURE_2D,z,0,0,ut,_t,dt):e.texImage2D(i.TEXTURE_2D,z,St,ut,_t,dt);x.generateMipmaps=!1}else if(Rt){if(Qt){let z=vt(j);e.texStorage2D(i.TEXTURE_2D,nt,St,z.width,z.height)}w&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ut,_t,j)}else e.texImage2D(i.TEXTURE_2D,0,St,ut,_t,j);g(x)&&u(Y),At.__version=q.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function tt(S,x,D){if(x.image.length!==6)return;let Y=Kt(S,x),K=x.source;e.bindTexture(i.TEXTURE_CUBE_MAP,S.__webglTexture,i.TEXTURE0+D);let q=n.get(K);if(K.version!==q.__version||Y===!0){e.activeTexture(i.TEXTURE0+D);let At=kt.getPrimaries(kt.workingColorSpace),rt=x.colorSpace===_n?null:kt.getPrimaries(x.colorSpace),ht=x.colorSpace===_n||At===rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,x.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,x.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let zt=x.isCompressedTexture||x.image[0].isCompressedTexture,j=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!zt&&!j?ut[Z]=A(x.image[Z],!0,s.maxCubemapSize):ut[Z]=j?x.image[Z].image:x.image[Z],ut[Z]=Jt(x,ut[Z]);let _t=ut[0],St=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),Ft=M(x.internalFormat,St,dt,x.colorSpace),Rt=x.isVideoTexture!==!0,Qt=q.__version===void 0||Y===!0,w=K.dataReady,nt=U(x,_t);Ut(i.TEXTURE_CUBE_MAP,x);let z;if(zt){Rt&&Qt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ft,_t.width,_t.height);for(let Z=0;Z<6;Z++){z=ut[Z].mipmaps;for(let ct=0;ct<z.length;ct++){let at=z[ct];x.format!==Ge?St!==null?Rt?w&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,St,at.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ft,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Rt?w&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,at.width,at.height,St,dt,at.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ft,at.width,at.height,0,St,dt,at.data)}}}else{if(z=x.mipmaps,Rt&&Qt){z.length>0&&nt++;let Z=vt(ut[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,nt,Ft,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(j){Rt?w&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,St,dt,ut[Z].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,ut[Z].width,ut[Z].height,0,St,dt,ut[Z].data);for(let ct=0;ct<z.length;ct++){let Tt=z[ct].image[Z].image;Rt?w&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,Tt.width,Tt.height,St,dt,Tt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ft,Tt.width,Tt.height,0,St,dt,Tt.data)}}else{Rt?w&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,St,dt,ut[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ft,St,dt,ut[Z]);for(let ct=0;ct<z.length;ct++){let at=z[ct];Rt?w&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,St,dt,at.image[Z]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ft,St,dt,at.image[Z])}}}g(x)&&u(i.TEXTURE_CUBE_MAP),q.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function mt(S,x,D,Y,K,q){let At=r.convert(D.format,D.colorSpace),rt=r.convert(D.type),ht=M(D.internalFormat,At,rt,D.colorSpace),zt=n.get(x),j=n.get(D);if(j.__renderTarget=x,!zt.__hasExternalTextures){let ut=Math.max(1,x.width>>q),_t=Math.max(1,x.height>>q);K===i.TEXTURE_3D||K===i.TEXTURE_2D_ARRAY?e.texImage3D(K,q,ht,ut,_t,x.depth,0,At,rt,null):e.texImage2D(K,q,ht,ut,_t,0,At,rt,null)}e.bindFramebuffer(i.FRAMEBUFFER,S),Nt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Y,K,j.__webglTexture,0,Dt(x)):(K===i.TEXTURE_2D||K>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Y,K,j.__webglTexture,q),e.bindFramebuffer(i.FRAMEBUFFER,null)}function st(S,x,D){if(i.bindRenderbuffer(i.RENDERBUFFER,S),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,q=y(x.stencilBuffer,K),At=x.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,rt=Dt(x);Nt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,rt,q,x.width,x.height):D?i.renderbufferStorageMultisample(i.RENDERBUFFER,rt,q,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,q,x.width,x.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,S)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let q=Y[K],At=r.convert(q.format,q.colorSpace),rt=r.convert(q.type),ht=M(q.internalFormat,At,rt,q.colorSpace),zt=Dt(x);D&&Nt(x)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,zt,ht,x.width,x.height):Nt(x)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,zt,ht,x.width,x.height):i.renderbufferStorage(i.RENDERBUFFER,ht,x.width,x.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Mt(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),Q(x.depthTexture,0);let K=Y.__webglTexture,q=Dt(x);if(x.depthTexture.format===xi)Nt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,K,0);else if(x.depthTexture.format===Si)Nt(x)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0,q):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Et(S){let x=n.get(S),D=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let Y=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(D)throw new Error("target.depthTexture not supported in Cube render targets");Mt(x.__webglFramebuffer,S)}else if(D){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=i.createRenderbuffer(),st(x.__webglDepthbuffer[Y],S,!1);else{let K=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=x.__webglDepthbuffer[Y];i.bindRenderbuffer(i.RENDERBUFFER,q),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,q)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=i.createRenderbuffer(),st(x.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,Y,i.RENDERBUFFER,K)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Lt(S,x,D){let Y=n.get(S);x!==void 0&&mt(Y.__webglFramebuffer,S,S.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),D!==void 0&&Et(S)}function ne(S){let x=S.texture,D=n.get(S),Y=n.get(x);S.addEventListener("dispose",E);let K=S.textures,q=S.isWebGLCubeRenderTarget===!0,At=K.length>1;if(At||(Y.__webglTexture===void 0&&(Y.__webglTexture=i.createTexture()),Y.__version=x.version,o.memory.textures++),q){D.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)D.__webglFramebuffer[rt][ht]=i.createFramebuffer()}else D.__webglFramebuffer[rt]=i.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){D.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)D.__webglFramebuffer[rt]=i.createFramebuffer()}else D.__webglFramebuffer=i.createFramebuffer();if(At)for(let rt=0,ht=K.length;rt<ht;rt++){let zt=n.get(K[rt]);zt.__webglTexture===void 0&&(zt.__webglTexture=i.createTexture(),o.memory.textures++)}if(S.samples>0&&Nt(S)===!1){D.__webglMultisampledFramebuffer=i.createFramebuffer(),D.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,D.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){let ht=K[rt];D.__webglColorRenderbuffer[rt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,D.__webglColorRenderbuffer[rt]);let zt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),ut=M(ht.internalFormat,zt,j,ht.colorSpace,S.isXRRenderTarget===!0),_t=Dt(S);i.renderbufferStorageMultisample(i.RENDERBUFFER,_t,ut,S.width,S.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+rt,i.RENDERBUFFER,D.__webglColorRenderbuffer[rt])}i.bindRenderbuffer(i.RENDERBUFFER,null),S.depthBuffer&&(D.__webglDepthRenderbuffer=i.createRenderbuffer(),st(D.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(q){e.bindTexture(i.TEXTURE_CUBE_MAP,Y.__webglTexture),Ut(i.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)mt(D.__webglFramebuffer[rt][ht],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else mt(D.__webglFramebuffer[rt],S,x,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(x)&&u(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let rt=0,ht=K.length;rt<ht;rt++){let zt=K[rt],j=n.get(zt);e.bindTexture(i.TEXTURE_2D,j.__webglTexture),Ut(i.TEXTURE_2D,zt),mt(D.__webglFramebuffer,S,zt,i.COLOR_ATTACHMENT0+rt,i.TEXTURE_2D,0),g(zt)&&u(i.TEXTURE_2D)}e.unbindTexture()}else{let rt=i.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(rt=S.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Ut(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)mt(D.__webglFramebuffer[ht],S,x,i.COLOR_ATTACHMENT0,rt,ht);else mt(D.__webglFramebuffer,S,x,i.COLOR_ATTACHMENT0,rt,0);g(x)&&u(rt),e.unbindTexture()}S.depthBuffer&&Et(S)}function Bt(S){let x=S.textures;for(let D=0,Y=x.length;D<Y;D++){let K=x[D];if(g(K)){let q=_(S),At=n.get(K).__webglTexture;e.bindTexture(q,At),u(q),e.unbindTexture()}}}let re=[],P=[];function we(S){if(S.samples>0){if(Nt(S)===!1){let x=S.textures,D=S.width,Y=S.height,K=i.COLOR_BUFFER_BIT,q=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(S),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=i.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=i.STENCIL_BUFFER_BIT)),rt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[ht]);let zt=n.get(x[ht]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,zt,0)}i.blitFramebuffer(0,0,D,Y,0,0,D,Y,K,i.NEAREST),c===!0&&(re.length=0,P.length=0,re.push(i.COLOR_ATTACHMENT0+ht),S.depthBuffer&&S.resolveDepthBuffer===!1&&(re.push(q),P.push(q),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,P)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,re))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.RENDERBUFFER,At.__webglColorRenderbuffer[ht]);let zt=n.get(x[ht]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+ht,i.TEXTURE_2D,zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let x=S.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[x])}}}function Dt(S){return Math.min(s.maxSamples,S.samples)}function Nt(S){let x=n.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function It(S){let x=o.render.frame;d.get(S)!==x&&(d.set(S,x),S.update())}function Jt(S,x){let D=S.colorSpace,Y=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||D!==wi&&D!==_n&&(kt.getTransfer(D)===Zt?(Y!==Ge||K!==fn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",D)),x}function vt(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=B,this.resetTextureUnits=H,this.setTexture2D=Q,this.setTexture2DArray=W,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Lt,this.setupRenderTarget=ne,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Et,this.setupFrameBufferTexture=mt,this.useMultisampledRTT=Nt}function jp(i,t){function e(n,s=_n){let r,o=kt.getTransfer(s);if(n===fn)return i.UNSIGNED_BYTE;if(n===$a)return i.UNSIGNED_SHORT_4_4_4_4;if(n===to)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Oc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Nc)return i.BYTE;if(n===Fc)return i.SHORT;if(n===ki)return i.UNSIGNED_SHORT;if(n===Ja)return i.INT;if(n===qn)return i.UNSIGNED_INT;if(n===ln)return i.FLOAT;if(n===qi)return i.HALF_FLOAT;if(n===Bc)return i.ALPHA;if(n===zc)return i.RGB;if(n===Ge)return i.RGBA;if(n===kc)return i.LUMINANCE;if(n===Gc)return i.LUMINANCE_ALPHA;if(n===xi)return i.DEPTH_COMPONENT;if(n===Si)return i.DEPTH_STENCIL;if(n===Hc)return i.RED;if(n===eo)return i.RED_INTEGER;if(n===Wc)return i.RG;if(n===no)return i.RG_INTEGER;if(n===io)return i.RGBA_INTEGER;if(n===Ms||n===Ss||n===bs||n===Es)if(o===Zt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ms)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ms)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ss)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===bs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Es)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Zr||n===Kr||n===Qr||n===jr)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Zr)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Kr)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qr)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===jr)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Jr||n===$r||n===ta)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Jr||n===$r)return o===Zt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===ta)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ea||n===na||n===ia||n===sa||n===ra||n===aa||n===oa||n===ca||n===la||n===ha||n===ua||n===da||n===fa||n===pa)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ea)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===na)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ia)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===sa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ra)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===aa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===oa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===ca)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===la)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===ha)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ua)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===da)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===fa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===pa)return o===Zt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ts||n===ga||n===ma)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ts)return o===Zt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===ga)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===ma)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===qc||n===Aa||n===xa||n===Ca)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ts)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Aa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ca)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Mi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var Na=class extends Te{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},un=class extends xe{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jp={type:"move"},zi=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new un,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new un,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new un,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,o=null,a=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){o=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),u=this._getHandJoint(l,A);g!==null&&(u.matrix.fromArray(g.transform.matrix),u.matrix.decompose(u.position,u.rotation,u.scale),u.matrixWorldNeedsUpdate=!0,u.jointRadius=g.radius),u.visible=g!==null}let d=l.joints["index-finger-tip"],f=l.joints["thumb-tip"],h=d.position.distanceTo(f.position),m=.02,p=.005;l.inputState.pinching&&h>m+p?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&h<=m-p&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));a!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(a.matrix.fromArray(s.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,s.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(s.linearVelocity)):a.hasLinearVelocity=!1,s.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(s.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Jp)))}return a!==null&&(a.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new un;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},$p=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,tg=`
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

}`,Fa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new De,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ke({vertexShader:$p,fragmentShader:tg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Ae(new Bs(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Oa=class extends En{constructor(t,e){super();let n=this,s=null,r=1,o=null,a="local-floor",c=1,l=null,d=null,f=null,h=null,m=null,p=null,A=new Fa,g=e.getContextAttributes(),u=null,_=null,M=[],y=[],U=new qt,b=null,E=new Te;E.viewport=new se;let L=new Te;L.viewport=new se;let I=[E,L],v=new Na,T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=M[X];return tt===void 0&&(tt=new zi,M[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=M[X];return tt===void 0&&(tt=new zi,M[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=M[X];return tt===void 0&&(tt=new zi,M[X]=tt),tt.getHandSpace()};function B(X){let tt=y.indexOf(X.inputSource);if(tt===-1)return;let mt=M[tt];mt!==void 0&&(mt.update(X.inputSource,X.frame,l||o),mt.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){s.removeEventListener("select",B),s.removeEventListener("selectstart",B),s.removeEventListener("selectend",B),s.removeEventListener("squeeze",B),s.removeEventListener("squeezestart",B),s.removeEventListener("squeezeend",B),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",Q);for(let X=0;X<M.length;X++){let tt=y[X];tt!==null&&(y[X]=null,M[X].disconnect(tt))}T=null,H=null,A.reset(),t.setRenderTarget(u),m=null,h=null,f=null,s=null,_=null,Kt.stop(),n.isPresenting=!1,t.setPixelRatio(b),t.setSize(U.width,U.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||o},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return h!==null?h:m},this.getBinding=function(){return f},this.getFrame=function(){return p},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(u=t.getRenderTarget(),s.addEventListener("select",B),s.addEventListener("selectstart",B),s.addEventListener("selectend",B),s.addEventListener("squeeze",B),s.addEventListener("squeezestart",B),s.addEventListener("squeezeend",B),s.addEventListener("end",G),s.addEventListener("inputsourceschange",Q),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),_=new pn(m.framebufferWidth,m.framebufferHeight,{format:Ge,type:fn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,mt=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Si:xi,mt=g.stencil?Mi:qn);let Mt={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(s,e),h=f.createProjectionLayer(Mt),s.updateRenderState({layers:[h]}),t.setPixelRatio(1),t.setSize(h.textureWidth,h.textureHeight,!1),_=new pn(h.textureWidth,h.textureHeight,{format:Ge,type:fn,depthTexture:new ks(h.textureWidth,h.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}_.isXRRenderTarget=!0,this.setFoveation(c),l=null,o=await s.requestReferenceSpace(a),Kt.setContext(s),Kt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Q(X){for(let tt=0;tt<X.removed.length;tt++){let mt=X.removed[tt],st=y.indexOf(mt);st>=0&&(y[st]=null,M[st].disconnect(mt))}for(let tt=0;tt<X.added.length;tt++){let mt=X.added[tt],st=y.indexOf(mt);if(st===-1){for(let Et=0;Et<M.length;Et++)if(Et>=y.length){y.push(mt),st=Et;break}else if(y[Et]===null){y[Et]=mt,st=Et;break}if(st===-1)break}let Mt=M[st];Mt&&Mt.connect(mt)}}let W=new O,$=new O;function k(X,tt,mt){W.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(mt.matrixWorld);let st=W.distanceTo($),Mt=tt.projectionMatrix.elements,Et=mt.projectionMatrix.elements,Lt=Mt[14]/(Mt[10]-1),ne=Mt[14]/(Mt[10]+1),Bt=(Mt[9]+1)/Mt[5],re=(Mt[9]-1)/Mt[5],P=(Mt[8]-1)/Mt[0],we=(Et[8]+1)/Et[0],Dt=Lt*P,Nt=Lt*we,It=st/(-P+we),Jt=It*-P;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Jt),X.translateZ(It),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Mt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let vt=Lt+It,S=ne+It,x=Dt-Jt,D=Nt+(st-Jt),Y=Bt*ne/S*vt,K=re*ne/S*vt;X.projectionMatrix.makePerspective(x,D,Y,K,vt,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,mt=X.far;A.texture!==null&&(A.depthNear>0&&(tt=A.depthNear),A.depthFar>0&&(mt=A.depthFar)),v.near=L.near=E.near=tt,v.far=L.far=E.far=mt,(T!==v.near||H!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),T=v.near,H=v.far),E.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,v.layers.mask=E.layers.mask|L.layers.mask;let st=X.parent,Mt=v.cameras;it(v,st);for(let Et=0;Et<Mt.length;Et++)it(Mt[Et],st);Mt.length===2?k(v,E,L):v.projectionMatrix.copy(E.projectionMatrix),lt(X,v,st)};function lt(X,tt,mt){mt===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(mt.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=va*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(h===null&&m===null))return c},this.setFoveation=function(X){c=X,h!==null&&(h.fixedFoveation=X),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=X)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(v)};let yt=null;function Ut(X,tt){if(d=tt.getViewerPose(l||o),p=tt,d!==null){let mt=d.views;m!==null&&(t.setRenderTargetFramebuffer(_,m.framebuffer),t.setRenderTarget(_));let st=!1;mt.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let Et=0;Et<mt.length;Et++){let Lt=mt[Et],ne=null;if(m!==null)ne=m.getViewport(Lt);else{let re=f.getViewSubImage(h,Lt);ne=re.viewport,Et===0&&(t.setRenderTargetTextures(_,re.colorTexture,h.ignoreDepthValues?void 0:re.depthStencilTexture),t.setRenderTarget(_))}let Bt=I[Et];Bt===void 0&&(Bt=new Te,Bt.layers.enable(Et),Bt.viewport=new se,I[Et]=Bt),Bt.matrix.fromArray(Lt.transform.matrix),Bt.matrix.decompose(Bt.position,Bt.quaternion,Bt.scale),Bt.projectionMatrix.fromArray(Lt.projectionMatrix),Bt.projectionMatrixInverse.copy(Bt.projectionMatrix).invert(),Bt.viewport.set(ne.x,ne.y,ne.width,ne.height),Et===0&&(v.matrix.copy(Bt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push(Bt)}let Mt=s.enabledFeatures;if(Mt&&Mt.includes("depth-sensing")){let Et=f.getDepthInformation(mt[0]);Et&&Et.isValid&&Et.texture&&A.init(t,Et,s.renderState)}}for(let mt=0;mt<M.length;mt++){let st=y[mt],Mt=M[mt];st!==null&&Mt!==void 0&&Mt.update(st,tt,l||o)}yt&&yt(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),p=null}let Kt=new jc;Kt.setAnimationLoop(Ut),this.setAnimationLoop=function(X){yt=X},this.dispose=function(){}}},On=new Ze,eg=new ae;function ng(i,t){function e(g,u){g.matrixAutoUpdate===!0&&g.updateMatrix(),u.value.copy(g.matrix)}function n(g,u){u.color.getRGB(g.fogColor.value,Qc(i)),u.isFog?(g.fogNear.value=u.near,g.fogFar.value=u.far):u.isFogExp2&&(g.fogDensity.value=u.density)}function s(g,u,_,M,y){u.isMeshBasicMaterial||u.isMeshLambertMaterial?r(g,u):u.isMeshToonMaterial?(r(g,u),f(g,u)):u.isMeshPhongMaterial?(r(g,u),d(g,u)):u.isMeshStandardMaterial?(r(g,u),h(g,u),u.isMeshPhysicalMaterial&&m(g,u,y)):u.isMeshMatcapMaterial?(r(g,u),p(g,u)):u.isMeshDepthMaterial?r(g,u):u.isMeshDistanceMaterial?(r(g,u),A(g,u)):u.isMeshNormalMaterial?r(g,u):u.isLineBasicMaterial?(o(g,u),u.isLineDashedMaterial&&a(g,u)):u.isPointsMaterial?c(g,u,_,M):u.isSpriteMaterial?l(g,u):u.isShadowMaterial?(g.color.value.copy(u.color),g.opacity.value=u.opacity):u.isShaderMaterial&&(u.uniformsNeedUpdate=!1)}function r(g,u){g.opacity.value=u.opacity,u.color&&g.diffuse.value.copy(u.color),u.emissive&&g.emissive.value.copy(u.emissive).multiplyScalar(u.emissiveIntensity),u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.bumpMap&&(g.bumpMap.value=u.bumpMap,e(u.bumpMap,g.bumpMapTransform),g.bumpScale.value=u.bumpScale,u.side===Ie&&(g.bumpScale.value*=-1)),u.normalMap&&(g.normalMap.value=u.normalMap,e(u.normalMap,g.normalMapTransform),g.normalScale.value.copy(u.normalScale),u.side===Ie&&g.normalScale.value.negate()),u.displacementMap&&(g.displacementMap.value=u.displacementMap,e(u.displacementMap,g.displacementMapTransform),g.displacementScale.value=u.displacementScale,g.displacementBias.value=u.displacementBias),u.emissiveMap&&(g.emissiveMap.value=u.emissiveMap,e(u.emissiveMap,g.emissiveMapTransform)),u.specularMap&&(g.specularMap.value=u.specularMap,e(u.specularMap,g.specularMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest);let _=t.get(u),M=_.envMap,y=_.envMapRotation;M&&(g.envMap.value=M,On.copy(y),On.x*=-1,On.y*=-1,On.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(On.y*=-1,On.z*=-1),g.envMapRotation.value.setFromMatrix4(eg.makeRotationFromEuler(On)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=u.reflectivity,g.ior.value=u.ior,g.refractionRatio.value=u.refractionRatio),u.lightMap&&(g.lightMap.value=u.lightMap,g.lightMapIntensity.value=u.lightMapIntensity,e(u.lightMap,g.lightMapTransform)),u.aoMap&&(g.aoMap.value=u.aoMap,g.aoMapIntensity.value=u.aoMapIntensity,e(u.aoMap,g.aoMapTransform))}function o(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform))}function a(g,u){g.dashSize.value=u.dashSize,g.totalSize.value=u.dashSize+u.gapSize,g.scale.value=u.scale}function c(g,u,_,M){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.size.value=u.size*_,g.scale.value=M*.5,u.map&&(g.map.value=u.map,e(u.map,g.uvTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function l(g,u){g.diffuse.value.copy(u.color),g.opacity.value=u.opacity,g.rotation.value=u.rotation,u.map&&(g.map.value=u.map,e(u.map,g.mapTransform)),u.alphaMap&&(g.alphaMap.value=u.alphaMap,e(u.alphaMap,g.alphaMapTransform)),u.alphaTest>0&&(g.alphaTest.value=u.alphaTest)}function d(g,u){g.specular.value.copy(u.specular),g.shininess.value=Math.max(u.shininess,1e-4)}function f(g,u){u.gradientMap&&(g.gradientMap.value=u.gradientMap)}function h(g,u){g.metalness.value=u.metalness,u.metalnessMap&&(g.metalnessMap.value=u.metalnessMap,e(u.metalnessMap,g.metalnessMapTransform)),g.roughness.value=u.roughness,u.roughnessMap&&(g.roughnessMap.value=u.roughnessMap,e(u.roughnessMap,g.roughnessMapTransform)),u.envMap&&(g.envMapIntensity.value=u.envMapIntensity)}function m(g,u,_){g.ior.value=u.ior,u.sheen>0&&(g.sheenColor.value.copy(u.sheenColor).multiplyScalar(u.sheen),g.sheenRoughness.value=u.sheenRoughness,u.sheenColorMap&&(g.sheenColorMap.value=u.sheenColorMap,e(u.sheenColorMap,g.sheenColorMapTransform)),u.sheenRoughnessMap&&(g.sheenRoughnessMap.value=u.sheenRoughnessMap,e(u.sheenRoughnessMap,g.sheenRoughnessMapTransform))),u.clearcoat>0&&(g.clearcoat.value=u.clearcoat,g.clearcoatRoughness.value=u.clearcoatRoughness,u.clearcoatMap&&(g.clearcoatMap.value=u.clearcoatMap,e(u.clearcoatMap,g.clearcoatMapTransform)),u.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=u.clearcoatRoughnessMap,e(u.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),u.clearcoatNormalMap&&(g.clearcoatNormalMap.value=u.clearcoatNormalMap,e(u.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(u.clearcoatNormalScale),u.side===Ie&&g.clearcoatNormalScale.value.negate())),u.dispersion>0&&(g.dispersion.value=u.dispersion),u.iridescence>0&&(g.iridescence.value=u.iridescence,g.iridescenceIOR.value=u.iridescenceIOR,g.iridescenceThicknessMinimum.value=u.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=u.iridescenceThicknessRange[1],u.iridescenceMap&&(g.iridescenceMap.value=u.iridescenceMap,e(u.iridescenceMap,g.iridescenceMapTransform)),u.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=u.iridescenceThicknessMap,e(u.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),u.transmission>0&&(g.transmission.value=u.transmission,g.transmissionSamplerMap.value=_.texture,g.transmissionSamplerSize.value.set(_.width,_.height),u.transmissionMap&&(g.transmissionMap.value=u.transmissionMap,e(u.transmissionMap,g.transmissionMapTransform)),g.thickness.value=u.thickness,u.thicknessMap&&(g.thicknessMap.value=u.thicknessMap,e(u.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=u.attenuationDistance,g.attenuationColor.value.copy(u.attenuationColor)),u.anisotropy>0&&(g.anisotropyVector.value.set(u.anisotropy*Math.cos(u.anisotropyRotation),u.anisotropy*Math.sin(u.anisotropyRotation)),u.anisotropyMap&&(g.anisotropyMap.value=u.anisotropyMap,e(u.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=u.specularIntensity,g.specularColor.value.copy(u.specularColor),u.specularColorMap&&(g.specularColorMap.value=u.specularColorMap,e(u.specularColorMap,g.specularColorMapTransform)),u.specularIntensityMap&&(g.specularIntensityMap.value=u.specularIntensityMap,e(u.specularIntensityMap,g.specularIntensityMapTransform))}function p(g,u){u.matcap&&(g.matcap.value=u.matcap)}function A(g,u){let _=t.get(u).light;g.referencePosition.value.setFromMatrixPosition(_.matrixWorld),g.nearDistance.value=_.shadow.camera.near,g.farDistance.value=_.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function ig(i,t,e,n){let s={},r={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function c(_,M){let y=M.program;n.uniformBlockBinding(_,y)}function l(_,M){let y=s[_.id];y===void 0&&(p(_),y=d(_),s[_.id]=y,_.addEventListener("dispose",g));let U=M.program;n.updateUBOMapping(_,U);let b=t.render.frame;r[_.id]!==b&&(h(_),r[_.id]=b)}function d(_){let M=f();_.__bindingPointIndex=M;let y=i.createBuffer(),U=_.__size,b=_.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,U,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,M,y),y}function f(){for(let _=0;_<a;_++)if(o.indexOf(_)===-1)return o.push(_),_;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(_){let M=s[_.id],y=_.uniforms,U=_.__cache;i.bindBuffer(i.UNIFORM_BUFFER,M);for(let b=0,E=y.length;b<E;b++){let L=Array.isArray(y[b])?y[b]:[y[b]];for(let I=0,v=L.length;I<v;I++){let T=L[I];if(m(T,b,I,U)===!0){let H=T.__offset,B=Array.isArray(T.value)?T.value:[T.value],G=0;for(let Q=0;Q<B.length;Q++){let W=B[Q],$=A(W);typeof W=="number"||typeof W=="boolean"?(T.__data[0]=W,i.bufferSubData(i.UNIFORM_BUFFER,H+G,T.__data)):W.isMatrix3?(T.__data[0]=W.elements[0],T.__data[1]=W.elements[1],T.__data[2]=W.elements[2],T.__data[3]=0,T.__data[4]=W.elements[3],T.__data[5]=W.elements[4],T.__data[6]=W.elements[5],T.__data[7]=0,T.__data[8]=W.elements[6],T.__data[9]=W.elements[7],T.__data[10]=W.elements[8],T.__data[11]=0):(W.toArray(T.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,H,T.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(_,M,y,U){let b=_.value,E=M+"_"+y;if(U[E]===void 0)return typeof b=="number"||typeof b=="boolean"?U[E]=b:U[E]=b.clone(),!0;{let L=U[E];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return U[E]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function p(_){let M=_.uniforms,y=0,U=16;for(let E=0,L=M.length;E<L;E++){let I=Array.isArray(M[E])?M[E]:[M[E]];for(let v=0,T=I.length;v<T;v++){let H=I[v],B=Array.isArray(H.value)?H.value:[H.value];for(let G=0,Q=B.length;G<Q;G++){let W=B[G],$=A(W),k=y%U,it=k%$.boundary,lt=k+it;y+=it,lt!==0&&U-lt<$.storage&&(y+=U-lt),H.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=y,y+=$.storage}}}let b=y%U;return b>0&&(y+=U-b),_.__size=y,_.__cache={},this}function A(_){let M={boundary:0,storage:0};return typeof _=="number"||typeof _=="boolean"?(M.boundary=4,M.storage=4):_.isVector2?(M.boundary=8,M.storage=8):_.isVector3||_.isColor?(M.boundary=16,M.storage=12):_.isVector4?(M.boundary=16,M.storage=16):_.isMatrix3?(M.boundary=48,M.storage=48):_.isMatrix4?(M.boundary=64,M.storage=64):_.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",_),M}function g(_){let M=_.target;M.removeEventListener("dispose",g);let y=o.indexOf(M.__bindingPointIndex);o.splice(y,1),i.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function u(){for(let _ in s)i.deleteBuffer(s[_]);o=[],s={},r={}}return{bind:c,update:l,dispose:u}}var Gs=class{constructor(t={}){let{canvas:e=ah(),context:n=null,depth:s=!0,stencil:r=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:d="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:h=!1}=t;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let p=new Uint32Array(4),A=new Int32Array(4),g=null,u=null,_=[],M=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Pe,this.toneMapping=Sn,this.toneMappingExposure=1;let y=this,U=!1,b=0,E=0,L=null,I=-1,v=null,T=new se,H=new se,B=null,G=new Ot(0),Q=0,W=e.width,$=e.height,k=1,it=null,lt=null,yt=new se(0,0,W,$),Ut=new se(0,0,W,$),Kt=!1,X=new Hi,tt=!1,mt=!1,st=new ae,Mt=new ae,Et=new O,Lt=new se,ne={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Bt=!1;function re(){return L===null?k:1}let P=n;function we(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:s,stencil:r,antialias:a,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:d,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ja}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let V="webgl2";if(P=we(V,C),P===null)throw we(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Dt,Nt,It,Jt,vt,S,x,D,Y,K,q,At,rt,ht,zt,j,ut,_t,St,dt,Ft,Rt,Qt,w;function nt(){Dt=new Cf(P),Dt.init(),Rt=new jp(P,Dt),Nt=new ff(P,Dt,t,Rt),It=new Zp(P,Dt),Nt.reverseDepthBuffer&&h&&It.buffers.depth.setReversed(!0),Jt=new If(P),vt=new Dp,S=new Qp(P,Dt,It,vt,Nt,Rt,Jt),x=new gf(y),D=new xf(y),Y=new Th(P),Qt=new uf(P,Y),K=new yf(P,Y,Jt,Qt),q=new Mf(P,K,Y,Jt),St=new _f(P,Nt,S),j=new pf(vt),At=new Lp(y,x,D,Dt,Nt,Qt,j),rt=new ng(y,vt),ht=new Fp,zt=new Hp(Dt),_t=new hf(y,x,D,It,q,m,c),ut=new Xp(y,q,Nt),w=new ig(P,Jt,Nt,It),dt=new df(P,Dt,Jt),Ft=new vf(P,Dt,Jt),Jt.programs=At.programs,y.capabilities=Nt,y.extensions=Dt,y.properties=vt,y.renderLists=ht,y.shadowMap=ut,y.state=It,y.info=Jt}nt();let z=new Oa(y,P);this.xr=z,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=Dt.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Dt.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(W,$,!1))},this.getSize=function(C){return C.set(W,$)},this.setSize=function(C,V,N=!0){if(z.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}W=C,$=V,e.width=Math.floor(C*k),e.height=Math.floor(V*k),N===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(W*k,$*k).floor()},this.setDrawingBufferSize=function(C,V,N){W=C,$=V,k=N,e.width=Math.floor(C*N),e.height=Math.floor(V*N),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(T)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,V,N,F){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,V,N,F),It.viewport(T.copy(yt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Ut)},this.setScissor=function(C,V,N,F){C.isVector4?Ut.set(C.x,C.y,C.z,C.w):Ut.set(C,V,N,F),It.scissor(H.copy(Ut).multiplyScalar(k).round())},this.getScissorTest=function(){return Kt},this.setScissorTest=function(C){It.setScissorTest(Kt=C)},this.setOpaqueSort=function(C){it=C},this.setTransparentSort=function(C){lt=C},this.getClearColor=function(C){return C.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(C=!0,V=!0,N=!0){let F=0;if(C){let R=!1;if(L!==null){let J=L.texture.format;R=J===io||J===no||J===eo}if(R){let J=L.texture.type,ot=J===fn||J===qn||J===ki||J===Mi||J===$a||J===to,ft=_t.getClearColor(),pt=_t.getClearAlpha(),bt=ft.r,wt=ft.g,gt=ft.b;ot?(p[0]=bt,p[1]=wt,p[2]=gt,p[3]=pt,P.clearBufferuiv(P.COLOR,0,p)):(A[0]=bt,A[1]=wt,A[2]=gt,A[3]=pt,P.clearBufferiv(P.COLOR,0,A))}else F|=P.COLOR_BUFFER_BIT}V&&(F|=P.DEPTH_BUFFER_BIT),N&&(F|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),zt.dispose(),vt.dispose(),x.dispose(),D.dispose(),q.dispose(),Qt.dispose(),w.dispose(),At.dispose(),z.dispose(),z.removeEventListener("sessionstart",fo),z.removeEventListener("sessionend",po),Rn.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let C=Jt.autoReset,V=ut.enabled,N=ut.autoUpdate,F=ut.needsUpdate,R=ut.type;nt(),Jt.autoReset=C,ut.enabled=V,ut.autoUpdate=N,ut.needsUpdate=F,ut.type=R}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Tt(C){let V=C.target;V.removeEventListener("dispose",Tt),ie(V)}function ie(C){de(C),vt.remove(C)}function de(C){let V=vt.get(C).programs;V!==void 0&&(V.forEach(function(N){At.releaseProgram(N)}),C.isShaderMaterial&&At.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,N,F,R,J){V===null&&(V=ne);let ot=R.isMesh&&R.matrixWorld.determinant()<0,ft=hl(C,V,N,F,R);It.setMaterial(F,ot);let pt=N.index,bt=1;if(F.wireframe===!0){if(pt=K.getWireframeAttribute(N),pt===void 0)return;bt=2}let wt=N.drawRange,gt=N.attributes.position,Gt=wt.start*bt,jt=(wt.start+wt.count)*bt;J!==null&&(Gt=Math.max(Gt,J.start*bt),jt=Math.min(jt,(J.start+J.count)*bt)),pt!==null?(Gt=Math.max(Gt,0),jt=Math.min(jt,pt.count)):gt!=null&&(Gt=Math.max(Gt,0),jt=Math.min(jt,gt.count));let $t=jt-Gt;if($t<0||$t===1/0)return;Qt.setup(R,F,ft,N,pt);let Ce,Ht=dt;if(pt!==null&&(Ce=Y.get(pt),Ht=Ft,Ht.setIndex(Ce)),R.isMesh)F.wireframe===!0?(It.setLineWidth(F.wireframeLinewidth*re()),Ht.setMode(P.LINES)):Ht.setMode(P.TRIANGLES);else if(R.isLine){let xt=F.linewidth;xt===void 0&&(xt=1),It.setLineWidth(xt*re()),R.isLineSegments?Ht.setMode(P.LINES):R.isLineLoop?Ht.setMode(P.LINE_LOOP):Ht.setMode(P.LINE_STRIP)}else R.isPoints?Ht.setMode(P.POINTS):R.isSprite&&Ht.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Ht.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Dt.get("WEBGL_multi_draw"))Ht.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let xt=R._multiDrawStarts,$e=R._multiDrawCounts,Wt=R._multiDrawCount,Oe=pt?Y.get(pt).bytesPerElement:1,ti=vt.get(F).currentProgram.getUniforms();for(let Me=0;Me<Wt;Me++)ti.setValue(P,"_gl_DrawID",Me),Ht.render(xt[Me]/Oe,$e[Me])}else if(R.isInstancedMesh)Ht.renderInstances(Gt,$t,R.count);else if(N.isInstancedBufferGeometry){let xt=N._maxInstanceCount!==void 0?N._maxInstanceCount:1/0,$e=Math.min(N.instanceCount,xt);Ht.renderInstances(Gt,$t,$e)}else Ht.render(Gt,$t)};function Yt(C,V,N){C.transparent===!0&&C.side===cn&&C.forceSinglePass===!1?(C.side=Ie,C.needsUpdate=!0,$i(C,V,N),C.side=bn,C.needsUpdate=!0,$i(C,V,N),C.side=cn):$i(C,V,N)}this.compile=function(C,V,N=null){N===null&&(N=C),u=zt.get(N),u.init(V),M.push(u),N.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(u.pushLight(R),R.castShadow&&u.pushShadow(R))}),C!==N&&C.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(u.pushLight(R),R.castShadow&&u.pushShadow(R))}),u.setupLights();let F=new Set;return C.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let J=R.material;if(J)if(Array.isArray(J))for(let ot=0;ot<J.length;ot++){let ft=J[ot];Yt(ft,N,R),F.add(ft)}else Yt(J,N,R),F.add(J)}),M.pop(),u=null,F},this.compileAsync=function(C,V,N=null){let F=this.compile(C,V,N);return new Promise(R=>{function J(){if(F.forEach(function(ot){vt.get(ot).currentProgram.isReady()&&F.delete(ot)}),F.size===0){R(C);return}setTimeout(J,10)}Dt.get("KHR_parallel_shader_compile")!==null?J():setTimeout(J,10)})};let Fe=null;function Je(C){Fe&&Fe(C)}function fo(){Rn.stop()}function po(){Rn.start()}let Rn=new jc;Rn.setAnimationLoop(Je),typeof self!="undefined"&&Rn.setContext(self),this.setAnimationLoop=function(C){Fe=C,z.setAnimationLoop(C),C===null?Rn.stop():Rn.start()},z.addEventListener("sessionstart",fo),z.addEventListener("sessionend",po),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),z.enabled===!0&&z.isPresenting===!0&&(z.cameraAutoUpdate===!0&&z.updateCamera(V),V=z.getCamera()),C.isScene===!0&&C.onBeforeRender(y,C,V,L),u=zt.get(C,M.length),u.init(V),M.push(u),Mt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(Mt),mt=this.localClippingEnabled,tt=j.init(this.clippingPlanes,mt),g=ht.get(C,_.length),g.init(),_.push(g),z.enabled===!0&&z.isPresenting===!0){let J=y.xr.getDepthSensingMesh();J!==null&&nr(J,V,-1/0,y.sortObjects)}nr(C,V,0,y.sortObjects),g.finish(),y.sortObjects===!0&&g.sort(it,lt),Bt=z.enabled===!1||z.isPresenting===!1||z.hasDepthSensing()===!1,Bt&&_t.addToRenderList(g,C),this.info.render.frame++,tt===!0&&j.beginShadows();let N=u.state.shadowsArray;ut.render(N,C,V),tt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,R=g.transmissive;if(u.setupLights(),V.isArrayCamera){let J=V.cameras;if(R.length>0)for(let ot=0,ft=J.length;ot<ft;ot++){let pt=J[ot];mo(F,R,C,pt)}Bt&&_t.render(C);for(let ot=0,ft=J.length;ot<ft;ot++){let pt=J[ot];go(g,C,pt,pt.viewport)}}else R.length>0&&mo(F,R,C,V),Bt&&_t.render(C),go(g,C,V);L!==null&&(S.updateMultisampleRenderTarget(L),S.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(y,C,V),Qt.resetDefaultState(),I=-1,v=null,M.pop(),M.length>0?(u=M[M.length-1],tt===!0&&j.setGlobalState(y.clippingPlanes,u.state.camera)):u=null,_.pop(),_.length>0?g=_[_.length-1]:g=null};function nr(C,V,N,F){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)N=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)u.pushLight(C),C.castShadow&&u.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){F&&Lt.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Mt);let ot=q.update(C),ft=C.material;ft.visible&&g.push(C,ot,ft,N,Lt.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let ot=q.update(C),ft=C.material;if(F&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Lt.copy(C.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Lt.copy(ot.boundingSphere.center)),Lt.applyMatrix4(C.matrixWorld).applyMatrix4(Mt)),Array.isArray(ft)){let pt=ot.groups;for(let bt=0,wt=pt.length;bt<wt;bt++){let gt=pt[bt],Gt=ft[gt.materialIndex];Gt&&Gt.visible&&g.push(C,ot,Gt,N,Lt.z,gt)}}else ft.visible&&g.push(C,ot,ft,N,Lt.z,null)}}let J=C.children;for(let ot=0,ft=J.length;ot<ft;ot++)nr(J[ot],V,N,F)}function go(C,V,N,F){let R=C.opaque,J=C.transmissive,ot=C.transparent;u.setupLightsView(N),tt===!0&&j.setGlobalState(y.clippingPlanes,N),F&&It.viewport(T.copy(F)),R.length>0&&Ji(R,V,N),J.length>0&&Ji(J,V,N),ot.length>0&&Ji(ot,V,N),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function mo(C,V,N,F){if((N.isScene===!0?N.overrideMaterial:null)!==null)return;u.state.transmissionRenderTarget[F.id]===void 0&&(u.state.transmissionRenderTarget[F.id]=new pn(1,1,{generateMipmaps:!0,type:Dt.has("EXT_color_buffer_half_float")||Dt.has("EXT_color_buffer_float")?qi:fn,minFilter:Wn,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:kt.workingColorSpace}));let J=u.state.transmissionRenderTarget[F.id],ot=F.viewport||T;J.setSize(ot.z,ot.w);let ft=y.getRenderTarget();y.setRenderTarget(J),y.getClearColor(G),Q=y.getClearAlpha(),Q<1&&y.setClearColor(16777215,.5),y.clear(),Bt&&_t.render(N);let pt=y.toneMapping;y.toneMapping=Sn;let bt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),u.setupLightsView(F),tt===!0&&j.setGlobalState(y.clippingPlanes,F),Ji(C,N,F),S.updateMultisampleRenderTarget(J),S.updateRenderTargetMipmap(J),Dt.has("WEBGL_multisampled_render_to_texture")===!1){let wt=!1;for(let gt=0,Gt=V.length;gt<Gt;gt++){let jt=V[gt],$t=jt.object,Ce=jt.geometry,Ht=jt.material,xt=jt.group;if(Ht.side===cn&&$t.layers.test(F.layers)){let $e=Ht.side;Ht.side=Ie,Ht.needsUpdate=!0,Ao($t,N,F,Ce,Ht,xt),Ht.side=$e,Ht.needsUpdate=!0,wt=!0}}wt===!0&&(S.updateMultisampleRenderTarget(J),S.updateRenderTargetMipmap(J))}y.setRenderTarget(ft),y.setClearColor(G,Q),bt!==void 0&&(F.viewport=bt),y.toneMapping=pt}function Ji(C,V,N){let F=V.isScene===!0?V.overrideMaterial:null;for(let R=0,J=C.length;R<J;R++){let ot=C[R],ft=ot.object,pt=ot.geometry,bt=F===null?ot.material:F,wt=ot.group;ft.layers.test(N.layers)&&Ao(ft,V,N,pt,bt,wt)}}function Ao(C,V,N,F,R,J){C.onBeforeRender(y,V,N,F,R,J),C.modelViewMatrix.multiplyMatrices(N.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),R.onBeforeRender(y,V,N,F,C,J),R.transparent===!0&&R.side===cn&&R.forceSinglePass===!1?(R.side=Ie,R.needsUpdate=!0,y.renderBufferDirect(N,V,F,R,C,J),R.side=bn,R.needsUpdate=!0,y.renderBufferDirect(N,V,F,R,C,J),R.side=cn):y.renderBufferDirect(N,V,F,R,C,J),C.onAfterRender(y,V,N,F,R,J)}function $i(C,V,N){V.isScene!==!0&&(V=ne);let F=vt.get(C),R=u.state.lights,J=u.state.shadowsArray,ot=R.state.version,ft=At.getParameters(C,R.state,J,V,N),pt=At.getProgramCacheKey(ft),bt=F.programs;F.environment=C.isMeshStandardMaterial?V.environment:null,F.fog=V.fog,F.envMap=(C.isMeshStandardMaterial?D:x).get(C.envMap||F.environment),F.envMapRotation=F.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,bt===void 0&&(C.addEventListener("dispose",Tt),bt=new Map,F.programs=bt);let wt=bt.get(pt);if(wt!==void 0){if(F.currentProgram===wt&&F.lightsStateVersion===ot)return Co(C,ft),wt}else ft.uniforms=At.getUniforms(C),C.onBeforeCompile(ft,y),wt=At.acquireProgram(ft,pt),bt.set(pt,wt),F.uniforms=ft.uniforms;let gt=F.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(gt.clippingPlanes=j.uniform),Co(C,ft),F.needsLights=dl(C),F.lightsStateVersion=ot,F.needsLights&&(gt.ambientLightColor.value=R.state.ambient,gt.lightProbe.value=R.state.probe,gt.directionalLights.value=R.state.directional,gt.directionalLightShadows.value=R.state.directionalShadow,gt.spotLights.value=R.state.spot,gt.spotLightShadows.value=R.state.spotShadow,gt.rectAreaLights.value=R.state.rectArea,gt.ltc_1.value=R.state.rectAreaLTC1,gt.ltc_2.value=R.state.rectAreaLTC2,gt.pointLights.value=R.state.point,gt.pointLightShadows.value=R.state.pointShadow,gt.hemisphereLights.value=R.state.hemi,gt.directionalShadowMap.value=R.state.directionalShadowMap,gt.directionalShadowMatrix.value=R.state.directionalShadowMatrix,gt.spotShadowMap.value=R.state.spotShadowMap,gt.spotLightMatrix.value=R.state.spotLightMatrix,gt.spotLightMap.value=R.state.spotLightMap,gt.pointShadowMap.value=R.state.pointShadowMap,gt.pointShadowMatrix.value=R.state.pointShadowMatrix),F.currentProgram=wt,F.uniformsList=null,wt}function xo(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=yi.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Co(C,V){let N=vt.get(C);N.outputColorSpace=V.outputColorSpace,N.batching=V.batching,N.batchingColor=V.batchingColor,N.instancing=V.instancing,N.instancingColor=V.instancingColor,N.instancingMorph=V.instancingMorph,N.skinning=V.skinning,N.morphTargets=V.morphTargets,N.morphNormals=V.morphNormals,N.morphColors=V.morphColors,N.morphTargetsCount=V.morphTargetsCount,N.numClippingPlanes=V.numClippingPlanes,N.numIntersection=V.numClipIntersection,N.vertexAlphas=V.vertexAlphas,N.vertexTangents=V.vertexTangents,N.toneMapping=V.toneMapping}function hl(C,V,N,F,R){V.isScene!==!0&&(V=ne),S.resetTextureUnits();let J=V.fog,ot=F.isMeshStandardMaterial?V.environment:null,ft=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:wi,pt=(F.isMeshStandardMaterial?D:x).get(F.envMap||ot),bt=F.vertexColors===!0&&!!N.attributes.color&&N.attributes.color.itemSize===4,wt=!!N.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),gt=!!N.morphAttributes.position,Gt=!!N.morphAttributes.normal,jt=!!N.morphAttributes.color,$t=Sn;F.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&($t=y.toneMapping);let Ce=N.morphAttributes.position||N.morphAttributes.normal||N.morphAttributes.color,Ht=Ce!==void 0?Ce.length:0,xt=vt.get(F),$e=u.state.lights;if(tt===!0&&(mt===!0||C!==v)){let Ve=C===v&&F.id===I;j.setState(F,C,Ve)}let Wt=!1;F.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==$e.state.version||xt.outputColorSpace!==ft||R.isBatchedMesh&&xt.batching===!1||!R.isBatchedMesh&&xt.batching===!0||R.isBatchedMesh&&xt.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&xt.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&xt.instancing===!1||!R.isInstancedMesh&&xt.instancing===!0||R.isSkinnedMesh&&xt.skinning===!1||!R.isSkinnedMesh&&xt.skinning===!0||R.isInstancedMesh&&xt.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&xt.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&xt.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&xt.instancingMorph===!1&&R.morphTexture!==null||xt.envMap!==pt||F.fog===!0&&xt.fog!==J||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==j.numPlanes||xt.numIntersection!==j.numIntersection)||xt.vertexAlphas!==bt||xt.vertexTangents!==wt||xt.morphTargets!==gt||xt.morphNormals!==Gt||xt.morphColors!==jt||xt.toneMapping!==$t||xt.morphTargetsCount!==Ht)&&(Wt=!0):(Wt=!0,xt.__version=F.version);let Oe=xt.currentProgram;Wt===!0&&(Oe=$i(F,V,R));let ti=!1,Me=!1,Ri=!1,te=Oe.getUniforms(),qe=xt.uniforms;if(It.useProgram(Oe.program)&&(ti=!0,Me=!0,Ri=!0),F.id!==I&&(I=F.id,Me=!0),ti||v!==C){It.buffers.depth.getReversed()?(st.copy(C.projectionMatrix),ch(st),lh(st),te.setValue(P,"projectionMatrix",st)):te.setValue(P,"projectionMatrix",C.projectionMatrix),te.setValue(P,"viewMatrix",C.matrixWorldInverse);let gn=te.map.cameraPosition;gn!==void 0&&gn.setValue(P,Et.setFromMatrixPosition(C.matrixWorld)),Nt.logarithmicDepthBuffer&&te.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&te.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Me=!0,Ri=!0)}if(R.isSkinnedMesh){te.setOptional(P,R,"bindMatrix"),te.setOptional(P,R,"bindMatrixInverse");let Ve=R.skeleton;Ve&&(Ve.boneTexture===null&&Ve.computeBoneTexture(),te.setValue(P,"boneTexture",Ve.boneTexture,S))}R.isBatchedMesh&&(te.setOptional(P,R,"batchingTexture"),te.setValue(P,"batchingTexture",R._matricesTexture,S),te.setOptional(P,R,"batchingIdTexture"),te.setValue(P,"batchingIdTexture",R._indirectTexture,S),te.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&te.setValue(P,"batchingColorTexture",R._colorsTexture,S));let Pi=N.morphAttributes;if((Pi.position!==void 0||Pi.normal!==void 0||Pi.color!==void 0)&&St.update(R,N,Oe),(Me||xt.receiveShadow!==R.receiveShadow)&&(xt.receiveShadow=R.receiveShadow,te.setValue(P,"receiveShadow",R.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(qe.envMap.value=pt,qe.flipEnvMap.value=pt.isCubeTexture&&pt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&V.environment!==null&&(qe.envMapIntensity.value=V.environmentIntensity),Me&&(te.setValue(P,"toneMappingExposure",y.toneMappingExposure),xt.needsLights&&ul(qe,Ri),J&&F.fog===!0&&rt.refreshFogUniforms(qe,J),rt.refreshMaterialUniforms(qe,F,k,$,u.state.transmissionRenderTarget[C.id]),yi.upload(P,xo(xt),qe,S)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(yi.upload(P,xo(xt),qe,S),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&te.setValue(P,"center",R.center),te.setValue(P,"modelViewMatrix",R.modelViewMatrix),te.setValue(P,"normalMatrix",R.normalMatrix),te.setValue(P,"modelMatrix",R.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let Ve=F.uniformsGroups;for(let gn=0,mn=Ve.length;gn<mn;gn++){let yo=Ve[gn];w.update(yo,Oe),w.bind(yo,Oe)}}return Oe}function ul(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function dl(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,V,N){vt.get(C.texture).__webglTexture=V,vt.get(C.depthTexture).__webglTexture=N;let F=vt.get(C);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=N===void 0,F.__autoAllocateDepthBuffer||Dt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let N=vt.get(C);N.__webglFramebuffer=V,N.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,N=0){L=C,b=V,E=N;let F=!0,R=null,J=!1,ot=!1;if(C){let pt=vt.get(C);if(pt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(P.FRAMEBUFFER,null),F=!1;else if(pt.__webglFramebuffer===void 0)S.setupRenderTarget(C);else if(pt.__hasExternalTextures)S.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let gt=C.depthTexture;if(pt.__boundDepthTexture!==gt){if(gt!==null&&vt.has(gt)&&(C.width!==gt.image.width||C.height!==gt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(C)}}let bt=C.texture;(bt.isData3DTexture||bt.isDataArrayTexture||bt.isCompressedArrayTexture)&&(ot=!0);let wt=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(wt[V])?R=wt[V][N]:R=wt[V],J=!0):C.samples>0&&S.useMultisampledRTT(C)===!1?R=vt.get(C).__webglMultisampledFramebuffer:Array.isArray(wt)?R=wt[N]:R=wt,T.copy(C.viewport),H.copy(C.scissor),B=C.scissorTest}else T.copy(yt).multiplyScalar(k).floor(),H.copy(Ut).multiplyScalar(k).floor(),B=Kt;if(It.bindFramebuffer(P.FRAMEBUFFER,R)&&F&&It.drawBuffers(C,R),It.viewport(T),It.scissor(H),It.setScissorTest(B),J){let pt=vt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,pt.__webglTexture,N)}else if(ot){let pt=vt.get(C.texture),bt=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,pt.__webglTexture,N||0,bt)}I=-1},this.readRenderTargetPixels=function(C,V,N,F,R,J,ot){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ft=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){It.bindFramebuffer(P.FRAMEBUFFER,ft);try{let pt=C.texture,bt=pt.format,wt=pt.type;if(!Nt.textureFormatReadable(bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Nt.textureTypeReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-F&&N>=0&&N<=C.height-R&&P.readPixels(V,N,F,R,Rt.convert(bt),Rt.convert(wt),J)}finally{let pt=L!==null?vt.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,pt)}}},this.readRenderTargetPixelsAsync=async function(C,V,N,F,R,J,ot){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ft=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(ft=ft[ot]),ft){let pt=C.texture,bt=pt.format,wt=pt.type;if(!Nt.textureFormatReadable(bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Nt.textureTypeReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-F&&N>=0&&N<=C.height-R){It.bindFramebuffer(P.FRAMEBUFFER,ft);let gt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.bufferData(P.PIXEL_PACK_BUFFER,J.byteLength,P.STREAM_READ),P.readPixels(V,N,F,R,Rt.convert(bt),Rt.convert(wt),0);let Gt=L!==null?vt.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,Gt);let jt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await oh(P,jt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,gt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,J),P.deleteBuffer(gt),P.deleteSync(jt),J}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,N=0){C.isTexture!==!0&&(Oi("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let F=Math.pow(2,-N),R=Math.floor(C.image.width*F),J=Math.floor(C.image.height*F),ot=V!==null?V.x:0,ft=V!==null?V.y:0;S.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,N,0,0,ot,ft,R,J),It.unbindTexture()},this.copyTextureToTexture=function(C,V,N=null,F=null,R=0){C.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,C=arguments[1],V=arguments[2],R=arguments[3]||0,N=null);let J,ot,ft,pt,bt,wt,gt,Gt,jt,$t=C.isCompressedTexture?C.mipmaps[R]:C.image;N!==null?(J=N.max.x-N.min.x,ot=N.max.y-N.min.y,ft=N.isBox3?N.max.z-N.min.z:1,pt=N.min.x,bt=N.min.y,wt=N.isBox3?N.min.z:0):(J=$t.width,ot=$t.height,ft=$t.depth||1,pt=0,bt=0,wt=0),F!==null?(gt=F.x,Gt=F.y,jt=F.z):(gt=0,Gt=0,jt=0);let Ce=Rt.convert(V.format),Ht=Rt.convert(V.type),xt;V.isData3DTexture?(S.setTexture3D(V,0),xt=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(S.setTexture2DArray(V,0),xt=P.TEXTURE_2D_ARRAY):(S.setTexture2D(V,0),xt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let $e=P.getParameter(P.UNPACK_ROW_LENGTH),Wt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Oe=P.getParameter(P.UNPACK_SKIP_PIXELS),ti=P.getParameter(P.UNPACK_SKIP_ROWS),Me=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,$t.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,$t.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,pt),P.pixelStorei(P.UNPACK_SKIP_ROWS,bt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,wt);let Ri=C.isDataArrayTexture||C.isData3DTexture,te=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let qe=vt.get(C),Pi=vt.get(V),Ve=vt.get(qe.__renderTarget),gn=vt.get(Pi.__renderTarget);It.bindFramebuffer(P.READ_FRAMEBUFFER,Ve.__webglFramebuffer),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,gn.__webglFramebuffer);for(let mn=0;mn<ft;mn++)Ri&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(C).__webglTexture,R,wt+mn),C.isDepthTexture?(te&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,R,jt+mn),P.blitFramebuffer(pt,bt,J,ot,gt,Gt,J,ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):te?P.copyTexSubImage3D(xt,R,gt,Gt,jt+mn,pt,bt,J,ot):P.copyTexSubImage2D(xt,R,gt,Gt,jt+mn,pt,bt,J,ot);It.bindFramebuffer(P.READ_FRAMEBUFFER,null),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else te?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(xt,R,gt,Gt,jt,J,ot,ft,Ce,Ht,$t.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(xt,R,gt,Gt,jt,J,ot,ft,Ce,$t.data):P.texSubImage3D(xt,R,gt,Gt,jt,J,ot,ft,Ce,Ht,$t):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,gt,Gt,J,ot,Ce,Ht,$t.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,gt,Gt,$t.width,$t.height,Ce,$t.data):P.texSubImage2D(P.TEXTURE_2D,R,gt,Gt,J,ot,Ce,Ht,$t);P.pixelStorei(P.UNPACK_ROW_LENGTH,$e),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Wt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Oe),P.pixelStorei(P.UNPACK_SKIP_ROWS,ti),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Me),R===0&&V.generateMipmaps&&P.generateMipmap(xt),It.unbindTexture()},this.copyTextureToTexture3D=function(C,V,N=null,F=null,R=0){return C.isTexture!==!0&&(Oi("WebGLRenderer: copyTextureToTexture3D function signature has changed."),N=arguments[0]||null,F=arguments[1]||null,C=arguments[2],V=arguments[3],R=arguments[4]||0),Oi('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,N,F,R)},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&S.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?S.setTextureCube(C,0):C.isData3DTexture?S.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?S.setTexture2DArray(C,0):S.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){b=0,E=0,L=null,It.reset(),Qt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=kt._getUnpackColorSpace()}};var Hs=class extends xe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ze,this.environmentIntensity=1,this.environmentRotation=new Ze,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ws=class i extends wn{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(o+a,Math.PI),l=0,d=[],f=new O,h=new O,m=[],p=[],A=[],g=[];for(let u=0;u<=n;u++){let _=[],M=u/n,y=0;u===0&&o===0?y=.5/e:u===n&&c===Math.PI&&(y=-.5/e);for(let U=0;U<=e;U++){let b=U/e;f.x=-t*Math.cos(s+b*r)*Math.sin(o+M*a),f.y=t*Math.cos(o+M*a),f.z=t*Math.sin(s+b*r)*Math.sin(o+M*a),p.push(f.x,f.y,f.z),h.copy(f).normalize(),A.push(h.x,h.y,h.z),g.push(b+y,1-M),_.push(l++)}d.push(_)}for(let u=0;u<n;u++)for(let _=0;_<e;_++){let M=d[u][_+1],y=d[u][_],U=d[u+1][_],b=d[u+1][_+1];(u!==0||o>0)&&m.push(M,y,b),(u!==n-1||c<Math.PI)&&m.push(y,U,b)}this.setIndex(m),this.setAttribute("position",new Le(p,3)),this.setAttribute("normal",new Le(A,3)),this.setAttribute("uv",new Le(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var qs=class extends Yn{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Ot(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ot(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Xc,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ze,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function _s(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function sg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ti=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let o;e:{i:if(!(t<s)){for(let a=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=s,s=e[++n],t<s)break t}o=e.length;break e}if(!(t>=r)){let a=e[1];t<a&&(n=2,r=a);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(s=r,r=e[--n-1],t>=r)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let o=0;o!==s;++o)e[o]=n[r+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ba=class extends Ti{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Do,endingEnd:Do}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,o=t+1,a=s[r],c=s[o];if(a===void 0)switch(this.getSettings_().endingStart){case No:r=t,a=2*e-n;break;case Fo:r=s.length-2,a=e+s[r]-s[r+1];break;default:r=t,a=n}if(c===void 0)switch(this.getSettings_().endingEnd){case No:o=t,c=2*n-e;break;case Fo:o=1,c=n+s[1]-s[0];break;default:o=t-1,c=e}let l=(n-e)*.5,d=this.valueSize;this._weightPrev=l/(e-a),this._weightNext=l/(c-n),this._offsetPrev=r*d,this._offsetNext=o*d}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=this._offsetPrev,f=this._offsetNext,h=this._weightPrev,m=this._weightNext,p=(n-e)/(s-e),A=p*p,g=A*p,u=-h*g+2*h*A-h*p,_=(1+h)*g+(-1.5-2*h)*A+(-.5+h)*p+1,M=(-1-m)*g+(1.5+m)*A+.5*p,y=m*g-m*A;for(let U=0;U!==a;++U)r[U]=u*o[d+U]+_*o[l+U]+M*o[c+U]+y*o[f+U];return r}},za=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=t*a,l=c-a,d=(n-e)/(s-e),f=1-d;for(let h=0;h!==a;++h)r[h]=o[l+h]*f+o[c+h]*d;return r}},ka=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},We=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=_s(e,this.TimeBufferType),this.values=_s(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:_s(t.times,Array),values:_s(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new ka(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new za(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ba(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case ws:e=this.InterpolantFactoryMethodDiscrete;break;case ya:e=this.InterpolantFactoryMethodLinear;break;case rr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ws;case this.InterpolantFactoryMethodLinear:return ya;case this.InterpolantFactoryMethodSmooth:return rr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,o=s-1;for(;r!==s&&n[r]<t;)++r;for(;o!==-1&&n[o]>e;)--o;if(++o,r!==0||o!==s){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==r;a++){let c=n[a];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,c),t=!1;break}if(o!==null&&o>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,c,o),t=!1;break}o=c}if(s!==void 0&&sg(s))for(let a=0,c=s.length;a!==c;++a){let l=s[a];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===rr,r=t.length-1,o=1;for(let a=1;a<r;++a){let c=!1,l=t[a],d=t[a+1];if(l!==d&&(a!==1||l!==t[0]))if(s)c=!0;else{let f=a*n,h=f-n,m=f+n;for(let p=0;p!==n;++p){let A=e[f+p];if(A!==e[h+p]||A!==e[m+p]){c=!0;break}}}if(c){if(a!==o){t[o]=t[a];let f=a*n,h=o*n;for(let m=0;m!==n;++m)e[h+m]=e[f+m]}++o}}if(r>0){t[o]=t[r];for(let a=r*n,c=o*n,l=0;l!==n;++l)e[c+l]=e[a+l];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};We.prototype.TimeBufferType=Float32Array;We.prototype.ValueBufferType=Float32Array;We.prototype.DefaultInterpolation=ya;var Qn=class extends We{constructor(t,e,n){super(t,e,n)}};Qn.prototype.ValueTypeName="bool";Qn.prototype.ValueBufferType=Array;Qn.prototype.DefaultInterpolation=ws;Qn.prototype.InterpolantFactoryMethodLinear=void 0;Qn.prototype.InterpolantFactoryMethodSmooth=void 0;var Ga=class extends We{};Ga.prototype.ValueTypeName="color";var Ha=class extends We{};Ha.prototype.ValueTypeName="number";var Wa=class extends Ti{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,c=(n-e)/(s-e),l=t*a;for(let d=l+a;l!==d;l+=4)Tn.slerpFlat(r,0,o,l-a,o,l,c);return r}},Xs=class extends We{InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}};Xs.prototype.ValueTypeName="quaternion";Xs.prototype.InterpolantFactoryMethodSmooth=void 0;var jn=class extends We{constructor(t,e,n){super(t,e,n)}};jn.prototype.ValueTypeName="string";jn.prototype.ValueBufferType=Array;jn.prototype.DefaultInterpolation=ws;jn.prototype.InterpolantFactoryMethodLinear=void 0;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var qa=class extends We{};qa.prototype.ValueTypeName="vector";var Xa=class{constructor(t,e,n){let s=this,r=!1,o=0,a=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(d){a++,r===!1&&s.onStart!==void 0&&s.onStart(d,o,a),r=!0},this.itemEnd=function(d){o++,s.onProgress!==void 0&&s.onProgress(d,o,a),o===a&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(d){s.onError!==void 0&&s.onError(d)},this.resolveURL=function(d){return c?c(d):d},this.setURLModifier=function(d){return c=d,this},this.addHandler=function(d,f){return l.push(d,f),this},this.removeHandler=function(d){let f=l.indexOf(d);return f!==-1&&l.splice(f,2),this},this.getHandler=function(d){for(let f=0,h=l.length;f<h;f+=2){let m=l[f],p=l[f+1];if(m.global&&(m.lastIndex=0),m.test(d))return p}return null}}},rg=new Xa,Ya=class{constructor(t){this.manager=t!==void 0?t:rg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ya.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ys=class extends xe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Ot(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},Zs=class extends Ys{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ot(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Lr=new ae,Rc=new O,Pc=new O,Za=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new ae,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Hi,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new se(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Rc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Rc),Pc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Pc),e.updateMatrixWorld(),Lr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Lr),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Lr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ka=class extends Za{constructor(){super(new Kn(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Wi=class extends Ys{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xe.DEFAULT_UP),this.updateMatrix(),this.target=new xe,this.shadow=new Ka}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ro="\\[\\]\\.:\\/",ag=new RegExp("["+ro+"]","g"),ao="[^"+ro+"]",og="[^"+ro.replace("\\.","")+"]",cg=/((?:WC+[\/:])*)/.source.replace("WC",ao),lg=/(WCOD+)?/.source.replace("WCOD",og),hg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ao),ug=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ao),dg=new RegExp("^"+cg+lg+hg+ug+"$"),fg=["material","materials","bones","map"],Qa=class{constructor(t,e,n){let s=n||ee.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ee=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ag,"")}static parseTrackName(t){let e=dg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);fg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===e||a.uuid===e)return a;let c=n(a.children);if(c)return c}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let d=0;d<t.length;d++)if(t[d].name===l){l=d;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let o=t[s];if(o===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ee.Composite=Qa;ee.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ee.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ee.prototype.GetterByBindingType=[ee.prototype._getValue_direct,ee.prototype._getValue_array,ee.prototype._getValue_arrayElement,ee.prototype._getValue_toArray];ee.prototype.SetterByBindingTypeAndVersioning=[[ee.prototype._setValue_direct,ee.prototype._setValue_direct_setNeedsUpdate,ee.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_array,ee.prototype._setValue_array_setNeedsUpdate,ee.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_arrayElement,ee.prototype._setValue_arrayElement_setNeedsUpdate,ee.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ee.prototype._setValue_fromArray,ee.prototype._setValue_fromArray_setNeedsUpdate,ee.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Eg=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ja}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ja);var $s=256,Js=null,Jn=new Map,ge=(i,t={})=>new qs({color:i,roughness:.4,metalness:.06,...t}),nl=new Ws(1,32,20),Vn=(i,t,e,n,s,r,o)=>{let a=new Ae(nl,o);return a.position.set(i,t,e),a.scale.set(n,s,r),a},Qe=(i,t,e,n,s,r,o)=>{let a=new Ae(new Zn(i,t,e),n);return a.position.set(s,r,o),a};function il(){if(Js)return Js;let i=document.createElement("canvas");i.width=i.height=$s;let t=new Gs({canvas:i,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize($s,$s,!1);let e=new Hs;e.add(new Zs(16774376,8018600,1.5));let n=new Wi(16773336,2.4);n.position.set(-4,10,4),e.add(n);let s=new Wi(12558591,.8);s.position.set(5,3,-4),e.add(s);let r=new Kn(-2.6,2.6,2.6,-2.6,.1,40);return r.position.set(0,12,6.5),r.lookAt(0,.3,0),Js={cv:i,r:t,scene:e,cam:r},Js}function gg(i){let{cv:t,r:e,scene:n,cam:s}=il();n.add(i),e.render(n,s),n.remove(i);let r=document.createElement("canvas");return r.width=r.height=$s,r.getContext("2d").drawImage(t,0,0),r}function sl(i){let t="d"+i;if(Jn.has(t))return Jn.get(t);let e=new un,n=ge("#ffd23a",{roughness:.3}),s=ge("#2a2a3a",{roughness:.8}),r=ge("#9aa0b8",{metalness:.5,roughness:.3});for(let c of[-1,1]){let l=Qe(.55,.6,2,s,c*.95,.3,0);e.add(l);for(let d=0;d<7;d++)e.add(Qe(.62,.08,.1,ge("#4a4a5a"),c*.95,.62,-.9+(d/7+i/14)%1*1.9));e.add(Vn(c*.95,.3,1,.3,.3,.3,s))}e.add(Qe(1.5,.7,1.8,n,0,.7,.1)),e.add(Qe(1.52,.12,1.84,ge("#e8a820"),0,.42,.1)),e.add(Qe(1,.85,.9,ge("#ffe680"),0,1.4,.45));let o=Qe(.86,.5,.05,ge("#8ad8ff",{roughness:.05,transparent:!0,opacity:.75}),0,1.5,0);e.add(o),e.add(Qe(1.1,.1,1,n,0,1.88,.45)),e.add(Vn(0,1.45,.45,.32,.3,.3,ge("#f2c9a0"))),e.add(Vn(0,1.62,.45,.34,.16,.32,ge("#e8402a"))),e.add(Vn(.12,1.5,.15,.06,.07,.04,ge("#222"))),e.add(Vn(-.12,1.5,.15,.06,.07,.04,ge("#222"))),e.add(Vn(0,2,.2,.14,.12,.14,ge("#ff5a3a",{emissive:"#ff3a1a",emissiveIntensity:.8})));let a=Qe(2.6,.75,.22,r,0,.55,-1.45);a.rotation.x=-.15,e.add(a);for(let c of[-1,1]){e.add(Qe(.16,.8,.7,ge("#8a90a8",{metalness:.5}),c*1.3,.55,-1.2));let l=Qe(.14,.14,1,ge("#6a7088"),c*.55,.45,-1);e.add(l)}return e.position.z=.3,Jn.set(t,gg(e)),Jn.get(t)}function rl(i,t){let e="m"+i+t;if(Jn.has(e))return Jn.get(e);let{cv:n,r:s,scene:r}=il(),o=new Kn(-1.1,1.1,1.1,-1.1,.1,20);o.position.set(0,3,5),o.lookAt(0,0,0);let a=new un;a.add(new Ae(nl,ge(t,{roughness:.08,metalness:.15,clearcoat:1})));let c=Vn(0,0,0,.72,.72,.72,ge(i,{roughness:.2,emissive:i,emissiveIntensity:.35}));a.add(c),a.add(Vn(-.4,.45,.65,.2,.12,.1,new bi({color:"#fff"}))),r.add(a),s.render(r,o),r.remove(a);let l=document.createElement("canvas");return l.width=l.height=128,l.getContext("2d").drawImage(n,0,0,128,128),Jn.set(e,l),l}var oo={title:["\u062C\u0631\u0651\u0627\u0641\u0629 \u0627\u0644\u0643\u0631\u0627\u062A","Marble Dozer"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","Play"],level:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629","Level"],levels:["\u0627\u0644\u0645\u0631\u0627\u062D\u0644","Levels"],drag:["\u0627\u0633\u062D\u0628 \u0639\u0634\u0627\u0646 \u062A\u0633\u0648\u0642","DRAG TO DRIVE"],firstPush:["\u0623\u0648\u0644 \u062F\u0641\u0639\u0629","First Push"],twoColors:["\u0644\u0648\u0646\u064A\u0646","Two Colors"],doubleUp:["\u0636\u0639\u0641 \u0627\u0644\u0636\u0639\u0641","Double Up"],movingWalls:["\u062D\u064A\u0637\u0627\u0646 \u0628\u062A\u062A\u062D\u0631\u0643","Moving Walls"],bumpIt:["\u0627\u0635\u0637\u062F\u0627\u0645!","Bump It"],beltUp:["\u0633\u064A\u0648\u0631 \u0645\u062A\u062D\u0631\u0643\u0629","Belt Up"],rampUp:["\u0645\u0646\u062D\u062F\u0631\u0627\u062A","Ramp Up"],tripleTrouble:["\u062A\u0644\u0627\u062A \u0623\u0636\u0639\u0627\u0641","Triple Trouble"],mixMaster:["\u062E\u0644\u064A\u0637 \u0627\u0644\u0623\u0644\u0648\u0627\u0646","Mix Master"],marbleMaster:["\u0633\u064A\u062F \u0627\u0644\u0643\u0631\u0627\u062A","Marble Master"],awesome:["\u0631\u0627\u0626\u0639!","AWESOME!"],blue:["\u0627\u0644\u0623\u0632\u0631\u0642","BLUE"],red:["\u0627\u0644\u0623\u062D\u0645\u0631","RED"],yellow:["\u0627\u0644\u0623\u0635\u0641\u0631","YELLOW"],green:["\u0627\u0644\u0623\u062E\u0636\u0631","GREEN"],purple:["\u0627\u0644\u0628\u0646\u0641\u0633\u062C\u064A","PURPLE"],done:["\u062E\u0644\u0651\u0635!","DONE!"],complete:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u062E\u0644\u0635\u062A!","Level complete!"],timeup:["\u0627\u0644\u0648\u0642\u062A \u062E\u0644\u0635!","Time's up!"],timeupText:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0647\u062A\u0644\u062D\u0642 \u0627\u0644\u0645\u0631\u0629 \u062F\u064A!","Try again, you can make it!"],tryAgain:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A","Try again"],next:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Next level"],replay:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Replay"],allDone:["\u062E\u0644\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0631\u0627\u062D\u0644!","All levels done!"],pause:["\u0648\u0642\u0641\u0629","Paused"],resume:["\u0643\u0645\u0651\u0644","Resume"],back:["\u0631\u062C\u0648\u0639","Back"],exit:["\u062E\u0631\u0648\u062C","Exit"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"]},tr="ar",al=!1,ol=i=>{tr=i==="en"?"en":"ar"},cl=i=>{al=!!i},co=()=>tr,Xt=i=>{let t=`${i}_${al?"f":"m"}`,e=oo[t]?t:i;return oo[e]?oo[e][tr==="en"?1:0]:i},$n=i=>tr==="en"?String(i):String(i).replace(/[0-9]/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]);var er=!1,Ag=`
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
`;function Ct(i,t={},...e){let n=document.createElement(i);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?n.className=r:s.startsWith("on")?n.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?n.style.cssText=r:n.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&n.append(s.nodeType?s:document.createTextNode(String(s)));return n}var _e=Math.PI*2,Zi=(i,t="1em")=>{let e=document.createElement("span");return e.style.cssText="display:inline-flex;width:"+t+";height:"+t+";align-items:center;justify-content:center;vertical-align:-.12em",e.innerHTML=i,e},Ki={lock:'<svg viewBox="0 0 24 24" width="100%" height="100%"><rect x="5" y="11" width="14" height="10" rx="2.5" fill="#eef2f8"/><path d="M8 11V8a4 4 0 018 0v3" stroke="#eef2f8" stroke-width="2.4" fill="none"/></svg>',star:'<svg viewBox="0 0 24 24" width="100%" height="100%"><path d="M12 2l3 6.6 7 .8-5.2 4.8 1.5 7L12 17.6 5.7 21.2l1.5-7L2 9.4l7-.8z" fill="#ffd23a" stroke="#b8860b" stroke-width="1"/></svg>',clock:'<svg viewBox="0 0 24 24" width="100%" height="100%"><circle cx="12" cy="13" r="8.5" fill="#fff"/><path d="M12 8v5l3.5 2" stroke="#3a2a5a" stroke-width="2.2" fill="none" stroke-linecap="round"/><path d="M9 2.5h6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg>'},xg=()=>ji.slice(0,3).map(([i,t])=>Ct("i",{style:`display:inline-block;width:calc(var(--u)*3.2);height:calc(var(--u)*3.2);border-radius:50%;margin:0 calc(var(--u)*.7);background:radial-gradient(circle at 35% 30%,${i},${t})`})),ji=[["#6ad0ff","#1a78e8"],["#ff7a8a","#d8283a"],["#ffe86a","#e8a810"],["#7ae88a","#1a9a3a"],["#c89aff","#7a3ad8"]],lo=["#2a8ae8","#e8323a","#f0b010","#2fa85a","#8a4ad8"],ll=["#ff6a8a","#ffa84a","#5ac8ff","#ffe05a","#7ae88a","#b08aff"];function Qi(i,t,e,n,s){if(i.beginPath(),t===0)i.arc(e,n,s,0,_e);else if(t===1)i.moveTo(e,n-s),i.lineTo(e+s*.95,n+s*.7),i.lineTo(e-s*.95,n+s*.7),i.closePath();else if(t===2){for(let r=0;r<10;r++){let o=-Math.PI/2+r*Math.PI/5,a=r%2?s*.45:s;i.lineTo(e+Math.cos(o)*a,n+Math.sin(o)*a)}i.closePath()}else t===3?i.rect(e-s*.8,n-s*.8,s*1.6,s*1.6):(i.moveTo(e,n-s),i.lineTo(e+s,n),i.lineTo(e,n+s),i.lineTo(e-s,n),i.closePath())}var ho=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),ol(e.lang),cl(e.gender==="girl"),this.age=Number(e.age)||5,this.easy=this.age<=4,this.save=Mo(e.save),this.base=e.base||"./",this.sound=new ei,this.sound.muted=!!this.save.muted,document.getElementById("md-style")||document.head.append(Ct("style",{id:"md-style"},Ag)),this.root=Ct("div",{class:"md-root",dir:co()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=Ct("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=Ct("div",{class:"md-layer"}),this.root.append(this.layer),this.mode="menu",this.gm=null,this.stick=null,this.fx=[],this.texts=[],this.tracks=[],this.keys=new Set,this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.t0=performance.now(),this.last=this.t0,this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=[new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"})];await Promise.race([Promise.all(t.map(e=>e.load().then(n=>document.fonts.add(n)))),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.cw,this.ch*.62)/100,this.root.style.setProperty("--u",`${this.u}px`);let e=Math.min(this.cw*.94/60,this.ch*(this.cw>this.ch?.8:.74)/90);this.k=e,this.ax=this.cw/2,this.ay=this.ch*(this.cw>this.ch?.175:.2),this.ah=90*e*.92,this.mat=null}P(t,e){let n=e/90,s=.82+.18*n;return[this.ax+(t-60/2)*this.k*s,this.ay+n*this.ah]}S(t){return this.k*(.82+.18*(t/90))}_bind(){let t=this.root;for(let n of["pointerdown","pointerup","touchend","click","keydown"])t.addEventListener(n,()=>this.sound.unlock(),{capture:!0,passive:!0});t.addEventListener("pointerdown",n=>{if(n.target.closest("button")||this.mode!=="play")return;let s=t.getBoundingClientRect();this.stick={x0:n.clientX-s.left,y0:n.clientY-s.top,x:n.clientX-s.left,y:n.clientY-s.top,id:n.pointerId},this._hideHint()}),t.addEventListener("pointermove",n=>{if(!this.stick||n.pointerId!==this.stick.id)return;let s=t.getBoundingClientRect();this.stick.x=n.clientX-s.left,this.stick.y=n.clientY-s.top});let e=n=>{this.stick&&n.pointerId===this.stick.id&&(this.stick=null)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),this._onKey=n=>{let s=n.key.toLowerCase();["arrowleft","arrowright","arrowup","arrowdown","a","d","w","s"].includes(s)&&(n.preventDefault(),n.type==="keydown"?this.keys.add(s):this.keys.delete(s))},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&this._pause()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis),this.soundPill=Ct("button",{class:"md-soundpill",onclick:n=>{n.stopPropagation(),this.sound.unlock()}},Xt("sound")),t.append(this.soundPill),this._tapped=!1,t.addEventListener("pointerup",()=>{this._tapped=!0},!0),this._pill=setInterval(()=>{this.soundPill.style.display=this._tapped&&!this.sound.muted&&!this.sound.on&&!document.hidden?"block":"none"},700)}_input(){if(this.stick){let e=this.u*12,n=this.stick.x-this.stick.x0,s=this.stick.y-this.stick.y0,r=Math.hypot(n,s);return r>e&&(n*=e/r,s*=e/r,this.stick.x0=this.stick.x-n,this.stick.y0=this.stick.y-s),{sx:n/e,sy:s/e}}let t=this.keys;return t.size?{sx:(t.has("arrowright")||t.has("d")?1:0)-(t.has("arrowleft")||t.has("a")?1:0),sy:(t.has("arrowdown")||t.has("s")?1:0)-(t.has("arrowup")||t.has("w")?1:0)}:{sx:0,sy:0}}_clear(){this.layer.replaceChildren(),this.hud=null}_saveNow(){this.post({type:"save",save:JSON.parse(JSON.stringify(this.save))})}_say(t,e="",n=1.6,s=!1){this.sayEl&&(this.sayEl.replaceChildren(t,e?Ct("small",{},e):""),this.sayEl.className=`md-say show${s?" gold":""}`,clearTimeout(this._st),this._st=setTimeout(()=>this.sayEl&&this.sayEl.classList.remove("show"),n*1e3))}_hideHint(){this.hintEl&&this.hintEl.classList.remove("show")}_soundBtn(){let t=Ct("button",{class:"md-round",style:"right:calc(var(--u)*2)","aria-label":"sound"},this.sound.muted?"\u{1F507}":"\u{1F50A}");return t.addEventListener("click",e=>{e.stopPropagation(),this.sound.unlock(),this.sound.setMuted(!this.sound.muted),this.save.muted=this.sound.muted,this._saveNow(),t.textContent=this.sound.muted?"\u{1F507}":"\u{1F50A}"}),t}_exitBtn(){return Ct("button",{class:"md-round",style:"left:calc(var(--u)*2)","aria-label":Xt("exit"),onclick:()=>{this._saveNow(),this.post({type:"exit"})}},co()==="en"?"\u2190":"\u2192")}showMenu(){this.mode="menu",this.gm=null,this.sound.setMode("menu"),this._clear();let t=Object.keys(this.save.stars).length;this.layer.append(this._exitBtn(),this._soundBtn(),Ct("div",{class:"md-dim",style:"background:none"},Ct("div",{class:"md-card"},Ct("div",{class:"md-logo"},Xt("title")),Ct("div",{class:"md-small"},xg()),Ct("div",{class:"md-grid"},Array.from({length:10},(e,n)=>{var a;let s=n+1,r=s>this.save.unlocked,o=(a=this.save.stars[s])!=null?a:0;return Ct("button",{class:`md-lv${r?" lock":""}`,"aria-label":`${Xt("level")} ${s}`,onclick:()=>{if(r){this.sound.play("no");return}this.startLevel(s)}},r?Zi(Ki.lock,"1.3em"):$n(s),Ct("small",{},r?"":o?Array.from({length:o},()=>Zi(Ki.star,"0.9em")):"\xB7"))})),Ct("button",{class:"md-btn",onclick:()=>this.startLevel(Math.min(this.save.unlocked,10))},"\u25B6 ",Xt("play")),t>=10?Ct("div",{class:"md-small"},Xt("allDone")):null)))}startLevel(t){this.n=t,this.gm=new ts(t,Math.floor(Math.random()*1e9),this.easy),this.mode="play",this.fx=[],this.texts=[],this.tracks=[],this.stick=null,this.burst={n:0,t:0},this.lastTick=99,this._build(),this.sound.setMode("play");let e=this.gm.def;this._say(`${Xt("level").toUpperCase()} ${$n(t)}`,Xt(e.name),2.2,!0),t===1&&(this.hintEl.classList.add("show"),this._hintT=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),9e3))}_build(){this._clear();let t=this.gm.def;this.hud={time:Ct("span"),bar:Ct("b"),stars:Ct("span",{class:"st"}),counts:t.holes.map((n,s)=>({el:Ct("span"),pill:null,i:s}))},this.sayEl=Ct("div",{class:"md-say"}),this.hintEl=Ct("div",{class:"md-hint"},Xt("drag"));let e=t.holes.map((n,s)=>{let r=Ct("canvas",{width:44,height:44,style:"width:calc(var(--u)*4.4);height:calc(var(--u)*4.4)"}),o=r.getContext("2d");o.fillStyle=lo[n.c],Qi(o,n.c,22,22,18),o.fill(),o.lineWidth=4,o.strokeStyle="#fff",o.stroke();let a=Ct("div",{class:"md-pill",style:`border-color:${lo[n.c]}`},r,this.hud.counts[s].el);return this.hud.counts[s].pill=a,a});this.layer.append(this._exitBtn(),Ct("button",{class:"md-round",style:"left:calc(var(--u)*22)","aria-label":Xt("pause"),onclick:()=>this._pause()},"\u23F8"),this._soundBtn(),Ct("div",{class:"md-top"},Ct("div",{class:"md-ribbon"},`${Xt("level").toUpperCase()} ${$n(this.n)}`),Ct("div",{class:"md-timer"},Zi(Ki.clock,"1.1em"),this.hud.time,Ct("div",{class:"bar"},this.hud.bar),this.hud.stars),Ct("div",{class:"md-counts"},e)),this.sayEl,this.hintEl),this._hud()}_hud(){let t=this.gm;if(!t||!this.hud)return;let e=Math.max(0,Math.ceil(t.timeLeft));this.hud.time.textContent=`${Math.floor(e/60)}:${String(e%60).padStart(2,"0")}`;let n=t.timeLeft/t.def.time;this.hud.bar.style.width=`${n*100}%`,this.hud.bar.classList.toggle("low",n<.25);let s=t.starsLive;this.hud.stars.replaceChildren(...[1,2,3].map(r=>Ct("i",{class:r<=s?"":"off"},Zi(Ki.star)))),this.hud.counts.forEach(r=>{let o=t.holes[r.i];r.el.textContent=`${$n(Math.min(t.counts[r.i],o.target))}/${$n(o.target)}`,r.pill.classList.toggle("done",t.done[r.i])})}_pause(){this.mode==="play"&&(this.mode="paused",this.layer.append(Ct("div",{class:"md-dim",id:"md-pause"},Ct("div",{class:"md-card"},Ct("div",{class:"md-title"},Xt("pause")),Ct("button",{class:"md-btn",onclick:()=>{var t;(t=document.getElementById("md-pause"))==null||t.remove(),this.mode="play",this.last=performance.now()}},"\u25B6 ",Xt("resume")),Ct("button",{class:"md-btn alt",onclick:()=>this.startLevel(this.n)},"\u21BB ",Xt("replay")),Ct("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Xt("levels"))))))}_winCard(t){var n;this.save.stars[this.n]=Math.max((n=this.save.stars[this.n])!=null?n:0,t),this.n+1>this.save.unlocked&&this.n<10&&(this.save.unlocked=this.n+1),this._saveNow(),this.sound.play("win"),this.mode="won";let e=this.n>=10;this.layer.append(Ct("div",{class:"md-dim"},Ct("div",{class:"md-card"},Ct("div",{class:"md-title"},Xt("complete")),Ct("div",{class:"md-small"},`${Xt("level")} ${$n(this.n)} \xB7 ${Xt("win")}`),Ct("div",{class:"md-stars"},[1,2,3].map(s=>Ct("span",{class:s<=t?"":"off"},Zi(Ki.star,"1em")))),e?Ct("div",{class:"md-small"},Xt("allDone")):Ct("button",{class:"md-btn",onclick:()=>this.startLevel(this.n+1)},Xt("next")," \u25B6"),Ct("button",{class:"md-btn alt",onclick:()=>this.startLevel(this.n)},"\u21BB ",Xt("replay")),Ct("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Xt("levels")))))}_loseCard(){this.sound.play("lose"),this.mode="lost",this.layer.append(Ct("div",{class:"md-dim"},Ct("div",{class:"md-card"},Ct("div",{class:"md-title"},Xt("timeup")),Ct("div",{class:"md-small"},Xt("timeupText")),Ct("button",{class:"md-btn",onclick:()=>this.startLevel(this.n)},"\u21BB ",Xt("tryAgain")),Ct("button",{class:"md-btn dark",onclick:()=>this.showMenu()},Xt("levels")))))}_loop(){this._raf=requestAnimationFrame(()=>this._loop());let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3);this.last=t;let n=(t-this.t0)/1e3;this.mode==="play"&&this.gm&&this._tick(e),this._draw(n,e)}_tick(t){let e=this.gm,n=this._input(),s=e.step(t,n),r=0;for(let a of s)if(a.type==="score")this.sound.play("score",this.burst.n=this.burst.t>0?this.burst.n+1:1),this.burst.t=1.2,this._confetti(a.x,a.y,a.c),this.burst.n===8&&(this._say(Xt("awesome"),"",1.2),this.sound.play("awesome"));else if(a.type==="done")this._say(`${Xt(Io[a.c])} ${Xt("done")}`,"",1.5,!0),this.sound.play("done");else if(a.type==="gate"){this.sound.play("gate");let[c,l]=this.P(a.x,a.y);this.texts.push({x:c,y:l,text:`+${a.mul-1}`,k:0})}else a.type==="bump"?(!this._bumpGate||performance.now()-this._bumpGate>120)&&(this._bumpGate=performance.now(),this.sound.play("bump"),this.fx.push({k:0,kind:"bump",x:a.x,y:a.y})):a.type==="push"?r++:a.type==="won"?(this.mode="wait",setTimeout(()=>this._winCard(a.stars),900)):a.type==="lost"&&(this.mode="wait",setTimeout(()=>this._loseCard(),600));this.burst.t>0&&(this.burst.t-=t),r&&Math.random()<.3&&this.sound.play("click"),e.dz.speed>6&&(!this._rumble||performance.now()-this._rumble>160)&&(this._rumble=performance.now(),this.sound.play("rumble"));let o=e.dz;if(o.speed>3){let a=this.tracks[this.tracks.length-1];(!a||Math.hypot(a.x-o.x,a.y-o.y)>1.6)&&this.tracks.push({x:o.x-Math.cos(o.a)*2.2,y:o.y-Math.sin(o.a)*2.2,a:o.a,k:0})}for(let a of this.tracks)a.k+=t*.18;this.tracks=this.tracks.filter(a=>a.k<1).slice(-160),e.timeLeft<6&&e.state==="play"&&Math.ceil(e.timeLeft)!==this.lastTick&&(this.lastTick=Math.ceil(e.timeLeft),this.sound.play("tick")),this._hud()}_confetti(t,e,n){for(let s=0;s<6;s++)this.fx.push({k:0,kind:"spark",x:t,y:e,a:Math.random()*_e,c:n})}_matTexture(){if(this.mat)return this.mat;let t=document.createElement("canvas");t.width=this.cv.width,t.height=this.cv.height;let e=t.getContext("2d"),n=Math.max(40,this.cw/7)*this.dpr,s=["#ffd8ea","#d8ecff","#fff3c4","#d8ffe4","#ead8ff","#ffe0c8"];for(let o=0,a=0;o<t.height+n;o+=n,a++)for(let c=0,l=0;c<t.width+n;c+=n,l++){e.fillStyle=s[(l+a*2)%s.length],e.fillRect(c,o,n+1,n+1);let d=e.createLinearGradient(c,o,c+n,o+n);d.addColorStop(0,"rgba(255,255,255,.5)"),d.addColorStop(.45,"rgba(255,255,255,0)"),d.addColorStop(1,"rgba(90,60,140,.22)"),e.fillStyle=d,e.fillRect(c,o,n+1,n+1),e.strokeStyle="rgba(120,80,160,.28)",e.lineWidth=Math.max(2,n*.035),e.strokeRect(c+1,o+1,n-1,n-1),e.strokeStyle="rgba(255,255,255,.5)",e.lineWidth=Math.max(1,n*.012),e.strokeRect(c+n*.06,o+n*.06,n*.88,n*.88),e.fillStyle="rgba(255,255,255,0.55)",e.beginPath();let f=c+n/2,h=o+n/2,m=n*.22,p=(l*3+a)%4;if(p===0)e.arc(f,h,m,0,_e);else if(p===1)e.rect(f-m,h-m,m*2,m*2);else if(p===2)e.moveTo(f,h-m),e.lineTo(f+m,h+m),e.lineTo(f-m,h+m),e.closePath();else{for(let A=0;A<10;A++){let g=-Math.PI/2+A*Math.PI/5,u=A%2?m*.5:m;e.lineTo(f+Math.cos(g)*u,h+Math.sin(g)*u)}e.closePath()}e.fill()}let r=e.createRadialGradient(t.width/2,t.height/2,Math.min(t.width,t.height)*.35,t.width/2,t.height/2,Math.max(t.width,t.height)*.75);return r.addColorStop(0,"rgba(70,40,120,0)"),r.addColorStop(1,"rgba(70,40,120,.3)"),e.fillStyle=r,e.fillRect(0,0,t.width,t.height),this.mat=t,t}_quad(t,e,n,s,r,o,a,c,l,d){t.beginPath(),t.moveTo(e,n),t.lineTo(s,r),t.lineTo(o,a),t.lineTo(c,l),t.closePath(),t.fillStyle=d,t.fill()}_draw(t,e){let n=this.g;n.setTransform(1,0,0,1,0,0),n.drawImage(this._matTexture(),0,0),n.setTransform(this.dpr,0,0,this.dpr,0,0);let[s,r]=this.P(0,0),[o]=this.P(60,0),[a,c]=this.P(0,90),[l]=this.P(60,90);n.fillStyle="rgba(80,40,120,0.22)",n.beginPath(),n.moveTo(s+6,r+10),n.lineTo(o+6,r+10),n.lineTo(l+8,c+12),n.lineTo(a+8,c+12),n.closePath(),n.fill(),this._quad(n,s,r,o,r,l,c,a,c,"#f2d8a8");for(let p=0;p<12;p++){let A=60/12*p,[g,u]=this.P(A,0),[_,M]=this.P(A,90);n.strokeStyle=p%2?"rgba(160,110,60,0.22)":"rgba(255,240,210,0.3)",n.lineWidth=Math.max(1,this.k*.4),n.beginPath(),n.moveTo(g,u),n.lineTo(_,M),n.stroke()}let d=(p,A,g,u,_,M)=>{for(let y=0;y<_;y++){let U=y/_,b=(y+1)/_,[E,L]=this.P(p+(g-p)*U,A+(u-A)*U),[I,v]=this.P(p+(g-p)*b,A+(u-A)*b);n.strokeStyle=ll[y%ll.length],n.lineWidth=M*this.S((A+u)/2)/this.k*this.k,n.lineCap="butt",n.beginPath(),n.moveTo(E,L),n.lineTo(I,v),n.stroke()}};d(0,0,60,0,10,this.k*1.5),d(0,90,60,90,12,this.k*1.6),d(0,0,0,90,14,this.k*1.3),d(60,0,60,90,14,this.k*1.3);let f=this.gm;if(!f){this._drawDozer(n,{x:60/2,y:90*.7,a:-Math.PI/2},t);return}let h=f.def;for(let p of h.belts){let[A,g]=this.P(p.x,p.y),[u,_]=this.P(p.x+p.w,p.y),[M,y]=this.P(p.x+p.w,p.y+p.h),[U,b]=this.P(p.x,p.y+p.h);this._quad(n,A,g,u,_,M,y,U,b,"#5a5a7a"),n.save(),n.beginPath(),n.moveTo(A,g),n.lineTo(u,_),n.lineTo(M,y),n.lineTo(U,b),n.closePath(),n.clip(),n.fillStyle="#ffd23a";let E=4,L=f.t*p.speed%E;for(let I=-1;I<p.w/E+1;I++){let v=p.x+(p.dx>0?I*E+L:p.w-I*E-L),[T,H]=this.P(v,p.y+p.h/2),B=this.S(p.y)*1.3;n.beginPath();let G=p.dx;n.moveTo(T+G*B,H),n.lineTo(T-G*B*.5,H-B*.8),n.lineTo(T-G*B*.5,H+B*.8),n.closePath(),n.fill()}n.restore()}for(let p of h.ramps){let[A,g]=this.P(p.x,p.y),[u,_]=this.P(p.x+p.w,p.y),[M,y]=this.P(p.x+p.w,p.y+p.h),[U,b]=this.P(p.x,p.y+p.h);this._quad(n,A,g,u,_,M,y,U,b,"#ffd86a"),n.strokeStyle="#e8a010",n.lineWidth=this.k*.6,n.stroke();let[E,L]=this.P(p.x+p.w/2,p.y+p.h/2);n.fillStyle="#e8503a";let I=this.k*2.6;for(let v=-1;v<=1;v++)n.beginPath(),n.moveTo(E,L+v*I*1.2-I*.6),n.lineTo(E+I*.7,L+v*I*1.2+I*.5),n.lineTo(E-I*.7,L+v*I*1.2+I*.5),n.closePath(),n.fill()}for(let p of this.tracks){let[A,g]=this.P(p.x,p.y);n.fillStyle=`rgba(90,60,40,${.35*(1-p.k)})`;for(let u of[-1,1]){let _=-Math.sin(p.a)*u*1.6,M=Math.cos(p.a)*u*1.6,[y,U]=this.P(p.x+_,p.y+M);n.beginPath(),n.arc(y,U,this.S(p.y)*.22,0,_e),n.fill()}}for(let p=0;p<f.holes.length;p++){let A=f.holes[p],[g,u]=this.P(A.x,A.y),_=A.r*this.S(A.y);n.fillStyle="rgba(0,0,0,0.25)",Qi(n,A.c,g+2,u+3,_*1.12),n.fill(),n.fillStyle=lo[A.c],Qi(n,A.c,g,u,_*1.12),n.fill(),n.fillStyle="#1a1030",Qi(n,A.c,g,u+_*.04,_*.88),n.fill(),n.fillStyle="rgba(255,255,255,0.22)",Qi(n,A.c,g,u,_*.5+Math.sin(t*3+p)*_*.03),n.fill()}for(let p of f.walls){let A=f._seg(p),[g,u]=this.P(A.x1,A.y1),[_,M]=this.P(A.x2,A.y2);n.lineCap="round",n.strokeStyle="rgba(40,20,80,0.3)",n.lineWidth=this.k*2.1,n.beginPath(),n.moveTo(g+3,u+5),n.lineTo(_+3,M+5),n.stroke(),n.strokeStyle=p.funnel?"#4aa8f0":p.move?"#ff9a3a":"#a86af0",n.lineWidth=this.k*1.9,n.beginPath(),n.moveTo(g,u),n.lineTo(_,M),n.stroke(),n.strokeStyle="rgba(255,255,255,0.45)",n.lineWidth=this.k*.5,n.beginPath(),n.moveTo(g,u-this.k*.5),n.lineTo(_,M-this.k*.5),n.stroke()}for(let p of h.bumpers){let[A,g]=this.P(p.x,p.y),u=p.r*this.S(p.y),_=this.fx.find(y=>y.kind==="bump"&&Math.hypot(y.x-p.x,y.y-p.y)<p.r+3),M=1+(_?.18*Math.sin(_.k*Math.PI):0);n.fillStyle="rgba(40,20,80,0.3)",n.beginPath(),n.ellipse(A+2,g+5,u*M,u*.9*M,0,0,_e),n.fill(),n.fillStyle="#ff6a9a",n.beginPath(),n.arc(A,g,u*M,0,_e),n.fill(),n.lineWidth=this.k*.5,n.strokeStyle="#fff",n.stroke(),n.fillStyle="#fff",n.beginPath();for(let y=0;y<10;y++){let U=-Math.PI/2+y*Math.PI/5,b=(y%2?.35:.7)*u*M;n.lineTo(A+Math.cos(U)*b,g+Math.sin(U)*b)}n.closePath(),n.fill()}for(let p of h.gates){let[A,g]=this.P(p.x1,p.y1),[u,_]=this.P(p.x2,p.y2);n.strokeStyle="rgba(120,230,255,0.85)",n.lineWidth=this.k*.8,n.setLineDash([this.k*1.2,this.k*.8]),n.beginPath(),n.moveTo(A,g),n.lineTo(u,_),n.stroke(),n.setLineDash([]);for(let[M,y]of[[A,g],[u,_]])n.fillStyle="#4ad0e8",n.beginPath(),n.arc(M,y,this.k*1.3,0,_e),n.fill(),n.lineWidth=this.k*.4,n.strokeStyle="#fff",n.stroke();n.fillStyle="#1a6a8a",n.font=`900 ${this.k*3.4}px Tajawal, system-ui, sans-serif`,n.textAlign="center",n.textBaseline="middle",n.fillText(`\xD7${p.mul}`,(A+u)/2,(g+_)/2-this.k*1.8)}let m=[...f.marbles].sort((p,A)=>p.y-A.y);for(let p of m){let[A,g]=this.P(p.x,p.y),u=1.2*this.S(p.y);n.fillStyle="rgba(60,30,90,0.28)",n.beginPath(),n.ellipse(A+u*.25,g+u*.55,u*.95,u*.6,0,0,_e),n.fill();let _=n.createRadialGradient(A-u*.35,g-u*.35,u*.1,A,g,u*1.05);if(_.addColorStop(0,"#ffffff"),_.addColorStop(.25,ji[p.c][0]),_.addColorStop(1,ji[p.c][1]),!er)try{n.drawImage(rl(ji[p.c][0],ji[p.c][1]),A-u*1.4,g-u*1.4,u*2.8,u*2.8);continue}catch{er=!0}n.fillStyle=_,n.beginPath(),n.arc(A,g,u,0,_e),n.fill()}this._drawDozer(n,f.dz,t);for(let p of this.fx)if(p.k+=e*(p.kind==="bump"?4:2.2),p.kind==="spark"){let[A,g]=this.P(p.x,p.y),u=p.k*this.k*7;n.fillStyle=`rgba(255,${200+p.c*10%55},60,${1-p.k})`,n.beginPath(),n.arc(A+Math.cos(p.a)*u,g+Math.sin(p.a)*u-p.k*this.k*3,this.k*.55*(1-p.k*.5),0,_e),n.fill()}this.fx=this.fx.filter(p=>p.k<1),n.textAlign="center",n.textBaseline="middle",n.font=`900 ${this.k*4.2}px Tajawal, system-ui, sans-serif`,n.lineWidth=4,n.strokeStyle="#3a2a5a";for(let p of this.texts){p.k+=e*1.1,n.globalAlpha=Math.max(0,1-p.k),n.fillStyle="#6ae84a";let A=p.y-p.k*this.k*7;n.strokeText(p.text,p.x,A),n.fillText(p.text,p.x,A)}if(n.globalAlpha=1,this.texts=this.texts.filter(p=>p.k<1),this.stick){let p=this.stick;n.strokeStyle="rgba(255,255,255,0.8)",n.lineWidth=3,n.fillStyle="rgba(255,255,255,0.18)",n.beginPath(),n.arc(p.x0,p.y0,this.u*12,0,_e),n.fill(),n.stroke(),n.fillStyle="rgba(255,255,255,0.9)",n.beginPath(),n.arc(p.x,p.y,this.u*4.2,0,_e),n.fill()}}_drawDozer(t,e,n){let[s,r]=this.P(e.x,e.y),o=this.S(e.y)*.34;t.save(),t.translate(s,r),t.rotate(e.a+Math.PI/2),t.scale(1,.94);let a=o*10;if(t.fillStyle="rgba(40,20,80,0.3)",t.beginPath(),t.ellipse(a*.06,a*.12,a*.62,a*.78,0,0,_e),t.fill(),!er)try{let c=a*4.4;t.fillStyle="rgba(60,30,10,.25)",t.beginPath(),t.ellipse(0,c*.3,c*.32,c*.12,0,0,6.3),t.fill(),t.drawImage(sl(Math.floor(n*6)%14*(e.vx||e.vy?1:0)),-c/2,-c/2-a*.15,c,c),t.restore();return}catch{er=!0}for(let c of[-1,1]){t.fillStyle="#2a2a3a",t.beginPath(),t.roundRect(c*a*.42-a*.14,-a*.5,a*.28,a*1,a*.12),t.fill(),t.strokeStyle="#5a5a6a",t.lineWidth=a*.03;for(let l=0;l<7;l++){let d=-a*.45+(l/7*a*.9+n*e.speed*.02*o*0+(e.speed>1?performance.now()/60%1:0)*a*.13)%(a*.95);t.beginPath(),t.moveTo(c*a*.42-a*.14,d),t.lineTo(c*a*.42+a*.14,d),t.stroke()}}t.fillStyle="#ffd23a",t.beginPath(),t.roundRect(-a*.34,-a*.46,a*.68,a*.92,a*.12),t.fill(),t.lineWidth=a*.05,t.strokeStyle="#a87a00",t.stroke(),t.fillStyle="#ffe680",t.beginPath(),t.roundRect(-a*.24,-a*.12,a*.48,a*.5,a*.08),t.fill(),t.stroke(),t.fillStyle="#8ad8ff",t.beginPath(),t.roundRect(-a*.18,-a*.04,a*.36,a*.26,a*.05),t.fill(),t.fillStyle="#e8503a",t.beginPath(),t.arc(0,-a*.34,a*.07,0,_e),t.fill(),t.fillStyle="#9aa0b8",t.beginPath(),t.roundRect(-a*.62,-a*.78,a*1.24,a*.2,a*.06),t.fill(),t.lineWidth=a*.04,t.strokeStyle="#5a6078",t.stroke();for(let c of[-1,1])t.fillStyle="#8a90a8",t.beginPath(),t.roundRect(c*a*.58-a*.07,-a*.98,a*.14,a*.4,a*.05),t.fill(),t.stroke();t.strokeStyle="#6a7088",t.lineWidth=a*.07,t.beginPath(),t.moveTo(-a*.25,-a*.46),t.lineTo(-a*.3,-a*.62),t.moveTo(a*.25,-a*.46),t.lineTo(a*.3,-a*.62),t.stroke(),t.restore()}pause(){this.sound.suspend(),this.mode==="play"&&this._pause()}dispose(){cancelAnimationFrame(this._raf),clearInterval(this._pill),clearTimeout(this._st),clearTimeout(this._hintT),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),this.root.remove()}},uo={start(i,t,e){let n=new ho(i,t||{},e);return uo.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.MarbleDozer=uo;var Lg=uo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
