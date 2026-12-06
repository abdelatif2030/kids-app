(()=>{var Xi=class{constructor(t){this.w=t,this.g=Array.from({length:14},()=>Array(t).fill(" ")),this.hints=[]}set(t,e,i){return t>=0&&t<this.w&&e>=0&&e<14&&(this.g[e][t]=i),this}fill(t,e,i,s,r="#"){for(let a=i;a<=s;a++)for(let o=t;o<=e;o++)this.set(o,a,r);return this}ground(t,e,i=10){return this.fill(t,e,i,13)}ledge(t,e,i){return this.fill(t,e,i,i,"=")}coins(t,e,i){for(let s=t;s<=e;s++)this.set(s,i,"o");return this}arc(t,e,i=5){for(let s=0;s<i;s++)this.set(t+s,e-Math.round(Math.sin(s/(i-1)*Math.PI)*2),"o");return this}spikes(t,e,i){return this.fill(t,e,i-1,i-1,"^")}shaft(t,e,i,s,r){return this.fill(t,t,0,e),this.ground(i,s,r)}hint(t,e){return this.hints.push({x:t,key:e}),this}done(t){return{...t,width:this.w,rows:this.g.map(e=>e.join("")),hints:this.hints}}};function xh(){let n=new Xi(222);return n.ground(0,28).coins(8,14,9).set(22,9,"b").hint(2,"tap").hint(16,"stomp"),n.arc(27,8,6),n.ground(31,50).set(35,9,"C").set(44,9,"b").coins(38,42,9),n.ground(51,72,8).hint(47,"hold").ledge(56,61,5).coins(56,61,4).set(59,2,"R"),n.arc(72,6,5),n.ground(76,95,9).set(80,7,"M").coins(82,94,8).set(88,8,"b").set(93,8,"b"),n.ground(98,120,9).set(100,8,"C").spikes(108,109,9).set(115,6,"H").coins(111,114,8),n.ground(121,140,7).ledge(128,133,4).coins(128,132,3).set(133,2,"R"),n.ground(141,160).set(143,8,"F").set(148,9,"b").set(154,9,"b").coins(144,147,9),n.ground(164,185).set(166,9,"C").coins(170,180,9).set(176,9,"S"),n.arc(185,8,5).set(187,6,"R"),n.ground(189,221).set(198,9,"v").coins(201,207,9).hint(204,"totem").set(212,9,"T"),n.done({id:"trail",theme:"jungle",time:60,ar:"\u062F\u0631\u0628 \u0627\u0644\u0623\u062F\u063A\u0627\u0644",en:"Jungle Trail"})}function Mh(){let n=new Xi(222);return n.ground(0,30).coins(6,12,9).set(18,9,"b").spikes(25,26,10).hint(2,"go"),n.ground(33,55).set(35,9,"C").set(42,9,"v").coins(36,40,9).coins(44,50,9),n.shaft(53,7,56,75,3).hint(48,"wall").set(54,5,"R").coins(54,55,2),n.coins(58,73,2),n.ground(76,90,6).coins(78,82,5).set(84,5,"b"),n.ground(91,110,9).set(93,8,"C").set(96,6,"M").spikes(101,102,9).coins(104,109,8),n.arc(110,7,5),n.ground(114,135,9).set(120,8,"v").set(126,8,"v").coins(116,131,8),n.shaft(133,6,136,150,2).set(134,4,"R").set(142,1,"H").coins(138,148,1),n.ground(151,165,6).coins(153,163,5),n.ground(166,190).set(168,9,"C").set(172,9,"S").spikes(178,179,10).set(185,9,"b"),n.ledge(180,184,7).coins(180,183,6).set(184,5,"R"),n.ground(193,221).coins(195,205,9).hint(204,"totem").set(212,9,"T"),n.done({id:"ruins",theme:"ruins",time:70,ar:"\u0627\u0644\u0623\u0637\u0644\u0627\u0644 \u0627\u0644\u063A\u0627\u0631\u0642\u0629",en:"Sunken Ruins"})}function bh(){let n=new Xi(200);return n.ground(0,25).coins(6,12,9).set(15,9,"b").set(20,9,"b").hint(2,"go"),n.arc(25,7,5),n.ground(29,45,9).set(31,8,"C").set(37,8,"v").spikes(42,43,9).coins(32,36,8),n.ground(46,60,7).ledge(50,55,4).coins(50,55,3).set(53,2,"R"),n.arc(60,5,5),n.ground(64,85,8).set(66,7,"F").set(72,7,"b").set(76,7,"b").coins(68,80,7),n.shaft(83,5,86,100,2).hint(78,"wall").set(84,3,"R").coins(88,98,1),n.ground(101,115,5).coins(103,113,4),n.ground(116,135,9).set(118,8,"C").set(120,8,"S").set(125,8,"v").set(131,8,"v").coins(121,134,8),n.ground(139,160,9).set(141,8,"M").spikes(146,147,9).spikes(152,153,9).set(156,6,"H").coins(142,158,8),n.arc(160,7,5).set(162,5,"R"),n.ground(164,199).set(166,9,"C").set(170,9,"b").set(175,9,"b").set(180,9,"b").coins(168,184,9).hint(184,"altar").set(190,9,"A"),n.done({id:"temple",theme:"temple",time:70,ar:"\u0645\u0639\u0628\u062F \u0627\u0644\u0634\u0645\u0633",en:"Sun Temple"})}function Tr(n,t,e,i,s,r,a=0){let o=n.rows.map(h=>h.split("")),l=n.width,c=0;for(let h=24+r;h<l-26;h+=s)for(let u=2;u<12;u++)if(o[u][h]===" "&&o[u+1][h]==="#"&&o[u+1][h-1]==="#"&&o[u+1][h+1]==="#"&&o[u][h-1]===" "&&o[u][h+1]===" "&&o[u-1][h]===" "){let d=!0;for(let p=-3;p<=3;p++)for(let m=-3;m<=0;m++){let A=(o[u+m]||[])[h+p];A&&"CTASMFHRbv^".includes(A)&&(d=!1)}d&&(o[u][h]="b",c++);break}if(a)for(let h=30+r;h<l-28;h+=a){let u=-1;for(let m=0;m<14;m++)if(o[m][h]==="#"){u=m;break}let d=u-3;if(u<0||d<1||o[d][h]!==" ")continue;let p=!0;for(let m=-3;m<=3;m++)for(let A=-2;A<=2;A++){let g=(o[d+A]||[])[h+m];g&&"CTASMFHRbv^#=".includes(g)&&(p=!1)}p&&(o[d][h]="v",c++)}return{...n,id:t,ar:e,en:i,time:Math.round(n.time*.94),rows:o.map(h=>h.join("")),extraBeetles:c}}var we=[xh(),Mh(),bh()];we.push(Tr(we[0],"trail2","\u062F\u0631\u0628 \u0627\u0644\u0623\u062F\u063A\u0627\u0644 \u0627\u0644\u0644\u064A\u0644\u064A","Jungle Trail by Night",9,0),Tr(we[1],"ruins2","\u0627\u0644\u062E\u0631\u0627\u0626\u0628 \u0627\u0644\u0645\u0646\u0633\u064A\u0629","Forgotten Ruins",6,1,13),Tr(we[2],"temple2","\u0645\u0639\u0628\u062F \u0627\u0644\u0634\u0645\u0633 \u0627\u0644\u0643\u0628\u064A\u0631","Great Sun Temple",6,2,12));var Xt={RUN:6,BOOTS:1.35,JUMP_V:14.5,GRAVITY:50,GRAVITY_HOLD:20,HOLD_MAX:.24,MAX_FALL:18,WALL_SLIDE:3.2,KICK_VY:13.5,KICK_LOCK:.14,COYOTE:.1,BUFFER:.13,W:.7,H:1.35},Rr=new Set(["#"]),Cs=class{constructor(t,e={}){this.level=t,this.easy=!!e.easy,this.rows=t.rows,this.W=t.width,this.events=[],this.time=0,this.timeLeft=t.time,this.phase="play",this.hearts=3,this.coins=0,this.relics=[],this.relicTotal=0,this.items=[],this.beetles=[],this.bats=[],this.flags=[],this.goal=null;let i=t.rows.map(s=>s.split(""));for(let s=0;s<14;s++)for(let r=0;r<this.W;r++){let a=i[s][r],o={x:r+.5,y:s+.5};a==="o"?this.items.push({kind:"coin",...o,live:!0}):a==="R"?this.items.push({kind:"relic",...o,live:!0,id:this.relicTotal++}):"SMFH".includes(a)?this.items.push({kind:{S:"shield",M:"magnet",F:"boots",H:"hourglass"}[a],...o,live:!0}):a==="b"?this.beetles.push({x:r+.5,y:s+1,vx:-1.3,vy:0,alive:!0,squash:0}):a==="v"?this.bats.push({x0:r+.5,y0:s+.5,x:r+.5,y:s+.5,phase:r*.7}):a==="C"?this.flags.push({x:r+.5,y:s+1,up:!1}):(a==="T"||a==="A")&&(this.goal={x:r+.5,y:s+1,kind:a==="A"?"altar":"totem"}),"oRSMFHbvCTA".includes(a)&&(i[s][r]=" ")}this.grid=i,this.endX=this.goal?this.goal.x:this.W-2,this.spawn={x:1.5,y:this._groundBelow(1)},this.p={x:this.spawn.x,y:this.spawn.y,vx:0,vy:0,dir:1,onGround:!0,wall:0,holdT:9,coyote:0,buffer:0,lock:0,invuln:0,shield:0,magnet:0,boots:0,run:0}}tile(t,e){return t<0?"#":e<0||e>=14||t>=this.W?" ":this.grid[e][t]}solid(t,e){return Rr.has(this.tile(Math.floor(t),Math.floor(e)))}_groundBelow(t){for(let e=0;e<14;e++)if(Rr.has(this.tile(t,e)))return e;return 13}emit(t,e={}){this.events.push({type:t,...e})}step(t,e){this.events.length=0,t=Math.min(t,.1);let i=Math.max(1,Math.ceil(t/(1/120)-1e-6));for(let s=0;s<i;s++)this._step(t/i,{down:e.down,pressed:s===0&&e.pressed})}_step(t,e){if(this.phase!=="play")return;this.time+=t;let i=Math.ceil(this.timeLeft);this.timeLeft=Math.max(0,this.timeLeft-t),Math.ceil(this.timeLeft)!==i&&this.timeLeft<=10&&this.timeLeft>0&&this.emit("tick",{left:Math.ceil(this.timeLeft)});let s=this.p;for(let l of["invuln","shield","magnet","boots"])s[l]>0&&(s[l]=Math.max(0,s[l]-t));s.lock>0&&(s.lock-=t),e.pressed?s.buffer=Xt.BUFFER:s.buffer=Math.max(0,s.buffer-t),s.coyote=s.onGround?Xt.COYOTE:Math.max(0,s.coyote-t),s.buffer>0&&(s.coyote>0?(s.vy=-Xt.JUMP_V,s.holdT=0,s.onGround=!1,s.coyote=0,s.buffer=0,this.emit("jump")):s.wall!==0&&(s.vy=-Xt.KICK_VY,s.dir=-s.wall,s.holdT=0,s.lock=Xt.KICK_LOCK,s.buffer=0,this.emit("kick")));let r=Xt.GRAVITY;e.down&&s.vy<0&&s.holdT<Xt.HOLD_MAX?(r=Xt.GRAVITY_HOLD,s.holdT+=t):s.holdT=9,s.vy=Math.min(Xt.MAX_FALL,s.vy+r*t),s.wall!==0&&!s.onGround&&s.vy>Xt.WALL_SLIDE&&(s.vy=Xt.WALL_SLIDE),s.vx=s.dir*Xt.RUN*(s.boots>0?Xt.BOOTS:1),this._moveX(s,s.vx*t);let a=s.onGround,o=s.vy;this._moveY(s,s.vy*t),s.onGround&&(a||this.emit("land",{hard:o>12}),s.dir=1),s.run+=Math.abs(s.vx)*t,this._enemies(t),this._items(t),this._flags(),s.y>14+1.5&&this._fell(),this.goal&&s.x>=this.goal.x-.3&&this._win()}_hits(t,e,i,s){for(let r=Math.floor(e);r<=Math.floor(s-1e-6);r++)for(let a=Math.floor(t);a<=Math.floor(i-1e-6);a++)if(Rr.has(this.tile(a,r)))return{tx:a,ty:r};return null}_moveX(t,e){t.x+=e;let i=t.x-Xt.W/2,s=t.x+Xt.W/2,r=t.y-Xt.H,a=t.y-.01;t.wall=0;let o=this._hits(i,r,s,a);if(o)e>0?(t.x=o.tx-Xt.W/2-.001,t.wall=1):e<0&&(t.x=o.tx+1+Xt.W/2+.001,t.wall=-1);else{let l=e>=0?.04:-.04;this._hits(i+l,r+.1,s+l,a-.1)&&(t.wall=e>=0?1:-1)}}_moveY(t,e){let i=t.y;t.y+=e,t.onGround=!1;let s=t.x-Xt.W/2+.02,r=t.x+Xt.W/2-.02;if(e>0){let a=this._hits(s,t.y-Xt.H,r,t.y);if(a){t.y=a.ty,t.vy=0,t.onGround=!0;return}for(let o=Math.floor(s);o<=Math.floor(r-1e-6);o++){let l=Math.floor(t.y);if(this.tile(o,l)==="="&&i<=l+.02){t.y=l,t.vy=0,t.onGround=!0;return}}}else if(e<0){let a=this._hits(s,t.y-Xt.H,r,t.y-Xt.H+.05);a&&(t.y=a.ty+1+Xt.H,t.vy=0,this.emit("bonk"))}if(!t.onGround&&t.vy>=0){let a=this._hits(s,t.y,r,t.y+.02),o=!1;for(let l=Math.floor(s);l<=Math.floor(r-1e-6);l++)this.tile(l,Math.floor(t.y+.01))==="="&&Math.abs(t.y-Math.round(t.y))<.02&&(o=!0);(a||o)&&(t.onGround=!0)}}_hurt(t){let e=this.p;if(!(e.invuln>0)){if(e.shield>0){e.shield=0,e.invuln=1,this.emit("shieldPop");return}this.easy||this.hearts--,e.invuln=1.6,e.vy=Math.min(e.vy,-7),this.emit("hurt",{why:t}),this.hearts<=0&&this._lose()}}_enemies(t){let e=this.p;for(let s of this.beetles){if(!s.alive){s.squash+=t;continue}s.vy=Math.min(Xt.MAX_FALL,s.vy+Xt.GRAVITY*t);let r=s.x+s.vx*t,a=r+Math.sign(s.vx)*.4;this.solid(a,s.y-.3)||!this.solid(a,s.y+.1)?s.vx=-s.vx:s.x=r,s.y+=s.vy*t,this.solid(s.x,s.y)&&(s.y=Math.floor(s.y),s.vy=0),s.y>16&&(s.alive=!1),Math.abs(s.x-e.x)<.75&&e.y>s.y-.75&&e.y-Xt.H<s.y&&(!e.onGround&&e.vy>-3&&e.y<s.y+.05?(s.alive=!1,s.squash=0,e.vy=-10,e.holdT=0,this.coins++,this.emit("stomp",{x:s.x,y:s.y,total:this.coins})):this._hurt("beetle"))}for(let s of this.bats)s.x=s.x0+Math.sin(this.time*.9+s.phase)*1.2,s.y=s.y0+Math.sin(this.time*2.6+s.phase)*.45,Math.abs(s.x-e.x)<.7&&s.y>e.y-Xt.H-.25&&s.y<e.y+.15&&this._hurt("bat");let i=Math.floor(e.y-.2);for(let s=Math.floor(e.x-Xt.W/2+.1);s<=Math.floor(e.x+Xt.W/2-.1);s++)this.tile(s,i)==="^"&&e.y>i+.5&&this._hurt("spikes")}_items(t){let e=this.p,i=e.x,s=e.y-Xt.H/2;for(let r of this.items)if(r.live){if(r.kind==="coin"&&e.magnet>0){let a=i-r.x,o=s-r.y,l=Math.hypot(a,o);l<4.5&&(r.x+=a/l*Math.min(l,14*t),r.y+=o/l*Math.min(l,14*t))}Math.abs(r.x-i)<.75&&Math.abs(r.y-s)<1&&(r.live=!1,r.kind==="coin"?(this.coins++,this.emit("coin",{total:this.coins,x:r.x,y:r.y})):r.kind==="relic"?(this.relics.push(r.id),this.emit("relic",{n:this.relics.length,all:this.relics.length===this.relicTotal,x:r.x,y:r.y})):r.kind==="shield"?(e.shield=12,this.emit("shield")):r.kind==="magnet"?(e.magnet=9,this.emit("magnet")):r.kind==="boots"?(e.boots=6,this.emit("boots")):r.kind==="hourglass"&&(this.timeLeft+=10,this.emit("hourglass")))}}_flags(){let t=this.p;for(let e of this.flags)!e.up&&t.x>=e.x&&(e.up=!0,this.spawn={x:e.x,y:e.y},this.emit("checkpoint",{x:e.x,y:e.y}))}_fell(){let t=this.p;if(this.emit("fall"),this.easy||(t.shield>0?t.shield=0:this.hearts--),this.hearts<=0)return this._lose();Object.assign(t,{x:this.spawn.x,y:this.spawn.y,vx:0,vy:0,dir:1,onGround:!0,wall:0,invuln:1.6}),this.emit("respawn")}_win(){this.phase="won";let t=Math.ceil(this.timeLeft);this.result={won:!0,coins:this.coins,relics:this.relics.length,relicTotal:this.relicTotal,timeLeft:t,bonus:t},this.emit("win",this.result)}_lose(){this.phase="lost",this.result={won:!1,coins:this.coins,relics:this.relics.length,relicTotal:this.relicTotal,timeLeft:Math.ceil(this.timeLeft),bonus:0},this.emit("lose",this.result)}get progress(){return Math.max(0,Math.min(1,this.p.x/this.endX))}};var Oe={boy:{ar:"\u0622\u062F\u0645",en:"Adam"},girl:{ar:"\u0646\u0648\u0631",en:"Nour"}},Vr=[{id:"hat",ar:"\u0639\u0644\u0649 \u0627\u0644\u0631\u0627\u0633",en:"Hats",icon:"\u{1F3A9}"},{id:"top",ar:"\u0628\u0644\u0648\u0632\u0627\u062A",en:"Tops",icon:"\u{1F455}"},{id:"bottom",ar:"\u0634\u0648\u0631\u062A\u0627\u062A",en:"Shorts",icon:"\u{1FA73}"},{id:"shoes",ar:"\u062C\u0632\u0645",en:"Shoes",icon:"\u{1F45F}"}],qr=[{id:"hat_none",cat:"hat",ar:"\u0628\u062F\u0648\u0646",en:"None",price:0},{id:"hat_helmet",cat:"hat",ar:"\u062E\u0648\u0630\u0629 \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641",en:"Explorer helmet",price:0,color:"#d9b97c",shade:"#b8955a",band:"#2f5fc4"},{id:"hat_cap",cat:"hat",ar:"\u0643\u0627\u0628 \u0623\u062D\u0645\u0631",en:"Red cap",price:40,color:"#e8483f",shade:"#b52f28"},{id:"hat_flower",cat:"hat",ar:"\u062A\u0627\u062C \u0648\u0631\u062F",en:"Flower crown",price:60},{id:"hat_crown",cat:"hat",ar:"\u062A\u0627\u062C \u0630\u0647\u0628",en:"Gold crown",price:150,color:"#ffd43b",shade:"#e0a800"},{id:"top_purple",cat:"top",ar:"\u0628\u0646\u0641\u0633\u062C\u064A \u0628\u0646\u062C\u0645\u0629",en:"Purple star",price:0,color:"#7b4fd6",shade:"#5c37ae",star:!0,hood:!0},{id:"top_pink",cat:"top",ar:"\u0628\u0645\u0628\u064A \u0628\u0646\u062C\u0645\u0629",en:"Pink star",price:0,color:"#f06ab0",shade:"#c94a8e",star:!0},{id:"top_blue",cat:"top",ar:"\u0623\u0632\u0631\u0642 \u0627\u0644\u0645\u0633\u062A\u0643\u0634\u0641",en:"Explorer blue",price:30,color:"#2f6fd8",shade:"#2153a6",collar:!0},{id:"top_green",cat:"top",ar:"\u0623\u062E\u0636\u0631 \u0627\u0644\u0623\u062F\u063A\u0627\u0644",en:"Jungle green",price:30,color:"#3fa34d",shade:"#2c7a37",collar:!0},{id:"top_orange",cat:"top",ar:"\u0628\u0631\u062A\u0642\u0627\u0644\u064A \u0628\u0646\u062C\u0645\u0629",en:"Orange star",price:45,color:"#ff8a2a",shade:"#d9641a",star:!0},{id:"top_hero",cat:"top",ar:"\u0628\u0637\u0644 \u062E\u0627\u0631\u0642",en:"Super hero",price:120,color:"#e8483f",shade:"#b52f28",bolt:!0},{id:"bot_khaki",cat:"bottom",ar:"\u0643\u0627\u0643\u064A",en:"Khaki",price:0,color:"#d9c08a",shade:"#b79c63"},{id:"bot_jeans",cat:"bottom",ar:"\u062C\u064A\u0646\u0632",en:"Jeans",price:20,color:"#3d5a9e",shade:"#2c4478"},{id:"bot_purple",cat:"bottom",ar:"\u0628\u0646\u0641\u0633\u062C\u064A",en:"Purple",price:25,color:"#8f6ad8",shade:"#6f4cb8"},{id:"bot_pink",cat:"bottom",ar:"\u0628\u0645\u0628\u064A",en:"Pink",price:25,color:"#ff8fc7",shade:"#e06aa6"},{id:"shoe_boots",cat:"shoes",ar:"\u0628\u0648\u062A \u0628\u0646\u064A",en:"Brown boots",price:0,color:"#8a4b22",shade:"#64341a"},{id:"shoe_red",cat:"shoes",ar:"\u0643\u0648\u062A\u0634\u064A \u0623\u062D\u0645\u0631",en:"Red sneakers",price:30,color:"#e03131",shade:"#a61e1e",sole:"#ffffff"},{id:"shoe_white",cat:"shoes",ar:"\u0643\u0648\u062A\u0634\u064A \u0623\u0628\u064A\u0636",en:"White sneakers",price:30,color:"#f1f3f5",shade:"#ced4da",sole:"#adb5bd"},{id:"shoe_gold",cat:"shoes",ar:"\u0628\u0648\u062A \u0630\u0647\u0628",en:"Gold boots",price:100,color:"#f5b72c",shade:"#c98a14"}],pe=Object.fromEntries(qr.map(n=>[n.id,n])),Rn={boy:{hat:"hat_none",top:"top_purple",bottom:"bot_khaki",shoes:"shoe_boots"},girl:{hat:"hat_none",top:"top_pink",bottom:"bot_khaki",shoes:"shoe_boots"}},Sh=n=>{var t,e;return((e=(t=pe[n])==null?void 0:t.price)!=null?e:1)===0},ji=(n,t)=>Sh(t)||n.owned.includes(t);function hl(n,t){let e=pe[t];return e?ji(n,t)?"owned":n.coins<e.price?"poor":(n.coins-=e.price,n.owned.push(t),"bought"):"unknown"}function ul(n,t,e){let i=pe[e];return!i||!ji(n,e)||!Oe[t]?!1:(n.looks[t][i.cat]=e,!0)}function ui(n,t){var s,r;let e={...Rn[t]},i=(r=(s=n.looks)==null?void 0:s[t])!=null?r:{};for(let a of Vr){let o=i[a.id];o&&pe[o]&&pe[o].cat===a.id&&ji(n,o)&&(e[a.id]=o)}return e}var dn="#2a1a10",pl={jungle:{body:"#4a3020",shade:"#3a2418",speck:"#2e1c12",top:"#3f8a2c",topLight:"#5aa83a",topShade:"#2c6a20",edge:"#24160c",ledge:"#6a4a2a",ledgeShade:"#4a321c"},ruins:{body:"#7f8f7c",shade:"#61715f",speck:"#566554",top:"#5f9a3a",topLight:"#86c04f",topShade:"#43772a",edge:"#3d4a3b",ledge:"#9aa894",ledgeShade:"#73826f",brick:!0},temple:{body:"#c4a067",shade:"#a07f4b",speck:"#8d6e3f",top:"#7aa64a",topLight:"#a3cc63",topShade:"#58802f",edge:"#6e5530",ledge:"#d8b77a",ledgeShade:"#ad8c55",brick:!0,sun:!0}};function $t(n,t=.06){n.lineWidth=t,n.lineJoin="round",n.lineCap="round",n.strokeStyle=dn}function Rt(n,t,e,i,s,r,a=!0,o=0){n.beginPath(),n.ellipse(t,e,i,s,o,0,Math.PI*2),n.fillStyle=r,n.fill(),a&&n.stroke()}function Vn(n,t,e,i,s,r){n.beginPath(),n.moveTo(t+r,e),n.arcTo(t+i,e,t+i,e+s,r),n.arcTo(t+i,e+s,t,e+s,r),n.arcTo(t,e+s,t,e,r),n.arcTo(t,e,t+i,e,r),n.closePath()}function ce(n,t,e=0){let i=n*374761393+t*668265263+e*2147483647|0;return i=Math.imul(i^i>>>13,1274126177),((i^i>>>16)>>>0)/4294967296}function gl(n,t,e,i,s,r=t,a=e){let o=s(t,e-1),l=s(t,e+1),c=s(t-1,e),h=s(t+1,e);if(n.fillStyle=i.body,n.fillRect(t,e,1.002,1.002),i.brick){let u=a%2?.5:0;n.strokeStyle=i.shade,n.lineWidth=.045,n.beginPath(),n.moveTo(t,e+.5),n.lineTo(t+1,e+.5);for(let d of[u,u+.5]){let p=t+d%1;n.moveTo(p,e),n.lineTo(p,e+.5)}for(let d of[u+.25,u+.75]){let p=t+d%1;n.moveTo(p,e+.5),n.lineTo(p,e+1)}if(n.stroke(),n.fillStyle="rgba(255,255,255,0.09)",n.fillRect(t,e,1,.08),ce(r,a)<.25&&(n.fillStyle=i.top,n.globalAlpha=.55,Rt(n,t+.2+ce(r,a,1)*.6,e+.3+ce(r,a,2)*.5,.22,.12,i.top,!1),n.globalAlpha=1),i.sun&&ce(r,a,7)<.05&&o){n.strokeStyle=i.shade,n.lineWidth=.05,n.beginPath(),n.arc(t+.5,e+.5,.18,0,Math.PI*2);for(let d=0;d<8;d++){let p=d/8*Math.PI*2;n.moveTo(t+.5+Math.cos(p)*.25,e+.5+Math.sin(p)*.25),n.lineTo(t+.5+Math.cos(p)*.36,e+.5+Math.sin(p)*.36)}n.stroke()}}else{let u=n.createLinearGradient(t,e,t+.4,e+1);u.addColorStop(0,"rgba(255,225,170,0.20)"),u.addColorStop(.5,"rgba(255,225,170,0.02)"),u.addColorStop(1,"rgba(0,0,0,0.22)"),n.fillStyle=u,n.fillRect(t,e,1.002,1.002),n.strokeStyle="rgba(0,0,0,0.13)",n.lineWidth=.035,n.beginPath();let d=e+.3+ce(r,a,11)*.4;n.moveTo(t,d),n.quadraticCurveTo(t+.5,d+(ce(r,a,12)-.5)*.25,t+1,d+(ce(r,a,13)-.5)*.15),n.stroke();for(let p=0;p<3;p++)if(ce(r,a,p)<.62){let m=t+.15+ce(r,a,p+3)*.7,A=e+.25+ce(r,a,p+6)*.6,g=.06+ce(r,a,p+30)*.07;Rt(n,m+.015,A+.025,g*1.05,g*.8,"rgba(0,0,0,0.28)",!1);let f=n.createRadialGradient(m-g*.35,A-g*.35,g*.1,m,A,g*1.1);f.addColorStop(0,"#b79a78"),f.addColorStop(1,"#6a5238"),Rt(n,m,A,g,g*.82,f,!1)}}if(o){let u=1;for(;u<7&&s(t,e-u-1);)u++;n.fillStyle=`rgba(8,4,0,${Math.min(.5,.1+u*.065)})`,n.fillRect(t,e,1.002,1.002)}if(!o){n.fillStyle=i.topShade,n.fillRect(t,e,1.002,.34),n.fillStyle=i.top,n.fillRect(t,e,1.002,.24),n.fillStyle=i.topLight,n.fillRect(t,e,1.002,.07);let u=n.createLinearGradient(0,e+.34,0,e+.62);u.addColorStop(0,"rgba(0,0,0,0.38)"),u.addColorStop(1,"rgba(0,0,0,0)"),n.fillStyle=u,n.fillRect(t,e+.34,1.002,.28);for(let d=0;d<2;d++)if(ce(r,a,d+20)<.55){let p=t+.2+d*.5+(ce(r,a,d)-.5)*.2,m=.09+ce(r,a,d+9)*.05;Rt(n,p,e+.02,m*1.4,m,i.topShade,!1),Rt(n,p,e-.01,m*1.2,m*.85,i.topLight,!1)}n.fillStyle=i.top,ce(r,a,4)<.5&&(n.beginPath(),n.ellipse(t+.3+ce(r,a,5)*.4,e+.3,.09,.14,0,0,Math.PI),n.fill())}if(!o&&!i.brick){let u=ce(r,a,40);if(u<.38){let d=t+.2+ce(r,a,41)*.6,p=5;for(let m=0;m<p;m++){let A=-Math.PI/2+(m-(p-1)/2)*.42,g=.34+ce(r,a,50+m)*.14,f=d+Math.cos(A)*g,b=e+.04+Math.sin(A)*g,x=n.createLinearGradient(d,e,f,b);x.addColorStop(0,i.topShade),x.addColorStop(1,i.topLight),n.fillStyle=x,n.beginPath(),n.moveTo(d,e+.05),n.quadraticCurveTo(d+Math.cos(A-.5)*g*.6,e+.04+Math.sin(A-.5)*g*.6,f,b),n.quadraticCurveTo(d+Math.cos(A+.5)*g*.6,e+.04+Math.sin(A+.5)*g*.6,d,e+.05),n.fill()}}else if(u<.5){let d=t+.25+ce(r,a,42)*.5,p=["#ff6fa3","#ffd23a","#fff3d6"][Math.floor(ce(r,a,43)*3)];n.strokeStyle=i.topShade,n.lineWidth=.035,n.beginPath(),n.moveTo(d,e+.05),n.lineTo(d,e-.2),n.stroke();for(let m=0;m<5;m++){let A=m*1.2566;Rt(n,d+Math.cos(A)*.07,e-.22+Math.sin(A)*.07,.06,.06,p,!1)}Rt(n,d,e-.22,.04,.04,"#b5651d",!1)}else if(u<.58){let d=t+.3+ce(r,a,44)*.4;n.fillStyle="#f3e7cf",n.fillRect(d-.035,e-.1,.07,.14);let p=n.createRadialGradient(d-.04,e-.18,.02,d,e-.1,.16);p.addColorStop(0,"#ff7a6a"),p.addColorStop(1,"#c0392b"),n.fillStyle=p,n.beginPath(),n.ellipse(d,e-.1,.14,.1,0,Math.PI,0),n.fill(),Rt(n,d-.04,e-.15,.025,.02,"#fff",!1),Rt(n,d+.05,e-.13,.02,.016,"#fff",!1)}}$t(n,.07),n.beginPath(),o||(n.moveTo(t,e),n.lineTo(t+1,e)),l||(n.moveTo(t,e+1),n.lineTo(t+1,e+1)),c||(n.moveTo(t,e),n.lineTo(t,e+1)),h||(n.moveTo(t+1,e),n.lineTo(t+1,e+1)),n.stroke()}function ml(n,t,e,i){$t(n,.06),Vn(n,t+.02,e+.02,.96,.32,.08),n.fillStyle=i.ledge,n.fill(),n.stroke(),n.fillStyle=i.ledgeShade,n.fillRect(t+.08,e+.22,.84,.08),n.fillStyle=i.top,n.fillRect(t+.05,e+.02,.9,.07)}function Al(n,t,e){if(ge.spikes){let i=ge.spikes.naturalHeight/ge.spikes.naturalWidth;n.drawImage(ge.spikes,t,e+1-i,1,i);return}$t(n,.05);for(let i=0;i<3;i++){let s=t+i/3;n.beginPath(),n.moveTo(s+.02,e+1),n.lineTo(s+1/6,e+.45),n.lineTo(s+1/3-.02,e+1),n.closePath(),n.fillStyle="#c9ced6",n.fill(),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(s+1/6,e+.5),n.lineTo(s+.11,e+.9),n.lineTo(s+.14,e+.9),n.fill()}}var Yi={skin:"#eaa47a",skinSh:"#c9805a",hair:"#7b4424",hairSh:"#5a2f16",hairHi:"#a0623a",shirt:"#2f6fd8",shirtSh:"#2153a6",shirtHi:"#4f8ef0",shorts:"#d9c08a",shortsSh:"#b79c63",belt:"#6b3f1d",sock:"#b9b6ae",boot:"#8a4b22",bootSh:"#64341a",sole:"#3b2412",helmet:"#d9b97c",helmetSh:"#b8955a",helmetHi:"#ecd3a0",band:"#2f5fc4",pack:"#8f5428",packSh:"#6d3e1c"},jt={...Yi};function Cl(n,t,e,i){n.lineCap="round",n.lineJoin="round";for(let[s,r]of[[dn,e+.07],[i,e]]){n.strokeStyle=s,n.lineWidth=r,n.beginPath(),n.moveTo(t[0][0],t[0][1]);for(let a=1;a<t.length;a++)n.lineTo(t[a][0],t[a][1]);n.stroke()}}function Lr(n,t,e,i,s,r,a){n.lineCap="round",n.strokeStyle=dn,n.lineWidth=r+.07,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke(),n.strokeStyle=a,n.lineWidth=r,n.beginPath(),n.moveTo(t,e),n.lineTo(i,s),n.stroke()}function dl(n,t,e,i,s,r){let l=t+Math.sin(i)*.29,c=e+Math.cos(i)*.29,h=i-s,u=l+Math.sin(h)*.28,d=c+Math.cos(h)*.28,p=r?jt.skin:jt.skinSh;Cl(n,[[t,e],[l,c],[u-Math.sin(h)*.08,d-Math.cos(h)*.08]],.13,p),Lr(n,u-Math.sin(h)*.12,d-Math.cos(h)*.12,u-Math.sin(h)*.03,d-Math.cos(h)*.03,.125,r?jt.sock:"#9a978f"),n.save(),n.translate(u,d),n.rotate(-h*.6),$t(n,.05),Vn(n,-.08,-.09,.25,.14,.05),n.fillStyle=r?jt.boot:jt.bootSh,n.fill(),n.stroke(),n.fillStyle=jt.sole,n.fillRect(-.07,.025,.23,.025),n.restore()}function fl(n,t,e,i,s,r){let l=t+Math.sin(i)*.22,c=e+Math.cos(i)*.22,h=i+s,u=l+Math.sin(h)*.21,d=c+Math.cos(h)*.21;Lr(n,t,e,t+Math.sin(i)*.11,e+Math.cos(i)*.11,.15,r?jt.shirt:jt.shirtSh),Cl(n,[[t+Math.sin(i)*.1,e+Math.cos(i)*.1],[l,c],[u,d]],.1,r?jt.skin:jt.skinSh),$t(n,.045),Rt(n,u,d,.065,.065,r?jt.skin:jt.skinSh)}function wh(n,t,e){let i=pe[t];if(t==="hat_helmet"){$t(n,.05),n.beginPath(),n.ellipse(.06,-1.42,.4,.075,-.06,0,Math.PI*2),n.fillStyle=i.shade,n.fill(),n.stroke(),n.beginPath(),n.ellipse(.04,-1.45,.26,.21,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=i.color,n.fill(),n.stroke(),n.fillStyle=i.band,n.beginPath(),n.ellipse(.04,-1.47,.255,.05,0,Math.PI,Math.PI*2),n.lineTo(.295,-1.45),n.lineTo(-.215,-1.45),n.closePath(),n.fill(),n.lineWidth=.03,n.stroke(),n.fillStyle="#ecd3a0",Rt(n,-.02,-1.58,.1,.04,"#ecd3a0",!1);return}if($t(n,.05),t==="hat_cap"){n.beginPath(),n.ellipse(.05,-1.43,.24,.17,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle=i.color,n.fill(),n.stroke(),n.beginPath(),n.ellipse(.3,-1.43,.16,.04,0,0,Math.PI*2),n.fillStyle=i.shade,n.fill(),n.stroke(),Rt(n,.05,-1.6,.03,.02,i.shade);return}if(t==="hat_crown"){n.beginPath(),n.moveTo(-.16,-1.42),n.lineTo(-.18,-1.66),n.lineTo(-.08,-1.55),n.lineTo(.03,-1.7),n.lineTo(.14,-1.55),n.lineTo(.24,-1.66),n.lineTo(.22,-1.42),n.closePath(),n.fillStyle=i.color,n.fill(),n.stroke();for(let[s,r]of[[-.06,"#e8483f"],[.04,"#4dabf7"],[.14,"#69db7c"]])Rt(n,s,-1.48,.03,.03,r);return}if(t==="hat_flower"){for(let s=0;s<6;s++){let r=-.16+s*.075,a=-1.44-Math.sin(s/5*Math.PI)*.1;Rt(n,r,a,.045,.045,["#ff8fc7","#ffd43b","#b197fc"][s%3]),Rt(n,r,a,.015,.015,"#ffffff",!1)}return}if(e){n.strokeStyle="#ff6fae",n.lineWidth=.045,n.beginPath(),n.arc(.04,-1.27,.22,Math.PI*1.05,Math.PI*1.75),n.stroke(),$t(n,.04);for(let s of[-1,1])n.beginPath(),n.moveTo(-.07,-1.47),n.lineTo(-.07+s*.12,-1.55),n.lineTo(-.07+s*.12,-1.4),n.closePath(),n.fillStyle="#ff6fae",n.fill(),n.stroke();Rt(n,-.07,-1.475,.035,.035,"#ff8fc7")}}function Eh(n,t,e,i,s){n.beginPath();for(let r=0;r<10;r++){let a=-Math.PI/2+r*Math.PI/5,o=r%2?i*.45:i;n.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}n.closePath(),n.fillStyle=s,n.fill(),n.lineWidth=.025,n.strokeStyle=dn,n.stroke()}function Ur(n,t,e,i,s="girl",r=Rn[s]){var _,v,w,N,D,B,j,z,Q,G;let a=(_=pe[r.top])!=null?_:pe[Rn[s].top],o=(v=pe[r.bottom])!=null?v:pe.bot_khaki,l=(w=pe[r.shoes])!=null?w:pe.shoe_boots,c=(N=r.hat)!=null?N:"hat_none",h=s!=="boy";if(jt={...Yi,skin:"#f7cba9",skinSh:"#e2a882",shirt:a.color,shirtSh:a.shade,shirtHi:a.color,shorts:o.color,shortsSh:o.shade,boot:l.color,bootSh:l.shade,sole:(D=l.sole)!=null?D:Yi.sole},s==="boy"&&ge.adam_run1){let $=Rn.boy;if(((B=r.top)!=null?B:$.top)===$.top&&((j=r.bottom)!=null?j:$.bottom)===$.bottom&&((z=r.shoes)!=null?z:$.shoes)===$.shoes&&((Q=r.hat)!=null?Q:"hat_none")===((G=$.hat)!=null?G:"hat_none")){let ht=!i.air,gt=i.wall?"adam_slide":i.air?i.vy<0?"adam_jump":"adam_peak":i.phase===.4?"adam_idle":["adam_run1","adam_run2","adam_run3","adam_run2"][Math.floor(i.phase*2.1/Math.PI*2)%4<0?0:Math.floor(i.phase*2.1/Math.PI*2)%4],Vt=ge[gt]||ge.adam_run1,Yt=1.62,W=Yt*Vt.naturalWidth/Vt.naturalHeight;n.save(),n.translate(t,e),n.scale(i.dir<0?-1:1,1),n.drawImage(Vt,-W/2,-Yt+0,W,Yt),n.restore();return}}n.save(),n.translate(t,e),n.scale(i.dir<0?-1:1,1);let u=i.phase*2.1,d=!i.air,p=Math.sin(u),m=d?Math.abs(Math.cos(u))*.045:0;n.translate(0,-m);let A=d?.1:i.wall?-.05:.05;n.rotate(A);let g,f,b,x;if(i.wall)g=[.5,1.2],f=[-.2,.6],b=[2.4,.2],x=[2,.3];else if(i.air){let $=i.vy<0;g=$?[.9,1.5]:[.35,.5],f=$?[-.25,1.1]:[-.3,.4],b=$?[2.6,.2]:[1.6,.3],x=$?[-.6,.8]:[-1.2,.5]}else g=[p*.75,Math.max(0,-Math.cos(u))*1.25+.15],f=[-p*.75,Math.max(0,Math.cos(u))*1.25+.15],b=[-p*.9,1.1],x=[p*.9,1.1];let C=0,U=-.6,S=.03,E=-1,T=d?Math.sin(u+1)*.06:i.vy<0?.12:-.08;if(h&&($t(n,.055),n.beginPath(),n.moveTo(-.05,-1.48),n.bezierCurveTo(-.32,-1.5,-.42,-1.25,-.44-T,-1.02),n.bezierCurveTo(-.46-T,-.86,-.36-T,-.78,-.3-T*.5,-.86),n.bezierCurveTo(-.25,-.95,-.12,-1,-.06,-1.12),n.closePath(),n.fillStyle=Yi.hair,n.fill(),n.stroke(),n.strokeStyle=Yi.hairSh,n.lineWidth=.03,n.beginPath(),n.moveTo(-.2,-1.38),n.quadraticCurveTo(-.34,-1.15,-.36-T,-.95),n.moveTo(-.12,-1.3),n.quadraticCurveTo(-.22,-1.12,-.24-T*.7,-.98),n.stroke()),a.hood&&($t(n,.05),Rt(n,-.12,-1.06,.13,.08,jt.shirtSh)),fl(n,S-.02,E+.02,x[0],x[1],!1),dl(n,C-.02,U,f[0],f[1],!1),$t(n,.055),Vn(n,-.33,-1,.2,.36,.07),n.fillStyle=jt.pack,n.fill(),n.stroke(),n.fillStyle=jt.packSh,n.fillRect(-.31,-.78,.16,.05),dl(n,C+.03,U,g[0],g[1],!0),$t(n,.055),n.beginPath(),n.moveTo(-.17,-.7),n.lineTo(.17,-.7),n.lineTo(.2,-.5),n.lineTo(.02,-.48),n.lineTo(-.02,-.55),n.lineTo(-.2,-.5),n.closePath(),n.fillStyle=jt.shorts,n.fill(),n.stroke(),n.fillStyle=jt.shortsSh,n.fillRect(-.15,-.6,.12,.05),$t(n,.055),n.beginPath(),n.moveTo(-.17,-1.03),n.quadraticCurveTo(.02,-1.08,.18,-1.02),n.lineTo(.2,-.72),n.quadraticCurveTo(.02,-.66,-.19,-.72),n.closePath(),n.fillStyle=jt.shirt,n.fill(),n.stroke(),n.fillStyle=jt.shirtSh,n.fillRect(-.17,-.82,.36,.08),a.collar&&(Vn(n,.04,-.94,.1,.09,.02),n.fillStyle=jt.shirtSh,n.fill(),n.lineWidth=.03,n.stroke(),$t(n,.04),n.fillStyle="#ffffff",n.globalAlpha=.85,n.beginPath(),n.moveTo(-.05,-1.06),n.lineTo(.08,-1.05),n.lineTo(.02,-.97),n.closePath(),n.fill(),n.globalAlpha=1,n.stroke()),a.star&&Eh(n,.07,-.9,.075,"#ffd43b"),a.bolt&&(n.beginPath(),n.moveTo(.1,-1),n.lineTo(.02,-.88),n.lineTo(.08,-.88),n.lineTo(0,-.76),n.lineTo(.14,-.9),n.lineTo(.08,-.9),n.closePath(),n.fillStyle="#ffd43b",n.fill(),n.lineWidth=.025,n.stroke()),n.fillStyle=jt.belt,n.fillRect(-.18,-.73,.38,.05),n.fillStyle="#e0b84d",n.fillRect(.08,-.735,.05,.06),n.strokeStyle=jt.packSh,n.lineWidth=.05,n.beginPath(),n.moveTo(-.12,-1.04),n.lineTo(.1,-.78),n.stroke(),Lr(n,.04,-1.04,.05,-1.12,.1,jt.skinSh),$t(n,.055),n.beginPath(),n.ellipse(.06,-1.27,.22,.2,0,0,Math.PI*2),n.fillStyle=jt.skin,n.fill(),n.stroke(),n.beginPath(),n.moveTo(.26,-1.3),n.quadraticCurveTo(.33,-1.25,.27,-1.22),n.fillStyle=jt.skin,n.fill(),n.stroke(),n.beginPath(),n.moveTo(-.15,-1.18),n.quadraticCurveTo(-.2,-1.42,.04,-1.47),n.quadraticCurveTo(.24,-1.47,.27,-1.37),n.quadraticCurveTo(.12,-1.38,.05,-1.33),n.quadraticCurveTo(0,-1.24,-.04,-1.16),n.closePath(),n.fillStyle=jt.hair,n.fill(),n.stroke(),n.strokeStyle=jt.hairHi,n.lineWidth=.025,n.beginPath(),n.moveTo(-.08,-1.4),n.quadraticCurveTo(.05,-1.45,.18,-1.42),n.stroke(),!h){$t(n,.045);for(let[$,ht,gt]of[[-.12,-1.38,.09],[-.03,-1.46,.1],[.08,-1.48,.095],[.18,-1.44,.08],[-.16,-1.27,.075]])Rt(n,$,ht,gt,gt,jt.hair);Rt(n,.2,-1.38,.06,.05,jt.hair)}$t(n,.04),Rt(n,-.01,-1.25,.04,.055,jt.skinSh),i.blink?(n.strokeStyle=dn,n.lineWidth=.03,n.beginPath(),n.moveTo(.14,-1.29),n.lineTo(.21,-1.29),n.stroke()):(Rt(n,.175,-1.295,.04,.045,"#ffffff",!1),Rt(n,.19,-1.29,.026,.034,"#3b2412",!1),Rt(n,.196,-1.302,.009,.011,"#ffffff",!1)),n.strokeStyle=jt.hairSh,n.lineWidth=.025,n.beginPath(),n.moveTo(.13,-1.355),n.quadraticCurveTo(.18,-1.37,.23,-1.35),n.stroke(),Rt(n,.17,-1.2,.04,.022,"rgba(230,110,90,0.55)",!1),n.strokeStyle="#7a3b22",n.lineWidth=.022,n.beginPath(),n.moveTo(.2,-1.18),n.quadraticCurveTo(.235,-1.165,.255,-1.185),n.stroke(),wh(n,c,h),fl(n,S+.04,E+.03,b[0],b[1],!0),n.restore()}var ge={};function vl(n){ge=n||{}}function Th(n,t,e,i,s){let r=s*t.naturalHeight/t.naturalWidth;n.drawImage(t,e-s/2,i-r,s,r)}function yl(n,t,e){if(n.save(),n.translate(t.x,t.y),t.alive||(n.scale(1.3,Math.max(.15,.35-t.squash)),n.globalAlpha=Math.max(0,1-t.squash*1.5)),n.scale(t.vx>0?-1:1,1),ge.beetle){n.rotate(Math.sin(e*14+t.x)*.05),Th(n,ge.beetle,-.05,.02,1.1),n.restore();return}$t(n,.055);let i=Math.sin(e*16+t.x)*.06;n.beginPath();for(let s of[-.25,0,.25])n.moveTo(s,-.18),n.lineTo(s-.08+i,0);n.stroke(),n.beginPath(),n.ellipse(.05,-.25,.42,.3,0,Math.PI,Math.PI*2),n.closePath(),n.fillStyle="#e0457b",n.fill(),n.stroke(),n.fillStyle="#b52d5e",n.beginPath(),n.ellipse(.05,-.25,.42,.12,0,Math.PI,Math.PI*2),n.fill(),Rt(n,.15,-.38,.06,.05,"#ffd166",!1),Rt(n,-.12,-.33,.05,.04,"#ffd166",!1),n.fillStyle="rgba(255,255,255,0.5)",Rt(n,-.08,-.45,.12,.04,"rgba(255,255,255,0.45)",!1),Rt(n,-.4,-.18,.15,.13,"#5b2a6e"),Rt(n,-.45,-.21,.05,.05,"#ffffff",!1),Rt(n,-.47,-.2,.025,.03,"#2a1a10",!1),n.beginPath(),n.moveTo(-.52,-.29),n.lineTo(-.4,-.26),n.lineWidth=.035,n.stroke(),n.restore()}function Il(n,t,e){if(n.save(),n.translate(t.x,t.y),ge.bat){let s=Math.sin(e*18+t.phase);n.scale(1+s*.06,1-s*.08);let r=1.15*ge.bat.naturalHeight/ge.bat.naturalWidth;n.drawImage(ge.bat,-.575,-r/2,1.15,r),n.restore();return}$t(n,.05);let i=Math.sin(e*18+t.phase);for(let s of[-1,1])n.save(),n.scale(s,1),n.rotate(-.3+i*.5),n.beginPath(),n.moveTo(.1,0),n.quadraticCurveTo(.35,-.35,.62,-.1),n.quadraticCurveTo(.5,0,.55,.08),n.quadraticCurveTo(.4,.02,.35,.12),n.quadraticCurveTo(.25,.05,.1,.12),n.closePath(),n.fillStyle="#6a4bb3",n.fill(),n.stroke(),n.restore();Rt(n,0,0,.17,.19,"#7d5cc7");for(let s of[-1,1])n.beginPath(),n.moveTo(s*.06,-.15),n.lineTo(s*.14,-.3),n.lineTo(s*.15,-.12),n.fillStyle="#7d5cc7",n.fill(),n.stroke(),Rt(n,s*.065,-.03,.045,.05,"#ffe066",!1),Rt(n,s*.065,-.02,.02,.025,"#2a1a10",!1);n.restore()}function Dr(n,t,e,i){let s=Math.abs(Math.cos(i*3+t*.7));if(n.save(),n.translate(t,e),n.scale(Math.max(.15,s),1),ge.coin){n.drawImage(ge.coin,-.32,-.32,.64,.64),n.restore();return}$t(n,.05),Rt(n,0,0,.3,.3,"#f5b72c"),Rt(n,0,0,.21,.21,"#ffd85a",!1),n.strokeStyle="#c98a14",n.lineWidth=.04,n.beginPath(),n.arc(0,0,.1,0,Math.PI*2);for(let r=0;r<6;r++){let a=r/6*Math.PI*2;n.moveTo(Math.cos(a)*.13,Math.sin(a)*.13),n.lineTo(Math.cos(a)*.18,Math.sin(a)*.18)}n.stroke(),n.fillStyle="rgba(255,255,255,0.7)",n.fillRect(-.16,-.18,.06,.12),n.restore()}function _l(n,t,e,i){n.save(),n.translate(t,e+Math.sin(i*2.5+t)*.08);let s=n.createRadialGradient(0,0,.05,0,0,.9);if(s.addColorStop(0,"rgba(120,255,170,0.75)"),s.addColorStop(1,"rgba(120,255,170,0)"),n.fillStyle=s,n.fillRect(-.9,-.9,1.8,1.8),ge.relic){let r=.95*ge.relic.naturalHeight/ge.relic.naturalWidth;n.drawImage(ge.relic,-.475,-r*.55,.95,r),n.restore();return}$t(n,.055),n.beginPath(),n.moveTo(0,-.42),n.lineTo(.3,-.12),n.lineTo(.22,.34),n.lineTo(-.22,.34),n.lineTo(-.3,-.12),n.closePath(),n.fillStyle="#2fbf71",n.fill(),n.stroke(),n.fillStyle="#1e8f53",n.beginPath(),n.moveTo(0,-.42),n.lineTo(.3,-.12),n.lineTo(.22,.34),n.lineTo(0,.1),n.closePath(),n.fill(),n.strokeStyle="#145c36",n.lineWidth=.04,n.beginPath(),n.moveTo(-.12,-.05),n.lineTo(-.04,-.05),n.moveTo(.04,-.05),n.lineTo(.12,-.05),n.moveTo(-.08,.15),n.lineTo(.08,.15),n.stroke(),n.fillStyle="rgba(255,255,255,0.7)",n.fillRect(-.14,-.25,.06,.14),n.restore()}var Rh={shield:{c:"#74c0fc",d:"#1c7ed6"},magnet:{c:"#ff6b6b",d:"#c92a2a"},boots:{c:"#ffa94d",d:"#d9480f"},hourglass:{c:"#ffd43b",d:"#e67700"}};function xl(n,t,e,i,s){let r=Rh[t];n.save(),n.translate(e,i+Math.sin(s*3+e)*.08);let a=n.createRadialGradient(-.12,-.12,.05,0,0,.45);a.addColorStop(0,"rgba(255,255,255,0.9)"),a.addColorStop(1,r.c+"55"),$t(n,.05),Rt(n,0,0,.42,.42,a),$t(n,.05),t==="shield"?(n.beginPath(),n.moveTo(0,-.25),n.lineTo(.2,-.17),n.lineTo(.17,.08),n.lineTo(0,.25),n.lineTo(-.17,.08),n.lineTo(-.2,-.17),n.closePath(),n.fillStyle=r.d,n.fill(),n.stroke()):t==="magnet"?(n.lineWidth=.13,n.strokeStyle=dn,n.beginPath(),n.arc(0,0,.16,Math.PI,0,!0),n.stroke(),n.lineWidth=.08,n.strokeStyle=r.d,n.beginPath(),n.arc(0,0,.16,Math.PI,0,!0),n.stroke(),n.fillStyle="#dee2e6",n.fillRect(-.22,-.08,.12,.1),n.fillRect(.1,-.08,.12,.1)):t==="boots"?(n.beginPath(),n.moveTo(-.12,-.22),n.lineTo(.06,-.22),n.lineTo(.06,.04),n.lineTo(.24,.1),n.lineTo(.24,.2),n.lineTo(-.14,.2),n.closePath(),n.fillStyle=r.d,n.fill(),n.stroke(),n.fillStyle="#ffffff",n.beginPath(),n.moveTo(-.26,-.1),n.lineTo(-.16,-.04),n.lineTo(-.26,.02),n.fill()):(n.beginPath(),n.moveTo(-.16,-.24),n.lineTo(.16,-.24),n.lineTo(0,0),n.lineTo(.16,.24),n.lineTo(-.16,.24),n.lineTo(0,0),n.closePath(),n.fillStyle="#fff3bf",n.fill(),n.stroke(),n.fillStyle=r.d,n.beginPath(),n.moveTo(-.09,.2),n.lineTo(.09,.2),n.lineTo(0,.08),n.fill()),n.restore()}function Ml(n,t,e){n.save(),n.translate(t.x,t.y),$t(n,.055),n.fillStyle="#8d9b8a",Vn(n,-.18,-.4,.36,.4,.05),n.fill(),n.stroke(),n.fillStyle="#6f4a28",n.fillRect(-.04,-1.9,.08,1.5),n.strokeRect(-.04,-1.9,.08,1.5);let i=t.up?-1.85:-.95,s=Math.sin(e*6)*.05;n.beginPath(),n.moveTo(.04,i),n.quadraticCurveTo(.35,i+.1+s,.6,i+s),n.lineTo(.55,i+.5),n.quadraticCurveTo(.3,i+.6-s,.04,i+.5),n.closePath(),n.fillStyle=t.up?"#e8483f":"#a8a8a8",n.fill(),n.stroke(),t.up&&(n.fillStyle="#ffd43b",Rt(n,.3,i+.27,.08,.08,"#ffd43b",!1)),n.restore()}function Pr(n,t,e,i){$t(n,.06),Vn(n,-.42,t,.84,.66,.1),n.fillStyle=e[0],n.fill(),n.stroke(),n.fillStyle=e[1],n.fillRect(-.38,t+.5,.76,.12);for(let s of[-1,1])Rt(n,s*.17,t+.24,.1,.1,"#ffffff"),Rt(n,s*.17,t+.25,.05,.05,dn,!1);i?(n.beginPath(),n.moveTo(-.08,t+.36),n.lineTo(.08,t+.36),n.lineTo(0,t+.55),n.closePath(),n.fillStyle="#ffa94d",n.fill(),n.stroke()):(Vn(n,-.16,t+.38,.32,.1,.04),n.fillStyle=dn,n.fill())}function bl(n,t,e,i=0){if(n.save(),n.translate(t.x,t.y),i>0){n.save(),n.globalCompositeOperation="lighter";for(let s=0;s<12;s++)n.rotate(Math.PI/6+e*.02),n.fillStyle=`rgba(255,220,120,${.12*i})`,n.beginPath(),n.moveTo(0,-2),n.lineTo(-.5,-9),n.lineTo(.5,-9),n.fill();n.restore()}if(t.kind==="altar"){$t(n,.07);for(let r=0;r<3;r++)Vn(n,-1.6+r*.4,-.45-r*.45,3.2-r*.8,.45,.06),n.fillStyle=["#c4a067","#d3b077","#e3c48c"][r],n.fill(),n.stroke();let s=.75+Math.sin(e*2)*.03;n.save(),n.translate(0,-2.6),n.rotate(e*.4);for(let r=0;r<12;r++)n.rotate(Math.PI/6),n.beginPath(),n.moveTo(-.12,-s),n.lineTo(0,-s-.35),n.lineTo(.12,-s),n.fillStyle="#ffc94d",n.fill(),n.stroke();n.restore(),Rt(n,0,-2.6,s,s,"#ffd43b"),Rt(n,0,-2.6,s*.6,s*.6,"#ffe58a",!1);for(let r of[-1,1])Rt(n,r*.25,-2.7,.07,.09,dn,!1);n.beginPath(),n.arc(0,-2.55,.25,.15*Math.PI,.85*Math.PI),n.lineWidth=.06,n.stroke()}else{Pr(n,-.7,["#a0663a","#7a4a26"],!1),Pr(n,-1.4,["#c9873f","#9c6326"],!1),Pr(n,-2.1,["#5f8f4e","#43703a"],!0),$t(n,.06);for(let s of[-1,1])n.beginPath(),n.moveTo(s*.42,-1.95),n.lineTo(s*1,-2.25),n.lineTo(s*.9,-1.75),n.lineTo(s*.42,-1.6),n.closePath(),n.fillStyle="#e8483f",n.fill(),n.stroke();n.fillStyle="#c92a2a",n.beginPath(),n.moveTo(.5,-1.3),n.lineTo(.95,-1.3+Math.sin(e*4)*.04),n.lineTo(.9,-.2),n.lineTo(.72,-.35),n.lineTo(.55,-.2),n.closePath(),n.fill(),n.stroke()}n.restore()}function Sl(n,t,e,i){n.save(),n.translate(t,e-.7);let s=.95+Math.sin(i*6)*.03,r=n.createRadialGradient(0,0,s*.6,0,0,s);r.addColorStop(0,"rgba(116,192,252,0.05)"),r.addColorStop(1,"rgba(116,192,252,0.55)"),n.fillStyle=r,n.beginPath(),n.arc(0,0,s,0,Math.PI*2),n.fill(),n.strokeStyle="rgba(208,235,255,0.9)",n.lineWidth=.05,n.stroke(),n.restore()}var zo="170";var Vh=0,wl=1,qh=2;var Vc=1,Ph=2,Cn=3,Bn=0,qe=1,yn=2,kn=0,wi=1,El=2,Tl=3,Rl=4,Lh=5,Qn=100,Uh=101,Dh=102,Nh=103,Fh=104,kh=200,Oh=201,Bh=202,zh=203,Aa=204,Ca=205,Gh=206,Hh=207,Wh=208,Xh=209,jh=210,Yh=211,Zh=212,Jh=213,Kh=214,va=0,ya=1,Ia=2,Vi=3,_a=4,xa=5,Ma=6,ba=7,qc=0,Qh=1,$h=2,On=0,tu=1,eu=2,nu=3,iu=4,su=5,ru=6,au=7;var Pc=300,qi=301,Pi=302,Sa=303,wa=304,yr=306,Ea=1e3,ei=1001,Ta=1002,tn=1003,ou=1004;var vs=1005;var an=1006,Nr=1007;var ni=1008;var Mn=1009,Lc=1010,Uc=1011,rs=1012,Go=1013,ii=1014,In=1015,us=1016,Ho=1017,Wo=1018,Li=1020,Dc=35902,Nc=1021,Fc=1022,$e=1023,kc=1024,Oc=1025,Ei=1026,Ui=1027,Bc=1028,Xo=1029,zc=1030,jo=1031;var Yo=1033,zs=33776,Gs=33777,Hs=33778,Ws=33779,Ra=35840,Va=35841,qa=35842,Pa=35843,La=36196,Ua=37492,Da=37496,Na=37808,Fa=37809,ka=37810,Oa=37811,Ba=37812,za=37813,Ga=37814,Ha=37815,Wa=37816,Xa=37817,ja=37818,Ya=37819,Za=37820,Ja=37821,Xs=36492,Ka=36494,Qa=36495,Gc=36283,$a=36284,to=36285,eo=36286;var js=2300,no=2301,Fr=2302,Vl=2400,ql=2401,Pl=2402;var lu=3200,cu=3201;var Hc=0,hu=1,Fn="",ze="srgb",ki="srgb-linear",Ir="linear",Qt="srgb";var di=7680;var Ll=519,uu=512,du=513,fu=514,Wc=515,pu=516,gu=517,mu=518,Au=519,Ul=35044;var Dl="300 es",_n=2e3,Ys=2001,zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var kr=Math.PI/180,io=180/Math.PI;function ds(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[i&255]+be[i>>8&255]+be[i>>16&255]+be[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function Cu(n,t){return(n%t+t)%t}function Or(n,t,e){return(1-e)*n+e*t}function Zi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ve(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var pt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],m=i[8],A=s[0],g=s[3],f=s[6],b=s[1],x=s[4],C=s[7],U=s[2],S=s[5],E=s[8];return r[0]=a*A+o*b+l*U,r[3]=a*g+o*x+l*S,r[6]=a*f+o*C+l*E,r[1]=c*A+h*b+u*U,r[4]=c*g+h*x+u*S,r[7]=c*f+h*C+u*E,r[2]=d*A+p*b+m*U,r[5]=d*g+p*x+m*S,r[8]=d*f+p*C+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,m=e*u+i*d+s*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=u*A,t[1]=(s*c-h*i)*A,t[2]=(o*i-s*a)*A,t[3]=d*A,t[4]=(h*e-s*l)*A,t[5]=(s*r-o*e)*A,t[6]=p*A,t[7]=(i*l-c*e)*A,t[8]=(a*e-i*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Br.makeScale(t,e)),this}rotate(t){return this.premultiply(Br.makeRotation(-t)),this}translate(t,e){return this.premultiply(Br.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Br=new Lt;function Xc(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Zs(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function vu(){let n=Zs("canvas");return n.style.display="block",n}var Nl={};function ts(n){n in Nl||(Nl[n]=!0,console.warn(n))}function yu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Iu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function _u(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===Qt&&(n.r=xn(n.r),n.g=xn(n.g),n.b=xn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===Qt&&(n.r=Ti(n.r),n.g=Ti(n.g),n.b=Ti(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Fn?Ir:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function xn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ti(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Fl=[.64,.33,.3,.6,.15,.06],kl=[.2126,.7152,.0722],Ol=[.3127,.329],Bl=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[ki]:{primaries:Fl,whitePoint:Ol,transfer:Ir,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:kl,workingColorSpaceConfig:{unpackColorSpace:ze},outputColorSpaceConfig:{drawingBufferColorSpace:ze}},[ze]:{primaries:Fl,whitePoint:Ol,transfer:Qt,toXYZ:Bl,fromXYZ:zl,luminanceCoefficients:kl,outputColorSpaceConfig:{drawingBufferColorSpace:ze}}});var fi,so=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{fi===void 0&&(fi=Zs("canvas")),fi.width=t.width,fi.height=t.height;let i=fi.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=fi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Zs("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=xn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(xn(e[i]/255)*255):e[i]=xn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xu=0,Js=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xu++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(zr(s[a].image)):r.push(zr(s[a]))}else r=zr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function zr(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?so.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Mu=0,He=class n extends zn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ei,s=ei,r=an,a=ni,o=$e,l=Mn,c=n.DEFAULT_ANISOTROPY,h=Fn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Mu++}),this.uuid=ds(),this.name="",this.source=new Js(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new pt(0,0),this.repeat=new pt(1,1),this.center=new pt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Pc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ea:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case Ta:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ea:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case Ta:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};He.DEFAULT_IMAGE=null;He.DEFAULT_MAPPING=Pc;He.DEFAULT_ANISOTROPY=1;var he=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],m=l[9],A=l[2],g=l[6],f=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+A)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let x=(c+1)/2,C=(p+1)/2,U=(f+1)/2,S=(h+d)/4,E=(u+A)/4,T=(m+g)/4;return x>C&&x>U?x<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(x),s=S/i,r=E/i):C>U?C<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(C),i=S/s,r=T/s):U<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(U),i=E/r,s=T/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-A)*(u-A)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-A)/b,this.z=(d-h)/b,this.w=Math.acos((c+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ro=class extends zn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new he(0,0,t,e),this.scissorTest=!1,this.viewport=new he(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:an,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new He(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Js(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},bn=class extends ro{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ks=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var ao=class extends He{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=tn,this.minFilter=tn,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],m=r[a+2],A=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=A;return}if(u!==A||l!==d||c!==p||h!==m){let g=1-o,f=l*d+c*p+h*m+u*A,b=f>=0?1:-1,x=1-f*f;if(x>Number.EPSILON){let U=Math.sqrt(x),S=Math.atan2(U,f*b);g=Math.sin(g*S)/U,o=Math.sin(o*S)/U}let C=o*b;if(l=l*g+d*C,c=c*g+p*C,h=h*g+m*C,u=u*g+A*C,g===1-o){let U=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=U,c*=U,h*=U,u*=U}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+l*p-c*d,t[e+1]=l*m+h*d+c*u-o*p,t[e+2]=c*m+h*p+o*d-l*u,t[e+3]=h*m-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),m=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u+d*p*m;break;case"YZX":this._x=d*h*u+c*p*m,this._y=c*p*u+d*h*m,this._z=c*h*m-d*p*u,this._w=c*h*u-d*p*m;break;case"XZY":this._x=d*h*u-c*p*m,this._y=c*p*u-d*h*m,this._z=c*h*m+d*p*u,this._w=c*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},P=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Gr.copy(this).projectOnVector(t),this.sub(Gr)}reflect(t){return this.sub(Gr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Gr=new P,Gl=new Gn,si=class{constructor(t=new P(1/0,1/0,1/0),e=new P(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Je):Je.fromBufferAttribute(r,a),Je.applyMatrix4(t.matrixWorld),this.expandByPoint(Je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ys.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ys.copy(i.boundingBox)),ys.applyMatrix4(t.matrixWorld),this.union(ys)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Je),Je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Is.subVectors(this.max,Ji),pi.subVectors(t.a,Ji),gi.subVectors(t.b,Ji),mi.subVectors(t.c,Ji),qn.subVectors(gi,pi),Pn.subVectors(mi,gi),Wn.subVectors(pi,mi);let e=[0,-qn.z,qn.y,0,-Pn.z,Pn.y,0,-Wn.z,Wn.y,qn.z,0,-qn.x,Pn.z,0,-Pn.x,Wn.z,0,-Wn.x,-qn.y,qn.x,0,-Pn.y,Pn.x,0,-Wn.y,Wn.x,0];return!Hr(e,pi,gi,mi,Is)||(e=[1,0,0,0,1,0,0,0,1],!Hr(e,pi,gi,mi,Is))?!1:(_s.crossVectors(qn,Pn),e=[_s.x,_s.y,_s.z],Hr(e,pi,gi,mi,Is))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},fn=[new P,new P,new P,new P,new P,new P,new P,new P],Je=new P,ys=new si,pi=new P,gi=new P,mi=new P,qn=new P,Pn=new P,Wn=new P,Ji=new P,Is=new P,_s=new P,Xn=new P;function Hr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Xn.fromArray(n,r);let o=s.x*Math.abs(Xn.x)+s.y*Math.abs(Xn.y)+s.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),h=i.dot(Xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var bu=new si,Ki=new P,Wr=new P,as=class{constructor(t=new P,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):bu.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);let e=Ki.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ki,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Wr)),this.expandByPoint(Ki.copy(t.center).sub(Wr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pn=new P,Xr=new P,xs=new P,Ln=new P,jr=new P,Ms=new P,Yr=new P,oo=class{constructor(t=new P,e=new P(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pn.copy(this.origin).addScaledVector(this.direction,e),pn.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Xr.copy(t).add(e).multiplyScalar(.5),xs.copy(e).sub(t).normalize(),Ln.copy(this.origin).sub(Xr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xs),o=Ln.dot(this.direction),l=-Ln.dot(xs),c=Ln.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*l-o,d=a*o-l,m=r*h,u>=0)if(d>=-m)if(d<=m){let A=1/h;u*=A,d*=A,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=m?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xr).addScaledVector(xs,d),p}intersectSphere(t,e){pn.subVectors(t.center,this.origin);let i=pn.dot(this.direction),s=pn.dot(pn)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pn)!==null}intersectTriangle(t,e,i,s,r){jr.subVectors(e,t),Ms.subVectors(i,t),Yr.crossVectors(jr,Ms);let a=this.direction.dot(Yr),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ln.subVectors(this.origin,t);let l=o*this.direction.dot(Ms.crossVectors(Ln,Ms));if(l<0)return null;let c=o*this.direction.dot(jr.cross(Ln));if(c<0||l+c>a)return null;let h=-o*Ln.dot(Yr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ue=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,m,A,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,A,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,m,A,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=i,f[12]=s,f[1]=r,f[5]=a,f[9]=o,f[13]=l,f[2]=c,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ai.setFromMatrixColumn(t,0).length(),r=1/Ai.setFromMatrixColumn(t,1).length(),a=1/Ai.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,A=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+m*c,e[5]=d-A*c,e[9]=-o*l,e[2]=A-d*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,m=c*h,A=c*u;e[0]=d+A*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=A+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,m=c*h,A=c*u;e[0]=d-A*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=A-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,A=o*u;e[0]=l*h,e[4]=m*c-p,e[8]=d*c+A,e[1]=l*u,e[5]=A*c+d,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=A-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+m,e[10]=d-A*u}else if(t.order==="XZY"){let d=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+A,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=A*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Su,t,wu)}lookAt(t,e,i){let s=this.elements;return Le.subVectors(t,e),Le.lengthSq()===0&&(Le.z=1),Le.normalize(),Un.crossVectors(i,Le),Un.lengthSq()===0&&(Math.abs(i.z)===1?Le.x+=1e-4:Le.z+=1e-4,Le.normalize(),Un.crossVectors(i,Le)),Un.normalize(),bs.crossVectors(Le,Un),s[0]=Un.x,s[4]=bs.x,s[8]=Le.x,s[1]=Un.y,s[5]=bs.y,s[9]=Le.y,s[2]=Un.z,s[6]=bs.z,s[10]=Le.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],m=i[2],A=i[6],g=i[10],f=i[14],b=i[3],x=i[7],C=i[11],U=i[15],S=s[0],E=s[4],T=s[8],_=s[12],v=s[1],w=s[5],N=s[9],D=s[13],B=s[2],j=s[6],z=s[10],Q=s[14],G=s[3],$=s[7],ht=s[11],gt=s[15];return r[0]=a*S+o*v+l*B+c*G,r[4]=a*E+o*w+l*j+c*$,r[8]=a*T+o*N+l*z+c*ht,r[12]=a*_+o*D+l*Q+c*gt,r[1]=h*S+u*v+d*B+p*G,r[5]=h*E+u*w+d*j+p*$,r[9]=h*T+u*N+d*z+p*ht,r[13]=h*_+u*D+d*Q+p*gt,r[2]=m*S+A*v+g*B+f*G,r[6]=m*E+A*w+g*j+f*$,r[10]=m*T+A*N+g*z+f*ht,r[14]=m*_+A*D+g*Q+f*gt,r[3]=b*S+x*v+C*B+U*G,r[7]=b*E+x*w+C*j+U*$,r[11]=b*T+x*N+C*z+U*ht,r[15]=b*_+x*D+C*Q+U*gt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],A=t[7],g=t[11],f=t[15];return m*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+A*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+f*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],A=t[13],g=t[14],f=t[15],b=u*g*c-A*d*c+A*l*p-o*g*p-u*l*f+o*d*f,x=m*d*c-h*g*c-m*l*p+a*g*p+h*l*f-a*d*f,C=h*A*c-m*u*c+m*o*p-a*A*p-h*o*f+a*u*f,U=m*u*l-h*A*l-m*o*d+a*A*d+h*o*g-a*u*g,S=e*b+i*x+s*C+r*U;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=b*E,t[1]=(A*d*r-u*g*r-A*s*p+i*g*p+u*s*f-i*d*f)*E,t[2]=(o*g*r-A*l*r+A*s*c-i*g*c-o*s*f+i*l*f)*E,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*E,t[4]=x*E,t[5]=(h*g*r-m*d*r+m*s*p-e*g*p-h*s*f+e*d*f)*E,t[6]=(m*l*r-a*g*r-m*s*c+e*g*c+a*s*f-e*l*f)*E,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*E,t[8]=C*E,t[9]=(m*u*r-h*A*r-m*i*p+e*A*p+h*i*f-e*u*f)*E,t[10]=(a*A*r-m*o*r+m*i*c-e*A*c-a*i*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*E,t[12]=U*E,t[13]=(h*A*s-m*u*s+m*i*d-e*A*d-h*i*g+e*u*g)*E,t[14]=(m*o*s-a*A*s-m*i*l+e*A*l+a*i*g-e*o*g)*E,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*E,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,m=r*u,A=a*h,g=a*u,f=o*u,b=l*c,x=l*h,C=l*u,U=i.x,S=i.y,E=i.z;return s[0]=(1-(A+f))*U,s[1]=(p+C)*U,s[2]=(m-x)*U,s[3]=0,s[4]=(p-C)*S,s[5]=(1-(d+f))*S,s[6]=(g+b)*S,s[7]=0,s[8]=(m+x)*E,s[9]=(g-b)*E,s[10]=(1-(d+A))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ai.set(s[0],s[1],s[2]).length(),a=Ai.set(s[4],s[5],s[6]).length(),o=Ai.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Ke.copy(this);let c=1/r,h=1/a,u=1/o;return Ke.elements[0]*=c,Ke.elements[1]*=c,Ke.elements[2]*=c,Ke.elements[4]*=h,Ke.elements[5]*=h,Ke.elements[6]*=h,Ke.elements[8]*=u,Ke.elements[9]*=u,Ke.elements[10]*=u,e.setFromRotationMatrix(Ke),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=_n){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,m;if(o===_n)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Ys)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=_n){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h,m,A;if(o===_n)m=(a+r)*u,A=-2*u;else if(o===Ys)m=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=A,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ai=new P,Ke=new ue,Su=new P(0,0,0),wu=new P(1,1,1),Un=new P,bs=new P,Le=new P,Hl=new ue,Wl=new Gn,on=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Hl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Hl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Wl.setFromEuler(this),this.setFromQuaternion(Wl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};on.DEFAULT_ORDER="XYZ";var Qs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Eu=0,Xl=new P,Ci=new Gn,gn=new ue,Ss=new P,Qi=new P,Tu=new P,Ru=new Gn,jl=new P(1,0,0),Yl=new P(0,1,0),Zl=new P(0,0,1),Jl={type:"added"},Vu={type:"removed"},vi={type:"childadded",child:null},Zr={type:"childremoved",child:null},Te=class n extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Eu++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new P,e=new on,i=new Gn,s=new P(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ue},normalMatrix:{value:new Lt}}),this.matrix=new ue,this.matrixWorld=new ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Qs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.multiply(Ci),this}rotateOnWorldAxis(t,e){return Ci.setFromAxisAngle(t,e),this.quaternion.premultiply(Ci),this}rotateX(t){return this.rotateOnAxis(jl,t)}rotateY(t){return this.rotateOnAxis(Yl,t)}rotateZ(t){return this.rotateOnAxis(Zl,t)}translateOnAxis(t,e){return Xl.copy(t).applyQuaternion(this.quaternion),this.position.add(Xl.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(jl,t)}translateY(t){return this.translateOnAxis(Yl,t)}translateZ(t){return this.translateOnAxis(Zl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(gn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ss.copy(t):Ss.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Qi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?gn.lookAt(Qi,Ss,this.up):gn.lookAt(Ss,Qi,this.up),this.quaternion.setFromRotationMatrix(gn),s&&(gn.extractRotation(s.matrixWorld),Ci.setFromRotationMatrix(gn),this.quaternion.premultiply(Ci.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Jl),vi.child=t,this.dispatchEvent(vi),vi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Vu),Zr.child=t,this.dispatchEvent(Zr),Zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),gn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),gn.multiply(t.parent.matrixWorld)),t.applyMatrix4(gn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Jl),vi.child=t,this.dispatchEvent(vi),vi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,t,Tu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Qi,Ru,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Te.DEFAULT_UP=new P(0,1,0);Te.DEFAULT_MATRIX_AUTO_UPDATE=!0;Te.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Qe=new P,mn=new P,Jr=new P,An=new P,yi=new P,Ii=new P,Kl=new P,Kr=new P,Qr=new P,$r=new P,ta=new he,ea=new he,na=new he,$n=class n{constructor(t=new P,e=new P,i=new P){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Qe.subVectors(t,e),s.cross(Qe);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Qe.subVectors(s,e),mn.subVectors(i,e),Jr.subVectors(t,e);let a=Qe.dot(Qe),o=Qe.dot(mn),l=Qe.dot(Jr),c=mn.dot(mn),h=mn.dot(Jr),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,m=(a*h-o*l)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,An)===null?!1:An.x>=0&&An.y>=0&&An.x+An.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,An)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,An.x),l.addScaledVector(a,An.y),l.addScaledVector(o,An.z),l)}static getInterpolatedAttribute(t,e,i,s,r,a){return ta.setScalar(0),ea.setScalar(0),na.setScalar(0),ta.fromBufferAttribute(t,e),ea.fromBufferAttribute(t,i),na.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(ta,r.x),a.addScaledVector(ea,r.y),a.addScaledVector(na,r.z),a}static isFrontFacing(t,e,i,s){return Qe.subVectors(i,e),mn.subVectors(t,e),Qe.cross(mn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Qe.subVectors(this.c,this.b),mn.subVectors(this.a,this.b),Qe.cross(mn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;yi.subVectors(s,i),Ii.subVectors(r,i),Kr.subVectors(t,i);let l=yi.dot(Kr),c=Ii.dot(Kr);if(l<=0&&c<=0)return e.copy(i);Qr.subVectors(t,s);let h=yi.dot(Qr),u=Ii.dot(Qr);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(yi,a);$r.subVectors(t,r);let p=yi.dot($r),m=Ii.dot($r);if(m>=0&&p<=m)return e.copy(r);let A=p*c-l*m;if(A<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(Ii,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return Kl.subVectors(r,s),o=(u-h)/(u-h+(p-m)),e.copy(s).addScaledVector(Kl,o);let f=1/(g+A+d);return a=A*f,o=d*f,e.copy(i).addScaledVector(yi,a).addScaledVector(Ii,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},jc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Dn={h:0,s:0,l:0},ws={h:0,s:0,l:0};function ia(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ze){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ht.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ht.workingColorSpace){if(t=Cu(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ia(a,r,t+1/3),this.g=ia(a,r,t),this.b=ia(a,r,t-1/3)}return Ht.toWorkingColorSpace(this,s),this}setStyle(t,e=ze){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ze){let i=jc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=xn(t.r),this.g=xn(t.g),this.b=xn(t.b),this}copyLinearToSRGB(t){return this.r=Ti(t.r),this.g=Ti(t.g),this.b=Ti(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ze){return Ht.fromWorkingColorSpace(Se.copy(this),t),Math.round(_e(Se.r*255,0,255))*65536+Math.round(_e(Se.g*255,0,255))*256+Math.round(_e(Se.b*255,0,255))}getHexString(t=ze){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Se.copy(this),e);let i=Se.r,s=Se.g,r=Se.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=ze){Ht.fromWorkingColorSpace(Se.copy(this),t);let e=Se.r,i=Se.g,s=Se.b;return t!==ze?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Dn),this.setHSL(Dn.h+t,Dn.s+e,Dn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Dn),t.getHSL(ws);let i=Or(Dn.h,ws.h,e),s=Or(Dn.s,ws.s,e),r=Or(Dn.l,ws.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Bt;Bt.NAMES=jc;var qu=0,ri=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qu++}),this.uuid=ds(),this.name="",this.blending=wi,this.side=Bn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Aa,this.blendDst=Ca,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ll,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=di,this.stencilZFail=di,this.stencilZPass=di,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==wi&&(i.blending=this.blending),this.side!==Bn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Aa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ca&&(i.blendDst=this.blendDst),this.blendEquation!==Qn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ll&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==di&&(i.stencilFail=this.stencilFail),this.stencilZFail!==di&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==di&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},$s=class extends ri{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.combine=qc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new P,Es=new pt,Ge=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ul,this.updateRanges=[],this.gpuType=In,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Es.fromBufferAttribute(this,e),Es.applyMatrix3(t),this.setXY(e,Es.x,Es.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ve(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ve(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),s=Ve(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ve(e,this.array),i=Ve(i,this.array),s=Ve(s,this.array),r=Ve(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ul&&(t.usage=this.usage),t}};var tr=class extends Ge{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var er=class extends Ge{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var fe=class extends Ge{constructor(t,e,i){super(new Float32Array(t),e,i)}},Pu=0,Be=new ue,sa=new Te,_i=new P,Ue=new si,$i=new si,ye=new P,en=class n extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Pu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Xc(t)?er:tr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Be.makeRotationFromQuaternion(t),this.applyMatrix4(Be),this}rotateX(t){return Be.makeRotationX(t),this.applyMatrix4(Be),this}rotateY(t){return Be.makeRotationY(t),this.applyMatrix4(Be),this}rotateZ(t){return Be.makeRotationZ(t),this.applyMatrix4(Be),this}translate(t,e,i){return Be.makeTranslation(t,e,i),this.applyMatrix4(Be),this}scale(t,e,i){return Be.makeScale(t,e,i),this.applyMatrix4(Be),this}lookAt(t){return sa.lookAt(t),sa.updateMatrix(),this.applyMatrix4(sa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(_i).negate(),this.translate(_i.x,_i.y,_i.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new fe(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new P(-1/0,-1/0,-1/0),new P(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Ue.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Ue.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Ue.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Ue.min),this.boundingBox.expandByPoint(Ue.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new as);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new P,1/0);return}if(t){let i=this.boundingSphere.center;if(Ue.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];$i.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Ue.min,$i.min),Ue.expandByPoint(ye),ye.addVectors(Ue.max,$i.max),Ue.expandByPoint(ye)):(Ue.expandByPoint($i.min),Ue.expandByPoint($i.max))}Ue.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ye.fromBufferAttribute(o,c),l&&(_i.fromBufferAttribute(t,c),ye.add(_i)),s=Math.max(s,i.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ge(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let T=0;T<i.count;T++)o[T]=new P,l[T]=new P;let c=new P,h=new P,u=new P,d=new pt,p=new pt,m=new pt,A=new P,g=new P;function f(T,_,v){c.fromBufferAttribute(i,T),h.fromBufferAttribute(i,_),u.fromBufferAttribute(i,v),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,_),m.fromBufferAttribute(r,v),h.sub(c),u.sub(c),p.sub(d),m.sub(d);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(A.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(w),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(w),o[T].add(A),o[_].add(A),o[v].add(A),l[T].add(g),l[_].add(g),l[v].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,_=b.length;T<_;++T){let v=b[T],w=v.start,N=v.count;for(let D=w,B=w+N;D<B;D+=3)f(t.getX(D+0),t.getX(D+1),t.getX(D+2))}let x=new P,C=new P,U=new P,S=new P;function E(T){U.fromBufferAttribute(s,T),S.copy(U);let _=o[T];x.copy(_),x.sub(U.multiplyScalar(U.dot(_))).normalize(),C.crossVectors(S,_);let w=C.dot(l[T])<0?-1:1;a.setXYZW(T,x.x,x.y,x.z,w)}for(let T=0,_=b.length;T<_;++T){let v=b[T],w=v.start,N=v.count;for(let D=w,B=w+N;D<B;D+=3)E(t.getX(D+0)),E(t.getX(D+1)),E(t.getX(D+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ge(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new P,r=new P,a=new P,o=new P,l=new P,c=new P,h=new P,u=new P;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(A,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,m=0;for(let A=0,g=l.length;A<g;A++){o.isInterleavedBufferAttribute?p=l[A]*o.data.stride+o.offset:p=l[A]*h;for(let f=0;f<h;f++)d[m++]=c[p++]}return new Ge(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ql=new ue,jn=new oo,Ts=new as,$l=new P,Rs=new P,Vs=new P,qs=new P,ra=new P,Ps=new P,tc=new P,Ls=new P,ae=class extends Te{constructor(t=new en,e=new $s){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Ps.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(ra.fromBufferAttribute(u,t),a?Ps.addScaledVector(ra,h):Ps.addScaledVector(ra.sub(e),h))}e.add(Ps)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(r),jn.copy(t.ray).recast(t.near),!(Ts.containsPoint(jn.origin)===!1&&(jn.intersectSphere(Ts,$l)===null||jn.origin.distanceToSquared($l)>(t.far-t.near)**2))&&(Ql.copy(r).invert(),jn.copy(t.ray).applyMatrix4(Ql),!(i.boundingBox!==null&&jn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,jn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=a[g.materialIndex],b=Math.max(g.start,p.start),x=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let C=b,U=x;C<U;C+=3){let S=o.getX(C),E=o.getX(C+1),T=o.getX(C+2);s=Us(this,f,t,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let b=o.getX(g),x=o.getX(g+1),C=o.getX(g+2);s=Us(this,a,t,i,c,h,u,b,x,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=a[g.materialIndex],b=Math.max(g.start,p.start),x=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let C=b,U=x;C<U;C+=3){let S=C,E=C+1,T=C+2;s=Us(this,f,t,i,c,h,u,S,E,T),s&&(s.faceIndex=Math.floor(C/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let b=g,x=g+1,C=g+2;s=Us(this,a,t,i,c,h,u,b,x,C),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Lu(n,t,e,i,s,r,a,o){let l;if(t.side===qe?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Bn,o),l===null)return null;Ls.copy(o),Ls.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Ls);return c<e.near||c>e.far?null:{distance:c,point:Ls.clone(),object:n}}function Us(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Rs),n.getVertexPosition(l,Vs),n.getVertexPosition(c,qs);let h=Lu(n,t,e,i,Rs,Vs,qs,tc);if(h){let u=new P;$n.getBarycoord(tc,Rs,Vs,qs,u),s&&(h.uv=$n.getInterpolatedAttribute(s,o,l,c,u,new pt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,u,new pt)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,u,new P),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new P,materialIndex:0};$n.getNormal(Rs,Vs,qs,d.normal),h.face=d,h.barycoord=u}return h}var os=class n extends en{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new fe(c,3)),this.setAttribute("normal",new fe(h,3)),this.setAttribute("uv",new fe(u,2));function m(A,g,f,b,x,C,U,S,E,T,_){let v=C/E,w=U/T,N=C/2,D=U/2,B=S/2,j=E+1,z=T+1,Q=0,G=0,$=new P;for(let ht=0;ht<z;ht++){let gt=ht*w-D;for(let Vt=0;Vt<j;Vt++){let Yt=Vt*v-N;$[A]=Yt*b,$[g]=gt*x,$[f]=B,c.push($.x,$.y,$.z),$[A]=0,$[g]=0,$[f]=S>0?1:-1,h.push($.x,$.y,$.z),u.push(Vt/E),u.push(1-ht/T),Q+=1}}for(let ht=0;ht<T;ht++)for(let gt=0;gt<E;gt++){let Vt=d+gt+j*ht,Yt=d+gt+j*(ht+1),W=d+(gt+1)+j*(ht+1),nt=d+(gt+1)+j*ht;l.push(Vt,Yt,nt),l.push(Yt,W,nt),G+=6}o.addGroup(p,G,_),p+=G,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Di(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Ee(n){let t={};for(let e=0;e<n.length;e++){let i=Di(n[e]);for(let s in i)t[s]=i[s]}return t}function Uu(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yc(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var Du={clone:Di,merge:Ee},Nu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Fu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends ri{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Nu,this.fragmentShader=Fu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Di(t.uniforms),this.uniformsGroups=Uu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},nr=class extends Te{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ue,this.projectionMatrix=new ue,this.projectionMatrixInverse=new ue,this.coordinateSystem=_n}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Nn=new P,ec=new pt,nc=new pt,De=class extends nr{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=io*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(kr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return io*2*Math.atan(Math.tan(kr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Nn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z),Nn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Nn.x,Nn.y).multiplyScalar(-t/Nn.z)}getViewSize(t,e){return this.getViewBounds(t,ec,nc),e.subVectors(nc,ec)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(kr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},xi=-90,Mi=1,lo=class extends Te{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new De(xi,Mi,t,e);s.layers=this.layers,this.add(s);let r=new De(xi,Mi,t,e);r.layers=this.layers,this.add(r);let a=new De(xi,Mi,t,e);a.layers=this.layers,this.add(a);let o=new De(xi,Mi,t,e);o.layers=this.layers,this.add(o);let l=new De(xi,Mi,t,e);l.layers=this.layers,this.add(l);let c=new De(xi,Mi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===_n)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Ys)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=A,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},ir=class extends He{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:qi,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},co=class extends bn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new ir(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:an}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new os(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Di(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:qe,blending:kn});r.uniforms.tEquirect.value=e;let a=new ae(s,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=an),new lo(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},aa=new P,ku=new P,Ou=new Lt,vn=class{constructor(t=new P(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=aa.subVectors(i,e).cross(ku.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(aa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ou.getNormalMatrix(t),s=this.coplanarPoint(aa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new as,Ds=new P,ls=class{constructor(t=new vn,e=new vn,i=new vn,s=new vn,r=new vn,a=new vn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=_n){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],m=s[9],A=s[10],g=s[11],f=s[12],b=s[13],x=s[14],C=s[15];if(i[0].setComponents(l-r,d-c,g-p,C-f).normalize(),i[1].setComponents(l+r,d+c,g+p,C+f).normalize(),i[2].setComponents(l+a,d+h,g+m,C+b).normalize(),i[3].setComponents(l-a,d-h,g-m,C-b).normalize(),i[4].setComponents(l-o,d-u,g-A,C-x).normalize(),e===_n)i[5].setComponents(l+o,d+u,g+A,C+x).normalize();else if(e===Ys)i[5].setComponents(o,u,A,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ds.x=s.normal.x>0?t.max.x:t.min.x,Ds.y=s.normal.y>0?t.max.y:t.min.y,Ds.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Zc(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Bu(n){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,d=n.createBuffer();n.bindBuffer(l,d),n.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=n.HALF_FLOAT:p=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=n.SHORT;else if(c instanceof Uint32Array)p=n.UNSIGNED_INT;else if(c instanceof Int32Array)p=n.INT;else if(c instanceof Int8Array)p=n.BYTE;else if(c instanceof Uint8Array)p=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){let h=l.array,u=l.updateRanges;if(n.bindBuffer(c,o),u.length===0)n.bufferSubData(c,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],A=u[p];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++d,u[d]=A)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let A=u[p];n.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(n.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var sr=class n extends en{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],m=[],A=[],g=[];for(let f=0;f<h;f++){let b=f*d-a;for(let x=0;x<c;x++){let C=x*u-r;m.push(C,-b,0),A.push(0,0,1),g.push(x/o),g.push(1-f/l)}}for(let f=0;f<l;f++)for(let b=0;b<o;b++){let x=b+c*f,C=b+c*(f+1),U=b+1+c*(f+1),S=b+1+c*f;p.push(x,C,S),p.push(C,U,S)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(A,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},zu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Gu=`#ifdef USE_ALPHAHASH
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
#endif`,Hu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Wu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Xu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ju=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Yu=`#ifdef USE_AOMAP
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
#endif`,Zu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ju=`#ifdef USE_BATCHING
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
#endif`,Ku=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Qu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,$u=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,td=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,ed=`#ifdef USE_IRIDESCENCE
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
#endif`,nd=`#ifdef USE_BUMPMAP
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
#endif`,id=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,sd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,rd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ad=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,od=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ld=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,hd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ud=`#define PI 3.141592653589793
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
} // validated`,dd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,fd=`vec3 transformedNormal = objectNormal;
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
#endif`,pd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,gd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,md=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ad=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Cd="gl_FragColor = linearToOutputTexel( gl_FragColor );",vd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,yd=`#ifdef USE_ENVMAP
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
#endif`,Id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,_d=`#ifdef USE_ENVMAP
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
#endif`,xd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Md=`#ifdef USE_ENVMAP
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
#endif`,bd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Sd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,wd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ed=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Td=`#ifdef USE_GRADIENTMAP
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
}`,Rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Vd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Pd=`uniform bool receiveShadow;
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
#endif`,Ld=`#ifdef USE_ENVMAP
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
#endif`,Ud=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Nd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Fd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,kd=`PhysicalMaterial material;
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
#endif`,Od=`struct PhysicalMaterial {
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
}`,Bd=`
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
#endif`,zd=`#if defined( RE_IndirectDiffuse )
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
#endif`,Gd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Hd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Wd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Xd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Yd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Zd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Jd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Kd=`#if defined( USE_POINTS_UV )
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
#endif`,Qd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$d=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,tf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ef=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,nf=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,sf=`#ifdef USE_MORPHTARGETS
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
#endif`,rf=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,af=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,of=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,lf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,cf=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,hf=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,uf=`#ifdef USE_NORMALMAP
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
#endif`,df=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ff=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,pf=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,gf=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,mf=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Af=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Cf=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,vf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,yf=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,If=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,_f=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Mf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,bf=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Sf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,wf=`float getShadowMask() {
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
}`,Ef=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Tf=`#ifdef USE_SKINNING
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
#endif`,Rf=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Vf=`#ifdef USE_SKINNING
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
#endif`,qf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Pf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Lf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Uf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Df=`#ifdef USE_TRANSMISSION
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
#endif`,Nf=`#ifdef USE_TRANSMISSION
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
#endif`,Ff=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,kf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Bf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,zf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Gf=`uniform sampler2D t2D;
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
}`,Hf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Wf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Xf=`varying vec3 vWorldDirection;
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
}`,Yf=`#include <common>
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
}`,Zf=`#if DEPTH_PACKING == 3200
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
}`,Jf=`#define DISTANCE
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
}`,Kf=`#define DISTANCE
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
}`,Qf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,$f=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,tp=`uniform float scale;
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
}`,ep=`uniform vec3 diffuse;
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
}`,np=`#include <common>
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
}`,ip=`uniform vec3 diffuse;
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
}`,sp=`#define LAMBERT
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
}`,rp=`#define LAMBERT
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
}`,ap=`#define MATCAP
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
}`,op=`#define MATCAP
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
}`,lp=`#define NORMAL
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
}`,cp=`#define NORMAL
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
}`,hp=`#define PHONG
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
}`,up=`#define PHONG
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
}`,dp=`#define STANDARD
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
}`,fp=`#define STANDARD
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
}`,pp=`#define TOON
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
}`,gp=`#define TOON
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
}`,mp=`uniform float size;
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
}`,Ap=`uniform vec3 diffuse;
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
}`,Cp=`#include <common>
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
}`,vp=`uniform vec3 color;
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
}`,yp=`uniform float rotation;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:zu,alphahash_pars_fragment:Gu,alphamap_fragment:Hu,alphamap_pars_fragment:Wu,alphatest_fragment:Xu,alphatest_pars_fragment:ju,aomap_fragment:Yu,aomap_pars_fragment:Zu,batching_pars_vertex:Ju,batching_vertex:Ku,begin_vertex:Qu,beginnormal_vertex:$u,bsdfs:td,iridescence_fragment:ed,bumpmap_pars_fragment:nd,clipping_planes_fragment:id,clipping_planes_pars_fragment:sd,clipping_planes_pars_vertex:rd,clipping_planes_vertex:ad,color_fragment:od,color_pars_fragment:ld,color_pars_vertex:cd,color_vertex:hd,common:ud,cube_uv_reflection_fragment:dd,defaultnormal_vertex:fd,displacementmap_pars_vertex:pd,displacementmap_vertex:gd,emissivemap_fragment:md,emissivemap_pars_fragment:Ad,colorspace_fragment:Cd,colorspace_pars_fragment:vd,envmap_fragment:yd,envmap_common_pars_fragment:Id,envmap_pars_fragment:_d,envmap_pars_vertex:xd,envmap_physical_pars_fragment:Ld,envmap_vertex:Md,fog_vertex:bd,fog_pars_vertex:Sd,fog_fragment:wd,fog_pars_fragment:Ed,gradientmap_pars_fragment:Td,lightmap_pars_fragment:Rd,lights_lambert_fragment:Vd,lights_lambert_pars_fragment:qd,lights_pars_begin:Pd,lights_toon_fragment:Ud,lights_toon_pars_fragment:Dd,lights_phong_fragment:Nd,lights_phong_pars_fragment:Fd,lights_physical_fragment:kd,lights_physical_pars_fragment:Od,lights_fragment_begin:Bd,lights_fragment_maps:zd,lights_fragment_end:Gd,logdepthbuf_fragment:Hd,logdepthbuf_pars_fragment:Wd,logdepthbuf_pars_vertex:Xd,logdepthbuf_vertex:jd,map_fragment:Yd,map_pars_fragment:Zd,map_particle_fragment:Jd,map_particle_pars_fragment:Kd,metalnessmap_fragment:Qd,metalnessmap_pars_fragment:$d,morphinstance_vertex:tf,morphcolor_vertex:ef,morphnormal_vertex:nf,morphtarget_pars_vertex:sf,morphtarget_vertex:rf,normal_fragment_begin:af,normal_fragment_maps:of,normal_pars_fragment:lf,normal_pars_vertex:cf,normal_vertex:hf,normalmap_pars_fragment:uf,clearcoat_normal_fragment_begin:df,clearcoat_normal_fragment_maps:ff,clearcoat_pars_fragment:pf,iridescence_pars_fragment:gf,opaque_fragment:mf,packing:Af,premultiplied_alpha_fragment:Cf,project_vertex:vf,dithering_fragment:yf,dithering_pars_fragment:If,roughnessmap_fragment:_f,roughnessmap_pars_fragment:xf,shadowmap_pars_fragment:Mf,shadowmap_pars_vertex:bf,shadowmap_vertex:Sf,shadowmask_pars_fragment:wf,skinbase_vertex:Ef,skinning_pars_vertex:Tf,skinning_vertex:Rf,skinnormal_vertex:Vf,specularmap_fragment:qf,specularmap_pars_fragment:Pf,tonemapping_fragment:Lf,tonemapping_pars_fragment:Uf,transmission_fragment:Df,transmission_pars_fragment:Nf,uv_pars_fragment:Ff,uv_pars_vertex:kf,uv_vertex:Of,worldpos_vertex:Bf,background_vert:zf,background_frag:Gf,backgroundCube_vert:Hf,backgroundCube_frag:Wf,cube_vert:Xf,cube_frag:jf,depth_vert:Yf,depth_frag:Zf,distanceRGBA_vert:Jf,distanceRGBA_frag:Kf,equirect_vert:Qf,equirect_frag:$f,linedashed_vert:tp,linedashed_frag:ep,meshbasic_vert:np,meshbasic_frag:ip,meshlambert_vert:sp,meshlambert_frag:rp,meshmatcap_vert:ap,meshmatcap_frag:op,meshnormal_vert:lp,meshnormal_frag:cp,meshphong_vert:hp,meshphong_frag:up,meshphysical_vert:dp,meshphysical_frag:fp,meshtoon_vert:pp,meshtoon_frag:gp,points_vert:mp,points_frag:Ap,shadow_vert:Cp,shadow_frag:vp,sprite_vert:yp,sprite_frag:Ip},it={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new pt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new pt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},rn={basic:{uniforms:Ee([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Ee([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Ee([it.common,it.specularmap,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.fog,it.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Ee([it.common,it.envmap,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.roughnessmap,it.metalnessmap,it.fog,it.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Ee([it.common,it.aomap,it.lightmap,it.emissivemap,it.bumpmap,it.normalmap,it.displacementmap,it.gradientmap,it.fog,it.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Ee([it.common,it.bumpmap,it.normalmap,it.displacementmap,it.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Ee([it.points,it.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Ee([it.common,it.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Ee([it.common,it.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Ee([it.common,it.bumpmap,it.normalmap,it.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Ee([it.sprite,it.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Ee([it.common,it.displacementmap,{referencePosition:{value:new P},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Ee([it.lights,it.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};rn.physical={uniforms:Ee([rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new pt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new pt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new pt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var Ns={r:0,b:0,g:0},Zn=new on,_p=new ue;function xp(n,t,e,i,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function m(b){let x=b.isScene===!0?b.background:null;return x&&x.isTexture&&(x=(b.backgroundBlurriness>0?e:t).get(x)),x}function A(b){let x=!1,C=m(b);C===null?f(o,l):C&&C.isColor&&(f(C,1),x=!0);let U=n.xr.getEnvironmentBlendMode();U==="additive"?i.buffers.color.setClear(0,0,0,1,a):U==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,x){let C=m(x);C&&(C.isCubeTexture||C.mapping===yr)?(h===void 0&&(h=new ae(new os(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Di(rn.backgroundCube.uniforms),vertexShader:rn.backgroundCube.vertexShader,fragmentShader:rn.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(U,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Zn.copy(x.backgroundRotation),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(_p.makeRotationFromEuler(Zn)),h.material.toneMapped=Ht.getTransfer(C.colorSpace)!==Qt,(u!==C||d!==C.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ae(new sr(2,2),new ln({name:"BackgroundMaterial",uniforms:Di(rn.background.uniforms),vertexShader:rn.background.vertexShader,fragmentShader:rn.background.fragmentShader,side:Bn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(C.colorSpace)!==Qt,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,p=n.toneMapping),c.layers.enableAll(),b.unshift(c,c.geometry,c.material,0,0,null))}function f(b,x){b.getRGB(Ns,Yc(n)),i.buffers.color.setClear(Ns.r,Ns.g,Ns.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(b,x=1){o.set(b),l=x,f(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(b){l=b,f(o,l)},render:A,addToRenderList:g}}function Mp(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(v,w,N,D,B){let j=!1,z=u(D,N,w);r!==z&&(r=z,c(r.object)),j=p(v,D,N,B),j&&m(v,D,N,B),B!==null&&t.update(B,n.ELEMENT_ARRAY_BUFFER),(j||a)&&(a=!1,C(v,w,N,D),B!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return n.createVertexArray()}function c(v){return n.bindVertexArray(v)}function h(v){return n.deleteVertexArray(v)}function u(v,w,N){let D=N.wireframe===!0,B=i[v.id];B===void 0&&(B={},i[v.id]=B);let j=B[w.id];j===void 0&&(j={},B[w.id]=j);let z=j[D];return z===void 0&&(z=d(l()),j[D]=z),z}function d(v){let w=[],N=[],D=[];for(let B=0;B<e;B++)w[B]=0,N[B]=0,D[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:N,attributeDivisors:D,object:v,attributes:{},index:null}}function p(v,w,N,D){let B=r.attributes,j=w.attributes,z=0,Q=N.getAttributes();for(let G in Q)if(Q[G].location>=0){let ht=B[G],gt=j[G];if(gt===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(gt=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(gt=v.instanceColor)),ht===void 0||ht.attribute!==gt||gt&&ht.data!==gt.data)return!0;z++}return r.attributesNum!==z||r.index!==D}function m(v,w,N,D){let B={},j=w.attributes,z=0,Q=N.getAttributes();for(let G in Q)if(Q[G].location>=0){let ht=j[G];ht===void 0&&(G==="instanceMatrix"&&v.instanceMatrix&&(ht=v.instanceMatrix),G==="instanceColor"&&v.instanceColor&&(ht=v.instanceColor));let gt={};gt.attribute=ht,ht&&ht.data&&(gt.data=ht.data),B[G]=gt,z++}r.attributes=B,r.attributesNum=z,r.index=D}function A(){let v=r.newAttributes;for(let w=0,N=v.length;w<N;w++)v[w]=0}function g(v){f(v,0)}function f(v,w){let N=r.newAttributes,D=r.enabledAttributes,B=r.attributeDivisors;N[v]=1,D[v]===0&&(n.enableVertexAttribArray(v),D[v]=1),B[v]!==w&&(n.vertexAttribDivisor(v,w),B[v]=w)}function b(){let v=r.newAttributes,w=r.enabledAttributes;for(let N=0,D=w.length;N<D;N++)w[N]!==v[N]&&(n.disableVertexAttribArray(N),w[N]=0)}function x(v,w,N,D,B,j,z){z===!0?n.vertexAttribIPointer(v,w,N,B,j):n.vertexAttribPointer(v,w,N,D,B,j)}function C(v,w,N,D){A();let B=D.attributes,j=N.getAttributes(),z=w.defaultAttributeValues;for(let Q in j){let G=j[Q];if(G.location>=0){let $=B[Q];if($===void 0&&(Q==="instanceMatrix"&&v.instanceMatrix&&($=v.instanceMatrix),Q==="instanceColor"&&v.instanceColor&&($=v.instanceColor)),$!==void 0){let ht=$.normalized,gt=$.itemSize,Vt=t.get($);if(Vt===void 0)continue;let Yt=Vt.buffer,W=Vt.type,nt=Vt.bytesPerElement,vt=W===n.INT||W===n.UNSIGNED_INT||$.gpuType===Go;if($.isInterleavedBufferAttribute){let rt=$.data,St=rt.stride,Tt=$.offset;if(rt.isInstancedInterleavedBuffer){for(let Nt=0;Nt<G.locationSize;Nt++)f(G.location+Nt,rt.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Nt=0;Nt<G.locationSize;Nt++)g(G.location+Nt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let Nt=0;Nt<G.locationSize;Nt++)x(G.location+Nt,gt/G.locationSize,W,ht,St*nt,(Tt+gt/G.locationSize*Nt)*nt,vt)}else{if($.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)f(G.location+rt,$.meshPerAttribute);v.isInstancedMesh!==!0&&D._maxInstanceCount===void 0&&(D._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let rt=0;rt<G.locationSize;rt++)g(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Yt);for(let rt=0;rt<G.locationSize;rt++)x(G.location+rt,gt/G.locationSize,W,ht,gt*nt,gt/G.locationSize*rt*nt,vt)}}else if(z!==void 0){let ht=z[Q];if(ht!==void 0)switch(ht.length){case 2:n.vertexAttrib2fv(G.location,ht);break;case 3:n.vertexAttrib3fv(G.location,ht);break;case 4:n.vertexAttrib4fv(G.location,ht);break;default:n.vertexAttrib1fv(G.location,ht)}}}}b()}function U(){T();for(let v in i){let w=i[v];for(let N in w){let D=w[N];for(let B in D)h(D[B].object),delete D[B];delete w[N]}delete i[v]}}function S(v){if(i[v.id]===void 0)return;let w=i[v.id];for(let N in w){let D=w[N];for(let B in D)h(D[B].object),delete D[B];delete w[N]}delete i[v.id]}function E(v){for(let w in i){let N=i[w];if(N[v.id]===void 0)continue;let D=N[v.id];for(let B in D)h(D[B].object),delete D[B];delete N[v.id]}}function T(){_(),a=!0,r!==s&&(r=s,c(r.object))}function _(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:T,resetDefaultState:_,dispose:U,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:g,disableUnusedAttributes:b}}function bp(n,t,e){let i;function s(c){i=c}function r(c,h){n.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,u){u!==0&&(n.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,i,1)}function l(c,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let m=0;for(let A=0;A<u;A++)m+=h[A]*d[A];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Sp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==$e&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let T=E===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==Mn&&i.convert(E)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==In&&!T)}function l(E){if(E==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),f=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),U=m>0,S=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:b,maxVaryings:x,maxFragmentUniforms:C,vertexTextures:U,maxSamples:S}}function wp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new vn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,A=u.clipIntersection,g=u.clipShadows,f=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):c();else{let b=r?0:i,x=b*4,C=f.clippingState||null;l.value=C,C=h(m,d,x,p);for(let U=0;U!==x;++U)C[U]=e[U];f.clippingState=C,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,m){let A=u!==null?u.length:0,g=null;if(A!==0){if(g=l.value,m!==!0||g===null){let f=p+A*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<f)&&(g=new Float32Array(f));for(let x=0,C=p;x!==A;++x,C+=4)a.copy(u[x]).applyMatrix4(b,o),a.normal.toArray(g,C),g[C+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function Ep(n){let t=new WeakMap;function e(a,o){return o===Sa?a.mapping=qi:o===wa&&(a.mapping=Pi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Sa||o===wa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new co(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Ni=class extends nr{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Si=4,ic=[.125,.215,.35,.446,.526,.582],ti=20,oa=new Ni,sc=new Bt,la=null,ca=0,ha=0,ua=!1,Kn=(1+Math.sqrt(5))/2,bi=1/Kn,rc=[new P(-Kn,bi,0),new P(Kn,bi,0),new P(-bi,0,Kn),new P(bi,0,Kn),new P(0,Kn,-bi),new P(0,Kn,bi),new P(-1,1,-1),new P(1,1,-1),new P(-1,1,1),new P(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=lc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=oc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(la,ca,ha),this._renderer.xr.enabled=ua,t.scissorTest=!1,Fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===qi||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),la=this._renderer.getRenderTarget(),ca=this._renderer.getActiveCubeFace(),ha=this._renderer.getActiveMipmapLevel(),ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:an,minFilter:an,generateMipmaps:!1,type:us,format:$e,colorSpace:ki,depthBuffer:!1},s=ac(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ac(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Tp(r)),this._blurMaterial=Rp(r,t,e)}return s}_compileMaterial(t){let e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,oa)}_sceneToCubeUV(t,e,i,s){let o=new De(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(sc),h.toneMapping=On,h.autoClear=!1;let p=new $s({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new ae(new os,p),A=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,A=!0):(p.color.copy(sc),A=!0);for(let f=0;f<6;f++){let b=f%3;b===0?(o.up.set(0,l[f],0),o.lookAt(c[f],0,0)):b===1?(o.up.set(0,0,l[f]),o.lookAt(0,c[f],0)):(o.up.set(0,l[f],0),o.lookAt(0,0,c[f]));let x=this._cubeSize;Fs(s,b*x,f>2?x:0,x,x),h.setRenderTarget(s),A&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===qi||t.mapping===Pi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=lc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=oc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ae(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Fs(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,oa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=rc[(s-r-1)%rc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ae(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ti-1),A=r/m,g=isFinite(r)?1+Math.floor(h*A):ti;g>ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ti}`);let f=[],b=0;for(let E=0;E<ti;++E){let T=E/A,_=Math.exp(-T*T/2);f.push(_),E===0?b+=_:E<g&&(b+=2*_)}for(let E=0;E<f.length;E++)f[E]=f[E]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:x}=this;d.dTheta.value=m,d.mipInt.value=x-i;let C=this._sizeLods[s],U=3*C*(s>x-Si?s-x+Si:0),S=4*(this._cubeSize-C);Fs(e,U,S,3*C,2*C),l.setRenderTarget(e),l.render(u,oa)}};function Tp(n){let t=[],e=[],i=[],s=n,r=n-Si+1+ic.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Si?l=ic[a-n+Si-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,A=3,g=2,f=1,b=new Float32Array(A*m*p),x=new Float32Array(g*m*p),C=new Float32Array(f*m*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,T=S>2?0:-1,_=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];b.set(_,A*m*S),x.set(d,g*m*S);let v=[S,S,S,S,S,S];C.set(v,f*m*S)}let U=new en;U.setAttribute("position",new Ge(b,A)),U.setAttribute("uv",new Ge(x,g)),U.setAttribute("faceIndex",new Ge(C,f)),t.push(U),s>Si&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ac(n,t,e){let i=new bn(n,t,e);return i.texture.mapping=yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Rp(n,t,e){let i=new Float32Array(ti),s=new P(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function oc(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zo(),fragmentShader:`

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
		`,blending:kn,depthTest:!1,depthWrite:!1})}function lc(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:kn,depthTest:!1,depthWrite:!1})}function Zo(){return`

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
	`}function Vp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Sa||l===wa,h=l===qi||l===Pi;if(c||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new rr(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new rr(n)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function qp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Pp(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let A=d.morphAttributes[m];for(let g=0,f=A.length;g<f;g++)t.remove(A[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let A=p[m];for(let g=0,f=A.length;g<f;g++)t.update(A[g],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,m=u.attributes.position,A=0;if(p!==null){let b=p.array;A=p.version;for(let x=0,C=b.length;x<C;x+=3){let U=b[x+0],S=b[x+1],E=b[x+2];d.push(U,S,S,E,E,U)}}else if(m!==void 0){let b=m.array;A=m.version;for(let x=0,C=b.length/3-1;x<C;x+=3){let U=x+0,S=x+1,E=x+2;d.push(U,S,S,E,E,U)}}else return;let g=new(Xc(d)?er:tr)(d,1);g.version=A;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Lp(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,p){n.drawElements(i,p,r,d*a),e.update(p,i,1)}function c(d,p,m){m!==0&&(n.drawElementsInstanced(i,p,r,d*a,m),e.update(p,i,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,i,1)}function u(d,p,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)c(d[f]/a,p[f],A[f]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,d,0,A,0,m);let f=0;for(let b=0;b<m;b++)f+=p[b]*A[b];e.update(f,i,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Up(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Dp(n,t,e){let i=new WeakMap,s=new he;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let _=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",_)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],x=0;p===!0&&(x=1),m===!0&&(x=2),A===!0&&(x=3);let C=o.attributes.position.count*x,U=1;C>t.maxTextureSize&&(U=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);let S=new Float32Array(C*U*4*u),E=new Ks(S,C,U,u);E.type=In,E.needsUpdate=!0;let T=x*4;for(let v=0;v<u;v++){let w=g[v],N=f[v],D=b[v],B=C*U*4*v;for(let j=0;j<w.count;j++){let z=j*T;p===!0&&(s.fromBufferAttribute(w,j),S[B+z+0]=s.x,S[B+z+1]=s.y,S[B+z+2]=s.z,S[B+z+3]=0),m===!0&&(s.fromBufferAttribute(N,j),S[B+z+4]=s.x,S[B+z+5]=s.y,S[B+z+6]=s.z,S[B+z+7]=0),A===!0&&(s.fromBufferAttribute(D,j),S[B+z+8]=s.x,S[B+z+9]=s.y,S[B+z+10]=s.z,S[B+z+11]=D.itemSize===4?s.w:1)}}d={count:u,texture:E,size:new pt(C,U)},i.set(o,d),o.addEventListener("dispose",_)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<c.length;A++)p+=c[A];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Np(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ar=class extends He{constructor(t,e,i,s,r,a,o,l,c,h=Ei){if(h!==Ei&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ei&&(i=ii),i===void 0&&h===Ui&&(i=Li),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:tn,this.minFilter=l!==void 0?l:tn,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Jc=new He,cc=new ar(1,1),Kc=new Ks,Qc=new ao,$c=new ir,hc=[],uc=[],dc=new Float32Array(16),fc=new Float32Array(9),pc=new Float32Array(4);function Oi(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hc[s];if(r===void 0&&(r=new Float32Array(s),hc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function _r(n,t){let e=uc[t];e===void 0&&(e=new Int32Array(t),uc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Fp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function kp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),ve(e,t)}}function Op(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),ve(e,t)}}function Bp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),ve(e,t)}}function zp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;pc.set(i),n.uniformMatrix2fv(this.addr,!1,pc),ve(e,i)}}function Gp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;fc.set(i),n.uniformMatrix3fv(this.addr,!1,fc),ve(e,i)}}function Hp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;dc.set(i),n.uniformMatrix4fv(this.addr,!1,dc),ve(e,i)}}function Wp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Xp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),ve(e,t)}}function jp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),ve(e,t)}}function Yp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),ve(e,t)}}function Zp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Jp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),ve(e,t)}}function Kp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),ve(e,t)}}function Qp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),ve(e,t)}}function $p(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(cc.compareFunction=Wc,r=cc):r=Jc,e.setTexture2D(t||r,s)}function tg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Qc,s)}function eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||$c,s)}function ng(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Kc,s)}function ig(n){switch(n){case 5126:return Fp;case 35664:return kp;case 35665:return Op;case 35666:return Bp;case 35674:return zp;case 35675:return Gp;case 35676:return Hp;case 5124:case 35670:return Wp;case 35667:case 35671:return Xp;case 35668:case 35672:return jp;case 35669:case 35673:return Yp;case 5125:return Zp;case 36294:return Jp;case 36295:return Kp;case 36296:return Qp;case 35678:case 36198:case 36298:case 36306:case 35682:return $p;case 35679:case 36299:case 36307:return tg;case 35680:case 36300:case 36308:case 36293:return eg;case 36289:case 36303:case 36311:case 36292:return ng}}function sg(n,t){n.uniform1fv(this.addr,t)}function rg(n,t){let e=Oi(t,this.size,2);n.uniform2fv(this.addr,e)}function ag(n,t){let e=Oi(t,this.size,3);n.uniform3fv(this.addr,e)}function og(n,t){let e=Oi(t,this.size,4);n.uniform4fv(this.addr,e)}function lg(n,t){let e=Oi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function cg(n,t){let e=Oi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function hg(n,t){let e=Oi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function ug(n,t){n.uniform1iv(this.addr,t)}function dg(n,t){n.uniform2iv(this.addr,t)}function fg(n,t){n.uniform3iv(this.addr,t)}function pg(n,t){n.uniform4iv(this.addr,t)}function gg(n,t){n.uniform1uiv(this.addr,t)}function mg(n,t){n.uniform2uiv(this.addr,t)}function Ag(n,t){n.uniform3uiv(this.addr,t)}function Cg(n,t){n.uniform4uiv(this.addr,t)}function vg(n,t,e){let i=this.cache,s=t.length,r=_r(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Jc,r[a])}function yg(n,t,e){let i=this.cache,s=t.length,r=_r(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Qc,r[a])}function Ig(n,t,e){let i=this.cache,s=t.length,r=_r(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||$c,r[a])}function _g(n,t,e){let i=this.cache,s=t.length,r=_r(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Kc,r[a])}function xg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return ag;case 35666:return og;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return gg;case 36294:return mg;case 36295:return Ag;case 36296:return Cg;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return yg;case 35680:case 36300:case 36308:case 36293:return Ig;case 36289:case 36303:case 36311:case 36292:return _g}}var ho=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=ig(e.type)}},uo=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=xg(e.type)}},fo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},da=/(\w+)(\])?(\[|\.)?/g;function gc(n,t){n.seq.push(t),n.map[t.id]=t}function Mg(n,t,e){let i=n.name,s=i.length;for(da.lastIndex=0;;){let r=da.exec(i),a=da.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){gc(e,c===void 0?new ho(o,n,t):new uo(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new fo(o),gc(e,u)),e=u}}}var Ri=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function mc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bg=37297,Sg=0;function wg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var Ac=new Lt;function Eg(n){Ht._getMatrix(Ac,Ht.workingColorSpace,n);let t=`mat3( ${Ac.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(n)){case Ir:return[t,"LinearTransferOETF"];case Qt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function Cc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+wg(n.getShaderSource(t),a)}else return s}function Tg(n,t){let e=Eg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Rg(n,t){let e;switch(t){case tu:e="Linear";break;case eu:e="Reinhard";break;case nu:e="Cineon";break;case iu:e="ACESFilmic";break;case ru:e="AgX";break;case au:e="Neutral";break;case su:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ks=new P;function Vg(){Ht.getLuminanceCoefficients(ks);let n=ks.x.toFixed(4),t=ks.y.toFixed(4),e=ks.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function Pg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Lg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function es(n){return n!==""}function vc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function po(n){return n.replace(Ug,Ng)}var Dg=new Map;function Ng(n,t){let e=Dt[t];if(e===void 0){let i=Dg.get(t);if(i!==void 0)e=Dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return po(e)}var Fg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ic(n){return n.replace(Fg,kg)}function kg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function _c(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Og(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Vc?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ph?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Cn&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case qi:case Pi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function zg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Pi:t="ENVMAP_MODE_REFRACTION";break}return t}function Gg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case qc:t="ENVMAP_BLENDING_MULTIPLY";break;case Qh:t="ENVMAP_BLENDING_MIX";break;case $h:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Wg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Og(e),c=Bg(e),h=zg(e),u=Gg(e),d=Hg(e),p=qg(e),m=Pg(r),A=s.createProgram(),g,f,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),f.length>0&&(f+=`
`)):(g=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),f=[_c(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==On?"#define TONE_MAPPING":"",e.toneMapping!==On?Dt.tonemapping_pars_fragment:"",e.toneMapping!==On?Rg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,Tg("linearToOutputTexel",e.outputColorSpace),Vg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=po(a),a=vc(a,e),a=yc(a,e),o=po(o),o=vc(o,e),o=yc(o,e),a=Ic(a),o=Ic(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===Dl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Dl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let x=b+g+a,C=b+f+o,U=mc(s,s.VERTEX_SHADER,x),S=mc(s,s.FRAGMENT_SHADER,C);s.attachShader(A,U),s.attachShader(A,S),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function E(w){if(n.debug.checkShaderErrors){let N=s.getProgramInfoLog(A).trim(),D=s.getShaderInfoLog(U).trim(),B=s.getShaderInfoLog(S).trim(),j=!0,z=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,U,S);else{let Q=Cc(s,U,"vertex"),G=Cc(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+N+`
`+Q+`
`+G)}else N!==""?console.warn("THREE.WebGLProgram: Program Info Log:",N):(D===""||B==="")&&(z=!1);z&&(w.diagnostics={runnable:j,programLog:N,vertexShader:{log:D,prefix:g},fragmentShader:{log:B,prefix:f}})}s.deleteShader(U),s.deleteShader(S),T=new Ri(s,A),_=Lg(s,A)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let _;this.getAttributes=function(){return _===void 0&&E(this),_};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=s.getProgramParameter(A,bg)),v},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Sg++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=U,this.fragmentShader=S,this}var Xg=0,go=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new mo(t),e.set(t,i)),i}},mo=class{constructor(t){this.id=Xg++,this.code=t,this.usedTimes=0}};function jg(n,t,e,i,s,r,a){let o=new Qs,l=new go,c=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,p=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(_){return c.add(_),_===0?"uv":`uv${_}`}function g(_,v,w,N,D){let B=N.fog,j=D.geometry,z=_.isMeshStandardMaterial?N.environment:null,Q=(_.isMeshStandardMaterial?e:t).get(_.envMap||z),G=Q&&Q.mapping===yr?Q.image.height:null,$=m[_.type];_.precision!==null&&(p=s.getMaxPrecision(_.precision),p!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",p,"instead."));let ht=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,gt=ht!==void 0?ht.length:0,Vt=0;j.morphAttributes.position!==void 0&&(Vt=1),j.morphAttributes.normal!==void 0&&(Vt=2),j.morphAttributes.color!==void 0&&(Vt=3);let Yt,W,nt,vt;if($){let Kt=rn[$];Yt=Kt.vertexShader,W=Kt.fragmentShader}else Yt=_.vertexShader,W=_.fragmentShader,l.update(_),nt=l.getVertexShaderID(_),vt=l.getFragmentShaderID(_);let rt=n.getRenderTarget(),St=n.state.buffers.depth.getReversed(),Tt=D.isInstancedMesh===!0,Nt=D.isBatchedMesh===!0,oe=!!_.map,zt=!!_.matcap,de=!!Q,L=!!_.aoMap,Fe=!!_.lightMap,Ft=!!_.bumpMap,kt=!!_.normalMap,xt=!!_.displacementMap,ne=!!_.emissiveMap,_t=!!_.metalnessMap,M=!!_.roughnessMap,y=_.anisotropy>0,F=_.clearcoat>0,Y=_.dispersion>0,K=_.iridescence>0,X=_.sheen>0,yt=_.transmission>0,at=y&&!!_.anisotropyMap,ut=F&&!!_.clearcoatMap,Gt=F&&!!_.clearcoatNormalMap,tt=F&&!!_.clearcoatRoughnessMap,dt=K&&!!_.iridescenceMap,Mt=K&&!!_.iridescenceThicknessMap,wt=X&&!!_.sheenColorMap,ft=X&&!!_.sheenRoughnessMap,Ot=!!_.specularMap,Ut=!!_.specularColorMap,te=!!_.specularIntensityMap,R=yt&&!!_.transmissionMap,st=yt&&!!_.thicknessMap,H=!!_.gradientMap,Z=!!_.alphaMap,ct=_.alphaTest>0,ot=!!_.alphaHash,qt=!!_.extensions,le=On;_.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(le=n.toneMapping);let Me={shaderID:$,shaderType:_.type,shaderName:_.name,vertexShader:Yt,fragmentShader:W,defines:_.defines,customVertexShaderID:nt,customFragmentShaderID:vt,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:p,batching:Nt,batchingColor:Nt&&D._colorsTexture!==null,instancing:Tt,instancingColor:Tt&&D.instanceColor!==null,instancingMorph:Tt&&D.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:ki,alphaToCoverage:!!_.alphaToCoverage,map:oe,matcap:zt,envMap:de,envMapMode:de&&Q.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:Fe,bumpMap:Ft,normalMap:kt,displacementMap:d&&xt,emissiveMap:ne,normalMapObjectSpace:kt&&_.normalMapType===hu,normalMapTangentSpace:kt&&_.normalMapType===Hc,metalnessMap:_t,roughnessMap:M,anisotropy:y,anisotropyMap:at,clearcoat:F,clearcoatMap:ut,clearcoatNormalMap:Gt,clearcoatRoughnessMap:tt,dispersion:Y,iridescence:K,iridescenceMap:dt,iridescenceThicknessMap:Mt,sheen:X,sheenColorMap:wt,sheenRoughnessMap:ft,specularMap:Ot,specularColorMap:Ut,specularIntensityMap:te,transmission:yt,transmissionMap:R,thicknessMap:st,gradientMap:H,opaque:_.transparent===!1&&_.blending===wi&&_.alphaToCoverage===!1,alphaMap:Z,alphaTest:ct,alphaHash:ot,combine:_.combine,mapUv:oe&&A(_.map.channel),aoMapUv:L&&A(_.aoMap.channel),lightMapUv:Fe&&A(_.lightMap.channel),bumpMapUv:Ft&&A(_.bumpMap.channel),normalMapUv:kt&&A(_.normalMap.channel),displacementMapUv:xt&&A(_.displacementMap.channel),emissiveMapUv:ne&&A(_.emissiveMap.channel),metalnessMapUv:_t&&A(_.metalnessMap.channel),roughnessMapUv:M&&A(_.roughnessMap.channel),anisotropyMapUv:at&&A(_.anisotropyMap.channel),clearcoatMapUv:ut&&A(_.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&A(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&A(_.clearcoatRoughnessMap.channel),iridescenceMapUv:dt&&A(_.iridescenceMap.channel),iridescenceThicknessMapUv:Mt&&A(_.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&A(_.sheenColorMap.channel),sheenRoughnessMapUv:ft&&A(_.sheenRoughnessMap.channel),specularMapUv:Ot&&A(_.specularMap.channel),specularColorMapUv:Ut&&A(_.specularColorMap.channel),specularIntensityMapUv:te&&A(_.specularIntensityMap.channel),transmissionMapUv:R&&A(_.transmissionMap.channel),thicknessMapUv:st&&A(_.thicknessMap.channel),alphaMapUv:Z&&A(_.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(kt||y),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!j.attributes.uv&&(oe||Z),fog:!!B,useFog:_.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:_.flatShading===!0,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:St,skinning:D.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Vt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:_.dithering,shadowMapEnabled:n.shadowMap.enabled&&w.length>0,shadowMapType:n.shadowMap.type,toneMapping:le,decodeVideoTexture:oe&&_.map.isVideoTexture===!0&&Ht.getTransfer(_.map.colorSpace)===Qt,decodeVideoTextureEmissive:ne&&_.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(_.emissiveMap.colorSpace)===Qt,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===yn,flipSided:_.side===qe,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:qt&&_.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(qt&&_.extensions.multiDraw===!0||Nt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return Me.vertexUv1s=c.has(1),Me.vertexUv2s=c.has(2),Me.vertexUv3s=c.has(3),c.clear(),Me}function f(_){let v=[];if(_.shaderID?v.push(_.shaderID):(v.push(_.customVertexShaderID),v.push(_.customFragmentShaderID)),_.defines!==void 0)for(let w in _.defines)v.push(w),v.push(_.defines[w]);return _.isRawShaderMaterial===!1&&(b(v,_),x(v,_),v.push(n.outputColorSpace)),v.push(_.customProgramCacheKey),v.join()}function b(_,v){_.push(v.precision),_.push(v.outputColorSpace),_.push(v.envMapMode),_.push(v.envMapCubeUVHeight),_.push(v.mapUv),_.push(v.alphaMapUv),_.push(v.lightMapUv),_.push(v.aoMapUv),_.push(v.bumpMapUv),_.push(v.normalMapUv),_.push(v.displacementMapUv),_.push(v.emissiveMapUv),_.push(v.metalnessMapUv),_.push(v.roughnessMapUv),_.push(v.anisotropyMapUv),_.push(v.clearcoatMapUv),_.push(v.clearcoatNormalMapUv),_.push(v.clearcoatRoughnessMapUv),_.push(v.iridescenceMapUv),_.push(v.iridescenceThicknessMapUv),_.push(v.sheenColorMapUv),_.push(v.sheenRoughnessMapUv),_.push(v.specularMapUv),_.push(v.specularColorMapUv),_.push(v.specularIntensityMapUv),_.push(v.transmissionMapUv),_.push(v.thicknessMapUv),_.push(v.combine),_.push(v.fogExp2),_.push(v.sizeAttenuation),_.push(v.morphTargetsCount),_.push(v.morphAttributeCount),_.push(v.numDirLights),_.push(v.numPointLights),_.push(v.numSpotLights),_.push(v.numSpotLightMaps),_.push(v.numHemiLights),_.push(v.numRectAreaLights),_.push(v.numDirLightShadows),_.push(v.numPointLightShadows),_.push(v.numSpotLightShadows),_.push(v.numSpotLightShadowsWithMaps),_.push(v.numLightProbes),_.push(v.shadowMapType),_.push(v.toneMapping),_.push(v.numClippingPlanes),_.push(v.numClipIntersection),_.push(v.depthPacking)}function x(_,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),_.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),_.push(o.mask)}function C(_){let v=m[_.type],w;if(v){let N=rn[v];w=Du.clone(N.uniforms)}else w=_.uniforms;return w}function U(_,v){let w;for(let N=0,D=h.length;N<D;N++){let B=h[N];if(B.cacheKey===v){w=B,++w.usedTimes;break}}return w===void 0&&(w=new Wg(n,v,_,r),h.push(w)),w}function S(_){if(--_.usedTimes===0){let v=h.indexOf(_);h[v]=h[h.length-1],h.pop(),_.destroy()}}function E(_){l.remove(_)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:C,acquireProgram:U,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function Yg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,l){n.get(a)[o]=l}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Zg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function xc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Mc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,m,A,g){let f=n[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:A,group:g},n[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=A,f.group=g),t++,f}function o(u,d,p,m,A,g){let f=a(u,d,p,m,A,g);p.transmission>0?i.push(f):p.transparent===!0?s.push(f):e.push(f)}function l(u,d,p,m,A,g){let f=a(u,d,p,m,A,g);p.transmission>0?i.unshift(f):p.transparent===!0?s.unshift(f):e.unshift(f)}function c(u,d){e.length>1&&e.sort(u||Zg),i.length>1&&i.sort(d||xc),s.length>1&&s.sort(d||xc)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Jg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Mc,n.set(i,[a])):s>=r.length?(a=new Mc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Kg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new P,color:new Bt};break;case"SpotLight":e={position:new P,direction:new P,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new P,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new P,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new P,halfWidth:new P,halfHeight:new P};break}return n[t.id]=e,e}}}function Qg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new pt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var $g=0;function tm(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function em(n){let t=new Kg,e=Qg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new P);let s=new P,r=new ue,a=new ue;function o(c){let h=0,u=0,d=0;for(let _=0;_<9;_++)i.probe[_].set(0,0,0);let p=0,m=0,A=0,g=0,f=0,b=0,x=0,C=0,U=0,S=0,E=0;c.sort(tm);for(let _=0,v=c.length;_<v;_++){let w=c[_],N=w.color,D=w.intensity,B=w.distance,j=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=N.r*D,u+=N.g*D,d+=N.b*D;else if(w.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(w.sh.coefficients[z],D);E++}else if(w.isDirectionalLight){let z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let Q=w.shadow,G=e.get(w);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.directionalShadow[p]=G,i.directionalShadowMap[p]=j,i.directionalShadowMatrix[p]=w.shadow.matrix,b++}i.directional[p]=z,p++}else if(w.isSpotLight){let z=t.get(w);z.position.setFromMatrixPosition(w.matrixWorld),z.color.copy(N).multiplyScalar(D),z.distance=B,z.coneCos=Math.cos(w.angle),z.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),z.decay=w.decay,i.spot[A]=z;let Q=w.shadow;if(w.map&&(i.spotLightMap[U]=w.map,U++,Q.updateMatrices(w),w.castShadow&&S++),i.spotLightMatrix[A]=Q.matrix,w.castShadow){let G=e.get(w);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,i.spotShadow[A]=G,i.spotShadowMap[A]=j,C++}A++}else if(w.isRectAreaLight){let z=t.get(w);z.color.copy(N).multiplyScalar(D),z.halfWidth.set(w.width*.5,0,0),z.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=z,g++}else if(w.isPointLight){let z=t.get(w);if(z.color.copy(w.color).multiplyScalar(w.intensity),z.distance=w.distance,z.decay=w.decay,w.castShadow){let Q=w.shadow,G=e.get(w);G.shadowIntensity=Q.intensity,G.shadowBias=Q.bias,G.shadowNormalBias=Q.normalBias,G.shadowRadius=Q.radius,G.shadowMapSize=Q.mapSize,G.shadowCameraNear=Q.camera.near,G.shadowCameraFar=Q.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=j,i.pointShadowMatrix[m]=w.shadow.matrix,x++}i.point[m]=z,m++}else if(w.isHemisphereLight){let z=t.get(w);z.skyColor.copy(w.color).multiplyScalar(D),z.groundColor.copy(w.groundColor).multiplyScalar(D),i.hemi[f]=z,f++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=it.LTC_FLOAT_1,i.rectAreaLTC2=it.LTC_FLOAT_2):(i.rectAreaLTC1=it.LTC_HALF_1,i.rectAreaLTC2=it.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let T=i.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==A||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==b||T.numPointShadows!==x||T.numSpotShadows!==C||T.numSpotMaps!==U||T.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=A,i.rectArea.length=g,i.point.length=m,i.hemi.length=f,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=C,i.spotShadowMap.length=C,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=C+U-S,i.spotLightMap.length=U,i.numSpotLightShadowsWithMaps=S,i.numLightProbes=E,T.directionalLength=p,T.pointLength=m,T.spotLength=A,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=b,T.numPointShadows=x,T.numSpotShadows=C,T.numSpotMaps=U,T.numLightProbes=E,i.version=$g++)}function l(c,h){let u=0,d=0,p=0,m=0,A=0,g=h.matrixWorldInverse;for(let f=0,b=c.length;f<b;f++){let x=c[f];if(x.isDirectionalLight){let C=i.directional[u];C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),u++}else if(x.isSpotLight){let C=i.spot[p];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),C.direction.setFromMatrixPosition(x.matrixWorld),s.setFromMatrixPosition(x.target.matrixWorld),C.direction.sub(s),C.direction.transformDirection(g),p++}else if(x.isRectAreaLight){let C=i.rectArea[m];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),a.identity(),r.copy(x.matrixWorld),r.premultiply(g),a.extractRotation(r),C.halfWidth.set(x.width*.5,0,0),C.halfHeight.set(0,x.height*.5,0),C.halfWidth.applyMatrix4(a),C.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){let C=i.point[d];C.position.setFromMatrixPosition(x.matrixWorld),C.position.applyMatrix4(g),d++}else if(x.isHemisphereLight){let C=i.hemi[A];C.direction.setFromMatrixPosition(x.matrixWorld),C.direction.transformDirection(g),A++}}}return{setup:o,setupView:l,state:i}}function bc(n){let t=new em(n),e=[],i=[];function s(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function nm(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new bc(n),t.set(s,[o])):r>=a.length?(o=new bc(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var Ao=class extends ri{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=lu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Co=class extends ri{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},im=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,sm=`uniform sampler2D shadow_pass;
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
}`;function rm(n,t,e){let i=new ls,s=new pt,r=new pt,a=new he,o=new Ao({depthPacking:cu}),l=new Co,c={},h=e.maxTextureSize,u={[Bn]:qe,[qe]:Bn,[yn]:yn},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new pt},radius:{value:4}},vertexShader:im,fragmentShader:sm}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new en;m.setAttribute("position",new Ge(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ae(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Vc;let f=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let _=n.getRenderTarget(),v=n.getActiveCubeFace(),w=n.getActiveMipmapLevel(),N=n.state;N.setBlending(kn),N.buffers.color.setClear(1,1,1,1),N.buffers.depth.setTest(!0),N.setScissorTest(!1);let D=f!==Cn&&this.type===Cn,B=f===Cn&&this.type!==Cn;for(let j=0,z=S.length;j<z;j++){let Q=S[j],G=Q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let $=G.getFrameExtents();if(s.multiply($),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/$.x),s.x=r.x*$.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/$.y),s.y=r.y*$.y,G.mapSize.y=r.y)),G.map===null||D===!0||B===!0){let gt=this.type!==Cn?{minFilter:tn,magFilter:tn}:{};G.map!==null&&G.map.dispose(),G.map=new bn(s.x,s.y,gt),G.map.texture.name=Q.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let ht=G.getViewportCount();for(let gt=0;gt<ht;gt++){let Vt=G.getViewport(gt);a.set(r.x*Vt.x,r.y*Vt.y,r.x*Vt.z,r.y*Vt.w),N.viewport(a),G.updateMatrices(Q,gt),i=G.getFrustum(),C(E,T,G.camera,Q,this.type)}G.isPointLightShadow!==!0&&this.type===Cn&&b(G,T),G.needsUpdate=!1}f=this.type,g.needsUpdate=!1,n.setRenderTarget(_,v,w)};function b(S,E){let T=t.update(A);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new bn(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,n.setRenderTarget(S.mapPass),n.clear(),n.renderBufferDirect(E,null,T,d,A,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,n.setRenderTarget(S.map),n.clear(),n.renderBufferDirect(E,null,T,p,A,null)}function x(S,E,T,_){let v=null,w=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(w!==void 0)v=w;else if(v=T.isPointLight===!0?l:o,n.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let N=v.uuid,D=E.uuid,B=c[N];B===void 0&&(B={},c[N]=B);let j=B[D];j===void 0&&(j=v.clone(),B[D]=j,E.addEventListener("dispose",U)),v=j}if(v.visible=E.visible,v.wireframe=E.wireframe,_===Cn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:u[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,T.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let N=n.properties.get(v);N.light=T}return v}function C(S,E,T,_,v){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&v===Cn)&&(!S.frustumCulled||i.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let D=t.update(S),B=S.material;if(Array.isArray(B)){let j=D.groups;for(let z=0,Q=j.length;z<Q;z++){let G=j[z],$=B[G.materialIndex];if($&&$.visible){let ht=x(S,$,_,v);S.onBeforeShadow(n,S,E,T,D,ht,G),n.renderBufferDirect(T,null,D,ht,S,G),S.onAfterShadow(n,S,E,T,D,ht,G)}}}else if(B.visible){let j=x(S,B,_,v);S.onBeforeShadow(n,S,E,T,D,j,null),n.renderBufferDirect(T,null,D,j,S,null),S.onAfterShadow(n,S,E,T,D,j,null)}}let N=S.children;for(let D=0,B=N.length;D<B;D++)C(N[D],E,T,_,v)}function U(S){S.target.removeEventListener("dispose",U);for(let T in c){let _=c[T],v=S.target.uuid;v in _&&(_[v].dispose(),delete _[v])}}}var am={[va]:ya,[Ia]:Ma,[_a]:ba,[Vi]:xa,[ya]:va,[Ma]:Ia,[ba]:_a,[xa]:Vi};function om(n,t){function e(){let R=!1,st=new he,H=null,Z=new he(0,0,0,0);return{setMask:function(ct){H!==ct&&!R&&(n.colorMask(ct,ct,ct,ct),H=ct)},setLocked:function(ct){R=ct},setClear:function(ct,ot,qt,le,Me){Me===!0&&(ct*=le,ot*=le,qt*=le),st.set(ct,ot,qt,le),Z.equals(st)===!1&&(n.clearColor(ct,ot,qt,le),Z.copy(st))},reset:function(){R=!1,H=null,Z.set(-1,0,0,0)}}}function i(){let R=!1,st=!1,H=null,Z=null,ct=null;return{setReversed:function(ot){if(st!==ot){let qt=t.get("EXT_clip_control");st?qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.ZERO_TO_ONE_EXT):qt.clipControlEXT(qt.LOWER_LEFT_EXT,qt.NEGATIVE_ONE_TO_ONE_EXT);let le=ct;ct=null,this.setClear(le)}st=ot},getReversed:function(){return st},setTest:function(ot){ot?rt(n.DEPTH_TEST):St(n.DEPTH_TEST)},setMask:function(ot){H!==ot&&!R&&(n.depthMask(ot),H=ot)},setFunc:function(ot){if(st&&(ot=am[ot]),Z!==ot){switch(ot){case va:n.depthFunc(n.NEVER);break;case ya:n.depthFunc(n.ALWAYS);break;case Ia:n.depthFunc(n.LESS);break;case Vi:n.depthFunc(n.LEQUAL);break;case _a:n.depthFunc(n.EQUAL);break;case xa:n.depthFunc(n.GEQUAL);break;case Ma:n.depthFunc(n.GREATER);break;case ba:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Z=ot}},setLocked:function(ot){R=ot},setClear:function(ot){ct!==ot&&(st&&(ot=1-ot),n.clearDepth(ot),ct=ot)},reset:function(){R=!1,H=null,Z=null,ct=null,st=!1}}}function s(){let R=!1,st=null,H=null,Z=null,ct=null,ot=null,qt=null,le=null,Me=null;return{setTest:function(Kt){R||(Kt?rt(n.STENCIL_TEST):St(n.STENCIL_TEST))},setMask:function(Kt){st!==Kt&&!R&&(n.stencilMask(Kt),st=Kt)},setFunc:function(Kt,je,hn){(H!==Kt||Z!==je||ct!==hn)&&(n.stencilFunc(Kt,je,hn),H=Kt,Z=je,ct=hn)},setOp:function(Kt,je,hn){(ot!==Kt||qt!==je||le!==hn)&&(n.stencilOp(Kt,je,hn),ot=Kt,qt=je,le=hn)},setLocked:function(Kt){R=Kt},setClear:function(Kt){Me!==Kt&&(n.clearStencil(Kt),Me=Kt)},reset:function(){R=!1,st=null,H=null,Z=null,ct=null,ot=null,qt=null,le=null,Me=null}}}let r=new e,a=new i,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,b=null,x=null,C=null,U=null,S=null,E=new Bt(0,0,0),T=0,_=!1,v=null,w=null,N=null,D=null,B=null,j=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,Q=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(G)[1]),z=Q>=1):G.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),z=Q>=2);let $=null,ht={},gt=n.getParameter(n.SCISSOR_BOX),Vt=n.getParameter(n.VIEWPORT),Yt=new he().fromArray(gt),W=new he().fromArray(Vt);function nt(R,st,H,Z){let ct=new Uint8Array(4),ot=n.createTexture();n.bindTexture(R,ot),n.texParameteri(R,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(R,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let qt=0;qt<H;qt++)R===n.TEXTURE_3D||R===n.TEXTURE_2D_ARRAY?n.texImage3D(st,0,n.RGBA,1,1,Z,0,n.RGBA,n.UNSIGNED_BYTE,ct):n.texImage2D(st+qt,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ct);return ot}let vt={};vt[n.TEXTURE_2D]=nt(n.TEXTURE_2D,n.TEXTURE_2D,1),vt[n.TEXTURE_CUBE_MAP]=nt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),vt[n.TEXTURE_2D_ARRAY]=nt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),vt[n.TEXTURE_3D]=nt(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Vi),Ft(!1),kt(wl),rt(n.CULL_FACE),L(kn);function rt(R){h[R]!==!0&&(n.enable(R),h[R]=!0)}function St(R){h[R]!==!1&&(n.disable(R),h[R]=!1)}function Tt(R,st){return u[R]!==st?(n.bindFramebuffer(R,st),u[R]=st,R===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=st),R===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=st),!0):!1}function Nt(R,st){let H=p,Z=!1;if(R){H=d.get(st),H===void 0&&(H=[],d.set(st,H));let ct=R.textures;if(H.length!==ct.length||H[0]!==n.COLOR_ATTACHMENT0){for(let ot=0,qt=ct.length;ot<qt;ot++)H[ot]=n.COLOR_ATTACHMENT0+ot;H.length=ct.length,Z=!0}}else H[0]!==n.BACK&&(H[0]=n.BACK,Z=!0);Z&&n.drawBuffers(H)}function oe(R){return m!==R?(n.useProgram(R),m=R,!0):!1}let zt={[Qn]:n.FUNC_ADD,[Uh]:n.FUNC_SUBTRACT,[Dh]:n.FUNC_REVERSE_SUBTRACT};zt[Nh]=n.MIN,zt[Fh]=n.MAX;let de={[kh]:n.ZERO,[Oh]:n.ONE,[Bh]:n.SRC_COLOR,[Aa]:n.SRC_ALPHA,[jh]:n.SRC_ALPHA_SATURATE,[Wh]:n.DST_COLOR,[Gh]:n.DST_ALPHA,[zh]:n.ONE_MINUS_SRC_COLOR,[Ca]:n.ONE_MINUS_SRC_ALPHA,[Xh]:n.ONE_MINUS_DST_COLOR,[Hh]:n.ONE_MINUS_DST_ALPHA,[Yh]:n.CONSTANT_COLOR,[Zh]:n.ONE_MINUS_CONSTANT_COLOR,[Jh]:n.CONSTANT_ALPHA,[Kh]:n.ONE_MINUS_CONSTANT_ALPHA};function L(R,st,H,Z,ct,ot,qt,le,Me,Kt){if(R===kn){A===!0&&(St(n.BLEND),A=!1);return}if(A===!1&&(rt(n.BLEND),A=!0),R!==Lh){if(R!==g||Kt!==_){if((f!==Qn||C!==Qn)&&(n.blendEquation(n.FUNC_ADD),f=Qn,C=Qn),Kt)switch(R){case wi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.ONE,n.ONE);break;case Tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}else switch(R){case wi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case El:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Tl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Rl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",R);break}b=null,x=null,U=null,S=null,E.set(0,0,0),T=0,g=R,_=Kt}return}ct=ct||st,ot=ot||H,qt=qt||Z,(st!==f||ct!==C)&&(n.blendEquationSeparate(zt[st],zt[ct]),f=st,C=ct),(H!==b||Z!==x||ot!==U||qt!==S)&&(n.blendFuncSeparate(de[H],de[Z],de[ot],de[qt]),b=H,x=Z,U=ot,S=qt),(le.equals(E)===!1||Me!==T)&&(n.blendColor(le.r,le.g,le.b,Me),E.copy(le),T=Me),g=R,_=!1}function Fe(R,st){R.side===yn?St(n.CULL_FACE):rt(n.CULL_FACE);let H=R.side===qe;st&&(H=!H),Ft(H),R.blending===wi&&R.transparent===!1?L(kn):L(R.blending,R.blendEquation,R.blendSrc,R.blendDst,R.blendEquationAlpha,R.blendSrcAlpha,R.blendDstAlpha,R.blendColor,R.blendAlpha,R.premultipliedAlpha),a.setFunc(R.depthFunc),a.setTest(R.depthTest),a.setMask(R.depthWrite),r.setMask(R.colorWrite);let Z=R.stencilWrite;o.setTest(Z),Z&&(o.setMask(R.stencilWriteMask),o.setFunc(R.stencilFunc,R.stencilRef,R.stencilFuncMask),o.setOp(R.stencilFail,R.stencilZFail,R.stencilZPass)),ne(R.polygonOffset,R.polygonOffsetFactor,R.polygonOffsetUnits),R.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):St(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ft(R){v!==R&&(R?n.frontFace(n.CW):n.frontFace(n.CCW),v=R)}function kt(R){R!==Vh?(rt(n.CULL_FACE),R!==w&&(R===wl?n.cullFace(n.BACK):R===qh?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):St(n.CULL_FACE),w=R}function xt(R){R!==N&&(z&&n.lineWidth(R),N=R)}function ne(R,st,H){R?(rt(n.POLYGON_OFFSET_FILL),(D!==st||B!==H)&&(n.polygonOffset(st,H),D=st,B=H)):St(n.POLYGON_OFFSET_FILL)}function _t(R){R?rt(n.SCISSOR_TEST):St(n.SCISSOR_TEST)}function M(R){R===void 0&&(R=n.TEXTURE0+j-1),$!==R&&(n.activeTexture(R),$=R)}function y(R,st,H){H===void 0&&($===null?H=n.TEXTURE0+j-1:H=$);let Z=ht[H];Z===void 0&&(Z={type:void 0,texture:void 0},ht[H]=Z),(Z.type!==R||Z.texture!==st)&&($!==H&&(n.activeTexture(H),$=H),n.bindTexture(R,st||vt[R]),Z.type=R,Z.texture=st)}function F(){let R=ht[$];R!==void 0&&R.type!==void 0&&(n.bindTexture(R.type,null),R.type=void 0,R.texture=void 0)}function Y(){try{n.compressedTexImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function K(){try{n.compressedTexImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function X(){try{n.texSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function yt(){try{n.texSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function at(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function ut(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Gt(){try{n.texStorage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function dt(){try{n.texImage2D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function Mt(){try{n.texImage3D.apply(n,arguments)}catch(R){console.error("THREE.WebGLState:",R)}}function wt(R){Yt.equals(R)===!1&&(n.scissor(R.x,R.y,R.z,R.w),Yt.copy(R))}function ft(R){W.equals(R)===!1&&(n.viewport(R.x,R.y,R.z,R.w),W.copy(R))}function Ot(R,st){let H=c.get(st);H===void 0&&(H=new WeakMap,c.set(st,H));let Z=H.get(R);Z===void 0&&(Z=n.getUniformBlockIndex(st,R.name),H.set(R,Z))}function Ut(R,st){let Z=c.get(st).get(R);l.get(st)!==Z&&(n.uniformBlockBinding(st,Z,R.__bindingPointIndex),l.set(st,Z))}function te(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},$=null,ht={},u={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,b=null,x=null,C=null,U=null,S=null,E=new Bt(0,0,0),T=0,_=!1,v=null,w=null,N=null,D=null,B=null,Yt.set(0,0,n.canvas.width,n.canvas.height),W.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:St,bindFramebuffer:Tt,drawBuffers:Nt,useProgram:oe,setBlending:L,setMaterial:Fe,setFlipSided:Ft,setCullFace:kt,setLineWidth:xt,setPolygonOffset:ne,setScissorTest:_t,activeTexture:M,bindTexture:y,unbindTexture:F,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:dt,texImage3D:Mt,updateUBOMapping:Ot,uniformBlockBinding:Ut,texStorage2D:Gt,texStorage3D:tt,texSubImage2D:X,texSubImage3D:yt,compressedTexSubImage2D:at,compressedTexSubImage3D:ut,scissor:wt,viewport:ft,reset:te}}function Sc(n,t,e,i){let s=lm(i);switch(e){case Nc:return n*t;case kc:return n*t;case Oc:return n*t*2;case Bc:return n*t/s.components*s.byteLength;case Xo:return n*t/s.components*s.byteLength;case zc:return n*t*2/s.components*s.byteLength;case jo:return n*t*2/s.components*s.byteLength;case Fc:return n*t*3/s.components*s.byteLength;case $e:return n*t*4/s.components*s.byteLength;case Yo:return n*t*4/s.components*s.byteLength;case zs:case Gs:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Hs:case Ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Va:case Pa:return Math.max(n,16)*Math.max(t,8)/4;case Ra:case qa:return Math.max(n,8)*Math.max(t,8)/2;case La:case Ua:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Da:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Na:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Fa:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case ka:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case Oa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Ba:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case za:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ga:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Ha:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Wa:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Xa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case ja:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ya:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case Za:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case Ja:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Xs:case Ka:case Qa:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Gc:case $a:return Math.ceil(n/4)*Math.ceil(t/4)*8;case to:case eo:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function lm(n){switch(n){case Mn:case Lc:return{byteLength:1,components:1};case rs:case Uc:case us:return{byteLength:2,components:1};case Ho:case Wo:return{byteLength:2,components:4};case ii:case Go:case In:return{byteLength:4,components:1};case Dc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function cm(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new pt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(M,y){return p?new OffscreenCanvas(M,y):Zs("canvas")}function A(M,y,F){let Y=1,K=_t(M);if((K.width>F||K.height>F)&&(Y=F/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&M instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&M instanceof ImageBitmap||typeof VideoFrame!="undefined"&&M instanceof VideoFrame){let X=Math.floor(Y*K.width),yt=Math.floor(Y*K.height);u===void 0&&(u=m(X,yt));let at=y?m(X,yt):u;return at.width=X,at.height=yt,at.getContext("2d").drawImage(M,0,0,X,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+X+"x"+yt+")."),at}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),M;return M}function g(M){return M.generateMipmaps}function f(M){n.generateMipmap(M)}function b(M){return M.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:M.isWebGL3DRenderTarget?n.TEXTURE_3D:M.isWebGLArrayRenderTarget||M.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(M,y,F,Y,K=!1){if(M!==null){if(n[M]!==void 0)return n[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let X=y;if(y===n.RED&&(F===n.FLOAT&&(X=n.R32F),F===n.HALF_FLOAT&&(X=n.R16F),F===n.UNSIGNED_BYTE&&(X=n.R8)),y===n.RED_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.R8UI),F===n.UNSIGNED_SHORT&&(X=n.R16UI),F===n.UNSIGNED_INT&&(X=n.R32UI),F===n.BYTE&&(X=n.R8I),F===n.SHORT&&(X=n.R16I),F===n.INT&&(X=n.R32I)),y===n.RG&&(F===n.FLOAT&&(X=n.RG32F),F===n.HALF_FLOAT&&(X=n.RG16F),F===n.UNSIGNED_BYTE&&(X=n.RG8)),y===n.RG_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RG8UI),F===n.UNSIGNED_SHORT&&(X=n.RG16UI),F===n.UNSIGNED_INT&&(X=n.RG32UI),F===n.BYTE&&(X=n.RG8I),F===n.SHORT&&(X=n.RG16I),F===n.INT&&(X=n.RG32I)),y===n.RGB_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGB8UI),F===n.UNSIGNED_SHORT&&(X=n.RGB16UI),F===n.UNSIGNED_INT&&(X=n.RGB32UI),F===n.BYTE&&(X=n.RGB8I),F===n.SHORT&&(X=n.RGB16I),F===n.INT&&(X=n.RGB32I)),y===n.RGBA_INTEGER&&(F===n.UNSIGNED_BYTE&&(X=n.RGBA8UI),F===n.UNSIGNED_SHORT&&(X=n.RGBA16UI),F===n.UNSIGNED_INT&&(X=n.RGBA32UI),F===n.BYTE&&(X=n.RGBA8I),F===n.SHORT&&(X=n.RGBA16I),F===n.INT&&(X=n.RGBA32I)),y===n.RGB&&F===n.UNSIGNED_INT_5_9_9_9_REV&&(X=n.RGB9_E5),y===n.RGBA){let yt=K?Ir:Ht.getTransfer(Y);F===n.FLOAT&&(X=n.RGBA32F),F===n.HALF_FLOAT&&(X=n.RGBA16F),F===n.UNSIGNED_BYTE&&(X=yt===Qt?n.SRGB8_ALPHA8:n.RGBA8),F===n.UNSIGNED_SHORT_4_4_4_4&&(X=n.RGBA4),F===n.UNSIGNED_SHORT_5_5_5_1&&(X=n.RGB5_A1)}return(X===n.R16F||X===n.R32F||X===n.RG16F||X===n.RG32F||X===n.RGBA16F||X===n.RGBA32F)&&t.get("EXT_color_buffer_float"),X}function C(M,y){let F;return M?y===null||y===ii||y===Li?F=n.DEPTH24_STENCIL8:y===In?F=n.DEPTH32F_STENCIL8:y===rs&&(F=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ii||y===Li?F=n.DEPTH_COMPONENT24:y===In?F=n.DEPTH_COMPONENT32F:y===rs&&(F=n.DEPTH_COMPONENT16),F}function U(M,y){return g(M)===!0||M.isFramebufferTexture&&M.minFilter!==tn&&M.minFilter!==an?Math.log2(Math.max(y.width,y.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?y.mipmaps.length:1}function S(M){let y=M.target;y.removeEventListener("dispose",S),T(y),y.isVideoTexture&&h.delete(y)}function E(M){let y=M.target;y.removeEventListener("dispose",E),v(y)}function T(M){let y=i.get(M);if(y.__webglInit===void 0)return;let F=M.source,Y=d.get(F);if(Y){let K=Y[y.__cacheKey];K.usedTimes--,K.usedTimes===0&&_(M),Object.keys(Y).length===0&&d.delete(F)}i.remove(M)}function _(M){let y=i.get(M);n.deleteTexture(y.__webglTexture);let F=M.source,Y=d.get(F);delete Y[y.__cacheKey],a.memory.textures--}function v(M){let y=i.get(M);if(M.depthTexture&&(M.depthTexture.dispose(),i.remove(M.depthTexture)),M.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let K=0;K<y.__webglFramebuffer[Y].length;K++)n.deleteFramebuffer(y.__webglFramebuffer[Y][K]);else n.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)n.deleteFramebuffer(y.__webglFramebuffer[Y]);else n.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&n.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&n.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&n.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&n.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let F=M.textures;for(let Y=0,K=F.length;Y<K;Y++){let X=i.get(F[Y]);X.__webglTexture&&(n.deleteTexture(X.__webglTexture),a.memory.textures--),i.remove(F[Y])}i.remove(M)}let w=0;function N(){w=0}function D(){let M=w;return M>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+s.maxTextures),w+=1,M}function B(M){let y=[];return y.push(M.wrapS),y.push(M.wrapT),y.push(M.wrapR||0),y.push(M.magFilter),y.push(M.minFilter),y.push(M.anisotropy),y.push(M.internalFormat),y.push(M.format),y.push(M.type),y.push(M.generateMipmaps),y.push(M.premultiplyAlpha),y.push(M.flipY),y.push(M.unpackAlignment),y.push(M.colorSpace),y.join()}function j(M,y){let F=i.get(M);if(M.isVideoTexture&&xt(M),M.isRenderTargetTexture===!1&&M.version>0&&F.__version!==M.version){let Y=M.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(F,M,y);return}}e.bindTexture(n.TEXTURE_2D,F.__webglTexture,n.TEXTURE0+y)}function z(M,y){let F=i.get(M);if(M.version>0&&F.__version!==M.version){W(F,M,y);return}e.bindTexture(n.TEXTURE_2D_ARRAY,F.__webglTexture,n.TEXTURE0+y)}function Q(M,y){let F=i.get(M);if(M.version>0&&F.__version!==M.version){W(F,M,y);return}e.bindTexture(n.TEXTURE_3D,F.__webglTexture,n.TEXTURE0+y)}function G(M,y){let F=i.get(M);if(M.version>0&&F.__version!==M.version){nt(F,M,y);return}e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+y)}let $={[Ea]:n.REPEAT,[ei]:n.CLAMP_TO_EDGE,[Ta]:n.MIRRORED_REPEAT},ht={[tn]:n.NEAREST,[ou]:n.NEAREST_MIPMAP_NEAREST,[vs]:n.NEAREST_MIPMAP_LINEAR,[an]:n.LINEAR,[Nr]:n.LINEAR_MIPMAP_NEAREST,[ni]:n.LINEAR_MIPMAP_LINEAR},gt={[uu]:n.NEVER,[Au]:n.ALWAYS,[du]:n.LESS,[Wc]:n.LEQUAL,[fu]:n.EQUAL,[mu]:n.GEQUAL,[pu]:n.GREATER,[gu]:n.NOTEQUAL};function Vt(M,y){if(y.type===In&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===an||y.magFilter===Nr||y.magFilter===vs||y.magFilter===ni||y.minFilter===an||y.minFilter===Nr||y.minFilter===vs||y.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(M,n.TEXTURE_WRAP_S,$[y.wrapS]),n.texParameteri(M,n.TEXTURE_WRAP_T,$[y.wrapT]),(M===n.TEXTURE_3D||M===n.TEXTURE_2D_ARRAY)&&n.texParameteri(M,n.TEXTURE_WRAP_R,$[y.wrapR]),n.texParameteri(M,n.TEXTURE_MAG_FILTER,ht[y.magFilter]),n.texParameteri(M,n.TEXTURE_MIN_FILTER,ht[y.minFilter]),y.compareFunction&&(n.texParameteri(M,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(M,n.TEXTURE_COMPARE_FUNC,gt[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===tn||y.minFilter!==vs&&y.minFilter!==ni||y.type===In&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||i.get(y).__currentAnisotropy){let F=t.get("EXT_texture_filter_anisotropic");n.texParameterf(M,F.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,s.getMaxAnisotropy())),i.get(y).__currentAnisotropy=y.anisotropy}}}function Yt(M,y){let F=!1;M.__webglInit===void 0&&(M.__webglInit=!0,y.addEventListener("dispose",S));let Y=y.source,K=d.get(Y);K===void 0&&(K={},d.set(Y,K));let X=B(y);if(X!==M.__cacheKey){K[X]===void 0&&(K[X]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,F=!0),K[X].usedTimes++;let yt=K[M.__cacheKey];yt!==void 0&&(K[M.__cacheKey].usedTimes--,yt.usedTimes===0&&_(y)),M.__cacheKey=X,M.__webglTexture=K[X].texture}return F}function W(M,y,F){let Y=n.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=n.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=n.TEXTURE_3D);let K=Yt(M,y),X=y.source;e.bindTexture(Y,M.__webglTexture,n.TEXTURE0+F);let yt=i.get(X);if(X.version!==yt.__version||K===!0){e.activeTexture(n.TEXTURE0+F);let at=Ht.getPrimaries(Ht.workingColorSpace),ut=y.colorSpace===Fn?null:Ht.getPrimaries(y.colorSpace),Gt=y.colorSpace===Fn||at===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let tt=A(y.image,!1,s.maxTextureSize);tt=ne(y,tt);let dt=r.convert(y.format,y.colorSpace),Mt=r.convert(y.type),wt=x(y.internalFormat,dt,Mt,y.colorSpace,y.isVideoTexture);Vt(Y,y);let ft,Ot=y.mipmaps,Ut=y.isVideoTexture!==!0,te=yt.__version===void 0||K===!0,R=X.dataReady,st=U(y,tt);if(y.isDepthTexture)wt=C(y.format===Ui,y.type),te&&(Ut?e.texStorage2D(n.TEXTURE_2D,1,wt,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,wt,tt.width,tt.height,0,dt,Mt,null));else if(y.isDataTexture)if(Ot.length>0){Ut&&te&&e.texStorage2D(n.TEXTURE_2D,st,wt,Ot[0].width,Ot[0].height);for(let H=0,Z=Ot.length;H<Z;H++)ft=Ot[H],Ut?R&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,Mt,ft.data):e.texImage2D(n.TEXTURE_2D,H,wt,ft.width,ft.height,0,dt,Mt,ft.data);y.generateMipmaps=!1}else Ut?(te&&e.texStorage2D(n.TEXTURE_2D,st,wt,tt.width,tt.height),R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt.width,tt.height,dt,Mt,tt.data)):e.texImage2D(n.TEXTURE_2D,0,wt,tt.width,tt.height,0,dt,Mt,tt.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Ut&&te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,st,wt,Ot[0].width,Ot[0].height,tt.depth);for(let H=0,Z=Ot.length;H<Z;H++)if(ft=Ot[H],y.format!==$e)if(dt!==null)if(Ut){if(R)if(y.layerUpdates.size>0){let ct=Sc(ft.width,ft.height,y.format,y.type);for(let ot of y.layerUpdates){let qt=ft.data.subarray(ot*ct/ft.data.BYTES_PER_ELEMENT,(ot+1)*ct/ft.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,ot,ft.width,ft.height,1,dt,qt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,tt.depth,dt,ft.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,H,wt,ft.width,ft.height,tt.depth,0,ft.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?R&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,H,0,0,0,ft.width,ft.height,tt.depth,dt,Mt,ft.data):e.texImage3D(n.TEXTURE_2D_ARRAY,H,wt,ft.width,ft.height,tt.depth,0,dt,Mt,ft.data)}else{Ut&&te&&e.texStorage2D(n.TEXTURE_2D,st,wt,Ot[0].width,Ot[0].height);for(let H=0,Z=Ot.length;H<Z;H++)ft=Ot[H],y.format!==$e?dt!==null?Ut?R&&e.compressedTexSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,ft.data):e.compressedTexImage2D(n.TEXTURE_2D,H,wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?R&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,ft.width,ft.height,dt,Mt,ft.data):e.texImage2D(n.TEXTURE_2D,H,wt,ft.width,ft.height,0,dt,Mt,ft.data)}else if(y.isDataArrayTexture)if(Ut){if(te&&e.texStorage3D(n.TEXTURE_2D_ARRAY,st,wt,tt.width,tt.height,tt.depth),R)if(y.layerUpdates.size>0){let H=Sc(tt.width,tt.height,y.format,y.type);for(let Z of y.layerUpdates){let ct=tt.data.subarray(Z*H/tt.data.BYTES_PER_ELEMENT,(Z+1)*H/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,dt,Mt,ct)}y.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,dt,Mt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,tt.width,tt.height,tt.depth,0,dt,Mt,tt.data);else if(y.isData3DTexture)Ut?(te&&e.texStorage3D(n.TEXTURE_3D,st,wt,tt.width,tt.height,tt.depth),R&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,dt,Mt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,wt,tt.width,tt.height,tt.depth,0,dt,Mt,tt.data);else if(y.isFramebufferTexture){if(te)if(Ut)e.texStorage2D(n.TEXTURE_2D,st,wt,tt.width,tt.height);else{let H=tt.width,Z=tt.height;for(let ct=0;ct<st;ct++)e.texImage2D(n.TEXTURE_2D,ct,wt,H,Z,0,dt,Mt,null),H>>=1,Z>>=1}}else if(Ot.length>0){if(Ut&&te){let H=_t(Ot[0]);e.texStorage2D(n.TEXTURE_2D,st,wt,H.width,H.height)}for(let H=0,Z=Ot.length;H<Z;H++)ft=Ot[H],Ut?R&&e.texSubImage2D(n.TEXTURE_2D,H,0,0,dt,Mt,ft):e.texImage2D(n.TEXTURE_2D,H,wt,dt,Mt,ft);y.generateMipmaps=!1}else if(Ut){if(te){let H=_t(tt);e.texStorage2D(n.TEXTURE_2D,st,wt,H.width,H.height)}R&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt,Mt,tt)}else e.texImage2D(n.TEXTURE_2D,0,wt,dt,Mt,tt);g(y)&&f(Y),yt.__version=X.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function nt(M,y,F){if(y.image.length!==6)return;let Y=Yt(M,y),K=y.source;e.bindTexture(n.TEXTURE_CUBE_MAP,M.__webglTexture,n.TEXTURE0+F);let X=i.get(K);if(K.version!==X.__version||Y===!0){e.activeTexture(n.TEXTURE0+F);let yt=Ht.getPrimaries(Ht.workingColorSpace),at=y.colorSpace===Fn?null:Ht.getPrimaries(y.colorSpace),ut=y.colorSpace===Fn||yt===at?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,y.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,y.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let Gt=y.isCompressedTexture||y.image[0].isCompressedTexture,tt=y.image[0]&&y.image[0].isDataTexture,dt=[];for(let Z=0;Z<6;Z++)!Gt&&!tt?dt[Z]=A(y.image[Z],!0,s.maxCubemapSize):dt[Z]=tt?y.image[Z].image:y.image[Z],dt[Z]=ne(y,dt[Z]);let Mt=dt[0],wt=r.convert(y.format,y.colorSpace),ft=r.convert(y.type),Ot=x(y.internalFormat,wt,ft,y.colorSpace),Ut=y.isVideoTexture!==!0,te=X.__version===void 0||Y===!0,R=K.dataReady,st=U(y,Mt);Vt(n.TEXTURE_CUBE_MAP,y);let H;if(Gt){Ut&&te&&e.texStorage2D(n.TEXTURE_CUBE_MAP,st,Ot,Mt.width,Mt.height);for(let Z=0;Z<6;Z++){H=dt[Z].mipmaps;for(let ct=0;ct<H.length;ct++){let ot=H[ct];y.format!==$e?wt!==null?Ut?R&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,ot.width,ot.height,wt,ot.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ot,ot.width,ot.height,0,ot.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,0,0,ot.width,ot.height,wt,ft,ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct,Ot,ot.width,ot.height,0,wt,ft,ot.data)}}}else{if(H=y.mipmaps,Ut&&te){H.length>0&&st++;let Z=_t(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,st,Ot,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,dt[Z].width,dt[Z].height,wt,ft,dt[Z].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ot,dt[Z].width,dt[Z].height,0,wt,ft,dt[Z].data);for(let ct=0;ct<H.length;ct++){let qt=H[ct].image[Z].image;Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,qt.width,qt.height,wt,ft,qt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ot,qt.width,qt.height,0,wt,ft,qt.data)}}else{Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,wt,ft,dt[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Ot,wt,ft,dt[Z]);for(let ct=0;ct<H.length;ct++){let ot=H[ct];Ut?R&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,0,0,wt,ft,ot.image[Z]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ct+1,Ot,wt,ft,ot.image[Z])}}}g(y)&&f(n.TEXTURE_CUBE_MAP),X.__version=K.version,y.onUpdate&&y.onUpdate(y)}M.__version=y.version}function vt(M,y,F,Y,K,X){let yt=r.convert(F.format,F.colorSpace),at=r.convert(F.type),ut=x(F.internalFormat,yt,at,F.colorSpace),Gt=i.get(y),tt=i.get(F);if(tt.__renderTarget=y,!Gt.__hasExternalTextures){let dt=Math.max(1,y.width>>X),Mt=Math.max(1,y.height>>X);K===n.TEXTURE_3D||K===n.TEXTURE_2D_ARRAY?e.texImage3D(K,X,ut,dt,Mt,y.depth,0,yt,at,null):e.texImage2D(K,X,ut,dt,Mt,0,yt,at,null)}e.bindFramebuffer(n.FRAMEBUFFER,M),kt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Y,K,tt.__webglTexture,0,Ft(y)):(K===n.TEXTURE_2D||K>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Y,K,tt.__webglTexture,X),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(M,y,F){if(n.bindRenderbuffer(n.RENDERBUFFER,M),y.depthBuffer){let Y=y.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,X=C(y.stencilBuffer,K),yt=y.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,at=Ft(y);kt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,X,y.width,y.height):F?n.renderbufferStorageMultisample(n.RENDERBUFFER,at,X,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,X,y.width,y.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,yt,n.RENDERBUFFER,M)}else{let Y=y.textures;for(let K=0;K<Y.length;K++){let X=Y[K],yt=r.convert(X.format,X.colorSpace),at=r.convert(X.type),ut=x(X.internalFormat,yt,at,X.colorSpace),Gt=Ft(y);F&&kt(y)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Gt,ut,y.width,y.height):kt(y)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Gt,ut,y.width,y.height):n.renderbufferStorage(n.RENDERBUFFER,ut,y.width,y.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function St(M,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,M),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),j(y.depthTexture,0);let K=Y.__webglTexture,X=Ft(y);if(y.depthTexture.format===Ei)kt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,K,0);else if(y.depthTexture.format===Ui)kt(y)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0,X):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Tt(M){let y=i.get(M),F=M.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==M.depthTexture){let Y=M.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let K=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),y.__depthDisposeCallback=K}y.__boundDepthTexture=Y}if(M.depthTexture&&!y.__autoAllocateDepthBuffer){if(F)throw new Error("target.depthTexture not supported in Cube render targets");St(y.__webglFramebuffer,M)}else if(F){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=n.createRenderbuffer(),rt(y.__webglDepthbuffer[Y],M,!1);else{let K=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,X=y.__webglDepthbuffer[Y];n.bindRenderbuffer(n.RENDERBUFFER,X),n.framebufferRenderbuffer(n.FRAMEBUFFER,K,n.RENDERBUFFER,X)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=n.createRenderbuffer(),rt(y.__webglDepthbuffer,M,!1);else{let Y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,K=y.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,K),n.framebufferRenderbuffer(n.FRAMEBUFFER,Y,n.RENDERBUFFER,K)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Nt(M,y,F){let Y=i.get(M);y!==void 0&&vt(Y.__webglFramebuffer,M,M.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),F!==void 0&&Tt(M)}function oe(M){let y=M.texture,F=i.get(M),Y=i.get(y);M.addEventListener("dispose",E);let K=M.textures,X=M.isWebGLCubeRenderTarget===!0,yt=K.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=n.createTexture()),Y.__version=y.version,a.memory.textures++),X){F.__webglFramebuffer=[];for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer[at]=[];for(let ut=0;ut<y.mipmaps.length;ut++)F.__webglFramebuffer[at][ut]=n.createFramebuffer()}else F.__webglFramebuffer[at]=n.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){F.__webglFramebuffer=[];for(let at=0;at<y.mipmaps.length;at++)F.__webglFramebuffer[at]=n.createFramebuffer()}else F.__webglFramebuffer=n.createFramebuffer();if(yt)for(let at=0,ut=K.length;at<ut;at++){let Gt=i.get(K[at]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=n.createTexture(),a.memory.textures++)}if(M.samples>0&&kt(M)===!1){F.__webglMultisampledFramebuffer=n.createFramebuffer(),F.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,F.__webglMultisampledFramebuffer);for(let at=0;at<K.length;at++){let ut=K[at];F.__webglColorRenderbuffer[at]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,F.__webglColorRenderbuffer[at]);let Gt=r.convert(ut.format,ut.colorSpace),tt=r.convert(ut.type),dt=x(ut.internalFormat,Gt,tt,ut.colorSpace,M.isXRRenderTarget===!0),Mt=Ft(M);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,dt,M.width,M.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+at,n.RENDERBUFFER,F.__webglColorRenderbuffer[at])}n.bindRenderbuffer(n.RENDERBUFFER,null),M.depthBuffer&&(F.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(F.__webglDepthRenderbuffer,M,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(X){e.bindTexture(n.TEXTURE_CUBE_MAP,Y.__webglTexture),Vt(n.TEXTURE_CUBE_MAP,y);for(let at=0;at<6;at++)if(y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)vt(F.__webglFramebuffer[at][ut],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,ut);else vt(F.__webglFramebuffer[at],M,y,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);g(y)&&f(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let at=0,ut=K.length;at<ut;at++){let Gt=K[at],tt=i.get(Gt);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture),Vt(n.TEXTURE_2D,Gt),vt(F.__webglFramebuffer,M,Gt,n.COLOR_ATTACHMENT0+at,n.TEXTURE_2D,0),g(Gt)&&f(n.TEXTURE_2D)}e.unbindTexture()}else{let at=n.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(at=M.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(at,Y.__webglTexture),Vt(at,y),y.mipmaps&&y.mipmaps.length>0)for(let ut=0;ut<y.mipmaps.length;ut++)vt(F.__webglFramebuffer[ut],M,y,n.COLOR_ATTACHMENT0,at,ut);else vt(F.__webglFramebuffer,M,y,n.COLOR_ATTACHMENT0,at,0);g(y)&&f(at),e.unbindTexture()}M.depthBuffer&&Tt(M)}function zt(M){let y=M.textures;for(let F=0,Y=y.length;F<Y;F++){let K=y[F];if(g(K)){let X=b(M),yt=i.get(K).__webglTexture;e.bindTexture(X,yt),f(X),e.unbindTexture()}}}let de=[],L=[];function Fe(M){if(M.samples>0){if(kt(M)===!1){let y=M.textures,F=M.width,Y=M.height,K=n.COLOR_BUFFER_BIT,X=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,yt=i.get(M),at=y.length>1;if(at)for(let ut=0;ut<y.length;ut++)e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ut=0;ut<y.length;ut++){if(M.resolveDepthBuffer&&(M.depthBuffer&&(K|=n.DEPTH_BUFFER_BIT),M.stencilBuffer&&M.resolveStencilBuffer&&(K|=n.STENCIL_BUFFER_BIT)),at){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);let Gt=i.get(y[ut]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Gt,0)}n.blitFramebuffer(0,0,F,Y,0,0,F,Y,K,n.NEAREST),l===!0&&(de.length=0,L.length=0,de.push(n.COLOR_ATTACHMENT0+ut),M.depthBuffer&&M.resolveDepthBuffer===!1&&(de.push(X),L.push(X),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,L)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,de))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),at)for(let ut=0;ut<y.length;ut++){e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,yt.__webglColorRenderbuffer[ut]);let Gt=i.get(y[ut]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,yt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,Gt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(M.depthBuffer&&M.resolveDepthBuffer===!1&&l){let y=M.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[y])}}}function Ft(M){return Math.min(s.maxSamples,M.samples)}function kt(M){let y=i.get(M);return M.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function xt(M){let y=a.render.frame;h.get(M)!==y&&(h.set(M,y),M.update())}function ne(M,y){let F=M.colorSpace,Y=M.format,K=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||F!==ki&&F!==Fn&&(Ht.getTransfer(F)===Qt?(Y!==$e||K!==Mn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",F)),y}function _t(M){return typeof HTMLImageElement!="undefined"&&M instanceof HTMLImageElement?(c.width=M.naturalWidth||M.width,c.height=M.naturalHeight||M.height):typeof VideoFrame!="undefined"&&M instanceof VideoFrame?(c.width=M.displayWidth,c.height=M.displayHeight):(c.width=M.width,c.height=M.height),c}this.allocateTextureUnit=D,this.resetTextureUnits=N,this.setTexture2D=j,this.setTexture2DArray=z,this.setTexture3D=Q,this.setTextureCube=G,this.rebindTextures=Nt,this.setupRenderTarget=oe,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=Fe,this.setupDepthRenderbuffer=Tt,this.setupFrameBufferTexture=vt,this.useMultisampledRTT=kt}function hm(n,t){function e(i,s=Fn){let r,a=Ht.getTransfer(s);if(i===Mn)return n.UNSIGNED_BYTE;if(i===Ho)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Wo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===Dc)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Lc)return n.BYTE;if(i===Uc)return n.SHORT;if(i===rs)return n.UNSIGNED_SHORT;if(i===Go)return n.INT;if(i===ii)return n.UNSIGNED_INT;if(i===In)return n.FLOAT;if(i===us)return n.HALF_FLOAT;if(i===Nc)return n.ALPHA;if(i===Fc)return n.RGB;if(i===$e)return n.RGBA;if(i===kc)return n.LUMINANCE;if(i===Oc)return n.LUMINANCE_ALPHA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===Ui)return n.DEPTH_STENCIL;if(i===Bc)return n.RED;if(i===Xo)return n.RED_INTEGER;if(i===zc)return n.RG;if(i===jo)return n.RG_INTEGER;if(i===Yo)return n.RGBA_INTEGER;if(i===zs||i===Gs||i===Hs||i===Ws)if(a===Qt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===zs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===zs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ws)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Ra||i===Va||i===qa||i===Pa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===Ra)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Va)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===qa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Pa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===La||i===Ua||i===Da)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===La||i===Ua)return a===Qt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===Da)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Na||i===Fa||i===ka||i===Oa||i===Ba||i===za||i===Ga||i===Ha||i===Wa||i===Xa||i===ja||i===Ya||i===Za||i===Ja)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Na)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Fa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===ka)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Oa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Ba)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===za)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ga)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ha)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Wa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Xa)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===ja)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ya)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Za)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Ja)return a===Qt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Xs||i===Ka||i===Qa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Xs)return a===Qt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ka)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Qa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Gc||i===$a||i===to||i===eo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Xs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===$a)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===to)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===eo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Li?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var vo=class extends De{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ne=class extends Te{constructor(){super(),this.isGroup=!0,this.type="Group"}},um={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new P,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new P),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new P,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new P),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,i),f=this._getHandJoint(c,A);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;c.inputState.pinching&&d>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(um)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},dm=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,fm=`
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

}`,yo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new He,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new ln({vertexShader:dm,fragmentShader:fm,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new sr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Io=class extends zn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,m=null,A=new yo,g=e.getContextAttributes(),f=null,b=null,x=[],C=[],U=new pt,S=null,E=new De;E.viewport=new he;let T=new De;T.viewport=new he;let _=[E,T],v=new vo,w=null,N=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let nt=x[W];return nt===void 0&&(nt=new ns,x[W]=nt),nt.getTargetRaySpace()},this.getControllerGrip=function(W){let nt=x[W];return nt===void 0&&(nt=new ns,x[W]=nt),nt.getGripSpace()},this.getHand=function(W){let nt=x[W];return nt===void 0&&(nt=new ns,x[W]=nt),nt.getHandSpace()};function D(W){let nt=C.indexOf(W.inputSource);if(nt===-1)return;let vt=x[nt];vt!==void 0&&(vt.update(W.inputSource,W.frame,c||a),vt.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",D),s.removeEventListener("selectstart",D),s.removeEventListener("selectend",D),s.removeEventListener("squeeze",D),s.removeEventListener("squeezestart",D),s.removeEventListener("squeezeend",D),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",j);for(let W=0;W<x.length;W++){let nt=C[W];nt!==null&&(C[W]=null,x[W].disconnect(nt))}w=null,N=null,A.reset(),t.setRenderTarget(f),p=null,d=null,u=null,s=null,b=null,Yt.stop(),i.isPresenting=!1,t.setPixelRatio(S),t.setSize(U.width,U.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(f=t.getRenderTarget(),s.addEventListener("select",D),s.addEventListener("selectstart",D),s.addEventListener("selectend",D),s.addEventListener("squeeze",D),s.addEventListener("squeezestart",D),s.addEventListener("squeezeend",D),s.addEventListener("end",B),s.addEventListener("inputsourceschange",j),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(U),s.renderState.layers===void 0){let nt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,nt),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),b=new bn(p.framebufferWidth,p.framebufferHeight,{format:$e,type:Mn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let nt=null,vt=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,nt=g.stencil?Ui:Ei,vt=g.stencil?Li:ii);let St={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new bn(d.textureWidth,d.textureHeight,{format:$e,type:Mn,depthTexture:new ar(d.textureWidth,d.textureHeight,vt,void 0,void 0,void 0,void 0,void 0,void 0,nt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Yt.setContext(s),Yt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function j(W){for(let nt=0;nt<W.removed.length;nt++){let vt=W.removed[nt],rt=C.indexOf(vt);rt>=0&&(C[rt]=null,x[rt].disconnect(vt))}for(let nt=0;nt<W.added.length;nt++){let vt=W.added[nt],rt=C.indexOf(vt);if(rt===-1){for(let Tt=0;Tt<x.length;Tt++)if(Tt>=C.length){C.push(vt),rt=Tt;break}else if(C[Tt]===null){C[Tt]=vt,rt=Tt;break}if(rt===-1)break}let St=x[rt];St&&St.connect(vt)}}let z=new P,Q=new P;function G(W,nt,vt){z.setFromMatrixPosition(nt.matrixWorld),Q.setFromMatrixPosition(vt.matrixWorld);let rt=z.distanceTo(Q),St=nt.projectionMatrix.elements,Tt=vt.projectionMatrix.elements,Nt=St[14]/(St[10]-1),oe=St[14]/(St[10]+1),zt=(St[9]+1)/St[5],de=(St[9]-1)/St[5],L=(St[8]-1)/St[0],Fe=(Tt[8]+1)/Tt[0],Ft=Nt*L,kt=Nt*Fe,xt=rt/(-L+Fe),ne=xt*-L;if(nt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(ne),W.translateZ(xt),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),St[10]===-1)W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse);else{let _t=Nt+xt,M=oe+xt,y=Ft-ne,F=kt+(rt-ne),Y=zt*oe/M*_t,K=de*oe/M*_t;W.projectionMatrix.makePerspective(y,F,Y,K,_t,M),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function $(W,nt){nt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(nt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let nt=W.near,vt=W.far;A.texture!==null&&(A.depthNear>0&&(nt=A.depthNear),A.depthFar>0&&(vt=A.depthFar)),v.near=T.near=E.near=nt,v.far=T.far=E.far=vt,(w!==v.near||N!==v.far)&&(s.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,N=v.far),E.layers.mask=W.layers.mask|2,T.layers.mask=W.layers.mask|4,v.layers.mask=E.layers.mask|T.layers.mask;let rt=W.parent,St=v.cameras;$(v,rt);for(let Tt=0;Tt<St.length;Tt++)$(St[Tt],rt);St.length===2?G(v,E,T):v.projectionMatrix.copy(E.projectionMatrix),ht(W,v,rt)};function ht(W,nt,vt){vt===null?W.matrix.copy(nt.matrixWorld):(W.matrix.copy(vt.matrixWorld),W.matrix.invert(),W.matrix.multiply(nt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(nt.projectionMatrix),W.projectionMatrixInverse.copy(nt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=io*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(v)};let gt=null;function Vt(W,nt){if(h=nt.getViewerPose(c||a),m=nt,h!==null){let vt=h.views;p!==null&&(t.setRenderTargetFramebuffer(b,p.framebuffer),t.setRenderTarget(b));let rt=!1;vt.length!==v.cameras.length&&(v.cameras.length=0,rt=!0);for(let Tt=0;Tt<vt.length;Tt++){let Nt=vt[Tt],oe=null;if(p!==null)oe=p.getViewport(Nt);else{let de=u.getViewSubImage(d,Nt);oe=de.viewport,Tt===0&&(t.setRenderTargetTextures(b,de.colorTexture,d.ignoreDepthValues?void 0:de.depthStencilTexture),t.setRenderTarget(b))}let zt=_[Tt];zt===void 0&&(zt=new De,zt.layers.enable(Tt),zt.viewport=new he,_[Tt]=zt),zt.matrix.fromArray(Nt.transform.matrix),zt.matrix.decompose(zt.position,zt.quaternion,zt.scale),zt.projectionMatrix.fromArray(Nt.projectionMatrix),zt.projectionMatrixInverse.copy(zt.projectionMatrix).invert(),zt.viewport.set(oe.x,oe.y,oe.width,oe.height),Tt===0&&(v.matrix.copy(zt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),rt===!0&&v.cameras.push(zt)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let Tt=u.getDepthInformation(vt[0]);Tt&&Tt.isValid&&Tt.texture&&A.init(t,Tt,s.renderState)}}for(let vt=0;vt<x.length;vt++){let rt=C[vt],St=x[vt];rt!==null&&St!==void 0&&St.update(rt,nt,c||a)}gt&&gt(W,nt),nt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:nt}),m=null}let Yt=new Zc;Yt.setAnimationLoop(Vt),this.setAnimationLoop=function(W){gt=W},this.dispose=function(){}}},Jn=new on,pm=new ue;function gm(n,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function i(g,f){f.color.getRGB(g.fogColor.value,Yc(n)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function s(g,f,b,x,C){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,C)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),A(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?l(g,f,b,x):f.isSpriteMaterial?c(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===qe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===qe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let b=t.get(f),x=b.envMap,C=b.envMapRotation;x&&(g.envMap.value=x,Jn.copy(C),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),g.envMapRotation.value.setFromMatrix4(pm.makeRotationFromEuler(Jn)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function l(g,f,b,x){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*b,g.scale.value=x*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function c(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,b){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let b=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function mm(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,x){let C=x.program;i.uniformBlockBinding(b,C)}function c(b,x){let C=s[b.id];C===void 0&&(m(b),C=h(b),s[b.id]=C,b.addEventListener("dispose",g));let U=x.program;i.updateUBOMapping(b,U);let S=t.render.frame;r[b.id]!==S&&(d(b),r[b.id]=S)}function h(b){let x=u();b.__bindingPointIndex=x;let C=n.createBuffer(),U=b.__size,S=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,C),n.bufferData(n.UNIFORM_BUFFER,U,S),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,C),C}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let x=s[b.id],C=b.uniforms,U=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let S=0,E=C.length;S<E;S++){let T=Array.isArray(C[S])?C[S]:[C[S]];for(let _=0,v=T.length;_<v;_++){let w=T[_];if(p(w,S,_,U)===!0){let N=w.__offset,D=Array.isArray(w.value)?w.value:[w.value],B=0;for(let j=0;j<D.length;j++){let z=D[j],Q=A(z);typeof z=="number"||typeof z=="boolean"?(w.__data[0]=z,n.bufferSubData(n.UNIFORM_BUFFER,N+B,w.__data)):z.isMatrix3?(w.__data[0]=z.elements[0],w.__data[1]=z.elements[1],w.__data[2]=z.elements[2],w.__data[3]=0,w.__data[4]=z.elements[3],w.__data[5]=z.elements[4],w.__data[6]=z.elements[5],w.__data[7]=0,w.__data[8]=z.elements[6],w.__data[9]=z.elements[7],w.__data[10]=z.elements[8],w.__data[11]=0):(z.toArray(w.__data,B),B+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,N,w.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(b,x,C,U){let S=b.value,E=x+"_"+C;if(U[E]===void 0)return typeof S=="number"||typeof S=="boolean"?U[E]=S:U[E]=S.clone(),!0;{let T=U[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return U[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(b){let x=b.uniforms,C=0,U=16;for(let E=0,T=x.length;E<T;E++){let _=Array.isArray(x[E])?x[E]:[x[E]];for(let v=0,w=_.length;v<w;v++){let N=_[v],D=Array.isArray(N.value)?N.value:[N.value];for(let B=0,j=D.length;B<j;B++){let z=D[B],Q=A(z),G=C%U,$=G%Q.boundary,ht=G+$;C+=$,ht!==0&&U-ht<Q.storage&&(C+=U-ht),N.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),N.__offset=C,C+=Q.storage}}}let S=C%U;return S>0&&(C+=U-S),b.__size=C,b.__cache={},this}function A(b){let x={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(x.boundary=4,x.storage=4):b.isVector2?(x.boundary=8,x.storage=8):b.isVector3||b.isColor?(x.boundary=16,x.storage=12):b.isVector4?(x.boundary=16,x.storage=16):b.isMatrix3?(x.boundary=48,x.storage=48):b.isMatrix4?(x.boundary=64,x.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),x}function g(b){let x=b.target;x.removeEventListener("dispose",g);let C=a.indexOf(x.__bindingPointIndex);a.splice(C,1),n.deleteBuffer(s[x.id]),delete s[x.id],delete r[x.id]}function f(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:l,update:c,dispose:f}}var or=class{constructor(t={}){let{canvas:e=vu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),A=new Int32Array(4),g=null,f=null,b=[],x=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ze,this.toneMapping=On,this.toneMappingExposure=1;let C=this,U=!1,S=0,E=0,T=null,_=-1,v=null,w=new he,N=new he,D=null,B=new Bt(0),j=0,z=e.width,Q=e.height,G=1,$=null,ht=null,gt=new he(0,0,z,Q),Vt=new he(0,0,z,Q),Yt=!1,W=new ls,nt=!1,vt=!1,rt=new ue,St=new ue,Tt=new P,Nt=new he,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},zt=!1;function de(){return T===null?G:1}let L=i;function Fe(I,V){return e.getContext(I,V)}try{let I={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${zo}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ct,!1),e.addEventListener("webglcontextcreationerror",ot,!1),L===null){let V="webgl2";if(L=Fe(V,I),L===null)throw Fe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ft,kt,xt,ne,_t,M,y,F,Y,K,X,yt,at,ut,Gt,tt,dt,Mt,wt,ft,Ot,Ut,te,R;function st(){Ft=new qp(L),Ft.init(),Ut=new hm(L,Ft),kt=new Sp(L,Ft,t,Ut),xt=new om(L,Ft),kt.reverseDepthBuffer&&d&&xt.buffers.depth.setReversed(!0),ne=new Up(L),_t=new Yg,M=new cm(L,Ft,xt,_t,kt,Ut,ne),y=new Ep(C),F=new Vp(C),Y=new Bu(L),te=new Mp(L,Y),K=new Pp(L,Y,ne,te),X=new Np(L,K,Y,ne),wt=new Dp(L,kt,M),tt=new wp(_t),yt=new jg(C,y,F,Ft,kt,te,tt),at=new gm(C,_t),ut=new Jg,Gt=new nm(Ft),Mt=new xp(C,y,F,xt,X,p,l),dt=new rm(C,X,kt),R=new mm(L,ne,kt,xt),ft=new bp(L,Ft,ne),Ot=new Lp(L,Ft,ne),ne.programs=yt.programs,C.capabilities=kt,C.extensions=Ft,C.properties=_t,C.renderLists=ut,C.shadowMap=dt,C.state=xt,C.info=ne}st();let H=new Io(C,L);this.xr=H,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let I=Ft.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ft.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(I){I!==void 0&&(G=I,this.setSize(z,Q,!1))},this.getSize=function(I){return I.set(z,Q)},this.setSize=function(I,V,k=!0){if(H.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=I,Q=V,e.width=Math.floor(I*G),e.height=Math.floor(V*G),k===!0&&(e.style.width=I+"px",e.style.height=V+"px"),this.setViewport(0,0,I,V)},this.getDrawingBufferSize=function(I){return I.set(z*G,Q*G).floor()},this.setDrawingBufferSize=function(I,V,k){z=I,Q=V,G=k,e.width=Math.floor(I*k),e.height=Math.floor(V*k),this.setViewport(0,0,I,V)},this.getCurrentViewport=function(I){return I.copy(w)},this.getViewport=function(I){return I.copy(gt)},this.setViewport=function(I,V,k,O){I.isVector4?gt.set(I.x,I.y,I.z,I.w):gt.set(I,V,k,O),xt.viewport(w.copy(gt).multiplyScalar(G).round())},this.getScissor=function(I){return I.copy(Vt)},this.setScissor=function(I,V,k,O){I.isVector4?Vt.set(I.x,I.y,I.z,I.w):Vt.set(I,V,k,O),xt.scissor(N.copy(Vt).multiplyScalar(G).round())},this.getScissorTest=function(){return Yt},this.setScissorTest=function(I){xt.setScissorTest(Yt=I)},this.setOpaqueSort=function(I){$=I},this.setTransparentSort=function(I){ht=I},this.getClearColor=function(I){return I.copy(Mt.getClearColor())},this.setClearColor=function(){Mt.setClearColor.apply(Mt,arguments)},this.getClearAlpha=function(){return Mt.getClearAlpha()},this.setClearAlpha=function(){Mt.setClearAlpha.apply(Mt,arguments)},this.clear=function(I=!0,V=!0,k=!0){let O=0;if(I){let q=!1;if(T!==null){let et=T.texture.format;q=et===Yo||et===jo||et===Xo}if(q){let et=T.texture.type,lt=et===Mn||et===ii||et===rs||et===Li||et===Ho||et===Wo,mt=Mt.getClearColor(),At=Mt.getClearAlpha(),Et=mt.r,Pt=mt.g,Ct=mt.b;lt?(m[0]=Et,m[1]=Pt,m[2]=Ct,m[3]=At,L.clearBufferuiv(L.COLOR,0,m)):(A[0]=Et,A[1]=Pt,A[2]=Ct,A[3]=At,L.clearBufferiv(L.COLOR,0,A))}else O|=L.COLOR_BUFFER_BIT}V&&(O|=L.DEPTH_BUFFER_BIT),k&&(O|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(O)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ct,!1),e.removeEventListener("webglcontextcreationerror",ot,!1),ut.dispose(),Gt.dispose(),_t.dispose(),y.dispose(),F.dispose(),X.dispose(),te.dispose(),R.dispose(),yt.dispose(),H.dispose(),H.removeEventListener("sessionstart",nl),H.removeEventListener("sessionend",il),Hn.stop()};function Z(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),U=!0}function ct(){console.log("THREE.WebGLRenderer: Context Restored."),U=!1;let I=ne.autoReset,V=dt.enabled,k=dt.autoUpdate,O=dt.needsUpdate,q=dt.type;st(),ne.autoReset=I,dt.enabled=V,dt.autoUpdate=k,dt.needsUpdate=O,dt.type=q}function ot(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function qt(I){let V=I.target;V.removeEventListener("dispose",qt),le(V)}function le(I){Me(I),_t.remove(I)}function Me(I){let V=_t.get(I).programs;V!==void 0&&(V.forEach(function(k){yt.releaseProgram(k)}),I.isShaderMaterial&&yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,V,k,O,q,et){V===null&&(V=oe);let lt=q.isMesh&&q.matrixWorld.determinant()<0,mt=yh(I,V,k,O,q);xt.setMaterial(O,lt);let At=k.index,Et=1;if(O.wireframe===!0){if(At=K.getWireframeAttribute(k),At===void 0)return;Et=2}let Pt=k.drawRange,Ct=k.attributes.position,Wt=Pt.start*Et,ee=(Pt.start+Pt.count)*Et;et!==null&&(Wt=Math.max(Wt,et.start*Et),ee=Math.min(ee,(et.start+et.count)*Et)),At!==null?(Wt=Math.max(Wt,0),ee=Math.min(ee,At.count)):Ct!=null&&(Wt=Math.max(Wt,0),ee=Math.min(ee,Ct.count));let ie=ee-Wt;if(ie<0||ie===1/0)return;te.setup(q,O,mt,k,At);let Re,Zt=ft;if(At!==null&&(Re=Y.get(At),Zt=Ot,Zt.setIndex(Re)),q.isMesh)O.wireframe===!0?(xt.setLineWidth(O.wireframeLinewidth*de()),Zt.setMode(L.LINES)):Zt.setMode(L.TRIANGLES);else if(q.isLine){let It=O.linewidth;It===void 0&&(It=1),xt.setLineWidth(It*de()),q.isLineSegments?Zt.setMode(L.LINES):q.isLineLoop?Zt.setMode(L.LINE_LOOP):Zt.setMode(L.LINE_STRIP)}else q.isPoints?Zt.setMode(L.POINTS):q.isSprite&&Zt.setMode(L.TRIANGLES);if(q.isBatchedMesh)if(q._multiDrawInstances!==null)Zt.renderMultiDrawInstances(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount,q._multiDrawInstances);else if(Ft.get("WEBGL_multi_draw"))Zt.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else{let It=q._multiDrawStarts,un=q._multiDrawCounts,Jt=q._multiDrawCount,Ye=At?Y.get(At).bytesPerElement:1,hi=_t.get(O).currentProgram.getUniforms();for(let Pe=0;Pe<Jt;Pe++)hi.setValue(L,"_gl_DrawID",Pe),Zt.render(It[Pe]/Ye,un[Pe])}else if(q.isInstancedMesh)Zt.renderInstances(Wt,ie,q.count);else if(k.isInstancedBufferGeometry){let It=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,un=Math.min(k.instanceCount,It);Zt.renderInstances(Wt,ie,un)}else Zt.render(Wt,ie)};function Kt(I,V,k){I.transparent===!0&&I.side===yn&&I.forceSinglePass===!1?(I.side=qe,I.needsUpdate=!0,As(I,V,k),I.side=Bn,I.needsUpdate=!0,As(I,V,k),I.side=yn):As(I,V,k)}this.compile=function(I,V,k=null){k===null&&(k=I),f=Gt.get(k),f.init(V),x.push(f),k.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),I!==k&&I.traverseVisible(function(q){q.isLight&&q.layers.test(V.layers)&&(f.pushLight(q),q.castShadow&&f.pushShadow(q))}),f.setupLights();let O=new Set;return I.traverse(function(q){if(!(q.isMesh||q.isPoints||q.isLine||q.isSprite))return;let et=q.material;if(et)if(Array.isArray(et))for(let lt=0;lt<et.length;lt++){let mt=et[lt];Kt(mt,k,q),O.add(mt)}else Kt(et,k,q),O.add(et)}),x.pop(),f=null,O},this.compileAsync=function(I,V,k=null){let O=this.compile(I,V,k);return new Promise(q=>{function et(){if(O.forEach(function(lt){_t.get(lt).currentProgram.isReady()&&O.delete(lt)}),O.size===0){q(I);return}setTimeout(et,10)}Ft.get("KHR_parallel_shader_compile")!==null?et():setTimeout(et,10)})};let je=null;function hn(I){je&&je(I)}function nl(){Hn.stop()}function il(){Hn.start()}let Hn=new Zc;Hn.setAnimationLoop(hn),typeof self!="undefined"&&Hn.setContext(self),this.setAnimationLoop=function(I){je=I,H.setAnimationLoop(I),I===null?Hn.stop():Hn.start()},H.addEventListener("sessionstart",nl),H.addEventListener("sessionend",il),this.render=function(I,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(U===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),H.enabled===!0&&H.isPresenting===!0&&(H.cameraAutoUpdate===!0&&H.updateCamera(V),V=H.getCamera()),I.isScene===!0&&I.onBeforeRender(C,I,V,T),f=Gt.get(I,x.length),f.init(V),x.push(f),St.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),W.setFromProjectionMatrix(St),vt=this.localClippingEnabled,nt=tt.init(this.clippingPlanes,vt),g=ut.get(I,b.length),g.init(),b.push(g),H.enabled===!0&&H.isPresenting===!0){let et=C.xr.getDepthSensingMesh();et!==null&&Er(et,V,-1/0,C.sortObjects)}Er(I,V,0,C.sortObjects),g.finish(),C.sortObjects===!0&&g.sort($,ht),zt=H.enabled===!1||H.isPresenting===!1||H.hasDepthSensing()===!1,zt&&Mt.addToRenderList(g,I),this.info.render.frame++,nt===!0&&tt.beginShadows();let k=f.state.shadowsArray;dt.render(k,I,V),nt===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let O=g.opaque,q=g.transmissive;if(f.setupLights(),V.isArrayCamera){let et=V.cameras;if(q.length>0)for(let lt=0,mt=et.length;lt<mt;lt++){let At=et[lt];rl(O,q,I,At)}zt&&Mt.render(I);for(let lt=0,mt=et.length;lt<mt;lt++){let At=et[lt];sl(g,I,At,At.viewport)}}else q.length>0&&rl(O,q,I,V),zt&&Mt.render(I),sl(g,I,V);T!==null&&(M.updateMultisampleRenderTarget(T),M.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(C,I,V),te.resetDefaultState(),_=-1,v=null,x.pop(),x.length>0?(f=x[x.length-1],nt===!0&&tt.setGlobalState(C.clippingPlanes,f.state.camera)):f=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Er(I,V,k,O){if(I.visible===!1)return;if(I.layers.test(V.layers)){if(I.isGroup)k=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(V);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||W.intersectsSprite(I)){O&&Nt.setFromMatrixPosition(I.matrixWorld).applyMatrix4(St);let lt=X.update(I),mt=I.material;mt.visible&&g.push(I,lt,mt,k,Nt.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||W.intersectsObject(I))){let lt=X.update(I),mt=I.material;if(O&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Nt.copy(I.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Nt.copy(lt.boundingSphere.center)),Nt.applyMatrix4(I.matrixWorld).applyMatrix4(St)),Array.isArray(mt)){let At=lt.groups;for(let Et=0,Pt=At.length;Et<Pt;Et++){let Ct=At[Et],Wt=mt[Ct.materialIndex];Wt&&Wt.visible&&g.push(I,lt,Wt,k,Nt.z,Ct)}}else mt.visible&&g.push(I,lt,mt,k,Nt.z,null)}}let et=I.children;for(let lt=0,mt=et.length;lt<mt;lt++)Er(et[lt],V,k,O)}function sl(I,V,k,O){let q=I.opaque,et=I.transmissive,lt=I.transparent;f.setupLightsView(k),nt===!0&&tt.setGlobalState(C.clippingPlanes,k),O&&xt.viewport(w.copy(O)),q.length>0&&ms(q,V,k),et.length>0&&ms(et,V,k),lt.length>0&&ms(lt,V,k),xt.buffers.depth.setTest(!0),xt.buffers.depth.setMask(!0),xt.buffers.color.setMask(!0),xt.setPolygonOffset(!1)}function rl(I,V,k,O){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[O.id]===void 0&&(f.state.transmissionRenderTarget[O.id]=new bn(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")||Ft.has("EXT_color_buffer_float")?us:Mn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let et=f.state.transmissionRenderTarget[O.id],lt=O.viewport||w;et.setSize(lt.z,lt.w);let mt=C.getRenderTarget();C.setRenderTarget(et),C.getClearColor(B),j=C.getClearAlpha(),j<1&&C.setClearColor(16777215,.5),C.clear(),zt&&Mt.render(k);let At=C.toneMapping;C.toneMapping=On;let Et=O.viewport;if(O.viewport!==void 0&&(O.viewport=void 0),f.setupLightsView(O),nt===!0&&tt.setGlobalState(C.clippingPlanes,O),ms(I,k,O),M.updateMultisampleRenderTarget(et),M.updateRenderTargetMipmap(et),Ft.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let Ct=0,Wt=V.length;Ct<Wt;Ct++){let ee=V[Ct],ie=ee.object,Re=ee.geometry,Zt=ee.material,It=ee.group;if(Zt.side===yn&&ie.layers.test(O.layers)){let un=Zt.side;Zt.side=qe,Zt.needsUpdate=!0,al(ie,k,O,Re,Zt,It),Zt.side=un,Zt.needsUpdate=!0,Pt=!0}}Pt===!0&&(M.updateMultisampleRenderTarget(et),M.updateRenderTargetMipmap(et))}C.setRenderTarget(mt),C.setClearColor(B,j),Et!==void 0&&(O.viewport=Et),C.toneMapping=At}function ms(I,V,k){let O=V.isScene===!0?V.overrideMaterial:null;for(let q=0,et=I.length;q<et;q++){let lt=I[q],mt=lt.object,At=lt.geometry,Et=O===null?lt.material:O,Pt=lt.group;mt.layers.test(k.layers)&&al(mt,V,k,At,Et,Pt)}}function al(I,V,k,O,q,et){I.onBeforeRender(C,V,k,O,q,et),I.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),q.onBeforeRender(C,V,k,O,I,et),q.transparent===!0&&q.side===yn&&q.forceSinglePass===!1?(q.side=qe,q.needsUpdate=!0,C.renderBufferDirect(k,V,O,q,I,et),q.side=Bn,q.needsUpdate=!0,C.renderBufferDirect(k,V,O,q,I,et),q.side=yn):C.renderBufferDirect(k,V,O,q,I,et),I.onAfterRender(C,V,k,O,q,et)}function As(I,V,k){V.isScene!==!0&&(V=oe);let O=_t.get(I),q=f.state.lights,et=f.state.shadowsArray,lt=q.state.version,mt=yt.getParameters(I,q.state,et,V,k),At=yt.getProgramCacheKey(mt),Et=O.programs;O.environment=I.isMeshStandardMaterial?V.environment:null,O.fog=V.fog,O.envMap=(I.isMeshStandardMaterial?F:y).get(I.envMap||O.environment),O.envMapRotation=O.environment!==null&&I.envMap===null?V.environmentRotation:I.envMapRotation,Et===void 0&&(I.addEventListener("dispose",qt),Et=new Map,O.programs=Et);let Pt=Et.get(At);if(Pt!==void 0){if(O.currentProgram===Pt&&O.lightsStateVersion===lt)return ll(I,mt),Pt}else mt.uniforms=yt.getUniforms(I),I.onBeforeCompile(mt,C),Pt=yt.acquireProgram(mt,At),Et.set(At,Pt),O.uniforms=mt.uniforms;let Ct=O.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(Ct.clippingPlanes=tt.uniform),ll(I,mt),O.needsLights=_h(I),O.lightsStateVersion=lt,O.needsLights&&(Ct.ambientLightColor.value=q.state.ambient,Ct.lightProbe.value=q.state.probe,Ct.directionalLights.value=q.state.directional,Ct.directionalLightShadows.value=q.state.directionalShadow,Ct.spotLights.value=q.state.spot,Ct.spotLightShadows.value=q.state.spotShadow,Ct.rectAreaLights.value=q.state.rectArea,Ct.ltc_1.value=q.state.rectAreaLTC1,Ct.ltc_2.value=q.state.rectAreaLTC2,Ct.pointLights.value=q.state.point,Ct.pointLightShadows.value=q.state.pointShadow,Ct.hemisphereLights.value=q.state.hemi,Ct.directionalShadowMap.value=q.state.directionalShadowMap,Ct.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Ct.spotShadowMap.value=q.state.spotShadowMap,Ct.spotLightMatrix.value=q.state.spotLightMatrix,Ct.spotLightMap.value=q.state.spotLightMap,Ct.pointShadowMap.value=q.state.pointShadowMap,Ct.pointShadowMatrix.value=q.state.pointShadowMatrix),O.currentProgram=Pt,O.uniformsList=null,Pt}function ol(I){if(I.uniformsList===null){let V=I.currentProgram.getUniforms();I.uniformsList=Ri.seqWithValue(V.seq,I.uniforms)}return I.uniformsList}function ll(I,V){let k=_t.get(I);k.outputColorSpace=V.outputColorSpace,k.batching=V.batching,k.batchingColor=V.batchingColor,k.instancing=V.instancing,k.instancingColor=V.instancingColor,k.instancingMorph=V.instancingMorph,k.skinning=V.skinning,k.morphTargets=V.morphTargets,k.morphNormals=V.morphNormals,k.morphColors=V.morphColors,k.morphTargetsCount=V.morphTargetsCount,k.numClippingPlanes=V.numClippingPlanes,k.numIntersection=V.numClipIntersection,k.vertexAlphas=V.vertexAlphas,k.vertexTangents=V.vertexTangents,k.toneMapping=V.toneMapping}function yh(I,V,k,O,q){V.isScene!==!0&&(V=oe),M.resetTextureUnits();let et=V.fog,lt=O.isMeshStandardMaterial?V.environment:null,mt=T===null?C.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ki,At=(O.isMeshStandardMaterial?F:y).get(O.envMap||lt),Et=O.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Pt=!!k.attributes.tangent&&(!!O.normalMap||O.anisotropy>0),Ct=!!k.morphAttributes.position,Wt=!!k.morphAttributes.normal,ee=!!k.morphAttributes.color,ie=On;O.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(ie=C.toneMapping);let Re=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,Zt=Re!==void 0?Re.length:0,It=_t.get(O),un=f.state.lights;if(nt===!0&&(vt===!0||I!==v)){let ke=I===v&&O.id===_;tt.setState(O,I,ke)}let Jt=!1;O.version===It.__version?(It.needsLights&&It.lightsStateVersion!==un.state.version||It.outputColorSpace!==mt||q.isBatchedMesh&&It.batching===!1||!q.isBatchedMesh&&It.batching===!0||q.isBatchedMesh&&It.batchingColor===!0&&q.colorTexture===null||q.isBatchedMesh&&It.batchingColor===!1&&q.colorTexture!==null||q.isInstancedMesh&&It.instancing===!1||!q.isInstancedMesh&&It.instancing===!0||q.isSkinnedMesh&&It.skinning===!1||!q.isSkinnedMesh&&It.skinning===!0||q.isInstancedMesh&&It.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&It.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&It.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&It.instancingMorph===!1&&q.morphTexture!==null||It.envMap!==At||O.fog===!0&&It.fog!==et||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==tt.numPlanes||It.numIntersection!==tt.numIntersection)||It.vertexAlphas!==Et||It.vertexTangents!==Pt||It.morphTargets!==Ct||It.morphNormals!==Wt||It.morphColors!==ee||It.toneMapping!==ie||It.morphTargetsCount!==Zt)&&(Jt=!0):(Jt=!0,It.__version=O.version);let Ye=It.currentProgram;Jt===!0&&(Ye=As(O,V,q));let hi=!1,Pe=!1,Hi=!1,se=Ye.getUniforms(),sn=It.uniforms;if(xt.useProgram(Ye.program)&&(hi=!0,Pe=!0,Hi=!0),O.id!==_&&(_=O.id,Pe=!0),hi||v!==I){xt.buffers.depth.getReversed()?(rt.copy(I.projectionMatrix),Iu(rt),_u(rt),se.setValue(L,"projectionMatrix",rt)):se.setValue(L,"projectionMatrix",I.projectionMatrix),se.setValue(L,"viewMatrix",I.matrixWorldInverse);let En=se.map.cameraPosition;En!==void 0&&En.setValue(L,Tt.setFromMatrixPosition(I.matrixWorld)),kt.logarithmicDepthBuffer&&se.setValue(L,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(O.isMeshPhongMaterial||O.isMeshToonMaterial||O.isMeshLambertMaterial||O.isMeshBasicMaterial||O.isMeshStandardMaterial||O.isShaderMaterial)&&se.setValue(L,"isOrthographic",I.isOrthographicCamera===!0),v!==I&&(v=I,Pe=!0,Hi=!0)}if(q.isSkinnedMesh){se.setOptional(L,q,"bindMatrix"),se.setOptional(L,q,"bindMatrixInverse");let ke=q.skeleton;ke&&(ke.boneTexture===null&&ke.computeBoneTexture(),se.setValue(L,"boneTexture",ke.boneTexture,M))}q.isBatchedMesh&&(se.setOptional(L,q,"batchingTexture"),se.setValue(L,"batchingTexture",q._matricesTexture,M),se.setOptional(L,q,"batchingIdTexture"),se.setValue(L,"batchingIdTexture",q._indirectTexture,M),se.setOptional(L,q,"batchingColorTexture"),q._colorsTexture!==null&&se.setValue(L,"batchingColorTexture",q._colorsTexture,M));let Wi=k.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&wt.update(q,k,Ye),(Pe||It.receiveShadow!==q.receiveShadow)&&(It.receiveShadow=q.receiveShadow,se.setValue(L,"receiveShadow",q.receiveShadow)),O.isMeshGouraudMaterial&&O.envMap!==null&&(sn.envMap.value=At,sn.flipEnvMap.value=At.isCubeTexture&&At.isRenderTargetTexture===!1?-1:1),O.isMeshStandardMaterial&&O.envMap===null&&V.environment!==null&&(sn.envMapIntensity.value=V.environmentIntensity),Pe&&(se.setValue(L,"toneMappingExposure",C.toneMappingExposure),It.needsLights&&Ih(sn,Hi),et&&O.fog===!0&&at.refreshFogUniforms(sn,et),at.refreshMaterialUniforms(sn,O,G,Q,f.state.transmissionRenderTarget[I.id]),Ri.upload(L,ol(It),sn,M)),O.isShaderMaterial&&O.uniformsNeedUpdate===!0&&(Ri.upload(L,ol(It),sn,M),O.uniformsNeedUpdate=!1),O.isSpriteMaterial&&se.setValue(L,"center",q.center),se.setValue(L,"modelViewMatrix",q.modelViewMatrix),se.setValue(L,"normalMatrix",q.normalMatrix),se.setValue(L,"modelMatrix",q.matrixWorld),O.isShaderMaterial||O.isRawShaderMaterial){let ke=O.uniformsGroups;for(let En=0,Tn=ke.length;En<Tn;En++){let cl=ke[En];R.update(cl,Ye),R.bind(cl,Ye)}}return Ye}function Ih(I,V){I.ambientLightColor.needsUpdate=V,I.lightProbe.needsUpdate=V,I.directionalLights.needsUpdate=V,I.directionalLightShadows.needsUpdate=V,I.pointLights.needsUpdate=V,I.pointLightShadows.needsUpdate=V,I.spotLights.needsUpdate=V,I.spotLightShadows.needsUpdate=V,I.rectAreaLights.needsUpdate=V,I.hemisphereLights.needsUpdate=V}function _h(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,V,k){_t.get(I.texture).__webglTexture=V,_t.get(I.depthTexture).__webglTexture=k;let O=_t.get(I);O.__hasExternalTextures=!0,O.__autoAllocateDepthBuffer=k===void 0,O.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),O.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,V){let k=_t.get(I);k.__webglFramebuffer=V,k.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(I,V=0,k=0){T=I,S=V,E=k;let O=!0,q=null,et=!1,lt=!1;if(I){let At=_t.get(I);if(At.__useDefaultFramebuffer!==void 0)xt.bindFramebuffer(L.FRAMEBUFFER,null),O=!1;else if(At.__webglFramebuffer===void 0)M.setupRenderTarget(I);else if(At.__hasExternalTextures)M.rebindTextures(I,_t.get(I.texture).__webglTexture,_t.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let Ct=I.depthTexture;if(At.__boundDepthTexture!==Ct){if(Ct!==null&&_t.has(Ct)&&(I.width!==Ct.image.width||I.height!==Ct.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");M.setupDepthRenderbuffer(I)}}let Et=I.texture;(Et.isData3DTexture||Et.isDataArrayTexture||Et.isCompressedArrayTexture)&&(lt=!0);let Pt=_t.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Pt[V])?q=Pt[V][k]:q=Pt[V],et=!0):I.samples>0&&M.useMultisampledRTT(I)===!1?q=_t.get(I).__webglMultisampledFramebuffer:Array.isArray(Pt)?q=Pt[k]:q=Pt,w.copy(I.viewport),N.copy(I.scissor),D=I.scissorTest}else w.copy(gt).multiplyScalar(G).floor(),N.copy(Vt).multiplyScalar(G).floor(),D=Yt;if(xt.bindFramebuffer(L.FRAMEBUFFER,q)&&O&&xt.drawBuffers(I,q),xt.viewport(w),xt.scissor(N),xt.setScissorTest(D),et){let At=_t.get(I.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+V,At.__webglTexture,k)}else if(lt){let At=_t.get(I.texture),Et=V||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,At.__webglTexture,k||0,Et)}_=-1},this.readRenderTargetPixels=function(I,V,k,O,q,et,lt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let mt=_t.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){xt.bindFramebuffer(L.FRAMEBUFFER,mt);try{let At=I.texture,Et=At.format,Pt=At.type;if(!kt.textureFormatReadable(Et)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!kt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=I.width-O&&k>=0&&k<=I.height-q&&L.readPixels(V,k,O,q,Ut.convert(Et),Ut.convert(Pt),et)}finally{let At=T!==null?_t.get(T).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,At)}}},this.readRenderTargetPixelsAsync=async function(I,V,k,O,q,et,lt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let mt=_t.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(mt=mt[lt]),mt){let At=I.texture,Et=At.format,Pt=At.type;if(!kt.textureFormatReadable(Et))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!kt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=I.width-O&&k>=0&&k<=I.height-q){xt.bindFramebuffer(L.FRAMEBUFFER,mt);let Ct=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.bufferData(L.PIXEL_PACK_BUFFER,et.byteLength,L.STREAM_READ),L.readPixels(V,k,O,q,Ut.convert(Et),Ut.convert(Pt),0);let Wt=T!==null?_t.get(T).__webglFramebuffer:null;xt.bindFramebuffer(L.FRAMEBUFFER,Wt);let ee=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await yu(L,ee,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Ct),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,et),L.deleteBuffer(Ct),L.deleteSync(ee),et}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,V=null,k=0){I.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,I=arguments[1]);let O=Math.pow(2,-k),q=Math.floor(I.image.width*O),et=Math.floor(I.image.height*O),lt=V!==null?V.x:0,mt=V!==null?V.y:0;M.setTexture2D(I,0),L.copyTexSubImage2D(L.TEXTURE_2D,k,0,0,lt,mt,q,et),xt.unbindTexture()},this.copyTextureToTexture=function(I,V,k=null,O=null,q=0){I.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),O=arguments[0]||null,I=arguments[1],V=arguments[2],q=arguments[3]||0,k=null);let et,lt,mt,At,Et,Pt,Ct,Wt,ee,ie=I.isCompressedTexture?I.mipmaps[q]:I.image;k!==null?(et=k.max.x-k.min.x,lt=k.max.y-k.min.y,mt=k.isBox3?k.max.z-k.min.z:1,At=k.min.x,Et=k.min.y,Pt=k.isBox3?k.min.z:0):(et=ie.width,lt=ie.height,mt=ie.depth||1,At=0,Et=0,Pt=0),O!==null?(Ct=O.x,Wt=O.y,ee=O.z):(Ct=0,Wt=0,ee=0);let Re=Ut.convert(V.format),Zt=Ut.convert(V.type),It;V.isData3DTexture?(M.setTexture3D(V,0),It=L.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(M.setTexture2DArray(V,0),It=L.TEXTURE_2D_ARRAY):(M.setTexture2D(V,0),It=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,V.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,V.unpackAlignment);let un=L.getParameter(L.UNPACK_ROW_LENGTH),Jt=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ye=L.getParameter(L.UNPACK_SKIP_PIXELS),hi=L.getParameter(L.UNPACK_SKIP_ROWS),Pe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ie.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ie.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,At),L.pixelStorei(L.UNPACK_SKIP_ROWS,Et),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pt);let Hi=I.isDataArrayTexture||I.isData3DTexture,se=V.isDataArrayTexture||V.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let sn=_t.get(I),Wi=_t.get(V),ke=_t.get(sn.__renderTarget),En=_t.get(Wi.__renderTarget);xt.bindFramebuffer(L.READ_FRAMEBUFFER,ke.__webglFramebuffer),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,En.__webglFramebuffer);for(let Tn=0;Tn<mt;Tn++)Hi&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(I).__webglTexture,q,Pt+Tn),I.isDepthTexture?(se&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,_t.get(V).__webglTexture,q,ee+Tn),L.blitFramebuffer(At,Et,et,lt,Ct,Wt,et,lt,L.DEPTH_BUFFER_BIT,L.NEAREST)):se?L.copyTexSubImage3D(It,q,Ct,Wt,ee+Tn,At,Et,et,lt):L.copyTexSubImage2D(It,q,Ct,Wt,ee+Tn,At,Et,et,lt);xt.bindFramebuffer(L.READ_FRAMEBUFFER,null),xt.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else se?I.isDataTexture||I.isData3DTexture?L.texSubImage3D(It,q,Ct,Wt,ee,et,lt,mt,Re,Zt,ie.data):V.isCompressedArrayTexture?L.compressedTexSubImage3D(It,q,Ct,Wt,ee,et,lt,mt,Re,ie.data):L.texSubImage3D(It,q,Ct,Wt,ee,et,lt,mt,Re,Zt,ie):I.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,q,Ct,Wt,et,lt,Re,Zt,ie.data):I.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,q,Ct,Wt,ie.width,ie.height,Re,ie.data):L.texSubImage2D(L.TEXTURE_2D,q,Ct,Wt,et,lt,Re,Zt,ie);L.pixelStorei(L.UNPACK_ROW_LENGTH,un),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Jt),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ye),L.pixelStorei(L.UNPACK_SKIP_ROWS,hi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Pe),q===0&&V.generateMipmaps&&L.generateMipmap(It),xt.unbindTexture()},this.copyTextureToTexture3D=function(I,V,k=null,O=null,q=0){return I.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,O=arguments[1]||null,I=arguments[2],V=arguments[3],q=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,V,k,O,q)},this.initRenderTarget=function(I){_t.get(I).__webglFramebuffer===void 0&&M.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?M.setTextureCube(I,0):I.isData3DTexture?M.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?M.setTexture2DArray(I,0):M.setTexture2D(I,0),xt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,xt.reset(),te.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return _n}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var lr=class extends Te{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new on,this.environmentIntensity=1,this.environmentRotation=new on,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var We=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,l=r-1,c;for(;o<=l;)if(s=Math.floor(o+(l-o)/2),c=i[s]-a,c<0)o=s+1;else if(c>0)l=s-1;else{l=s;break}if(s=l,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,p=(a-h)/d;return(s+p)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),l=e||(a.isVector2?new pt:new P);return l.copy(o).sub(a).normalize(),l}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new P,s=[],r=[],a=[],o=new P,l=new ue;for(let p=0;p<=t;p++){let m=p/t;s[p]=this.getTangentAt(m,new P)}r[0]=new P,a[0]=new P;let c=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=c&&(c=h,i.set(1,0,0)),u<=c&&(c=u,i.set(0,1,0)),d<=c&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let p=1;p<=t;p++){if(r[p]=r[p-1].clone(),a[p]=a[p-1].clone(),o.crossVectors(s[p-1],s[p]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[p-1].dot(s[p]),-1,1));r[p].applyMatrix4(l.makeRotationAxis(o,m))}a[p].crossVectors(s[p],r[p])}if(e===!0){let p=Math.acos(_e(r[0].dot(r[t]),-1,1));p/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(p=-p);for(let m=1;m<=t;m++)r[m].applyMatrix4(l.makeRotationAxis(s[m],p*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},cs=class extends We{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=l}getPoint(t,e=new pt){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,l=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*h-p*u+this.aX,c=d*u+p*h+this.aY}return i.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},_o=class extends cs{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Jo(){let n=0,t=0,e=0,i=0;function s(r,a,o,l){n=r,t=o,e=-3*r+3*a-2*o-l,i=2*r-2*a+o+l}return{initCatmullRom:function(r,a,o,l,c){s(a,o,c*(o-r),c*(l-a))},initNonuniformCatmullRom:function(r,a,o,l,c,h,u){let d=(a-r)/c-(o-r)/(c+h)+(o-a)/h,p=(o-a)/h-(l-a)/(h+u)+(l-o)/u;d*=h,p*=h,s(a,o,d,p)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Os=new P,fa=new Jo,pa=new Jo,ga=new Jo,xo=class extends We{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new P){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),l=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:l===0&&o===r-1&&(o=r-2,l=1);let c,h;this.closed||o>0?c=s[(o-1)%r]:(Os.subVectors(s[0],s[1]).add(s[0]),c=Os);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Os.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Os),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,m=Math.pow(c.distanceToSquared(u),p),A=Math.pow(u.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(h),p);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),fa.initNonuniformCatmullRom(c.x,u.x,d.x,h.x,m,A,g),pa.initNonuniformCatmullRom(c.y,u.y,d.y,h.y,m,A,g),ga.initNonuniformCatmullRom(c.z,u.z,d.z,h.z,m,A,g)}else this.curveType==="catmullrom"&&(fa.initCatmullRom(c.x,u.x,d.x,h.x,this.tension),pa.initCatmullRom(c.y,u.y,d.y,h.y,this.tension),ga.initCatmullRom(c.z,u.z,d.z,h.z,this.tension));return i.set(fa.calc(l),pa.calc(l),ga.calc(l)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new P().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function wc(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,l=n*o;return(2*e-2*i+r+a)*l+(-3*e+3*i-2*r-a)*o+r*n+e}function Am(n,t){let e=1-n;return e*e*t}function Cm(n,t){return 2*(1-n)*n*t}function vm(n,t){return n*n*t}function is(n,t,e,i){return Am(n,t)+Cm(n,e)+vm(n,i)}function ym(n,t){let e=1-n;return e*e*e*t}function Im(n,t){let e=1-n;return 3*e*e*n*t}function _m(n,t){return 3*(1-n)*n*n*t}function xm(n,t){return n*n*n*t}function ss(n,t,e,i,s){return ym(n,t)+Im(n,e)+_m(n,i)+xm(n,s)}var cr=class extends We{constructor(t=new pt,e=new pt,i=new pt,s=new pt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Mo=class extends We{constructor(t=new P,e=new P,i=new P,s=new P){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(ss(t,s.x,r.x,a.x,o.x),ss(t,s.y,r.y,a.y,o.y),ss(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},hr=class extends We{constructor(t=new pt,e=new pt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new pt){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new pt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},bo=class extends We{constructor(t=new P,e=new P){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new P){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new P){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ur=class extends We{constructor(t=new pt,e=new pt,i=new pt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new pt){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},So=class extends We{constructor(t=new P,e=new P,i=new P){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new P){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(is(t,s.x,r.x,a.x),is(t,s.y,r.y,a.y),is(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends We{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new pt){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,l=s[a===0?a:a-1],c=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(wc(o,l.x,c.x,h.x,u.x),wc(o,l.y,c.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new pt().fromArray(s))}return this}},Ec=Object.freeze({__proto__:null,ArcCurve:_o,CatmullRomCurve3:xo,CubicBezierCurve:cr,CubicBezierCurve3:Mo,EllipseCurve:cs,LineCurve:hr,LineCurve3:bo,QuadraticBezierCurve:ur,QuadraticBezierCurve3:So,SplineCurve:dr}),wo=class extends We{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Ec[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],l=o.getLength(),c=l===0?0:1-a/l;return o.getPointAt(c,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,l=a.getPoints(o);for(let c=0;c<l.length;c++){let h=l[c];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Ec[s.type]().fromJSON(s))}return this}},Eo=class extends wo{constructor(t){super(),this.type="Path",this.currentPoint=new pt,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new hr(this.currentPoint.clone(),new pt(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new ur(this.currentPoint.clone(),new pt(t,e),new pt(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new cr(this.currentPoint.clone(),new pt(t,e),new pt(i,s),new pt(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new dr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(t+o,e+l,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,l){let c=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+c,e+h,i,s,r,a,o,l),this}absellipse(t,e,i,s,r,a,o,l){let c=new cs(t,e,i,s,r,a,o,l);if(this.curves.length>0){let u=c.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(c);let h=c.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},To=class n extends en{constructor(t=[new pt(0,-.5),new pt(.5,0),new pt(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],a=[],o=[],l=[],c=[],h=1/e,u=new P,d=new pt,p=new P,m=new P,A=new P,g=0,f=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-g,p.z=f*0,A.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case t.length-1:l.push(A.x,A.y,A.z);break;default:g=t[b+1].x-t[b].x,f=t[b+1].y-t[b].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),l.push(p.x,p.y,p.z),A.copy(m)}for(let b=0;b<=e;b++){let x=i+b*h*s,C=Math.sin(x),U=Math.cos(x);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*C,u.y=t[S].y,u.z=t[S].x*U,a.push(u.x,u.y,u.z),d.x=b/e,d.y=S/(t.length-1),o.push(d.x,d.y);let E=l[3*S+0]*C,T=l[3*S+1],_=l[3*S+0]*U;c.push(E,T,_)}}for(let b=0;b<e;b++)for(let x=0;x<t.length-1;x++){let C=x+b*t.length,U=C,S=C+t.length,E=C+t.length+1,T=C+1;r.push(U,S,T),r.push(E,T,S)}this.setIndex(r),this.setAttribute("position",new fe(a,3)),this.setAttribute("uv",new fe(o,2)),this.setAttribute("normal",new fe(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},fr=class n extends To{constructor(t=1,e=1,i=4,s=8){let r=new Eo;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var Sn=class n extends en{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,A=[],g=i/2,f=0;b(),a===!1&&(t>0&&x(!0),e>0&&x(!1)),this.setIndex(h),this.setAttribute("position",new fe(u,3)),this.setAttribute("normal",new fe(d,3)),this.setAttribute("uv",new fe(p,2));function b(){let C=new P,U=new P,S=0,E=(e-t)/i;for(let T=0;T<=r;T++){let _=[],v=T/r,w=v*(e-t)+t;for(let N=0;N<=s;N++){let D=N/s,B=D*l+o,j=Math.sin(B),z=Math.cos(B);U.x=w*j,U.y=-v*i+g,U.z=w*z,u.push(U.x,U.y,U.z),C.set(j,E,z).normalize(),d.push(C.x,C.y,C.z),p.push(D,1-v),_.push(m++)}A.push(_)}for(let T=0;T<s;T++)for(let _=0;_<r;_++){let v=A[_][T],w=A[_+1][T],N=A[_+1][T+1],D=A[_][T+1];(t>0||_!==0)&&(h.push(v,w,D),S+=3),(e>0||_!==r-1)&&(h.push(w,N,D),S+=3)}c.addGroup(f,S,0),f+=S}function x(C){let U=m,S=new pt,E=new P,T=0,_=C===!0?t:e,v=C===!0?1:-1;for(let N=1;N<=s;N++)u.push(0,g*v,0),d.push(0,v,0),p.push(.5,.5),m++;let w=m;for(let N=0;N<=s;N++){let B=N/s*l+o,j=Math.cos(B),z=Math.sin(B);E.x=_*z,E.y=g*v,E.z=_*j,u.push(E.x,E.y,E.z),d.push(0,v,0),S.x=j*.5+.5,S.y=z*.5*v+.5,p.push(S.x,S.y),m++}for(let N=0;N<s;N++){let D=U+N,B=w+N;C===!0?h.push(B,B+1,D):h.push(B+1,B,D),T+=3}c.addGroup(f,T,C===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},pr=class n extends Sn{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ai=class n extends en{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new P,d=new P,p=[],m=[],A=[],g=[];for(let f=0;f<=i;f++){let b=[],x=f/i,C=0;f===0&&a===0?C=.5/e:f===i&&l===Math.PI&&(C=-.5/e);for(let U=0;U<=e;U++){let S=U/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+x*o),u.y=t*Math.cos(a+x*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+x*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),g.push(S+C,1-x),b.push(c++)}h.push(b)}for(let f=0;f<i;f++)for(let b=0;b<e;b++){let x=h[f][b+1],C=h[f][b],U=h[f+1][b],S=h[f+1][b+1];(f!==0||a>0)&&p.push(x,C,S),(f!==i-1||l<Math.PI)&&p.push(C,U,S)}this.setIndex(p),this.setAttribute("position",new fe(m,3)),this.setAttribute("normal",new fe(A,3)),this.setAttribute("uv",new fe(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var gr=class n extends en{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],l=[],c=[],h=new P,u=new P,d=new P;for(let p=0;p<=i;p++)for(let m=0;m<=s;m++){let A=m/s*r,g=p/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(A),u.y=(t+e*Math.cos(g))*Math.sin(A),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),d.subVectors(u,h).normalize(),l.push(d.x,d.y,d.z),c.push(m/s),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=s;m++){let A=(s+1)*p+m-1,g=(s+1)*(p-1)+m-1,f=(s+1)*(p-1)+m,b=(s+1)*p+m;a.push(A,g,b),a.push(g,f,b)}this.setIndex(a),this.setAttribute("position",new fe(o,3)),this.setAttribute("normal",new fe(l,3)),this.setAttribute("uv",new fe(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var mr=class extends ri{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hc,this.normalScale=new pt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new on,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Bs(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Mm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ro=class extends Fi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vl,endingEnd:Vl}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ql:r=t,o=2*e-i;break;case Pl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case ql:a=t,l=2*i-e;break;case Pl:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(i-e)/(s-e),A=m*m,g=A*m,f=-d*g+2*d*A-d*m,b=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*m+1,x=(-1-p)*g+(1.5+p)*A+.5*m,C=p*g-p*A;for(let U=0;U!==o;++U)r[U]=f*a[h+U]+b*a[c+U]+x*a[l+U]+C*a[u+U];return r}},Vo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},qo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Bs(e,this.TimeBufferType),this.values=Bs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Bs(t.times,Array),values:Bs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Vo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ro(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case js:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Fr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return js;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Fr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Mm(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Fr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let m=0;m!==i;++m){let A=e[u+m];if(A!==e[d+m]||A!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=no;var oi=class extends nn{constructor(t,e,i){super(t,e,i)}};oi.prototype.ValueTypeName="bool";oi.prototype.ValueBufferType=Array;oi.prototype.DefaultInterpolation=js;oi.prototype.InterpolantFactoryMethodLinear=void 0;oi.prototype.InterpolantFactoryMethodSmooth=void 0;var Po=class extends nn{};Po.prototype.ValueTypeName="color";var Lo=class extends nn{};Lo.prototype.ValueTypeName="number";var Uo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Gn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Ar=class extends nn{InterpolantFactoryMethodLinear(t){return new Uo(this.times,this.values,this.getValueSize(),t)}};Ar.prototype.ValueTypeName="quaternion";Ar.prototype.InterpolantFactoryMethodSmooth=void 0;var li=class extends nn{constructor(t,e,i){super(t,e,i)}};li.prototype.ValueTypeName="string";li.prototype.ValueBufferType=Array;li.prototype.DefaultInterpolation=js;li.prototype.InterpolantFactoryMethodLinear=void 0;li.prototype.InterpolantFactoryMethodSmooth=void 0;var Do=class extends nn{};Do.prototype.ValueTypeName="vector";var No=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],m=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},bm=new No,Fo=class{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Fo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Te{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vr=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ma=new ue,Tc=new P,Rc=new P,ko=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new pt(512,512),this.map=null,this.mapPass=null,this.matrix=new ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ls,this._frameExtents=new pt(1,1),this._viewportCount=1,this._viewports=[new he(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Tc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Tc),Rc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Rc),e.updateMatrixWorld(),ma.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ma),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ma)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Oo=class extends ko{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},hs=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Te.DEFAULT_UP),this.updateMatrix(),this.target=new Te,this.shadow=new Oo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ko="\\[\\]\\.:\\/",Sm=new RegExp("["+Ko+"]","g"),Qo="[^"+Ko+"]",wm="[^"+Ko.replace("\\.","")+"]",Em=/((?:WC+[\/:])*)/.source.replace("WC",Qo),Tm=/(WCOD+)?/.source.replace("WCOD",wm),Rm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Qo),Vm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Qo),qm=new RegExp("^"+Em+Tm+Rm+Vm+"$"),Pm=["material","materials","bones","map"],Bo=class{constructor(t,e,i){let s=i||re.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},re=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(t){let e=qm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Pm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};re.Composite=Bo;re.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};re.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};re.prototype.GetterByBindingType=[re.prototype._getValue_direct,re.prototype._getValue_array,re.prototype._getValue_arrayElement,re.prototype._getValue_toArray];re.prototype.SetterByBindingTypeAndVersioning=[[re.prototype._setValue_direct,re.prototype._setValue_direct_setNeedsUpdate,re.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[re.prototype._setValue_array,re.prototype._setValue_array_setNeedsUpdate,re.prototype._setValue_array_setMatrixWorldNeedsUpdate],[re.prototype._setValue_arrayElement,re.prototype._setValue_arrayElement_setNeedsUpdate,re.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[re.prototype._setValue_fromArray,re.prototype._setValue_fromArray_setNeedsUpdate,re.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t0=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:zo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=zo);var $o=256,xr=null,ci=new Map,Ae=(n,t={})=>new mr({color:n,roughness:.55,metalness:.02,...t}),Um=new ai(1,24,16),Bi=(n,t,e,i)=>new ae(new fr(n,Math.max(.01,t-2*n),6,12),Ae(e,i)),cn=(n,t,e,i,s,r,a)=>{let o=new ae(Um,a);return o.position.set(n,t,e),o.scale.set(i,s,r),o};function Dm(){if(xr)return xr;let n=document.createElement("canvas");n.width=n.height=$o;let t=new or({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize($o,$o,!1);let e=new lr;e.add(new vr(16774368,9083504,1.25));let i=new hs(16773328,2);i.position.set(-2,4,5),e.add(i);let s=new hs(10477823,.9);s.position.set(3,2,-3),e.add(s);let r=new Ni(-1.1,1.1,1.95,-.25,.1,20);return r.position.set(0,0,8),xr={cv:n,r:t,scene:e,cam:r},xr}function Nm(n,t){let e=pe[t.top]||{color:"#ff7ab8"},i=pe[t.bottom]||{color:"#b89860"},s=pe[t.shoes]||{color:"#7a4a2a"},r=n!=="boy",a="#f7cba9",o=new Ne,l=new Ne;o.add(l);let c=Ae(a,{roughness:.6,emissive:a,emissiveIntensity:.1}),h=Ae(e.color),u=Ae(i.color),d=Ae(s.color,{roughness:.4}),p=Ae(r?"#6a3a1e":"#3a2416",{roughness:.4}),m=Bi(.27,.62,e.color);m.position.set(0,.86,0),l.add(m);let A=new ae(new Sn(.27,.25,.24,18),u);if(A.position.set(0,.56,0),l.add(A),r){let v=new ae(new Sn(.2,.36,.22,20),u);v.position.set(0,.5,0),l.add(v)}let g=cn(0,.88,-.3,.2,.27,.14,Ae("#c8803a"));l.add(g);let f=[];for(let v of[-1,1]){let w=new Ne;w.position.set(v*.12,.5,0);let N=Bi(.075,.42,a);N.position.y=-.2,N.material=c,w.add(N);let D=cn(0,-.44,.06,.11,.09,.17,d);if(w.add(D),!r||i.style==="shorts"){let B=Bi(.09,.2,i.color);B.position.y=-.06,w.add(B)}l.add(w),f.push(w)}let b=[];for(let v of[-1,1]){let w=new Ne;w.position.set(v*.33,1.1,0);let N=Bi(.065,.4,a);N.material=c,N.position.y=-.18,w.add(N);let D=Bi(.085,.2,e.color);D.position.y=-.06,w.add(D),w.add(cn(0,-.4,0,.075,.075,.075,c)),l.add(w),b.push(w)}let x=new Ne;x.position.set(0,1.3,0),l.add(x),x.add(cn(0,0,0,.34,.33,.32,c));let C=Ae("#2a1a10",{roughness:.2}),U=[];for(let v of[-1,1]){let w=new Ne;w.position.set(v*.125,.02,.29),w.add(cn(0,0,0,.075,.09,.03,Ae("#fff",{roughness:.2}))),w.add(cn(0,-.005,.02,.05,.062,.02,C)),w.add(cn(.015,.02,.035,.016,.016,.01,Ae("#fff",{emissive:16777215}))),x.add(w),U.push(w)}for(let v of[-1,1])x.add(cn(v*.2,-.09,.24,.07,.045,.03,Ae("#ff8a8a",{transparent:!0,opacity:.55})));let S=new ae(new gr(.075,.016,6,14,Math.PI*.8),Ae("#c04050"));S.position.set(0,-.1,.3),S.rotation.z=Math.PI*1.1,x.add(S);let E=t.hat||"hat_none",T=new ae(new ai(1,24,14,0,Math.PI*2,0,1.45),p);if(T.scale.set(.355,.36,.345),T.position.set(0,.03,-.01),x.add(T),r){let v=Bi(.07,.34,r?"#6a3a1e":"#3a2416",{roughness:.4});v.position.set(-.05,-.02,-.34),v.rotation.z=.2,x.add(v)}let _=pe[E];if(E==="hat_helmet"){let v=new ae(new ai(1,24,14,0,Math.PI*2,0,1.4),Ae(_.color));v.scale.set(.4,.34,.39),v.position.set(0,.08,0),x.add(v);let w=new ae(new Sn(.42,.42,.03,24),Ae(_.color));w.position.set(0,.09,0),x.add(w);let N=new ae(new Sn(.4,.4,.05,24),Ae(_.band));N.position.set(0,.12,0),x.add(N)}else if(E==="hat_cap"){let v=new ae(new ai(1,24,14,0,Math.PI*2,0,1.4),Ae(_.color));v.scale.set(.37,.3,.36),v.position.set(0,.1,0),x.add(v),x.add(cn(0,.1,.36,.2,.02,.17,Ae(_.shade)))}else if(E==="hat_crown"){for(let w=0;w<5;w++){let N=w/5*Math.PI*2,D=new ae(new pr(.06,.18,6),Ae(_.color,{metalness:.5,roughness:.25}));D.position.set(Math.cos(N)*.25,.37,Math.sin(N)*.25),x.add(D)}let v=new ae(new Sn(.27,.27,.08,20),Ae(_.color,{metalness:.5,roughness:.25}));v.position.y=.3,x.add(v)}else E==="hat_flower"&&["#ff8ac8","#ffd23a","#ff5a7a","#fff","#8ac8ff","#ff8ac8"].forEach((v,w)=>{let N=w/6*Math.PI*2;x.add(cn(Math.cos(N)*.3,.2,Math.sin(N)*.3,.07,.07,.07,Ae(v)))});return o.userData={body:l,legs:f,arms:b,head:x,eyes:U},o}function th(n,t,e,i,s,r){let{cv:a,r:o,scene:l,cam:c}=Dm(),h=s+JSON.stringify(r),u=ci.get(h);if(!u){if(ci.size>6){let f=ci.keys().next().value;l.remove(ci.get(f)),ci.delete(f)}u=Nm(s,r),ci.set(h,u),l.add(u)}for(let f of ci.values())f.visible=f===u;let d=u.userData,p=(i.phase||0)*Math.PI*2,m=i.dir||1;u.rotation.y=1*m;let A=0;if(i.wall)d.arms[0].rotation.set(0,0,2.6),d.arms[1].rotation.set(0,0,-2.6),d.legs[0].rotation.x=-.3,d.legs[1].rotation.x=.4,d.body.rotation.z=-.15*m;else if(i.air){let f=(i.vy||0)<0;d.arms[0].rotation.set(0,0,f?2.4:1.2),d.arms[1].rotation.set(0,0,f?-2.4:-1.2),d.legs[0].rotation.x=-.9,d.legs[1].rotation.x=.5,d.body.rotation.z=0}else{let f=Math.sin(p);d.legs[0].rotation.x=f*.9,d.legs[1].rotation.x=-f*.9,d.arms[0].rotation.set(-f*.8,0,.12),d.arms[1].rotation.set(f*.8,0,-.12),A=Math.abs(Math.cos(p))*.05,d.body.rotation.z=0}d.body.position.y=A,d.body.rotation.x=i.air?0:.08;let g=i.blink?.12:1;for(let f of d.eyes)f.scale.y=g;o.render(l,c),n.drawImage(a,t-1.1,e-1.95,2.2,2.2)}var eh={jungle:{top:"#4f9aa6",mid:"#9cc6c0",low:"#c4d8c0",sun:"#f2f4e0",far:"#5f8f94",farMist:"#9cbfbc",mid1:"#2c5440",mid2:"#213f33",near:"#132e22",vine:"#1f4430"},ruins:{top:"#6aa79a",mid:"#c9d9b4",low:"#f3c47f",sun:"#ffe7b0",far:"#86a397",farMist:"#d6e2c8",mid1:"#5f7a5c",mid2:"#46604a",near:"#22432c",vine:"#2f5a34"},temple:{top:"#e7895a",mid:"#f7b973",low:"#ffd98a",sun:"#fff4cc",far:"#c58a6a",farMist:"#f6caa0",mid1:"#a26a45",mid2:"#7c4f33",near:"#3b4a26",vine:"#4a5a2a"}};function zi(n){let t=n>>>0;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Mr(n,t){let e=document.createElement("canvas");return e.width=Math.max(1,Math.round(n)),e.height=Math.max(1,Math.round(t)),e}function nh(n,t,e,i){let s=zi(e),r=0;for(let a=1;a<=5;a++){let o=s()*Math.PI*2,l=i/(a*.9)*(.6+s()*.5);r+=Math.sin(n/t*Math.PI*2*(a+(a>2?1:0))+o)*l}return r}var br=class{constructor(t){var e;this.theme=t,this.c=(e=eh[t])!=null?e:eh.jungle}setPics(t){let e=t==null?void 0:t["sky_"+this.theme],i=t==null?void 0:t["sky_"+this.theme+"2"];this.pic=(e&&i?Math.random()<.5?e:i:e||i)||null}build(t,e){this.w=t,this.h=e;let i=this.c,s=Mr(t,e),r=s.getContext("2d"),a=r.createLinearGradient(0,0,0,e);a.addColorStop(0,i.top),a.addColorStop(.55,i.mid),a.addColorStop(1,i.low),r.fillStyle=a,r.fillRect(0,0,t,e);let o=t*.78,l=e*.42,c=r.createRadialGradient(o,l,0,o,l,Math.max(t,e)*.6);c.addColorStop(0,"rgba(255,240,200,0.95)"),c.addColorStop(.08,"rgba(255,230,170,0.6)"),c.addColorStop(.4,"rgba(255,200,140,0.15)"),c.addColorStop(1,"rgba(255,200,140,0)"),r.fillStyle=c,r.fillRect(0,0,t,e),r.fillStyle=i.sun,r.beginPath(),r.arc(o,l,Math.min(t,e)*.06,0,Math.PI*2),r.fill(),r.save(),r.globalCompositeOperation="lighter";for(let d=0;d<9;d++){let p=-Math.PI*.95+d*.22;r.fillStyle="rgba(255,235,190,0.06)",r.beginPath(),r.moveTo(o,l),r.lineTo(o+Math.cos(p-.05)*t*2,l+Math.sin(p-.05)*t*2),r.lineTo(o+Math.cos(p+.05)*t*2,l+Math.sin(p+.05)*t*2),r.fill()}r.restore();let h=zi(3);for(let d=0;d<6;d++){let p=h()*t,m=e*(.08+h()*.25);r.fillStyle="rgba(255,255,255,0.35)";for(let A=0;A<4;A++)r.beginPath(),r.ellipse(p+(A-1.5)*e*.035,m+A%2*e*.01,e*.05,e*.025,0,0,Math.PI*2),r.fill()}if(this.pic){let d=this.pic.naturalWidth,p=this.pic.naturalHeight,m=Math.max(t/d,e/p);r.drawImage(this.pic,(t-d*m)/2,(e-p*m)/2,d*m,p*m);let A=r.createLinearGradient(0,0,0,e*.25);A.addColorStop(0,"rgba(10,20,20,0.32)"),A.addColorStop(1,"rgba(10,20,20,0)"),r.fillStyle=A,r.fillRect(0,0,t,e*.25)}this.sky=s;let u=Math.max(t*1.5,e*1.6);this.layers=[{img:this._far(u,e),speed:.06},{img:this._mid(u,e),speed:.2},{img:this._near(u,e),speed:.45}]}_far(t,e){let i=this.c,s=Mr(t,e),r=s.getContext("2d"),a=this.theme==="jungle"?1.6:1;for(let[l,c,h,u,d]of[[.5,.12*a,i.farMist,11,.8],[.6,.14*a,i.far,17,.9]]){r.beginPath(),r.moveTo(0,e);for(let p=0;p<=t;p+=6){let m=Math.abs(nh(p,t,u,1))**1.6;r.lineTo(p,e*l-m*e*c*2.2+nh(p,t,u+1,e*.02))}r.lineTo(t,e),r.closePath(),r.globalAlpha=d,r.fillStyle=h,r.fill(),r.globalAlpha=1}if(this.theme==="jungle"||this.theme==="ruins"){let l=zi(5);for(let c=0;c<4;c++){let h=l()*t,u=e*(.3+l()*.15);r.fillStyle="rgba(255,255,255,0.55)",r.fillRect(h,u,Math.max(2,t*.003),e*.25)}}if(this.theme==="temple"){let l=zi(9);for(let c=0;c<2;c++){let h=t*(.25+c*.5)+l()*t*.1,u=e*.62;r.fillStyle="rgba(160,100,70,0.55)";for(let d=0;d<6;d++){let p=e*(.34-d*.05);r.fillRect(h-p/2,u-(d+1)*e*.035,p,e*.036)}}}let o=r.createLinearGradient(0,e*.45,0,e*.8);return o.addColorStop(0,this.theme==="jungle"?"rgba(200,228,224,0)":"rgba(255,245,225,0)"),o.addColorStop(1,this.theme==="jungle"?"rgba(200,228,224,0.6)":"rgba(255,245,225,0.6)"),r.fillStyle=o,r.fillRect(0,e*.45,t,e*.55),s}_mid(t,e){let i=this.c,s=Mr(t,e),r=s.getContext("2d"),a=zi(this.theme.length*31),o=e*.72;if(this.theme==="jungle")for(let l=0;l<26;l++){let c=l/26*t+a()*30,h=e*(.07+a()*.11);r.fillStyle=i.mid2,r.fillRect(c-3,o-h,6,h),r.fillStyle=l%2?i.mid1:i.mid2;for(let u=0;u<4;u++)r.beginPath(),r.arc(c+(a()-.5)*e*.06,o-h-a()*e*.04,e*(.03+a()*.03),0,Math.PI*2),r.fill()}else{for(let l=0;l<9;l++){let c=l/9*t+a()*t*.05,h=e*(.06+a()*.06),u=e*(.2+a()*.25);r.fillStyle=l%2?i.mid1:i.mid2,r.fillRect(c,o-u,h,u),r.beginPath(),r.moveTo(c,o-u),r.lineTo(c+h*.3,o-u-e*.03),r.lineTo(c+h*.6,o-u+e*.01),r.lineTo(c+h,o-u-e*.02),r.lineTo(c+h,o-u),r.fill(),a()<.5&&(r.fillRect(c+h,o-u*.75,h*1.4,e*.03),r.fillRect(c+h*2.4,o-u*.75,h*.6,u*.75))}for(let l=0;l<14;l++){let c=a()*t;r.fillStyle=this.theme==="temple"?"#5d6d34":"#3f6b45",r.beginPath(),r.arc(c,o-e*(.1+a()*.08),e*(.05+a()*.03),0,Math.PI*2),r.fill()}}return r.fillStyle=i.mid2,r.fillRect(0,o,t,e-o),r.fillStyle=this.theme==="jungle"?"rgba(170,210,205,0.2)":"rgba(255,235,200,0.18)",r.fillRect(0,0,t,e),s}_near(t,e){let i=this.c,s=Mr(t,e),r=s.getContext("2d"),a=zi(this.theme.length*77),o=e*.82;for(let l=0;l<40;l++){let c=a()*t,h=e*(.08+a()*.1),u=-Math.PI/2+(a()-.5)*1.6;r.fillStyle=l%3?i.near:i.mid2,r.beginPath(),r.ellipse(c+Math.cos(u)*h*.5,o+Math.sin(u)*h*.5,h*.5,h*.16,u,0,Math.PI*2),r.fill()}r.fillStyle=i.near,r.fillRect(0,o,t,e-o),r.strokeStyle=i.vine,r.lineWidth=Math.max(2,e*.006);for(let l=0;l<10;l++){let c=a()*t,h=e*(.08+a()*.18);r.beginPath(),r.moveTo(c,0),r.quadraticCurveTo(c+e*.03,h*.5,c,h),r.stroke(),r.fillStyle=i.vine;for(let u=0;u<4;u++)r.beginPath(),r.ellipse(c+(u%2?6:-6),h*(u+1)/5,e*.012,e*.006,u%2?.5:-.5,0,Math.PI*2),r.fill()}return s}draw(t,e){t.drawImage(this.sky,0,0);for(let i of this.layers){let s=i.img.width,r=-(e*i.speed%s);r>0&&(r-=s);for(let a=r;a<this.w;a+=s)t.drawImage(i.img,Math.floor(a),0)}}};function ih(n,t){let e=(n||"./").replace(/\/?$/,"/");return Promise.all(t.map(i=>new Promise(s=>{let r=new Image,a=!1,o=l=>{a||(a=!0,s([i,l]))};r.onload=()=>o(r.naturalWidth>0?r:null),r.onerror=()=>o(null),setTimeout(()=>o(null),6e3),r.src=`${e}art/${i}.webp`}))).then(i=>Object.fromEntries(i))}function sh(n,t,e={}){let i=n.prototype.play,s=n.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let d=0;d<c.length;d++)h[d]=c.charCodeAt(d);let u=a.ctx.decodeAudioData(h.buffer,d=>{a._smp[o]=d},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(n.prototype.unlock=function(...a){let o=s.apply(this,a);return r(this),o}),n.prototype.play=function(a,o){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[a];if(c){let h=l.createBufferSource(),u=l.createGain();h.buffer=c,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return i.call(this,a,o)}}function rh(n,{gain:t=.5,file:e="music.mp3"}={}){let i=n.prototype.unlock,s=n.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let l=a.ctx;fetch(o).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(a.ctx!==l)return;let h=l.createBufferSource(),u=l.createGain();h.buffer=c,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||l.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),s&&s.call(a,null)}).catch(()=>{a._song=null})}n.prototype.unlock=function(...a){let o=i?i.apply(this,a):void 0;return r(this),o},s&&(n.prototype.setTune=function(a){if(!this._song)return s.call(this,a)})}var ah={jump:"data:audio/mpeg;base64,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",coin:"data:audio/mpeg;base64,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",relic:"data:audio/mpeg;base64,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Fx5Gi7USNMWjVpERRMMFESj7RJFoLIkgM9Ek4CEoUAoVAWBRGAgmZCRIGSQV/X0BRAVIhJP8JEXeZCUBCxrb8VARNUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE5QOI5VcSR6CjQZSaYgTzDepVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE0oPNEIb2R7DMwAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",stomp:"data:audio/mpeg;base64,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eqHonTtQYeRJ3F4AgAEEkJaA5oIGbpBH0Q2zWHfJoPVeNx9e2rbPBPk0O9H31Ll0P9hGj7fpyadf9UJ2WrzdOfrs7mPqx5+2nF1OqIOPwwpdhMBD8elyLCIc7VKbLzNwuxE2LC1gZW2Vo6uIeH+aWE86rK6WbcppZm4J5rKClgYyjfflKz9vhlseYC46k73f0J+Cab/AOnv/+zjElwMJKVccbCRBAV4uIcmElPCm7Lf/eVdt9T+d1vsG35flVeQfAQuhSAoHwgAcEpgPxKTmhOKpwOIlZTy1Gws4uFy32TTFkTrVT6idcbNGlwka1onGuZ/+BSQ/FEYFJAyROvaPZ/1kh6dZEJf//hVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEqAEI6VcbQxhBQWKaYoj0jNFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEuYPJQID4JjDBQAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",hurt:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABIAABAIABoaGhoaKCgoKCgoNTU1NTVDQ0NDQ0NQUFBQUF5eXl5eXmtra2treXl5eXl5hoaGhoaUlJSUlJShoaGhoaGvr6+vr7y8vLy8vMrKysrK19fX19fX5eXl5eXy8vLy8vL//////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkA8AAAAAAAAAQCBH4FFEAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAKECtodMGAAaIpLX8wcAEAApOBfhIBoBAGhMWOX+iwwMFixYBgbg+D4PggCAIAgCYPg+D4fcCAIAgCYPn8EPy4PggCAIO+7pB8HwfD4IAgCFP//0icHwfD4ABAEMuD4fAAAAEkM2NGeagHAoEAgAAO6AKcfwFijyBAwogAzMubVTJUL7Tze0cn4FQDXc9xJHQiHSQ6aY4TCkagtHyA6cexriMD4vNLf/x4bCkHpA3//46c53NNT///NYdOOOU03/////zrDoUVBQAAQ25I5I2AEDP/+zjEBQALJIFfvZMAMZydK/WNGC66ilKF1Gncc+aKTFUTlWr/pr/7qy0pf0mh+5M2iWjkl59jZ9K7bnbf6++PvzS3WJQ5xofESM2DpQIrYs4dBxAI5EAzTNeUvFb7EL1arhi0gAAVuSy2VsAGeKAsmUKcuAjI4C6C9GkuLZV2zWBoOIrnbCLAsUBkB2dSGk78BJ3ecfN1zEoqtdIrnbhsO/h81DfJUGb8KX3+Rf/7vkKwkyfY67Dc0PE6TCLlvIyHayXcp0g+c18qqhUABC2W22yNgBcJvFH/+zjEBgAMMOldrBhu8XwgqLWuDKymcwArCSGNnwyA4OJxZ3K7xSO1GiPwFVUHtQRriUSrZ8kGikKDINem9J9gaFQTx3z0gVMgEuhhcZrf/8vmRz8o6COhdsULgsaCpE0W6Rke5KB/Psu+8AAANyTa2QAGjimekhAUy4g6Swy7IxchDx4eAQ7VQLQSZruFLPXrE5vGtODxwkeGThJldgFpRBbD9Q6RcM3/1Yo6/vAMQ+v+hqZ////nDYTsGMqS/ScjLMsLadXDqzqFmrQAFtBhwZxjuWpnMNT/+zjEBwMMZNsqTqRswYOUJEXfDLhxgaZhIfx3yBR9VbZtOMJj+LooCZiUChEG9FOFg8AMV6VFl+sdrFYFM2CjFqwVc16DE0Kh1JWH4YM8mjIUmWkcSAnmf1cm+H5ueuUPBSGx4uX+Zu1VNAalmkaKhOYeHWYUxobeqaYiCiDUUzG/TGMoUAcwXQPjAXCsMEcBFBJEXEooehh/N0lSi+Svplc7LI3c1cAM4xbEbW7N0VZwpcf7lOHsQI3E0ecAr7y0tO3//K9uuv+763/Hw2ohTGjuMODcwej/+zjEBoMLQKcmThhvAYIaY4XdjPDzs7JMapwxlHDPQiA1WMLIk0KByIGtHdl/I73uUee6RiAooawQqKg7X13gpKnEJu6VPkQ/0NVdo/TzgPKtaCHyCVnUdP//X+v3fykx7CANg1vNIS/NLhBM1BXNUjHNKy0OzXOMU+6PlcjAXU1RzO6EgUYv5PXL7eXpZG92L8uqUeVaNQfUj45oecTk0BIcW8dI6t5usf5T/kMy7//w/heX/cZxFrNT9rG5ijFfpoUwDFAYzTxszFQCzCALTdQ7jYorzUL/+zjECoPLzJscLuxngWcJY4HdpJiHzm9DBy8PsLT7yUyU9Fh5+5iQxlg9LSRitMVsJXViUusuTTz76NN/p5OvBb0KWdy8tHXC5yHhyKAFbU0w/bl+f1HEoJer7btVBilPRjidxgELpiYRRk+jxpOWJ80kYleG8AZu8kAhg40FAAArDEmSMDBA0zBCaiRl2R6CJRqrSeoy8as+gyLgU/Hjg2kNCAsNZjkPTOKamUSmxFNUl3Jq5z10KnAP8BBeFNLGzAA01qRTZcMNhzM/oUQN9CZuD0cMejL/+zjED4NKwKMcLfEDQUWX44XDCdAkBMKqw9F3xckUPNh3PFgXxRtwww72/EVWGrczX1osxdje0+tavtvsfOmmevXK2d665L1199/oMbFRJgV+GbC2IlSLGUyYSDH4YMWQc0YJDIwxIlUDkouRy3HqXYbe5PXQGWcSJ+koEqCfPm6JZC7tJUuwdqOZkaofKb9O+F+mm3vLSXet6f1dFTANtjA0E+zG4wM3hIzAVgyQGF4YYhlpmpBmfxaZ7IA89Q8PB2hIS2suEpfTGUz941aKpGCOyJMgrtn/+zjEHQIKFL0cLjBLATqRZJ2zCZhZr2PRWVle5uVkCJt/04L7lVcjrcv/UEptEugxhcLOjwMIRExIuNACDHfVIgxcGNISDAAMeRHFn7xSZGmgm7ZN85hNs0E6XkV61305LMNhHxJYqp9y+Rn/L2eqm31fbd7e79115RUAJTaRdBuB4Z4dBg8YGKGMmYYVAa9EUYYOHeQIaEBWNR3s5mutKO5ykFDCnTI/yje9m3rSi0BJjyK2Jiv3o+c0fct3//bd//FNaLJuEkIGKmIj4NEjxGiGeHTgSWH/+zjELoIJLJkk7eBGwQ0TJWmQjaTYOEPIqv/QXOiMYknUc3SsxOhTxvlm+fnVKZ0supkVkDU/eWpttVTTb/tt9P3f/2IQhrfmPhoTB4xoCwwamGxqYUpZjB2mOggY0LpcgIBSzbFGaUA6MHOLdzcAxeJ5BnCK9Vme2ejf21YGyIDYtqB6vU8r99/tsW5NNv/7tv/oBKADgOAc6GV6qhNgY/Zj5SDKbxIKYQeSAFWuvn6waIga7MU89LUevc/uxf97KpXza8FR96vu1dmt3/VRZet3/9t66i3/+zjESYMJ4JkaLhhMwQkTJA2dCJi0TKDkGQc6TlSEGAo2n9x2AhGIVJpWDKaVXor9qJV3o+9Cmeur/3y2I+MbJQtdpkbdVP6uj1f/osuV0ei0FBsKLxlzKxwUiGhZqHpiupoWhK4EIBVjtkiaocS02Uz3oZlRiUdEK7fozN/pWGuo/dfop1dUjq+StV/ZeuuS//3rtgSQCoDqMEqfcRlIau+abEZ00AgLTEANies9jA/2yc9hZEVUwTxZYeJLLE3oYpLQJOOqp59Ty1Ntqn6bbVuRTbqfpt3/+zjEYgMHuIsmbWBBAQwRY4mjCVBu/5DC7NYCC4VehkWVhQIKAjRBzmmHGukRkqoyQSUUWkJsgxWpmDqRnJDqh/I8p6bz5/2XDybwv8G1vZeVk7Z5Xp5dyWJt7yv3Lcq3/0WrBSIKgB5CSkoRnZKiGCITFPR5BAzu1RjXuAe1lcM2dVVGR1pnPbNKw5H7ZDkU+b8Q2HcrZYP6P/Ravo7LtNH/tL10gIEMjTC20JhheYoJBSQYc8i2tRjlKDgzQoDJ2oTaBU9mMdloMybVbVdPnjc2xkVNkZX/+zjEgwMJHEkcbGhkwSSTI0mTDUgI+376CV+P33azUTi7O4tTJWXftt9FCquK2SWiU4CzzZpu5E18AWcPMxQIAJqBWMnM8Ixwc+eRGZ2a5aXJi+GKpHkbO+Ek9lZ7uU9H2f7rl/3qs9btP+Q59YABYatl0GZNFcB6zc1sbcKRZrqQ/HqooBk6W0o7x23myx5nMbDMexzttRwXLx+3tbNx+KyM9fcuyzX0Xa/bv9Fwq9dtE5qVJJAcoHKeNlIu1MG0ywLhlkyV3n01tjeutUo29Ae8PdmuLuL/+zjEm4MIRKMebJiqgS8aYwWjCXD0WrZqstvXLWW/omr1yO06u6ujuXyBV7HslZMIgBqgW17FKpXL4n6gaUShOSRKHkilrM/43PlLM9AmtaonUE/uwjXp2oR6jN8To+E166Dadv04zyRsNPNJeWkUsnFUtJOqOz1iFhIakq4TQ2p0pc4IjexB2hBtuzKpS1FzrdG8c5uC4nvKLnIJQ6dpLOusNj9nSPsJ9ZJGhrkNjrjFkVRvFoFu6T75NamSE2DX2UCB4tboZcFRd43nIOjQzbbLDfypvk7/+zjEtgMH5IUgbCRoARiUYwmDCZiOr82bi+VqBIxyNRNSs5kd10FU9mJcMouYXK4x02jHcPUov+zKxlej8blMbo8XGEblFiomhyNV9Jy6w/nD+1Fhaj9nwzRs7wpdsz6PpxW4rjBfV8CNEh+C3QV0vCC01G9JRrbdtf/f8j73bi/LpxZ7Fo/LJjYABYRj3AhRoPDAFCyMaOZPCWcw19z3i8aH1UIoj9n1lnRItKEH82nKaCBVuLR4n8Zf1fm1h0iwG/V7y3kYP3BtWMH8xWgczxHjLc7pXv//+zjE1IMHwFMcZ6RHAUGe4szzCVg8z8H/hTDcEUDe95zXWujNu1sgNdVsA0m8WABBGFaXgg0DGL/furAF18jgQpLFt90cUBc1xd3MFMaeoWj8ZYRMzjZ4bJmNzffm4ahKDTL2z+BiJEOw5EYcaw4nAeakgx2bf9JomMN8akCunkyeVmXjueBTe5rYkxvXhNkutPo9o9st7PGzSzJfWsenzr//7c2eDNi6EQ//7TtrybEOPb3xfX3rOv90/+f//i/v5czf///4pTWu9javvcDVYFIsEgsGg1H/+zjE7oOPWWkEDCyxyUQqoYT0lWCojCAAAABRxAh0Wc/5iCa/qYw1/nPoZttol/moiOEkZ1/rEBS1A5PMw7/+081GQoktBNP9N//+Ahl30z0JhdQvRnKZ2rhTf///hg1M2To4PoyRBd06sZs1rVW7Z/////4u5D+Tj/w3D7iQ5Y1+W9ZVv+r//////8vr25ZSclcbt0lixL55ev+HwQMpBAEwf2VHhKpMQU1FMy4xMDCqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjE6gAM9OMKVPQACoQzIscy8AKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjExwATTQU7uYwAAAAANIOAAASqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",win:"data:audio/mpeg;base64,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"};var Fm="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",xe=null,Sr=!1;function oh(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function tl(){oh(),Sr=!0;try{if(xe||(xe=document.createElement("audio"),xe.src=Fm,xe.loop=!0,xe.preload="auto",xe.setAttribute("playsinline",""),xe.setAttribute("webkit-playsinline",""),xe.setAttribute("x-webkit-airplay","deny"),xe.volume=.01,xe.addEventListener("pause",()=>{Sr&&!document.hidden&&setTimeout(()=>Sr&&xe.paused&&xe.play().catch(()=>{}),300)})),xe.paused){let n=xe.play();n&&n.catch&&n.catch(()=>{})}}catch{}}function lh(){Sr=!1;try{xe&&!xe.paused&&xe.pause()}catch{}}function ch(n,t){oh();try{n.addEventListener("statechange",()=>{n.state==="interrupted"&&!t()&&!document.hidden&&n.resume().catch(()=>{})})}catch{}}var Xe=n=>440*Math.pow(2,(n-69)/12),hh=[[74,.5],[78,.5],[81,.5],[78,.5],[83,.5],[81,.5],[78,1],[76,.5],[78,.5],[74,.5],[71,.5],[74,2],[81,.5],[83,.5],[86,.5],[83,.5],[81,.5],[78,.5],[81,1],[78,.5],[76,.5],[74,.5],[76,.5],[78,2],[74,.5],[74,.5],[78,.5],[81,.5],[86,1],[83,.5],[81,.5],[78,.5],[81,.5],[83,.5],[81,.5],[78,2],[83,.5],[86,.5],[88,.5],[86,.5],[83,.5],[81,.5],[78,1],[76,.5],[78,.5],[81,.5],[76,.5],[74,2]],km=[[38,[62,66,69]],[35,[59,62,66]],[43,[59,62,67]],[45,[61,64,69]],[38,[62,66,69]],[43,[59,62,67]],[40,[59,64,67]],[45,[61,64,69]]],Om=96,Bm=[112,118,124],zm=[0,-2,3],Gi=class{constructor(){this.ctx=null,this.muted=!1,this.mode="off",this.level=0,this._timer=null,this.streak=0,this.streakT=0}unlock(){if(tl(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;ch(this.ctx,()=>!!(this.held||this._held)),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,i.attack.value=.003,i.release.value=.2,this.master.connect(i).connect(e.destination),this.music=e.createGain(),this.music.gain.value=.36,this.music.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master);let s=e.createDelay(.6);s.delayTime.value=.27;let r=e.createGain();r.gain.value=.25;let a=e.createGain();a.gain.value=.2;let o=e.createBiquadFilter();o.type="lowpass",o.frequency.value=2600,this.music.connect(s),s.connect(o).connect(r).connect(s),o.connect(a).connect(this.master);let l=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate),c=l.getChannelData(0);for(let h=0;h<c.length;h++)c[h]=Math.random()*2-1;this.noiseBuf=l,this._timer=setInterval(()=>this._schedule(),30),this.mode!=="off"&&this.setMode(this.mode,this.level,!0)}this.ctx.state!=="running"&&!this.held&&(this._silentTick(),this._mediaKick(),this.ctx.resume())}get on(){return!!this.ctx&&this.ctx.state==="running"}_mediaKick(){if(!this._kicked)try{let t=new Audio("data:audio/wav;base64,UklGRkQDAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YSADAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==");t.volume=.01;let e=t.play();e&&e.then&&e.then(()=>{this._kicked=!0}).catch(()=>{})}catch{}}_silentTick(){try{let t=this.ctx,e=t.createBuffer(1,1,t.sampleRate),i=t.createBufferSource();i.buffer=e,i.connect(t.destination),i.start(0)}catch{}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){lh(),this.held=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){tl(),this.held=!1,this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}setMode(t,e=0,i=!1){var s,r;this.mode===t&&this.level===e&&!i||(this.mode=t,this.level=e,this.ctx&&(this.tempo=t==="level"?(s=Bm[e])!=null?s:112:Om,this.key=t==="level"&&(r=zm[e])!=null?r:0,this.step=0,this.nextTime=this.ctx.currentTime+.12,this.mi=0,this.mt=this.nextTime))}dispose(){clearInterval(this._timer),this.ctx&&this.ctx.close(),this.ctx=null}_tone(t,e,i,s,r,a,o=.004,l="exp"){let c=this.ctx,h=c.createOscillator();h.type=t,h.frequency.setValueAtTime(e,i);let u=c.createGain();return u.gain.setValueAtTime(1e-4,i),u.gain.exponentialRampToValueAtTime(r,i+o),l==="exp"||u.gain.setValueAtTime(r,i+s*.8),u.gain.exponentialRampToValueAtTime(1e-4,i+s),h.connect(u).connect(a),h.start(i),h.stop(i+s+.05),h}marimba(t,e,i=.16,s=this.music){let r=Xe(t);this._tone("sine",r,e,.55,i,s,.003),this._tone("sine",r*4,e,.09,i*.4,s,.002),this._tone("sine",r*10,e,.025,i*.12,s,.001)}kalimba(t,e,i=.08,s=this.music){let r=Xe(t);this._tone("sine",r,e,.9,i,s,.002),this._tone("sine",r*5.95,e,.06,i*.25,s,.001)}flute(t,e,i,s=.05,r=this.music){let a=this.ctx,o=Xe(t),l=a.createOscillator();l.type="triangle",l.frequency.value=o;let c=a.createOscillator();c.frequency.value=5;let h=a.createGain();h.gain.value=o*.006,c.connect(h).connect(l.frequency);let u=a.createGain();u.gain.setValueAtTime(1e-4,e),u.gain.linearRampToValueAtTime(s,e+.08),u.gain.setValueAtTime(s,e+i*.75),u.gain.linearRampToValueAtTime(1e-4,e+i),l.connect(u).connect(r),l.start(e),c.start(e),l.stop(e+i+.05),c.stop(e+i+.05),this._noise(e,Math.min(.15,i),s*.25,"bandpass",o*2,2,r)}bass(t,e,i,s=.18,r=this.music){let a=this.ctx,o=a.createOscillator();o.type="triangle",o.frequency.value=Xe(t);let l=a.createBiquadFilter();l.type="lowpass",l.frequency.setValueAtTime(900,e),l.frequency.exponentialRampToValueAtTime(220,e+i);let c=a.createGain();c.gain.setValueAtTime(1e-4,e),c.gain.exponentialRampToValueAtTime(s,e+.01),c.gain.exponentialRampToValueAtTime(1e-4,e+i),o.connect(l).connect(c).connect(r),o.start(e),o.stop(e+i+.05)}drum(t,e,i,s,r,a=this.music){let o=this.ctx,l=o.createOscillator();l.frequency.setValueAtTime(t,i),l.frequency.exponentialRampToValueAtTime(e,i+s);let c=o.createGain();c.gain.setValueAtTime(r,i),c.gain.exponentialRampToValueAtTime(1e-4,i+s),l.connect(c).connect(a),l.start(i),l.stop(i+s+.03),this._noise(i,.02,r*.3,"bandpass",t*4,1,a)}_noise(t,e,i,s,r,a=1,o=this.sfx,l){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;let u=c.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,t),l&&u.frequency.exponentialRampToValueAtTime(l,t+e),u.Q.value=a;let d=c.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(i,t+Math.min(.008,e/4)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(d).connect(o),h.start(t,Math.random()*.5),h.stop(t+e+.05)}_slide(t,e,i,s,r,a,o=this.sfx){let l=this.ctx,c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,s),c.frequency.exponentialRampToValueAtTime(i,s+r);let h=l.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(a,s+.012),h.gain.exponentialRampToValueAtTime(1e-4,s+r),c.connect(h).connect(o),c.start(s),c.stop(s+r+.05)}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||this.mode==="off")return;let e=t.currentTime+.2,i=60/this.tempo,s=this.mode==="level",r=this.key;for(;this.nextTime<e;){let a=this.nextTime,o=this.step%128,l=Math.floor(o/16),c=o%16,[h,u]=km[l];s?((c===0||c===10)&&this.bass(h+r,a,i*.9),(c===6||c===12)&&this.bass(h+r+7,a,i*.5,.12),(c===0||c===8)&&this.drum(150,70,a,.18,.32),(c===3||c===6||c===11||c===14)&&this.drum(420,300,a,.08,.14),c===12&&this.drum(260,180,a,.12,.2),this._noise(a,.035,c%4===2?.05:.025,"highpass",6500,.8,this.music),c%4===0&&this.kalimba(u[c/4%3]+12+r,a,.045)):(c===0&&this.bass(h+r,a,i*1.8,.1),c%4===0&&this.kalimba(u[c/4%3]+12+r,a,.06),(c===0||c===8)&&this.drum(140,80,a,.2,.12)),this.step++,this.nextTime+=i/4}for(;this.mt<e;){let[a,o]=hh[this.mi%hh.length];s?(this.marimba(a+r,this.mt,.13),o>=2&&this.flute(a+r+12,this.mt,o*i*.9,.035)):this.marimba(a+r,this.mt,.08),this.mt+=o*i,this.mi++}}play(t,e){if(typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t),!this.ctx||this.ctx.state!=="running")return;let i=this.ctx.currentTime+.004,s=this.sfx;switch(t){case"jump":this._slide("triangle",330,720,i,.16,.12),this._slide("sine",660,1300,i,.1,.04);break;case"kick":this._noise(i,.05,.15,"lowpass",1500),this._slide("square",400,900,i,.12,.06);break;case"land":this._noise(i,.06,e?.18:.08,"lowpass",600);break;case"step":this._noise(i,.03,.035,"lowpass",900);break;case"coin":{let r=this.ctx.currentTime;this.streak=r-this.streakT<.6?Math.min(this.streak+1,12):0,this.streakT=r;let a=88+[0,2,4,7,9,12,14,16,19,21,24,26,28][this.streak];this._tone("sine",Xe(a),i,.25,.1,s),this._tone("sine",Xe(a+12),i+.04,.2,.06,s),this._tone("square",Xe(a+7),i,.05,.015,s);break}case"relic":[81,86,90,93,98].forEach((r,a)=>this.kalimba(r,i+a*.07,.12,s)),this._noise(i,1.2,.05,"highpass",6e3,.7,s),this.flute(93,i+.35,.8,.06,s);break;case"allRelics":[74,78,81,86,90,93].forEach((r,a)=>this.marimba(r,i+a*.08,.16,s)),[62,66,69].forEach(r=>this.flute(r+12,i+.5,1.2,.05,s));break;case"stomp":this._slide("sine",500,120,i,.18,.2),this._noise(i,.08,.15,"lowpass",1200),this._tone("sine",Xe(84),i+.06,.15,.06,s);break;case"hurt":{let r=this.ctx,a=r.createOscillator();a.type="triangle",a.frequency.setValueAtTime(420,i),a.frequency.exponentialRampToValueAtTime(180,i+.35);let o=r.createOscillator();o.frequency.value=14;let l=r.createGain();l.gain.value=25,o.connect(l).connect(a.frequency);let c=r.createGain();c.gain.setValueAtTime(1e-4,i),c.gain.exponentialRampToValueAtTime(.16,i+.01),c.gain.exponentialRampToValueAtTime(1e-4,i+.38),a.connect(c).connect(s),a.start(i),o.start(i),a.stop(i+.4),o.stop(i+.4);break}case"fall":this._slide("sine",900,160,i,.7,.1);break;case"respawn":[79,83,86,91].forEach((r,a)=>this.kalimba(r,i+a*.05,.08,s));break;case"shield":[74,81,86,93].forEach((r,a)=>this.kalimba(r,i+a*.03,.08,s)),this._slide("sine",300,900,i,.4,.06);break;case"shieldPop":this._noise(i,.2,.2,"highpass",3e3,.7),this._tone("sine",Xe(98),i,.3,.07,s);break;case"magnet":this._slide("sawtooth",120,420,i,.5,.04),this._slide("sine",240,840,i,.5,.06);break;case"boots":this._noise(i,.5,.25,"bandpass",500,1,s,3e3),this._slide("triangle",300,1200,i,.35,.07);break;case"hourglass":this._tone("sine",Xe(91),i,.4,.1,s),this._tone("sine",Xe(96),i+.12,.5,.1,s),this._noise(i,.6,.04,"highpass",7e3,.5);break;case"checkpoint":this._noise(i,.25,.08,"bandpass",900,.8),this.marimba(86,i+.05,.14,s),this.marimba(93,i+.17,.14,s);break;case"tick":this._tone("square",1800,i,.03,.03,s);break;case"bonk":this.drum(300,200,i,.08,.15,s);break;case"win":[[74,0],[78,.13],[81,.26],[86,.39],[81,.6],[86,.73],[90,.86]].forEach(([r,a],o,l)=>{this.marimba(r,i+a,.16,s),o===l.length-1&&this.flute(r,i+a,1.4,.07,s)}),[0,.39,.86].forEach(r=>this.drum(150,70,i+r,.2,.3,s)),this._noise(i+.86,1.6,.06,"bandpass",1600,.5,s);break;case"lose":[[81,0],[78,.18],[76,.36],[74,.6]].forEach(([r,a])=>this.marimba(r,i+a,.12,s));break;case"count":this._tone("sine",Xe(96+(e!=null?e:0)),i,.06,.05,s);break;case"tap":this._tone("sine",880,i,.07,.06,s);break;default:}}};sh(Gi,ah);rh(Gi);function Gm(){return{v:1,unlocked:1,coins:0,best:{},hero:"girl",owned:[],looks:{boy:{...Rn.boy},girl:{...Rn.girl}}}}function uh(n){let t=Gm();if(!n||typeof n!="object")return t;let e=(i,s,r,a)=>Number.isFinite(i)?Math.max(s,Math.min(r,Math.floor(i))):a;if(t.unlocked=e(n.unlocked,1,we.length,1),t.coins=e(n.coins,0,9999999,0),n.best&&typeof n.best=="object")for(let i of we){let s=n.best[i.id];s&&typeof s=="object"&&(t.best[i.id]={relics:e(s.relics,0,3,0),coins:e(s.coins,0,99999,0),done:!!s.done})}if(n.muted===!0&&(t.muted=!0),n.hero&&Oe[n.hero]&&(t.hero=n.hero),Array.isArray(n.owned)&&(t.owned=[...new Set(n.owned.filter(i=>typeof i=="string"&&pe[i]))]),n.looks&&typeof n.looks=="object")for(let i of Object.keys(Oe))t.looks[i]={...t.looks[i],...n.looks[i]&&typeof n.looks[i]=="object"?n.looks[i]:{}};for(let i of Object.keys(Oe))t.looks[i]=ui(t,i);return t}function dh(n,t,e){var o;let i=we[t].id,s=e.coins+(e.won?e.bonus:0);n.coins+=s;let r=(o=n.best[i])!=null?o:{relics:0,coins:0,done:!1};n.best[i]={relics:Math.max(r.relics,e.relics),coins:Math.max(r.coins,s),done:r.done||!!e.won};let a=!1;return e.won&&t+1<we.length&&n.unlocked<t+2&&(n.unlocked=t+2,a=!0),{total:s,unlockedNext:a}}var fh={title:["\u0645\u063A\u0627\u0645\u0631\u0629 \u0627\u0644\u0623\u062F\u063A\u0627\u0644","Jungle Adventure"],pick:["\u0627\u062E\u062A\u0627\u0631 \u0627\u0644\u0645\u0631\u062D\u0644\u0629","Choose a level"],play:["\u064A\u0644\u0627 \u0628\u064A\u0646\u0627!","Let's go!"],level:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629","Level"],locked:["\u062E\u0644\u0651\u0635 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647\u0627","Finish the one before"],coins:["\u0639\u0645\u0644\u0627\u062A","Coins"],relics:["\u0622\u062B\u0627\u0631","Relics"],time:["\u0627\u0644\u0648\u0642\u062A","Time"],next:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Next level"],retry:["\u062A\u0627\u0646\u064A","Try again"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],exit:["\u062E\u0631\u0648\u062C","Exit"],paused:["\u0627\u0633\u062A\u0631\u0627\u062D\u0629","Paused"],resume:["\u0643\u0645\u0651\u0644","Continue"],restart:["\u0645\u0646 \u0627\u0644\u0623\u0648\u0644","Restart"],win:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Superstar!"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Superstar!"],winLast:["\u0648\u0635\u0644\u062A\u0650 \u0644\u0645\u0630\u0628\u062D \u0627\u0644\u0634\u0645\u0633!","You reached the Sun Altar!"],winLast_m:["\u0648\u0635\u0644\u062A \u0644\u0645\u0630\u0628\u062D \u0627\u0644\u0634\u0645\u0633!","You reached the Sun Altar!"],almost:["\u0642\u0631\u0628\u062A\u0650 \u062E\u0627\u0644\u0635!","Almost there!"],almost_m:["\u0642\u0631\u0628\u062A \u062E\u0627\u0644\u0635!","Almost there!"],almostSub:["\u062C\u0631\u0651\u0628\u064A \u062A\u0627\u0646\u064A\u060C \u0625\u0646\u062A\u0650 \u062A\u0642\u062F\u0631\u064A!","Try again, you can do it!"],almostSub_m:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0625\u0646\u062A \u062A\u0642\u062F\u0631!","Try again, you can do it!"],relicsSub:["\u0644\u0642\u064A\u062A\u0650 \u0643\u0644 \u0627\u0644\u0622\u062B\u0627\u0631!","You found every relic!"],relicsSub_m:["\u0644\u0642\u064A\u062A \u0643\u0644 \u0627\u0644\u0622\u062B\u0627\u0631!","You found every relic!"],shop:["\u0627\u0644\u0645\u062D\u0644","Shop"],chooseHero:["\u0645\u064A\u0646 \u0647\u064A\u0644\u0639\u0628\u061F","Who is playing?"],wear:["\u0627\u0644\u0628\u0633","Wear"],wearing:["\u0644\u0627\u0628\u0633\u0647","Wearing"],free:["\u0628\u0628\u0644\u0627\u0634","Free"],needMore:["\u0645\u062D\u062A\u0627\u062C \u0639\u0645\u0644\u0627\u062A \u0623\u0643\u062A\u0631 \u2014 \u0627\u0644\u0639\u0628 \u0648\u0627\u062C\u0645\u0639!","Need more coins \u2014 play and collect!"],bought:["\u0645\u0628\u0631\u0648\u0643!","Yours now!"],someRelics:["\u0644\u0633\u0647 \u0641\u064A \u0622\u062B\u0627\u0631 \u0645\u0633\u062A\u062E\u0628\u064A\u0629","Some relics are still hidden"],bonus:["\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0648\u0642\u062A","Time bonus"],reward:["\u0627\u0644\u0645\u0643\u0627\u0641\u0623\u0629","Reward"],newLevel:["\u0645\u0631\u062D\u0644\u0629 \u062C\u062F\u064A\u062F\u0629 \u0627\u062A\u0641\u062A\u062D\u062A!","New level unlocked!"],loading:["\u0628\u0646\u062C\u0647\u0651\u0632 \u0627\u0644\u0623\u062F\u063A\u0627\u0644...","Getting the jungle ready..."],relic:["\u0623\u062B\u0631!","Relic!"],allRelics:["\u0643\u0644 \u0627\u0644\u0622\u062B\u0627\u0631!","All relics!"],checkpoint:["\u0646\u0642\u0637\u0629 \u062D\u0641\u0638!","Checkpoint!"],shield:["\u062F\u0631\u0639!","Shield!"],magnet:["\u0645\u063A\u0646\u0627\u0637\u064A\u0633!","Coin magnet!"],boots:["\u062D\u0630\u0627\u0621 \u0633\u0631\u064A\u0639!","Speed boots!"],hourglass:["+\u0661\u0660 \u062B\u0648\u0627\u0646\u064A","+10 seconds"],ouch:["\u0622\u064A!","Ouch!"],timeBonus:["\u0645\u0643\u0627\u0641\u0623\u0629 \u0627\u0644\u0648\u0642\u062A!","Time bonus!"],h_tap:["\u062F\u0648\u0633\u064A \u0639\u0634\u0627\u0646 \u062A\u0646\u0637\u064A!","Tap to jump!"],h_tap_m:["\u062F\u0648\u0633 \u0639\u0634\u0627\u0646 \u062A\u0646\u0637!","Tap to jump!"],h_hold:["\u062F\u0648\u0633\u0629 \u0637\u0648\u064A\u0644\u0629 = \u0646\u0637\u0629 \u0623\u0639\u0644\u0649","Hold = higher"],h_stomp:["\u0627\u0646\u0637\u064A \u0639\u0644\u064A\u0647\u0627!","Jump on it!"],h_stomp_m:["\u0627\u0646\u0637 \u0639\u0644\u064A\u0647\u0627!","Jump on it!"],h_wall:["\u0627\u062A\u0646\u0637\u0637\u064A \u0639\u0644\u0649 \u0627\u0644\u062D\u064A\u0637\u0627\u0646 \u0644\u0641\u0648\u0642!","Wall-kick up the shafts!"],h_wall_m:["\u0627\u062A\u0646\u0637\u0637 \u0639\u0644\u0649 \u0627\u0644\u062D\u064A\u0637\u0627\u0646 \u0644\u0641\u0648\u0642!","Wall-kick up the shafts!"],h_totem:["\u0648\u0635\u0651\u0644\u064A \u0644\u0644\u062A\u0648\u062A\u0645!","Reach the totem!"],h_totem_m:["\u0648\u0635\u0651\u0644 \u0644\u0644\u062A\u0648\u062A\u0645!","Reach the totem!"],h_altar:["\u0648\u0635\u0651\u0644\u064A \u0644\u0645\u0630\u0628\u062D \u0627\u0644\u0634\u0645\u0633!","Reach the sun altar!"],h_altar_m:["\u0648\u0635\u0651\u0644 \u0644\u0645\u0630\u0628\u062D \u0627\u0644\u0634\u0645\u0633!","Reach the sun altar!"],h_go:["\u064A\u0644\u0627 \u064A\u0627 \u0628\u0637\u0644\u0629!","Let's go!"],h_go_m:["\u064A\u0644\u0627 \u064A\u0627 \u0628\u0637\u0644!","Let's go!"]},fs="ar",ph=!1,gh=n=>{fs=n==="en"?"en":"ar"},ps=()=>fs,gs=n=>{ph=n==="boy"},bt=n=>{let t=ph&&fh[`${n}_m`]||fh[n];return t?t[fs==="en"?1:0]:n},Ie=n=>fs==="en"?String(n):String(n).replace(/[0-9]/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]),wn=n=>fs==="en"?n.en:n.ar;var mh=`
.ja-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#fff;user-select:none;-webkit-user-select:none;touch-action:none;-webkit-tap-highlight-color:transparent;background:#2c4a3a}
.ja-root>canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ja-layer{position:absolute;inset:0;pointer-events:none}
.ja-layer button,.ja-layer .ja-glass{pointer-events:auto}
.ja-shadow{text-shadow:0 calc(var(--u)*.35) calc(var(--u)*.9) rgba(0,0,0,.55),0 0 calc(var(--u)*.3) rgba(0,0,0,.6)}
.ja-hud{position:absolute;top:max(calc(var(--u)*2),env(safe-area-inset-top));inset-inline:calc(var(--u)*3);display:flex;align-items:center;justify-content:space-between;font-weight:900;font-size:calc(var(--u)*4.6)}
.ja-hud .grp{display:flex;align-items:center;gap:calc(var(--u)*1.8)}
.ja-heart{font-size:calc(var(--u)*4.6);filter:drop-shadow(0 calc(var(--u)*.3) calc(var(--u)*.5) rgba(0,0,0,.5))}
.ja-heart.off{opacity:.25;filter:grayscale(1)}
.ja-coin{display:inline-block;width:calc(var(--u)*4.4);height:calc(var(--u)*4.4);border-radius:50%;background:radial-gradient(circle at 35% 35%,#ffe58a,#f5b72c 60%,#c98a14);border:calc(var(--u)*.45) solid #2a1a10;box-sizing:border-box}
.ja-gem{display:inline-block;width:calc(var(--u)*3.4);height:calc(var(--u)*4.2);clip-path:polygon(50% 0,100% 30%,85% 100%,15% 100%,0 30%);background:rgba(255,255,255,.28)}
.ja-gem.on{background:linear-gradient(160deg,#7dffb0,#2fbf71 55%,#1e8f53)}
.ja-clock.low{color:#ffd166;animation:jaPulse .5s infinite alternate}
@keyframes jaPulse{to{transform:scale(1.12)}}
.ja-prog{position:absolute;top:calc(max(calc(var(--u)*2),env(safe-area-inset-top)) + var(--u)*8);inset-inline:calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*2);font-size:calc(var(--u)*2.8);font-weight:900;letter-spacing:.05em;opacity:.95}
.ja-bar{flex:1;height:calc(var(--u)*.9);background:rgba(255,255,255,.35);border-radius:9px;position:relative}
.ja-bar i{position:absolute;inset-block:0;inset-inline-start:0;background:linear-gradient(90deg,#ffd166,#f5a524);border-radius:9px}
.ja-bar b{position:absolute;top:50%;width:calc(var(--u)*2.4);height:calc(var(--u)*2.4);margin-top:calc(var(--u)*-1.2);margin-inline-start:calc(var(--u)*-1.2);border-radius:50%;background:#fff;box-shadow:0 0 calc(var(--u)*1) rgba(0,0,0,.4)}
.ja-bar .end{position:absolute;inset-inline-end:calc(var(--u)*-1);top:50%;transform:translateY(-50%);font-size:calc(var(--u)*3.4)}
.ja-round{position:absolute;width:calc(var(--u)*10);height:calc(var(--u)*10);border-radius:50%;border:none;background:rgba(20,26,24,.35);backdrop-filter:blur(6px);-webkit-backdrop-filter:blur(6px);color:#fff;font-size:calc(var(--u)*4.6);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit}
.ja-round:focus-visible,.ja-btn:focus-visible,.ja-card:focus-visible{outline:calc(var(--u)*.6) solid #ffd166;outline-offset:calc(var(--u)*.5)}
.ja-toast{position:absolute;left:50%;top:34%;transform:translate(-50%,-50%);font-size:calc(var(--u)*8.5);font-weight:900;letter-spacing:.02em;white-space:nowrap;opacity:0;transition:opacity .25s;pointer-events:none}
.ja-toast.show{opacity:1;animation:jaPop .35s ease-out}
.ja-toast small{display:block;text-align:center;font-size:.45em;opacity:.9}
@keyframes jaPop{from{transform:translate(-50%,-50%) scale(.5)}to{transform:translate(-50%,-50%) scale(1)}}
.ja-hint{position:absolute;left:50%;top:22%;transform:translateX(-50%);font-size:calc(var(--u)*4.4);font-weight:900;white-space:nowrap;opacity:0;transition:opacity .3s;pointer-events:none}
.ja-hint.show{opacity:1}
.ja-dim{position:absolute;inset:0;display:flex;background:rgba(10,14,12,.25);overflow:auto;pointer-events:auto}
.ja-dim>.ja-glass{margin:auto}
.ja-land .ja-dim .ja-portrait{display:none}
.ja-land .ja-dim .ja-glass{gap:calc(var(--u)*1.2);padding:calc(var(--u)*2.4) calc(var(--u)*5)}
.ja-land .ja-dim .ja-btn{min-height:calc(var(--u)*8.5);padding:calc(var(--u)*1) calc(var(--u)*6);font-size:calc(var(--u)*3.8)}
.ja-land .ja-dim .ja-title{font-size:calc(var(--u)*6)}
.ja-land .ja-dim .ja-win{font-size:calc(var(--u)*7)}
.ja-land .ja-dim .ja-stat{padding:calc(var(--u)*1) calc(var(--u)*2.6)}
.ja-land .ja-dim .ja-stat b{font-size:calc(var(--u)*5)}
.ja-glass{background:rgba(22,26,30,.62);backdrop-filter:blur(16px) saturate(1.2);-webkit-backdrop-filter:blur(16px) saturate(1.2);border:1px solid rgba(255,255,255,.16);border-radius:calc(var(--u)*5);box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,0,0,.45);padding:calc(var(--u)*4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2.4);max-width:calc(100% - var(--u)*6);box-sizing:border-box}
.ja-title{font-size:calc(var(--u)*7);font-weight:900;text-align:center;line-height:1.1}
.ja-sub{font-size:calc(var(--u)*3.6);opacity:.85;text-align:center}
.ja-stats{display:flex;gap:calc(var(--u)*2)}
.ja-stat{background:rgba(255,255,255,.1);border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*1.6) calc(var(--u)*2.6);min-width:calc(var(--u)*14);text-align:center}
.ja-stat b{display:block;font-size:calc(var(--u)*6);font-weight:900}
.ja-stat span{font-size:calc(var(--u)*2.8);opacity:.8}
.ja-reward{color:#ffd166;font-weight:900;font-size:calc(var(--u)*3.8)}
.ja-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.4);border-radius:999px;padding:calc(var(--u)*2.2) calc(var(--u)*7);min-height:calc(var(--u)*11);min-width:calc(var(--u)*46);cursor:pointer;border:none;background:#fff;color:#1f2a24;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(0,0,0,.3)}
.ja-btn.ghost{background:transparent;color:#fff;border:calc(var(--u)*.4) solid rgba(255,255,255,.75);box-shadow:none}
.ja-btn:active{transform:scale(.97)}
.ja-portrait{width:calc(var(--u)*22);height:calc(var(--u)*22)}
.ja-logo{font-size:calc(var(--u)*10);font-weight:900;color:#ffd166;text-align:center;line-height:1.05;-webkit-text-stroke:calc(var(--u)*.5) #2a1a10;paint-order:stroke fill;text-shadow:0 calc(var(--u)*.8) 0 #2a1a10,0 calc(var(--u)*1.6) calc(var(--u)*2.4) rgba(0,0,0,.4)}
.ja-cards{display:flex;gap:calc(var(--u)*2.4);flex-wrap:wrap;justify-content:center}
.ja-card{font-family:inherit;color:#fff;cursor:pointer;width:calc(var(--u)*27);min-height:calc(var(--u)*30);border-radius:calc(var(--u)*4);border:1px solid rgba(255,255,255,.2);background:rgba(22,26,30,.55);backdrop-filter:blur(10px);-webkit-backdrop-filter:blur(10px);display:flex;flex-direction:column;align-items:center;justify-content:space-between;padding:calc(var(--u)*2.4) calc(var(--u)*1.6);box-sizing:border-box;position:relative}
.ja-card .ic{font-size:calc(var(--u)*10);line-height:1}
.ja-card .nm{font-size:calc(var(--u)*4);font-weight:900;text-align:center}
.ja-card .gems{display:flex;gap:calc(var(--u)*1)}
.ja-card.locked{opacity:.55}
.ja-card .lock{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*12)}
.ja-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:calc(var(--u)*3);pointer-events:none}
.ja-win{font-size:calc(var(--u)*10);color:#ffd166;-webkit-text-stroke:calc(var(--u)*.4) #2a1a10;paint-order:stroke fill;animation:jaPop .5s ease-out}
.ja-heroes{display:flex;gap:calc(var(--u)*2.4);justify-content:center}
.ja-hero{font-family:inherit;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);cursor:pointer;border-radius:calc(var(--u)*3);border:calc(var(--u)*.5) solid rgba(255,255,255,.35);background:rgba(22,26,30,.5);backdrop-filter:blur(8px);-webkit-backdrop-filter:blur(8px);padding:calc(var(--u)*1) calc(var(--u)*2.4);display:flex;flex-direction:column;align-items:center}
.ja-hero.sel{border-color:#ffd166;box-shadow:0 0 calc(var(--u)*3) rgba(255,209,102,.7)}
.ja-hero-pic,.ja-hero-big{display:block}
.ja-shopbtn{justify-content:center;background:linear-gradient(160deg,rgba(255,209,102,.35),rgba(22,26,30,.5))}
.ja-shopbtn .ic{font-size:calc(var(--u)*8);line-height:1.3}
.ja-land .ja-center{gap:calc(var(--u)*2)}
.ja-land .ja-card{min-height:calc(var(--u)*24)}
.ja-land .ja-card .ic{font-size:calc(var(--u)*7)}
.ja-shop{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);padding:calc(var(--u)*3) calc(var(--u)*3);padding-top:max(calc(var(--u)*3),env(safe-area-inset-top));box-sizing:border-box;pointer-events:none}
.ja-shop *{pointer-events:auto}
.ja-shop-top{display:flex;align-items:center;gap:calc(var(--u)*4)}
.ja-shop-body{display:flex;gap:calc(var(--u)*2.4);flex:1;min-height:0;width:100%;justify-content:center;align-items:stretch;flex-direction:column}
.ja-land .ja-shop-body{flex-direction:row}
.ja-preview{flex:0 0 auto;justify-content:center}
.ja-shelf{flex:1;min-height:0;justify-content:flex-start;align-items:stretch;padding:calc(var(--u)*2.4)}
.ja-tabs{display:flex;gap:calc(var(--u)*1.2);flex-wrap:wrap;justify-content:center}
.ja-tab{font-family:inherit;font-weight:900;font-size:calc(var(--u)*3.4);color:#fff;background:rgba(255,255,255,.12);border:1px solid rgba(255,255,255,.25);border-radius:999px;padding:calc(var(--u)*1.2) calc(var(--u)*2.6);cursor:pointer;min-height:calc(var(--u)*8)}
.ja-tab.sel{background:#fff;color:#1f2a24}
.ja-items{display:grid;grid-template-columns:repeat(auto-fill,minmax(calc(var(--u)*20),1fr));gap:calc(var(--u)*1.6);overflow:auto;padding:calc(var(--u)*.6)}
.ja-item{font-family:inherit;color:#fff;cursor:pointer;border-radius:calc(var(--u)*2.6);border:calc(var(--u)*.4) solid rgba(255,255,255,.2);background:rgba(255,255,255,.08);padding:calc(var(--u)*1.4);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.8);min-height:calc(var(--u)*24)}
.ja-item.on{border-color:#7dffb0;background:rgba(125,255,176,.15)}
.ja-item.poor{opacity:.6}
.ja-item .sw{width:calc(var(--u)*9);height:calc(var(--u)*9);border-radius:50%;border:calc(var(--u)*.45) solid #2a1a10;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);background:rgba(255,255,255,.15)}
.ja-item .nm{font-size:calc(var(--u)*3.2);font-weight:900;text-align:center}
.ja-item .pr{font-size:calc(var(--u)*3.2);font-weight:900;color:#ffd166}
.ja-loading{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5);font-weight:900;background:linear-gradient(180deg,#79c2d6,#f7cf98)}
`;function J(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?i.className=r:s==="text"?i.textContent=r:s.startsWith("on")?i.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?i.style.cssText=r:i.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}var Ah={trail:"\u{1F33F}",ruins:"\u{1F3DB}\uFE0F",temple:"\u2600\uFE0F"};if(typeof document!="undefined"&&!document.getElementById("tw-emoji-font")){let n=document.createElement("style");n.id="tw-emoji-font";let t=new URL("../../fonts/TwemojiMozilla.ttf",location.href).href,e="U+1F000-1FAFF,U+2600-27BF,U+2B00-2BFF,U+2300-23FF,U+FE0F,U+200D,U+2122,U+2139,U+2194-21AA,U+2934-2935,U+3030,U+303D,U+3297,U+3299,U+00A9,U+00AE,U+203C,U+2049,U+25AA-25FE";n.textContent=`@font-face{font-family:Tajawal;src:url(${t});unicode-range:${e};font-weight:100 900;font-display:swap}`,document.head.appendChild(n);try{let i=document.fonts.add.bind(document.fonts);document.fonts.add=s=>{let r=i(s);if(s&&!s.__tw&&String(s.family).replace(/["']/g,"")==="Tajawal"){let a=new FontFace("Tajawal",`url(${t})`,{unicodeRange:e,weight:"100 900"});a.__tw=1,a.load().then(()=>i(a)).catch(()=>{})}return r}}catch{}}if(typeof document!="undefined"&&!document.getElementById("tw-icons")){let n=document.createElement("style");n.id="tw-icons",n.textContent=`.tw-lock{display:inline-block;position:relative;width:.85em;height:.62em;background:linear-gradient(#f2f6fc,#b8c6dc);border-radius:.12em;vertical-align:-.04em;margin:.25em .2em 0}
.tw-lock::before{content:"";position:absolute;left:18%;top:-.42em;width:64%;height:.5em;border:.13em solid #c9d6ea;border-bottom:0;border-radius:.4em .4em 0 0;box-sizing:border-box}
.tw-lock::after{content:"";position:absolute;left:44%;top:.18em;width:12%;height:.22em;background:#5a6a88;border-radius:.1em}
.tw-star{display:inline-block;width:.95em;height:.95em;background:linear-gradient(#ffe680,#ffb300);clip-path:polygon(50% 0,62% 36%,100% 38%,70% 60%,80% 100%,50% 76%,20% 100%,30% 60%,0 38%,38% 36%);vertical-align:-.12em;margin:0 .08em}
.tw-coin{display:inline-block;width:.88em;height:.88em;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff1a8,#f5b400 60%,#c98400);border:.09em solid #b87400;box-sizing:border-box;vertical-align:-.12em;margin:0 .1em;position:relative}
.tw-heart{display:inline-block;width:.9em;height:.82em;background:linear-gradient(#ff8aa0,#e8284a);clip-path:path('M.45em .8em C-.3em .25 .1em -.15em .45em .2em C.8em -.15em 1.2em .25em .45em .8em');vertical-align:-.1em;margin:0 .1em;clip-path:polygon(50% 100%,8% 55%,0 30%,10% 8%,30% 0,50% 18%,70% 0,90% 8%,100% 30%,92% 55%)}
.tw-pause{display:inline-block;width:.8em;height:.8em;vertical-align:-.1em;background:linear-gradient(90deg,#fff 0 36%,transparent 36% 64%,#fff 64% 100%);border-radius:.1em;margin:0 .05em}
.tw-up{display:inline-block;width:.8em;height:.9em;background:linear-gradient(#fff,#d8e8ff);clip-path:polygon(50% 0,100% 50%,66% 50%,66% 100%,34% 100%,34% 50%,0 50%);vertical-align:-.1em;margin:0 .1em}
.tw-flag{display:inline-block;width:.85em;height:.9em;background:linear-gradient(90deg,#fff 0 12%,transparent 12%),linear-gradient(45deg,#222 25%,#fff 25% 50%,#222 50% 75%,#fff 75%);background-size:100% 100%,.3em .3em;clip-path:polygon(0 0,100% 10%,100% 60%,12% 70%,12% 100%,0 100%);vertical-align:-.1em;margin:0 .1em}
.tw-coin::after{content:"";position:absolute;inset:.17em;border:.07em solid rgba(150,90,0,.55);border-radius:50%}
.tw-crown,.tw-horns,.tw-jester,.tw-restart{display:inline-block;width:1em;height:1em;background:center/80% no-repeat;vertical-align:-.16em;margin:0 .05em}
.tw-crown{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M6 54 L9 18 L23 32 L32 10 L41 32 L55 18 L58 54 Z' fill='%23ffd23a' stroke='%23b8801a' stroke-width='3' stroke-linejoin='round'/%3E%3Crect x='7' y='45' width='50' height='9' rx='3' fill='%23ffe680' stroke='%23b8801a' stroke-width='3'/%3E%3Ccircle cx='9' cy='16' r='4.5' fill='%23ff8a6a'/%3E%3Ccircle cx='32' cy='8' r='4.5' fill='%235ae8ff'/%3E%3Ccircle cx='55' cy='16' r='4.5' fill='%23ff8a6a'/%3E%3C/svg%3E")}
.tw-horns{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M20 21C10 17 4 8 7 2c6 1 11 7 12 15z' fill='%23efe0bd' stroke='%23a9855a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Cpath d='M44 21C54 17 60 8 57 2c-6 1-11 7-12 15z' fill='%23efe0bd' stroke='%23a9855a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Cpath d='M32 14c-10 0-17 7-17 16 0 12 8 22 17 22s17-10 17-22c0-9-7-16-17-16z' fill='%23c69a6a' stroke='%237a5230' stroke-width='2.5'/%3E%3Cellipse cx='32' cy='43' rx='9' ry='7' fill='%23f0d6b4' stroke='%237a5230' stroke-width='2'/%3E%3Ccircle cx='25.5' cy='31' r='2.8' fill='%232b1a0e'/%3E%3Ccircle cx='38.5' cy='31' r='2.8' fill='%232b1a0e'/%3E%3Ccircle cx='28.5' cy='44' r='1.8' fill='%236b4a2a'/%3E%3Ccircle cx='35.5' cy='44' r='1.8' fill='%236b4a2a'/%3E%3C/svg%3E")}
.tw-jester{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M12 28 L32 4 L52 28 Z' fill='%23ff5a8a' stroke='%23c22a5a' stroke-width='2.5' stroke-linejoin='round'/%3E%3Ccircle cx='9' cy='27' r='5' fill='%23ffd23a'/%3E%3Ccircle cx='55' cy='27' r='5' fill='%23ffd23a'/%3E%3Ccircle cx='32' cy='4' r='5' fill='%235ae8ff'/%3E%3Ccircle cx='32' cy='40' r='17' fill='%23fff6ea' stroke='%23c9b8a8' stroke-width='2'/%3E%3Ccircle cx='32' cy='41' r='5' fill='%23ff3b30'/%3E%3Ccircle cx='25' cy='34' r='2.4' fill='%232b1a0e'/%3E%3Ccircle cx='39' cy='34' r='2.4' fill='%232b1a0e'/%3E%3Cpath d='M24 50c4 4 12 4 16 0' stroke='%232b1a0e' stroke-width='2.6' fill='none' stroke-linecap='round'/%3E%3C/svg%3E")}
.tw-restart{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M33 11a22 22 0 1 1-15 6.2' fill='none' stroke='%23eef4ff' stroke-width='7' stroke-linecap='round'/%3E%3Cpath d='M6 8 L30 13 L11 31 Z' fill='%23eef4ff'/%3E%3C/svg%3E")}
`,document.head.appendChild(n);let t=/(\u{1F512}|\u2B50|\u{1FA99}|\u2764|\u23F8|\u2B06|\u{1F3C1}|\u{1F451}|\u{1F402}|\u{1F921}|\u{1F504})\uFE0F?/gu,e={"\u{1F512}":"tw-lock","\u2B50":"tw-star","\u{1FA99}":"tw-coin","\u2764":"tw-heart","\u23F8":"tw-pause","\u2B06":"tw-up","\u{1F3C1}":"tw-flag","\u{1F451}":"tw-crown","\u{1F402}":"tw-horns","\u{1F921}":"tw-jester","\u{1F504}":"tw-restart"},i=()=>{if(!document.body)return;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),l=[];for(let c=o.nextNode();c;c=o.nextNode()){let h=c.parentNode;h&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(h.nodeName)||(t.lastIndex=0,t.test(c.nodeValue)&&l.push(c))}for(let c of l){let h=document.createDocumentFragment(),u=0,d=c.nodeValue;t.lastIndex=0;let p;for(;p=t.exec(d);){p.index>u&&h.append(d.slice(u,p.index));let m=document.createElement("span");m.className=e[p[1]],h.append(m),u=p.index+p[0].length}u<d.length&&h.append(d.slice(u)),c.parentNode.replaceChild(h,c)}},s=0,r=()=>{s||(s=setTimeout(()=>{s=0,i()},30))},a=()=>{new MutationObserver(r).observe(document.body,{childList:!0,subtree:!0,characterData:!0}),i()};document.body?a():document.addEventListener("DOMContentLoaded",a)}var Hm={win:"win",finish:"win",goal:"win",arrive:"win",lose:"lose",lost:"lose",crash:"oops",hit:"oops",hurt:"oops",bump:"oops",splat:"oops",fall:"oops",coin:"collect",star:"collect",pick:"collect",crystal:"collect",power:"collect",overtake:"overtake",nitro:"boost",boost:"boost",dash:"boost",combo:"combo",unlock:"levelup",lap:"levelup",wave:"levelup",miss:"near",draft:"near",leap:"near",go:"start"},Ch={};typeof window!="undefined"&&(window.__cheerSfx=n=>{let t=Hm[n];if(!t||!window.__cheer)return;let e=performance.now(),i=t==="collect"||t==="oops"?9e3:4500;e-(Ch[t]||-1e9)<i||(Ch[t]=e,window.__cheer(t,t==="win"||t==="lose"||t==="levelup"))});var Wm=(n,t="")=>{let e=document.createElement("span");return e.className=t,e.style.cssText="display:inline-block;width:1em;height:1em;vertical-align:-.1em",e.innerHTML=`<svg viewBox="0 0 24 24" width="100%" height="100%">${n}</svg>`,e},vh={trail:'<path d="M5 19C5 9 11 4 20 4c0 9-5 15-15 15z" fill="#5ec96a" stroke="#2c7a38" stroke-width="1.4" stroke-linejoin="round"/><path d="M5 19C9 13 13 9 20 4" fill="none" stroke="#2c7a38" stroke-width="1.2"/>',ruins:'<path d="M4 20h16M6 20V9l3-2v13M11 20V6l3-2v16M16 20v-9l3 2v7" fill="#d8c9a8" stroke="#8a7648" stroke-width="1.3" stroke-linejoin="round"/>',temple:'<circle cx="12" cy="12" r="5" fill="#ffd23a" stroke="#c98a12" stroke-width="1.4"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.5 4.5l2 2M17.5 17.5l2 2M19.5 4.5l-2 2M6.5 17.5l-2 2" stroke="#c98a12" stroke-width="1.6" stroke-linecap="round"/>'},Xm=(n,t,e)=>n<t?t:n>e?e:n,jm=()=>{var n,t;return((n=navigator.deviceMemory)!=null?n:4)<=3||((t=navigator.hardwareConcurrency)!=null?t:4)<=4},el=class{constructor(t,e,i){var s;this.el=t,this.post=i||(()=>{}),gh(e.lang),this.age=Number(e.age)||5,this.easy=(s=e.easy)!=null?s:this.age<=3,this.save=uh(e.save),!e.save&&Oe[e.gender]&&(this.save.hero=e.gender),gs(this.save.hero),this.base=e.base||"./",this.sound=new Gi,this.sound.muted=!!this.save.muted,document.getElementById("ja-style")||document.head.append(J("style",{id:"ja-style",text:mh})),this.root=J("div",{class:"ja-root",dir:ps()==="en"?"ltr":"rtl"}),t.append(this.root),this.canvas=J("canvas"),this.root.append(this.canvas),this.ctx=this.canvas.getContext("2d"),this.layer=J("div",{class:"ja-layer"}),this.root.append(this.layer),this.loading=J("div",{class:"ja-loading"},bt("loading")),this.root.append(this.loading),this.maxDpr=Math.min(window.devicePixelRatio||1,jm()?1.5:2),this.dpr=this.maxDpr,this.input={down:!1,pressed:!1,pointer:null},this.mode="menu",this.paused=!1,this.particles=[],this.sprites=new Map,this._bind(),this.soundPill=document.createElement("button"),this.soundPill.setAttribute("style","position:absolute;left:50%;bottom:calc(var(--u)*16);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto"),this.soundPill.textContent=ps()==="en"?"\u{1F50A} Tap here for sound":"\u{1F50A} \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A",this.soundPill.addEventListener("click",r=>{r.stopPropagation(),this.sound.unlock()}),this.root.append(this.soundPill),this._tapped=!1,this.root.addEventListener("pointerup",()=>{this._tapped=!0},!0),this._pillTimer=setInterval(()=>{let r=this._tapped&&!this.sound.muted&&!this.sound.on&&!document.hidden&&!this.paused;this.soundPill.style.display=r?"block":"none"},700),this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this.last=performance.now(),this.pics={},ih(this.base,["sky_jungle","sky_ruins","sky_temple","sky_jungle2","sky_ruins2","sky_temple2","spikes","beetle","relic","bat","coin","adam_idle","adam_run1","adam_run2","adam_run3","adam_jump","adam_peak","adam_slide"]).then(r=>{this.pics=r,vl(r),this.backdrop&&(this.backdrop.setPics(r),this.backdrop.build(this.canvas.width,this.canvas.height))}),this._fonts().then(()=>{this.loading.remove(),this.showMenu();let r=a=>{this.raf=requestAnimationFrame(r);let o=Math.min(.05,(a-this.last)/1e3);this.last=a,this._frame(o)};this.raf=requestAnimationFrame(r)})}async _fonts(){try{let t=[new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"}),new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-Bold.ttf)`,{weight:"700"})];await Promise.race([Promise.all(t.map(e=>e.load().then(i=>document.fonts.add(i)))),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.root.style.setProperty("--u",`${Math.min(this.cw,this.ch)/100}px`),this.root.classList.toggle("ja-land",this.cw>this.ch*1.15),this.canvas.width=Math.round(this.cw*this.dpr),this.canvas.height=Math.round(this.ch*this.dpr);let e=this.cw>this.ch*1.15;this.tile=Math.min(this.cw/(e?8.5:10.5),this.ch/(e?5.6:9.5))*this.dpr,this.tile=Math.round(this.tile),this.sprites.clear(),this.backdrop&&this.backdrop.build(this.canvas.width,this.canvas.height)}_setTheme(t){this.theme===t&&this.backdrop||(this.theme=t,this.backdrop=new br(t),this.backdrop.setPics(this.pics),this.backdrop.build(this.canvas.width,this.canvas.height),this.sprites.clear())}_bind(){let t=this.root;for(let i of["pointerup","touchend","click","keydown"])t.addEventListener(i,()=>this.sound.unlock(),{capture:!0,passive:!0});t.addEventListener("pointerdown",i=>{if(this.sound.unlock(),!i.target.closest("button")&&!(this.mode!=="play"||this.paused)){this.input.pointer=i.pointerId,this.input.down=!0,this.input.pressed=!0;try{t.setPointerCapture(i.pointerId)}catch{}}},!0);let e=i=>{i.pointerId===this.input.pointer&&(this.input.pointer=null,this.input.down=!1)};t.addEventListener("pointerup",e),t.addEventListener("pointercancel",e),t.addEventListener("contextmenu",i=>i.preventDefault()),t.addEventListener("click",i=>{i.target.closest("button")&&this.sound.play("tap")},!0),this._onKey=i=>{this.sound.unlock();let s=i.key,r=s===" "||s==="ArrowUp"||s==="w"||s==="W";i.type==="keydown"?(this.mode==="play"&&(s==="Escape"||s==="p")&&this.pause(),r&&this.mode==="play"&&!i.repeat&&(this.input.down=!0,this.input.pressed=!0)):r&&(this.input.down=!1),this.mode==="play"&&r&&i.preventDefault()},window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKey),this._onVis=()=>{document.hidden?(this.mode==="play"&&this.pause(),this.sound.suspend()):this.paused||this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}_clear(){this.layer.replaceChildren()}_saveNow(){this.post({type:"save",save:JSON.parse(JSON.stringify(this.save))})}_muteBtn(t){let e=J("button",{class:"ja-round",style:t,"aria-label":"sound"},this.sound.muted?"\u{1F507}":"\u{1F50A}");return e.addEventListener("click",i=>{i.stopPropagation(),this.sound.unlock(),this.sound.setMuted(!this.sound.muted),this.save.muted=this.sound.muted,this._saveNow(),e.textContent=this.sound.muted?"\u{1F507}":"\u{1F50A}"}),e}_gems(t,e=3){return J("span",{class:"gems",style:"display:inline-flex;gap:calc(var(--u)*1)"},Array.from({length:e},(i,s)=>J("span",{class:`ja-gem${s<t?" on":""}`})))}showMenu(){var s;this.mode="menu",this.paused=!1,this.sim=null,this._setTheme("jungle"),this.sound.setMode("menu"),this.menuX=(s=this.menuX)!=null?s:0,this._clear();let t=J("button",{class:"ja-round",style:"top:max(calc(var(--u)*2.5),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)","aria-label":bt("exit"),onclick:()=>this.post({type:"exit"})},ps()==="en"?"\u2190":"\u2192"),e=we.map((r,a)=>{var c;let o=a+1>this.save.unlocked,l=this.save.best[r.id];return J("button",{class:`ja-card${o?" locked":""}`,"aria-label":wn(r),onclick:()=>o?this.toast(bt("locked"),"",1.6):this.startLevel(a)},J("div",{class:"ic"},vh[r.id]?Wm(vh[r.id]):Ah[r.id]),J("div",{class:"nm ja-shadow"},wn(r)),this._gems((c=l==null?void 0:l.relics)!=null?c:0),o?J("div",{class:"lock"},"\u{1F512}"):null)}),i=J("div",{class:"ja-shadow",style:"display:flex;align-items:center;gap:calc(var(--u)*1.5);font-size:calc(var(--u)*4.6);font-weight:900"},J("span",{class:"ja-coin"}),Ie(this.save.coins));this.layer.append(J("div",{class:"ja-center"},J("div",{class:"ja-logo"},bt("title")),i,J("div",{class:"ja-sub ja-shadow",style:"opacity:1"},bt("pick")),J("div",{class:"ja-cards"},e),J("div",{class:"ja-sub ja-shadow",style:"opacity:1"},bt("chooseHero")),J("div",{class:"ja-heroes"},Object.keys(Oe).map(r=>J("button",{class:`ja-hero${r===this.save.hero?" sel":""}`,"aria-label":wn(Oe[r]),onclick:()=>{this.save.hero=r,gs(r),this._saveNow(),this.showMenu()}},this._heroCanvas(r,13,"ja-hero-pic"),J("span",{},wn(Oe[r])))),J("button",{class:"ja-hero ja-shopbtn","aria-label":bt("shop"),onclick:()=>this.showShop()},J("span",{class:"ic"},"\u{1F6CD}\uFE0F"),J("span",{},bt("shop"))))),t,this._muteBtn("bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*3)"),this._toastEl())}showShop(t="hat"){this.mode="shop",this.sim=null,this.sound.setMode("menu"),this._clear();let e=this.save.hero,i=ui(this.save,e),s=J("div",{class:"ja-shadow",style:"display:flex;align-items:center;gap:calc(var(--u)*1.5);font-size:calc(var(--u)*5);font-weight:900"},J("span",{class:"ja-coin"}),Ie(this.save.coins)),r=J("div",{class:"ja-tabs"},Vr.map(o=>J("button",{class:`ja-tab${o.id===t?" sel":""}`,onclick:()=>this.showShop(o.id)},o.icon," ",wn(o)))),a=qr.filter(o=>o.cat===t).map(o=>{let l=ji(this.save,o.id),c=i[t]===o.id,h=l||this.save.coins>=o.price,u=J("div",{class:"sw"});return o.color?u.style.background=o.color:u.textContent=o.id==="hat_none"?"\u{1F6AB}":o.id==="hat_flower"?"\u{1F338}":"",o.star&&(u.textContent="\u2B50"),o.bolt&&(u.textContent="\u26A1"),o.id==="hat_crown"&&(u.textContent="\u{1F451}"),o.id==="hat_helmet"&&(u.textContent="\u{1FA96}"),o.id==="hat_cap"&&(u.textContent="\u{1F9E2}"),J("button",{class:`ja-item${c?" on":""}${h?"":" poor"}`,"aria-label":wn(o),onclick:()=>{if(l)this.sound.play("tap");else{if(hl(this.save,o.id)==="poor"){this.sound.play("bonk"),this.toast("\u{1FA99}",bt("needMore"),1.8);return}this.sound.play("relic"),this.toast(bt("bought"),"",1)}ul(this.save,e,o.id),this._saveNow(),this.showShop(t)}},u,J("div",{class:"nm"},wn(o)),J("div",{class:"pr"},c?bt("wearing"):l?o.price?bt("wear"):bt("free"):J("span",{style:"display:inline-flex;align-items:center;gap:calc(var(--u)*.8)"},J("span",{class:"ja-coin",style:"width:calc(var(--u)*3.4);height:calc(var(--u)*3.4)"}),Ie(o.price))))});this.layer.append(J("button",{class:"ja-round",style:"top:max(calc(var(--u)*2.5),env(safe-area-inset-top));inset-inline-start:calc(var(--u)*3)","aria-label":bt("menu"),onclick:()=>this.showMenu()},ps()==="en"?"\u2190":"\u2192"),J("div",{class:"ja-shop"},J("div",{class:"ja-shop-top"},J("div",{class:"ja-logo",style:"font-size:calc(var(--u)*8)"},bt("shop")),s),J("div",{class:"ja-shop-body"},J("div",{class:"ja-glass ja-preview"},this._heroCanvas(e,30,"ja-hero-big"),J("div",{class:"ja-heroes"},Object.keys(Oe).map(o=>J("button",{class:`ja-tab${o===e?" sel":""}`,onclick:()=>{this.save.hero=o,gs(o),this._saveNow(),this.showShop(t)}},wn(Oe[o]))))),J("div",{class:"ja-glass ja-shelf"},r,J("div",{class:"ja-items"},a)))),this._toastEl())}startLevel(t){gs(this.save.hero),this.levelIndex=t;let e=we[t];this.sim=new Cs(e,{easy:this.easy}),this._setTheme(e.theme),this.mode="play",this.paused=!1,this.particles=[],this.hintsShown=new Set,this.camX=null,this.stepT=0,this.goalGlow=0,this.sound.setMode("level",t),this._buildHud()}_buildHud(){this._clear();let t=this.sim;this.hud={hearts:J("span",{class:"grp"}),coins:J("span",{},Ie(0)),gems:J("span",{class:"grp"}),clock:J("span",{class:"ja-clock"},""),fill:J("i",{style:"width:0%"}),dot:J("b",{style:"inset-inline-start:0%"})},this.layer.append(J("div",{class:"ja-hud ja-shadow"},J("div",{class:"grp"},this.hud.hearts,J("span",{class:"grp"},J("span",{class:"ja-coin"}),this.hud.coins)),J("div",{class:"grp"},this.hud.gems,J("span",{},"\u23F1 ",this.hud.clock))),J("div",{class:"ja-prog ja-shadow"},`${bt("level")} ${Ie(this.levelIndex+1)}`,J("div",{class:"ja-bar"},this.hud.fill,this.hud.dot,J("span",{class:"end"},this.levelIndex===2?"\u2600\uFE0F":"\u{1F5FF}"))),J("button",{class:"ja-round",style:"bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-start:calc(var(--u)*3)","aria-label":bt("paused"),onclick:e=>{e.stopPropagation(),this.pause()}},"\u23F8"),this._muteBtn("bottom:max(calc(var(--u)*3),env(safe-area-inset-bottom));inset-inline-end:calc(var(--u)*3)"),this.hintEl=J("div",{class:"ja-hint ja-shadow"}),this._toastEl()),this._hc={}}_toastEl(){return this.toastEl=J("div",{class:"ja-toast ja-shadow"}),this.toastEl}toast(t,e="",i=1.1){this.toastEl&&(this.toastEl.replaceChildren(t,e?J("small",{},e):""),this.toastEl.classList.remove("show"),this.toastEl.offsetWidth,this.toastEl.classList.add("show"),clearTimeout(this._tt),this._tt=setTimeout(()=>this.toastEl&&this.toastEl.classList.remove("show"),i*1e3))}hint(t){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),2600))}pause(){if(this.mode!=="play"||this.paused)return;this.paused=!0,this.input.down=!1,this.input.pointer=null,this.sound.suspend();let t=J("div",{class:"ja-dim"},J("div",{class:"ja-glass"},J("div",{class:"ja-title"},bt("paused")),J("button",{class:"ja-btn",onclick:()=>{t.remove(),this.paused=!1,this.sound.resume()}},"\u25B6 ",bt("resume")),J("button",{class:"ja-btn ghost",onclick:()=>{this.sound.resume(),this.startLevel(this.levelIndex)}},"\u21BB ",bt("restart")),J("button",{class:"ja-btn ghost",onclick:()=>{this.sound.resume(),this.showMenu()}},bt("menu"))));this.layer.append(t)}_drawHeroAt(t,e,i,s,r=this.save.hero){if(!this._no3d)try{th(t,e,i,s,r,ui(this.save,r));return}catch{this._no3d=!0}Ur(t,e,i,s,r,ui(this.save,r))}_heroCanvas(t,e,i="ja-portrait"){let s=J("canvas",{class:i,style:`width:calc(var(--u)*${e});height:calc(var(--u)*${e})`}),r=Math.round(Math.min(this.cw,this.ch)*e*this.dpr/100);s.width=s.height=r;let a=s.getContext("2d");return a.scale(r/2.2,r/2.2),this._drawHeroAt(a,1.1,1.95,{phase:.4,air:!1,vy:0,wall:0,dir:1,blink:!1},t),s}_portrait(){let t=J("canvas",{class:"ja-portrait"}),e=Math.round(Math.min(this.cw,this.ch)*.22*this.dpr);t.width=t.height=e;let i=t.getContext("2d");return i.scale(e/2.2,e/2.2),this._drawHeroAt(i,1.1,1.95,{phase:.4,air:!1,vy:0,wall:0,dir:1,blink:!1}),t}showEnd(t){this.mode="end";let e=this.levelIndex,i=dh(this.save,e,t);this._saveNow();let s=t.won,r=e===we.length-1,a=t.relics===t.relicTotal;this.sound.setMode("menu");let o=J("span",{},Ie(0)),l=s&&!r,c=J("div",{class:"ja-glass"},J("div",{class:`ja-title${s?" ja-win":""}`},s?bt("win"):bt("almost")),s&&r?J("div",{class:"ja-reward"},bt("winLast")):null,this._portrait(),J("div",{class:"ja-sub"},s?a?bt("relicsSub"):bt("someRelics"):bt("almostSub")),J("div",{class:"ja-stats"},J("div",{class:"ja-stat"},J("b",{},Ie(t.coins)),J("span",{},bt("coins"))),J("div",{class:"ja-stat"},J("b",{},`${Ie(t.relics)}/${Ie(t.relicTotal)}`),J("span",{},bt("relics"))),J("div",{class:"ja-stat"},J("b",{},`${Ie(e+1)}/${Ie(we.length)}`),J("span",{},bt("level")))),s&&t.bonus?J("div",{class:"ja-sub"},`${bt("bonus")}: +${Ie(t.bonus)}`):null,J("div",{class:"ja-reward"},`${bt("reward")}: `,o),i.unlockedNext?J("div",{class:"ja-reward"},"\u{1F389} ",bt("newLevel")):null,l?J("button",{class:"ja-btn",onclick:()=>this.startLevel(e+1)},bt("next")," \u25B6"):J("button",{class:"ja-btn",onclick:()=>this.startLevel(e)},"\u21BB ",bt("retry")),l?J("button",{class:"ja-btn ghost",onclick:()=>this.startLevel(e)},"\u21BB ",bt("retry")):null,J("button",{class:"ja-btn ghost",onclick:()=>this.showMenu()},bt("menu")));this.layer.append(J("div",{class:"ja-dim"},c));let h=0,u=()=>{this.mode==="end"&&(h=Math.min(i.total,h+Math.max(1,Math.round(i.total/30))),o.textContent=Ie(h),h%3===0&&this.sound.play("count",h/3%12),h<i.total&&setTimeout(u,35))};setTimeout(u,400)}_frame(t){var e;this.mode==="play"&&!this.paused&&this._update(t),this.mode==="menu"&&(this.menuX=((e=this.menuX)!=null?e:0)+t*2.2),this._render(t)}_update(t){var r;let e=this.sim,i=this.input.pressed;this.input.pressed=!1,e.step(t,{down:this.input.down,pressed:i});for(let a of e.events)this._event(a);let s=e.p;s.onGround&&(this.stepT+=t,this.stepT>(s.boots>0?.13:.17)&&(this.stepT=0,this.sound.play("step"),s.boots>0&&this._puff(s.x-s.dir*.3,s.y,"#ffd8a8",2)));for(let a of e.level.hints)!this.hintsShown.has(a.x)&&s.x>=a.x&&(this.hintsShown.add(a.x),this.hint(bt(`h_${a.key}`)));if(e.phase==="won"&&(this.goalGlow=Math.min(1,this.goalGlow+t*1.5)),this.endT!==void 0&&(this.endT-=t,this.endT<=0)){let a=e.result;this.endT=void 0,this.showEnd(a)}this._updateHud();for(let a of this.particles)a.life-=t,a.x+=a.vx*t,a.y+=a.vy*t,a.vy+=((r=a.g)!=null?r:6)*t;this.particles=this.particles.filter(a=>a.life>0)}_event(t){let e=this.sound,i=this.sim.p;switch(t.type){case"jump":e.play("jump"),this._puff(i.x,i.y,"#e9dcc0",4);break;case"kick":e.play("kick"),this._puff(i.x+i.dir*-.4,i.y-.7,"#e9dcc0",4);break;case"land":e.play("land",t.hard),t.hard&&this._puff(i.x,i.y,"#e9dcc0",6);break;case"coin":e.play("coin"),this._sparkle(t.x,t.y,"#ffe066",4);break;case"relic":e.play(t.all?"allRelics":"relic"),this.toast(t.all?bt("allRelics"):bt("relic"),t.all?`+${Ie(10)}`:"",1.4),this._sparkle(t.x,t.y,"#7dffb0",14),t.all&&(this.sim.coins+=10);break;case"stomp":e.play("stomp"),setTimeout(()=>e.play("coin"),90),this._puff(t.x,t.y,"#ff8fb8",8),this.particles.push({x:t.x,y:t.y-.6,vx:0,vy:-7,life:.7,max:.7,coin:!0,g:14});break;case"hurt":e.play("hurt"),this.toast(bt("ouch"),"",.7);break;case"fall":e.play("fall");break;case"respawn":e.play("respawn"),this._sparkle(i.x,i.y-.7,"#ffffff",10);break;case"shield":e.play("shield"),this.toast(bt("shield"));break;case"shieldPop":e.play("shieldPop");break;case"magnet":e.play("magnet"),this.toast(bt("magnet"));break;case"boots":e.play("boots"),this.toast(bt("boots"));break;case"hourglass":e.play("hourglass"),this.toast(bt("hourglass"));break;case"checkpoint":e.play("checkpoint"),this.toast(bt("checkpoint"),"",1),this._sparkle(t.x,t.y-1.8,"#ff6b6b",8);break;case"tick":e.play("tick");break;case"bonk":e.play("bonk");break;case"win":e.play("win"),t.bonus&&this.toast(bt("timeBonus"),`+${Ie(t.bonus)}`,1.6),this._sparkle(this.sim.goal.x,this.sim.goal.y-2,"#ffd166",30),this.endT=1.8;break;case"lose":e.play("lose"),this.endT=1.2;break;default:}}_puff(t,e,i,s){for(let r=0;r<s;r++)this.particles.push({x:t,y:e,vx:(Math.random()-.5)*3,vy:-Math.random()*2,life:.4+Math.random()*.2,max:.6,color:i,r:.12+Math.random()*.1,g:2})}_sparkle(t,e,i,s){for(let r=0;r<s;r++){let a=Math.random()*Math.PI*2,o=2+Math.random()*4;this.particles.push({x:t,y:e,vx:Math.cos(a)*o,vy:Math.sin(a)*o-1,life:.5+Math.random()*.3,max:.8,color:i,r:.07+Math.random()*.07,g:4,star:!0})}}_updateHud(){let t=this.sim,e=this._hc,i=this.hud,s=this.easy?3:t.hearts;e.hearts!==s&&(e.hearts=s,i.hearts.replaceChildren(...[0,1,2].map(o=>J("span",{class:`ja-heart${o<s?"":" off"}`},"\u2764\uFE0F")))),e.coins!==t.coins&&(e.coins=t.coins,i.coins.textContent=Ie(t.coins)),e.relics!==t.relics.length&&(e.relics=t.relics.length,i.gems.replaceChildren(...Array.from({length:t.relicTotal},(o,l)=>J("span",{class:`ja-gem${l<t.relics.length?" on":""}`}))));let r=Math.ceil(t.timeLeft);e.left!==r&&(e.left=r,i.clock.textContent=Ie(r),i.clock.classList.toggle("low",r<=10));let a=Math.round(t.progress*1e3)/10;e.pr!==a&&(e.pr=a,i.fill.style.width=`${a}%`,i.dot.style.insetInlineStart=`${a}%`)}_sprite(t,e){let i=this.sprites.get(t);if(!i){let s=this.tile;i=document.createElement("canvas"),i.width=Math.ceil(s*1)+2,i.height=Math.ceil(s*1.4)+2;let r=i.getContext("2d");r.translate(1,1),r.scale(s,s),e(r),this.sprites.set(t,i)}return i}_render(t){var u;let e=this.ctx,i=this.tile,s=this.canvas.width,r=this.canvas.height;e.setTransform(1,0,0,1,0,0);let a=this.sim,o=s/i,l=r/i,c,h;if(a){let d=a.p,p=Xm(d.x-o*.3,0,Math.max(0,a.W-o)),m=15-l;d.y-3<m&&(m=d.y-3),(this.camX===null||this.camX===void 0)&&(this.camX=p,this.camY=m),this.camX+=(p-this.camX)*Math.min(1,t*10),this.camY+=(m-this.camY)*Math.min(1,t*4),c=this.camX,h=this.camY}else c=(u=this.menuX)!=null?u:0,h=15-l;if(this.backdrop){if(this.backdrop.draw(e,c*i),!a){this._drawWorld(e,we[0],c%150,h,i,o,null);return}this._drawWorld(e,a.level,c,h,i,o,a)}}_drawWorld(t,e,i,s,r,a,o){let l=pl[e.theme],c=e.rows,h=(C,U)=>U>=0&&U<14&&C>=0&&C<e.width?c[U][C]==="#":C<0,u=Math.max(0,Math.floor(i)-1),d=Math.min(e.width-1,Math.ceil(i+a)+1),p=-i*r,m=-s*r;for(let C=0;C<14;C++){let U=c[C];for(let S=u;S<=d;S++){let E=U[S];if(E==="#"){let T=(h(S,C-1)?1:0)|(h(S,C+1)?2:0)|(h(S-1,C)?4:0)|(h(S+1,C)?8:0),_=(S*7+C*13)%4,v=`${e.theme}#${T}.${_}.${C%2}`,w=this._sprite(v,N=>gl(N,0,.3,l,(D,B)=>{let j=Math.round(D),z=Math.round(B-.3);return j===0&&z===-1?!!(T&1):j===0&&z===1?!!(T&2):j===-1&&z===0?!!(T&4):j===1&&z===0?!!(T&8):!0},_+1,_*2+C%2));t.drawImage(w,Math.round(p+S*r-1),Math.round(m+(C-.3)*r-1))}else if(E==="="){let T=this._sprite(`${e.theme}=`,_=>ml(_,0,.3,l));t.drawImage(T,Math.round(p+S*r-1),Math.round(m+(C-.3)*r-1))}else if(E==="^"){let T=this._sprite("^",_=>Al(_,0,.3));t.drawImage(T,Math.round(p+S*r-1),Math.round(m+(C-.3)*r-1))}}}if(!o)return;let A=performance.now()/1e3;t.save(),t.setTransform(r,0,0,r,p,m);let g=C=>C>i-2&&C<i+a+2;for(let C of o.flags)g(C.x)&&Ml(t,C,A);o.goal&&g(o.goal.x)&&bl(t,o.goal,A,this.goalGlow);for(let C of o.items)!C.live||!g(C.x)||(C.kind==="coin"?Dr(t,C.x,C.y,A):C.kind==="relic"?_l(t,C.x,C.y,A):xl(t,C.kind,C.x,C.y,A));for(let C of o.beetles)(C.alive||C.squash<.7)&&g(C.x)&&yl(t,C,A);for(let C of o.bats)g(C.x)&&Il(t,C,A);let f=o.p;f.invuln>0&&Math.floor(A*12)%2===0||(f.boots>0&&(t.globalAlpha=.25,this._drawHeroAt(t,f.x-f.dir*.35,f.y,{phase:f.run-.3,air:!f.onGround,vy:f.vy,wall:f.wall,dir:f.dir}),t.globalAlpha=1),this._drawHeroAt(t,f.x,f.y,{phase:f.run,air:!f.onGround,vy:f.vy,wall:!f.onGround&&f.wall!==0&&f.vy>0,dir:f.dir,blink:Math.floor(A*.7)%5===0&&A*.7%1<.12})),f.shield>0&&Sl(t,f.x,f.y,A),f.magnet>0&&(t.strokeStyle="rgba(255,107,107,0.35)",t.lineWidth=.05,t.beginPath(),t.arc(f.x,f.y-.7,1.2+A%.6,0,Math.PI*2),t.stroke());for(let C of this.particles){if(C.coin){t.globalAlpha=Math.min(1,C.life/C.max*2),Dr(t,C.x,C.y,A*3);continue}t.globalAlpha=Math.max(0,C.life/C.max),t.fillStyle=C.color,t.beginPath(),C.star?(t.moveTo(C.x,C.y-C.r*2),t.lineTo(C.x+C.r*.6,C.y),t.lineTo(C.x,C.y+C.r*2),t.lineTo(C.x-C.r*.6,C.y)):t.arc(C.x,C.y,C.r,0,Math.PI*2),t.fill()}t.globalAlpha=1,t.restore();let x=t.createLinearGradient(0,0,this.canvas.width,this.canvas.height);x.addColorStop(0,"rgba(255,190,120,0.10)"),x.addColorStop(1,"rgba(255,140,80,0.06)"),t.fillStyle=x,t.fillRect(0,0,this.canvas.width,this.canvas.height)}dispose(){clearInterval(this._pillTimer),cancelAnimationFrame(this.raf),this.sound.dispose(),this.ro.disconnect(),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKey),document.removeEventListener("visibilitychange",this._onVis),this.root.remove()}},wr={start(n,t,e){let i=new el(n,t||{},e);return wr.last=i,{dispose:()=>i.dispose(),pause:()=>i.pause()}}};wr.drawHero=Ur;window.JungleAdventure=wr;var V0=wr;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
