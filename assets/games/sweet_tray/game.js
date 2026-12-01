(()=>{var lh={undo:1,shuffle:2,slot:1};function rc(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t/4294967296)}function hh(n){let t=Math.max(1,Math.min(36,Math.floor(n)||1));return{n:t,seed:t*7919+13,triples:Math.min(34,4+t),kinds:Math.min(12,3+Math.floor(t/3)),window:t<5?1:t<12?2:3,layers:Math.min(6,2+Math.floor(t/5)),size:Math.max(11,Math.min(15,15-t*.12))}}var uh=.7;function As(n){let t=hh(n),e=rc(t.seed),i=t.triples*3,s=t.size,r=[],a=0;for(let d=0;d<t.layers;d++){let f=1+(t.layers-d)*.45;r.push(f),a+=f}let o=r.map(d=>Math.floor(d/a*i)),c=i-o.reduce((d,f)=>d+f,0);for(let d=0;c>0;d=(d+1)%t.layers,c--)o[d]++;let l=[];for(let d=0;d<t.layers;d++){let f=37-d*1.6,m=f*.92,A=s*.84,g=0,p=[];for(;p.length<o[d];){let b=e()*Math.PI*2,I=Math.sqrt(e()),v=50+Math.cos(b)*f*I,D=50+Math.sin(b)*m*I;p.every(w=>Math.hypot(w.x-v,w.y-D)>=A)?p.push({x:v,y:D}):++g>70&&(A*=.93,g=0)}for(let b of p)l.push({id:l.length,x:Math.round(b.x*10)/10,y:Math.round(b.y*10)/10,layer:d,kind:0})}let h=l.map(d=>l.filter(f=>f.id>d.id&&Math.hypot(d.x-f.x,d.y-f.y)<s*uh).map(f=>f.id)),u=l.map(d=>d.id).reverse();for(let d=0;d<u.length;d+=3*t.window){let f=u.slice(d,d+3*t.window),m=Array.from({length:t.kinds},(g,p)=>p);for(let g=m.length-1;g>0;g--){let p=Math.floor(e()*(g+1));[m[g],m[p]]=[m[p],m[g]]}let A=[];for(let g=0;g<f.length/3;g++)A.push(m[g%m.length],m[g%m.length],m[g%m.length]);for(let g=A.length-1;g>0;g--){let p=Math.floor(e()*(g+1));[A[g],A[p]]=[A[p],A[g]]}f.forEach((g,p)=>{l[g].kind=A[p]})}return{...t,items:l,over:h}}function ac(n,t){let e=[];for(let i=0;i<n.length;i++){if(!n[i])continue;let s=!0;for(let r of t[i])if(n[r]){s=!1;break}s&&e.push(i)}return e}function oc(n,t,e,i,s=7,r=15e4){let a=Uint8Array.from(e),o=i.slice(),c=new Set,l=[],h=0,u=0;for(let f of a)u+=f;let d=()=>{if(u===0)return o.length===0;if(++h>r)return!1;let f=`${a.join("")}|${o.join(",")}`;if(c.has(f))return!1;c.add(f);let m=ac(a,t).map(A=>{let g=n[A],p=o.filter(b=>b===g).length;return{i:A,s:(p===2?100:p*40)-(p===0?o.length*6:0)+A*.001}}).sort((A,g)=>g.s-A.s);for(let{i:A}of m){let g=n[A],p=o.slice(),b=o.lastIndexOf(g);if(o.splice(b>=0?b+1:o.length,0,g),o.filter(I=>I===g).length===3)for(let I=o.length-1;I>=0;I--)o[I]===g&&o.splice(I,1);if(o.length<s||u-1===0&&o.length===0){if(a[A]=0,u--,l.push(A),d())return!0;l.pop(),u++,a[A]=1}o.length=0,o.push(...p)}return!1};return d()?l.slice():null}var ci=class{constructor(t,e=lh){this.level=t,this.items=t.items.map(i=>({...i})),this.over=t.over,this.alive=new Uint8Array(this.items.length).fill(1),this.tray=[],this.cap=7,this.score=0,this.combo=0,this.comboT=0,this.maxCombo=0,this.bonus=0,this.moves=0,this.matches=0,this.used=0,this.state="play",this.helpers={...e},this.snap=null}isFree(t){if(!this.alive[t])return!1;for(let e of this.over[t])if(this.alive[e])return!1;return!0}freeIds(){return ac(this.alive,this.over)}remaining(){let t=0;for(let e of this.alive)t+=e;return t}trayCount(t){return this.tray.filter(e=>e.kind===t).length}_snapshot(){this.snap={alive:this.alive.slice(),kinds:this.items.map(t=>t.kind),tray:this.tray.map(t=>({...t})),score:this.score,combo:this.combo,comboT:this.comboT,maxCombo:this.maxCombo,bonus:this.bonus,moves:this.moves,matches:this.matches}}tap(t){if(this.state!=="play")return[];if(!this.isFree(t))return[{type:"blocked",id:t}];this._snapshot();let e=[];this.alive[t]=0,this.moves++;let i=this.items[t].kind,s=this.tray.map(a=>a.kind).lastIndexOf(i),r=s>=0?s+1:this.tray.length;if(this.tray.splice(r,0,{id:t,kind:i}),e.push({type:"pick",id:t,index:r,tray:this.tray.map(a=>a.id)}),this.trayCount(i)===3){let a=this.tray.filter(c=>c.kind===i).map(c=>c.id);this.tray=this.tray.filter(c=>c.kind!==i),this.matches++,this.combo=this.comboT>0?this.combo+1:1,this.comboT=5,this.maxCombo=Math.max(this.maxCombo,this.combo);let o=100*this.combo;this.score+=o,this.bonus+=18+6*(this.combo-1),e.push({type:"match",kind:i,ids:a,combo:this.combo,points:o}),this.bonus>=100&&(this.bonus=0,e.push(...this._wand()))}return this._check(e),e}_wand(){let t=new Map;for(let r of this.items)this.alive[r.id]&&t.set(r.kind,(t.get(r.kind)||0)+1);let e=null;for(let[r,a]of t){let o=this.trayCount(r);if(o+a<3)continue;let c=this.freeIds().filter(h=>this.items[h].kind===r).length,l=o*10+c;(!e||l>e.s)&&(e={kind:r,s:l})}if(!e)return[];let i=[],s=[];for(let r of this.tray)r.kind===e.kind&&(s.push(r.id),i.push(r.id));this.tray=this.tray.filter(r=>r.kind!==e.kind);for(let r=this.items.length-1;r>=0&&i.length<3;r--)this.alive[r]&&this.items[r].kind===e.kind&&(this.alive[r]=0,i.push(r));return this.score+=150,[{type:"wand",kind:e.kind,ids:i,fromTray:s,points:150}]}_check(t){if(this.state==="play"){if(this.remaining()===0&&this.tray.length===0){this.state="won",t.push({type:"won"});return}this.tray.length>=this.cap&&(this.state="lost",t.push({type:"lost"}))}}tick(t){this.comboT>0&&(this.comboT-=t,this.comboT<=0&&(this.comboT=0,this.combo=0))}canUndo(){return!!this.snap&&this.helpers.undo>0&&this.state!=="won"}undo(){if(!this.canUndo())return!1;let t=this.snap;return this.alive=t.alive.slice(),t.kinds.forEach((e,i)=>{this.items[i].kind=e}),this.tray=t.tray.map(e=>({...e})),Object.assign(this,{score:t.score,combo:t.combo,comboT:t.comboT,maxCombo:t.maxCombo,bonus:t.bonus,moves:t.moves,matches:t.matches}),this.helpers.undo--,this.used++,this.snap=null,this.state="play",!0}canShuffle(){return this.helpers.shuffle>0&&this.state==="play"&&this.remaining()>3}shuffle(){if(!this.canShuffle())return!1;let t=this.items.filter(a=>this.alive[a.id]).map(a=>a.id),e=t.map(a=>this.items[a].kind),i=rc(this.moves*131+this.score+7),s=this.tray.map(a=>a.kind),r=null;for(let a=0;a<25&&!r;a++){let o=e.slice();for(let l=o.length-1;l>0;l--){let h=Math.floor(i()*(l+1));[o[l],o[h]]=[o[h],o[l]]}let c=this.items.map(l=>l.kind);t.forEach((l,h)=>{c[l]=o[h]}),(oc(c,this.over,this.alive,s,this.cap,2e4)||a===24)&&(r=o)}return t.forEach((a,o)=>{this.items[a].kind=r[o]}),this.helpers.shuffle--,this.used++,this.snap=null,!0}canSlot(){return this.helpers.slot>0&&this.cap<8&&this.state!=="won"}extraSlot(){return this.canSlot()?(this.cap++,this.helpers.slot--,this.used++,this.state==="lost"&&this.tray.length<this.cap&&(this.state="play"),!0):!1}stars(){return this.state!=="won"?0:1+(this.maxCombo>=3?1:0)+(this.maxCombo>=5&&this.used===0?1:0)}};function cc(n){let t=n&&typeof n=="object"?n:{},e={};if(t.stars&&typeof t.stars=="object")for(let[s,r]of Object.entries(t.stars)){let a=Number(s),o=Number(r);Number.isInteger(a)&&a>=1&&a<=36&&Number.isFinite(o)&&(e[a]=Math.max(1,Math.min(3,Math.floor(o))))}let i=Number.isFinite(Number(t.unlocked))?Math.floor(Number(t.unlocked)):1;for(let s of Object.keys(e))i=Math.max(i,Number(s)+1);return i=Math.max(1,Math.min(36,i)),{unlocked:i,stars:e,muted:!!t.muted}}function lc(n,t,e={}){let i=n.prototype.play,s=n.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,c]of Object.entries(t))try{let l=atob(c.split(",")[1]),h=new Uint8Array(l.length);for(let d=0;d<l.length;d++)h[d]=l.charCodeAt(d);let u=a.ctx.decodeAudioData(h.buffer,d=>{a._smp[o]=d},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}s&&(n.prototype.unlock=function(...a){let o=s.apply(this,a);return r(this),o}),n.prototype.play=function(a,o){let c=this.ctx;if(c&&c.state==="running"&&!this.muted&&this.on!==!1){r(this);let l=this._smp&&this._smp[a];if(l){let h=c.createBufferSource(),u=c.createGain();h.buffer=l,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||c.destination),h.start(c.currentTime+.005);return}}return i.call(this,a,o)}}function hc(n,{gain:t=.5,file:e="music.mp3"}={}){let i=n.prototype.unlock,s=n.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let c=a.ctx;fetch(o).then(l=>l.ok?l.arrayBuffer():Promise.reject()).then(l=>c.decodeAudioData(l)).then(l=>{if(a.ctx!==c)return;let h=c.createBufferSource(),u=c.createGain();h.buffer=l,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||c.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),s&&s.call(a,null)}).catch(()=>{a._song=null})}n.prototype.unlock=function(...a){let o=i?i.apply(this,a):void 0;return r(this),o},s&&(n.prototype.setTune=function(a){if(!this._song)return s.call(this,a)})}var uc={match:"data:audio/mpeg;base64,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",combo:"data:audio/mpeg;base64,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zNUbM4fcbpJTER3Fk81S2xulc31u1t0u4jWm0GlhVgBxdq9aqZ1b1y1Nuvkr79Pd6KP/6SAMF1gGJCeYmdrM1c3ZUFQjyKs/2phyrfkOFPv/+zjEn4AJ+L8iRGWuwQWX5jQ1DejGu/OmiHgREq7mW67DrF2bDVpgfOg5EG95yn3L/dXslyyiWw6p6qO7VR3Lr7LtVHesb0AAUgNISFmV5GpsojrmkA+SWxfbON176G4vs43hJAphYnLOXBt4pLNuaVws4VWRI1DZKiIhkgJzAmBEaFaM8TBUobQ+MYbW5JVRlFeeSeDyXOLEqpkv5VP1/H6qTEFNRTMuMTAwqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqAKAAAgb/+zjEuAIIuL8m5EBPQS0O48j8voAuLzSMpZ9awFU+yyfmpI0UBHoJqSInCSzE1bNGlNebNScWXG5/NSWIwyZ9Yo00BQqLGjQMihJ8Va+KihJ8VbrZxVusU/rFEYq3XUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE0QMJmJkeJOFuwXIYpIiXpdlVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjExYPJ1JLxAwzFwAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",wand:"data:audio/mpeg;base64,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Y0lcrGhDhqNi6IocWbs5GAZZoOxpKaSEpOuR/6CmBsWaLTk////9AgrFr/Qn9zf//3dRnM7Dsndc1AZWlOYeYEUEFZlZ1hnl2tkpYIscxr1haWvSsP4KapUqxWAEFQkMdVxA4+oqcqxVK1Q5mCd2ZLGyOfThl+TCFFiAGAxZAqg8EKH2////IEnxRfagsX/////0/+ZWfM+Y4uooAVdnVmeGbWJpghpZJqtLBuZPczd6kb75dCKHln2yPfb/+zjED4AKPW935gRW2VAuLzzBGvMZyb+7NKRHtARII1MMLibp1lmotWbZz///+jwziwIGwljFnsf/2/////+uy0Op2EAUNXrO0O8PDvrZEgQVGajTLZcJKYmlSy2T7tWltbx19cevPubju51q0Or/K7MsrDqRjHYL7HEFADqQEUiIKYhv///7rW746He//+3/////+KEGYgJxBLZ2h3eYiXuraYIaILLBQLEvTEVscGa2kLptA5iEyDq12URQe70rC7pdszmMiOqmWgpOta6VIcw92////3r/+zjEHgBKXXV35hRSWUou7ryRilOtCkIihxRE6LtZ///8v//9xiDbgBR0Fq8QzxDw39k6A0bA1xPODDRkVEk9eo21UEZRcGFbd9KJCOxgDRekw7sI70C5n1JV0WpaK42UjMIWiD///+yTNUrgLv+7////f//9ZhLzghCgaCtVZ3eGqHd/rI2ABsnJopvWHYQVcIQWV7jj18VhMim+WBt0GShbtzeKR5w5zyKH+aw4uwoMzMVis4INzDyN///5s7V75tb///////0iyFYSOaMA9s7uzQ7u/9b/+zjELIBKPXlz5IyxWUuw7fzDCavHs/GY9FxRLNnKriAeuTplEWKDPAeuY1YV1UXfKYxkmuC2tp76q0qf+qqqbmukDzi6//9+h+05WVmKiJ////7f//4I9BSimWY8lAhZaId4l4d/9HIQBWflsEVptd9DuTHzVYeUow885pkoo3gMqAi5nCH3K3q05RuUinFP/1Rnte2z1QCb7/v22RRbEFIKzbFhr9XZ/4pdF2RaKA3d+/t7ta0mAESXjDIcg3E8lviMwGKlAkd8Q2/mTmQ9ILMhvPYyNVD/+zjEO4AKBOlz5gxREUUe7PTzCPrfzuREHXuvfnfTJOVKIe7H//+hjOpiQg5gePg2Cqf//+VwsLCEFioDBETqRod3eIZvrXISPgeNgidHBxlFZmW2gxZcqUeSREO26NgjPBbIVLta3y6uedHbM64qUv9OUBRA072/p31ZGQcZ3FDuhmOM2RAKA/0//SGHkpUSkHBMfLfZtfdYykAMErB5MiFAlki9ohw7JJa7SEwcTCJysw8tZmejWbO+CcysxnTq7ystlPqop//uUgUS5d///fU7EOb7bf//+zjETAAKlPdv5IywkVMxrDSTCPtC7Dq1oT///7J6LRa00cwQOtWW7f3a3WGIoUwzKDJMRqqCEVtEAxuyi+ay2SH48s2MoZHKrOoOqtZUOk6nKIGt/pmpE4CX/+EOOxm//7EOUpmIb///9UcpUWiLVv///0NMxSLShiADzOyW27SxspBAgFgAgPJuCIphSVsJqzSk9YudmVIGs1WjYOQ2iFWsYlv5yv/qXtdO5Nz//nnhCRZWv/v/2oprPTb7f+tx7zF////6s6c6azso8NhSXZUkRTWIZU3/+zjEWIAKvY1jpIxTGVGyK3SRnmIbBIIKCQmD2oGYRxLGYIkTKGtYUhqILcoRwXKl6R5ZT2nwzt490WtlRGf/9Y8AkGpqZ/r1/o+un9t6e+prZiklff//9r0q26MqGo7lx0qHWt9ddWwwEFj3RwbmxkCdhpYWy81P3klDNQO+40FrDTiiCI2hUs/4U8V2FI00T1P/9lYAIVMj2rvNp0NRtJ6G3//zP+j5hcvb///09OSaq3YeMIyKLltu/utYRCAsTI1ihEImAdY6erRBCdSagBBZJIOsecr/+zjEZIAKhY1L5IzxCVExqPSRnmHNWNEi8mFVoybcMEy02Z7Kan/80RgKhm+unTvvVH6tT/o/f/omcc5f///9NTVszJU1jmFRCQFFmRx/QBAS0LC0iph6CnaFilMvB5VvYb0BMdRARkS7XHM19T6upf0Z+lx3Tk7P0+UCgkBgSDu9f/Wn5xxX9O72Of/d+cTJlPf//+YqT1syM51HKE5KBERXdnmP/jc4BtBsDSmcqnBRN5b09I0nIWhZDKSPL8dSoYmzbEfAGEarGziikIo8MoQoeT/+gxT/+zjEcYAKqY1FowzyyVUxZ3CBnmFFu9n/t5nbuKirkMzfK1DFf9VLxpnI3f///6L/rMEQ4JBSLbkssabYFvNg4WsmZ+kG71v41Wpe0z1ZeForTcuBzOo+GNzbjt9uw7Nw1E8iGt//0QoCOY3z02u27KjPjiIKsjs6tdF1S9aKnURBRY4i5Q0q93zpH+kFqgABfcaaRAtQPFTfnjVa5nqUMuuWEAWpUlISzqphGzGHQgqAQL6/Qt6lo85iGDwYrFK8UVdELcyoBhrO199szfR9DHZS0IZDbcT/+zjEfYALEY1H5Ay0yWMm5zSRlphEbI9K13//Br/OgAgoqO2WuEAmQKKTTSmu33PyIILnD88SDIyF9QPaDlE8IOpcfxrKqKw1AoVW7zq8R57ghIg09neqWEpa0JPHDFpShJ5ymmtZ3///KxaABkVrKNBD7hRE5AWk3/5+u1bWh95zUzufa7PUqrFj2GYMq1rk0MWaBlIrSp6U5wyBCDMceyycbLxZyWNUcAg5FjX1FsgMmLEt91y9/QrSCUdMQzLyNTjcTse22k7CNbbzXvM7c07tSymedc7/+zjEhgAKZRUvRgyrwS8XJnQyj0C00d/cnBEQREENGrFaR9KTvVmfbPP5nlfI5tf4gnoEbjLv17vbd+RVABKCITKQkWidCYAAAA1tyOgbyLiYqyjgAfP6rnMQyv0eiAqiK1naEO45on6sfX6jNNqa0eECGuA20+v8AWC6i5gAgNQ4t5OVxVEpX39P/01BZ2O9GNzVpMhYjmV6Eq0kX////7xzgarHur7PEsnkicKtXlsnx5Rf8fX///9743Sn/v/qDM+tuCSCgd//h8u/AwUBUFg6IgQgHCH/+zjEmAMJzL0gR5hlgReg5EqYMADIgoSRw4GASLEiVa5pE8JQ0oGXFngqe8Ff1AzBqCr/4K8se4Kv+WeJT3gr/ZwVfOqDnEv+Cr1MQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjErwAS4Ss1uPeAAOcEoo+MEABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",land:"data:audio/mpeg;base64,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",lose:"data:audio/mpeg;base64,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",win:"data:audio/mpeg;base64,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"};var dh="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",Te=null,Er=!1;function dc(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function fc(){dc(),Er=!0;try{if(Te||(Te=document.createElement("audio"),Te.src=dh,Te.loop=!0,Te.preload="auto",Te.setAttribute("playsinline",""),Te.setAttribute("webkit-playsinline",""),Te.setAttribute("x-webkit-airplay","deny"),Te.volume=.01,Te.addEventListener("pause",()=>{Er&&!document.hidden&&setTimeout(()=>Er&&Te.paused&&Te.play().catch(()=>{}),300)})),Te.paused){let n=Te.play();n&&n.catch&&n.catch(()=>{})}}catch{}}function pc(n,t){dc();try{n.addEventListener("statechange",()=>{n.state==="interrupted"&&!t()&&!document.hidden&&n.resume().catch(()=>{})})}catch{}}var Ze=n=>440*Math.pow(2,(n-69)/12),xs=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(fc(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;pc(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i).connect(e.destination);let s=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,s,e.sampleRate);for(let l=0;l<2;l++){let h=r.getChannelData(l);for(let u=0;u<s;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/s,2.6)}let a=e.createConvolver();a.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(a).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1;this.noiseBuf=o,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,i,s,r,a=this.sfx,o=.005){let c=this.ctx;if(!c)return;let l=c.createGain();l.gain.setValueAtTime(1e-4,i),l.gain.exponentialRampToValueAtTime(r,i+o),l.gain.exponentialRampToValueAtTime(1e-4,i+s);let h=l;if(t==="sawtooth"||t==="square"){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(9e3,e*6+800),d.Q.value=.7,l.connect(d),h=d}h.connect(a);let u=t==="sine"?[0]:[-6,6];for(let d of u){let f=c.createOscillator();f.type=t,f.frequency.value=e,f.detune.value=d,f.connect(l),f.start(i),f.stop(i+s+.05)}}noise(t,e,i,s="lowpass",r=1e3,a=1,o=this.sfx,c){let l=this.ctx;if(!l)return;let h=l.createBufferSource();h.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=s,u.frequency.setValueAtTime(r,t),c&&u.frequency.exponentialRampToValueAtTime(c,t+e),u.Q.value=a;let d=l.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(i,t+Math.min(.03,e/3)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(d).connect(o),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,i,s,r,a,o=this.sfx){let c=this.ctx;if(!c)return;let l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,s),l.frequency.exponentialRampToValueAtTime(i,s+r);let h=c.createGain();h.gain.setValueAtTime(1e-4,s),h.gain.exponentialRampToValueAtTime(a,s+.02),h.gain.exponentialRampToValueAtTime(1e-4,s+r),l.connect(h).connect(o),l.start(s),l.stop(s+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let c=this.bed;c.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{c.s.stop(),c.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let i=e.createBufferSource();i.buffer=this.noiseBuf,i.loop=!0;let s=e.createBiquadFilter();s.type=t==="wind"?"bandpass":"lowpass",s.frequency.value=t==="wind"?420:520,s.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=t==="wind"?.12:.17;let o=e.createGain();o.gain.value=t==="wind"?.03:.045,a.connect(o).connect(r.gain),i.connect(s).connect(r).connect(this.sfx),i.start(),a.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:i,g:r,lfo:a,f:s}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,i=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let s=t.currentTime+.25;for(;this.loopStart+this.nextBeat*i<s;){let r=this.nextBeat%e.beats,a=this.loopStart+this.nextBeat*i;if(a<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[o,c,l]of e.notes)Math.abs(o-r)<1e-6&&this.tone(e.wave||"triangle",Ze(c),a,l*i*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,a,i),this.nextBeat+=.5}}_groove(t,e,i,s){let r=Math.min(.2,(t.vol||.1)*1.3),a=l=>Math.abs(e-l)<1e-6,o=Math.abs(e-Math.round(e))<1e-6,c=e%4;o&&(c===0||c===2&&t.tempo>=100)&&(this.slide("sine",150,42,i,.17,r*1.9,this.music),this.noise(i,.02,r*.5,"lowpass",900,1,this.music)),o&&(c===1||c===3)&&t.tempo>=100&&this.noise(i,.12,r*.9,"bandpass",1800,.8,this.music),o||this.noise(i,.04,r*.45,"highpass",7e3,1,this.music),(a(0)||o&&c===0&&e%8===0)&&this.tone("sine",55,i,s*1.6,r*1.1,this.music,.02)}};var wr=[0,2,4,7,9,12,14,16,19,21,24],li=class extends xs{play(t,e=0){typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t);let i=this.ctx;if(!i||i.state!=="running"||this.muted)return;let s=i.currentTime;switch(t){case"tap":this.slide("sine",520,880,s,.09,.12),this.noise(s,.03,.03,"highpass",3e3);break;case"blocked":this.tone("triangle",Ze(52),s,.12,.09),this.tone("triangle",Ze(50),s+.07,.14,.08);break;case"land":this.tone("sine",Ze(84),s,.07,.06);break;case"match":{let r=72+wr[Math.min(e,wr.length-1)]*.5;[0,4,7].forEach((a,o)=>this.tone("triangle",Ze(r+a),s+o*.07,.35,.13)),this.tone("sine",Ze(r+24),s+.2,.25,.05);break}case"combo":[0,4,7,12].forEach((r,a)=>this.tone("square",Ze(79+e+r),s+a*.05,.12,.04));break;case"wand":for(let r=0;r<9;r++)this.tone("sine",Ze(84+wr[r]),s+r*.06,.3,.07);break;case"helper":this.slide("triangle",400,900,s,.18,.1);break;case"win":[0,4,7,12,16,19,24,28].forEach((r,a)=>this.tone("triangle",Ze(72+r),s+a*.1,.6,.13));break;case"lose":[0,-2,-4,-7].forEach((r,a)=>this.tone("triangle",Ze(69+r),s+a*.18,.4,.11));break;case"ui":this.tone("sine",700,s,.05,.07);break;default:break}}setMode(t){if(!t){this.setTune(null);return}this.setTune({tempo:112,beats:16,wave:"triangle",vol:.07,notes:[[0,72,1],[1,76,1],[2,79,1],[3,76,1],[4,77,1],[5,81,1],[6,79,2],[8,74,1],[9,77,1],[10,81,1],[11,77,1],[12,76,1],[13,72,1],[14,67,2],[0,48,2],[4,53,2],[8,55,2],[12,48,2],[2,55,1],[6,60,1],[10,59,1],[14,55,1]]})}};lc(li,uc);hc(li);var Do="170";var fh=0,gc=1,ph=2;var yl=1,gh=2,gn=3,Un=0,Pe=1,An=2,Vn=0,bi=1,mc=2,Ac=3,xc=4,mh=5,Kn=100,Ah=101,xh=102,Ch=103,vh=104,yh=200,_h=201,Ih=202,Mh=203,la=204,ha=205,Sh=206,bh=207,Eh=208,wh=209,Th=210,Rh=211,Ph=212,qh=213,Vh=214,ua=0,da=1,fa=2,Ri=3,pa=4,ga=5,ma=6,Aa=7,_l=0,Lh=1,Uh=2,Ln=0,Dh=1,Nh=2,Fh=3,Oh=4,Bh=5,zh=6,kh=7;var Il=300,Pi=301,qi=302,xa=303,Ca=304,yr=306,va=1e3,Qn=1001,ya=1002,$e=1003,Hh=1004;var Cs=1005;var rn=1006,Tr=1007;var $n=1008;var yn=1009,Ml=1010,Sl=1011,is=1012,No=1013,ti=1014,xn=1015,ps=1016,Fo=1017,Oo=1018,Vi=1020,bl=35902,El=1021,wl=1022,Qe=1023,Tl=1024,Rl=1025,Ei=1026,Li=1027,Pl=1028,Bo=1029,ql=1030,zo=1031;var ko=1033,Gs=33776,Ws=33777,Xs=33778,Ys=33779,_a=35840,Ia=35841,Ma=35842,Sa=35843,ba=36196,Ea=37492,wa=37496,Ta=37808,Ra=37809,Pa=37810,qa=37811,Va=37812,La=37813,Ua=37814,Da=37815,Na=37816,Fa=37817,Oa=37818,Ba=37819,za=37820,ka=37821,Zs=36492,Ha=36494,Ga=36495,Vl=36283,Wa=36284,Xa=36285,Ya=36286;var Ks=2300,Za=2301,Rr=2302,Cc=2400,vc=2401,yc=2402;var Gh=3200,Wh=3201;var Ll=0,Xh=1,qn="",Fe="srgb",Oi="srgb-linear",_r="linear",se="srgb";var hi=7680;var _c=519,Yh=512,Zh=513,Kh=514,Ul=515,Jh=516,jh=517,Qh=518,$h=519,Ic=35044;var Mc="300 es",Cn=2e3,Js=2001,Dn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Me=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Pr=Math.PI/180,Ka=180/Math.PI;function Bi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Me[n&255]+Me[n>>8&255]+Me[n>>16&255]+Me[n>>24&255]+"-"+Me[t&255]+Me[t>>8&255]+"-"+Me[t>>16&15|64]+Me[t>>24&255]+"-"+Me[e&63|128]+Me[e>>8&255]+"-"+Me[e>>16&255]+Me[e>>24&255]+Me[i&255]+Me[i>>8&255]+Me[i>>16&255]+Me[i>>24&255]).toLowerCase()}function _e(n,t,e){return Math.max(t,Math.min(e,n))}function tu(n,t){return(n%t+t)%t}function qr(n,t,e){return(1-e)*n+e*t}function Xi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Re(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var ct=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},zt=class n{constructor(t,e,i,s,r,a,o,c,l){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l)}set(t,e,i,s,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=i,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],l=i[1],h=i[4],u=i[7],d=i[2],f=i[5],m=i[8],A=s[0],g=s[3],p=s[6],b=s[1],I=s[4],v=s[7],D=s[2],w=s[5],R=s[8];return r[0]=a*A+o*b+c*D,r[3]=a*g+o*I+c*w,r[6]=a*p+o*v+c*R,r[1]=l*A+h*b+u*D,r[4]=l*g+h*I+u*w,r[7]=l*p+h*v+u*R,r[2]=d*A+f*b+m*D,r[5]=d*g+f*I+m*w,r[8]=d*p+f*v+m*R,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-i*r*h+i*o*c+s*r*l-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,f=l*r-a*c,m=e*u+i*d+s*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=u*A,t[1]=(s*l-h*i)*A,t[2]=(o*i-s*a)*A,t[3]=d*A,t[4]=(h*e-s*c)*A,t[5]=(s*r-o*e)*A,t[6]=f*A,t[7]=(i*c-l*e)*A,t[8]=(a*e-i*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(i*c,i*l,-i*(c*a+l*o)+a+t,-s*l,s*c,-s*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Vr.makeScale(t,e)),this}rotate(t){return this.premultiply(Vr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Vr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Vr=new zt;function Dl(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function js(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function eu(){let n=js("canvas");return n.style.display="block",n}var Sc={};function ji(n){n in Sc||(Sc[n]=!0,console.warn(n))}function nu(n,t,e){return new Promise(function(i,s){function r(){switch(n.clientWaitSync(t,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:s();break;case n.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function iu(n){let t=n.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function su(n){let t=n.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Kt={enabled:!0,workingColorSpace:Oi,spaces:{},convert:function(n,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(n.r=vn(n.r),n.g=vn(n.g),n.b=vn(n.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(n.applyMatrix3(this.spaces[t].toXYZ),n.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(n.r=wi(n.r),n.g=wi(n.g),n.b=wi(n.b))),n},fromWorkingColorSpace:function(n,t){return this.convert(n,this.workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===qn?_r:this.spaces[n].transfer},getLuminanceCoefficients:function(n,t=this.workingColorSpace){return n.fromArray(this.spaces[t].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,t,e){return n.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function vn(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function wi(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var bc=[.64,.33,.3,.6,.15,.06],Ec=[.2126,.7152,.0722],wc=[.3127,.329],Tc=new zt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Rc=new zt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Kt.define({[Oi]:{primaries:bc,whitePoint:wc,transfer:_r,toXYZ:Tc,fromXYZ:Rc,luminanceCoefficients:Ec,workingColorSpaceConfig:{unpackColorSpace:Fe},outputColorSpaceConfig:{drawingBufferColorSpace:Fe}},[Fe]:{primaries:bc,whitePoint:wc,transfer:se,toXYZ:Tc,fromXYZ:Rc,luminanceCoefficients:Ec,outputColorSpaceConfig:{drawingBufferColorSpace:Fe}}});var ui,Ja=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ui===void 0&&(ui=js("canvas")),ui.width=t.width,ui.height=t.height;let i=ui.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=vn(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(vn(e[i]/255)*255):e[i]=vn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ru=0,Qs=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ru++}),this.uuid=Bi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Lr(s[a].image)):r.push(Lr(s[a]))}else r=Lr(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Lr(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Ja.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var au=0,Be=class n extends Dn{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Qn,s=Qn,r=rn,a=$n,o=Qe,c=yn,l=n.DEFAULT_ANISOTROPY,h=qn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:au++}),this.uuid=Bi(),this.name="",this.source=new Qs(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new ct(0,0),this.repeat=new ct(1,1),this.center=new ct(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new zt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Il)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case va:t.x=t.x-Math.floor(t.x);break;case Qn:t.x=t.x<0?0:1;break;case ya:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case va:t.y=t.y-Math.floor(t.y);break;case Qn:t.y=t.y<0?0:1;break;case ya:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Be.DEFAULT_IMAGE=null;Be.DEFAULT_MAPPING=Il;Be.DEFAULT_ANISOTROPY=1;var pe=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],f=c[5],m=c[9],A=c[2],g=c[6],p=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+A)<.1&&Math.abs(m+g)<.1&&Math.abs(l+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let I=(l+1)/2,v=(f+1)/2,D=(p+1)/2,w=(h+d)/4,R=(u+A)/4,q=(m+g)/4;return I>v&&I>D?I<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(I),s=w/i,r=R/i):v>D?v<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),i=w/s,r=q/s):D<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(D),i=R/r,s=q/r),this.set(i,s,r,e),this}let b=Math.sqrt((g-m)*(g-m)+(u-A)*(u-A)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(g-m)/b,this.y=(u-A)/b,this.z=(d-h)/b,this.w=Math.acos((l+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ja=class extends Dn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new pe(0,0,t,e),this.scissorTest=!1,this.viewport=new pe(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:rn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Be(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Qs(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_n=class extends ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},$s=class extends Be{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Qa=class extends Be{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=$e,this.minFilter=$e,this.wrapR=Qn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Nn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],l=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],f=r[a+1],m=r[a+2],A=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=m,t[e+3]=A;return}if(u!==A||c!==d||l!==f||h!==m){let g=1-o,p=c*d+l*f+h*m+u*A,b=p>=0?1:-1,I=1-p*p;if(I>Number.EPSILON){let D=Math.sqrt(I),w=Math.atan2(D,p*b);g=Math.sin(g*w)/D,o=Math.sin(o*w)/D}let v=o*b;if(c=c*g+d*v,l=l*g+f*v,h=h*g+m*v,u=u*g+A*v,g===1-o){let D=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=D,l*=D,h*=D,u*=D}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],l=i[s+2],h=i[s+3],u=r[a],d=r[a+1],f=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*f-l*d,t[e+1]=c*m+h*d+l*u-o*f,t[e+2]=l*m+h*f+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(i/2),h=o(s/2),u=o(r/2),d=c(i/2),f=c(s/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"YXZ":this._x=d*h*u+l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"ZXY":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u-d*f*m;break;case"ZYX":this._x=d*h*u-l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u+d*f*m;break;case"YZX":this._x=d*h*u+l*f*m,this._y=l*f*u+d*h*m,this._z=l*h*m-d*f*u,this._w=l*h*u-d*f*m;break;case"XZY":this._x=d*h*u-l*f*m,this._y=l*f*u-d*h*m,this._z=l*h*m+d*f*u,this._w=l*h*u+d*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-c)*f,this._y=(r-l)*f,this._z=(a-s)*f}else if(i>o&&i>u){let f=2*Math.sqrt(1+i-o-u);this._w=(h-c)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+l)/f}else if(o>u){let f=2*Math.sqrt(1+o-i-u);this._w=(r-l)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(c+h)/f}else{let f=2*Math.sqrt(1+u-i-o);this._w=(a-s)/f,this._x=(r+l)/f,this._y=(c+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_e(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=i*h+a*o+s*l-r*c,this._y=s*h+a*c+r*o-i*l,this._z=r*h+a*l+i*c-s*o,this._w=a*h-i*o-s*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+c*l+a*u-o*h,this.y=i+c*h+o*l-r*u,this.z=s+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ur.copy(this).projectOnVector(t),this.sub(Ur)}reflect(t){return this.sub(Ur.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_e(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ur=new L,Pc=new Nn,ei=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Ke.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Ke.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Ke.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Ke):Ke.fromBufferAttribute(r,a),Ke.applyMatrix4(t.matrixWorld),this.expandByPoint(Ke);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),vs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),vs.copy(i.boundingBox)),vs.applyMatrix4(t.matrixWorld),this.union(vs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Ke),Ke.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Yi),ys.subVectors(this.max,Yi),di.subVectors(t.a,Yi),fi.subVectors(t.b,Yi),pi.subVectors(t.c,Yi),bn.subVectors(fi,di),En.subVectors(pi,fi),kn.subVectors(di,pi);let e=[0,-bn.z,bn.y,0,-En.z,En.y,0,-kn.z,kn.y,bn.z,0,-bn.x,En.z,0,-En.x,kn.z,0,-kn.x,-bn.y,bn.x,0,-En.y,En.x,0,-kn.y,kn.x,0];return!Dr(e,di,fi,pi,ys)||(e=[1,0,0,0,1,0,0,0,1],!Dr(e,di,fi,pi,ys))?!1:(_s.crossVectors(bn,En),e=[_s.x,_s.y,_s.z],Dr(e,di,fi,pi,ys))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Ke).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Ke).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(hn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},hn=[new L,new L,new L,new L,new L,new L,new L,new L],Ke=new L,vs=new ei,di=new L,fi=new L,pi=new L,bn=new L,En=new L,kn=new L,Yi=new L,ys=new L,_s=new L,Hn=new L;function Dr(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hn.fromArray(n,r);let o=s.x*Math.abs(Hn.x)+s.y*Math.abs(Hn.y)+s.z*Math.abs(Hn.z),c=t.dot(Hn),l=e.dot(Hn),h=i.dot(Hn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var ou=new ei,Zi=new L,Nr=new L,ss=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):ou.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Zi.subVectors(t,this.center);let e=Zi.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Zi,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Nr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Zi.copy(t.center).add(Nr)),this.expandByPoint(Zi.copy(t.center).sub(Nr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},un=new L,Fr=new L,Is=new L,wn=new L,Or=new L,Ms=new L,Br=new L,$a=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,un)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=un.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(un.copy(this.origin).addScaledVector(this.direction,e),un.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Fr.copy(t).add(e).multiplyScalar(.5),Is.copy(e).sub(t).normalize(),wn.copy(this.origin).sub(Fr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Is),o=wn.dot(this.direction),c=-wn.dot(Is),l=wn.lengthSq(),h=Math.abs(1-a*a),u,d,f,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let A=1/h;u*=A,d*=A,f=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),f=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),f=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*c)+l;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Fr).addScaledVector(Is,d),f}intersectSphere(t,e){un.subVectors(t.center,this.origin);let i=un.dot(this.direction),s=un.dot(un)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(i=(t.min.x-d.x)*l,s=(t.max.x-d.x)*l):(i=(t.max.x-d.x)*l,s=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,un)!==null}intersectTriangle(t,e,i,s,r){Or.subVectors(e,t),Ms.subVectors(i,t),Br.crossVectors(Or,Ms);let a=this.direction.dot(Br),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;wn.subVectors(this.origin,t);let c=o*this.direction.dot(Ms.crossVectors(wn,Ms));if(c<0)return null;let l=o*this.direction.dot(Or.cross(wn));if(l<0||c+l>a)return null;let h=-o*wn.dot(Br);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ge=class n{constructor(t,e,i,s,r,a,o,c,l,h,u,d,f,m,A,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,l,h,u,d,f,m,A,g)}set(t,e,i,s,r,a,o,c,l,h,u,d,f,m,A,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=l,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=m,p[11]=A,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/gi.setFromMatrixColumn(t,0).length(),r=1/gi.setFromMatrixColumn(t,1).length(),a=1/gi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),l=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,f=a*u,m=o*h,A=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=f+m*l,e[5]=d-A*l,e[9]=-o*c,e[2]=A-d*l,e[6]=m+f*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,f=c*u,m=l*h,A=l*u;e[0]=d+A*o,e[4]=m*o-f,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=f*o-m,e[6]=A+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,f=c*u,m=l*h,A=l*u;e[0]=d-A*o,e[4]=-a*u,e[8]=m+f*o,e[1]=f+m*o,e[5]=a*h,e[9]=A-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,f=a*u,m=o*h,A=o*u;e[0]=c*h,e[4]=m*l-f,e[8]=d*l+A,e[1]=c*u,e[5]=A*l+d,e[9]=f*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,f=a*l,m=o*c,A=o*l;e[0]=c*h,e[4]=A-d*u,e[8]=m*u+f,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=f*u+m,e[10]=d-A*u}else if(t.order==="XZY"){let d=a*c,f=a*l,m=o*c,A=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+A,e[5]=a*h,e[9]=f*u-m,e[2]=m*u-f,e[6]=o*h,e[10]=A*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(cu,t,lu)}lookAt(t,e,i){let s=this.elements;return Ve.subVectors(t,e),Ve.lengthSq()===0&&(Ve.z=1),Ve.normalize(),Tn.crossVectors(i,Ve),Tn.lengthSq()===0&&(Math.abs(i.z)===1?Ve.x+=1e-4:Ve.z+=1e-4,Ve.normalize(),Tn.crossVectors(i,Ve)),Tn.normalize(),Ss.crossVectors(Ve,Tn),s[0]=Tn.x,s[4]=Ss.x,s[8]=Ve.x,s[1]=Tn.y,s[5]=Ss.y,s[9]=Ve.y,s[2]=Tn.z,s[6]=Ss.z,s[10]=Ve.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],l=i[12],h=i[1],u=i[5],d=i[9],f=i[13],m=i[2],A=i[6],g=i[10],p=i[14],b=i[3],I=i[7],v=i[11],D=i[15],w=s[0],R=s[4],q=s[8],M=s[12],y=s[1],T=s[5],H=s[9],F=s[13],z=s[2],K=s[6],k=s[10],et=s[14],G=s[3],ot=s[7],gt=s[11],yt=s[15];return r[0]=a*w+o*y+c*z+l*G,r[4]=a*R+o*T+c*K+l*ot,r[8]=a*q+o*H+c*k+l*gt,r[12]=a*M+o*F+c*et+l*yt,r[1]=h*w+u*y+d*z+f*G,r[5]=h*R+u*T+d*K+f*ot,r[9]=h*q+u*H+d*k+f*gt,r[13]=h*M+u*F+d*et+f*yt,r[2]=m*w+A*y+g*z+p*G,r[6]=m*R+A*T+g*K+p*ot,r[10]=m*q+A*H+g*k+p*gt,r[14]=m*M+A*F+g*et+p*yt,r[3]=b*w+I*y+v*z+D*G,r[7]=b*R+I*T+v*K+D*ot,r[11]=b*q+I*H+v*k+D*gt,r[15]=b*M+I*F+v*et+D*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],f=t[14],m=t[3],A=t[7],g=t[11],p=t[15];return m*(+r*c*u-s*l*u-r*o*d+i*l*d+s*o*f-i*c*f)+A*(+e*c*f-e*l*d+r*a*d-s*a*f+s*l*h-r*c*h)+g*(+e*l*u-e*o*f-r*a*u+i*a*f+r*o*h-i*l*h)+p*(-s*o*h-e*c*u+e*o*d+s*a*u-i*a*d+i*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],f=t[11],m=t[12],A=t[13],g=t[14],p=t[15],b=u*g*l-A*d*l+A*c*f-o*g*f-u*c*p+o*d*p,I=m*d*l-h*g*l-m*c*f+a*g*f+h*c*p-a*d*p,v=h*A*l-m*u*l+m*o*f-a*A*f-h*o*p+a*u*p,D=m*u*c-h*A*c-m*o*d+a*A*d+h*o*g-a*u*g,w=e*b+i*I+s*v+r*D;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return t[0]=b*R,t[1]=(A*d*r-u*g*r-A*s*f+i*g*f+u*s*p-i*d*p)*R,t[2]=(o*g*r-A*c*r+A*s*l-i*g*l-o*s*p+i*c*p)*R,t[3]=(u*c*r-o*d*r-u*s*l+i*d*l+o*s*f-i*c*f)*R,t[4]=I*R,t[5]=(h*g*r-m*d*r+m*s*f-e*g*f-h*s*p+e*d*p)*R,t[6]=(m*c*r-a*g*r-m*s*l+e*g*l+a*s*p-e*c*p)*R,t[7]=(a*d*r-h*c*r+h*s*l-e*d*l-a*s*f+e*c*f)*R,t[8]=v*R,t[9]=(m*u*r-h*A*r-m*i*f+e*A*f+h*i*p-e*u*p)*R,t[10]=(a*A*r-m*o*r+m*i*l-e*A*l-a*i*p+e*o*p)*R,t[11]=(h*o*r-a*u*r-h*i*l+e*u*l+a*i*f-e*o*f)*R,t[12]=D*R,t[13]=(h*A*s-m*u*s+m*i*d-e*A*d-h*i*g+e*u*g)*R,t[14]=(m*o*s-a*A*s-m*i*c+e*A*c+a*i*g-e*o*g)*R,t[15]=(a*u*s-h*o*s+h*i*c-e*u*c-a*i*d+e*o*d)*R,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+i,l*o-s*c,l*c+s*o,0,l*o+s*c,h*o+i,h*c-s*a,0,l*c-s*o,h*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,f=r*h,m=r*u,A=a*h,g=a*u,p=o*u,b=c*l,I=c*h,v=c*u,D=i.x,w=i.y,R=i.z;return s[0]=(1-(A+p))*D,s[1]=(f+v)*D,s[2]=(m-I)*D,s[3]=0,s[4]=(f-v)*w,s[5]=(1-(d+p))*w,s[6]=(g+b)*w,s[7]=0,s[8]=(m+I)*R,s[9]=(g-b)*R,s[10]=(1-(d+A))*R,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=gi.set(s[0],s[1],s[2]).length(),a=gi.set(s[4],s[5],s[6]).length(),o=gi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Je.copy(this);let l=1/r,h=1/a,u=1/o;return Je.elements[0]*=l,Je.elements[1]*=l,Je.elements[2]*=l,Je.elements[4]*=h,Je.elements[5]*=h,Je.elements[6]*=h,Je.elements[8]*=u,Je.elements[9]*=u,Je.elements[10]*=u,e.setFromRotationMatrix(Je),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Cn){let c=this.elements,l=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),f,m;if(o===Cn)f=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Js)f=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=f,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Cn){let c=this.elements,l=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*l,f=(i+s)*h,m,A;if(o===Cn)m=(a+r)*u,A=-2*u;else if(o===Js)m=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-f,c[2]=0,c[6]=0,c[10]=A,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},gi=new L,Je=new ge,cu=new L(0,0,0),lu=new L(1,1,1),Tn=new L,Ss=new L,Ve=new L,qc=new ge,Vc=new Nn,an=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],l=s[5],h=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-_e(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(_e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-_e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(_e(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return qc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(qc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};an.DEFAULT_ORDER="XYZ";var tr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},hu=0,Lc=new L,mi=new Nn,dn=new ge,bs=new L,Ki=new L,uu=new L,du=new Nn,Uc=new L(1,0,0),Dc=new L(0,1,0),Nc=new L(0,0,1),Fc={type:"added"},fu={type:"removed"},Ai={type:"childadded",child:null},zr={type:"childremoved",child:null},Ee=class n extends Dn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:hu++}),this.uuid=Bi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new L,e=new an,i=new Nn,s=new L(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ge},normalMatrix:{value:new zt}}),this.matrix=new ge,this.matrixWorld=new ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new tr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.multiply(mi),this}rotateOnWorldAxis(t,e){return mi.setFromAxisAngle(t,e),this.quaternion.premultiply(mi),this}rotateX(t){return this.rotateOnAxis(Uc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(Nc,t)}translateOnAxis(t,e){return Lc.copy(t).applyQuaternion(this.quaternion),this.position.add(Lc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Uc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(Nc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(dn.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?bs.copy(t):bs.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Ki.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?dn.lookAt(Ki,bs,this.up):dn.lookAt(bs,Ki,this.up),this.quaternion.setFromRotationMatrix(dn),s&&(dn.extractRotation(s.matrixWorld),mi.setFromRotationMatrix(dn),this.quaternion.premultiply(mi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Fc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(fu),zr.child=t,this.dispatchEvent(zr),zr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),dn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),dn.multiply(t.parent.matrixWorld)),t.applyMatrix4(dn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Fc),Ai.child=t,this.dispatchEvent(Ai),Ai.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,t,uu),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ki,du,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),l.length>0&&(i.textures=l),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=s,i;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};Ee.DEFAULT_UP=new L(0,1,0);Ee.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ee.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var je=new L,fn=new L,kr=new L,pn=new L,xi=new L,Ci=new L,Oc=new L,Hr=new L,Gr=new L,Wr=new L,Xr=new pe,Yr=new pe,Zr=new pe,Jn=class n{constructor(t=new L,e=new L,i=new L){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),je.subVectors(t,e),s.cross(je);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){je.subVectors(s,e),fn.subVectors(i,e),kr.subVectors(t,e);let a=je.dot(je),o=je.dot(fn),c=je.dot(kr),l=fn.dot(fn),h=fn.dot(kr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-f-m,m,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,pn)===null?!1:pn.x>=0&&pn.y>=0&&pn.x+pn.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,pn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,pn.x),c.addScaledVector(a,pn.y),c.addScaledVector(o,pn.z),c)}static getInterpolatedAttribute(t,e,i,s,r,a){return Xr.setScalar(0),Yr.setScalar(0),Zr.setScalar(0),Xr.fromBufferAttribute(t,e),Yr.fromBufferAttribute(t,i),Zr.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Xr,r.x),a.addScaledVector(Yr,r.y),a.addScaledVector(Zr,r.z),a}static isFrontFacing(t,e,i,s){return je.subVectors(i,e),fn.subVectors(t,e),je.cross(fn).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return je.subVectors(this.c,this.b),fn.subVectors(this.a,this.b),je.cross(fn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;xi.subVectors(s,i),Ci.subVectors(r,i),Hr.subVectors(t,i);let c=xi.dot(Hr),l=Ci.dot(Hr);if(c<=0&&l<=0)return e.copy(i);Gr.subVectors(t,s);let h=xi.dot(Gr),u=Ci.dot(Gr);if(h>=0&&u<=h)return e.copy(s);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(i).addScaledVector(xi,a);Wr.subVectors(t,r);let f=xi.dot(Wr),m=Ci.dot(Wr);if(m>=0&&f<=m)return e.copy(r);let A=f*l-c*m;if(A<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(i).addScaledVector(Ci,o);let g=h*m-f*u;if(g<=0&&u-h>=0&&f-m>=0)return Oc.subVectors(r,s),o=(u-h)/(u-h+(f-m)),e.copy(s).addScaledVector(Oc,o);let p=1/(g+A+d);return a=A*p,o=d*p,e.copy(i).addScaledVector(xi,a).addScaledVector(Ci,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Nl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Es={h:0,s:0,l:0};function Kr(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Fe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Kt.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Kt.workingColorSpace){return this.r=t,this.g=e,this.b=i,Kt.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Kt.workingColorSpace){if(t=tu(t,1),e=_e(e,0,1),i=_e(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Kr(a,r,t+1/3),this.g=Kr(a,r,t),this.b=Kr(a,r,t-1/3)}return Kt.toWorkingColorSpace(this,s),this}setStyle(t,e=Fe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Fe){let i=Nl[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=vn(t.r),this.g=vn(t.g),this.b=vn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Fe){return Kt.fromWorkingColorSpace(Se.copy(this),t),Math.round(_e(Se.r*255,0,255))*65536+Math.round(_e(Se.g*255,0,255))*256+Math.round(_e(Se.b*255,0,255))}getHexString(t=Fe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Kt.workingColorSpace){Kt.fromWorkingColorSpace(Se.copy(this),e);let i=Se.r,s=Se.g,r=Se.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case i:c=(s-r)/u+(s<r?6:0);break;case s:c=(r-i)/u+2;break;case r:c=(i-s)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Kt.workingColorSpace){return Kt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Fe){Kt.fromWorkingColorSpace(Se.copy(this),t);let e=Se.r,i=Se.g,s=Se.b;return t!==Fe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Es);let i=qr(Rn.h,Es.h,e),s=qr(Rn.s,Es.s,e),r=qr(Rn.l,Es.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Yt;Yt.NAMES=Nl;var pu=0,ni=class extends Dn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:pu++}),this.uuid=Bi(),this.name="",this.blending=bi,this.side=Un,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=la,this.blendDst=ha,this.blendEquation=Kn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Ri,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=_c,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hi,this.stencilZFail=hi,this.stencilZPass=hi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(i.blending=this.blending),this.side!==Un&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==la&&(i.blendSrc=this.blendSrc),this.blendDst!==ha&&(i.blendDst=this.blendDst),this.blendEquation!==Kn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ri&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==_c&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hi&&(i.stencilFail=this.stencilFail),this.stencilZFail!==hi&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==hi&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Fn=class extends ni{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.combine=_l,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ae=new L,ws=new ct,Oe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ic,this.updateRanges=[],this.gpuType=xn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ws.fromBufferAttribute(this,e),ws.applyMatrix3(t),this.setXY(e,ws.x,ws.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix3(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyMatrix4(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.applyNormalMatrix(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ae.fromBufferAttribute(this,e),Ae.transformDirection(t),this.setXYZ(e,Ae.x,Ae.y,Ae.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Xi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Re(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Xi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Xi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Xi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Xi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Re(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Re(e,this.array),i=Re(i,this.array),s=Re(s,this.array),r=Re(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var er=class extends Oe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nr=class extends Oe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var de=class extends Oe{constructor(t,e,i){super(new Float32Array(t),e,i)}},gu=0,Ne=new ge,Jr=new Ee,vi=new L,Le=new ei,Ji=new ei,ye=new L,ze=class n extends Dn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:gu++}),this.uuid=Bi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Dl(t)?nr:er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new zt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ne.makeRotationFromQuaternion(t),this.applyMatrix4(Ne),this}rotateX(t){return Ne.makeRotationX(t),this.applyMatrix4(Ne),this}rotateY(t){return Ne.makeRotationY(t),this.applyMatrix4(Ne),this}rotateZ(t){return Ne.makeRotationZ(t),this.applyMatrix4(Ne),this}translate(t,e,i){return Ne.makeTranslation(t,e,i),this.applyMatrix4(Ne),this}scale(t,e,i){return Ne.makeScale(t,e,i),this.applyMatrix4(Ne),this}lookAt(t){return Jr.lookAt(t),Jr.updateMatrix(),this.applyMatrix4(Jr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new de(i,3))}else{for(let i=0,s=e.count;i<s;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ei);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Le.setFromBufferAttribute(r),this.morphTargetsRelative?(ye.addVectors(this.boundingBox.min,Le.min),this.boundingBox.expandByPoint(ye),ye.addVectors(this.boundingBox.max,Le.max),this.boundingBox.expandByPoint(ye)):(this.boundingBox.expandByPoint(Le.min),this.boundingBox.expandByPoint(Le.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ss);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let i=this.boundingSphere.center;if(Le.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ji.setFromBufferAttribute(o),this.morphTargetsRelative?(ye.addVectors(Le.min,Ji.min),Le.expandByPoint(ye),ye.addVectors(Le.max,Ji.max),Le.expandByPoint(ye)):(Le.expandByPoint(Ji.min),Le.expandByPoint(Ji.max))}Le.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)ye.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(ye));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)ye.fromBufferAttribute(o,l),c&&(vi.fromBufferAttribute(t,l),ye.add(vi)),s=Math.max(s,i.distanceToSquared(ye))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Oe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let q=0;q<i.count;q++)o[q]=new L,c[q]=new L;let l=new L,h=new L,u=new L,d=new ct,f=new ct,m=new ct,A=new L,g=new L;function p(q,M,y){l.fromBufferAttribute(i,q),h.fromBufferAttribute(i,M),u.fromBufferAttribute(i,y),d.fromBufferAttribute(r,q),f.fromBufferAttribute(r,M),m.fromBufferAttribute(r,y),h.sub(l),u.sub(l),f.sub(d),m.sub(d);let T=1/(f.x*m.y-m.x*f.y);isFinite(T)&&(A.copy(h).multiplyScalar(m.y).addScaledVector(u,-f.y).multiplyScalar(T),g.copy(u).multiplyScalar(f.x).addScaledVector(h,-m.x).multiplyScalar(T),o[q].add(A),o[M].add(A),o[y].add(A),c[q].add(g),c[M].add(g),c[y].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let q=0,M=b.length;q<M;++q){let y=b[q],T=y.start,H=y.count;for(let F=T,z=T+H;F<z;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let I=new L,v=new L,D=new L,w=new L;function R(q){D.fromBufferAttribute(s,q),w.copy(D);let M=o[q];I.copy(M),I.sub(D.multiplyScalar(D.dot(M))).normalize(),v.crossVectors(w,M);let T=v.dot(c[q])<0?-1:1;a.setXYZW(q,I.x,I.y,I.z,T)}for(let q=0,M=b.length;q<M;++q){let y=b[q],T=y.start,H=y.count;for(let F=T,z=T+H;F<z;F+=3)R(t.getX(F+0)),R(t.getX(F+1)),R(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Oe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);let s=new L,r=new L,a=new L,o=new L,c=new L,l=new L,h=new L,u=new L;if(t)for(let d=0,f=t.count;d<f;d+=3){let m=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,m),c.fromBufferAttribute(i,A),l.fromBufferAttribute(i,g),o.add(h),c.add(h),l.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(A,c.x,c.y,c.z),i.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)ye.fromBufferAttribute(t,e),ye.normalize(),t.setXYZ(e,ye.x,ye.y,ye.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),f=0,m=0;for(let A=0,g=c.length;A<g;A++){o.isInterleavedBufferAttribute?f=c[A]*o.data.stride+o.offset:f=c[A]*h;for(let p=0;p<h;p++)d[m++]=l[f++]}return new Oe(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],l=t(c,i);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],f=t(d,i);c.push(f)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let l=i[c];t.data.attributes[c]=l.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let f=l[u];h.push(f.toJSON(t.data))}h.length>0&&(s[c]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let l in s){let h=s[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bc=new ge,Gn=new $a,Ts=new ss,zc=new L,Rs=new L,Ps=new L,qs=new L,jr=new L,Vs=new L,kc=new L,Ls=new L,ie=class extends Ee{constructor(t=new ze,e=new Fn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Vs.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(jr.fromBufferAttribute(u,t),a?Vs.addScaledVector(jr,h):Vs.addScaledVector(jr.sub(e),h))}e.add(Vs)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Ts.copy(i.boundingSphere),Ts.applyMatrix4(r),Gn.copy(t.ray).recast(t.near),!(Ts.containsPoint(Gn.origin)===!1&&(Gn.intersectSphere(Ts,zc)===null||Gn.origin.distanceToSquared(zc)>(t.far-t.near)**2))&&(Bc.copy(r).invert(),Gn.copy(t.ray).applyMatrix4(Bc),!(i.boundingBox!==null&&Gn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Gn)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),I=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,D=I;v<D;v+=3){let w=o.getX(v),R=o.getX(v+1),q=o.getX(v+2);s=Us(this,p,t,i,l,h,u,w,R,q),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),A=Math.min(o.count,f.start+f.count);for(let g=m,p=A;g<p;g+=3){let b=o.getX(g),I=o.getX(g+1),v=o.getX(g+2);s=Us(this,a,t,i,l,h,u,b,I,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],p=a[g.materialIndex],b=Math.max(g.start,f.start),I=Math.min(c.count,Math.min(g.start+g.count,f.start+f.count));for(let v=b,D=I;v<D;v+=3){let w=v,R=v+1,q=v+2;s=Us(this,p,t,i,l,h,u,w,R,q),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let m=Math.max(0,f.start),A=Math.min(c.count,f.start+f.count);for(let g=m,p=A;g<p;g+=3){let b=g,I=g+1,v=g+2;s=Us(this,a,t,i,l,h,u,b,I,v),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function mu(n,t,e,i,s,r,a,o){let c;if(t.side===Pe?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Un,o),c===null)return null;Ls.copy(o),Ls.applyMatrix4(n.matrixWorld);let l=e.ray.origin.distanceTo(Ls);return l<e.near||l>e.far?null:{distance:l,point:Ls.clone(),object:n}}function Us(n,t,e,i,s,r,a,o,c,l){n.getVertexPosition(o,Rs),n.getVertexPosition(c,Ps),n.getVertexPosition(l,qs);let h=mu(n,t,e,i,Rs,Ps,qs,kc);if(h){let u=new L;Jn.getBarycoord(kc,Rs,Ps,qs,u),s&&(h.uv=Jn.getInterpolatedAttribute(s,o,c,l,u,new ct)),r&&(h.uv1=Jn.getInterpolatedAttribute(r,o,c,l,u,new ct)),a&&(h.normal=Jn.getInterpolatedAttribute(a,o,c,l,u,new L),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new L,materialIndex:0};Jn.getNormal(Rs,Ps,qs,d.normal),h.face=d,h.barycoord=u}return h}var ke=class n extends ze{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,f=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,s,a,2),m("x","z","y",1,-1,t,i,-e,s,a,3),m("x","y","z",1,-1,t,e,i,s,r,4),m("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new de(l,3)),this.setAttribute("normal",new de(h,3)),this.setAttribute("uv",new de(u,2));function m(A,g,p,b,I,v,D,w,R,q,M){let y=v/R,T=D/q,H=v/2,F=D/2,z=w/2,K=R+1,k=q+1,et=0,G=0,ot=new L;for(let gt=0;gt<k;gt++){let yt=gt*T-F;for(let Ft=0;Ft<K;Ft++){let Qt=Ft*y-H;ot[A]=Qt*b,ot[g]=yt*I,ot[p]=z,l.push(ot.x,ot.y,ot.z),ot[A]=0,ot[g]=0,ot[p]=w>0?1:-1,h.push(ot.x,ot.y,ot.z),u.push(Ft/R),u.push(1-gt/q),et+=1}}for(let gt=0;gt<q;gt++)for(let yt=0;yt<R;yt++){let Ft=d+yt+K*gt,Qt=d+yt+K*(gt+1),Z=d+(yt+1)+K*(gt+1),it=d+(yt+1)+K*gt;c.push(Ft,Qt,it),c.push(Qt,Z,it),G+=6}o.addGroup(f,G,M),f+=G,d+=et}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ui(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function be(n){let t={};for(let e=0;e<n.length;e++){let i=Ui(n[e]);for(let s in i)t[s]=i[s]}return t}function Au(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Fl(n){let t=n.getRenderTarget();return t===null?n.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Kt.workingColorSpace}var xu={clone:Ui,merge:be},Cu=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vu=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,on=class extends ni{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Cu,this.fragmentShader=vu,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ui(t.uniforms),this.uniformsGroups=Au(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ir=class extends Ee{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ge,this.projectionMatrix=new ge,this.projectionMatrixInverse=new ge,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pn=new L,Hc=new ct,Gc=new ct,Ue=class extends ir{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Pr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ka*2*Math.atan(Math.tan(Pr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Hc,Gc),e.subVectors(Gc,Hc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Pr*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/l,s*=a.width/c,i*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},yi=-90,_i=1,to=class extends Ee{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ue(yi,_i,t,e);s.layers=this.layers,this.add(s);let r=new Ue(yi,_i,t,e);r.layers=this.layers,this.add(r);let a=new Ue(yi,_i,t,e);a.layers=this.layers,this.add(a);let o=new Ue(yi,_i,t,e);o.layers=this.layers,this.add(o);let c=new Ue(yi,_i,t,e);c.layers=this.layers,this.add(c);let l=new Ue(yi,_i,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===Cn)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Js)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,l),i.texture.generateMipmaps=A,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sr=class extends Be{constructor(t,e,i,s,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Pi,super(t,e,i,s,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},eo=class extends _n{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new sr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:rn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ke(5,5,5),r=new on({name:"CubemapFromEquirect",uniforms:Ui(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Pe,blending:Vn});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===$n&&(e.minFilter=rn),new to(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Qr=new L,yu=new L,_u=new zt,mn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Qr.subVectors(i,e).cross(yu.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Qr),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||_u.getNormalMatrix(t),s=this.coplanarPoint(Qr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Wn=new ss,Ds=new L,rs=class{constructor(t=new mn,e=new mn,i=new mn,s=new mn,r=new mn,a=new mn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Cn){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],l=s[4],h=s[5],u=s[6],d=s[7],f=s[8],m=s[9],A=s[10],g=s[11],p=s[12],b=s[13],I=s[14],v=s[15];if(i[0].setComponents(c-r,d-l,g-f,v-p).normalize(),i[1].setComponents(c+r,d+l,g+f,v+p).normalize(),i[2].setComponents(c+a,d+h,g+m,v+b).normalize(),i[3].setComponents(c-a,d-h,g-m,v-b).normalize(),i[4].setComponents(c-o,d-u,g-A,v-I).normalize(),e===Cn)i[5].setComponents(c+o,d+u,g+A,v+I).normalize();else if(e===Js)i[5].setComponents(o,u,A,I).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Wn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Wn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Wn)}intersectsSprite(t){return Wn.center.set(0,0,0),Wn.radius=.7071067811865476,Wn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Wn)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(Ds.x=s.normal.x>0?t.max.x:t.min.x,Ds.y=s.normal.y>0?t.max.y:t.min.y,Ds.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ds)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ol(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Iu(n){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=n.createBuffer();n.bindBuffer(c,d),n.bufferData(c,l,h),o.onUploadCallback();let f;if(l instanceof Float32Array)f=n.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(l instanceof Int16Array)f=n.SHORT;else if(l instanceof Uint32Array)f=n.UNSIGNED_INT;else if(l instanceof Int32Array)f=n.INT;else if(l instanceof Int8Array)f=n.BYTE;else if(l instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:f,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,c,l){let h=c.array,u=c.updateRanges;if(n.bindBuffer(l,o),u.length===0)n.bufferSubData(l,0,h);else{u.sort((f,m)=>f.start-m.start);let d=0;for(let f=1;f<u.length;f++){let m=u[d],A=u[f];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++d,u[d]=A)}u.length=d+1;for(let f=0,m=u.length;f<m;f++){let A=u[f];n.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(n.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(l.buffer,o,c),l.version=o.version}}return{get:s,remove:r,update:a}}var rr=class n extends ze{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),l=o+1,h=c+1,u=t/o,d=e/c,f=[],m=[],A=[],g=[];for(let p=0;p<h;p++){let b=p*d-a;for(let I=0;I<l;I++){let v=I*u-r;m.push(v,-b,0),A.push(0,0,1),g.push(I/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let b=0;b<o;b++){let I=b+l*p,v=b+l*(p+1),D=b+1+l*(p+1),w=b+1+l*p;f.push(I,v,w),f.push(v,D,w)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(A,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Mu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Su=`#ifdef USE_ALPHAHASH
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
#endif`,bu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,wu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Tu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ru=`#ifdef USE_AOMAP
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
#endif`,Pu=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,qu=`#ifdef USE_BATCHING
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
#endif`,Vu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Lu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Uu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Du=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Nu=`#ifdef USE_IRIDESCENCE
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
#endif`,Fu=`#ifdef USE_BUMPMAP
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
#endif`,Ou=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,zu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ku=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Hu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Gu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Wu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Xu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Yu=`#define PI 3.141592653589793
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
} // validated`,Zu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Ku=`vec3 transformedNormal = objectNormal;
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
#endif`,Ju=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ju=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Qu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,$u=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,td="gl_FragColor = linearToOutputTexel( gl_FragColor );",ed=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,sd=`#ifdef USE_ENVMAP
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
#endif`,rd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,ad=`#ifdef USE_ENVMAP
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
#endif`,od=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,ld=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,hd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ud=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,fd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,pd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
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
#endif`,md=`#ifdef USE_ENVMAP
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
#endif`,Ad=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,xd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,vd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,yd=`PhysicalMaterial material;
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
#endif`,_d=`struct PhysicalMaterial {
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
}`,Id=`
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
#endif`,Md=`#if defined( RE_IndirectDiffuse )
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
#endif`,Sd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,bd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,wd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Td=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Rd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Pd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,qd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vd=`#if defined( USE_POINTS_UV )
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
#endif`,Ld=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Ud=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Dd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Nd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Fd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Od=`#ifdef USE_MORPHTARGETS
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
#endif`,Bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,zd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,kd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Gd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Wd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Xd=`#ifdef USE_NORMALMAP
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
#endif`,Yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Kd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,$d=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,tf=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ef=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,nf=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sf=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rf=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,af=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,of=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,cf=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,lf=`float getShadowMask() {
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
}`,hf=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,uf=`#ifdef USE_SKINNING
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
#endif`,df=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,ff=`#ifdef USE_SKINNING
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
#endif`,pf=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,gf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,mf=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Af=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xf=`#ifdef USE_TRANSMISSION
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
#endif`,Cf=`#ifdef USE_TRANSMISSION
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
#endif`,vf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,yf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,_f=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,If=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Mf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Sf=`uniform sampler2D t2D;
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
}`,bf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ef=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Tf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rf=`#include <common>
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
}`,Pf=`#if DEPTH_PACKING == 3200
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
}`,qf=`#define DISTANCE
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
}`,Vf=`#define DISTANCE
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
}`,Lf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Uf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Df=`uniform float scale;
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
}`,Nf=`uniform vec3 diffuse;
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
}`,Ff=`#include <common>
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
}`,Of=`uniform vec3 diffuse;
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
}`,Bf=`#define LAMBERT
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
}`,zf=`#define LAMBERT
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
}`,kf=`#define MATCAP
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
}`,Hf=`#define MATCAP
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
}`,Gf=`#define NORMAL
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
}`,Wf=`#define NORMAL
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
}`,Xf=`#define PHONG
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
}`,Yf=`#define PHONG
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
}`,Zf=`#define STANDARD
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
}`,Kf=`#define STANDARD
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
}`,Jf=`#define TOON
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
}`,jf=`#define TOON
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
}`,Qf=`uniform float size;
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
}`,$f=`uniform vec3 diffuse;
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
}`,tp=`#include <common>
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
}`,ep=`uniform vec3 color;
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
}`,np=`uniform float rotation;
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
}`,ip=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:Mu,alphahash_pars_fragment:Su,alphamap_fragment:bu,alphamap_pars_fragment:Eu,alphatest_fragment:wu,alphatest_pars_fragment:Tu,aomap_fragment:Ru,aomap_pars_fragment:Pu,batching_pars_vertex:qu,batching_vertex:Vu,begin_vertex:Lu,beginnormal_vertex:Uu,bsdfs:Du,iridescence_fragment:Nu,bumpmap_pars_fragment:Fu,clipping_planes_fragment:Ou,clipping_planes_pars_fragment:Bu,clipping_planes_pars_vertex:zu,clipping_planes_vertex:ku,color_fragment:Hu,color_pars_fragment:Gu,color_pars_vertex:Wu,color_vertex:Xu,common:Yu,cube_uv_reflection_fragment:Zu,defaultnormal_vertex:Ku,displacementmap_pars_vertex:Ju,displacementmap_vertex:ju,emissivemap_fragment:Qu,emissivemap_pars_fragment:$u,colorspace_fragment:td,colorspace_pars_fragment:ed,envmap_fragment:nd,envmap_common_pars_fragment:id,envmap_pars_fragment:sd,envmap_pars_vertex:rd,envmap_physical_pars_fragment:md,envmap_vertex:ad,fog_vertex:od,fog_pars_vertex:cd,fog_fragment:ld,fog_pars_fragment:hd,gradientmap_pars_fragment:ud,lightmap_pars_fragment:dd,lights_lambert_fragment:fd,lights_lambert_pars_fragment:pd,lights_pars_begin:gd,lights_toon_fragment:Ad,lights_toon_pars_fragment:xd,lights_phong_fragment:Cd,lights_phong_pars_fragment:vd,lights_physical_fragment:yd,lights_physical_pars_fragment:_d,lights_fragment_begin:Id,lights_fragment_maps:Md,lights_fragment_end:Sd,logdepthbuf_fragment:bd,logdepthbuf_pars_fragment:Ed,logdepthbuf_pars_vertex:wd,logdepthbuf_vertex:Td,map_fragment:Rd,map_pars_fragment:Pd,map_particle_fragment:qd,map_particle_pars_fragment:Vd,metalnessmap_fragment:Ld,metalnessmap_pars_fragment:Ud,morphinstance_vertex:Dd,morphcolor_vertex:Nd,morphnormal_vertex:Fd,morphtarget_pars_vertex:Od,morphtarget_vertex:Bd,normal_fragment_begin:zd,normal_fragment_maps:kd,normal_pars_fragment:Hd,normal_pars_vertex:Gd,normal_vertex:Wd,normalmap_pars_fragment:Xd,clearcoat_normal_fragment_begin:Yd,clearcoat_normal_fragment_maps:Zd,clearcoat_pars_fragment:Kd,iridescence_pars_fragment:Jd,opaque_fragment:jd,packing:Qd,premultiplied_alpha_fragment:$d,project_vertex:tf,dithering_fragment:ef,dithering_pars_fragment:nf,roughnessmap_fragment:sf,roughnessmap_pars_fragment:rf,shadowmap_pars_fragment:af,shadowmap_pars_vertex:of,shadowmap_vertex:cf,shadowmask_pars_fragment:lf,skinbase_vertex:hf,skinning_pars_vertex:uf,skinning_vertex:df,skinnormal_vertex:ff,specularmap_fragment:pf,specularmap_pars_fragment:gf,tonemapping_fragment:mf,tonemapping_pars_fragment:Af,transmission_fragment:xf,transmission_pars_fragment:Cf,uv_pars_fragment:vf,uv_pars_vertex:yf,uv_vertex:_f,worldpos_vertex:If,background_vert:Mf,background_frag:Sf,backgroundCube_vert:bf,backgroundCube_frag:Ef,cube_vert:wf,cube_frag:Tf,depth_vert:Rf,depth_frag:Pf,distanceRGBA_vert:qf,distanceRGBA_frag:Vf,equirect_vert:Lf,equirect_frag:Uf,linedashed_vert:Df,linedashed_frag:Nf,meshbasic_vert:Ff,meshbasic_frag:Of,meshlambert_vert:Bf,meshlambert_frag:zf,meshmatcap_vert:kf,meshmatcap_frag:Hf,meshnormal_vert:Gf,meshnormal_frag:Wf,meshphong_vert:Xf,meshphong_frag:Yf,meshphysical_vert:Zf,meshphysical_frag:Kf,meshtoon_vert:Jf,meshtoon_frag:jf,points_vert:Qf,points_frag:$f,shadow_vert:tp,shadow_frag:ep,sprite_vert:np,sprite_frag:ip},lt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new zt}},envmap:{envMap:{value:null},envMapRotation:{value:new zt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new zt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new zt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new zt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new zt},normalScale:{value:new ct(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new zt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new zt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new zt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new zt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0},uvTransform:{value:new zt}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new ct(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new zt},alphaMap:{value:null},alphaMapTransform:{value:new zt},alphaTest:{value:0}}},sn={basic:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:be([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:be([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:be([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:be([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:be([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:be([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:be([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:be([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new zt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new zt}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:be([lt.common,lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:be([lt.lights,lt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};sn.physical={uniforms:be([sn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new zt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new zt},clearcoatNormalScale:{value:new ct(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new zt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new zt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new zt},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new zt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new zt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new zt},transmissionSamplerSize:{value:new ct},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new zt},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new zt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new zt},anisotropyVector:{value:new ct},anisotropyMap:{value:null},anisotropyMapTransform:{value:new zt}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var Ns={r:0,b:0,g:0},Xn=new an,sp=new ge;function rp(n,t,e,i,s,r,a){let o=new Yt(0),c=r===!0?0:1,l,h,u=null,d=0,f=null;function m(b){let I=b.isScene===!0?b.background:null;return I&&I.isTexture&&(I=(b.backgroundBlurriness>0?e:t).get(I)),I}function A(b){let I=!1,v=m(b);v===null?p(o,c):v&&v.isColor&&(p(v,1),I=!0);let D=n.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||I)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(b,I){let v=m(I);v&&(v.isCubeTexture||v.mapping===yr)?(h===void 0&&(h=new ie(new ke(1,1,1),new on({name:"BackgroundCubeMaterial",uniforms:Ui(sn.backgroundCube.uniforms),vertexShader:sn.backgroundCube.vertexShader,fragmentShader:sn.backgroundCube.fragmentShader,side:Pe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Xn.copy(I.backgroundRotation),Xn.x*=-1,Xn.y*=-1,Xn.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Xn.y*=-1,Xn.z*=-1),h.material.uniforms.envMap.value=v,h.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=I.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sp.makeRotationFromEuler(Xn)),h.material.toneMapped=Kt.getTransfer(v.colorSpace)!==se,(u!==v||d!==v.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),h.layers.enableAll(),b.unshift(h,h.geometry,h.material,0,0,null)):v&&v.isTexture&&(l===void 0&&(l=new ie(new rr(2,2),new on({name:"BackgroundMaterial",uniforms:Ui(sn.background.uniforms),vertexShader:sn.background.vertexShader,fragmentShader:sn.background.fragmentShader,side:Un,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(l)),l.material.uniforms.t2D.value=v,l.material.uniforms.backgroundIntensity.value=I.backgroundIntensity,l.material.toneMapped=Kt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),l.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||d!==v.version||f!==n.toneMapping)&&(l.material.needsUpdate=!0,u=v,d=v.version,f=n.toneMapping),l.layers.enableAll(),b.unshift(l,l.geometry,l.material,0,0,null))}function p(b,I){b.getRGB(Ns,Fl(n)),i.buffers.color.setClear(Ns.r,Ns.g,Ns.b,I,a)}return{getClearColor:function(){return o},setClearColor:function(b,I=1){o.set(b),c=I,p(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(b){c=b,p(o,c)},render:A,addToRenderList:g}}function ap(n,t){let e=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},s=d(null),r=s,a=!1;function o(y,T,H,F,z){let K=!1,k=u(F,H,T);r!==k&&(r=k,l(r.object)),K=f(y,F,H,z),K&&m(y,F,H,z),z!==null&&t.update(z,n.ELEMENT_ARRAY_BUFFER),(K||a)&&(a=!1,v(y,T,H,F),z!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function c(){return n.createVertexArray()}function l(y){return n.bindVertexArray(y)}function h(y){return n.deleteVertexArray(y)}function u(y,T,H){let F=H.wireframe===!0,z=i[y.id];z===void 0&&(z={},i[y.id]=z);let K=z[T.id];K===void 0&&(K={},z[T.id]=K);let k=K[F];return k===void 0&&(k=d(c()),K[F]=k),k}function d(y){let T=[],H=[],F=[];for(let z=0;z<e;z++)T[z]=0,H[z]=0,F[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:T,enabledAttributes:H,attributeDivisors:F,object:y,attributes:{},index:null}}function f(y,T,H,F){let z=r.attributes,K=T.attributes,k=0,et=H.getAttributes();for(let G in et)if(et[G].location>=0){let gt=z[G],yt=K[G];if(yt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(yt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(yt=y.instanceColor)),gt===void 0||gt.attribute!==yt||yt&&gt.data!==yt.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function m(y,T,H,F){let z={},K=T.attributes,k=0,et=H.getAttributes();for(let G in et)if(et[G].location>=0){let gt=K[G];gt===void 0&&(G==="instanceMatrix"&&y.instanceMatrix&&(gt=y.instanceMatrix),G==="instanceColor"&&y.instanceColor&&(gt=y.instanceColor));let yt={};yt.attribute=gt,gt&&gt.data&&(yt.data=gt.data),z[G]=yt,k++}r.attributes=z,r.attributesNum=k,r.index=F}function A(){let y=r.newAttributes;for(let T=0,H=y.length;T<H;T++)y[T]=0}function g(y){p(y,0)}function p(y,T){let H=r.newAttributes,F=r.enabledAttributes,z=r.attributeDivisors;H[y]=1,F[y]===0&&(n.enableVertexAttribArray(y),F[y]=1),z[y]!==T&&(n.vertexAttribDivisor(y,T),z[y]=T)}function b(){let y=r.newAttributes,T=r.enabledAttributes;for(let H=0,F=T.length;H<F;H++)T[H]!==y[H]&&(n.disableVertexAttribArray(H),T[H]=0)}function I(y,T,H,F,z,K,k){k===!0?n.vertexAttribIPointer(y,T,H,z,K):n.vertexAttribPointer(y,T,H,F,z,K)}function v(y,T,H,F){A();let z=F.attributes,K=H.getAttributes(),k=T.defaultAttributeValues;for(let et in K){let G=K[et];if(G.location>=0){let ot=z[et];if(ot===void 0&&(et==="instanceMatrix"&&y.instanceMatrix&&(ot=y.instanceMatrix),et==="instanceColor"&&y.instanceColor&&(ot=y.instanceColor)),ot!==void 0){let gt=ot.normalized,yt=ot.itemSize,Ft=t.get(ot);if(Ft===void 0)continue;let Qt=Ft.buffer,Z=Ft.type,it=Ft.bytesPerElement,_t=Z===n.INT||Z===n.UNSIGNED_INT||ot.gpuType===No;if(ot.isInterleavedBufferAttribute){let rt=ot.data,Rt=rt.stride,Dt=ot.offset;if(rt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<G.locationSize;Lt++)p(G.location+Lt,rt.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let Lt=0;Lt<G.locationSize;Lt++)g(G.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let Lt=0;Lt<G.locationSize;Lt++)I(G.location+Lt,yt/G.locationSize,Z,gt,Rt*it,(Dt+yt/G.locationSize*Lt)*it,_t)}else{if(ot.isInstancedBufferAttribute){for(let rt=0;rt<G.locationSize;rt++)p(G.location+rt,ot.meshPerAttribute);y.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let rt=0;rt<G.locationSize;rt++)g(G.location+rt);n.bindBuffer(n.ARRAY_BUFFER,Qt);for(let rt=0;rt<G.locationSize;rt++)I(G.location+rt,yt/G.locationSize,Z,gt,yt*it,yt/G.locationSize*rt*it,_t)}}else if(k!==void 0){let gt=k[et];if(gt!==void 0)switch(gt.length){case 2:n.vertexAttrib2fv(G.location,gt);break;case 3:n.vertexAttrib3fv(G.location,gt);break;case 4:n.vertexAttrib4fv(G.location,gt);break;default:n.vertexAttrib1fv(G.location,gt)}}}}b()}function D(){q();for(let y in i){let T=i[y];for(let H in T){let F=T[H];for(let z in F)h(F[z].object),delete F[z];delete T[H]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;let T=i[y.id];for(let H in T){let F=T[H];for(let z in F)h(F[z].object),delete F[z];delete T[H]}delete i[y.id]}function R(y){for(let T in i){let H=i[T];if(H[y.id]===void 0)continue;let F=H[y.id];for(let z in F)h(F[z].object),delete F[z];delete H[y.id]}}function q(){M(),a=!0,r!==s&&(r=s,l(r.object))}function M(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:q,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:w,releaseStatesOfProgram:R,initAttributes:A,enableAttribute:g,disableUnusedAttributes:b}}function op(n,t,e){let i;function s(l){i=l}function r(l,h){n.drawArrays(i,l,h),e.update(h,i,1)}function a(l,h,u){u!==0&&(n.drawArraysInstanced(i,l,h,u),e.update(h,i,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,l,0,h,0,u);let f=0;for(let m=0;m<u;m++)f+=h[m];e.update(f,i,1)}function c(l,h,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{f.multiDrawArraysInstancedWEBGL(i,l,0,h,0,d,0,u);let m=0;for(let A=0;A<u;A++)m+=h[A]*d[A];e.update(m,i,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function cp(n,t,e,i){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let R=t.get("EXT_texture_filter_anisotropic");s=n.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(R){return!(R!==Qe&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(R){let q=R===ps&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(R!==yn&&i.convert(R)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&R!==xn&&!q)}function c(R){if(R==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),b=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),I=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:b,maxVaryings:I,maxFragmentUniforms:v,vertexTextures:D,maxSamples:w}}function lp(n){let t=this,e=null,i=0,s=!1,r=!1,a=new mn,o=new zt,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||i!==0||s;return s=d,i=u.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){let m=u.clippingPlanes,A=u.clipIntersection,g=u.clipShadows,p=n.get(u);if(!s||m===null||m.length===0||r&&!g)r?h(null):l();else{let b=r?0:i,I=b*4,v=p.clippingState||null;c.value=v,v=h(m,d,I,f);for(let D=0;D!==I;++D)v[D]=e[D];p.clippingState=v,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=b}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,m){let A=u!==null?u.length:0,g=null;if(A!==0){if(g=c.value,m!==!0||g===null){let p=f+A*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(g===null||g.length<p)&&(g=new Float32Array(p));for(let I=0,v=f;I!==A;++I,v+=4)a.copy(u[I]).applyMatrix4(b,o),a.normal.toArray(g,v),g[v+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function hp(n){let t=new WeakMap;function e(a,o){return o===xa?a.mapping=Pi:o===Ca&&(a.mapping=qi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===xa||o===Ca)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new eo(c.height);return l.fromEquirectangularTexture(n,a),t.set(a,l),a.addEventListener("dispose",s),e(l.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Di=class extends ir{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Mi=4,Wc=[.125,.215,.35,.446,.526,.582],jn=20,$r=new Di,Xc=new Yt,ta=null,ea=0,na=0,ia=!1,Zn=(1+Math.sqrt(5))/2,Ii=1/Zn,Yc=[new L(-Zn,Ii,0),new L(Zn,Ii,0),new L(-Ii,0,Zn),new L(Ii,0,Zn),new L(0,Zn,-Ii),new L(0,Zn,Ii),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],ar=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Kc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ta,ea,na),this._renderer.xr.enabled=ia,t.scissorTest=!1,Fs(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Pi||t.mapping===qi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ta=this._renderer.getRenderTarget(),ea=this._renderer.getActiveCubeFace(),na=this._renderer.getActiveMipmapLevel(),ia=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:rn,minFilter:rn,generateMipmaps:!1,type:ps,format:Qe,colorSpace:Oi,depthBuffer:!1},s=Zc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=up(r)),this._blurMaterial=dp(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,$r)}_sceneToCubeUV(t,e,i,s){let o=new Ue(90,1,e,i),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xc),h.toneMapping=Ln,h.autoClear=!1;let f=new Fn({name:"PMREM.Background",side:Pe,depthWrite:!1,depthTest:!1}),m=new ie(new ke,f),A=!1,g=t.background;g?g.isColor&&(f.color.copy(g),t.background=null,A=!0):(f.color.copy(Xc),A=!0);for(let p=0;p<6;p++){let b=p%3;b===0?(o.up.set(0,c[p],0),o.lookAt(l[p],0,0)):b===1?(o.up.set(0,0,c[p]),o.lookAt(0,l[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,l[p]));let I=this._cubeSize;Fs(s,b*I,p>2?I:0,I,I),h.setRenderTarget(s),A&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Pi||t.mapping===qi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Kc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Fs(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,$r)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Yc[(s-r-1)%Yc.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],l),d=l.uniforms,f=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*jn-1),A=r/m,g=isFinite(r)?1+Math.floor(h*A):jn;g>jn&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${jn}`);let p=[],b=0;for(let R=0;R<jn;++R){let q=R/A,M=Math.exp(-q*q/2);p.push(M),R===0?b+=M:R<g&&(b+=2*M)}for(let R=0;R<p.length;R++)p[R]=p[R]/b;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:I}=this;d.dTheta.value=m,d.mipInt.value=I-i;let v=this._sizeLods[s],D=3*v*(s>I-Mi?s-I+Mi:0),w=4*(this._cubeSize-v);Fs(e,D,w,3*v,2*v),c.setRenderTarget(e),c.render(u,$r)}};function up(n){let t=[],e=[],i=[],s=n,r=n-Mi+1+Wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Mi?c=Wc[a-n+Mi-1]:a===0&&(c=0),i.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,m=6,A=3,g=2,p=1,b=new Float32Array(A*m*f),I=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,q=w>2?0:-1,M=[R,q,0,R+2/3,q,0,R+2/3,q+1,0,R,q,0,R+2/3,q+1,0,R,q+1,0];b.set(M,A*m*w),I.set(d,g*m*w);let y=[w,w,w,w,w,w];v.set(y,p*m*w)}let D=new ze;D.setAttribute("position",new Oe(b,A)),D.setAttribute("uv",new Oe(I,g)),D.setAttribute("faceIndex",new Oe(v,p)),t.push(D),s>Mi&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Zc(n,t,e){let i=new _n(n,t,e);return i.texture.mapping=yr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Fs(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function dp(n,t,e){let i=new Float32Array(jn),s=new L(0,1,0);return new on({name:"SphericalGaussianBlur",defines:{n:jn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Kc(){return new on({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ho(),fragmentShader:`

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
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Jc(){return new on({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ho(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vn,depthTest:!1,depthWrite:!1})}function Ho(){return`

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
	`}function fp(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,l=c===xa||c===Ca,h=c===Pi||c===qi;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new ar(n)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return l&&f&&f.height>0||h&&f&&s(f)?(e===null&&(e=new ar(n)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function pp(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let s=e(i);return s===null&&ji("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function gp(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let A=d.morphAttributes[m];for(let g=0,p=A.length;g<p;g++)t.remove(A[g])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],n.ARRAY_BUFFER);let f=u.morphAttributes;for(let m in f){let A=f[m];for(let g=0,p=A.length;g<p;g++)t.update(A[g],n.ARRAY_BUFFER)}}function l(u){let d=[],f=u.index,m=u.attributes.position,A=0;if(f!==null){let b=f.array;A=f.version;for(let I=0,v=b.length;I<v;I+=3){let D=b[I+0],w=b[I+1],R=b[I+2];d.push(D,w,w,R,R,D)}}else if(m!==void 0){let b=m.array;A=m.version;for(let I=0,v=b.length/3-1;I<v;I+=3){let D=I+0,w=I+1,R=I+2;d.push(D,w,w,R,R,D)}}else return;let g=new(Dl(d)?nr:er)(d,1);g.version=A;let p=r.get(u);p&&t.remove(p),r.set(u,g)}function h(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function mp(n,t,e){let i;function s(d){i=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,f){n.drawElements(i,f,r,d*a),e.update(f,i,1)}function l(d,f,m){m!==0&&(n.drawElementsInstanced(i,f,r,d*a,m),e.update(f,i,m))}function h(d,f,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,r,d,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];e.update(g,i,1)}function u(d,f,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<d.length;p++)l(d[p]/a,f[p],A[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,r,d,0,A,0,m);let p=0;for(let b=0;b<m;b++)p+=f[b]*A[b];e.update(p,i,1)}}this.setMode=s,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Ap(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function xp(n,t,e){let i=new WeakMap,s=new pe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=i.get(o);if(d===void 0||d.count!==u){let M=function(){R.dispose(),i.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],b=o.morphAttributes.color||[],I=0;f===!0&&(I=1),m===!0&&(I=2),A===!0&&(I=3);let v=o.attributes.position.count*I,D=1;v>t.maxTextureSize&&(D=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let w=new Float32Array(v*D*4*u),R=new $s(w,v,D,u);R.type=xn,R.needsUpdate=!0;let q=I*4;for(let y=0;y<u;y++){let T=g[y],H=p[y],F=b[y],z=v*D*4*y;for(let K=0;K<T.count;K++){let k=K*q;f===!0&&(s.fromBufferAttribute(T,K),w[z+k+0]=s.x,w[z+k+1]=s.y,w[z+k+2]=s.z,w[z+k+3]=0),m===!0&&(s.fromBufferAttribute(H,K),w[z+k+4]=s.x,w[z+k+5]=s.y,w[z+k+6]=s.z,w[z+k+7]=0),A===!0&&(s.fromBufferAttribute(F,K),w[z+k+8]=s.x,w[z+k+9]=s.y,w[z+k+10]=s.z,w[z+k+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:R,size:new ct(v,D)},i.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(n,"morphTexture",a.morphTexture,e);else{let f=0;for(let A=0;A<l.length;A++)f+=l[A];let m=o.morphTargetsRelative?1:1-f;c.getUniforms().setValue(n,"morphTargetBaseInfluence",m),c.getUniforms().setValue(n,"morphTargetInfluences",l)}c.getUniforms().setValue(n,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(n,"morphTargetsTextureSize",d.size)}return{update:r}}function Cp(n,t,e,i){let s=new WeakMap;function r(c){let l=i.render.frame,h=c.geometry,u=t.get(c,h);if(s.get(u)!==l&&(t.update(u),s.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==l&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;s.get(d)!==l&&(d.update(),s.set(d,l))}return u}function a(){s=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var or=class extends Be{constructor(t,e,i,s,r,a,o,c,l,h=Ei){if(h!==Ei&&h!==Li)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ei&&(i=ti),i===void 0&&h===Li&&(i=Vi),super(null,s,r,a,o,c,h,i,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:$e,this.minFilter=c!==void 0?c:$e,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Bl=new Be,jc=new or(1,1),zl=new $s,kl=new Qa,Hl=new sr,Qc=[],$c=[],tl=new Float32Array(16),el=new Float32Array(9),nl=new Float32Array(4);function zi(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Qc[s];if(r===void 0&&(r=new Float32Array(s),Qc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ce(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function ve(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ir(n,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function vp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function yp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2fv(this.addr,t),ve(e,t)}}function _p(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ce(e,t))return;n.uniform3fv(this.addr,t),ve(e,t)}}function Ip(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4fv(this.addr,t),ve(e,t)}}function Mp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;nl.set(i),n.uniformMatrix2fv(this.addr,!1,nl),ve(e,i)}}function Sp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;el.set(i),n.uniformMatrix3fv(this.addr,!1,el),ve(e,i)}}function bp(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ce(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(Ce(e,i))return;tl.set(i),n.uniformMatrix4fv(this.addr,!1,tl),ve(e,i)}}function Ep(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function wp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2iv(this.addr,t),ve(e,t)}}function Tp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3iv(this.addr,t),ve(e,t)}}function Rp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4iv(this.addr,t),ve(e,t)}}function Pp(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function qp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ce(e,t))return;n.uniform2uiv(this.addr,t),ve(e,t)}}function Vp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ce(e,t))return;n.uniform3uiv(this.addr,t),ve(e,t)}}function Lp(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ce(e,t))return;n.uniform4uiv(this.addr,t),ve(e,t)}}function Up(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r;this.type===n.SAMPLER_2D_SHADOW?(jc.compareFunction=Ul,r=jc):r=Bl,e.setTexture2D(t||r,s)}function Dp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||kl,s)}function Np(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Hl,s)}function Fp(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||zl,s)}function Op(n){switch(n){case 5126:return vp;case 35664:return yp;case 35665:return _p;case 35666:return Ip;case 35674:return Mp;case 35675:return Sp;case 35676:return bp;case 5124:case 35670:return Ep;case 35667:case 35671:return wp;case 35668:case 35672:return Tp;case 35669:case 35673:return Rp;case 5125:return Pp;case 36294:return qp;case 36295:return Vp;case 36296:return Lp;case 35678:case 36198:case 36298:case 36306:case 35682:return Up;case 35679:case 36299:case 36307:return Dp;case 35680:case 36300:case 36308:case 36293:return Np;case 36289:case 36303:case 36311:case 36292:return Fp}}function Bp(n,t){n.uniform1fv(this.addr,t)}function zp(n,t){let e=zi(t,this.size,2);n.uniform2fv(this.addr,e)}function kp(n,t){let e=zi(t,this.size,3);n.uniform3fv(this.addr,e)}function Hp(n,t){let e=zi(t,this.size,4);n.uniform4fv(this.addr,e)}function Gp(n,t){let e=zi(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Wp(n,t){let e=zi(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Xp(n,t){let e=zi(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Yp(n,t){n.uniform1iv(this.addr,t)}function Zp(n,t){n.uniform2iv(this.addr,t)}function Kp(n,t){n.uniform3iv(this.addr,t)}function Jp(n,t){n.uniform4iv(this.addr,t)}function jp(n,t){n.uniform1uiv(this.addr,t)}function Qp(n,t){n.uniform2uiv(this.addr,t)}function $p(n,t){n.uniform3uiv(this.addr,t)}function tg(n,t){n.uniform4uiv(this.addr,t)}function eg(n,t,e){let i=this.cache,s=t.length,r=Ir(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Bl,r[a])}function ng(n,t,e){let i=this.cache,s=t.length,r=Ir(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||kl,r[a])}function ig(n,t,e){let i=this.cache,s=t.length,r=Ir(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hl,r[a])}function sg(n,t,e){let i=this.cache,s=t.length,r=Ir(e,s);Ce(i,r)||(n.uniform1iv(this.addr,r),ve(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||zl,r[a])}function rg(n){switch(n){case 5126:return Bp;case 35664:return zp;case 35665:return kp;case 35666:return Hp;case 35674:return Gp;case 35675:return Wp;case 35676:return Xp;case 5124:case 35670:return Yp;case 35667:case 35671:return Zp;case 35668:case 35672:return Kp;case 35669:case 35673:return Jp;case 5125:return jp;case 36294:return Qp;case 36295:return $p;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var no=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Op(e.type)}},io=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},so=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},sa=/(\w+)(\])?(\[|\.)?/g;function il(n,t){n.seq.push(t),n.map[t.id]=t}function ag(n,t,e){let i=n.name,s=i.length;for(sa.lastIndex=0;;){let r=sa.exec(i),a=sa.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===s){il(e,l===void 0?new no(o,n,t):new io(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new so(o),il(e,u)),e=u}}}var Ti=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ag(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function sl(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var og=37297,cg=0;function lg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var rl=new zt;function hg(n){Kt._getMatrix(rl,Kt.workingColorSpace,n);let t=`mat3( ${rl.elements.map(e=>e.toFixed(4))} )`;switch(Kt.getTransfer(n)){case _r:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[t,"LinearTransferOETF"]}}function al(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+lg(n.getShaderSource(t),a)}else return s}function ug(n,t){let e=hg(t);return[`vec4 ${n}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function dg(n,t){let e;switch(t){case Dh:e="Linear";break;case Nh:e="Reinhard";break;case Fh:e="Cineon";break;case Oh:e="ACESFilmic";break;case zh:e="AgX";break;case kh:e="Neutral";break;case Bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Os=new L;function fg(){Kt.getLuminanceCoefficients(Os);let n=Os.x.toFixed(4),t=Os.y.toFixed(4),e=Os.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qi).join(`
`)}function gg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function mg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qi(n){return n!==""}function ol(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function cl(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ag=/^[ \t]*#include +<([\w\d./]+)>/gm;function ro(n){return n.replace(Ag,Cg)}var xg=new Map;function Cg(n,t){let e=Gt[t];if(e===void 0){let i=xg.get(t);if(i!==void 0)e=Gt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ro(e)}var vg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ll(n){return n.replace(vg,yg)}function yg(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function hl(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function _g(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===yl?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gh?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===gn&&(t="SHADOWMAP_TYPE_VSM"),t}function Ig(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Pi:case qi:t="ENVMAP_TYPE_CUBE";break;case yr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Mg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case qi:t="ENVMAP_MODE_REFRACTION";break}return t}function Sg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case _l:t="ENVMAP_BLENDING_MULTIPLY";break;case Lh:t="ENVMAP_BLENDING_MIX";break;case Uh:t="ENVMAP_BLENDING_ADD";break}return t}function bg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Eg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=_g(e),l=Ig(e),h=Mg(e),u=Sg(e),d=bg(e),f=pg(e),m=gg(r),A=s.createProgram(),g,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qi).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Qi).join(`
`),p.length>0&&(p+=`
`)):(g=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qi).join(`
`),p=[hl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Ln?"#define TONE_MAPPING":"",e.toneMapping!==Ln?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Ln?dg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),fg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qi).join(`
`)),a=ro(a),a=ol(a,e),a=cl(a,e),o=ro(o),o=ol(o,e),o=cl(o,e),a=ll(a),o=ll(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",e.glslVersion===Mc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Mc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let I=b+g+a,v=b+p+o,D=sl(s,s.VERTEX_SHADER,I),w=sl(s,s.FRAGMENT_SHADER,v);s.attachShader(A,D),s.attachShader(A,w),e.index0AttributeName!==void 0?s.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(A,0,"position"),s.linkProgram(A);function R(T){if(n.debug.checkShaderErrors){let H=s.getProgramInfoLog(A).trim(),F=s.getShaderInfoLog(D).trim(),z=s.getShaderInfoLog(w).trim(),K=!0,k=!0;if(s.getProgramParameter(A,s.LINK_STATUS)===!1)if(K=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,A,D,w);else{let et=al(s,D,"vertex"),G=al(s,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(A,s.VALIDATE_STATUS)+`

Material Name: `+T.name+`
Material Type: `+T.type+`

Program Info Log: `+H+`
`+et+`
`+G)}else H!==""?console.warn("THREE.WebGLProgram: Program Info Log:",H):(F===""||z==="")&&(k=!1);k&&(T.diagnostics={runnable:K,programLog:H,vertexShader:{log:F,prefix:g},fragmentShader:{log:z,prefix:p}})}s.deleteShader(D),s.deleteShader(w),q=new Ti(s,A),M=mg(s,A)}let q;this.getUniforms=function(){return q===void 0&&R(this),q};let M;this.getAttributes=function(){return M===void 0&&R(this),M};let y=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=s.getProgramParameter(A,og)),y},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=cg++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=D,this.fragmentShader=w,this}var wg=0,ao=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new oo(t),e.set(t,i)),i}},oo=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function Tg(n,t,e,i,s,r,a){let o=new tr,c=new ao,l=new Set,h=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,y,T,H,F){let z=H.fog,K=F.geometry,k=M.isMeshStandardMaterial?H.environment:null,et=(M.isMeshStandardMaterial?e:t).get(M.envMap||k),G=et&&et.mapping===yr?et.image.height:null,ot=m[M.type];M.precision!==null&&(f=s.getMaxPrecision(M.precision),f!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",f,"instead."));let gt=K.morphAttributes.position||K.morphAttributes.normal||K.morphAttributes.color,yt=gt!==void 0?gt.length:0,Ft=0;K.morphAttributes.position!==void 0&&(Ft=1),K.morphAttributes.normal!==void 0&&(Ft=2),K.morphAttributes.color!==void 0&&(Ft=3);let Qt,Z,it,_t;if(ot){let ne=sn[ot];Qt=ne.vertexShader,Z=ne.fragmentShader}else Qt=M.vertexShader,Z=M.fragmentShader,c.update(M),it=c.getVertexShaderID(M),_t=c.getFragmentShaderID(M);let rt=n.getRenderTarget(),Rt=n.state.buffers.depth.getReversed(),Dt=F.isInstancedMesh===!0,Lt=F.isBatchedMesh===!0,Zt=!!M.map,j=!!M.matcap,nt=!!et,E=!!M.aoMap,wt=!!M.lightMap,$=!!M.bumpMap,xt=!!M.normalMap,at=!!M.displacementMap,qt=!!M.emissiveMap,mt=!!M.metalnessMap,S=!!M.roughnessMap,C=M.anisotropy>0,N=M.clearcoat>0,X=M.dispersion>0,Q=M.iridescence>0,Y=M.sheen>0,Mt=M.transmission>0,ht=C&&!!M.anisotropyMap,At=N&&!!M.clearcoatMap,Wt=N&&!!M.clearcoatNormalMap,tt=N&&!!M.clearcoatRoughnessMap,Ct=Q&&!!M.iridescenceMap,Vt=Q&&!!M.iridescenceThicknessMap,Ut=Y&&!!M.sheenColorMap,vt=Y&&!!M.sheenRoughnessMap,Xt=!!M.specularMap,Ht=!!M.specularColorMap,re=!!M.specularIntensityMap,P=Mt&&!!M.transmissionMap,ut=Mt&&!!M.thicknessMap,W=!!M.gradientMap,J=!!M.alphaMap,pt=M.alphaTest>0,dt=!!M.alphaHash,Ot=!!M.extensions,fe=Ln;M.toneMapped&&(rt===null||rt.isXRRenderTarget===!0)&&(fe=n.toneMapping);let Ie={shaderID:ot,shaderType:M.type,shaderName:M.name,vertexShader:Qt,fragmentShader:Z,defines:M.defines,customVertexShaderID:it,customFragmentShaderID:_t,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:f,batching:Lt,batchingColor:Lt&&F._colorsTexture!==null,instancing:Dt,instancingColor:Dt&&F.instanceColor!==null,instancingMorph:Dt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:rt===null?n.outputColorSpace:rt.isXRRenderTarget===!0?rt.texture.colorSpace:Oi,alphaToCoverage:!!M.alphaToCoverage,map:Zt,matcap:j,envMap:nt,envMapMode:nt&&et.mapping,envMapCubeUVHeight:G,aoMap:E,lightMap:wt,bumpMap:$,normalMap:xt,displacementMap:d&&at,emissiveMap:qt,normalMapObjectSpace:xt&&M.normalMapType===Xh,normalMapTangentSpace:xt&&M.normalMapType===Ll,metalnessMap:mt,roughnessMap:S,anisotropy:C,anisotropyMap:ht,clearcoat:N,clearcoatMap:At,clearcoatNormalMap:Wt,clearcoatRoughnessMap:tt,dispersion:X,iridescence:Q,iridescenceMap:Ct,iridescenceThicknessMap:Vt,sheen:Y,sheenColorMap:Ut,sheenRoughnessMap:vt,specularMap:Xt,specularColorMap:Ht,specularIntensityMap:re,transmission:Mt,transmissionMap:P,thicknessMap:ut,gradientMap:W,opaque:M.transparent===!1&&M.blending===bi&&M.alphaToCoverage===!1,alphaMap:J,alphaTest:pt,alphaHash:dt,combine:M.combine,mapUv:Zt&&A(M.map.channel),aoMapUv:E&&A(M.aoMap.channel),lightMapUv:wt&&A(M.lightMap.channel),bumpMapUv:$&&A(M.bumpMap.channel),normalMapUv:xt&&A(M.normalMap.channel),displacementMapUv:at&&A(M.displacementMap.channel),emissiveMapUv:qt&&A(M.emissiveMap.channel),metalnessMapUv:mt&&A(M.metalnessMap.channel),roughnessMapUv:S&&A(M.roughnessMap.channel),anisotropyMapUv:ht&&A(M.anisotropyMap.channel),clearcoatMapUv:At&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:Ct&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:Vt&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:Ut&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:vt&&A(M.sheenRoughnessMap.channel),specularMapUv:Xt&&A(M.specularMap.channel),specularColorMapUv:Ht&&A(M.specularColorMap.channel),specularIntensityMapUv:re&&A(M.specularIntensityMap.channel),transmissionMapUv:P&&A(M.transmissionMap.channel),thicknessMapUv:ut&&A(M.thicknessMap.channel),alphaMapUv:J&&A(M.alphaMap.channel),vertexTangents:!!K.attributes.tangent&&(xt||C),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!K.attributes.color&&K.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!K.attributes.uv&&(Zt||J),fog:!!z,useFog:M.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Rt,skinning:F.isSkinnedMesh===!0,morphTargets:K.morphAttributes.position!==void 0,morphNormals:K.morphAttributes.normal!==void 0,morphColors:K.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ft,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:n.shadowMap.enabled&&T.length>0,shadowMapType:n.shadowMap.type,toneMapping:fe,decodeVideoTexture:Zt&&M.map.isVideoTexture===!0&&Kt.getTransfer(M.map.colorSpace)===se,decodeVideoTextureEmissive:qt&&M.emissiveMap.isVideoTexture===!0&&Kt.getTransfer(M.emissiveMap.colorSpace)===se,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===An,flipSided:M.side===Pe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Ot&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Ot&&M.extensions.multiDraw===!0||Lt)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ie.vertexUv1s=l.has(1),Ie.vertexUv2s=l.has(2),Ie.vertexUv3s=l.has(3),l.clear(),Ie}function p(M){let y=[];if(M.shaderID?y.push(M.shaderID):(y.push(M.customVertexShaderID),y.push(M.customFragmentShaderID)),M.defines!==void 0)for(let T in M.defines)y.push(T),y.push(M.defines[T]);return M.isRawShaderMaterial===!1&&(b(y,M),I(y,M),y.push(n.outputColorSpace)),y.push(M.customProgramCacheKey),y.join()}function b(M,y){M.push(y.precision),M.push(y.outputColorSpace),M.push(y.envMapMode),M.push(y.envMapCubeUVHeight),M.push(y.mapUv),M.push(y.alphaMapUv),M.push(y.lightMapUv),M.push(y.aoMapUv),M.push(y.bumpMapUv),M.push(y.normalMapUv),M.push(y.displacementMapUv),M.push(y.emissiveMapUv),M.push(y.metalnessMapUv),M.push(y.roughnessMapUv),M.push(y.anisotropyMapUv),M.push(y.clearcoatMapUv),M.push(y.clearcoatNormalMapUv),M.push(y.clearcoatRoughnessMapUv),M.push(y.iridescenceMapUv),M.push(y.iridescenceThicknessMapUv),M.push(y.sheenColorMapUv),M.push(y.sheenRoughnessMapUv),M.push(y.specularMapUv),M.push(y.specularColorMapUv),M.push(y.specularIntensityMapUv),M.push(y.transmissionMapUv),M.push(y.thicknessMapUv),M.push(y.combine),M.push(y.fogExp2),M.push(y.sizeAttenuation),M.push(y.morphTargetsCount),M.push(y.morphAttributeCount),M.push(y.numDirLights),M.push(y.numPointLights),M.push(y.numSpotLights),M.push(y.numSpotLightMaps),M.push(y.numHemiLights),M.push(y.numRectAreaLights),M.push(y.numDirLightShadows),M.push(y.numPointLightShadows),M.push(y.numSpotLightShadows),M.push(y.numSpotLightShadowsWithMaps),M.push(y.numLightProbes),M.push(y.shadowMapType),M.push(y.toneMapping),M.push(y.numClippingPlanes),M.push(y.numClipIntersection),M.push(y.depthPacking)}function I(M,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),M.push(o.mask)}function v(M){let y=m[M.type],T;if(y){let H=sn[y];T=xu.clone(H.uniforms)}else T=M.uniforms;return T}function D(M,y){let T;for(let H=0,F=h.length;H<F;H++){let z=h[H];if(z.cacheKey===y){T=z,++T.usedTimes;break}}return T===void 0&&(T=new Eg(n,y,M,r),h.push(T)),T}function w(M){if(--M.usedTimes===0){let y=h.indexOf(M);h[y]=h[h.length-1],h.pop(),M.destroy()}}function R(M){c.remove(M)}function q(){c.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:D,releaseProgram:w,releaseShaderCache:R,programs:h,dispose:q}}function Rg(){let n=new WeakMap;function t(a){return n.has(a)}function e(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function s(a,o,c){n.get(a)[o]=c}function r(){n=new WeakMap}return{has:t,get:e,remove:i,update:s,dispose:r}}function Pg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function ul(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function dl(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,f,m,A,g){let p=n[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:m,renderOrder:u.renderOrder,z:A,group:g},n[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=m,p.renderOrder=u.renderOrder,p.z=A,p.group=g),t++,p}function o(u,d,f,m,A,g){let p=a(u,d,f,m,A,g);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function c(u,d,f,m,A,g){let p=a(u,d,f,m,A,g);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function l(u,d){e.length>1&&e.sort(u||Pg),i.length>1&&i.sort(d||ul),s.length>1&&s.sort(d||ul)}function h(){for(let u=t,d=n.length;u<d;u++){let f=n[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:h,sort:l}}function qg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new dl,n.set(i,[a])):s>=r.length?(a=new dl,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Vg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Yt};break;case"SpotLight":e={position:new L,direction:new L,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new L,halfWidth:new L,halfHeight:new L};break}return n[t.id]=e,e}}}function Lg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ct,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Ug=0;function Dg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Ng(n){let t=new Vg,e=Lg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)i.probe.push(new L);let s=new L,r=new ge,a=new ge;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let f=0,m=0,A=0,g=0,p=0,b=0,I=0,v=0,D=0,w=0,R=0;l.sort(Dg);for(let M=0,y=l.length;M<y;M++){let T=l[M],H=T.color,F=T.intensity,z=T.distance,K=T.shadow&&T.shadow.map?T.shadow.map.texture:null;if(T.isAmbientLight)h+=H.r*F,u+=H.g*F,d+=H.b*F;else if(T.isLightProbe){for(let k=0;k<9;k++)i.probe[k].addScaledVector(T.sh.coefficients[k],F);R++}else if(T.isDirectionalLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),T.castShadow){let et=T.shadow,G=e.get(T);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,i.directionalShadow[f]=G,i.directionalShadowMap[f]=K,i.directionalShadowMatrix[f]=T.shadow.matrix,b++}i.directional[f]=k,f++}else if(T.isSpotLight){let k=t.get(T);k.position.setFromMatrixPosition(T.matrixWorld),k.color.copy(H).multiplyScalar(F),k.distance=z,k.coneCos=Math.cos(T.angle),k.penumbraCos=Math.cos(T.angle*(1-T.penumbra)),k.decay=T.decay,i.spot[A]=k;let et=T.shadow;if(T.map&&(i.spotLightMap[D]=T.map,D++,et.updateMatrices(T),T.castShadow&&w++),i.spotLightMatrix[A]=et.matrix,T.castShadow){let G=e.get(T);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,i.spotShadow[A]=G,i.spotShadowMap[A]=K,v++}A++}else if(T.isRectAreaLight){let k=t.get(T);k.color.copy(H).multiplyScalar(F),k.halfWidth.set(T.width*.5,0,0),k.halfHeight.set(0,T.height*.5,0),i.rectArea[g]=k,g++}else if(T.isPointLight){let k=t.get(T);if(k.color.copy(T.color).multiplyScalar(T.intensity),k.distance=T.distance,k.decay=T.decay,T.castShadow){let et=T.shadow,G=e.get(T);G.shadowIntensity=et.intensity,G.shadowBias=et.bias,G.shadowNormalBias=et.normalBias,G.shadowRadius=et.radius,G.shadowMapSize=et.mapSize,G.shadowCameraNear=et.camera.near,G.shadowCameraFar=et.camera.far,i.pointShadow[m]=G,i.pointShadowMap[m]=K,i.pointShadowMatrix[m]=T.shadow.matrix,I++}i.point[m]=k,m++}else if(T.isHemisphereLight){let k=t.get(T);k.skyColor.copy(T.color).multiplyScalar(F),k.groundColor.copy(T.groundColor).multiplyScalar(F),i.hemi[p]=k,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=lt.LTC_FLOAT_1,i.rectAreaLTC2=lt.LTC_FLOAT_2):(i.rectAreaLTC1=lt.LTC_HALF_1,i.rectAreaLTC2=lt.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;let q=i.hash;(q.directionalLength!==f||q.pointLength!==m||q.spotLength!==A||q.rectAreaLength!==g||q.hemiLength!==p||q.numDirectionalShadows!==b||q.numPointShadows!==I||q.numSpotShadows!==v||q.numSpotMaps!==D||q.numLightProbes!==R)&&(i.directional.length=f,i.spot.length=A,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=I,i.pointShadowMap.length=I,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=I,i.spotLightMatrix.length=v+D-w,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=R,q.directionalLength=f,q.pointLength=m,q.spotLength=A,q.rectAreaLength=g,q.hemiLength=p,q.numDirectionalShadows=b,q.numPointShadows=I,q.numSpotShadows=v,q.numSpotMaps=D,q.numLightProbes=R,i.version=Ug++)}function c(l,h){let u=0,d=0,f=0,m=0,A=0,g=h.matrixWorldInverse;for(let p=0,b=l.length;p<b;p++){let I=l[p];if(I.isDirectionalLight){let v=i.directional[u];v.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),u++}else if(I.isSpotLight){let v=i.spot[f];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(I.matrixWorld),s.setFromMatrixPosition(I.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(g),f++}else if(I.isRectAreaLight){let v=i.rectArea[m];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),a.identity(),r.copy(I.matrixWorld),r.premultiply(g),a.extractRotation(r),v.halfWidth.set(I.width*.5,0,0),v.halfHeight.set(0,I.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(I.isPointLight){let v=i.point[d];v.position.setFromMatrixPosition(I.matrixWorld),v.position.applyMatrix4(g),d++}else if(I.isHemisphereLight){let v=i.hemi[A];v.direction.setFromMatrixPosition(I.matrixWorld),v.direction.transformDirection(g),A++}}}return{setup:o,setupView:c,state:i}}function fl(n){let t=new Ng(n),e=[],i=[];function s(h){l.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function Fg(n){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new fl(n),t.set(s,[o])):r>=a.length?(o=new fl(n),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var co=class extends ni{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Gh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},lo=class extends ni{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function zg(n,t,e){let i=new rs,s=new ct,r=new ct,a=new pe,o=new co({depthPacking:Wh}),c=new lo,l={},h=e.maxTextureSize,u={[Un]:Pe,[Pe]:Un,[An]:An},d=new on({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ct},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let m=new ze;m.setAttribute("position",new Oe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new ie(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=yl;let p=this.type;this.render=function(w,R,q){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;let M=n.getRenderTarget(),y=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),H=n.state;H.setBlending(Vn),H.buffers.color.setClear(1,1,1,1),H.buffers.depth.setTest(!0),H.setScissorTest(!1);let F=p!==gn&&this.type===gn,z=p===gn&&this.type!==gn;for(let K=0,k=w.length;K<k;K++){let et=w[K],G=et.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",et,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let ot=G.getFrameExtents();if(s.multiply(ot),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/ot.x),s.x=r.x*ot.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/ot.y),s.y=r.y*ot.y,G.mapSize.y=r.y)),G.map===null||F===!0||z===!0){let yt=this.type!==gn?{minFilter:$e,magFilter:$e}:{};G.map!==null&&G.map.dispose(),G.map=new _n(s.x,s.y,yt),G.map.texture.name=et.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let gt=G.getViewportCount();for(let yt=0;yt<gt;yt++){let Ft=G.getViewport(yt);a.set(r.x*Ft.x,r.y*Ft.y,r.x*Ft.z,r.y*Ft.w),H.viewport(a),G.updateMatrices(et,yt),i=G.getFrustum(),v(R,q,G.camera,et,this.type)}G.isPointLightShadow!==!0&&this.type===gn&&b(G,q),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(M,y,T)};function b(w,R){let q=t.update(A);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new _n(s.x,s.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(R,null,q,d,A,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(R,null,q,f,A,null)}function I(w,R,q,M){let y=null,T=q.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(T!==void 0)y=T;else if(y=q.isPointLight===!0?c:o,n.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let H=y.uuid,F=R.uuid,z=l[H];z===void 0&&(z={},l[H]=z);let K=z[F];K===void 0&&(K=y.clone(),z[F]=K,R.addEventListener("dispose",D)),y=K}if(y.visible=R.visible,y.wireframe=R.wireframe,M===gn?y.side=R.shadowSide!==null?R.shadowSide:R.side:y.side=R.shadowSide!==null?R.shadowSide:u[R.side],y.alphaMap=R.alphaMap,y.alphaTest=R.alphaTest,y.map=R.map,y.clipShadows=R.clipShadows,y.clippingPlanes=R.clippingPlanes,y.clipIntersection=R.clipIntersection,y.displacementMap=R.displacementMap,y.displacementScale=R.displacementScale,y.displacementBias=R.displacementBias,y.wireframeLinewidth=R.wireframeLinewidth,y.linewidth=R.linewidth,q.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let H=n.properties.get(y);H.light=q}return y}function v(w,R,q,M,y){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===gn)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,w.matrixWorld);let F=t.update(w),z=w.material;if(Array.isArray(z)){let K=F.groups;for(let k=0,et=K.length;k<et;k++){let G=K[k],ot=z[G.materialIndex];if(ot&&ot.visible){let gt=I(w,ot,M,y);w.onBeforeShadow(n,w,R,q,F,gt,G),n.renderBufferDirect(q,null,F,gt,w,G),w.onAfterShadow(n,w,R,q,F,gt,G)}}}else if(z.visible){let K=I(w,z,M,y);w.onBeforeShadow(n,w,R,q,F,K,null),n.renderBufferDirect(q,null,F,K,w,null),w.onAfterShadow(n,w,R,q,F,K,null)}}let H=w.children;for(let F=0,z=H.length;F<z;F++)v(H[F],R,q,M,y)}function D(w){w.target.removeEventListener("dispose",D);for(let q in l){let M=l[q],y=w.target.uuid;y in M&&(M[y].dispose(),delete M[y])}}}var kg={[ua]:da,[fa]:ma,[pa]:Aa,[Ri]:ga,[da]:ua,[ma]:fa,[Aa]:pa,[ga]:Ri};function Hg(n,t){function e(){let P=!1,ut=new pe,W=null,J=new pe(0,0,0,0);return{setMask:function(pt){W!==pt&&!P&&(n.colorMask(pt,pt,pt,pt),W=pt)},setLocked:function(pt){P=pt},setClear:function(pt,dt,Ot,fe,Ie){Ie===!0&&(pt*=fe,dt*=fe,Ot*=fe),ut.set(pt,dt,Ot,fe),J.equals(ut)===!1&&(n.clearColor(pt,dt,Ot,fe),J.copy(ut))},reset:function(){P=!1,W=null,J.set(-1,0,0,0)}}}function i(){let P=!1,ut=!1,W=null,J=null,pt=null;return{setReversed:function(dt){if(ut!==dt){let Ot=t.get("EXT_clip_control");ut?Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.ZERO_TO_ONE_EXT):Ot.clipControlEXT(Ot.LOWER_LEFT_EXT,Ot.NEGATIVE_ONE_TO_ONE_EXT);let fe=pt;pt=null,this.setClear(fe)}ut=dt},getReversed:function(){return ut},setTest:function(dt){dt?rt(n.DEPTH_TEST):Rt(n.DEPTH_TEST)},setMask:function(dt){W!==dt&&!P&&(n.depthMask(dt),W=dt)},setFunc:function(dt){if(ut&&(dt=kg[dt]),J!==dt){switch(dt){case ua:n.depthFunc(n.NEVER);break;case da:n.depthFunc(n.ALWAYS);break;case fa:n.depthFunc(n.LESS);break;case Ri:n.depthFunc(n.LEQUAL);break;case pa:n.depthFunc(n.EQUAL);break;case ga:n.depthFunc(n.GEQUAL);break;case ma:n.depthFunc(n.GREATER);break;case Aa:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=dt}},setLocked:function(dt){P=dt},setClear:function(dt){pt!==dt&&(ut&&(dt=1-dt),n.clearDepth(dt),pt=dt)},reset:function(){P=!1,W=null,J=null,pt=null,ut=!1}}}function s(){let P=!1,ut=null,W=null,J=null,pt=null,dt=null,Ot=null,fe=null,Ie=null;return{setTest:function(ne){P||(ne?rt(n.STENCIL_TEST):Rt(n.STENCIL_TEST))},setMask:function(ne){ut!==ne&&!P&&(n.stencilMask(ne),ut=ne)},setFunc:function(ne,Xe,cn){(W!==ne||J!==Xe||pt!==cn)&&(n.stencilFunc(ne,Xe,cn),W=ne,J=Xe,pt=cn)},setOp:function(ne,Xe,cn){(dt!==ne||Ot!==Xe||fe!==cn)&&(n.stencilOp(ne,Xe,cn),dt=ne,Ot=Xe,fe=cn)},setLocked:function(ne){P=ne},setClear:function(ne){Ie!==ne&&(n.clearStencil(ne),Ie=ne)},reset:function(){P=!1,ut=null,W=null,J=null,pt=null,dt=null,Ot=null,fe=null,Ie=null}}}let r=new e,a=new i,o=new s,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,f=[],m=null,A=!1,g=null,p=null,b=null,I=null,v=null,D=null,w=null,R=new Yt(0,0,0),q=0,M=!1,y=null,T=null,H=null,F=null,z=null,K=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,et=0,G=n.getParameter(n.VERSION);G.indexOf("WebGL")!==-1?(et=parseFloat(/^WebGL (\d)/.exec(G)[1]),k=et>=1):G.indexOf("OpenGL ES")!==-1&&(et=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),k=et>=2);let ot=null,gt={},yt=n.getParameter(n.SCISSOR_BOX),Ft=n.getParameter(n.VIEWPORT),Qt=new pe().fromArray(yt),Z=new pe().fromArray(Ft);function it(P,ut,W,J){let pt=new Uint8Array(4),dt=n.createTexture();n.bindTexture(P,dt),n.texParameteri(P,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(P,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let Ot=0;Ot<W;Ot++)P===n.TEXTURE_3D||P===n.TEXTURE_2D_ARRAY?n.texImage3D(ut,0,n.RGBA,1,1,J,0,n.RGBA,n.UNSIGNED_BYTE,pt):n.texImage2D(ut+Ot,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,pt);return dt}let _t={};_t[n.TEXTURE_2D]=it(n.TEXTURE_2D,n.TEXTURE_2D,1),_t[n.TEXTURE_CUBE_MAP]=it(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[n.TEXTURE_2D_ARRAY]=it(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),_t[n.TEXTURE_3D]=it(n.TEXTURE_3D,n.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),rt(n.DEPTH_TEST),a.setFunc(Ri),$(!1),xt(gc),rt(n.CULL_FACE),E(Vn);function rt(P){h[P]!==!0&&(n.enable(P),h[P]=!0)}function Rt(P){h[P]!==!1&&(n.disable(P),h[P]=!1)}function Dt(P,ut){return u[P]!==ut?(n.bindFramebuffer(P,ut),u[P]=ut,P===n.DRAW_FRAMEBUFFER&&(u[n.FRAMEBUFFER]=ut),P===n.FRAMEBUFFER&&(u[n.DRAW_FRAMEBUFFER]=ut),!0):!1}function Lt(P,ut){let W=f,J=!1;if(P){W=d.get(ut),W===void 0&&(W=[],d.set(ut,W));let pt=P.textures;if(W.length!==pt.length||W[0]!==n.COLOR_ATTACHMENT0){for(let dt=0,Ot=pt.length;dt<Ot;dt++)W[dt]=n.COLOR_ATTACHMENT0+dt;W.length=pt.length,J=!0}}else W[0]!==n.BACK&&(W[0]=n.BACK,J=!0);J&&n.drawBuffers(W)}function Zt(P){return m!==P?(n.useProgram(P),m=P,!0):!1}let j={[Kn]:n.FUNC_ADD,[Ah]:n.FUNC_SUBTRACT,[xh]:n.FUNC_REVERSE_SUBTRACT};j[Ch]=n.MIN,j[vh]=n.MAX;let nt={[yh]:n.ZERO,[_h]:n.ONE,[Ih]:n.SRC_COLOR,[la]:n.SRC_ALPHA,[Th]:n.SRC_ALPHA_SATURATE,[Eh]:n.DST_COLOR,[Sh]:n.DST_ALPHA,[Mh]:n.ONE_MINUS_SRC_COLOR,[ha]:n.ONE_MINUS_SRC_ALPHA,[wh]:n.ONE_MINUS_DST_COLOR,[bh]:n.ONE_MINUS_DST_ALPHA,[Rh]:n.CONSTANT_COLOR,[Ph]:n.ONE_MINUS_CONSTANT_COLOR,[qh]:n.CONSTANT_ALPHA,[Vh]:n.ONE_MINUS_CONSTANT_ALPHA};function E(P,ut,W,J,pt,dt,Ot,fe,Ie,ne){if(P===Vn){A===!0&&(Rt(n.BLEND),A=!1);return}if(A===!1&&(rt(n.BLEND),A=!0),P!==mh){if(P!==g||ne!==M){if((p!==Kn||v!==Kn)&&(n.blendEquation(n.FUNC_ADD),p=Kn,v=Kn),ne)switch(P){case bi:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}else switch(P){case bi:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case mc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case xc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",P);break}b=null,I=null,D=null,w=null,R.set(0,0,0),q=0,g=P,M=ne}return}pt=pt||ut,dt=dt||W,Ot=Ot||J,(ut!==p||pt!==v)&&(n.blendEquationSeparate(j[ut],j[pt]),p=ut,v=pt),(W!==b||J!==I||dt!==D||Ot!==w)&&(n.blendFuncSeparate(nt[W],nt[J],nt[dt],nt[Ot]),b=W,I=J,D=dt,w=Ot),(fe.equals(R)===!1||Ie!==q)&&(n.blendColor(fe.r,fe.g,fe.b,Ie),R.copy(fe),q=Ie),g=P,M=!1}function wt(P,ut){P.side===An?Rt(n.CULL_FACE):rt(n.CULL_FACE);let W=P.side===Pe;ut&&(W=!W),$(W),P.blending===bi&&P.transparent===!1?E(Vn):E(P.blending,P.blendEquation,P.blendSrc,P.blendDst,P.blendEquationAlpha,P.blendSrcAlpha,P.blendDstAlpha,P.blendColor,P.blendAlpha,P.premultipliedAlpha),a.setFunc(P.depthFunc),a.setTest(P.depthTest),a.setMask(P.depthWrite),r.setMask(P.colorWrite);let J=P.stencilWrite;o.setTest(J),J&&(o.setMask(P.stencilWriteMask),o.setFunc(P.stencilFunc,P.stencilRef,P.stencilFuncMask),o.setOp(P.stencilFail,P.stencilZFail,P.stencilZPass)),qt(P.polygonOffset,P.polygonOffsetFactor,P.polygonOffsetUnits),P.alphaToCoverage===!0?rt(n.SAMPLE_ALPHA_TO_COVERAGE):Rt(n.SAMPLE_ALPHA_TO_COVERAGE)}function $(P){y!==P&&(P?n.frontFace(n.CW):n.frontFace(n.CCW),y=P)}function xt(P){P!==fh?(rt(n.CULL_FACE),P!==T&&(P===gc?n.cullFace(n.BACK):P===ph?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Rt(n.CULL_FACE),T=P}function at(P){P!==H&&(k&&n.lineWidth(P),H=P)}function qt(P,ut,W){P?(rt(n.POLYGON_OFFSET_FILL),(F!==ut||z!==W)&&(n.polygonOffset(ut,W),F=ut,z=W)):Rt(n.POLYGON_OFFSET_FILL)}function mt(P){P?rt(n.SCISSOR_TEST):Rt(n.SCISSOR_TEST)}function S(P){P===void 0&&(P=n.TEXTURE0+K-1),ot!==P&&(n.activeTexture(P),ot=P)}function C(P,ut,W){W===void 0&&(ot===null?W=n.TEXTURE0+K-1:W=ot);let J=gt[W];J===void 0&&(J={type:void 0,texture:void 0},gt[W]=J),(J.type!==P||J.texture!==ut)&&(ot!==W&&(n.activeTexture(W),ot=W),n.bindTexture(P,ut||_t[P]),J.type=P,J.texture=ut)}function N(){let P=gt[ot];P!==void 0&&P.type!==void 0&&(n.bindTexture(P.type,null),P.type=void 0,P.texture=void 0)}function X(){try{n.compressedTexImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Q(){try{n.compressedTexImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Y(){try{n.texSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Mt(){try{n.texSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function ht(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function At(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Wt(){try{n.texStorage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function tt(){try{n.texStorage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ct(){try{n.texImage2D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Vt(){try{n.texImage3D.apply(n,arguments)}catch(P){console.error("THREE.WebGLState:",P)}}function Ut(P){Qt.equals(P)===!1&&(n.scissor(P.x,P.y,P.z,P.w),Qt.copy(P))}function vt(P){Z.equals(P)===!1&&(n.viewport(P.x,P.y,P.z,P.w),Z.copy(P))}function Xt(P,ut){let W=l.get(ut);W===void 0&&(W=new WeakMap,l.set(ut,W));let J=W.get(P);J===void 0&&(J=n.getUniformBlockIndex(ut,P.name),W.set(P,J))}function Ht(P,ut){let J=l.get(ut).get(P);c.get(ut)!==J&&(n.uniformBlockBinding(ut,J,P.__bindingPointIndex),c.set(ut,J))}function re(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),h={},ot=null,gt={},u={},d=new WeakMap,f=[],m=null,A=!1,g=null,p=null,b=null,I=null,v=null,D=null,w=null,R=new Yt(0,0,0),q=0,M=!1,y=null,T=null,H=null,F=null,z=null,Qt.set(0,0,n.canvas.width,n.canvas.height),Z.set(0,0,n.canvas.width,n.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:rt,disable:Rt,bindFramebuffer:Dt,drawBuffers:Lt,useProgram:Zt,setBlending:E,setMaterial:wt,setFlipSided:$,setCullFace:xt,setLineWidth:at,setPolygonOffset:qt,setScissorTest:mt,activeTexture:S,bindTexture:C,unbindTexture:N,compressedTexImage2D:X,compressedTexImage3D:Q,texImage2D:Ct,texImage3D:Vt,updateUBOMapping:Xt,uniformBlockBinding:Ht,texStorage2D:Wt,texStorage3D:tt,texSubImage2D:Y,texSubImage3D:Mt,compressedTexSubImage2D:ht,compressedTexSubImage3D:At,scissor:Ut,viewport:vt,reset:re}}function pl(n,t,e,i){let s=Gg(i);switch(e){case El:return n*t;case Tl:return n*t;case Rl:return n*t*2;case Pl:return n*t/s.components*s.byteLength;case Bo:return n*t/s.components*s.byteLength;case ql:return n*t*2/s.components*s.byteLength;case zo:return n*t*2/s.components*s.byteLength;case wl:return n*t*3/s.components*s.byteLength;case Qe:return n*t*4/s.components*s.byteLength;case ko:return n*t*4/s.components*s.byteLength;case Gs:case Ws:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case Xs:case Ys:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ia:case Sa:return Math.max(n,16)*Math.max(t,8)/4;case _a:case Ma:return Math.max(n,8)*Math.max(t,8)/2;case ba:case Ea:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*8;case wa:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ta:return Math.floor((n+3)/4)*Math.floor((t+3)/4)*16;case Ra:return Math.floor((n+4)/5)*Math.floor((t+3)/4)*16;case Pa:return Math.floor((n+4)/5)*Math.floor((t+4)/5)*16;case qa:return Math.floor((n+5)/6)*Math.floor((t+4)/5)*16;case Va:return Math.floor((n+5)/6)*Math.floor((t+5)/6)*16;case La:return Math.floor((n+7)/8)*Math.floor((t+4)/5)*16;case Ua:return Math.floor((n+7)/8)*Math.floor((t+5)/6)*16;case Da:return Math.floor((n+7)/8)*Math.floor((t+7)/8)*16;case Na:return Math.floor((n+9)/10)*Math.floor((t+4)/5)*16;case Fa:return Math.floor((n+9)/10)*Math.floor((t+5)/6)*16;case Oa:return Math.floor((n+9)/10)*Math.floor((t+7)/8)*16;case Ba:return Math.floor((n+9)/10)*Math.floor((t+9)/10)*16;case za:return Math.floor((n+11)/12)*Math.floor((t+9)/10)*16;case ka:return Math.floor((n+11)/12)*Math.floor((t+11)/12)*16;case Zs:case Ha:case Ga:return Math.ceil(n/4)*Math.ceil(t/4)*16;case Vl:case Wa:return Math.ceil(n/4)*Math.ceil(t/4)*8;case Xa:case Ya:return Math.ceil(n/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Gg(n){switch(n){case yn:case Ml:return{byteLength:1,components:1};case is:case Sl:case ps:return{byteLength:2,components:1};case Fo:case Oo:return{byteLength:2,components:4};case ti:case No:case xn:return{byteLength:4,components:1};case bl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function Wg(n,t,e,i,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new ct,h=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,C){return f?new OffscreenCanvas(S,C):js("canvas")}function A(S,C,N){let X=1,Q=mt(S);if((Q.width>N||Q.height>N)&&(X=N/Math.max(Q.width,Q.height)),X<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let Y=Math.floor(X*Q.width),Mt=Math.floor(X*Q.height);u===void 0&&(u=m(Y,Mt));let ht=C?m(Y,Mt):u;return ht.width=Y,ht.height=Mt,ht.getContext("2d").drawImage(S,0,0,Y,Mt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+Q.width+"x"+Q.height+") to ("+Y+"x"+Mt+")."),ht}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+Q.width+"x"+Q.height+")."),S;return S}function g(S){return S.generateMipmaps}function p(S){n.generateMipmap(S)}function b(S){return S.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?n.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function I(S,C,N,X,Q=!1){if(S!==null){if(n[S]!==void 0)return n[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let Y=C;if(C===n.RED&&(N===n.FLOAT&&(Y=n.R32F),N===n.HALF_FLOAT&&(Y=n.R16F),N===n.UNSIGNED_BYTE&&(Y=n.R8)),C===n.RED_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.R8UI),N===n.UNSIGNED_SHORT&&(Y=n.R16UI),N===n.UNSIGNED_INT&&(Y=n.R32UI),N===n.BYTE&&(Y=n.R8I),N===n.SHORT&&(Y=n.R16I),N===n.INT&&(Y=n.R32I)),C===n.RG&&(N===n.FLOAT&&(Y=n.RG32F),N===n.HALF_FLOAT&&(Y=n.RG16F),N===n.UNSIGNED_BYTE&&(Y=n.RG8)),C===n.RG_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RG8UI),N===n.UNSIGNED_SHORT&&(Y=n.RG16UI),N===n.UNSIGNED_INT&&(Y=n.RG32UI),N===n.BYTE&&(Y=n.RG8I),N===n.SHORT&&(Y=n.RG16I),N===n.INT&&(Y=n.RG32I)),C===n.RGB_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RGB8UI),N===n.UNSIGNED_SHORT&&(Y=n.RGB16UI),N===n.UNSIGNED_INT&&(Y=n.RGB32UI),N===n.BYTE&&(Y=n.RGB8I),N===n.SHORT&&(Y=n.RGB16I),N===n.INT&&(Y=n.RGB32I)),C===n.RGBA_INTEGER&&(N===n.UNSIGNED_BYTE&&(Y=n.RGBA8UI),N===n.UNSIGNED_SHORT&&(Y=n.RGBA16UI),N===n.UNSIGNED_INT&&(Y=n.RGBA32UI),N===n.BYTE&&(Y=n.RGBA8I),N===n.SHORT&&(Y=n.RGBA16I),N===n.INT&&(Y=n.RGBA32I)),C===n.RGB&&N===n.UNSIGNED_INT_5_9_9_9_REV&&(Y=n.RGB9_E5),C===n.RGBA){let Mt=Q?_r:Kt.getTransfer(X);N===n.FLOAT&&(Y=n.RGBA32F),N===n.HALF_FLOAT&&(Y=n.RGBA16F),N===n.UNSIGNED_BYTE&&(Y=Mt===se?n.SRGB8_ALPHA8:n.RGBA8),N===n.UNSIGNED_SHORT_4_4_4_4&&(Y=n.RGBA4),N===n.UNSIGNED_SHORT_5_5_5_1&&(Y=n.RGB5_A1)}return(Y===n.R16F||Y===n.R32F||Y===n.RG16F||Y===n.RG32F||Y===n.RGBA16F||Y===n.RGBA32F)&&t.get("EXT_color_buffer_float"),Y}function v(S,C){let N;return S?C===null||C===ti||C===Vi?N=n.DEPTH24_STENCIL8:C===xn?N=n.DEPTH32F_STENCIL8:C===is&&(N=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):C===null||C===ti||C===Vi?N=n.DEPTH_COMPONENT24:C===xn?N=n.DEPTH_COMPONENT32F:C===is&&(N=n.DEPTH_COMPONENT16),N}function D(S,C){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==$e&&S.minFilter!==rn?Math.log2(Math.max(C.width,C.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?C.mipmaps.length:1}function w(S){let C=S.target;C.removeEventListener("dispose",w),q(C),C.isVideoTexture&&h.delete(C)}function R(S){let C=S.target;C.removeEventListener("dispose",R),y(C)}function q(S){let C=i.get(S);if(C.__webglInit===void 0)return;let N=S.source,X=d.get(N);if(X){let Q=X[C.__cacheKey];Q.usedTimes--,Q.usedTimes===0&&M(S),Object.keys(X).length===0&&d.delete(N)}i.remove(S)}function M(S){let C=i.get(S);n.deleteTexture(C.__webglTexture);let N=S.source,X=d.get(N);delete X[C.__cacheKey],a.memory.textures--}function y(S){let C=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let X=0;X<6;X++){if(Array.isArray(C.__webglFramebuffer[X]))for(let Q=0;Q<C.__webglFramebuffer[X].length;Q++)n.deleteFramebuffer(C.__webglFramebuffer[X][Q]);else n.deleteFramebuffer(C.__webglFramebuffer[X]);C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer[X])}else{if(Array.isArray(C.__webglFramebuffer))for(let X=0;X<C.__webglFramebuffer.length;X++)n.deleteFramebuffer(C.__webglFramebuffer[X]);else n.deleteFramebuffer(C.__webglFramebuffer);if(C.__webglDepthbuffer&&n.deleteRenderbuffer(C.__webglDepthbuffer),C.__webglMultisampledFramebuffer&&n.deleteFramebuffer(C.__webglMultisampledFramebuffer),C.__webglColorRenderbuffer)for(let X=0;X<C.__webglColorRenderbuffer.length;X++)C.__webglColorRenderbuffer[X]&&n.deleteRenderbuffer(C.__webglColorRenderbuffer[X]);C.__webglDepthRenderbuffer&&n.deleteRenderbuffer(C.__webglDepthRenderbuffer)}let N=S.textures;for(let X=0,Q=N.length;X<Q;X++){let Y=i.get(N[X]);Y.__webglTexture&&(n.deleteTexture(Y.__webglTexture),a.memory.textures--),i.remove(N[X])}i.remove(S)}let T=0;function H(){T=0}function F(){let S=T;return S>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+s.maxTextures),T+=1,S}function z(S){let C=[];return C.push(S.wrapS),C.push(S.wrapT),C.push(S.wrapR||0),C.push(S.magFilter),C.push(S.minFilter),C.push(S.anisotropy),C.push(S.internalFormat),C.push(S.format),C.push(S.type),C.push(S.generateMipmaps),C.push(S.premultiplyAlpha),C.push(S.flipY),C.push(S.unpackAlignment),C.push(S.colorSpace),C.join()}function K(S,C){let N=i.get(S);if(S.isVideoTexture&&at(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let X=S.image;if(X===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(X.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(N,S,C);return}}e.bindTexture(n.TEXTURE_2D,N.__webglTexture,n.TEXTURE0+C)}function k(S,C){let N=i.get(S);if(S.version>0&&N.__version!==S.version){Z(N,S,C);return}e.bindTexture(n.TEXTURE_2D_ARRAY,N.__webglTexture,n.TEXTURE0+C)}function et(S,C){let N=i.get(S);if(S.version>0&&N.__version!==S.version){Z(N,S,C);return}e.bindTexture(n.TEXTURE_3D,N.__webglTexture,n.TEXTURE0+C)}function G(S,C){let N=i.get(S);if(S.version>0&&N.__version!==S.version){it(N,S,C);return}e.bindTexture(n.TEXTURE_CUBE_MAP,N.__webglTexture,n.TEXTURE0+C)}let ot={[va]:n.REPEAT,[Qn]:n.CLAMP_TO_EDGE,[ya]:n.MIRRORED_REPEAT},gt={[$e]:n.NEAREST,[Hh]:n.NEAREST_MIPMAP_NEAREST,[Cs]:n.NEAREST_MIPMAP_LINEAR,[rn]:n.LINEAR,[Tr]:n.LINEAR_MIPMAP_NEAREST,[$n]:n.LINEAR_MIPMAP_LINEAR},yt={[Yh]:n.NEVER,[$h]:n.ALWAYS,[Zh]:n.LESS,[Ul]:n.LEQUAL,[Kh]:n.EQUAL,[Qh]:n.GEQUAL,[Jh]:n.GREATER,[jh]:n.NOTEQUAL};function Ft(S,C){if(C.type===xn&&t.has("OES_texture_float_linear")===!1&&(C.magFilter===rn||C.magFilter===Tr||C.magFilter===Cs||C.magFilter===$n||C.minFilter===rn||C.minFilter===Tr||C.minFilter===Cs||C.minFilter===$n)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(S,n.TEXTURE_WRAP_S,ot[C.wrapS]),n.texParameteri(S,n.TEXTURE_WRAP_T,ot[C.wrapT]),(S===n.TEXTURE_3D||S===n.TEXTURE_2D_ARRAY)&&n.texParameteri(S,n.TEXTURE_WRAP_R,ot[C.wrapR]),n.texParameteri(S,n.TEXTURE_MAG_FILTER,gt[C.magFilter]),n.texParameteri(S,n.TEXTURE_MIN_FILTER,gt[C.minFilter]),C.compareFunction&&(n.texParameteri(S,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(S,n.TEXTURE_COMPARE_FUNC,yt[C.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(C.magFilter===$e||C.minFilter!==Cs&&C.minFilter!==$n||C.type===xn&&t.has("OES_texture_float_linear")===!1)return;if(C.anisotropy>1||i.get(C).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");n.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(C.anisotropy,s.getMaxAnisotropy())),i.get(C).__currentAnisotropy=C.anisotropy}}}function Qt(S,C){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,C.addEventListener("dispose",w));let X=C.source,Q=d.get(X);Q===void 0&&(Q={},d.set(X,Q));let Y=z(C);if(Y!==S.__cacheKey){Q[Y]===void 0&&(Q[Y]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,N=!0),Q[Y].usedTimes++;let Mt=Q[S.__cacheKey];Mt!==void 0&&(Q[S.__cacheKey].usedTimes--,Mt.usedTimes===0&&M(C)),S.__cacheKey=Y,S.__webglTexture=Q[Y].texture}return N}function Z(S,C,N){let X=n.TEXTURE_2D;(C.isDataArrayTexture||C.isCompressedArrayTexture)&&(X=n.TEXTURE_2D_ARRAY),C.isData3DTexture&&(X=n.TEXTURE_3D);let Q=Qt(S,C),Y=C.source;e.bindTexture(X,S.__webglTexture,n.TEXTURE0+N);let Mt=i.get(Y);if(Y.version!==Mt.__version||Q===!0){e.activeTexture(n.TEXTURE0+N);let ht=Kt.getPrimaries(Kt.workingColorSpace),At=C.colorSpace===qn?null:Kt.getPrimaries(C.colorSpace),Wt=C.colorSpace===qn||ht===At?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let tt=A(C.image,!1,s.maxTextureSize);tt=qt(C,tt);let Ct=r.convert(C.format,C.colorSpace),Vt=r.convert(C.type),Ut=I(C.internalFormat,Ct,Vt,C.colorSpace,C.isVideoTexture);Ft(X,C);let vt,Xt=C.mipmaps,Ht=C.isVideoTexture!==!0,re=Mt.__version===void 0||Q===!0,P=Y.dataReady,ut=D(C,tt);if(C.isDepthTexture)Ut=v(C.format===Li,C.type),re&&(Ht?e.texStorage2D(n.TEXTURE_2D,1,Ut,tt.width,tt.height):e.texImage2D(n.TEXTURE_2D,0,Ut,tt.width,tt.height,0,Ct,Vt,null));else if(C.isDataTexture)if(Xt.length>0){Ht&&re&&e.texStorage2D(n.TEXTURE_2D,ut,Ut,Xt[0].width,Xt[0].height);for(let W=0,J=Xt.length;W<J;W++)vt=Xt[W],Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,Ct,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,W,Ut,vt.width,vt.height,0,Ct,Vt,vt.data);C.generateMipmaps=!1}else Ht?(re&&e.texStorage2D(n.TEXTURE_2D,ut,Ut,tt.width,tt.height),P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,tt.width,tt.height,Ct,Vt,tt.data)):e.texImage2D(n.TEXTURE_2D,0,Ut,tt.width,tt.height,0,Ct,Vt,tt.data);else if(C.isCompressedTexture)if(C.isCompressedArrayTexture){Ht&&re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Ut,Xt[0].width,Xt[0].height,tt.depth);for(let W=0,J=Xt.length;W<J;W++)if(vt=Xt[W],C.format!==Qe)if(Ct!==null)if(Ht){if(P)if(C.layerUpdates.size>0){let pt=pl(vt.width,vt.height,C.format,C.type);for(let dt of C.layerUpdates){let Ot=vt.data.subarray(dt*pt/vt.data.BYTES_PER_ELEMENT,(dt+1)*pt/vt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,dt,vt.width,vt.height,1,Ct,Ot)}C.clearLayerUpdates()}else e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,tt.depth,Ct,vt.data)}else e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,W,Ut,vt.width,vt.height,tt.depth,0,vt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ht?P&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,W,0,0,0,vt.width,vt.height,tt.depth,Ct,Vt,vt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,W,Ut,vt.width,vt.height,tt.depth,0,Ct,Vt,vt.data)}else{Ht&&re&&e.texStorage2D(n.TEXTURE_2D,ut,Ut,Xt[0].width,Xt[0].height);for(let W=0,J=Xt.length;W<J;W++)vt=Xt[W],C.format!==Qe?Ct!==null?Ht?P&&e.compressedTexSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,Ct,vt.data):e.compressedTexImage2D(n.TEXTURE_2D,W,Ut,vt.width,vt.height,0,vt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,vt.width,vt.height,Ct,Vt,vt.data):e.texImage2D(n.TEXTURE_2D,W,Ut,vt.width,vt.height,0,Ct,Vt,vt.data)}else if(C.isDataArrayTexture)if(Ht){if(re&&e.texStorage3D(n.TEXTURE_2D_ARRAY,ut,Ut,tt.width,tt.height,tt.depth),P)if(C.layerUpdates.size>0){let W=pl(tt.width,tt.height,C.format,C.type);for(let J of C.layerUpdates){let pt=tt.data.subarray(J*W/tt.data.BYTES_PER_ELEMENT,(J+1)*W/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,J,tt.width,tt.height,1,Ct,Vt,pt)}C.clearLayerUpdates()}else e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,Ct,Vt,tt.data)}else e.texImage3D(n.TEXTURE_2D_ARRAY,0,Ut,tt.width,tt.height,tt.depth,0,Ct,Vt,tt.data);else if(C.isData3DTexture)Ht?(re&&e.texStorage3D(n.TEXTURE_3D,ut,Ut,tt.width,tt.height,tt.depth),P&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,Ct,Vt,tt.data)):e.texImage3D(n.TEXTURE_3D,0,Ut,tt.width,tt.height,tt.depth,0,Ct,Vt,tt.data);else if(C.isFramebufferTexture){if(re)if(Ht)e.texStorage2D(n.TEXTURE_2D,ut,Ut,tt.width,tt.height);else{let W=tt.width,J=tt.height;for(let pt=0;pt<ut;pt++)e.texImage2D(n.TEXTURE_2D,pt,Ut,W,J,0,Ct,Vt,null),W>>=1,J>>=1}}else if(Xt.length>0){if(Ht&&re){let W=mt(Xt[0]);e.texStorage2D(n.TEXTURE_2D,ut,Ut,W.width,W.height)}for(let W=0,J=Xt.length;W<J;W++)vt=Xt[W],Ht?P&&e.texSubImage2D(n.TEXTURE_2D,W,0,0,Ct,Vt,vt):e.texImage2D(n.TEXTURE_2D,W,Ut,Ct,Vt,vt);C.generateMipmaps=!1}else if(Ht){if(re){let W=mt(tt);e.texStorage2D(n.TEXTURE_2D,ut,Ut,W.width,W.height)}P&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Ct,Vt,tt)}else e.texImage2D(n.TEXTURE_2D,0,Ut,Ct,Vt,tt);g(C)&&p(X),Mt.__version=Y.version,C.onUpdate&&C.onUpdate(C)}S.__version=C.version}function it(S,C,N){if(C.image.length!==6)return;let X=Qt(S,C),Q=C.source;e.bindTexture(n.TEXTURE_CUBE_MAP,S.__webglTexture,n.TEXTURE0+N);let Y=i.get(Q);if(Q.version!==Y.__version||X===!0){e.activeTexture(n.TEXTURE0+N);let Mt=Kt.getPrimaries(Kt.workingColorSpace),ht=C.colorSpace===qn?null:Kt.getPrimaries(C.colorSpace),At=C.colorSpace===qn||Mt===ht?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,C.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,C.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,C.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,At);let Wt=C.isCompressedTexture||C.image[0].isCompressedTexture,tt=C.image[0]&&C.image[0].isDataTexture,Ct=[];for(let J=0;J<6;J++)!Wt&&!tt?Ct[J]=A(C.image[J],!0,s.maxCubemapSize):Ct[J]=tt?C.image[J].image:C.image[J],Ct[J]=qt(C,Ct[J]);let Vt=Ct[0],Ut=r.convert(C.format,C.colorSpace),vt=r.convert(C.type),Xt=I(C.internalFormat,Ut,vt,C.colorSpace),Ht=C.isVideoTexture!==!0,re=Y.__version===void 0||X===!0,P=Q.dataReady,ut=D(C,Vt);Ft(n.TEXTURE_CUBE_MAP,C);let W;if(Wt){Ht&&re&&e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Xt,Vt.width,Vt.height);for(let J=0;J<6;J++){W=Ct[J].mipmaps;for(let pt=0;pt<W.length;pt++){let dt=W[pt];C.format!==Qe?Ut!==null?Ht?P&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,0,0,dt.width,dt.height,Ut,dt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,Xt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,0,0,dt.width,dt.height,Ut,vt,dt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt,Xt,dt.width,dt.height,0,Ut,vt,dt.data)}}}else{if(W=C.mipmaps,Ht&&re){W.length>0&&ut++;let J=mt(Ct[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,ut,Xt,J.width,J.height)}for(let J=0;J<6;J++)if(tt){Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ct[J].width,Ct[J].height,Ut,vt,Ct[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Ct[J].width,Ct[J].height,0,Ut,vt,Ct[J].data);for(let pt=0;pt<W.length;pt++){let Ot=W[pt].image[J].image;Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,0,0,Ot.width,Ot.height,Ut,vt,Ot.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,Xt,Ot.width,Ot.height,0,Ut,vt,Ot.data)}}else{Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,Ut,vt,Ct[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Xt,Ut,vt,Ct[J]);for(let pt=0;pt<W.length;pt++){let dt=W[pt];Ht?P&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,0,0,Ut,vt,dt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,pt+1,Xt,Ut,vt,dt.image[J])}}}g(C)&&p(n.TEXTURE_CUBE_MAP),Y.__version=Q.version,C.onUpdate&&C.onUpdate(C)}S.__version=C.version}function _t(S,C,N,X,Q,Y){let Mt=r.convert(N.format,N.colorSpace),ht=r.convert(N.type),At=I(N.internalFormat,Mt,ht,N.colorSpace),Wt=i.get(C),tt=i.get(N);if(tt.__renderTarget=C,!Wt.__hasExternalTextures){let Ct=Math.max(1,C.width>>Y),Vt=Math.max(1,C.height>>Y);Q===n.TEXTURE_3D||Q===n.TEXTURE_2D_ARRAY?e.texImage3D(Q,Y,At,Ct,Vt,C.depth,0,Mt,ht,null):e.texImage2D(Q,Y,At,Ct,Vt,0,Mt,ht,null)}e.bindFramebuffer(n.FRAMEBUFFER,S),xt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,X,Q,tt.__webglTexture,0,$(C)):(Q===n.TEXTURE_2D||Q>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&Q<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,X,Q,tt.__webglTexture,Y),e.bindFramebuffer(n.FRAMEBUFFER,null)}function rt(S,C,N){if(n.bindRenderbuffer(n.RENDERBUFFER,S),C.depthBuffer){let X=C.depthTexture,Q=X&&X.isDepthTexture?X.type:null,Y=v(C.stencilBuffer,Q),Mt=C.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ht=$(C);xt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ht,Y,C.width,C.height):N?n.renderbufferStorageMultisample(n.RENDERBUFFER,ht,Y,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,Y,C.width,C.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Mt,n.RENDERBUFFER,S)}else{let X=C.textures;for(let Q=0;Q<X.length;Q++){let Y=X[Q],Mt=r.convert(Y.format,Y.colorSpace),ht=r.convert(Y.type),At=I(Y.internalFormat,Mt,ht,Y.colorSpace),Wt=$(C);N&&xt(C)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,Wt,At,C.width,C.height):xt(C)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,Wt,At,C.width,C.height):n.renderbufferStorage(n.RENDERBUFFER,At,C.width,C.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Rt(S,C){if(C&&C.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,S),!(C.depthTexture&&C.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let X=i.get(C.depthTexture);X.__renderTarget=C,(!X.__webglTexture||C.depthTexture.image.width!==C.width||C.depthTexture.image.height!==C.height)&&(C.depthTexture.image.width=C.width,C.depthTexture.image.height=C.height,C.depthTexture.needsUpdate=!0),K(C.depthTexture,0);let Q=X.__webglTexture,Y=$(C);if(C.depthTexture.format===Ei)xt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,Q,0);else if(C.depthTexture.format===Li)xt(C)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0,Y):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,Q,0);else throw new Error("Unknown depthTexture format")}function Dt(S){let C=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(C.__boundDepthTexture!==S.depthTexture){let X=S.depthTexture;if(C.__depthDisposeCallback&&C.__depthDisposeCallback(),X){let Q=()=>{delete C.__boundDepthTexture,delete C.__depthDisposeCallback,X.removeEventListener("dispose",Q)};X.addEventListener("dispose",Q),C.__depthDisposeCallback=Q}C.__boundDepthTexture=X}if(S.depthTexture&&!C.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");Rt(C.__webglFramebuffer,S)}else if(N){C.__webglDepthbuffer=[];for(let X=0;X<6;X++)if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer[X]),C.__webglDepthbuffer[X]===void 0)C.__webglDepthbuffer[X]=n.createRenderbuffer(),rt(C.__webglDepthbuffer[X],S,!1);else{let Q=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Y=C.__webglDepthbuffer[X];n.bindRenderbuffer(n.RENDERBUFFER,Y),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,Y)}}else if(e.bindFramebuffer(n.FRAMEBUFFER,C.__webglFramebuffer),C.__webglDepthbuffer===void 0)C.__webglDepthbuffer=n.createRenderbuffer(),rt(C.__webglDepthbuffer,S,!1);else{let X=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Q=C.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,Q),n.framebufferRenderbuffer(n.FRAMEBUFFER,X,n.RENDERBUFFER,Q)}e.bindFramebuffer(n.FRAMEBUFFER,null)}function Lt(S,C,N){let X=i.get(S);C!==void 0&&_t(X.__webglFramebuffer,S,S.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),N!==void 0&&Dt(S)}function Zt(S){let C=S.texture,N=i.get(S),X=i.get(C);S.addEventListener("dispose",R);let Q=S.textures,Y=S.isWebGLCubeRenderTarget===!0,Mt=Q.length>1;if(Mt||(X.__webglTexture===void 0&&(X.__webglTexture=n.createTexture()),X.__version=C.version,a.memory.textures++),Y){N.__webglFramebuffer=[];for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0){N.__webglFramebuffer[ht]=[];for(let At=0;At<C.mipmaps.length;At++)N.__webglFramebuffer[ht][At]=n.createFramebuffer()}else N.__webglFramebuffer[ht]=n.createFramebuffer()}else{if(C.mipmaps&&C.mipmaps.length>0){N.__webglFramebuffer=[];for(let ht=0;ht<C.mipmaps.length;ht++)N.__webglFramebuffer[ht]=n.createFramebuffer()}else N.__webglFramebuffer=n.createFramebuffer();if(Mt)for(let ht=0,At=Q.length;ht<At;ht++){let Wt=i.get(Q[ht]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=n.createTexture(),a.memory.textures++)}if(S.samples>0&&xt(S)===!1){N.__webglMultisampledFramebuffer=n.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let ht=0;ht<Q.length;ht++){let At=Q[ht];N.__webglColorRenderbuffer[ht]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,N.__webglColorRenderbuffer[ht]);let Wt=r.convert(At.format,At.colorSpace),tt=r.convert(At.type),Ct=I(At.internalFormat,Wt,tt,At.colorSpace,S.isXRRenderTarget===!0),Vt=$(S);n.renderbufferStorageMultisample(n.RENDERBUFFER,Vt,Ct,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ht,n.RENDERBUFFER,N.__webglColorRenderbuffer[ht])}n.bindRenderbuffer(n.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=n.createRenderbuffer(),rt(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(Y){e.bindTexture(n.TEXTURE_CUBE_MAP,X.__webglTexture),Ft(n.TEXTURE_CUBE_MAP,C);for(let ht=0;ht<6;ht++)if(C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)_t(N.__webglFramebuffer[ht][At],S,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,At);else _t(N.__webglFramebuffer[ht],S,C,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ht,0);g(C)&&p(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Mt){for(let ht=0,At=Q.length;ht<At;ht++){let Wt=Q[ht],tt=i.get(Wt);e.bindTexture(n.TEXTURE_2D,tt.__webglTexture),Ft(n.TEXTURE_2D,Wt),_t(N.__webglFramebuffer,S,Wt,n.COLOR_ATTACHMENT0+ht,n.TEXTURE_2D,0),g(Wt)&&p(n.TEXTURE_2D)}e.unbindTexture()}else{let ht=n.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(ht=S.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),e.bindTexture(ht,X.__webglTexture),Ft(ht,C),C.mipmaps&&C.mipmaps.length>0)for(let At=0;At<C.mipmaps.length;At++)_t(N.__webglFramebuffer[At],S,C,n.COLOR_ATTACHMENT0,ht,At);else _t(N.__webglFramebuffer,S,C,n.COLOR_ATTACHMENT0,ht,0);g(C)&&p(ht),e.unbindTexture()}S.depthBuffer&&Dt(S)}function j(S){let C=S.textures;for(let N=0,X=C.length;N<X;N++){let Q=C[N];if(g(Q)){let Y=b(S),Mt=i.get(Q).__webglTexture;e.bindTexture(Y,Mt),p(Y),e.unbindTexture()}}}let nt=[],E=[];function wt(S){if(S.samples>0){if(xt(S)===!1){let C=S.textures,N=S.width,X=S.height,Q=n.COLOR_BUFFER_BIT,Y=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Mt=i.get(S),ht=C.length>1;if(ht)for(let At=0;At<C.length;At++)e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglFramebuffer);for(let At=0;At<C.length;At++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(Q|=n.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(Q|=n.STENCIL_BUFFER_BIT)),ht){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let Wt=i.get(C[At]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,Wt,0)}n.blitFramebuffer(0,0,N,X,0,0,N,X,Q,n.NEAREST),c===!0&&(nt.length=0,E.length=0,nt.push(n.COLOR_ATTACHMENT0+At),S.depthBuffer&&S.resolveDepthBuffer===!1&&(nt.push(Y),E.push(Y),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,E)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,nt))}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ht)for(let At=0;At<C.length;At++){e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.RENDERBUFFER,Mt.__webglColorRenderbuffer[At]);let Wt=i.get(C[At]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Mt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+At,n.TEXTURE_2D,Wt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Mt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&c){let C=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[C])}}}function $(S){return Math.min(s.maxSamples,S.samples)}function xt(S){let C=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&C.__useRenderToTexture!==!1}function at(S){let C=a.render.frame;h.get(S)!==C&&(h.set(S,C),S.update())}function qt(S,C){let N=S.colorSpace,X=S.format,Q=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==Oi&&N!==qn&&(Kt.getTransfer(N)===se?(X!==Qe||Q!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),C}function mt(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(l.width=S.naturalWidth||S.width,l.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(l.width=S.displayWidth,l.height=S.displayHeight):(l.width=S.width,l.height=S.height),l}this.allocateTextureUnit=F,this.resetTextureUnits=H,this.setTexture2D=K,this.setTexture2DArray=k,this.setTexture3D=et,this.setTextureCube=G,this.rebindTextures=Lt,this.setupRenderTarget=Zt,this.updateRenderTargetMipmap=j,this.updateMultisampleRenderTarget=wt,this.setupDepthRenderbuffer=Dt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=xt}function Xg(n,t){function e(i,s=qn){let r,a=Kt.getTransfer(s);if(i===yn)return n.UNSIGNED_BYTE;if(i===Fo)return n.UNSIGNED_SHORT_4_4_4_4;if(i===Oo)return n.UNSIGNED_SHORT_5_5_5_1;if(i===bl)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===Ml)return n.BYTE;if(i===Sl)return n.SHORT;if(i===is)return n.UNSIGNED_SHORT;if(i===No)return n.INT;if(i===ti)return n.UNSIGNED_INT;if(i===xn)return n.FLOAT;if(i===ps)return n.HALF_FLOAT;if(i===El)return n.ALPHA;if(i===wl)return n.RGB;if(i===Qe)return n.RGBA;if(i===Tl)return n.LUMINANCE;if(i===Rl)return n.LUMINANCE_ALPHA;if(i===Ei)return n.DEPTH_COMPONENT;if(i===Li)return n.DEPTH_STENCIL;if(i===Pl)return n.RED;if(i===Bo)return n.RED_INTEGER;if(i===ql)return n.RG;if(i===zo)return n.RG_INTEGER;if(i===ko)return n.RGBA_INTEGER;if(i===Gs||i===Ws||i===Xs||i===Ys)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===Gs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===Ws)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Xs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Ys)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===Gs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===Ws)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Xs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Ys)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===_a||i===Ia||i===Ma||i===Sa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===_a)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Ia)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Ma)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===Sa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===ba||i===Ea||i===wa)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===ba||i===Ea)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===wa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ta||i===Ra||i===Pa||i===qa||i===Va||i===La||i===Ua||i===Da||i===Na||i===Fa||i===Oa||i===Ba||i===za||i===ka)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ta)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ra)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Pa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===qa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Va)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===La)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Ua)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Da)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Na)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Fa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Oa)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ba)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===za)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===ka)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Zs||i===Ha||i===Ga)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Zs)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Ha)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Ga)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===Vl||i===Wa||i===Xa||i===Ya)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Zs)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Wa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Xa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===Ya)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Vi?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:e}}var ho=class extends Ue{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},xe=class extends Ee{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},$i=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new xe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new xe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new xe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,i),p=this._getHandJoint(l,A);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,m=.005;l.inputState.pinching&&d>f+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=f-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new xe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Zg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Kg=`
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

}`,uo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Be,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new on({vertexShader:Zg,fragmentShader:Kg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new rr(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},fo=class extends Dn{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,f=null,m=null,A=new uo,g=e.getContextAttributes(),p=null,b=null,I=[],v=[],D=new ct,w=null,R=new Ue;R.viewport=new pe;let q=new Ue;q.viewport=new pe;let M=[R,q],y=new ho,T=null,H=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let it=I[Z];return it===void 0&&(it=new $i,I[Z]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Z){let it=I[Z];return it===void 0&&(it=new $i,I[Z]=it),it.getGripSpace()},this.getHand=function(Z){let it=I[Z];return it===void 0&&(it=new $i,I[Z]=it),it.getHandSpace()};function F(Z){let it=v.indexOf(Z.inputSource);if(it===-1)return;let _t=I[it];_t!==void 0&&(_t.update(Z.inputSource,Z.frame,l||a),_t.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",K);for(let Z=0;Z<I.length;Z++){let it=v[Z];it!==null&&(v[Z]=null,I[Z].disconnect(it))}T=null,H=null,A.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,b=null,Qt.stop(),i.isPresenting=!1,t.setPixelRatio(w),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){r=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){o=Z,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(Z){l=Z},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return s},this.setSession=async function(Z){if(s=Z,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",z),s.addEventListener("inputsourceschange",K),g.xrCompatible!==!0&&await e.makeXRCompatible(),w=t.getPixelRatio(),t.getSize(D),s.renderState.layers===void 0){let it={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new _n(f.framebufferWidth,f.framebufferHeight,{format:Qe,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,_t=null,rt=null;g.depth&&(rt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?Li:Ei,_t=g.stencil?Vi:ti);let Rt={colorFormat:e.RGBA8,depthFormat:rt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(Rt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new _n(d.textureWidth,d.textureHeight,{format:Qe,type:yn,depthTexture:new or(d.textureWidth,d.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await s.requestReferenceSpace(o),Qt.setContext(s),Qt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function K(Z){for(let it=0;it<Z.removed.length;it++){let _t=Z.removed[it],rt=v.indexOf(_t);rt>=0&&(v[rt]=null,I[rt].disconnect(_t))}for(let it=0;it<Z.added.length;it++){let _t=Z.added[it],rt=v.indexOf(_t);if(rt===-1){for(let Dt=0;Dt<I.length;Dt++)if(Dt>=v.length){v.push(_t),rt=Dt;break}else if(v[Dt]===null){v[Dt]=_t,rt=Dt;break}if(rt===-1)break}let Rt=I[rt];Rt&&Rt.connect(_t)}}let k=new L,et=new L;function G(Z,it,_t){k.setFromMatrixPosition(it.matrixWorld),et.setFromMatrixPosition(_t.matrixWorld);let rt=k.distanceTo(et),Rt=it.projectionMatrix.elements,Dt=_t.projectionMatrix.elements,Lt=Rt[14]/(Rt[10]-1),Zt=Rt[14]/(Rt[10]+1),j=(Rt[9]+1)/Rt[5],nt=(Rt[9]-1)/Rt[5],E=(Rt[8]-1)/Rt[0],wt=(Dt[8]+1)/Dt[0],$=Lt*E,xt=Lt*wt,at=rt/(-E+wt),qt=at*-E;if(it.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(qt),Z.translateZ(at),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),Rt[10]===-1)Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{let mt=Lt+at,S=Zt+at,C=$-qt,N=xt+(rt-qt),X=j*Zt/S*mt,Q=nt*Zt/S*mt;Z.projectionMatrix.makePerspective(C,N,X,Q,mt,S),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function ot(Z,it){it===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(it.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(s===null)return;let it=Z.near,_t=Z.far;A.texture!==null&&(A.depthNear>0&&(it=A.depthNear),A.depthFar>0&&(_t=A.depthFar)),y.near=q.near=R.near=it,y.far=q.far=R.far=_t,(T!==y.near||H!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),T=y.near,H=y.far),R.layers.mask=Z.layers.mask|2,q.layers.mask=Z.layers.mask|4,y.layers.mask=R.layers.mask|q.layers.mask;let rt=Z.parent,Rt=y.cameras;ot(y,rt);for(let Dt=0;Dt<Rt.length;Dt++)ot(Rt[Dt],rt);Rt.length===2?G(y,R,q):y.projectionMatrix.copy(R.projectionMatrix),gt(Z,y,rt)};function gt(Z,it,_t){_t===null?Z.matrix.copy(it.matrixWorld):(Z.matrix.copy(_t.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(it.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(it.projectionMatrix),Z.projectionMatrixInverse.copy(it.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=Ka*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(d===null&&f===null))return c},this.setFoveation=function(Z){c=Z,d!==null&&(d.fixedFoveation=Z),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Z)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(y)};let yt=null;function Ft(Z,it){if(h=it.getViewerPose(l||a),m=it,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let rt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,rt=!0);for(let Dt=0;Dt<_t.length;Dt++){let Lt=_t[Dt],Zt=null;if(f!==null)Zt=f.getViewport(Lt);else{let nt=u.getViewSubImage(d,Lt);Zt=nt.viewport,Dt===0&&(t.setRenderTargetTextures(b,nt.colorTexture,d.ignoreDepthValues?void 0:nt.depthStencilTexture),t.setRenderTarget(b))}let j=M[Dt];j===void 0&&(j=new Ue,j.layers.enable(Dt),j.viewport=new pe,M[Dt]=j),j.matrix.fromArray(Lt.transform.matrix),j.matrix.decompose(j.position,j.quaternion,j.scale),j.projectionMatrix.fromArray(Lt.projectionMatrix),j.projectionMatrixInverse.copy(j.projectionMatrix).invert(),j.viewport.set(Zt.x,Zt.y,Zt.width,Zt.height),Dt===0&&(y.matrix.copy(j.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),rt===!0&&y.cameras.push(j)}let Rt=s.enabledFeatures;if(Rt&&Rt.includes("depth-sensing")){let Dt=u.getDepthInformation(_t[0]);Dt&&Dt.isValid&&Dt.texture&&A.init(t,Dt,s.renderState)}}for(let _t=0;_t<I.length;_t++){let rt=v[_t],Rt=I[_t];rt!==null&&Rt!==void 0&&Rt.update(rt,it,l||a)}yt&&yt(Z,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),m=null}let Qt=new Ol;Qt.setAnimationLoop(Ft),this.setAnimationLoop=function(Z){yt=Z},this.dispose=function(){}}},Yn=new an,Jg=new ge;function jg(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Fl(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,b,I,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),u(g,p)):p.isMeshPhongMaterial?(r(g,p),h(g,p)):p.isMeshStandardMaterial?(r(g,p),d(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(r(g,p),m(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),A(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,b,I):p.isSpriteMaterial?l(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Pe&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Pe&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let b=t.get(p),I=b.envMap,v=b.envMapRotation;I&&(g.envMap.value=I,Yn.copy(v),Yn.x*=-1,Yn.y*=-1,Yn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Yn.y*=-1,Yn.z*=-1),g.envMapRotation.value.setFromMatrix4(Jg.makeRotationFromEuler(Yn)),g.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,b,I){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*b,g.scale.value=I*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function l(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function u(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function d(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,b){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Pe&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function A(g,p){let b=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Qg(n,t,e,i){let s={},r={},a=[],o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function c(b,I){let v=I.program;i.uniformBlockBinding(b,v)}function l(b,I){let v=s[b.id];v===void 0&&(m(b),v=h(b),s[b.id]=v,b.addEventListener("dispose",g));let D=I.program;i.updateUBOMapping(b,D);let w=t.render.frame;r[b.id]!==w&&(d(b),r[b.id]=w)}function h(b){let I=u();b.__bindingPointIndex=I;let v=n.createBuffer(),D=b.__size,w=b.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,D,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,I,v),v}function u(){for(let b=0;b<o;b++)if(a.indexOf(b)===-1)return a.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let I=s[b.id],v=b.uniforms,D=b.__cache;n.bindBuffer(n.UNIFORM_BUFFER,I);for(let w=0,R=v.length;w<R;w++){let q=Array.isArray(v[w])?v[w]:[v[w]];for(let M=0,y=q.length;M<y;M++){let T=q[M];if(f(T,w,M,D)===!0){let H=T.__offset,F=Array.isArray(T.value)?T.value:[T.value],z=0;for(let K=0;K<F.length;K++){let k=F[K],et=A(k);typeof k=="number"||typeof k=="boolean"?(T.__data[0]=k,n.bufferSubData(n.UNIFORM_BUFFER,H+z,T.__data)):k.isMatrix3?(T.__data[0]=k.elements[0],T.__data[1]=k.elements[1],T.__data[2]=k.elements[2],T.__data[3]=0,T.__data[4]=k.elements[3],T.__data[5]=k.elements[4],T.__data[6]=k.elements[5],T.__data[7]=0,T.__data[8]=k.elements[6],T.__data[9]=k.elements[7],T.__data[10]=k.elements[8],T.__data[11]=0):(k.toArray(T.__data,z),z+=et.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,H,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(b,I,v,D){let w=b.value,R=I+"_"+v;if(D[R]===void 0)return typeof w=="number"||typeof w=="boolean"?D[R]=w:D[R]=w.clone(),!0;{let q=D[R];if(typeof w=="number"||typeof w=="boolean"){if(q!==w)return D[R]=w,!0}else if(q.equals(w)===!1)return q.copy(w),!0}return!1}function m(b){let I=b.uniforms,v=0,D=16;for(let R=0,q=I.length;R<q;R++){let M=Array.isArray(I[R])?I[R]:[I[R]];for(let y=0,T=M.length;y<T;y++){let H=M[y],F=Array.isArray(H.value)?H.value:[H.value];for(let z=0,K=F.length;z<K;z++){let k=F[z],et=A(k),G=v%D,ot=G%et.boundary,gt=G+ot;v+=ot,gt!==0&&D-gt<et.storage&&(v+=D-gt),H.__data=new Float32Array(et.storage/Float32Array.BYTES_PER_ELEMENT),H.__offset=v,v+=et.storage}}}let w=v%D;return w>0&&(v+=D-w),b.__size=v,b.__cache={},this}function A(b){let I={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(I.boundary=4,I.storage=4):b.isVector2?(I.boundary=8,I.storage=8):b.isVector3||b.isColor?(I.boundary=16,I.storage=12):b.isVector4?(I.boundary=16,I.storage=16):b.isMatrix3?(I.boundary=48,I.storage=48):b.isMatrix4?(I.boundary=64,I.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),I}function g(b){let I=b.target;I.removeEventListener("dispose",g);let v=a.indexOf(I.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(s[I.id]),delete s[I.id],delete r[I.id]}function p(){for(let b in s)n.deleteBuffer(s[b]);a=[],s={},r={}}return{bind:c,update:l,dispose:p}}var cr=class{constructor(t={}){let{canvas:e=eu(),context:i=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;let m=new Uint32Array(4),A=new Int32Array(4),g=null,p=null,b=[],I=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Fe,this.toneMapping=Ln,this.toneMappingExposure=1;let v=this,D=!1,w=0,R=0,q=null,M=-1,y=null,T=new pe,H=new pe,F=null,z=new Yt(0),K=0,k=e.width,et=e.height,G=1,ot=null,gt=null,yt=new pe(0,0,k,et),Ft=new pe(0,0,k,et),Qt=!1,Z=new rs,it=!1,_t=!1,rt=new ge,Rt=new ge,Dt=new L,Lt=new pe,Zt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},j=!1;function nt(){return q===null?G:1}let E=i;function wt(_,V){return e.getContext(_,V)}try{let _={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Do}`),e.addEventListener("webglcontextlost",J,!1),e.addEventListener("webglcontextrestored",pt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),E===null){let V="webgl2";if(E=wt(V,_),E===null)throw wt(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(_){throw console.error("THREE.WebGLRenderer: "+_.message),_}let $,xt,at,qt,mt,S,C,N,X,Q,Y,Mt,ht,At,Wt,tt,Ct,Vt,Ut,vt,Xt,Ht,re,P;function ut(){$=new pp(E),$.init(),Ht=new Xg(E,$),xt=new cp(E,$,t,Ht),at=new Hg(E,$),xt.reverseDepthBuffer&&d&&at.buffers.depth.setReversed(!0),qt=new Ap(E),mt=new Rg,S=new Wg(E,$,at,mt,xt,Ht,qt),C=new hp(v),N=new fp(v),X=new Iu(E),re=new ap(E,X),Q=new gp(E,X,qt,re),Y=new Cp(E,Q,X,qt),Ut=new xp(E,xt,S),tt=new lp(mt),Mt=new Tg(v,C,N,$,xt,re,tt),ht=new jg(v,mt),At=new qg,Wt=new Fg($),Vt=new rp(v,C,N,at,Y,f,c),Ct=new zg(v,Y,xt),P=new Qg(E,qt,xt,at),vt=new op(E,$,qt),Xt=new mp(E,$,qt),qt.programs=Mt.programs,v.capabilities=xt,v.extensions=$,v.properties=mt,v.renderLists=At,v.shadowMap=Ct,v.state=at,v.info=qt}ut();let W=new fo(v,E);this.xr=W,this.getContext=function(){return E},this.getContextAttributes=function(){return E.getContextAttributes()},this.forceContextLoss=function(){let _=$.get("WEBGL_lose_context");_&&_.loseContext()},this.forceContextRestore=function(){let _=$.get("WEBGL_lose_context");_&&_.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(_){_!==void 0&&(G=_,this.setSize(k,et,!1))},this.getSize=function(_){return _.set(k,et)},this.setSize=function(_,V,O=!0){if(W.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=_,et=V,e.width=Math.floor(_*G),e.height=Math.floor(V*G),O===!0&&(e.style.width=_+"px",e.style.height=V+"px"),this.setViewport(0,0,_,V)},this.getDrawingBufferSize=function(_){return _.set(k*G,et*G).floor()},this.setDrawingBufferSize=function(_,V,O){k=_,et=V,G=O,e.width=Math.floor(_*O),e.height=Math.floor(V*O),this.setViewport(0,0,_,V)},this.getCurrentViewport=function(_){return _.copy(T)},this.getViewport=function(_){return _.copy(yt)},this.setViewport=function(_,V,O,B){_.isVector4?yt.set(_.x,_.y,_.z,_.w):yt.set(_,V,O,B),at.viewport(T.copy(yt).multiplyScalar(G).round())},this.getScissor=function(_){return _.copy(Ft)},this.setScissor=function(_,V,O,B){_.isVector4?Ft.set(_.x,_.y,_.z,_.w):Ft.set(_,V,O,B),at.scissor(H.copy(Ft).multiplyScalar(G).round())},this.getScissorTest=function(){return Qt},this.setScissorTest=function(_){at.setScissorTest(Qt=_)},this.setOpaqueSort=function(_){ot=_},this.setTransparentSort=function(_){gt=_},this.getClearColor=function(_){return _.copy(Vt.getClearColor())},this.setClearColor=function(){Vt.setClearColor.apply(Vt,arguments)},this.getClearAlpha=function(){return Vt.getClearAlpha()},this.setClearAlpha=function(){Vt.setClearAlpha.apply(Vt,arguments)},this.clear=function(_=!0,V=!0,O=!0){let B=0;if(_){let U=!1;if(q!==null){let st=q.texture.format;U=st===ko||st===zo||st===Bo}if(U){let st=q.texture.type,ft=st===yn||st===ti||st===is||st===Vi||st===Fo||st===Oo,St=Vt.getClearColor(),bt=Vt.getClearAlpha(),Nt=St.r,Bt=St.g,Et=St.b;ft?(m[0]=Nt,m[1]=Bt,m[2]=Et,m[3]=bt,E.clearBufferuiv(E.COLOR,0,m)):(A[0]=Nt,A[1]=Bt,A[2]=Et,A[3]=bt,E.clearBufferiv(E.COLOR,0,A))}else B|=E.COLOR_BUFFER_BIT}V&&(B|=E.DEPTH_BUFFER_BIT),O&&(B|=E.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),E.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",J,!1),e.removeEventListener("webglcontextrestored",pt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),At.dispose(),Wt.dispose(),mt.dispose(),C.dispose(),N.dispose(),Y.dispose(),re.dispose(),P.dispose(),Mt.dispose(),W.dispose(),W.removeEventListener("sessionstart",jo),W.removeEventListener("sessionend",Qo),zn.stop()};function J(_){_.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function pt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let _=qt.autoReset,V=Ct.enabled,O=Ct.autoUpdate,B=Ct.needsUpdate,U=Ct.type;ut(),qt.autoReset=_,Ct.enabled=V,Ct.autoUpdate=O,Ct.needsUpdate=B,Ct.type=U}function dt(_){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",_.statusMessage)}function Ot(_){let V=_.target;V.removeEventListener("dispose",Ot),fe(V)}function fe(_){Ie(_),mt.remove(_)}function Ie(_){let V=mt.get(_).programs;V!==void 0&&(V.forEach(function(O){Mt.releaseProgram(O)}),_.isShaderMaterial&&Mt.releaseShaderCache(_))}this.renderBufferDirect=function(_,V,O,B,U,st){V===null&&(V=Zt);let ft=U.isMesh&&U.matrixWorld.determinant()<0,St=ah(_,V,O,B,U);at.setMaterial(B,ft);let bt=O.index,Nt=1;if(B.wireframe===!0){if(bt=Q.getWireframeAttribute(O),bt===void 0)return;Nt=2}let Bt=O.drawRange,Et=O.attributes.position,Jt=Bt.start*Nt,ae=(Bt.start+Bt.count)*Nt;st!==null&&(Jt=Math.max(Jt,st.start*Nt),ae=Math.min(ae,(st.start+st.count)*Nt)),bt!==null?(Jt=Math.max(Jt,0),ae=Math.min(ae,bt.count)):Et!=null&&(Jt=Math.max(Jt,0),ae=Math.min(ae,Et.count));let oe=ae-Jt;if(oe<0||oe===1/0)return;re.setup(U,B,St,O,bt);let we,$t=vt;if(bt!==null&&(we=X.get(bt),$t=Xt,$t.setIndex(we)),U.isMesh)B.wireframe===!0?(at.setLineWidth(B.wireframeLinewidth*nt()),$t.setMode(E.LINES)):$t.setMode(E.TRIANGLES);else if(U.isLine){let Tt=B.linewidth;Tt===void 0&&(Tt=1),at.setLineWidth(Tt*nt()),U.isLineSegments?$t.setMode(E.LINES):U.isLineLoop?$t.setMode(E.LINE_LOOP):$t.setMode(E.LINE_STRIP)}else U.isPoints?$t.setMode(E.POINTS):U.isSprite&&$t.setMode(E.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)$t.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if($.get("WEBGL_multi_draw"))$t.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{let Tt=U._multiDrawStarts,ln=U._multiDrawCounts,te=U._multiDrawCount,Ye=bt?X.get(bt).bytesPerElement:1,oi=mt.get(B).currentProgram.getUniforms();for(let qe=0;qe<te;qe++)oi.setValue(E,"_gl_DrawID",qe),$t.render(Tt[qe]/Ye,ln[qe])}else if(U.isInstancedMesh)$t.renderInstances(Jt,oe,U.count);else if(O.isInstancedBufferGeometry){let Tt=O._maxInstanceCount!==void 0?O._maxInstanceCount:1/0,ln=Math.min(O.instanceCount,Tt);$t.renderInstances(Jt,oe,ln)}else $t.render(Jt,oe)};function ne(_,V,O){_.transparent===!0&&_.side===An&&_.forceSinglePass===!1?(_.side=Pe,_.needsUpdate=!0,ms(_,V,O),_.side=Un,_.needsUpdate=!0,ms(_,V,O),_.side=An):ms(_,V,O)}this.compile=function(_,V,O=null){O===null&&(O=_),p=Wt.get(O),p.init(V),I.push(p),O.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),_!==O&&_.traverseVisible(function(U){U.isLight&&U.layers.test(V.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();let B=new Set;return _.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;let st=U.material;if(st)if(Array.isArray(st))for(let ft=0;ft<st.length;ft++){let St=st[ft];ne(St,O,U),B.add(St)}else ne(st,O,U),B.add(st)}),I.pop(),p=null,B},this.compileAsync=function(_,V,O=null){let B=this.compile(_,V,O);return new Promise(U=>{function st(){if(B.forEach(function(ft){mt.get(ft).currentProgram.isReady()&&B.delete(ft)}),B.size===0){U(_);return}setTimeout(st,10)}$.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let Xe=null;function cn(_){Xe&&Xe(_)}function jo(){zn.stop()}function Qo(){zn.start()}let zn=new Ol;zn.setAnimationLoop(cn),typeof self!="undefined"&&zn.setContext(self),this.setAnimationLoop=function(_){Xe=_,W.setAnimationLoop(_),_===null?zn.stop():zn.start()},W.addEventListener("sessionstart",jo),W.addEventListener("sessionend",Qo),this.render=function(_,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(_.matrixWorldAutoUpdate===!0&&_.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),W.enabled===!0&&W.isPresenting===!0&&(W.cameraAutoUpdate===!0&&W.updateCamera(V),V=W.getCamera()),_.isScene===!0&&_.onBeforeRender(v,_,V,q),p=Wt.get(_,I.length),p.init(V),I.push(p),Rt.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),Z.setFromProjectionMatrix(Rt),_t=this.localClippingEnabled,it=tt.init(this.clippingPlanes,_t),g=At.get(_,b.length),g.init(),b.push(g),W.enabled===!0&&W.isPresenting===!0){let st=v.xr.getDepthSensingMesh();st!==null&&br(st,V,-1/0,v.sortObjects)}br(_,V,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(ot,gt),j=W.enabled===!1||W.isPresenting===!1||W.hasDepthSensing()===!1,j&&Vt.addToRenderList(g,_),this.info.render.frame++,it===!0&&tt.beginShadows();let O=p.state.shadowsArray;Ct.render(O,_,V),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,U=g.transmissive;if(p.setupLights(),V.isArrayCamera){let st=V.cameras;if(U.length>0)for(let ft=0,St=st.length;ft<St;ft++){let bt=st[ft];tc(B,U,_,bt)}j&&Vt.render(_);for(let ft=0,St=st.length;ft<St;ft++){let bt=st[ft];$o(g,_,bt,bt.viewport)}}else U.length>0&&tc(B,U,_,V),j&&Vt.render(_),$o(g,_,V);q!==null&&(S.updateMultisampleRenderTarget(q),S.updateRenderTargetMipmap(q)),_.isScene===!0&&_.onAfterRender(v,_,V),re.resetDefaultState(),M=-1,y=null,I.pop(),I.length>0?(p=I[I.length-1],it===!0&&tt.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function br(_,V,O,B){if(_.visible===!1)return;if(_.layers.test(V.layers)){if(_.isGroup)O=_.renderOrder;else if(_.isLOD)_.autoUpdate===!0&&_.update(V);else if(_.isLight)p.pushLight(_),_.castShadow&&p.pushShadow(_);else if(_.isSprite){if(!_.frustumCulled||Z.intersectsSprite(_)){B&&Lt.setFromMatrixPosition(_.matrixWorld).applyMatrix4(Rt);let ft=Y.update(_),St=_.material;St.visible&&g.push(_,ft,St,O,Lt.z,null)}}else if((_.isMesh||_.isLine||_.isPoints)&&(!_.frustumCulled||Z.intersectsObject(_))){let ft=Y.update(_),St=_.material;if(B&&(_.boundingSphere!==void 0?(_.boundingSphere===null&&_.computeBoundingSphere(),Lt.copy(_.boundingSphere.center)):(ft.boundingSphere===null&&ft.computeBoundingSphere(),Lt.copy(ft.boundingSphere.center)),Lt.applyMatrix4(_.matrixWorld).applyMatrix4(Rt)),Array.isArray(St)){let bt=ft.groups;for(let Nt=0,Bt=bt.length;Nt<Bt;Nt++){let Et=bt[Nt],Jt=St[Et.materialIndex];Jt&&Jt.visible&&g.push(_,ft,Jt,O,Lt.z,Et)}}else St.visible&&g.push(_,ft,St,O,Lt.z,null)}}let st=_.children;for(let ft=0,St=st.length;ft<St;ft++)br(st[ft],V,O,B)}function $o(_,V,O,B){let U=_.opaque,st=_.transmissive,ft=_.transparent;p.setupLightsView(O),it===!0&&tt.setGlobalState(v.clippingPlanes,O),B&&at.viewport(T.copy(B)),U.length>0&&gs(U,V,O),st.length>0&&gs(st,V,O),ft.length>0&&gs(ft,V,O),at.buffers.depth.setTest(!0),at.buffers.depth.setMask(!0),at.buffers.color.setMask(!0),at.setPolygonOffset(!1)}function tc(_,V,O,B){if((O.isScene===!0?O.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[B.id]===void 0&&(p.state.transmissionRenderTarget[B.id]=new _n(1,1,{generateMipmaps:!0,type:$.has("EXT_color_buffer_half_float")||$.has("EXT_color_buffer_float")?ps:yn,minFilter:$n,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Kt.workingColorSpace}));let st=p.state.transmissionRenderTarget[B.id],ft=B.viewport||T;st.setSize(ft.z,ft.w);let St=v.getRenderTarget();v.setRenderTarget(st),v.getClearColor(z),K=v.getClearAlpha(),K<1&&v.setClearColor(16777215,.5),v.clear(),j&&Vt.render(O);let bt=v.toneMapping;v.toneMapping=Ln;let Nt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),p.setupLightsView(B),it===!0&&tt.setGlobalState(v.clippingPlanes,B),gs(_,O,B),S.updateMultisampleRenderTarget(st),S.updateRenderTargetMipmap(st),$.has("WEBGL_multisampled_render_to_texture")===!1){let Bt=!1;for(let Et=0,Jt=V.length;Et<Jt;Et++){let ae=V[Et],oe=ae.object,we=ae.geometry,$t=ae.material,Tt=ae.group;if($t.side===An&&oe.layers.test(B.layers)){let ln=$t.side;$t.side=Pe,$t.needsUpdate=!0,ec(oe,O,B,we,$t,Tt),$t.side=ln,$t.needsUpdate=!0,Bt=!0}}Bt===!0&&(S.updateMultisampleRenderTarget(st),S.updateRenderTargetMipmap(st))}v.setRenderTarget(St),v.setClearColor(z,K),Nt!==void 0&&(B.viewport=Nt),v.toneMapping=bt}function gs(_,V,O){let B=V.isScene===!0?V.overrideMaterial:null;for(let U=0,st=_.length;U<st;U++){let ft=_[U],St=ft.object,bt=ft.geometry,Nt=B===null?ft.material:B,Bt=ft.group;St.layers.test(O.layers)&&ec(St,V,O,bt,Nt,Bt)}}function ec(_,V,O,B,U,st){_.onBeforeRender(v,V,O,B,U,st),_.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,_.matrixWorld),_.normalMatrix.getNormalMatrix(_.modelViewMatrix),U.onBeforeRender(v,V,O,B,_,st),U.transparent===!0&&U.side===An&&U.forceSinglePass===!1?(U.side=Pe,U.needsUpdate=!0,v.renderBufferDirect(O,V,B,U,_,st),U.side=Un,U.needsUpdate=!0,v.renderBufferDirect(O,V,B,U,_,st),U.side=An):v.renderBufferDirect(O,V,B,U,_,st),_.onAfterRender(v,V,O,B,U,st)}function ms(_,V,O){V.isScene!==!0&&(V=Zt);let B=mt.get(_),U=p.state.lights,st=p.state.shadowsArray,ft=U.state.version,St=Mt.getParameters(_,U.state,st,V,O),bt=Mt.getProgramCacheKey(St),Nt=B.programs;B.environment=_.isMeshStandardMaterial?V.environment:null,B.fog=V.fog,B.envMap=(_.isMeshStandardMaterial?N:C).get(_.envMap||B.environment),B.envMapRotation=B.environment!==null&&_.envMap===null?V.environmentRotation:_.envMapRotation,Nt===void 0&&(_.addEventListener("dispose",Ot),Nt=new Map,B.programs=Nt);let Bt=Nt.get(bt);if(Bt!==void 0){if(B.currentProgram===Bt&&B.lightsStateVersion===ft)return ic(_,St),Bt}else St.uniforms=Mt.getUniforms(_),_.onBeforeCompile(St,v),Bt=Mt.acquireProgram(St,bt),Nt.set(bt,Bt),B.uniforms=St.uniforms;let Et=B.uniforms;return(!_.isShaderMaterial&&!_.isRawShaderMaterial||_.clipping===!0)&&(Et.clippingPlanes=tt.uniform),ic(_,St),B.needsLights=ch(_),B.lightsStateVersion=ft,B.needsLights&&(Et.ambientLightColor.value=U.state.ambient,Et.lightProbe.value=U.state.probe,Et.directionalLights.value=U.state.directional,Et.directionalLightShadows.value=U.state.directionalShadow,Et.spotLights.value=U.state.spot,Et.spotLightShadows.value=U.state.spotShadow,Et.rectAreaLights.value=U.state.rectArea,Et.ltc_1.value=U.state.rectAreaLTC1,Et.ltc_2.value=U.state.rectAreaLTC2,Et.pointLights.value=U.state.point,Et.pointLightShadows.value=U.state.pointShadow,Et.hemisphereLights.value=U.state.hemi,Et.directionalShadowMap.value=U.state.directionalShadowMap,Et.directionalShadowMatrix.value=U.state.directionalShadowMatrix,Et.spotShadowMap.value=U.state.spotShadowMap,Et.spotLightMatrix.value=U.state.spotLightMatrix,Et.spotLightMap.value=U.state.spotLightMap,Et.pointShadowMap.value=U.state.pointShadowMap,Et.pointShadowMatrix.value=U.state.pointShadowMatrix),B.currentProgram=Bt,B.uniformsList=null,Bt}function nc(_){if(_.uniformsList===null){let V=_.currentProgram.getUniforms();_.uniformsList=Ti.seqWithValue(V.seq,_.uniforms)}return _.uniformsList}function ic(_,V){let O=mt.get(_);O.outputColorSpace=V.outputColorSpace,O.batching=V.batching,O.batchingColor=V.batchingColor,O.instancing=V.instancing,O.instancingColor=V.instancingColor,O.instancingMorph=V.instancingMorph,O.skinning=V.skinning,O.morphTargets=V.morphTargets,O.morphNormals=V.morphNormals,O.morphColors=V.morphColors,O.morphTargetsCount=V.morphTargetsCount,O.numClippingPlanes=V.numClippingPlanes,O.numIntersection=V.numClipIntersection,O.vertexAlphas=V.vertexAlphas,O.vertexTangents=V.vertexTangents,O.toneMapping=V.toneMapping}function ah(_,V,O,B,U){V.isScene!==!0&&(V=Zt),S.resetTextureUnits();let st=V.fog,ft=B.isMeshStandardMaterial?V.environment:null,St=q===null?v.outputColorSpace:q.isXRRenderTarget===!0?q.texture.colorSpace:Oi,bt=(B.isMeshStandardMaterial?N:C).get(B.envMap||ft),Nt=B.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,Bt=!!O.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),Et=!!O.morphAttributes.position,Jt=!!O.morphAttributes.normal,ae=!!O.morphAttributes.color,oe=Ln;B.toneMapped&&(q===null||q.isXRRenderTarget===!0)&&(oe=v.toneMapping);let we=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,$t=we!==void 0?we.length:0,Tt=mt.get(B),ln=p.state.lights;if(it===!0&&(_t===!0||_!==y)){let De=_===y&&B.id===M;tt.setState(B,_,De)}let te=!1;B.version===Tt.__version?(Tt.needsLights&&Tt.lightsStateVersion!==ln.state.version||Tt.outputColorSpace!==St||U.isBatchedMesh&&Tt.batching===!1||!U.isBatchedMesh&&Tt.batching===!0||U.isBatchedMesh&&Tt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&Tt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&Tt.instancing===!1||!U.isInstancedMesh&&Tt.instancing===!0||U.isSkinnedMesh&&Tt.skinning===!1||!U.isSkinnedMesh&&Tt.skinning===!0||U.isInstancedMesh&&Tt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&Tt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&Tt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&Tt.instancingMorph===!1&&U.morphTexture!==null||Tt.envMap!==bt||B.fog===!0&&Tt.fog!==st||Tt.numClippingPlanes!==void 0&&(Tt.numClippingPlanes!==tt.numPlanes||Tt.numIntersection!==tt.numIntersection)||Tt.vertexAlphas!==Nt||Tt.vertexTangents!==Bt||Tt.morphTargets!==Et||Tt.morphNormals!==Jt||Tt.morphColors!==ae||Tt.toneMapping!==oe||Tt.morphTargetsCount!==$t)&&(te=!0):(te=!0,Tt.__version=B.version);let Ye=Tt.currentProgram;te===!0&&(Ye=ms(B,V,U));let oi=!1,qe=!1,Gi=!1,ce=Ye.getUniforms(),nn=Tt.uniforms;if(at.useProgram(Ye.program)&&(oi=!0,qe=!0,Gi=!0),B.id!==M&&(M=B.id,qe=!0),oi||y!==_){at.buffers.depth.getReversed()?(rt.copy(_.projectionMatrix),iu(rt),su(rt),ce.setValue(E,"projectionMatrix",rt)):ce.setValue(E,"projectionMatrix",_.projectionMatrix),ce.setValue(E,"viewMatrix",_.matrixWorldInverse);let Mn=ce.map.cameraPosition;Mn!==void 0&&Mn.setValue(E,Dt.setFromMatrixPosition(_.matrixWorld)),xt.logarithmicDepthBuffer&&ce.setValue(E,"logDepthBufFC",2/(Math.log(_.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&ce.setValue(E,"isOrthographic",_.isOrthographicCamera===!0),y!==_&&(y=_,qe=!0,Gi=!0)}if(U.isSkinnedMesh){ce.setOptional(E,U,"bindMatrix"),ce.setOptional(E,U,"bindMatrixInverse");let De=U.skeleton;De&&(De.boneTexture===null&&De.computeBoneTexture(),ce.setValue(E,"boneTexture",De.boneTexture,S))}U.isBatchedMesh&&(ce.setOptional(E,U,"batchingTexture"),ce.setValue(E,"batchingTexture",U._matricesTexture,S),ce.setOptional(E,U,"batchingIdTexture"),ce.setValue(E,"batchingIdTexture",U._indirectTexture,S),ce.setOptional(E,U,"batchingColorTexture"),U._colorsTexture!==null&&ce.setValue(E,"batchingColorTexture",U._colorsTexture,S));let Wi=O.morphAttributes;if((Wi.position!==void 0||Wi.normal!==void 0||Wi.color!==void 0)&&Ut.update(U,O,Ye),(qe||Tt.receiveShadow!==U.receiveShadow)&&(Tt.receiveShadow=U.receiveShadow,ce.setValue(E,"receiveShadow",U.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&(nn.envMap.value=bt,nn.flipEnvMap.value=bt.isCubeTexture&&bt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&V.environment!==null&&(nn.envMapIntensity.value=V.environmentIntensity),qe&&(ce.setValue(E,"toneMappingExposure",v.toneMappingExposure),Tt.needsLights&&oh(nn,Gi),st&&B.fog===!0&&ht.refreshFogUniforms(nn,st),ht.refreshMaterialUniforms(nn,B,G,et,p.state.transmissionRenderTarget[_.id]),Ti.upload(E,nc(Tt),nn,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ti.upload(E,nc(Tt),nn,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&ce.setValue(E,"center",U.center),ce.setValue(E,"modelViewMatrix",U.modelViewMatrix),ce.setValue(E,"normalMatrix",U.normalMatrix),ce.setValue(E,"modelMatrix",U.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let De=B.uniformsGroups;for(let Mn=0,Sn=De.length;Mn<Sn;Mn++){let sc=De[Mn];P.update(sc,Ye),P.bind(sc,Ye)}}return Ye}function oh(_,V){_.ambientLightColor.needsUpdate=V,_.lightProbe.needsUpdate=V,_.directionalLights.needsUpdate=V,_.directionalLightShadows.needsUpdate=V,_.pointLights.needsUpdate=V,_.pointLightShadows.needsUpdate=V,_.spotLights.needsUpdate=V,_.spotLightShadows.needsUpdate=V,_.rectAreaLights.needsUpdate=V,_.hemisphereLights.needsUpdate=V}function ch(_){return _.isMeshLambertMaterial||_.isMeshToonMaterial||_.isMeshPhongMaterial||_.isMeshStandardMaterial||_.isShadowMaterial||_.isShaderMaterial&&_.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return R},this.getRenderTarget=function(){return q},this.setRenderTargetTextures=function(_,V,O){mt.get(_.texture).__webglTexture=V,mt.get(_.depthTexture).__webglTexture=O;let B=mt.get(_);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=O===void 0,B.__autoAllocateDepthBuffer||$.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(_,V){let O=mt.get(_);O.__webglFramebuffer=V,O.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(_,V=0,O=0){q=_,w=V,R=O;let B=!0,U=null,st=!1,ft=!1;if(_){let bt=mt.get(_);if(bt.__useDefaultFramebuffer!==void 0)at.bindFramebuffer(E.FRAMEBUFFER,null),B=!1;else if(bt.__webglFramebuffer===void 0)S.setupRenderTarget(_);else if(bt.__hasExternalTextures)S.rebindTextures(_,mt.get(_.texture).__webglTexture,mt.get(_.depthTexture).__webglTexture);else if(_.depthBuffer){let Et=_.depthTexture;if(bt.__boundDepthTexture!==Et){if(Et!==null&&mt.has(Et)&&(_.width!==Et.image.width||_.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(_)}}let Nt=_.texture;(Nt.isData3DTexture||Nt.isDataArrayTexture||Nt.isCompressedArrayTexture)&&(ft=!0);let Bt=mt.get(_).__webglFramebuffer;_.isWebGLCubeRenderTarget?(Array.isArray(Bt[V])?U=Bt[V][O]:U=Bt[V],st=!0):_.samples>0&&S.useMultisampledRTT(_)===!1?U=mt.get(_).__webglMultisampledFramebuffer:Array.isArray(Bt)?U=Bt[O]:U=Bt,T.copy(_.viewport),H.copy(_.scissor),F=_.scissorTest}else T.copy(yt).multiplyScalar(G).floor(),H.copy(Ft).multiplyScalar(G).floor(),F=Qt;if(at.bindFramebuffer(E.FRAMEBUFFER,U)&&B&&at.drawBuffers(_,U),at.viewport(T),at.scissor(H),at.setScissorTest(F),st){let bt=mt.get(_.texture);E.framebufferTexture2D(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,E.TEXTURE_CUBE_MAP_POSITIVE_X+V,bt.__webglTexture,O)}else if(ft){let bt=mt.get(_.texture),Nt=V||0;E.framebufferTextureLayer(E.FRAMEBUFFER,E.COLOR_ATTACHMENT0,bt.__webglTexture,O||0,Nt)}M=-1},this.readRenderTargetPixels=function(_,V,O,B,U,st,ft){if(!(_&&_.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=mt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ft!==void 0&&(St=St[ft]),St){at.bindFramebuffer(E.FRAMEBUFFER,St);try{let bt=_.texture,Nt=bt.format,Bt=bt.type;if(!xt.textureFormatReadable(Nt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xt.textureTypeReadable(Bt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=_.width-B&&O>=0&&O<=_.height-U&&E.readPixels(V,O,B,U,Ht.convert(Nt),Ht.convert(Bt),st)}finally{let bt=q!==null?mt.get(q).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,bt)}}},this.readRenderTargetPixelsAsync=async function(_,V,O,B,U,st,ft){if(!(_&&_.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=mt.get(_).__webglFramebuffer;if(_.isWebGLCubeRenderTarget&&ft!==void 0&&(St=St[ft]),St){let bt=_.texture,Nt=bt.format,Bt=bt.type;if(!xt.textureFormatReadable(Nt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xt.textureTypeReadable(Bt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=_.width-B&&O>=0&&O<=_.height-U){at.bindFramebuffer(E.FRAMEBUFFER,St);let Et=E.createBuffer();E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.bufferData(E.PIXEL_PACK_BUFFER,st.byteLength,E.STREAM_READ),E.readPixels(V,O,B,U,Ht.convert(Nt),Ht.convert(Bt),0);let Jt=q!==null?mt.get(q).__webglFramebuffer:null;at.bindFramebuffer(E.FRAMEBUFFER,Jt);let ae=E.fenceSync(E.SYNC_GPU_COMMANDS_COMPLETE,0);return E.flush(),await nu(E,ae,4),E.bindBuffer(E.PIXEL_PACK_BUFFER,Et),E.getBufferSubData(E.PIXEL_PACK_BUFFER,0,st),E.deleteBuffer(Et),E.deleteSync(ae),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(_,V=null,O=0){_.isTexture!==!0&&(ji("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,_=arguments[1]);let B=Math.pow(2,-O),U=Math.floor(_.image.width*B),st=Math.floor(_.image.height*B),ft=V!==null?V.x:0,St=V!==null?V.y:0;S.setTexture2D(_,0),E.copyTexSubImage2D(E.TEXTURE_2D,O,0,0,ft,St,U,st),at.unbindTexture()},this.copyTextureToTexture=function(_,V,O=null,B=null,U=0){_.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,_=arguments[1],V=arguments[2],U=arguments[3]||0,O=null);let st,ft,St,bt,Nt,Bt,Et,Jt,ae,oe=_.isCompressedTexture?_.mipmaps[U]:_.image;O!==null?(st=O.max.x-O.min.x,ft=O.max.y-O.min.y,St=O.isBox3?O.max.z-O.min.z:1,bt=O.min.x,Nt=O.min.y,Bt=O.isBox3?O.min.z:0):(st=oe.width,ft=oe.height,St=oe.depth||1,bt=0,Nt=0,Bt=0),B!==null?(Et=B.x,Jt=B.y,ae=B.z):(Et=0,Jt=0,ae=0);let we=Ht.convert(V.format),$t=Ht.convert(V.type),Tt;V.isData3DTexture?(S.setTexture3D(V,0),Tt=E.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(S.setTexture2DArray(V,0),Tt=E.TEXTURE_2D_ARRAY):(S.setTexture2D(V,0),Tt=E.TEXTURE_2D),E.pixelStorei(E.UNPACK_FLIP_Y_WEBGL,V.flipY),E.pixelStorei(E.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),E.pixelStorei(E.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=E.getParameter(E.UNPACK_ROW_LENGTH),te=E.getParameter(E.UNPACK_IMAGE_HEIGHT),Ye=E.getParameter(E.UNPACK_SKIP_PIXELS),oi=E.getParameter(E.UNPACK_SKIP_ROWS),qe=E.getParameter(E.UNPACK_SKIP_IMAGES);E.pixelStorei(E.UNPACK_ROW_LENGTH,oe.width),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,oe.height),E.pixelStorei(E.UNPACK_SKIP_PIXELS,bt),E.pixelStorei(E.UNPACK_SKIP_ROWS,Nt),E.pixelStorei(E.UNPACK_SKIP_IMAGES,Bt);let Gi=_.isDataArrayTexture||_.isData3DTexture,ce=V.isDataArrayTexture||V.isData3DTexture;if(_.isRenderTargetTexture||_.isDepthTexture){let nn=mt.get(_),Wi=mt.get(V),De=mt.get(nn.__renderTarget),Mn=mt.get(Wi.__renderTarget);at.bindFramebuffer(E.READ_FRAMEBUFFER,De.__webglFramebuffer),at.bindFramebuffer(E.DRAW_FRAMEBUFFER,Mn.__webglFramebuffer);for(let Sn=0;Sn<St;Sn++)Gi&&E.framebufferTextureLayer(E.READ_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.get(_).__webglTexture,U,Bt+Sn),_.isDepthTexture?(ce&&E.framebufferTextureLayer(E.DRAW_FRAMEBUFFER,E.COLOR_ATTACHMENT0,mt.get(V).__webglTexture,U,ae+Sn),E.blitFramebuffer(bt,Nt,st,ft,Et,Jt,st,ft,E.DEPTH_BUFFER_BIT,E.NEAREST)):ce?E.copyTexSubImage3D(Tt,U,Et,Jt,ae+Sn,bt,Nt,st,ft):E.copyTexSubImage2D(Tt,U,Et,Jt,ae+Sn,bt,Nt,st,ft);at.bindFramebuffer(E.READ_FRAMEBUFFER,null),at.bindFramebuffer(E.DRAW_FRAMEBUFFER,null)}else ce?_.isDataTexture||_.isData3DTexture?E.texSubImage3D(Tt,U,Et,Jt,ae,st,ft,St,we,$t,oe.data):V.isCompressedArrayTexture?E.compressedTexSubImage3D(Tt,U,Et,Jt,ae,st,ft,St,we,oe.data):E.texSubImage3D(Tt,U,Et,Jt,ae,st,ft,St,we,$t,oe):_.isDataTexture?E.texSubImage2D(E.TEXTURE_2D,U,Et,Jt,st,ft,we,$t,oe.data):_.isCompressedTexture?E.compressedTexSubImage2D(E.TEXTURE_2D,U,Et,Jt,oe.width,oe.height,we,oe.data):E.texSubImage2D(E.TEXTURE_2D,U,Et,Jt,st,ft,we,$t,oe);E.pixelStorei(E.UNPACK_ROW_LENGTH,ln),E.pixelStorei(E.UNPACK_IMAGE_HEIGHT,te),E.pixelStorei(E.UNPACK_SKIP_PIXELS,Ye),E.pixelStorei(E.UNPACK_SKIP_ROWS,oi),E.pixelStorei(E.UNPACK_SKIP_IMAGES,qe),U===0&&V.generateMipmaps&&E.generateMipmap(Tt),at.unbindTexture()},this.copyTextureToTexture3D=function(_,V,O=null,B=null,U=0){return _.isTexture!==!0&&(ji("WebGLRenderer: copyTextureToTexture3D function signature has changed."),O=arguments[0]||null,B=arguments[1]||null,_=arguments[2],V=arguments[3],U=arguments[4]||0),ji('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(_,V,O,B,U)},this.initRenderTarget=function(_){mt.get(_).__webglFramebuffer===void 0&&S.setupRenderTarget(_)},this.initTexture=function(_){_.isCubeTexture?S.setTextureCube(_,0):_.isData3DTexture?S.setTexture3D(_,0):_.isDataArrayTexture||_.isCompressedArrayTexture?S.setTexture2DArray(_,0):S.setTexture2D(_,0),at.unbindTexture()},this.resetState=function(){w=0,R=0,q=null,at.reset(),re.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Kt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Kt._getUnpackColorSpace()}};var lr=class extends Ee{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new an,this.environmentIntensity=1,this.environmentRotation=new an,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var He=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(t,e){let i=this.getUtoTmapping(t);return this.getPoint(i,e)}getPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return e}getSpacedPoints(t=5){let e=[];for(let i=0;i<=t;i++)e.push(this.getPointAt(i/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],i,s=this.getPoint(0),r=0;e.push(0);for(let a=1;a<=t;a++)i=this.getPoint(a/t),r+=i.distanceTo(s),e.push(r),s=i;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e){let i=this.getLengths(),s=0,r=i.length,a;e?a=e:a=t*i[r-1];let o=0,c=r-1,l;for(;o<=c;)if(s=Math.floor(o+(c-o)/2),l=i[s]-a,l<0)o=s+1;else if(l>0)c=s-1;else{c=s;break}if(s=c,i[s]===a)return s/(r-1);let h=i[s],d=i[s+1]-h,f=(a-h)/d;return(s+f)/(r-1)}getTangent(t,e){let s=t-1e-4,r=t+1e-4;s<0&&(s=0),r>1&&(r=1);let a=this.getPoint(s),o=this.getPoint(r),c=e||(a.isVector2?new ct:new L);return c.copy(o).sub(a).normalize(),c}getTangentAt(t,e){let i=this.getUtoTmapping(t);return this.getTangent(i,e)}computeFrenetFrames(t,e){let i=new L,s=[],r=[],a=[],o=new L,c=new ge;for(let f=0;f<=t;f++){let m=f/t;s[f]=this.getTangentAt(m,new L)}r[0]=new L,a[0]=new L;let l=Number.MAX_VALUE,h=Math.abs(s[0].x),u=Math.abs(s[0].y),d=Math.abs(s[0].z);h<=l&&(l=h,i.set(1,0,0)),u<=l&&(l=u,i.set(0,1,0)),d<=l&&i.set(0,0,1),o.crossVectors(s[0],i).normalize(),r[0].crossVectors(s[0],o),a[0].crossVectors(s[0],r[0]);for(let f=1;f<=t;f++){if(r[f]=r[f-1].clone(),a[f]=a[f-1].clone(),o.crossVectors(s[f-1],s[f]),o.length()>Number.EPSILON){o.normalize();let m=Math.acos(_e(s[f-1].dot(s[f]),-1,1));r[f].applyMatrix4(c.makeRotationAxis(o,m))}a[f].crossVectors(s[f],r[f])}if(e===!0){let f=Math.acos(_e(r[0].dot(r[t]),-1,1));f/=t,s[0].dot(o.crossVectors(r[0],r[t]))>0&&(f=-f);for(let m=1;m<=t;m++)r[m].applyMatrix4(c.makeRotationAxis(s[m],f*m)),a[m].crossVectors(s[m],r[m])}return{tangents:s,normals:r,binormals:a}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},as=class extends He{constructor(t=0,e=0,i=1,s=1,r=0,a=Math.PI*2,o=!1,c=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=i,this.yRadius=s,this.aStartAngle=r,this.aEndAngle=a,this.aClockwise=o,this.aRotation=c}getPoint(t,e=new ct){let i=e,s=Math.PI*2,r=this.aEndAngle-this.aStartAngle,a=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=s;for(;r>s;)r-=s;r<Number.EPSILON&&(a?r=0:r=s),this.aClockwise===!0&&!a&&(r===s?r=-s:r=r-s);let o=this.aStartAngle+t*r,c=this.aX+this.xRadius*Math.cos(o),l=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let h=Math.cos(this.aRotation),u=Math.sin(this.aRotation),d=c-this.aX,f=l-this.aY;c=d*h-f*u+this.aX,l=d*u+f*h+this.aY}return i.set(c,l)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},po=class extends as{constructor(t,e,i,s,r,a){super(t,e,i,i,s,r,a),this.isArcCurve=!0,this.type="ArcCurve"}};function Go(){let n=0,t=0,e=0,i=0;function s(r,a,o,c){n=r,t=o,e=-3*r+3*a-2*o-c,i=2*r-2*a+o+c}return{initCatmullRom:function(r,a,o,c,l){s(a,o,l*(o-r),l*(c-a))},initNonuniformCatmullRom:function(r,a,o,c,l,h,u){let d=(a-r)/l-(o-r)/(l+h)+(o-a)/h,f=(o-a)/h-(c-a)/(h+u)+(c-o)/u;d*=h,f*=h,s(a,o,d,f)},calc:function(r){let a=r*r,o=a*r;return n+t*r+e*a+i*o}}}var Bs=new L,ra=new Go,aa=new Go,oa=new Go,go=class extends He{constructor(t=[],e=!1,i="centripetal",s=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=i,this.tension=s}getPoint(t,e=new L){let i=e,s=this.points,r=s.length,a=(r-(this.closed?0:1))*t,o=Math.floor(a),c=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/r)+1)*r:c===0&&o===r-1&&(o=r-2,c=1);let l,h;this.closed||o>0?l=s[(o-1)%r]:(Bs.subVectors(s[0],s[1]).add(s[0]),l=Bs);let u=s[o%r],d=s[(o+1)%r];if(this.closed||o+2<r?h=s[(o+2)%r]:(Bs.subVectors(s[r-1],s[r-2]).add(s[r-1]),h=Bs),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,m=Math.pow(l.distanceToSquared(u),f),A=Math.pow(u.distanceToSquared(d),f),g=Math.pow(d.distanceToSquared(h),f);A<1e-4&&(A=1),m<1e-4&&(m=A),g<1e-4&&(g=A),ra.initNonuniformCatmullRom(l.x,u.x,d.x,h.x,m,A,g),aa.initNonuniformCatmullRom(l.y,u.y,d.y,h.y,m,A,g),oa.initNonuniformCatmullRom(l.z,u.z,d.z,h.z,m,A,g)}else this.curveType==="catmullrom"&&(ra.initCatmullRom(l.x,u.x,d.x,h.x,this.tension),aa.initCatmullRom(l.y,u.y,d.y,h.y,this.tension),oa.initCatmullRom(l.z,u.z,d.z,h.z,this.tension));return i.set(ra.calc(c),aa.calc(c),oa.calc(c)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new L().fromArray(s))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function gl(n,t,e,i,s){let r=(i-t)*.5,a=(s-e)*.5,o=n*n,c=n*o;return(2*e-2*i+r+a)*c+(-3*e+3*i-2*r-a)*o+r*n+e}function $g(n,t){let e=1-n;return e*e*t}function tm(n,t){return 2*(1-n)*n*t}function em(n,t){return n*n*t}function ts(n,t,e,i){return $g(n,t)+tm(n,e)+em(n,i)}function nm(n,t){let e=1-n;return e*e*e*t}function im(n,t){let e=1-n;return 3*e*e*n*t}function sm(n,t){return 3*(1-n)*n*n*t}function rm(n,t){return n*n*n*t}function es(n,t,e,i,s){return nm(n,t)+im(n,e)+sm(n,i)+rm(n,s)}var hr=class extends He{constructor(t=new ct,e=new ct,i=new ct,s=new ct){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(es(t,s.x,r.x,a.x,o.x),es(t,s.y,r.y,a.y,o.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},mo=class extends He{constructor(t=new L,e=new L,i=new L,s=new L){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=i,this.v3=s}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2,o=this.v3;return i.set(es(t,s.x,r.x,a.x,o.x),es(t,s.y,r.y,a.y,o.y),es(t,s.z,r.z,a.z,o.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},ur=class extends He{constructor(t=new ct,e=new ct){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new ct){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new ct){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Ao=class extends He{constructor(t=new L,e=new L){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new L){let i=e;return t===1?i.copy(this.v2):(i.copy(this.v2).sub(this.v1),i.multiplyScalar(t).add(this.v1)),i}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new L){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},dr=class extends He{constructor(t=new ct,e=new ct,i=new ct){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new ct){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ts(t,s.x,r.x,a.x),ts(t,s.y,r.y,a.y)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},xo=class extends He{constructor(t=new L,e=new L,i=new L){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=i}getPoint(t,e=new L){let i=e,s=this.v0,r=this.v1,a=this.v2;return i.set(ts(t,s.x,r.x,a.x),ts(t,s.y,r.y,a.y),ts(t,s.z,r.z,a.z)),i}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},fr=class extends He{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new ct){let i=e,s=this.points,r=(s.length-1)*t,a=Math.floor(r),o=r-a,c=s[a===0?a:a-1],l=s[a],h=s[a>s.length-2?s.length-1:a+1],u=s[a>s.length-3?s.length-1:a+2];return i.set(gl(o,c.x,l.x,h.x,u.x),gl(o,c.y,l.y,h.y,u.y)),i}copy(t){super.copy(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,i=this.points.length;e<i;e++){let s=this.points[e];t.points.push(s.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,i=t.points.length;e<i;e++){let s=t.points[e];this.points.push(new ct().fromArray(s))}return this}},Co=Object.freeze({__proto__:null,ArcCurve:po,CatmullRomCurve3:go,CubicBezierCurve:hr,CubicBezierCurve3:mo,EllipseCurve:as,LineCurve:ur,LineCurve3:Ao,QuadraticBezierCurve:dr,QuadraticBezierCurve3:xo,SplineCurve:fr}),vo=class extends He{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(t){this.curves.push(t)}closePath(){let t=this.curves[0].getPoint(0),e=this.curves[this.curves.length-1].getPoint(1);if(!t.equals(e)){let i=t.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Co[i](e,t))}return this}getPoint(t,e){let i=t*this.getLength(),s=this.getCurveLengths(),r=0;for(;r<s.length;){if(s[r]>=i){let a=s[r]-i,o=this.curves[r],c=o.getLength(),l=c===0?0:1-a/c;return o.getPointAt(l,e)}r++}return null}getLength(){let t=this.getCurveLengths();return t[t.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let t=[],e=0;for(let i=0,s=this.curves.length;i<s;i++)e+=this.curves[i].getLength(),t.push(e);return this.cacheLengths=t,t}getSpacedPoints(t=40){let e=[];for(let i=0;i<=t;i++)e.push(this.getPoint(i/t));return this.autoClose&&e.push(e[0]),e}getPoints(t=12){let e=[],i;for(let s=0,r=this.curves;s<r.length;s++){let a=r[s],o=a.isEllipseCurve?t*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?t*a.points.length:t,c=a.getPoints(o);for(let l=0;l<c.length;l++){let h=c[l];i&&i.equals(h)||(e.push(h),i=h)}}return this.autoClose&&e.length>1&&!e[e.length-1].equals(e[0])&&e.push(e[0]),e}copy(t){super.copy(t),this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(s.clone())}return this.autoClose=t.autoClose,this}toJSON(){let t=super.toJSON();t.autoClose=this.autoClose,t.curves=[];for(let e=0,i=this.curves.length;e<i;e++){let s=this.curves[e];t.curves.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.autoClose=t.autoClose,this.curves=[];for(let e=0,i=t.curves.length;e<i;e++){let s=t.curves[e];this.curves.push(new Co[s.type]().fromJSON(s))}return this}},os=class extends vo{constructor(t){super(),this.type="Path",this.currentPoint=new ct,t&&this.setFromPoints(t)}setFromPoints(t){this.moveTo(t[0].x,t[0].y);for(let e=1,i=t.length;e<i;e++)this.lineTo(t[e].x,t[e].y);return this}moveTo(t,e){return this.currentPoint.set(t,e),this}lineTo(t,e){let i=new ur(this.currentPoint.clone(),new ct(t,e));return this.curves.push(i),this.currentPoint.set(t,e),this}quadraticCurveTo(t,e,i,s){let r=new dr(this.currentPoint.clone(),new ct(t,e),new ct(i,s));return this.curves.push(r),this.currentPoint.set(i,s),this}bezierCurveTo(t,e,i,s,r,a){let o=new hr(this.currentPoint.clone(),new ct(t,e),new ct(i,s),new ct(r,a));return this.curves.push(o),this.currentPoint.set(r,a),this}splineThru(t){let e=[this.currentPoint.clone()].concat(t),i=new fr(e);return this.curves.push(i),this.currentPoint.copy(t[t.length-1]),this}arc(t,e,i,s,r,a){let o=this.currentPoint.x,c=this.currentPoint.y;return this.absarc(t+o,e+c,i,s,r,a),this}absarc(t,e,i,s,r,a){return this.absellipse(t,e,i,i,s,r,a),this}ellipse(t,e,i,s,r,a,o,c){let l=this.currentPoint.x,h=this.currentPoint.y;return this.absellipse(t+l,e+h,i,s,r,a,o,c),this}absellipse(t,e,i,s,r,a,o,c){let l=new as(t,e,i,s,r,a,o,c);if(this.curves.length>0){let u=l.getPoint(0);u.equals(this.currentPoint)||this.lineTo(u.x,u.y)}this.curves.push(l);let h=l.getPoint(1);return this.currentPoint.copy(h),this}copy(t){return super.copy(t),this.currentPoint.copy(t.currentPoint),this}toJSON(){let t=super.toJSON();return t.currentPoint=this.currentPoint.toArray(),t}fromJSON(t){return super.fromJSON(t),this.currentPoint.fromArray(t.currentPoint),this}},yo=class n extends ze{constructor(t=[new ct(0,-.5),new ct(.5,0),new ct(0,.5)],e=12,i=0,s=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:i,phiLength:s},e=Math.floor(e),s=_e(s,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new L,d=new ct,f=new L,m=new L,A=new L,g=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-g,f.z=p*0,A.copy(f),f.normalize(),c.push(f.x,f.y,f.z);break;case t.length-1:c.push(A.x,A.y,A.z);break;default:g=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,f.x=p*1,f.y=-g,f.z=p*0,m.copy(f),f.x+=A.x,f.y+=A.y,f.z+=A.z,f.normalize(),c.push(f.x,f.y,f.z),A.copy(m)}for(let b=0;b<=e;b++){let I=i+b*h*s,v=Math.sin(I),D=Math.cos(I);for(let w=0;w<=t.length-1;w++){u.x=t[w].x*v,u.y=t[w].y,u.z=t[w].x*D,a.push(u.x,u.y,u.z),d.x=b/e,d.y=w/(t.length-1),o.push(d.x,d.y);let R=c[3*w+0]*v,q=c[3*w+1],M=c[3*w+0]*D;l.push(R,q,M)}}for(let b=0;b<e;b++)for(let I=0;I<t.length-1;I++){let v=I+b*t.length,D=v,w=v+t.length,R=v+t.length+1,q=v+1;r.push(D,w,q),r.push(R,q,w)}this.setIndex(r),this.setAttribute("position",new de(a,3)),this.setAttribute("uv",new de(o,2)),this.setAttribute("normal",new de(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.points,t.segments,t.phiStart,t.phiLength)}},pr=class n extends yo{constructor(t=1,e=1,i=4,s=8){let r=new os;r.absarc(0,-e/2,t,Math.PI*1.5,0),r.absarc(0,e/2,t,0,Math.PI*.5),super(r.getPoints(i),s),this.type="CapsuleGeometry",this.parameters={radius:t,length:e,capSegments:i,radialSegments:s}}static fromJSON(t){return new n(t.radius,t.length,t.capSegments,t.radialSegments)}};var cs=class n extends ze{constructor(t=1,e=1,i=1,s=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],d=[],f=[],m=0,A=[],g=i/2,p=0;b(),a===!1&&(t>0&&I(!0),e>0&&I(!1)),this.setIndex(h),this.setAttribute("position",new de(u,3)),this.setAttribute("normal",new de(d,3)),this.setAttribute("uv",new de(f,2));function b(){let v=new L,D=new L,w=0,R=(e-t)/i;for(let q=0;q<=r;q++){let M=[],y=q/r,T=y*(e-t)+t;for(let H=0;H<=s;H++){let F=H/s,z=F*c+o,K=Math.sin(z),k=Math.cos(z);D.x=T*K,D.y=-y*i+g,D.z=T*k,u.push(D.x,D.y,D.z),v.set(K,R,k).normalize(),d.push(v.x,v.y,v.z),f.push(F,1-y),M.push(m++)}A.push(M)}for(let q=0;q<s;q++)for(let M=0;M<r;M++){let y=A[M][q],T=A[M+1][q],H=A[M+1][q+1],F=A[M][q+1];(t>0||M!==0)&&(h.push(y,T,F),w+=3),(e>0||M!==r-1)&&(h.push(T,H,F),w+=3)}l.addGroup(p,w,0),p+=w}function I(v){let D=m,w=new ct,R=new L,q=0,M=v===!0?t:e,y=v===!0?1:-1;for(let H=1;H<=s;H++)u.push(0,g*y,0),d.push(0,y,0),f.push(.5,.5),m++;let T=m;for(let H=0;H<=s;H++){let z=H/s*c+o,K=Math.cos(z),k=Math.sin(z);R.x=M*k,R.y=g*y,R.z=M*K,u.push(R.x,R.y,R.z),d.push(0,y,0),w.x=K*.5+.5,w.y=k*.5*y+.5,f.push(w.x,w.y),m++}for(let H=0;H<s;H++){let F=D+H,z=T+H;v===!0?h.push(z,z+1,F):h.push(z+1,z,F),q+=3}l.addGroup(p,q,v===!0?1:2),p+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Ni=class n extends cs{constructor(t=1,e=1,i=32,s=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,s,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:s,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new n(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ls=class extends os{constructor(t){super(t),this.uuid=Bi(),this.type="Shape",this.holes=[]}getPointsHoles(t){let e=[];for(let i=0,s=this.holes.length;i<s;i++)e[i]=this.holes[i].getPoints(t);return e}extractPoints(t){return{shape:this.getPoints(t),holes:this.getPointsHoles(t)}}copy(t){super.copy(t),this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(s.clone())}return this}toJSON(){let t=super.toJSON();t.uuid=this.uuid,t.holes=[];for(let e=0,i=this.holes.length;e<i;e++){let s=this.holes[e];t.holes.push(s.toJSON())}return t}fromJSON(t){super.fromJSON(t),this.uuid=t.uuid,this.holes=[];for(let e=0,i=t.holes.length;e<i;e++){let s=t.holes[e];this.holes.push(new os().fromJSON(s))}return this}},am={triangulate:function(n,t,e=2){let i=t&&t.length,s=i?t[0]*e:n.length,r=Gl(n,0,s,e,!0),a=[];if(!r||r.next===r.prev)return a;let o,c,l,h,u,d,f;if(i&&(r=um(n,t,r,e)),n.length>80*e){o=l=n[0],c=h=n[1];for(let m=e;m<s;m+=e)u=n[m],d=n[m+1],u<o&&(o=u),d<c&&(c=d),u>l&&(l=u),d>h&&(h=d);f=Math.max(l-o,h-c),f=f!==0?32767/f:0}return hs(r,a,e,o,c,f,0),a}};function Gl(n,t,e,i,s){let r,a;if(s===_m(n,t,e,i)>0)for(r=t;r<e;r+=i)a=ml(r,n[r],n[r+1],a);else for(r=e-i;r>=t;r-=i)a=ml(r,n[r],n[r+1],a);return a&&Mr(a,a.next)&&(ds(a),a=a.next),a}function ii(n,t){if(!n)return n;t||(t=n);let e=n,i;do if(i=!1,!e.steiner&&(Mr(e,e.next)||ue(e.prev,e,e.next)===0)){if(ds(e),e=t=e.prev,e===e.next)break;i=!0}else e=e.next;while(i||e!==t);return t}function hs(n,t,e,i,s,r,a){if(!n)return;!a&&r&&mm(n,i,s,r);let o=n,c,l;for(;n.prev!==n.next;){if(c=n.prev,l=n.next,r?cm(n,i,s,r):om(n)){t.push(c.i/e|0),t.push(n.i/e|0),t.push(l.i/e|0),ds(n),n=l.next,o=l.next;continue}if(n=l,n===o){a?a===1?(n=lm(ii(n),t,e),hs(n,t,e,i,s,r,2)):a===2&&hm(n,t,e,i,s,r):hs(ii(n),t,e,i,s,r,1);break}}}function om(n){let t=n.prev,e=n,i=n.next;if(ue(t,e,i)>=0)return!1;let s=t.x,r=e.x,a=i.x,o=t.y,c=e.y,l=i.y,h=s<r?s<a?s:a:r<a?r:a,u=o<c?o<l?o:l:c<l?c:l,d=s>r?s>a?s:a:r>a?r:a,f=o>c?o>l?o:l:c>l?c:l,m=i.next;for(;m!==t;){if(m.x>=h&&m.x<=d&&m.y>=u&&m.y<=f&&Si(s,o,r,c,a,l,m.x,m.y)&&ue(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function cm(n,t,e,i){let s=n.prev,r=n,a=n.next;if(ue(s,r,a)>=0)return!1;let o=s.x,c=r.x,l=a.x,h=s.y,u=r.y,d=a.y,f=o<c?o<l?o:l:c<l?c:l,m=h<u?h<d?h:d:u<d?u:d,A=o>c?o>l?o:l:c>l?c:l,g=h>u?h>d?h:d:u>d?u:d,p=_o(f,m,t,e,i),b=_o(A,g,t,e,i),I=n.prevZ,v=n.nextZ;for(;I&&I.z>=p&&v&&v.z<=b;){if(I.x>=f&&I.x<=A&&I.y>=m&&I.y<=g&&I!==s&&I!==a&&Si(o,h,c,u,l,d,I.x,I.y)&&ue(I.prev,I,I.next)>=0||(I=I.prevZ,v.x>=f&&v.x<=A&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Si(o,h,c,u,l,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0))return!1;v=v.nextZ}for(;I&&I.z>=p;){if(I.x>=f&&I.x<=A&&I.y>=m&&I.y<=g&&I!==s&&I!==a&&Si(o,h,c,u,l,d,I.x,I.y)&&ue(I.prev,I,I.next)>=0)return!1;I=I.prevZ}for(;v&&v.z<=b;){if(v.x>=f&&v.x<=A&&v.y>=m&&v.y<=g&&v!==s&&v!==a&&Si(o,h,c,u,l,d,v.x,v.y)&&ue(v.prev,v,v.next)>=0)return!1;v=v.nextZ}return!0}function lm(n,t,e){let i=n;do{let s=i.prev,r=i.next.next;!Mr(s,r)&&Wl(s,i,i.next,r)&&us(s,r)&&us(r,s)&&(t.push(s.i/e|0),t.push(i.i/e|0),t.push(r.i/e|0),ds(i),ds(i.next),i=n=r),i=i.next}while(i!==n);return ii(i)}function hm(n,t,e,i,s,r){let a=n;do{let o=a.next.next;for(;o!==a.prev;){if(a.i!==o.i&&Cm(a,o)){let c=Xl(a,o);a=ii(a,a.next),c=ii(c,c.next),hs(a,t,e,i,s,r,0),hs(c,t,e,i,s,r,0);return}o=o.next}a=a.next}while(a!==n)}function um(n,t,e,i){let s=[],r,a,o,c,l;for(r=0,a=t.length;r<a;r++)o=t[r]*i,c=r<a-1?t[r+1]*i:n.length,l=Gl(n,o,c,i,!1),l===l.next&&(l.steiner=!0),s.push(xm(l));for(s.sort(dm),r=0;r<s.length;r++)e=fm(s[r],e);return e}function dm(n,t){return n.x-t.x}function fm(n,t){let e=pm(n,t);if(!e)return t;let i=Xl(e,n);return ii(i,i.next),ii(e,e.next)}function pm(n,t){let e=t,i=-1/0,s,r=n.x,a=n.y;do{if(a<=e.y&&a>=e.next.y&&e.next.y!==e.y){let d=e.x+(a-e.y)*(e.next.x-e.x)/(e.next.y-e.y);if(d<=r&&d>i&&(i=d,s=e.x<e.next.x?e:e.next,d===r))return s}e=e.next}while(e!==t);if(!s)return null;let o=s,c=s.x,l=s.y,h=1/0,u;e=s;do r>=e.x&&e.x>=c&&r!==e.x&&Si(a<l?r:i,a,c,l,a<l?i:r,a,e.x,e.y)&&(u=Math.abs(a-e.y)/(r-e.x),us(e,n)&&(u<h||u===h&&(e.x>s.x||e.x===s.x&&gm(s,e)))&&(s=e,h=u)),e=e.next;while(e!==o);return s}function gm(n,t){return ue(n.prev,n,t.prev)<0&&ue(t.next,n,n.next)<0}function mm(n,t,e,i){let s=n;do s.z===0&&(s.z=_o(s.x,s.y,t,e,i)),s.prevZ=s.prev,s.nextZ=s.next,s=s.next;while(s!==n);s.prevZ.nextZ=null,s.prevZ=null,Am(s)}function Am(n){let t,e,i,s,r,a,o,c,l=1;do{for(e=n,n=null,r=null,a=0;e;){for(a++,i=e,o=0,t=0;t<l&&(o++,i=i.nextZ,!!i);t++);for(c=l;o>0||c>0&&i;)o!==0&&(c===0||!i||e.z<=i.z)?(s=e,e=e.nextZ,o--):(s=i,i=i.nextZ,c--),r?r.nextZ=s:n=s,s.prevZ=r,r=s;e=i}r.nextZ=null,l*=2}while(a>1);return n}function _o(n,t,e,i,s){return n=(n-e)*s|0,t=(t-i)*s|0,n=(n|n<<8)&16711935,n=(n|n<<4)&252645135,n=(n|n<<2)&858993459,n=(n|n<<1)&1431655765,t=(t|t<<8)&16711935,t=(t|t<<4)&252645135,t=(t|t<<2)&858993459,t=(t|t<<1)&1431655765,n|t<<1}function xm(n){let t=n,e=n;do(t.x<e.x||t.x===e.x&&t.y<e.y)&&(e=t),t=t.next;while(t!==n);return e}function Si(n,t,e,i,s,r,a,o){return(s-a)*(t-o)>=(n-a)*(r-o)&&(n-a)*(i-o)>=(e-a)*(t-o)&&(e-a)*(r-o)>=(s-a)*(i-o)}function Cm(n,t){return n.next.i!==t.i&&n.prev.i!==t.i&&!vm(n,t)&&(us(n,t)&&us(t,n)&&ym(n,t)&&(ue(n.prev,n,t.prev)||ue(n,t.prev,t))||Mr(n,t)&&ue(n.prev,n,n.next)>0&&ue(t.prev,t,t.next)>0)}function ue(n,t,e){return(t.y-n.y)*(e.x-t.x)-(t.x-n.x)*(e.y-t.y)}function Mr(n,t){return n.x===t.x&&n.y===t.y}function Wl(n,t,e,i){let s=ks(ue(n,t,e)),r=ks(ue(n,t,i)),a=ks(ue(e,i,n)),o=ks(ue(e,i,t));return!!(s!==r&&a!==o||s===0&&zs(n,e,t)||r===0&&zs(n,i,t)||a===0&&zs(e,n,i)||o===0&&zs(e,t,i))}function zs(n,t,e){return t.x<=Math.max(n.x,e.x)&&t.x>=Math.min(n.x,e.x)&&t.y<=Math.max(n.y,e.y)&&t.y>=Math.min(n.y,e.y)}function ks(n){return n>0?1:n<0?-1:0}function vm(n,t){let e=n;do{if(e.i!==n.i&&e.next.i!==n.i&&e.i!==t.i&&e.next.i!==t.i&&Wl(e,e.next,n,t))return!0;e=e.next}while(e!==n);return!1}function us(n,t){return ue(n.prev,n,n.next)<0?ue(n,t,n.next)>=0&&ue(n,n.prev,t)>=0:ue(n,t,n.prev)<0||ue(n,n.next,t)<0}function ym(n,t){let e=n,i=!1,s=(n.x+t.x)/2,r=(n.y+t.y)/2;do e.y>r!=e.next.y>r&&e.next.y!==e.y&&s<(e.next.x-e.x)*(r-e.y)/(e.next.y-e.y)+e.x&&(i=!i),e=e.next;while(e!==n);return i}function Xl(n,t){let e=new Io(n.i,n.x,n.y),i=new Io(t.i,t.x,t.y),s=n.next,r=t.prev;return n.next=t,t.prev=n,e.next=s,s.prev=e,i.next=e,e.prev=i,r.next=i,i.prev=r,i}function ml(n,t,e,i){let s=new Io(n,t,e);return i?(s.next=i.next,s.prev=i,i.next.prev=s,i.next=s):(s.prev=s,s.next=s),s}function ds(n){n.next.prev=n.prev,n.prev.next=n.next,n.prevZ&&(n.prevZ.nextZ=n.nextZ),n.nextZ&&(n.nextZ.prevZ=n.prevZ)}function Io(n,t,e){this.i=n,this.x=t,this.y=e,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function _m(n,t,e,i){let s=0;for(let r=t,a=e-i;r<e;r+=i)s+=(n[a]-n[r])*(n[r+1]+n[a+1]),a=r;return s}var ns=class n{static area(t){let e=t.length,i=0;for(let s=e-1,r=0;r<e;s=r++)i+=t[s].x*t[r].y-t[r].x*t[s].y;return i*.5}static isClockWise(t){return n.area(t)<0}static triangulateShape(t,e){let i=[],s=[],r=[];Al(t),xl(i,t);let a=t.length;e.forEach(Al);for(let c=0;c<e.length;c++)s.push(a),a+=e[c].length,xl(i,e[c]);let o=am.triangulate(i,s);for(let c=0;c<o.length;c+=3)r.push(o.slice(c,c+3));return r}};function Al(n){let t=n.length;t>2&&n[t-1].equals(n[0])&&n.pop()}function xl(n,t){for(let e=0;e<t.length;e++)n.push(t[e].x),n.push(t[e].y)}var gr=class n extends ze{constructor(t=new ls([new ct(.5,.5),new ct(-.5,.5),new ct(-.5,-.5),new ct(.5,-.5)]),e={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:t,options:e},t=Array.isArray(t)?t:[t];let i=this,s=[],r=[];for(let o=0,c=t.length;o<c;o++){let l=t[o];a(l)}this.setAttribute("position",new de(s,3)),this.setAttribute("uv",new de(r,2)),this.computeVertexNormals();function a(o){let c=[],l=e.curveSegments!==void 0?e.curveSegments:12,h=e.steps!==void 0?e.steps:1,u=e.depth!==void 0?e.depth:1,d=e.bevelEnabled!==void 0?e.bevelEnabled:!0,f=e.bevelThickness!==void 0?e.bevelThickness:.2,m=e.bevelSize!==void 0?e.bevelSize:f-.1,A=e.bevelOffset!==void 0?e.bevelOffset:0,g=e.bevelSegments!==void 0?e.bevelSegments:3,p=e.extrudePath,b=e.UVGenerator!==void 0?e.UVGenerator:Im,I,v=!1,D,w,R,q;p&&(I=p.getSpacedPoints(h),v=!0,d=!1,D=p.computeFrenetFrames(h,!1),w=new L,R=new L,q=new L),d||(g=0,f=0,m=0,A=0);let M=o.extractPoints(l),y=M.shape,T=M.holes;if(!ns.isClockWise(y)){y=y.reverse();for(let j=0,nt=T.length;j<nt;j++){let E=T[j];ns.isClockWise(E)&&(T[j]=E.reverse())}}let F=ns.triangulateShape(y,T),z=y;for(let j=0,nt=T.length;j<nt;j++){let E=T[j];y=y.concat(E)}function K(j,nt,E){return nt||console.error("THREE.ExtrudeGeometry: vec does not exist"),j.clone().addScaledVector(nt,E)}let k=y.length,et=F.length;function G(j,nt,E){let wt,$,xt,at=j.x-nt.x,qt=j.y-nt.y,mt=E.x-j.x,S=E.y-j.y,C=at*at+qt*qt,N=at*S-qt*mt;if(Math.abs(N)>Number.EPSILON){let X=Math.sqrt(C),Q=Math.sqrt(mt*mt+S*S),Y=nt.x-qt/X,Mt=nt.y+at/X,ht=E.x-S/Q,At=E.y+mt/Q,Wt=((ht-Y)*S-(At-Mt)*mt)/(at*S-qt*mt);wt=Y+at*Wt-j.x,$=Mt+qt*Wt-j.y;let tt=wt*wt+$*$;if(tt<=2)return new ct(wt,$);xt=Math.sqrt(tt/2)}else{let X=!1;at>Number.EPSILON?mt>Number.EPSILON&&(X=!0):at<-Number.EPSILON?mt<-Number.EPSILON&&(X=!0):Math.sign(qt)===Math.sign(S)&&(X=!0),X?(wt=-qt,$=at,xt=Math.sqrt(C)):(wt=at,$=qt,xt=Math.sqrt(C/2))}return new ct(wt/xt,$/xt)}let ot=[];for(let j=0,nt=z.length,E=nt-1,wt=j+1;j<nt;j++,E++,wt++)E===nt&&(E=0),wt===nt&&(wt=0),ot[j]=G(z[j],z[E],z[wt]);let gt=[],yt,Ft=ot.concat();for(let j=0,nt=T.length;j<nt;j++){let E=T[j];yt=[];for(let wt=0,$=E.length,xt=$-1,at=wt+1;wt<$;wt++,xt++,at++)xt===$&&(xt=0),at===$&&(at=0),yt[wt]=G(E[wt],E[xt],E[at]);gt.push(yt),Ft=Ft.concat(yt)}for(let j=0;j<g;j++){let nt=j/g,E=f*Math.cos(nt*Math.PI/2),wt=m*Math.sin(nt*Math.PI/2)+A;for(let $=0,xt=z.length;$<xt;$++){let at=K(z[$],ot[$],wt);rt(at.x,at.y,-E)}for(let $=0,xt=T.length;$<xt;$++){let at=T[$];yt=gt[$];for(let qt=0,mt=at.length;qt<mt;qt++){let S=K(at[qt],yt[qt],wt);rt(S.x,S.y,-E)}}}let Qt=m+A;for(let j=0;j<k;j++){let nt=d?K(y[j],Ft[j],Qt):y[j];v?(R.copy(D.normals[0]).multiplyScalar(nt.x),w.copy(D.binormals[0]).multiplyScalar(nt.y),q.copy(I[0]).add(R).add(w),rt(q.x,q.y,q.z)):rt(nt.x,nt.y,0)}for(let j=1;j<=h;j++)for(let nt=0;nt<k;nt++){let E=d?K(y[nt],Ft[nt],Qt):y[nt];v?(R.copy(D.normals[j]).multiplyScalar(E.x),w.copy(D.binormals[j]).multiplyScalar(E.y),q.copy(I[j]).add(R).add(w),rt(q.x,q.y,q.z)):rt(E.x,E.y,u/h*j)}for(let j=g-1;j>=0;j--){let nt=j/g,E=f*Math.cos(nt*Math.PI/2),wt=m*Math.sin(nt*Math.PI/2)+A;for(let $=0,xt=z.length;$<xt;$++){let at=K(z[$],ot[$],wt);rt(at.x,at.y,u+E)}for(let $=0,xt=T.length;$<xt;$++){let at=T[$];yt=gt[$];for(let qt=0,mt=at.length;qt<mt;qt++){let S=K(at[qt],yt[qt],wt);v?rt(S.x,S.y+I[h-1].y,I[h-1].x+E):rt(S.x,S.y,u+E)}}}Z(),it();function Z(){let j=s.length/3;if(d){let nt=0,E=k*nt;for(let wt=0;wt<et;wt++){let $=F[wt];Rt($[2]+E,$[1]+E,$[0]+E)}nt=h+g*2,E=k*nt;for(let wt=0;wt<et;wt++){let $=F[wt];Rt($[0]+E,$[1]+E,$[2]+E)}}else{for(let nt=0;nt<et;nt++){let E=F[nt];Rt(E[2],E[1],E[0])}for(let nt=0;nt<et;nt++){let E=F[nt];Rt(E[0]+k*h,E[1]+k*h,E[2]+k*h)}}i.addGroup(j,s.length/3-j,0)}function it(){let j=s.length/3,nt=0;_t(z,nt),nt+=z.length;for(let E=0,wt=T.length;E<wt;E++){let $=T[E];_t($,nt),nt+=$.length}i.addGroup(j,s.length/3-j,1)}function _t(j,nt){let E=j.length;for(;--E>=0;){let wt=E,$=E-1;$<0&&($=j.length-1);for(let xt=0,at=h+g*2;xt<at;xt++){let qt=k*xt,mt=k*(xt+1),S=nt+wt+qt,C=nt+$+qt,N=nt+$+mt,X=nt+wt+mt;Dt(S,C,N,X)}}}function rt(j,nt,E){c.push(j),c.push(nt),c.push(E)}function Rt(j,nt,E){Lt(j),Lt(nt),Lt(E);let wt=s.length/3,$=b.generateTopUV(i,s,wt-3,wt-2,wt-1);Zt($[0]),Zt($[1]),Zt($[2])}function Dt(j,nt,E,wt){Lt(j),Lt(nt),Lt(wt),Lt(nt),Lt(E),Lt(wt);let $=s.length/3,xt=b.generateSideWallUV(i,s,$-6,$-3,$-2,$-1);Zt(xt[0]),Zt(xt[1]),Zt(xt[3]),Zt(xt[1]),Zt(xt[2]),Zt(xt[3])}function Lt(j){s.push(c[j*3+0]),s.push(c[j*3+1]),s.push(c[j*3+2])}function Zt(j){r.push(j.x),r.push(j.y)}}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON(),e=this.parameters.shapes,i=this.parameters.options;return Mm(e,i,t)}static fromJSON(t,e){let i=[];for(let r=0,a=t.shapes.length;r<a;r++){let o=e[t.shapes[r]];i.push(o)}let s=t.options.extrudePath;return s!==void 0&&(t.options.extrudePath=new Co[s.type]().fromJSON(s)),new n(i,t.options)}},Im={generateTopUV:function(n,t,e,i,s){let r=t[e*3],a=t[e*3+1],o=t[i*3],c=t[i*3+1],l=t[s*3],h=t[s*3+1];return[new ct(r,a),new ct(o,c),new ct(l,h)]},generateSideWallUV:function(n,t,e,i,s,r){let a=t[e*3],o=t[e*3+1],c=t[e*3+2],l=t[i*3],h=t[i*3+1],u=t[i*3+2],d=t[s*3],f=t[s*3+1],m=t[s*3+2],A=t[r*3],g=t[r*3+1],p=t[r*3+2];return Math.abs(o-h)<Math.abs(a-l)?[new ct(a,1-c),new ct(l,1-u),new ct(d,1-m),new ct(A,1-p)]:[new ct(o,1-c),new ct(h,1-u),new ct(f,1-m),new ct(g,1-p)]}};function Mm(n,t,e){if(e.shapes=[],Array.isArray(n))for(let i=0,s=n.length;i<s;i++){let r=n[i];e.shapes.push(r.uuid)}else e.shapes.push(n.uuid);return e.options=Object.assign({},t),t.extrudePath!==void 0&&(e.options.extrudePath=t.extrudePath.toJSON()),e}var mr=class n extends ze{constructor(t=1,e=32,i=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new L,d=new L,f=[],m=[],A=[],g=[];for(let p=0;p<=i;p++){let b=[],I=p/i,v=0;p===0&&a===0?v=.5/e:p===i&&c===Math.PI&&(v=-.5/e);for(let D=0;D<=e;D++){let w=D/e;u.x=-t*Math.cos(s+w*r)*Math.sin(a+I*o),u.y=t*Math.cos(a+I*o),u.z=t*Math.sin(s+w*r)*Math.sin(a+I*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),g.push(w+v,1-I),b.push(l++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){let I=h[p][b+1],v=h[p][b],D=h[p+1][b],w=h[p+1][b+1];(p!==0||a>0)&&f.push(I,v,w),(p!==i-1||c<Math.PI)&&f.push(v,D,w)}this.setIndex(f),this.setAttribute("position",new de(m,3)),this.setAttribute("normal",new de(A,3)),this.setAttribute("uv",new de(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var si=class n extends ze{constructor(t=1,e=.4,i=12,s=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:s,arc:r},i=Math.floor(i),s=Math.floor(s);let a=[],o=[],c=[],l=[],h=new L,u=new L,d=new L;for(let f=0;f<=i;f++)for(let m=0;m<=s;m++){let A=m/s*r,g=f/i*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(A),u.y=(t+e*Math.cos(g))*Math.sin(A),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/s),l.push(f/i)}for(let f=1;f<=i;f++)for(let m=1;m<=s;m++){let A=(s+1)*f+m-1,g=(s+1)*(f-1)+m-1,p=(s+1)*(f-1)+m,b=(s+1)*f+m;a.push(A,g,b),a.push(g,p,b)}this.setIndex(a),this.setAttribute("position",new de(o,3)),this.setAttribute("normal",new de(c,3)),this.setAttribute("uv",new de(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var Ar=class extends ni{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Yt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Ll,this.normalScale=new ct(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new an,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Hs(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Sm(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Fi=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Mo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Cc,endingEnd:Cc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case vc:r=t,o=2*e-i;break;case yc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case vc:a=t,c=2*i-e;break;case yc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let l=(i-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,m=(i-e)/(s-e),A=m*m,g=A*m,p=-d*g+2*d*A-d*m,b=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*m+1,I=(-1-f)*g+(1.5+f)*A+.5*m,v=f*g-f*A;for(let D=0;D!==o;++D)r[D]=p*a[h+D]+b*a[l+D]+I*a[c+D]+v*a[u+D];return r}},So=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},bo=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},tn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Hs(e,this.TimeBufferType),this.values=Hs(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Hs(t.times,Array),values:Hs(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new bo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new So(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Mo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ks:e=this.InterpolantFactoryMethodDiscrete;break;case Za:e=this.InterpolantFactoryMethodLinear;break;case Rr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ks;case this.InterpolantFactoryMethodLinear:return Za;case this.InterpolantFactoryMethodSmooth:return Rr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&Sm(s))for(let o=0,c=s.length;o!==c;++o){let l=s[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Rr,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(s)c=!0;else{let u=o*i,d=u-i,f=u+i;for(let m=0;m!==i;++m){let A=e[u+m];if(A!==e[d+m]||A!==e[f+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,l=0;l!==i;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};tn.prototype.TimeBufferType=Float32Array;tn.prototype.ValueBufferType=Float32Array;tn.prototype.DefaultInterpolation=Za;var ri=class extends tn{constructor(t,e,i){super(t,e,i)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ks;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var Eo=class extends tn{};Eo.prototype.ValueTypeName="color";var wo=class extends tn{};wo.prototype.ValueTypeName="number";var To=class extends Fi{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),l=t*o;for(let h=l+o;l!==h;l+=4)Nn.slerpFlat(r,0,a,l-o,a,l,c);return r}},xr=class extends tn{InterpolantFactoryMethodLinear(t){return new To(this.times,this.values,this.getValueSize(),t)}};xr.prototype.ValueTypeName="quaternion";xr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends tn{constructor(t,e,i){super(t,e,i)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ks;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var Ro=class extends tn{};Ro.prototype.ValueTypeName="vector";var Po=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let f=l[u],m=l[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return m}return null}}},bm=new Po,qo=class{constructor(t){this.manager=t!==void 0?t:bm,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};qo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Cr=class extends Ee{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},vr=class extends Cr{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ca=new ge,Cl=new L,vl=new L,Vo=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ct(512,512),this.map=null,this.mapPass=null,this.matrix=new ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new rs,this._frameExtents=new ct(1,1),this._viewportCount=1,this._viewports=[new pe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Cl.setFromMatrixPosition(t.matrixWorld),e.position.copy(Cl),vl.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(vl),e.updateMatrixWorld(),ca.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ca),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ca)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Lo=class extends Vo{constructor(){super(new Di(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},fs=class extends Cr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ee.DEFAULT_UP),this.updateMatrix(),this.target=new Ee,this.shadow=new Lo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Wo="\\[\\]\\.:\\/",Em=new RegExp("["+Wo+"]","g"),Xo="[^"+Wo+"]",wm="[^"+Wo.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",Xo),Rm=/(WCOD+)?/.source.replace("WCOD",wm),Pm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xo),qm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xo),Vm=new RegExp("^"+Tm+Rm+Pm+qm+"$"),Lm=["material","materials","bones","map"],Uo=class{constructor(t,e,i){let s=i||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},le=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Em,"")}static parseTrackName(t){let e=Vm.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Lm.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let l=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[s];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Uo;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var tA=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Do}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Do);var Yo=320,kt=(n,t={})=>new Ar({color:n,roughness:.32,metalness:.02,...t}),Yl=new mr(1,36,24),me=(n,t,e,i,s,r,a)=>{let o=new ie(Yl,a);return o.position.set(n,t,e),o.scale.set(i,s,r),o},In=(n,t,e,i,s=0,r=0,a=0,o=36)=>{let c=new ie(new cs(n,t,e,o),i);return c.position.set(s,r,a),c};function Ge(n,t,e,i,s=0){let r=i*1.35,a=new xe;a.position.set(n,t,e),a.rotation.x=s;let o=new Fn({color:"#3a2030"}),c=new Fn({color:"#fff"}),l=new Fn({color:"#ff8aa8",transparent:!0,opacity:.7});for(let u of[-1,1])a.add(me(u*r*.32,0,0,r*.1,r*.14,r*.05,o)),a.add(me(u*r*.32-r*.03,r*.05,r*.05,r*.035,r*.04,r*.02,c)),a.add(me(u*r*.58,-r*.14,0,r*.15,r*.09,r*.03,l));let h=new ie(new si(r*.14,r*.028,8,16,Math.PI),o);return h.position.set(0,-r*.06,0),h.rotation.z=Math.PI,a.add(h),a}function Dm(){let n=new ls;return n.moveTo(0,-.85),n.bezierCurveTo(-1.3,.1,-.9,.95,0,.45),n.bezierCurveTo(.9,.95,1.3,.1,0,-.85),n}var Nm=[()=>{let n=new xe,t=new ie(new si(.62,.36,24,48),kt("#e8b070",{roughness:.6}));n.add(t);let e=new ie(new si(.62,.38,24,48,Math.PI*2),kt("#ff7ab0",{roughness:.25}));e.scale.set(1,1,.7),e.position.z=.12,n.add(e);let i=["#fff","#6ad0ff","#ffe84a","#7ae88a","#c89aff"];for(let s=0;s<16;s++){let r=s*2.4,a=.62+Math.cos(s*1.7)*.2,o=new ie(new pr(.025,.1,4,6),kt(i[s%5]));o.position.set(Math.cos(r)*a,Math.sin(r)*a,.42),o.rotation.z=r*3,n.add(o)}return n.add(Ge(0,-.62,.52,.5)),n.rotation.x=-.35,n},()=>{let n=new xe;n.add(In(.78,.55,.8,kt("#ff9ac8",{roughness:.7}),0,-.55));for(let t=0;t<8;t++){let e=In(.04,.04,.78,kt("#fff"),0,-.55),i=t/8*Math.PI*2;e.position.set(Math.sin(i)*.67,-.55,Math.cos(i)*.67),e.rotation.z=0,n.add(e)}return n.add(me(0,.05,0,.88,.5,.88,kt("#fff0f4"))),n.add(me(0,.4,0,.64,.4,.64,kt("#ffe0ec"))),n.add(me(0,.72,0,.38,.3,.38,kt("#fff0f4"))),n.add(me(0,1,0,.17,.17,.17,kt("#e8283a"))),n.add(Ge(0,-.42,.7,.55)),n.position.y=-.1,n},()=>{let n=new xe;return n.add(me(0,.38,0,1,.42,1,kt("#ffa0c8"))),n.add(me(0,-.38,0,1,.42,1,kt("#ffa0c8"))),n.add(In(.9,.9,.3,kt("#fff6e0",{roughness:.8}))),n.add(Ge(0,.35,1,.6)),n.rotation.x=.15,n},()=>{let n=new xe;n.add(In(1,1,.36,kt("#d8963a",{roughness:.8}),0,0,0,48));let t=me(0,.15,0,1,.2,1,kt("#e0a048",{roughness:.8}));n.add(t);for(let[e,i]of[[-.5,-.3],[.5,-.4],[.3,.6],[-.7,.3],[.7,.2],[0,-.7]])n.add(me(e,.3,i,.15,.07,.15,kt("#4a2a18")));return n.add(Ge(0,.35,.3,.55)),n.rotation.x=1,n.position.y=-.1,n},()=>{let n=new xe,t=new ie(new ke(1.7,.5,1.3),kt("#ffe2a8",{roughness:.7}));t.position.y=-.55,n.add(t);let e=new ie(new ke(1.74,.2,1.34),kt("#ff9ac0"));e.position.y=-.2,n.add(e);let i=new ie(new ke(1.7,.45,1.3),kt("#ffe2a8",{roughness:.7}));i.position.y=.12,n.add(i);let s=new ie(new ke(1.76,.22,1.36),kt("#fff6fa"));return s.position.y=.45,n.add(s),n.add(me(.2,.82,0,.3,.3,.3,kt("#e8283a"))),n.add(Ge(0,-.2,.7,.8)),n.position.y=-.05,n},()=>{let n=new xe;n.add(me(0,0,0,.78,.6,.6,kt("#ff5a8a")));for(let t of[-1,1]){let e=new ie(new Ni(.55,.7,16),kt("#ffd0e0"));e.rotation.z=-t*Math.PI/2,e.position.x=t*1.05,n.add(e);let i=new ie(new Ni(.5,.35,16),kt("#ff5a8a"));i.rotation.z=-t*Math.PI/2,i.position.x=t*1.42,n.add(i)}return n.add(Ge(0,0,.55,.55)),n.scale.setScalar(.68),n},()=>{let n=new xe;n.add(In(.05,.05,1.4,kt("#f0e8d8"),0,-.9,0,10));let t=In(.82,.82,.3,kt("#ff6a8a"),0,.3,0,48);t.rotation.x=Math.PI/2,n.add(t);for(let e=0;e<4;e++){let i=new ie(new si(.2+e*.17,.045,8,36),kt(e%2?"#fff":"#ffe84a"));i.position.set(0,.3,.16),n.add(i)}return n.add(Ge(0,.2,.2,.5)),n.position.y=.1,n},()=>{let n=new xe,t=new ie(new Ni(.62,1.4,24),kt("#e8b070",{roughness:.8}));return t.rotation.z=Math.PI,t.position.y=-.85,n.add(t),n.add(me(0,0,0,.7,.62,.7,kt("#ffd0e0"))),n.add(me(0,.5,0,.55,.5,.55,kt("#fff0b8"))),n.add(me(0,.95,0,.1,.1,.1,kt("#e8283a"))),n.add(Ge(0,.05,.62,.55)),n.scale.setScalar(.85),n.position.y=.15,n},()=>{let n=new xe,t=new ie(new ke(1.2,1.7,.4),kt("#7a4428",{roughness:.5}));n.add(t);for(let[e,i]of[[-.3,.42],[.3,.42],[-.3,-.4],[.3,-.4]]){let s=new ie(new ke(.46,.7,.1),kt("#8a5230"));s.position.set(e,i,.22),n.add(s)}return n.add(Ge(0,0,.3,.5)),n.rotation.z=-.12,n},()=>{let n=new xe,t=me(0,-.05,0,.82,.92,.82,kt("#ff3a4a"));t.geometry=Yl,n.add(t);for(let e=0;e<10;e++){let i=e*2.1;n.add(me(Math.sin(i)*.7,Math.cos(e*1.3)*.5-.1,Math.cos(i)*.7,.035,.05,.02,kt("#ffe88a")))}for(let e=0;e<5;e++){let i=me(Math.cos(e/5*6.28)*.35,.88,Math.sin(e/5*6.28)*.35,.28,.07,.14,kt("#3ac860"));i.rotation.y=-e/5*6.28,n.add(i)}return n.add(Ge(0,-.1,.8,.55)),n},()=>{let n=new xe,t=In(.62,.9,.9,kt("#f0a030"),0,-.2);return n.add(t),n.add(In(.64,.62,.12,kt("#7a3a18"),0,.3)),n.add(me(0,.4,0,.64,.18,.64,kt("#8a4a20"))),n.add(me(0,.78,0,.14,.14,.14,kt("#e8283a"))),n.add(In(.9,.9,.1,kt("#fff6e0"),0,-.68)),n.add(Ge(0,-.2,.74,.55)),n.position.y=.05,n},()=>{let n=new xe,t=new gr(Dm(),{depth:.5,bevelEnabled:!0,bevelThickness:.22,bevelSize:.2,bevelSegments:8,curveSegments:32}),e=new ie(t,kt("#ff4a7a"));return e.position.z=-.25,n.add(e),n.add(Ge(0,.1,.52,.6)),n.scale.setScalar(.85),n.position.y=.05,n}],Sr=null;function Fm(){if(Sr)return Sr;let n=document.createElement("canvas");n.width=n.height=Yo;let t=new cr({canvas:n,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(Yo,Yo,!1);let e=new lr;e.add(new vr(16774392,15247560,1.6));let i=new fs(16777215,2.4);i.position.set(-3,5,6),e.add(i);let s=new fs(16761056,1);s.position.set(4,1,-3),e.add(s);let r=new Di(-1.45,1.45,1.45,-1.45,.1,30);return r.position.set(0,1.6,7),r.lookAt(0,0,0),Sr={cv:n,r:t,scene:e,cam:r},Sr}function Zl(n,t){let{cv:e,r:i,scene:s,cam:r}=Fm(),a=Nm[n]();s.add(a),i.render(s,r),s.remove(a);let o=document.createElement("canvas");return o.width=o.height=t,o.getContext("2d").drawImage(e,0,0,t,t),o}var Kl=!1,jt=Math.PI*2,ki="rgba(120,52,78,0.9)",On=160,x=54;function jl(n){let t=n;return()=>(t=t*16807%2147483647,t/2147483647)}function ee(n,t,e=3.2){n.fillStyle=t,n.fill(),n.lineWidth=e,n.strokeStyle=ki,n.lineJoin="round",n.stroke()}function he(n,t,e,i,s,r,a){let o=n.createLinearGradient(t,e,i,s);return o.addColorStop(0,r),o.addColorStop(1,a),o}function We(n,t,e,i,s,r=-.6,a=.6){n.save(),n.fillStyle=`rgba(255,255,255,${a})`,n.beginPath(),n.ellipse(t,e,i,s,r,0,jt),n.fill(),n.restore()}function Bn(n,t,e,i,s,r=0){n.beginPath(),n.ellipse(t,e,i,s,r,0,jt)}function en(n,t,e,i,s="smile"){n.save(),n.fillStyle="rgba(255,120,150,0.55)",Bn(n,t-i*.5,e+i*.2,i*.15,i*.09),n.fill(),Bn(n,t+i*.5,e+i*.2,i*.15,i*.09),n.fill(),n.fillStyle="#3a2030";for(let r of[-1,1])Bn(n,t+r*i*.3,e,i*.1,i*.13),n.fill(),n.fillStyle="#fff",n.beginPath(),n.arc(t+r*i*.3-i*.03,e-i*.05,i*.04,0,jt),n.fill(),n.fillStyle="#3a2030";n.strokeStyle="#3a2030",n.lineWidth=Math.max(2,i*.06),n.lineCap="round",n.beginPath(),s==="o"?n.arc(t,e+i*.3,i*.08,0,jt):n.arc(t,e+i*.2,i*.17,.2,Math.PI-.2),n.stroke(),n.restore()}function Ql(n,t,e,i,s="#fff"){n.fillStyle=s,n.beginPath();for(let r=0;r<8;r++){let a=r*jt/8,o=r%2?i*.3:i;n.lineTo(t+Math.cos(a)*o,e+Math.sin(a)*o)}n.closePath(),n.fill()}var Jl=[n=>{n.beginPath(),n.arc(0,0,x,0,jt),ee(n,he(n,0,-x,0,x,"#f6c27c","#e0a050")),n.beginPath();for(let i=0;i<=64;i++){let s=i/64*jt,r=x*.86+Math.sin(s*9)*x*.055;n[i?"lineTo":"moveTo"](Math.cos(s)*r,Math.sin(s)*r)}n.closePath(),ee(n,he(n,0,-x,0,x,"#ffa9cc","#ff7fb0"),2.6);let t=jl(11),e=["#fff","#ffe04a","#7ae0ff","#8affb0","#c89aff"];for(let i=0;i<16;i++){let s=t()*jt,r=x*(.4+t()*.4);n.save(),n.translate(Math.cos(s)*r,Math.sin(s)*r),n.rotate(t()*3),n.strokeStyle=e[i%5],n.lineWidth=4.5,n.lineCap="round",n.beginPath(),n.moveTo(-4,0),n.lineTo(4,0),n.stroke(),n.restore()}n.save(),n.globalCompositeOperation="destination-out",n.beginPath(),n.arc(0,0,x*.27,0,jt),n.fill(),n.restore(),n.beginPath(),n.arc(0,0,x*.27,0,jt),n.lineWidth=3,n.strokeStyle=ki,n.stroke(),We(n,-x*.42,-x*.5,x*.22,x*.09,-.7)},n=>{n.beginPath(),n.moveTo(-x*.66,-x*.02),n.lineTo(x*.66,-x*.02),n.lineTo(x*.46,x*.92),n.quadraticCurveTo(0,x*1,-x*.46,x*.92),n.closePath(),ee(n,he(n,0,0,0,x,"#9fe9d2","#5fcaae")),n.strokeStyle="rgba(255,255,255,.55)",n.lineWidth=3;for(let t=-2;t<=2;t++)n.beginPath(),n.moveTo(t*x*.24,x*.1),n.lineTo(t*x*.17,x*.88),n.stroke();for(let[t,e,i]of[[-x*.04,.8,.36],[-x*.38,.62,.32],[-x*.66,.4,.28]])Bn(n,0,t,x*e,x*i),ee(n,he(n,0,t-x*i,0,t+x*i,"#ffc0d8","#ff8fbc"));n.fillStyle="#e8304e",n.beginPath(),n.arc(x*.02,-x*.98,x*.17,0,jt),ee(n,"#ff4c68",2.6),n.strokeStyle="#3a8a3a",n.lineWidth=3,n.beginPath(),n.moveTo(x*.02,-x*1.12),n.quadraticCurveTo(x*.12,-x*1.3,x*.28,-x*1.28),n.stroke(),We(n,-x*.06,-x*1.02,x*.06,x*.04,-.5,.8),en(n,0,-x*.04,x*.62),We(n,-x*.4,-x*.4,x*.14,x*.06,-.7)},n=>{let t=(e,i)=>{n.beginPath(),n.ellipse(0,e,x*.92,x*.42,0,i?Math.PI:0,i?0:Math.PI),n.closePath(),ee(n,he(n,0,e-x*.4,0,e+x*.4,"#a8f0d8","#6fd6b4"))};t(x*.28,!1),n.beginPath(),n.roundRect(-x*.86,-x*.1,x*1.72,x*.34,x*.17),ee(n,he(n,0,-x*.1,0,x*.24,"#fff","#ffd6e6")),t(-x*.12,!0),en(n,0,-x*.3,x*.62),We(n,-x*.45,-x*.55,x*.2,x*.07,-.4)},n=>{n.beginPath();for(let t=0;t<=56;t++){let e=t/56*jt,i=x*.95+Math.sin(e*7)*x*.03;n[t?"lineTo":"moveTo"](Math.cos(e)*i,Math.sin(e)*i)}n.closePath(),ee(n,he(n,-x,-x,x,x,"#f2bd78","#d9964e"));for(let[t,e,i]of[[-.55,-.45,1],[.5,-.5,.9],[.62,.15,1],[-.62,.1,.85],[-.25,.65,.9],[.3,.68,1],[.05,-.72,.8]])n.save(),n.translate(x*t,x*e),n.rotate(t*3),n.beginPath(),n.roundRect(-x*.1*i,-x*.08*i,x*.22*i,x*.17*i,4),n.fillStyle="#6a3a22",n.fill(),n.restore();en(n,0,x*.05,x*.78),We(n,-x*.4,-x*.55,x*.2,x*.08,-.6,.4)},n=>{n.beginPath(),n.roundRect(-x*.8,-x*.3,x*1.5,x*1.05,8),ee(n,he(n,0,-x*.3,0,x*.75,"#ffe2b0","#f7c680")),n.beginPath(),n.rect(-x*.8,x*.12,x*1.5,x*.16),n.fillStyle="#fff",n.fill(),n.lineWidth=2,n.strokeStyle=ki,n.stroke(),n.beginPath(),n.moveTo(-x*.8,-x*.3),n.lineTo(-x*.4,-x*.62),n.lineTo(x*1.05,-x*.62),n.lineTo(x*.7,-x*.3),n.closePath(),ee(n,"#ffc4dc"),n.beginPath(),n.moveTo(x*.7,-x*.3),n.lineTo(x*1.05,-x*.62),n.lineTo(x*1.05,x*.4),n.lineTo(x*.7,x*.75),n.closePath(),ee(n,"#e8b070"),n.fillStyle="#ff4c68",n.beginPath(),n.moveTo(.1*x,-x*.62),n.bezierCurveTo(-x*.3,-x*.78,-x*.35,-x*1.2,x*.1,-x*1.05),n.bezierCurveTo(x*.5,-x*1.2,x*.45,-x*.78,x*.1,-x*.62),ee(n,"#ff4c68",2.6),n.fillStyle="#ffe97a";for(let[t,e]of[[0,-.95],[.18,-.85],[.05,-.8],[.28,-1]])n.beginPath(),n.arc(x*t,x*e,1.8,0,jt),n.fill();n.fillStyle="#4ab04a",n.beginPath(),n.moveTo(x*.1,-x*1),n.lineTo(x*-.05,-x*1.18),n.lineTo(x*.12,-x*1.1),n.lineTo(x*.26,-x*1.2),n.closePath(),n.fill(),en(n,-x*.05,x*.34,x*.55),We(n,-x*.55,-x*.1,x*.1,x*.05,-.6,.5)},n=>{n.fillStyle="#ff9ec7";for(let t of[-1,1])n.beginPath(),n.moveTo(t*x*.5,0),n.lineTo(t*x*1,-x*.5),n.lineTo(t*x*.9,0),n.lineTo(t*x*1,x*.5),n.closePath(),ee(n,he(n,t*x*.5,0,t*x,0,"#ffb6d4","#ff7fb2"),2.8);Bn(n,0,0,x*.62,x*.55),ee(n,"#ffe3f0"),n.save(),Bn(n,0,0,x*.62,x*.55),n.clip(),n.strokeStyle="#ff6fa8",n.lineWidth=9;for(let t=-4;t<5;t++)n.beginPath(),n.moveTo(t*17-30,-x),n.lineTo(t*17+30,x),n.stroke();n.restore(),Bn(n,0,0,x*.62,x*.55),n.lineWidth=3.2,n.strokeStyle=ki,n.stroke(),en(n,0,x*.02,x*.6),We(n,-x*.3,-x*.35,x*.16,x*.07,-.6,.7)},n=>{n.beginPath(),n.roundRect(-x*.06,x*.35,x*.12,x*.68,4),ee(n,"#fff6e8",2.6),n.beginPath(),n.arc(0,-x*.22,x*.74,0,jt),ee(n,"#fff0b0"),n.save(),n.beginPath(),n.arc(0,-x*.22,x*.74,0,jt),n.clip(),n.strokeStyle="#ff6fa5",n.lineWidth=x*.17,n.lineCap="round",n.beginPath();for(let t=0;t<=90;t++){let e=t*.2,i=t/90*x*.72;n[t?"lineTo":"moveTo"](Math.cos(e)*i,-x*.22+Math.sin(e)*i)}n.stroke(),n.restore(),n.beginPath(),n.arc(0,-x*.22,x*.74,0,jt),n.lineWidth=3.2,n.strokeStyle=ki,n.stroke(),n.beginPath(),n.arc(0,-x*.22,x*.28,0,jt),n.fillStyle="#fff6f9",n.fill(),en(n,0,-x*.22,x*.34),We(n,-x*.4,-x*.65,x*.2,x*.08,-.7,.7)},n=>{n.beginPath(),n.moveTo(-x*.46,x*.02),n.lineTo(x*.46,x*.02),n.lineTo(0,x*1.05),n.closePath(),ee(n,he(n,0,0,0,x,"#f2c27a","#d89a50")),n.save(),n.clip(),n.strokeStyle="rgba(150,90,40,.5)",n.lineWidth=2.4;for(let t=-4;t<5;t++)n.beginPath(),n.moveTo(t*14-30,0),n.lineTo(t*14+30,x*1.1),n.moveTo(t*14+30,0),n.lineTo(t*14-30,x*1.1),n.stroke();n.restore(),n.beginPath(),n.moveTo(-x*.46,x*.02),n.lineTo(x*.46,x*.02),n.lineTo(0,x*1.05),n.closePath(),n.lineWidth=3.2,n.strokeStyle=ki,n.stroke(),n.beginPath(),n.arc(0,-x*.52,x*.42,0,jt),ee(n,he(n,0,-x*.9,0,-x*.1,"#b6f4de","#7fdcc0")),n.beginPath(),n.arc(0,-x*.06,x*.58,Math.PI*.95,Math.PI*.05,!0),n.lineTo(x*.52,x*.12),n.quadraticCurveTo(x*.4,x*.28,x*.3,x*.14),n.quadraticCurveTo(x*.15,x*.3,0,x*.12),n.quadraticCurveTo(-x*.18,x*.3,-x*.3,x*.12),n.quadraticCurveTo(-x*.42,x*.26,-x*.55,x*.1),n.closePath(),ee(n,he(n,0,-x*.6,0,x*.3,"#ffb4d2","#ff86b6")),n.beginPath(),n.arc(x*.04,-x*.98,x*.14,0,jt),ee(n,"#ff4c68",2.4),en(n,0,-x*.1,x*.62),We(n,-x*.35,-x*.62,x*.15,x*.06,-.6,.7)},n=>{n.save(),n.rotate(-.2),n.beginPath(),n.roundRect(-x*.62,-x*.92,x*1.24,x*1.84,9),ee(n,he(n,0,-x,0,x,"#a4623e","#7a4028")),n.strokeStyle="rgba(40,15,5,.5)",n.lineWidth=2.6;for(let t of[-.46,0])n.beginPath(),n.moveTo(-x*.62,x*t),n.lineTo(x*.62,x*t),n.stroke();n.beginPath(),n.moveTo(0,-x*.92),n.lineTo(0,x*.2),n.stroke(),n.fillStyle="rgba(255,255,255,.2)";for(let[t,e]of[[-.62,-.92],[0,-.92],[-.62,-.46],[0,-.46]])n.beginPath(),n.roundRect(x*t+4,x*e+4,x*.55,x*.12,3),n.fill();n.beginPath(),n.moveTo(-x*.66,x*.22);for(let t=0;t<=6;t++)n.lineTo(-x*.66+t*x*.22,x*.22+(t%2?x*.1:0));n.lineTo(x*.66,x*.96),n.lineTo(-x*.66,x*.96),n.closePath(),ee(n,he(n,0,x*.2,0,x,"#ffc0da","#ff8cb8")),n.fillStyle="#fff",n.font="900 20px Tajawal, system-ui",n.textAlign="center",n.fillText("\u2665",0,x*.78),en(n,0,-x*.2,x*.55),n.restore()},n=>{n.beginPath(),n.moveTo(0,x*1.02),n.bezierCurveTo(-x*1.1,x*.4,-x*.95,-x*.75,0,-x*.6),n.bezierCurveTo(x*.95,-x*.75,x*1.1,x*.4,0,x*1.02),n.closePath(),ee(n,he(n,-x,-x*.6,x,x,"#ff7a8a","#f0405a")),n.fillStyle="#ffe97a";for(let[t,e]of[[-.55,-.1],[.55,-.1],[-.35,.5],[.35,.5],[0,.85],[-.62,.3],[.62,.3],[0,-.38]])Bn(n,x*t,x*e,2.4,3.6),n.fill();n.beginPath();for(let t=0;t<10;t++){let e=-Math.PI/2+t*jt/10+.15,i=t%2?x*.22:x*.62;n.lineTo(Math.cos(e)*i,-x*.62+Math.sin(e)*i*.6)}n.closePath(),ee(n,"#58c05a",2.6),en(n,0,x*.2,x*.6),We(n,-x*.55,-x*.2,x*.12,x*.22,.4,.5)},n=>{n.beginPath(),n.moveTo(-x*.8,x*.95),n.lineTo(-x*.62,-x*.4),n.lineTo(x*.62,-x*.4),n.lineTo(x*.8,x*.95),n.closePath(),ee(n,he(n,0,-x*.4,0,x,"#ffe488","#f6c850")),n.beginPath(),n.moveTo(-x*.66,-x*.38),n.bezierCurveTo(-x*.7,-x*.78,x*.7,-x*.78,x*.66,-x*.38),n.lineTo(x*.6,-x*.2),n.quadraticCurveTo(x*.52,-x*.02,x*.42,-x*.24),n.quadraticCurveTo(x*.2,-x*.1,0,-x*.26),n.quadraticCurveTo(-x*.25,-x*.02,-x*.4,-x*.24),n.lineTo(-x*.6,-x*.2),n.closePath(),ee(n,he(n,0,-x*.8,0,-x*.2,"#c8742c","#9a5018"),2.8),n.beginPath(),n.arc(0,-x*.86,x*.15,0,jt),ee(n,"#ff4c68",2.4),en(n,0,x*.3,x*.62),We(n,-x*.4,-x*.55,x*.18,x*.06,-.3,.7)},n=>{let t=e=>{n.beginPath(),n.moveTo(0,x*.95*e),n.bezierCurveTo(-x*1.25*e,x*.2*e,-x*.95*e,-x*.95*e,0,-x*.4*e),n.bezierCurveTo(x*.95*e,-x*.95*e,x*1.25*e,x*.2*e,0,x*.95*e),n.closePath()};t(1),ee(n,he(n,0,-x,0,x,"#f4c080","#dc9a58")),t(.82),ee(n,he(n,0,-x,0,x,"#ffb6d2","#ff86b4"),2.4),n.save(),t(.82),n.clip(),n.strokeStyle="#fff",n.lineWidth=3.4,n.setLineDash([7,6]),t(.64),n.stroke(),n.restore(),n.fillStyle="#fff";for(let[e,i]of[[-.5,-.3],[.5,-.3]])Ql(n,x*e,x*i,5);en(n,0,x*.12,x*.58),We(n,-x*.5,-x*.45,x*.15,x*.07,-.7,.7)}];function $l(){let n=[],t=[];for(let e=0;e<Jl.length;e++){let i=document.createElement("canvas");i.width=i.height=On;let s=i.getContext("2d"),r=!1;if(!Kl)try{s.drawImage(Zl(e,On),0,0),r=!0}catch{Kl=!0}r||(s.translate(On/2,On/2-2),Jl[e](s));let a=document.createElement("canvas");a.width=a.height=On;let o=a.getContext("2d");o.shadowColor="rgba(110,50,80,.38)",o.shadowBlur=7,o.shadowOffsetY=5,o.drawImage(i,0,0),n.push(a);let c=document.createElement("canvas");c.width=c.height=On;let l=c.getContext("2d");l.drawImage(a,0,0),l.globalCompositeOperation="source-atop",l.fillStyle="rgba(96,60,110,.46)",l.fillRect(0,0,On,On),t.push(c)}return{bright:n,dim:t}}var th=.74;function Om(n,t,e,i,s,r){n.beginPath();for(let a=0;a<s;a++){let o=a/s*jt,c=(a+1)/s*jt,l=(o+c)/2;n.arc(t+Math.cos(l)*i,e+Math.sin(l)*i,r,o+Math.PI*.5+Math.PI*0-.001,c+Math.PI*1.5,!1)}n.closePath()}function eh(n,t,e,i,s){let r=Math.max(i.cy-i.r*.55,e*.2);n.fillStyle=he(n,0,0,0,r,"#fff4e6","#ffe0ec"),n.fillRect(0,0,t,r+40),n.fillStyle="rgba(255,255,255,.55)";for(let f=0,m=0;f<r+40;f+=30,m++)for(let A=m%2*20;A<t+20;A+=40)n.beginPath(),n.arc(A,f,5,0,jt),n.fill();n.fillStyle=he(n,0,r-30,0,r+30,"#c4f1de","#a2e2c8"),n.fillRect(0,r-8,t,48),n.fillStyle="rgba(255,255,255,.5)";for(let f=0;f<t;f+=36)n.fillRect(f,r-8,3,48);let a=r+30;n.fillStyle=he(n,0,a,0,e,"#f3cf9c","#d9a56a"),n.fillRect(0,a,t,e-a),n.strokeStyle="rgba(140,90,40,.22)",n.lineWidth=2;for(let f=a+38;f<e;f+=44)n.beginPath(),n.moveTo(0,f),n.lineTo(t,f),n.stroke();let o=jl(5);for(let f=0;f<40;f++){let m=o()*t,A=a+20+o()*(e-a-20);n.beginPath(),n.moveTo(m,A),n.lineTo(m+20+o()*40,A+(o()-.5)*4),n.stroke()}n.fillStyle="#fff4d8",n.fillRect(0,a-4,t,6),n.fillStyle="rgba(120,70,30,.35)",n.fillRect(0,a+2,t,4);let c=["#ff8fb8","#8fe3c8","#ffe08a","#b7a0ff"],l=Math.max(6,Math.round(t/56));n.strokeStyle="#c47a9a",n.lineWidth=2.5,n.beginPath(),n.moveTo(0,s.buntY),n.quadraticCurveTo(t/2,s.buntY+26,t,s.buntY),n.stroke();for(let f=0;f<l;f++){let m=(f+.5)/l,A=m*t,g=s.buntY+26*2*m*(1-m);n.beginPath(),n.moveTo(A-15,g),n.lineTo(A+15,g),n.lineTo(A,g+28),n.closePath(),ee(n,c[f%4],2)}let{cx:h,cy:u,r:d}=i;n.save(),n.shadowColor="rgba(90,50,30,.3)",n.shadowBlur=14,n.shadowOffsetY=6,Om(n,h,u,d*1.13,28,d*.08),n.fillStyle="#fffaf2",n.fill(),n.restore(),n.strokeStyle="rgba(214,150,170,.65)",n.lineWidth=2;for(let f=0;f<28;f++){let m=f/28*jt;n.beginPath(),n.arc(h+Math.cos(m)*d*1.07,u+Math.sin(m)*d*1.07,d*.04,0,jt),n.stroke()}n.beginPath(),n.arc(h,u,d*1.02,0,jt),n.setLineDash([6,5]),n.stroke(),n.setLineDash([]),n.save(),n.shadowColor="rgba(90,40,50,.35)",n.shadowBlur=16,n.shadowOffsetY=8,n.beginPath(),n.arc(h,u,d,0,jt),n.fillStyle=he(n,0,u-d,0,u+d,"#ffc2da","#ff9cc2"),n.fill(),n.restore(),n.beginPath(),n.arc(h,u,d,0,jt),n.lineWidth=3,n.strokeStyle="rgba(160,70,110,.6)",n.stroke(),n.beginPath(),n.arc(h,u,d*.9,0,jt),n.fillStyle=he(n,0,u-d,0,u+d,"#fffdfb","#f6eaf0"),n.fill(),n.lineWidth=2,n.strokeStyle="rgba(214,150,180,.7)",n.stroke(),n.beginPath(),n.arc(h,u,d*.8,0,jt),n.strokeStyle="rgba(214,150,180,.35)",n.stroke(),n.fillStyle="rgba(255,170,200,.35)";for(let f=0;f<12;f++){let m=f/12*jt;Ql(n,h+Math.cos(m)*d*.95,u+Math.sin(m)*d*.95,.5*0+5,"rgba(255,255,255,.8)")}}function It(n,t={},...e){let i=document.createElement(n);for(let[s,r]of Object.entries(t))r==null||r===!1||(s==="class"?i.className=r:s.startsWith("on")?i.addEventListener(s.slice(2).toLowerCase(),r):s==="style"?i.style.cssText=r:i.setAttribute(s,r===!0?"":r));for(let s of e.flat())s!=null&&s!==!1&&i.append(s.nodeType?s:document.createTextNode(String(s)));return i}function nh(n){let t="ar",e=!1;return{setLang:i=>{t=i==="en"?"en":"ar"},setGirl:i=>{e=!!i},getLang:()=>t,t:i=>{let s=`${i}_${e?"f":"m"}`,r=n[s]?s:i;return n[r]?n[r][t==="en"?1:0]:i},num:i=>t==="en"?String(i):String(i).replace(/[0-9]/g,s=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[s])}}function ih(n,t,e,i="#ffd23a"){return`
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
`}var Hm={title:["\u0637\u0628\u0642 \u0627\u0644\u062D\u0644\u0648\u064A\u0627\u062A","Sweet Tray"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","Play"],levels:["\u0627\u0644\u0645\u0631\u0627\u062D\u0644","Levels"],exit:["\u062E\u0631\u0648\u062C","Exit"],menu:["\u0627\u0644\u0642\u0627\u0626\u0645\u0629","Menu"],how:["\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u062D\u0644\u0648\u064A\u0627\u062A \u0627\u0644\u0644\u064A \u0645\u0634 \u0645\u063A\u0637\u0651\u0627\u0629\u060C \u0648\u0643\u0644 \u0663 \u0632\u064A \u0628\u0639\u0636 \u0628\u064A\u062E\u062A\u0641\u0648\u0627. \u0644\u0627 \u062A\u0645\u0644\u0651\u064A \u0627\u0644\u0637\u0628\u0642 \u0627\u0644\u0635\u063A\u064A\u0631!","Tap sweets that are not covered. Three of a kind vanish. Do not fill the little tray!"],level:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629","LEVEL"],pause:["\u0648\u0642\u0641\u0629","Paused"],resume:["\u0643\u0645\u0651\u0644","Resume"],restart:["\u0645\u0646 \u0627\u0644\u0623\u0648\u0644","Restart"],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"],soundOn:[" \u0627\u0644\u0635\u0648\u062A \u0634\u063A\u0627\u0644"," Sound on"],soundOff:[" \u0627\u0644\u0635\u0648\u062A \u0648\u0627\u0642\u0641"," Sound off"],undo:["\u062A\u0631\u0627\u062C\u0639","Undo"],shuffle:["\u0627\u062E\u0644\u0637","Shuffle"],slot:["\u0645\u0633\u0627\u062D\u0629","Extra slot"],combo:["\u0643\u0648\u0645\u0628\u0648","COMBO"],won:["\u062D\u0644\u0648 \u0623\u0648\u064A!","Sweet!"],wonText:["\u0641\u0636\u0651\u064A\u062A \u0627\u0644\u0637\u0628\u0642 \u0643\u0644\u0647 ","You cleared the whole plate "],next:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Next level"],replay:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Play again"],full:["\u0645\u0641\u064A\u0634 \u0645\u0643\u0627\u0646!","OUT OF SPACE!"],fullText:["\u0627\u0644\u0637\u0628\u0642 \u0627\u0644\u0635\u063A\u064A\u0631 \u0627\u062A\u0645\u0644\u0649. \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A\u060C \u0645\u0646 \u063A\u064A\u0631 \u0645\u0627 \u062A\u062E\u0633\u0631 \u062D\u0627\u062C\u0629!","The tray is full. Try again, nothing is lost!"],stars:["\u0646\u062C\u0648\u0645","Stars"],score:["\u0627\u0644\u0646\u0642\u0627\u0637","Score"],wand:["\u0639\u0635\u0627\u064A\u0629 \u0633\u062D\u0631\u064A\u0629!","Magic wand!"],blocked:["\u0645\u063A\u0637\u0651\u0627\u0629! \u0634\u064A\u0644 \u0627\u0644\u0644\u064A \u0641\u0648\u0642\u0647\u0627 \u0627\u0644\u0623\u0648\u0644","Covered! Clear the ones on top first"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],locked:["\u0645\u0642\u0641\u0648\u0644","Locked"]},Pt=nh(Hm),Zo=Math.PI*2,sh=["#ff8fb8","#8fe3c8","#ffe08a","#b7a0ff","#8fd0ff","#ffb38a"],rh=(n,t,e)=>n<t?t:n>e?e:n,Ko=class{constructor(t,e,i){this.el=t,this.post=i||(()=>{}),Pt.setLang(e.lang),Pt.setGirl(e.gender==="girl"),this.save=cc(e.save),this.base=e.base||"./",this.sound=new li,this.sound.muted=!!this.save.muted,document.getElementById("st-style")||document.head.append(It("style",{id:"st-style"},ih("st","#ff9ec7","#e8609a","#fff2a8")+`
.st-root{background:#ffe9f1}
.st-badge{display:flex;flex-direction:column;align-items:center;line-height:1;background:linear-gradient(180deg,#ffb0d2,#ee6ca4);border:calc(var(--u)*.6) solid #fff;border-radius:calc(var(--u)*3.4);padding:calc(var(--u)*2) calc(var(--u)*4.5) calc(var(--u)*2);box-shadow:0 calc(var(--u)*.7) calc(var(--u)*1.4) rgba(120,30,70,.4)}
.st-badge small{line-height:1.4;font-size:calc(var(--u)*2.5);font-weight:900;letter-spacing:.08em;color:#fff2f8}.st-badge b{line-height:1.15;margin-top:calc(var(--u)*-.2);font-size:calc(var(--u)*6.4);font-weight:900;color:#fff;-webkit-text-stroke:calc(var(--u)*.4) rgba(150,40,90,.8);paint-order:stroke fill}
.st-score{background:linear-gradient(180deg,#a8ecd6,#52c4a2);min-width:calc(var(--u)*24);justify-content:center}
.st-helpers{position:absolute;display:flex;gap:calc(var(--u)*1.6);justify-content:center;align-items:center;pointer-events:none;direction:ltr}
.st-helpers .st-bld{pointer-events:auto;min-width:calc(var(--u)*17);flex:1;max-width:calc(var(--u)*27);padding:calc(var(--u)*.9) calc(var(--u)*1)}
.st-helpers .st-bld i{font-size:calc(var(--u)*6.6)}.st-helpers .st-bld span{font-size:calc(var(--u)*3.1)}.st-helpers .st-bld small{font-size:calc(var(--u)*3.2);background:#fff;color:#c24a86;border-radius:99px;padding:0 calc(var(--u)*1.4);font-weight:900}
.st-bld.off{opacity:.45;filter:grayscale(.7);pointer-events:none}
.st-card{background:linear-gradient(180deg,#ffb4d4,#ee6ca4)}
.st-btn{background:linear-gradient(180deg,#8cebc4,#35b88a);box-shadow:0 calc(var(--u)*.9) 0 #1d7c5c}
.st-btn.alt{background:linear-gradient(180deg,#ffd27a,#f0a030);box-shadow:0 calc(var(--u)*.9) 0 #a86a10}
.st-btn.dark{background:linear-gradient(180deg,#c6a2ff,#8a62d8);box-shadow:0 calc(var(--u)*.9) 0 #4c2e8a}
.st-lv{background:linear-gradient(180deg,#ffd0e4,#f58cb8);box-shadow:0 calc(var(--u)*.6) 0 #b04a80;color:#7a2250}.st-lv.lock{background:linear-gradient(180deg,#e6dce2,#c4b4be);box-shadow:0 calc(var(--u)*.6) 0 #8e7e88;color:#fff}
.st-lvs{grid-template-columns:repeat(4,1fr)}@media (orientation:landscape){.st-lvs{grid-template-columns:repeat(9,1fr)}.st-lv{min-height:calc(var(--u)*17)}}
.st-title{color:#fff6a8}
`)),this.root=It("div",{class:"st-root",dir:Pt.getLang()==="en"?"ltr":"rtl"}),t.append(this.root),this.cv=It("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=It("div",{class:"st-layer"});let s=()=>{for(let r of this.layer.querySelectorAll(".st-dim > .st-card")){r.style.transform="",r.style.overflow="visible",r.style.maxHeight="none";let a=r.parentElement,o=Math.min(1,a.clientHeight*.92/Math.max(1,r.offsetHeight),a.clientWidth*.96/Math.max(1,r.offsetWidth));o<1&&(r.style.transform="scale("+o.toFixed(3)+")")}};new MutationObserver(()=>requestAnimationFrame(s)).observe(this.layer,{childList:!0}),this.root.append(this.layer),this.mode="menu",this.clock=0,this.fx=[],this.parts=[],this.spr=new Map,this.ghosts=[],this.shake=new Map,this.sprites=$l(),this.dispScore=0,this.idle=0,this.hintId=-1,this.timers=[],this.game=new ci(As(Math.min(3,36))),this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.last=performance.now(),this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}later(t,e){let i=setTimeout(()=>{this.timers=this.timers.filter(s=>s!==i),this.root.isConnected&&t()},e);this.timers.push(i)}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.u=Math.min(this.cw,this.ch)/100,this.root.style.setProperty("--u",`${Math.min(this.u,6.2)}px`),this._layout()}_layout(){let{cw:t,ch:e}=this,i=this.u,s=this.game?this.game.cap:7,r=t>e*1.2,a={land:r};if(r){let o=13*i,c=Math.min(e*.13,t*.5/s),l=c+3*i,h=1.4*i,u=e-o-l-3*h;a.bx=(t-u)/2,a.by=o+h,a.B=u,a.trayY=a.by+u+h,a.trayH=l,a.slot=c,a.trayX=(t-c*s)/2,a.meterX=a.bx-7*i,a.meterY=a.by+u*.08,a.meterW=u*.84,a.meterH=3.6*i,a.helpX=a.bx+u+2*i,a.helpY=a.by+u*.12,a.helpH=u*.76,a.comboX=a.bx-4*i,a.comboY=a.by+u*.97,a.buntY=o*.7}else{let o=15*i,c=5*i,l=17.5*i,h=Math.min((t*.95-3*i)/s,15*i),u=h+3.2*i,d=Math.min(t*.76,e-o-c-u-l-5*i),f=Math.max(.6*i,(e-o-c-d-u-l)/5),m=o+f*.6;a.meterY=m,m+=c+f,a.meterH=c,a.bx=(t-d)/2,a.by=m,a.B=d,m+=d+f,a.trayY=m,a.trayH=u,m+=u+f,a.helpY=m,a.helpH=l,a.slot=h,a.meterX=t*.08,a.meterW=t*.6,a.comboX=t*.93,a.comboY=a.meterY+c/2,a.trayX=(t-h*s)/2,a.buntY=o*.78}this.L=a,this.layCap=s,a.plate={cx:a.bx+a.B/2,cy:a.by+a.B/2,r:a.B*.485},this.helpBox&&this._placeHelpers(),this._bg()}_bg(){let t=document.createElement("canvas");t.width=Math.round(this.cw*this.dpr),t.height=Math.round(this.ch*this.dpr);let e=t.getContext("2d");e.scale(this.dpr,this.dpr),eh(e,this.cw,this.ch,this.L.plate,this.L),this.bg=t}_placeHelpers(){let t=this.L,e=this.helpBox.style;t.land?(e.left=`${t.helpX}px`,e.width=`${Math.min(this.u*22,this.cw-t.helpX-this.u)}px`,e.top=`${t.helpY}px`,e.height=`${t.helpH}px`,e.flexDirection="column",e.padding="0"):(e.left="0",e.width=`${this.cw}px`,e.top=`${t.helpY}px`,e.height=`${t.helpH}px`,e.flexDirection="row",e.padding=`0 ${this.u*3}px`,e.boxSizing="border-box")}_bind(){let t=()=>this.sound.unlock();for(let e of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(e,t,{capture:!0,passive:!0});this.cv.addEventListener("pointerdown",e=>{if(this.mode!=="play")return;let i=this.cv.getBoundingClientRect();this._tapAt(e.clientX-i.left,e.clientY-i.top)}),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&this.showPause()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}itemPos(t){let e=this.L;return{x:e.bx+t.x/100*e.B,y:e.by+t.y/100*e.B}}itemSize(){return this.game.level.size/100*this.L.B*1.5}_tapAt(t,e){let i=this.game,s=this.game.level.size/100*this.L.B*.5;for(let r=i.items.length-1;r>=0;r--){if(!i.alive[r])continue;let a=this.itemPos(i.items[r]);if(Math.hypot(a.x-t,a.y-e)<=s*1.05){this.tapId(r);return}}}tapId(t){let e=this.game;if(this.mode!=="play"||e.state!=="play")return[];this.idle=0,this.hintId=-1;let i=this.itemPos(e.items[t]),s=e.tap(t);return this._handle(s,i),s}_handle(t,e){let i=this.game,s=this.L;for(let r of t)switch(r.type){case"blocked":this.shake.set(r.id,.4),this.sound.play("blocked"),this.hinted||(this.hinted=!0,this._hint(Pt.t("blocked")));break;case"pick":{this.sound.play("tap"),this.spr.set(r.id,{x:e.x,y:e.y,s:this.itemSize(),kind:i.items[r.id].kind,t:0,land:!1});break}case"match":{this.sound.play("match",r.combo),r.combo>1&&this.sound.play("combo",r.combo);for(let c of r.ids){let l=this.spr.get(c);if(l){let h=this._lastTray?r.ids.indexOf(c):0;this.ghosts.push({id:c,t:0,wand:!1}),l.ghost=!0}}let a=t.find(c=>c.type==="pick");if(a)for(let c of r.ids){let l=a.tray.indexOf(c),h=this.spr.get(c);h&&l>=0&&(h.slot=l)}let o=this._slotXY(a?a.tray.indexOf(r.ids[1]):0);this._float(r.combo>1?`${Pt.t("combo")} \xD7${Pt.num(r.combo)}`:"",o.x,s.trayY-this.u*12,r.combo),this._float(`+${Pt.num(r.points)}`,o.x,s.trayY-this.u*4,0);break}case"wand":{this.sound.play("wand"),this._hint(Pt.t("wand"));for(let a of r.ids){let o=i.items[a],c=r.fromTray.includes(a),l=this.spr.get(a);if(!l){let h=this.itemPos(o);l={x:h.x,y:h.y,s:this.itemSize(),kind:o.kind,t:0},this.spr.set(a,l)}l.ghost=!0,l.frozen=!0,this.ghosts.push({id:a,t:-.15*r.ids.indexOf(a),wand:!0})}break}case"won":this.sound.play("win"),this._won();break;case"lost":this.sound.play("lose"),this._lost();break;default:break}this.layCap!==i.cap&&this._layout()}_slotXY(t){let e=this.L;return{x:e.trayX+(t+.5)*e.slot,y:e.trayY+e.trayH/2+this.u*.2}}_float(t,e,i,s){t&&this.fx.push({text:t,x:e,y:i,t:0,life:s>1?1.3:.9,size:s>1?6.4+Math.min(s,5)*.5:4.4,color:s>1?"#fff27a":"#fff",combo:s})}_hint(t){this.hintText=t,this.hintT=2.2}_burst(t,e,i=12){for(let s=0;s<i;s++){let r=Math.random()*Zo,a=this.u*(14+Math.random()*22);this.parts.push({x:t,y:e,vx:Math.cos(r)*a,vy:Math.sin(r)*a-this.u*8,t:0,life:.6+Math.random()*.4,c:sh[s%sh.length],r:this.u*(.9+Math.random()*1.1)})}}_soundPill(){let t=It("button",{class:"st-soundpill",onclick:()=>this.sound.unlock()},Pt.t("sound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}showMenu(){this.mode="menu",this.layer.replaceChildren(),this.sound.setMode(!1),this.helpBox=null,this.game=new ci(As(3)),this.spr.clear(),this.ghosts=[],this._layout();let t=Math.min(this.save.unlocked,36);this.layer.append(It("div",{class:"st-dim"},It("div",{class:"st-card"},It("div",{class:"st-logo"},Pt.t("title")),It("div",{class:"st-small"},Pt.t("how")),It("button",{class:"st-btn",onclick:()=>{this.sound.play("ui"),this.startLevel(t)}},Pt.t("play")),It("button",{class:"st-btn alt",onclick:()=>{this.sound.play("ui"),this.showMap()}},Pt.t("levels")),It("button",{class:"st-btn dark",onclick:()=>this.post({type:"exit"})},Pt.t("exit"))))),this._soundPill()}showMap(){this.mode="map",this.layer.replaceChildren(),this.helpBox=null;let t=It("div",{class:"st-lvs"});for(let e=1;e<=36;e++){let i=e<=this.save.unlocked,s=this.save.stars[e]||0;t.append(It("button",{class:`st-lv${i?"":" lock"}`,"aria-label":`${Pt.t("level")} ${e}`,onclick:()=>{i&&(this.sound.play("ui"),this.startLevel(e))}},It("i",{},i?Pt.num(e):""),It("span",{},i?"\u2605".repeat(s)+"\u2606".repeat(3-s):Pt.t("locked"))))}this.layer.append(It("div",{class:"st-dim"},It("div",{class:"st-card",style:"max-height:96%;width:calc(var(--u)*92)"},It("div",{class:"st-title"},Pt.t("levels")),t,It("button",{class:"st-btn dark",onclick:()=>this.showMenu()},Pt.t("menu"))))),this._soundPill()}startLevel(t){this.n=rh(t,1,36),this.timers.forEach(clearTimeout),this.timers=[],this.game=new ci(As(this.n)),this.spr.clear(),this.ghosts=[],this.fx=[],this.parts=[],this.shake.clear(),this.dispScore=0,this.idle=0,this.hintId=-1,this.hintText="",this.hinted=!1,this.mode="play",this.layer.replaceChildren(),this.sound.setMode(!0),this.levelEl=It("b",{},Pt.num(this.n)),this.scoreEl=It("span",{},"0"),this.layer.append(It("div",{class:"st-top"},It("button",{class:"st-round","aria-label":Pt.t("pause"),onclick:()=>this.showPause()},"\u23F8"),It("div",{class:"st-badge"},It("small",{},Pt.t("level")),this.levelEl),It("div",{class:"st-pill st-score"},"\u2605 ",this.scoreEl))),this.btns={};let e=(i,s,r)=>{let a=It("small",{},""),o=It("button",{class:"st-bld",onclick:()=>this.helper(i)},It("i",{},s),It("span",{},r),a);return this.btns[i]={b:o,cnt:a},o};this.helpBox=It("div",{class:"st-helpers"},e("undo","\u21A9",Pt.t("undo")),e("shuffle","\u21C4",Pt.t("shuffle")),e("slot","+",Pt.t("slot"))),this.layer.append(this.helpBox),this.hintEl=It("div",{class:"st-hint"}),this.layer.append(this.hintEl),this._layout(),this._soundPill()}helper(t){let e=this.game;if(this.mode!=="play"||e.state==="lost"&&t!=="undo"&&t!=="slot")return;let i=!1;t==="undo"?(i=e.undo(),i&&this._resetSprites()):t==="shuffle"?(i=e.shuffle(),i&&(this.fxShuffle=.5)):t==="slot"&&(i=e.extraSlot(),i&&this._layout()),i&&(this.sound.play("helper"),this.idle=0,this.hintId=-1)}_resetSprites(){this.spr.clear(),this.ghosts=[],this.shake.clear()}showPause(){if(this.mode!=="play")return;this.mode="pause",this.sound.suspend();let t=It("button",{class:"st-btn alt",onclick:()=>{this.sound.setMuted(!this.sound.muted),this.save.muted=this.sound.muted,this.post({type:"save",save:this.save}),t.textContent=this.sound.muted?Pt.t("soundOff"):Pt.t("soundOn")}},this.sound.muted?Pt.t("soundOff"):Pt.t("soundOn"));this.pauseEl=It("div",{class:"st-dim"},It("div",{class:"st-card"},It("div",{class:"st-title"},Pt.t("pause")),It("button",{class:"st-btn",onclick:()=>{this.pauseEl.remove(),this.mode="play",this.sound.resume()}},Pt.t("resume")),It("button",{class:"st-btn alt",onclick:()=>{this.pauseEl.remove(),this.startLevel(this.n),this.sound.resume()}},Pt.t("restart")),t,It("button",{class:"st-btn dark",onclick:()=>{this.sound.resume(),this.showMap()}},Pt.t("levels")))),this.layer.append(this.pauseEl)}_won(){let t=this.game,e=t.stars(),i=this.save.stars[this.n]||0;this.save.stars[this.n]=Math.max(i,e),this.save.unlocked=Math.min(36,Math.max(this.save.unlocked,this.n+1)),this.post({type:"save",save:this.save}),this.later(()=>{this.mode="end";for(let s=0;s<5;s++)this._burst(this.cw*(.15+s*.17),this.ch*.4,14);this.layer.append(It("div",{class:"st-dim"},It("div",{class:"st-card"},It("div",{class:"st-title"},Pt.t("won")),It("div",{class:"st-small"},Pt.t("wonText")),It("div",{class:"st-stars"},[0,1,2].map(s=>It("span",{class:s<e?"":"off"},"\u2605"))),It("div",{class:"st-title",style:"font-size:calc(var(--u)*6)"},Pt.t("win")),It("div",{class:"st-pill"},`${Pt.t("score")}: ${Pt.num(t.score)}`),this.n<36?It("button",{class:"st-btn",onclick:()=>this.startLevel(this.n+1)},Pt.t("next")):null,It("button",{class:"st-btn alt",onclick:()=>this.startLevel(this.n)},Pt.t("replay")),It("button",{class:"st-btn dark",onclick:()=>this.showMap()},Pt.t("levels")))))},1e3)}_lost(){this.later(()=>{let t=this.game;if(t.state!=="lost")return;this.mode="end";let e=()=>{this.lostEl.remove(),this.mode="play"},i=[It("div",{class:"st-title"}," ",Pt.t("full")),It("div",{class:"st-small"},Pt.t("fullText"))];t.canUndo()&&i.push(It("button",{class:"st-btn",onclick:()=>{this.helper("undo"),e()}},`\u21A9 ${Pt.t("undo")}`)),t.canSlot()&&i.push(It("button",{class:"st-btn",onclick:()=>{this.helper("slot"),e()}},`\u2795 ${Pt.t("slot")}`)),i.push(It("button",{class:"st-btn alt",onclick:()=>this.startLevel(this.n)},Pt.t("replay")),It("button",{class:"st-btn dark",onclick:()=>this.showMap()},Pt.t("levels"))),this.lostEl=It("div",{class:"st-dim"},It("div",{class:"st-card"},...i)),this.layer.append(this.lostEl)},700)}_loop(){let t=e=>{if(!this.root.isConnected)return;let i=Math.min(.05,(e-this.last)/1e3);this.last=e,this.clock+=i,(this.mode==="play"||this.mode==="end")&&this._update(i),this._draw(),this.raf=requestAnimationFrame(t)};this.raf=requestAnimationFrame(t)}_update(t){let e=this.game;e.tick(t);let i=1-Math.exp(-17*t);e.tray.forEach((s,r)=>{let a=this.spr.get(s.id);if(!a)return;let o=this._slotXY(r);a.x+=(o.x-a.x)*i,a.y+=(o.y-a.y)*i,a.s+=(this.L.slot*1.12-a.s)*i,a.t+=t,!a.land&&Math.hypot(o.x-a.x,o.y-a.y)<this.u*2&&(a.land=!0,this.sound.play("land"))});for(let s of this.ghosts){s.t+=t;let r=this.spr.get(s.id);if(r){if(!s.wand&&r.slot!==void 0){let a=this._slotXY(r.slot);r.x+=(a.x-r.x)*i,r.y+=(a.y-r.y)*i,r.s+=(this.L.slot*1.12-r.s)*i}s.wand&&s.t>0&&(r.y-=this.u*14*t),s.t>=(s.wand?.3:.2)&&(s.done=!0,this._burst(r.x,r.y,s.wand?10:6),this.fx.push({pop:!0,kind:r.kind,x:r.x,y:r.y,s:r.s,t:0,life:.3}),this.spr.delete(s.id))}}this.ghosts=this.ghosts.filter(s=>!s.done);for(let[s,r]of this.shake)r-t<=0?this.shake.delete(s):this.shake.set(s,r-t);for(let s of this.parts)s.t+=t,s.x+=s.vx*t,s.y+=s.vy*t,s.vy+=this.u*60*t;this.parts=this.parts.filter(s=>s.t<s.life);for(let s of this.fx)s.t+=t;if(this.fx=this.fx.filter(s=>s.t<s.life),this.hintT>0&&(this.hintT-=t,this.hintEl&&(this.hintEl.textContent=this.hintText,this.hintEl.classList.toggle("show",this.hintT>0))),this.fxShuffle>0&&(this.fxShuffle-=t),this.mode==="play"&&e.state==="play"&&(this.idle+=t,this.idle>7&&this.hintId<0&&(this.hintId=this._bestFree())),this.scoreEl&&(this.dispScore+=(e.score-this.dispScore)*Math.min(1,t*8),Math.abs(e.score-this.dispScore)<1&&(this.dispScore=e.score),this.scoreEl.textContent=Pt.num(Math.round(this.dispScore))),this.btns){let s={undo:[e.helpers.undo,e.canUndo()],shuffle:[e.helpers.shuffle,e.canShuffle()],slot:[e.helpers.slot,e.canSlot()]};for(let r of Object.keys(this.btns)){let[a,o]=s[r];this.btns[r].cnt.textContent=`\xD7${Pt.num(a)}`,this.btns[r].b.classList.toggle("off",!o)}}}_bestFree(){let t=this.game,e=t.freeIds();if(!e.length)return-1;let i=-1,s=-1e9;for(let r of e){let a=t.trayCount(t.items[r].kind),o=(a===2?100:a*40)-(a===0?t.tray.length*6:0);o>s&&(s=o,i=r)}return i}_sprite(t,e,i,s,r,a,o=1){let c=(a?this.sprites.dim:this.sprites.bright)[e];if(!c)return;let l=r/th;t.globalAlpha=o*.28,t.fillStyle="#5a1a3a",t.beginPath(),t.ellipse(i+l*.04,s+l*.36,l*.3,l*.09,0,0,6.3),t.fill(),t.globalAlpha=o,t.drawImage(c,i-l/2,s-l/2,l,l),t.globalAlpha=1}_text(t,e,i,s,r,a,o="rgba(120,30,80,.9)",c="center"){t.font=`900 ${this.u*r}px Tajawal, system-ui`,t.direction="ltr",t.textAlign=c,t.textBaseline="middle",t.lineJoin="round",t.lineWidth=this.u*r*.16,t.strokeStyle=o,t.strokeText(e,i,s),t.fillStyle=a,t.fillText(e,i,s)}_draw(){let t=this.g;t.setTransform(this.dpr,0,0,this.dpr,0,0),this.bg?t.drawImage(this.bg,0,0,this.cw,this.ch):(t.fillStyle="#ffe9f1",t.fillRect(0,0,this.cw,this.ch));let e=this.game,i=this.L;if(!e||!i)return;let s=this.itemSize(),r=this.fxShuffle>0?Math.sin(this.clock*40)*this.u*.6*(this.fxShuffle/.5):0;for(let a=0;a<e.items.length;a++){if(!e.alive[a])continue;let o=e.items[a],c=this.itemPos(o),l=this.mode==="menu"||this.mode==="map"||e.isFree(a),h=c.x+r*(a%2?1:-1),u=c.y,d=s,f=this.shake.get(a);f&&(h+=Math.sin(f*60)*this.u*.9*(f/.4)),a===this.hintId&&(d*=1+.07*Math.sin(this.clock*7)),this._sprite(t,o.kind,h,u,d,!l)}this._drawTray(t);for(let[a,o]of this.spr){let c=this.ghosts.find(h=>h.id===a),l=c&&c.wand?1+.15*Math.sin(this.clock*30):1;if(c&&c.t<0){this._sprite(t,o.kind,o.x,o.y,o.s*l,!1);continue}this._sprite(t,o.kind,o.x,o.y,o.s*l,!1)}this._drawMeter(t);for(let a of this.fx){let o=1-a.t/a.life;if(a.pop){t.globalAlpha=o,this._sprite(t,a.kind,a.x,a.y,a.s*(1+(1-o)*.9),!1,o),t.globalAlpha=1;continue}let c=a.combo>1?1+.35*Math.max(0,1-a.t*6):1;t.globalAlpha=rh(o*1.6,0,1),this._text(t,a.text,a.x,a.y-a.t*this.u*9,a.size*c,a.color),t.globalAlpha=1}for(let a of this.parts){let o=1-a.t/a.life;t.globalAlpha=o,t.fillStyle=a.c,this._star(t,a.x,a.y,a.r*(.6+o))}if(t.globalAlpha=1,this.hintId>=0&&this.mode==="play"){let a=this.itemPos(e.items[this.hintId]);t.strokeStyle=`rgba(255,255,255,${.5+.4*Math.sin(this.clock*7)})`,t.lineWidth=this.u*.7,t.beginPath(),t.arc(a.x,a.y,s*.55,0,Zo),t.stroke()}}_star(t,e,i,s){t.beginPath();for(let r=0;r<8;r++){let a=r*Zo/8,o=r%2?s*.35:s;t.lineTo(e+Math.cos(a)*o,i+Math.sin(a)*o)}t.closePath(),t.fill()}_drawTray(t){let e=this.L,i=this.game.cap,s=e.slot,r=this.u,a=e.trayX-r*1.2,o=e.trayY,c=s*i+r*2.4,l=e.trayH;t.save(),t.shadowColor="rgba(90,50,20,.4)",t.shadowBlur=r*2,t.shadowOffsetY=r*.8,t.beginPath(),t.roundRect(a,o,c,l,r*3);let h=t.createLinearGradient(0,o,0,o+l);h.addColorStop(0,"#c68a52"),h.addColorStop(1,"#9a6234"),t.fillStyle=h,t.fill(),t.restore(),t.beginPath(),t.roundRect(a,o,c,l,r*3),t.lineWidth=r*.5,t.strokeStyle="#fff4d8",t.stroke();let u=this.game.tray.length>=i-1&&this.game.state==="play";for(let d=0;d<i;d++){let f=e.trayX+d*s+s*.06,m=s*.88;t.beginPath(),t.roundRect(f,o+r*1.1,m,l-r*2.2,r*2),t.fillStyle=u&&d>=this.game.tray.length?"rgba(255,120,120,.55)":"rgba(255,224,236,.78)",t.fill(),t.lineWidth=r*.3,t.strokeStyle="rgba(120,60,40,.45)",t.stroke()}}_drawMeter(t){let e=this.L,i=this.u,s=this.game;if(this.mode==="menu"||this.mode==="map")return;let r=Math.min(1,s.bonus/100);if(e.land){let a=e.meterX,o=e.meterY,c=e.meterW,l=e.meterH*.7;t.beginPath(),t.roundRect(a,o,l,c,l/2),t.fillStyle="rgba(255,255,255,.75)",t.fill(),t.lineWidth=i*.4,t.strokeStyle="#fff",t.stroke(),r>0&&(t.beginPath(),t.roundRect(a+i*.25,o+c-Math.max(l,c*r)+i*.25,l-i*.5,Math.max(l,c*r)-i*.5,l/2),t.fillStyle="#ffb44a",t.fill()),t.font=`${i*5}px system-ui`,t.textAlign="center",t.textBaseline="middle",t.fillText("",a+l/2,o-i*3),s.combo>0&&this._text(t,`\xD7${Pt.num(s.combo)}`,a+l/2,o+c+i*4,5,"#fff27a")}else{let a=e.meterX,o=e.meterY,c=e.meterW,l=e.meterH*.62,h=o+e.meterH/2;if(t.beginPath(),t.roundRect(a,h-l/2,c,l,l/2),t.fillStyle="rgba(255,255,255,.75)",t.fill(),t.lineWidth=i*.5,t.strokeStyle="#fff",t.stroke(),r>0){t.beginPath(),t.roundRect(a+i*.3,h-l/2+i*.3,Math.max(l-i*.6,(c-i*.6)*r),l-i*.6,l/2);let u=t.createLinearGradient(a,0,a+c,0);u.addColorStop(0,"#ff9ec7"),u.addColorStop(1,"#ffd23a"),t.fillStyle=u,t.fill()}if(t.font=`${i*5.4}px system-ui`,t.textAlign="center",t.textBaseline="middle",t.fillText("",a-i*3.6,h+i*.2),s.combo>0){let u=s.comboT/5;this._text(t,`\xD7${Pt.num(s.combo)}`,e.comboX-i*2,h-i*.3,6+Math.min(s.combo,5)*.3,"#fff27a"),t.fillStyle="rgba(255,255,255,.85)",t.fillRect(e.comboX-i*10,h+i*3,i*16*u,i*.8)}}}pause(){this.sound.suspend(),this.mode==="play"&&this.showPause()}dispose(){cancelAnimationFrame(this.raf),this.timers.forEach(clearTimeout),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),this.root.remove()}},Jo={start(n,t,e){let i=new Ko(n,t||{},e);return Jo.last=i,{dispose:()=>i.dispose(),pause:()=>i.pause()}}};window.SweetTray=Jo;var uA=Jo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
