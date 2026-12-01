(()=>{function jc(s){let t=s>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>>17,t^=t<<5,t>>>=0,t/4294967296)}var tn=[{id:1,theme:"castle",floors:12,start:8,ratio:.72,mulMax:2},{id:2,theme:"ice",floors:12,start:12,ratio:.78,mulMax:2},{id:3,theme:"fire",floors:12,start:20,ratio:.84,mulMax:3},{id:4,theme:"castle",floors:12,start:30,ratio:.86,mulMax:3},{id:5,theme:"ice",floors:12,start:44,ratio:.88,mulMax:3},{id:6,theme:"fire",floors:12,start:60,ratio:.9,mulMax:4}],Zo=["slime","goblin","skeleton","imp","orc"],Ir=6,_r=11;function qe(s){if(s=Math.round(s),s<1e4)return s>=1e3?`${Math.floor(s/1e3)},${String(s%1e3).padStart(3,"0")}`:String(s);let t=[[1e12,"T"],[1e9,"B"],[1e6,"M"],[1e3,"K"]];for(let[e,i]of t)if(s>=e){let n=s/e;return`${n>=100?Math.round(n):n>=10?n.toFixed(1).replace(/\.0$/,""):n.toFixed(2).replace(/0$/,"").replace(/\.0$/,"")}${i}`}return String(s)}function Jo(s,t,e){switch(e.type){case"enemy":case"boss":return s>e.power?{win:!0,p:s+e.power,key:t}:{win:!1,p:s,key:t};case"sword":case"potion":case"crystal":return{win:!0,p:s+e.add,key:t};case"mult":return{win:!0,p:s*e.mul,key:t};case"key":return{win:!0,p:s,key:!0};case"chest":return t?{win:!0,p:s+e.add,key:!1}:null;default:return null}}function Qc(s,t){let e=-1,i=!1,n=t.length,r=new Array(n).fill(!1),a=t.filter(l=>l.type==="enemy"||l.type==="boss").length,o=(l,c,h)=>{h===a&&(i=!0,l>e&&(e=l));for(let f=0;f<n;f++){if(r[f])continue;let u=Jo(l,c,t[f]);!u||!u.win||(r[f]=!0,o(u.p,u.key,h+(t[f].type==="enemy"||t[f].type==="boss"?1:0)),r[f]=!1)}};return o(s,!1,0),{ok:i,best:e}}function $c(s,t,e=!1){let i=jc(t*7919+s.id*104729),n=[],r=s.start,a=e?Math.min(s.ratio,.6):s.ratio;for(let o=1;o<=s.floors+1;o++){let l=o===s.floors+1,c=l?"dragon":o===Ir?"troll":o===_r?"sorcerer":"normal",h=r,f=[],u=[],p=0,m=d=>(d.id=`f${o}t${p++}`,u.push(d),f.push(d.id),d),A=(d,y)=>{let _=Math.max(1,Math.min(Math.round(r)-1,Math.round(r*(d+(y-d)*i())))),I=m({type:"enemy",power:_,sprite:Zo[Math.floor(i()*Zo.length)]});return r+=_,I};if(l)m({type:"mult",mul:2}),r*=2;else{let d=1+(i()<.55?1:0)+(o>=8&&!e?1:0);for(let _=0;_<d;_++)A(.35,a*.8);let y=[];o>=2&&y.push(i()<.5?"sword":i()<.5?"crystal":"potion"),o>=4&&i()<.65&&y.push("mult"),o>=5&&i()<.5&&y.push("keychest"),o>=3&&i()<.35&&y.push(i()<.5?"potion":i()<.5?"crystal":"sword");for(let _ of y)if(_==="sword"){let I=Math.max(3,Math.round(r*.3));m({type:"sword",add:I}),r+=I}else if(_==="potion"){let I=Math.max(2,Math.round(r*.2));m({type:"potion",add:I}),r+=I}else if(_==="crystal"){let I=Math.max(3,Math.round(r*.25));m({type:"crystal",add:I}),r+=I}else if(_==="mult"){let I=s.mulMax>=3&&o>=8&&i()<.4?3:2;m({type:"mult",mul:I}),r*=I}else if(_==="keychest"){m({type:"key"});let I=Math.max(4,Math.round(r*.45));m({type:"chest",add:I}),r+=I}c==="normal"&&(A(.45,a),o>=7&&!e&&i()<.5&&A(.5,a))}if(c!=="normal"){let d=c==="troll"?.78:c==="sorcerer"?.82:.86,y=Math.max(2,Math.floor(r*(e?Math.min(d,.6):d)));m({type:"boss",power:y,sprite:c}),r+=y}let g=u.map((d,y)=>[d,i(),y]).sort((d,y)=>d[1]-y[1]).map(d=>d[0]);n.push({n:o,kind:c,startP:Math.round(h),things:g,plan:f})}return n}var ms=class{constructor(t,e,i=!1){this.ch=t,this.easy=i,this.floors=$c(t,e,i),this.index=0,this.p=this.floors[0].startP,this.p0=this.p,this.key=!1,this.gone=new Set,this.losses=0,this.state="play"}get floor(){return this.floors[this.index]}get total(){return this.floors.length}get left(){return this.floor.things.filter(t=>(t.type==="enemy"||t.type==="boss")&&!this.gone.has(t.id)).length}isGreen(t){return(t.type==="enemy"||t.type==="boss")&&this.p>t.power}solvable(){return Qc(this.p,this.floor.things.filter(t=>!this.gone.has(t.id))).ok}tap(t){if(this.state!=="play")return{type:"nothing"};let e=this.floor.things.find(a=>a.id===t);if(!e||this.gone.has(t))return{type:"nothing"};let i=Jo(this.p,this.key,e);if(!i)return{type:"locked",th:e};if(!i.win)return this.losses++,{type:"lose",th:e};let n=i.p-this.p;this.p=i.p,this.key=i.key,this.gone.add(t);let r=this.left===0;return r&&(this.state=this.index===this.floors.length-1?"done":"climb"),{type:"win",th:e,gain:n,cleared:r}}climb(){return this.state!=="climb"?!1:(this.index++,this.gone=new Set,this.p0=this.p,this.state="play",!0)}retryFloor(){this.p=this.p0,this.key=!1,this.gone=new Set,this.state="play"}get stars(){return this.losses===0?3:this.losses<=2?2:1}};function Ko(s){let t=s&&typeof s=="object"?s:{},e={};for(let n of tn){let r=t.stars&&Number(t.stars[n.id]);r>=1&&r<=3&&(e[n.id]=Math.floor(r))}return{unlocked:Math.max(1,Math.min(tn.length,Math.max(Math.floor(Number(t.unlocked))||1,...Object.keys(e).map(n=>Number(n)+1)))),stars:e,muted:!!t.muted,plays:Math.max(0,Math.floor(Number(t.plays))||0)}}function jo(s,t){let e=(s||"./").replace(/\/?$/,"/");return Promise.all(t.map(i=>new Promise(n=>{let r=new Image,a=!1,o=l=>{a||(a=!0,n([i,l]))};r.onload=()=>o(r.naturalWidth>0?r:null),r.onerror=()=>o(null),setTimeout(()=>o(null),6e3),r.src=`${e}art/${i}.webp`}))).then(i=>Object.fromEntries(i))}var Co="170";var th=0,Qo=1,eh=2;var nc=1,nh=2,pn=3,Nn=0,Re=1,mn=2,Un=0,bi=1,Xs=2,$o=3,tl=4,ih=5,Qn=100,sh=101,rh=102,ah=103,oh=104,lh=200,ch=201,hh=202,uh=203,na=204,ia=205,dh=206,fh=207,ph=208,gh=209,mh=210,Ah=211,xh=212,Ch=213,yh=214,sa=0,ra=1,aa=2,Vi=3,oa=4,la=5,ca=6,ha=7,ic=0,vh=1,Ih=2,Dn=0,_h=1,Mh=2,Sh=3,hs=4,bh=5,Eh=6,wh=7;var sc=300,Ri=301,Pi=302,ua=303,da=304,fr=306,fa=1e3,ei=1001,pa=1002,Ke=1003,Th=1004;var As=1005;var nn=1006,Mr=1007;var ni=1008;var yn=1009,rc=1010,ac=1011,is=1012,yo=1013,ii=1014,An=1015,us=1016,vo=1017,Io=1018,Li=1020,oc=35902,lc=1021,cc=1022,Je=1023,hc=1024,uc=1025,Ei=1026,Ui=1027,dc=1028,_o=1029,fc=1030,Mo=1031;var So=1033,qs=33776,ks=33777,Gs=33778,Hs=33779,ga=35840,ma=35841,Aa=35842,xa=35843,Ca=36196,ya=37492,va=37496,Ia=37808,_a=37809,Ma=37810,Sa=37811,ba=37812,Ea=37813,wa=37814,Ta=37815,Va=37816,Ra=37817,Pa=37818,La=37819,Ua=37820,Da=37821,Ws=36492,Na=36494,Fa=36495,pc=36283,Ba=36284,Oa=36285,za=36286;var Ys=2300,qa=2301,Sr=2302,el=2400,nl=2401,il=2402;var Vh=3200,Rh=3201;var gc=0,Ph=1,Ln="",xe="srgb",ki="srgb-linear",pr="linear",jt="srgb";var ui=7680;var sl=519,Lh=512,Uh=513,Dh=514,mc=515,Nh=516,Fh=517,Bh=518,Oh=519,rl=35044;var al="300 es",xn=2e3,Zs=2001,Fn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let n=this._listeners[t];if(n!==void 0){let r=n.indexOf(e);r!==-1&&n.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let n=i.slice(0);for(let r=0,a=n.length;r<a;r++)n[r].call(this,t);t.target=null}}},_e=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var br=Math.PI/180,ka=180/Math.PI;function ds(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(_e[s&255]+_e[s>>8&255]+_e[s>>16&255]+_e[s>>24&255]+"-"+_e[t&255]+_e[t>>8&255]+"-"+_e[t>>16&15|64]+_e[t>>24&255]+"-"+_e[e&63|128]+_e[e>>8&255]+"-"+_e[e>>16&255]+_e[e>>24&255]+_e[i&255]+_e[i>>8&255]+_e[i>>16&255]+_e[i>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function zh(s,t){return(s%t+t)%t}function Er(s,t,e){return(1-e)*s+e*t}function Zi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function Te(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Xt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),n=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*n+t.x,this.y=r*n+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Lt=class s{constructor(t,e,i,n,r,a,o,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c)}set(t,e,i,n,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],f=i[7],u=i[2],p=i[5],m=i[8],A=n[0],g=n[3],d=n[6],y=n[1],_=n[4],I=n[7],D=n[2],b=n[5],E=n[8];return r[0]=a*A+o*y+l*D,r[3]=a*g+o*_+l*b,r[6]=a*d+o*I+l*E,r[1]=c*A+h*y+f*D,r[4]=c*g+h*_+f*b,r[7]=c*d+h*I+f*E,r[2]=u*A+p*y+m*D,r[5]=u*g+p*_+m*b,r[8]=u*d+p*I+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+n*r*c-n*a*l}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=h*a-o*c,u=o*l-h*r,p=c*r-a*l,m=e*f+i*u+n*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=f*A,t[1]=(n*c-h*i)*A,t[2]=(o*i-n*a)*A,t[3]=u*A,t[4]=(h*e-n*l)*A,t[5]=(n*r-o*e)*A,t[6]=p*A,t[7]=(i*l-c*e)*A,t[8]=(a*e-i*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-n*c,n*l,-n*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wr.makeScale(t,e)),this}rotate(t){return this.premultiply(wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Lt;function Ac(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Js(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function qh(){let s=Js("canvas");return s.style.display="block",s}var ol={};function ts(s){s in ol||(ol[s]=!0,console.warn(s))}function kh(s,t,e){return new Promise(function(i,n){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:i()}}setTimeout(r,e)})}function Gh(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Hh(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Ht={enabled:!0,workingColorSpace:ki,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===jt&&(s.r=Cn(s.r),s.g=Cn(s.g),s.b=Cn(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===jt&&(s.r=wi(s.r),s.g=wi(s.g),s.b=wi(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Ln?pr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function Cn(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function wi(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ll=[.64,.33,.3,.6,.15,.06],cl=[.2126,.7152,.0722],hl=[.3127,.329],ul=new Lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),dl=new Lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Ht.define({[ki]:{primaries:ll,whitePoint:hl,transfer:pr,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:cl,workingColorSpaceConfig:{unpackColorSpace:xe},outputColorSpaceConfig:{drawingBufferColorSpace:xe}},[xe]:{primaries:ll,whitePoint:hl,transfer:jt,toXYZ:ul,fromXYZ:dl,luminanceCoefficients:cl,outputColorSpaceConfig:{drawingBufferColorSpace:xe}}});var di,Ga=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{di===void 0&&(di=Js("canvas")),di.width=t.width,di.height=t.height;let i=di.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=di}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Js("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let n=i.getImageData(0,0,t.width,t.height),r=n.data;for(let a=0;a<r.length;a++)r[a]=Cn(r[a]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Cn(e[i]/255)*255):e[i]=Cn(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Wh=0,Ks=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Wh++}),this.uuid=ds(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let r;if(Array.isArray(n)){r=[];for(let a=0,o=n.length;a<o;a++)n[a].isDataTexture?r.push(Tr(n[a].image)):r.push(Tr(n[a]))}else r=Tr(n);i.url=r}return e||(t.images[this.uuid]=i),i}};function Tr(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Ga.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Xh=0,Fe=class s extends Fn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,i=ei,n=ei,r=nn,a=ni,o=Je,l=yn,c=s.DEFAULT_ANISOTROPY,h=Ln){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Xh++}),this.uuid=ds(),this.name="",this.source=new Ks(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Xt(0,0),this.repeat=new Xt(1,1),this.center=new Xt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case fa:t.x=t.x-Math.floor(t.x);break;case ei:t.x=t.x<0?0:1;break;case pa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case fa:t.y=t.y-Math.floor(t.y);break;case ei:t.y=t.y<0?0:1;break;case pa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Fe.DEFAULT_IMAGE=null;Fe.DEFAULT_MAPPING=sc;Fe.DEFAULT_ANISOTROPY=1;var Qt=class s{constructor(t=0,e=0,i=0,n=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*n+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*n+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*n+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,r,l=t.elements,c=l[0],h=l[4],f=l[8],u=l[1],p=l[5],m=l[9],A=l[2],g=l[6],d=l[10];if(Math.abs(h-u)<.01&&Math.abs(f-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+u)<.1&&Math.abs(f+A)<.1&&Math.abs(m+g)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,I=(p+1)/2,D=(d+1)/2,b=(h+u)/4,E=(f+A)/4,L=(m+g)/4;return _>I&&_>D?_<.01?(i=0,n=.707106781,r=.707106781):(i=Math.sqrt(_),n=b/i,r=E/i):I>D?I<.01?(i=.707106781,n=0,r=.707106781):(n=Math.sqrt(I),i=b/n,r=L/n):D<.01?(i=.707106781,n=.707106781,r=0):(r=Math.sqrt(D),i=E/r,n=L/r),this.set(i,n,r,e),this}let y=Math.sqrt((g-m)*(g-m)+(f-A)*(f-A)+(u-h)*(u-h));return Math.abs(y)<.001&&(y=1),this.x=(g-m)/y,this.y=(f-A)/y,this.z=(u-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ha=class extends Fn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Qt(0,0,t,e),this.scissorTest=!1,this.viewport=new Qt(0,0,t,e);let n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:nn,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);let r=new Fe(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,r=this.textures.length;n<r;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,n=t.textures.length;i<n;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ks(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},vn=class extends Ha{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},js=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Wa=class extends Fe{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Ke,this.minFilter=Ke,this.wrapR=ei,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Bn=class{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,r,a,o){let l=i[n+0],c=i[n+1],h=i[n+2],f=i[n+3],u=r[a+0],p=r[a+1],m=r[a+2],A=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f;return}if(o===1){t[e+0]=u,t[e+1]=p,t[e+2]=m,t[e+3]=A;return}if(f!==A||l!==u||c!==p||h!==m){let g=1-o,d=l*u+c*p+h*m+f*A,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let D=Math.sqrt(_),b=Math.atan2(D,d*y);g=Math.sin(g*b)/D,o=Math.sin(o*b)/D}let I=o*y;if(l=l*g+u*I,c=c*g+p*I,h=h*g+m*I,f=f*g+A*I,g===1-o){let D=1/Math.sqrt(l*l+c*c+h*h+f*f);l*=D,c*=D,h*=D,f*=D}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,n,r,a){let o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],f=r[a],u=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*f+l*p-c*u,t[e+1]=l*m+h*u+c*f-o*p,t[e+2]=c*m+h*p+o*u-l*f,t[e+3]=h*m-o*f-l*u-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,n=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),f=o(r/2),u=l(i/2),p=l(n/2),m=l(r/2);switch(a){case"XYZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"YXZ":this._x=u*h*f+c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"ZXY":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f-u*p*m;break;case"ZYX":this._x=u*h*f-c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f+u*p*m;break;case"YZX":this._x=u*h*f+c*p*m,this._y=c*p*f+u*h*m,this._z=c*h*m-u*p*f,this._w=c*h*f-u*p*m;break;case"XZY":this._x=u*h*f-c*p*m,this._y=c*p*f-u*h*m,this._z=c*h*m+u*p*f,this._w=c*h*f+u*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],n=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],f=e[10],u=i+o+f;if(u>0){let p=.5/Math.sqrt(u+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-n)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(h-l)/p,this._x=.25*p,this._y=(n+a)/p,this._z=(r+c)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-c)/p,this._x=(n+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-n)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,n=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+n*c-r*l,this._y=n*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-n*o,this._w=a*h-i*o-n*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,n=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+n*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=n,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*n+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),f=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*f+this._w*u,this._x=i*f+this._x*u,this._y=n*f+this._y*u,this._z=r*f+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},U=class s{constructor(t=0,e=0,i=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(fl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(fl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*n,this.y=r[1]*e+r[4]*i+r[7]*n,this.z=r[2]*e+r[5]*i+r[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,n=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*n+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*n+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*n+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*n+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,n=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*n-o*i),h=2*(o*e-r*n),f=2*(r*i-a*e);return this.x=e+l*c+a*f-o*h,this.y=i+l*h+o*c-r*f,this.z=n+l*f+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,n=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n,this.y=r[1]*e+r[5]*i+r[9]*n,this.z=r[2]*e+r[6]*i+r[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,n=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=n*l-r*o,this.y=r*a-i*l,this.z=i*o-n*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Vr.copy(this).projectOnVector(t),this.sub(Vr)}reflect(t){return this.sub(Vr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ve(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Vr=new U,fl=new Bn,si=class{constructor(t=new U(1/0,1/0,1/0),e=new U(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Xe.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Xe.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Xe.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Xe):Xe.fromBufferAttribute(r,a),Xe.applyMatrix4(t.matrixWorld),this.expandByPoint(Xe);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),xs.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),xs.copy(i.boundingBox)),xs.applyMatrix4(t.matrixWorld),this.union(xs)}let n=t.children;for(let r=0,a=n.length;r<a;r++)this.expandByObject(n[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Xe),Xe.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ji),Cs.subVectors(this.max,Ji),fi.subVectors(t.a,Ji),pi.subVectors(t.b,Ji),gi.subVectors(t.c,Ji),En.subVectors(pi,fi),wn.subVectors(gi,pi),Wn.subVectors(fi,gi);let e=[0,-En.z,En.y,0,-wn.z,wn.y,0,-Wn.z,Wn.y,En.z,0,-En.x,wn.z,0,-wn.x,Wn.z,0,-Wn.x,-En.y,En.x,0,-wn.y,wn.x,0,-Wn.y,Wn.x,0];return!Rr(e,fi,pi,gi,Cs)||(e=[1,0,0,0,1,0,0,0,1],!Rr(e,fi,pi,gi,Cs))?!1:(ys.crossVectors(En,wn),e=[ys.x,ys.y,ys.z],Rr(e,fi,pi,gi,Cs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Xe).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Xe).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},cn=[new U,new U,new U,new U,new U,new U,new U,new U],Xe=new U,xs=new si,fi=new U,pi=new U,gi=new U,En=new U,wn=new U,Wn=new U,Ji=new U,Cs=new U,ys=new U,Xn=new U;function Rr(s,t,e,i,n){for(let r=0,a=s.length-3;r<=a;r+=3){Xn.fromArray(s,r);let o=n.x*Math.abs(Xn.x)+n.y*Math.abs(Xn.y)+n.z*Math.abs(Xn.z),l=t.dot(Xn),c=e.dot(Xn),h=i.dot(Xn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Yh=new si,Ki=new U,Pr=new U,Di=class{constructor(t=new U,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Yh.setFromPoints(t).getCenter(i);let n=0;for(let r=0,a=t.length;r<a;r++)n=Math.max(n,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ki.subVectors(t,this.center);let e=Ki.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ki,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ki.copy(t.center).add(Pr)),this.expandByPoint(Ki.copy(t.center).sub(Pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},hn=new U,Lr=new U,vs=new U,Tn=new U,Ur=new U,Is=new U,Dr=new U,Qs=class{constructor(t=new U,e=new U(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,hn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=hn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(hn.copy(this.origin).addScaledVector(this.direction,e),hn.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Lr.copy(t).add(e).multiplyScalar(.5),vs.copy(e).sub(t).normalize(),Tn.copy(this.origin).sub(Lr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(vs),o=Tn.dot(this.direction),l=-Tn.dot(vs),c=Tn.lengthSq(),h=Math.abs(1-a*a),f,u,p,m;if(h>0)if(f=a*l-o,u=a*o-l,m=r*h,f>=0)if(u>=-m)if(u<=m){let A=1/h;f*=A,u*=A,p=f*(f+a*u+2*o)+u*(a*f+u+2*l)+c}else u=r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u=-r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;else u<=-m?(f=Math.max(0,-(-a*r+o)),u=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c):u<=m?(f=0,u=Math.min(Math.max(-r,-l),r),p=u*(u+2*l)+c):(f=Math.max(0,-(a*r+o)),u=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+u*(u+2*l)+c);else u=a>0?-r:r,f=Math.max(0,-(a*u+o)),p=-f*f+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,f),n&&n.copy(Lr).addScaledVector(vs,u),p}intersectSphere(t,e){hn.subVectors(t.center,this.origin);let i=hn.dot(this.direction),n=hn.dot(hn)-i*i,r=t.radius*t.radius;if(n>r)return null;let a=Math.sqrt(r-n),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,f=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,n=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,n=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>n||((r>i||isNaN(i))&&(i=r),(a<n||isNaN(n))&&(n=a),f>=0?(o=(t.min.z-u.z)*f,l=(t.max.z-u.z)*f):(o=(t.max.z-u.z)*f,l=(t.min.z-u.z)*f),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,hn)!==null}intersectTriangle(t,e,i,n,r){Ur.subVectors(e,t),Is.subVectors(i,t),Dr.crossVectors(Ur,Is);let a=this.direction.dot(Dr),o;if(a>0){if(n)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Tn.subVectors(this.origin,t);let l=o*this.direction.dot(Is.crossVectors(Tn,Is));if(l<0)return null;let c=o*this.direction.dot(Ur.cross(Tn));if(c<0||l+c>a)return null;let h=-o*Tn.dot(Dr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class s{constructor(t,e,i,n,r,a,o,l,c,h,f,u,p,m,A,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,r,a,o,l,c,h,f,u,p,m,A,g)}set(t,e,i,n,r,a,o,l,c,h,f,u,p,m,A,g){let d=this.elements;return d[0]=t,d[4]=e,d[8]=i,d[12]=n,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=f,d[14]=u,d[3]=p,d[7]=m,d[11]=A,d[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,n=1/mi.setFromMatrixColumn(t,0).length(),r=1/mi.setFromMatrixColumn(t,1).length(),a=1/mi.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,n=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let u=a*h,p=a*f,m=o*h,A=o*f;e[0]=l*h,e[4]=-l*f,e[8]=c,e[1]=p+m*c,e[5]=u-A*c,e[9]=-o*l,e[2]=A-u*c,e[6]=m+p*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,p=l*f,m=c*h,A=c*f;e[0]=u+A*o,e[4]=m*o-p,e[8]=a*c,e[1]=a*f,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=A+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,p=l*f,m=c*h,A=c*f;e[0]=u-A*o,e[4]=-a*f,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=A-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,p=a*f,m=o*h,A=o*f;e[0]=l*h,e[4]=m*c-p,e[8]=u*c+A,e[1]=l*f,e[5]=A*c+u,e[9]=p*c-m,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=A-u*f,e[8]=m*f+p,e[1]=f,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*f+m,e[10]=u-A*f}else if(t.order==="XZY"){let u=a*l,p=a*c,m=o*l,A=o*c;e[0]=l*h,e[4]=-f,e[8]=c*h,e[1]=u*f+A,e[5]=a*h,e[9]=p*f-m,e[2]=m*f-p,e[6]=o*h,e[10]=A*f+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Zh,t,Jh)}lookAt(t,e,i){let n=this.elements;return De.subVectors(t,e),De.lengthSq()===0&&(De.z=1),De.normalize(),Vn.crossVectors(i,De),Vn.lengthSq()===0&&(Math.abs(i.z)===1?De.x+=1e-4:De.z+=1e-4,De.normalize(),Vn.crossVectors(i,De)),Vn.normalize(),_s.crossVectors(De,Vn),n[0]=Vn.x,n[4]=_s.x,n[8]=De.x,n[1]=Vn.y,n[5]=_s.y,n[9]=De.y,n[2]=Vn.z,n[6]=_s.z,n[10]=De.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,n=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],f=i[5],u=i[9],p=i[13],m=i[2],A=i[6],g=i[10],d=i[14],y=i[3],_=i[7],I=i[11],D=i[15],b=n[0],E=n[4],L=n[8],M=n[12],v=n[1],w=n[5],z=n[9],O=n[13],G=n[2],J=n[6],H=n[10],$=n[14],k=n[3],it=n[7],ct=n[11],yt=n[15];return r[0]=a*b+o*v+l*G+c*k,r[4]=a*E+o*w+l*J+c*it,r[8]=a*L+o*z+l*H+c*ct,r[12]=a*M+o*O+l*$+c*yt,r[1]=h*b+f*v+u*G+p*k,r[5]=h*E+f*w+u*J+p*it,r[9]=h*L+f*z+u*H+p*ct,r[13]=h*M+f*O+u*$+p*yt,r[2]=m*b+A*v+g*G+d*k,r[6]=m*E+A*w+g*J+d*it,r[10]=m*L+A*z+g*H+d*ct,r[14]=m*M+A*O+g*$+d*yt,r[3]=y*b+_*v+I*G+D*k,r[7]=y*E+_*w+I*J+D*it,r[11]=y*L+_*z+I*H+D*ct,r[15]=y*M+_*O+I*$+D*yt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],n=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],f=t[6],u=t[10],p=t[14],m=t[3],A=t[7],g=t[11],d=t[15];return m*(+r*l*f-n*c*f-r*o*u+i*c*u+n*o*p-i*l*p)+A*(+e*l*p-e*c*u+r*a*u-n*a*p+n*c*h-r*l*h)+g*(+e*c*f-e*o*p-r*a*f+i*a*p+r*o*h-i*c*h)+d*(-n*o*h-e*l*f+e*o*u+n*a*f-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],n=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],f=t[9],u=t[10],p=t[11],m=t[12],A=t[13],g=t[14],d=t[15],y=f*g*c-A*u*c+A*l*p-o*g*p-f*l*d+o*u*d,_=m*u*c-h*g*c-m*l*p+a*g*p+h*l*d-a*u*d,I=h*A*c-m*f*c+m*o*p-a*A*p-h*o*d+a*f*d,D=m*f*l-h*A*l-m*o*u+a*A*u+h*o*g-a*f*g,b=e*y+i*_+n*I+r*D;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/b;return t[0]=y*E,t[1]=(A*u*r-f*g*r-A*n*p+i*g*p+f*n*d-i*u*d)*E,t[2]=(o*g*r-A*l*r+A*n*c-i*g*c-o*n*d+i*l*d)*E,t[3]=(f*l*r-o*u*r-f*n*c+i*u*c+o*n*p-i*l*p)*E,t[4]=_*E,t[5]=(h*g*r-m*u*r+m*n*p-e*g*p-h*n*d+e*u*d)*E,t[6]=(m*l*r-a*g*r-m*n*c+e*g*c+a*n*d-e*l*d)*E,t[7]=(a*u*r-h*l*r+h*n*c-e*u*c-a*n*p+e*l*p)*E,t[8]=I*E,t[9]=(m*f*r-h*A*r-m*i*p+e*A*p+h*i*d-e*f*d)*E,t[10]=(a*A*r-m*o*r+m*i*c-e*A*c-a*i*d+e*o*d)*E,t[11]=(h*o*r-a*f*r-h*i*c+e*f*c+a*i*p-e*o*p)*E,t[12]=D*E,t[13]=(h*A*n-m*f*n+m*i*u-e*A*u-h*i*g+e*f*g)*E,t[14]=(m*o*n-a*A*n-m*i*l+e*A*l+a*i*g-e*o*g)*E,t[15]=(a*f*n-h*o*n+h*i*l-e*f*l-a*i*u+e*o*u)*E,this}scale(t){let e=this.elements,i=t.x,n=t.y,r=t.z;return e[0]*=i,e[4]*=n,e[8]*=r,e[1]*=i,e[5]*=n,e[9]*=r,e[2]*=i,e[6]*=n,e[10]*=r,e[3]*=i,e[7]*=n,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),n=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*a,0,c*l-n*o,h*l+n*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,r,a){return this.set(1,i,r,0,t,1,a,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){let n=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,f=o+o,u=r*c,p=r*h,m=r*f,A=a*h,g=a*f,d=o*f,y=l*c,_=l*h,I=l*f,D=i.x,b=i.y,E=i.z;return n[0]=(1-(A+d))*D,n[1]=(p+I)*D,n[2]=(m-_)*D,n[3]=0,n[4]=(p-I)*b,n[5]=(1-(u+d))*b,n[6]=(g+y)*b,n[7]=0,n[8]=(m+_)*E,n[9]=(g-y)*E,n[10]=(1-(u+A))*E,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){let n=this.elements,r=mi.set(n[0],n[1],n[2]).length(),a=mi.set(n[4],n[5],n[6]).length(),o=mi.set(n[8],n[9],n[10]).length();this.determinant()<0&&(r=-r),t.x=n[12],t.y=n[13],t.z=n[14],Ye.copy(this);let c=1/r,h=1/a,f=1/o;return Ye.elements[0]*=c,Ye.elements[1]*=c,Ye.elements[2]*=c,Ye.elements[4]*=h,Ye.elements[5]*=h,Ye.elements[6]*=h,Ye.elements[8]*=f,Ye.elements[9]*=f,Ye.elements[10]*=f,e.setFromRotationMatrix(Ye),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,n,r,a,o=xn){let l=this.elements,c=2*r/(e-t),h=2*r/(i-n),f=(e+t)/(e-t),u=(i+n)/(i-n),p,m;if(o===xn)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===Zs)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,r,a,o=xn){let l=this.elements,c=1/(e-t),h=1/(i-n),f=1/(a-r),u=(e+t)*c,p=(i+n)*h,m,A;if(o===xn)m=(a+r)*f,A=-2*f;else if(o===Zs)m=r*f,A=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=A,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},mi=new U,Ye=new ce,Zh=new U(0,0,0),Jh=new U(1,1,1),Vn=new U,_s=new U,De=new U,pl=new ce,gl=new Bn,sn=class s{constructor(t=0,e=0,i=0,n=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let n=t.elements,r=n[0],a=n[4],o=n[8],l=n[1],c=n[5],h=n[9],f=n[2],u=n[6],p=n[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(u,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return pl.makeRotationFromQuaternion(t),this.setFromRotationMatrix(pl,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gl.setFromEuler(this),this.setFromQuaternion(gl,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};sn.DEFAULT_ORDER="XYZ";var $s=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Kh=0,ml=new U,Ai=new Bn,un=new ce,Ms=new U,ji=new U,jh=new U,Qh=new Bn,Al=new U(1,0,0),xl=new U(0,1,0),Cl=new U(0,0,1),yl={type:"added"},$h={type:"removed"},xi={type:"childadded",child:null},Nr={type:"childremoved",child:null},be=class s extends Fn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Kh++}),this.uuid=ds(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new U,e=new sn,i=new Bn,n=new U(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new ce},normalMatrix:{value:new Lt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new $s,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(Al,t)}rotateY(t){return this.rotateOnAxis(xl,t)}rotateZ(t){return this.rotateOnAxis(Cl,t)}translateOnAxis(t,e){return ml.copy(t).applyQuaternion(this.quaternion),this.position.add(ml.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Al,t)}translateY(t){return this.translateOnAxis(xl,t)}translateZ(t){return this.translateOnAxis(Cl,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(un.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ms.copy(t):Ms.set(t,e,i);let n=this.parent;this.updateWorldMatrix(!0,!1),ji.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?un.lookAt(ji,Ms,this.up):un.lookAt(Ms,ji,this.up),this.quaternion.setFromRotationMatrix(un),n&&(un.extractRotation(n.matrixWorld),Ai.setFromRotationMatrix(un),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(yl),xi.child=t,this.dispatchEvent(xi),xi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($h),Nr.child=t,this.dispatchEvent(Nr),Nr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),un.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),un.multiply(t.parent.matrixWorld)),t.applyMatrix4(un),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(yl),xi.child=t,this.dispatchEvent(xi),xi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,t,jh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ji,Qh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let n=this.children;for(let r=0,a=n.length;r<a;r++)n[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let f=l[c];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));n.material=o}else n.material=r(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];n.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),f=a(t.shapes),u=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),f.length>0&&(i.shapes=f),u.length>0&&(i.skeletons=u),p.length>0&&(i.animations=p),m.length>0&&(i.nodes=m)}return i.object=n,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let n=t.children[i];this.add(n.clone())}return this}};be.DEFAULT_UP=new U(0,1,0);be.DEFAULT_MATRIX_AUTO_UPDATE=!0;be.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ze=new U,dn=new U,Fr=new U,fn=new U,Ci=new U,yi=new U,vl=new U,Br=new U,Or=new U,zr=new U,qr=new Qt,kr=new Qt,Gr=new Qt,$n=class s{constructor(t=new U,e=new U,i=new U){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),Ze.subVectors(t,e),n.cross(Ze);let r=n.lengthSq();return r>0?n.multiplyScalar(1/Math.sqrt(r)):n.set(0,0,0)}static getBarycoord(t,e,i,n,r){Ze.subVectors(n,e),dn.subVectors(i,e),Fr.subVectors(t,e);let a=Ze.dot(Ze),o=Ze.dot(dn),l=Ze.dot(Fr),c=dn.dot(dn),h=dn.dot(Fr),f=a*c-o*o;if(f===0)return r.set(0,0,0),null;let u=1/f,p=(c*l-o*h)*u,m=(a*h-o*l)*u;return r.set(1-p-m,m,p)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,fn)===null?!1:fn.x>=0&&fn.y>=0&&fn.x+fn.y<=1}static getInterpolation(t,e,i,n,r,a,o,l){return this.getBarycoord(t,e,i,n,fn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,fn.x),l.addScaledVector(a,fn.y),l.addScaledVector(o,fn.z),l)}static getInterpolatedAttribute(t,e,i,n,r,a){return qr.setScalar(0),kr.setScalar(0),Gr.setScalar(0),qr.fromBufferAttribute(t,e),kr.fromBufferAttribute(t,i),Gr.fromBufferAttribute(t,n),a.setScalar(0),a.addScaledVector(qr,r.x),a.addScaledVector(kr,r.y),a.addScaledVector(Gr,r.z),a}static isFrontFacing(t,e,i,n){return Ze.subVectors(i,e),dn.subVectors(t,e),Ze.cross(dn).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ze.subVectors(this.c,this.b),dn.subVectors(this.a,this.b),Ze.cross(dn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,r){return s.getInterpolation(t,this.a,this.b,this.c,e,i,n,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,n=this.b,r=this.c,a,o;Ci.subVectors(n,i),yi.subVectors(r,i),Br.subVectors(t,i);let l=Ci.dot(Br),c=yi.dot(Br);if(l<=0&&c<=0)return e.copy(i);Or.subVectors(t,n);let h=Ci.dot(Or),f=yi.dot(Or);if(h>=0&&f<=h)return e.copy(n);let u=l*f-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Ci,a);zr.subVectors(t,r);let p=Ci.dot(zr),m=yi.dot(zr);if(m>=0&&p<=m)return e.copy(r);let A=p*c-l*m;if(A<=0&&c>=0&&m<=0)return o=c/(c-m),e.copy(i).addScaledVector(yi,o);let g=h*m-p*f;if(g<=0&&f-h>=0&&p-m>=0)return vl.subVectors(r,n),o=(f-h)/(f-h+(p-m)),e.copy(n).addScaledVector(vl,o);let d=1/(g+A+u);return a=A*d,o=u*d,e.copy(i).addScaledVector(Ci,a).addScaledVector(yi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},xc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rn={h:0,s:0,l:0},Ss={h:0,s:0,l:0};function Hr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Bt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=xe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ht.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Ht.workingColorSpace){if(t=zh(t,1),e=Ve(e,0,1),i=Ve(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Hr(a,r,t+1/3),this.g=Hr(a,r,t),this.b=Hr(a,r,t-1/3)}return Ht.toWorkingColorSpace(this,n),this}setStyle(t,e=xe){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=n[1],o=n[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=n[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=xe){let i=xc[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Cn(t.r),this.g=Cn(t.g),this.b=Cn(t.b),this}copyLinearToSRGB(t){return this.r=wi(t.r),this.g=wi(t.g),this.b=wi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=xe){return Ht.fromWorkingColorSpace(Me.copy(this),t),Math.round(Ve(Me.r*255,0,255))*65536+Math.round(Ve(Me.g*255,0,255))*256+Math.round(Ve(Me.b*255,0,255))}getHexString(t=xe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(Me.copy(this),e);let i=Me.r,n=Me.g,r=Me.b,a=Math.max(i,n,r),o=Math.min(i,n,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let f=a-o;switch(c=h<=.5?f/(a+o):f/(2-a-o),a){case i:l=(n-r)/f+(n<r?6:0);break;case n:l=(r-i)/f+2;break;case r:l=(i-n)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(Me.copy(this),e),t.r=Me.r,t.g=Me.g,t.b=Me.b,t}getStyle(t=xe){Ht.fromWorkingColorSpace(Me.copy(this),t);let e=Me.r,i=Me.g,n=Me.b;return t!==xe?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL(Rn),this.setHSL(Rn.h+t,Rn.s+e,Rn.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Rn),t.getHSL(Ss);let i=Er(Rn.h,Ss.h,e),n=Er(Rn.s,Ss.s,e),r=Er(Rn.l,Ss.l,e);return this.setHSL(i,n,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,n=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*n,this.g=r[1]*e+r[4]*i+r[7]*n,this.b=r[2]*e+r[5]*i+r[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Me=new Bt;Bt.NAMES=xc;var tu=0,On=class extends Fn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:tu++}),this.uuid=ds(),this.name="",this.blending=bi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=na,this.blendDst=ia,this.blendEquation=Qn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Vi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ui,this.stencilZFail=ui,this.stencilZPass=ui,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==bi&&(i.blending=this.blending),this.side!==Nn&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==na&&(i.blendSrc=this.blendSrc),this.blendDst!==ia&&(i.blendDst=this.blendDst),this.blendEquation!==Qn&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Vi&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sl&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ui&&(i.stencilFail=this.stencilFail),this.stencilZFail!==ui&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==ui&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=n(t.textures),a=n(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let n=e.length;i=new Array(n);for(let r=0;r!==n;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},tr=class extends On{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.combine=ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var fe=new U,bs=new Xt,Pe=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rl,this.updateRanges=[],this.gpuType=An,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,r=this.itemSize;n<r;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)bs.fromBufferAttribute(this,e),bs.applyMatrix3(t),this.setXY(e,bs.x,bs.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix3(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyMatrix4(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.applyNormalMatrix(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)fe.fromBufferAttribute(this,e),fe.transformDirection(t),this.setXYZ(e,fe.x,fe.y,fe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Zi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Te(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Zi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Zi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Zi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Zi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Te(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,r){return t*=this.itemSize,this.normalized&&(e=Te(e,this.array),i=Te(i,this.array),n=Te(n,this.array),r=Te(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var er=class extends Pe{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var nr=class extends Pe{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Ce=class extends Pe{constructor(t,e,i){super(new Float32Array(t),e,i)}},eu=0,ke=new ce,Wr=new be,vi=new U,Ne=new si,Qi=new si,Ae=new U,Be=class s extends Fn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eu++}),this.uuid=ds(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Ac(t)?nr:er)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new Lt().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ke.makeRotationFromQuaternion(t),this.applyMatrix4(ke),this}rotateX(t){return ke.makeRotationX(t),this.applyMatrix4(ke),this}rotateY(t){return ke.makeRotationY(t),this.applyMatrix4(ke),this}rotateZ(t){return ke.makeRotationZ(t),this.applyMatrix4(ke),this}translate(t,e,i){return ke.makeTranslation(t,e,i),this.applyMatrix4(ke),this}scale(t,e,i){return ke.makeScale(t,e,i),this.applyMatrix4(ke),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(vi).negate(),this.translate(vi.x,vi.y,vi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let i=[];for(let n=0,r=t.length;n<r;n++){let a=t[n];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ce(i,3))}else{for(let i=0,n=e.count;i<n;i++){let r=t[i];e.setXYZ(i,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new U(-1/0,-1/0,-1/0),new U(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){let r=e[i];Ne.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ne.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ne.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ne.min),this.boundingBox.expandByPoint(Ne.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new U,1/0);return}if(t){let i=this.boundingSphere.center;if(Ne.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Qi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ne.min,Qi.min),Ne.expandByPoint(Ae),Ae.addVectors(Ne.max,Qi.max),Ne.expandByPoint(Ae)):(Ne.expandByPoint(Qi.min),Ne.expandByPoint(Qi.max))}Ne.getCenter(i);let n=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),n=Math.max(n,i.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(vi.fromBufferAttribute(t,c),Ae.add(vi)),n=Math.max(n,i.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,n=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Pe(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new U,l[L]=new U;let c=new U,h=new U,f=new U,u=new Xt,p=new Xt,m=new Xt,A=new U,g=new U;function d(L,M,v){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,M),f.fromBufferAttribute(i,v),u.fromBufferAttribute(r,L),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,v),h.sub(c),f.sub(c),p.sub(u),m.sub(u);let w=1/(p.x*m.y-m.x*p.y);isFinite(w)&&(A.copy(h).multiplyScalar(m.y).addScaledVector(f,-p.y).multiplyScalar(w),g.copy(f).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(w),o[L].add(A),o[M].add(A),o[v].add(A),l[L].add(g),l[M].add(g),l[v].add(g))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let L=0,M=y.length;L<M;++L){let v=y[L],w=v.start,z=v.count;for(let O=w,G=w+z;O<G;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new U,I=new U,D=new U,b=new U;function E(L){D.fromBufferAttribute(n,L),b.copy(D);let M=o[L];_.copy(M),_.sub(D.multiplyScalar(D.dot(M))).normalize(),I.crossVectors(b,M);let w=I.dot(l[L])<0?-1:1;a.setXYZW(L,_.x,_.y,_.z,w)}for(let L=0,M=y.length;L<M;++L){let v=y[L],w=v.start,z=v.count;for(let O=w,G=w+z;O<G;O+=3)E(t.getX(O+0)),E(t.getX(O+1)),E(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Pe(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,p=i.count;u<p;u++)i.setXYZ(u,0,0,0);let n=new U,r=new U,a=new U,o=new U,l=new U,c=new U,h=new U,f=new U;if(t)for(let u=0,p=t.count;u<p;u+=3){let m=t.getX(u+0),A=t.getX(u+1),g=t.getX(u+2);n.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,A),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(A,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let u=0,p=e.count;u<p;u+=3)n.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),f.subVectors(n,r),h.cross(f),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,f=o.normalized,u=new c.constructor(l.length*h),p=0,m=0;for(let A=0,g=l.length;A<g;A++){o.isInterleavedBufferAttribute?p=l[A]*o.data.stride+o.offset:p=l[A]*h;for(let d=0;d<h;d++)u[m++]=c[p++]}return new Pe(u,h,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,i=this.index.array,n=this.attributes;for(let o in n){let l=n[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,f=c.length;h<f;h++){let u=c[h],p=t(u,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let n={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let f=0,u=c.length;f<u;f++){let p=c[f];h.push(p.toJSON(t.data))}h.length>0&&(n[l]=h,r=!0)}r&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let n=t.attributes;for(let c in n){let h=n[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],f=r[c];for(let u=0,p=f.length;u<p;u++)h.push(f[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let f=a[c];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Il=new ce,Yn=new Qs,Es=new Di,_l=new U,ws=new U,Ts=new U,Vs=new U,Xr=new U,Rs=new U,Ml=new U,Ps=new U,de=class extends be{constructor(t=new Be,e=new tr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,n=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(n,t);let o=this.morphTargetInfluences;if(r&&o){Rs.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],f=r[l];h!==0&&(Xr.fromBufferAttribute(f,t),a?Rs.addScaledVector(Xr,h):Rs.addScaledVector(Xr.sub(e),h))}e.add(Rs)}return e}raycast(t,e){let i=this.geometry,n=this.material,r=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Es.copy(i.boundingSphere),Es.applyMatrix4(r),Yn.copy(t.ray).recast(t.near),!(Es.containsPoint(Yn.origin)===!1&&(Yn.intersectSphere(Es,_l)===null||Yn.origin.distanceToSquared(_l)>(t.far-t.near)**2))&&(Il.copy(r).invert(),Yn.copy(t.ray).applyMatrix4(Il),!(i.boundingBox!==null&&Yn.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Yn)))}_computeIntersections(t,e,i){let n,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,f=r.attributes.normal,u=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=u.length;m<A;m++){let g=u[m],d=a[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let I=y,D=_;I<D;I+=3){let b=o.getX(I),E=o.getX(I+1),L=o.getX(I+2);n=Ls(this,d,t,i,c,h,f,b,E,L),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let g=m,d=A;g<d;g+=3){let y=o.getX(g),_=o.getX(g+1),I=o.getX(g+2);n=Ls(this,a,t,i,c,h,f,y,_,I),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,A=u.length;m<A;m++){let g=u[m],d=a[g.materialIndex],y=Math.max(g.start,p.start),_=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let I=y,D=_;I<D;I+=3){let b=I,E=I+1,L=I+2;n=Ls(this,d,t,i,c,h,f,b,E,L),n&&(n.faceIndex=Math.floor(I/3),n.face.materialIndex=g.materialIndex,e.push(n))}}else{let m=Math.max(0,p.start),A=Math.min(l.count,p.start+p.count);for(let g=m,d=A;g<d;g+=3){let y=g,_=g+1,I=g+2;n=Ls(this,a,t,i,c,h,f,y,_,I),n&&(n.faceIndex=Math.floor(g/3),e.push(n))}}}};function nu(s,t,e,i,n,r,a,o){let l;if(t.side===Re?l=i.intersectTriangle(a,r,n,!0,o):l=i.intersectTriangle(n,r,a,t.side===Nn,o),l===null)return null;Ps.copy(o),Ps.applyMatrix4(s.matrixWorld);let c=e.ray.origin.distanceTo(Ps);return c<e.near||c>e.far?null:{distance:c,point:Ps.clone(),object:s}}function Ls(s,t,e,i,n,r,a,o,l,c){s.getVertexPosition(o,ws),s.getVertexPosition(l,Ts),s.getVertexPosition(c,Vs);let h=nu(s,t,e,i,ws,Ts,Vs,Ml);if(h){let f=new U;$n.getBarycoord(Ml,ws,Ts,Vs,f),n&&(h.uv=$n.getInterpolatedAttribute(n,o,l,c,f,new Xt)),r&&(h.uv1=$n.getInterpolatedAttribute(r,o,l,c,f,new Xt)),a&&(h.normal=$n.getInterpolatedAttribute(a,o,l,c,f,new U),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new U,materialIndex:0};$n.getNormal(ws,Ts,Vs,u.normal),h.face=u,h.barycoord=f}return h}var Ge=class s extends Be{constructor(t=1,e=1,i=1,n=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:r,depthSegments:a};let o=this;n=Math.floor(n),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],f=[],u=0,p=0;m("z","y","x",-1,-1,i,e,t,a,r,0),m("z","y","x",1,-1,i,e,-t,a,r,1),m("x","z","y",1,1,t,i,e,n,a,2),m("x","z","y",1,-1,t,i,-e,n,a,3),m("x","y","z",1,-1,t,e,i,n,r,4),m("x","y","z",-1,-1,t,e,-i,n,r,5),this.setIndex(l),this.setAttribute("position",new Ce(c,3)),this.setAttribute("normal",new Ce(h,3)),this.setAttribute("uv",new Ce(f,2));function m(A,g,d,y,_,I,D,b,E,L,M){let v=I/E,w=D/L,z=I/2,O=D/2,G=b/2,J=E+1,H=L+1,$=0,k=0,it=new U;for(let ct=0;ct<H;ct++){let yt=ct*w-O;for(let Nt=0;Nt<J;Nt++){let $t=Nt*v-z;it[A]=$t*y,it[g]=yt*_,it[d]=G,c.push(it.x,it.y,it.z),it[A]=0,it[g]=0,it[d]=b>0?1:-1,h.push(it.x,it.y,it.z),f.push(Nt/E),f.push(1-ct/L),$+=1}}for(let ct=0;ct<L;ct++)for(let yt=0;yt<E;yt++){let Nt=u+yt+J*ct,$t=u+yt+J*(ct+1),X=u+(yt+1)+J*(ct+1),tt=u+(yt+1)+J*ct;l.push(Nt,$t,tt),l.push($t,X,tt),k+=6}o.addGroup(p,k,M),p+=k,u+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ni(s){let t={};for(let e in s){t[e]={};for(let i in s[e]){let n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function Ee(s){let t={};for(let e=0;e<s.length;e++){let i=Ni(s[e]);for(let n in i)t[n]=i[n]}return t}function iu(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function Cc(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}var su={clone:Ni,merge:Ee},ru=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,au=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rn=class extends On{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ru,this.fragmentShader=au,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ni(t.uniforms),this.uniformsGroups=iu(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let n in this.uniforms){let a=this.uniforms[n].value;a&&a.isTexture?e.uniforms[n]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[n]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[n]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[n]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[n]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[n]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[n]={type:"m4",value:a.toArray()}:e.uniforms[n]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},ir=class extends be{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=xn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pn=new U,Sl=new Xt,bl=new Xt,Se=class extends ir{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ka*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ka*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Pn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z),Pn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Pn.x,Pn.y).multiplyScalar(-t/Pn.z)}getViewSize(t,e){return this.getViewBounds(t,Sl,bl),e.subVectors(bl,Sl)}setViewOffset(t,e,i,n,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(br*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,r=-.5*n,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*n/l,e-=a.offsetY*i/c,n*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ii=-90,_i=1,Xa=class extends be{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let n=new Se(Ii,_i,t,e);n.layers=this.layers,this.add(n);let r=new Se(Ii,_i,t,e);r.layers=this.layers,this.add(r);let a=new Se(Ii,_i,t,e);a.layers=this.layers,this.add(a);let o=new Se(Ii,_i,t,e);o.layers=this.layers,this.add(o);let l=new Se(Ii,_i,t,e);l.layers=this.layers,this.add(l);let c=new Se(Ii,_i,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,n,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===xn)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Zs)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,f=t.getRenderTarget(),u=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,r),t.setRenderTarget(i,1,n),t.render(e,a),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=A,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(f,u,p),t.xr.enabled=m,i.texture.needsPMREMUpdate=!0}},sr=class extends Fe{constructor(t,e,i,n,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Ri,super(t,e,i,n,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ya=class extends vn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new sr(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:nn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},n=new Ge(5,5,5),r=new rn({name:"CubemapFromEquirect",uniforms:Ni(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Re,blending:Un});r.uniforms.tEquirect.value=e;let a=new de(n,r),o=e.minFilter;return e.minFilter===ni&&(e.minFilter=nn),new Xa(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,n){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,n);t.setRenderTarget(r)}},Yr=new U,ou=new U,lu=new Lt,gn=class{constructor(t=new U(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let n=Yr.subVectors(i,e).cross(ou.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Yr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/n;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||lu.getNormalMatrix(t),n=this.coplanarPoint(Yr).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Zn=new Di,Us=new U,ss=class{constructor(t=new gn,e=new gn,i=new gn,n=new gn,r=new gn,a=new gn){this.planes=[t,e,i,n,r,a]}set(t,e,i,n,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=xn){let i=this.planes,n=t.elements,r=n[0],a=n[1],o=n[2],l=n[3],c=n[4],h=n[5],f=n[6],u=n[7],p=n[8],m=n[9],A=n[10],g=n[11],d=n[12],y=n[13],_=n[14],I=n[15];if(i[0].setComponents(l-r,u-c,g-p,I-d).normalize(),i[1].setComponents(l+r,u+c,g+p,I+d).normalize(),i[2].setComponents(l+a,u+h,g+m,I+y).normalize(),i[3].setComponents(l-a,u-h,g-m,I-y).normalize(),i[4].setComponents(l-o,u-f,g-A,I-_).normalize(),e===xn)i[5].setComponents(l+o,u+f,g+A,I+_).normalize();else if(e===Zs)i[5].setComponents(o,f,A,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Zn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Zn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Zn)}intersectsSprite(t){return Zn.center.set(0,0,0),Zn.radius=.7071067811865476,Zn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Zn)}intersectsSphere(t){let e=this.planes,i=t.center,n=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let n=e[i];if(Us.x=n.normal.x>0?t.max.x:t.min.x,Us.y=n.normal.y>0?t.max.y:t.min.y,Us.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Us)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function yc(){let s=null,t=!1,e=null,i=null;function n(r,a){e(r,a),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function cu(s){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,f=c.byteLength,u=s.createBuffer();s.bindBuffer(l,u),s.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=s.SHORT;else if(c instanceof Uint32Array)p=s.UNSIGNED_INT;else if(c instanceof Int32Array)p=s.INT;else if(c instanceof Int8Array)p=s.BYTE;else if(c instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:u,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:f}}function i(o,l,c){let h=l.array,f=l.updateRanges;if(s.bindBuffer(c,o),f.length===0)s.bufferSubData(c,0,h);else{f.sort((p,m)=>p.start-m.start);let u=0;for(let p=1;p<f.length;p++){let m=f[u],A=f[p];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++u,f[u]=A)}f.length=u+1;for(let p=0,m=f.length;p<m;p++){let A=f[p];s.bufferSubData(c,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:r,update:a}}var Fi=class s extends Be{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,f=t/o,u=e/l,p=[],m=[],A=[],g=[];for(let d=0;d<h;d++){let y=d*u-a;for(let _=0;_<c;_++){let I=_*f-r;m.push(I,-y,0),A.push(0,0,1),g.push(_/o),g.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let _=y+c*d,I=y+c*(d+1),D=y+1+c*(d+1),b=y+1+c*d;p.push(_,I,b),p.push(I,D,b)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(A,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},hu=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,uu=`#ifdef USE_ALPHAHASH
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
#endif`,du=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,fu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,pu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,gu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,mu=`#ifdef USE_AOMAP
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
#endif`,Au=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,xu=`#ifdef USE_BATCHING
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
#endif`,Cu=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,yu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,vu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Iu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,_u=`#ifdef USE_IRIDESCENCE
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
#endif`,Mu=`#ifdef USE_BUMPMAP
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
#endif`,Su=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Eu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tu=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Ru=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Lu=`#define PI 3.141592653589793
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
} // validated`,Uu=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Du=`vec3 transformedNormal = objectNormal;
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
#endif`,Nu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Fu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Bu=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ou=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,zu="gl_FragColor = linearToOutputTexel( gl_FragColor );",qu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ku=`#ifdef USE_ENVMAP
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
#endif`,Gu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Xu=`#ifdef USE_ENVMAP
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
#endif`,Yu=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Zu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Ju=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ku=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ju=`#ifdef USE_GRADIENTMAP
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
}`,Qu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,$u=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,td=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ed=`uniform bool receiveShadow;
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
#endif`,nd=`#ifdef USE_ENVMAP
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
#endif`,id=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,sd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,rd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,ad=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,od=`PhysicalMaterial material;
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
#endif`,ld=`struct PhysicalMaterial {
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
}`,cd=`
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
#endif`,hd=`#if defined( RE_IndirectDiffuse )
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
#endif`,ud=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,dd=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,fd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,pd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,gd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,md=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ad=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,xd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Cd=`#if defined( USE_POINTS_UV )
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
#endif`,yd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,vd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Id=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,_d=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Md=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Sd=`#ifdef USE_MORPHTARGETS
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
#endif`,bd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ed=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Td=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Vd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pd=`#ifdef USE_NORMALMAP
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
#endif`,Ld=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ud=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Nd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Bd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Od=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,zd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,qd=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Gd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Wd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Yd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Zd=`float getShadowMask() {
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
}`,Jd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Kd=`#ifdef USE_SKINNING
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
#endif`,jd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Qd=`#ifdef USE_SKINNING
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
#endif`,$d=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,tf=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ef=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,nf=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,sf=`#ifdef USE_TRANSMISSION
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
#endif`,rf=`#ifdef USE_TRANSMISSION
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
#endif`,af=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,of=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,lf=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,cf=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,hf=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,uf=`uniform sampler2D t2D;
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
}`,df=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,ff=`#ifdef ENVMAP_TYPE_CUBE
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
}`,pf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,gf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,mf=`#include <common>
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
}`,Af=`#if DEPTH_PACKING == 3200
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
}`,xf=`#define DISTANCE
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
}`,Cf=`#define DISTANCE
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
}`,yf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,If=`uniform float scale;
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
}`,_f=`uniform vec3 diffuse;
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
}`,Mf=`#include <common>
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
}`,Sf=`uniform vec3 diffuse;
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
}`,bf=`#define LAMBERT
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
}`,Ef=`#define LAMBERT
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
}`,wf=`#define MATCAP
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
}`,Tf=`#define MATCAP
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
}`,Vf=`#define NORMAL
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
}`,Rf=`#define NORMAL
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
}`,Pf=`#define PHONG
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
}`,Lf=`#define PHONG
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
}`,Uf=`#define STANDARD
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
}`,Df=`#define STANDARD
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
}`,Nf=`#define TOON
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
}`,Ff=`#define TOON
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
}`,Bf=`uniform float size;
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
}`,Of=`uniform vec3 diffuse;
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
}`,zf=`#include <common>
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
}`,qf=`uniform vec3 color;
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
}`,kf=`uniform float rotation;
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
}`,Gf=`uniform vec3 diffuse;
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
}`,Dt={alphahash_fragment:hu,alphahash_pars_fragment:uu,alphamap_fragment:du,alphamap_pars_fragment:fu,alphatest_fragment:pu,alphatest_pars_fragment:gu,aomap_fragment:mu,aomap_pars_fragment:Au,batching_pars_vertex:xu,batching_vertex:Cu,begin_vertex:yu,beginnormal_vertex:vu,bsdfs:Iu,iridescence_fragment:_u,bumpmap_pars_fragment:Mu,clipping_planes_fragment:Su,clipping_planes_pars_fragment:bu,clipping_planes_pars_vertex:Eu,clipping_planes_vertex:wu,color_fragment:Tu,color_pars_fragment:Vu,color_pars_vertex:Ru,color_vertex:Pu,common:Lu,cube_uv_reflection_fragment:Uu,defaultnormal_vertex:Du,displacementmap_pars_vertex:Nu,displacementmap_vertex:Fu,emissivemap_fragment:Bu,emissivemap_pars_fragment:Ou,colorspace_fragment:zu,colorspace_pars_fragment:qu,envmap_fragment:ku,envmap_common_pars_fragment:Gu,envmap_pars_fragment:Hu,envmap_pars_vertex:Wu,envmap_physical_pars_fragment:nd,envmap_vertex:Xu,fog_vertex:Yu,fog_pars_vertex:Zu,fog_fragment:Ju,fog_pars_fragment:Ku,gradientmap_pars_fragment:ju,lightmap_pars_fragment:Qu,lights_lambert_fragment:$u,lights_lambert_pars_fragment:td,lights_pars_begin:ed,lights_toon_fragment:id,lights_toon_pars_fragment:sd,lights_phong_fragment:rd,lights_phong_pars_fragment:ad,lights_physical_fragment:od,lights_physical_pars_fragment:ld,lights_fragment_begin:cd,lights_fragment_maps:hd,lights_fragment_end:ud,logdepthbuf_fragment:dd,logdepthbuf_pars_fragment:fd,logdepthbuf_pars_vertex:pd,logdepthbuf_vertex:gd,map_fragment:md,map_pars_fragment:Ad,map_particle_fragment:xd,map_particle_pars_fragment:Cd,metalnessmap_fragment:yd,metalnessmap_pars_fragment:vd,morphinstance_vertex:Id,morphcolor_vertex:_d,morphnormal_vertex:Md,morphtarget_pars_vertex:Sd,morphtarget_vertex:bd,normal_fragment_begin:Ed,normal_fragment_maps:wd,normal_pars_fragment:Td,normal_pars_vertex:Vd,normal_vertex:Rd,normalmap_pars_fragment:Pd,clearcoat_normal_fragment_begin:Ld,clearcoat_normal_fragment_maps:Ud,clearcoat_pars_fragment:Dd,iridescence_pars_fragment:Nd,opaque_fragment:Fd,packing:Bd,premultiplied_alpha_fragment:Od,project_vertex:zd,dithering_fragment:qd,dithering_pars_fragment:kd,roughnessmap_fragment:Gd,roughnessmap_pars_fragment:Hd,shadowmap_pars_fragment:Wd,shadowmap_pars_vertex:Xd,shadowmap_vertex:Yd,shadowmask_pars_fragment:Zd,skinbase_vertex:Jd,skinning_pars_vertex:Kd,skinning_vertex:jd,skinnormal_vertex:Qd,specularmap_fragment:$d,specularmap_pars_fragment:tf,tonemapping_fragment:ef,tonemapping_pars_fragment:nf,transmission_fragment:sf,transmission_pars_fragment:rf,uv_pars_fragment:af,uv_pars_vertex:of,uv_vertex:lf,worldpos_vertex:cf,background_vert:hf,background_frag:uf,backgroundCube_vert:df,backgroundCube_frag:ff,cube_vert:pf,cube_frag:gf,depth_vert:mf,depth_frag:Af,distanceRGBA_vert:xf,distanceRGBA_frag:Cf,equirect_vert:yf,equirect_frag:vf,linedashed_vert:If,linedashed_frag:_f,meshbasic_vert:Mf,meshbasic_frag:Sf,meshlambert_vert:bf,meshlambert_frag:Ef,meshmatcap_vert:wf,meshmatcap_frag:Tf,meshnormal_vert:Vf,meshnormal_frag:Rf,meshphong_vert:Pf,meshphong_frag:Lf,meshphysical_vert:Uf,meshphysical_frag:Df,meshtoon_vert:Nf,meshtoon_frag:Ff,points_vert:Bf,points_frag:Of,shadow_vert:zf,shadow_frag:qf,sprite_vert:kf,sprite_frag:Gf},et={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Lt}},envmap:{envMap:{value:null},envMapRotation:{value:new Lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Lt},normalScale:{value:new Xt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0},uvTransform:{value:new Lt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Xt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Lt},alphaMap:{value:null},alphaMapTransform:{value:new Lt},alphaTest:{value:0}}},en={basic:{uniforms:Ee([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.fog]),vertexShader:Dt.meshbasic_vert,fragmentShader:Dt.meshbasic_frag},lambert:{uniforms:Ee([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Dt.meshlambert_vert,fragmentShader:Dt.meshlambert_frag},phong:{uniforms:Ee([et.common,et.specularmap,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.fog,et.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Dt.meshphong_vert,fragmentShader:Dt.meshphong_frag},standard:{uniforms:Ee([et.common,et.envmap,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.roughnessmap,et.metalnessmap,et.fog,et.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag},toon:{uniforms:Ee([et.common,et.aomap,et.lightmap,et.emissivemap,et.bumpmap,et.normalmap,et.displacementmap,et.gradientmap,et.fog,et.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Dt.meshtoon_vert,fragmentShader:Dt.meshtoon_frag},matcap:{uniforms:Ee([et.common,et.bumpmap,et.normalmap,et.displacementmap,et.fog,{matcap:{value:null}}]),vertexShader:Dt.meshmatcap_vert,fragmentShader:Dt.meshmatcap_frag},points:{uniforms:Ee([et.points,et.fog]),vertexShader:Dt.points_vert,fragmentShader:Dt.points_frag},dashed:{uniforms:Ee([et.common,et.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Dt.linedashed_vert,fragmentShader:Dt.linedashed_frag},depth:{uniforms:Ee([et.common,et.displacementmap]),vertexShader:Dt.depth_vert,fragmentShader:Dt.depth_frag},normal:{uniforms:Ee([et.common,et.bumpmap,et.normalmap,et.displacementmap,{opacity:{value:1}}]),vertexShader:Dt.meshnormal_vert,fragmentShader:Dt.meshnormal_frag},sprite:{uniforms:Ee([et.sprite,et.fog]),vertexShader:Dt.sprite_vert,fragmentShader:Dt.sprite_frag},background:{uniforms:{uvTransform:{value:new Lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Dt.background_vert,fragmentShader:Dt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Lt}},vertexShader:Dt.backgroundCube_vert,fragmentShader:Dt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Dt.cube_vert,fragmentShader:Dt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Dt.equirect_vert,fragmentShader:Dt.equirect_frag},distanceRGBA:{uniforms:Ee([et.common,et.displacementmap,{referencePosition:{value:new U},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Dt.distanceRGBA_vert,fragmentShader:Dt.distanceRGBA_frag},shadow:{uniforms:Ee([et.lights,et.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Dt.shadow_vert,fragmentShader:Dt.shadow_frag}};en.physical={uniforms:Ee([en.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Lt},clearcoatNormalScale:{value:new Xt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Lt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Lt},transmissionSamplerSize:{value:new Xt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Lt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Lt},anisotropyVector:{value:new Xt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Lt}}]),vertexShader:Dt.meshphysical_vert,fragmentShader:Dt.meshphysical_frag};var Ds={r:0,b:0,g:0},Jn=new sn,Hf=new ce;function Wf(s,t,e,i,n,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,f=null,u=0,p=null;function m(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function A(y){let _=!1,I=m(y);I===null?d(o,l):I&&I.isColor&&(d(I,1),_=!0);let D=s.xr.getEnvironmentBlendMode();D==="additive"?i.buffers.color.setClear(0,0,0,1,a):D==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(s.autoClear||_)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(y,_){let I=m(_);I&&(I.isCubeTexture||I.mapping===fr)?(h===void 0&&(h=new de(new Ge(1,1,1),new rn({name:"BackgroundCubeMaterial",uniforms:Ni(en.backgroundCube.uniforms),vertexShader:en.backgroundCube.vertexShader,fragmentShader:en.backgroundCube.fragmentShader,side:Re,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(D,b,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),Jn.copy(_.backgroundRotation),Jn.x*=-1,Jn.y*=-1,Jn.z*=-1,I.isCubeTexture&&I.isRenderTargetTexture===!1&&(Jn.y*=-1,Jn.z*=-1),h.material.uniforms.envMap.value=I,h.material.uniforms.flipEnvMap.value=I.isCubeTexture&&I.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hf.makeRotationFromEuler(Jn)),h.material.toneMapped=Ht.getTransfer(I.colorSpace)!==jt,(f!==I||u!==I.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,f=I,u=I.version,p=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):I&&I.isTexture&&(c===void 0&&(c=new de(new Fi(2,2),new rn({name:"BackgroundMaterial",uniforms:Ni(en.background.uniforms),vertexShader:en.background.vertexShader,fragmentShader:en.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=I,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(I.colorSpace)!==jt,I.matrixAutoUpdate===!0&&I.updateMatrix(),c.material.uniforms.uvTransform.value.copy(I.matrix),(f!==I||u!==I.version||p!==s.toneMapping)&&(c.material.needsUpdate=!0,f=I,u=I.version,p=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(Ds,Cc(s)),i.buffers.color.setClear(Ds.r,Ds.g,Ds.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:A,addToRenderList:g}}function Xf(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=u(null),r=n,a=!1;function o(v,w,z,O,G){let J=!1,H=f(O,z,w);r!==H&&(r=H,c(r.object)),J=p(v,O,z,G),J&&m(v,O,z,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,I(v,w,z,O),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(v){return s.bindVertexArray(v)}function h(v){return s.deleteVertexArray(v)}function f(v,w,z){let O=z.wireframe===!0,G=i[v.id];G===void 0&&(G={},i[v.id]=G);let J=G[w.id];J===void 0&&(J={},G[w.id]=J);let H=J[O];return H===void 0&&(H=u(l()),J[O]=H),H}function u(v){let w=[],z=[],O=[];for(let G=0;G<e;G++)w[G]=0,z[G]=0,O[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:w,enabledAttributes:z,attributeDivisors:O,object:v,attributes:{},index:null}}function p(v,w,z,O){let G=r.attributes,J=w.attributes,H=0,$=z.getAttributes();for(let k in $)if($[k].location>=0){let ct=G[k],yt=J[k];if(yt===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(yt=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(yt=v.instanceColor)),ct===void 0||ct.attribute!==yt||yt&&ct.data!==yt.data)return!0;H++}return r.attributesNum!==H||r.index!==O}function m(v,w,z,O){let G={},J=w.attributes,H=0,$=z.getAttributes();for(let k in $)if($[k].location>=0){let ct=J[k];ct===void 0&&(k==="instanceMatrix"&&v.instanceMatrix&&(ct=v.instanceMatrix),k==="instanceColor"&&v.instanceColor&&(ct=v.instanceColor));let yt={};yt.attribute=ct,ct&&ct.data&&(yt.data=ct.data),G[k]=yt,H++}r.attributes=G,r.attributesNum=H,r.index=O}function A(){let v=r.newAttributes;for(let w=0,z=v.length;w<z;w++)v[w]=0}function g(v){d(v,0)}function d(v,w){let z=r.newAttributes,O=r.enabledAttributes,G=r.attributeDivisors;z[v]=1,O[v]===0&&(s.enableVertexAttribArray(v),O[v]=1),G[v]!==w&&(s.vertexAttribDivisor(v,w),G[v]=w)}function y(){let v=r.newAttributes,w=r.enabledAttributes;for(let z=0,O=w.length;z<O;z++)w[z]!==v[z]&&(s.disableVertexAttribArray(z),w[z]=0)}function _(v,w,z,O,G,J,H){H===!0?s.vertexAttribIPointer(v,w,z,G,J):s.vertexAttribPointer(v,w,z,O,G,J)}function I(v,w,z,O){A();let G=O.attributes,J=z.getAttributes(),H=w.defaultAttributeValues;for(let $ in J){let k=J[$];if(k.location>=0){let it=G[$];if(it===void 0&&($==="instanceMatrix"&&v.instanceMatrix&&(it=v.instanceMatrix),$==="instanceColor"&&v.instanceColor&&(it=v.instanceColor)),it!==void 0){let ct=it.normalized,yt=it.itemSize,Nt=t.get(it);if(Nt===void 0)continue;let $t=Nt.buffer,X=Nt.type,tt=Nt.bytesPerElement,At=X===s.INT||X===s.UNSIGNED_INT||it.gpuType===yo;if(it.isInterleavedBufferAttribute){let st=it.data,St=st.stride,Vt=it.offset;if(st.isInstancedInterleavedBuffer){for(let Ft=0;Ft<k.locationSize;Ft++)d(k.location+Ft,st.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let Ft=0;Ft<k.locationSize;Ft++)g(k.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let Ft=0;Ft<k.locationSize;Ft++)_(k.location+Ft,yt/k.locationSize,X,ct,St*tt,(Vt+yt/k.locationSize*Ft)*tt,At)}else{if(it.isInstancedBufferAttribute){for(let st=0;st<k.locationSize;st++)d(k.location+st,it.meshPerAttribute);v.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let st=0;st<k.locationSize;st++)g(k.location+st);s.bindBuffer(s.ARRAY_BUFFER,$t);for(let st=0;st<k.locationSize;st++)_(k.location+st,yt/k.locationSize,X,ct,yt*tt,yt/k.locationSize*st*tt,At)}}else if(H!==void 0){let ct=H[$];if(ct!==void 0)switch(ct.length){case 2:s.vertexAttrib2fv(k.location,ct);break;case 3:s.vertexAttrib3fv(k.location,ct);break;case 4:s.vertexAttrib4fv(k.location,ct);break;default:s.vertexAttrib1fv(k.location,ct)}}}}y()}function D(){L();for(let v in i){let w=i[v];for(let z in w){let O=w[z];for(let G in O)h(O[G].object),delete O[G];delete w[z]}delete i[v]}}function b(v){if(i[v.id]===void 0)return;let w=i[v.id];for(let z in w){let O=w[z];for(let G in O)h(O[G].object),delete O[G];delete w[z]}delete i[v.id]}function E(v){for(let w in i){let z=i[w];if(z[v.id]===void 0)continue;let O=z[v.id];for(let G in O)h(O[G].object),delete O[G];delete z[v.id]}}function L(){M(),a=!0,r!==n&&(r=n,c(r.object))}function M(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:M,dispose:D,releaseStatesOfGeometry:b,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:g,disableUnusedAttributes:y}}function Yf(s,t,e){let i;function n(c){i=c}function r(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function a(c,h,f){f!==0&&(s.drawArraysInstanced(i,c,h,f),e.update(h,i,f))}function o(c,h,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,f);let p=0;for(let m=0;m<f;m++)p+=h[m];e.update(p,i,1)}function l(c,h,f,u){if(f===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<c.length;m++)a(c[m],h[m],u[m]);else{p.multiDrawArraysInstancedWEBGL(i,c,0,h,0,u,0,f);let m=0;for(let A=0;A<f;A++)m+=h[A]*u[A];e.update(m,i,1)}}this.setMode=n,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Zf(s,t,e,i){let n;function r(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function a(E){return!(E!==Je&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let L=E===us&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==yn&&i.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==An&&!L)}function l(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let f=e.logarithmicDepthBuffer===!0,u=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),d=s.getParameter(s.MAX_VERTEX_ATTRIBS),y=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),_=s.getParameter(s.MAX_VARYING_VECTORS),I=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),D=m>0,b=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:f,reverseDepthBuffer:u,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:I,vertexTextures:D,maxSamples:b}}function Jf(s){let t=this,e=null,i=0,n=!1,r=!1,a=new gn,o=new Lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,u){let p=f.length!==0||u||i!==0||n;return n=u,i=f.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,u){e=h(f,u,0)},this.setState=function(f,u,p){let m=f.clippingPlanes,A=f.clipIntersection,g=f.clipShadows,d=s.get(f);if(!n||m===null||m.length===0||r&&!g)r?h(null):c();else{let y=r?0:i,_=y*4,I=d.clippingState||null;l.value=I,I=h(m,u,_,p);for(let D=0;D!==_;++D)I[D]=e[D];d.clippingState=I,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(f,u,p,m){let A=f!==null?f.length:0,g=null;if(A!==0){if(g=l.value,m!==!0||g===null){let d=p+A*4,y=u.matrixWorldInverse;o.getNormalMatrix(y),(g===null||g.length<d)&&(g=new Float32Array(d));for(let _=0,I=p;_!==A;++_,I+=4)a.copy(f[_]).applyMatrix4(y,o),a.normal.toArray(g,I),g[I+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function Kf(s){let t=new WeakMap;function e(a,o){return o===ua?a.mapping=Ri:o===da&&(a.mapping=Pi),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ua||o===da)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ya(l.height);return c.fromEquirectangularTexture(s,a),t.set(a,c),a.addEventListener("dispose",n),e(c.texture,a.mapping)}else return null}}return a}function n(a){let o=a.target;o.removeEventListener("dispose",n);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Bi=class extends ir{constructor(t=-1,e=1,i=1,n=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2,r=i-t,a=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Si=4,El=[.125,.215,.35,.446,.526,.582],ti=20,Zr=new Bi,wl=new Bt,Jr=null,Kr=0,jr=0,Qr=!1,jn=(1+Math.sqrt(5))/2,Mi=1/jn,Tl=[new U(-jn,Mi,0),new U(jn,Mi,0),new U(-Mi,0,jn),new U(Mi,0,jn),new U(0,jn,-Mi),new U(0,jn,Mi),new U(-1,1,-1),new U(1,1,-1),new U(-1,1,1),new U(1,1,1)],rr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100){Jr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,n,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Pl(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rl(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Jr,Kr,jr),this._renderer.xr.enabled=Qr,t.scissorTest=!1,Ns(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ri||t.mapping===Pi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Jr=this._renderer.getRenderTarget(),Kr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:nn,minFilter:nn,generateMipmaps:!1,type:us,format:Je,colorSpace:ki,depthBuffer:!1},n=Vl(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Vl(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=jf(r)),this._blurMaterial=Qf(r,t,e)}return n}_compileMaterial(t){let e=new de(this._lodPlanes[0],t);this._renderer.compile(e,Zr)}_sceneToCubeUV(t,e,i,n){let o=new Se(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,f=h.autoClear,u=h.toneMapping;h.getClearColor(wl),h.toneMapping=Dn,h.autoClear=!1;let p=new tr({name:"PMREM.Background",side:Re,depthWrite:!1,depthTest:!1}),m=new de(new Ge,p),A=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,A=!0):(p.color.copy(wl),A=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;Ns(n,y*_,d>2?_:0,_,_),h.setRenderTarget(n),A&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=u,h.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,n=t.mapping===Ri||t.mapping===Pi;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Pl()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rl());let r=n?this._cubemapMaterial:this._equirectMaterial,a=new de(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ns(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,Zr)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;let n=this._lodPlanes.length;for(let r=1;r<n;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Tl[(n-r-1)%Tl.length];this._blur(t,r-1,r,a,o)}e.autoClear=i}_blur(t,e,i,n,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,n,"latitudinal",r),this._halfBlur(a,t,i,i,n,"longitudinal",r)}_halfBlur(t,e,i,n,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,f=new de(this._lodPlanes[n],c),u=c.uniforms,p=this._sizeLods[i]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ti-1),A=r/m,g=isFinite(r)?1+Math.floor(h*A):ti;g>ti&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ti}`);let d=[],y=0;for(let E=0;E<ti;++E){let L=E/A,M=Math.exp(-L*L/2);d.push(M),E===0?y+=M:E<g&&(y+=2*M)}for(let E=0;E<d.length;E++)d[E]=d[E]/y;u.envMap.value=t.texture,u.samples.value=g,u.weights.value=d,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:_}=this;u.dTheta.value=m,u.mipInt.value=_-i;let I=this._sizeLods[n],D=3*I*(n>_-Si?n-_+Si:0),b=4*(this._cubeSize-I);Ns(e,D,b,3*I,2*I),l.setRenderTarget(e),l.render(f,Zr)}};function jf(s){let t=[],e=[],i=[],n=s,r=s-Si+1+El.length;for(let a=0;a<r;a++){let o=Math.pow(2,n);e.push(o);let l=1/o;a>s-Si?l=El[a-s+Si-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,f=1+c,u=[h,h,f,h,f,f,h,h,f,f,h,f],p=6,m=6,A=3,g=2,d=1,y=new Float32Array(A*m*p),_=new Float32Array(g*m*p),I=new Float32Array(d*m*p);for(let b=0;b<p;b++){let E=b%3*2/3-1,L=b>2?0:-1,M=[E,L,0,E+2/3,L,0,E+2/3,L+1,0,E,L,0,E+2/3,L+1,0,E,L+1,0];y.set(M,A*m*b),_.set(u,g*m*b);let v=[b,b,b,b,b,b];I.set(v,d*m*b)}let D=new Be;D.setAttribute("position",new Pe(y,A)),D.setAttribute("uv",new Pe(_,g)),D.setAttribute("faceIndex",new Pe(I,d)),t.push(D),n>Si&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Vl(s,t,e){let i=new vn(s,t,e);return i.texture.mapping=fr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ns(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function Qf(s,t,e){let i=new Float32Array(ti),n=new U(0,1,0);return new rn({name:"SphericalGaussianBlur",defines:{n:ti,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Rl(){return new rn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bo(),fragmentShader:`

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
		`,blending:Un,depthTest:!1,depthWrite:!1})}function Pl(){return new rn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Un,depthTest:!1,depthWrite:!1})}function bo(){return`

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
	`}function $f(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ua||l===da,h=l===Ri||l===Pi;if(c||h){let f=t.get(o),u=f!==void 0?f.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==u)return e===null&&(e=new rr(s)),f=c?e.fromEquirectangular(o,f):e.fromCubemap(o,f),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),f.texture;if(f!==void 0)return f.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&n(p)?(e===null&&(e=new rr(s)),f=c?e.fromEquirectangular(o):e.fromCubemap(o),f.texture.pmremVersion=o.pmremVersion,t.set(o,f),o.addEventListener("dispose",r),f.texture):null}}}return o}function n(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function tp(s){let t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){let n=e(i);return n===null&&ts("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function ep(s,t,e,i){let n={},r=new WeakMap;function a(f){let u=f.target;u.index!==null&&t.remove(u.index);for(let m in u.attributes)t.remove(u.attributes[m]);for(let m in u.morphAttributes){let A=u.morphAttributes[m];for(let g=0,d=A.length;g<d;g++)t.remove(A[g])}u.removeEventListener("dispose",a),delete n[u.id];let p=r.get(u);p&&(t.remove(p),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(f,u){return n[u.id]===!0||(u.addEventListener("dispose",a),n[u.id]=!0,e.memory.geometries++),u}function l(f){let u=f.attributes;for(let m in u)t.update(u[m],s.ARRAY_BUFFER);let p=f.morphAttributes;for(let m in p){let A=p[m];for(let g=0,d=A.length;g<d;g++)t.update(A[g],s.ARRAY_BUFFER)}}function c(f){let u=[],p=f.index,m=f.attributes.position,A=0;if(p!==null){let y=p.array;A=p.version;for(let _=0,I=y.length;_<I;_+=3){let D=y[_+0],b=y[_+1],E=y[_+2];u.push(D,b,b,E,E,D)}}else if(m!==void 0){let y=m.array;A=m.version;for(let _=0,I=y.length/3-1;_<I;_+=3){let D=_+0,b=_+1,E=_+2;u.push(D,b,b,E,E,D)}}else return;let g=new(Ac(u)?nr:er)(u,1);g.version=A;let d=r.get(f);d&&t.remove(d),r.set(f,g)}function h(f){let u=r.get(f);if(u){let p=f.index;p!==null&&u.version<p.version&&c(f)}else c(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:h}}function np(s,t,e){let i;function n(u){i=u}let r,a;function o(u){r=u.type,a=u.bytesPerElement}function l(u,p){s.drawElements(i,p,r,u*a),e.update(p,i,1)}function c(u,p,m){m!==0&&(s.drawElementsInstanced(i,p,r,u*a,m),e.update(p,i,m))}function h(u,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,p,0,r,u,0,m);let g=0;for(let d=0;d<m;d++)g+=p[d];e.update(g,i,1)}function f(u,p,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let d=0;d<u.length;d++)c(u[d]/a,p[d],A[d]);else{g.multiDrawElementsInstancedWEBGL(i,p,0,r,u,0,A,0,m);let d=0;for(let y=0;y<m;y++)d+=p[y]*A[y];e.update(d,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=f}function ip(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function sp(s,t,e){let i=new WeakMap,n=new Qt;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,f=h!==void 0?h.length:0,u=i.get(o);if(u===void 0||u.count!==f){let M=function(){E.dispose(),i.delete(o),o.removeEventListener("dispose",M)};u!==void 0&&u.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),m===!0&&(_=2),A===!0&&(_=3);let I=o.attributes.position.count*_,D=1;I>t.maxTextureSize&&(D=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let b=new Float32Array(I*D*4*f),E=new js(b,I,D,f);E.type=An,E.needsUpdate=!0;let L=_*4;for(let v=0;v<f;v++){let w=g[v],z=d[v],O=y[v],G=I*D*4*v;for(let J=0;J<w.count;J++){let H=J*L;p===!0&&(n.fromBufferAttribute(w,J),b[G+H+0]=n.x,b[G+H+1]=n.y,b[G+H+2]=n.z,b[G+H+3]=0),m===!0&&(n.fromBufferAttribute(z,J),b[G+H+4]=n.x,b[G+H+5]=n.y,b[G+H+6]=n.z,b[G+H+7]=0),A===!0&&(n.fromBufferAttribute(O,J),b[G+H+8]=n.x,b[G+H+9]=n.y,b[G+H+10]=n.z,b[G+H+11]=O.itemSize===4?n.w:1)}}u={count:f,texture:E,size:new Xt(I,D)},i.set(o,u),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<c.length;A++)p+=c[A];let m=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(s,"morphTargetBaseInfluence",m),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",u.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",u.size)}return{update:r}}function rp(s,t,e,i){let n=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,f=t.get(l,h);if(n.get(f)!==c&&(t.update(f),n.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;n.get(u)!==c&&(u.update(),n.set(u,c))}return f}function a(){n=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var ar=class extends Fe{constructor(t,e,i,n,r,a,o,l,c,h=Ei){if(h!==Ei&&h!==Ui)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===Ei&&(i=ii),i===void 0&&h===Ui&&(i=Li),super(null,n,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ke,this.minFilter=l!==void 0?l:Ke,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},vc=new Fe,Ll=new ar(1,1),Ic=new js,_c=new Wa,Mc=new sr,Ul=[],Dl=[],Nl=new Float32Array(16),Fl=new Float32Array(9),Bl=new Float32Array(4);function Gi(s,t,e){let i=s[0];if(i<=0||i>0)return s;let n=t*e,r=Ul[n];if(r===void 0&&(r=new Float32Array(n),Ul[n]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function pe(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function ge(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function gr(s,t){let e=Dl[t];e===void 0&&(e=new Int32Array(t),Dl[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function ap(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function op(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2fv(this.addr,t),ge(e,t)}}function lp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(pe(e,t))return;s.uniform3fv(this.addr,t),ge(e,t)}}function cp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4fv(this.addr,t),ge(e,t)}}function hp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,i))return;Bl.set(i),s.uniformMatrix2fv(this.addr,!1,Bl),ge(e,i)}}function up(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,i))return;Fl.set(i),s.uniformMatrix3fv(this.addr,!1,Fl),ge(e,i)}}function dp(s,t){let e=this.cache,i=t.elements;if(i===void 0){if(pe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ge(e,t)}else{if(pe(e,i))return;Nl.set(i),s.uniformMatrix4fv(this.addr,!1,Nl),ge(e,i)}}function fp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function pp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2iv(this.addr,t),ge(e,t)}}function gp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3iv(this.addr,t),ge(e,t)}}function mp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4iv(this.addr,t),ge(e,t)}}function Ap(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function xp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(pe(e,t))return;s.uniform2uiv(this.addr,t),ge(e,t)}}function Cp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(pe(e,t))return;s.uniform3uiv(this.addr,t),ge(e,t)}}function yp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(pe(e,t))return;s.uniform4uiv(this.addr,t),ge(e,t)}}function vp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let r;this.type===s.SAMPLER_2D_SHADOW?(Ll.compareFunction=mc,r=Ll):r=vc,e.setTexture2D(t||r,n)}function Ip(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||_c,n)}function _p(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||Mc,n)}function Mp(s,t,e){let i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Ic,n)}function Sp(s){switch(s){case 5126:return ap;case 35664:return op;case 35665:return lp;case 35666:return cp;case 35674:return hp;case 35675:return up;case 35676:return dp;case 5124:case 35670:return fp;case 35667:case 35671:return pp;case 35668:case 35672:return gp;case 35669:case 35673:return mp;case 5125:return Ap;case 36294:return xp;case 36295:return Cp;case 36296:return yp;case 35678:case 36198:case 36298:case 36306:case 35682:return vp;case 35679:case 36299:case 36307:return Ip;case 35680:case 36300:case 36308:case 36293:return _p;case 36289:case 36303:case 36311:case 36292:return Mp}}function bp(s,t){s.uniform1fv(this.addr,t)}function Ep(s,t){let e=Gi(t,this.size,2);s.uniform2fv(this.addr,e)}function wp(s,t){let e=Gi(t,this.size,3);s.uniform3fv(this.addr,e)}function Tp(s,t){let e=Gi(t,this.size,4);s.uniform4fv(this.addr,e)}function Vp(s,t){let e=Gi(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Rp(s,t){let e=Gi(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Pp(s,t){let e=Gi(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function Lp(s,t){s.uniform1iv(this.addr,t)}function Up(s,t){s.uniform2iv(this.addr,t)}function Dp(s,t){s.uniform3iv(this.addr,t)}function Np(s,t){s.uniform4iv(this.addr,t)}function Fp(s,t){s.uniform1uiv(this.addr,t)}function Bp(s,t){s.uniform2uiv(this.addr,t)}function Op(s,t){s.uniform3uiv(this.addr,t)}function zp(s,t){s.uniform4uiv(this.addr,t)}function qp(s,t,e){let i=this.cache,n=t.length,r=gr(e,n);pe(i,r)||(s.uniform1iv(this.addr,r),ge(i,r));for(let a=0;a!==n;++a)e.setTexture2D(t[a]||vc,r[a])}function kp(s,t,e){let i=this.cache,n=t.length,r=gr(e,n);pe(i,r)||(s.uniform1iv(this.addr,r),ge(i,r));for(let a=0;a!==n;++a)e.setTexture3D(t[a]||_c,r[a])}function Gp(s,t,e){let i=this.cache,n=t.length,r=gr(e,n);pe(i,r)||(s.uniform1iv(this.addr,r),ge(i,r));for(let a=0;a!==n;++a)e.setTextureCube(t[a]||Mc,r[a])}function Hp(s,t,e){let i=this.cache,n=t.length,r=gr(e,n);pe(i,r)||(s.uniform1iv(this.addr,r),ge(i,r));for(let a=0;a!==n;++a)e.setTexture2DArray(t[a]||Ic,r[a])}function Wp(s){switch(s){case 5126:return bp;case 35664:return Ep;case 35665:return wp;case 35666:return Tp;case 35674:return Vp;case 35675:return Rp;case 35676:return Pp;case 5124:case 35670:return Lp;case 35667:case 35671:return Up;case 35668:case 35672:return Dp;case 35669:case 35673:return Np;case 5125:return Fp;case 36294:return Bp;case 36295:return Op;case 36296:return zp;case 35678:case 36198:case 36298:case 36306:case 35682:return qp;case 35679:case 36299:case 36307:return kp;case 35680:case 36300:case 36308:case 36293:return Gp;case 36289:case 36303:case 36311:case 36292:return Hp}}var Za=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Sp(e.type)}},Ja=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Wp(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let n=this.seq;for(let r=0,a=n.length;r!==a;++r){let o=n[r];o.setValue(t,e[o.id],i)}}},$r=/(\w+)(\])?(\[|\.)?/g;function Ol(s,t){s.seq.push(t),s.map[t.id]=t}function Xp(s,t,e){let i=s.name,n=i.length;for($r.lastIndex=0;;){let r=$r.exec(i),a=$r.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===n){Ol(e,c===void 0?new Za(o,s,t):new Ja(o,s,t));break}else{let f=e.map[o];f===void 0&&(f=new Ka(o),Ol(e,f)),e=f}}}var Ti=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){let r=t.getActiveUniform(e,n),a=t.getUniformLocation(e,r.name);Xp(r,a,this)}}setValue(t,e,i,n){let r=this.map[e];r!==void 0&&r.setValue(t,i,n)}setOptional(t,e,i){let n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){let i=[];for(let n=0,r=t.length;n!==r;++n){let a=t[n];a.id in e&&i.push(a)}return i}};function zl(s,t,e){let i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}var Yp=37297,Zp=0;function Jp(s,t){let e=s.split(`
`),i=[],n=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=n;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}var ql=new Lt;function Kp(s){Ht._getMatrix(ql,Ht.workingColorSpace,s);let t=`mat3( ${ql.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(s)){case pr:return[t,"LinearTransferOETF"];case jt:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function kl(s,t,e){let i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";let r=/ERROR: 0:(\d+)/.exec(n);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+n+`

`+Jp(s.getShaderSource(t),a)}else return n}function jp(s,t){let e=Kp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Qp(s,t){let e;switch(t){case _h:e="Linear";break;case Mh:e="Reinhard";break;case Sh:e="Cineon";break;case hs:e="ACESFilmic";break;case Eh:e="AgX";break;case wh:e="Neutral";break;case bh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Fs=new U;function $p(){Ht.getLuminanceCoefficients(Fs);let s=Fs.x.toFixed(4),t=Fs.y.toFixed(4),e=Fs.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function tg(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(es).join(`
`)}function eg(s){let t=[];for(let e in s){let i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function ng(s,t){let e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){let r=s.getActiveAttrib(t,n),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function es(s){return s!==""}function Gl(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hl(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ja(s){return s.replace(ig,rg)}var sg=new Map;function rg(s,t){let e=Dt[t];if(e===void 0){let i=sg.get(t);if(i!==void 0)e=Dt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ja(e)}var ag=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Wl(s){return s.replace(ag,og)}function og(s,t,e,i){let n="";for(let r=parseInt(t);r<parseInt(e);r++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return n}function Xl(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function lg(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===nc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===nh?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===pn&&(t="SHADOWMAP_TYPE_VSM"),t}function cg(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ri:case Pi:t="ENVMAP_TYPE_CUBE";break;case fr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function hg(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Pi:t="ENVMAP_MODE_REFRACTION";break}return t}function ug(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case ic:t="ENVMAP_BLENDING_MULTIPLY";break;case vh:t="ENVMAP_BLENDING_MIX";break;case Ih:t="ENVMAP_BLENDING_ADD";break}return t}function dg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function fg(s,t,e,i){let n=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=lg(e),c=cg(e),h=hg(e),f=ug(e),u=dg(e),p=tg(e),m=eg(r),A=n.createProgram(),g,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),g.length>0&&(g+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(es).join(`
`),d.length>0&&(d+=`
`)):(g=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(es).join(`
`),d=[Xl(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+f:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Dn?"#define TONE_MAPPING":"",e.toneMapping!==Dn?Dt.tonemapping_pars_fragment:"",e.toneMapping!==Dn?Qp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Dt.colorspace_pars_fragment,jp("linearToOutputTexel",e.outputColorSpace),$p(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(es).join(`
`)),a=ja(a),a=Gl(a,e),a=Hl(a,e),o=ja(o),o=Gl(o,e),o=Hl(o,e),a=Wl(a),o=Wl(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,d=["#define varying in",e.glslVersion===al?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===al?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+g+a,I=y+d+o,D=zl(n,n.VERTEX_SHADER,_),b=zl(n,n.FRAGMENT_SHADER,I);n.attachShader(A,D),n.attachShader(A,b),e.index0AttributeName!==void 0?n.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(A,0,"position"),n.linkProgram(A);function E(w){if(s.debug.checkShaderErrors){let z=n.getProgramInfoLog(A).trim(),O=n.getShaderInfoLog(D).trim(),G=n.getShaderInfoLog(b).trim(),J=!0,H=!0;if(n.getProgramParameter(A,n.LINK_STATUS)===!1)if(J=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,A,D,b);else{let $=kl(n,D,"vertex"),k=kl(n,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(A,n.VALIDATE_STATUS)+`

Material Name: `+w.name+`
Material Type: `+w.type+`

Program Info Log: `+z+`
`+$+`
`+k)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(O===""||G==="")&&(H=!1);H&&(w.diagnostics={runnable:J,programLog:z,vertexShader:{log:O,prefix:g},fragmentShader:{log:G,prefix:d}})}n.deleteShader(D),n.deleteShader(b),L=new Ti(n,A),M=ng(n,A)}let L;this.getUniforms=function(){return L===void 0&&E(this),L};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let v=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return v===!1&&(v=n.getProgramParameter(A,Yp)),v},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zp++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=D,this.fragmentShader=b,this}var pg=0,Qa=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(n)===!1&&(a.add(n),n.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new $a(t),e.set(t,i)),i}},$a=class{constructor(t){this.id=pg++,this.code=t,this.usedTimes=0}};function gg(s,t,e,i,n,r,a){let o=new $s,l=new Qa,c=new Set,h=[],f=n.logarithmicDepthBuffer,u=n.vertexTextures,p=n.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return c.add(M),M===0?"uv":`uv${M}`}function g(M,v,w,z,O){let G=z.fog,J=O.geometry,H=M.isMeshStandardMaterial?z.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||H),k=$&&$.mapping===fr?$.image.height:null,it=m[M.type];M.precision!==null&&(p=n.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let ct=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=ct!==void 0?ct.length:0,Nt=0;J.morphAttributes.position!==void 0&&(Nt=1),J.morphAttributes.normal!==void 0&&(Nt=2),J.morphAttributes.color!==void 0&&(Nt=3);let $t,X,tt,At;if(it){let Kt=en[it];$t=Kt.vertexShader,X=Kt.fragmentShader}else $t=M.vertexShader,X=M.fragmentShader,l.update(M),tt=l.getVertexShaderID(M),At=l.getFragmentShaderID(M);let st=s.getRenderTarget(),St=s.state.buffers.depth.getReversed(),Vt=O.isInstancedMesh===!0,Ft=O.isBatchedMesh===!0,le=!!M.map,kt=!!M.matcap,ue=!!$,P=!!M.aoMap,Oe=!!M.lightMap,Ot=!!M.bumpMap,zt=!!M.normalMap,It=!!M.displacementMap,ie=!!M.emissiveMap,vt=!!M.metalnessMap,S=!!M.roughnessMap,x=M.anisotropy>0,N=M.clearcoat>0,Y=M.dispersion>0,K=M.iridescence>0,W=M.sheen>0,xt=M.transmission>0,rt=x&&!!M.anisotropyMap,ht=N&&!!M.clearcoatMap,Gt=N&&!!M.clearcoatNormalMap,j=N&&!!M.clearcoatRoughnessMap,ut=K&&!!M.iridescenceMap,_t=K&&!!M.iridescenceThicknessMap,bt=W&&!!M.sheenColorMap,dt=W&&!!M.sheenRoughnessMap,qt=!!M.specularMap,Ut=!!M.specularColorMap,ee=!!M.specularIntensityMap,T=xt&&!!M.transmissionMap,nt=xt&&!!M.thicknessMap,q=!!M.gradientMap,Z=!!M.alphaMap,lt=M.alphaTest>0,at=!!M.alphaHash,Rt=!!M.extensions,he=Dn;M.toneMapped&&(st===null||st.isXRRenderTarget===!0)&&(he=s.toneMapping);let Ie={shaderID:it,shaderType:M.type,shaderName:M.name,vertexShader:$t,fragmentShader:X,defines:M.defines,customVertexShaderID:tt,customFragmentShaderID:At,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&O._colorsTexture!==null,instancing:Vt,instancingColor:Vt&&O.instanceColor!==null,instancingMorph:Vt&&O.morphTexture!==null,supportsVertexTextures:u,outputColorSpace:st===null?s.outputColorSpace:st.isXRRenderTarget===!0?st.texture.colorSpace:ki,alphaToCoverage:!!M.alphaToCoverage,map:le,matcap:kt,envMap:ue,envMapMode:ue&&$.mapping,envMapCubeUVHeight:k,aoMap:P,lightMap:Oe,bumpMap:Ot,normalMap:zt,displacementMap:u&&It,emissiveMap:ie,normalMapObjectSpace:zt&&M.normalMapType===Ph,normalMapTangentSpace:zt&&M.normalMapType===gc,metalnessMap:vt,roughnessMap:S,anisotropy:x,anisotropyMap:rt,clearcoat:N,clearcoatMap:ht,clearcoatNormalMap:Gt,clearcoatRoughnessMap:j,dispersion:Y,iridescence:K,iridescenceMap:ut,iridescenceThicknessMap:_t,sheen:W,sheenColorMap:bt,sheenRoughnessMap:dt,specularMap:qt,specularColorMap:Ut,specularIntensityMap:ee,transmission:xt,transmissionMap:T,thicknessMap:nt,gradientMap:q,opaque:M.transparent===!1&&M.blending===bi&&M.alphaToCoverage===!1,alphaMap:Z,alphaTest:lt,alphaHash:at,combine:M.combine,mapUv:le&&A(M.map.channel),aoMapUv:P&&A(M.aoMap.channel),lightMapUv:Oe&&A(M.lightMap.channel),bumpMapUv:Ot&&A(M.bumpMap.channel),normalMapUv:zt&&A(M.normalMap.channel),displacementMapUv:It&&A(M.displacementMap.channel),emissiveMapUv:ie&&A(M.emissiveMap.channel),metalnessMapUv:vt&&A(M.metalnessMap.channel),roughnessMapUv:S&&A(M.roughnessMap.channel),anisotropyMapUv:rt&&A(M.anisotropyMap.channel),clearcoatMapUv:ht&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:Gt&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:ut&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:_t&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:bt&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:dt&&A(M.sheenRoughnessMap.channel),specularMapUv:qt&&A(M.specularMap.channel),specularColorMapUv:Ut&&A(M.specularColorMap.channel),specularIntensityMapUv:ee&&A(M.specularIntensityMap.channel),transmissionMapUv:T&&A(M.transmissionMap.channel),thicknessMapUv:nt&&A(M.thicknessMap.channel),alphaMapUv:Z&&A(M.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(zt||x),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!J.attributes.uv&&(le||Z),fog:!!G,useFog:M.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reverseDepthBuffer:St,skinning:O.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Nt,numDirLights:v.directional.length,numPointLights:v.point.length,numSpotLights:v.spot.length,numSpotLightMaps:v.spotLightMap.length,numRectAreaLights:v.rectArea.length,numHemiLights:v.hemi.length,numDirLightShadows:v.directionalShadowMap.length,numPointLightShadows:v.pointShadowMap.length,numSpotLightShadows:v.spotShadowMap.length,numSpotLightShadowsWithMaps:v.numSpotLightShadowsWithMaps,numLightProbes:v.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&w.length>0,shadowMapType:s.shadowMap.type,toneMapping:he,decodeVideoTexture:le&&M.map.isVideoTexture===!0&&Ht.getTransfer(M.map.colorSpace)===jt,decodeVideoTextureEmissive:ie&&M.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(M.emissiveMap.colorSpace)===jt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===mn,flipSided:M.side===Re,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Rt&&M.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Rt&&M.extensions.multiDraw===!0||Ft)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function d(M){let v=[];if(M.shaderID?v.push(M.shaderID):(v.push(M.customVertexShaderID),v.push(M.customFragmentShaderID)),M.defines!==void 0)for(let w in M.defines)v.push(w),v.push(M.defines[w]);return M.isRawShaderMaterial===!1&&(y(v,M),_(v,M),v.push(s.outputColorSpace)),v.push(M.customProgramCacheKey),v.join()}function y(M,v){M.push(v.precision),M.push(v.outputColorSpace),M.push(v.envMapMode),M.push(v.envMapCubeUVHeight),M.push(v.mapUv),M.push(v.alphaMapUv),M.push(v.lightMapUv),M.push(v.aoMapUv),M.push(v.bumpMapUv),M.push(v.normalMapUv),M.push(v.displacementMapUv),M.push(v.emissiveMapUv),M.push(v.metalnessMapUv),M.push(v.roughnessMapUv),M.push(v.anisotropyMapUv),M.push(v.clearcoatMapUv),M.push(v.clearcoatNormalMapUv),M.push(v.clearcoatRoughnessMapUv),M.push(v.iridescenceMapUv),M.push(v.iridescenceThicknessMapUv),M.push(v.sheenColorMapUv),M.push(v.sheenRoughnessMapUv),M.push(v.specularMapUv),M.push(v.specularColorMapUv),M.push(v.specularIntensityMapUv),M.push(v.transmissionMapUv),M.push(v.thicknessMapUv),M.push(v.combine),M.push(v.fogExp2),M.push(v.sizeAttenuation),M.push(v.morphTargetsCount),M.push(v.morphAttributeCount),M.push(v.numDirLights),M.push(v.numPointLights),M.push(v.numSpotLights),M.push(v.numSpotLightMaps),M.push(v.numHemiLights),M.push(v.numRectAreaLights),M.push(v.numDirLightShadows),M.push(v.numPointLightShadows),M.push(v.numSpotLightShadows),M.push(v.numSpotLightShadowsWithMaps),M.push(v.numLightProbes),M.push(v.shadowMapType),M.push(v.toneMapping),M.push(v.numClippingPlanes),M.push(v.numClipIntersection),M.push(v.depthPacking)}function _(M,v){o.disableAll(),v.supportsVertexTextures&&o.enable(0),v.instancing&&o.enable(1),v.instancingColor&&o.enable(2),v.instancingMorph&&o.enable(3),v.matcap&&o.enable(4),v.envMap&&o.enable(5),v.normalMapObjectSpace&&o.enable(6),v.normalMapTangentSpace&&o.enable(7),v.clearcoat&&o.enable(8),v.iridescence&&o.enable(9),v.alphaTest&&o.enable(10),v.vertexColors&&o.enable(11),v.vertexAlphas&&o.enable(12),v.vertexUv1s&&o.enable(13),v.vertexUv2s&&o.enable(14),v.vertexUv3s&&o.enable(15),v.vertexTangents&&o.enable(16),v.anisotropy&&o.enable(17),v.alphaHash&&o.enable(18),v.batching&&o.enable(19),v.dispersion&&o.enable(20),v.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),v.fog&&o.enable(0),v.useFog&&o.enable(1),v.flatShading&&o.enable(2),v.logarithmicDepthBuffer&&o.enable(3),v.reverseDepthBuffer&&o.enable(4),v.skinning&&o.enable(5),v.morphTargets&&o.enable(6),v.morphNormals&&o.enable(7),v.morphColors&&o.enable(8),v.premultipliedAlpha&&o.enable(9),v.shadowMapEnabled&&o.enable(10),v.doubleSided&&o.enable(11),v.flipSided&&o.enable(12),v.useDepthPacking&&o.enable(13),v.dithering&&o.enable(14),v.transmission&&o.enable(15),v.sheen&&o.enable(16),v.opaque&&o.enable(17),v.pointsUvs&&o.enable(18),v.decodeVideoTexture&&o.enable(19),v.decodeVideoTextureEmissive&&o.enable(20),v.alphaToCoverage&&o.enable(21),M.push(o.mask)}function I(M){let v=m[M.type],w;if(v){let z=en[v];w=su.clone(z.uniforms)}else w=M.uniforms;return w}function D(M,v){let w;for(let z=0,O=h.length;z<O;z++){let G=h[z];if(G.cacheKey===v){w=G,++w.usedTimes;break}}return w===void 0&&(w=new fg(s,v,M,r),h.push(w)),w}function b(M){if(--M.usedTimes===0){let v=h.indexOf(M);h[v]=h[h.length-1],h.pop(),M.destroy()}}function E(M){l.remove(M)}function L(){l.dispose()}return{getParameters:g,getProgramCacheKey:d,getUniforms:I,acquireProgram:D,releaseProgram:b,releaseShaderCache:E,programs:h,dispose:L}}function mg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function i(a){s.delete(a)}function n(a,o,l){s.get(a)[o]=l}function r(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:r}}function Ag(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Yl(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Zl(){let s=[],t=0,e=[],i=[],n=[];function r(){t=0,e.length=0,i.length=0,n.length=0}function a(f,u,p,m,A,g){let d=s[t];return d===void 0?(d={id:f.id,object:f,geometry:u,material:p,groupOrder:m,renderOrder:f.renderOrder,z:A,group:g},s[t]=d):(d.id=f.id,d.object=f,d.geometry=u,d.material=p,d.groupOrder=m,d.renderOrder=f.renderOrder,d.z=A,d.group=g),t++,d}function o(f,u,p,m,A,g){let d=a(f,u,p,m,A,g);p.transmission>0?i.push(d):p.transparent===!0?n.push(d):e.push(d)}function l(f,u,p,m,A,g){let d=a(f,u,p,m,A,g);p.transmission>0?i.unshift(d):p.transparent===!0?n.unshift(d):e.unshift(d)}function c(f,u){e.length>1&&e.sort(f||Ag),i.length>1&&i.sort(u||Yl),n.length>1&&n.sort(u||Yl)}function h(){for(let f=t,u=s.length;f<u;f++){let p=s[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:n,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let s=new WeakMap;function t(i,n){let r=s.get(i),a;return r===void 0?(a=new Zl,s.set(i,[a])):n>=r.length?(a=new Zl,r.push(a)):a=r[n],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function Cg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new U,color:new Bt};break;case"SpotLight":e={position:new U,direction:new U,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new U,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new U,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new U,halfWidth:new U,halfHeight:new U};break}return s[t.id]=e,e}}}function yg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Xt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var vg=0;function Ig(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function _g(s){let t=new Cg,e=yg(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new U);let n=new U,r=new ce,a=new ce;function o(c){let h=0,f=0,u=0;for(let M=0;M<9;M++)i.probe[M].set(0,0,0);let p=0,m=0,A=0,g=0,d=0,y=0,_=0,I=0,D=0,b=0,E=0;c.sort(Ig);for(let M=0,v=c.length;M<v;M++){let w=c[M],z=w.color,O=w.intensity,G=w.distance,J=w.shadow&&w.shadow.map?w.shadow.map.texture:null;if(w.isAmbientLight)h+=z.r*O,f+=z.g*O,u+=z.b*O;else if(w.isLightProbe){for(let H=0;H<9;H++)i.probe[H].addScaledVector(w.sh.coefficients[H],O);E++}else if(w.isDirectionalLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),w.castShadow){let $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.directionalShadow[p]=k,i.directionalShadowMap[p]=J,i.directionalShadowMatrix[p]=w.shadow.matrix,y++}i.directional[p]=H,p++}else if(w.isSpotLight){let H=t.get(w);H.position.setFromMatrixPosition(w.matrixWorld),H.color.copy(z).multiplyScalar(O),H.distance=G,H.coneCos=Math.cos(w.angle),H.penumbraCos=Math.cos(w.angle*(1-w.penumbra)),H.decay=w.decay,i.spot[A]=H;let $=w.shadow;if(w.map&&(i.spotLightMap[D]=w.map,D++,$.updateMatrices(w),w.castShadow&&b++),i.spotLightMatrix[A]=$.matrix,w.castShadow){let k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,i.spotShadow[A]=k,i.spotShadowMap[A]=J,I++}A++}else if(w.isRectAreaLight){let H=t.get(w);H.color.copy(z).multiplyScalar(O),H.halfWidth.set(w.width*.5,0,0),H.halfHeight.set(0,w.height*.5,0),i.rectArea[g]=H,g++}else if(w.isPointLight){let H=t.get(w);if(H.color.copy(w.color).multiplyScalar(w.intensity),H.distance=w.distance,H.decay=w.decay,w.castShadow){let $=w.shadow,k=e.get(w);k.shadowIntensity=$.intensity,k.shadowBias=$.bias,k.shadowNormalBias=$.normalBias,k.shadowRadius=$.radius,k.shadowMapSize=$.mapSize,k.shadowCameraNear=$.camera.near,k.shadowCameraFar=$.camera.far,i.pointShadow[m]=k,i.pointShadowMap[m]=J,i.pointShadowMatrix[m]=w.shadow.matrix,_++}i.point[m]=H,m++}else if(w.isHemisphereLight){let H=t.get(w);H.skyColor.copy(w.color).multiplyScalar(O),H.groundColor.copy(w.groundColor).multiplyScalar(O),i.hemi[d]=H,d++}}g>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=et.LTC_FLOAT_1,i.rectAreaLTC2=et.LTC_FLOAT_2):(i.rectAreaLTC1=et.LTC_HALF_1,i.rectAreaLTC2=et.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=f,i.ambient[2]=u;let L=i.hash;(L.directionalLength!==p||L.pointLength!==m||L.spotLength!==A||L.rectAreaLength!==g||L.hemiLength!==d||L.numDirectionalShadows!==y||L.numPointShadows!==_||L.numSpotShadows!==I||L.numSpotMaps!==D||L.numLightProbes!==E)&&(i.directional.length=p,i.spot.length=A,i.rectArea.length=g,i.point.length=m,i.hemi.length=d,i.directionalShadow.length=y,i.directionalShadowMap.length=y,i.pointShadow.length=_,i.pointShadowMap.length=_,i.spotShadow.length=I,i.spotShadowMap.length=I,i.directionalShadowMatrix.length=y,i.pointShadowMatrix.length=_,i.spotLightMatrix.length=I+D-b,i.spotLightMap.length=D,i.numSpotLightShadowsWithMaps=b,i.numLightProbes=E,L.directionalLength=p,L.pointLength=m,L.spotLength=A,L.rectAreaLength=g,L.hemiLength=d,L.numDirectionalShadows=y,L.numPointShadows=_,L.numSpotShadows=I,L.numSpotMaps=D,L.numLightProbes=E,i.version=vg++)}function l(c,h){let f=0,u=0,p=0,m=0,A=0,g=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let _=c[d];if(_.isDirectionalLight){let I=i.directional[f];I.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),I.direction.sub(n),I.direction.transformDirection(g),f++}else if(_.isSpotLight){let I=i.spot[p];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(g),I.direction.setFromMatrixPosition(_.matrixWorld),n.setFromMatrixPosition(_.target.matrixWorld),I.direction.sub(n),I.direction.transformDirection(g),p++}else if(_.isRectAreaLight){let I=i.rectArea[m];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(g),a.identity(),r.copy(_.matrixWorld),r.premultiply(g),a.extractRotation(r),I.halfWidth.set(_.width*.5,0,0),I.halfHeight.set(0,_.height*.5,0),I.halfWidth.applyMatrix4(a),I.halfHeight.applyMatrix4(a),m++}else if(_.isPointLight){let I=i.point[u];I.position.setFromMatrixPosition(_.matrixWorld),I.position.applyMatrix4(g),u++}else if(_.isHemisphereLight){let I=i.hemi[A];I.direction.setFromMatrixPosition(_.matrixWorld),I.direction.transformDirection(g),A++}}}return{setup:o,setupView:l,state:i}}function Jl(s){let t=new _g(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function r(h){e.push(h)}function a(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Mg(s){let t=new WeakMap;function e(n,r=0){let a=t.get(n),o;return a===void 0?(o=new Jl(s),t.set(n,[o])):r>=a.length?(o=new Jl(s),a.push(o)):o=a[r],o}function i(){t=new WeakMap}return{get:e,dispose:i}}var to=class extends On{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Vh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},eo=class extends On{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Sg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,bg=`uniform sampler2D shadow_pass;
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
}`;function Eg(s,t,e){let i=new ss,n=new Xt,r=new Xt,a=new Qt,o=new to({depthPacking:Rh}),l=new eo,c={},h=e.maxTextureSize,f={[Nn]:Re,[Re]:Nn,[mn]:mn},u=new rn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Xt},radius:{value:4}},vertexShader:Sg,fragmentShader:bg}),p=u.clone();p.defines.HORIZONTAL_PASS=1;let m=new Be;m.setAttribute("position",new Pe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new de(m,u),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=nc;let d=this.type;this.render=function(b,E,L){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let M=s.getRenderTarget(),v=s.getActiveCubeFace(),w=s.getActiveMipmapLevel(),z=s.state;z.setBlending(Un),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let O=d!==pn&&this.type===pn,G=d===pn&&this.type!==pn;for(let J=0,H=b.length;J<H;J++){let $=b[J],k=$.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;n.copy(k.mapSize);let it=k.getFrameExtents();if(n.multiply(it),r.copy(k.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(r.x=Math.floor(h/it.x),n.x=r.x*it.x,k.mapSize.x=r.x),n.y>h&&(r.y=Math.floor(h/it.y),n.y=r.y*it.y,k.mapSize.y=r.y)),k.map===null||O===!0||G===!0){let yt=this.type!==pn?{minFilter:Ke,magFilter:Ke}:{};k.map!==null&&k.map.dispose(),k.map=new vn(n.x,n.y,yt),k.map.texture.name=$.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let ct=k.getViewportCount();for(let yt=0;yt<ct;yt++){let Nt=k.getViewport(yt);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),z.viewport(a),k.updateMatrices($,yt),i=k.getFrustum(),I(E,L,k.camera,$,this.type)}k.isPointLightShadow!==!0&&this.type===pn&&y(k,L),k.needsUpdate=!1}d=this.type,g.needsUpdate=!1,s.setRenderTarget(M,v,w)};function y(b,E){let L=t.update(A);u.defines.VSM_SAMPLES!==b.blurSamples&&(u.defines.VSM_SAMPLES=b.blurSamples,p.defines.VSM_SAMPLES=b.blurSamples,u.needsUpdate=!0,p.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new vn(n.x,n.y)),u.uniforms.shadow_pass.value=b.map.texture,u.uniforms.resolution.value=b.mapSize,u.uniforms.radius.value=b.radius,s.setRenderTarget(b.mapPass),s.clear(),s.renderBufferDirect(E,null,L,u,A,null),p.uniforms.shadow_pass.value=b.mapPass.texture,p.uniforms.resolution.value=b.mapSize,p.uniforms.radius.value=b.radius,s.setRenderTarget(b.map),s.clear(),s.renderBufferDirect(E,null,L,p,A,null)}function _(b,E,L,M){let v=null,w=L.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(w!==void 0)v=w;else if(v=L.isPointLight===!0?l:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let z=v.uuid,O=E.uuid,G=c[z];G===void 0&&(G={},c[z]=G);let J=G[O];J===void 0&&(J=v.clone(),G[O]=J,E.addEventListener("dispose",D)),v=J}if(v.visible=E.visible,v.wireframe=E.wireframe,M===pn?v.side=E.shadowSide!==null?E.shadowSide:E.side:v.side=E.shadowSide!==null?E.shadowSide:f[E.side],v.alphaMap=E.alphaMap,v.alphaTest=E.alphaTest,v.map=E.map,v.clipShadows=E.clipShadows,v.clippingPlanes=E.clippingPlanes,v.clipIntersection=E.clipIntersection,v.displacementMap=E.displacementMap,v.displacementScale=E.displacementScale,v.displacementBias=E.displacementBias,v.wireframeLinewidth=E.wireframeLinewidth,v.linewidth=E.linewidth,L.isPointLight===!0&&v.isMeshDistanceMaterial===!0){let z=s.properties.get(v);z.light=L}return v}function I(b,E,L,M,v){if(b.visible===!1)return;if(b.layers.test(E.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&v===pn)&&(!b.frustumCulled||i.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,b.matrixWorld);let O=t.update(b),G=b.material;if(Array.isArray(G)){let J=O.groups;for(let H=0,$=J.length;H<$;H++){let k=J[H],it=G[k.materialIndex];if(it&&it.visible){let ct=_(b,it,M,v);b.onBeforeShadow(s,b,E,L,O,ct,k),s.renderBufferDirect(L,null,O,ct,b,k),b.onAfterShadow(s,b,E,L,O,ct,k)}}}else if(G.visible){let J=_(b,G,M,v);b.onBeforeShadow(s,b,E,L,O,J,null),s.renderBufferDirect(L,null,O,J,b,null),b.onAfterShadow(s,b,E,L,O,J,null)}}let z=b.children;for(let O=0,G=z.length;O<G;O++)I(z[O],E,L,M,v)}function D(b){b.target.removeEventListener("dispose",D);for(let L in c){let M=c[L],v=b.target.uuid;v in M&&(M[v].dispose(),delete M[v])}}}var wg={[sa]:ra,[aa]:ca,[oa]:ha,[Vi]:la,[ra]:sa,[ca]:aa,[ha]:oa,[la]:Vi};function Tg(s,t){function e(){let T=!1,nt=new Qt,q=null,Z=new Qt(0,0,0,0);return{setMask:function(lt){q!==lt&&!T&&(s.colorMask(lt,lt,lt,lt),q=lt)},setLocked:function(lt){T=lt},setClear:function(lt,at,Rt,he,Ie){Ie===!0&&(lt*=he,at*=he,Rt*=he),nt.set(lt,at,Rt,he),Z.equals(nt)===!1&&(s.clearColor(lt,at,Rt,he),Z.copy(nt))},reset:function(){T=!1,q=null,Z.set(-1,0,0,0)}}}function i(){let T=!1,nt=!1,q=null,Z=null,lt=null;return{setReversed:function(at){if(nt!==at){let Rt=t.get("EXT_clip_control");nt?Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.ZERO_TO_ONE_EXT):Rt.clipControlEXT(Rt.LOWER_LEFT_EXT,Rt.NEGATIVE_ONE_TO_ONE_EXT);let he=lt;lt=null,this.setClear(he)}nt=at},getReversed:function(){return nt},setTest:function(at){at?st(s.DEPTH_TEST):St(s.DEPTH_TEST)},setMask:function(at){q!==at&&!T&&(s.depthMask(at),q=at)},setFunc:function(at){if(nt&&(at=wg[at]),Z!==at){switch(at){case sa:s.depthFunc(s.NEVER);break;case ra:s.depthFunc(s.ALWAYS);break;case aa:s.depthFunc(s.LESS);break;case Vi:s.depthFunc(s.LEQUAL);break;case oa:s.depthFunc(s.EQUAL);break;case la:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case ha:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=at}},setLocked:function(at){T=at},setClear:function(at){lt!==at&&(nt&&(at=1-at),s.clearDepth(at),lt=at)},reset:function(){T=!1,q=null,Z=null,lt=null,nt=!1}}}function n(){let T=!1,nt=null,q=null,Z=null,lt=null,at=null,Rt=null,he=null,Ie=null;return{setTest:function(Kt){T||(Kt?st(s.STENCIL_TEST):St(s.STENCIL_TEST))},setMask:function(Kt){nt!==Kt&&!T&&(s.stencilMask(Kt),nt=Kt)},setFunc:function(Kt,He,on){(q!==Kt||Z!==He||lt!==on)&&(s.stencilFunc(Kt,He,on),q=Kt,Z=He,lt=on)},setOp:function(Kt,He,on){(at!==Kt||Rt!==He||he!==on)&&(s.stencilOp(Kt,He,on),at=Kt,Rt=He,he=on)},setLocked:function(Kt){T=Kt},setClear:function(Kt){Ie!==Kt&&(s.clearStencil(Kt),Ie=Kt)},reset:function(){T=!1,nt=null,q=null,Z=null,lt=null,at=null,Rt=null,he=null,Ie=null}}}let r=new e,a=new i,o=new n,l=new WeakMap,c=new WeakMap,h={},f={},u=new WeakMap,p=[],m=null,A=!1,g=null,d=null,y=null,_=null,I=null,D=null,b=null,E=new Bt(0,0,0),L=0,M=!1,v=null,w=null,z=null,O=null,G=null,J=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,$=0,k=s.getParameter(s.VERSION);k.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(k)[1]),H=$>=1):k.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(k)[1]),H=$>=2);let it=null,ct={},yt=s.getParameter(s.SCISSOR_BOX),Nt=s.getParameter(s.VIEWPORT),$t=new Qt().fromArray(yt),X=new Qt().fromArray(Nt);function tt(T,nt,q,Z){let lt=new Uint8Array(4),at=s.createTexture();s.bindTexture(T,at),s.texParameteri(T,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(T,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Rt=0;Rt<q;Rt++)T===s.TEXTURE_3D||T===s.TEXTURE_2D_ARRAY?s.texImage3D(nt,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,lt):s.texImage2D(nt+Rt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,lt);return at}let At={};At[s.TEXTURE_2D]=tt(s.TEXTURE_2D,s.TEXTURE_2D,1),At[s.TEXTURE_CUBE_MAP]=tt(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),At[s.TEXTURE_2D_ARRAY]=tt(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),At[s.TEXTURE_3D]=tt(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),st(s.DEPTH_TEST),a.setFunc(Vi),Ot(!1),zt(Qo),st(s.CULL_FACE),P(Un);function st(T){h[T]!==!0&&(s.enable(T),h[T]=!0)}function St(T){h[T]!==!1&&(s.disable(T),h[T]=!1)}function Vt(T,nt){return f[T]!==nt?(s.bindFramebuffer(T,nt),f[T]=nt,T===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=nt),T===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=nt),!0):!1}function Ft(T,nt){let q=p,Z=!1;if(T){q=u.get(nt),q===void 0&&(q=[],u.set(nt,q));let lt=T.textures;if(q.length!==lt.length||q[0]!==s.COLOR_ATTACHMENT0){for(let at=0,Rt=lt.length;at<Rt;at++)q[at]=s.COLOR_ATTACHMENT0+at;q.length=lt.length,Z=!0}}else q[0]!==s.BACK&&(q[0]=s.BACK,Z=!0);Z&&s.drawBuffers(q)}function le(T){return m!==T?(s.useProgram(T),m=T,!0):!1}let kt={[Qn]:s.FUNC_ADD,[sh]:s.FUNC_SUBTRACT,[rh]:s.FUNC_REVERSE_SUBTRACT};kt[ah]=s.MIN,kt[oh]=s.MAX;let ue={[lh]:s.ZERO,[ch]:s.ONE,[hh]:s.SRC_COLOR,[na]:s.SRC_ALPHA,[mh]:s.SRC_ALPHA_SATURATE,[ph]:s.DST_COLOR,[dh]:s.DST_ALPHA,[uh]:s.ONE_MINUS_SRC_COLOR,[ia]:s.ONE_MINUS_SRC_ALPHA,[gh]:s.ONE_MINUS_DST_COLOR,[fh]:s.ONE_MINUS_DST_ALPHA,[Ah]:s.CONSTANT_COLOR,[xh]:s.ONE_MINUS_CONSTANT_COLOR,[Ch]:s.CONSTANT_ALPHA,[yh]:s.ONE_MINUS_CONSTANT_ALPHA};function P(T,nt,q,Z,lt,at,Rt,he,Ie,Kt){if(T===Un){A===!0&&(St(s.BLEND),A=!1);return}if(A===!1&&(st(s.BLEND),A=!0),T!==ih){if(T!==g||Kt!==M){if((d!==Qn||I!==Qn)&&(s.blendEquation(s.FUNC_ADD),d=Qn,I=Qn),Kt)switch(T){case bi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xs:s.blendFunc(s.ONE,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}else switch(T){case bi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Xs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case $o:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case tl:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",T);break}y=null,_=null,D=null,b=null,E.set(0,0,0),L=0,g=T,M=Kt}return}lt=lt||nt,at=at||q,Rt=Rt||Z,(nt!==d||lt!==I)&&(s.blendEquationSeparate(kt[nt],kt[lt]),d=nt,I=lt),(q!==y||Z!==_||at!==D||Rt!==b)&&(s.blendFuncSeparate(ue[q],ue[Z],ue[at],ue[Rt]),y=q,_=Z,D=at,b=Rt),(he.equals(E)===!1||Ie!==L)&&(s.blendColor(he.r,he.g,he.b,Ie),E.copy(he),L=Ie),g=T,M=!1}function Oe(T,nt){T.side===mn?St(s.CULL_FACE):st(s.CULL_FACE);let q=T.side===Re;nt&&(q=!q),Ot(q),T.blending===bi&&T.transparent===!1?P(Un):P(T.blending,T.blendEquation,T.blendSrc,T.blendDst,T.blendEquationAlpha,T.blendSrcAlpha,T.blendDstAlpha,T.blendColor,T.blendAlpha,T.premultipliedAlpha),a.setFunc(T.depthFunc),a.setTest(T.depthTest),a.setMask(T.depthWrite),r.setMask(T.colorWrite);let Z=T.stencilWrite;o.setTest(Z),Z&&(o.setMask(T.stencilWriteMask),o.setFunc(T.stencilFunc,T.stencilRef,T.stencilFuncMask),o.setOp(T.stencilFail,T.stencilZFail,T.stencilZPass)),ie(T.polygonOffset,T.polygonOffsetFactor,T.polygonOffsetUnits),T.alphaToCoverage===!0?st(s.SAMPLE_ALPHA_TO_COVERAGE):St(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(T){v!==T&&(T?s.frontFace(s.CW):s.frontFace(s.CCW),v=T)}function zt(T){T!==th?(st(s.CULL_FACE),T!==w&&(T===Qo?s.cullFace(s.BACK):T===eh?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):St(s.CULL_FACE),w=T}function It(T){T!==z&&(H&&s.lineWidth(T),z=T)}function ie(T,nt,q){T?(st(s.POLYGON_OFFSET_FILL),(O!==nt||G!==q)&&(s.polygonOffset(nt,q),O=nt,G=q)):St(s.POLYGON_OFFSET_FILL)}function vt(T){T?st(s.SCISSOR_TEST):St(s.SCISSOR_TEST)}function S(T){T===void 0&&(T=s.TEXTURE0+J-1),it!==T&&(s.activeTexture(T),it=T)}function x(T,nt,q){q===void 0&&(it===null?q=s.TEXTURE0+J-1:q=it);let Z=ct[q];Z===void 0&&(Z={type:void 0,texture:void 0},ct[q]=Z),(Z.type!==T||Z.texture!==nt)&&(it!==q&&(s.activeTexture(q),it=q),s.bindTexture(T,nt||At[T]),Z.type=T,Z.texture=nt)}function N(){let T=ct[it];T!==void 0&&T.type!==void 0&&(s.bindTexture(T.type,null),T.type=void 0,T.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function K(){try{s.compressedTexImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function xt(){try{s.texSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function rt(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ht(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function Gt(){try{s.texStorage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function j(){try{s.texStorage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function ut(){try{s.texImage2D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function _t(){try{s.texImage3D.apply(s,arguments)}catch(T){console.error("THREE.WebGLState:",T)}}function bt(T){$t.equals(T)===!1&&(s.scissor(T.x,T.y,T.z,T.w),$t.copy(T))}function dt(T){X.equals(T)===!1&&(s.viewport(T.x,T.y,T.z,T.w),X.copy(T))}function qt(T,nt){let q=c.get(nt);q===void 0&&(q=new WeakMap,c.set(nt,q));let Z=q.get(T);Z===void 0&&(Z=s.getUniformBlockIndex(nt,T.name),q.set(T,Z))}function Ut(T,nt){let Z=c.get(nt).get(T);l.get(nt)!==Z&&(s.uniformBlockBinding(nt,Z,T.__bindingPointIndex),l.set(nt,Z))}function ee(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},it=null,ct={},f={},u=new WeakMap,p=[],m=null,A=!1,g=null,d=null,y=null,_=null,I=null,D=null,b=null,E=new Bt(0,0,0),L=0,M=!1,v=null,w=null,z=null,O=null,G=null,$t.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:st,disable:St,bindFramebuffer:Vt,drawBuffers:Ft,useProgram:le,setBlending:P,setMaterial:Oe,setFlipSided:Ot,setCullFace:zt,setLineWidth:It,setPolygonOffset:ie,setScissorTest:vt,activeTexture:S,bindTexture:x,unbindTexture:N,compressedTexImage2D:Y,compressedTexImage3D:K,texImage2D:ut,texImage3D:_t,updateUBOMapping:qt,uniformBlockBinding:Ut,texStorage2D:Gt,texStorage3D:j,texSubImage2D:W,texSubImage3D:xt,compressedTexSubImage2D:rt,compressedTexSubImage3D:ht,scissor:bt,viewport:dt,reset:ee}}function Kl(s,t,e,i){let n=Vg(i);switch(e){case lc:return s*t;case hc:return s*t;case uc:return s*t*2;case dc:return s*t/n.components*n.byteLength;case _o:return s*t/n.components*n.byteLength;case fc:return s*t*2/n.components*n.byteLength;case Mo:return s*t*2/n.components*n.byteLength;case cc:return s*t*3/n.components*n.byteLength;case Je:return s*t*4/n.components*n.byteLength;case So:return s*t*4/n.components*n.byteLength;case qs:case ks:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Gs:case Hs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ma:case xa:return Math.max(s,16)*Math.max(t,8)/4;case ga:case Aa:return Math.max(s,8)*Math.max(t,8)/2;case Ca:case ya:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ia:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case Ma:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case ba:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case wa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ta:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Pa:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case La:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Ua:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Da:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ws:case Na:case Fa:return Math.ceil(s/4)*Math.ceil(t/4)*16;case pc:case Ba:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Oa:case za:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Vg(s){switch(s){case yn:case rc:return{byteLength:1,components:1};case is:case ac:case us:return{byteLength:2,components:1};case vo:case Io:return{byteLength:2,components:4};case ii:case yo:case An:return{byteLength:4,components:1};case oc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function Rg(s,t,e,i,n,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Xt,h=new WeakMap,f,u=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(S,x){return p?new OffscreenCanvas(S,x):Js("canvas")}function A(S,x,N){let Y=1,K=vt(S);if((K.width>N||K.height>N)&&(Y=N/Math.max(K.width,K.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&S instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&S instanceof ImageBitmap||typeof VideoFrame!="undefined"&&S instanceof VideoFrame){let W=Math.floor(Y*K.width),xt=Math.floor(Y*K.height);f===void 0&&(f=m(W,xt));let rt=x?m(W,xt):f;return rt.width=W,rt.height=xt,rt.getContext("2d").drawImage(S,0,0,W,xt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+K.width+"x"+K.height+") to ("+W+"x"+xt+")."),rt}else return"data"in S&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+K.width+"x"+K.height+")."),S;return S}function g(S){return S.generateMipmaps}function d(S){s.generateMipmap(S)}function y(S){return S.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:S.isWebGL3DRenderTarget?s.TEXTURE_3D:S.isWebGLArrayRenderTarget||S.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function _(S,x,N,Y,K=!1){if(S!==null){if(s[S]!==void 0)return s[S];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+S+"'")}let W=x;if(x===s.RED&&(N===s.FLOAT&&(W=s.R32F),N===s.HALF_FLOAT&&(W=s.R16F),N===s.UNSIGNED_BYTE&&(W=s.R8)),x===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(W=s.R8UI),N===s.UNSIGNED_SHORT&&(W=s.R16UI),N===s.UNSIGNED_INT&&(W=s.R32UI),N===s.BYTE&&(W=s.R8I),N===s.SHORT&&(W=s.R16I),N===s.INT&&(W=s.R32I)),x===s.RG&&(N===s.FLOAT&&(W=s.RG32F),N===s.HALF_FLOAT&&(W=s.RG16F),N===s.UNSIGNED_BYTE&&(W=s.RG8)),x===s.RG_INTEGER&&(N===s.UNSIGNED_BYTE&&(W=s.RG8UI),N===s.UNSIGNED_SHORT&&(W=s.RG16UI),N===s.UNSIGNED_INT&&(W=s.RG32UI),N===s.BYTE&&(W=s.RG8I),N===s.SHORT&&(W=s.RG16I),N===s.INT&&(W=s.RG32I)),x===s.RGB_INTEGER&&(N===s.UNSIGNED_BYTE&&(W=s.RGB8UI),N===s.UNSIGNED_SHORT&&(W=s.RGB16UI),N===s.UNSIGNED_INT&&(W=s.RGB32UI),N===s.BYTE&&(W=s.RGB8I),N===s.SHORT&&(W=s.RGB16I),N===s.INT&&(W=s.RGB32I)),x===s.RGBA_INTEGER&&(N===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),N===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),N===s.UNSIGNED_INT&&(W=s.RGBA32UI),N===s.BYTE&&(W=s.RGBA8I),N===s.SHORT&&(W=s.RGBA16I),N===s.INT&&(W=s.RGBA32I)),x===s.RGB&&N===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),x===s.RGBA){let xt=K?pr:Ht.getTransfer(Y);N===s.FLOAT&&(W=s.RGBA32F),N===s.HALF_FLOAT&&(W=s.RGBA16F),N===s.UNSIGNED_BYTE&&(W=xt===jt?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function I(S,x){let N;return S?x===null||x===ii||x===Li?N=s.DEPTH24_STENCIL8:x===An?N=s.DEPTH32F_STENCIL8:x===is&&(N=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):x===null||x===ii||x===Li?N=s.DEPTH_COMPONENT24:x===An?N=s.DEPTH_COMPONENT32F:x===is&&(N=s.DEPTH_COMPONENT16),N}function D(S,x){return g(S)===!0||S.isFramebufferTexture&&S.minFilter!==Ke&&S.minFilter!==nn?Math.log2(Math.max(x.width,x.height))+1:S.mipmaps!==void 0&&S.mipmaps.length>0?S.mipmaps.length:S.isCompressedTexture&&Array.isArray(S.image)?x.mipmaps.length:1}function b(S){let x=S.target;x.removeEventListener("dispose",b),L(x),x.isVideoTexture&&h.delete(x)}function E(S){let x=S.target;x.removeEventListener("dispose",E),v(x)}function L(S){let x=i.get(S);if(x.__webglInit===void 0)return;let N=S.source,Y=u.get(N);if(Y){let K=Y[x.__cacheKey];K.usedTimes--,K.usedTimes===0&&M(S),Object.keys(Y).length===0&&u.delete(N)}i.remove(S)}function M(S){let x=i.get(S);s.deleteTexture(x.__webglTexture);let N=S.source,Y=u.get(N);delete Y[x.__cacheKey],a.memory.textures--}function v(S){let x=i.get(S);if(S.depthTexture&&(S.depthTexture.dispose(),i.remove(S.depthTexture)),S.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(x.__webglFramebuffer[Y]))for(let K=0;K<x.__webglFramebuffer[Y].length;K++)s.deleteFramebuffer(x.__webglFramebuffer[Y][K]);else s.deleteFramebuffer(x.__webglFramebuffer[Y]);x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer[Y])}else{if(Array.isArray(x.__webglFramebuffer))for(let Y=0;Y<x.__webglFramebuffer.length;Y++)s.deleteFramebuffer(x.__webglFramebuffer[Y]);else s.deleteFramebuffer(x.__webglFramebuffer);if(x.__webglDepthbuffer&&s.deleteRenderbuffer(x.__webglDepthbuffer),x.__webglMultisampledFramebuffer&&s.deleteFramebuffer(x.__webglMultisampledFramebuffer),x.__webglColorRenderbuffer)for(let Y=0;Y<x.__webglColorRenderbuffer.length;Y++)x.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(x.__webglColorRenderbuffer[Y]);x.__webglDepthRenderbuffer&&s.deleteRenderbuffer(x.__webglDepthRenderbuffer)}let N=S.textures;for(let Y=0,K=N.length;Y<K;Y++){let W=i.get(N[Y]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),i.remove(N[Y])}i.remove(S)}let w=0;function z(){w=0}function O(){let S=w;return S>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+S+" texture units while this GPU supports only "+n.maxTextures),w+=1,S}function G(S){let x=[];return x.push(S.wrapS),x.push(S.wrapT),x.push(S.wrapR||0),x.push(S.magFilter),x.push(S.minFilter),x.push(S.anisotropy),x.push(S.internalFormat),x.push(S.format),x.push(S.type),x.push(S.generateMipmaps),x.push(S.premultiplyAlpha),x.push(S.flipY),x.push(S.unpackAlignment),x.push(S.colorSpace),x.join()}function J(S,x){let N=i.get(S);if(S.isVideoTexture&&It(S),S.isRenderTargetTexture===!1&&S.version>0&&N.__version!==S.version){let Y=S.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(N,S,x);return}}e.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+x)}function H(S,x){let N=i.get(S);if(S.version>0&&N.__version!==S.version){X(N,S,x);return}e.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+x)}function $(S,x){let N=i.get(S);if(S.version>0&&N.__version!==S.version){X(N,S,x);return}e.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+x)}function k(S,x){let N=i.get(S);if(S.version>0&&N.__version!==S.version){tt(N,S,x);return}e.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+x)}let it={[fa]:s.REPEAT,[ei]:s.CLAMP_TO_EDGE,[pa]:s.MIRRORED_REPEAT},ct={[Ke]:s.NEAREST,[Th]:s.NEAREST_MIPMAP_NEAREST,[As]:s.NEAREST_MIPMAP_LINEAR,[nn]:s.LINEAR,[Mr]:s.LINEAR_MIPMAP_NEAREST,[ni]:s.LINEAR_MIPMAP_LINEAR},yt={[Lh]:s.NEVER,[Oh]:s.ALWAYS,[Uh]:s.LESS,[mc]:s.LEQUAL,[Dh]:s.EQUAL,[Bh]:s.GEQUAL,[Nh]:s.GREATER,[Fh]:s.NOTEQUAL};function Nt(S,x){if(x.type===An&&t.has("OES_texture_float_linear")===!1&&(x.magFilter===nn||x.magFilter===Mr||x.magFilter===As||x.magFilter===ni||x.minFilter===nn||x.minFilter===Mr||x.minFilter===As||x.minFilter===ni)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(S,s.TEXTURE_WRAP_S,it[x.wrapS]),s.texParameteri(S,s.TEXTURE_WRAP_T,it[x.wrapT]),(S===s.TEXTURE_3D||S===s.TEXTURE_2D_ARRAY)&&s.texParameteri(S,s.TEXTURE_WRAP_R,it[x.wrapR]),s.texParameteri(S,s.TEXTURE_MAG_FILTER,ct[x.magFilter]),s.texParameteri(S,s.TEXTURE_MIN_FILTER,ct[x.minFilter]),x.compareFunction&&(s.texParameteri(S,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(S,s.TEXTURE_COMPARE_FUNC,yt[x.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(x.magFilter===Ke||x.minFilter!==As&&x.minFilter!==ni||x.type===An&&t.has("OES_texture_float_linear")===!1)return;if(x.anisotropy>1||i.get(x).__currentAnisotropy){let N=t.get("EXT_texture_filter_anisotropic");s.texParameterf(S,N.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(x.anisotropy,n.getMaxAnisotropy())),i.get(x).__currentAnisotropy=x.anisotropy}}}function $t(S,x){let N=!1;S.__webglInit===void 0&&(S.__webglInit=!0,x.addEventListener("dispose",b));let Y=x.source,K=u.get(Y);K===void 0&&(K={},u.set(Y,K));let W=G(x);if(W!==S.__cacheKey){K[W]===void 0&&(K[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,N=!0),K[W].usedTimes++;let xt=K[S.__cacheKey];xt!==void 0&&(K[S.__cacheKey].usedTimes--,xt.usedTimes===0&&M(x)),S.__cacheKey=W,S.__webglTexture=K[W].texture}return N}function X(S,x,N){let Y=s.TEXTURE_2D;(x.isDataArrayTexture||x.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),x.isData3DTexture&&(Y=s.TEXTURE_3D);let K=$t(S,x),W=x.source;e.bindTexture(Y,S.__webglTexture,s.TEXTURE0+N);let xt=i.get(W);if(W.version!==xt.__version||K===!0){e.activeTexture(s.TEXTURE0+N);let rt=Ht.getPrimaries(Ht.workingColorSpace),ht=x.colorSpace===Ln?null:Ht.getPrimaries(x.colorSpace),Gt=x.colorSpace===Ln||rt===ht?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Gt);let j=A(x.image,!1,n.maxTextureSize);j=ie(x,j);let ut=r.convert(x.format,x.colorSpace),_t=r.convert(x.type),bt=_(x.internalFormat,ut,_t,x.colorSpace,x.isVideoTexture);Nt(Y,x);let dt,qt=x.mipmaps,Ut=x.isVideoTexture!==!0,ee=xt.__version===void 0||K===!0,T=W.dataReady,nt=D(x,j);if(x.isDepthTexture)bt=I(x.format===Ui,x.type),ee&&(Ut?e.texStorage2D(s.TEXTURE_2D,1,bt,j.width,j.height):e.texImage2D(s.TEXTURE_2D,0,bt,j.width,j.height,0,ut,_t,null));else if(x.isDataTexture)if(qt.length>0){Ut&&ee&&e.texStorage2D(s.TEXTURE_2D,nt,bt,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)dt=qt[q],Ut?T&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,dt.width,dt.height,ut,_t,dt.data):e.texImage2D(s.TEXTURE_2D,q,bt,dt.width,dt.height,0,ut,_t,dt.data);x.generateMipmaps=!1}else Ut?(ee&&e.texStorage2D(s.TEXTURE_2D,nt,bt,j.width,j.height),T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,j.width,j.height,ut,_t,j.data)):e.texImage2D(s.TEXTURE_2D,0,bt,j.width,j.height,0,ut,_t,j.data);else if(x.isCompressedTexture)if(x.isCompressedArrayTexture){Ut&&ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,bt,qt[0].width,qt[0].height,j.depth);for(let q=0,Z=qt.length;q<Z;q++)if(dt=qt[q],x.format!==Je)if(ut!==null)if(Ut){if(T)if(x.layerUpdates.size>0){let lt=Kl(dt.width,dt.height,x.format,x.type);for(let at of x.layerUpdates){let Rt=dt.data.subarray(at*lt/dt.data.BYTES_PER_ELEMENT,(at+1)*lt/dt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,at,dt.width,dt.height,1,ut,Rt)}x.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,dt.width,dt.height,j.depth,ut,dt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,q,bt,dt.width,dt.height,j.depth,0,dt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ut?T&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,q,0,0,0,dt.width,dt.height,j.depth,ut,_t,dt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,q,bt,dt.width,dt.height,j.depth,0,ut,_t,dt.data)}else{Ut&&ee&&e.texStorage2D(s.TEXTURE_2D,nt,bt,qt[0].width,qt[0].height);for(let q=0,Z=qt.length;q<Z;q++)dt=qt[q],x.format!==Je?ut!==null?Ut?T&&e.compressedTexSubImage2D(s.TEXTURE_2D,q,0,0,dt.width,dt.height,ut,dt.data):e.compressedTexImage2D(s.TEXTURE_2D,q,bt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ut?T&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,dt.width,dt.height,ut,_t,dt.data):e.texImage2D(s.TEXTURE_2D,q,bt,dt.width,dt.height,0,ut,_t,dt.data)}else if(x.isDataArrayTexture)if(Ut){if(ee&&e.texStorage3D(s.TEXTURE_2D_ARRAY,nt,bt,j.width,j.height,j.depth),T)if(x.layerUpdates.size>0){let q=Kl(j.width,j.height,x.format,x.type);for(let Z of x.layerUpdates){let lt=j.data.subarray(Z*q/j.data.BYTES_PER_ELEMENT,(Z+1)*q/j.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,j.width,j.height,1,ut,_t,lt)}x.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,j.width,j.height,j.depth,ut,_t,j.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,bt,j.width,j.height,j.depth,0,ut,_t,j.data);else if(x.isData3DTexture)Ut?(ee&&e.texStorage3D(s.TEXTURE_3D,nt,bt,j.width,j.height,j.depth),T&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,j.width,j.height,j.depth,ut,_t,j.data)):e.texImage3D(s.TEXTURE_3D,0,bt,j.width,j.height,j.depth,0,ut,_t,j.data);else if(x.isFramebufferTexture){if(ee)if(Ut)e.texStorage2D(s.TEXTURE_2D,nt,bt,j.width,j.height);else{let q=j.width,Z=j.height;for(let lt=0;lt<nt;lt++)e.texImage2D(s.TEXTURE_2D,lt,bt,q,Z,0,ut,_t,null),q>>=1,Z>>=1}}else if(qt.length>0){if(Ut&&ee){let q=vt(qt[0]);e.texStorage2D(s.TEXTURE_2D,nt,bt,q.width,q.height)}for(let q=0,Z=qt.length;q<Z;q++)dt=qt[q],Ut?T&&e.texSubImage2D(s.TEXTURE_2D,q,0,0,ut,_t,dt):e.texImage2D(s.TEXTURE_2D,q,bt,ut,_t,dt);x.generateMipmaps=!1}else if(Ut){if(ee){let q=vt(j);e.texStorage2D(s.TEXTURE_2D,nt,bt,q.width,q.height)}T&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,ut,_t,j)}else e.texImage2D(s.TEXTURE_2D,0,bt,ut,_t,j);g(x)&&d(Y),xt.__version=W.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function tt(S,x,N){if(x.image.length!==6)return;let Y=$t(S,x),K=x.source;e.bindTexture(s.TEXTURE_CUBE_MAP,S.__webglTexture,s.TEXTURE0+N);let W=i.get(K);if(K.version!==W.__version||Y===!0){e.activeTexture(s.TEXTURE0+N);let xt=Ht.getPrimaries(Ht.workingColorSpace),rt=x.colorSpace===Ln?null:Ht.getPrimaries(x.colorSpace),ht=x.colorSpace===Ln||xt===rt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,x.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,x.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,x.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ht);let Gt=x.isCompressedTexture||x.image[0].isCompressedTexture,j=x.image[0]&&x.image[0].isDataTexture,ut=[];for(let Z=0;Z<6;Z++)!Gt&&!j?ut[Z]=A(x.image[Z],!0,n.maxCubemapSize):ut[Z]=j?x.image[Z].image:x.image[Z],ut[Z]=ie(x,ut[Z]);let _t=ut[0],bt=r.convert(x.format,x.colorSpace),dt=r.convert(x.type),qt=_(x.internalFormat,bt,dt,x.colorSpace),Ut=x.isVideoTexture!==!0,ee=W.__version===void 0||Y===!0,T=K.dataReady,nt=D(x,_t);Nt(s.TEXTURE_CUBE_MAP,x);let q;if(Gt){Ut&&ee&&e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,qt,_t.width,_t.height);for(let Z=0;Z<6;Z++){q=ut[Z].mipmaps;for(let lt=0;lt<q.length;lt++){let at=q[lt];x.format!==Je?bt!==null?Ut?T&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,at.width,at.height,bt,at.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,qt,at.width,at.height,0,at.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ut?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,0,0,at.width,at.height,bt,dt,at.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt,qt,at.width,at.height,0,bt,dt,at.data)}}}else{if(q=x.mipmaps,Ut&&ee){q.length>0&&nt++;let Z=vt(ut[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,nt,qt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(j){Ut?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,ut[Z].width,ut[Z].height,bt,dt,ut[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,ut[Z].width,ut[Z].height,0,bt,dt,ut[Z].data);for(let lt=0;lt<q.length;lt++){let Rt=q[lt].image[Z].image;Ut?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,Rt.width,Rt.height,bt,dt,Rt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,qt,Rt.width,Rt.height,0,bt,dt,Rt.data)}}else{Ut?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,bt,dt,ut[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,qt,bt,dt,ut[Z]);for(let lt=0;lt<q.length;lt++){let at=q[lt];Ut?T&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,0,0,bt,dt,at.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,lt+1,qt,bt,dt,at.image[Z])}}}g(x)&&d(s.TEXTURE_CUBE_MAP),W.__version=K.version,x.onUpdate&&x.onUpdate(x)}S.__version=x.version}function At(S,x,N,Y,K,W){let xt=r.convert(N.format,N.colorSpace),rt=r.convert(N.type),ht=_(N.internalFormat,xt,rt,N.colorSpace),Gt=i.get(x),j=i.get(N);if(j.__renderTarget=x,!Gt.__hasExternalTextures){let ut=Math.max(1,x.width>>W),_t=Math.max(1,x.height>>W);K===s.TEXTURE_3D||K===s.TEXTURE_2D_ARRAY?e.texImage3D(K,W,ht,ut,_t,x.depth,0,xt,rt,null):e.texImage2D(K,W,ht,ut,_t,0,xt,rt,null)}e.bindFramebuffer(s.FRAMEBUFFER,S),zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,K,j.__webglTexture,0,Ot(x)):(K===s.TEXTURE_2D||K>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&K<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,K,j.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function st(S,x,N){if(s.bindRenderbuffer(s.RENDERBUFFER,S),x.depthBuffer){let Y=x.depthTexture,K=Y&&Y.isDepthTexture?Y.type:null,W=I(x.stencilBuffer,K),xt=x.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,rt=Ot(x);zt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,rt,W,x.width,x.height):N?s.renderbufferStorageMultisample(s.RENDERBUFFER,rt,W,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,W,x.width,x.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,xt,s.RENDERBUFFER,S)}else{let Y=x.textures;for(let K=0;K<Y.length;K++){let W=Y[K],xt=r.convert(W.format,W.colorSpace),rt=r.convert(W.type),ht=_(W.internalFormat,xt,rt,W.colorSpace),Gt=Ot(x);N&&zt(x)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Gt,ht,x.width,x.height):zt(x)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Gt,ht,x.width,x.height):s.renderbufferStorage(s.RENDERBUFFER,ht,x.width,x.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function St(S,x){if(x&&x.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,S),!(x.depthTexture&&x.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=i.get(x.depthTexture);Y.__renderTarget=x,(!Y.__webglTexture||x.depthTexture.image.width!==x.width||x.depthTexture.image.height!==x.height)&&(x.depthTexture.image.width=x.width,x.depthTexture.image.height=x.height,x.depthTexture.needsUpdate=!0),J(x.depthTexture,0);let K=Y.__webglTexture,W=Ot(x);if(x.depthTexture.format===Ei)zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(x.depthTexture.format===Ui)zt(x)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function Vt(S){let x=i.get(S),N=S.isWebGLCubeRenderTarget===!0;if(x.__boundDepthTexture!==S.depthTexture){let Y=S.depthTexture;if(x.__depthDisposeCallback&&x.__depthDisposeCallback(),Y){let K=()=>{delete x.__boundDepthTexture,delete x.__depthDisposeCallback,Y.removeEventListener("dispose",K)};Y.addEventListener("dispose",K),x.__depthDisposeCallback=K}x.__boundDepthTexture=Y}if(S.depthTexture&&!x.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");St(x.__webglFramebuffer,S)}else if(N){x.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer[Y]),x.__webglDepthbuffer[Y]===void 0)x.__webglDepthbuffer[Y]=s.createRenderbuffer(),st(x.__webglDepthbuffer[Y],S,!1);else{let K=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=x.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,x.__webglFramebuffer),x.__webglDepthbuffer===void 0)x.__webglDepthbuffer=s.createRenderbuffer(),st(x.__webglDepthbuffer,S,!1);else{let Y=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,K=x.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,K),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,K)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(S,x,N){let Y=i.get(S);x!==void 0&&At(Y.__webglFramebuffer,S,S.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&Vt(S)}function le(S){let x=S.texture,N=i.get(S),Y=i.get(x);S.addEventListener("dispose",E);let K=S.textures,W=S.isWebGLCubeRenderTarget===!0,xt=K.length>1;if(xt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=x.version,a.memory.textures++),W){N.__webglFramebuffer=[];for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer[rt]=[];for(let ht=0;ht<x.mipmaps.length;ht++)N.__webglFramebuffer[rt][ht]=s.createFramebuffer()}else N.__webglFramebuffer[rt]=s.createFramebuffer()}else{if(x.mipmaps&&x.mipmaps.length>0){N.__webglFramebuffer=[];for(let rt=0;rt<x.mipmaps.length;rt++)N.__webglFramebuffer[rt]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(xt)for(let rt=0,ht=K.length;rt<ht;rt++){let Gt=i.get(K[rt]);Gt.__webglTexture===void 0&&(Gt.__webglTexture=s.createTexture(),a.memory.textures++)}if(S.samples>0&&zt(S)===!1){N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let rt=0;rt<K.length;rt++){let ht=K[rt];N.__webglColorRenderbuffer[rt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[rt]);let Gt=r.convert(ht.format,ht.colorSpace),j=r.convert(ht.type),ut=_(ht.internalFormat,Gt,j,ht.colorSpace,S.isXRRenderTarget===!0),_t=Ot(S);s.renderbufferStorageMultisample(s.RENDERBUFFER,_t,ut,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+rt,s.RENDERBUFFER,N.__webglColorRenderbuffer[rt])}s.bindRenderbuffer(s.RENDERBUFFER,null),S.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),st(N.__webglDepthRenderbuffer,S,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),Nt(s.TEXTURE_CUBE_MAP,x);for(let rt=0;rt<6;rt++)if(x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(N.__webglFramebuffer[rt][ht],S,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,ht);else At(N.__webglFramebuffer[rt],S,x,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+rt,0);g(x)&&d(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(xt){for(let rt=0,ht=K.length;rt<ht;rt++){let Gt=K[rt],j=i.get(Gt);e.bindTexture(s.TEXTURE_2D,j.__webglTexture),Nt(s.TEXTURE_2D,Gt),At(N.__webglFramebuffer,S,Gt,s.COLOR_ATTACHMENT0+rt,s.TEXTURE_2D,0),g(Gt)&&d(s.TEXTURE_2D)}e.unbindTexture()}else{let rt=s.TEXTURE_2D;if((S.isWebGL3DRenderTarget||S.isWebGLArrayRenderTarget)&&(rt=S.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(rt,Y.__webglTexture),Nt(rt,x),x.mipmaps&&x.mipmaps.length>0)for(let ht=0;ht<x.mipmaps.length;ht++)At(N.__webglFramebuffer[ht],S,x,s.COLOR_ATTACHMENT0,rt,ht);else At(N.__webglFramebuffer,S,x,s.COLOR_ATTACHMENT0,rt,0);g(x)&&d(rt),e.unbindTexture()}S.depthBuffer&&Vt(S)}function kt(S){let x=S.textures;for(let N=0,Y=x.length;N<Y;N++){let K=x[N];if(g(K)){let W=y(S),xt=i.get(K).__webglTexture;e.bindTexture(W,xt),d(W),e.unbindTexture()}}}let ue=[],P=[];function Oe(S){if(S.samples>0){if(zt(S)===!1){let x=S.textures,N=S.width,Y=S.height,K=s.COLOR_BUFFER_BIT,W=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,xt=i.get(S),rt=x.length>1;if(rt)for(let ht=0;ht<x.length;ht++)e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,xt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglFramebuffer);for(let ht=0;ht<x.length;ht++){if(S.resolveDepthBuffer&&(S.depthBuffer&&(K|=s.DEPTH_BUFFER_BIT),S.stencilBuffer&&S.resolveStencilBuffer&&(K|=s.STENCIL_BUFFER_BIT)),rt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let Gt=i.get(x[ht]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Gt,0)}s.blitFramebuffer(0,0,N,Y,0,0,N,Y,K,s.NEAREST),l===!0&&(ue.length=0,P.length=0,ue.push(s.COLOR_ATTACHMENT0+ht),S.depthBuffer&&S.resolveDepthBuffer===!1&&(ue.push(W),P.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,P)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ue))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),rt)for(let ht=0;ht<x.length;ht++){e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.RENDERBUFFER,xt.__webglColorRenderbuffer[ht]);let Gt=i.get(x[ht]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,xt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ht,s.TEXTURE_2D,Gt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,xt.__webglMultisampledFramebuffer)}else if(S.depthBuffer&&S.resolveDepthBuffer===!1&&l){let x=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[x])}}}function Ot(S){return Math.min(n.maxSamples,S.samples)}function zt(S){let x=i.get(S);return S.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&x.__useRenderToTexture!==!1}function It(S){let x=a.render.frame;h.get(S)!==x&&(h.set(S,x),S.update())}function ie(S,x){let N=S.colorSpace,Y=S.format,K=S.type;return S.isCompressedTexture===!0||S.isVideoTexture===!0||N!==ki&&N!==Ln&&(Ht.getTransfer(N)===jt?(Y!==Je||K!==yn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),x}function vt(S){return typeof HTMLImageElement!="undefined"&&S instanceof HTMLImageElement?(c.width=S.naturalWidth||S.width,c.height=S.naturalHeight||S.height):typeof VideoFrame!="undefined"&&S instanceof VideoFrame?(c.width=S.displayWidth,c.height=S.displayHeight):(c.width=S.width,c.height=S.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=H,this.setTexture3D=$,this.setTextureCube=k,this.rebindTextures=Ft,this.setupRenderTarget=le,this.updateRenderTargetMipmap=kt,this.updateMultisampleRenderTarget=Oe,this.setupDepthRenderbuffer=Vt,this.setupFrameBufferTexture=At,this.useMultisampledRTT=zt}function Pg(s,t){function e(i,n=Ln){let r,a=Ht.getTransfer(n);if(i===yn)return s.UNSIGNED_BYTE;if(i===vo)return s.UNSIGNED_SHORT_4_4_4_4;if(i===Io)return s.UNSIGNED_SHORT_5_5_5_1;if(i===oc)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===rc)return s.BYTE;if(i===ac)return s.SHORT;if(i===is)return s.UNSIGNED_SHORT;if(i===yo)return s.INT;if(i===ii)return s.UNSIGNED_INT;if(i===An)return s.FLOAT;if(i===us)return s.HALF_FLOAT;if(i===lc)return s.ALPHA;if(i===cc)return s.RGB;if(i===Je)return s.RGBA;if(i===hc)return s.LUMINANCE;if(i===uc)return s.LUMINANCE_ALPHA;if(i===Ei)return s.DEPTH_COMPONENT;if(i===Ui)return s.DEPTH_STENCIL;if(i===dc)return s.RED;if(i===_o)return s.RED_INTEGER;if(i===fc)return s.RG;if(i===Mo)return s.RG_INTEGER;if(i===So)return s.RGBA_INTEGER;if(i===qs||i===ks||i===Gs||i===Hs)if(a===jt)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(i===qs)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(i===qs)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ks)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Gs)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Hs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===ga||i===ma||i===Aa||i===xa)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(i===ga)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===ma)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Aa)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===xa)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===Ca||i===ya||i===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(i===Ca||i===ya)return a===jt?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(i===va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Ia||i===_a||i===Ma||i===Sa||i===ba||i===Ea||i===wa||i===Ta||i===Va||i===Ra||i===Pa||i===La||i===Ua||i===Da)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(i===Ia)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===_a)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===Ma)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Sa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===ba)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Ea)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===wa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===Ta)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===Va)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Ra)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===Pa)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===La)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Ua)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Da)return a===jt?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ws||i===Na||i===Fa)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(i===Ws)return a===jt?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Na)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===Fa)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===pc||i===Ba||i===Oa||i===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(i===Ws)return r.COMPRESSED_RED_RGTC1_EXT;if(i===Ba)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===Oa)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Li?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}var no=class extends Se{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ae=class extends be{constructor(){super(),this.isGroup=!0,this.type="Group"}},Lg={type:"move"},ns=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new U,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new U),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new U,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new U),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,i),d=this._getHandJoint(c,A);g!==null&&(d.matrix.fromArray(g.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=g.radius),d.visible=g!==null}let h=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],u=h.position.distanceTo(f.position),p=.02,m=.005;c.inputState.pinching&&u>p+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=p-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&r!==null&&(n=r),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Lg)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Ug=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Dg=`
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

}`,io=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let n=new Fe,r=t.properties.get(n);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,i=new rn({vertexShader:Ug,fragmentShader:Dg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new de(new Fi(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},so=class extends Fn{constructor(t,e){super();let i=this,n=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,f=null,u=null,p=null,m=null,A=new io,g=e.getContextAttributes(),d=null,y=null,_=[],I=[],D=new Xt,b=null,E=new Se;E.viewport=new Qt;let L=new Se;L.viewport=new Qt;let M=[E,L],v=new no,w=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=_[X];return tt===void 0&&(tt=new ns,_[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=_[X];return tt===void 0&&(tt=new ns,_[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=_[X];return tt===void 0&&(tt=new ns,_[X]=tt),tt.getHandSpace()};function O(X){let tt=I.indexOf(X.inputSource);if(tt===-1)return;let At=_[tt];At!==void 0&&(At.update(X.inputSource,X.frame,c||a),At.dispatchEvent({type:X.type,data:X.inputSource}))}function G(){n.removeEventListener("select",O),n.removeEventListener("selectstart",O),n.removeEventListener("selectend",O),n.removeEventListener("squeeze",O),n.removeEventListener("squeezestart",O),n.removeEventListener("squeezeend",O),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",J);for(let X=0;X<_.length;X++){let tt=I[X];tt!==null&&(I[X]=null,_[X].disconnect(tt))}w=null,z=null,A.reset(),t.setRenderTarget(d),p=null,u=null,f=null,n=null,y=null,$t.stop(),i.isPresenting=!1,t.setPixelRatio(b),t.setSize(D.width,D.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return u!==null?u:p},this.getBinding=function(){return f},this.getFrame=function(){return m},this.getSession=function(){return n},this.setSession=async function(X){if(n=X,n!==null){if(d=t.getRenderTarget(),n.addEventListener("select",O),n.addEventListener("selectstart",O),n.addEventListener("selectend",O),n.addEventListener("squeeze",O),n.addEventListener("squeezestart",O),n.addEventListener("squeezeend",O),n.addEventListener("end",G),n.addEventListener("inputsourceschange",J),g.xrCompatible!==!0&&await e.makeXRCompatible(),b=t.getPixelRatio(),t.getSize(D),n.renderState.layers===void 0){let tt={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(n,e,tt),n.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new vn(p.framebufferWidth,p.framebufferHeight,{format:Je,type:yn,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let tt=null,At=null,st=null;g.depth&&(st=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=g.stencil?Ui:Ei,At=g.stencil?Li:ii);let St={colorFormat:e.RGBA8,depthFormat:st,scaleFactor:r};f=new XRWebGLBinding(n,e),u=f.createProjectionLayer(St),n.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),y=new vn(u.textureWidth,u.textureHeight,{format:Je,type:yn,depthTexture:new ar(u.textureWidth,u.textureHeight,At,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:u.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await n.requestReferenceSpace(o),$t.setContext(n),$t.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function J(X){for(let tt=0;tt<X.removed.length;tt++){let At=X.removed[tt],st=I.indexOf(At);st>=0&&(I[st]=null,_[st].disconnect(At))}for(let tt=0;tt<X.added.length;tt++){let At=X.added[tt],st=I.indexOf(At);if(st===-1){for(let Vt=0;Vt<_.length;Vt++)if(Vt>=I.length){I.push(At),st=Vt;break}else if(I[Vt]===null){I[Vt]=At,st=Vt;break}if(st===-1)break}let St=_[st];St&&St.connect(At)}}let H=new U,$=new U;function k(X,tt,At){H.setFromMatrixPosition(tt.matrixWorld),$.setFromMatrixPosition(At.matrixWorld);let st=H.distanceTo($),St=tt.projectionMatrix.elements,Vt=At.projectionMatrix.elements,Ft=St[14]/(St[10]-1),le=St[14]/(St[10]+1),kt=(St[9]+1)/St[5],ue=(St[9]-1)/St[5],P=(St[8]-1)/St[0],Oe=(Vt[8]+1)/Vt[0],Ot=Ft*P,zt=Ft*Oe,It=st/(-P+Oe),ie=It*-P;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ie),X.translateZ(It),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),St[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let vt=Ft+It,S=le+It,x=Ot-ie,N=zt+(st-ie),Y=kt*le/S*vt,K=ue*le/S*vt;X.projectionMatrix.makePerspective(x,N,Y,K,vt,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function it(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(n===null)return;let tt=X.near,At=X.far;A.texture!==null&&(A.depthNear>0&&(tt=A.depthNear),A.depthFar>0&&(At=A.depthFar)),v.near=L.near=E.near=tt,v.far=L.far=E.far=At,(w!==v.near||z!==v.far)&&(n.updateRenderState({depthNear:v.near,depthFar:v.far}),w=v.near,z=v.far),E.layers.mask=X.layers.mask|2,L.layers.mask=X.layers.mask|4,v.layers.mask=E.layers.mask|L.layers.mask;let st=X.parent,St=v.cameras;it(v,st);for(let Vt=0;Vt<St.length;Vt++)it(St[Vt],st);St.length===2?k(v,E,L):v.projectionMatrix.copy(E.projectionMatrix),ct(X,v,st)};function ct(X,tt,At){At===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(At.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ka*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return v},this.getFoveation=function(){if(!(u===null&&p===null))return l},this.setFoveation=function(X){l=X,u!==null&&(u.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(v)};let yt=null;function Nt(X,tt){if(h=tt.getViewerPose(c||a),m=tt,h!==null){let At=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let st=!1;At.length!==v.cameras.length&&(v.cameras.length=0,st=!0);for(let Vt=0;Vt<At.length;Vt++){let Ft=At[Vt],le=null;if(p!==null)le=p.getViewport(Ft);else{let ue=f.getViewSubImage(u,Ft);le=ue.viewport,Vt===0&&(t.setRenderTargetTextures(y,ue.colorTexture,u.ignoreDepthValues?void 0:ue.depthStencilTexture),t.setRenderTarget(y))}let kt=M[Vt];kt===void 0&&(kt=new Se,kt.layers.enable(Vt),kt.viewport=new Qt,M[Vt]=kt),kt.matrix.fromArray(Ft.transform.matrix),kt.matrix.decompose(kt.position,kt.quaternion,kt.scale),kt.projectionMatrix.fromArray(Ft.projectionMatrix),kt.projectionMatrixInverse.copy(kt.projectionMatrix).invert(),kt.viewport.set(le.x,le.y,le.width,le.height),Vt===0&&(v.matrix.copy(kt.matrix),v.matrix.decompose(v.position,v.quaternion,v.scale)),st===!0&&v.cameras.push(kt)}let St=n.enabledFeatures;if(St&&St.includes("depth-sensing")){let Vt=f.getDepthInformation(At[0]);Vt&&Vt.isValid&&Vt.texture&&A.init(t,Vt,n.renderState)}}for(let At=0;At<_.length;At++){let st=I[At],St=_[At];st!==null&&St!==void 0&&St.update(st,tt,c||a)}yt&&yt(X,tt),tt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:tt}),m=null}let $t=new yc;$t.setAnimationLoop(Nt),this.setAnimationLoop=function(X){yt=X},this.dispose=function(){}}},Kn=new sn,Ng=new ce;function Fg(s,t){function e(g,d){g.matrixAutoUpdate===!0&&g.updateMatrix(),d.value.copy(g.matrix)}function i(g,d){d.color.getRGB(g.fogColor.value,Cc(s)),d.isFog?(g.fogNear.value=d.near,g.fogFar.value=d.far):d.isFogExp2&&(g.fogDensity.value=d.density)}function n(g,d,y,_,I){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(g,d):d.isMeshToonMaterial?(r(g,d),f(g,d)):d.isMeshPhongMaterial?(r(g,d),h(g,d)):d.isMeshStandardMaterial?(r(g,d),u(g,d),d.isMeshPhysicalMaterial&&p(g,d,I)):d.isMeshMatcapMaterial?(r(g,d),m(g,d)):d.isMeshDepthMaterial?r(g,d):d.isMeshDistanceMaterial?(r(g,d),A(g,d)):d.isMeshNormalMaterial?r(g,d):d.isLineBasicMaterial?(a(g,d),d.isLineDashedMaterial&&o(g,d)):d.isPointsMaterial?l(g,d,y,_):d.isSpriteMaterial?c(g,d):d.isShadowMaterial?(g.color.value.copy(d.color),g.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(g,d){g.opacity.value=d.opacity,d.color&&g.diffuse.value.copy(d.color),d.emissive&&g.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.bumpMap&&(g.bumpMap.value=d.bumpMap,e(d.bumpMap,g.bumpMapTransform),g.bumpScale.value=d.bumpScale,d.side===Re&&(g.bumpScale.value*=-1)),d.normalMap&&(g.normalMap.value=d.normalMap,e(d.normalMap,g.normalMapTransform),g.normalScale.value.copy(d.normalScale),d.side===Re&&g.normalScale.value.negate()),d.displacementMap&&(g.displacementMap.value=d.displacementMap,e(d.displacementMap,g.displacementMapTransform),g.displacementScale.value=d.displacementScale,g.displacementBias.value=d.displacementBias),d.emissiveMap&&(g.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,g.emissiveMapTransform)),d.specularMap&&(g.specularMap.value=d.specularMap,e(d.specularMap,g.specularMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,I=y.envMapRotation;_&&(g.envMap.value=_,Kn.copy(I),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),g.envMapRotation.value.setFromMatrix4(Ng.makeRotationFromEuler(Kn)),g.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=d.reflectivity,g.ior.value=d.ior,g.refractionRatio.value=d.refractionRatio),d.lightMap&&(g.lightMap.value=d.lightMap,g.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,g.lightMapTransform)),d.aoMap&&(g.aoMap.value=d.aoMap,g.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,g.aoMapTransform))}function a(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform))}function o(g,d){g.dashSize.value=d.dashSize,g.totalSize.value=d.dashSize+d.gapSize,g.scale.value=d.scale}function l(g,d,y,_){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.size.value=d.size*y,g.scale.value=_*.5,d.map&&(g.map.value=d.map,e(d.map,g.uvTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function c(g,d){g.diffuse.value.copy(d.color),g.opacity.value=d.opacity,g.rotation.value=d.rotation,d.map&&(g.map.value=d.map,e(d.map,g.mapTransform)),d.alphaMap&&(g.alphaMap.value=d.alphaMap,e(d.alphaMap,g.alphaMapTransform)),d.alphaTest>0&&(g.alphaTest.value=d.alphaTest)}function h(g,d){g.specular.value.copy(d.specular),g.shininess.value=Math.max(d.shininess,1e-4)}function f(g,d){d.gradientMap&&(g.gradientMap.value=d.gradientMap)}function u(g,d){g.metalness.value=d.metalness,d.metalnessMap&&(g.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,g.metalnessMapTransform)),g.roughness.value=d.roughness,d.roughnessMap&&(g.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,g.roughnessMapTransform)),d.envMap&&(g.envMapIntensity.value=d.envMapIntensity)}function p(g,d,y){g.ior.value=d.ior,d.sheen>0&&(g.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),g.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(g.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,g.sheenColorMapTransform)),d.sheenRoughnessMap&&(g.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,g.sheenRoughnessMapTransform))),d.clearcoat>0&&(g.clearcoat.value=d.clearcoat,g.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(g.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,g.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(g.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Re&&g.clearcoatNormalScale.value.negate())),d.dispersion>0&&(g.dispersion.value=d.dispersion),d.iridescence>0&&(g.iridescence.value=d.iridescence,g.iridescenceIOR.value=d.iridescenceIOR,g.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(g.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,g.iridescenceMapTransform)),d.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),d.transmission>0&&(g.transmission.value=d.transmission,g.transmissionSamplerMap.value=y.texture,g.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(g.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,g.transmissionMapTransform)),g.thickness.value=d.thickness,d.thicknessMap&&(g.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=d.attenuationDistance,g.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(g.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(g.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=d.specularIntensity,g.specularColor.value.copy(d.specularColor),d.specularColorMap&&(g.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,g.specularColorMapTransform)),d.specularIntensityMap&&(g.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,d){d.matcap&&(g.matcap.value=d.matcap)}function A(g,d){let y=t.get(d).light;g.referencePosition.value.setFromMatrixPosition(y.matrixWorld),g.nearDistance.value=y.shadow.camera.near,g.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function Bg(s,t,e,i){let n={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let I=_.program;i.uniformBlockBinding(y,I)}function c(y,_){let I=n[y.id];I===void 0&&(m(y),I=h(y),n[y.id]=I,y.addEventListener("dispose",g));let D=_.program;i.updateUBOMapping(y,D);let b=t.render.frame;r[y.id]!==b&&(u(y),r[y.id]=b)}function h(y){let _=f();y.__bindingPointIndex=_;let I=s.createBuffer(),D=y.__size,b=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,I),s.bufferData(s.UNIFORM_BUFFER,D,b),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,_,I),I}function f(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(y){let _=n[y.id],I=y.uniforms,D=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,_);for(let b=0,E=I.length;b<E;b++){let L=Array.isArray(I[b])?I[b]:[I[b]];for(let M=0,v=L.length;M<v;M++){let w=L[M];if(p(w,b,M,D)===!0){let z=w.__offset,O=Array.isArray(w.value)?w.value:[w.value],G=0;for(let J=0;J<O.length;J++){let H=O[J],$=A(H);typeof H=="number"||typeof H=="boolean"?(w.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,z+G,w.__data)):H.isMatrix3?(w.__data[0]=H.elements[0],w.__data[1]=H.elements[1],w.__data[2]=H.elements[2],w.__data[3]=0,w.__data[4]=H.elements[3],w.__data[5]=H.elements[4],w.__data[6]=H.elements[5],w.__data[7]=0,w.__data[8]=H.elements[6],w.__data[9]=H.elements[7],w.__data[10]=H.elements[8],w.__data[11]=0):(H.toArray(w.__data,G),G+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,z,w.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(y,_,I,D){let b=y.value,E=_+"_"+I;if(D[E]===void 0)return typeof b=="number"||typeof b=="boolean"?D[E]=b:D[E]=b.clone(),!0;{let L=D[E];if(typeof b=="number"||typeof b=="boolean"){if(L!==b)return D[E]=b,!0}else if(L.equals(b)===!1)return L.copy(b),!0}return!1}function m(y){let _=y.uniforms,I=0,D=16;for(let E=0,L=_.length;E<L;E++){let M=Array.isArray(_[E])?_[E]:[_[E]];for(let v=0,w=M.length;v<w;v++){let z=M[v],O=Array.isArray(z.value)?z.value:[z.value];for(let G=0,J=O.length;G<J;G++){let H=O[G],$=A(H),k=I%D,it=k%$.boundary,ct=k+it;I+=it,ct!==0&&D-ct<$.storage&&(I+=D-ct),z.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=I,I+=$.storage}}}let b=I%D;return b>0&&(I+=D-b),y.__size=I,y.__cache={},this}function A(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function g(y){let _=y.target;_.removeEventListener("dispose",g);let I=a.indexOf(_.__bindingPointIndex);a.splice(I,1),s.deleteBuffer(n[_.id]),delete n[_.id],delete r[_.id]}function d(){for(let y in n)s.deleteBuffer(n[y]);a=[],n={},r={}}return{bind:l,update:c,dispose:d}}var Oi=class{constructor(t={}){let{canvas:e=qh(),context:i=null,depth:n=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:f=!1,reverseDepthBuffer:u=!1}=t;this.isWebGLRenderer=!0;let p;if(i!==null){if(typeof WebGLRenderingContext!="undefined"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=i.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),A=new Int32Array(4),g=null,d=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=xe,this.toneMapping=Dn,this.toneMappingExposure=1;let I=this,D=!1,b=0,E=0,L=null,M=-1,v=null,w=new Qt,z=new Qt,O=null,G=new Bt(0),J=0,H=e.width,$=e.height,k=1,it=null,ct=null,yt=new Qt(0,0,H,$),Nt=new Qt(0,0,H,$),$t=!1,X=new ss,tt=!1,At=!1,st=new ce,St=new ce,Vt=new U,Ft=new Qt,le={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},kt=!1;function ue(){return L===null?k:1}let P=i;function Oe(C,V){return e.getContext(C,V)}try{let C={alpha:!0,depth:n,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Co}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",lt,!1),e.addEventListener("webglcontextcreationerror",at,!1),P===null){let V="webgl2";if(P=Oe(V,C),P===null)throw Oe(V)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Ot,zt,It,ie,vt,S,x,N,Y,K,W,xt,rt,ht,Gt,j,ut,_t,bt,dt,qt,Ut,ee,T;function nt(){Ot=new tp(P),Ot.init(),Ut=new Pg(P,Ot),zt=new Zf(P,Ot,t,Ut),It=new Tg(P,Ot),zt.reverseDepthBuffer&&u&&It.buffers.depth.setReversed(!0),ie=new ip(P),vt=new mg,S=new Rg(P,Ot,It,vt,zt,Ut,ie),x=new Kf(I),N=new $f(I),Y=new cu(P),ee=new Xf(P,Y),K=new ep(P,Y,ie,ee),W=new rp(P,K,Y,ie),bt=new sp(P,zt,S),j=new Jf(vt),xt=new gg(I,x,N,Ot,zt,ee,j),rt=new Fg(I,vt),ht=new xg,Gt=new Mg(Ot),_t=new Wf(I,x,N,It,W,p,l),ut=new Eg(I,W,zt),T=new Bg(P,ie,zt,It),dt=new Yf(P,Ot,ie),qt=new np(P,Ot,ie),ie.programs=xt.programs,I.capabilities=zt,I.extensions=Ot,I.properties=vt,I.renderLists=ht,I.shadowMap=ut,I.state=It,I.info=ie}nt();let q=new so(I,P);this.xr=q,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=Ot.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Ot.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(C){C!==void 0&&(k=C,this.setSize(H,$,!1))},this.getSize=function(C){return C.set(H,$)},this.setSize=function(C,V,F=!0){if(q.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}H=C,$=V,e.width=Math.floor(C*k),e.height=Math.floor(V*k),F===!0&&(e.style.width=C+"px",e.style.height=V+"px"),this.setViewport(0,0,C,V)},this.getDrawingBufferSize=function(C){return C.set(H*k,$*k).floor()},this.setDrawingBufferSize=function(C,V,F){H=C,$=V,k=F,e.width=Math.floor(C*F),e.height=Math.floor(V*F),this.setViewport(0,0,C,V)},this.getCurrentViewport=function(C){return C.copy(w)},this.getViewport=function(C){return C.copy(yt)},this.setViewport=function(C,V,F,B){C.isVector4?yt.set(C.x,C.y,C.z,C.w):yt.set(C,V,F,B),It.viewport(w.copy(yt).multiplyScalar(k).round())},this.getScissor=function(C){return C.copy(Nt)},this.setScissor=function(C,V,F,B){C.isVector4?Nt.set(C.x,C.y,C.z,C.w):Nt.set(C,V,F,B),It.scissor(z.copy(Nt).multiplyScalar(k).round())},this.getScissorTest=function(){return $t},this.setScissorTest=function(C){It.setScissorTest($t=C)},this.setOpaqueSort=function(C){it=C},this.setTransparentSort=function(C){ct=C},this.getClearColor=function(C){return C.copy(_t.getClearColor())},this.setClearColor=function(){_t.setClearColor.apply(_t,arguments)},this.getClearAlpha=function(){return _t.getClearAlpha()},this.setClearAlpha=function(){_t.setClearAlpha.apply(_t,arguments)},this.clear=function(C=!0,V=!0,F=!0){let B=0;if(C){let R=!1;if(L!==null){let Q=L.texture.format;R=Q===So||Q===Mo||Q===_o}if(R){let Q=L.texture.type,ot=Q===yn||Q===ii||Q===is||Q===Li||Q===vo||Q===Io,pt=_t.getClearColor(),gt=_t.getClearAlpha(),wt=pt.r,Pt=pt.g,mt=pt.b;ot?(m[0]=wt,m[1]=Pt,m[2]=mt,m[3]=gt,P.clearBufferuiv(P.COLOR,0,m)):(A[0]=wt,A[1]=Pt,A[2]=mt,A[3]=gt,P.clearBufferiv(P.COLOR,0,A))}else B|=P.COLOR_BUFFER_BIT}V&&(B|=P.DEPTH_BUFFER_BIT),F&&(B|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(B)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",lt,!1),e.removeEventListener("webglcontextcreationerror",at,!1),ht.dispose(),Gt.dispose(),vt.dispose(),x.dispose(),N.dispose(),W.dispose(),ee.dispose(),T.dispose(),xt.dispose(),q.dispose(),q.removeEventListener("sessionstart",zo),q.removeEventListener("sessionend",qo),Hn.stop()};function Z(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),D=!0}function lt(){console.log("THREE.WebGLRenderer: Context Restored."),D=!1;let C=ie.autoReset,V=ut.enabled,F=ut.autoUpdate,B=ut.needsUpdate,R=ut.type;nt(),ie.autoReset=C,ut.enabled=V,ut.autoUpdate=F,ut.needsUpdate=B,ut.type=R}function at(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function Rt(C){let V=C.target;V.removeEventListener("dispose",Rt),he(V)}function he(C){Ie(C),vt.remove(C)}function Ie(C){let V=vt.get(C).programs;V!==void 0&&(V.forEach(function(F){xt.releaseProgram(F)}),C.isShaderMaterial&&xt.releaseShaderCache(C))}this.renderBufferDirect=function(C,V,F,B,R,Q){V===null&&(V=le);let ot=R.isMesh&&R.matrixWorld.determinant()<0,pt=Zc(C,V,F,B,R);It.setMaterial(B,ot);let gt=F.index,wt=1;if(B.wireframe===!0){if(gt=K.getWireframeAttribute(F),gt===void 0)return;wt=2}let Pt=F.drawRange,mt=F.attributes.position,Wt=Pt.start*wt,ne=(Pt.start+Pt.count)*wt;Q!==null&&(Wt=Math.max(Wt,Q.start*wt),ne=Math.min(ne,(Q.start+Q.count)*wt)),gt!==null?(Wt=Math.max(Wt,0),ne=Math.min(ne,gt.count)):mt!=null&&(Wt=Math.max(Wt,0),ne=Math.min(ne,mt.count));let se=ne-Wt;if(se<0||se===1/0)return;ee.setup(R,B,pt,F,gt);let we,Zt=dt;if(gt!==null&&(we=Y.get(gt),Zt=qt,Zt.setIndex(we)),R.isMesh)B.wireframe===!0?(It.setLineWidth(B.wireframeLinewidth*ue()),Zt.setMode(P.LINES)):Zt.setMode(P.TRIANGLES);else if(R.isLine){let Ct=B.linewidth;Ct===void 0&&(Ct=1),It.setLineWidth(Ct*ue()),R.isLineSegments?Zt.setMode(P.LINES):R.isLineLoop?Zt.setMode(P.LINE_LOOP):Zt.setMode(P.LINE_STRIP)}else R.isPoints?Zt.setMode(P.POINTS):R.isSprite&&Zt.setMode(P.TRIANGLES);if(R.isBatchedMesh)if(R._multiDrawInstances!==null)Zt.renderMultiDrawInstances(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount,R._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Zt.renderMultiDraw(R._multiDrawStarts,R._multiDrawCounts,R._multiDrawCount);else{let Ct=R._multiDrawStarts,ln=R._multiDrawCounts,Jt=R._multiDrawCount,We=gt?Y.get(gt).bytesPerElement:1,hi=vt.get(B).currentProgram.getUniforms();for(let Ue=0;Ue<Jt;Ue++)hi.setValue(P,"_gl_DrawID",Ue),Zt.render(Ct[Ue]/We,ln[Ue])}else if(R.isInstancedMesh)Zt.renderInstances(Wt,se,R.count);else if(F.isInstancedBufferGeometry){let Ct=F._maxInstanceCount!==void 0?F._maxInstanceCount:1/0,ln=Math.min(F.instanceCount,Ct);Zt.renderInstances(Wt,se,ln)}else Zt.render(Wt,se)};function Kt(C,V,F){C.transparent===!0&&C.side===mn&&C.forceSinglePass===!1?(C.side=Re,C.needsUpdate=!0,gs(C,V,F),C.side=Nn,C.needsUpdate=!0,gs(C,V,F),C.side=mn):gs(C,V,F)}this.compile=function(C,V,F=null){F===null&&(F=C),d=Gt.get(F),d.init(V),_.push(d),F.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),C!==F&&C.traverseVisible(function(R){R.isLight&&R.layers.test(V.layers)&&(d.pushLight(R),R.castShadow&&d.pushShadow(R))}),d.setupLights();let B=new Set;return C.traverse(function(R){if(!(R.isMesh||R.isPoints||R.isLine||R.isSprite))return;let Q=R.material;if(Q)if(Array.isArray(Q))for(let ot=0;ot<Q.length;ot++){let pt=Q[ot];Kt(pt,F,R),B.add(pt)}else Kt(Q,F,R),B.add(Q)}),_.pop(),d=null,B},this.compileAsync=function(C,V,F=null){let B=this.compile(C,V,F);return new Promise(R=>{function Q(){if(B.forEach(function(ot){vt.get(ot).currentProgram.isReady()&&B.delete(ot)}),B.size===0){R(C);return}setTimeout(Q,10)}Ot.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let He=null;function on(C){He&&He(C)}function zo(){Hn.stop()}function qo(){Hn.start()}let Hn=new yc;Hn.setAnimationLoop(on),typeof self!="undefined"&&Hn.setContext(self),this.setAnimationLoop=function(C){He=C,q.setAnimationLoop(C),C===null?Hn.stop():Hn.start()},q.addEventListener("sessionstart",zo),q.addEventListener("sessionend",qo),this.render=function(C,V){if(V!==void 0&&V.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(D===!0)return;if(C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),V.parent===null&&V.matrixWorldAutoUpdate===!0&&V.updateMatrixWorld(),q.enabled===!0&&q.isPresenting===!0&&(q.cameraAutoUpdate===!0&&q.updateCamera(V),V=q.getCamera()),C.isScene===!0&&C.onBeforeRender(I,C,V,L),d=Gt.get(C,_.length),d.init(V),_.push(d),St.multiplyMatrices(V.projectionMatrix,V.matrixWorldInverse),X.setFromProjectionMatrix(St),At=this.localClippingEnabled,tt=j.init(this.clippingPlanes,At),g=ht.get(C,y.length),g.init(),y.push(g),q.enabled===!0&&q.isPresenting===!0){let Q=I.xr.getDepthSensingMesh();Q!==null&&vr(Q,V,-1/0,I.sortObjects)}vr(C,V,0,I.sortObjects),g.finish(),I.sortObjects===!0&&g.sort(it,ct),kt=q.enabled===!1||q.isPresenting===!1||q.hasDepthSensing()===!1,kt&&_t.addToRenderList(g,C),this.info.render.frame++,tt===!0&&j.beginShadows();let F=d.state.shadowsArray;ut.render(F,C,V),tt===!0&&j.endShadows(),this.info.autoReset===!0&&this.info.reset();let B=g.opaque,R=g.transmissive;if(d.setupLights(),V.isArrayCamera){let Q=V.cameras;if(R.length>0)for(let ot=0,pt=Q.length;ot<pt;ot++){let gt=Q[ot];Go(B,R,C,gt)}kt&&_t.render(C);for(let ot=0,pt=Q.length;ot<pt;ot++){let gt=Q[ot];ko(g,C,gt,gt.viewport)}}else R.length>0&&Go(B,R,C,V),kt&&_t.render(C),ko(g,C,V);L!==null&&(S.updateMultisampleRenderTarget(L),S.updateRenderTargetMipmap(L)),C.isScene===!0&&C.onAfterRender(I,C,V),ee.resetDefaultState(),M=-1,v=null,_.pop(),_.length>0?(d=_[_.length-1],tt===!0&&j.setGlobalState(I.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?g=y[y.length-1]:g=null};function vr(C,V,F,B){if(C.visible===!1)return;if(C.layers.test(V.layers)){if(C.isGroup)F=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(V);else if(C.isLight)d.pushLight(C),C.castShadow&&d.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){B&&Ft.setFromMatrixPosition(C.matrixWorld).applyMatrix4(St);let ot=W.update(C),pt=C.material;pt.visible&&g.push(C,ot,pt,F,Ft.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let ot=W.update(C),pt=C.material;if(B&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),Ft.copy(C.boundingSphere.center)):(ot.boundingSphere===null&&ot.computeBoundingSphere(),Ft.copy(ot.boundingSphere.center)),Ft.applyMatrix4(C.matrixWorld).applyMatrix4(St)),Array.isArray(pt)){let gt=ot.groups;for(let wt=0,Pt=gt.length;wt<Pt;wt++){let mt=gt[wt],Wt=pt[mt.materialIndex];Wt&&Wt.visible&&g.push(C,ot,Wt,F,Ft.z,mt)}}else pt.visible&&g.push(C,ot,pt,F,Ft.z,null)}}let Q=C.children;for(let ot=0,pt=Q.length;ot<pt;ot++)vr(Q[ot],V,F,B)}function ko(C,V,F,B){let R=C.opaque,Q=C.transmissive,ot=C.transparent;d.setupLightsView(F),tt===!0&&j.setGlobalState(I.clippingPlanes,F),B&&It.viewport(w.copy(B)),R.length>0&&ps(R,V,F),Q.length>0&&ps(Q,V,F),ot.length>0&&ps(ot,V,F),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Go(C,V,F,B){if((F.isScene===!0?F.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[B.id]===void 0&&(d.state.transmissionRenderTarget[B.id]=new vn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?us:yn,minFilter:ni,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));let Q=d.state.transmissionRenderTarget[B.id],ot=B.viewport||w;Q.setSize(ot.z,ot.w);let pt=I.getRenderTarget();I.setRenderTarget(Q),I.getClearColor(G),J=I.getClearAlpha(),J<1&&I.setClearColor(16777215,.5),I.clear(),kt&&_t.render(F);let gt=I.toneMapping;I.toneMapping=Dn;let wt=B.viewport;if(B.viewport!==void 0&&(B.viewport=void 0),d.setupLightsView(B),tt===!0&&j.setGlobalState(I.clippingPlanes,B),ps(C,F,B),S.updateMultisampleRenderTarget(Q),S.updateRenderTargetMipmap(Q),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Pt=!1;for(let mt=0,Wt=V.length;mt<Wt;mt++){let ne=V[mt],se=ne.object,we=ne.geometry,Zt=ne.material,Ct=ne.group;if(Zt.side===mn&&se.layers.test(B.layers)){let ln=Zt.side;Zt.side=Re,Zt.needsUpdate=!0,Ho(se,F,B,we,Zt,Ct),Zt.side=ln,Zt.needsUpdate=!0,Pt=!0}}Pt===!0&&(S.updateMultisampleRenderTarget(Q),S.updateRenderTargetMipmap(Q))}I.setRenderTarget(pt),I.setClearColor(G,J),wt!==void 0&&(B.viewport=wt),I.toneMapping=gt}function ps(C,V,F){let B=V.isScene===!0?V.overrideMaterial:null;for(let R=0,Q=C.length;R<Q;R++){let ot=C[R],pt=ot.object,gt=ot.geometry,wt=B===null?ot.material:B,Pt=ot.group;pt.layers.test(F.layers)&&Ho(pt,V,F,gt,wt,Pt)}}function Ho(C,V,F,B,R,Q){C.onBeforeRender(I,V,F,B,R,Q),C.modelViewMatrix.multiplyMatrices(F.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),R.onBeforeRender(I,V,F,B,C,Q),R.transparent===!0&&R.side===mn&&R.forceSinglePass===!1?(R.side=Re,R.needsUpdate=!0,I.renderBufferDirect(F,V,B,R,C,Q),R.side=Nn,R.needsUpdate=!0,I.renderBufferDirect(F,V,B,R,C,Q),R.side=mn):I.renderBufferDirect(F,V,B,R,C,Q),C.onAfterRender(I,V,F,B,R,Q)}function gs(C,V,F){V.isScene!==!0&&(V=le);let B=vt.get(C),R=d.state.lights,Q=d.state.shadowsArray,ot=R.state.version,pt=xt.getParameters(C,R.state,Q,V,F),gt=xt.getProgramCacheKey(pt),wt=B.programs;B.environment=C.isMeshStandardMaterial?V.environment:null,B.fog=V.fog,B.envMap=(C.isMeshStandardMaterial?N:x).get(C.envMap||B.environment),B.envMapRotation=B.environment!==null&&C.envMap===null?V.environmentRotation:C.envMapRotation,wt===void 0&&(C.addEventListener("dispose",Rt),wt=new Map,B.programs=wt);let Pt=wt.get(gt);if(Pt!==void 0){if(B.currentProgram===Pt&&B.lightsStateVersion===ot)return Xo(C,pt),Pt}else pt.uniforms=xt.getUniforms(C),C.onBeforeCompile(pt,I),Pt=xt.acquireProgram(pt,gt),wt.set(gt,Pt),B.uniforms=pt.uniforms;let mt=B.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(mt.clippingPlanes=j.uniform),Xo(C,pt),B.needsLights=Kc(C),B.lightsStateVersion=ot,B.needsLights&&(mt.ambientLightColor.value=R.state.ambient,mt.lightProbe.value=R.state.probe,mt.directionalLights.value=R.state.directional,mt.directionalLightShadows.value=R.state.directionalShadow,mt.spotLights.value=R.state.spot,mt.spotLightShadows.value=R.state.spotShadow,mt.rectAreaLights.value=R.state.rectArea,mt.ltc_1.value=R.state.rectAreaLTC1,mt.ltc_2.value=R.state.rectAreaLTC2,mt.pointLights.value=R.state.point,mt.pointLightShadows.value=R.state.pointShadow,mt.hemisphereLights.value=R.state.hemi,mt.directionalShadowMap.value=R.state.directionalShadowMap,mt.directionalShadowMatrix.value=R.state.directionalShadowMatrix,mt.spotShadowMap.value=R.state.spotShadowMap,mt.spotLightMatrix.value=R.state.spotLightMatrix,mt.spotLightMap.value=R.state.spotLightMap,mt.pointShadowMap.value=R.state.pointShadowMap,mt.pointShadowMatrix.value=R.state.pointShadowMatrix),B.currentProgram=Pt,B.uniformsList=null,Pt}function Wo(C){if(C.uniformsList===null){let V=C.currentProgram.getUniforms();C.uniformsList=Ti.seqWithValue(V.seq,C.uniforms)}return C.uniformsList}function Xo(C,V){let F=vt.get(C);F.outputColorSpace=V.outputColorSpace,F.batching=V.batching,F.batchingColor=V.batchingColor,F.instancing=V.instancing,F.instancingColor=V.instancingColor,F.instancingMorph=V.instancingMorph,F.skinning=V.skinning,F.morphTargets=V.morphTargets,F.morphNormals=V.morphNormals,F.morphColors=V.morphColors,F.morphTargetsCount=V.morphTargetsCount,F.numClippingPlanes=V.numClippingPlanes,F.numIntersection=V.numClipIntersection,F.vertexAlphas=V.vertexAlphas,F.vertexTangents=V.vertexTangents,F.toneMapping=V.toneMapping}function Zc(C,V,F,B,R){V.isScene!==!0&&(V=le),S.resetTextureUnits();let Q=V.fog,ot=B.isMeshStandardMaterial?V.environment:null,pt=L===null?I.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ki,gt=(B.isMeshStandardMaterial?N:x).get(B.envMap||ot),wt=B.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,Pt=!!F.attributes.tangent&&(!!B.normalMap||B.anisotropy>0),mt=!!F.morphAttributes.position,Wt=!!F.morphAttributes.normal,ne=!!F.morphAttributes.color,se=Dn;B.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(se=I.toneMapping);let we=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,Zt=we!==void 0?we.length:0,Ct=vt.get(B),ln=d.state.lights;if(tt===!0&&(At===!0||C!==v)){let ze=C===v&&B.id===M;j.setState(B,C,ze)}let Jt=!1;B.version===Ct.__version?(Ct.needsLights&&Ct.lightsStateVersion!==ln.state.version||Ct.outputColorSpace!==pt||R.isBatchedMesh&&Ct.batching===!1||!R.isBatchedMesh&&Ct.batching===!0||R.isBatchedMesh&&Ct.batchingColor===!0&&R.colorTexture===null||R.isBatchedMesh&&Ct.batchingColor===!1&&R.colorTexture!==null||R.isInstancedMesh&&Ct.instancing===!1||!R.isInstancedMesh&&Ct.instancing===!0||R.isSkinnedMesh&&Ct.skinning===!1||!R.isSkinnedMesh&&Ct.skinning===!0||R.isInstancedMesh&&Ct.instancingColor===!0&&R.instanceColor===null||R.isInstancedMesh&&Ct.instancingColor===!1&&R.instanceColor!==null||R.isInstancedMesh&&Ct.instancingMorph===!0&&R.morphTexture===null||R.isInstancedMesh&&Ct.instancingMorph===!1&&R.morphTexture!==null||Ct.envMap!==gt||B.fog===!0&&Ct.fog!==Q||Ct.numClippingPlanes!==void 0&&(Ct.numClippingPlanes!==j.numPlanes||Ct.numIntersection!==j.numIntersection)||Ct.vertexAlphas!==wt||Ct.vertexTangents!==Pt||Ct.morphTargets!==mt||Ct.morphNormals!==Wt||Ct.morphColors!==ne||Ct.toneMapping!==se||Ct.morphTargetsCount!==Zt)&&(Jt=!0):(Jt=!0,Ct.__version=B.version);let We=Ct.currentProgram;Jt===!0&&(We=gs(B,V,R));let hi=!1,Ue=!1,Xi=!1,re=We.getUniforms(),$e=Ct.uniforms;if(It.useProgram(We.program)&&(hi=!0,Ue=!0,Xi=!0),B.id!==M&&(M=B.id,Ue=!0),hi||v!==C){It.buffers.depth.getReversed()?(st.copy(C.projectionMatrix),Gh(st),Hh(st),re.setValue(P,"projectionMatrix",st)):re.setValue(P,"projectionMatrix",C.projectionMatrix),re.setValue(P,"viewMatrix",C.matrixWorldInverse);let Sn=re.map.cameraPosition;Sn!==void 0&&Sn.setValue(P,Vt.setFromMatrixPosition(C.matrixWorld)),zt.logarithmicDepthBuffer&&re.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(B.isMeshPhongMaterial||B.isMeshToonMaterial||B.isMeshLambertMaterial||B.isMeshBasicMaterial||B.isMeshStandardMaterial||B.isShaderMaterial)&&re.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),v!==C&&(v=C,Ue=!0,Xi=!0)}if(R.isSkinnedMesh){re.setOptional(P,R,"bindMatrix"),re.setOptional(P,R,"bindMatrixInverse");let ze=R.skeleton;ze&&(ze.boneTexture===null&&ze.computeBoneTexture(),re.setValue(P,"boneTexture",ze.boneTexture,S))}R.isBatchedMesh&&(re.setOptional(P,R,"batchingTexture"),re.setValue(P,"batchingTexture",R._matricesTexture,S),re.setOptional(P,R,"batchingIdTexture"),re.setValue(P,"batchingIdTexture",R._indirectTexture,S),re.setOptional(P,R,"batchingColorTexture"),R._colorsTexture!==null&&re.setValue(P,"batchingColorTexture",R._colorsTexture,S));let Yi=F.morphAttributes;if((Yi.position!==void 0||Yi.normal!==void 0||Yi.color!==void 0)&&bt.update(R,F,We),(Ue||Ct.receiveShadow!==R.receiveShadow)&&(Ct.receiveShadow=R.receiveShadow,re.setValue(P,"receiveShadow",R.receiveShadow)),B.isMeshGouraudMaterial&&B.envMap!==null&&($e.envMap.value=gt,$e.flipEnvMap.value=gt.isCubeTexture&&gt.isRenderTargetTexture===!1?-1:1),B.isMeshStandardMaterial&&B.envMap===null&&V.environment!==null&&($e.envMapIntensity.value=V.environmentIntensity),Ue&&(re.setValue(P,"toneMappingExposure",I.toneMappingExposure),Ct.needsLights&&Jc($e,Xi),Q&&B.fog===!0&&rt.refreshFogUniforms($e,Q),rt.refreshMaterialUniforms($e,B,k,$,d.state.transmissionRenderTarget[C.id]),Ti.upload(P,Wo(Ct),$e,S)),B.isShaderMaterial&&B.uniformsNeedUpdate===!0&&(Ti.upload(P,Wo(Ct),$e,S),B.uniformsNeedUpdate=!1),B.isSpriteMaterial&&re.setValue(P,"center",R.center),re.setValue(P,"modelViewMatrix",R.modelViewMatrix),re.setValue(P,"normalMatrix",R.normalMatrix),re.setValue(P,"modelMatrix",R.matrixWorld),B.isShaderMaterial||B.isRawShaderMaterial){let ze=B.uniformsGroups;for(let Sn=0,bn=ze.length;Sn<bn;Sn++){let Yo=ze[Sn];T.update(Yo,We),T.bind(Yo,We)}}return We}function Jc(C,V){C.ambientLightColor.needsUpdate=V,C.lightProbe.needsUpdate=V,C.directionalLights.needsUpdate=V,C.directionalLightShadows.needsUpdate=V,C.pointLights.needsUpdate=V,C.pointLightShadows.needsUpdate=V,C.spotLights.needsUpdate=V,C.spotLightShadows.needsUpdate=V,C.rectAreaLights.needsUpdate=V,C.hemisphereLights.needsUpdate=V}function Kc(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(C,V,F){vt.get(C.texture).__webglTexture=V,vt.get(C.depthTexture).__webglTexture=F;let B=vt.get(C);B.__hasExternalTextures=!0,B.__autoAllocateDepthBuffer=F===void 0,B.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),B.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(C,V){let F=vt.get(C);F.__webglFramebuffer=V,F.__useDefaultFramebuffer=V===void 0},this.setRenderTarget=function(C,V=0,F=0){L=C,b=V,E=F;let B=!0,R=null,Q=!1,ot=!1;if(C){let gt=vt.get(C);if(gt.__useDefaultFramebuffer!==void 0)It.bindFramebuffer(P.FRAMEBUFFER,null),B=!1;else if(gt.__webglFramebuffer===void 0)S.setupRenderTarget(C);else if(gt.__hasExternalTextures)S.rebindTextures(C,vt.get(C.texture).__webglTexture,vt.get(C.depthTexture).__webglTexture);else if(C.depthBuffer){let mt=C.depthTexture;if(gt.__boundDepthTexture!==mt){if(mt!==null&&vt.has(mt)&&(C.width!==mt.image.width||C.height!==mt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");S.setupDepthRenderbuffer(C)}}let wt=C.texture;(wt.isData3DTexture||wt.isDataArrayTexture||wt.isCompressedArrayTexture)&&(ot=!0);let Pt=vt.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(Pt[V])?R=Pt[V][F]:R=Pt[V],Q=!0):C.samples>0&&S.useMultisampledRTT(C)===!1?R=vt.get(C).__webglMultisampledFramebuffer:Array.isArray(Pt)?R=Pt[F]:R=Pt,w.copy(C.viewport),z.copy(C.scissor),O=C.scissorTest}else w.copy(yt).multiplyScalar(k).floor(),z.copy(Nt).multiplyScalar(k).floor(),O=$t;if(It.bindFramebuffer(P.FRAMEBUFFER,R)&&B&&It.drawBuffers(C,R),It.viewport(w),It.scissor(z),It.setScissorTest(O),Q){let gt=vt.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+V,gt.__webglTexture,F)}else if(ot){let gt=vt.get(C.texture),wt=V||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,gt.__webglTexture,F||0,wt)}M=-1},this.readRenderTargetPixels=function(C,V,F,B,R,Q,ot){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){It.bindFramebuffer(P.FRAMEBUFFER,pt);try{let gt=C.texture,wt=gt.format,Pt=gt.type;if(!zt.textureFormatReadable(wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!zt.textureTypeReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}V>=0&&V<=C.width-B&&F>=0&&F<=C.height-R&&P.readPixels(V,F,B,R,Ut.convert(wt),Ut.convert(Pt),Q)}finally{let gt=L!==null?vt.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,gt)}}},this.readRenderTargetPixelsAsync=async function(C,V,F,B,R,Q,ot){if(!(C&&C.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let pt=vt.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&ot!==void 0&&(pt=pt[ot]),pt){let gt=C.texture,wt=gt.format,Pt=gt.type;if(!zt.textureFormatReadable(wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!zt.textureTypeReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(V>=0&&V<=C.width-B&&F>=0&&F<=C.height-R){It.bindFramebuffer(P.FRAMEBUFFER,pt);let mt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.bufferData(P.PIXEL_PACK_BUFFER,Q.byteLength,P.STREAM_READ),P.readPixels(V,F,B,R,Ut.convert(wt),Ut.convert(Pt),0);let Wt=L!==null?vt.get(L).__webglFramebuffer:null;It.bindFramebuffer(P.FRAMEBUFFER,Wt);let ne=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await kh(P,ne,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,mt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Q),P.deleteBuffer(mt),P.deleteSync(ne),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(C,V=null,F=0){C.isTexture!==!0&&(ts("WebGLRenderer: copyFramebufferToTexture function signature has changed."),V=arguments[0]||null,C=arguments[1]);let B=Math.pow(2,-F),R=Math.floor(C.image.width*B),Q=Math.floor(C.image.height*B),ot=V!==null?V.x:0,pt=V!==null?V.y:0;S.setTexture2D(C,0),P.copyTexSubImage2D(P.TEXTURE_2D,F,0,0,ot,pt,R,Q),It.unbindTexture()},this.copyTextureToTexture=function(C,V,F=null,B=null,R=0){C.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture function signature has changed."),B=arguments[0]||null,C=arguments[1],V=arguments[2],R=arguments[3]||0,F=null);let Q,ot,pt,gt,wt,Pt,mt,Wt,ne,se=C.isCompressedTexture?C.mipmaps[R]:C.image;F!==null?(Q=F.max.x-F.min.x,ot=F.max.y-F.min.y,pt=F.isBox3?F.max.z-F.min.z:1,gt=F.min.x,wt=F.min.y,Pt=F.isBox3?F.min.z:0):(Q=se.width,ot=se.height,pt=se.depth||1,gt=0,wt=0,Pt=0),B!==null?(mt=B.x,Wt=B.y,ne=B.z):(mt=0,Wt=0,ne=0);let we=Ut.convert(V.format),Zt=Ut.convert(V.type),Ct;V.isData3DTexture?(S.setTexture3D(V,0),Ct=P.TEXTURE_3D):V.isDataArrayTexture||V.isCompressedArrayTexture?(S.setTexture2DArray(V,0),Ct=P.TEXTURE_2D_ARRAY):(S.setTexture2D(V,0),Ct=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let ln=P.getParameter(P.UNPACK_ROW_LENGTH),Jt=P.getParameter(P.UNPACK_IMAGE_HEIGHT),We=P.getParameter(P.UNPACK_SKIP_PIXELS),hi=P.getParameter(P.UNPACK_SKIP_ROWS),Ue=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,se.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,se.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,gt),P.pixelStorei(P.UNPACK_SKIP_ROWS,wt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Pt);let Xi=C.isDataArrayTexture||C.isData3DTexture,re=V.isDataArrayTexture||V.isData3DTexture;if(C.isRenderTargetTexture||C.isDepthTexture){let $e=vt.get(C),Yi=vt.get(V),ze=vt.get($e.__renderTarget),Sn=vt.get(Yi.__renderTarget);It.bindFramebuffer(P.READ_FRAMEBUFFER,ze.__webglFramebuffer),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let bn=0;bn<pt;bn++)Xi&&P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(C).__webglTexture,R,Pt+bn),C.isDepthTexture?(re&&P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,vt.get(V).__webglTexture,R,ne+bn),P.blitFramebuffer(gt,wt,Q,ot,mt,Wt,Q,ot,P.DEPTH_BUFFER_BIT,P.NEAREST)):re?P.copyTexSubImage3D(Ct,R,mt,Wt,ne+bn,gt,wt,Q,ot):P.copyTexSubImage2D(Ct,R,mt,Wt,ne+bn,gt,wt,Q,ot);It.bindFramebuffer(P.READ_FRAMEBUFFER,null),It.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else re?C.isDataTexture||C.isData3DTexture?P.texSubImage3D(Ct,R,mt,Wt,ne,Q,ot,pt,we,Zt,se.data):V.isCompressedArrayTexture?P.compressedTexSubImage3D(Ct,R,mt,Wt,ne,Q,ot,pt,we,se.data):P.texSubImage3D(Ct,R,mt,Wt,ne,Q,ot,pt,we,Zt,se):C.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,R,mt,Wt,Q,ot,we,Zt,se.data):C.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,R,mt,Wt,se.width,se.height,we,se.data):P.texSubImage2D(P.TEXTURE_2D,R,mt,Wt,Q,ot,we,Zt,se);P.pixelStorei(P.UNPACK_ROW_LENGTH,ln),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Jt),P.pixelStorei(P.UNPACK_SKIP_PIXELS,We),P.pixelStorei(P.UNPACK_SKIP_ROWS,hi),P.pixelStorei(P.UNPACK_SKIP_IMAGES,Ue),R===0&&V.generateMipmaps&&P.generateMipmap(Ct),It.unbindTexture()},this.copyTextureToTexture3D=function(C,V,F=null,B=null,R=0){return C.isTexture!==!0&&(ts("WebGLRenderer: copyTextureToTexture3D function signature has changed."),F=arguments[0]||null,B=arguments[1]||null,C=arguments[2],V=arguments[3],R=arguments[4]||0),ts('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(C,V,F,B,R)},this.initRenderTarget=function(C){vt.get(C).__webglFramebuffer===void 0&&S.setupRenderTarget(C)},this.initTexture=function(C){C.isCubeTexture?S.setTextureCube(C,0):C.isData3DTexture?S.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?S.setTexture2DArray(C,0):S.setTexture2D(C,0),It.unbindTexture()},this.resetState=function(){b=0,E=0,L=null,It.reset(),ee.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return xn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}};var zi=class extends be{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new sn,this.environmentIntensity=1,this.environmentRotation=new sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var rs=class extends On{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Bt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},jl=new ce,ro=new Qs,Bs=new Di,Os=new U,or=class extends be{constructor(t=new Be,e=new rs){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let i=this.geometry,n=this.matrixWorld,r=t.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Bs.copy(i.boundingSphere),Bs.applyMatrix4(n),Bs.radius+=r,t.ray.intersectsSphere(Bs)===!1)return;jl.copy(n).invert(),ro.copy(t.ray).applyMatrix4(jl);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,f=i.attributes.position;if(c!==null){let u=Math.max(0,a.start),p=Math.min(c.count,a.start+a.count);for(let m=u,A=p;m<A;m++){let g=c.getX(m);Os.fromBufferAttribute(f,g),Ql(Os,g,l,n,t,e,this)}}else{let u=Math.max(0,a.start),p=Math.min(f.count,a.start+a.count);for(let m=u,A=p;m<A;m++)Os.fromBufferAttribute(f,m),Ql(Os,m,l,n,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=n.length;r<a;r++){let o=n[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Ql(s,t,e,i,n,r,a){let o=ro.distanceSqToPoint(s);if(o<e){let l=new U;ro.closestPointToPoint(s,l),l.applyMatrix4(i);let c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;r.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var as=class extends Fe{constructor(t,e,i,n,r,a,o,l,c){super(t,e,i,n,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var os=class s extends Be{constructor(t=1,e=1,i=1,n=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;n=Math.floor(n),r=Math.floor(r);let h=[],f=[],u=[],p=[],m=0,A=[],g=i/2,d=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ce(f,3)),this.setAttribute("normal",new Ce(u,3)),this.setAttribute("uv",new Ce(p,2));function y(){let I=new U,D=new U,b=0,E=(e-t)/i;for(let L=0;L<=r;L++){let M=[],v=L/r,w=v*(e-t)+t;for(let z=0;z<=n;z++){let O=z/n,G=O*l+o,J=Math.sin(G),H=Math.cos(G);D.x=w*J,D.y=-v*i+g,D.z=w*H,f.push(D.x,D.y,D.z),I.set(J,E,H).normalize(),u.push(I.x,I.y,I.z),p.push(O,1-v),M.push(m++)}A.push(M)}for(let L=0;L<n;L++)for(let M=0;M<r;M++){let v=A[M][L],w=A[M+1][L],z=A[M+1][L+1],O=A[M][L+1];(t>0||M!==0)&&(h.push(v,w,O),b+=3),(e>0||M!==r-1)&&(h.push(w,z,O),b+=3)}c.addGroup(d,b,0),d+=b}function _(I){let D=m,b=new Xt,E=new U,L=0,M=I===!0?t:e,v=I===!0?1:-1;for(let z=1;z<=n;z++)f.push(0,g*v,0),u.push(0,v,0),p.push(.5,.5),m++;let w=m;for(let z=0;z<=n;z++){let G=z/n*l+o,J=Math.cos(G),H=Math.sin(G);E.x=M*H,E.y=g*v,E.z=M*J,f.push(E.x,E.y,E.z),u.push(0,v,0),b.x=J*.5+.5,b.y=H*.5*v+.5,p.push(b.x,b.y),m++}for(let z=0;z<n;z++){let O=D+z,G=w+z;I===!0?h.push(G,G+1,O):h.push(G+1,G,O),L+=3}c.addGroup(d,L,I===!0?1:2),d+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},lr=class s extends os{constructor(t=1,e=1,i=32,n=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,i,n,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:i,heightSegments:n,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ls=class s extends Be{constructor(t=1,e=32,i=16,n=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));let l=Math.min(a+o,Math.PI),c=0,h=[],f=new U,u=new U,p=[],m=[],A=[],g=[];for(let d=0;d<=i;d++){let y=[],_=d/i,I=0;d===0&&a===0?I=.5/e:d===i&&l===Math.PI&&(I=-.5/e);for(let D=0;D<=e;D++){let b=D/e;f.x=-t*Math.cos(n+b*r)*Math.sin(a+_*o),f.y=t*Math.cos(a+_*o),f.z=t*Math.sin(n+b*r)*Math.sin(a+_*o),m.push(f.x,f.y,f.z),u.copy(f).normalize(),A.push(u.x,u.y,u.z),g.push(b+I,1-_),y.push(c++)}h.push(y)}for(let d=0;d<i;d++)for(let y=0;y<e;y++){let _=h[d][y+1],I=h[d][y],D=h[d+1][y],b=h[d+1][y+1];(d!==0||a>0)&&p.push(_,I,b),(d!==i-1||l<Math.PI)&&p.push(I,D,b)}this.setIndex(p),this.setAttribute("position",new Ce(m,3)),this.setAttribute("normal",new Ce(A,3)),this.setAttribute("uv",new Ce(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var cr=class s extends Be{constructor(t=1,e=.4,i=12,n=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:i,tubularSegments:n,arc:r},i=Math.floor(i),n=Math.floor(n);let a=[],o=[],l=[],c=[],h=new U,f=new U,u=new U;for(let p=0;p<=i;p++)for(let m=0;m<=n;m++){let A=m/n*r,g=p/i*Math.PI*2;f.x=(t+e*Math.cos(g))*Math.cos(A),f.y=(t+e*Math.cos(g))*Math.sin(A),f.z=e*Math.sin(g),o.push(f.x,f.y,f.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),u.subVectors(f,h).normalize(),l.push(u.x,u.y,u.z),c.push(m/n),c.push(p/i)}for(let p=1;p<=i;p++)for(let m=1;m<=n;m++){let A=(n+1)*p+m-1,g=(n+1)*(p-1)+m-1,d=(n+1)*(p-1)+m,y=(n+1)*p+m;a.push(A,g,y),a.push(g,d,y)}this.setIndex(a),this.setAttribute("position",new Ce(o,3)),this.setAttribute("normal",new Ce(l,3)),this.setAttribute("uv",new Ce(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var an=class extends On{static get type(){return"MeshStandardMaterial"}constructor(t){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new Bt(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Bt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=gc,this.normalScale=new Xt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function zs(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Og(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var qi=class{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,n=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=n,n=e[++i],t<n)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(n=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,n)}return this.interpolate_(i,r,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,r=t*n;for(let a=0;a!==n;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ao=class extends qi{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:el,endingEnd:el}}intervalChanged_(t,e,i){let n=this.parameterPositions,r=t-2,a=t+1,o=n[r],l=n[a];if(o===void 0)switch(this.getSettings_().endingStart){case nl:r=t,o=2*e-i;break;case il:r=n.length-2,o=e+n[r]-n[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case nl:a=t,l=2*i-e;break;case il:a=1,l=i+n[1]-n[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,f=this._offsetNext,u=this._weightPrev,p=this._weightNext,m=(i-e)/(n-e),A=m*m,g=A*m,d=-u*g+2*u*A-u*m,y=(1+u)*g+(-1.5-2*u)*A+(-.5+u)*m+1,_=(-1-p)*g+(1.5+p)*A+.5*m,I=p*g-p*A;for(let D=0;D!==o;++D)r[D]=d*a[h+D]+y*a[c+D]+_*a[l+D]+I*a[f+D];return r}},oo=class extends qi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),f=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*f+a[l+u]*h;return r}},lo=class extends qi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}},je=class{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=zs(e,this.TimeBufferType),this.values=zs(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:zs(t.times,Array),values:zs(t.values,Array)};let n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new lo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ao(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ys:e=this.InterpolantFactoryMethodDiscrete;break;case qa:e=this.InterpolantFactoryMethodLinear;break;case Sr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ys;case this.InterpolantFactoryMethodLinear:return qa;case this.InterpolantFactoryMethodSmooth:return Sr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){let i=this.times,n=i.length,r=0,a=n-1;for(;r!==n&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==n){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,n=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(n!==void 0&&Og(n))for(let o=0,l=n.length;o!==l;++o){let c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===Sr,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{let f=o*i,u=f-i,p=f+i;for(let m=0;m!==i;++m){let A=e[f+m];if(A!==e[u+m]||A!==e[p+m]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,u=a*i;for(let p=0;p!==i;++p)e[u+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}};je.prototype.TimeBufferType=Float32Array;je.prototype.ValueBufferType=Float32Array;je.prototype.DefaultInterpolation=qa;var ri=class extends je{constructor(t,e,i){super(t,e,i)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=Ys;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends je{};co.prototype.ValueTypeName="color";var ho=class extends je{};ho.prototype.ValueTypeName="number";var uo=class extends qi{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e),c=t*o;for(let h=c+o;c!==h;c+=4)Bn.slerpFlat(r,0,a,c-o,a,c,l);return r}},hr=class extends je{InterpolantFactoryMethodLinear(t){return new uo(this.times,this.values,this.getValueSize(),t)}};hr.prototype.ValueTypeName="quaternion";hr.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends je{constructor(t,e,i){super(t,e,i)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=Ys;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var fo=class extends je{};fo.prototype.ValueTypeName="vector";var po=class{constructor(t,e,i){let n=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&n.onStart!==void 0&&n.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,n.onProgress!==void 0&&n.onProgress(h,a,o),a===o&&(r=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,f){return c.push(h,f),this},this.removeHandler=function(h){let f=c.indexOf(h);return f!==-1&&c.splice(f,2),this},this.getHandler=function(h){for(let f=0,u=c.length;f<u;f+=2){let p=c[f],m=c[f+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},zg=new po,go=class{constructor(t){this.manager=t!==void 0?t:zg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(n,r){i.load(t,n,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};go.DEFAULT_MATERIAL_NAME="__DEFAULT";var cs=class extends be{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Bt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},oi=class extends cs{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Bt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ta=new ce,$l=new U,tc=new U,ur=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Xt(512,512),this.map=null,this.mapPass=null,this.matrix=new ce,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new ss,this._frameExtents=new Xt(1,1),this._viewportCount=1,this._viewports=[new Qt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$l.setFromMatrixPosition(t.matrixWorld),e.position.copy($l),tc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(tc),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var ec=new ce,$i=new U,ea=new U,mo=class extends ur{constructor(){super(new Se(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Xt(4,2),this._viewportCount=6,this._viewports=[new Qt(2,1,1,1),new Qt(0,1,1,1),new Qt(3,1,1,1),new Qt(1,1,1,1),new Qt(3,0,1,1),new Qt(1,0,1,1)],this._cubeDirections=[new U(1,0,0),new U(-1,0,0),new U(0,0,1),new U(0,0,-1),new U(0,1,0),new U(0,-1,0)],this._cubeUps=[new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,1,0),new U(0,0,1),new U(0,0,-1)]}updateMatrices(t,e=0){let i=this.camera,n=this.matrix,r=t.distance||i.far;r!==i.far&&(i.far=r,i.updateProjectionMatrix()),$i.setFromMatrixPosition(t.matrixWorld),i.position.copy($i),ea.copy(i.position),ea.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(ea),i.updateMatrixWorld(),n.makeTranslation(-$i.x,-$i.y,-$i.z),ec.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ec)}},dr=class extends cs{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new mo}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},Ao=class extends ur{constructor(){super(new Bi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},In=class extends cs{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(be.DEFAULT_UP),this.updateMatrix(),this.target=new be,this.shadow=new Ao}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Eo="\\[\\]\\.:\\/",qg=new RegExp("["+Eo+"]","g"),wo="[^"+Eo+"]",kg="[^"+Eo.replace("\\.","")+"]",Gg=/((?:WC+[\/:])*)/.source.replace("WC",wo),Hg=/(WCOD+)?/.source.replace("WCOD",kg),Wg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",wo),Xg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",wo),Yg=new RegExp("^"+Gg+Hg+Wg+Xg+"$"),Zg=["material","materials","bones","map"],xo=class{constructor(t,e,i){let n=i||oe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,r=i.length;n!==r;++n)i[n].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},oe=class s{constructor(t,e,i){this.path=e,this.parsedPath=i||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,i):new s(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(qg,"")}static parseTrackName(t){let e=Yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){let r=i.nodeName.substring(n+1);Zg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let n=0,r=i.length;n!==r;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,n=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[n];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};oe.Composite=xo;oe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};oe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};oe.prototype.GetterByBindingType=[oe.prototype._getValue_direct,oe.prototype._getValue_array,oe.prototype._getValue_arrayElement,oe.prototype._getValue_toArray];oe.prototype.SetterByBindingTypeAndVersioning=[[oe.prototype._setValue_direct,oe.prototype._setValue_direct_setNeedsUpdate,oe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_array,oe.prototype._setValue_array_setNeedsUpdate,oe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_arrayElement,oe.prototype._setValue_arrayElement_setNeedsUpdate,oe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[oe.prototype._setValue_fromArray,oe.prototype._setValue_fromArray_setNeedsUpdate,oe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Co}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Co);var Jg=!1,Ar=192,fs=null,To=!1,mr=new Map,Yt=(s,t={})=>new an({color:s,roughness:.5,metalness:.05,...t}),bc=new ls(1,20,14),Kg=new Ge(1,1,1),Ec=new os(1,1,1,16),jg=new lr(1,1,14),me=(s,t,e,i,n,r,a,o)=>{let l=new de(bc,o);return l.position.set(t,e,i),l.scale.set(n,r,a),s.add(l),l},ye=(s,t,e,i,n,r,a,o)=>{let l=new de(Kg,o);return l.position.set(t,e,i),l.scale.set(n,r,a),s.add(l),l},zn=(s,t,e,i,n,r,a)=>{let o=new de(Ec,a);return o.position.set(t,e,i),o.scale.set(n,r,n),s.add(o),o},li=(s,t,e,i,n,r,a)=>{let o=new de(jg,a);return o.position.set(t,e,i),o.scale.set(n,r,n),s.add(o),o};function Qg(){if(fs||To)return fs;try{let s=document.createElement("canvas");s.width=s.height=Ar;let t=new Oi({canvas:s,alpha:!0,antialias:!0,preserveDrawingBuffer:!0});t.setClearColor(0,0),t.setSize(Ar,Ar,!1),t.outputColorSpace=xe,t.toneMapping=hs,t.toneMappingExposure=1.15;let e=new zi;e.add(new oi(16773853,5925512,1.15));let i=new In(16773328,2.1);i.position.set(-3,5,6),e.add(i);let n=new In(10475775,.8);n.position.set(4,3,-4),e.add(n);let r=new Bi(-1.05,1.05,1.85,-.2,.1,30);r.position.set(0,0,9),fs={cv:s,r:t,scene:e,cam:r}}catch{To=!0,fs=null}return fs}var $g="#f7cba9";function tm(){let s=new ae,t=Yt("#4a86d8",{metalness:.45,roughness:.35}),e=Yt("#2f5ea8",{metalness:.5,roughness:.32}),i=Yt("#f2c34a",{metalness:.7,roughness:.28}),n=Yt($g),r=Yt("#dfe8f2",{metalness:.8,roughness:.22}),a=Yt("#8a5a34"),o=new ae;s.add(o);let l=new ae,c=new ae;l.position.set(-.16,.52,0),c.position.set(.16,.52,0);for(let[_,I]of[[l,-1],[c,1]])zn(_,0,-.2,0,.11,.4,e),ye(_,0,-.42,.06,.22,.12,.3,a),o.add(_);ye(o,0,.78,0,.52,.5,.34,t),ye(o,0,.9,.02,.4,.2,.36,i),zn(o,0,1.02,0,.24,.12,e);let h=new ae,f=new ae;h.position.set(-.32,.95,0),f.position.set(.32,.95,0),zn(h,0,-.18,0,.1,.34,e),zn(f,0,-.18,0,.1,.34,e),me(h,0,-.38,0,.11,.11,.11,n),me(f,0,-.38,0,.11,.11,.11,n),o.add(h,f);let u=new ae;u.position.set(0,1.3,0),o.add(u),me(u,0,0,0,.27,.27,.26,n);let p=Yt("#3f74c4",{metalness:.55,roughness:.3}),m=new de(bc,p);m.position.set(0,.04,0),m.scale.set(.31,.3,.3),m.rotation.x=-.2,u.add(m),m.geometry=new ls(1,20,14,0,Math.PI*2,0,Math.PI*.5),ye(u,0,.16,.02,.06,.16,.44,i),li(u,0,.3,-.02,.07,.24,Yt("#e8384f")),me(u,-.1,-.03,.22,.065,.08,.04,Yt("#22182a")),me(u,.1,-.03,.22,.065,.08,.04,Yt("#22182a")),me(u,-.085,0,.255,.02,.025,.015,Yt("#ffffff")),me(u,.115,0,.255,.02,.025,.015,Yt("#ffffff")),me(u,-.17,-.1,.19,.05,.035,.02,Yt("#ff8f8f")),me(u,.17,-.1,.19,.05,.035,.02,Yt("#ff8f8f"));{let _=new de(new cr(1,.08,8,24),i);_.position.set(0,.05,0),_.rotation.x=Math.PI/2,_.scale.set(.3,.3,.3),u.add(_)}me(u,0,-.13,.2,.07,.035,.03,Yt("#b8574f"));let A=new ae;A.position.set(0,-.4,.02),f.add(A),ye(A,0,.1,0,.05,.52,.02,r),ye(A,0,-.16,0,.2,.05,.06,i),zn(A,0,-.26,0,.035,.16,a);let g=new ae;g.position.set(-.02,-.34,.14),h.add(g);let d=new de(Ec,e);d.rotation.x=Math.PI/2,d.scale.set(.26,.06,.3),g.add(d),ye(g,0,0,.03,.1,.16,.02,i);let y=ye(o,0,.78,-.22,.44,.62,.03,Yt("#e8384f",{roughness:.8}));return{root:s,body:o,head:u,armL:h,armR:f,legL:l,legR:c,sword:A,cape:y,kind:"hero"}}function em(s){let t=new ae,e=new ae;t.add(e);let i=[],n=Yt("#20161f"),r=(m,A,g,d,y=.06)=>me(m,A,g,d,y,y*1.15,y*.6,n);if(s==="slime"){let m=Yt("#4fd35f",{roughness:.22,metalness:0,transparent:!0,opacity:.94}),A=me(e,0,.42,0,.5,.42,.46,m);return A.name="gel",me(e,-.16,.52,.38,.07,.09,.05,Yt("#ffffff")),r(e,-.15,.46,.42,.06),r(e,.15,.46,.42,.06),ye(e,0,.28,.42,.12,.03,.03,n),{root:t,body:e,arms:i,kind:s}}let o=Yt(s==="skeleton"?"#eceadf":s==="imp"?"#a86ad8":s==="orc"?"#7a9a5a":"#5fb85a",{roughness:s==="skeleton"?.65:.55}),l=Yt(s==="imp"?"#5a2a6a":s==="orc"?"#5a4a3a":"#7a5a3a"),c=s==="orc"?1.25:s==="imp"?.85:s==="skeleton"?.8:.9,h=new ae,f=new ae;h.position.set(-.14*c,.46,0),f.position.set(.14*c,.46,0);for(let m of[h,f])zn(m,0,-.18,0,.09*c,.36,o),ye(m,0,-.36,.05,.2*c,.1,.28,l),e.add(m);ye(e,0,.72,0,.46*c,.42,.3*c,o),ye(e,0,.58,0,.4*c,.16,.32*c,l);for(let m of[-1,1]){let A=new ae;A.position.set(.28*c*m,.88,0),zn(A,0,-.17,0,.075*c,.34,o),me(A,0,-.36,0,.09*c,.09*c,.09*c,o),e.add(A),i.push(A)}let u=new ae;u.position.set(0,1.16,0),e.add(u),s==="skeleton"?(me(u,0,.02,0,.25,.25,.24,o),ye(u,0,-.16,.06,.2,.12,.18,o),me(u,-.09,.04,.2,.06,.07,.04,n),me(u,.09,.04,.2,.06,.07,.04,n)):(me(u,0,0,0,.27*c,.26*c,.25*c,o),r(u,-.1*c,.02,.22*c,.055*c),r(u,.1*c,.02,.22*c,.055*c),ye(u,0,-.12*c,.2*c,.16*c,.03,.03,n),s==="imp"&&(li(u,-.16,.22,0,.06,.2,Yt("#e8d8a8")),li(u,.16,.22,0,.06,.2,Yt("#e8d8a8"))),s==="orc"&&(li(u,-.13,-.02,.2,.04,.1,Yt("#f4f0e8")),li(u,.13,-.02,.2,.04,.1,Yt("#f4f0e8"))),s==="goblin"&&(li(u,-.24,.06,0,.09,.22,o),li(u,.24,.06,0,.09,.22,o)));let p=new ae;return p.position.set(0,-.38,.02),i[1].add(p),s==="orc"?(ye(p,0,.12,0,.07,.42,.03,Yt("#6a4a2a")),ye(p,.02,.32,0,.26,.2,.05,Yt("#c8d2dc",{metalness:.7,roughness:.3}))):s==="skeleton"?(ye(p,0,.1,0,.05,.4,.02,Yt("#dfe8f2",{metalness:.6})),ye(p,0,-.12,0,.16,.04,.05,Yt("#8a6a3a"))):(zn(p,0,.06,0,.045,.4,Yt("#7a5a34")),me(p,0,.28,0,.12,.1,.1,Yt("#8a6a3a"))),{root:t,body:e,head:u,arms:i,legL:h,legR:f,kind:s}}function nm(s,t,e){var n,r;let i=Math.sin(t*3.2)*.02;if(s.body.position.y=i,s.body.rotation.set(0,0,0),s.kind==="hero"){let a=(n=e.k)!=null?n:-1,o=(r=e.swing)!=null?r:0;if(s.armR.rotation.set(0,0,-.15),s.armL.rotation.set(0,0,.2),s.legL.rotation.set(Math.sin(t*6)*.15,0,0),s.legR.rotation.set(-Math.sin(t*6)*.15,0,0),a>=0){let l=Math.min(1,Math.max(0,a)),c=Math.sin(l*Math.PI);s.armR.rotation.z=-.15-c*2.1,s.armL.rotation.z=.2+c*.5,s.body.rotation.z=-c*.12,s.legL.rotation.x=c*.3,s.legR.rotation.x=-c*.2}e.sad&&(s.body.rotation.z=.1,s.head.rotation.x=.25,s.armR.rotation.z=.4,s.armL.rotation.z=-.4),e.win&&(s.armR.rotation.z=-2.5,s.armL.rotation.z=2.5,s.body.position.y=i+.06),s.cape.rotation.x=-.1-Math.abs(Math.sin(t*3.2))*.12,s.sword.rotation.x=o*.2}else{for(let a=0;a<s.arms.length;a++){let o=a?1:-1;s.arms[a].rotation.set(0,0,o*(.25+Math.sin(t*2.6+a)*.18))}if(s.legL&&(s.legL.rotation.x=Math.sin(t*3)*.12,s.legR.rotation.x=-Math.sin(t*3)*.12),s.kind==="slime"){let a=1+Math.sin(t*4)*.08;s.body.scale.set(1/a,a,1/a)}}}function im(s,t,e){let i=Qg();if(!i)return null;let n=s==="hero"?tm():em(s);i.scene.clear(),i.scene.add(new oi(16773853,5925512,1.15));let r=new In(16773328,2.1);r.position.set(-3,5,6),i.scene.add(r);let a=new In(10475775,.8);return a.position.set(4,3,-4),i.scene.add(a),i.scene.add(n.root),nm(n,e,t==="attack"?{k:.5}:t==="sad"?{sad:!0}:t==="win"?{win:!0}:{}),s==="hero"&&n.root.scale.setScalar(.95),i.r.render(i.scene,i.cam),i.cv}function Vo(s,t,e){if(!Jg||To||typeof document=="undefined")return null;let i=Math.round((e||0)*12)/12,n=`${s}|${t}|${i}`,r=mr.get(n);if(r)return r;let a=im(s,t,i);if(!a)return null;let o=document.createElement("canvas");return o.width=o.height=Ar,o.getContext("2d").drawImage(a,0,0),mr.size>220&&mr.clear(),mr.set(n,o),o}var Qe="#2b1b3d",kn=Math.PI*2,qn={};function wc(s){qn=s||{}}var Ro={hero:1.3,slime:.8,goblin:.95,skeleton:1,imp:.95,orc:1.1,troll:1.4,sorcerer:1.5,dragon:1.45};function Tc(s,t,e,i,n,r){let a=n*t.naturalWidth/t.naturalHeight;a>r&&(n*=r/a,a=r),s.drawImage(t,e-a/2,i-n,a,n)}function Et(s,t,e,i,n,r,a=0,o=0){s.beginPath(),s.ellipse(t,e,Math.max(.01,i),Math.max(.01,n),o,0,kn),r&&(s.fillStyle=r,s.fill()),a&&(s.lineWidth=a,s.strokeStyle=Qe,s.stroke())}function Tt(s,t,e,i,n,r,a,o=0){s.beginPath(),s.moveTo(t+r,e),s.arcTo(t+i,e,t+i,e+n,r),s.arcTo(t+i,e+n,t,e+n,r),s.arcTo(t,e+n,t,e,r),s.arcTo(t,e,t+i,e,r),s.closePath(),a&&(s.fillStyle=a,s.fill()),o&&(s.lineWidth=o,s.strokeStyle=Qe,s.stroke())}function te(s,t,e,i=0){s.beginPath(),t.forEach(([n,r],a)=>a?s.lineTo(n,r):s.moveTo(n,r)),s.closePath(),e&&(s.fillStyle=e,s.fill()),i&&(s.lineWidth=i,s.strokeStyle=Qe,s.lineJoin="round",s.stroke())}function _n(s,t,e,i,n,r=0){for(let a of[-1,1])Et(s,t+a*i,e,n,n*1.15,"#fff",n*.28),Et(s,t+a*i+r*n*.35,e+n*.1,n*.5,n*.6,Qe),Et(s,t+a*i+r*n*.35-n*.15,e-n*.1,n*.17,n*.17,"#fff")}var Gn={castle:{sky:["#3a2a78","#b05a9a","#ffb878"],brick:"#c08a64",brick2:"#a87050",wood:"#8a5a34",glow:"#ffd27a",far:"#5a3a8a"},ice:{sky:["#4a78c8","#9ad0f0","#eaf8ff"],brick:"#a8c0d8",brick2:"#8aa8c4",wood:"#6a7a98",glow:"#bff0ff",far:"#7a98c8"},fire:{sky:["#2a1030","#a02838","#ff9a40"],brick:"#8a4a48",brick2:"#6e3a3a",wood:"#5a3028",glow:"#ff9a3a",far:"#5a1a30"}};function Vc(s,t,e){let i=document.createElement("canvas");i.width=s,i.height=t;let n=i.getContext("2d"),r=Gn[e]||Gn.castle,a=n.createLinearGradient(0,0,0,t);a.addColorStop(0,r.sky[0]),a.addColorStop(.55,r.sky[1]),a.addColorStop(1,r.sky[2]),n.fillStyle=a,n.fillRect(0,0,s,t);let o=qn["sky_"+e];if(o){let l=Math.max(s/o.naturalWidth,t/o.naturalHeight),c=o.naturalWidth*l,h=o.naturalHeight*l;n.drawImage(o,(s-c)/2,(t-h)/2,c,h)}n.fillStyle="rgba(255,255,255,0.18)",n.beginPath(),n.arc(s*.78,t*.3,t*.13,0,kn),n.fill(),n.fillStyle=r.far,n.beginPath(),n.moveTo(0,t);for(let l=0;l<=s;l+=s/14)n.lineTo(l,t*(.78+.05*Math.sin(l*.011)+.03*Math.sin(l*.027)));return n.lineTo(s,t),n.closePath(),n.fill(),i}function Rc(s,t,e,i){s.fillStyle="rgba(255,255,255,0.8)";for(let[n,r,a]of[[0,0,.5],[.5,-.15,.62],[1.05,0,.5],[.55,.12,.55]])s.beginPath(),s.arc(t+n*i,e+r*i,a*i*.6,0,kn),s.fill()}function Pc(s,t,e,i,n,r,a,o,l,c,h){let f=Gn[r]||Gn.castle;if(!h){s.fillStyle=f.brick,s.fillRect(t,e,i,n),s.strokeStyle=f.brick2,s.lineWidth=Math.max(1,n*.012);let p=n/7;for(let g=0;g<7;g++){s.beginPath(),s.moveTo(t,e+g*p),s.lineTo(t+i,e+g*p),s.stroke();let d=g%2*(p*1.4);for(let y=t+d;y<t+i;y+=p*2.8)s.beginPath(),s.moveTo(y,e+g*p),s.lineTo(y,e+(g+1)*p),s.stroke()}let m=t+i*.5,A=e+n*.42;s.fillStyle=f.glow,s.beginPath(),s.moveTo(m-n*.2,A+n*.28),s.lineTo(m-n*.2,A),s.arc(m,A,n*.2,Math.PI,0),s.lineTo(m+n*.2,A+n*.28),s.closePath(),s.fill(),s.lineWidth=n*.03,s.strokeStyle=f.wood,s.stroke()}for(let p of[.22,.78]){let m=t+i*p,A=e+n*.4;Tt(s,m-n*.02,A,n*.04,n*.14,n*.01,f.wood);let g=1+.12*Math.sin(o*9+p*20);Et(s,m,A-n*.03,n*.045*g,n*.07*g,"#ffb830"),Et(s,m,A-n*.02,n*.025*g,n*.045*g,"#fff2a0"),s.fillStyle="rgba(255,210,120,0.12)",s.beginPath(),s.arc(m,A-n*.03,n*.3,0,kn),s.fill()}if(a%2===0){s.strokeStyle="#5a3a20",s.lineWidth=n*.012,s.beginPath(),s.moveTo(t+i*.1,e+n*.1),s.quadraticCurveTo(t+i*.5,e+n*.3,t+i*.9,e+n*.1),s.stroke();let p=["#e84a4a","#ffd23a","#4ab8e8","#6ad84a"];for(let m=1;m<9;m++){let A=m/9,g=t+i*(.1+.8*A),d=e+n*(.1+.4*A*(1-A)*2*.5+0)+n*.02;te(s,[[g-n*.03,d],[g+n*.03,d],[g,d+n*.07]],p[m%4])}}if(!h){s.fillStyle=f.wood,s.fillRect(t,e+n*.9,i,n*.1),s.fillStyle="rgba(255,220,170,0.25)",s.fillRect(t,e+n*.9,i,n*.02),s.strokeStyle="rgba(0,0,0,0.25)",s.lineWidth=1;for(let p=t;p<t+i;p+=n*.5)s.beginPath(),s.moveTo(p,e+n*.9),s.lineTo(p,e+n),s.stroke();s.fillStyle=f.brick2,s.fillRect(t-n*.06,e,n*.06,n),s.fillRect(t+i,e,n*.06,n)}let u=(p,m,A)=>{s.strokeStyle="#d8a060",s.lineWidth=n*.025,s.beginPath(),s.moveTo(p-n*.06,m),s.lineTo(p-n*.06,A),s.moveTo(p+n*.06,m),s.lineTo(p+n*.06,A),s.stroke();for(let g=A-n*.05;g>m;g-=n*.13)s.beginPath(),s.moveTo(p-n*.06,g),s.lineTo(p+n*.06,g),s.stroke()};if(c){let p=t+i*(c==="R"?.93:.07);s.fillStyle="#2a1a22",s.fillRect(p-n*.1,e+n*.9,n*.2,n*.1),u(p,e+n*.9,e+n)}l&&u(t+i*(l==="R"?.93:.07),e+n*.02,e+n*.9)}function Lc(s,t,e,i,n,r){let a=Gn[r]||Gn.castle;s.fillStyle=a.brick2,s.fillRect(t-n*.2,e,i+n*.4,n),s.fillStyle="rgba(255,255,255,0.12)",s.fillRect(t-n*.2,e,i+n*.4,n*.08),s.strokeStyle="rgba(0,0,0,0.22)",s.lineWidth=1;for(let c=t-n*.2;c<t+i+n*.2;c+=n*.7)s.beginPath(),s.moveTo(c,e),s.lineTo(c,e+n),s.stroke();let o=t+i*.5,l=n*.55;s.fillStyle="#6a3a22",s.beginPath(),s.moveTo(o-l/2,e+n),s.lineTo(o-l/2,e+n*.4),s.arc(o,e+n*.4,l/2,Math.PI,0),s.lineTo(o+l/2,e+n),s.closePath(),s.fill(),s.lineWidth=n*.06,s.strokeStyle="#3a2418",s.stroke(),s.strokeStyle="#3a2418",s.lineWidth=n*.04,s.beginPath(),s.moveTo(o,e+n*.1),s.lineTo(o,e+n),s.stroke()}function Po(s,t,e,i,n,r={}){var u,p,m,A;let a=Math.sin(n*3.2)*i*.015,o=r.flip?-1:1;s.save(),s.translate(t,e+a),s.scale(o,1);let l=(u=r.k)!=null?u:-1;{let g=r.sad?"sad":r.win?"win":l>=.12&&l<=.85?"attack":"idle",d=Vo("hero",g,n);if(d){let y=((p=r.swing)!=null?p:0)*i*.1+(l>=0?Math.sin(Math.min(1,l)*Math.PI)*i*.1:0);s.translate(y,0),r.sad&&s.rotate(-.04),l>=0&&s.rotate(Math.sin(Math.min(1,l)*Math.PI)*.08);let _=i*1.6,I=_;s.drawImage(d,-I/2,-_+i*.12,I,_),l>=.2&&l<.7&&(s.strokeStyle="rgba(255,255,255,.9)",s.lineWidth=Math.max(2,i*.05),s.beginPath(),s.arc(i*.1,-i*.62,i*.55,-1.1+l*1.4,.5+l*1.4),s.stroke()),s.restore();return}}let c=r.sad&&qn.hero_hurt||l>=.12&&l<=.85&&qn.hero_attack||r.win&&qn.hero_win||qn.hero;if(c){let g=((m=r.swing)!=null?m:0)*i*.1+(l>=0?Math.sin(Math.min(1,l)*Math.PI)*i*.08:0);s.translate(g,0),r.sad&&s.rotate(-.04),l>=0&&s.rotate(Math.sin(Math.min(1,l)*Math.PI)*.08);let d=i*Ro.hero,y=d*c.naturalWidth/c.naturalHeight;y>i*1.45&&(d*=i*1.45/y,y=i*1.45),s.drawImage(c,-y/2,-d,y,d),l>=.2&&l<.7&&(s.save(),s.strokeStyle="rgba(190,235,255,.8)",s.lineWidth=Math.max(2,i*.03),s.lineCap="round",s.beginPath(),s.arc(y*.12,-d*.55,d*.42,-1.1,.9*Math.min(1,(l-.2)/.3)),s.stroke(),s.restore()),s.restore();return}let h=Math.max(1.5,i*.03);Tt(s,-i*.15,-i*.2,i*.13,i*.2,i*.04,"#3a5ab8",h),Tt(s,i*.02,-i*.2,i*.13,i*.2,i*.04,"#3a5ab8",h),te(s,[[-i*.1,-i*.55],[-i*.3,-i*.2+Math.sin(n*4)*i*.02],[i*0,-i*.2]],"#c83a4a",h),Tt(s,-i*.2,-i*.58,i*.4,i*.4,i*.1,"#4a8ae8",h),Tt(s,-i*.06,-i*.52,i*.12,i*.28,i*.03,"#ffd23a"),Et(s,-i*.2,-i*.38,i*.12,i*.15,"#e8e8f0",h),Et(s,-i*.2,-i*.38,i*.05,i*.07,"#e84a4a"),Et(s,0,-i*.78,i*.23,i*.21,"#ffd8b0",h),s.beginPath(),s.arc(0,-i*.82,i*.245,Math.PI*1.02,Math.PI*1.98),s.closePath(),s.fillStyle="#6aa0f0",s.fill(),s.lineWidth=h,s.strokeStyle=Qe,s.stroke(),Tt(s,-i*.03,-i*1.12,i*.06,i*.12,i*.03,"#fff",h),Et(s,0,-i*1.1,i*.07,i*.05,"#fff",h),_n(s,i*.02,-i*.77,i*.085,i*.045,1),s.beginPath(),r.sad?s.arc(i*.03,-i*.64,i*.04,Math.PI*1.1,Math.PI*1.9):s.arc(i*.03,-i*.68,i*.045,.1,Math.PI-.1),s.lineWidth=h*.8,s.strokeStyle=Qe,s.stroke();let f=-.9+((A=r.swing)!=null?A:0)*2.2;s.save(),s.translate(i*.18,-i*.42),s.rotate(f),Tt(s,-i*.03,-i*.02,i*.06,i*.2,i*.03,"#ffd8b0",h*.8),Tt(s,-i*.02,-i*.52,i*.045,i*.5,i*.015,"#e8f0ff",h*.8),Tt(s,-i*.09,-i*.03,i*.18,i*.04,i*.02,"#ffd23a",h*.8),s.restore(),s.restore()}function Uc(s,t,e,i,n,r,a=1,o=0){if(o>=1)return;let l=Math.sin(r*3+e*.05)*n*.02;s.save(),s.translate(e,i+l),s.scale(a*(1-o*.5),1-o*.5),s.rotate(o*.6);{let f=Vo(t,"idle",r);if(f){let u=n*1.55;s.drawImage(f,-u/2,-u+n*.08,u,u),s.restore();return}}let c=qn["foe_"+t];if(c){Tc(s,c,0,0,n*(Ro[t]||1),n*1.1),s.restore();return}let h=Math.max(1.5,n*.03);if(t==="slime"){let f=1+Math.sin(r*4+e)*.06;s.beginPath(),s.moveTo(-n*.4,0),s.bezierCurveTo(-n*.45,-n*.5*f,n*.45,-n*.5*f,n*.4,0),s.closePath(),s.fillStyle="#5ad86a",s.fill(),s.lineWidth=h,s.strokeStyle=Qe,s.stroke(),Et(s,-n*.12,-n*.32,n*.06,n*.04,"rgba(255,255,255,0.6)"),_n(s,0,-n*.2,n*.1,n*.055,-1)}else if(t==="goblin")Tt(s,-n*.12,-n*.2,n*.1,n*.2,n*.03,"#4aa83a",h),Tt(s,n*.02,-n*.2,n*.1,n*.2,n*.03,"#4aa83a",h),Tt(s,-n*.18,-n*.5,n*.36,n*.34,n*.1,"#8a5a34",h),te(s,[[-n*.3,-n*.66],[-n*.14,-n*.62],[-n*.18,-n*.74]],"#5ac84a",h),te(s,[[n*.3,-n*.66],[n*.14,-n*.62],[n*.18,-n*.74]],"#5ac84a",h),Et(s,0,-n*.66,n*.2,n*.18,"#5ac84a",h),_n(s,0,-n*.68,n*.08,n*.05,-1),s.beginPath(),s.arc(0,-n*.6,n*.05,.1,Math.PI-.1),s.lineWidth=h*.8,s.strokeStyle=Qe,s.stroke(),Tt(s,-n*.34,-n*.52,n*.06,n*.34,n*.02,"#c8903a",h),Et(s,-n*.31,-n*.56,n*.08,n*.08,"#c8903a",h);else if(t==="skeleton"){Tt(s,-n*.1,-n*.22,n*.06,n*.22,n*.02,"#f4f0e8",h),Tt(s,n*.04,-n*.22,n*.06,n*.22,n*.02,"#f4f0e8",h),Tt(s,-n*.16,-n*.52,n*.32,n*.3,n*.08,"#f4f0e8",h),s.strokeStyle=Qe,s.lineWidth=h*.7;for(let f=0;f<3;f++)s.beginPath(),s.moveTo(-n*.12,-n*(.46-f*.07)),s.lineTo(n*.12,-n*(.46-f*.07)),s.stroke();Et(s,0,-n*.72,n*.2,n*.19,"#f4f0e8",h),s.beginPath(),s.arc(0,-n*.78,n*.215,Math.PI*1.05,Math.PI*1.95),s.closePath(),s.fillStyle="#e84a4a",s.fill(),s.lineWidth=h,s.strokeStyle=Qe,s.stroke(),_n(s,0,-n*.7,n*.08,n*.055,-1),Tt(s,-n*.3,-n*.5,n*.04,n*.34,n*.015,"#9aa8b8",h)}else t==="imp"?(Et(s,0,-n*.32,n*.2,n*.26,"#e8504a",h),te(s,[[-n*.14,-n*.52],[-n*.08,-n*.76],[-n*.02,-n*.54]],"#ffd23a",h),te(s,[[n*.14,-n*.52],[n*.08,-n*.76],[n*.02,-n*.54]],"#ffd23a",h),Et(s,-n*.28+Math.sin(r*6)*n*.03,-n*.4,n*.12,n*.07,"rgba(120,30,60,0.9)",h),Et(s,n*.28-Math.sin(r*6)*n*.03,-n*.4,n*.12,n*.07,"rgba(120,30,60,0.9)",h),_n(s,0,-n*.4,n*.075,n*.05,-1),s.beginPath(),s.arc(0,-n*.28,n*.07,.1,Math.PI-.1),s.fillStyle="#7a1a2a",s.fill(),s.lineWidth=h*.8,s.strokeStyle=Qe,s.stroke()):(Tt(s,-n*.16,-n*.22,n*.13,n*.22,n*.04,"#3a8a4a",h),Tt(s,n*.03,-n*.22,n*.13,n*.22,n*.04,"#3a8a4a",h),Tt(s,-n*.26,-n*.62,n*.52,n*.44,n*.12,"#5a3a44",h),Et(s,-n*.28,-n*.58,n*.11,n*.09,"#9aa0b0",h),Et(s,n*.28,-n*.58,n*.11,n*.09,"#9aa0b0",h),Et(s,0,-n*.8,n*.22,n*.2,"#4aa85a",h),te(s,[[-n*.2,-n*.9],[-n*.3,-n*1.02],[-n*.1,-n*.96]],"#f4f0e8",h),te(s,[[n*.2,-n*.9],[n*.3,-n*1.02],[n*.1,-n*.96]],"#f4f0e8",h),_n(s,0,-n*.82,n*.085,n*.05,-1),te(s,[[-n*.1,-n*.7],[-n*.07,-n*.64],[-n*.04,-n*.7]],"#fff"),te(s,[[n*.1,-n*.7],[n*.07,-n*.64],[n*.04,-n*.7]],"#fff"),Tt(s,-n*.42,-n*.72,n*.06,n*.5,n*.02,"#8a5a34",h),te(s,[[-n*.45,-n*.8],[-n*.3,-n*.76],[-n*.3,-n*.62],[-n*.45,-n*.58]],"#b8c0d0",h));s.restore()}function Lo(s,t,e,i,n,r,a=0){if(a>=1)return;let o=Math.max(2,n*.025);s.save(),s.translate(e,i+Math.sin(r*2)*n*.012),s.scale(1-a*.4,1-a*.4),s.rotate(a*.4);let l=qn["boss_"+t];if(l){Tc(s,l,0,0,n*(Ro[t]||1.4),n*1.5),s.restore();return}if(t==="troll"){Tt(s,-n*.3,-n*.3,n*.22,n*.3,n*.06,"#5a6a5a",o),Tt(s,n*.08,-n*.3,n*.22,n*.3,n*.06,"#5a6a5a",o),Et(s,0,-n*.52,n*.42,n*.34,"#7a8a78",o),Et(s,0,-n*.46,n*.26,n*.2,"#98a898"),Et(s,-n*.46,-n*.5,n*.15,n*.14,"#6a7a68",o),Et(s,n*.46,-n*.5,n*.15,n*.14,"#6a7a68",o),Et(s,0,-n*.9,n*.28,n*.25,"#86a086",o),te(s,[[-n*.22,-n*1.05],[-n*.3,-n*1.28],[-n*.1,-n*1.1]],"#f4f0e8",o),te(s,[[n*.22,-n*1.05],[n*.3,-n*1.28],[n*.1,-n*1.1]],"#f4f0e8",o),_n(s,0,-n*.93,n*.11,n*.065,-1),Tt(s,-n*.13,-n*.78,n*.26,n*.09,n*.04,"#5a3a3a",o);for(let c of[-1,1])te(s,[[c*n*.07,-n*.78],[c*n*.05,-n*.84],[c*n*.03,-n*.78]],"#fff");Tt(s,-n*.66,-n*.95,n*.09,n*.7,n*.03,"#8a5a34",o),Et(s,-n*.62,-n*1,n*.18,n*.16,"#9a6a3c",o)}else if(t==="sorcerer"){te(s,[[-n*.32,0],[-n*.2,-n*.8],[n*.2,-n*.8],[n*.32,0]],"#6a3a9a",o),te(s,[[-n*.12,0],[-n*.07,-n*.78],[n*.07,-n*.78],[n*.12,0]],"#8a58c0"),Et(s,0,-n*.88,n*.18,n*.17,"#ffd8b0",o),te(s,[[-n*.3,-n*.95],[0,-n*1.55],[n*.3,-n*.95]],"#4a2a7a",o),Tt(s,-n*.34,-n*.99,n*.68,n*.07,n*.03,"#4a2a7a",o),_n(s,0,-n*.9,n*.07,n*.04,-1),te(s,[[-n*.1,-n*.8],[0,-n*.6],[n*.1,-n*.8]],"#e8e8f0"),Tt(s,n*.34,-n*1.1,n*.05,n*1.1,n*.02,"#8a5a34",o);let c=.7+.3*Math.sin(r*5);Et(s,n*.365,-n*1.15,n*.12*c,n*.12*c,"#e86aff",o),Et(s,n*.365,-n*1.15,n*.05,n*.05,"#fff")}else{let c=Math.sin(r*4)*.2;te(s,[[-n*.1,-n*.9],[-n*.8,-n*(1.3+c)],[-n*.6,-n*.6]],"#c8403a",o),te(s,[[n*.1,-n*.9],[n*.8,-n*(1.3+c)],[n*.6,-n*.6]],"#c8403a",o),Et(s,0,-n*.55,n*.45,n*.4,"#e8503a",o),Et(s,0,-n*.45,n*.28,n*.28,"#ffd27a"),Et(s,0,-n*1.05,n*.3,n*.26,"#e8503a",o),te(s,[[-n*.2,-n*1.2],[-n*.26,-n*1.42],[-n*.08,-n*1.28]],"#f4f0e8",o),te(s,[[n*.2,-n*1.2],[n*.26,-n*1.42],[n*.08,-n*1.28]],"#f4f0e8",o),Et(s,-n*.05,-n*.97,n*.07,n*.05,"#7a1a1a"),Et(s,n*.05,-n*.97,n*.07,n*.05,"#7a1a1a"),_n(s,0,-n*1.1,n*.1,n*.055,-1),Tt(s,-n*.55,-n*.15,n*.2,n*.15,n*.05,"#c8403a",o),Tt(s,n*.35,-n*.15,n*.2,n*.15,n*.05,"#c8403a",o);let h=.5+.5*Math.sin(r*9);Et(s,-n*.34,-n*.9,n*.12*(.7+h*.5),n*.08,"rgba(255,170,40,0.85)")}s.restore()}function Dc(s,t,e,i,n,r,a=!1,o=""){let l=Math.max(1.5,n*.035),c=Math.sin(r*3+e)*n*.04;if(s.save(),s.translate(e,i+c),s.fillStyle="rgba(255,240,150,0.18)",s.beginPath(),s.arc(0,-n*.4,n*.55+Math.sin(r*4)*n*.03,0,kn),s.fill(),t==="sword")s.save(),s.translate(0,-n*.4),s.rotate(-.5),Tt(s,-n*.06,-n*.42,n*.12,n*.62,n*.04,"#e8f0ff",l),te(s,[[-n*.06,-n*.42],[0,-n*.55],[n*.06,-n*.42]],"#e8f0ff",l),Tt(s,-n*.18,n*.17,n*.36,n*.07,n*.03,"#ffd23a",l),Tt(s,-n*.04,n*.24,n*.08,n*.16,n*.03,"#a8683a",l),s.restore();else if(t==="crystal")te(s,[[0,-n*.85],[n*.3,-n*.55],[n*.22,-n*.12],[0,0],[-n*.22,-n*.12],[-n*.3,-n*.55]],"#b86aff",l),te(s,[[0,-n*.85],[n*.1,-n*.5],[0,0],[-n*.1,-n*.5]],"#e0b0ff"),Et(s,-n*.12,-n*.55,n*.04,n*.08,"rgba(255,255,255,0.7)");else if(t==="mult"){let h=Math.abs(Math.cos(r*2.2+e*.1));s.save(),s.translate(0,-n*.38),s.scale(.55+.45*h,1),Et(s,0,0,n*.3,n*.3,"#ffc83a",l),Et(s,0,0,n*.22,n*.22,"#ffe27a",l*.6),s.restore(),s.fillStyle="#7a4a00",s.font=`900 ${n*.26}px Tajawal, system-ui, sans-serif`,s.textAlign="center",s.textBaseline="middle",h>.5&&s.fillText(o,0,-n*.36)}else if(t==="potion"){Tt(s,-n*.07,-n*.78,n*.14,n*.18,n*.03,"#d8d8e8",l),Tt(s,-n*.09,-n*.84,n*.18,n*.08,n*.03,"#a8683a",l),Et(s,0,-n*.33,n*.28,n*.3,"#e8506a",l),Et(s,0,-n*.3,n*.2,n*.2,"#ff98a8"),Et(s,-n*.08,-n*.4,n*.04,n*.06,"rgba(255,255,255,0.8)");for(let h=0;h<3;h++)Et(s,Math.sin(r*3+h)*n*.08,-n*(.25+(r*.6+h*.33)%1*.3),n*.025,n*.025,"rgba(255,255,255,0.8)")}else t==="key"?(Et(s,0,-n*.62,n*.18,n*.18,"#ffd23a",l),Et(s,0,-n*.62,n*.07,n*.07,"#7a5a2a"),Tt(s,-n*.04,-n*.46,n*.08,n*.42,n*.02,"#ffd23a",l),Tt(s,n*.04,-n*.2,n*.14,n*.06,n*.02,"#ffd23a",l),Tt(s,n*.04,-n*.1,n*.1,n*.06,n*.02,"#ffd23a",l)):t==="chest"&&(Tt(s,-n*.34,-n*.34,n*.68,n*.34,n*.05,"#a8683a",l),a?(Tt(s,-n*.34,-n*.74,n*.68,n*.22,n*.05,"#c88848",l),Et(s,0,-n*.42,n*.26,n*.12,"#ffd23a")):Tt(s,-n*.34,-n*.55,n*.68,n*.25,n*.1,"#c88848",l),Tt(s,-n*.04,-n*.4,n*.08,n*.14,n*.02,"#ffd23a",l),s.strokeStyle="#ffd23a",s.lineWidth=n*.03,s.beginPath(),s.moveTo(-n*.2,-n*.34),s.lineTo(-n*.2,0),s.moveTo(n*.2,-n*.34),s.lineTo(n*.2,0),s.stroke());s.restore()}function Hi(s,t,e,i,n,r,a=!0){let o=r==="green"?"#2fa84a":r==="red"?"#d83a3a":r==="gold"?"#e8a020":r==="purple"?"#6a3ac8":"#3a78d8";s.font=`900 ${n*.3}px Tajawal, system-ui, sans-serif`;let c=s.measureText(t).width+n*(a?.62:.4),h=n*.38;Tt(s,e-c/2,i-h/2,c,h,h/2,o,Math.max(1.5,n*.03)),s.fillStyle="rgba(255,255,255,0.28)",s.beginPath(),s.ellipse(e,i-h*.22,c*.42,h*.16,0,0,kn),s.fill(),s.fillStyle="#fff",s.textAlign="center",s.textBaseline="middle",s.lineWidth=n*.05,s.strokeStyle="rgba(0,0,0,0.45)";let f=e+(a?n*.13:0);s.strokeText(t,f,i+n*.02),s.fillText(t,f,i+n*.02),a&&(s.save(),s.translate(e-c/2+n*.22,i),s.rotate(.7),Tt(s,-n*.025,-n*.13,n*.05,n*.2,n*.015,"#f4f8ff"),Tt(s,-n*.07,n*.05,n*.14,n*.035,n*.01,"#ffd23a"),s.restore())}function Nc(s,t,e,i,n){s.save(),s.translate(t,e);for(let r=0;r<8;r++){let a=r/8*kn+n*2,o=i*(.1+.55*n);s.fillStyle=r%2?`rgba(255,224,90,${1-n})`:`rgba(255,255,255,${1-n})`,s.beginPath(),s.arc(Math.cos(a)*o,Math.sin(a)*o,i*.07*(1-n*.5),0,kn),s.fill()}s.restore()}function Fc(s,t,e,i,n,r=-1){for(let a=0;a<8;a++){let o=(a+n*3)/9;Et(s,t+r*i*o*1.6,e+Math.sin(a*2+n*6)*i*.05,i*(.12+o*.2),i*(.1+o*.14),`rgba(255,${180-a*14},40,${.85-o*.4})`)}}function Bc(s,t,e={}){let i=s.prototype.play,n=s.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,l]of Object.entries(t))try{let c=atob(l.split(",")[1]),h=new Uint8Array(c.length);for(let u=0;u<c.length;u++)h[u]=c.charCodeAt(u);let f=a.ctx.decodeAudioData(h.buffer,u=>{a._smp[o]=u},()=>{});f&&f.catch&&f.catch(()=>{})}catch{}}}n&&(s.prototype.unlock=function(...a){let o=n.apply(this,a);return r(this),o}),s.prototype.play=function(a,o){let l=this.ctx;if(l&&l.state==="running"&&!this.muted&&this.on!==!1){r(this);let c=this._smp&&this._smp[a];if(c){let h=l.createBufferSource(),f=l.createGain();h.buffer=c,f.gain.value=e[a]||.8,h.connect(f),f.connect(this.sfx||this.master||l.destination),h.start(l.currentTime+.005);return}}return i.call(this,a,o)}}function Oc(s,{gain:t=.5,file:e="music.mp3"}={}){let i=s.prototype.unlock,n=s.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let l=a.ctx;fetch(o).then(c=>c.ok?c.arrayBuffer():Promise.reject()).then(c=>l.decodeAudioData(c)).then(c=>{if(a.ctx!==l)return;let h=l.createBufferSource(),f=l.createGain();h.buffer=c,h.loop=!0,f.gain.value=t,h.connect(f),f.connect(a.master||l.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),n&&n.call(a,null)}).catch(()=>{a._song=null})}s.prototype.unlock=function(...a){let o=i?i.apply(this,a):void 0;return r(this),o},n&&(s.prototype.setTune=function(a){if(!this._song)return n.call(this,a)})}var zc={sword:"data:audio/mpeg;base64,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",power:"data:audio/mpeg;base64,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",crystal:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABQAABG4ABgYGBgkJCQkJDAwMDAwPDw8PDxJSUlJSVVVVVVVYWFhYWFtbW1tbXl5eXl5hoaGhoaSkpKSkp6enp6eqqqqqqq2tra2tsPDw8PDz8/Pz8/b29vb2+fn5+fn8/Pz8/P//////wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkArgAAAAAAAARuPuICXgAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAKESFolBEAAaCm8b8eUAAIkkmxgAsYxsAAAAAHznPznP+Rv/oQhCHf/+QhDnOc5//QhznPkIR+pznOQhCN/IQhCEOc56EIIAwMWcDAwMDFghJ0LB9/icHDkHz8uD4P4nqGp5qqqKp3VVlabSIKBQAE/eulLSkFi1Bi13Dft7WziouPYqiAoAbqNR5xMpyjHErGu5xBkc5DEI+yI5DlGWPdlC+yoxpLubWjVbZ2Z6+o6Lb5kRUK9dbV4o+q2fxdFW9ufupFvOUw4ol55oiJaxlBEhj/+zjEBQAMLS2B/JQAAX+cbzz1nhB6KLB9UmCjepNs7cUJC94woOamCUua2Dgd77QIV3/ug5R1/ECQGunxfqp8xcNpjre5rmI0vf5/6J5+Vv1/7fGrE/F3wXx83y5SK4Vk4I7FM/ajPAcYLE0XTPj/m3FgJAAAJ2LKw2xWuWGXDPDZM9TyFyU0d6JKC5qnMCpRDhwuW0oqaUJJ8s5/6DP9R6AkfNQ449JxLaz781EUzceHBerPKBpgM7gUdtT2E3CJiCQzTs9rcJAYVcWqVmZ3hoh80UEkETz/+zjEBYAL0St/5Lzu0YYubnzyntmEpp5NdGG0LRhgJtzGVWhxeko2Pl85ET4khLjh+4R/BA0rClicQTF6ERhX+OmL/HXEwu7uyHGaIin9r/2JL6/60hzo/zTP9zWqXMXSqwmLfqfEQduJuZqu6vCGG8B/OVJWqHt3SFbbNNX1bULinTR3nY/YPw1iCvbfNBdd0a88KBb8Y4sO/h1P0AZAkXsKylXLlX7Kz9jwRVjdmv+a44Erv/Gv7L5pb653lJv/0YitFQiBpem6Z2d4hndqgEUmEmLF0FL/+zjEBwALzXt15j1SUZAuLPyWlnHwsldDPUkVWdKZbYVRXeeFz2vMElNanq1h+GtRgj8oNf3Y3+Tf0IZ7PmIqJVPP+YxzPscA8NVVJj796qMlcibs8m9e3/9WZKt//R3zzUaWbXE3c4z1L6EIB0HcLKmypCqbSmvu+tTN0l2cwc7omQPA63U4FMaKJzdYnNvMi+l+YjwTb8YZQxal6SCLvW9aTMttFR92bJgTEsdV1Jf+FCCK35W//OnVqCT1RHf/7EKugwl8j+ZVeJmLiqtsyGG4KsO0k1j/+zjEBwAMcXFl5DVSQYOhrDxnqhDS2IWkR7GuQcrOHQG3Y6JMaNmwJcgx/8jHE9CxAf+UC9f+DS7E9LIPkLm1LIq27HnHu1bgNHqZp/d54UQjkrvzjTSAx+zZt7vsvVtyirt+l7M2WppSholkqpqY1AgZYPwla2250RAojbLesV9ZglfbMmJEDPq9S0TcB7PoDJKc+pQ8qd+4Wv1PASMEgu+YPiC5hCm7HpLLuqtuRgVarrztNFKAeR29SAipiAov6I9mheaEbxLfTapoybueyb8IqrgxlUz/+zjEBgAMIQtj5L1SQYQu6/xnqhCIELJEhRXkrRLOQQVlX1UCMh9Wk/G01b1sLVnrq2hULbt0HRkW/NBQvXMCE072ZjVac9Gd0RzFzesJxHbb26ziohCFjfKgiFCtp5fw6sfrX1pKuCXvZ6lpq8p/AMq8FzfBDqXNF9jlYRshqzPt4cuveyZmrjDcCjpGV9eQCcu6OJwvb84RafuBGYLz3zSiFlPNelT3nMRHp+oi2dtfatEiuPSiJ0yhdK2dP+n9v91b3qYbz3J3akh3moyoaMDJPB316W//+zjEBoAMKXlZ5jT2iXcuqzyXqgje4fPc3tHzraUgnZpcPu+u1687wMP1L+xUUL8rIQ7kP1iw9WVg2JQHOf1GojFD0RznKDpebZJb88ARTS2n/46b/TT/9dU+h1vppSa7M+xdy5RumydaJmLfLyqgK68CKSpyS3ejbEC2VAUrPgpJaW0g/Hser5acYFFAJGRc/jVPF8QK/xB0+gGzzveVmdaLZHZSi/lAJy0l/m7qx41NP69zlvS//X9FT+q/OGZj9Tji4xuWNWdmeIhpEWiUJ7uNLoPA6oP/+zjECIAMeP1n4zURcY6sqnRnqiKqTiR6Rdn0xcAkTzoIhjQTukFaQXNjyVxpHKXmVRIo6BbjZvsJsv9EQJzpr4dmr1qVHPvNKLMb9fIAURyImZ/6j/2g/wtVrVXqdKurxc6YUQFFpKclkssZEKTFfJ3HQJHgqe+u/p1G7zY+92bloOEdcbOFyEMcpTBrrUJIlNfXxdcoASWbX//wOF/yEAbFVfYnIjzlL5CcepYyREKt+FYm9//qhf/a+vX9/7puzNv8wqPCXasFA7UUY2iIeo9AusovBTz/+zjEBgAMFV9P4T1QiX+saTw2qliglCi2UZiH3xsx0hNiTCYNbN6VDSdR2CM9iAIl2dSwDTJ+B4y3wJixE3RDamG1Wac/qQ6ZxoJjQfnJLHkt8lNm2dG+jNtR7pT9fpW366OVkd+hU8TYGiKyNDLaBJJBNwZ6Lm18y6LgpiIGAldAfnqTMgCRPqL28Qgyjp9c8x4Haj+4Xxb+eAJJZVuUOORaoqKc1aKjrrQBU2ZT23+rM3oejUqyPb81/osw3ZnmPSp5EL2MavmFDku+3tpDdbF4IZQQqDj/+zjEBwALfWlFobT0wW0s6Pw2nphhxqkf5csquFppWWYgFwtRGcusaOHQFwySXLSongDcg3rIgTurrlYBqPIJep1PVVJf0+cHl5v0rznoejP1ZWXZ5zmnfs307/p2nspbT9QCaqru7xuB9qBPMsGKJsuBypT5yJoopBC5fA1oJmjqTMh5ACiTEFJjxOF4DiZ/qH5vVMQbLK841mR7PKDpI5tmW1MoAIOOdRedvvR2amyt0fUd//9G/onoVPLmqgWo7N4uBd6AeEJHiNBiWZmBmLlIKqRCYGv/+zjEDIIKbWdDoLT0wUkf57RYFphKxPKAdQqrj1RY4okgEmYfsOX9nBXjiH9PuOXN719pIIxh2am56UayK1nWdVktzVSzV/+lTf+1EPGhtlzfAc0AJiWgZzlitimqQe7g6zKNLdRsAblqX6yGGAdGQcZ8pnibFCFAvgWCK/mREmfqnQt5Rb6vVvcy9P+YMQzNXr2u10DppAsRdqa7NeWc/1UAAKDCtARqFpRde/OZZ2mNWrfr2U2O487y5K4Li2Wq1XGJLqO436tc7/417CG1jM0A3CSPrQ3/+zjEGwAKWNcxIuI0gUYapihXyohJWu/Wmm2rrUu1ZdMAZcyofcWKXYrWpaG/o7dQdAQC0UCNgAUeKGYYD5Crb6M84oeNZk7o/BhOG6+ZtVbm6QyLFgnOYCewA0J9T+gSza1y6RUA7SuZm7a1auzXTpVMn67lM1BK1LVpS6dTTuQJ5JUwkAMFpOWTgtdtd3N3v135tc3tf5eOzluW8s5urBctpNXM35oH6NLY1a7n/7pKfXctXa2pKB7fWzsf5U/KU2M2bgo1X+eJUqxN05r/01f3dYISJbz/+zjEKgCKBNUoRGB0wSSbZaQnwogIdQtlEPd7I/10WoIyl/MEQgxtY1d66YVHel5I5gO4CAbr+xbQ7UiGhUMULLpVtvra+vs61UK2nEr5JXf/2aNtsUuocnqVCAjKwLl7gOHNU/Z83s9leg/5WF9WOEFglzFc6HWfYzYkWd/lT67lhWMkv5/v8q8s1rPHtPWgIBLppfYEhR7TCHGRY4paqD5HShNwqi369m5f/WgIBpLAa/B4cqVE5Mp5c396RkEnNLWMlmhAmKSiRMSXAfD7Io+j9aBiEwH/+zjEPoIKTJcgJZsJQP8SJVxgtPAoahkaLsggeNyPMKPXbd7v+mn7v/aqIEAAIoPBB1IAns5S9Rjb6j5HVI2CutS1C9Q+lvBhPqo2zxrhSkeOQDTUGQUuZmxE1oobOPgLXSeOG6KqdHVXOIHDxK2TYeR3V+n8h/3BGJ5YHTVEw63Rqvq5Z27iDL23ExjS0JKB7sc9fVyx1lhU7SQbAgjJez/fcuUtjHHLPHtJiXetUFHre0GK5nFCvmyBiaHvaAlWAJCpvOldvy1HfdUECggYaP0BWHF8EXz/+zjEVoNJrLEgRD5UQUwXo8S8DpiqiavkXkCVOaY8+oZBkIj0vW/o61mPu11SGa5R861buCpz97q43eh03+p6eIA2JSLB0k045THJIyOplyLK/2/o/p4CYIrDSfBxqtURUE9dzqmumkf1dFBNEKM1UZoLmqZqvXZELcpmfqelzMmmAbzGU6h7EARaUOC1VXbvokos9avsvXyX/SoAqRhACA6oDsaOqZn9d11evQ87AAGsjaRz9jtgn2X8d6PYy1idKAJKWzWfkbUSWmbotV+zd/0/r6f31Cz/+zjEZ4EJ4J8exg3pQQ2S5AjBtOCVgUiwIC2zi+WbTdWNXqtxqfO1Q8UC5+cyNhd6UcEKks9wzovHgFiQVLcEsaSOzylCFG2eU/prY9yryVeXK0dtyrZ3dTf66iJQvADOo7D/NENuiyzy5K3kHz/GubX70ZyKRpP7Xq8uMFLqG8wiZV+xcTAHCUozZss0hKNTThL6H8+y+dIax2Nfcqwmi3psmFU0Rf/6wVpKgyWKwVUSRXPw7c9aoVt8/SjY4206mIgoTu7x61UY/+Y1uV3dkQpVvRrmT5v/+zjEf4IHXKEo4o2WYR2TI4iBmsjsV/Nh4jefc5VMjZ7aLGaEosPzvlM451OpjwSiE4BbPAxYuuxTPCbRs66oP/JwZF0kjwyKSkVBUiWfAJVBGxbq0LZZYqtvUhbt7SHkICKVbrmI2fQkAltAN1GSPh9RLo+heYzEWtUFumlbJaoLEY1Knd5rarZl5yoSrmY7kZKIOjjTHz5LxagTUiMPJaWeAX5NBrocLkAkpQcYTFDtqEGTD2PNbKoAEYVp3+4YEADVHM/E6wa7hDEmrnuLPBL7+4v/F9L/+zjEn4EJqNMWBiB2QSMV45izDsiXUbNIukK+NdwMguCNFlG8qy2xKa1+1s7GLgXB7avlOVUU19/X8aEhDMwOicEIewj1Q5IlxkZv////3DV/Hj4nYIiRTzWmDlbFs/nM5f//////4ER+/jw2fb/68JXTvsrydeO08omJh////////9NTwIlPu+/e8f/zNaeWmG2GLULcUhCE/k/6tobzGNEQBAEWEQ6HWQ3//0MZpjGlDodMpSt/R6lDrqUpZg8HioYxpREOmUpf/yleUpZg8HioYxnUpTT/+zjEtgMHWE0eY5ikwUAVIwaWgAClLmMXMZ1EQ6aKb8XEV4V8KkxBTUUzLjEwMKqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqr/+zjE0gAUEZM7OPeACUQo4oOCUAGqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqqo=",chest:"data:audio/mpeg;base64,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rt5uC9r/n/5g1x////////2OelPnedXw8l3/91xa2a1tZ9dVgAABIAmFwsqGiwcBoOlTsFXFjxYGoKrBXlgaeJVhrUDT4iU8rsXBoYDTxKdEp3/wVWGv+RKhsSnflj0OrBV4lcIjwiDqwVVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE44ASMVkONPYAGnKyZace8ABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjErYPI0AD5nAEAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",roar:"data:audio/mpeg;base64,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DmHVnrM5QINcev//rnWPne//iJr5zf/965O2yrKhy/Do8dPzvxmKfMUSgIVAKAESwFQqRasiJkWxQoY0BASDAQqgJquzHVOqqrGFEGAjwKhoShoRHm/WCpYOA0HSoKlQVUDUGh4K///iWGuoGoKlQViJ4if1nVHhE9VMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE44GLZNMQJ6SniXMoIpaeMANVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE6QAUJXUaGZeACTyMGQeSMABVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",win:"data:audio/mpeg;base64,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zepxMT9PAyEMYkULmzNrRvthpYlGGaDlcoLS40e3VbxQ/kfGk3f0+oH/Rbcs5mWxd3fmlD27eclTBhjBM2JOhLFCR92nqxgMaUfMWjziiMh66a753naPjirIWTp5t8xs3+Yqn3kjm2Sap5ReFtqE/iNCyfd4rNfBht7VR7OYwTy0+HOWjduops0PVJjMQgQzUt+u3SlZxWhvY/xbjyv+mLijydIcxJieB3ax/4rjvCHy2vwBzwtvtLLg1VH/+zjE7IMLWTEYR5hrCaElIUDzFbFjBIOcB83uHbhZUjacM/17lUurnHK7C9qZbct9CI54NxaEmgkImSC/UAi/eFZ1+yfPsyBtHo9Qa5cr9qF/fRsvfR/q2XR8/J3o2he9Sadf1s7VV3QlQbKhVv3R5Us/mma3RlcehF/4+LbV1QABEAQCAyJGAIuULY2sZwxZEtisDyReiZb001JPtKvUXj/GhAEQjzztcsE8DJm+jOLmlMTpyOQmOYTHx++y/BeyQDjA6P+6xOuP0Z9TDeGXXi65K+AwgJb/+zjE7IOLkVsQR4xNSZivYUT0nbh3R5XH6H0x952uXXT/2/HEYNwOK1/WharsbLk/p/+rVTtvfrn3jn6nuv2q5My59E8PPuPT2qYUzT8zKGfdG8Yv3op2GrczLdn7PU1O2dvn66CAAAbuLoWi5n/CSJrDn2/yh0ul7s/4HLBcKTJhjmi5TQ2SP8POIeGBA4ZASGlQi3g3NDjhlBSwcgFhZkdNTE4n+XyVFaD6IuXCKk0tFSn/+mLNHOE6DICvkCGkQRWiUjI+TJixe/8dAr5KD0OYQMql8yL/+zjE7IIOtYEEDCRziR4uIx6YIACyBaJEycumKCSqK2Mkv/5Nnx3EQLJOpm5XJwyKhPp9zEUUSiiiVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVUxBTUUzLjEwMFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjE7wAVIZkQ+YYAAl4r4kcxIAFVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEngPAAAGkHAAAIAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU="};var sm="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",ve=null,xr=!1;function qc(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Uo(){qc(),xr=!0;try{if(ve||(ve=document.createElement("audio"),ve.src=sm,ve.loop=!0,ve.preload="auto",ve.setAttribute("playsinline",""),ve.setAttribute("webkit-playsinline",""),ve.setAttribute("x-webkit-airplay","deny"),ve.volume=.01,ve.addEventListener("pause",()=>{xr&&!document.hidden&&setTimeout(()=>xr&&ve.paused&&ve.play().catch(()=>{}),300)})),ve.paused){let s=ve.play();s&&s.catch&&s.catch(()=>{})}}catch{}}function kc(){xr=!1;try{ve&&!ve.paused&&ve.pause()}catch{}}function Gc(s,t){qc();try{s.addEventListener("statechange",()=>{s.state==="interrupted"&&!t()&&!document.hidden&&s.resume().catch(()=>{})})}catch{}}var Le=s=>440*Math.pow(2,(s-69)/12),rm=[[48,[60,64,67]],[45,[57,60,64]],[41,[57,60,65]],[43,[59,62,67]],[48,[60,64,67]],[45,[57,60,64]],[41,[60,65,69]],[43,[59,62,67]]],am=[[0,0,72],[0,3,76],[0,6,79],[1,0,81],[1,4,79],[1,6,76],[2,0,77],[2,3,81],[2,6,84],[3,0,83],[3,4,79],[3,6,74],[4,0,76],[4,3,79],[4,6,84],[5,0,81],[5,4,84],[5,6,88],[6,0,86],[6,3,84],[6,6,81],[7,0,79],[7,4,76],[7,6,72]],Wi=class{constructor(){this.ctx=null,this.muted=!1,this.mode="off",this.plucks=new Map}unlock(){if(Uo(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;Gc(this.ctx,()=>!!(this.held||this._held)),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let i=e.createDynamicsCompressor();i.threshold.value=-14,i.ratio.value=6,this.master.connect(i).connect(e.destination),this.music=e.createGain(),this.music.gain.value=.4,this.music.connect(this.master),this.sfx=e.createGain(),this.sfx.gain.value=.8,this.sfx.connect(this.master);let n=e.createDelay(.8);n.delayTime.value=.36;let r=e.createGain();r.gain.value=.22;let a=e.createGain();a.gain.value=.18,this.music.connect(n),n.connect(r).connect(n),n.connect(a).connect(this.master);let o=e.createBuffer(1,e.sampleRate*1.5,e.sampleRate),l=o.getChannelData(0);for(let c=0;c<l.length;c++)l[c]=Math.random()*2-1;this.noiseBuf=o,this._timer=setInterval(()=>this._schedule(),30),this.mode!=="off"&&this.setMode(this.mode,!0)}this.ctx.state!=="running"&&!this.held&&(this._silentTick(),this._mediaKick(),this.ctx.resume())}get on(){return!!this.ctx&&this.ctx.state==="running"}_silentTick(){try{let t=this.ctx,e=t.createBufferSource();e.buffer=t.createBuffer(1,1,t.sampleRate),e.connect(t.destination),e.start(0)}catch{}}_mediaKick(){if(!this._kicked)try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01;let e=t.play();e&&e.then&&e.then(()=>{this._kicked=!0}).catch(()=>{})}catch{}}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){kc(),this.held=!0,this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){Uo(),this.held=!1,this.ctx&&this.ctx.state!=="running"&&this.ctx.resume()}setMode(t,e){this.mode===t&&!e||(this.mode=t,this.ctx&&(this.tempo=t==="play"?112:100,this.step=0,this.nextTime=this.ctx.currentTime+.12))}dispose(){clearInterval(this._timer),this.ctx&&this.ctx.close(),this.ctx=null}_tone(t,e,i,n,r,a=this.sfx,o=.005){let l=this.ctx,c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,i);let h=l.createGain();return h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(r,i+o),h.gain.exponentialRampToValueAtTime(1e-4,i+n),c.connect(h).connect(a),c.start(i),c.stop(i+n+.05),c}_noise(t,e,i,n,r,a=1,o=this.sfx,l){let c=this.ctx,h=c.createBufferSource();h.buffer=this.noiseBuf;let f=c.createBiquadFilter();f.type=n,f.frequency.setValueAtTime(r,t),l&&f.frequency.exponentialRampToValueAtTime(l,t+e),f.Q.value=a;let u=c.createGain();u.gain.setValueAtTime(1e-4,t),u.gain.exponentialRampToValueAtTime(i,t+Math.min(.02,e/4)),u.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(f).connect(u).connect(o),h.start(t,Math.random()*.5),h.stop(t+e+.05)}_slide(t,e,i,n,r,a,o=this.sfx){let l=this.ctx,c=l.createOscillator();c.type=t,c.frequency.setValueAtTime(e,n),c.frequency.exponentialRampToValueAtTime(i,n+r);let h=l.createGain();h.gain.setValueAtTime(1e-4,n),h.gain.exponentialRampToValueAtTime(a,n+.02),h.gain.exponentialRampToValueAtTime(1e-4,n+r),c.connect(h).connect(o),c.start(n),c.stop(n+r+.05)}mar(t,e,i,n=this.music){let r=Le(t);this._tone("sine",r,e,.35,i,n,.003),this._tone("sine",r*4,e,.05,i*.3,n,.002)}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||this.mode==="off")return;let e=t.currentTime+.2,i=60/this.tempo/2,n=this.mode==="play";for(;this.nextTime<e;){let r=this.nextTime,a=this.step%64,o=Math.floor(a/8),l=a%8,[c,h]=rm[o];(l===0||l===4)&&this._tone("triangle",Le(c-12),r,i*3,.17,this.music,.008),(l===2||l===6)&&h.forEach(f=>this._tone("triangle",Le(f-12),r,.18,.03,this.music,.004)),l===0&&n&&this._noise(r,.05,.03,"lowpass",900,1,this.music),l===4&&n&&this._noise(r,.06,.025,"highpass",5e3,1,this.music);for(let[f,u,p]of am)f===o&&u===l&&(this._tone("sine",Le(p),r,.4,n?.075:.06,this.music,.003),this._tone("sine",Le(p)*4,r,.1,.014,this.music,.002));this.step++,this.nextTime+=i}}play(t,e){if(typeof window!="undefined"&&window.__cheerSfx&&window.__cheerSfx(t),!this.on)return;let i=this.ctx.currentTime+.005;switch(t){case"tap":this._tone("sine",880,i,.06,.05);break;case"no":this._tone("square",220,i,.1,.03);break;case"hit":this._noise(i,.07,.07,"highpass",2500,1),this._slide("triangle",300,900,i,.18,.08),this._tone("sine",Le(84+Math.min(e||0,10)),i+.08,.3,.05);break;case"sword":[84,91].forEach((n,r)=>this._tone("sine",Le(n),i+r*.05,.5,.06)),this._noise(i,.12,.05,"highpass",6500,2);break;case"potion":for(let n=0;n<4;n++)this._slide("sine",400+n*120,900+n*160,i+n*.06,.12,.05);break;case"crystal":[88,91,95,100].forEach((n,r)=>this._tone("sine",Le(n),i+r*.06,.45,.05));break;case"key":[91,96].forEach((n,r)=>this._tone("triangle",Le(n),i+r*.08,.3,.06));break;case"chest":[[72,0],[76,.1],[79,.2],[84,.3]].forEach(([n,r])=>this._tone("triangle",Le(n),i+r,.4,.07)),this._noise(i+.3,.3,.04,"highpass",7e3,1);break;case"lose":this._tone("sine",180,i,.18,.12),this._noise(i,.08,.04,"lowpass",500,1),[[71,.12],[64,.3]].forEach(([n,r])=>this._tone("triangle",Le(n),i+r,.4,.05));break;case"climb":for(let n=0;n<5;n++)this._tone("square",300+n*40,i+n*.11,.05,.02);break;case"power":[76,79,83].forEach((n,r)=>this._tone("sine",Le(n),i+r*.07,.35,.05));break;case"roar":this._slide("sawtooth",130,70,i,.6,.06),this._noise(i,.5,.05,"lowpass",500,1);break;case"fire":this._noise(i,.9,.09,"bandpass",700,.7,this.sfx,2200);break;case"win":[[72,0],[76,.14],[79,.28],[84,.42],[79,.62],[84,.76],[88,.95]].forEach(([n,r])=>{this._tone("triangle",Le(n),i+r,.5,.08),this._tone("sine",Le(n)*2,i+r,.2,.03)});for(let n=0;n<6;n++)this._noise(i+.2+n*.07,.05,.025,"highpass",7500,1);break;default:}}};Bc(Wi,zc);Oc(Wi);function om(s){let t=document.createElement("canvas");t.width=768,t.height=256;let e=t.getContext("2d");e.fillStyle=s.brick,e.fillRect(0,0,768,256);let i=256/7,n=5,r=()=>(n=n*16807%2147483647,n/2147483647);for(let u=0;u<7;u++)for(let p=-(u%2*i*1.4);p<768;p+=i*2.8)e.fillStyle=`rgba(${r()<.5?"255,255,255":"0,0,0"},${.03+r()*.08})`,e.fillRect(p+2,u*i+2,i*2.8-4,i-4);e.strokeStyle=s.brick2,e.lineWidth=3;for(let u=0;u<7;u++){e.beginPath(),e.moveTo(0,u*i),e.lineTo(768,u*i),e.stroke();let p=u%2*i*1.4;for(let m=p;m<768;m+=i*2.8)e.beginPath(),e.moveTo(m,u*i),e.lineTo(m,(u+1)*i),e.stroke()}let a=384,o=108,l=52,c=e.createLinearGradient(0,o-l,0,o+80);c.addColorStop(0,s.sky[0]),c.addColorStop(.6,s.sky[1]),c.addColorStop(1,s.sky[2]),e.fillStyle=c,e.beginPath(),e.moveTo(a-l,o+80),e.lineTo(a-l,o),e.arc(a,o,l,Math.PI,0),e.lineTo(a+l,o+80),e.closePath(),e.fill(),e.lineWidth=9,e.strokeStyle=s.wood,e.stroke(),e.lineWidth=4,e.beginPath(),e.moveTo(a,o-l),e.lineTo(a,o+80),e.moveTo(a-l,o+14),e.lineTo(a+l,o+14),e.stroke();let h=e.createRadialGradient(384,128,60,384,128,420);h.addColorStop(0,"rgba(0,0,0,0)"),h.addColorStop(1,"rgba(0,0,0,.35)"),e.fillStyle=h,e.fillRect(0,0,768,256);let f=new as(t);return f.colorSpace=xe,f.anisotropy=4,f}function lm(s){let t=document.createElement("canvas");t.width=512,t.height=64;let e=t.getContext("2d");e.fillStyle=s.wood,e.fillRect(0,0,512,64),e.strokeStyle="rgba(0,0,0,.3)",e.lineWidth=3;for(let n=0;n<512;n+=64)e.beginPath(),e.moveTo(n,0),e.lineTo(n,64),e.stroke();e.fillStyle="rgba(255,220,170,.18)";for(let n=8;n<64;n+=16)e.fillRect(0,n,512,2);let i=new as(t);return i.colorSpace=xe,i}var Cr=class{constructor(t){this.cv=document.createElement("canvas"),this.cv.style.cssText="position:absolute;inset:0;width:100%;height:100%;pointer-events:none",t.append(this.cv),this.r=new Oi({canvas:this.cv,alpha:!0,antialias:!0}),this.r.setClearColor(0,0),this.r.outputColorSpace=xe,this.r.toneMapping=hs,this.r.toneMappingExposure=1.5,this.scene=new zi,this.cam=new Se(30,1,10,6e3),this.scene.add(new oi(16773344,6965866,1));let e=new In(16771272,1.2);e.position.set(-300,400,700),this.scene.add(e),this.pool=[],this.lights=[],this.themes={},this.theme=null;{let n=new Float32Array(270);this.mSeed=Array.from({length:90},()=>[Math.random(),Math.random(),Math.random()]);let r=new Be;r.setAttribute("position",new Pe(n,3)),this.motes=new or(r,new rs({color:16769696,size:4,transparent:!0,opacity:.7,depthWrite:!1,blending:Xs})),this.motes.frustumCulled=!1,this.scene.add(this.motes)}for(let i=0;i<4;i++){let n=new dr(16756832,0,600,1.6);this.scene.add(n),this.lights.push(n)}}_tex(t,e){return this.themes[t]||(this.themes[t]={wall:om(e),wood:lm(e),T:e}),this.themes[t]}_room(){let t=new ae,e=(n,r)=>{let a=new de(n,r);return t.add(a),a},i={grp:t};return i.back=e(new Fi(1,1),new an({roughness:.9})),i.floor=e(new Ge(1,1,1),new an({roughness:.7})),i.ceil=e(new Ge(1,1,1),new an({roughness:.8})),i.sl=e(new Ge(1,1,1),new an({roughness:.95})),i.sr=e(new Ge(1,1,1),new an({roughness:.95})),this.scene.add(t),i}resize(t,e,i){this.cw=t,this.ch=e,this.r.setPixelRatio(i),this.r.setSize(t,e,!1),this.D=1100,this.cam.aspect=t/e,this.cam.fov=2*Math.atan(e/2/this.D)*180/Math.PI,this.cam.updateProjectionMatrix(),this.cam.position.set(t/2,-e/2,this.D),this.cam.lookAt(t/2,-e/2,0)}clear(){this.motes.visible=!1;for(let t of this.pool)t.grp.visible=!1;for(let t of this.lights)t.intensity=0;this.r.clear()}render(t,e){for(;this.pool.length<t.length;)this.pool.push(this._room());let i=0;for(this.pool.forEach((n,r)=>{let a=t[r];if(!a){n.grp.visible=!1;return}n.grp.visible=!0;let o=this._tex(a.theme,a.T),l=a.h*.9;n.grp.position.set(a.x,-a.top,0),n.back.material.map=o.wall,n.back.material.emissive.set(16777215),n.back.material.emissiveMap=o.wall,n.back.material.emissiveIntensity=.45,n.back.material.needsUpdate=!0,n.back.scale.set(a.w,a.h,1),n.back.position.set(a.w/2,-a.h/2,-l),n.floor.material.map=o.wood,n.floor.material.emissive.set(4465152),n.floor.material.needsUpdate=!0,n.floor.scale.set(a.w,a.h*.1,l),n.floor.position.set(a.w/2,-a.h*.95,-l/2),n.ceil.material.color.set(o.T.wood),n.ceil.scale.set(a.w,a.h*.05,l),n.ceil.position.set(a.w/2,-a.h*.025,-l/2);for(let[c,h]of[[n.sl,-a.h*.03],[n.sr,a.w+a.h*.03]])c.material.color.set(o.T.brick2),c.scale.set(a.h*.06,a.h,l),c.position.set(h,-a.h/2,-l/2);if(i<this.lights.length&&a.hero){let c=this.lights[i++];c.color.set(o.T.glow),c.intensity=2.4+Math.sin(e*9)*.2,c.distance=a.w*1.2,c.position.set(a.x+a.w*.5,-a.top-a.h*.45,a.h*.5)}});i<this.lights.length;i++)this.lights[i].intensity=0;{let n=t.find(a=>a.hero)||t[0],r=this.motes.geometry.attributes.position.array;if(this.motes.visible=!!n,n)for(let a=0;a<this.mSeed.length;a++){let o=this.mSeed[a];r[a*3]=n.x+(o[0]+Math.sin(e*.3+a)*.03+1)%1*n.w,r[a*3+1]=-n.top-((o[1]+e*(.02+o[2]*.04))%1*.85+.05)*n.h,r[a*3+2]=-o[2]*n.h*.8}this.motes.geometry.attributes.position.needsUpdate=!0}this.r.render(this.scene,this.cam)}};var Do={title:["\u0628\u0631\u062C \u0627\u0644\u0623\u0628\u0637\u0627\u0644","Hero Tower"],play:["\u064A\u0644\u0627 \u0646\u0644\u0639\u0628","Play"],chapter:["\u0627\u0644\u0641\u0635\u0644","Chapter"],chapters:["\u0627\u0644\u0641\u0635\u0648\u0644","Chapters"],floor:["\u0627\u0644\u062F\u0648\u0631","Floor"],roof:["\u0627\u0644\u0633\u0637\u062D","Roof"],tapGreen:["\u062F\u0648\u0633 \u0639\u0644\u0649 \u0627\u0644\u0639\u062F\u0648 \u0627\u0644\u0623\u062E\u0636\u0631","Tap a green foe"],tapGreen2:["\u0627\u0644\u0639\u062F\u0648 \u0627\u0644\u0623\u062E\u0636\u0631 \u0623\u0636\u0639\u0641 \u0645\u0646\u0643\u060C \u0647\u062A\u0627\u062E\u062F \u0642\u0648\u062A\u0647!","A green foe is weaker: you take its power!"],redHint:["\u0627\u0644\u0623\u062D\u0645\u0631 \u0623\u0642\u0648\u0649 \u0645\u0646\u0643. \u062E\u062F \u0627\u0644\u0642\u0648\u0629 \u0627\u0644\u0623\u0648\u0644!","Red is stronger. Get stronger first!"],crystalHint:["\u0627\u0644\u0639\u0645\u0644\u0629 \u0627\u0644\u062F\u0647\u0628 \u0628\u062A\u0636\u0627\u0639\u0641 \u0642\u0648\u062A\u0643: \u062E\u062F\u0647\u0627 \u0641\u064A \u0627\u0644\u0622\u062E\u0631!","The gold coin multiplies you: take it late!"],goalTroll:["\u0648\u0635\u0651\u0644 \u0644\u0644\u063A\u0648\u0644 \u0627\u0644\u062D\u062C\u0631\u064A","Reach the Stone Troll"],goalSorc:["\u0648\u0635\u0651\u0644 \u0644\u0644\u0633\u0627\u062D\u0631 \u0627\u0644\u0634\u0631\u064A\u0631","Reach the Dark Sorcerer"],goalDragon:["\u0648\u0635\u0651\u0644 \u0644\u0644\u062A\u0646\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062D","Reach the Roof Dragon"],goalBoss:["\u0627\u0647\u0632\u0645 \u0627\u0644\u0632\u0639\u064A\u0645","Beat the boss"],bossTag:["\u0632\u0639\u064A\u0645!","Boss!"],defeatWeaker:["\u0627\u0647\u0632\u0645 \u0627\u0644\u0623\u0639\u062F\u0627\u0621 \u0627\u0644\u0623\u0636\u0639\u0641","Defeat weaker foes"],absorb:["\u062E\u062F \u0642\u0648\u062A\u0647\u0645","Absorb their power"],stageClear:["\u0627\u0644\u0645\u0631\u062D\u0644\u0629 \u062E\u0644\u0635\u062A!","Stage clear!"],victory:["\u0627\u0646\u062A\u0635\u0627\u0631!","Victory!"],needKey:["\u0645\u062D\u062A\u0627\u062C \u0627\u0644\u0645\u0641\u062A\u0627\u062D \u0627\u0644\u0623\u0648\u0644","You need the key first"],climb:["\u0627\u0637\u0644\u0639 \u0627\u0644\u0633\u0644\u0645!","Climb the ladder!"],levelUp:["\u0632\u0627\u062F\u062A \u0642\u0648\u062A\u0643!","Power up!"],trollName:["\u0627\u0644\u063A\u0648\u0644 \u0627\u0644\u062D\u062C\u0631\u064A","The Stone Troll"],sorcName:["\u0627\u0644\u0633\u0627\u062D\u0631 \u0627\u0644\u0634\u0631\u064A\u0631","The Dark Sorcerer"],dragonName:["\u0627\u0644\u062A\u0646\u064A\u0646 \u0639\u0644\u0649 \u0627\u0644\u0633\u0637\u062D","The Roof Dragon"],almost:["\u0642\u0631\u0628\u062A \u0623\u0648\u064A!","Almost there!"],almostText:["\u0627\u0644\u0639\u062F\u0648 \u062F\u0647 \u0643\u0627\u0646 \u0623\u0642\u0648\u0649 \u0645\u0646\u0643. \u062E\u062F \u0627\u0644\u0623\u0636\u0639\u0641 \u0627\u0644\u0623\u0648\u0644!","That foe was stronger than you. Take the weaker ones first!"],power:["\u0627\u0644\u0642\u0648\u0629","Power"],floors:["\u0627\u0644\u0623\u062F\u0648\u0627\u0631","Floors"],tryAgain:["\u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A","Try again"],startOver:["\u0627\u0628\u062F\u0623 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644","Start the chapter again"],tooWeak:["\u0642\u0648\u062A\u0643 \u0642\u0644\u064A\u0644\u0629 \u0639\u0644\u0649 \u0627\u0644\u062F\u0648\u0631 \u062F\u0647. \u0627\u0628\u062F\u0623 \u0627\u0644\u0641\u0635\u0644 \u0645\u0646 \u0627\u0644\u0623\u0648\u0644 \u0648\u062E\u062F \u0627\u0644\u0643\u0646\u0648\u0632!","Not strong enough for this floor. Start again and grab the treasures!"],complete:["\u0627\u0644\u0641\u0635\u0644 \u062E\u0644\u0635!","Chapter complete!"],replay:["\u0627\u0644\u0639\u0628 \u062A\u0627\u0646\u064A","Replay"],next:["\u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u062C\u0627\u064A","Next chapter"],reward:["\u0627\u0644\u0646\u062C\u0648\u0645","Stars"],allDone:["\u062E\u0644\u0635\u062A \u0643\u0644 \u0627\u0644\u0641\u0635\u0648\u0644!","All chapters done!"],back:["\u0631\u062C\u0648\u0639","Back"],exit:["\u062E\u0631\u0648\u062C","Exit"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"],sound:[" \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A"," Tap here for sound"],castle:["\u0627\u0644\u0642\u0644\u0639\u0629","The Castle"],ice:["\u0628\u0631\u062C \u0627\u0644\u062C\u0644\u064A\u062F","The Ice Tower"],fire:["\u0628\u0631\u062C \u0627\u0644\u0646\u0627\u0631","The Fire Tower"],locked:["\u0627\u0643\u0633\u0628 \u0627\u0644\u0641\u0635\u0644 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647","Win the chapter before"]},yr="ar",Hc=!1,Wc=s=>{yr=s==="en"?"en":"ar"},Xc=s=>{Hc=!!s},No=()=>yr,Mt=s=>{let t=`${s}_${Hc?"f":"m"}`,e=Do[t]?t:s;return Do[e]?Do[e][yr==="en"?1:0]:s},ci=s=>yr==="en"?String(s):String(s).replace(/[0-9]/g,t=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[t]);var cm=`
.ht-root{position:absolute;inset:0;overflow:hidden;font-family:Tajawal,system-ui,sans-serif;color:#2b1b3d;user-select:none;-webkit-user-select:none;touch-action:manipulation;-webkit-tap-highlight-color:transparent;background:#3a2a78}
.ht-root canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.ht-layer{position:absolute;inset:0;pointer-events:none}
.ht-layer button,.ht-layer .ht-card{pointer-events:auto}
.ht-top{position:absolute;top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3);right:calc(var(--u)*3);display:flex;gap:calc(var(--u)*1.6);direction:ltr;align-items:center;justify-content:center}
.ht-pill{background:linear-gradient(180deg,#7a4ad8,#5a2ab8);border:calc(var(--u)*.5) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*4.2);padding:calc(var(--u)*1) calc(var(--u)*3);display:flex;align-items:center;gap:calc(var(--u)*1.4);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(20,10,50,.4)}
.ht-sep{display:block;width:calc(var(--u)*.5);align-self:stretch;margin:calc(var(--u)*.4) calc(var(--u)*.6);background:rgba(255,255,255,.35);border-radius:9px}
.ht-pill small{font-size:calc(var(--u)*3);opacity:.9}
.ht-pill .bar{display:block;width:calc(var(--u)*14);height:calc(var(--u)*1.6);border-radius:99px;background:rgba(0,0,0,.35);overflow:hidden}
.ht-pill .bar b{display:block;height:100%;background:#7af05a;border-radius:99px;transition:width .3s}
.ht-round{position:absolute;width:calc(var(--u)*11);height:calc(var(--u)*11);border-radius:50%;font-size:calc(var(--u)*5.2);display:flex;align-items:center;justify-content:center;cursor:pointer;padding:0;font-family:inherit;background:linear-gradient(180deg,#8a5af0,#5a2ab8);border:calc(var(--u)*.5) solid #fff;color:#fff;box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(20,10,50,.4)}
.ht-round:active{transform:scale(.94)}
.ht-banner{position:absolute;left:50%;transform:translateX(-50%);background:linear-gradient(180deg,#ffd23a,#f0a020);border:calc(var(--u)*.5) solid #fff;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.2) calc(var(--u)*4);font-weight:900;font-size:calc(var(--u)*4.4);color:#5a2a00;white-space:nowrap;box-shadow:0 calc(var(--u)*.7) calc(var(--u)*1.6) rgba(20,10,50,.4);opacity:0;transition:opacity .35s;pointer-events:none}
.ht-banner.show{opacity:1}
.ht-goal{position:absolute;left:50%;bottom:max(calc(var(--u)*2),env(safe-area-inset-bottom));transform:translateX(-50%);background:linear-gradient(180deg,#7a4ad8,#5a2ab8);border:calc(var(--u)*.45) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.4);padding:calc(var(--u)*.8) calc(var(--u)*3.6);white-space:nowrap;pointer-events:none;max-width:92%;overflow:hidden;text-overflow:ellipsis;box-shadow:0 calc(var(--u)*.5) calc(var(--u)*1.2) rgba(20,10,50,.4)}
.ht-banner small{display:block;font-size:calc(var(--u)*2.8);opacity:.85}
.ht-hint{position:absolute;left:50%;bottom:max(calc(var(--u)*11.5),env(safe-area-inset-bottom));transform:translateX(-50%);background:linear-gradient(180deg,#7a4ad8,#5a2ab8);border:calc(var(--u)*.45) solid #fff;border-radius:999px;color:#fff;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*1.2) calc(var(--u)*4);white-space:nowrap;opacity:0;transition:opacity .35s;pointer-events:none;max-width:92%;overflow:hidden;text-overflow:ellipsis}
.ht-hint.show{opacity:1}
.ht-dim{position:absolute;inset:0;background:rgba(30,15,60,.55);display:flex;align-items:center;justify-content:center;padding:calc(var(--u)*4);box-sizing:border-box;pointer-events:auto}
.ht-card{background:linear-gradient(180deg,#7a4ad8,#4a1aa8);border:calc(var(--u)*.7) solid #fff;border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*76);max-width:100%;max-height:100%;overflow:auto;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(10,5,30,.5)}
.ht-logo{font-size:calc(var(--u)*11);font-weight:900;color:#ffd23a;-webkit-text-stroke:calc(var(--u)*.8) #7a1a4a;paint-order:stroke fill;text-shadow:0 calc(var(--u)*1) 0 #4a0a2a;text-align:center;line-height:1.1}
.ht-title{font-size:calc(var(--u)*7.4);font-weight:900;color:#ff5a8a;-webkit-text-stroke:calc(var(--u)*.6) #fff;paint-order:stroke fill;text-align:center}
.ht-small{font-size:calc(var(--u)*3.8);font-weight:700;text-align:center;opacity:.95}
.ht-stat{display:flex;gap:calc(var(--u)*2);width:100%}
.ht-stat div{flex:1;background:rgba(0,0,0,.3);border-radius:calc(var(--u)*2.4);padding:calc(var(--u)*1.2);text-align:center;font-weight:900;font-size:calc(var(--u)*5)}
.ht-stat small{display:block;font-size:calc(var(--u)*2.6);opacity:.8}
.ht-stars{font-size:calc(var(--u)*11)}.ht-stars .off{filter:grayscale(1);opacity:.3}
.ht-btn{font-family:inherit;font-weight:900;font-size:calc(var(--u)*5.2);color:#fff;border:none;border-radius:999px;padding:calc(var(--u)*1.8) calc(var(--u)*6);min-height:calc(var(--u)*12);cursor:pointer;background:linear-gradient(180deg,#6ae08a,#2fa85a);box-shadow:0 calc(var(--u)*.9) 0 #1a6a3a,inset 0 calc(var(--u)*.5) 0 rgba(255,255,255,.35);width:100%}
.ht-btn.alt{background:linear-gradient(180deg,#ffb84a,#f08a1a);box-shadow:0 calc(var(--u)*.9) 0 #a85a0a}
.ht-btn.dark{background:linear-gradient(180deg,#8a6ad8,#5a3aa8);box-shadow:0 calc(var(--u)*.9) 0 #2a1a6a;font-size:calc(var(--u)*4.2)}
.ht-btn:active{transform:translateY(calc(var(--u)*.5))}
.ht-btn:focus-visible,.ht-round:focus-visible,.ht-ch:focus-visible{outline:calc(var(--u)*.7) solid #ffd23a;outline-offset:calc(var(--u)*.5)}
.ht-chs{display:flex;gap:calc(var(--u)*2);width:100%}
.ht-ch{flex:1;border:none;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*2) calc(var(--u)*1);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.6);font-size:calc(var(--u)*3.6)}
.ht-ch i{font-style:normal;font-size:calc(var(--u)*8)}
.ht-ch.castle{background:linear-gradient(180deg,#c070a0,#7a3a90);box-shadow:0 calc(var(--u)*.7) 0 #3a1a60}
.ht-ch.ice{background:linear-gradient(180deg,#7ab8f0,#3a78c8);box-shadow:0 calc(var(--u)*.7) 0 #1a3a8a}
.ht-ch.fire{background:linear-gradient(180deg,#f08a4a,#c83a2a);box-shadow:0 calc(var(--u)*.7) 0 #7a1a1a}
.ht-ch.lock{background:linear-gradient(180deg,#b8b8c8,#8a8a9a);box-shadow:0 calc(var(--u)*.7) 0 #6a6a7a}
@media (orientation:landscape){.ht-card{width:calc(var(--u)*110);max-width:94vw;gap:calc(var(--u)*1.2);padding:calc(var(--u)*2) calc(var(--u)*4)}.ht-logo{font-size:calc(var(--u)*9)}.ht-stars{font-size:calc(var(--u)*7)}.ht-title{font-size:calc(var(--u)*6)}.ht-btn{min-height:calc(var(--u)*8.5);font-size:calc(var(--u)*4);padding:calc(var(--u)*.6) calc(var(--u)*4)}.ht-btn.dark{font-size:calc(var(--u)*3.6)}.ht-stat div{font-size:calc(var(--u)*4)}.ht-stat small{font-size:calc(var(--u)*2.4)}}
.ht-soundpill{position:absolute;left:50%;bottom:calc(var(--u)*22);transform:translateX(-50%);z-index:30;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4.6);color:#1f2a24;background:#ffd166;border:calc(var(--u)*.6) solid #fff;border-radius:999px;padding:calc(var(--u)*2) calc(var(--u)*5);box-shadow:0 calc(var(--u)*1) calc(var(--u)*3) rgba(0,0,0,.4);cursor:pointer;display:none;pointer-events:auto}
`;function ft(s,t={},...e){let i=document.createElement(s);for(let[n,r]of Object.entries(t))r==null||r===!1||(n==="class"?i.className=r:n.startsWith("on")?i.addEventListener(n.slice(2).toLowerCase(),r):n==="style"?i.style.cssText=r:i.setAttribute(n,r===!0?"":r));for(let n of e.flat())n!=null&&n!==!1&&i.append(n.nodeType?n:document.createTextNode(String(n)));return i}var hm={castle:"\u{1F3F0}",ice:"\u2744\uFE0F",fire:"\u{1F525}"},Yc=.1,Mn=s=>s%2===0,Fo=s=>s*s*(3-2*s),Bo=class{constructor(t,e,i){this.el=t,this.post=i||(()=>{}),Wc(e.lang),Xc(e.gender==="girl"),this.age=Number(e.age)||5,this.easy=this.age<=4,this.save=Ko(e.save),this.base=e.base||"./",jo(this.base,["hero","hero_attack","hero_hurt","hero_win","foe_slime","foe_goblin","foe_skeleton","foe_imp","foe_orc","boss_troll","boss_sorcerer","boss_dragon","sky_castle","sky_ice","sky_fire"]).then(n=>{wc(n),this.skyKey=""}),this.sound=new Wi,this.sound.muted=!!this.save.muted,document.getElementById("ht-style")||document.head.append(ft("style",{id:"ht-style"},cm)),this.root=ft("div",{class:"ht-root",dir:No()==="en"?"ltr":"rtl"}),t.append(this.root),this.bgc=ft("canvas"),this.root.append(this.bgc),this.gb=this.bgc.getContext("2d");try{this.t3=new Cr(this.root)}catch{this.t3=null}this.cv=ft("canvas"),this.root.append(this.cv),this.g=this.cv.getContext("2d"),this.layer=ft("div",{class:"ht-layer"}),this.root.append(this.layer),this.clouds=Array.from({length:8},(n,r)=>({x:Math.random(),y:r/8,s:.6+Math.random()*.9,v:.004+Math.random()*.01})),this.mode="menu",this.tw=null,this.fx=[],this.anim=new Map,this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.t0=performance.now(),this.last=this.t0,this._fonts().then(()=>{this.showMenu(),this._loop()})}async _fonts(){try{let t=[new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"})];await Promise.race([Promise.all(t.map(e=>e.load().then(i=>document.fonts.add(i)))),new Promise(e=>setTimeout(e,900))])}catch{}}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.dpr=Math.min(window.devicePixelRatio||1,2),this.cv.width=Math.round(this.cw*this.dpr),this.cv.height=Math.round(this.ch*this.dpr),this.bgc.width=this.cv.width,this.bgc.height=this.cv.height,this.t3&&this.t3.resize(this.cw,this.ch,this.dpr),this.u=Math.min(this.cw,this.ch)/100,this.root.style.setProperty("--u",`${this.u}px`),this.skyKey=""}_theme(){return this.tw?this.tw.ch.theme:"castle"}_sky(){let t=this._theme(),e=`${t}${this.cv.width}x${this.cv.height}`;return this.skyKey!==e&&(this.sky=Vc(this.cv.width,this.cv.height,t),this.skyKey=e),this.sky}_geo(){let t=this.cw>this.ch,e=Math.min(this.ch/(t?3.5:4.3),this.cw*.94/(t?4.2:3)),i=Math.min(this.cw*.94,e*(t?4.2:3)),n=(this.cw-i)/2,r=this.ch-e*2-Math.max(this.u*1.5,4);return{fh:e,W:i,x:n,currTop:r}}_roomTop(t,e){return t.currTop+(this.camIdx-e)*t.fh}_homeX(t,e){return t.x+t.W*(Mn(e)?Yc:1-Yc)}_ladderX(t,e){return t.x+t.W*(Mn(e)?.93:.07)}_spots(t){let e=this.tw,i=t!=null?t:e.index,n=i===e.index,r=this._geo(),a=Mn(i),o=e.floors[i].things.filter(A=>!n||!e.gone.has(A.id)||this.anim.get(A.id)&&this.anim.get(A.id).hit<1).sort((A,g)=>(A.type==="boss")-(g.type==="boss"));a||(o=o.reverse());let l=o.length,h=this._roomTop(r,i)+r.fh*.93,f=o.map(A=>A.type==="boss"?2.4:1),u=f.reduce((A,g)=>A+g,0),p=l>=6?.82:1,m=0;return o.map((A,g)=>{let d=l===1?.5:(m+f[g]/2)/u;m+=f[g];let y=r.x+r.W*(.22+.56*d),_=g%2,I=(A.type==="boss"?.7:A.type==="enemy"?.5:.42)*p,D=r.fh*I*(_?.93:1);return{th:A,x:y,y:h-_*r.fh*.035,s:D,back:_,idx:i}})}_bind(){let t=this.root;for(let e of["pointerdown","pointerup","touchend","click","keydown"])t.addEventListener(e,()=>this.sound.unlock(),{capture:!0,passive:!0});t.addEventListener("pointerup",e=>{if(e.target.closest("button")||e.target.closest(".ht-dim")||this.mode!=="play"||!this.tw||this.busy)return;let i=t.getBoundingClientRect();this._tapAt(e.clientX-i.left,e.clientY-i.top)}),this._onVis=()=>{document.hidden?this.sound.suspend():this.sound.resume()},document.addEventListener("visibilitychange",this._onVis),this.soundPill=ft("button",{class:"ht-soundpill",onclick:e=>{e.stopPropagation(),this.sound.unlock()}},Mt("sound")),t.append(this.soundPill),this._tapped=!1,t.addEventListener("pointerup",()=>{this._tapped=!0},!0),this._pill=setInterval(()=>{this.soundPill.style.display=this._tapped&&!this.sound.muted&&!this.sound.on&&!document.hidden?"block":"none"},700)}_tapAt(t,e){let i=null,n=1e9;for(let r of this._spots()){if(this.tw.gone.has(r.th.id))continue;let a=t-r.x,o=e-(r.y-r.s*.45),l=Math.max(r.s*(r.th.type==="boss"?.75:.62),this.u*5.5),c=Math.hypot(a,o);c<l&&c<n&&(n=c,i=r)}i&&this._use(i)}_use(t){let e=this.tw,i=t.th;this.busy=!0,this.pendingHint=!1;let n=this.hero.x<=t.x?-1:1;this.hero={phase:"dash",k:0,from:this.hero.x,to:t.x+n*t.s*.45,sp:t,th:i,swing:0,flip:n===1},this.sound.play("tap")}_resolve(t){var c;let e=this.tw,i=t.th,n=t.sp,r=e.p,a=e.tap(i.id),o=this._geo();if(a.type==="locked")return this._float(n.x,n.y-n.s*.9,"\u0645\u0641\u062A\u0627\u062D\u061F","#ffd23a"),this.sound.play("no"),this._hint(Mt("needKey"),2.2),this.anim.set(i.id,{hit:0,shake:.4}),"back";if(a.type==="lose")return this.sound.play("lose"),this.shakeHero=.5,this._float(n.x,n.y-n.s*1.1,Mt("almost"),"#ff8a8a"),i.type==="boss"&&this.sound.play("roar"),this.loseAt=.9,"lose";this.anim.set(i.id,{hit:.001,open:i.type==="chest"});let l=i.type;return l==="enemy"||l==="boss"?(this.sound.play("hit",Math.min(10,Math.round(Math.log2(i.power+1)))),this.fx.push({k:0,kind:"poof",x:n.x,y:n.y-n.s*.45,s:n.s}),this._float(n.x,n.y-n.s*1.2,`+${qe(a.gain)}`,"#7af05a")):l==="sword"?(this.sound.play("sword"),this._float(n.x,n.y-n.s*1.1,`+${qe(a.gain)}`,"#ffd23a")):l==="potion"?(this.sound.play("potion"),this._float(n.x,n.y-n.s*1.1,`+${qe(a.gain)}`,"#ff98a8")):l==="crystal"?(this.sound.play("crystal"),this._float(n.x,n.y-n.s*1.1,`+${qe(a.gain)}`,"#e0a0ff")):l==="mult"?(this.sound.play("crystal"),this._float(n.x,n.y-n.s*1.1,`\xD7${i.mul}`,"#ffd23a"),this.sound.play("power")):l==="key"?(this.sound.play("key"),this._float(n.x,n.y-n.s*1.1,"+\u0645\u0641\u062A\u0627\u062D","#ffd23a")):l==="chest"&&(this.sound.play("chest"),this._float(n.x,n.y-n.s*1.1,`+${qe(a.gain)}`,"#ffd23a")),this.powerShown=(c=this.powerShown)!=null?c:r,this.puff=.35,(l==="enemy"||l==="boss")&&(this.camShake=l==="boss"?.5:.22),this.gainPulse=1,a.cleared&&(this.clearedAt=.6,i.type==="boss"&&e.state==="climb"?this._banner(Mt("stageClear"),2):i.type==="boss"&&e.state==="done"&&this._banner(Mt("victory"),2)),this._hud(),"win"}_float(t,e,i,n){this.fx.push({k:0,kind:"text",x:t,y:e,text:i,color:n})}_clear(){this.layer.replaceChildren()}_saveNow(){this.post({type:"save",save:JSON.parse(JSON.stringify(this.save))})}_hint(t,e=2.5){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),e*1e3))}_banner(t,e=2.2,i=""){this.bannerEl&&(this.bannerEl.replaceChildren(t,...i?[ft("small",{},i)]:[]),this.bannerEl.classList.add("show"),clearTimeout(this._bt),this._bt=setTimeout(()=>this.bannerEl&&this.bannerEl.classList.remove("show"),e*1e3))}_soundBtn(t){let e=ft("button",{class:"ht-round",style:t,"aria-label":"sound"},this.sound.muted?"\u{1F507}":"\u{1F50A}");return e.addEventListener("click",i=>{i.stopPropagation(),this.sound.unlock(),this.sound.setMuted(!this.sound.muted),this.save.muted=this.sound.muted,this._saveNow(),e.textContent=this.sound.muted?"\u{1F507}":"\u{1F50A}"}),e}_backBtn(){return ft("button",{class:"ht-round",style:"top:max(calc(var(--u)*2.5),env(safe-area-inset-top));left:calc(var(--u)*3)","aria-label":Mt("exit"),onclick:()=>{this._saveNow(),this.post({type:"exit"})}},No()==="en"?"\u2190":"\u2192")}showMenu(){this.mode="menu",this.tw=null,this.sound.setMode("menu"),this._clear();let t=Object.keys(this.save.stars).length;this.layer.append(this._backBtn(),ft("div",{class:"ht-dim",style:"background:none"},ft("div",{class:"ht-card"},ft("div",{class:"ht-logo"},Mt("title")),ft("div",{class:"ht-small"},"\u{1F3F0} \u2694\uFE0F \u{1F409}"),ft("div",{class:"ht-chs"},tn.map(e=>{var r;let i=e.id>this.save.unlocked,n=(r=this.save.stars[e.id])!=null?r:0;return ft("button",{class:`ht-ch ${i?"lock":e.theme}`,"aria-label":`${Mt("chapter")} ${e.id}`,onclick:()=>{if(i){this.sound.play("no");return}this.startChapter(e)}},ft("i",{},i?"\u{1F512}":hm[e.theme]),Mt(e.theme),ft("span",{},i?"":"\u2B50".repeat(n)||"\xB7"))})),ft("button",{class:"ht-btn",onclick:()=>this.startChapter(tn[Math.min(this.save.unlocked,tn.length)-1])},"\u25B6 ",Mt("play")),t>=tn.length?ft("div",{class:"ht-small"},Mt("allDone")):null)),this._soundBtn("top:max(calc(var(--u)*2.5),env(safe-area-inset-top));right:calc(var(--u)*3)"))}startChapter(t){this.chapter=t,this.tw=new ms(t,Math.floor(Math.random()*1e9),this.easy),this.mode="play",this.busy=!1,this.camIdx=0,this.hero={x:0,phase:"idle",k:0,swing:0,flip:!1},this.anim.clear(),this.fx=[],this.shakeHero=0,this.sound.setMode("play"),this.firstLoss=!0,this.crystalSaid=!1,this._build(),this._arrive()}_build(){this._clear(),this.hud={p:ft("span"),f:ft("span"),bar:ft("b")},this.hintEl=ft("div",{class:"ht-hint"}),this.goalEl=ft("div",{class:"ht-goal"}),this.bannerEl=ft("div",{class:"ht-banner",style:"top:calc(max(calc(var(--u)*2.5),env(safe-area-inset-top)) + var(--u)*14)"}),this.layer.append(this._backBtn(),ft("div",{class:"ht-top",style:"pointer-events:none"},ft("div",{class:"ht-pill"},ft("span",{},"\u2694\uFE0F"),this.hud.p,ft("i",{class:"ht-sep"}),this.hud.f,ft("i",{class:"bar"},this.hud.bar))),ft("button",{class:"ht-round",style:"top:max(calc(var(--u)*2.5),env(safe-area-inset-top));right:calc(var(--u)*15.5)","aria-label":Mt("tryAgain"),onclick:()=>this.startChapter(this.chapter)},"\u21BB"),this._soundBtn("top:max(calc(var(--u)*2.5),env(safe-area-inset-top));right:calc(var(--u)*3)"),this.bannerEl,this.hintEl,this.goalEl),this._hud()}_hud(){let t=this.tw;if(!t||!this.hud)return;this.hud.p.textContent=qe(t.p);let e=t.index>=t.total-1;this.hud.f.textContent=e?Mt("roof"):`${Mt("floor")} ${ci(t.index+1)}/${ci(t.total-1)}`,this.goalEl&&(this.goalEl.textContent=t.floor.kind==="normal"?t.index<Ir-1?Mt("goalTroll"):t.index<_r-1?Mt("goalSorc"):Mt("goalDragon"):Mt("goalBoss")),this.hud.bar.style.width=`${t.index/(t.total-1)*100}%`}_arrive(){let t=this.tw,e=t.floor;this.hero.x=this._homeX(this._geo(),t.index),this.hero.flip=!Mn(t.index),this.hero.phase="idle",this.busy=!1,this._hud(),e.kind==="troll"?(this._banner(Mt("trollName"),2.6,Mt("goalBoss")),this.sound.play("roar")):e.kind==="sorcerer"?(this._banner(Mt("sorcName"),2.6,Mt("goalBoss")),this.sound.play("roar")):e.kind==="dragon"?(this._banner(Mt("dragonName"),2.6,Mt("goalBoss")),this.sound.play("roar")):t.index===0&&this._banner(Mt("defeatWeaker"),3.2,Mt("absorb")),t.index===0?setTimeout(()=>this.mode==="play"&&!this.busy&&this._hint(Mt("tapGreen2"),4),900):e.things.some(i=>i.type==="mult")&&!this.crystalSaid&&(this.crystalSaid=!0,setTimeout(()=>this.mode==="play"&&!this.busy&&this._hint(Mt("crystalHint"),4),900)),t.solvable()||setTimeout(()=>this.mode==="play"&&this._weakCard(),700)}_loseCard(){let t=this.tw;this.mode="lose",this.layer.append(ft("div",{class:"ht-dim"},ft("div",{class:"ht-card"},ft("div",{class:"ht-title"},Mt("almost")),ft("div",{class:"ht-small"},Mt("almostText")),ft("div",{class:"ht-stat"},ft("div",{},ft("small",{},Mt("power")),qe(t.p0)),ft("div",{},ft("small",{},Mt("floors")),`${ci(t.index+1)}/${ci(t.total-1)}`)),ft("button",{class:"ht-btn",onclick:()=>{var e;(e=this.layer.querySelector(".ht-dim:last-child"))==null||e.remove(),this.mode="play",t.retryFloor(),this.anim.clear(),this.hero.phase="idle",this.busy=!1,this._arrive2()}},"\u21BB ",Mt("tryAgain")),ft("button",{class:"ht-btn dark",onclick:()=>this.startChapter(this.chapter)},Mt("startOver")))))}_arrive2(){this._hud(),this.hero.x=this._homeX(this._geo(),this.tw.index),this.hero.flip=!Mn(this.tw.index),this.firstLoss&&(this.firstLoss=!1,setTimeout(()=>this.mode==="play"&&this._hint(Mt("redHint"),4),500)),this.tw.solvable()||setTimeout(()=>this.mode==="play"&&this._weakCard(),600)}_weakCard(){this.mode="lose",this.layer.append(ft("div",{class:"ht-dim"},ft("div",{class:"ht-card"},ft("div",{class:"ht-title"},Mt("almost")),ft("div",{class:"ht-small"},Mt("tooWeak")),ft("button",{class:"ht-btn",onclick:()=>this.startChapter(this.chapter)},"\u21BB ",Mt("startOver")))))}_winCard(){var r;let t=this.tw,e=this.chapter,i=t.stars;this.save.stars[e.id]=Math.max((r=this.save.stars[e.id])!=null?r:0,i),e.id+1>this.save.unlocked&&e.id<tn.length&&(this.save.unlocked=e.id+1),this.save.plays++,this._saveNow(),this.sound.play("win"),this.mode="won";let n=e.id>=tn.length;this.layer.append(ft("div",{class:"ht-dim"},ft("div",{class:"ht-card"},ft("div",{class:"ht-title"},Mt("complete")),ft("div",{class:"ht-small"},`${Mt(e.theme)} \xB7 ${Mt("win")}`),ft("div",{class:"ht-stars"},[1,2,3].map(a=>ft("span",{class:a<=i?"":"off"},"\u2B50"))),ft("div",{class:"ht-stat"},ft("div",{},ft("small",{},Mt("power")),qe(t.p)),ft("div",{},ft("small",{},Mt("floors")),`${ci(t.total-1)}/${ci(t.total-1)}`)),n?ft("div",{class:"ht-small"},Mt("allDone")):ft("button",{class:"ht-btn",onclick:()=>this.startChapter(tn[e.id])},Mt("next")," \u25B6"),ft("button",{class:"ht-btn alt",onclick:()=>this.startChapter(e)},"\u21BB ",Mt("replay")),ft("button",{class:"ht-btn dark",onclick:()=>this.showMenu()},Mt("chapters")))))}_loop(){this._raf=requestAnimationFrame(()=>this._loop());let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3);this.last=t;let i=(t-this.t0)/1e3,n=this.g,r=!!(this.tw&&this.t3),a=r?this.gb:n;a.setTransform(1,0,0,1,0,0),a.drawImage(this._sky(),0,0),a.setTransform(this.dpr,0,0,this.dpr,0,0),this._clouds(a,e),r?(n.setTransform(1,0,0,1,0,0),n.clearRect(0,0,this.cv.width,this.cv.height),n.setTransform(this.dpr,0,0,this.dpr,0,0)):(this.gb.clearRect(0,0,this.bgc.width,this.bgc.height),this.t3&&this.t3.clear()),this._rooms3=r?[]:null,this.tw?(this._step(e),this._drawTower(n,i)):this._drawMenuScene(n,i),r&&this.t3.render(this._rooms3,i)}_clouds(t,e){let i=this.tw?this.camIdx*.06:0;for(let n of this.clouds){n.x+=n.v*e,n.x>1.3&&(n.x=-.3);let r=(n.y+i)%1.1*this.ch;Rc(t,n.x*this.cw,r,this.u*14*n.s)}}_drawMenuScene(t,e){let i=this.u*40;Po(t,this.cw*.22,this.ch*.9,i*.7,e,{swing:.5+.5*Math.sin(e*2)}),Lo(t,"dragon",this.cw*.8,this.ch*.88,i*.75,e)}_step(t){let e=this.tw,i=this._geo(),n=this._homeX(i,e.index);if(this.hero.phase==="climb"?this.camIdx=e.index+(this.climbK||0):(this.camIdx+=(e.index-this.camIdx)*Math.min(1,t*5),Math.abs(this.camIdx-e.index)<.002&&(this.camIdx=e.index)),this.puff&&(this.puff=Math.max(0,this.puff-t)),this.camShake>0){this.camShake=Math.max(0,this.camShake-t);let a=this.camShake*(this.u||8)*1.4;this.root.style.transform=`translate(${(Math.sin(this.camShake*90)*a).toFixed(1)}px,${(Math.cos(this.camShake*70)*a*.6).toFixed(1)}px)`,this.camShake||(this.root.style.transform="")}this.gainPulse&&(this.gainPulse=Math.max(0,this.gainPulse-t*2)),this.shakeHero&&(this.shakeHero=Math.max(0,this.shakeHero-t));for(let[a,o]of this.anim)o.hit>0&&o.hit<1&&(o.hit=Math.min(1,o.hit+t*2.8)),o.shake&&(o.shake=Math.max(0,o.shake-t)),o.hit>=1&&!e.gone.has(a)&&(o.hit=0);for(let a of this.fx)a.k+=t*(a.kind==="text"?.9:1.6);this.fx=this.fx.filter(a=>a.k<1);let r=this.hero;if(r.phase==="idle"&&this.mode==="play"&&!this.busy){let a=null;for(let o of this._spots())(!a||Math.abs(o.x-r.x)<Math.abs(a.x-r.x))&&(a=o);a&&Math.abs(a.x-r.x)>4&&(r.flip=a.x<r.x)}r.phase==="dash"?(r.k+=t*5,r.x=r.from+(r.to-r.from)*Fo(Math.min(1,r.k)),r.k>=1&&(r.phase="strike",r.k=0,r.out=this._resolve(r))):r.phase==="strike"?(r.k+=t*2.6,r.swing=Math.sin(Math.min(1,r.k)*Math.PI),r.k>=1&&(r.swing=0,r.k=0,r.out==="lose"?(r.phase="back",r.from=r.x,r.to=n,r.flip=r.to<r.from):(r.phase="idle",e.state==="climb"?this._startClimb():e.state==="done"?(this.mode="won",setTimeout(()=>this._winCard(),900)):this.busy=!1))):r.phase==="back"?(r.k+=t*4,r.x=r.from+(r.to-r.from)*Fo(Math.min(1,r.k)),r.k>=1&&(r.phase="idle",this._loseCard())):r.phase==="run"?(r.k+=t*2.2,r.x=r.from+(r.to-r.from)*Fo(Math.min(1,r.k)),r.flip=r.to<r.from,r.k>=1&&(r.phase="climb",r.k=0,this.climbK=0,this.sound.play("climb"))):r.phase==="climb"&&(r.k+=t*1.1,this.climbK=Math.min(1,r.k),r.k>=1&&(this.climbK=0,e.climb(),this.camIdx=e.index-.001+.001,this.anim.clear(),this._arrive()))}_startClimb(){let t=this._geo(),e=this.hero;e.phase="run",e.k=0,e.from=e.x,e.to=this._ladderX(t,this.tw.index),this.sound.play("power")}_drawTower(t,e){let i=this.tw,n=this._geo(),r=i.ch.theme,a=Gn[r],o=Math.max(0,Math.floor(i.index-2)),l=Math.min(i.total-1,i.index+5),c=this._roomTop(n,0),h=n.fh*.5;if(c+n.fh<this.ch){let y=c+n.fh+h*.9,_=t.createLinearGradient(0,y,0,this.ch),[I,D]=r==="ice"?["#f2f8ff","#a8c4e0"]:r==="fire"?["#7a3a28","#3a1a1a"]:["#7ca04a","#3a5a3c"];_.addColorStop(0,I),_.addColorStop(1,D),t.fillStyle=_,t.beginPath(),t.moveTo(0,y+this.u*1.2);for(let b=0;b<=this.cw;b+=this.cw/12)t.lineTo(b,y-Math.sin(b*.011+1)*this.u*1.1-Math.sin(b*.027)*this.u*.5);t.lineTo(this.cw,this.ch),t.lineTo(0,this.ch),t.closePath(),t.fill(),t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(0,c+n.fh+h*.9,this.cw,this.u*.8),Lc(t,n.x,c+n.fh,n.W,h,r)}for(let y=o;y<=l;y++){let _=this._roomTop(n,y);if(_>this.ch||_+n.fh<0)continue;let I=i.floors[y];if(I.kind==="dragon"?this._drawRoof(t,n,_,a,e):(this._rooms3&&this._rooms3.push({top:_,x:n.x,w:n.W,h:n.fh,theme:r,T:a,hero:y===i.index}),Pc(t,n.x,_,n.W,n.fh,r,y+1,e,Mn(y)?"R":"L",y>0?Mn(y)?"L":"R":null,!!this._rooms3)),I.kind==="dragon"){let D=n.x+n.W*(Mn(y)?.07:.93)}y>i.index&&y<=i.index+2?(this._drawThings(t,e,this._spots(y),!1),y===i.index+2&&(t.fillStyle="rgba(35,18,70,0.74)",t.fillRect(n.x-n.fh*.06,_,n.W+n.fh*.12,n.fh))):y>i.index+2&&(t.fillStyle="rgba(35,18,70,0.74)",t.fillRect(n.x-n.fh*.06,_,n.W+n.fh*.12,n.fh))}let f=this._roomTop(n,i.index),u=f+n.fh*.93,p=this.hero;if(this._drawThings(t,e,this._spots(),!0),i.state==="climb"||p.phase==="run"||p.phase==="climb"){let y=this._ladderX(n,i.index),_=f+n.fh*.5+Math.sin(e*6)*n.fh*.03;te(t,[[y,_-n.fh*.12],[y+n.fh*.1,_],[y+n.fh*.04,_],[y+n.fh*.04,_+n.fh*.1],[y-n.fh*.04,_+n.fh*.1],[y-n.fh*.04,_],[y-n.fh*.1,_]],"#ffb030",n.fh*.02)}let m=n.fh*.52,A=p.phase==="climb"?this._roomTop(n,i.index+(this.climbK||0))+n.fh*.93:u,g=this.shakeHero?Math.sin(this.shakeHero*60)*m*.05:0,d=1+(this.puff?.12*Math.sin(this.puff/.35*Math.PI):0);if(t.save(),t.translate(p.x+g,A),t.scale(d,d),t.translate(-(p.x+g),-A),Po(t,p.x+g,A,m,e,{swing:p.swing,k:p.phase==="strike"?p.k:-1,sad:this.shakeHero>0,flip:!!p.flip}),t.restore(),p.phase==="strike"&&p.sp){let y=Math.min(1,p.k),_=p.flip?-1:1;t.save(),t.translate(p.x+_*m*.45,A-m*.45),t.scale(_,1),t.strokeStyle=`rgba(190,235,255,${.95*(1-y*.6)})`,t.lineWidth=m*.09,t.lineCap="round",t.beginPath(),t.arc(0,0,m*.38,-1.2+y*.5,1.2+y*.5),t.stroke(),t.restore()}(this.mode==="play"||this.mode==="lose"||p.phase!=="climb")&&Hi(t,qe(i.p),p.x,A-m*1.28,m*(.95+.12*(this.gainPulse||0)),"purple",!0);for(let y of this.fx)y.kind==="poof"?Nc(t,y.x,y.y,y.s,y.k):(t.save(),t.globalAlpha=1-y.k*y.k,t.font=`900 ${this.u*5.4}px Tajawal, system-ui, sans-serif`,t.textAlign="center",t.lineWidth=this.u*1.1,t.strokeStyle="rgba(30,10,60,0.85)",t.fillStyle=y.color,t.strokeText(y.text,y.x,y.y-y.k*this.u*10),t.fillText(y.text,y.x,y.y-y.k*this.u*10),t.restore());this.shakeHero>0&&i.floor.kind==="dragon"&&Fc(t,this.cw*.7,u-n.fh*.3,n.fh*.35,1-this.shakeHero/.5,-1)}_drawThings(t,e,i,n){let r=this.tw,a=this.hero?this.hero.x:0;for(let[o,l]of i.entries()){let c=n?this.anim.get(l.th.id):null,h=c&&c.hit?c.hit:0,f=c&&c.shake?Math.sin(c.shake*50)*l.s*.05:0,u=l.x+f,p=l.th,m=n?a<l.x?1:-1:Mn(l.idx)?1:-1;if(p.type==="enemy"?Uc(t,p.sprite,u,l.y,l.s,e,m,h):p.type==="boss"?Lo(t,p.sprite,u,l.y,l.s,e,h):h>.6||Dc(t,p.type,u,l.y,l.s,e,!!(c&&c.open)||n&&p.type==="chest"&&r.gone.has(p.id),p.type==="mult"?`\xD7${p.mul}`:""),!(n&&r.gone.has(p.id))){let g=l.y-l.s*(p.type==="boss"?1.45:p.type==="enemy"?1:.95)-l.s*.12-o%2*l.s*.3,d=l.s*(n?1:.72);p.type==="enemy"||p.type==="boss"?Hi(t,qe(p.power),u,g,d*(p.type==="boss"?.9:1),r.isGreen(p)?"green":"red",!0):p.type==="sword"||p.type==="potion"||p.type==="chest"||p.type==="crystal"?Hi(t,`+${qe(p.add)}`,u,g,d,"gold",!1):p.type==="mult"?Hi(t,`\xD7${p.mul}`,u,g,d,"purple",!1):p.type==="key"&&Hi(t,"\u0645\u0641\u062A\u0627\u062D",u,g,d,"blue",!1),n&&(p.type==="enemy"||p.type==="boss")&&r.isGreen(p)&&this.mode==="play"&&(t.strokeStyle=`rgba(90,255,110,${.35+.25*Math.sin(e*5)})`,t.lineWidth=l.s*.05,t.beginPath(),t.ellipse(u,l.y-l.s*.02,l.s*(p.type==="boss"?.5:.32),l.s*.07,0,0,Math.PI*2),t.stroke())}}}_drawRoof(t,e,i,n,r){let a=i+e.fh*.9;t.fillStyle=n.brick,t.fillRect(e.x-e.fh*.06,a,e.W+e.fh*.12,e.fh*.1),t.fillStyle=n.brick2;for(let o=e.x-e.fh*.06;o<e.x+e.W;o+=e.fh*.3)t.fillRect(o,a-e.fh*.16,e.fh*.16,e.fh*.16);t.fillStyle="rgba(0,0,0,0.12)",t.fillRect(e.x-e.fh*.06,a,e.W+e.fh*.12,e.fh*.015)}pause(){this.sound.suspend()}dispose(){cancelAnimationFrame(this._raf),clearInterval(this._pill),clearTimeout(this._ht),clearTimeout(this._bt),this.sound.dispose(),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),this.root.remove()}},Oo={start(s,t,e){let i=new Bo(s,t||{},e);return Oo.last=i,{dispose:()=>i.dispose(),pause:()=>i.pause()}}};window.HeroTower=Oo;var Pm=Oo;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
