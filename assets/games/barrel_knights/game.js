(()=>{var xo="170";var Ol=0,Xo=1,Bl=2;var Qc=1,Hl=2,vn=3,Nn=0,qe=1,Ye=2,Dn=0,Mi=1,Yo=2,Ko=3,Zo=4,Gl=5,jn=100,Wl=101,Xl=102,Yl=103,Kl=104,Zl=200,Jl=201,jl=202,Ql=203,ea=204,na=205,$l=206,th=207,eh=208,nh=209,ih=210,sh=211,rh=212,ah=213,oh=214,ia=0,sa=1,ra=2,wi=3,aa=4,oa=5,ca=6,la=7,vo=0,ch=1,lh=2,qn=0,hh=1,uh=2,dh=3,fh=4,ph=5,gh=6,mh=7;var $c=300,Ti=301,Ri=302,ha=303,ua=304,gr=306,ji=1e3,ti=1001,da=1002,He=1003,Ah=1004;var cs=1005;var on=1006,Mr=1007;var ei=1008;var In=1009,tl=1010,el=1011,Qi=1012,Co=1013,ni=1014,cn=1015,ns=1016,yo=1017,_o=1018,Vi=1020,nl=35902,il=1021,sl=1022,tn=1023,rl=1024,al=1025,bi=1026,Pi=1027,Io=1028,Mo=1029,ol=1030,bo=1031;var So=1033,Ls=33776,Us=33777,Ds=33778,qs=33779,fa=35840,pa=35841,ga=35842,ma=35843,Aa=36196,xa=37492,va=37496,Ca=37808,ya=37809,_a=37810,Ia=37811,Ma=37812,ba=37813,Sa=37814,Ea=37815,wa=37816,Ta=37817,Ra=37818,Va=37819,Pa=37820,La=37821,Ns=36492,Ua=36494,Da=36495,cl=36283,qa=36284,Na=36285,za=36286;var zs=2300,ka=2301,br=2302,Jo=2400,jo=2401,Qo=2402;var xh=3200,vh=3201;var ll=0,Ch=1,Un="",Re="srgb",qi="srgb-linear",mr="linear",ne="srgb";var ci=7680;var $o=519,yh=512,_h=513,Ih=514,hl=515,Mh=516,bh=517,Sh=518,Eh=519,tc=35044;var ec="300 es",yn=2e3,ks=2001,zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let i=this._listeners[t];if(i!==void 0){let r=i.indexOf(e);r!==-1&&i.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let i=n.slice(0);for(let r=0,a=i.length;r<a;r++)i[r].call(this,t);t.target=null}}},be=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Sr=Math.PI/180,Fa=180/Math.PI;function is(){let s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(be[s&255]+be[s>>8&255]+be[s>>16&255]+be[s>>24&255]+"-"+be[t&255]+be[t>>8&255]+"-"+be[t>>16&15|64]+be[t>>24&255]+"-"+be[e&63|128]+be[e>>8&255]+"-"+be[e>>16&255]+be[e>>24&255]+be[n&255]+be[n>>8&255]+be[n>>16&255]+be[n>>24&255]).toLowerCase()}function Ve(s,t,e){return Math.max(t,Math.min(e,s))}function wh(s,t){return(s%t+t)%t}function Er(s,t,e){return(1-e)*s+e*t}function Oi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function De(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Vt=class s{constructor(t=0,e=0){s.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,i=t.elements;return this.x=i[0]*e+i[3]*n+i[6],this.y=i[1]*e+i[4]*n+i[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),i=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*i+t.x,this.y=r*i+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ut=class s{constructor(t,e,n,i,r,a,o,c,l){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l)}set(t,e,n,i,r,a,o,c,l){let h=this.elements;return h[0]=t,h[1]=i,h[2]=o,h[3]=e,h[4]=r,h[5]=c,h[6]=n,h[7]=a,h[8]=l,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[3],c=n[6],l=n[1],h=n[4],u=n[7],d=n[2],p=n[5],m=n[8],A=i[0],g=i[3],f=i[6],v=i[1],C=i[4],x=i[7],w=i[2],S=i[5],E=i[8];return r[0]=a*A+o*v+c*w,r[3]=a*g+o*C+c*S,r[6]=a*f+o*x+c*E,r[1]=l*A+h*v+u*w,r[4]=l*g+h*C+u*S,r[7]=l*f+h*x+u*E,r[2]=d*A+p*v+m*w,r[5]=d*g+p*C+m*S,r[8]=d*f+p*x+m*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8];return e*a*h-e*o*l-n*r*h+n*o*c+i*r*l-i*a*c}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=h*a-o*l,d=o*c-h*r,p=l*r-a*c,m=e*u+n*d+i*p;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);let A=1/m;return t[0]=u*A,t[1]=(i*l-h*n)*A,t[2]=(o*n-i*a)*A,t[3]=d*A,t[4]=(h*e-i*c)*A,t[5]=(i*r-o*e)*A,t[6]=p*A,t[7]=(n*c-l*e)*A,t[8]=(a*e-n*r)*A,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,i,r,a,o){let c=Math.cos(r),l=Math.sin(r);return this.set(n*c,n*l,-n*(c*a+l*o)+a+t,-i*l,i*c,-i*(-l*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(wr.makeScale(t,e)),this}rotate(t){return this.premultiply(wr.makeRotation(-t)),this}translate(t,e){return this.premultiply(wr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<9;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},wr=new Ut;function ul(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Fs(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function Th(){let s=Fs("canvas");return s.style.display="block",s}var nc={};function Ki(s){s in nc||(nc[s]=!0,console.warn(s))}function Rh(s,t,e){return new Promise(function(n,i){function r(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:i();break;case s.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Vh(s){let t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ph(s){let t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Xt={enabled:!0,workingColorSpace:qi,spaces:{},convert:function(s,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ne&&(s.r=_n(s.r),s.g=_n(s.g),s.b=_n(s.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(s.applyMatrix3(this.spaces[t].toXYZ),s.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ne&&(s.r=Si(s.r),s.g=Si(s.g),s.b=Si(s.b))),s},fromWorkingColorSpace:function(s,t){return this.convert(s,this.workingColorSpace,t)},toWorkingColorSpace:function(s,t){return this.convert(s,t,this.workingColorSpace)},getPrimaries:function(s){return this.spaces[s].primaries},getTransfer:function(s){return s===Un?mr:this.spaces[s].transfer},getLuminanceCoefficients:function(s,t=this.workingColorSpace){return s.fromArray(this.spaces[t].luminanceCoefficients)},define:function(s){Object.assign(this.spaces,s)},_getMatrix:function(s,t,e){return s.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(s){return this.spaces[s].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(s=this.workingColorSpace){return this.spaces[s].workingColorSpaceConfig.unpackColorSpace}};function _n(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Si(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ic=[.64,.33,.3,.6,.15,.06],sc=[.2126,.7152,.0722],rc=[.3127,.329],ac=new Ut().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),oc=new Ut().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Xt.define({[qi]:{primaries:ic,whitePoint:rc,transfer:mr,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,workingColorSpaceConfig:{unpackColorSpace:Re},outputColorSpaceConfig:{drawingBufferColorSpace:Re}},[Re]:{primaries:ic,whitePoint:rc,transfer:ne,toXYZ:ac,fromXYZ:oc,luminanceCoefficients:sc,outputColorSpaceConfig:{drawingBufferColorSpace:Re}}});var li,Oa=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{li===void 0&&(li=Fs("canvas")),li.width=t.width,li.height=t.height;let n=li.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=li}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Fs("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let i=n.getImageData(0,0,t.width,t.height),r=i.data;for(let a=0;a<r.length;a++)r[a]=_n(r[a]/255)*255;return n.putImageData(i,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(_n(e[n]/255)*255):e[n]=_n(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Lh=0,Os=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Lh++}),this.uuid=is(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let a=0,o=i.length;a<o;a++)i[a].isDataTexture?r.push(Tr(i[a].image)):r.push(Tr(i[a]))}else r=Tr(i);n.url=r}return e||(t.images[this.uuid]=n),n}};function Tr(s){return typeof HTMLImageElement!="undefined"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&s instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&s instanceof ImageBitmap?Oa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Uh=0,Ne=class s extends zn{constructor(t=s.DEFAULT_IMAGE,e=s.DEFAULT_MAPPING,n=ti,i=ti,r=on,a=ei,o=tn,c=In,l=s.DEFAULT_ANISOTROPY,h=Un){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Uh++}),this.uuid=is(),this.name="",this.source=new Os(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=a,this.anisotropy=l,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Vt(0,0),this.repeat=new Vt(1,1),this.center=new Vt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ut,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==$c)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case ji:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case da:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case ji:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case da:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};Ne.DEFAULT_IMAGE=null;Ne.DEFAULT_MAPPING=$c;Ne.DEFAULT_ANISOTROPY=1;var fe=class s{constructor(t=0,e=0,n=0,i=1){s.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=i}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,i){return this.x=t,this.y=e,this.z=n,this.w=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*i+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*i+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*i+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*i+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,i,r,c=t.elements,l=c[0],h=c[4],u=c[8],d=c[1],p=c[5],m=c[9],A=c[2],g=c[6],f=c[10];if(Math.abs(h-d)<.01&&Math.abs(u-A)<.01&&Math.abs(m-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+A)<.1&&Math.abs(m+g)<.1&&Math.abs(l+p+f-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let C=(l+1)/2,x=(p+1)/2,w=(f+1)/2,S=(h+d)/4,E=(u+A)/4,T=(m+g)/4;return C>x&&C>w?C<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(C),i=S/n,r=E/n):x>w?x<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(x),n=S/i,r=T/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=E/r,i=T/r),this.set(n,i,r,e),this}let v=Math.sqrt((g-m)*(g-m)+(u-A)*(u-A)+(d-h)*(d-h));return Math.abs(v)<.001&&(v=1),this.x=(g-m)/v,this.y=(u-A)/v,this.z=(d-h)/v,this.w=Math.acos((l+p+f-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ba=class extends zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new fe(0,0,t,e),this.scissorTest=!1,this.viewport=new fe(0,0,t,e);let i={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:on,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new Ne(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let i=0,r=this.textures.length;i<r;i++)this.textures[i].image.width=t,this.textures[i].image.height=e,this.textures[i].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,i=t.textures.length;n<i;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Os(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Mn=class extends Ba{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Bs=class extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Ha=class extends Ne{constructor(t=null,e=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:i},this.magFilter=He,this.minFilter=He,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var en=class{constructor(t=0,e=0,n=0,i=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=i}static slerpFlat(t,e,n,i,r,a,o){let c=n[i+0],l=n[i+1],h=n[i+2],u=n[i+3],d=r[a+0],p=r[a+1],m=r[a+2],A=r[a+3];if(o===0){t[e+0]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=m,t[e+3]=A;return}if(u!==A||c!==d||l!==p||h!==m){let g=1-o,f=c*d+l*p+h*m+u*A,v=f>=0?1:-1,C=1-f*f;if(C>Number.EPSILON){let w=Math.sqrt(C),S=Math.atan2(w,f*v);g=Math.sin(g*S)/w,o=Math.sin(o*S)/w}let x=o*v;if(c=c*g+d*x,l=l*g+p*x,h=h*g+m*x,u=u*g+A*x,g===1-o){let w=1/Math.sqrt(c*c+l*l+h*h+u*u);c*=w,l*=w,h*=w,u*=w}}t[e]=c,t[e+1]=l,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,i,r,a){let o=n[i],c=n[i+1],l=n[i+2],h=n[i+3],u=r[a],d=r[a+1],p=r[a+2],m=r[a+3];return t[e]=o*m+h*u+c*p-l*d,t[e+1]=c*m+h*d+l*u-o*p,t[e+2]=l*m+h*p+o*d-c*u,t[e+3]=h*m-o*u-c*d-l*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,i){return this._x=t,this._y=e,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,i=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,l=o(n/2),h=o(i/2),u=o(r/2),d=c(n/2),p=c(i/2),m=c(r/2);switch(a){case"XYZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"YXZ":this._x=d*h*u+l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"ZXY":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u-d*p*m;break;case"ZYX":this._x=d*h*u-l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u+d*p*m;break;case"YZX":this._x=d*h*u+l*p*m,this._y=l*p*u+d*h*m,this._z=l*h*m-d*p*u,this._w=l*h*u-d*p*m;break;case"XZY":this._x=d*h*u-l*p*m,this._y=l*p*u-d*h*m,this._z=l*h*m+d*p*u,this._w=l*h*u+d*p*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,i=Math.sin(n);return this._x=t.x*i,this._y=t.y*i,this._z=t.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],i=e[4],r=e[8],a=e[1],o=e[5],c=e[9],l=e[2],h=e[6],u=e[10],d=n+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-c)*p,this._y=(r-l)*p,this._z=(a-i)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-c)/p,this._x=.25*p,this._y=(i+a)/p,this._z=(r+l)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-l)/p,this._x=(i+a)/p,this._y=.25*p,this._z=(c+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-i)/p,this._x=(r+l)/p,this._y=(c+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let i=Math.min(1,e/n);return this.slerp(t,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,i=t._y,r=t._z,a=t._w,o=e._x,c=e._y,l=e._z,h=e._w;return this._x=n*h+a*o+i*l-r*c,this._y=i*h+a*c+r*o-n*l,this._z=r*h+a*l+n*c-i*o,this._w=a*h-n*o-i*c-r*l,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,i=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+i*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=i,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*i+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let l=Math.sqrt(c),h=Math.atan2(l,o),u=Math.sin((1-e)*h)/l,d=Math.sin(e*h)/l;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=i*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),i=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(i*Math.sin(t),i*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class s{constructor(t=0,e=0,n=0){s.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(cc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(cc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*i,this.y=r[1]*e+r[4]*n+r[7]*i,this.z=r[2]*e+r[5]*n+r[8]*i,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,i=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*i+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*i+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*i+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,i=this.z,r=t.x,a=t.y,o=t.z,c=t.w,l=2*(a*i-o*n),h=2*(o*e-r*i),u=2*(r*n-a*e);return this.x=e+c*l+a*u-o*h,this.y=n+c*h+o*l-r*u,this.z=i+c*u+r*h-a*l,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,i=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*i,this.y=r[1]*e+r[5]*n+r[9]*i,this.z=r[2]*e+r[6]*n+r[10]*i,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,i=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=i*c-r*o,this.y=r*a-n*c,this.z=n*o-i*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Rr.copy(this).projectOnVector(t),this.sub(Rr)}reflect(t){return this.sub(Rr.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,i=this.z-t.z;return e*e+n*n+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let i=Math.sin(e)*t;return this.x=i*Math.sin(n),this.y=Math.cos(e)*t,this.z=i*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),i=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=i,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Rr=new D,cc=new en,bn=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(je.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(je.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=je.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,je):je.fromBufferAttribute(r,a),je.applyMatrix4(t.matrixWorld),this.expandByPoint(je);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ls.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ls.copy(n.boundingBox)),ls.applyMatrix4(t.matrixWorld),this.union(ls)}let i=t.children;for(let r=0,a=i.length;r<a;r++)this.expandByObject(i[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,je),je.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Bi),hs.subVectors(this.max,Bi),hi.subVectors(t.a,Bi),ui.subVectors(t.b,Bi),di.subVectors(t.c,Bi),wn.subVectors(ui,hi),Tn.subVectors(di,ui),Gn.subVectors(hi,di);let e=[0,-wn.z,wn.y,0,-Tn.z,Tn.y,0,-Gn.z,Gn.y,wn.z,0,-wn.x,Tn.z,0,-Tn.x,Gn.z,0,-Gn.x,-wn.y,wn.x,0,-Tn.y,Tn.x,0,-Gn.y,Gn.x,0];return!Vr(e,hi,ui,di,hs)||(e=[1,0,0,0,1,0,0,0,1],!Vr(e,hi,ui,di,hs))?!1:(us.crossVectors(wn,Tn),e=[us.x,us.y,us.z],Vr(e,hi,ui,di,hs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,je).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(je).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(pn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),pn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),pn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),pn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),pn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),pn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),pn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),pn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(pn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},pn=[new D,new D,new D,new D,new D,new D,new D,new D],je=new D,ls=new bn,hi=new D,ui=new D,di=new D,wn=new D,Tn=new D,Gn=new D,Bi=new D,hs=new D,us=new D,Wn=new D;function Vr(s,t,e,n,i){for(let r=0,a=s.length-3;r<=a;r+=3){Wn.fromArray(s,r);let o=i.x*Math.abs(Wn.x)+i.y*Math.abs(Wn.y)+i.z*Math.abs(Wn.z),c=t.dot(Wn),l=e.dot(Wn),h=n.dot(Wn);if(Math.max(-Math.max(c,l,h),Math.min(c,l,h))>o)return!1}return!0}var Dh=new bn,Hi=new D,Pr=new D,kn=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Dh.setFromPoints(t).getCenter(n);let i=0;for(let r=0,a=t.length;r<a;r++)i=Math.max(i,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(i),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Hi.subVectors(t,this.center);let e=Hi.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),i=(n-this.radius)*.5;this.center.addScaledVector(Hi,i/n),this.radius+=i}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Pr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Hi.copy(t.center).add(Pr)),this.expandByPoint(Hi.copy(t.center).sub(Pr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},gn=new D,Lr=new D,ds=new D,Rn=new D,Ur=new D,fs=new D,Dr=new D,Hs=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,gn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=gn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(gn.copy(this.origin).addScaledVector(this.direction,e),gn.distanceToSquared(t))}distanceSqToSegment(t,e,n,i){Lr.copy(t).add(e).multiplyScalar(.5),ds.copy(e).sub(t).normalize(),Rn.copy(this.origin).sub(Lr);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ds),o=Rn.dot(this.direction),c=-Rn.dot(ds),l=Rn.lengthSq(),h=Math.abs(1-a*a),u,d,p,m;if(h>0)if(u=a*c-o,d=a*o-c,m=r*h,u>=0)if(d>=-m)if(d<=m){let A=1/h;u*=A,d*=A,p=u*(u+a*d+2*o)+d*(a*u+d+2*c)+l}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;else d<=-m?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l):d<=m?(u=0,d=Math.min(Math.max(-r,-c),r),p=d*(d+2*c)+l):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-c),r),p=-u*u+d*(d+2*c)+l);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*c)+l;return n&&n.copy(this.origin).addScaledVector(this.direction,u),i&&i.copy(Lr).addScaledVector(ds,d),p}intersectSphere(t,e){gn.subVectors(t.center,this.origin);let n=gn.dot(this.direction),i=gn.dot(gn)-n*n,r=t.radius*t.radius;if(i>r)return null;let a=Math.sqrt(r-i),o=n-a,c=n+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,i,r,a,o,c,l=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return l>=0?(n=(t.min.x-d.x)*l,i=(t.max.x-d.x)*l):(n=(t.max.x-d.x)*l,i=(t.min.x-d.x)*l),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),n>a||r>i||((r>n||isNaN(n))&&(n=r),(a<i||isNaN(i))&&(i=a),u>=0?(o=(t.min.z-d.z)*u,c=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,c=(t.min.z-d.z)*u),n>c||o>i)||((o>n||n!==n)&&(n=o),(c<i||i!==i)&&(i=c),i<0)?null:this.at(n>=0?n:i,e)}intersectsBox(t){return this.intersectBox(t,gn)!==null}intersectTriangle(t,e,n,i,r){Ur.subVectors(e,t),fs.subVectors(n,t),Dr.crossVectors(Ur,fs);let a=this.direction.dot(Dr),o;if(a>0){if(i)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Rn.subVectors(this.origin,t);let c=o*this.direction.dot(fs.crossVectors(Rn,fs));if(c<0)return null;let l=o*this.direction.dot(Ur.cross(Rn));if(l<0||c+l>a)return null;let h=-o*Rn.dot(Dr);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ee=class s{constructor(t,e,n,i,r,a,o,c,l,h,u,d,p,m,A,g){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,i,r,a,o,c,l,h,u,d,p,m,A,g)}set(t,e,n,i,r,a,o,c,l,h,u,d,p,m,A,g){let f=this.elements;return f[0]=t,f[4]=e,f[8]=n,f[12]=i,f[1]=r,f[5]=a,f[9]=o,f[13]=c,f[2]=l,f[6]=h,f[10]=u,f[14]=d,f[3]=p,f[7]=m,f[11]=A,f[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,i=1/fi.setFromMatrixColumn(t,0).length(),r=1/fi.setFromMatrixColumn(t,1).length(),a=1/fi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*i,e[1]=n[1]*i,e[2]=n[2]*i,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,i=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),c=Math.cos(i),l=Math.sin(i),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,m=o*h,A=o*u;e[0]=c*h,e[4]=-c*u,e[8]=l,e[1]=p+m*l,e[5]=d-A*l,e[9]=-o*c,e[2]=A-d*l,e[6]=m+p*l,e[10]=a*c}else if(t.order==="YXZ"){let d=c*h,p=c*u,m=l*h,A=l*u;e[0]=d+A*o,e[4]=m*o-p,e[8]=a*l,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-m,e[6]=A+d*o,e[10]=a*c}else if(t.order==="ZXY"){let d=c*h,p=c*u,m=l*h,A=l*u;e[0]=d-A*o,e[4]=-a*u,e[8]=m+p*o,e[1]=p+m*o,e[5]=a*h,e[9]=A-d*o,e[2]=-a*l,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let d=a*h,p=a*u,m=o*h,A=o*u;e[0]=c*h,e[4]=m*l-p,e[8]=d*l+A,e[1]=c*u,e[5]=A*l+d,e[9]=p*l-m,e[2]=-l,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let d=a*c,p=a*l,m=o*c,A=o*l;e[0]=c*h,e[4]=A-d*u,e[8]=m*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-l*h,e[6]=p*u+m,e[10]=d-A*u}else if(t.order==="XZY"){let d=a*c,p=a*l,m=o*c,A=o*l;e[0]=c*h,e[4]=-u,e[8]=l*h,e[1]=d*u+A,e[5]=a*h,e[9]=p*u-m,e[2]=m*u-p,e[6]=o*h,e[10]=A*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(qh,t,Nh)}lookAt(t,e,n){let i=this.elements;return Oe.subVectors(t,e),Oe.lengthSq()===0&&(Oe.z=1),Oe.normalize(),Vn.crossVectors(n,Oe),Vn.lengthSq()===0&&(Math.abs(n.z)===1?Oe.x+=1e-4:Oe.z+=1e-4,Oe.normalize(),Vn.crossVectors(n,Oe)),Vn.normalize(),ps.crossVectors(Oe,Vn),i[0]=Vn.x,i[4]=ps.x,i[8]=Oe.x,i[1]=Vn.y,i[5]=ps.y,i[9]=Oe.y,i[2]=Vn.z,i[6]=ps.z,i[10]=Oe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,i=e.elements,r=this.elements,a=n[0],o=n[4],c=n[8],l=n[12],h=n[1],u=n[5],d=n[9],p=n[13],m=n[2],A=n[6],g=n[10],f=n[14],v=n[3],C=n[7],x=n[11],w=n[15],S=i[0],E=i[4],T=i[8],M=i[12],_=i[1],R=i[5],k=i[9],N=i[13],H=i[2],Z=i[6],G=i[10],$=i[14],O=i[3],st=i[7],dt=i[11],It=i[15];return r[0]=a*S+o*_+c*H+l*O,r[4]=a*E+o*R+c*Z+l*st,r[8]=a*T+o*k+c*G+l*dt,r[12]=a*M+o*N+c*$+l*It,r[1]=h*S+u*_+d*H+p*O,r[5]=h*E+u*R+d*Z+p*st,r[9]=h*T+u*k+d*G+p*dt,r[13]=h*M+u*N+d*$+p*It,r[2]=m*S+A*_+g*H+f*O,r[6]=m*E+A*R+g*Z+f*st,r[10]=m*T+A*k+g*G+f*dt,r[14]=m*M+A*N+g*$+f*It,r[3]=v*S+C*_+x*H+w*O,r[7]=v*E+C*R+x*Z+w*st,r[11]=v*T+C*k+x*G+w*dt,r[15]=v*M+C*N+x*$+w*It,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],i=t[8],r=t[12],a=t[1],o=t[5],c=t[9],l=t[13],h=t[2],u=t[6],d=t[10],p=t[14],m=t[3],A=t[7],g=t[11],f=t[15];return m*(+r*c*u-i*l*u-r*o*d+n*l*d+i*o*p-n*c*p)+A*(+e*c*p-e*l*d+r*a*d-i*a*p+i*l*h-r*c*h)+g*(+e*l*u-e*o*p-r*a*u+n*a*p+r*o*h-n*l*h)+f*(-i*o*h-e*c*u+e*o*d+i*a*u-n*a*d+n*c*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let i=this.elements;return t.isVector3?(i[12]=t.x,i[13]=t.y,i[14]=t.z):(i[12]=t,i[13]=e,i[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],i=t[2],r=t[3],a=t[4],o=t[5],c=t[6],l=t[7],h=t[8],u=t[9],d=t[10],p=t[11],m=t[12],A=t[13],g=t[14],f=t[15],v=u*g*l-A*d*l+A*c*p-o*g*p-u*c*f+o*d*f,C=m*d*l-h*g*l-m*c*p+a*g*p+h*c*f-a*d*f,x=h*A*l-m*u*l+m*o*p-a*A*p-h*o*f+a*u*f,w=m*u*c-h*A*c-m*o*d+a*A*d+h*o*g-a*u*g,S=e*v+n*C+i*x+r*w;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=v*E,t[1]=(A*d*r-u*g*r-A*i*p+n*g*p+u*i*f-n*d*f)*E,t[2]=(o*g*r-A*c*r+A*i*l-n*g*l-o*i*f+n*c*f)*E,t[3]=(u*c*r-o*d*r-u*i*l+n*d*l+o*i*p-n*c*p)*E,t[4]=C*E,t[5]=(h*g*r-m*d*r+m*i*p-e*g*p-h*i*f+e*d*f)*E,t[6]=(m*c*r-a*g*r-m*i*l+e*g*l+a*i*f-e*c*f)*E,t[7]=(a*d*r-h*c*r+h*i*l-e*d*l-a*i*p+e*c*p)*E,t[8]=x*E,t[9]=(m*u*r-h*A*r-m*n*p+e*A*p+h*n*f-e*u*f)*E,t[10]=(a*A*r-m*o*r+m*n*l-e*A*l-a*n*f+e*o*f)*E,t[11]=(h*o*r-a*u*r-h*n*l+e*u*l+a*n*p-e*o*p)*E,t[12]=w*E,t[13]=(h*A*i-m*u*i+m*n*d-e*A*d-h*n*g+e*u*g)*E,t[14]=(m*o*i-a*A*i-m*n*c+e*A*c+a*n*g-e*o*g)*E,t[15]=(a*u*i-h*o*i+h*n*c-e*u*c-a*n*d+e*o*d)*E,this}scale(t){let e=this.elements,n=t.x,i=t.y,r=t.z;return e[0]*=n,e[4]*=i,e[8]*=r,e[1]*=n,e[5]*=i,e[9]*=r,e[2]*=n,e[6]*=i,e[10]*=r,e[3]*=n,e[7]*=i,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],i=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,i))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),i=Math.sin(e),r=1-n,a=t.x,o=t.y,c=t.z,l=r*a,h=r*o;return this.set(l*a+n,l*o-i*c,l*c+i*o,0,l*o+i*c,h*o+n,h*c-i*a,0,l*c-i*o,h*c+i*a,r*c*c+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,i,r,a){return this.set(1,n,r,0,t,1,a,0,e,i,1,0,0,0,0,1),this}compose(t,e,n){let i=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,l=r+r,h=a+a,u=o+o,d=r*l,p=r*h,m=r*u,A=a*h,g=a*u,f=o*u,v=c*l,C=c*h,x=c*u,w=n.x,S=n.y,E=n.z;return i[0]=(1-(A+f))*w,i[1]=(p+x)*w,i[2]=(m-C)*w,i[3]=0,i[4]=(p-x)*S,i[5]=(1-(d+f))*S,i[6]=(g+v)*S,i[7]=0,i[8]=(m+C)*E,i[9]=(g-v)*E,i[10]=(1-(d+A))*E,i[11]=0,i[12]=t.x,i[13]=t.y,i[14]=t.z,i[15]=1,this}decompose(t,e,n){let i=this.elements,r=fi.set(i[0],i[1],i[2]).length(),a=fi.set(i[4],i[5],i[6]).length(),o=fi.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),t.x=i[12],t.y=i[13],t.z=i[14],Qe.copy(this);let l=1/r,h=1/a,u=1/o;return Qe.elements[0]*=l,Qe.elements[1]*=l,Qe.elements[2]*=l,Qe.elements[4]*=h,Qe.elements[5]*=h,Qe.elements[6]*=h,Qe.elements[8]*=u,Qe.elements[9]*=u,Qe.elements[10]*=u,e.setFromRotationMatrix(Qe),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,i,r,a,o=yn){let c=this.elements,l=2*r/(e-t),h=2*r/(n-i),u=(e+t)/(e-t),d=(n+i)/(n-i),p,m;if(o===yn)p=-(a+r)/(a-r),m=-2*a*r/(a-r);else if(o===ks)p=-a/(a-r),m=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=l,c[4]=0,c[8]=u,c[12]=0,c[1]=0,c[5]=h,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,i,r,a,o=yn){let c=this.elements,l=1/(e-t),h=1/(n-i),u=1/(a-r),d=(e+t)*l,p=(n+i)*h,m,A;if(o===yn)m=(a+r)*u,A=-2*u;else if(o===ks)m=r*u,A=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*l,c[4]=0,c[8]=0,c[12]=-d,c[1]=0,c[5]=2*h,c[9]=0,c[13]=-p,c[2]=0,c[6]=0,c[10]=A,c[14]=-m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let i=0;i<16;i++)if(e[i]!==n[i])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},fi=new D,Qe=new ee,qh=new D(0,0,0),Nh=new D(1,1,1),Vn=new D,ps=new D,Oe=new D,lc=new ee,hc=new en,Ke=class s{constructor(t=0,e=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=i}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,i=this._order){return this._x=t,this._y=e,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let i=t.elements,r=i[0],a=i[4],o=i[8],c=i[1],l=i[5],h=i[9],u=i[2],d=i[6],p=i[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,l),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(c,l)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,l)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,l));break;case"YZX":this._z=Math.asin(Ve(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-h,l),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,l),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return hc.setFromEuler(this),this.setFromQuaternion(hc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ke.DEFAULT_ORDER="XYZ";var Gs=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},zh=0,uc=new D,pi=new en,mn=new ee,gs=new D,Gi=new D,kh=new D,Fh=new en,dc=new D(1,0,0),fc=new D(0,1,0),pc=new D(0,0,1),gc={type:"added"},Oh={type:"removed"},gi={type:"childadded",child:null},qr={type:"childremoved",child:null},ye=class s extends zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:zh++}),this.uuid=is(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let t=new D,e=new Ke,n=new en,i=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new ee},normalMatrix:{value:new Ut}}),this.matrix=new ee,this.matrixWorld=new ee,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gs,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.multiply(pi),this}rotateOnWorldAxis(t,e){return pi.setFromAxisAngle(t,e),this.quaternion.premultiply(pi),this}rotateX(t){return this.rotateOnAxis(dc,t)}rotateY(t){return this.rotateOnAxis(fc,t)}rotateZ(t){return this.rotateOnAxis(pc,t)}translateOnAxis(t,e){return uc.copy(t).applyQuaternion(this.quaternion),this.position.add(uc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(dc,t)}translateY(t){return this.translateOnAxis(fc,t)}translateZ(t){return this.translateOnAxis(pc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?gs.copy(t):gs.set(t,e,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Gi.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mn.lookAt(Gi,gs,this.up):mn.lookAt(gs,Gi,this.up),this.quaternion.setFromRotationMatrix(mn),i&&(mn.extractRotation(i.matrixWorld),pi.setFromRotationMatrix(mn),this.quaternion.premultiply(pi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(gc),gi.child=t,this.dispatchEvent(gi),gi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Oh),qr.child=t,this.dispatchEvent(qr),qr.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mn.multiply(t.parent.matrixWorld)),t.applyMatrix4(mn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(gc),gi.child=t,this.dispatchEvent(gi),gi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,i=this.children.length;n<i;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,t,kh),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gi,Fh,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,i=e.length;n<i;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let i=this.children;for(let r=0,a=i.length;r<a;r++)i[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),i.maxInstanceCount=this._maxInstanceCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(i.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let l=0,h=c.length;l<h;l++){let u=c[l];r(t.shapes,u)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,l=this.material.length;c<l;c++)o.push(r(t.materials,this.material[c]));i.material=o}else i.material=r(t.materials,this.material);if(this.children.length>0){i.children=[];for(let o=0;o<this.children.length;o++)i.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){i.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];i.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),l=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),m=a(t.nodes);o.length>0&&(n.geometries=o),c.length>0&&(n.materials=c),l.length>0&&(n.textures=l),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),m.length>0&&(n.nodes=m)}return n.object=i,n;function a(o){let c=[];for(let l in o){let h=o[l];delete h.metadata,c.push(h)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let i=t.children[n];this.add(i.clone())}return this}};ye.DEFAULT_UP=new D(0,1,0);ye.DEFAULT_MATRIX_AUTO_UPDATE=!0;ye.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var $e=new D,An=new D,Nr=new D,xn=new D,mi=new D,Ai=new D,mc=new D,zr=new D,kr=new D,Fr=new D,Or=new fe,Br=new fe,Hr=new fe,Qn=class s{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,i){i.subVectors(n,e),$e.subVectors(t,e),i.cross($e);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(t,e,n,i,r){$e.subVectors(i,e),An.subVectors(n,e),Nr.subVectors(t,e);let a=$e.dot($e),o=$e.dot(An),c=$e.dot(Nr),l=An.dot(An),h=An.dot(Nr),u=a*l-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(l*c-o*h)*d,m=(a*h-o*c)*d;return r.set(1-p-m,m,p)}static containsPoint(t,e,n,i){return this.getBarycoord(t,e,n,i,xn)===null?!1:xn.x>=0&&xn.y>=0&&xn.x+xn.y<=1}static getInterpolation(t,e,n,i,r,a,o,c){return this.getBarycoord(t,e,n,i,xn)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,xn.x),c.addScaledVector(a,xn.y),c.addScaledVector(o,xn.z),c)}static getInterpolatedAttribute(t,e,n,i,r,a){return Or.setScalar(0),Br.setScalar(0),Hr.setScalar(0),Or.fromBufferAttribute(t,e),Br.fromBufferAttribute(t,n),Hr.fromBufferAttribute(t,i),a.setScalar(0),a.addScaledVector(Or,r.x),a.addScaledVector(Br,r.y),a.addScaledVector(Hr,r.z),a}static isFrontFacing(t,e,n,i){return $e.subVectors(n,e),An.subVectors(t,e),$e.cross(An).dot(i)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,i){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[i]),this}setFromAttributeAndIndices(t,e,n,i){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,i),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return $e.subVectors(this.c,this.b),An.subVectors(this.a,this.b),$e.cross(An).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return s.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return s.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,i,r){return s.getInterpolation(t,this.a,this.b,this.c,e,n,i,r)}containsPoint(t){return s.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return s.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,i=this.b,r=this.c,a,o;mi.subVectors(i,n),Ai.subVectors(r,n),zr.subVectors(t,n);let c=mi.dot(zr),l=Ai.dot(zr);if(c<=0&&l<=0)return e.copy(n);kr.subVectors(t,i);let h=mi.dot(kr),u=Ai.dot(kr);if(h>=0&&u<=h)return e.copy(i);let d=c*u-h*l;if(d<=0&&c>=0&&h<=0)return a=c/(c-h),e.copy(n).addScaledVector(mi,a);Fr.subVectors(t,r);let p=mi.dot(Fr),m=Ai.dot(Fr);if(m>=0&&p<=m)return e.copy(r);let A=p*l-c*m;if(A<=0&&l>=0&&m<=0)return o=l/(l-m),e.copy(n).addScaledVector(Ai,o);let g=h*m-p*u;if(g<=0&&u-h>=0&&p-m>=0)return mc.subVectors(r,i),o=(u-h)/(u-h+(p-m)),e.copy(i).addScaledVector(mc,o);let f=1/(g+A+d);return a=A*f,o=d*f,e.copy(n).addScaledVector(mi,a).addScaledVector(Ai,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},dl={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Pn={h:0,s:0,l:0},ms={h:0,s:0,l:0};function Gr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}var Nt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let i=t;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Re){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Xt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,i=Xt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Xt.toWorkingColorSpace(this,i),this}setHSL(t,e,n,i=Xt.workingColorSpace){if(t=wh(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Gr(a,r,t+1/3),this.g=Gr(a,r,t),this.b=Gr(a,r,t-1/3)}return Xt.toWorkingColorSpace(this,i),this}setStyle(t,e=Re){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=i[1],o=i[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=i[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Re){let n=dl[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=_n(t.r),this.g=_n(t.g),this.b=_n(t.b),this}copyLinearToSRGB(t){return this.r=Si(t.r),this.g=Si(t.g),this.b=Si(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Re){return Xt.fromWorkingColorSpace(Se.copy(this),t),Math.round(Ve(Se.r*255,0,255))*65536+Math.round(Ve(Se.g*255,0,255))*256+Math.round(Ve(Se.b*255,0,255))}getHexString(t=Re){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Xt.workingColorSpace){Xt.fromWorkingColorSpace(Se.copy(this),e);let n=Se.r,i=Se.g,r=Se.b,a=Math.max(n,i,r),o=Math.min(n,i,r),c,l,h=(o+a)/2;if(o===a)c=0,l=0;else{let u=a-o;switch(l=h<=.5?u/(a+o):u/(2-a-o),a){case n:c=(i-r)/u+(i<r?6:0);break;case i:c=(r-n)/u+2;break;case r:c=(n-i)/u+4;break}c/=6}return t.h=c,t.s=l,t.l=h,t}getRGB(t,e=Xt.workingColorSpace){return Xt.fromWorkingColorSpace(Se.copy(this),e),t.r=Se.r,t.g=Se.g,t.b=Se.b,t}getStyle(t=Re){Xt.fromWorkingColorSpace(Se.copy(this),t);let e=Se.r,n=Se.g,i=Se.b;return t!==Re?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(t,e,n){return this.getHSL(Pn),this.setHSL(Pn.h+t,Pn.s+e,Pn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Pn),t.getHSL(ms);let n=Er(Pn.h,ms.h,e),i=Er(Pn.s,ms.s,e),r=Er(Pn.l,ms.l,e);return this.setHSL(n,i,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,i=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*i,this.g=r[1]*e+r[4]*n+r[7]*i,this.b=r[2]*e+r[5]*n+r[8]*i,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Se=new Nt;Nt.NAMES=dl;var Bh=0,Fn=class extends zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Bh++}),this.uuid=is(),this.name="",this.blending=Mi,this.side=Nn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ea,this.blendDst=na,this.blendEquation=jn,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Nt(0,0,0),this.blendAlpha=0,this.depthFunc=wi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=$o,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ci,this.stencilZFail=ci,this.stencilZPass=ci,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let i=this[e];if(i===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Mi&&(n.blending=this.blending),this.side!==Nn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==ea&&(n.blendSrc=this.blendSrc),this.blendDst!==na&&(n.blendDst=this.blendDst),this.blendEquation!==jn&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==wi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==$o&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ci&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ci&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ci&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=i(t.textures),a=i(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let i=e.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Ee=class extends Fn{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var me=new D,As=new Vt,Ae=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=tc,this.updateRanges=[],this.gpuType=cn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[t+i]=e.array[n+i];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)As.fromBufferAttribute(this,e),As.applyMatrix3(t),this.setXY(e,As.x,As.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix3(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyMatrix4(t),this.setXYZ(e,me.x,me.y,me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.applyNormalMatrix(t),this.setXYZ(e,me.x,me.y,me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)me.fromBufferAttribute(this,e),me.transformDirection(t),this.setXYZ(e,me.x,me.y,me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Oi(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=De(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Oi(e,this.array)),e}setX(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Oi(e,this.array)),e}setY(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Oi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Oi(e,this.array)),e}setW(t,e){return this.normalized&&(e=De(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,i){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this}setXYZW(t,e,n,i,r){return t*=this.itemSize,this.normalized&&(e=De(e,this.array),n=De(n,this.array),i=De(i,this.array),r=De(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=i,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==tc&&(t.usage=this.usage),t}};var Ws=class extends Ae{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Xs=class extends Ae{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var $t=class extends Ae{constructor(t,e,n){super(new Float32Array(t),e,n)}},Hh=0,Xe=new ee,Wr=new ye,xi=new D,Be=new bn,Wi=new bn,Ce=new D,_e=class s extends zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hh++}),this.uuid=is(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ul(t)?Xs:Ws)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ut().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(t),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xe.makeRotationFromQuaternion(t),this.applyMatrix4(Xe),this}rotateX(t){return Xe.makeRotationX(t),this.applyMatrix4(Xe),this}rotateY(t){return Xe.makeRotationY(t),this.applyMatrix4(Xe),this}rotateZ(t){return Xe.makeRotationZ(t),this.applyMatrix4(Xe),this}translate(t,e,n){return Xe.makeTranslation(t,e,n),this.applyMatrix4(Xe),this}scale(t,e,n){return Xe.makeScale(t,e,n),this.applyMatrix4(Xe),this}lookAt(t){return Wr.lookAt(t),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(xi).negate(),this.translate(xi.x,xi.y,xi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let i=0,r=t.length;i<r;i++){let a=t[i];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new $t(n,3))}else{for(let n=0,i=e.count;n<i;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new bn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,i=e.length;n<i;n++){let r=e[n];Be.setFromBufferAttribute(r),this.morphTargetsRelative?(Ce.addVectors(this.boundingBox.min,Be.min),this.boundingBox.expandByPoint(Ce),Ce.addVectors(this.boundingBox.max,Be.max),this.boundingBox.expandByPoint(Ce)):(this.boundingBox.expandByPoint(Be.min),this.boundingBox.expandByPoint(Be.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new kn);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Be.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Wi.setFromBufferAttribute(o),this.morphTargetsRelative?(Ce.addVectors(Be.min,Wi.min),Be.expandByPoint(Ce),Ce.addVectors(Be.max,Wi.max),Be.expandByPoint(Ce)):(Be.expandByPoint(Wi.min),Be.expandByPoint(Wi.max))}Be.getCenter(n);let i=0;for(let r=0,a=t.count;r<a;r++)Ce.fromBufferAttribute(t,r),i=Math.max(i,n.distanceToSquared(Ce));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let l=0,h=o.count;l<h;l++)Ce.fromBufferAttribute(o,l),c&&(xi.fromBufferAttribute(t,l),Ce.add(xi)),i=Math.max(i,n.distanceToSquared(Ce))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,i=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ae(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let T=0;T<n.count;T++)o[T]=new D,c[T]=new D;let l=new D,h=new D,u=new D,d=new Vt,p=new Vt,m=new Vt,A=new D,g=new D;function f(T,M,_){l.fromBufferAttribute(n,T),h.fromBufferAttribute(n,M),u.fromBufferAttribute(n,_),d.fromBufferAttribute(r,T),p.fromBufferAttribute(r,M),m.fromBufferAttribute(r,_),h.sub(l),u.sub(l),p.sub(d),m.sub(d);let R=1/(p.x*m.y-m.x*p.y);isFinite(R)&&(A.copy(h).multiplyScalar(m.y).addScaledVector(u,-p.y).multiplyScalar(R),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-m.x).multiplyScalar(R),o[T].add(A),o[M].add(A),o[_].add(A),c[T].add(g),c[M].add(g),c[_].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:t.count}]);for(let T=0,M=v.length;T<M;++T){let _=v[T],R=_.start,k=_.count;for(let N=R,H=R+k;N<H;N+=3)f(t.getX(N+0),t.getX(N+1),t.getX(N+2))}let C=new D,x=new D,w=new D,S=new D;function E(T){w.fromBufferAttribute(i,T),S.copy(w);let M=o[T];C.copy(M),C.sub(w.multiplyScalar(w.dot(M))).normalize(),x.crossVectors(S,M);let R=x.dot(c[T])<0?-1:1;a.setXYZW(T,C.x,C.y,C.z,R)}for(let T=0,M=v.length;T<M;++T){let _=v[T],R=_.start,k=_.count;for(let N=R,H=R+k;N<H;N+=3)E(t.getX(N+0)),E(t.getX(N+1)),E(t.getX(N+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Ae(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let i=new D,r=new D,a=new D,o=new D,c=new D,l=new D,h=new D,u=new D;if(t)for(let d=0,p=t.count;d<p;d+=3){let m=t.getX(d+0),A=t.getX(d+1),g=t.getX(d+2);i.fromBufferAttribute(e,m),r.fromBufferAttribute(e,A),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),o.fromBufferAttribute(n,m),c.fromBufferAttribute(n,A),l.fromBufferAttribute(n,g),o.add(h),c.add(h),l.add(h),n.setXYZ(m,o.x,o.y,o.z),n.setXYZ(A,c.x,c.y,c.z),n.setXYZ(g,l.x,l.y,l.z)}else for(let d=0,p=e.count;d<p;d+=3)i.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(i,r),h.cross(u),n.setXYZ(d+0,h.x,h.y,h.z),n.setXYZ(d+1,h.x,h.y,h.z),n.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ce.fromBufferAttribute(t,e),Ce.normalize(),t.setXYZ(e,Ce.x,Ce.y,Ce.z)}toNonIndexed(){function t(o,c){let l=o.array,h=o.itemSize,u=o.normalized,d=new l.constructor(c.length*h),p=0,m=0;for(let A=0,g=c.length;A<g;A++){o.isInterleavedBufferAttribute?p=c[A]*o.data.stride+o.offset:p=c[A]*h;for(let f=0;f<h;f++)d[m++]=l[p++]}return new Ae(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new s,n=this.index.array,i=this.attributes;for(let o in i){let c=i[o],l=t(c,n);e.setAttribute(o,l)}let r=this.morphAttributes;for(let o in r){let c=[],l=r[o];for(let h=0,u=l.length;h<u;h++){let d=l[h],p=t(d,n);c.push(p)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let l=a[o];e.addGroup(l.start,l.count,l.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let l in c)c[l]!==void 0&&(t[l]=c[l]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let c in n){let l=n[c];t.data.attributes[c]=l.toJSON(t.data)}let i={},r=!1;for(let c in this.morphAttributes){let l=this.morphAttributes[c],h=[];for(let u=0,d=l.length;u<d;u++){let p=l[u];h.push(p.toJSON(t.data))}h.length>0&&(i[c]=h,r=!0)}r&&(t.data.morphAttributes=i,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let i=t.attributes;for(let l in i){let h=i[l];this.setAttribute(l,h.clone(e))}let r=t.morphAttributes;for(let l in r){let h=[],u=r[l];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[l]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let l=0,h=a.length;l<h;l++){let u=a[l];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ac=new ee,Xn=new Hs,xs=new kn,xc=new D,vs=new D,Cs=new D,ys=new D,Xr=new D,_s=new D,vc=new D,Is=new D,Yt=class extends ye{constructor(t=new _e,e=new Ee){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(i,t);let o=this.morphTargetInfluences;if(r&&o){_s.set(0,0,0);for(let c=0,l=r.length;c<l;c++){let h=o[c],u=r[c];h!==0&&(Xr.fromBufferAttribute(u,t),a?_s.addScaledVector(Xr,h):_s.addScaledVector(Xr.sub(e),h))}e.add(_s)}return e}raycast(t,e){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xs.copy(n.boundingSphere),xs.applyMatrix4(r),Xn.copy(t.ray).recast(t.near),!(xs.containsPoint(Xn.origin)===!1&&(Xn.intersectSphere(xs,xc)===null||Xn.origin.distanceToSquared(xc)>(t.far-t.near)**2))&&(Ac.copy(r).invert(),Xn.copy(t.ray).applyMatrix4(Ac),!(n.boundingBox!==null&&Xn.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Xn)))}_computeIntersections(t,e,n){let i,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,l=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),C=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,w=C;x<w;x+=3){let S=o.getX(x),E=o.getX(x+1),T=o.getX(x+2);i=Ms(this,f,t,n,l,h,u,S,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(o.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let v=o.getX(g),C=o.getX(g+1),x=o.getX(g+2);i=Ms(this,a,t,n,l,h,u,v,C,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}else if(c!==void 0)if(Array.isArray(a))for(let m=0,A=d.length;m<A;m++){let g=d[m],f=a[g.materialIndex],v=Math.max(g.start,p.start),C=Math.min(c.count,Math.min(g.start+g.count,p.start+p.count));for(let x=v,w=C;x<w;x+=3){let S=x,E=x+1,T=x+2;i=Ms(this,f,t,n,l,h,u,S,E,T),i&&(i.faceIndex=Math.floor(x/3),i.face.materialIndex=g.materialIndex,e.push(i))}}else{let m=Math.max(0,p.start),A=Math.min(c.count,p.start+p.count);for(let g=m,f=A;g<f;g+=3){let v=g,C=g+1,x=g+2;i=Ms(this,a,t,n,l,h,u,v,C,x),i&&(i.faceIndex=Math.floor(g/3),e.push(i))}}}};function Gh(s,t,e,n,i,r,a,o){let c;if(t.side===qe?c=n.intersectTriangle(a,r,i,!0,o):c=n.intersectTriangle(i,r,a,t.side===Nn,o),c===null)return null;Is.copy(o),Is.applyMatrix4(s.matrixWorld);let l=e.ray.origin.distanceTo(Is);return l<e.near||l>e.far?null:{distance:l,point:Is.clone(),object:s}}function Ms(s,t,e,n,i,r,a,o,c,l){s.getVertexPosition(o,vs),s.getVertexPosition(c,Cs),s.getVertexPosition(l,ys);let h=Gh(s,t,e,n,vs,Cs,ys,vc);if(h){let u=new D;Qn.getBarycoord(vc,vs,Cs,ys,u),i&&(h.uv=Qn.getInterpolatedAttribute(i,o,c,l,u,new Vt)),r&&(h.uv1=Qn.getInterpolatedAttribute(r,o,c,l,u,new Vt)),a&&(h.normal=Qn.getInterpolatedAttribute(a,o,c,l,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:c,c:l,normal:new D,materialIndex:0};Qn.getNormal(vs,Cs,ys,d.normal),h.face=d,h.barycoord=u}return h}var ii=class s extends _e{constructor(t=1,e=1,n=1,i=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:i,heightSegments:r,depthSegments:a};let o=this;i=Math.floor(i),r=Math.floor(r),a=Math.floor(a);let c=[],l=[],h=[],u=[],d=0,p=0;m("z","y","x",-1,-1,n,e,t,a,r,0),m("z","y","x",1,-1,n,e,-t,a,r,1),m("x","z","y",1,1,t,n,e,i,a,2),m("x","z","y",1,-1,t,n,-e,i,a,3),m("x","y","z",1,-1,t,e,n,i,r,4),m("x","y","z",-1,-1,t,e,-n,i,r,5),this.setIndex(c),this.setAttribute("position",new $t(l,3)),this.setAttribute("normal",new $t(h,3)),this.setAttribute("uv",new $t(u,2));function m(A,g,f,v,C,x,w,S,E,T,M){let _=x/E,R=w/T,k=x/2,N=w/2,H=S/2,Z=E+1,G=T+1,$=0,O=0,st=new D;for(let dt=0;dt<G;dt++){let It=dt*R-N;for(let kt=0;kt<Z;kt++){let ie=kt*_-k;st[A]=ie*v,st[g]=It*C,st[f]=H,l.push(st.x,st.y,st.z),st[A]=0,st[g]=0,st[f]=S>0?1:-1,h.push(st.x,st.y,st.z),u.push(kt/E),u.push(1-dt/T),$+=1}}for(let dt=0;dt<T;dt++)for(let It=0;It<E;It++){let kt=d+It+Z*dt,ie=d+It+Z*(dt+1),X=d+(It+1)+Z*(dt+1),et=d+(It+1)+Z*dt;c.push(kt,ie,et),c.push(ie,X,et),O+=6}o.addGroup(p,O,M),p+=O,d+=$}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Li(s){let t={};for(let e in s){t[e]={};for(let n in s[e]){let i=s[e][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=i.clone():Array.isArray(i)?t[e][n]=i.slice():t[e][n]=i}}return t}function Te(s){let t={};for(let e=0;e<s.length;e++){let n=Li(s[e]);for(let i in n)t[i]=n[i]}return t}function Wh(s){let t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function fl(s){let t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Xt.workingColorSpace}var Xh={clone:Li,merge:Te},Yh=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Kh=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ln=class extends Fn{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Yh,this.fragmentShader=Kh,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Li(t.uniforms),this.uniformsGroups=Wh(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let i in this.uniforms){let a=this.uniforms[i].value;a&&a.isTexture?e.uniforms[i]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[i]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[i]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[i]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[i]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[i]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[i]={type:"m4",value:a.toArray()}:e.uniforms[i]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},Ys=class extends ye{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ee,this.projectionMatrix=new ee,this.projectionMatrixInverse=new ee,this.coordinateSystem=yn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ln=new D,Cc=new Vt,yc=new Vt,Pe=class extends Ys{constructor(t=50,e=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Fa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Sr*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Fa*2*Math.atan(Math.tan(Sr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Ln.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z),Ln.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ln.x,Ln.y).multiplyScalar(-t/Ln.z)}getViewSize(t,e){return this.getViewBounds(t,Cc,yc),e.subVectors(yc,Cc)}setViewOffset(t,e,n,i,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Sr*.5*this.fov)/this.zoom,n=2*e,i=this.aspect*n,r=-.5*i,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,l=a.fullHeight;r+=a.offsetX*i/c,e-=a.offsetY*n/l,i*=a.width/c,n*=a.height/l}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},vi=-90,Ci=1,Ga=class extends ye{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pe(vi,Ci,t,e);i.layers=this.layers,this.add(i);let r=new Pe(vi,Ci,t,e);r.layers=this.layers,this.add(r);let a=new Pe(vi,Ci,t,e);a.layers=this.layers,this.add(a);let o=new Pe(vi,Ci,t,e);o.layers=this.layers,this.add(o);let c=new Pe(vi,Ci,t,e);c.layers=this.layers,this.add(c);let l=new Pe(vi,Ci,t,e);l.layers=this.layers,this.add(l)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,i,r,a,o,c]=e;for(let l of e)this.remove(l);if(t===yn)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===ks)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let l of e)this.add(l),l.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,l,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),m=t.xr.enabled;t.xr.enabled=!1;let A=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,i),t.render(e,r),t.setRenderTarget(n,1,i),t.render(e,a),t.setRenderTarget(n,2,i),t.render(e,o),t.setRenderTarget(n,3,i),t.render(e,c),t.setRenderTarget(n,4,i),t.render(e,l),n.texture.generateMipmaps=A,t.setRenderTarget(n,5,i),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=m,n.texture.needsPMREMUpdate=!0}},Ks=class extends Ne{constructor(t,e,n,i,r,a,o,c,l,h){t=t!==void 0?t:[],e=e!==void 0?e:Ti,super(t,e,n,i,r,a,o,c,l,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Wa=class extends Mn{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},i=[n,n,n,n,n,n];this.texture=new Ks(i,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:on}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new ii(5,5,5),r=new ln({name:"CubemapFromEquirect",uniforms:Li(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:qe,blending:Dn});r.uniforms.tEquirect.value=e;let a=new Yt(i,r),o=e.minFilter;return e.minFilter===ei&&(e.minFilter=on),new Ga(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,i){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,i);t.setRenderTarget(r)}},Yr=new D,Zh=new D,Jh=new Ut,Cn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,i){return this.normal.set(t,e,n),this.constant=i,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let i=Yr.subVectors(n,e).cross(Zh.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(i,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Yr),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||Jh.getNormalMatrix(t),i=this.coplanarPoint(Yr).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Yn=new kn,bs=new D,$i=class{constructor(t=new Cn,e=new Cn,n=new Cn,i=new Cn,r=new Cn,a=new Cn){this.planes=[t,e,n,i,r,a]}set(t,e,n,i,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(i),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=yn){let n=this.planes,i=t.elements,r=i[0],a=i[1],o=i[2],c=i[3],l=i[4],h=i[5],u=i[6],d=i[7],p=i[8],m=i[9],A=i[10],g=i[11],f=i[12],v=i[13],C=i[14],x=i[15];if(n[0].setComponents(c-r,d-l,g-p,x-f).normalize(),n[1].setComponents(c+r,d+l,g+p,x+f).normalize(),n[2].setComponents(c+a,d+h,g+m,x+v).normalize(),n[3].setComponents(c-a,d-h,g-m,x-v).normalize(),n[4].setComponents(c-o,d-u,g-A,x-C).normalize(),e===yn)n[5].setComponents(c+o,d+u,g+A,x+C).normalize();else if(e===ks)n[5].setComponents(o,u,A,C).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Yn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Yn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Yn)}intersectsSprite(t){return Yn.center.set(0,0,0),Yn.radius=.7071067811865476,Yn.applyMatrix4(t.matrixWorld),this.intersectsSphere(Yn)}intersectsSphere(t){let e=this.planes,n=t.center,i=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let i=e[n];if(bs.x=i.normal.x>0?t.max.x:t.min.x,bs.y=i.normal.y>0?t.max.y:t.min.y,bs.z=i.normal.z>0?t.max.z:t.min.z,i.distanceToPoint(bs)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pl(){let s=null,t=!1,e=null,n=null;function i(r,a){e(r,a),n=s.requestAnimationFrame(i)}return{start:function(){t!==!0&&e!==null&&(n=s.requestAnimationFrame(i),t=!0)},stop:function(){s.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){s=r}}}function jh(s){let t=new WeakMap;function e(o,c){let l=o.array,h=o.usage,u=l.byteLength,d=s.createBuffer();s.bindBuffer(c,d),s.bufferData(c,l,h),o.onUploadCallback();let p;if(l instanceof Float32Array)p=s.FLOAT;else if(l instanceof Uint16Array)o.isFloat16BufferAttribute?p=s.HALF_FLOAT:p=s.UNSIGNED_SHORT;else if(l instanceof Int16Array)p=s.SHORT;else if(l instanceof Uint32Array)p=s.UNSIGNED_INT;else if(l instanceof Int32Array)p=s.INT;else if(l instanceof Int8Array)p=s.BYTE;else if(l instanceof Uint8Array)p=s.UNSIGNED_BYTE;else if(l instanceof Uint8ClampedArray)p=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+l);return{buffer:d,type:p,bytesPerElement:l.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,c,l){let h=c.array,u=c.updateRanges;if(s.bindBuffer(l,o),u.length===0)s.bufferSubData(l,0,h);else{u.sort((p,m)=>p.start-m.start);let d=0;for(let p=1;p<u.length;p++){let m=u[d],A=u[p];A.start<=m.start+m.count+1?m.count=Math.max(m.count,A.start+A.count-m.start):(++d,u[d]=A)}u.length=d+1;for(let p=0,m=u.length;p<m;p++){let A=u[p];s.bufferSubData(l,A.start*h.BYTES_PER_ELEMENT,h,A.start,A.count)}c.clearUpdateRanges()}c.onUploadCallback()}function i(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let c=t.get(o);c&&(s.deleteBuffer(c.buffer),t.delete(o))}function a(o,c){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let l=t.get(o);if(l===void 0)t.set(o,e(o,c));else if(l.version<o.version){if(l.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(l.buffer,o,c),l.version=o.version}}return{get:i,remove:r,update:a}}var hn=class s extends _e{constructor(t=1,e=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:i};let r=t/2,a=e/2,o=Math.floor(n),c=Math.floor(i),l=o+1,h=c+1,u=t/o,d=e/c,p=[],m=[],A=[],g=[];for(let f=0;f<h;f++){let v=f*d-a;for(let C=0;C<l;C++){let x=C*u-r;m.push(x,-v,0),A.push(0,0,1),g.push(C/o),g.push(1-f/c)}}for(let f=0;f<c;f++)for(let v=0;v<o;v++){let C=v+l*f,x=v+l*(f+1),w=v+1+l*(f+1),S=v+1+l*f;p.push(C,x,S),p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(A,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.width,t.height,t.widthSegments,t.heightSegments)}},Qh=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,$h=`#ifdef USE_ALPHAHASH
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
#endif`,tu=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,eu=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,nu=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,iu=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,su=`#ifdef USE_AOMAP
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
#endif`,ru=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,au=`#ifdef USE_BATCHING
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
#endif`,ou=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,cu=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,lu=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,hu=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,uu=`#ifdef USE_IRIDESCENCE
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
#endif`,du=`#ifdef USE_BUMPMAP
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
#endif`,fu=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,pu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,gu=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,mu=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Au=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,xu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,vu=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Cu=`#if defined( USE_COLOR_ALPHA )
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
#endif`,yu=`#define PI 3.141592653589793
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
} // validated`,_u=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Iu=`vec3 transformedNormal = objectNormal;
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
#endif`,Mu=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,bu=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Su=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Eu=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,wu="gl_FragColor = linearToOutputTexel( gl_FragColor );",Tu=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ru=`#ifdef USE_ENVMAP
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
#endif`,Vu=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Pu=`#ifdef USE_ENVMAP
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
#endif`,Lu=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Uu=`#ifdef USE_ENVMAP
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
#endif`,Du=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qu=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Nu=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,zu=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,ku=`#ifdef USE_GRADIENTMAP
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
}`,Fu=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ou=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Hu=`uniform bool receiveShadow;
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
#endif`,Gu=`#ifdef USE_ENVMAP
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
#endif`,Wu=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Xu=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Yu=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ku=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Zu=`PhysicalMaterial material;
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
#endif`,Ju=`struct PhysicalMaterial {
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
}`,ju=`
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
#endif`,Qu=`#if defined( RE_IndirectDiffuse )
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
#endif`,$u=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,td=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ed=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,nd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,id=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,rd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,ad=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,od=`#if defined( USE_POINTS_UV )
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
#endif`,cd=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,ld=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,hd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,ud=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,dd=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,fd=`#ifdef USE_MORPHTARGETS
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
#endif`,pd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,md=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Ad=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,vd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Cd=`#ifdef USE_NORMALMAP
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
#endif`,yd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,_d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Id=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Md=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,bd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Sd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Ed=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,wd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Td=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Rd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Vd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Pd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Ld=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Ud=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Dd=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,qd=`float getShadowMask() {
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
}`,Nd=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,zd=`#ifdef USE_SKINNING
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
#endif`,kd=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Fd=`#ifdef USE_SKINNING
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
#endif`,Od=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Bd=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Hd=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Gd=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Wd=`#ifdef USE_TRANSMISSION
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
#endif`,Xd=`#ifdef USE_TRANSMISSION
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
#endif`,Yd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Kd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Zd=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Jd=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,jd=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Qd=`uniform sampler2D t2D;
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
}`,$d=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,tf=`#ifdef ENVMAP_TYPE_CUBE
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
}`,ef=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,nf=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,sf=`#include <common>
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
}`,rf=`#if DEPTH_PACKING == 3200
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
}`,af=`#define DISTANCE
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
}`,of=`#define DISTANCE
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
}`,cf=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,lf=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hf=`uniform float scale;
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
}`,uf=`uniform vec3 diffuse;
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
}`,df=`#include <common>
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
}`,ff=`uniform vec3 diffuse;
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
}`,pf=`#define LAMBERT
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
}`,gf=`#define LAMBERT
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
}`,mf=`#define MATCAP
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
}`,Af=`#define MATCAP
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
}`,xf=`#define NORMAL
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
}`,vf=`#define NORMAL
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
}`,Cf=`#define PHONG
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
}`,yf=`#define PHONG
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
}`,_f=`#define STANDARD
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
}`,If=`#define STANDARD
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
}`,Mf=`#define TOON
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
}`,bf=`#define TOON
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
}`,Sf=`uniform float size;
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
}`,Ef=`uniform vec3 diffuse;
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
}`,wf=`#include <common>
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
}`,Tf=`uniform vec3 color;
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
}`,Rf=`uniform float rotation;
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
}`,Vf=`uniform vec3 diffuse;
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
}`,qt={alphahash_fragment:Qh,alphahash_pars_fragment:$h,alphamap_fragment:tu,alphamap_pars_fragment:eu,alphatest_fragment:nu,alphatest_pars_fragment:iu,aomap_fragment:su,aomap_pars_fragment:ru,batching_pars_vertex:au,batching_vertex:ou,begin_vertex:cu,beginnormal_vertex:lu,bsdfs:hu,iridescence_fragment:uu,bumpmap_pars_fragment:du,clipping_planes_fragment:fu,clipping_planes_pars_fragment:pu,clipping_planes_pars_vertex:gu,clipping_planes_vertex:mu,color_fragment:Au,color_pars_fragment:xu,color_pars_vertex:vu,color_vertex:Cu,common:yu,cube_uv_reflection_fragment:_u,defaultnormal_vertex:Iu,displacementmap_pars_vertex:Mu,displacementmap_vertex:bu,emissivemap_fragment:Su,emissivemap_pars_fragment:Eu,colorspace_fragment:wu,colorspace_pars_fragment:Tu,envmap_fragment:Ru,envmap_common_pars_fragment:Vu,envmap_pars_fragment:Pu,envmap_pars_vertex:Lu,envmap_physical_pars_fragment:Gu,envmap_vertex:Uu,fog_vertex:Du,fog_pars_vertex:qu,fog_fragment:Nu,fog_pars_fragment:zu,gradientmap_pars_fragment:ku,lightmap_pars_fragment:Fu,lights_lambert_fragment:Ou,lights_lambert_pars_fragment:Bu,lights_pars_begin:Hu,lights_toon_fragment:Wu,lights_toon_pars_fragment:Xu,lights_phong_fragment:Yu,lights_phong_pars_fragment:Ku,lights_physical_fragment:Zu,lights_physical_pars_fragment:Ju,lights_fragment_begin:ju,lights_fragment_maps:Qu,lights_fragment_end:$u,logdepthbuf_fragment:td,logdepthbuf_pars_fragment:ed,logdepthbuf_pars_vertex:nd,logdepthbuf_vertex:id,map_fragment:sd,map_pars_fragment:rd,map_particle_fragment:ad,map_particle_pars_fragment:od,metalnessmap_fragment:cd,metalnessmap_pars_fragment:ld,morphinstance_vertex:hd,morphcolor_vertex:ud,morphnormal_vertex:dd,morphtarget_pars_vertex:fd,morphtarget_vertex:pd,normal_fragment_begin:gd,normal_fragment_maps:md,normal_pars_fragment:Ad,normal_pars_vertex:xd,normal_vertex:vd,normalmap_pars_fragment:Cd,clearcoat_normal_fragment_begin:yd,clearcoat_normal_fragment_maps:_d,clearcoat_pars_fragment:Id,iridescence_pars_fragment:Md,opaque_fragment:bd,packing:Sd,premultiplied_alpha_fragment:Ed,project_vertex:wd,dithering_fragment:Td,dithering_pars_fragment:Rd,roughnessmap_fragment:Vd,roughnessmap_pars_fragment:Pd,shadowmap_pars_fragment:Ld,shadowmap_pars_vertex:Ud,shadowmap_vertex:Dd,shadowmask_pars_fragment:qd,skinbase_vertex:Nd,skinning_pars_vertex:zd,skinning_vertex:kd,skinnormal_vertex:Fd,specularmap_fragment:Od,specularmap_pars_fragment:Bd,tonemapping_fragment:Hd,tonemapping_pars_fragment:Gd,transmission_fragment:Wd,transmission_pars_fragment:Xd,uv_pars_fragment:Yd,uv_pars_vertex:Kd,uv_vertex:Zd,worldpos_vertex:Jd,background_vert:jd,background_frag:Qd,backgroundCube_vert:$d,backgroundCube_frag:tf,cube_vert:ef,cube_frag:nf,depth_vert:sf,depth_frag:rf,distanceRGBA_vert:af,distanceRGBA_frag:of,equirect_vert:cf,equirect_frag:lf,linedashed_vert:hf,linedashed_frag:uf,meshbasic_vert:df,meshbasic_frag:ff,meshlambert_vert:pf,meshlambert_frag:gf,meshmatcap_vert:mf,meshmatcap_frag:Af,meshnormal_vert:xf,meshnormal_frag:vf,meshphong_vert:Cf,meshphong_frag:yf,meshphysical_vert:_f,meshphysical_frag:If,meshtoon_vert:Mf,meshtoon_frag:bf,points_vert:Sf,points_frag:Ef,shadow_vert:wf,shadow_frag:Tf,sprite_vert:Rf,sprite_frag:Vf},nt={common:{diffuse:{value:new Nt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ut}},envmap:{envMap:{value:null},envMapRotation:{value:new Ut},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ut}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ut}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ut},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ut},normalScale:{value:new Vt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ut},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ut}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ut}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ut}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Nt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Nt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0},uvTransform:{value:new Ut}},sprite:{diffuse:{value:new Nt(16777215)},opacity:{value:1},center:{value:new Vt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ut},alphaMap:{value:null},alphaMapTransform:{value:new Ut},alphaTest:{value:0}}},an={basic:{uniforms:Te([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.fog]),vertexShader:qt.meshbasic_vert,fragmentShader:qt.meshbasic_frag},lambert:{uniforms:Te([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshlambert_vert,fragmentShader:qt.meshlambert_frag},phong:{uniforms:Te([nt.common,nt.specularmap,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)},specular:{value:new Nt(1118481)},shininess:{value:30}}]),vertexShader:qt.meshphong_vert,fragmentShader:qt.meshphong_frag},standard:{uniforms:Te([nt.common,nt.envmap,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.roughnessmap,nt.metalnessmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag},toon:{uniforms:Te([nt.common,nt.aomap,nt.lightmap,nt.emissivemap,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.gradientmap,nt.fog,nt.lights,{emissive:{value:new Nt(0)}}]),vertexShader:qt.meshtoon_vert,fragmentShader:qt.meshtoon_frag},matcap:{uniforms:Te([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,nt.fog,{matcap:{value:null}}]),vertexShader:qt.meshmatcap_vert,fragmentShader:qt.meshmatcap_frag},points:{uniforms:Te([nt.points,nt.fog]),vertexShader:qt.points_vert,fragmentShader:qt.points_frag},dashed:{uniforms:Te([nt.common,nt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:qt.linedashed_vert,fragmentShader:qt.linedashed_frag},depth:{uniforms:Te([nt.common,nt.displacementmap]),vertexShader:qt.depth_vert,fragmentShader:qt.depth_frag},normal:{uniforms:Te([nt.common,nt.bumpmap,nt.normalmap,nt.displacementmap,{opacity:{value:1}}]),vertexShader:qt.meshnormal_vert,fragmentShader:qt.meshnormal_frag},sprite:{uniforms:Te([nt.sprite,nt.fog]),vertexShader:qt.sprite_vert,fragmentShader:qt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ut},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:qt.background_vert,fragmentShader:qt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ut}},vertexShader:qt.backgroundCube_vert,fragmentShader:qt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:qt.cube_vert,fragmentShader:qt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:qt.equirect_vert,fragmentShader:qt.equirect_frag},distanceRGBA:{uniforms:Te([nt.common,nt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:qt.distanceRGBA_vert,fragmentShader:qt.distanceRGBA_frag},shadow:{uniforms:Te([nt.lights,nt.fog,{color:{value:new Nt(0)},opacity:{value:1}}]),vertexShader:qt.shadow_vert,fragmentShader:qt.shadow_frag}};an.physical={uniforms:Te([an.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ut},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ut},clearcoatNormalScale:{value:new Vt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ut},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ut},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ut},sheen:{value:0},sheenColor:{value:new Nt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ut},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ut},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ut},transmissionSamplerSize:{value:new Vt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ut},attenuationDistance:{value:0},attenuationColor:{value:new Nt(0)},specularColor:{value:new Nt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ut},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ut},anisotropyVector:{value:new Vt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ut}}]),vertexShader:qt.meshphysical_vert,fragmentShader:qt.meshphysical_frag};var Ss={r:0,b:0,g:0},Kn=new Ke,Pf=new ee;function Lf(s,t,e,n,i,r,a){let o=new Nt(0),c=r===!0?0:1,l,h,u=null,d=0,p=null;function m(v){let C=v.isScene===!0?v.background:null;return C&&C.isTexture&&(C=(v.backgroundBlurriness>0?e:t).get(C)),C}function A(v){let C=!1,x=m(v);x===null?f(o,c):x&&x.isColor&&(f(x,1),C=!0);let w=s.xr.getEnvironmentBlendMode();w==="additive"?n.buffers.color.setClear(0,0,0,1,a):w==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(s.autoClear||C)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function g(v,C){let x=m(C);x&&(x.isCubeTexture||x.mapping===gr)?(h===void 0&&(h=new Yt(new ii(1,1,1),new ln({name:"BackgroundCubeMaterial",uniforms:Li(an.backgroundCube.uniforms),vertexShader:an.backgroundCube.vertexShader,fragmentShader:an.backgroundCube.fragmentShader,side:qe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(w,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(h)),Kn.copy(C.backgroundRotation),Kn.x*=-1,Kn.y*=-1,Kn.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Kn.y*=-1,Kn.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=C.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Pf.makeRotationFromEuler(Kn)),h.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ne,(u!==x||d!==x.version||p!==s.toneMapping)&&(h.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),h.layers.enableAll(),v.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(l===void 0&&(l=new Yt(new hn(2,2),new ln({name:"BackgroundMaterial",uniforms:Li(an.background.uniforms),vertexShader:an.background.vertexShader,fragmentShader:an.background.fragmentShader,side:Nn,depthTest:!1,depthWrite:!1,fog:!1})),l.geometry.deleteAttribute("normal"),Object.defineProperty(l.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(l)),l.material.uniforms.t2D.value=x,l.material.uniforms.backgroundIntensity.value=C.backgroundIntensity,l.material.toneMapped=Xt.getTransfer(x.colorSpace)!==ne,x.matrixAutoUpdate===!0&&x.updateMatrix(),l.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||d!==x.version||p!==s.toneMapping)&&(l.material.needsUpdate=!0,u=x,d=x.version,p=s.toneMapping),l.layers.enableAll(),v.unshift(l,l.geometry,l.material,0,0,null))}function f(v,C){v.getRGB(Ss,fl(s)),n.buffers.color.setClear(Ss.r,Ss.g,Ss.b,C,a)}return{getClearColor:function(){return o},setClearColor:function(v,C=1){o.set(v),c=C,f(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(v){c=v,f(o,c)},render:A,addToRenderList:g}}function Uf(s,t){let e=s.getParameter(s.MAX_VERTEX_ATTRIBS),n={},i=d(null),r=i,a=!1;function o(_,R,k,N,H){let Z=!1,G=u(N,k,R);r!==G&&(r=G,l(r.object)),Z=p(_,N,k,H),Z&&m(_,N,k,H),H!==null&&t.update(H,s.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,x(_,R,k,N),H!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(H).buffer))}function c(){return s.createVertexArray()}function l(_){return s.bindVertexArray(_)}function h(_){return s.deleteVertexArray(_)}function u(_,R,k){let N=k.wireframe===!0,H=n[_.id];H===void 0&&(H={},n[_.id]=H);let Z=H[R.id];Z===void 0&&(Z={},H[R.id]=Z);let G=Z[N];return G===void 0&&(G=d(c()),Z[N]=G),G}function d(_){let R=[],k=[],N=[];for(let H=0;H<e;H++)R[H]=0,k[H]=0,N[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:k,attributeDivisors:N,object:_,attributes:{},index:null}}function p(_,R,k,N){let H=r.attributes,Z=R.attributes,G=0,$=k.getAttributes();for(let O in $)if($[O].location>=0){let dt=H[O],It=Z[O];if(It===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(It=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(It=_.instanceColor)),dt===void 0||dt.attribute!==It||It&&dt.data!==It.data)return!0;G++}return r.attributesNum!==G||r.index!==N}function m(_,R,k,N){let H={},Z=R.attributes,G=0,$=k.getAttributes();for(let O in $)if($[O].location>=0){let dt=Z[O];dt===void 0&&(O==="instanceMatrix"&&_.instanceMatrix&&(dt=_.instanceMatrix),O==="instanceColor"&&_.instanceColor&&(dt=_.instanceColor));let It={};It.attribute=dt,dt&&dt.data&&(It.data=dt.data),H[O]=It,G++}r.attributes=H,r.attributesNum=G,r.index=N}function A(){let _=r.newAttributes;for(let R=0,k=_.length;R<k;R++)_[R]=0}function g(_){f(_,0)}function f(_,R){let k=r.newAttributes,N=r.enabledAttributes,H=r.attributeDivisors;k[_]=1,N[_]===0&&(s.enableVertexAttribArray(_),N[_]=1),H[_]!==R&&(s.vertexAttribDivisor(_,R),H[_]=R)}function v(){let _=r.newAttributes,R=r.enabledAttributes;for(let k=0,N=R.length;k<N;k++)R[k]!==_[k]&&(s.disableVertexAttribArray(k),R[k]=0)}function C(_,R,k,N,H,Z,G){G===!0?s.vertexAttribIPointer(_,R,k,H,Z):s.vertexAttribPointer(_,R,k,N,H,Z)}function x(_,R,k,N){A();let H=N.attributes,Z=k.getAttributes(),G=R.defaultAttributeValues;for(let $ in Z){let O=Z[$];if(O.location>=0){let st=H[$];if(st===void 0&&($==="instanceMatrix"&&_.instanceMatrix&&(st=_.instanceMatrix),$==="instanceColor"&&_.instanceColor&&(st=_.instanceColor)),st!==void 0){let dt=st.normalized,It=st.itemSize,kt=t.get(st);if(kt===void 0)continue;let ie=kt.buffer,X=kt.type,et=kt.bytesPerElement,Ct=X===s.INT||X===s.UNSIGNED_INT||st.gpuType===Co;if(st.isInterleavedBufferAttribute){let at=st.data,Et=at.stride,Rt=st.offset;if(at.isInstancedInterleavedBuffer){for(let Ft=0;Ft<O.locationSize;Ft++)f(O.location+Ft,at.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let Ft=0;Ft<O.locationSize;Ft++)g(O.location+Ft);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let Ft=0;Ft<O.locationSize;Ft++)C(O.location+Ft,It/O.locationSize,X,dt,Et*et,(Rt+It/O.locationSize*Ft)*et,Ct)}else{if(st.isInstancedBufferAttribute){for(let at=0;at<O.locationSize;at++)f(O.location+at,st.meshPerAttribute);_.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=st.meshPerAttribute*st.count)}else for(let at=0;at<O.locationSize;at++)g(O.location+at);s.bindBuffer(s.ARRAY_BUFFER,ie);for(let at=0;at<O.locationSize;at++)C(O.location+at,It/O.locationSize,X,dt,It*et,It/O.locationSize*at*et,Ct)}}else if(G!==void 0){let dt=G[$];if(dt!==void 0)switch(dt.length){case 2:s.vertexAttrib2fv(O.location,dt);break;case 3:s.vertexAttrib3fv(O.location,dt);break;case 4:s.vertexAttrib4fv(O.location,dt);break;default:s.vertexAttrib1fv(O.location,dt)}}}}v()}function w(){T();for(let _ in n){let R=n[_];for(let k in R){let N=R[k];for(let H in N)h(N[H].object),delete N[H];delete R[k]}delete n[_]}}function S(_){if(n[_.id]===void 0)return;let R=n[_.id];for(let k in R){let N=R[k];for(let H in N)h(N[H].object),delete N[H];delete R[k]}delete n[_.id]}function E(_){for(let R in n){let k=n[R];if(k[_.id]===void 0)continue;let N=k[_.id];for(let H in N)h(N[H].object),delete N[H];delete k[_.id]}}function T(){M(),a=!0,r!==i&&(r=i,l(r.object))}function M(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:o,reset:T,resetDefaultState:M,dispose:w,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:A,enableAttribute:g,disableUnusedAttributes:v}}function Df(s,t,e){let n;function i(l){n=l}function r(l,h){s.drawArrays(n,l,h),e.update(h,n,1)}function a(l,h,u){u!==0&&(s.drawArraysInstanced(n,l,h,u),e.update(h,n,u))}function o(l,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,l,0,h,0,u);let p=0;for(let m=0;m<u;m++)p+=h[m];e.update(p,n,1)}function c(l,h,u,d){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let m=0;m<l.length;m++)a(l[m],h[m],d[m]);else{p.multiDrawArraysInstancedWEBGL(n,l,0,h,0,d,0,u);let m=0;for(let A=0;A<u;A++)m+=h[A]*d[A];e.update(m,n,1)}}this.setMode=i,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=c}function qf(s,t,e,n){let i;function r(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");i=s.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function a(E){return!(E!==tn&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let T=E===ns&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==In&&n.convert(E)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==cn&&!T)}function c(E){if(E==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let l=e.precision!==void 0?e.precision:"highp",h=c(l);h!==l&&(console.warn("THREE.WebGLRenderer:",l,"not supported, using",h,"instead."),l=h);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),m=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),A=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),f=s.getParameter(s.MAX_VERTEX_ATTRIBS),v=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),C=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),w=m>0,S=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:c,textureFormatReadable:a,textureTypeReadable:o,precision:l,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:A,maxCubemapSize:g,maxAttributes:f,maxVertexUniforms:v,maxVaryings:C,maxFragmentUniforms:x,vertexTextures:w,maxSamples:S}}function Nf(s){let t=this,e=null,n=0,i=!1,r=!1,a=new Cn,o=new Ut,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||n!==0||i;return i=d,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let m=u.clippingPlanes,A=u.clipIntersection,g=u.clipShadows,f=s.get(u);if(!i||m===null||m.length===0||r&&!g)r?h(null):l();else{let v=r?0:n,C=v*4,x=f.clippingState||null;c.value=x,x=h(m,d,C,p);for(let w=0;w!==C;++w)x[w]=e[w];f.clippingState=x,this.numIntersection=A?this.numPlanes:0,this.numPlanes+=v}};function l(){c.value!==e&&(c.value=e,c.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,d,p,m){let A=u!==null?u.length:0,g=null;if(A!==0){if(g=c.value,m!==!0||g===null){let f=p+A*4,v=d.matrixWorldInverse;o.getNormalMatrix(v),(g===null||g.length<f)&&(g=new Float32Array(f));for(let C=0,x=p;C!==A;++C,x+=4)a.copy(u[C]).applyMatrix4(v,o),a.normal.toArray(g,x),g[x+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=A,t.numIntersection=0,g}}function zf(s){let t=new WeakMap;function e(a,o){return o===ha?a.mapping=Ti:o===ua&&(a.mapping=Ri),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===ha||o===ua)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let l=new Wa(c.height);return l.fromEquirectangularTexture(s,a),t.set(a,l),a.addEventListener("dispose",i),e(l.texture,a.mapping)}else return null}}return a}function i(a){let o=a.target;o.removeEventListener("dispose",i);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var Zs=class extends Ys{constructor(t=-1,e=1,n=1,i=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=i,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,i,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-t,a=n+t,o=i+e,c=i-e;if(this.view!==null&&this.view.enabled){let l=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=l*this.view.offsetX,a=r+l*this.view.width,o-=h*this.view.offsetY,c=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ii=4,_c=[.125,.215,.35,.446,.526,.582],$n=20,Kr=new Zs,Ic=new Nt,Zr=null,Jr=0,jr=0,Qr=!1,Jn=(1+Math.sqrt(5))/2,yi=1/Jn,Mc=[new D(-Jn,yi,0),new D(Jn,yi,0),new D(-yi,0,Jn),new D(yi,0,Jn),new D(0,Jn,-yi),new D(0,Jn,yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Js=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,i=100){Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,i,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ec(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Sc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Zr,Jr,jr),this._renderer.xr.enabled=Qr,t.scissorTest=!1,Es(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ti||t.mapping===Ri?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Zr=this._renderer.getRenderTarget(),Jr=this._renderer.getActiveCubeFace(),jr=this._renderer.getActiveMipmapLevel(),Qr=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:on,minFilter:on,generateMipmaps:!1,type:ns,format:tn,colorSpace:qi,depthBuffer:!1},i=bc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=bc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=kf(r)),this._blurMaterial=Ff(r,t,e)}return i}_compileMaterial(t){let e=new Yt(this._lodPlanes[0],t);this._renderer.compile(e,Kr)}_sceneToCubeUV(t,e,n,i){let o=new Pe(90,1,e,n),c=[1,-1,1,1,1,1],l=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Ic),h.toneMapping=qn,h.autoClear=!1;let p=new Ee({name:"PMREM.Background",side:qe,depthWrite:!1,depthTest:!1}),m=new Yt(new ii,p),A=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,A=!0):(p.color.copy(Ic),A=!0);for(let f=0;f<6;f++){let v=f%3;v===0?(o.up.set(0,c[f],0),o.lookAt(l[f],0,0)):v===1?(o.up.set(0,0,c[f]),o.lookAt(0,l[f],0)):(o.up.set(0,c[f],0),o.lookAt(0,0,l[f]));let C=this._cubeSize;Es(i,v*C,f>2?C:0,C,C),h.setRenderTarget(i),A&&h.render(m,o),h.render(t,o)}m.geometry.dispose(),m.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let n=this._renderer,i=t.mapping===Ti||t.mapping===Ri;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ec()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Sc());let r=i?this._cubemapMaterial:this._equirectMaterial,a=new Yt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;Es(e,0,0,3*c,2*c),n.setRenderTarget(e),n.render(a,Kr)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let i=this._lodPlanes.length;for(let r=1;r<i;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Mc[(i-r-1)%Mc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,i,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,i,"latitudinal",r),this._halfBlur(a,t,n,n,i,"longitudinal",r)}_halfBlur(t,e,n,i,r,a,o){let c=this._renderer,l=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Yt(this._lodPlanes[i],l),d=l.uniforms,p=this._sizeLods[n]-1,m=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*$n-1),A=r/m,g=isFinite(r)?1+Math.floor(h*A):$n;g>$n&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${$n}`);let f=[],v=0;for(let E=0;E<$n;++E){let T=E/A,M=Math.exp(-T*T/2);f.push(M),E===0?v+=M:E<g&&(v+=2*M)}for(let E=0;E<f.length;E++)f[E]=f[E]/v;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=f,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:C}=this;d.dTheta.value=m,d.mipInt.value=C-n;let x=this._sizeLods[i],w=3*x*(i>C-Ii?i-C+Ii:0),S=4*(this._cubeSize-x);Es(e,w,S,3*x,2*x),c.setRenderTarget(e),c.render(u,Kr)}};function kf(s){let t=[],e=[],n=[],i=s,r=s-Ii+1+_c.length;for(let a=0;a<r;a++){let o=Math.pow(2,i);e.push(o);let c=1/o;a>s-Ii?c=_c[a-s+Ii-1]:a===0&&(c=0),n.push(c);let l=1/(o-2),h=-l,u=1+l,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,m=6,A=3,g=2,f=1,v=new Float32Array(A*m*p),C=new Float32Array(g*m*p),x=new Float32Array(f*m*p);for(let S=0;S<p;S++){let E=S%3*2/3-1,T=S>2?0:-1,M=[E,T,0,E+2/3,T,0,E+2/3,T+1,0,E,T,0,E+2/3,T+1,0,E,T+1,0];v.set(M,A*m*S),C.set(d,g*m*S);let _=[S,S,S,S,S,S];x.set(_,f*m*S)}let w=new _e;w.setAttribute("position",new Ae(v,A)),w.setAttribute("uv",new Ae(C,g)),w.setAttribute("faceIndex",new Ae(x,f)),t.push(w),i>Ii&&i--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function bc(s,t,e){let n=new Mn(s,t,e);return n.texture.mapping=gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Es(s,t,e,n,i){s.viewport.set(t,e,n,i),s.scissor.set(t,e,n,i)}function Ff(s,t,e){let n=new Float32Array($n),i=new D(0,1,0);return new ln({name:"SphericalGaussianBlur",defines:{n:$n,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Sc(){return new ln({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Eo(),fragmentShader:`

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
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Ec(){return new ln({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Eo(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Dn,depthTest:!1,depthWrite:!1})}function Eo(){return`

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
	`}function Of(s){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let c=o.mapping,l=c===ha||c===ua,h=c===Ti||c===Ri;if(l||h){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new Js(s)),u=l?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return l&&p&&p.height>0||h&&p&&i(p)?(e===null&&(e=new Js(s)),u=l?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function i(o){let c=0,l=6;for(let h=0;h<l;h++)o[h]!==void 0&&c++;return c===l}function r(o){let c=o.target;c.removeEventListener("dispose",r);let l=t.get(c);l!==void 0&&(t.delete(c),l.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function Bf(s){let t={};function e(n){if(t[n]!==void 0)return t[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return t[n]=i,i}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let i=e(n);return i===null&&Ki("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function Hf(s,t,e,n){let i={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let m in d.attributes)t.remove(d.attributes[m]);for(let m in d.morphAttributes){let A=d.morphAttributes[m];for(let g=0,f=A.length;g<f;g++)t.remove(A[g])}d.removeEventListener("dispose",a),delete i[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return i[d.id]===!0||(d.addEventListener("dispose",a),i[d.id]=!0,e.memory.geometries++),d}function c(u){let d=u.attributes;for(let m in d)t.update(d[m],s.ARRAY_BUFFER);let p=u.morphAttributes;for(let m in p){let A=p[m];for(let g=0,f=A.length;g<f;g++)t.update(A[g],s.ARRAY_BUFFER)}}function l(u){let d=[],p=u.index,m=u.attributes.position,A=0;if(p!==null){let v=p.array;A=p.version;for(let C=0,x=v.length;C<x;C+=3){let w=v[C+0],S=v[C+1],E=v[C+2];d.push(w,S,S,E,E,w)}}else if(m!==void 0){let v=m.array;A=m.version;for(let C=0,x=v.length/3-1;C<x;C+=3){let w=C+0,S=C+1,E=C+2;d.push(w,S,S,E,E,w)}}else return;let g=new(ul(d)?Xs:Ws)(d,1);g.version=A;let f=r.get(u);f&&t.remove(f),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&l(u)}else l(u);return r.get(u)}return{get:o,update:c,getWireframeAttribute:h}}function Gf(s,t,e){let n;function i(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function c(d,p){s.drawElements(n,p,r,d*a),e.update(p,n,1)}function l(d,p,m){m!==0&&(s.drawElementsInstanced(n,p,r,d*a,m),e.update(p,n,m))}function h(d,p,m){if(m===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,d,0,m);let g=0;for(let f=0;f<m;f++)g+=p[f];e.update(g,n,1)}function u(d,p,m,A){if(m===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let f=0;f<d.length;f++)l(d[f]/a,p[f],A[f]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,r,d,0,A,0,m);let f=0;for(let v=0;v<m;v++)f+=p[v]*A[v];e.update(f,n,1)}}this.setMode=i,this.setIndex=o,this.render=c,this.renderInstances=l,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Wf(s){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case s.TRIANGLES:e.triangles+=o*(r/3);break;case s.LINES:e.lines+=o*(r/2);break;case s.LINE_STRIP:e.lines+=o*(r-1);break;case s.LINE_LOOP:e.lines+=o*r;break;case s.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function i(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:i,update:n}}function Xf(s,t,e){let n=new WeakMap,i=new fe;function r(a,o,c){let l=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,d=n.get(o);if(d===void 0||d.count!==u){let M=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",M)};d!==void 0&&d.texture.dispose();let p=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,A=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],f=o.morphAttributes.normal||[],v=o.morphAttributes.color||[],C=0;p===!0&&(C=1),m===!0&&(C=2),A===!0&&(C=3);let x=o.attributes.position.count*C,w=1;x>t.maxTextureSize&&(w=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let S=new Float32Array(x*w*4*u),E=new Bs(S,x,w,u);E.type=cn,E.needsUpdate=!0;let T=C*4;for(let _=0;_<u;_++){let R=g[_],k=f[_],N=v[_],H=x*w*4*_;for(let Z=0;Z<R.count;Z++){let G=Z*T;p===!0&&(i.fromBufferAttribute(R,Z),S[H+G+0]=i.x,S[H+G+1]=i.y,S[H+G+2]=i.z,S[H+G+3]=0),m===!0&&(i.fromBufferAttribute(k,Z),S[H+G+4]=i.x,S[H+G+5]=i.y,S[H+G+6]=i.z,S[H+G+7]=0),A===!0&&(i.fromBufferAttribute(N,Z),S[H+G+8]=i.x,S[H+G+9]=i.y,S[H+G+10]=i.z,S[H+G+11]=N.itemSize===4?i.w:1)}}d={count:u,texture:E,size:new Vt(x,w)},n.set(o,d),o.addEventListener("dispose",M)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)c.getUniforms().setValue(s,"morphTexture",a.morphTexture,e);else{let p=0;for(let A=0;A<l.length;A++)p+=l[A];let m=o.morphTargetsRelative?1:1-p;c.getUniforms().setValue(s,"morphTargetBaseInfluence",m),c.getUniforms().setValue(s,"morphTargetInfluences",l)}c.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),c.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:r}}function Yf(s,t,e,n){let i=new WeakMap;function r(c){let l=n.render.frame,h=c.geometry,u=t.get(c,h);if(i.get(u)!==l&&(t.update(u),i.set(u,l)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),i.get(c)!==l&&(e.update(c.instanceMatrix,s.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,s.ARRAY_BUFFER),i.set(c,l))),c.isSkinnedMesh){let d=c.skeleton;i.get(d)!==l&&(d.update(),i.set(d,l))}return u}function a(){i=new WeakMap}function o(c){let l=c.target;l.removeEventListener("dispose",o),e.remove(l.instanceMatrix),l.instanceColor!==null&&e.remove(l.instanceColor)}return{update:r,dispose:a}}var js=class extends Ne{constructor(t,e,n,i,r,a,o,c,l,h=bi){if(h!==bi&&h!==Pi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===bi&&(n=ni),n===void 0&&h===Pi&&(n=Vi),super(null,i,r,a,o,c,h,n,l),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:He,this.minFilter=c!==void 0?c:He,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gl=new Ne,wc=new js(1,1),ml=new Bs,Al=new Ha,xl=new Ks,Tc=[],Rc=[],Vc=new Float32Array(16),Pc=new Float32Array(9),Lc=new Float32Array(4);function Ni(s,t,e){let n=s[0];if(n<=0||n>0)return s;let i=t*e,r=Tc[i];if(r===void 0&&(r=new Float32Array(i),Tc[i]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,s[a].toArray(r,o)}return r}function xe(s,t){if(s.length!==t.length)return!1;for(let e=0,n=s.length;e<n;e++)if(s[e]!==t[e])return!1;return!0}function ve(s,t){for(let e=0,n=t.length;e<n;e++)s[e]=t[e]}function Ar(s,t){let e=Rc[t];e===void 0&&(e=new Int32Array(t),Rc[t]=e);for(let n=0;n!==t;++n)e[n]=s.allocateTextureUnit();return e}function Kf(s,t){let e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function Zf(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2fv(this.addr,t),ve(e,t)}}function Jf(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(xe(e,t))return;s.uniform3fv(this.addr,t),ve(e,t)}}function jf(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4fv(this.addr,t),ve(e,t)}}function Qf(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Lc.set(n),s.uniformMatrix2fv(this.addr,!1,Lc),ve(e,n)}}function $f(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Pc.set(n),s.uniformMatrix3fv(this.addr,!1,Pc),ve(e,n)}}function tp(s,t){let e=this.cache,n=t.elements;if(n===void 0){if(xe(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),ve(e,t)}else{if(xe(e,n))return;Vc.set(n),s.uniformMatrix4fv(this.addr,!1,Vc),ve(e,n)}}function ep(s,t){let e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function np(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2iv(this.addr,t),ve(e,t)}}function ip(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3iv(this.addr,t),ve(e,t)}}function sp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4iv(this.addr,t),ve(e,t)}}function rp(s,t){let e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function ap(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(xe(e,t))return;s.uniform2uiv(this.addr,t),ve(e,t)}}function op(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(xe(e,t))return;s.uniform3uiv(this.addr,t),ve(e,t)}}function cp(s,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(xe(e,t))return;s.uniform4uiv(this.addr,t),ve(e,t)}}function lp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r;this.type===s.SAMPLER_2D_SHADOW?(wc.compareFunction=hl,r=wc):r=gl,e.setTexture2D(t||r,i)}function hp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture3D(t||Al,i)}function up(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTextureCube(t||xl,i)}function dp(s,t,e){let n=this.cache,i=e.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),e.setTexture2DArray(t||ml,i)}function fp(s){switch(s){case 5126:return Kf;case 35664:return Zf;case 35665:return Jf;case 35666:return jf;case 35674:return Qf;case 35675:return $f;case 35676:return tp;case 5124:case 35670:return ep;case 35667:case 35671:return np;case 35668:case 35672:return ip;case 35669:case 35673:return sp;case 5125:return rp;case 36294:return ap;case 36295:return op;case 36296:return cp;case 35678:case 36198:case 36298:case 36306:case 35682:return lp;case 35679:case 36299:case 36307:return hp;case 35680:case 36300:case 36308:case 36293:return up;case 36289:case 36303:case 36311:case 36292:return dp}}function pp(s,t){s.uniform1fv(this.addr,t)}function gp(s,t){let e=Ni(t,this.size,2);s.uniform2fv(this.addr,e)}function mp(s,t){let e=Ni(t,this.size,3);s.uniform3fv(this.addr,e)}function Ap(s,t){let e=Ni(t,this.size,4);s.uniform4fv(this.addr,e)}function xp(s,t){let e=Ni(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function vp(s,t){let e=Ni(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function Cp(s,t){let e=Ni(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function yp(s,t){s.uniform1iv(this.addr,t)}function _p(s,t){s.uniform2iv(this.addr,t)}function Ip(s,t){s.uniform3iv(this.addr,t)}function Mp(s,t){s.uniform4iv(this.addr,t)}function bp(s,t){s.uniform1uiv(this.addr,t)}function Sp(s,t){s.uniform2uiv(this.addr,t)}function Ep(s,t){s.uniform3uiv(this.addr,t)}function wp(s,t){s.uniform4uiv(this.addr,t)}function Tp(s,t,e){let n=this.cache,i=t.length,r=Ar(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==i;++a)e.setTexture2D(t[a]||gl,r[a])}function Rp(s,t,e){let n=this.cache,i=t.length,r=Ar(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==i;++a)e.setTexture3D(t[a]||Al,r[a])}function Vp(s,t,e){let n=this.cache,i=t.length,r=Ar(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==i;++a)e.setTextureCube(t[a]||xl,r[a])}function Pp(s,t,e){let n=this.cache,i=t.length,r=Ar(e,i);xe(n,r)||(s.uniform1iv(this.addr,r),ve(n,r));for(let a=0;a!==i;++a)e.setTexture2DArray(t[a]||ml,r[a])}function Lp(s){switch(s){case 5126:return pp;case 35664:return gp;case 35665:return mp;case 35666:return Ap;case 35674:return xp;case 35675:return vp;case 35676:return Cp;case 5124:case 35670:return yp;case 35667:case 35671:return _p;case 35668:case 35672:return Ip;case 35669:case 35673:return Mp;case 5125:return bp;case 36294:return Sp;case 36295:return Ep;case 36296:return wp;case 35678:case 36198:case 36298:case 36306:case 35682:return Tp;case 35679:case 36299:case 36307:return Rp;case 35680:case 36300:case 36308:case 36293:return Vp;case 36289:case 36303:case 36311:case 36292:return Pp}}var Xa=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=fp(e.type)}},Ya=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Lp(e.type)}},Ka=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let i=this.seq;for(let r=0,a=i.length;r!==a;++r){let o=i[r];o.setValue(t,e[o.id],n)}}},$r=/(\w+)(\])?(\[|\.)?/g;function Uc(s,t){s.seq.push(t),s.map[t.id]=t}function Up(s,t,e){let n=s.name,i=n.length;for($r.lastIndex=0;;){let r=$r.exec(n),a=$r.lastIndex,o=r[1],c=r[2]==="]",l=r[3];if(c&&(o=o|0),l===void 0||l==="["&&a+2===i){Uc(e,l===void 0?new Xa(o,s,t):new Ya(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new Ka(o),Uc(e,u)),e=u}}}var Ei=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=t.getActiveUniform(e,i),a=t.getUniformLocation(e,r.name);Up(r,a,this)}}setValue(t,e,n,i){let r=this.map[e];r!==void 0&&r.setValue(t,n,i)}setOptional(t,e,n){let i=e[n];i!==void 0&&this.setValue(t,n,i)}static upload(t,e,n,i){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=n[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,i)}}static seqWithValue(t,e){let n=[];for(let i=0,r=t.length;i!==r;++i){let a=t[i];a.id in e&&n.push(a)}return n}};function Dc(s,t,e){let n=s.createShader(t);return s.shaderSource(n,e),s.compileShader(n),n}var Dp=37297,qp=0;function Np(s,t){let e=s.split(`
`),n=[],i=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=i;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var qc=new Ut;function zp(s){Xt._getMatrix(qc,Xt.workingColorSpace,s);let t=`mat3( ${qc.elements.map(e=>e.toFixed(4))} )`;switch(Xt.getTransfer(s)){case mr:return[t,"LinearTransferOETF"];case ne:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function Nc(s,t,e){let n=s.getShaderParameter(t,s.COMPILE_STATUS),i=s.getShaderInfoLog(t).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+i+`

`+Np(s.getShaderSource(t),a)}else return i}function kp(s,t){let e=zp(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Fp(s,t){let e;switch(t){case hh:e="Linear";break;case uh:e="Reinhard";break;case dh:e="Cineon";break;case fh:e="ACESFilmic";break;case gh:e="AgX";break;case mh:e="Neutral";break;case ph:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ws=new D;function Op(){Xt.getLuminanceCoefficients(ws);let s=ws.x.toFixed(4),t=ws.y.toFixed(4),e=ws.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bp(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Zi).join(`
`)}function Hp(s){let t=[];for(let e in s){let n=s[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function Gp(s,t){let e={},n=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(t,i),a=r.name,o=1;r.type===s.FLOAT_MAT2&&(o=2),r.type===s.FLOAT_MAT3&&(o=3),r.type===s.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:s.getAttribLocation(t,a),locationSize:o}}return e}function Zi(s){return s!==""}function zc(s,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kc(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Wp=/^[ \t]*#include +<([\w\d./]+)>/gm;function Za(s){return s.replace(Wp,Yp)}var Xp=new Map;function Yp(s,t){let e=qt[t];if(e===void 0){let n=Xp.get(t);if(n!==void 0)e=qt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Za(e)}var Kp=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Fc(s){return s.replace(Kp,Zp)}function Zp(s,t,e,n){let i="";for(let r=parseInt(t);r<parseInt(e);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Oc(s){let t=`precision ${s.precision} float;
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
#define LOW_PRECISION`),t}function Jp(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Qc?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===vn&&(t="SHADOWMAP_TYPE_VSM"),t}function jp(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case Ti:case Ri:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Qp(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Ri:t="ENVMAP_MODE_REFRACTION";break}return t}function $p(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case vo:t="ENVMAP_BLENDING_MULTIPLY";break;case ch:t="ENVMAP_BLENDING_MIX";break;case lh:t="ENVMAP_BLENDING_ADD";break}return t}function tg(s){let t=s.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function eg(s,t,e,n){let i=s.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Jp(e),l=jp(e),h=Qp(e),u=$p(e),d=tg(e),p=Bp(e),m=Hp(r),A=i.createProgram(),g,f,v=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(g=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zi).join(`
`),g.length>0&&(g+=`
`),f=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m].filter(Zi).join(`
`),f.length>0&&(f+=`
`)):(g=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Zi).join(`
`),f=[Oc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,m,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+l:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qn?"#define TONE_MAPPING":"",e.toneMapping!==qn?qt.tonemapping_pars_fragment:"",e.toneMapping!==qn?Fp("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",qt.colorspace_pars_fragment,kp("linearToOutputTexel",e.outputColorSpace),Op(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Zi).join(`
`)),a=Za(a),a=zc(a,e),a=kc(a,e),o=Za(o),o=zc(o,e),o=kc(o,e),a=Fc(a),o=Fc(o),e.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,f=["#define varying in",e.glslVersion===ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+f);let C=v+g+a,x=v+f+o,w=Dc(i,i.VERTEX_SHADER,C),S=Dc(i,i.FRAGMENT_SHADER,x);i.attachShader(A,w),i.attachShader(A,S),e.index0AttributeName!==void 0?i.bindAttribLocation(A,0,e.index0AttributeName):e.morphTargets===!0&&i.bindAttribLocation(A,0,"position"),i.linkProgram(A);function E(R){if(s.debug.checkShaderErrors){let k=i.getProgramInfoLog(A).trim(),N=i.getShaderInfoLog(w).trim(),H=i.getShaderInfoLog(S).trim(),Z=!0,G=!0;if(i.getProgramParameter(A,i.LINK_STATUS)===!1)if(Z=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,A,w,S);else{let $=Nc(i,w,"vertex"),O=Nc(i,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(A,i.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+k+`
`+$+`
`+O)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(N===""||H==="")&&(G=!1);G&&(R.diagnostics={runnable:Z,programLog:k,vertexShader:{log:N,prefix:g},fragmentShader:{log:H,prefix:f}})}i.deleteShader(w),i.deleteShader(S),T=new Ei(i,A),M=Gp(i,A)}let T;this.getUniforms=function(){return T===void 0&&E(this),T};let M;this.getAttributes=function(){return M===void 0&&E(this),M};let _=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return _===!1&&(_=i.getProgramParameter(A,Dp)),_},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(A),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=qp++,this.cacheKey=t,this.usedTimes=1,this.program=A,this.vertexShader=w,this.fragmentShader=S,this}var ng=0,Ja=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,i=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(i)===!1&&(a.add(i),i.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ja(t),e.set(t,n)),n}},ja=class{constructor(t){this.id=ng++,this.code=t,this.usedTimes=0}};function ig(s,t,e,n,i,r,a){let o=new Gs,c=new Ja,l=new Set,h=[],u=i.logarithmicDepthBuffer,d=i.vertexTextures,p=i.precision,m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function A(M){return l.add(M),M===0?"uv":`uv${M}`}function g(M,_,R,k,N){let H=k.fog,Z=N.geometry,G=M.isMeshStandardMaterial?k.environment:null,$=(M.isMeshStandardMaterial?e:t).get(M.envMap||G),O=$&&$.mapping===gr?$.image.height:null,st=m[M.type];M.precision!==null&&(p=i.getMaxPrecision(M.precision),p!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",p,"instead."));let dt=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,It=dt!==void 0?dt.length:0,kt=0;Z.morphAttributes.position!==void 0&&(kt=1),Z.morphAttributes.normal!==void 0&&(kt=2),Z.morphAttributes.color!==void 0&&(kt=3);let ie,X,et,Ct;if(st){let te=an[st];ie=te.vertexShader,X=te.fragmentShader}else ie=M.vertexShader,X=M.fragmentShader,c.update(M),et=c.getVertexShaderID(M),Ct=c.getFragmentShaderID(M);let at=s.getRenderTarget(),Et=s.state.buffers.depth.getReversed(),Rt=N.isInstancedMesh===!0,Ft=N.isBatchedMesh===!0,ue=!!M.map,Gt=!!M.matcap,ge=!!$,U=!!M.aoMap,Ge=!!M.lightMap,Ot=!!M.bumpMap,Bt=!!M.normalMap,bt=!!M.displacementMap,ae=!!M.emissiveMap,Mt=!!M.metalnessMap,b=!!M.roughnessMap,y=M.anisotropy>0,q=M.clearcoat>0,Y=M.dispersion>0,J=M.iridescence>0,W=M.sheen>0,yt=M.transmission>0,ot=y&&!!M.anisotropyMap,ft=q&&!!M.clearcoatMap,Wt=q&&!!M.clearcoatNormalMap,Q=q&&!!M.clearcoatRoughnessMap,pt=J&&!!M.iridescenceMap,St=J&&!!M.iridescenceThicknessMap,wt=W&&!!M.sheenColorMap,gt=W&&!!M.sheenRoughnessMap,Ht=!!M.specularMap,Dt=!!M.specularColorMap,se=!!M.specularIntensityMap,V=yt&&!!M.transmissionMap,rt=yt&&!!M.thicknessMap,B=!!M.gradientMap,K=!!M.alphaMap,ht=M.alphaTest>0,ct=!!M.alphaHash,Pt=!!M.extensions,de=qn;M.toneMapped&&(at===null||at.isXRRenderTarget===!0)&&(de=s.toneMapping);let Me={shaderID:st,shaderType:M.type,shaderName:M.name,vertexShader:ie,fragmentShader:X,defines:M.defines,customVertexShaderID:et,customFragmentShaderID:Ct,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:p,batching:Ft,batchingColor:Ft&&N._colorsTexture!==null,instancing:Rt,instancingColor:Rt&&N.instanceColor!==null,instancingMorph:Rt&&N.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:at===null?s.outputColorSpace:at.isXRRenderTarget===!0?at.texture.colorSpace:qi,alphaToCoverage:!!M.alphaToCoverage,map:ue,matcap:Gt,envMap:ge,envMapMode:ge&&$.mapping,envMapCubeUVHeight:O,aoMap:U,lightMap:Ge,bumpMap:Ot,normalMap:Bt,displacementMap:d&&bt,emissiveMap:ae,normalMapObjectSpace:Bt&&M.normalMapType===Ch,normalMapTangentSpace:Bt&&M.normalMapType===ll,metalnessMap:Mt,roughnessMap:b,anisotropy:y,anisotropyMap:ot,clearcoat:q,clearcoatMap:ft,clearcoatNormalMap:Wt,clearcoatRoughnessMap:Q,dispersion:Y,iridescence:J,iridescenceMap:pt,iridescenceThicknessMap:St,sheen:W,sheenColorMap:wt,sheenRoughnessMap:gt,specularMap:Ht,specularColorMap:Dt,specularIntensityMap:se,transmission:yt,transmissionMap:V,thicknessMap:rt,gradientMap:B,opaque:M.transparent===!1&&M.blending===Mi&&M.alphaToCoverage===!1,alphaMap:K,alphaTest:ht,alphaHash:ct,combine:M.combine,mapUv:ue&&A(M.map.channel),aoMapUv:U&&A(M.aoMap.channel),lightMapUv:Ge&&A(M.lightMap.channel),bumpMapUv:Ot&&A(M.bumpMap.channel),normalMapUv:Bt&&A(M.normalMap.channel),displacementMapUv:bt&&A(M.displacementMap.channel),emissiveMapUv:ae&&A(M.emissiveMap.channel),metalnessMapUv:Mt&&A(M.metalnessMap.channel),roughnessMapUv:b&&A(M.roughnessMap.channel),anisotropyMapUv:ot&&A(M.anisotropyMap.channel),clearcoatMapUv:ft&&A(M.clearcoatMap.channel),clearcoatNormalMapUv:Wt&&A(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&A(M.clearcoatRoughnessMap.channel),iridescenceMapUv:pt&&A(M.iridescenceMap.channel),iridescenceThicknessMapUv:St&&A(M.iridescenceThicknessMap.channel),sheenColorMapUv:wt&&A(M.sheenColorMap.channel),sheenRoughnessMapUv:gt&&A(M.sheenRoughnessMap.channel),specularMapUv:Ht&&A(M.specularMap.channel),specularColorMapUv:Dt&&A(M.specularColorMap.channel),specularIntensityMapUv:se&&A(M.specularIntensityMap.channel),transmissionMapUv:V&&A(M.transmissionMap.channel),thicknessMapUv:rt&&A(M.thicknessMap.channel),alphaMapUv:K&&A(M.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Bt||y),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!Z.attributes.uv&&(ue||K),fog:!!H,useFog:M.fog===!0,fogExp2:!!H&&H.isFogExp2,flatShading:M.flatShading===!0,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Et,skinning:N.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:It,morphTextureStride:kt,numDirLights:_.directional.length,numPointLights:_.point.length,numSpotLights:_.spot.length,numSpotLightMaps:_.spotLightMap.length,numRectAreaLights:_.rectArea.length,numHemiLights:_.hemi.length,numDirLightShadows:_.directionalShadowMap.length,numPointLightShadows:_.pointShadowMap.length,numSpotLightShadows:_.spotShadowMap.length,numSpotLightShadowsWithMaps:_.numSpotLightShadowsWithMaps,numLightProbes:_.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:M.dithering,shadowMapEnabled:s.shadowMap.enabled&&R.length>0,shadowMapType:s.shadowMap.type,toneMapping:de,decodeVideoTexture:ue&&M.map.isVideoTexture===!0&&Xt.getTransfer(M.map.colorSpace)===ne,decodeVideoTextureEmissive:ae&&M.emissiveMap.isVideoTexture===!0&&Xt.getTransfer(M.emissiveMap.colorSpace)===ne,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===Ye,flipSided:M.side===qe,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Pt&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Pt&&M.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return Me.vertexUv1s=l.has(1),Me.vertexUv2s=l.has(2),Me.vertexUv3s=l.has(3),l.clear(),Me}function f(M){let _=[];if(M.shaderID?_.push(M.shaderID):(_.push(M.customVertexShaderID),_.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)_.push(R),_.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(v(_,M),C(_,M),_.push(s.outputColorSpace)),_.push(M.customProgramCacheKey),_.join()}function v(M,_){M.push(_.precision),M.push(_.outputColorSpace),M.push(_.envMapMode),M.push(_.envMapCubeUVHeight),M.push(_.mapUv),M.push(_.alphaMapUv),M.push(_.lightMapUv),M.push(_.aoMapUv),M.push(_.bumpMapUv),M.push(_.normalMapUv),M.push(_.displacementMapUv),M.push(_.emissiveMapUv),M.push(_.metalnessMapUv),M.push(_.roughnessMapUv),M.push(_.anisotropyMapUv),M.push(_.clearcoatMapUv),M.push(_.clearcoatNormalMapUv),M.push(_.clearcoatRoughnessMapUv),M.push(_.iridescenceMapUv),M.push(_.iridescenceThicknessMapUv),M.push(_.sheenColorMapUv),M.push(_.sheenRoughnessMapUv),M.push(_.specularMapUv),M.push(_.specularColorMapUv),M.push(_.specularIntensityMapUv),M.push(_.transmissionMapUv),M.push(_.thicknessMapUv),M.push(_.combine),M.push(_.fogExp2),M.push(_.sizeAttenuation),M.push(_.morphTargetsCount),M.push(_.morphAttributeCount),M.push(_.numDirLights),M.push(_.numPointLights),M.push(_.numSpotLights),M.push(_.numSpotLightMaps),M.push(_.numHemiLights),M.push(_.numRectAreaLights),M.push(_.numDirLightShadows),M.push(_.numPointLightShadows),M.push(_.numSpotLightShadows),M.push(_.numSpotLightShadowsWithMaps),M.push(_.numLightProbes),M.push(_.shadowMapType),M.push(_.toneMapping),M.push(_.numClippingPlanes),M.push(_.numClipIntersection),M.push(_.depthPacking)}function C(M,_){o.disableAll(),_.supportsVertexTextures&&o.enable(0),_.instancing&&o.enable(1),_.instancingColor&&o.enable(2),_.instancingMorph&&o.enable(3),_.matcap&&o.enable(4),_.envMap&&o.enable(5),_.normalMapObjectSpace&&o.enable(6),_.normalMapTangentSpace&&o.enable(7),_.clearcoat&&o.enable(8),_.iridescence&&o.enable(9),_.alphaTest&&o.enable(10),_.vertexColors&&o.enable(11),_.vertexAlphas&&o.enable(12),_.vertexUv1s&&o.enable(13),_.vertexUv2s&&o.enable(14),_.vertexUv3s&&o.enable(15),_.vertexTangents&&o.enable(16),_.anisotropy&&o.enable(17),_.alphaHash&&o.enable(18),_.batching&&o.enable(19),_.dispersion&&o.enable(20),_.batchingColor&&o.enable(21),M.push(o.mask),o.disableAll(),_.fog&&o.enable(0),_.useFog&&o.enable(1),_.flatShading&&o.enable(2),_.logarithmicDepthBuffer&&o.enable(3),_.reverseDepthBuffer&&o.enable(4),_.skinning&&o.enable(5),_.morphTargets&&o.enable(6),_.morphNormals&&o.enable(7),_.morphColors&&o.enable(8),_.premultipliedAlpha&&o.enable(9),_.shadowMapEnabled&&o.enable(10),_.doubleSided&&o.enable(11),_.flipSided&&o.enable(12),_.useDepthPacking&&o.enable(13),_.dithering&&o.enable(14),_.transmission&&o.enable(15),_.sheen&&o.enable(16),_.opaque&&o.enable(17),_.pointsUvs&&o.enable(18),_.decodeVideoTexture&&o.enable(19),_.decodeVideoTextureEmissive&&o.enable(20),_.alphaToCoverage&&o.enable(21),M.push(o.mask)}function x(M){let _=m[M.type],R;if(_){let k=an[_];R=Xh.clone(k.uniforms)}else R=M.uniforms;return R}function w(M,_){let R;for(let k=0,N=h.length;k<N;k++){let H=h[k];if(H.cacheKey===_){R=H,++R.usedTimes;break}}return R===void 0&&(R=new eg(s,_,M,r),h.push(R)),R}function S(M){if(--M.usedTimes===0){let _=h.indexOf(M);h[_]=h[h.length-1],h.pop(),M.destroy()}}function E(M){c.remove(M)}function T(){c.dispose()}return{getParameters:g,getProgramCacheKey:f,getUniforms:x,acquireProgram:w,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:T}}function sg(){let s=new WeakMap;function t(a){return s.has(a)}function e(a){let o=s.get(a);return o===void 0&&(o={},s.set(a,o)),o}function n(a){s.delete(a)}function i(a,o,c){s.get(a)[o]=c}function r(){s=new WeakMap}return{has:t,get:e,remove:n,update:i,dispose:r}}function rg(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function Bc(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function Hc(){let s=[],t=0,e=[],n=[],i=[];function r(){t=0,e.length=0,n.length=0,i.length=0}function a(u,d,p,m,A,g){let f=s[t];return f===void 0?(f={id:u.id,object:u,geometry:d,material:p,groupOrder:m,renderOrder:u.renderOrder,z:A,group:g},s[t]=f):(f.id=u.id,f.object=u,f.geometry=d,f.material=p,f.groupOrder=m,f.renderOrder=u.renderOrder,f.z=A,f.group=g),t++,f}function o(u,d,p,m,A,g){let f=a(u,d,p,m,A,g);p.transmission>0?n.push(f):p.transparent===!0?i.push(f):e.push(f)}function c(u,d,p,m,A,g){let f=a(u,d,p,m,A,g);p.transmission>0?n.unshift(f):p.transparent===!0?i.unshift(f):e.unshift(f)}function l(u,d){e.length>1&&e.sort(u||rg),n.length>1&&n.sort(d||Bc),i.length>1&&i.sort(d||Bc)}function h(){for(let u=t,d=s.length;u<d;u++){let p=s[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:i,init:r,push:o,unshift:c,finish:h,sort:l}}function ag(){let s=new WeakMap;function t(n,i){let r=s.get(n),a;return r===void 0?(a=new Hc,s.set(n,[a])):i>=r.length?(a=new Hc,r.push(a)):a=r[i],a}function e(){s=new WeakMap}return{get:t,dispose:e}}function og(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Nt};break;case"SpotLight":e={position:new D,direction:new D,color:new Nt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Nt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Nt,groundColor:new Nt};break;case"RectAreaLight":e={color:new Nt,position:new D,halfWidth:new D,halfHeight:new D};break}return s[t.id]=e,e}}}function cg(){let s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Vt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}var lg=0;function hg(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function ug(s){let t=new og,e=cg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let l=0;l<9;l++)n.probe.push(new D);let i=new D,r=new ee,a=new ee;function o(l){let h=0,u=0,d=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let p=0,m=0,A=0,g=0,f=0,v=0,C=0,x=0,w=0,S=0,E=0;l.sort(hg);for(let M=0,_=l.length;M<_;M++){let R=l[M],k=R.color,N=R.intensity,H=R.distance,Z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=k.r*N,u+=k.g*N,d+=k.b*N;else if(R.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(R.sh.coefficients[G],N);E++}else if(R.isDirectionalLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let $=R.shadow,O=e.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.directionalShadow[p]=O,n.directionalShadowMap[p]=Z,n.directionalShadowMatrix[p]=R.shadow.matrix,v++}n.directional[p]=G,p++}else if(R.isSpotLight){let G=t.get(R);G.position.setFromMatrixPosition(R.matrixWorld),G.color.copy(k).multiplyScalar(N),G.distance=H,G.coneCos=Math.cos(R.angle),G.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),G.decay=R.decay,n.spot[A]=G;let $=R.shadow;if(R.map&&(n.spotLightMap[w]=R.map,w++,$.updateMatrices(R),R.castShadow&&S++),n.spotLightMatrix[A]=$.matrix,R.castShadow){let O=e.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,n.spotShadow[A]=O,n.spotShadowMap[A]=Z,x++}A++}else if(R.isRectAreaLight){let G=t.get(R);G.color.copy(k).multiplyScalar(N),G.halfWidth.set(R.width*.5,0,0),G.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=G,g++}else if(R.isPointLight){let G=t.get(R);if(G.color.copy(R.color).multiplyScalar(R.intensity),G.distance=R.distance,G.decay=R.decay,R.castShadow){let $=R.shadow,O=e.get(R);O.shadowIntensity=$.intensity,O.shadowBias=$.bias,O.shadowNormalBias=$.normalBias,O.shadowRadius=$.radius,O.shadowMapSize=$.mapSize,O.shadowCameraNear=$.camera.near,O.shadowCameraFar=$.camera.far,n.pointShadow[m]=O,n.pointShadowMap[m]=Z,n.pointShadowMatrix[m]=R.shadow.matrix,C++}n.point[m]=G,m++}else if(R.isHemisphereLight){let G=t.get(R);G.skyColor.copy(R.color).multiplyScalar(N),G.groundColor.copy(R.groundColor).multiplyScalar(N),n.hemi[f]=G,f++}}g>0&&(s.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=nt.LTC_FLOAT_1,n.rectAreaLTC2=nt.LTC_FLOAT_2):(n.rectAreaLTC1=nt.LTC_HALF_1,n.rectAreaLTC2=nt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==m||T.spotLength!==A||T.rectAreaLength!==g||T.hemiLength!==f||T.numDirectionalShadows!==v||T.numPointShadows!==C||T.numSpotShadows!==x||T.numSpotMaps!==w||T.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=A,n.rectArea.length=g,n.point.length=m,n.hemi.length=f,n.directionalShadow.length=v,n.directionalShadowMap.length=v,n.pointShadow.length=C,n.pointShadowMap.length=C,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=v,n.pointShadowMatrix.length=C,n.spotLightMatrix.length=x+w-S,n.spotLightMap.length=w,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,T.directionalLength=p,T.pointLength=m,T.spotLength=A,T.rectAreaLength=g,T.hemiLength=f,T.numDirectionalShadows=v,T.numPointShadows=C,T.numSpotShadows=x,T.numSpotMaps=w,T.numLightProbes=E,n.version=lg++)}function c(l,h){let u=0,d=0,p=0,m=0,A=0,g=h.matrixWorldInverse;for(let f=0,v=l.length;f<v;f++){let C=l[f];if(C.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),u++}else if(C.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(C.matrixWorld),i.setFromMatrixPosition(C.target.matrixWorld),x.direction.sub(i),x.direction.transformDirection(g),p++}else if(C.isRectAreaLight){let x=n.rectArea[m];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),a.identity(),r.copy(C.matrixWorld),r.premultiply(g),a.extractRotation(r),x.halfWidth.set(C.width*.5,0,0),x.halfHeight.set(0,C.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),m++}else if(C.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(C.matrixWorld),x.position.applyMatrix4(g),d++}else if(C.isHemisphereLight){let x=n.hemi[A];x.direction.setFromMatrixPosition(C.matrixWorld),x.direction.transformDirection(g),A++}}}return{setup:o,setupView:c,state:n}}function Gc(s){let t=new ug(s),e=[],n=[];function i(h){l.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function c(h){t.setupView(e,h)}let l={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:i,state:l,setupLights:o,setupLightsView:c,pushLight:r,pushShadow:a}}function dg(s){let t=new WeakMap;function e(i,r=0){let a=t.get(i),o;return a===void 0?(o=new Gc(s),t.set(i,[o])):r>=a.length?(o=new Gc(s),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Qa=class extends Fn{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=xh,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},$a=class extends Fn{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},fg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,pg=`uniform sampler2D shadow_pass;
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
}`;function gg(s,t,e){let n=new $i,i=new Vt,r=new Vt,a=new fe,o=new Qa({depthPacking:vh}),c=new $a,l={},h=e.maxTextureSize,u={[Nn]:qe,[qe]:Nn,[Ye]:Ye},d=new ln({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Vt},radius:{value:4}},vertexShader:fg,fragmentShader:pg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let m=new _e;m.setAttribute("position",new Ae(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let A=new Yt(m,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qc;let f=this.type;this.render=function(S,E,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||S.length===0)return;let M=s.getRenderTarget(),_=s.getActiveCubeFace(),R=s.getActiveMipmapLevel(),k=s.state;k.setBlending(Dn),k.buffers.color.setClear(1,1,1,1),k.buffers.depth.setTest(!0),k.setScissorTest(!1);let N=f!==vn&&this.type===vn,H=f===vn&&this.type!==vn;for(let Z=0,G=S.length;Z<G;Z++){let $=S[Z],O=$.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",$,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;i.copy(O.mapSize);let st=O.getFrameExtents();if(i.multiply(st),r.copy(O.mapSize),(i.x>h||i.y>h)&&(i.x>h&&(r.x=Math.floor(h/st.x),i.x=r.x*st.x,O.mapSize.x=r.x),i.y>h&&(r.y=Math.floor(h/st.y),i.y=r.y*st.y,O.mapSize.y=r.y)),O.map===null||N===!0||H===!0){let It=this.type!==vn?{minFilter:He,magFilter:He}:{};O.map!==null&&O.map.dispose(),O.map=new Mn(i.x,i.y,It),O.map.texture.name=$.name+".shadowMap",O.camera.updateProjectionMatrix()}s.setRenderTarget(O.map),s.clear();let dt=O.getViewportCount();for(let It=0;It<dt;It++){let kt=O.getViewport(It);a.set(r.x*kt.x,r.y*kt.y,r.x*kt.z,r.y*kt.w),k.viewport(a),O.updateMatrices($,It),n=O.getFrustum(),x(E,T,O.camera,$,this.type)}O.isPointLightShadow!==!0&&this.type===vn&&v(O,T),O.needsUpdate=!1}f=this.type,g.needsUpdate=!1,s.setRenderTarget(M,_,R)};function v(S,E){let T=t.update(A);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,p.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Mn(i.x,i.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,s.setRenderTarget(S.mapPass),s.clear(),s.renderBufferDirect(E,null,T,d,A,null),p.uniforms.shadow_pass.value=S.mapPass.texture,p.uniforms.resolution.value=S.mapSize,p.uniforms.radius.value=S.radius,s.setRenderTarget(S.map),s.clear(),s.renderBufferDirect(E,null,T,p,A,null)}function C(S,E,T,M){let _=null,R=T.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(R!==void 0)_=R;else if(_=T.isPointLight===!0?c:o,s.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let k=_.uuid,N=E.uuid,H=l[k];H===void 0&&(H={},l[k]=H);let Z=H[N];Z===void 0&&(Z=_.clone(),H[N]=Z,E.addEventListener("dispose",w)),_=Z}if(_.visible=E.visible,_.wireframe=E.wireframe,M===vn?_.side=E.shadowSide!==null?E.shadowSide:E.side:_.side=E.shadowSide!==null?E.shadowSide:u[E.side],_.alphaMap=E.alphaMap,_.alphaTest=E.alphaTest,_.map=E.map,_.clipShadows=E.clipShadows,_.clippingPlanes=E.clippingPlanes,_.clipIntersection=E.clipIntersection,_.displacementMap=E.displacementMap,_.displacementScale=E.displacementScale,_.displacementBias=E.displacementBias,_.wireframeLinewidth=E.wireframeLinewidth,_.linewidth=E.linewidth,T.isPointLight===!0&&_.isMeshDistanceMaterial===!0){let k=s.properties.get(_);k.light=T}return _}function x(S,E,T,M,_){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&_===vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,S.matrixWorld);let N=t.update(S),H=S.material;if(Array.isArray(H)){let Z=N.groups;for(let G=0,$=Z.length;G<$;G++){let O=Z[G],st=H[O.materialIndex];if(st&&st.visible){let dt=C(S,st,M,_);S.onBeforeShadow(s,S,E,T,N,dt,O),s.renderBufferDirect(T,null,N,dt,S,O),S.onAfterShadow(s,S,E,T,N,dt,O)}}}else if(H.visible){let Z=C(S,H,M,_);S.onBeforeShadow(s,S,E,T,N,Z,null),s.renderBufferDirect(T,null,N,Z,S,null),S.onAfterShadow(s,S,E,T,N,Z,null)}}let k=S.children;for(let N=0,H=k.length;N<H;N++)x(k[N],E,T,M,_)}function w(S){S.target.removeEventListener("dispose",w);for(let T in l){let M=l[T],_=S.target.uuid;_ in M&&(M[_].dispose(),delete M[_])}}}var mg={[ia]:sa,[ra]:ca,[aa]:la,[wi]:oa,[sa]:ia,[ca]:ra,[la]:aa,[oa]:wi};function Ag(s,t){function e(){let V=!1,rt=new fe,B=null,K=new fe(0,0,0,0);return{setMask:function(ht){B!==ht&&!V&&(s.colorMask(ht,ht,ht,ht),B=ht)},setLocked:function(ht){V=ht},setClear:function(ht,ct,Pt,de,Me){Me===!0&&(ht*=de,ct*=de,Pt*=de),rt.set(ht,ct,Pt,de),K.equals(rt)===!1&&(s.clearColor(ht,ct,Pt,de),K.copy(rt))},reset:function(){V=!1,B=null,K.set(-1,0,0,0)}}}function n(){let V=!1,rt=!1,B=null,K=null,ht=null;return{setReversed:function(ct){if(rt!==ct){let Pt=t.get("EXT_clip_control");rt?Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.ZERO_TO_ONE_EXT):Pt.clipControlEXT(Pt.LOWER_LEFT_EXT,Pt.NEGATIVE_ONE_TO_ONE_EXT);let de=ht;ht=null,this.setClear(de)}rt=ct},getReversed:function(){return rt},setTest:function(ct){ct?at(s.DEPTH_TEST):Et(s.DEPTH_TEST)},setMask:function(ct){B!==ct&&!V&&(s.depthMask(ct),B=ct)},setFunc:function(ct){if(rt&&(ct=mg[ct]),K!==ct){switch(ct){case ia:s.depthFunc(s.NEVER);break;case sa:s.depthFunc(s.ALWAYS);break;case ra:s.depthFunc(s.LESS);break;case wi:s.depthFunc(s.LEQUAL);break;case aa:s.depthFunc(s.EQUAL);break;case oa:s.depthFunc(s.GEQUAL);break;case ca:s.depthFunc(s.GREATER);break;case la:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}K=ct}},setLocked:function(ct){V=ct},setClear:function(ct){ht!==ct&&(rt&&(ct=1-ct),s.clearDepth(ct),ht=ct)},reset:function(){V=!1,B=null,K=null,ht=null,rt=!1}}}function i(){let V=!1,rt=null,B=null,K=null,ht=null,ct=null,Pt=null,de=null,Me=null;return{setTest:function(te){V||(te?at(s.STENCIL_TEST):Et(s.STENCIL_TEST))},setMask:function(te){rt!==te&&!V&&(s.stencilMask(te),rt=te)},setFunc:function(te,Ze,dn){(B!==te||K!==Ze||ht!==dn)&&(s.stencilFunc(te,Ze,dn),B=te,K=Ze,ht=dn)},setOp:function(te,Ze,dn){(ct!==te||Pt!==Ze||de!==dn)&&(s.stencilOp(te,Ze,dn),ct=te,Pt=Ze,de=dn)},setLocked:function(te){V=te},setClear:function(te){Me!==te&&(s.clearStencil(te),Me=te)},reset:function(){V=!1,rt=null,B=null,K=null,ht=null,ct=null,Pt=null,de=null,Me=null}}}let r=new e,a=new n,o=new i,c=new WeakMap,l=new WeakMap,h={},u={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,v=null,C=null,x=null,w=null,S=null,E=new Nt(0,0,0),T=0,M=!1,_=null,R=null,k=null,N=null,H=null,Z=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,$=0,O=s.getParameter(s.VERSION);O.indexOf("WebGL")!==-1?($=parseFloat(/^WebGL (\d)/.exec(O)[1]),G=$>=1):O.indexOf("OpenGL ES")!==-1&&($=parseFloat(/^OpenGL ES (\d)/.exec(O)[1]),G=$>=2);let st=null,dt={},It=s.getParameter(s.SCISSOR_BOX),kt=s.getParameter(s.VIEWPORT),ie=new fe().fromArray(It),X=new fe().fromArray(kt);function et(V,rt,B,K){let ht=new Uint8Array(4),ct=s.createTexture();s.bindTexture(V,ct),s.texParameteri(V,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(V,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Pt=0;Pt<B;Pt++)V===s.TEXTURE_3D||V===s.TEXTURE_2D_ARRAY?s.texImage3D(rt,0,s.RGBA,1,1,K,0,s.RGBA,s.UNSIGNED_BYTE,ht):s.texImage2D(rt+Pt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ht);return ct}let Ct={};Ct[s.TEXTURE_2D]=et(s.TEXTURE_2D,s.TEXTURE_2D,1),Ct[s.TEXTURE_CUBE_MAP]=et(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),Ct[s.TEXTURE_2D_ARRAY]=et(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Ct[s.TEXTURE_3D]=et(s.TEXTURE_3D,s.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),at(s.DEPTH_TEST),a.setFunc(wi),Ot(!1),Bt(Xo),at(s.CULL_FACE),U(Dn);function at(V){h[V]!==!0&&(s.enable(V),h[V]=!0)}function Et(V){h[V]!==!1&&(s.disable(V),h[V]=!1)}function Rt(V,rt){return u[V]!==rt?(s.bindFramebuffer(V,rt),u[V]=rt,V===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=rt),V===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=rt),!0):!1}function Ft(V,rt){let B=p,K=!1;if(V){B=d.get(rt),B===void 0&&(B=[],d.set(rt,B));let ht=V.textures;if(B.length!==ht.length||B[0]!==s.COLOR_ATTACHMENT0){for(let ct=0,Pt=ht.length;ct<Pt;ct++)B[ct]=s.COLOR_ATTACHMENT0+ct;B.length=ht.length,K=!0}}else B[0]!==s.BACK&&(B[0]=s.BACK,K=!0);K&&s.drawBuffers(B)}function ue(V){return m!==V?(s.useProgram(V),m=V,!0):!1}let Gt={[jn]:s.FUNC_ADD,[Wl]:s.FUNC_SUBTRACT,[Xl]:s.FUNC_REVERSE_SUBTRACT};Gt[Yl]=s.MIN,Gt[Kl]=s.MAX;let ge={[Zl]:s.ZERO,[Jl]:s.ONE,[jl]:s.SRC_COLOR,[ea]:s.SRC_ALPHA,[ih]:s.SRC_ALPHA_SATURATE,[eh]:s.DST_COLOR,[$l]:s.DST_ALPHA,[Ql]:s.ONE_MINUS_SRC_COLOR,[na]:s.ONE_MINUS_SRC_ALPHA,[nh]:s.ONE_MINUS_DST_COLOR,[th]:s.ONE_MINUS_DST_ALPHA,[sh]:s.CONSTANT_COLOR,[rh]:s.ONE_MINUS_CONSTANT_COLOR,[ah]:s.CONSTANT_ALPHA,[oh]:s.ONE_MINUS_CONSTANT_ALPHA};function U(V,rt,B,K,ht,ct,Pt,de,Me,te){if(V===Dn){A===!0&&(Et(s.BLEND),A=!1);return}if(A===!1&&(at(s.BLEND),A=!0),V!==Gl){if(V!==g||te!==M){if((f!==jn||x!==jn)&&(s.blendEquation(s.FUNC_ADD),f=jn,x=jn),te)switch(V){case Mi:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.ONE,s.ONE);break;case Ko:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zo:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}else switch(V){case Mi:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case Yo:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Ko:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Zo:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",V);break}v=null,C=null,w=null,S=null,E.set(0,0,0),T=0,g=V,M=te}return}ht=ht||rt,ct=ct||B,Pt=Pt||K,(rt!==f||ht!==x)&&(s.blendEquationSeparate(Gt[rt],Gt[ht]),f=rt,x=ht),(B!==v||K!==C||ct!==w||Pt!==S)&&(s.blendFuncSeparate(ge[B],ge[K],ge[ct],ge[Pt]),v=B,C=K,w=ct,S=Pt),(de.equals(E)===!1||Me!==T)&&(s.blendColor(de.r,de.g,de.b,Me),E.copy(de),T=Me),g=V,M=!1}function Ge(V,rt){V.side===Ye?Et(s.CULL_FACE):at(s.CULL_FACE);let B=V.side===qe;rt&&(B=!B),Ot(B),V.blending===Mi&&V.transparent===!1?U(Dn):U(V.blending,V.blendEquation,V.blendSrc,V.blendDst,V.blendEquationAlpha,V.blendSrcAlpha,V.blendDstAlpha,V.blendColor,V.blendAlpha,V.premultipliedAlpha),a.setFunc(V.depthFunc),a.setTest(V.depthTest),a.setMask(V.depthWrite),r.setMask(V.colorWrite);let K=V.stencilWrite;o.setTest(K),K&&(o.setMask(V.stencilWriteMask),o.setFunc(V.stencilFunc,V.stencilRef,V.stencilFuncMask),o.setOp(V.stencilFail,V.stencilZFail,V.stencilZPass)),ae(V.polygonOffset,V.polygonOffsetFactor,V.polygonOffsetUnits),V.alphaToCoverage===!0?at(s.SAMPLE_ALPHA_TO_COVERAGE):Et(s.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(V){_!==V&&(V?s.frontFace(s.CW):s.frontFace(s.CCW),_=V)}function Bt(V){V!==Ol?(at(s.CULL_FACE),V!==R&&(V===Xo?s.cullFace(s.BACK):V===Bl?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Et(s.CULL_FACE),R=V}function bt(V){V!==k&&(G&&s.lineWidth(V),k=V)}function ae(V,rt,B){V?(at(s.POLYGON_OFFSET_FILL),(N!==rt||H!==B)&&(s.polygonOffset(rt,B),N=rt,H=B)):Et(s.POLYGON_OFFSET_FILL)}function Mt(V){V?at(s.SCISSOR_TEST):Et(s.SCISSOR_TEST)}function b(V){V===void 0&&(V=s.TEXTURE0+Z-1),st!==V&&(s.activeTexture(V),st=V)}function y(V,rt,B){B===void 0&&(st===null?B=s.TEXTURE0+Z-1:B=st);let K=dt[B];K===void 0&&(K={type:void 0,texture:void 0},dt[B]=K),(K.type!==V||K.texture!==rt)&&(st!==B&&(s.activeTexture(B),st=B),s.bindTexture(V,rt||Ct[V]),K.type=V,K.texture=rt)}function q(){let V=dt[st];V!==void 0&&V.type!==void 0&&(s.bindTexture(V.type,null),V.type=void 0,V.texture=void 0)}function Y(){try{s.compressedTexImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function J(){try{s.compressedTexImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function W(){try{s.texSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function yt(){try{s.texSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ot(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function ft(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Wt(){try{s.texStorage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function Q(){try{s.texStorage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function pt(){try{s.texImage2D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function St(){try{s.texImage3D.apply(s,arguments)}catch(V){console.error("THREE.WebGLState:",V)}}function wt(V){ie.equals(V)===!1&&(s.scissor(V.x,V.y,V.z,V.w),ie.copy(V))}function gt(V){X.equals(V)===!1&&(s.viewport(V.x,V.y,V.z,V.w),X.copy(V))}function Ht(V,rt){let B=l.get(rt);B===void 0&&(B=new WeakMap,l.set(rt,B));let K=B.get(V);K===void 0&&(K=s.getUniformBlockIndex(rt,V.name),B.set(V,K))}function Dt(V,rt){let K=l.get(rt).get(V);c.get(rt)!==K&&(s.uniformBlockBinding(rt,K,V.__bindingPointIndex),c.set(rt,K))}function se(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),a.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},st=null,dt={},u={},d=new WeakMap,p=[],m=null,A=!1,g=null,f=null,v=null,C=null,x=null,w=null,S=null,E=new Nt(0,0,0),T=0,M=!1,_=null,R=null,k=null,N=null,H=null,ie.set(0,0,s.canvas.width,s.canvas.height),X.set(0,0,s.canvas.width,s.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:at,disable:Et,bindFramebuffer:Rt,drawBuffers:Ft,useProgram:ue,setBlending:U,setMaterial:Ge,setFlipSided:Ot,setCullFace:Bt,setLineWidth:bt,setPolygonOffset:ae,setScissorTest:Mt,activeTexture:b,bindTexture:y,unbindTexture:q,compressedTexImage2D:Y,compressedTexImage3D:J,texImage2D:pt,texImage3D:St,updateUBOMapping:Ht,uniformBlockBinding:Dt,texStorage2D:Wt,texStorage3D:Q,texSubImage2D:W,texSubImage3D:yt,compressedTexSubImage2D:ot,compressedTexSubImage3D:ft,scissor:wt,viewport:gt,reset:se}}function Wc(s,t,e,n){let i=xg(n);switch(e){case il:return s*t;case rl:return s*t;case al:return s*t*2;case Io:return s*t/i.components*i.byteLength;case Mo:return s*t/i.components*i.byteLength;case ol:return s*t*2/i.components*i.byteLength;case bo:return s*t*2/i.components*i.byteLength;case sl:return s*t*3/i.components*i.byteLength;case tn:return s*t*4/i.components*i.byteLength;case So:return s*t*4/i.components*i.byteLength;case Ls:case Us:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ds:case qs:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case pa:case ma:return Math.max(s,16)*Math.max(t,8)/4;case fa:case ga:return Math.max(s,8)*Math.max(t,8)/2;case Aa:case xa:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case va:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ca:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case ya:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case _a:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Ia:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Ma:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case ba:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Sa:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case Ea:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case wa:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Ta:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case Ra:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Va:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Pa:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case La:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ns:case Ua:case Da:return Math.ceil(s/4)*Math.ceil(t/4)*16;case cl:case qa:return Math.ceil(s/4)*Math.ceil(t/4)*8;case Na:case za:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function xg(s){switch(s){case In:case tl:return{byteLength:1,components:1};case Qi:case el:case ns:return{byteLength:2,components:1};case yo:case _o:return{byteLength:2,components:4};case ni:case Co:case cn:return{byteLength:4,components:1};case nl:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}function vg(s,t,e,n,i,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),l=new Vt,h=new WeakMap,u,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(b,y){return p?new OffscreenCanvas(b,y):Fs("canvas")}function A(b,y,q){let Y=1,J=Mt(b);if((J.width>q||J.height>q)&&(Y=q/Math.max(J.width,J.height)),Y<1)if(typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&b instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&b instanceof ImageBitmap||typeof VideoFrame!="undefined"&&b instanceof VideoFrame){let W=Math.floor(Y*J.width),yt=Math.floor(Y*J.height);u===void 0&&(u=m(W,yt));let ot=y?m(W,yt):u;return ot.width=W,ot.height=yt,ot.getContext("2d").drawImage(b,0,0,W,yt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+W+"x"+yt+")."),ot}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),b;return b}function g(b){return b.generateMipmaps}function f(b){s.generateMipmap(b)}function v(b){return b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:b.isWebGL3DRenderTarget?s.TEXTURE_3D:b.isWebGLArrayRenderTarget||b.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function C(b,y,q,Y,J=!1){if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let W=y;if(y===s.RED&&(q===s.FLOAT&&(W=s.R32F),q===s.HALF_FLOAT&&(W=s.R16F),q===s.UNSIGNED_BYTE&&(W=s.R8)),y===s.RED_INTEGER&&(q===s.UNSIGNED_BYTE&&(W=s.R8UI),q===s.UNSIGNED_SHORT&&(W=s.R16UI),q===s.UNSIGNED_INT&&(W=s.R32UI),q===s.BYTE&&(W=s.R8I),q===s.SHORT&&(W=s.R16I),q===s.INT&&(W=s.R32I)),y===s.RG&&(q===s.FLOAT&&(W=s.RG32F),q===s.HALF_FLOAT&&(W=s.RG16F),q===s.UNSIGNED_BYTE&&(W=s.RG8)),y===s.RG_INTEGER&&(q===s.UNSIGNED_BYTE&&(W=s.RG8UI),q===s.UNSIGNED_SHORT&&(W=s.RG16UI),q===s.UNSIGNED_INT&&(W=s.RG32UI),q===s.BYTE&&(W=s.RG8I),q===s.SHORT&&(W=s.RG16I),q===s.INT&&(W=s.RG32I)),y===s.RGB_INTEGER&&(q===s.UNSIGNED_BYTE&&(W=s.RGB8UI),q===s.UNSIGNED_SHORT&&(W=s.RGB16UI),q===s.UNSIGNED_INT&&(W=s.RGB32UI),q===s.BYTE&&(W=s.RGB8I),q===s.SHORT&&(W=s.RGB16I),q===s.INT&&(W=s.RGB32I)),y===s.RGBA_INTEGER&&(q===s.UNSIGNED_BYTE&&(W=s.RGBA8UI),q===s.UNSIGNED_SHORT&&(W=s.RGBA16UI),q===s.UNSIGNED_INT&&(W=s.RGBA32UI),q===s.BYTE&&(W=s.RGBA8I),q===s.SHORT&&(W=s.RGBA16I),q===s.INT&&(W=s.RGBA32I)),y===s.RGB&&q===s.UNSIGNED_INT_5_9_9_9_REV&&(W=s.RGB9_E5),y===s.RGBA){let yt=J?mr:Xt.getTransfer(Y);q===s.FLOAT&&(W=s.RGBA32F),q===s.HALF_FLOAT&&(W=s.RGBA16F),q===s.UNSIGNED_BYTE&&(W=yt===ne?s.SRGB8_ALPHA8:s.RGBA8),q===s.UNSIGNED_SHORT_4_4_4_4&&(W=s.RGBA4),q===s.UNSIGNED_SHORT_5_5_5_1&&(W=s.RGB5_A1)}return(W===s.R16F||W===s.R32F||W===s.RG16F||W===s.RG32F||W===s.RGBA16F||W===s.RGBA32F)&&t.get("EXT_color_buffer_float"),W}function x(b,y){let q;return b?y===null||y===ni||y===Vi?q=s.DEPTH24_STENCIL8:y===cn?q=s.DEPTH32F_STENCIL8:y===Qi&&(q=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):y===null||y===ni||y===Vi?q=s.DEPTH_COMPONENT24:y===cn?q=s.DEPTH_COMPONENT32F:y===Qi&&(q=s.DEPTH_COMPONENT16),q}function w(b,y){return g(b)===!0||b.isFramebufferTexture&&b.minFilter!==He&&b.minFilter!==on?Math.log2(Math.max(y.width,y.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?y.mipmaps.length:1}function S(b){let y=b.target;y.removeEventListener("dispose",S),T(y),y.isVideoTexture&&h.delete(y)}function E(b){let y=b.target;y.removeEventListener("dispose",E),_(y)}function T(b){let y=n.get(b);if(y.__webglInit===void 0)return;let q=b.source,Y=d.get(q);if(Y){let J=Y[y.__cacheKey];J.usedTimes--,J.usedTimes===0&&M(b),Object.keys(Y).length===0&&d.delete(q)}n.remove(b)}function M(b){let y=n.get(b);s.deleteTexture(y.__webglTexture);let q=b.source,Y=d.get(q);delete Y[y.__cacheKey],a.memory.textures--}function _(b){let y=n.get(b);if(b.depthTexture&&(b.depthTexture.dispose(),n.remove(b.depthTexture)),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(y.__webglFramebuffer[Y]))for(let J=0;J<y.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(y.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(y.__webglFramebuffer[Y]);y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer[Y])}else{if(Array.isArray(y.__webglFramebuffer))for(let Y=0;Y<y.__webglFramebuffer.length;Y++)s.deleteFramebuffer(y.__webglFramebuffer[Y]);else s.deleteFramebuffer(y.__webglFramebuffer);if(y.__webglDepthbuffer&&s.deleteRenderbuffer(y.__webglDepthbuffer),y.__webglMultisampledFramebuffer&&s.deleteFramebuffer(y.__webglMultisampledFramebuffer),y.__webglColorRenderbuffer)for(let Y=0;Y<y.__webglColorRenderbuffer.length;Y++)y.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(y.__webglColorRenderbuffer[Y]);y.__webglDepthRenderbuffer&&s.deleteRenderbuffer(y.__webglDepthRenderbuffer)}let q=b.textures;for(let Y=0,J=q.length;Y<J;Y++){let W=n.get(q[Y]);W.__webglTexture&&(s.deleteTexture(W.__webglTexture),a.memory.textures--),n.remove(q[Y])}n.remove(b)}let R=0;function k(){R=0}function N(){let b=R;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),R+=1,b}function H(b){let y=[];return y.push(b.wrapS),y.push(b.wrapT),y.push(b.wrapR||0),y.push(b.magFilter),y.push(b.minFilter),y.push(b.anisotropy),y.push(b.internalFormat),y.push(b.format),y.push(b.type),y.push(b.generateMipmaps),y.push(b.premultiplyAlpha),y.push(b.flipY),y.push(b.unpackAlignment),y.push(b.colorSpace),y.join()}function Z(b,y){let q=n.get(b);if(b.isVideoTexture&&bt(b),b.isRenderTargetTexture===!1&&b.version>0&&q.__version!==b.version){let Y=b.image;if(Y===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Y.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(q,b,y);return}}e.bindTexture(s.TEXTURE_2D,q.__webglTexture,s.TEXTURE0+y)}function G(b,y){let q=n.get(b);if(b.version>0&&q.__version!==b.version){X(q,b,y);return}e.bindTexture(s.TEXTURE_2D_ARRAY,q.__webglTexture,s.TEXTURE0+y)}function $(b,y){let q=n.get(b);if(b.version>0&&q.__version!==b.version){X(q,b,y);return}e.bindTexture(s.TEXTURE_3D,q.__webglTexture,s.TEXTURE0+y)}function O(b,y){let q=n.get(b);if(b.version>0&&q.__version!==b.version){et(q,b,y);return}e.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture,s.TEXTURE0+y)}let st={[ji]:s.REPEAT,[ti]:s.CLAMP_TO_EDGE,[da]:s.MIRRORED_REPEAT},dt={[He]:s.NEAREST,[Ah]:s.NEAREST_MIPMAP_NEAREST,[cs]:s.NEAREST_MIPMAP_LINEAR,[on]:s.LINEAR,[Mr]:s.LINEAR_MIPMAP_NEAREST,[ei]:s.LINEAR_MIPMAP_LINEAR},It={[yh]:s.NEVER,[Eh]:s.ALWAYS,[_h]:s.LESS,[hl]:s.LEQUAL,[Ih]:s.EQUAL,[Sh]:s.GEQUAL,[Mh]:s.GREATER,[bh]:s.NOTEQUAL};function kt(b,y){if(y.type===cn&&t.has("OES_texture_float_linear")===!1&&(y.magFilter===on||y.magFilter===Mr||y.magFilter===cs||y.magFilter===ei||y.minFilter===on||y.minFilter===Mr||y.minFilter===cs||y.minFilter===ei)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(b,s.TEXTURE_WRAP_S,st[y.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,st[y.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,st[y.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,dt[y.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,dt[y.minFilter]),y.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,It[y.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(y.magFilter===He||y.minFilter!==cs&&y.minFilter!==ei||y.type===cn&&t.has("OES_texture_float_linear")===!1)return;if(y.anisotropy>1||n.get(y).__currentAnisotropy){let q=t.get("EXT_texture_filter_anisotropic");s.texParameterf(b,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(y.anisotropy,i.getMaxAnisotropy())),n.get(y).__currentAnisotropy=y.anisotropy}}}function ie(b,y){let q=!1;b.__webglInit===void 0&&(b.__webglInit=!0,y.addEventListener("dispose",S));let Y=y.source,J=d.get(Y);J===void 0&&(J={},d.set(Y,J));let W=H(y);if(W!==b.__cacheKey){J[W]===void 0&&(J[W]={texture:s.createTexture(),usedTimes:0},a.memory.textures++,q=!0),J[W].usedTimes++;let yt=J[b.__cacheKey];yt!==void 0&&(J[b.__cacheKey].usedTimes--,yt.usedTimes===0&&M(y)),b.__cacheKey=W,b.__webglTexture=J[W].texture}return q}function X(b,y,q){let Y=s.TEXTURE_2D;(y.isDataArrayTexture||y.isCompressedArrayTexture)&&(Y=s.TEXTURE_2D_ARRAY),y.isData3DTexture&&(Y=s.TEXTURE_3D);let J=ie(b,y),W=y.source;e.bindTexture(Y,b.__webglTexture,s.TEXTURE0+q);let yt=n.get(W);if(W.version!==yt.__version||J===!0){e.activeTexture(s.TEXTURE0+q);let ot=Xt.getPrimaries(Xt.workingColorSpace),ft=y.colorSpace===Un?null:Xt.getPrimaries(y.colorSpace),Wt=y.colorSpace===Un||ot===ft?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Wt);let Q=A(y.image,!1,i.maxTextureSize);Q=ae(y,Q);let pt=r.convert(y.format,y.colorSpace),St=r.convert(y.type),wt=C(y.internalFormat,pt,St,y.colorSpace,y.isVideoTexture);kt(Y,y);let gt,Ht=y.mipmaps,Dt=y.isVideoTexture!==!0,se=yt.__version===void 0||J===!0,V=W.dataReady,rt=w(y,Q);if(y.isDepthTexture)wt=x(y.format===Pi,y.type),se&&(Dt?e.texStorage2D(s.TEXTURE_2D,1,wt,Q.width,Q.height):e.texImage2D(s.TEXTURE_2D,0,wt,Q.width,Q.height,0,pt,St,null));else if(y.isDataTexture)if(Ht.length>0){Dt&&se&&e.texStorage2D(s.TEXTURE_2D,rt,wt,Ht[0].width,Ht[0].height);for(let B=0,K=Ht.length;B<K;B++)gt=Ht[B],Dt?V&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,gt.width,gt.height,pt,St,gt.data):e.texImage2D(s.TEXTURE_2D,B,wt,gt.width,gt.height,0,pt,St,gt.data);y.generateMipmaps=!1}else Dt?(se&&e.texStorage2D(s.TEXTURE_2D,rt,wt,Q.width,Q.height),V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,Q.width,Q.height,pt,St,Q.data)):e.texImage2D(s.TEXTURE_2D,0,wt,Q.width,Q.height,0,pt,St,Q.data);else if(y.isCompressedTexture)if(y.isCompressedArrayTexture){Dt&&se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,wt,Ht[0].width,Ht[0].height,Q.depth);for(let B=0,K=Ht.length;B<K;B++)if(gt=Ht[B],y.format!==tn)if(pt!==null)if(Dt){if(V)if(y.layerUpdates.size>0){let ht=Wc(gt.width,gt.height,y.format,y.type);for(let ct of y.layerUpdates){let Pt=gt.data.subarray(ct*ht/gt.data.BYTES_PER_ELEMENT,(ct+1)*ht/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,ct,gt.width,gt.height,1,pt,Pt)}y.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,gt.width,gt.height,Q.depth,pt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,B,wt,gt.width,gt.height,Q.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Dt?V&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,B,0,0,0,gt.width,gt.height,Q.depth,pt,St,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,B,wt,gt.width,gt.height,Q.depth,0,pt,St,gt.data)}else{Dt&&se&&e.texStorage2D(s.TEXTURE_2D,rt,wt,Ht[0].width,Ht[0].height);for(let B=0,K=Ht.length;B<K;B++)gt=Ht[B],y.format!==tn?pt!==null?Dt?V&&e.compressedTexSubImage2D(s.TEXTURE_2D,B,0,0,gt.width,gt.height,pt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,B,wt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Dt?V&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,gt.width,gt.height,pt,St,gt.data):e.texImage2D(s.TEXTURE_2D,B,wt,gt.width,gt.height,0,pt,St,gt.data)}else if(y.isDataArrayTexture)if(Dt){if(se&&e.texStorage3D(s.TEXTURE_2D_ARRAY,rt,wt,Q.width,Q.height,Q.depth),V)if(y.layerUpdates.size>0){let B=Wc(Q.width,Q.height,y.format,y.type);for(let K of y.layerUpdates){let ht=Q.data.subarray(K*B/Q.data.BYTES_PER_ELEMENT,(K+1)*B/Q.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,K,Q.width,Q.height,1,pt,St,ht)}y.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,Q.width,Q.height,Q.depth,pt,St,Q.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,wt,Q.width,Q.height,Q.depth,0,pt,St,Q.data);else if(y.isData3DTexture)Dt?(se&&e.texStorage3D(s.TEXTURE_3D,rt,wt,Q.width,Q.height,Q.depth),V&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,Q.width,Q.height,Q.depth,pt,St,Q.data)):e.texImage3D(s.TEXTURE_3D,0,wt,Q.width,Q.height,Q.depth,0,pt,St,Q.data);else if(y.isFramebufferTexture){if(se)if(Dt)e.texStorage2D(s.TEXTURE_2D,rt,wt,Q.width,Q.height);else{let B=Q.width,K=Q.height;for(let ht=0;ht<rt;ht++)e.texImage2D(s.TEXTURE_2D,ht,wt,B,K,0,pt,St,null),B>>=1,K>>=1}}else if(Ht.length>0){if(Dt&&se){let B=Mt(Ht[0]);e.texStorage2D(s.TEXTURE_2D,rt,wt,B.width,B.height)}for(let B=0,K=Ht.length;B<K;B++)gt=Ht[B],Dt?V&&e.texSubImage2D(s.TEXTURE_2D,B,0,0,pt,St,gt):e.texImage2D(s.TEXTURE_2D,B,wt,pt,St,gt);y.generateMipmaps=!1}else if(Dt){if(se){let B=Mt(Q);e.texStorage2D(s.TEXTURE_2D,rt,wt,B.width,B.height)}V&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,pt,St,Q)}else e.texImage2D(s.TEXTURE_2D,0,wt,pt,St,Q);g(y)&&f(Y),yt.__version=W.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function et(b,y,q){if(y.image.length!==6)return;let Y=ie(b,y),J=y.source;e.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+q);let W=n.get(J);if(J.version!==W.__version||Y===!0){e.activeTexture(s.TEXTURE0+q);let yt=Xt.getPrimaries(Xt.workingColorSpace),ot=y.colorSpace===Un?null:Xt.getPrimaries(y.colorSpace),ft=y.colorSpace===Un||yt===ot?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,y.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,y.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,y.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let Wt=y.isCompressedTexture||y.image[0].isCompressedTexture,Q=y.image[0]&&y.image[0].isDataTexture,pt=[];for(let K=0;K<6;K++)!Wt&&!Q?pt[K]=A(y.image[K],!0,i.maxCubemapSize):pt[K]=Q?y.image[K].image:y.image[K],pt[K]=ae(y,pt[K]);let St=pt[0],wt=r.convert(y.format,y.colorSpace),gt=r.convert(y.type),Ht=C(y.internalFormat,wt,gt,y.colorSpace),Dt=y.isVideoTexture!==!0,se=W.__version===void 0||Y===!0,V=J.dataReady,rt=w(y,St);kt(s.TEXTURE_CUBE_MAP,y);let B;if(Wt){Dt&&se&&e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ht,St.width,St.height);for(let K=0;K<6;K++){B=pt[K].mipmaps;for(let ht=0;ht<B.length;ht++){let ct=B[ht];y.format!==tn?wt!==null?Dt?V&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,wt,ct.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Ht,ct.width,ct.height,0,ct.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Dt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,0,0,ct.width,ct.height,wt,gt,ct.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht,Ht,ct.width,ct.height,0,wt,gt,ct.data)}}}else{if(B=y.mipmaps,Dt&&se){B.length>0&&rt++;let K=Mt(pt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,rt,Ht,K.width,K.height)}for(let K=0;K<6;K++)if(Q){Dt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,pt[K].width,pt[K].height,wt,gt,pt[K].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,pt[K].width,pt[K].height,0,wt,gt,pt[K].data);for(let ht=0;ht<B.length;ht++){let Pt=B[ht].image[K].image;Dt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,Pt.width,Pt.height,wt,gt,Pt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Ht,Pt.width,Pt.height,0,wt,gt,Pt.data)}}else{Dt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,wt,gt,pt[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Ht,wt,gt,pt[K]);for(let ht=0;ht<B.length;ht++){let ct=B[ht];Dt?V&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,0,0,wt,gt,ct.image[K]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+K,ht+1,Ht,wt,gt,ct.image[K])}}}g(y)&&f(s.TEXTURE_CUBE_MAP),W.__version=J.version,y.onUpdate&&y.onUpdate(y)}b.__version=y.version}function Ct(b,y,q,Y,J,W){let yt=r.convert(q.format,q.colorSpace),ot=r.convert(q.type),ft=C(q.internalFormat,yt,ot,q.colorSpace),Wt=n.get(y),Q=n.get(q);if(Q.__renderTarget=y,!Wt.__hasExternalTextures){let pt=Math.max(1,y.width>>W),St=Math.max(1,y.height>>W);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,W,ft,pt,St,y.depth,0,yt,ot,null):e.texImage2D(J,W,ft,pt,St,0,yt,ot,null)}e.bindFramebuffer(s.FRAMEBUFFER,b),Bt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,Y,J,Q.__webglTexture,0,Ot(y)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,Y,J,Q.__webglTexture,W),e.bindFramebuffer(s.FRAMEBUFFER,null)}function at(b,y,q){if(s.bindRenderbuffer(s.RENDERBUFFER,b),y.depthBuffer){let Y=y.depthTexture,J=Y&&Y.isDepthTexture?Y.type:null,W=x(y.stencilBuffer,J),yt=y.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ot=Ot(y);Bt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,ot,W,y.width,y.height):q?s.renderbufferStorageMultisample(s.RENDERBUFFER,ot,W,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,W,y.width,y.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,yt,s.RENDERBUFFER,b)}else{let Y=y.textures;for(let J=0;J<Y.length;J++){let W=Y[J],yt=r.convert(W.format,W.colorSpace),ot=r.convert(W.type),ft=C(W.internalFormat,yt,ot,W.colorSpace),Wt=Ot(y);q&&Bt(y)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Wt,ft,y.width,y.height):Bt(y)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Wt,ft,y.width,y.height):s.renderbufferStorage(s.RENDERBUFFER,ft,y.width,y.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Et(b,y){if(y&&y.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,b),!(y.depthTexture&&y.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Y=n.get(y.depthTexture);Y.__renderTarget=y,(!Y.__webglTexture||y.depthTexture.image.width!==y.width||y.depthTexture.image.height!==y.height)&&(y.depthTexture.image.width=y.width,y.depthTexture.image.height=y.height,y.depthTexture.needsUpdate=!0),Z(y.depthTexture,0);let J=Y.__webglTexture,W=Ot(y);if(y.depthTexture.format===bi)Bt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(y.depthTexture.format===Pi)Bt(y)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,W):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Rt(b){let y=n.get(b),q=b.isWebGLCubeRenderTarget===!0;if(y.__boundDepthTexture!==b.depthTexture){let Y=b.depthTexture;if(y.__depthDisposeCallback&&y.__depthDisposeCallback(),Y){let J=()=>{delete y.__boundDepthTexture,delete y.__depthDisposeCallback,Y.removeEventListener("dispose",J)};Y.addEventListener("dispose",J),y.__depthDisposeCallback=J}y.__boundDepthTexture=Y}if(b.depthTexture&&!y.__autoAllocateDepthBuffer){if(q)throw new Error("target.depthTexture not supported in Cube render targets");Et(y.__webglFramebuffer,b)}else if(q){y.__webglDepthbuffer=[];for(let Y=0;Y<6;Y++)if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer[Y]),y.__webglDepthbuffer[Y]===void 0)y.__webglDepthbuffer[Y]=s.createRenderbuffer(),at(y.__webglDepthbuffer[Y],b,!1);else{let J=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,W=y.__webglDepthbuffer[Y];s.bindRenderbuffer(s.RENDERBUFFER,W),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,W)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,y.__webglFramebuffer),y.__webglDepthbuffer===void 0)y.__webglDepthbuffer=s.createRenderbuffer(),at(y.__webglDepthbuffer,b,!1);else{let Y=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=y.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,Y,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function Ft(b,y,q){let Y=n.get(b);y!==void 0&&Ct(Y.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),q!==void 0&&Rt(b)}function ue(b){let y=b.texture,q=n.get(b),Y=n.get(y);b.addEventListener("dispose",E);let J=b.textures,W=b.isWebGLCubeRenderTarget===!0,yt=J.length>1;if(yt||(Y.__webglTexture===void 0&&(Y.__webglTexture=s.createTexture()),Y.__version=y.version,a.memory.textures++),W){q.__webglFramebuffer=[];for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer[ot]=[];for(let ft=0;ft<y.mipmaps.length;ft++)q.__webglFramebuffer[ot][ft]=s.createFramebuffer()}else q.__webglFramebuffer[ot]=s.createFramebuffer()}else{if(y.mipmaps&&y.mipmaps.length>0){q.__webglFramebuffer=[];for(let ot=0;ot<y.mipmaps.length;ot++)q.__webglFramebuffer[ot]=s.createFramebuffer()}else q.__webglFramebuffer=s.createFramebuffer();if(yt)for(let ot=0,ft=J.length;ot<ft;ot++){let Wt=n.get(J[ot]);Wt.__webglTexture===void 0&&(Wt.__webglTexture=s.createTexture(),a.memory.textures++)}if(b.samples>0&&Bt(b)===!1){q.__webglMultisampledFramebuffer=s.createFramebuffer(),q.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,q.__webglMultisampledFramebuffer);for(let ot=0;ot<J.length;ot++){let ft=J[ot];q.__webglColorRenderbuffer[ot]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,q.__webglColorRenderbuffer[ot]);let Wt=r.convert(ft.format,ft.colorSpace),Q=r.convert(ft.type),pt=C(ft.internalFormat,Wt,Q,ft.colorSpace,b.isXRRenderTarget===!0),St=Ot(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,St,pt,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ot,s.RENDERBUFFER,q.__webglColorRenderbuffer[ot])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(q.__webglDepthRenderbuffer=s.createRenderbuffer(),at(q.__webglDepthRenderbuffer,b,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(W){e.bindTexture(s.TEXTURE_CUBE_MAP,Y.__webglTexture),kt(s.TEXTURE_CUBE_MAP,y);for(let ot=0;ot<6;ot++)if(y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Ct(q.__webglFramebuffer[ot][ft],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,ft);else Ct(q.__webglFramebuffer[ot],b,y,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ot,0);g(y)&&f(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(yt){for(let ot=0,ft=J.length;ot<ft;ot++){let Wt=J[ot],Q=n.get(Wt);e.bindTexture(s.TEXTURE_2D,Q.__webglTexture),kt(s.TEXTURE_2D,Wt),Ct(q.__webglFramebuffer,b,Wt,s.COLOR_ATTACHMENT0+ot,s.TEXTURE_2D,0),g(Wt)&&f(s.TEXTURE_2D)}e.unbindTexture()}else{let ot=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(ot=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(ot,Y.__webglTexture),kt(ot,y),y.mipmaps&&y.mipmaps.length>0)for(let ft=0;ft<y.mipmaps.length;ft++)Ct(q.__webglFramebuffer[ft],b,y,s.COLOR_ATTACHMENT0,ot,ft);else Ct(q.__webglFramebuffer,b,y,s.COLOR_ATTACHMENT0,ot,0);g(y)&&f(ot),e.unbindTexture()}b.depthBuffer&&Rt(b)}function Gt(b){let y=b.textures;for(let q=0,Y=y.length;q<Y;q++){let J=y[q];if(g(J)){let W=v(b),yt=n.get(J).__webglTexture;e.bindTexture(W,yt),f(W),e.unbindTexture()}}}let ge=[],U=[];function Ge(b){if(b.samples>0){if(Bt(b)===!1){let y=b.textures,q=b.width,Y=b.height,J=s.COLOR_BUFFER_BIT,W=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,yt=n.get(b),ot=y.length>1;if(ot)for(let ft=0;ft<y.length;ft++)e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,yt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglFramebuffer);for(let ft=0;ft<y.length;ft++){if(b.resolveDepthBuffer&&(b.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&b.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),ot){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Wt=n.get(y[ft]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,Wt,0)}s.blitFramebuffer(0,0,q,Y,0,0,q,Y,J,s.NEAREST),c===!0&&(ge.length=0,U.length=0,ge.push(s.COLOR_ATTACHMENT0+ft),b.depthBuffer&&b.resolveDepthBuffer===!1&&(ge.push(W),U.push(W),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,U)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,ge))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),ot)for(let ft=0;ft<y.length;ft++){e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.RENDERBUFFER,yt.__webglColorRenderbuffer[ft]);let Wt=n.get(y[ft]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,yt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+ft,s.TEXTURE_2D,Wt,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,yt.__webglMultisampledFramebuffer)}else if(b.depthBuffer&&b.resolveDepthBuffer===!1&&c){let y=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[y])}}}function Ot(b){return Math.min(i.maxSamples,b.samples)}function Bt(b){let y=n.get(b);return b.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&y.__useRenderToTexture!==!1}function bt(b){let y=a.render.frame;h.get(b)!==y&&(h.set(b,y),b.update())}function ae(b,y){let q=b.colorSpace,Y=b.format,J=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||q!==qi&&q!==Un&&(Xt.getTransfer(q)===ne?(Y!==tn||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",q)),y}function Mt(b){return typeof HTMLImageElement!="undefined"&&b instanceof HTMLImageElement?(l.width=b.naturalWidth||b.width,l.height=b.naturalHeight||b.height):typeof VideoFrame!="undefined"&&b instanceof VideoFrame?(l.width=b.displayWidth,l.height=b.displayHeight):(l.width=b.width,l.height=b.height),l}this.allocateTextureUnit=N,this.resetTextureUnits=k,this.setTexture2D=Z,this.setTexture2DArray=G,this.setTexture3D=$,this.setTextureCube=O,this.rebindTextures=Ft,this.setupRenderTarget=ue,this.updateRenderTargetMipmap=Gt,this.updateMultisampleRenderTarget=Ge,this.setupDepthRenderbuffer=Rt,this.setupFrameBufferTexture=Ct,this.useMultisampledRTT=Bt}function Cg(s,t){function e(n,i=Un){let r,a=Xt.getTransfer(i);if(n===In)return s.UNSIGNED_BYTE;if(n===yo)return s.UNSIGNED_SHORT_4_4_4_4;if(n===_o)return s.UNSIGNED_SHORT_5_5_5_1;if(n===nl)return s.UNSIGNED_INT_5_9_9_9_REV;if(n===tl)return s.BYTE;if(n===el)return s.SHORT;if(n===Qi)return s.UNSIGNED_SHORT;if(n===Co)return s.INT;if(n===ni)return s.UNSIGNED_INT;if(n===cn)return s.FLOAT;if(n===ns)return s.HALF_FLOAT;if(n===il)return s.ALPHA;if(n===sl)return s.RGB;if(n===tn)return s.RGBA;if(n===rl)return s.LUMINANCE;if(n===al)return s.LUMINANCE_ALPHA;if(n===bi)return s.DEPTH_COMPONENT;if(n===Pi)return s.DEPTH_STENCIL;if(n===Io)return s.RED;if(n===Mo)return s.RED_INTEGER;if(n===ol)return s.RG;if(n===bo)return s.RG_INTEGER;if(n===So)return s.RGBA_INTEGER;if(n===Ls||n===Us||n===Ds||n===qs)if(a===ne)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Ls)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Ls)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Us)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ds)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===qs)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===fa||n===pa||n===ga||n===ma)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===fa)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===pa)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===ga)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ma)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Aa||n===xa||n===va)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Aa||n===xa)return a===ne?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Ca||n===ya||n===_a||n===Ia||n===Ma||n===ba||n===Sa||n===Ea||n===wa||n===Ta||n===Ra||n===Va||n===Pa||n===La)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Ca)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ya)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===_a)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Ia)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ma)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===ba)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Sa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ea)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===wa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ta)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Ra)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Va)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Pa)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===La)return a===ne?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Ns||n===Ua||n===Da)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Ns)return a===ne?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Ua)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Da)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cl||n===qa||n===Na||n===za)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Ns)return r.COMPRESSED_RED_RGTC1_EXT;if(n===qa)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Na)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===za)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Vi?s.UNSIGNED_INT_24_8:s[n]!==void 0?s[n]:null}return{convert:e}}var to=class extends Pe{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Qt=class extends ye{constructor(){super(),this.isGroup=!0,this.type="Group"}},yg={type:"move"},Ji=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Qt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Qt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Qt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let i=null,r=null,a=null,o=this._targetRay,c=this._grip,l=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(l&&t.hand){a=!0;for(let A of t.hand.values()){let g=e.getJointPose(A,n),f=this._getHandJoint(l,A);g!==null&&(f.matrix.fromArray(g.transform.matrix),f.matrix.decompose(f.position,f.rotation,f.scale),f.matrixWorldNeedsUpdate=!0,f.jointRadius=g.radius),f.visible=g!==null}let h=l.joints["index-finger-tip"],u=l.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,m=.005;l.inputState.pinching&&d>p+m?(l.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!l.inputState.pinching&&d<=p-m&&(l.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(i=e.getPose(t.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(o.matrix.fromArray(i.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,i.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(i.linearVelocity)):o.hasLinearVelocity=!1,i.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(i.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(yg)))}return o!==null&&(o.visible=i!==null),c!==null&&(c.visible=r!==null),l!==null&&(l.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Qt;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},_g=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,eo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let i=new Ne,r=t.properties.get(i);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=i}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ln({vertexShader:_g,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Yt(new hn(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},no=class extends zn{constructor(t,e){super();let n=this,i=null,r=1,a=null,o="local-floor",c=1,l=null,h=null,u=null,d=null,p=null,m=null,A=new eo,g=e.getContextAttributes(),f=null,v=null,C=[],x=[],w=new Vt,S=null,E=new Pe;E.viewport=new fe;let T=new Pe;T.viewport=new fe;let M=[E,T],_=new to,R=null,k=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=C[X];return et===void 0&&(et=new Ji,C[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=C[X];return et===void 0&&(et=new Ji,C[X]=et),et.getGripSpace()},this.getHand=function(X){let et=C[X];return et===void 0&&(et=new Ji,C[X]=et),et.getHandSpace()};function N(X){let et=x.indexOf(X.inputSource);if(et===-1)return;let Ct=C[et];Ct!==void 0&&(Ct.update(X.inputSource,X.frame,l||a),Ct.dispatchEvent({type:X.type,data:X.inputSource}))}function H(){i.removeEventListener("select",N),i.removeEventListener("selectstart",N),i.removeEventListener("selectend",N),i.removeEventListener("squeeze",N),i.removeEventListener("squeezestart",N),i.removeEventListener("squeezeend",N),i.removeEventListener("end",H),i.removeEventListener("inputsourceschange",Z);for(let X=0;X<C.length;X++){let et=x[X];et!==null&&(x[X]=null,C[X].disconnect(et))}R=null,k=null,A.reset(),t.setRenderTarget(f),p=null,d=null,u=null,i=null,v=null,ie.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(w.width,w.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return l||a},this.setReferenceSpace=function(X){l=X},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return m},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(f=t.getRenderTarget(),i.addEventListener("select",N),i.addEventListener("selectstart",N),i.addEventListener("selectend",N),i.addEventListener("squeeze",N),i.addEventListener("squeezestart",N),i.addEventListener("squeezeend",N),i.addEventListener("end",H),i.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(w),i.renderState.layers===void 0){let et={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(i,e,et),i.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),v=new Mn(p.framebufferWidth,p.framebufferHeight,{format:tn,type:In,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let et=null,Ct=null,at=null;g.depth&&(at=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=g.stencil?Pi:bi,Ct=g.stencil?Vi:ni);let Et={colorFormat:e.RGBA8,depthFormat:at,scaleFactor:r};u=new XRWebGLBinding(i,e),d=u.createProjectionLayer(Et),i.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),v=new Mn(d.textureWidth,d.textureHeight,{format:tn,type:In,depthTexture:new js(d.textureWidth,d.textureHeight,Ct,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}v.isXRRenderTarget=!0,this.setFoveation(c),l=null,a=await i.requestReferenceSpace(o),ie.setContext(i),ie.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode},this.getDepthTexture=function(){return A.getDepthTexture()};function Z(X){for(let et=0;et<X.removed.length;et++){let Ct=X.removed[et],at=x.indexOf(Ct);at>=0&&(x[at]=null,C[at].disconnect(Ct))}for(let et=0;et<X.added.length;et++){let Ct=X.added[et],at=x.indexOf(Ct);if(at===-1){for(let Rt=0;Rt<C.length;Rt++)if(Rt>=x.length){x.push(Ct),at=Rt;break}else if(x[Rt]===null){x[Rt]=Ct,at=Rt;break}if(at===-1)break}let Et=C[at];Et&&Et.connect(Ct)}}let G=new D,$=new D;function O(X,et,Ct){G.setFromMatrixPosition(et.matrixWorld),$.setFromMatrixPosition(Ct.matrixWorld);let at=G.distanceTo($),Et=et.projectionMatrix.elements,Rt=Ct.projectionMatrix.elements,Ft=Et[14]/(Et[10]-1),ue=Et[14]/(Et[10]+1),Gt=(Et[9]+1)/Et[5],ge=(Et[9]-1)/Et[5],U=(Et[8]-1)/Et[0],Ge=(Rt[8]+1)/Rt[0],Ot=Ft*U,Bt=Ft*Ge,bt=at/(-U+Ge),ae=bt*-U;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ae),X.translateZ(bt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),Et[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let Mt=Ft+bt,b=ue+bt,y=Ot-ae,q=Bt+(at-ae),Y=Gt*ue/b*Mt,J=ge*ue/b*Mt;X.projectionMatrix.makePerspective(y,q,Y,J,Mt,b),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function st(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;let et=X.near,Ct=X.far;A.texture!==null&&(A.depthNear>0&&(et=A.depthNear),A.depthFar>0&&(Ct=A.depthFar)),_.near=T.near=E.near=et,_.far=T.far=E.far=Ct,(R!==_.near||k!==_.far)&&(i.updateRenderState({depthNear:_.near,depthFar:_.far}),R=_.near,k=_.far),E.layers.mask=X.layers.mask|2,T.layers.mask=X.layers.mask|4,_.layers.mask=E.layers.mask|T.layers.mask;let at=X.parent,Et=_.cameras;st(_,at);for(let Rt=0;Rt<Et.length;Rt++)st(Et[Rt],at);Et.length===2?O(_,E,T):_.projectionMatrix.copy(E.projectionMatrix),dt(X,_,at)};function dt(X,et,Ct){Ct===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(Ct.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=Fa*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return _},this.getFoveation=function(){if(!(d===null&&p===null))return c},this.setFoveation=function(X){c=X,d!==null&&(d.fixedFoveation=X),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=X)},this.hasDepthSensing=function(){return A.texture!==null},this.getDepthSensingMesh=function(){return A.getMesh(_)};let It=null;function kt(X,et){if(h=et.getViewerPose(l||a),m=et,h!==null){let Ct=h.views;p!==null&&(t.setRenderTargetFramebuffer(v,p.framebuffer),t.setRenderTarget(v));let at=!1;Ct.length!==_.cameras.length&&(_.cameras.length=0,at=!0);for(let Rt=0;Rt<Ct.length;Rt++){let Ft=Ct[Rt],ue=null;if(p!==null)ue=p.getViewport(Ft);else{let ge=u.getViewSubImage(d,Ft);ue=ge.viewport,Rt===0&&(t.setRenderTargetTextures(v,ge.colorTexture,d.ignoreDepthValues?void 0:ge.depthStencilTexture),t.setRenderTarget(v))}let Gt=M[Rt];Gt===void 0&&(Gt=new Pe,Gt.layers.enable(Rt),Gt.viewport=new fe,M[Rt]=Gt),Gt.matrix.fromArray(Ft.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(Ft.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(ue.x,ue.y,ue.width,ue.height),Rt===0&&(_.matrix.copy(Gt.matrix),_.matrix.decompose(_.position,_.quaternion,_.scale)),at===!0&&_.cameras.push(Gt)}let Et=i.enabledFeatures;if(Et&&Et.includes("depth-sensing")){let Rt=u.getDepthInformation(Ct[0]);Rt&&Rt.isValid&&Rt.texture&&A.init(t,Rt,i.renderState)}}for(let Ct=0;Ct<C.length;Ct++){let at=x[Ct],Et=C[Ct];at!==null&&Et!==void 0&&Et.update(at,et,l||a)}It&&It(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),m=null}let ie=new pl;ie.setAnimationLoop(kt),this.setAnimationLoop=function(X){It=X},this.dispose=function(){}}},Zn=new Ke,Mg=new ee;function bg(s,t){function e(g,f){g.matrixAutoUpdate===!0&&g.updateMatrix(),f.value.copy(g.matrix)}function n(g,f){f.color.getRGB(g.fogColor.value,fl(s)),f.isFog?(g.fogNear.value=f.near,g.fogFar.value=f.far):f.isFogExp2&&(g.fogDensity.value=f.density)}function i(g,f,v,C,x){f.isMeshBasicMaterial||f.isMeshLambertMaterial?r(g,f):f.isMeshToonMaterial?(r(g,f),u(g,f)):f.isMeshPhongMaterial?(r(g,f),h(g,f)):f.isMeshStandardMaterial?(r(g,f),d(g,f),f.isMeshPhysicalMaterial&&p(g,f,x)):f.isMeshMatcapMaterial?(r(g,f),m(g,f)):f.isMeshDepthMaterial?r(g,f):f.isMeshDistanceMaterial?(r(g,f),A(g,f)):f.isMeshNormalMaterial?r(g,f):f.isLineBasicMaterial?(a(g,f),f.isLineDashedMaterial&&o(g,f)):f.isPointsMaterial?c(g,f,v,C):f.isSpriteMaterial?l(g,f):f.isShadowMaterial?(g.color.value.copy(f.color),g.opacity.value=f.opacity):f.isShaderMaterial&&(f.uniformsNeedUpdate=!1)}function r(g,f){g.opacity.value=f.opacity,f.color&&g.diffuse.value.copy(f.color),f.emissive&&g.emissive.value.copy(f.emissive).multiplyScalar(f.emissiveIntensity),f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.bumpMap&&(g.bumpMap.value=f.bumpMap,e(f.bumpMap,g.bumpMapTransform),g.bumpScale.value=f.bumpScale,f.side===qe&&(g.bumpScale.value*=-1)),f.normalMap&&(g.normalMap.value=f.normalMap,e(f.normalMap,g.normalMapTransform),g.normalScale.value.copy(f.normalScale),f.side===qe&&g.normalScale.value.negate()),f.displacementMap&&(g.displacementMap.value=f.displacementMap,e(f.displacementMap,g.displacementMapTransform),g.displacementScale.value=f.displacementScale,g.displacementBias.value=f.displacementBias),f.emissiveMap&&(g.emissiveMap.value=f.emissiveMap,e(f.emissiveMap,g.emissiveMapTransform)),f.specularMap&&(g.specularMap.value=f.specularMap,e(f.specularMap,g.specularMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest);let v=t.get(f),C=v.envMap,x=v.envMapRotation;C&&(g.envMap.value=C,Zn.copy(x),Zn.x*=-1,Zn.y*=-1,Zn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(Zn.y*=-1,Zn.z*=-1),g.envMapRotation.value.setFromMatrix4(Mg.makeRotationFromEuler(Zn)),g.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=f.reflectivity,g.ior.value=f.ior,g.refractionRatio.value=f.refractionRatio),f.lightMap&&(g.lightMap.value=f.lightMap,g.lightMapIntensity.value=f.lightMapIntensity,e(f.lightMap,g.lightMapTransform)),f.aoMap&&(g.aoMap.value=f.aoMap,g.aoMapIntensity.value=f.aoMapIntensity,e(f.aoMap,g.aoMapTransform))}function a(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform))}function o(g,f){g.dashSize.value=f.dashSize,g.totalSize.value=f.dashSize+f.gapSize,g.scale.value=f.scale}function c(g,f,v,C){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.size.value=f.size*v,g.scale.value=C*.5,f.map&&(g.map.value=f.map,e(f.map,g.uvTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function l(g,f){g.diffuse.value.copy(f.color),g.opacity.value=f.opacity,g.rotation.value=f.rotation,f.map&&(g.map.value=f.map,e(f.map,g.mapTransform)),f.alphaMap&&(g.alphaMap.value=f.alphaMap,e(f.alphaMap,g.alphaMapTransform)),f.alphaTest>0&&(g.alphaTest.value=f.alphaTest)}function h(g,f){g.specular.value.copy(f.specular),g.shininess.value=Math.max(f.shininess,1e-4)}function u(g,f){f.gradientMap&&(g.gradientMap.value=f.gradientMap)}function d(g,f){g.metalness.value=f.metalness,f.metalnessMap&&(g.metalnessMap.value=f.metalnessMap,e(f.metalnessMap,g.metalnessMapTransform)),g.roughness.value=f.roughness,f.roughnessMap&&(g.roughnessMap.value=f.roughnessMap,e(f.roughnessMap,g.roughnessMapTransform)),f.envMap&&(g.envMapIntensity.value=f.envMapIntensity)}function p(g,f,v){g.ior.value=f.ior,f.sheen>0&&(g.sheenColor.value.copy(f.sheenColor).multiplyScalar(f.sheen),g.sheenRoughness.value=f.sheenRoughness,f.sheenColorMap&&(g.sheenColorMap.value=f.sheenColorMap,e(f.sheenColorMap,g.sheenColorMapTransform)),f.sheenRoughnessMap&&(g.sheenRoughnessMap.value=f.sheenRoughnessMap,e(f.sheenRoughnessMap,g.sheenRoughnessMapTransform))),f.clearcoat>0&&(g.clearcoat.value=f.clearcoat,g.clearcoatRoughness.value=f.clearcoatRoughness,f.clearcoatMap&&(g.clearcoatMap.value=f.clearcoatMap,e(f.clearcoatMap,g.clearcoatMapTransform)),f.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=f.clearcoatRoughnessMap,e(f.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),f.clearcoatNormalMap&&(g.clearcoatNormalMap.value=f.clearcoatNormalMap,e(f.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(f.clearcoatNormalScale),f.side===qe&&g.clearcoatNormalScale.value.negate())),f.dispersion>0&&(g.dispersion.value=f.dispersion),f.iridescence>0&&(g.iridescence.value=f.iridescence,g.iridescenceIOR.value=f.iridescenceIOR,g.iridescenceThicknessMinimum.value=f.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=f.iridescenceThicknessRange[1],f.iridescenceMap&&(g.iridescenceMap.value=f.iridescenceMap,e(f.iridescenceMap,g.iridescenceMapTransform)),f.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=f.iridescenceThicknessMap,e(f.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),f.transmission>0&&(g.transmission.value=f.transmission,g.transmissionSamplerMap.value=v.texture,g.transmissionSamplerSize.value.set(v.width,v.height),f.transmissionMap&&(g.transmissionMap.value=f.transmissionMap,e(f.transmissionMap,g.transmissionMapTransform)),g.thickness.value=f.thickness,f.thicknessMap&&(g.thicknessMap.value=f.thicknessMap,e(f.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=f.attenuationDistance,g.attenuationColor.value.copy(f.attenuationColor)),f.anisotropy>0&&(g.anisotropyVector.value.set(f.anisotropy*Math.cos(f.anisotropyRotation),f.anisotropy*Math.sin(f.anisotropyRotation)),f.anisotropyMap&&(g.anisotropyMap.value=f.anisotropyMap,e(f.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=f.specularIntensity,g.specularColor.value.copy(f.specularColor),f.specularColorMap&&(g.specularColorMap.value=f.specularColorMap,e(f.specularColorMap,g.specularColorMapTransform)),f.specularIntensityMap&&(g.specularIntensityMap.value=f.specularIntensityMap,e(f.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,f){f.matcap&&(g.matcap.value=f.matcap)}function A(g,f){let v=t.get(f).light;g.referencePosition.value.setFromMatrixPosition(v.matrixWorld),g.nearDistance.value=v.shadow.camera.near,g.farDistance.value=v.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Sg(s,t,e,n){let i={},r={},a=[],o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function c(v,C){let x=C.program;n.uniformBlockBinding(v,x)}function l(v,C){let x=i[v.id];x===void 0&&(m(v),x=h(v),i[v.id]=x,v.addEventListener("dispose",g));let w=C.program;n.updateUBOMapping(v,w);let S=t.render.frame;r[v.id]!==S&&(d(v),r[v.id]=S)}function h(v){let C=u();v.__bindingPointIndex=C;let x=s.createBuffer(),w=v.__size,S=v.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,w,S),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,C,x),x}function u(){for(let v=0;v<o;v++)if(a.indexOf(v)===-1)return a.push(v),v;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(v){let C=i[v.id],x=v.uniforms,w=v.__cache;s.bindBuffer(s.UNIFORM_BUFFER,C);for(let S=0,E=x.length;S<E;S++){let T=Array.isArray(x[S])?x[S]:[x[S]];for(let M=0,_=T.length;M<_;M++){let R=T[M];if(p(R,S,M,w)===!0){let k=R.__offset,N=Array.isArray(R.value)?R.value:[R.value],H=0;for(let Z=0;Z<N.length;Z++){let G=N[Z],$=A(G);typeof G=="number"||typeof G=="boolean"?(R.__data[0]=G,s.bufferSubData(s.UNIFORM_BUFFER,k+H,R.__data)):G.isMatrix3?(R.__data[0]=G.elements[0],R.__data[1]=G.elements[1],R.__data[2]=G.elements[2],R.__data[3]=0,R.__data[4]=G.elements[3],R.__data[5]=G.elements[4],R.__data[6]=G.elements[5],R.__data[7]=0,R.__data[8]=G.elements[6],R.__data[9]=G.elements[7],R.__data[10]=G.elements[8],R.__data[11]=0):(G.toArray(R.__data,H),H+=$.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,k,R.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function p(v,C,x,w){let S=v.value,E=C+"_"+x;if(w[E]===void 0)return typeof S=="number"||typeof S=="boolean"?w[E]=S:w[E]=S.clone(),!0;{let T=w[E];if(typeof S=="number"||typeof S=="boolean"){if(T!==S)return w[E]=S,!0}else if(T.equals(S)===!1)return T.copy(S),!0}return!1}function m(v){let C=v.uniforms,x=0,w=16;for(let E=0,T=C.length;E<T;E++){let M=Array.isArray(C[E])?C[E]:[C[E]];for(let _=0,R=M.length;_<R;_++){let k=M[_],N=Array.isArray(k.value)?k.value:[k.value];for(let H=0,Z=N.length;H<Z;H++){let G=N[H],$=A(G),O=x%w,st=O%$.boundary,dt=O+st;x+=st,dt!==0&&w-dt<$.storage&&(x+=w-dt),k.__data=new Float32Array($.storage/Float32Array.BYTES_PER_ELEMENT),k.__offset=x,x+=$.storage}}}let S=x%w;return S>0&&(x+=w-S),v.__size=x,v.__cache={},this}function A(v){let C={boundary:0,storage:0};return typeof v=="number"||typeof v=="boolean"?(C.boundary=4,C.storage=4):v.isVector2?(C.boundary=8,C.storage=8):v.isVector3||v.isColor?(C.boundary=16,C.storage=12):v.isVector4?(C.boundary=16,C.storage=16):v.isMatrix3?(C.boundary=48,C.storage=48):v.isMatrix4?(C.boundary=64,C.storage=64):v.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",v),C}function g(v){let C=v.target;C.removeEventListener("dispose",g);let x=a.indexOf(C.__bindingPointIndex);a.splice(x,1),s.deleteBuffer(i[C.id]),delete i[C.id],delete r[C.id]}function f(){for(let v in i)s.deleteBuffer(i[v]);a=[],i={},r={}}return{bind:c,update:l,dispose:f}}var Qs=class{constructor(t={}){let{canvas:e=Th(),context:n=null,depth:i=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:l=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext!="undefined"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let m=new Uint32Array(4),A=new Int32Array(4),g=null,f=null,v=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Re,this.toneMapping=qn,this.toneMappingExposure=1;let x=this,w=!1,S=0,E=0,T=null,M=-1,_=null,R=new fe,k=new fe,N=null,H=new Nt(0),Z=0,G=e.width,$=e.height,O=1,st=null,dt=null,It=new fe(0,0,G,$),kt=new fe(0,0,G,$),ie=!1,X=new $i,et=!1,Ct=!1,at=new ee,Et=new ee,Rt=new D,Ft=new fe,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Gt=!1;function ge(){return T===null?O:1}let U=n;function Ge(I,P){return e.getContext(I,P)}try{let I={alpha:!0,depth:i,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:l,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xo}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",ht,!1),e.addEventListener("webglcontextcreationerror",ct,!1),U===null){let P="webgl2";if(U=Ge(P,I),U===null)throw Ge(P)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(I){throw console.error("THREE.WebGLRenderer: "+I.message),I}let Ot,Bt,bt,ae,Mt,b,y,q,Y,J,W,yt,ot,ft,Wt,Q,pt,St,wt,gt,Ht,Dt,se,V;function rt(){Ot=new Bf(U),Ot.init(),Dt=new Cg(U,Ot),Bt=new qf(U,Ot,t,Dt),bt=new Ag(U,Ot),Bt.reverseDepthBuffer&&d&&bt.buffers.depth.setReversed(!0),ae=new Wf(U),Mt=new sg,b=new vg(U,Ot,bt,Mt,Bt,Dt,ae),y=new zf(x),q=new Of(x),Y=new jh(U),se=new Uf(U,Y),J=new Hf(U,Y,ae,se),W=new Yf(U,J,Y,ae),wt=new Xf(U,Bt,b),Q=new Nf(Mt),yt=new ig(x,y,q,Ot,Bt,se,Q),ot=new bg(x,Mt),ft=new ag,Wt=new dg(Ot),St=new Lf(x,y,q,bt,W,p,c),pt=new gg(x,W,Bt),V=new Sg(U,ae,Bt,bt),gt=new Df(U,Ot,ae),Ht=new Gf(U,Ot,ae),ae.programs=yt.programs,x.capabilities=Bt,x.extensions=Ot,x.properties=Mt,x.renderLists=ft,x.shadowMap=pt,x.state=bt,x.info=ae}rt();let B=new no(x,U);this.xr=B,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let I=Ot.get("WEBGL_lose_context");I&&I.loseContext()},this.forceContextRestore=function(){let I=Ot.get("WEBGL_lose_context");I&&I.restoreContext()},this.getPixelRatio=function(){return O},this.setPixelRatio=function(I){I!==void 0&&(O=I,this.setSize(G,$,!1))},this.getSize=function(I){return I.set(G,$)},this.setSize=function(I,P,z=!0){if(B.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=I,$=P,e.width=Math.floor(I*O),e.height=Math.floor(P*O),z===!0&&(e.style.width=I+"px",e.style.height=P+"px"),this.setViewport(0,0,I,P)},this.getDrawingBufferSize=function(I){return I.set(G*O,$*O).floor()},this.setDrawingBufferSize=function(I,P,z){G=I,$=P,O=z,e.width=Math.floor(I*z),e.height=Math.floor(P*z),this.setViewport(0,0,I,P)},this.getCurrentViewport=function(I){return I.copy(R)},this.getViewport=function(I){return I.copy(It)},this.setViewport=function(I,P,z,F){I.isVector4?It.set(I.x,I.y,I.z,I.w):It.set(I,P,z,F),bt.viewport(R.copy(It).multiplyScalar(O).round())},this.getScissor=function(I){return I.copy(kt)},this.setScissor=function(I,P,z,F){I.isVector4?kt.set(I.x,I.y,I.z,I.w):kt.set(I,P,z,F),bt.scissor(k.copy(kt).multiplyScalar(O).round())},this.getScissorTest=function(){return ie},this.setScissorTest=function(I){bt.setScissorTest(ie=I)},this.setOpaqueSort=function(I){st=I},this.setTransparentSort=function(I){dt=I},this.getClearColor=function(I){return I.copy(St.getClearColor())},this.setClearColor=function(){St.setClearColor.apply(St,arguments)},this.getClearAlpha=function(){return St.getClearAlpha()},this.setClearAlpha=function(){St.setClearAlpha.apply(St,arguments)},this.clear=function(I=!0,P=!0,z=!0){let F=0;if(I){let L=!1;if(T!==null){let tt=T.texture.format;L=tt===So||tt===bo||tt===Mo}if(L){let tt=T.texture.type,lt=tt===In||tt===ni||tt===Qi||tt===Vi||tt===yo||tt===_o,At=St.getClearColor(),xt=St.getClearAlpha(),Tt=At.r,Lt=At.g,vt=At.b;lt?(m[0]=Tt,m[1]=Lt,m[2]=vt,m[3]=xt,U.clearBufferuiv(U.COLOR,0,m)):(A[0]=Tt,A[1]=Lt,A[2]=vt,A[3]=xt,U.clearBufferiv(U.COLOR,0,A))}else F|=U.COLOR_BUFFER_BIT}P&&(F|=U.DEPTH_BUFFER_BIT),z&&(F|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(F)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",ht,!1),e.removeEventListener("webglcontextcreationerror",ct,!1),ft.dispose(),Wt.dispose(),Mt.dispose(),y.dispose(),q.dispose(),W.dispose(),se.dispose(),V.dispose(),yt.dispose(),B.dispose(),B.removeEventListener("sessionstart",zo),B.removeEventListener("sessionend",ko),Hn.stop()};function K(I){I.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),w=!0}function ht(){console.log("THREE.WebGLRenderer: Context Restored."),w=!1;let I=ae.autoReset,P=pt.enabled,z=pt.autoUpdate,F=pt.needsUpdate,L=pt.type;rt(),ae.autoReset=I,pt.enabled=P,pt.autoUpdate=z,pt.needsUpdate=F,pt.type=L}function ct(I){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",I.statusMessage)}function Pt(I){let P=I.target;P.removeEventListener("dispose",Pt),de(P)}function de(I){Me(I),Mt.remove(I)}function Me(I){let P=Mt.get(I).programs;P!==void 0&&(P.forEach(function(z){yt.releaseProgram(z)}),I.isShaderMaterial&&yt.releaseShaderCache(I))}this.renderBufferDirect=function(I,P,z,F,L,tt){P===null&&(P=ue);let lt=L.isMesh&&L.matrixWorld.determinant()<0,At=zl(I,P,z,F,L);bt.setMaterial(F,lt);let xt=z.index,Tt=1;if(F.wireframe===!0){if(xt=J.getWireframeAttribute(z),xt===void 0)return;Tt=2}let Lt=z.drawRange,vt=z.attributes.position,Zt=Lt.start*Tt,re=(Lt.start+Lt.count)*Tt;tt!==null&&(Zt=Math.max(Zt,tt.start*Tt),re=Math.min(re,(tt.start+tt.count)*Tt)),xt!==null?(Zt=Math.max(Zt,0),re=Math.min(re,xt.count)):vt!=null&&(Zt=Math.max(Zt,0),re=Math.min(re,vt.count));let oe=re-Zt;if(oe<0||oe===1/0)return;se.setup(L,F,At,z,xt);let Ue,Jt=gt;if(xt!==null&&(Ue=Y.get(xt),Jt=Ht,Jt.setIndex(Ue)),L.isMesh)F.wireframe===!0?(bt.setLineWidth(F.wireframeLinewidth*ge()),Jt.setMode(U.LINES)):Jt.setMode(U.TRIANGLES);else if(L.isLine){let _t=F.linewidth;_t===void 0&&(_t=1),bt.setLineWidth(_t*ge()),L.isLineSegments?Jt.setMode(U.LINES):L.isLineLoop?Jt.setMode(U.LINE_LOOP):Jt.setMode(U.LINE_STRIP)}else L.isPoints?Jt.setMode(U.POINTS):L.isSprite&&Jt.setMode(U.TRIANGLES);if(L.isBatchedMesh)if(L._multiDrawInstances!==null)Jt.renderMultiDrawInstances(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount,L._multiDrawInstances);else if(Ot.get("WEBGL_multi_draw"))Jt.renderMultiDraw(L._multiDrawStarts,L._multiDrawCounts,L._multiDrawCount);else{let _t=L._multiDrawStarts,fn=L._multiDrawCounts,jt=L._multiDrawCount,Je=xt?Y.get(xt).bytesPerElement:1,oi=Mt.get(F).currentProgram.getUniforms();for(let Fe=0;Fe<jt;Fe++)oi.setValue(U,"_gl_DrawID",Fe),Jt.render(_t[Fe]/Je,fn[Fe])}else if(L.isInstancedMesh)Jt.renderInstances(Zt,oe,L.count);else if(z.isInstancedBufferGeometry){let _t=z._maxInstanceCount!==void 0?z._maxInstanceCount:1/0,fn=Math.min(z.instanceCount,_t);Jt.renderInstances(Zt,oe,fn)}else Jt.render(Zt,oe)};function te(I,P,z){I.transparent===!0&&I.side===Ye&&I.forceSinglePass===!1?(I.side=qe,I.needsUpdate=!0,os(I,P,z),I.side=Nn,I.needsUpdate=!0,os(I,P,z),I.side=Ye):os(I,P,z)}this.compile=function(I,P,z=null){z===null&&(z=I),f=Wt.get(z),f.init(P),C.push(f),z.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),I!==z&&I.traverseVisible(function(L){L.isLight&&L.layers.test(P.layers)&&(f.pushLight(L),L.castShadow&&f.pushShadow(L))}),f.setupLights();let F=new Set;return I.traverse(function(L){if(!(L.isMesh||L.isPoints||L.isLine||L.isSprite))return;let tt=L.material;if(tt)if(Array.isArray(tt))for(let lt=0;lt<tt.length;lt++){let At=tt[lt];te(At,z,L),F.add(At)}else te(tt,z,L),F.add(tt)}),C.pop(),f=null,F},this.compileAsync=function(I,P,z=null){let F=this.compile(I,P,z);return new Promise(L=>{function tt(){if(F.forEach(function(lt){Mt.get(lt).currentProgram.isReady()&&F.delete(lt)}),F.size===0){L(I);return}setTimeout(tt,10)}Ot.get("KHR_parallel_shader_compile")!==null?tt():setTimeout(tt,10)})};let Ze=null;function dn(I){Ze&&Ze(I)}function zo(){Hn.stop()}function ko(){Hn.start()}let Hn=new pl;Hn.setAnimationLoop(dn),typeof self!="undefined"&&Hn.setContext(self),this.setAnimationLoop=function(I){Ze=I,B.setAnimationLoop(I),I===null?Hn.stop():Hn.start()},B.addEventListener("sessionstart",zo),B.addEventListener("sessionend",ko),this.render=function(I,P){if(P!==void 0&&P.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(w===!0)return;if(I.matrixWorldAutoUpdate===!0&&I.updateMatrixWorld(),P.parent===null&&P.matrixWorldAutoUpdate===!0&&P.updateMatrixWorld(),B.enabled===!0&&B.isPresenting===!0&&(B.cameraAutoUpdate===!0&&B.updateCamera(P),P=B.getCamera()),I.isScene===!0&&I.onBeforeRender(x,I,P,T),f=Wt.get(I,C.length),f.init(P),C.push(f),Et.multiplyMatrices(P.projectionMatrix,P.matrixWorldInverse),X.setFromProjectionMatrix(Et),Ct=this.localClippingEnabled,et=Q.init(this.clippingPlanes,Ct),g=ft.get(I,v.length),g.init(),v.push(g),B.enabled===!0&&B.isPresenting===!0){let tt=x.xr.getDepthSensingMesh();tt!==null&&Ir(tt,P,-1/0,x.sortObjects)}Ir(I,P,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(st,dt),Gt=B.enabled===!1||B.isPresenting===!1||B.hasDepthSensing()===!1,Gt&&St.addToRenderList(g,I),this.info.render.frame++,et===!0&&Q.beginShadows();let z=f.state.shadowsArray;pt.render(z,I,P),et===!0&&Q.endShadows(),this.info.autoReset===!0&&this.info.reset();let F=g.opaque,L=g.transmissive;if(f.setupLights(),P.isArrayCamera){let tt=P.cameras;if(L.length>0)for(let lt=0,At=tt.length;lt<At;lt++){let xt=tt[lt];Oo(F,L,I,xt)}Gt&&St.render(I);for(let lt=0,At=tt.length;lt<At;lt++){let xt=tt[lt];Fo(g,I,xt,xt.viewport)}}else L.length>0&&Oo(F,L,I,P),Gt&&St.render(I),Fo(g,I,P);T!==null&&(b.updateMultisampleRenderTarget(T),b.updateRenderTargetMipmap(T)),I.isScene===!0&&I.onAfterRender(x,I,P),se.resetDefaultState(),M=-1,_=null,C.pop(),C.length>0?(f=C[C.length-1],et===!0&&Q.setGlobalState(x.clippingPlanes,f.state.camera)):f=null,v.pop(),v.length>0?g=v[v.length-1]:g=null};function Ir(I,P,z,F){if(I.visible===!1)return;if(I.layers.test(P.layers)){if(I.isGroup)z=I.renderOrder;else if(I.isLOD)I.autoUpdate===!0&&I.update(P);else if(I.isLight)f.pushLight(I),I.castShadow&&f.pushShadow(I);else if(I.isSprite){if(!I.frustumCulled||X.intersectsSprite(I)){F&&Ft.setFromMatrixPosition(I.matrixWorld).applyMatrix4(Et);let lt=W.update(I),At=I.material;At.visible&&g.push(I,lt,At,z,Ft.z,null)}}else if((I.isMesh||I.isLine||I.isPoints)&&(!I.frustumCulled||X.intersectsObject(I))){let lt=W.update(I),At=I.material;if(F&&(I.boundingSphere!==void 0?(I.boundingSphere===null&&I.computeBoundingSphere(),Ft.copy(I.boundingSphere.center)):(lt.boundingSphere===null&&lt.computeBoundingSphere(),Ft.copy(lt.boundingSphere.center)),Ft.applyMatrix4(I.matrixWorld).applyMatrix4(Et)),Array.isArray(At)){let xt=lt.groups;for(let Tt=0,Lt=xt.length;Tt<Lt;Tt++){let vt=xt[Tt],Zt=At[vt.materialIndex];Zt&&Zt.visible&&g.push(I,lt,Zt,z,Ft.z,vt)}}else At.visible&&g.push(I,lt,At,z,Ft.z,null)}}let tt=I.children;for(let lt=0,At=tt.length;lt<At;lt++)Ir(tt[lt],P,z,F)}function Fo(I,P,z,F){let L=I.opaque,tt=I.transmissive,lt=I.transparent;f.setupLightsView(z),et===!0&&Q.setGlobalState(x.clippingPlanes,z),F&&bt.viewport(R.copy(F)),L.length>0&&as(L,P,z),tt.length>0&&as(tt,P,z),lt.length>0&&as(lt,P,z),bt.buffers.depth.setTest(!0),bt.buffers.depth.setMask(!0),bt.buffers.color.setMask(!0),bt.setPolygonOffset(!1)}function Oo(I,P,z,F){if((z.isScene===!0?z.overrideMaterial:null)!==null)return;f.state.transmissionRenderTarget[F.id]===void 0&&(f.state.transmissionRenderTarget[F.id]=new Mn(1,1,{generateMipmaps:!0,type:Ot.has("EXT_color_buffer_half_float")||Ot.has("EXT_color_buffer_float")?ns:In,minFilter:ei,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Xt.workingColorSpace}));let tt=f.state.transmissionRenderTarget[F.id],lt=F.viewport||R;tt.setSize(lt.z,lt.w);let At=x.getRenderTarget();x.setRenderTarget(tt),x.getClearColor(H),Z=x.getClearAlpha(),Z<1&&x.setClearColor(16777215,.5),x.clear(),Gt&&St.render(z);let xt=x.toneMapping;x.toneMapping=qn;let Tt=F.viewport;if(F.viewport!==void 0&&(F.viewport=void 0),f.setupLightsView(F),et===!0&&Q.setGlobalState(x.clippingPlanes,F),as(I,z,F),b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt),Ot.has("WEBGL_multisampled_render_to_texture")===!1){let Lt=!1;for(let vt=0,Zt=P.length;vt<Zt;vt++){let re=P[vt],oe=re.object,Ue=re.geometry,Jt=re.material,_t=re.group;if(Jt.side===Ye&&oe.layers.test(F.layers)){let fn=Jt.side;Jt.side=qe,Jt.needsUpdate=!0,Bo(oe,z,F,Ue,Jt,_t),Jt.side=fn,Jt.needsUpdate=!0,Lt=!0}}Lt===!0&&(b.updateMultisampleRenderTarget(tt),b.updateRenderTargetMipmap(tt))}x.setRenderTarget(At),x.setClearColor(H,Z),Tt!==void 0&&(F.viewport=Tt),x.toneMapping=xt}function as(I,P,z){let F=P.isScene===!0?P.overrideMaterial:null;for(let L=0,tt=I.length;L<tt;L++){let lt=I[L],At=lt.object,xt=lt.geometry,Tt=F===null?lt.material:F,Lt=lt.group;At.layers.test(z.layers)&&Bo(At,P,z,xt,Tt,Lt)}}function Bo(I,P,z,F,L,tt){I.onBeforeRender(x,P,z,F,L,tt),I.modelViewMatrix.multiplyMatrices(z.matrixWorldInverse,I.matrixWorld),I.normalMatrix.getNormalMatrix(I.modelViewMatrix),L.onBeforeRender(x,P,z,F,I,tt),L.transparent===!0&&L.side===Ye&&L.forceSinglePass===!1?(L.side=qe,L.needsUpdate=!0,x.renderBufferDirect(z,P,F,L,I,tt),L.side=Nn,L.needsUpdate=!0,x.renderBufferDirect(z,P,F,L,I,tt),L.side=Ye):x.renderBufferDirect(z,P,F,L,I,tt),I.onAfterRender(x,P,z,F,L,tt)}function os(I,P,z){P.isScene!==!0&&(P=ue);let F=Mt.get(I),L=f.state.lights,tt=f.state.shadowsArray,lt=L.state.version,At=yt.getParameters(I,L.state,tt,P,z),xt=yt.getProgramCacheKey(At),Tt=F.programs;F.environment=I.isMeshStandardMaterial?P.environment:null,F.fog=P.fog,F.envMap=(I.isMeshStandardMaterial?q:y).get(I.envMap||F.environment),F.envMapRotation=F.environment!==null&&I.envMap===null?P.environmentRotation:I.envMapRotation,Tt===void 0&&(I.addEventListener("dispose",Pt),Tt=new Map,F.programs=Tt);let Lt=Tt.get(xt);if(Lt!==void 0){if(F.currentProgram===Lt&&F.lightsStateVersion===lt)return Go(I,At),Lt}else At.uniforms=yt.getUniforms(I),I.onBeforeCompile(At,x),Lt=yt.acquireProgram(At,xt),Tt.set(xt,Lt),F.uniforms=At.uniforms;let vt=F.uniforms;return(!I.isShaderMaterial&&!I.isRawShaderMaterial||I.clipping===!0)&&(vt.clippingPlanes=Q.uniform),Go(I,At),F.needsLights=Fl(I),F.lightsStateVersion=lt,F.needsLights&&(vt.ambientLightColor.value=L.state.ambient,vt.lightProbe.value=L.state.probe,vt.directionalLights.value=L.state.directional,vt.directionalLightShadows.value=L.state.directionalShadow,vt.spotLights.value=L.state.spot,vt.spotLightShadows.value=L.state.spotShadow,vt.rectAreaLights.value=L.state.rectArea,vt.ltc_1.value=L.state.rectAreaLTC1,vt.ltc_2.value=L.state.rectAreaLTC2,vt.pointLights.value=L.state.point,vt.pointLightShadows.value=L.state.pointShadow,vt.hemisphereLights.value=L.state.hemi,vt.directionalShadowMap.value=L.state.directionalShadowMap,vt.directionalShadowMatrix.value=L.state.directionalShadowMatrix,vt.spotShadowMap.value=L.state.spotShadowMap,vt.spotLightMatrix.value=L.state.spotLightMatrix,vt.spotLightMap.value=L.state.spotLightMap,vt.pointShadowMap.value=L.state.pointShadowMap,vt.pointShadowMatrix.value=L.state.pointShadowMatrix),F.currentProgram=Lt,F.uniformsList=null,Lt}function Ho(I){if(I.uniformsList===null){let P=I.currentProgram.getUniforms();I.uniformsList=Ei.seqWithValue(P.seq,I.uniforms)}return I.uniformsList}function Go(I,P){let z=Mt.get(I);z.outputColorSpace=P.outputColorSpace,z.batching=P.batching,z.batchingColor=P.batchingColor,z.instancing=P.instancing,z.instancingColor=P.instancingColor,z.instancingMorph=P.instancingMorph,z.skinning=P.skinning,z.morphTargets=P.morphTargets,z.morphNormals=P.morphNormals,z.morphColors=P.morphColors,z.morphTargetsCount=P.morphTargetsCount,z.numClippingPlanes=P.numClippingPlanes,z.numIntersection=P.numClipIntersection,z.vertexAlphas=P.vertexAlphas,z.vertexTangents=P.vertexTangents,z.toneMapping=P.toneMapping}function zl(I,P,z,F,L){P.isScene!==!0&&(P=ue),b.resetTextureUnits();let tt=P.fog,lt=F.isMeshStandardMaterial?P.environment:null,At=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:qi,xt=(F.isMeshStandardMaterial?q:y).get(F.envMap||lt),Tt=F.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,Lt=!!z.attributes.tangent&&(!!F.normalMap||F.anisotropy>0),vt=!!z.morphAttributes.position,Zt=!!z.morphAttributes.normal,re=!!z.morphAttributes.color,oe=qn;F.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(oe=x.toneMapping);let Ue=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,Jt=Ue!==void 0?Ue.length:0,_t=Mt.get(F),fn=f.state.lights;if(et===!0&&(Ct===!0||I!==_)){let We=I===_&&F.id===M;Q.setState(F,I,We)}let jt=!1;F.version===_t.__version?(_t.needsLights&&_t.lightsStateVersion!==fn.state.version||_t.outputColorSpace!==At||L.isBatchedMesh&&_t.batching===!1||!L.isBatchedMesh&&_t.batching===!0||L.isBatchedMesh&&_t.batchingColor===!0&&L.colorTexture===null||L.isBatchedMesh&&_t.batchingColor===!1&&L.colorTexture!==null||L.isInstancedMesh&&_t.instancing===!1||!L.isInstancedMesh&&_t.instancing===!0||L.isSkinnedMesh&&_t.skinning===!1||!L.isSkinnedMesh&&_t.skinning===!0||L.isInstancedMesh&&_t.instancingColor===!0&&L.instanceColor===null||L.isInstancedMesh&&_t.instancingColor===!1&&L.instanceColor!==null||L.isInstancedMesh&&_t.instancingMorph===!0&&L.morphTexture===null||L.isInstancedMesh&&_t.instancingMorph===!1&&L.morphTexture!==null||_t.envMap!==xt||F.fog===!0&&_t.fog!==tt||_t.numClippingPlanes!==void 0&&(_t.numClippingPlanes!==Q.numPlanes||_t.numIntersection!==Q.numIntersection)||_t.vertexAlphas!==Tt||_t.vertexTangents!==Lt||_t.morphTargets!==vt||_t.morphNormals!==Zt||_t.morphColors!==re||_t.toneMapping!==oe||_t.morphTargetsCount!==Jt)&&(jt=!0):(jt=!0,_t.__version=F.version);let Je=_t.currentProgram;jt===!0&&(Je=os(F,P,L));let oi=!1,Fe=!1,ki=!1,ce=Je.getUniforms(),rn=_t.uniforms;if(bt.useProgram(Je.program)&&(oi=!0,Fe=!0,ki=!0),F.id!==M&&(M=F.id,Fe=!0),oi||_!==I){bt.buffers.depth.getReversed()?(at.copy(I.projectionMatrix),Vh(at),Ph(at),ce.setValue(U,"projectionMatrix",at)):ce.setValue(U,"projectionMatrix",I.projectionMatrix),ce.setValue(U,"viewMatrix",I.matrixWorldInverse);let Sn=ce.map.cameraPosition;Sn!==void 0&&Sn.setValue(U,Rt.setFromMatrixPosition(I.matrixWorld)),Bt.logarithmicDepthBuffer&&ce.setValue(U,"logDepthBufFC",2/(Math.log(I.far+1)/Math.LN2)),(F.isMeshPhongMaterial||F.isMeshToonMaterial||F.isMeshLambertMaterial||F.isMeshBasicMaterial||F.isMeshStandardMaterial||F.isShaderMaterial)&&ce.setValue(U,"isOrthographic",I.isOrthographicCamera===!0),_!==I&&(_=I,Fe=!0,ki=!0)}if(L.isSkinnedMesh){ce.setOptional(U,L,"bindMatrix"),ce.setOptional(U,L,"bindMatrixInverse");let We=L.skeleton;We&&(We.boneTexture===null&&We.computeBoneTexture(),ce.setValue(U,"boneTexture",We.boneTexture,b))}L.isBatchedMesh&&(ce.setOptional(U,L,"batchingTexture"),ce.setValue(U,"batchingTexture",L._matricesTexture,b),ce.setOptional(U,L,"batchingIdTexture"),ce.setValue(U,"batchingIdTexture",L._indirectTexture,b),ce.setOptional(U,L,"batchingColorTexture"),L._colorsTexture!==null&&ce.setValue(U,"batchingColorTexture",L._colorsTexture,b));let Fi=z.morphAttributes;if((Fi.position!==void 0||Fi.normal!==void 0||Fi.color!==void 0)&&wt.update(L,z,Je),(Fe||_t.receiveShadow!==L.receiveShadow)&&(_t.receiveShadow=L.receiveShadow,ce.setValue(U,"receiveShadow",L.receiveShadow)),F.isMeshGouraudMaterial&&F.envMap!==null&&(rn.envMap.value=xt,rn.flipEnvMap.value=xt.isCubeTexture&&xt.isRenderTargetTexture===!1?-1:1),F.isMeshStandardMaterial&&F.envMap===null&&P.environment!==null&&(rn.envMapIntensity.value=P.environmentIntensity),Fe&&(ce.setValue(U,"toneMappingExposure",x.toneMappingExposure),_t.needsLights&&kl(rn,ki),tt&&F.fog===!0&&ot.refreshFogUniforms(rn,tt),ot.refreshMaterialUniforms(rn,F,O,$,f.state.transmissionRenderTarget[I.id]),Ei.upload(U,Ho(_t),rn,b)),F.isShaderMaterial&&F.uniformsNeedUpdate===!0&&(Ei.upload(U,Ho(_t),rn,b),F.uniformsNeedUpdate=!1),F.isSpriteMaterial&&ce.setValue(U,"center",L.center),ce.setValue(U,"modelViewMatrix",L.modelViewMatrix),ce.setValue(U,"normalMatrix",L.normalMatrix),ce.setValue(U,"modelMatrix",L.matrixWorld),F.isShaderMaterial||F.isRawShaderMaterial){let We=F.uniformsGroups;for(let Sn=0,En=We.length;Sn<En;Sn++){let Wo=We[Sn];V.update(Wo,Je),V.bind(Wo,Je)}}return Je}function kl(I,P){I.ambientLightColor.needsUpdate=P,I.lightProbe.needsUpdate=P,I.directionalLights.needsUpdate=P,I.directionalLightShadows.needsUpdate=P,I.pointLights.needsUpdate=P,I.pointLightShadows.needsUpdate=P,I.spotLights.needsUpdate=P,I.spotLightShadows.needsUpdate=P,I.rectAreaLights.needsUpdate=P,I.hemisphereLights.needsUpdate=P}function Fl(I){return I.isMeshLambertMaterial||I.isMeshToonMaterial||I.isMeshPhongMaterial||I.isMeshStandardMaterial||I.isShadowMaterial||I.isShaderMaterial&&I.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(I,P,z){Mt.get(I.texture).__webglTexture=P,Mt.get(I.depthTexture).__webglTexture=z;let F=Mt.get(I);F.__hasExternalTextures=!0,F.__autoAllocateDepthBuffer=z===void 0,F.__autoAllocateDepthBuffer||Ot.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),F.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(I,P){let z=Mt.get(I);z.__webglFramebuffer=P,z.__useDefaultFramebuffer=P===void 0},this.setRenderTarget=function(I,P=0,z=0){T=I,S=P,E=z;let F=!0,L=null,tt=!1,lt=!1;if(I){let xt=Mt.get(I);if(xt.__useDefaultFramebuffer!==void 0)bt.bindFramebuffer(U.FRAMEBUFFER,null),F=!1;else if(xt.__webglFramebuffer===void 0)b.setupRenderTarget(I);else if(xt.__hasExternalTextures)b.rebindTextures(I,Mt.get(I.texture).__webglTexture,Mt.get(I.depthTexture).__webglTexture);else if(I.depthBuffer){let vt=I.depthTexture;if(xt.__boundDepthTexture!==vt){if(vt!==null&&Mt.has(vt)&&(I.width!==vt.image.width||I.height!==vt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");b.setupDepthRenderbuffer(I)}}let Tt=I.texture;(Tt.isData3DTexture||Tt.isDataArrayTexture||Tt.isCompressedArrayTexture)&&(lt=!0);let Lt=Mt.get(I).__webglFramebuffer;I.isWebGLCubeRenderTarget?(Array.isArray(Lt[P])?L=Lt[P][z]:L=Lt[P],tt=!0):I.samples>0&&b.useMultisampledRTT(I)===!1?L=Mt.get(I).__webglMultisampledFramebuffer:Array.isArray(Lt)?L=Lt[z]:L=Lt,R.copy(I.viewport),k.copy(I.scissor),N=I.scissorTest}else R.copy(It).multiplyScalar(O).floor(),k.copy(kt).multiplyScalar(O).floor(),N=ie;if(bt.bindFramebuffer(U.FRAMEBUFFER,L)&&F&&bt.drawBuffers(I,L),bt.viewport(R),bt.scissor(k),bt.setScissorTest(N),tt){let xt=Mt.get(I.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+P,xt.__webglTexture,z)}else if(lt){let xt=Mt.get(I.texture),Tt=P||0;U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,xt.__webglTexture,z||0,Tt)}M=-1},this.readRenderTargetPixels=function(I,P,z,F,L,tt,lt){if(!(I&&I.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let At=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(At=At[lt]),At){bt.bindFramebuffer(U.FRAMEBUFFER,At);try{let xt=I.texture,Tt=xt.format,Lt=xt.type;if(!Bt.textureFormatReadable(Tt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Bt.textureTypeReadable(Lt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}P>=0&&P<=I.width-F&&z>=0&&z<=I.height-L&&U.readPixels(P,z,F,L,Dt.convert(Tt),Dt.convert(Lt),tt)}finally{let xt=T!==null?Mt.get(T).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,xt)}}},this.readRenderTargetPixelsAsync=async function(I,P,z,F,L,tt,lt){if(!(I&&I.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let At=Mt.get(I).__webglFramebuffer;if(I.isWebGLCubeRenderTarget&&lt!==void 0&&(At=At[lt]),At){let xt=I.texture,Tt=xt.format,Lt=xt.type;if(!Bt.textureFormatReadable(Tt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Bt.textureTypeReadable(Lt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(P>=0&&P<=I.width-F&&z>=0&&z<=I.height-L){bt.bindFramebuffer(U.FRAMEBUFFER,At);let vt=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.bufferData(U.PIXEL_PACK_BUFFER,tt.byteLength,U.STREAM_READ),U.readPixels(P,z,F,L,Dt.convert(Tt),Dt.convert(Lt),0);let Zt=T!==null?Mt.get(T).__webglFramebuffer:null;bt.bindFramebuffer(U.FRAMEBUFFER,Zt);let re=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Rh(U,re,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,vt),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,tt),U.deleteBuffer(vt),U.deleteSync(re),tt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(I,P=null,z=0){I.isTexture!==!0&&(Ki("WebGLRenderer: copyFramebufferToTexture function signature has changed."),P=arguments[0]||null,I=arguments[1]);let F=Math.pow(2,-z),L=Math.floor(I.image.width*F),tt=Math.floor(I.image.height*F),lt=P!==null?P.x:0,At=P!==null?P.y:0;b.setTexture2D(I,0),U.copyTexSubImage2D(U.TEXTURE_2D,z,0,0,lt,At,L,tt),bt.unbindTexture()},this.copyTextureToTexture=function(I,P,z=null,F=null,L=0){I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture function signature has changed."),F=arguments[0]||null,I=arguments[1],P=arguments[2],L=arguments[3]||0,z=null);let tt,lt,At,xt,Tt,Lt,vt,Zt,re,oe=I.isCompressedTexture?I.mipmaps[L]:I.image;z!==null?(tt=z.max.x-z.min.x,lt=z.max.y-z.min.y,At=z.isBox3?z.max.z-z.min.z:1,xt=z.min.x,Tt=z.min.y,Lt=z.isBox3?z.min.z:0):(tt=oe.width,lt=oe.height,At=oe.depth||1,xt=0,Tt=0,Lt=0),F!==null?(vt=F.x,Zt=F.y,re=F.z):(vt=0,Zt=0,re=0);let Ue=Dt.convert(P.format),Jt=Dt.convert(P.type),_t;P.isData3DTexture?(b.setTexture3D(P,0),_t=U.TEXTURE_3D):P.isDataArrayTexture||P.isCompressedArrayTexture?(b.setTexture2DArray(P,0),_t=U.TEXTURE_2D_ARRAY):(b.setTexture2D(P,0),_t=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,P.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,P.unpackAlignment);let fn=U.getParameter(U.UNPACK_ROW_LENGTH),jt=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Je=U.getParameter(U.UNPACK_SKIP_PIXELS),oi=U.getParameter(U.UNPACK_SKIP_ROWS),Fe=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,oe.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,oe.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,xt),U.pixelStorei(U.UNPACK_SKIP_ROWS,Tt),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Lt);let ki=I.isDataArrayTexture||I.isData3DTexture,ce=P.isDataArrayTexture||P.isData3DTexture;if(I.isRenderTargetTexture||I.isDepthTexture){let rn=Mt.get(I),Fi=Mt.get(P),We=Mt.get(rn.__renderTarget),Sn=Mt.get(Fi.__renderTarget);bt.bindFramebuffer(U.READ_FRAMEBUFFER,We.__webglFramebuffer),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,Sn.__webglFramebuffer);for(let En=0;En<At;En++)ki&&U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(I).__webglTexture,L,Lt+En),I.isDepthTexture?(ce&&U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Mt.get(P).__webglTexture,L,re+En),U.blitFramebuffer(xt,Tt,tt,lt,vt,Zt,tt,lt,U.DEPTH_BUFFER_BIT,U.NEAREST)):ce?U.copyTexSubImage3D(_t,L,vt,Zt,re+En,xt,Tt,tt,lt):U.copyTexSubImage2D(_t,L,vt,Zt,re+En,xt,Tt,tt,lt);bt.bindFramebuffer(U.READ_FRAMEBUFFER,null),bt.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ce?I.isDataTexture||I.isData3DTexture?U.texSubImage3D(_t,L,vt,Zt,re,tt,lt,At,Ue,Jt,oe.data):P.isCompressedArrayTexture?U.compressedTexSubImage3D(_t,L,vt,Zt,re,tt,lt,At,Ue,oe.data):U.texSubImage3D(_t,L,vt,Zt,re,tt,lt,At,Ue,Jt,oe):I.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,L,vt,Zt,tt,lt,Ue,Jt,oe.data):I.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,L,vt,Zt,oe.width,oe.height,Ue,oe.data):U.texSubImage2D(U.TEXTURE_2D,L,vt,Zt,tt,lt,Ue,Jt,oe);U.pixelStorei(U.UNPACK_ROW_LENGTH,fn),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,jt),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Je),U.pixelStorei(U.UNPACK_SKIP_ROWS,oi),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Fe),L===0&&P.generateMipmaps&&U.generateMipmap(_t),bt.unbindTexture()},this.copyTextureToTexture3D=function(I,P,z=null,F=null,L=0){return I.isTexture!==!0&&(Ki("WebGLRenderer: copyTextureToTexture3D function signature has changed."),z=arguments[0]||null,F=arguments[1]||null,I=arguments[2],P=arguments[3],L=arguments[4]||0),Ki('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(I,P,z,F,L)},this.initRenderTarget=function(I){Mt.get(I).__webglFramebuffer===void 0&&b.setupRenderTarget(I)},this.initTexture=function(I){I.isCubeTexture?b.setTextureCube(I,0):I.isData3DTexture?b.setTexture3D(I,0):I.isDataArrayTexture||I.isCompressedArrayTexture?b.setTexture2DArray(I,0):b.setTexture2D(I,0),bt.unbindTexture()},this.resetState=function(){S=0,E=0,T=null,bt.reset(),se.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return yn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Xt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Xt._getUnpackColorSpace()}};var $s=class s{constructor(t,e=1,n=1e3){this.isFog=!0,this.name="",this.color=new Nt(t),this.near=e,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends ye{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ke,this.environmentIntensity=1,this.environmentRotation=new Ke,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var io=class extends Ne{constructor(t=null,e=1,n=1,i,r,a,o,c,l=He,h=He,u,d){super(null,a,o,c,l,h,i,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var er=class extends Ae{constructor(t,e,n,i=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},_i=new ee,Xc=new ee,Ts=[],Yc=new bn,Eg=new ee,Xi=new Yt,Yi=new kn,On=class extends Yt{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new er(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Eg)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new bn),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_i),Yc.copy(t.boundingBox).applyMatrix4(_i),this.boundingBox.union(Yc)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new kn),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,_i),Yi.copy(t.boundingSphere).applyMatrix4(_i),this.boundingSphere.union(Yi)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,i=this.morphTexture.source.data.data,r=n.length+1,a=t*r+1;for(let o=0;o<n.length;o++)n[o]=i[a+o]}raycast(t,e){let n=this.matrixWorld,i=this.count;if(Xi.geometry=this.geometry,Xi.material=this.material,Xi.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Yi.copy(this.boundingSphere),Yi.applyMatrix4(n),t.ray.intersectsSphere(Yi)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,_i),Xc.multiplyMatrices(n,_i),Xi.matrixWorld=Xc,Xi.raycast(t,Ts);for(let a=0,o=Ts.length;a<o;a++){let c=Ts[a];c.instanceId=r,c.object=this,e.push(c)}Ts.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new er(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,i=n.length+1;this.morphTexture===null&&(this.morphTexture=new io(new Float32Array(i*this.count),i,this.count,Io,cn));let r=this.morphTexture.source.data.data,a=0;for(let l=0;l<n.length;l++)a+=n[l];let o=this.geometry.morphTargetsRelative?1:1-a,c=i*t;r[c]=o,r.set(n,c+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}};var ts=class extends Fn{static get type(){return"PointsMaterial"}constructor(t){super(),this.isPointsMaterial=!0,this.color=new Nt(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Kc=new ee,so=new Hs,Rs=new kn,Vs=new D,nr=class extends ye{constructor(t=new _e,e=new ts){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,i=this.matrixWorld,r=t.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rs.copy(n.boundingSphere),Rs.applyMatrix4(i),Rs.radius+=r,t.ray.intersectsSphere(Rs)===!1)return;Kc.copy(i).invert(),so.copy(t.ray).applyMatrix4(Kc);let o=r/((this.scale.x+this.scale.y+this.scale.z)/3),c=o*o,l=n.index,u=n.attributes.position;if(l!==null){let d=Math.max(0,a.start),p=Math.min(l.count,a.start+a.count);for(let m=d,A=p;m<A;m++){let g=l.getX(m);Vs.fromBufferAttribute(u,g),Zc(Vs,g,c,i,t,e,this)}}else{let d=Math.max(0,a.start),p=Math.min(u.count,a.start+a.count);for(let m=d,A=p;m<A;m++)Vs.fromBufferAttribute(u,m),Zc(Vs,m,c,i,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let i=e[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=i.length;r<a;r++){let o=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}};function Zc(s,t,e,n,i,r,a){let o=so.distanceSqToPoint(s);if(o<e){let c=new D;so.closestPointToPoint(s,c),c.applyMatrix4(n);let l=i.ray.origin.distanceTo(c);if(l<i.near||l>i.far)return;r.push({distance:l,distanceToRay:Math.sqrt(o),point:c,index:t,face:null,faceIndex:null,barycoord:null,object:a})}}var ir=class extends Ne{constructor(t,e,n,i,r,a,o,c,l){super(t,e,n,i,r,a,o,c,l),this.isCanvasTexture=!0,this.needsUpdate=!0}};var sr=class s extends _e{constructor(t=[new Vt(0,-.5),new Vt(.5,0),new Vt(0,.5)],e=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:i},e=Math.floor(e),i=Ve(i,0,Math.PI*2);let r=[],a=[],o=[],c=[],l=[],h=1/e,u=new D,d=new Vt,p=new D,m=new D,A=new D,g=0,f=0;for(let v=0;v<=t.length-1;v++)switch(v){case 0:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-g,p.z=f*0,A.copy(p),p.normalize(),c.push(p.x,p.y,p.z);break;case t.length-1:c.push(A.x,A.y,A.z);break;default:g=t[v+1].x-t[v].x,f=t[v+1].y-t[v].y,p.x=f*1,p.y=-g,p.z=f*0,m.copy(p),p.x+=A.x,p.y+=A.y,p.z+=A.z,p.normalize(),c.push(p.x,p.y,p.z),A.copy(m)}for(let v=0;v<=e;v++){let C=n+v*h*i,x=Math.sin(C),w=Math.cos(C);for(let S=0;S<=t.length-1;S++){u.x=t[S].x*x,u.y=t[S].y,u.z=t[S].x*w,a.push(u.x,u.y,u.z),d.x=v/e,d.y=S/(t.length-1),o.push(d.x,d.y);let E=c[3*S+0]*x,T=c[3*S+1],M=c[3*S+0]*w;l.push(E,T,M)}}for(let v=0;v<e;v++)for(let C=0;C<t.length-1;C++){let x=C+v*t.length,w=x,S=x+t.length,E=x+t.length+1,T=x+1;r.push(w,S,T),r.push(E,T,S)}this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("uv",new $t(o,2)),this.setAttribute("normal",new $t(l,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.points,t.segments,t.phiStart,t.phiLength)}};var si=class s extends _e{constructor(t=1,e=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:n,thetaLength:i},e=Math.max(3,e);let r=[],a=[],o=[],c=[],l=new D,h=new Vt;a.push(0,0,0),o.push(0,0,1),c.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){let p=n+u/e*i;l.x=t*Math.cos(p),l.y=t*Math.sin(p),a.push(l.x,l.y,l.z),o.push(0,0,1),h.x=(a[d]/t+1)/2,h.y=(a[d+1]/t+1)/2,c.push(h.x,h.y)}for(let u=1;u<=e;u++)r.push(u,u+1,0);this.setIndex(r),this.setAttribute("position",new $t(a,3)),this.setAttribute("normal",new $t(o,3)),this.setAttribute("uv",new $t(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.segments,t.thetaStart,t.thetaLength)}},es=class s extends _e{constructor(t=1,e=1,n=1,i=32,r=1,a=!1,o=0,c=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:i,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:c};let l=this;i=Math.floor(i),r=Math.floor(r);let h=[],u=[],d=[],p=[],m=0,A=[],g=n/2,f=0;v(),a===!1&&(t>0&&C(!0),e>0&&C(!1)),this.setIndex(h),this.setAttribute("position",new $t(u,3)),this.setAttribute("normal",new $t(d,3)),this.setAttribute("uv",new $t(p,2));function v(){let x=new D,w=new D,S=0,E=(e-t)/n;for(let T=0;T<=r;T++){let M=[],_=T/r,R=_*(e-t)+t;for(let k=0;k<=i;k++){let N=k/i,H=N*c+o,Z=Math.sin(H),G=Math.cos(H);w.x=R*Z,w.y=-_*n+g,w.z=R*G,u.push(w.x,w.y,w.z),x.set(Z,E,G).normalize(),d.push(x.x,x.y,x.z),p.push(N,1-_),M.push(m++)}A.push(M)}for(let T=0;T<i;T++)for(let M=0;M<r;M++){let _=A[M][T],R=A[M+1][T],k=A[M+1][T+1],N=A[M][T+1];(t>0||M!==0)&&(h.push(_,R,N),S+=3),(e>0||M!==r-1)&&(h.push(R,k,N),S+=3)}l.addGroup(f,S,0),f+=S}function C(x){let w=m,S=new Vt,E=new D,T=0,M=x===!0?t:e,_=x===!0?1:-1;for(let k=1;k<=i;k++)u.push(0,g*_,0),d.push(0,_,0),p.push(.5,.5),m++;let R=m;for(let k=0;k<=i;k++){let H=k/i*c+o,Z=Math.cos(H),G=Math.sin(H);E.x=M*G,E.y=g*_,E.z=M*Z,u.push(E.x,E.y,E.z),d.push(0,_,0),S.x=Z*.5+.5,S.y=G*.5*_+.5,p.push(S.x,S.y),m++}for(let k=0;k<i;k++){let N=w+k,H=R+k;x===!0?h.push(H,H+1,N):h.push(H+1,H,N),T+=3}l.addGroup(f,T,x===!0?1:2),f+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},rr=class s extends es{constructor(t=1,e=1,n=32,i=1,r=!1,a=0,o=Math.PI*2){super(0,t,e,n,i,r,a,o),this.type="ConeGeometry",this.parameters={radius:t,height:e,radialSegments:n,heightSegments:i,openEnded:r,thetaStart:a,thetaLength:o}}static fromJSON(t){return new s(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ar=class s extends _e{constructor(t=[],e=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:i};let r=[],a=[];o(i),l(n),h(),this.setAttribute("position",new $t(r,3)),this.setAttribute("normal",new $t(r.slice(),3)),this.setAttribute("uv",new $t(a,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function o(v){let C=new D,x=new D,w=new D;for(let S=0;S<e.length;S+=3)p(e[S+0],C),p(e[S+1],x),p(e[S+2],w),c(C,x,w,v)}function c(v,C,x,w){let S=w+1,E=[];for(let T=0;T<=S;T++){E[T]=[];let M=v.clone().lerp(x,T/S),_=C.clone().lerp(x,T/S),R=S-T;for(let k=0;k<=R;k++)k===0&&T===S?E[T][k]=M:E[T][k]=M.clone().lerp(_,k/R)}for(let T=0;T<S;T++)for(let M=0;M<2*(S-T)-1;M++){let _=Math.floor(M/2);M%2===0?(d(E[T][_+1]),d(E[T+1][_]),d(E[T][_])):(d(E[T][_+1]),d(E[T+1][_+1]),d(E[T+1][_]))}}function l(v){let C=new D;for(let x=0;x<r.length;x+=3)C.x=r[x+0],C.y=r[x+1],C.z=r[x+2],C.normalize().multiplyScalar(v),r[x+0]=C.x,r[x+1]=C.y,r[x+2]=C.z}function h(){let v=new D;for(let C=0;C<r.length;C+=3){v.x=r[C+0],v.y=r[C+1],v.z=r[C+2];let x=g(v)/2/Math.PI+.5,w=f(v)/Math.PI+.5;a.push(x,1-w)}m(),u()}function u(){for(let v=0;v<a.length;v+=6){let C=a[v+0],x=a[v+2],w=a[v+4],S=Math.max(C,x,w),E=Math.min(C,x,w);S>.9&&E<.1&&(C<.2&&(a[v+0]+=1),x<.2&&(a[v+2]+=1),w<.2&&(a[v+4]+=1))}}function d(v){r.push(v.x,v.y,v.z)}function p(v,C){let x=v*3;C.x=t[x+0],C.y=t[x+1],C.z=t[x+2]}function m(){let v=new D,C=new D,x=new D,w=new D,S=new Vt,E=new Vt,T=new Vt;for(let M=0,_=0;M<r.length;M+=9,_+=6){v.set(r[M+0],r[M+1],r[M+2]),C.set(r[M+3],r[M+4],r[M+5]),x.set(r[M+6],r[M+7],r[M+8]),S.set(a[_+0],a[_+1]),E.set(a[_+2],a[_+3]),T.set(a[_+4],a[_+5]),w.copy(v).add(C).add(x).divideScalar(3);let R=g(w);A(S,_+0,v,R),A(E,_+2,C,R),A(T,_+4,x,R)}}function A(v,C,x,w){w<0&&v.x===1&&(a[C]=v.x-1),x.x===0&&x.z===0&&(a[C]=w/2/Math.PI+.5)}function g(v){return Math.atan2(v.z,-v.x)}function f(v){return Math.atan2(-v.y,Math.sqrt(v.x*v.x+v.z*v.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.vertices,t.indices,t.radius,t.details)}};var or=class s extends ar{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},cr=class s extends ar{constructor(t=1,e=0){let n=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],i=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(n,i,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new s(t.radius,t.detail)}},Ui=class s extends _e{constructor(t=.5,e=1,n=32,i=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:i,thetaStart:r,thetaLength:a},n=Math.max(3,n),i=Math.max(1,i);let o=[],c=[],l=[],h=[],u=t,d=(e-t)/i,p=new D,m=new Vt;for(let A=0;A<=i;A++){for(let g=0;g<=n;g++){let f=r+g/n*a;p.x=u*Math.cos(f),p.y=u*Math.sin(f),c.push(p.x,p.y,p.z),l.push(0,0,1),m.x=(p.x/e+1)/2,m.y=(p.y/e+1)/2,h.push(m.x,m.y)}u+=d}for(let A=0;A<i;A++){let g=A*(n+1);for(let f=0;f<n;f++){let v=f+g,C=v,x=v+n+1,w=v+n+2,S=v+1;o.push(C,x,S),o.push(x,w,S)}}this.setIndex(o),this.setAttribute("position",new $t(c,3)),this.setAttribute("normal",new $t(l,3)),this.setAttribute("uv",new $t(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var lr=class s extends _e{constructor(t=1,e=32,n=16,i=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:i,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let c=Math.min(a+o,Math.PI),l=0,h=[],u=new D,d=new D,p=[],m=[],A=[],g=[];for(let f=0;f<=n;f++){let v=[],C=f/n,x=0;f===0&&a===0?x=.5/e:f===n&&c===Math.PI&&(x=-.5/e);for(let w=0;w<=e;w++){let S=w/e;u.x=-t*Math.cos(i+S*r)*Math.sin(a+C*o),u.y=t*Math.cos(a+C*o),u.z=t*Math.sin(i+S*r)*Math.sin(a+C*o),m.push(u.x,u.y,u.z),d.copy(u).normalize(),A.push(d.x,d.y,d.z),g.push(S+x,1-C),v.push(l++)}h.push(v)}for(let f=0;f<n;f++)for(let v=0;v<e;v++){let C=h[f][v+1],x=h[f][v],w=h[f+1][v],S=h[f+1][v+1];(f!==0||a>0)&&p.push(C,x,S),(f!==n-1||c<Math.PI)&&p.push(x,w,S)}this.setIndex(p),this.setAttribute("position",new $t(m,3)),this.setAttribute("normal",new $t(A,3)),this.setAttribute("uv",new $t(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var hr=class s extends _e{constructor(t=1,e=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let a=[],o=[],c=[],l=[],h=new D,u=new D,d=new D;for(let p=0;p<=n;p++)for(let m=0;m<=i;m++){let A=m/i*r,g=p/n*Math.PI*2;u.x=(t+e*Math.cos(g))*Math.cos(A),u.y=(t+e*Math.cos(g))*Math.sin(A),u.z=e*Math.sin(g),o.push(u.x,u.y,u.z),h.x=t*Math.cos(A),h.y=t*Math.sin(A),d.subVectors(u,h).normalize(),c.push(d.x,d.y,d.z),l.push(m/i),l.push(p/n)}for(let p=1;p<=n;p++)for(let m=1;m<=i;m++){let A=(i+1)*p+m-1,g=(i+1)*(p-1)+m-1,f=(i+1)*(p-1)+m,v=(i+1)*p+m;a.push(A,g,v),a.push(g,f,v)}this.setIndex(a),this.setAttribute("position",new $t(o,3)),this.setAttribute("normal",new $t(c,3)),this.setAttribute("uv",new $t(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new s(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var ze=class extends Fn{static get type(){return"MeshLambertMaterial"}constructor(t){super(),this.isMeshLambertMaterial=!0,this.color=new Nt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Nt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ll,this.normalScale=new Vt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ke,this.combine=vo,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ps(s,t,e){return!s||!e&&s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function wg(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}var Di=class{constructor(t,e,n,i){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,i=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<i)){for(let o=n+2;;){if(i===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=i,i=e[++n],t<i)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let c=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===c)break;if(i=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(i=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,t,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=t*i;for(let a=0;a!==i;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ro=class extends Di{constructor(t,e,n,i){super(t,e,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jo,endingEnd:Jo}}intervalChanged_(t,e,n){let i=this.parameterPositions,r=t-2,a=t+1,o=i[r],c=i[a];if(o===void 0)switch(this.getSettings_().endingStart){case jo:r=t,o=2*e-n;break;case Qo:r=i.length-2,o=e+i[r]-i[r+1];break;default:r=t,o=n}if(c===void 0)switch(this.getSettings_().endingEnd){case jo:a=t,c=2*n-e;break;case Qo:a=1,c=n+i[1]-i[0];break;default:a=t-1,c=e}let l=(n-e)*.5,h=this.valueSize;this._weightPrev=l/(e-o),this._weightNext=l/(c-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,m=(n-e)/(i-e),A=m*m,g=A*m,f=-d*g+2*d*A-d*m,v=(1+d)*g+(-1.5-2*d)*A+(-.5+d)*m+1,C=(-1-p)*g+(1.5+p)*A+.5*m,x=p*g-p*A;for(let w=0;w!==o;++w)r[w]=f*a[h+w]+v*a[l+w]+C*a[c+w]+x*a[u+w];return r}},ao=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,l=c-o,h=(n-e)/(i-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[l+d]*u+a[c+d]*h;return r}},oo=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t){return this.copySampleValue_(t-1)}},nn=class{constructor(t,e,n,i){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ps(e,this.TimeBufferType),this.values=Ps(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ps(t.times,Array),values:Ps(t.values,Array)};let i=t.getInterpolation();i!==t.DefaultInterpolation&&(n.interpolation=i)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new oo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new ao(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ro(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case zs:e=this.InterpolantFactoryMethodDiscrete;break;case ka:e=this.InterpolantFactoryMethodLinear;break;case br:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return zs;case this.InterpolantFactoryMethodLinear:return ka;case this.InterpolantFactoryMethodSmooth:return br}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,i=e.length;n!==i;++n)e[n]*=t}return this}trim(t,e){let n=this.times,i=n.length,r=0,a=i-1;for(;r!==i&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==i){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=n[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(i!==void 0&&wg(i))for(let o=0,c=i.length;o!==c;++o){let l=i[o];if(isNaN(l)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,l),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===br,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,l=t[o],h=t[o+1];if(l!==h&&(o!==1||l!==t[0]))if(i)c=!0;else{let u=o*n,d=u-n,p=u+n;for(let m=0;m!==n;++m){let A=e[u+m];if(A!==e[d+m]||A!==e[p+m]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let p=0;p!==n;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,c=a*n,l=0;l!==n;++l)e[c+l]=e[o+l];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,i=new n(this.name,t,e);return i.createInterpolant=this.createInterpolant,i}};nn.prototype.TimeBufferType=Float32Array;nn.prototype.ValueBufferType=Float32Array;nn.prototype.DefaultInterpolation=ka;var ri=class extends nn{constructor(t,e,n){super(t,e,n)}};ri.prototype.ValueTypeName="bool";ri.prototype.ValueBufferType=Array;ri.prototype.DefaultInterpolation=zs;ri.prototype.InterpolantFactoryMethodLinear=void 0;ri.prototype.InterpolantFactoryMethodSmooth=void 0;var co=class extends nn{};co.prototype.ValueTypeName="color";var lo=class extends nn{};lo.prototype.ValueTypeName="number";var ho=class extends Di{constructor(t,e,n,i){super(t,e,n,i)}interpolate_(t,e,n,i){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(n-e)/(i-e),l=t*o;for(let h=l+o;l!==h;l+=4)en.slerpFlat(r,0,a,l-o,a,l,c);return r}},ur=class extends nn{InterpolantFactoryMethodLinear(t){return new ho(this.times,this.values,this.getValueSize(),t)}};ur.prototype.ValueTypeName="quaternion";ur.prototype.InterpolantFactoryMethodSmooth=void 0;var ai=class extends nn{constructor(t,e,n){super(t,e,n)}};ai.prototype.ValueTypeName="string";ai.prototype.ValueBufferType=Array;ai.prototype.DefaultInterpolation=zs;ai.prototype.InterpolantFactoryMethodLinear=void 0;ai.prototype.InterpolantFactoryMethodSmooth=void 0;var uo=class extends nn{};uo.prototype.ValueTypeName="vector";var fo=class{constructor(t,e,n){let i=this,r=!1,a=0,o=0,c,l=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&i.onStart!==void 0&&i.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,i.onProgress!==void 0&&i.onProgress(h,a,o),a===o&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(h){i.onError!==void 0&&i.onError(h)},this.resolveURL=function(h){return c?c(h):h},this.setURLModifier=function(h){return c=h,this},this.addHandler=function(h,u){return l.push(h,u),this},this.removeHandler=function(h){let u=l.indexOf(h);return u!==-1&&l.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=l.length;u<d;u+=2){let p=l[u],m=l[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return m}return null}}},Tg=new fo,po=class{constructor(t){this.manager=t!==void 0?t:Tg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(i,r){n.load(t,i,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var dr=class extends ye{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Nt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},fr=class extends dr{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Nt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ta=new ee,Jc=new D,jc=new D,go=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Vt(512,512),this.map=null,this.mapPass=null,this.matrix=new ee,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new $i,this._frameExtents=new Vt(1,1),this._viewportCount=1,this._viewports=[new fe(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;Jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Jc),jc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(jc),e.updateMatrixWorld(),ta.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ta),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(ta)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var mo=class extends go{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},pr=class extends dr{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ye.DEFAULT_UP),this.updateMatrix(),this.target=new ye,this.shadow=new mo}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var wo="\\[\\]\\.:\\/",Rg=new RegExp("["+wo+"]","g"),To="[^"+wo+"]",Vg="[^"+wo.replace("\\.","")+"]",Pg=/((?:WC+[\/:])*)/.source.replace("WC",To),Lg=/(WCOD+)?/.source.replace("WCOD",Vg),Ug=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",To),Dg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",To),qg=new RegExp("^"+Pg+Lg+Ug+Dg+"$"),Ng=["material","materials","bones","map"],Ao=class{constructor(t,e,n){let i=n||le.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,i)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},le=class s{constructor(t,e,n){this.path=e,this.parsedPath=n||s.parseTrackName(e),this.node=s.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new s.Composite(t,e,n):new s(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Rg,"")}static parseTrackName(t){let e=qg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Ng.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=n(o.children);if(c)return c}return null},i=n(t.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)t[e++]=n[i]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,i=e.propertyName,r=e.propertyIndex;if(t||(t=s.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let l=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===l){l=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(l!==void 0){if(t[l]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[l]}}let a=t[i];if(a===void 0){let l=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+l+"."+i+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};le.Composite=Ao;le.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};le.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};le.prototype.GetterByBindingType=[le.prototype._getValue_direct,le.prototype._getValue_array,le.prototype._getValue_arrayElement,le.prototype._getValue_toArray];le.prototype.SetterByBindingTypeAndVersioning=[[le.prototype._setValue_direct,le.prototype._setValue_direct_setNeedsUpdate,le.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[le.prototype._setValue_array,le.prototype._setValue_array_setNeedsUpdate,le.prototype._setValue_array_setMatrixWorldNeedsUpdate],[le.prototype._setValue_arrayElement,le.prototype._setValue_arrayElement_setNeedsUpdate,le.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[le.prototype._setValue_fromArray,le.prototype._setValue_fromArray_setNeedsUpdate,le.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var fm=new Float32Array(1);typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xo}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xo);var Kt={hw:15,hl:20,gate:5,pocket:3.5},he=1.6,Ie=.7,kg=2,Il=["easy","normal","hard"],vl=7.2,Cl=17.5,Fg=.28,Og=40,Bg=1.9,Hg=5,Gg=1.4,Wg=2.4,Ro=1.1,Xg=1.6,yl=11,Yg=3.2,un=[{id:"squire",ar:"\u0643\u0623\u0633 \u0633\u0627\u062D\u0629 \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Yard Cup",skill:0,mud:0,doors:0,boulderEvery:0,look:"day"},{id:"meadow",ar:"\u0643\u0623\u0633 \u062D\u062F\u064A\u0642\u0629 \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Garden Cup",skill:.04,mud:2,doors:0,boulderEvery:0,look:"day"},{id:"trap",ar:"\u0643\u0623\u0633 \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0633\u0631\u064A\u0629",en:"Secret Doors Cup",skill:.08,mud:0,doors:2,boulderEvery:0,look:"day"},{id:"rock",ar:"\u0643\u0623\u0633 \u0623\u0633\u0648\u0627\u0631 \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Walls Cup",skill:.12,mud:0,doors:0,boulderEvery:9,look:"dusk"},{id:"swamp",ar:"\u0643\u0623\u0633 \u062E\u0646\u062F\u0642 \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Moat Cup",skill:.16,mud:4,doors:2,boulderEvery:0,look:"dusk"},{id:"castle",ar:"\u0643\u0623\u0633 \u0628\u0631\u062C \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Tower Cup",skill:.2,mud:2,doors:4,boulderEvery:9,look:"dusk"},{id:"storm",ar:"\u0643\u0623\u0633 \u0627\u0644\u0642\u0644\u0639\u0629 \u0641\u064A \u0627\u0644\u0639\u0627\u0635\u0641\u0629",en:"Citadel Storm Cup",skill:.24,mud:3,doors:4,boulderEvery:7,look:"night"},{id:"dragon",ar:"\u0643\u0623\u0633 \u0627\u0644\u0641\u0648\u0627\u0646\u064A\u0633",en:"Lantern Cup",skill:.28,mud:4,doors:6,boulderEvery:6,look:"night"},{id:"royal",ar:"\u0646\u0647\u0627\u0626\u064A \u0643\u0623\u0633 \u0627\u0644\u0642\u0644\u0639\u0629",en:"Citadel Grand Final",skill:.32,mud:4,doors:6,boulderEvery:5.5,look:"royal",final:!0}],Kg=[[-8,-6],[8,6],[8,-6],[-8,6],[0,-12],[0,12],[-9,-15],[9,15]],Zg=[[-7,0],[7,0],[0,-9],[0,9],[-9,-12],[9,12]],_l=[-15,-10,-5,5,10,15],Bn=[{id:"blue",hex:2779880,price:0,ar:"\u0623\u0632\u0631\u0642",en:"Blue"},{id:"green",hex:2799706,price:30,ar:"\u0623\u062E\u0636\u0631",en:"Green"},{id:"teal",hex:2017480,price:30,ar:"\u062A\u0631\u0643\u0648\u0627\u0632\u064A",en:"Teal"},{id:"purple",hex:9063144,price:40,ar:"\u0628\u0646\u0641\u0633\u062C\u064A",en:"Purple"},{id:"orange",hex:16742938,price:40,ar:"\u0628\u0631\u062A\u0642\u0627\u0644\u064A",en:"Orange"},{id:"pink",hex:16734888,price:40,ar:"\u0648\u0631\u062F\u064A",en:"Pink"},{id:"gold",hex:15773728,price:50,ar:"\u0630\u0647\u0628\u064A",en:"Gold"},{id:"white",hex:15921906,price:60,ar:"\u0623\u0628\u064A\u0636",en:"White"}],xr=[{id:"bucket",price:0,ar:"\u062E\u0648\u0630\u0629 \u0639\u0627\u062F\u064A\u0629",en:"Plain"},{id:"plume",price:40,ar:"\u0631\u064A\u0634\u0629",en:"Plume"},{id:"crest",price:50,ar:"\u062A\u0627\u062C \u0645\u0634\u0637",en:"Crest"},{id:"horns",price:70,ar:"\u0642\u0631\u0648\u0646",en:"Horns"},{id:"jester",price:90,ar:"\u0645\u0647\u0631\u062C",en:"Jester"},{id:"crown",price:120,ar:"\u062A\u0627\u062C",en:"Crown"}],vr=14170682,Le=(s,t,e)=>s<t?t:s>e?e:s;function Jg(s){let t=s>>>0||1;return()=>{t=t+1831565813>>>0;let e=t;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}}function Ml(s){let t=s&&typeof s=="object"?s:{},e=(c,l,h,u)=>Number.isFinite(c)?Le(Math.floor(c),h,u):l,n=Array.from({length:un.length},(c,l)=>e(Array.isArray(t.stars)?t.stars[l]:0,0,0,3)),i=new Set(["blue"]),r=new Set(["bucket"]);if(t.owned&&Array.isArray(t.owned.colors))for(let c of t.owned.colors)Bn.some(l=>l.id===c)&&i.add(c);if(t.owned&&Array.isArray(t.owned.helmets))for(let c of t.owned.helmets)xr.some(l=>l.id===c)&&r.add(c);let a=i.has(t.color)?t.color:"blue",o=r.has(t.helmet)?t.helmet:"bucket";return{v:1,coins:e(t.coins,0,0,1e7),unlocked:e(t.unlocked,1,1,un.length),stars:n,owned:{colors:[...i],helmets:[...r]},color:a,helmet:o,diff:Il.includes(t.diff)?t.diff:"normal",muted:!!t.muted,wins:e(t.wins,0,0,1e6),goals:e(t.goals,0,0,1e6),played:e(t.played,0,0,1e6)}}function bl(s,t,e){return s.coins+=e.coins,s.played++,s.goals+=e.goals[0],e.win&&(s.wins++,s.stars[t]=Math.max(s.stars[t]||0,e.stars),s.unlocked=Math.max(s.unlocked,Math.min(un.length,t+2))),s}function Sl(s,t,e){let i=(t==="color"?Bn:xr).find(a=>a.id===e);if(!i)return{ok:!1,reason:"unknown"};let r=t==="color"?s.owned.colors:s.owned.helmets;return r.includes(e)?{ok:!0,reason:"owned"}:s.coins<i.price?{ok:!1,reason:"coins"}:(s.coins-=i.price,r.push(e),{ok:!0,reason:"bought"})}function Vo(s,t,e){return(t==="color"?s.owned.colors:s.owned.helmets).includes(e)?(t==="color"?s.color=e:s.helmet=e,!0):!1}var ss=class{constructor(t={}){var n;this.round=Le(t.round|0,0,un.length-1),this.cfg=un[this.round],this.diff=Il.includes(t.diff)?t.diff:"normal",this.young=(t.age||5)<=4,this.rand=Jg((n=t.seed)!=null?n:1),this.autoPlayer=!!t.autoPlayer,this.input={x:0,z:0},this.dashBuf=0;let e={easy:.04,normal:.42,hard:.68}[this.diff];this.skill=[{easy:.75,normal:.55,hard:.5}[this.diff],Le(e+this.cfg.skill-(this.young?.15:0),0,1)],this.score=[0,0],this.t=0,this.playTime=0,this.goalLimit=kg,this.ev=[],this.knights=[];for(let i=0;i<2;i++)for(let r=0;r<4;r++)this.knights.push({id:i*4+r,team:i,slot:r,human:i===0&&r===0,x:0,z:0,vx:0,vz:0,fx:0,fz:i===0?-1:1,stun:0,stunDur:0,immune:0,dash:0,dx:0,dz:0,cd:0,role:"attacker",cmd:{x:0,z:0,dash:!1},aiT:0,err:0,errT:0,fall:null,mud:!1,speed:0});this.barrel={x:0,z:0,vx:0,vz:0,hitCd:0,idle:0,onDoor:!1},this.doors=Kg.slice(0,this.cfg.doors).map((i,r)=>({id:r,x:i[0],z:i[1],half:Bg,state:"closed",t:0})),this.muds=Zg.slice(0,this.cfg.mud).map((i,r)=>({id:r,x:i[0],z:i[1],r:Yg})),this.boulders=[],this.boulderId=0,this.lastLane=-1,this.phase="kickoff",this.phaseT=0,this.lastCount=99,this._roleT=0,this.acc=0,this.kickoffs=0,this._kickoff(3.2)}attackDir(t){return t===0?-1:1}ownGoalZ(t){return-this.attackDir(t)*Kt.hl}pressDash(){this.dashBuf=.3}_emit(t){t.t=this.t,this.ev.push(t)}_kickoff(t){this.phase="kickoff",this.phaseT=t,this.lastCount=99,this.kickoffs++;for(let n of this.knights){let i=n.team===0?1:-1,r=[[0,5],[-6,7],[6,7],[0,13]][n.slot];n.x=r[0],n.z=i*r[1],n.vx=n.vz=0,n.fx=0,n.fz=-i,n.stun=0,n.immune=0,n.dash=0,n.cd=.5,n.fall=null,n.cmd={x:0,z:0,dash:!1}}let e=this.barrel;e.x=0,e.z=0,e.vx=e.vz=0,e.idle=0;for(let n of this.doors)n.state="closed",n.t=4+n.id*1.3;this.boulders=[],this.bTimer=6+this.rand()*2,this._assignRoles()}_assignRoles(){for(let t=0;t<2;t++){let e=this.knights.filter(a=>a.team===t&&(!a.human||this.autoPlayer));if(!e.length)continue;let n=this.barrel;e.sort((a,o)=>Math.hypot(a.x-n.x,a.z-n.z)-Math.hypot(o.x-n.x,o.z-n.z)),e[0].role="attacker";let i=e.slice(1),r=this.ownGoalZ(t);i.sort((a,o)=>Math.abs(a.z-r)-Math.abs(o.z-r)),i.forEach((a,o)=>{a.role=o===0?"defender":"support"})}}step(t){this.ev=[],this.acc+=Math.min(t,.1);let e=1/120;for(;this.acc>=e;)this.acc-=e,this.t+=e,this._sub(e);return this.dashBuf>0&&(this.dashBuf=Math.max(0,this.dashBuf-t)),this.ev}_sub(t){let e=this.phase;if(e==="over")return;if(e==="kickoff"){this.phaseT-=t;let i=Math.ceil(this.phaseT-.2);i<this.lastCount&&i>=1&&(this.lastCount=i,this._emit({type:"count",n:i})),this.phaseT<=0&&(this.phase="play",this._emit({type:"go"}));return}if(e==="goal"){this.phaseT-=t;for(let i of this.knights)i.vx*=Math.exp(-4*t),i.vz*=Math.exp(-4*t);this._physics(t,!1),this.phaseT<=0&&this._afterGoal();return}this.playTime+=t,this._control(t),this._hazards(t),this._physics(t,!0);let n=this.barrel;if(Math.abs(n.x)<Kt.gate&&Math.abs(n.z)>Kt.hl+.3){let i=n.z<0?0:1;this.score[i]++,this.phase="goal",this.phaseT=2.6,this.lastScorer=i,this._emit({type:"goal",team:i,score:this.score.slice()});return}}_afterGoal(){if(Math.max(this.score[0],this.score[1])>=this.goalLimit)return this._end();this._kickoff(2.2)}_end(){this.phase="over",this._emit({type:"over",result:this.result()})}result(){let[t,e]=this.score,n=t>e,i=t===e,r=t-e,a=n?e===0||r>=2?3:e===1?2:1:0,o=t*3+(n?12+a*4:i?5:3);return{win:n,draw:i,goals:[t,e],stars:a,coins:o}}_control(t){this._roleT-=t,this._roleT<=0&&(this._assignRoles(),this._roleT=.4);let e=this.barrel;for(let n of this.knights){let i=n.human&&!this.autoPlayer;if(n.stun>0){n.stun-=t;let r=Math.exp(-3*t);n.vx*=r,n.vz*=r,n.stun<=0&&(n.stun=0,n.immune=1.4,n.fall&&this._relocate(n))}else{if(n.immune>0&&(n.immune-=t),n.cd-=t,i){let c=Math.hypot(this.input.x,this.input.z);n.cmd={x:c>1?this.input.x/c:this.input.x,z:c>1?this.input.z/c:this.input.z,dash:this.dashBuf>0}}else n.aiT-=t,n.aiT<=0?(n.aiT=.05,this._ai(n)):n.cmd.dash=!1;n.cmd.dash&&n.cd<=0&&n.dash<=0&&this._startDash(n,i);let r=1;n.mud=!1;for(let c of this.muds)Math.hypot(n.x-c.x,n.z-c.z)<c.r&&(r=.55,n.mud=!0);let a=(i?vl*1.05:vl*(.72+.28*this.skill[n.team]))*r;if(n.speed=a,n.dash>0)n.dash-=t,n.vx=n.dx*Cl,n.vz=n.dz*Cl;else{let c=n.cmd.x*a,l=n.cmd.z*a,h=c-n.vx,u=l-n.vz,d=Math.hypot(h,u),p=Og*t;d>p&&(h=h/d*p,u=u/d*p),n.vx+=h,n.vz+=u}let o=Math.hypot(n.cmd.x,n.cmd.z);if(n.dash<=0&&o>.15){let c=Math.hypot(n.cmd.x,n.cmd.z);n.fx=n.cmd.x/c,n.fz=n.cmd.z/c}}n.x+=n.vx*t,n.z+=n.vz*t}}_startDash(t,e){let n=t.cmd.x,i=t.cmd.z,r=Math.hypot(n,i);r<.2&&(n=t.fx,i=t.fz,r=Math.hypot(n,i)||1),n/=r,i/=r;let a=this.barrel;if(e){let o=a.x-t.x,c=a.z-t.z,l=Math.hypot(o,c);if(l<6.5&&l>.1&&(n*o+i*c)/l>(this.young?.5:.72)){n=n*.4+o/l*.6,i=i*.4+c/l*.6;let u=Math.hypot(n,i);n/=u,i/=u}}t.dash=Fg,t.dx=n,t.dz=i,t.fx=n,t.fz=i,t.cd=e?this.young?1.1:1.5:2.8-1.4*this.skill[t.team],this.dashBuf=0,this._emit({type:"dash",id:t.id})}_stun(t,e,n,i,r){t.stun=e,t.stunDur=e,t.dash=0,t.vx=n,t.vz=i,t.immune=0,this._emit({type:"stun",id:t.id,kind:r})}_relocate(t){let e=t.fall;t.fall=null;let n=t.x-e.x,i=t.z-e.z,r=e.half-Math.abs(n),a=e.half-Math.abs(i),o=Ie+.4;r<a?t.x=e.x+(n>=0?1:-1)*(e.half+o):t.z=e.z+(i>=0?1:-1)*(e.half+o),t.x=Le(t.x,-Kt.hw+Ie,Kt.hw-Ie),t.z=Le(t.z,-Kt.hl+Ie,Kt.hl-Ie)}_ai(t){let e=this.barrel,n=this.skill[t.team],i=this.attackDir(t.team),r=this.ownGoalZ(t.team);t.errT-=.05,t.errT<=0&&(t.errT=.8,t.err=(this.rand()-.5)*2*(1-n)*.4);let a=0,o=0,c=!1,l=Math.hypot(e.x-t.x,e.z-t.z),h=(e.z-r)*i,u=()=>{let v=this._chase(t,n,i);a=v.tx,o=v.tz,c=v.dash};if(t.role==="attacker")u();else if(t.role==="defender")l<8||h<14&&e.vz*i<-1?u():(a=Le(e.x*.45,-5.5,5.5),o=r+i*Le(h*.35,5,11));else if(h>Kt.hl){a=(e.x>1?-1:e.x<-1||t.slot%2?1:-1)*8,o=Le(e.z+i*7,-Kt.hl+3,Kt.hl-3);let C=null,x=99;for(let w of this.knights)if(w.team!==t.team&&w.stun<=0&&w.immune<=0){let S=Math.hypot(w.x-t.x,w.z-t.z),E=Math.hypot(w.x-e.x,w.z-e.z);S<6&&E<7&&S<x&&(x=S,C=w)}C&&(a=C.x,o=C.z,x<3.4&&t.cd<=0&&this.rand()<.1+.5*n&&(c=!0))}else l<7?u():(a=Le(-e.x*.7,-8,8),o=r+i*14);let d=0,p=0;for(let v of this.doors)if(v.state!=="closed"){let C=t.x-v.x,x=t.z-v.z;if(Math.max(Math.abs(C),Math.abs(x))<v.half+1.6){let w=Math.hypot(C,x)||1;d+=C/w*2.5,p+=x/w*2.5}}for(let v of this.boulders){let C=t.z-v.z;Math.abs(C)<2.6&&(v.state==="warn"||Math.abs(t.x-v.x)<9)&&(p+=(C>=0?1:-1)*2)}let m=a-t.x,A=o-t.z,g=Math.hypot(m,A);if(g>.01){let v=Math.min(1,g/.6);m=m/g*v,A=A/g*v}else m=0,A=0;m+=d,A+=p;let f=Math.hypot(m,A);f>1&&(m/=f,A/=f),t.cmd={x:m,z:A,dash:c&&t.cd<=0}}_chase(t,e,n){let i=this.barrel,r=he+Ie,a=i.x+i.vx*.2,o=i.z+i.vz*.2,c=0-a,l=n*Kt.hl-o,h=Math.hypot(c,l)||1;c/=h,l/=h;let u=Math.cos(t.err),d=Math.sin(t.err),p=c*u-l*d,m=c*d+l*u;c=p,l=m;let A=-n*Kt.hl;(Math.abs(a)>Kt.hw-3||Math.abs(o-A)<3)&&(c+=-Math.sign(a||1)*(Math.abs(a)>Kt.hw-3?.9:.5),l+=n*(Math.abs(o-A)<3?.3:.6),h=Math.hypot(c,l),c/=h,l/=h);let g=t.x-a,f=t.z-o,v=g*c+f*l,C=-g*l+f*c,x=C>=0?1:-1,w=-l*x,S=c*x,E=a-c*(r+.9),T=o-l*(r+.9),M,_,R=!1;if(v<-r*.6&&Math.abs(C)<r*1.15)M=a+c*1.5,_=o+l*1.5,Math.hypot(g,f)<r+2.6&&t.cd<=0&&this.rand()<.1+.6*e&&(R=!0);else{let H=Le(v+.5*r,0,r+2.2);M=E+w*H,_=T+S*H;let Z=M-t.x,G=_-t.z,$=Z*Z+G*G||1,O=Le(((a-t.x)*Z+(o-t.z)*G)/$,0,1);Math.hypot(t.x+Z*O-a,t.z+G*O-o)<r+.5&&v>-r&&(M=a+w*(r+1.5)-c*.6,_=o+S*(r+1.5)-l*.6)}let k=Kt.hw-Ie,N=Kt.hl-Ie;return{tx:Le(M,-k,k),tz:Le(_,-N,N),dash:R}}_hazards(t){for(let n of this.doors)if(n.t-=t,n.state==="closed"&&n.t<=0)n.state="warn",n.t=Gg,n.warnAt=this.t,this._emit({type:"doorWarn",id:n.id});else if(n.state==="warn"&&n.t<=0)n.state="open",n.t=Wg,this._emit({type:"doorOpen",id:n.id});else if(n.state==="open")if(n.t<=0)n.state="closed",n.t=Hg,this._emit({type:"doorClose",id:n.id});else for(let i of this.knights)!i.fall&&Math.abs(i.x-n.x)<n.half-.15&&Math.abs(i.z-n.z)<n.half-.15&&(i.fall=n,this._stun(i,1.5,0,0,"fall"),this._emit({type:"fall",id:i.id,door:n.id}));if(this.cfg.boulderEvery>0&&(this.bTimer-=t,this.bTimer<=0&&this.boulders.length<2)){let n;do n=Math.floor(this.rand()*_l.length);while(n===this.lastLane);this.lastLane=n;let i=this.rand()<.5?1:-1,r={id:this.boulderId++,state:"warn",t:Xg,z:_l[n],dir:i,x:-i*(Kt.hw+3),hitB:0,rot:0};this.boulders.push(r),this.bTimer=this.cfg.boulderEvery*(.8+.4*this.rand()),this._emit({type:"boulderWarn",id:r.id,z:r.z,dir:i})}let e=this.barrel;for(let n of this.boulders){if(n.state==="warn"){n.t-=t,n.t<=0&&(n.state="go",this._emit({type:"boulderGo",id:n.id}));continue}n.x+=n.dir*yl*t,n.rot+=yl*t/Ro,n.hitB-=t;for(let i of this.knights)i.stun<=0&&i.immune<=0&&Math.hypot(i.x-n.x,i.z-n.z)<Ro+Ie&&this._stun(i,i.human?1:1.2,n.dir*7,0,"boulder");n.hitB<=0&&Math.hypot(e.x-n.x,e.z-n.z)<Ro+he&&(e.vx+=n.dir*10,n.hitB=.8,this._emit({type:"boulderBarrel",id:n.id}))}this.boulders=this.boulders.filter(n=>Math.abs(n.x)<Kt.hw+4||n.state==="warn")}_physics(t,e){let n=this.barrel,i=this.knights;n.hitCd-=t;for(let c of i){let l=n.x-c.x,h=n.z-c.z,u=Math.hypot(l,h),d=he+Ie;if(u<d&&u>1e-6){let p=l/u,m=h/u,A=(c.vx-n.vx)*p+(c.vz-n.vz)*m,g=c.dash>0?4.2:1.3,f=4;if(A>0){let C=1.35*A/(1/g+1/f);n.vx+=p*C/f,n.vz+=m*C/f,c.vx-=p*C/g*.2,c.vz-=m*C/g*.2,A>3&&n.hitCd<=0&&(n.hitCd=.12,this._emit({type:"barrelHit",id:c.id,power:Math.min(1,C/40),dash:c.dash>0})),n.last=c.team}let v=d-u;n.x+=p*v*.85,n.z+=m*v*.85,c.x-=p*v*.15,c.z-=m*v*.15}}for(let c=0;c<i.length;c++)for(let l=c+1;l<i.length;l++){let h=i[c],u=i[l],d=u.x-h.x,p=u.z-h.z,m=Math.hypot(d,p),A=Ie*2;if(m<A&&m>1e-6){let g=d/m,f=p/m,v=(A-m)/2;if(h.x-=g*v,h.z-=f*v,u.x+=g*v,u.z+=f*v,e&&h.team!==u.team){let C=(x,w,S,E)=>{x.dash>0&&w.dash<=0&&w.stun<=0&&w.immune<=0&&(this._stun(w,w.human?this.young?.7:1:1.2,S*9,E*9,"dash"),x.dash=Math.min(x.dash,.05),this._emit({type:"clash",id:x.id,victim:w.id}))};h.dash>0&&u.dash>0?(!h._clash||this.t-h._clash>.3)&&(h._clash=this.t,this._emit({type:"clang"})):(C(h,u,g,f),C(u,h,-g,-f))}}}let r=.55;for(let c of this.muds)Math.hypot(n.x-c.x,n.z-c.z)<c.r&&(r+=3.2);n.onDoor=!1;for(let c of this.doors)c.state==="open"&&Math.abs(n.x-c.x)<c.half&&Math.abs(n.z-c.z)<c.half&&(r+=6,n.onDoor||(n.onDoor=!0));let a=Math.exp(-r*t);n.vx*=a,n.vz*=a;let o=Math.hypot(n.vx,n.vz);o>22&&(n.vx*=22/o,n.vz*=22/o),n.x+=n.vx*t,n.z+=n.vz*t,this._barrelWalls(),e&&(o<.5?(n.idle+=t,n.idle>7&&(n.idle=0,n.vx+=-Math.sign(n.x||1)*2+(this.rand()-.5),n.vz+=-Math.sign(n.z||1)*2,this._emit({type:"nudge"}))):n.idle=0);for(let c of i){let l=c.x-n.x,h=c.z-n.z,u=Math.hypot(l,h),d=he+Ie;u<d&&u>1e-6&&(c.x=n.x+l/u*d,c.z=n.z+h/u*d),c.x=Le(c.x,-Kt.hw+Ie,Kt.hw-Ie),c.z=Le(c.z,-Kt.hl+Ie,Kt.hl-Ie)}}_barrelWalls(){let t=this.barrel,{hw:e,hl:n,gate:i,pocket:r}=Kt,a=o=>{let c=-t["v"+o]*.6;Math.abs(t["v"+o])>2.5&&this._emit({type:"fence",power:Math.min(1,Math.abs(t["v"+o])/14)}),t["v"+o]=c};t.x>e-he?(t.x=e-he,t.vx>0&&a("x")):t.x<-e+he&&(t.x=-e+he,t.vx<0&&a("x"));for(let o of[-1,1]){let c=o*t.z;for(let l of[-i,i]){let h=t.x-l,u=t.z-o*n,d=Math.hypot(h,u),p=he+.3;if(d<p&&d>1e-6){let m=h/d,A=u/d;t.x=l+m*p,t.z=o*n+A*p;let g=t.vx*m+t.vz*A;g<0&&(t.vx-=1.6*g*m,t.vz-=1.6*g*A)}}Math.abs(t.x)>=i&&c>n-he?(t.z=o*(n-he),o*t.vz>0&&a("z")):Math.abs(t.x)<i&&c>n-0&&(Math.abs(t.x)>i-.2&&(t.x=Math.sign(t.x)*(i-.2),t.x*t.vx>0&&a("x")),c>n+r-he&&(t.z=o*(n+r-he),o*t.vz>0&&a("z")))}}};function El(s,t,e={}){let n=s.prototype.play,i=s.prototype.unlock;function r(a){if(!(a._smp||!a.ctx)){a._smp={};for(let[o,c]of Object.entries(t))try{let l=atob(c.split(",")[1]),h=new Uint8Array(l.length);for(let d=0;d<l.length;d++)h[d]=l.charCodeAt(d);let u=a.ctx.decodeAudioData(h.buffer,d=>{a._smp[o]=d},()=>{});u&&u.catch&&u.catch(()=>{})}catch{}}}i&&(s.prototype.unlock=function(...a){let o=i.apply(this,a);return r(this),o}),s.prototype.play=function(a,o){let c=this.ctx;if(c&&c.state==="running"&&!this.muted&&this.on!==!1){r(this);let l=this._smp&&this._smp[a];if(l){let h=c.createBufferSource(),u=c.createGain();h.buffer=l,u.gain.value=e[a]||.8,h.connect(u),u.connect(this.sfx||this.master||c.destination),h.start(c.currentTime+.005);return}}return n.call(this,a,o)}}function wl(s,{gain:t=.5,file:e="music.mp3"}={}){let n=s.prototype.unlock,i=s.prototype.setTune;function r(a){if(a._song||!a.ctx)return;a._song="loading";let o;try{o=new URL(e,document.baseURI).href}catch{return}let c=a.ctx;fetch(o).then(l=>l.ok?l.arrayBuffer():Promise.reject()).then(l=>c.decodeAudioData(l)).then(l=>{if(a.ctx!==c)return;let h=c.createBufferSource(),u=c.createGain();h.buffer=l,h.loop=!0,u.gain.value=t,h.connect(u),u.connect(a.master||c.destination),h.start(),a._song=h,a.music&&a.music.gain&&(a.music.gain.value=0),i&&i.call(a,null)}).catch(()=>{a._song=null})}s.prototype.unlock=function(...a){let o=n?n.apply(this,a):void 0;return r(this),o},i&&(s.prototype.setTune=function(a){if(!this._song)return i.call(this,a)})}var Tl={clang:"data:audio/mpeg;base64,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",thud:"data:audio/mpeg;base64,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",dooropen:"data:audio/mpeg;base64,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",doorfall:"data:audio/mpeg;base64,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",stun:"data:audio/mpeg;base64,SUQzBAAAAAAAIlRTU0UAAAAOAAADTGF2ZjYzLjEuMTAyAAAAAAAAAAAAAAD/+zjAAAAAAAAAAAAAAAAAAAAAAABJbmZvAAAADwAAABoAABbIABISEhwcHBwlJSUlLy8vLzg4ODhCQkJCS0tLVVVVVV5eXl5oaGhocXFxcXt7e3uEhISOjo6Ol5eXl6GhoaGqqqqqtLS0tL29vb3Hx8fQ0NDQ2tra2uPj4+Pt7e3t9vb29v///wAAAABMYXZjNjMuMS4AAAAAAAAAAAAAAAAkBMAAAAAAAAAWyF80m7YAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD/+zjEAAAJoIVYFGQAAZqmLrMS0ACIiIjHsgQQiIhwcBQBQFgeJLi7oiIiJX7li4uLvAuLnu98uiJ7u5YoKGAgUBAHw/WDgIAgCAIA+D4Pn8QOn/5QH/8Hwff8oD4Ph//+GHIQimC7aQBR6AhgIKzQOKMo78L4jsa9CZlgyS+B0KRAN1D1OUWU5wYBKcEMZx8EqEoqmbLNE1FZfKSaMrEvHke/mv8+1B1egpJmU/dRi9/sbJ/+mn/9Z76tndAvdnp5isabZlNYHMpneXe0OmAH9uoxQjEypon/+zjEB4AM2X15/JUAAXYobnyGlpBnOE5htRT7ojA4LLD4kLk5vaf7i2IziDLCuv/xUSJZyRYcnILVofHhxhhZ5qnaU8w0eIxUVR4clNWt/T/6XqYw9DQfuyerbr3KlTWRfb/6lphIPSYoaXctjeZZzGHAGkqQU5lJYaUIJc6um0iQBgj2rO0820x1jvDMNKxkD3H7q/pjqaJjtKLtZBRqEZBkiiiTXR2/6oawccdFuvf9dm/KVlMWLhAJgYRQyv/6uJAc//oakGUa6rLb+hKALmEQhbEUaen/+zjEBoAL6XttpCz1AYio7jxmnlgKQNGDT9pcOA3z/9vK1M+HkJEQ8SgFUaiJ/66F4fzrVUVt0LLXbnLTevD4VXUh1KXF/9qJVzn1/U5vRv//eYG1Sf/o9ShpqHHu3//6KyoVOaAq5hqhYUIYpfVpAaCGl0TgMcg2F9vUAZiX3tV60r9QFIPIzSJwMSv9lnQgRSNymdQNUBsKzzDDDEIdFOQuaq5t29ZrdDkRdGx59Jytp/pWlFBwY5l//U1Djh0kv/D5AYeDtIPVeFmJcwhgR9CQFAWHD2r/+zjEBwAMdXlt5Kz2gYGu7jyTirGINaZaMJbHNiMrN+ti9M9qrf/rCMDRnJmwfTj+r/68Vg0qZzm+VktiBfEnITUzEvTKllMU1uc3VH9P0zJz6qVTN//3UCZaar/7LNYsSHjn///6rKPxLMRVNSnEgDfNIEoJkiImV5qa9+bkXuKqJfwv9clxfbV41BVnUBKmP/46MjqVGyC8wfHzCNDGQgUesspppzbd1Yxf7d0acrTUdt//3RyoBA1HnX/1nIQhDp//+2dAoXJr5FZZi7U6UAPVAjFbK4v/+zjEBoAMIXtr5LTygYoxrLxlCngoO6wQtxaM+7Sevvb7AznausZiRPmhwNDqff+Oi9Q5HDkDzkZW+einHGisYdz307HIqe93q1zz0dckU//eyGHsBgBph13//ImGkXf//+zMYhEeAOxVWIaCKEAAqJIM1jAoJQGIkCuFZf7inT2MiS3dlVtx8AYeJZwAsCA7v+YC4H4wIyhASnk3dvU9bkgyI30f56nnHfvptVuhxxn/+00qaYBabQ//mRTlGBwKif/6spkBGnv7x3WYSrmpWpAF2aQGMxf/+zjEBgAMNXVr4yFQiXmu7fzCqnGUcxKSoL2phzkR2/nirojRP5IOGEYXo/b/0DxHGzGOo6ecUPvPZ2eWSVL26fNIV+1T2lDUU5VJ2Rz1v/X9S54EZ555//VlIBerEzujf/5tlqSwC7v6pdRPX2PcAG/5wBi7di6xqwsLy3ipc91qjcR9+/d6tVOhPZg/MGP/8JCg1LCyi7Mj6mdRI5qOcrPJ/RP/0bdxdDmd0nW+z73qGIhicjYYv/+pGSliif//scaaeQFXO1yqiWq5W3AE2KIFvs3RL4b/+zjEB4ALXXVp5iiygZIuLDyWnlHZQx5WuVWmiG69L21ibVVmeoPsKjmh+d/8IArApygrD/TRlUYWUBTmb/0UxNu9koiolVFSsf//okLG2f/9FlGDxR///LQrjxAUDiso8uzxLlKAB3MIAR2EKajfZYc0xaCOwTvfmqC0dz6aq6BKC3ISZgK3/4KBhyYXcSzA0j6+qDpCOEx4ean/YePpXc788eMOOOLsX/+ucpcgCoPh8oc3/znFI2MVr//++SF11/+wIUqbnoqbfpAE/SYHcSLErJCDElH/+zjECQAK8UNr5LDwQWuuLLykqDhHSlNWcTst8DKpRSbLBk5/QQONbBv/9CZpc0uiEm/pQkYxxIsVL//0dFtmb9ijsh5ip//6sgImX//RjiA1Rv/KtImCeLEIh7q82cYAP5FANeK60wNlkDBlfnLL2QgVuYyG60AwOl/YfEgtUCw319EHhGQDwmKmX/fMMLTS6k7//KGkLKifp3OdrKRt//0WIAReazf+jqYYd///WeXMBFXCtVdWZoZWQEOspAPI8H9QkOScduHrKgegMsQ6wZPzRz+Eoz//+zjEEQAKmXFt5ijwUVsoLryRHoYqw7gvf6flWLFNCKrqrmbkzTxUOEDFOV+n2Lf/6n/X//6UOZv/+wUG6Kn//1mDwEA6tqmaGV3h4YEKQgASS0uKguslUR20+010wcEW3czo5LpthxH/CuCqC0v1r+SSc23/yrQfDIsPb/1qXoaqe5mqMxR1ONP//+cNACyBf//UwcEYNf6JoJgs3qVWZmd4ZkACsaQBnwYRoWEyJ0pGZGDTRoHkB6vtHo+CrpV4gPG4m//4KguJtjk+7ajKEA4HNt9tWGn/+zjEHIAKeT9p5JVVUVWua7zDlshfvv6WRXrMb//nnD0uGim5zf/MHwon/wVHu6ElaXd3sMAHYBCLsb/W1H6BQvvVO33zgBYMRaOLFSovjnN7tmd8HnjCygRDfavygFyAJBU+hf/jiQms//9TJt296GVLVX//7QR+v/0Zhf///4ooqtvJqpbbt9WSE4SQgdzl0Z+3i0f61jKx64XgKlWrD42fF6F31YnGgi6Begqau31Jo2Mdr2u1C6lOgkSb//JbT9HVFOCdrKK//8pChzI6P/9zhAYVH///+zjEKQAKyXVhpihREVIoK/w2HdD/3CEk0eKapzOkAPZlAR7Cg0HhBz8aIpVGtW226hk4tVThafmFewhNGlAJEvv8wSRSPIyy/d6dUY8fm//qiN//qhr6G//+Ycw3ANJmOn/6qxM9/4JkQk1WPleIeZmJcku0Eh3sZIV7dTGm14D7TvhfafTvRifWTAUSRx4i4vhH/+LKKnbdvz6DTYcKLN+jZRoSMn/c0iIj3iR///SUAh7f/5RSIihf//op3nGK8MrD4+XmYwAW6TCKdYs0TDzlh0zkrFn/+zjENQAKlXVz5LyusVKuq7zDllneUhxGdmJIRFiwiQl8xyLqFif/1DKjA7r/m4kqDyof/9Zd/6tzq2gmKf/+qCYoOM3/+NHiQIVv//5Itobjc8Oql23//gAdpSBpOnbhNUHz5SOqPtQ2x46iDJD2peEeKjio74UhsaP//HkKvFv1ahBMxTCodFXr/yIN6duy1UdZWCQr//9DCS//8pBAk5hT//78LGbQkS7XcTLAh6koDvwUkzaGS2FyVDEi+7RLkJ3Ce60TQ//sG5Yi9gobfP/8HIgNE5z/+zjEQYAKfXVjphRTkVkvKryVnaiXXtl3Q4yaQHiyHN/93/9H/47//9WCwQo//+qDYIzmP//9eTLLKOVVJSd3uplQApwCEU4umhzfHFvtIQtZrh26ql0DIfVy6ovQHyUVC6gTCb0b8wShKGYkjd7fx4+Y9mIW//7fpRWbsuhUm//+c4Xhi//8w8RRo9/wfMlAbEB+k0eHlJqGABnJAHEyYn5SJlaB77u1SBN3mvKpGbTxadtf+wVPnoWGE11J/1DOPgvnTep/575RzmJmf/93/6C2zGGPd0//+zjETYAK8UFR5iFQQWUuqfy2nsn/9GMOAaSO/6fQ8Hx3//7KrIS0kUglJVd3iJhQQrkABb2KITonYQrJVFjLXbPsVCfCPqfNdT3XBQXJdIgCA27fyILw8IirvJW60HndJccJjp379yL276GOjIa2hAX//+eMALCfRv/3cWf//617LIF4YyUhzXf/4AK4gAN+t1SH3n5RZvc2ksvJKLbGED8E3oB2QFkpYOY1S/8fB+CoJATL72zqBDnFUNHwlInJZ/+Z5z5aqkUR2p3//9WHBMAMBR//6MP/+zjEVoALjYVL5Kh3gXkwaPRmnonm2PX//9TTCtWepo6K2go3Nb0AAYAALfUKi8chac6iirprbHN6Ifr4tLtVWQAsdAOYWALonaDJvv1k8KUKEkBYlu6+1z7a9Z49//+yu7vS0aXrNP/93NDIaBJU0nq/+pEd5JLP3//+qxRGHhKXSfaYIxup0hzwOQxwwa6Oxwt1ffjKaZZa1HQBFEURnNwAlDyzFGqqphpCrBNQPAcI8nvepOZlrs5i06izr//+i1bVK7X9bf/6qRLh+Eycydl//l8mk+f/+zjEWoBMOYFBpLTXiXqwJ5B2mriW3//1No7CpQYp8nUAhBOwAACgAAxOIY6YmFj8/Us+HnslI+nPOwRoMkQJzwByTXZ0a7IKFDh7JVC1kyKyN73SLxZqxY6pGd//72VtaHE1z0Xz21//RR6GAlEBASo3/5AQioXt//9UOMGgxFo4xXfzSioBIQTjAHAAhwaPZBdfH7O1ba+K2kJF81FS8xaAf0iBIoFkC4is1StLY6KaF/g/AW0fY9kmpamrRYslteSaJ9ZuVqH//r9KpJLq162//60iCCL/+zjEW4AMvY05pE1SyaOxprC5orlC0GDlRv/5WL5iVV///6scLBSCS5/8uFUAtKR2AAKgAAx51SWFqqVcYTqW9b1RQrNdlwSsuqcLLDYmHKAMgzdaSP6y6I7EuRKBJkET585CpB8jOKDUXKZ/9P+yLqxylCJ+hv//qcFAIgtYa//zC4Qgt///9DUGiIcxcEpJN6AAvIEDxWTNRiaMpn0s6+gpMpE+u9lluqTArw8F9FMC7LfV+yxXBTBtkcQYurQ644yAKaQPJCQoLHb++qOzacXJ3ZVRHaj/+zjEVYAMMXU5pEj0gYYupzUSt1Cf/66zpwN0vnz6Tf/U6RLspX//93SMxSwBJrgAHAQAjWRGNzKtB3rem+4vY8u64hp22MErChm0wxSZAVA1asu/nDwavE8B2x8ESJJFXvOFLm5xNy0ZpIpt6n0DH/oLWgzVK0K017f/a5gYCNVrNn//UxDTIwWr//9zq1F4qP4oAAFIABhAAoorGOm5wxznP513U2ZqbRW6fcaFPAlDNx6tHiydHvf2v3vetagxS16iiUBT+PkrO9HFwFVznHpp0VS2ren/+zjEVYAM3XczRb5UCcSwZejcKpCiIk/PzVqUNZqmFVqp+d/508oLgGwvEU5Hb/yEwqSEhdf//9IgyAWi9SElqBkAoopRAA2hADpWXHpENKm2hnUtWiWI17oLwSYNkX1qPgJQ9qbUpSlD8PYd4IMyPm3faZDBH2UbLKIcIORk5T430DVU15y7eYd1T//qeaMQUiyYd//dCgsEwP/6RyjCusBBWQCwAEnYWqlRaqvKtKvqtCX5xuavgZo3xtuMdcBnuO/i3+v7YkEBBwlytO40fzlOAJshEZP/+zjESwAL6UM1po1cAWOoZeSnnpBJixGOn20fT/y1UfSbbR//+a4pB2AKYR3/+xsbRn/Oi50NqgAEGAKABRxiuZGJQZm2L2df6j9mTZZbhS3lDhFCHoxPEeCERz/dKo4R4lwaOGYJQrGO1lMzjiWzlg3qPOynalqT09urUndDr/V//1HXOi7KBVMSp+KgwB3f+DCRGa2ABMFJUEO1EAjZVWgUWq7Z199z+ko2MSApJy6FTIByZAkJ5Pr/OkqYgyoOrrMR6hpKGqc0D7xtDKSeHnq5SuzzNP3/+zjEUAALzR8rJuIUAUgj5rTUH0i///0InBCLyZ5Fn5ICf/W5FQCQAMM0r881WnNd1H7HXut676DTdRidMw3gnzYiI3ARjK2ikqvU46yQE8AW6QIyT3/8UFmgzrex0mfFna/TL+/fXrq23w8UTZQYp+ul+C4a/8JIBlxgBxeQUQHNUiO7LbQzF9Wx7R0XXUTgc5uI84IKCiOqZ0WdS0JiH8lQIYJybLP7drS4mtqhQJR4pHPguYX69FXf9v1/Vt/SrCMDpH//0Q8oSZ/402CIeQAAQCoyJIz/+zjEWQNKuR0mRkytgVQoJMjRn0gQey8zrSsd69b69SO10iRRZEYoT4ukqU1gQE0T/tURSmLhakttU3c6ZnZhUUs9FPto+U97JtVH/6PtrzftMAgTCxOr6P/oAYACFaqCu0pLHNperS4K79lcJ9xDqXpfOAKLQZz8qgY+c09r2xisLWjjD4K6fUX0kmWiybOiymQSJWhQTPn9T51Gzfv+v9XfW2r6Nw6EuCiK920f/5cBgQHFgw5VhMOkCKjUKv9i+iu5Jvd3gZc79wRYEa1KfXzvV4VjASz/+zjEZQAJoRkxpoz6AVgjJEi3tpB7CJ7iZ8pz3T2Q0oXmq5aYbnKjOan9P//9W/1OhELnt/v/+sBQcCGcP2ZAoi6oNuKJHzv/fzNNeVizDaj1FBNuAw5kh7h3+5b+/WweKINiSz33vkty8o+TKaj0XDYNmxkOAZ7ZXox/Rp/7+3ur+mNHKgJlMGUZlIlkM2hNECddONS+MazXOsapnGnlUSFS8gXOABZZ482bf/Ujx+o3i6LFEtjP9fj/W838uPfGdf5y++Kb+YfGGxdhOc97/1yum7//QoD/+zjEdQMJSRkkRTz0gTOUZAiMDpAAAACVsEBRQCjkoVWBdMKFM8fqg1Yl42jXQxI8mkgMst2NDRx9rk6RcT0IBGROlw+UQ/UU4UCYKLiZ5EcwqEuRci6IYVC/4BkKUEmGQQZJNbVqSRTWbsxOFckh3DwfLRE2dL6tNroeRQyW5eM2c8t3osrv639N/NUzBJSZ1BJToIfqf/9Wq2301OcY8bmmiXXNKgAAqAAhKltxxYLAkysiauMcrP+1VVP///M+ZmcOBgEjRKnnKJZVV/6rGqt8kSI8FSz/+zjEioAKKL8cFJeAAkgzJOcfAAANHhEsNFoiDs7/LPwV4NLO/7+CvER4Rflj3VVMQU1FMy4xMDBVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVX/+zjEegPJbJEXPJMAAAAANIAAAARVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVVU=",coin:"data:audio/mpeg;base64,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"};var jg="data:audio/wav;base64,UklGRmQfAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YUAfAACAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgA==",ke=null,Po=!1;function Rl(){try{navigator.audioSession&&navigator.audioSession.type!=="playback"&&(navigator.audioSession.type="playback")}catch{}}function Vl(){Rl(),Po=!0;try{if(ke||(ke=document.createElement("audio"),ke.src=jg,ke.loop=!0,ke.preload="auto",ke.setAttribute("playsinline",""),ke.setAttribute("webkit-playsinline",""),ke.setAttribute("x-webkit-airplay","deny"),ke.volume=.01,ke.addEventListener("pause",()=>{Po&&!document.hidden&&setTimeout(()=>Po&&ke.paused&&ke.play().catch(()=>{}),300)})),ke.paused){let s=ke.play();s&&s.catch&&s.catch(()=>{})}}catch{}}function Pl(s,t){Rl();try{s.addEventListener("statechange",()=>{s.state==="interrupted"&&!t()&&!document.hidden&&s.resume().catch(()=>{})})}catch{}}var sn=s=>440*Math.pow(2,(s-69)/12),Cr=class{constructor(){this.ctx=null,this.muted=!1,this.tune=null,this.bed=null}unlock(){if(Vl(),!this.ctx){let t=window.AudioContext||window.webkitAudioContext;if(!t)return;let e=this.ctx=new t;Pl(e,()=>!1),this.master=e.createGain(),this.master.gain.value=this.muted?0:.9;let n=e.createDynamicsCompressor();n.threshold.value=-14,n.ratio.value=6,this.master.connect(n).connect(e.destination);let i=Math.floor(e.sampleRate*1.7),r=e.createBuffer(2,i,e.sampleRate);for(let l=0;l<2;l++){let h=r.getChannelData(l);for(let u=0;u<i;u++)h[u]=(Math.random()*2-1)*Math.pow(1-u/i,2.6)}let a=e.createConvolver();a.buffer=r,this.rev=e.createGain(),this.rev.gain.value=.22,this.rev.connect(a).connect(this.master),this.music=e.createGain(),this.music.gain.value=.35,this.music.connect(this.master),this.music.connect(this.rev),this.sfx=e.createGain(),this.sfx.gain.value=.85,this.sfx.connect(this.master),this.sfx.connect(this.rev);let o=e.createBuffer(1,e.sampleRate*2,e.sampleRate),c=o.getChannelData(0);for(let l=0;l<c.length;l++)c[l]=Math.random()*2-1;this.noiseBuf=o,this.nextBeat=0,this._timer=setInterval(()=>this._schedule(),40),this.bedName&&this.setBed(this.bedName)}if(this.ctx.state!=="running"){try{let t=this.ctx.createBufferSource();t.buffer=this.ctx.createBuffer(1,1,this.ctx.sampleRate),t.connect(this.ctx.destination),t.start(0)}catch{}try{let t=new Audio("data:audio/wav;base64,UklGRigAAABXQVZFZm10IBAAAAABAAEAQB8AAEAfAAABAAgAZGF0YQQAAACAgICA");t.volume=.01,t.play().catch(()=>{})}catch{}this.ctx.resume()}}get on(){return!!this.ctx&&this.ctx.state==="running"}setMuted(t){this.muted=t,this.master&&this.master.gain.setTargetAtTime(t?0:.9,this.ctx.currentTime,.05)}suspend(){this.ctx&&this.ctx.state==="running"&&this.ctx.suspend()}resume(){this.ctx&&this.ctx.state==="suspended"&&this.ctx.resume()}dispose(){if(clearInterval(this._timer),this.setBed(null),this.ctx)try{this.ctx.close()}catch{}this.ctx=null}tone(t,e,n,i,r,a=this.sfx,o=.005){let c=this.ctx;if(!c)return;let l=c.createGain();l.gain.setValueAtTime(1e-4,n),l.gain.exponentialRampToValueAtTime(r,n+o),l.gain.exponentialRampToValueAtTime(1e-4,n+i);let h=l;if(t==="sawtooth"||t==="square"){let d=c.createBiquadFilter();d.type="lowpass",d.frequency.value=Math.min(9e3,e*6+800),d.Q.value=.7,l.connect(d),h=d}h.connect(a);let u=t==="sine"?[0]:[-6,6];for(let d of u){let p=c.createOscillator();p.type=t,p.frequency.value=e,p.detune.value=d,p.connect(l),p.start(n),p.stop(n+i+.05)}}noise(t,e,n,i="lowpass",r=1e3,a=1,o=this.sfx,c){let l=this.ctx;if(!l)return;let h=l.createBufferSource();h.buffer=this.noiseBuf;let u=l.createBiquadFilter();u.type=i,u.frequency.setValueAtTime(r,t),c&&u.frequency.exponentialRampToValueAtTime(c,t+e),u.Q.value=a;let d=l.createGain();d.gain.setValueAtTime(1e-4,t),d.gain.exponentialRampToValueAtTime(n,t+Math.min(.03,e/3)),d.gain.exponentialRampToValueAtTime(1e-4,t+e),h.connect(u).connect(d).connect(o),h.start(t,Math.random()),h.stop(t+e+.05)}slide(t,e,n,i,r,a,o=this.sfx){let c=this.ctx;if(!c)return;let l=c.createOscillator();l.type=t,l.frequency.setValueAtTime(e,i),l.frequency.exponentialRampToValueAtTime(n,i+r);let h=c.createGain();h.gain.setValueAtTime(1e-4,i),h.gain.exponentialRampToValueAtTime(a,i+.02),h.gain.exponentialRampToValueAtTime(1e-4,i+r),l.connect(h).connect(o),l.start(i),l.stop(i+r+.05)}setBed(t){this.bedName=t;let e=this.ctx;if(!e)return;if(this.bed){let c=this.bed;c.g.gain.setTargetAtTime(1e-4,e.currentTime,.2),setTimeout(()=>{try{c.s.stop(),c.lfo.stop()}catch{}},900),this.bed=null}if(!t)return;let n=e.createBufferSource();n.buffer=this.noiseBuf,n.loop=!0;let i=e.createBiquadFilter();i.type=t==="wind"?"bandpass":"lowpass",i.frequency.value=t==="wind"?420:520,i.Q.value=t==="wind"?1.4:.6;let r=e.createGain();r.gain.value=1e-4;let a=e.createOscillator();a.frequency.value=t==="wind"?.12:.17;let o=e.createGain();o.gain.value=t==="wind"?.03:.045,a.connect(o).connect(r.gain),n.connect(i).connect(r).connect(this.sfx),n.start(),a.start(),r.gain.setTargetAtTime(t==="wind"?.06:.07,e.currentTime,.5),this.bed={s:n,g:r,lfo:a,f:i}}setTune(t){this.tune=t,this.nextBeat=0,this.loopStart=null}_schedule(){let t=this.ctx;if(!t||t.state!=="running"||!this.tune||this.muted)return;let e=this.tune,n=60/e.tempo;this.loopStart==null&&(this.loopStart=t.currentTime+.1);let i=t.currentTime+.25;for(;this.loopStart+this.nextBeat*n<i;){let r=this.nextBeat%e.beats,a=this.loopStart+this.nextBeat*n;if(a<t.currentTime-.5){this.loopStart=t.currentTime+.1,this.nextBeat=0;break}for(let[o,c,l]of e.notes)Math.abs(o-r)<1e-6&&this.tone(e.wave||"triangle",sn(c),a,l*n*1.4,e.vol||.12,this.music,.01);e.groove!==!1&&!e.noGroove&&this._groove(e,r,a,n),this.nextBeat+=.5}}_groove(t,e,n,i){let r=Math.min(.2,(t.vol||.1)*1.3),a=l=>Math.abs(e-l)<1e-6,o=Math.abs(e-Math.round(e))<1e-6,c=e%4;o&&(c===0||c===2&&t.tempo>=100)&&(this.slide("sine",150,42,n,.17,r*1.9,this.music),this.noise(n,.02,r*.5,"lowpass",900,1,this.music)),o&&(c===1||c===3)&&t.tempo>=100&&this.noise(n,.12,r*.9,"bandpass",1800,.8,this.music),o||this.noise(n,.04,r*.45,"highpass",7e3,1,this.music),(a(0)||o&&c===0&&e%8===0)&&this.tone("sine",55,n,i*1.6,r*1.1,this.music,.02)}};var Qg={tempo:132,beats:16,wave:"square",vol:.045,notes:[[0,62,1],[1.5,62,.5],[2,65,1],[3,69,1],[4,67,1.5],[5.5,65,.5],[6,62,1],[7,60,1],[8,62,1],[9.5,62,.5],[10,65,1],[11,69,1],[12,72,1.5],[13.5,70,.5],[14,69,1],[15,65,1],[0,38,1],[2,38,1],[4,43,1],[6,38,1],[8,38,1],[10,38,1],[12,41,1],[14,43,1]]},$g={tempo:90,beats:16,wave:"triangle",vol:.07,notes:[[0,62,2],[2,65,2],[4,69,2],[6,67,2],[8,65,2],[10,62,2],[12,60,2],[14,62,2],[0,43,4],[4,41,4],[8,38,4],[12,43,4]]},zi=class extends Cr{unlock(){super.unlock(),this.ctx&&!this.crowdNode&&this.wantCrowd&&this._startCrowd()}_startCrowd(){let t=this.ctx;if(!t)return;let e=t.createBufferSource();e.buffer=this.noiseBuf,e.loop=!0;let n=t.createBiquadFilter();n.type="bandpass",n.frequency.value=650,n.Q.value=.5;let i=t.createGain();i.gain.value=.02;let r=t.createOscillator();r.frequency.value=.3;let a=t.createGain();a.gain.value=.008,r.connect(a).connect(i.gain),e.connect(n).connect(i).connect(this.sfx),e.start(),r.start(),this.crowdNode={s:e,g:i,lfo:r}}crowd(t){this.wantCrowd=t,this.ctx&&(t&&!this.crowdNode&&this._startCrowd(),this.crowdNode&&this.crowdNode.g.gain.setTargetAtTime(t?.02:1e-4,this.ctx.currentTime,.3))}swell(t=.09,e=2.2){let n=this.ctx;if(!n||!this.crowdNode||this.muted)return;let i=this.crowdNode.g.gain,r=n.currentTime;i.cancelScheduledValues(r),i.setTargetAtTime(t,r,.15),i.setTargetAtTime(.02,r+e,.6)}setMode(t){if(!t){this.setTune(null),this.crowd(!1);return}this.setTune(t==="play"?Qg:$g),this.crowd(t==="play")}play(t,e=1){let n=this.ctx;if(!n||n.state!=="running"||this.muted)return;let i=n.currentTime;switch(t){case"tap":this.tone("triangle",640,i,.07,.09);break;case"count":this.tone("square",440,i,.18,.07),this.tone("triangle",220,i,.18,.1);break;case"go":[0,4,7,12].forEach((r,a)=>this.tone("square",sn(72+r),i+a*.07,.35,.06)),this.noise(i,.25,.08,"highpass",3e3);break;case"dash":this.noise(i,.28,.12,"bandpass",1200,1.2,this.sfx,380),this.tone("triangle",180,i,.2,.06);break;case"clang":this.tone("square",1320,i,.25,.07),this.tone("square",1760,i,.18,.05),this.tone("triangle",660,i,.35,.08),this.noise(i,.06,.1,"highpass",4e3);break;case"thud":this.slide("sine",140,48,i,.22,.28*e+.1),this.noise(i,.12,.12*e+.04,"lowpass",500),this.tone("triangle",520,i,.06,.04*e);break;case"fence":this.noise(i,.12,.12*e+.03,"bandpass",700,1.5),this.tone("triangle",200,i,.1,.07);break;case"stun":this.slide("triangle",700,200,i,.25,.1),[0,3,7].forEach((r,a)=>this.tone("sine",sn(84+r),i+.25+a*.08,.15,.05)),this.noise(i,.08,.1,"highpass",3e3);break;case"goal":[0,4,7,12,7,12,16,19].forEach((r,a)=>this.tone("sawtooth",sn(60+r),i+a*.12,.5,.07)),[0,7,12].forEach(r=>this.tone("square",sn(48+r),i,1.1,.05)),this.swell(.1,2.4),this.noise(i,1.6,.1,"bandpass",900,.5);break;case"conceded":[0,-3,-5].forEach((r,a)=>this.tone("triangle",sn(60+r),i+a*.2,.5,.1));break;case"creak":this.slide("sawtooth",120,85,i,.5,.05),this.slide("sawtooth",250,160,i+.1,.4,.03),this.noise(i,.5,.04,"bandpass",500,4);break;case"dooropen":this.noise(i,.35,.16,"lowpass",400),this.slide("sawtooth",160,60,i,.35,.07);break;case"doorfall":this.slide("sine",600,90,i,.6,.1);break;case"rumble":this.noise(i,.5,.1,"lowpass",160,1),this.slide("sine",70,45,i,.5,.16);break;case"warn":this.tone("square",520,i,.12,.05),this.tone("square",390,i+.14,.12,.05);break;case"mud":this.noise(i,.16,.06,"lowpass",300,2);break;case"win":[0,4,7,12,16,19,24].forEach((r,a)=>this.tone("triangle",sn(67+r),i+a*.11,.6,.12)),this.swell(.1,3);break;case"lose":[0,-3,-7,-12].forEach((r,a)=>this.tone("triangle",sn(64+r),i+a*.22,.55,.1));break;case"coin":this.tone("square",sn(88),i,.05,.04),this.tone("square",sn(95),i+.05,.1,.04);break;case"whistle":this.slide("sine",2400,2900,i,.35,.06);break;default:break}}};El(zi,Tl);wl(zi);function j(s,t={},...e){let n=document.createElement(s);for(let[i,r]of Object.entries(t))r==null||r===!1||(i==="class"?n.className=r:i.startsWith("on")?n.addEventListener(i.slice(2).toLowerCase(),r):i==="style"?n.style.cssText=r:n.setAttribute(i,r===!0?"":r));for(let i of e.flat())i!=null&&i!==!1&&n.append(i.nodeType?i:document.createTextNode(String(i)));return n}function Ll(s){let t="ar",e=!1;return{setLang:n=>{t=n==="en"?"en":"ar"},setGirl:n=>{e=!!n},getLang:()=>t,t:n=>{let i=`${n}_${e?"f":"m"}`,r=s[i]?i:n;return s[r]?s[r][t==="en"?1:0]:n},num:n=>t==="en"?String(n):String(n).replace(/[0-9]/g,i=>"\u0660\u0661\u0662\u0663\u0664\u0665\u0666\u0667\u0668\u0669"[i])}}function Ul(s,t,e,n="#ffd23a"){return`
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
.${s}-card{background:linear-gradient(180deg,${t},${e});border:calc(var(--u)*.7) solid ${n};border-radius:calc(var(--u)*5);padding:calc(var(--u)*3.4) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2);width:calc(var(--u)*80);max-width:100%;max-height:100%;overflow:auto;scrollbar-width:none;box-sizing:border-box;color:#fff;box-shadow:0 calc(var(--u)*2) calc(var(--u)*6) rgba(0,10,30,.5)}
.${s}-card::-webkit-scrollbar{display:none}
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
`}var Lo={ar:{go:["\u064A\u0627\u0644\u0627 \u0628\u064A\u0646\u0627 \u064A\u0627 \u0648\u062D\u0634!","\u062F\u0648\u0633 \u0628\u0646\u0632\u064A\u0646 \u064A\u0627 \u0628\u0637\u0644!"],nitro:["\u0646\u064A\u062A\u0631\u0648\u0648\u0648! \u0637\u064A\u0631 \u064A\u0627 \u0648\u062D\u0634!","\u064A\u0627 \u0633\u0644\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u0633\u0631\u0639\u0629!","\u0646\u064A\u062A\u0631\u0648! \u0627\u0645\u0633\u0643 \u0627\u0644\u0637\u0631\u064A\u0642!"],overtake:["\u0639\u062F\u0651\u064A\u062A\u0647! \u0628\u0631\u0627\u0641\u0648 \u0639\u0644\u064A\u0643!","\u062A\u062C\u0627\u0648\u0632 \u0631\u0627\u0626\u0639 \u064A\u0627 \u0628\u0637\u0644!","\u0627\u064A\u0648\u0647 \u0643\u062F\u0647! \u0633\u0628\u0642\u062A\u0647!"],overtaken:["\u0648\u0644\u0627 \u064A\u0647\u0645\u0643\u060C \u0647\u062A\u0639\u062F\u064A\u0647!","\u062E\u0644\u064A\u0643 \u0648\u0631\u0627\u0647\u060C \u0641\u0631\u0635\u062A\u0643 \u062C\u0627\u064A\u0629!"],near:["\u064A\u0627\u0627\u0627\u0647! \u0643\u0627\u0646\u062A \u0642\u0631\u064A\u0628\u0629!","\u0639\u062F\u0651\u062A \u0639\u0644\u0649 \u062E\u064A\u0631! \u0642\u0644\u0628\u0643 \u062C\u0627\u0645\u062F!","\u0627\u0648\u0648\u0647! \u0642\u0631\u064A\u0628\u0629 \u0642\u0648\u064A!"],bump:["\u0627\u0648\u0628\u0633! \u062E\u0628\u0637\u0629 \u0635\u063A\u064A\u0631\u0629\u060C \u0643\u0645\u0651\u0644!","\u0648\u0644\u0627 \u064A\u0647\u0645\u0643 \u064A\u0627 \u0628\u0637\u0644\u060C \u0643\u0645\u0651\u0644!"],charge:["\u0646\u064A\u062A\u0631\u0648 \u062C\u062F\u064A\u062F \u062C\u0627\u0647\u0632!","\u0639\u0646\u062F\u0643 \u0646\u064A\u062A\u0631\u0648!"],pickup:["\u0623\u064A\u0648\u0647! \u0639\u0645\u0644\u0629!","\u062C\u0645\u0639\u062A \u0639\u0645\u0644\u0629! \u0628\u0631\u0627\u0641\u0648!"],refill:["\u0645\u0627 \u062A\u0642\u0644\u0642\u0634! \u0627\u0644\u0639\u064A\u0627\u0644 \u062C\u0627\u0628\u0648\u0627 \u0643\u0648\u0631 \u062A\u0627\u0646\u064A\u0629\u060C \u0643\u0645\u0651\u0644 \u0644\u0639\u0628!"],trick:["\u062D\u0631\u0643\u0629 \u0628\u0647\u0644\u0648\u0627\u0646\u064A\u0629! \u0648\u0627\u0648!","\u064A\u0627 \u0633\u0644\u0627\u0645 \u0639\u0644\u0649 \u0627\u0644\u062D\u0631\u0643\u0629!"],draft:["\u0631\u0627\u0643\u0628 \u0648\u0631\u0627\u0647! \u0627\u0644\u0647\u0648\u0627 \u0628\u064A\u0632\u0642\u0651\u0643!","\u0633\u0644\u064A\u0628 \u0633\u062A\u0631\u064A\u0645! \u0633\u0631\u0639\u0629 \u0632\u064A\u0627\u062F\u0629!"],lap:["\u0644\u0641\u0651\u0629 \u062C\u062F\u064A\u062F\u0629! \u0643\u0645\u0651\u0644 \u064A\u0627 \u0628\u0637\u0644!","\u0622\u062E\u0631 \u0644\u0641\u0651\u0629! \u0627\u062F\u064A\u0647\u0627 \u0643\u0644 \u0627\u0644\u0644\u064A \u0639\u0646\u062F\u0643!"],win:["\u0643\u0633\u0628\u062A \u064A\u0627 \u0628\u0637\u0644! \u0627\u0646\u062A \u0627\u0644\u0623\u0648\u0644!","\u0645\u0628\u0631\u0648\u0648\u0648\u0643! \u0628\u0637\u0644 \u0627\u0644\u0633\u0628\u0627\u0642!"],lose:["\u0644\u0639\u0628\u062A \u062D\u0644\u0648 \u0642\u0648\u064A! \u062C\u0631\u0651\u0628 \u062A\u0627\u0646\u064A \u0648\u0647\u062A\u0643\u0633\u0628!","\u0643\u0646\u062A \u0642\u0631\u064A\u0628! \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u062C\u0627\u064A\u0629 \u0628\u062A\u0627\u0639\u062A\u0643!"],count:["\u0627\u0633\u062A\u0639\u062F!"],shield:["\u0628\u0631\u0627\u0641\u0648! \u0643\u0633\u0628\u062A \u062F\u0631\u0639 \u0642\u0631\u0635 \u0627\u0644\u0634\u0645\u0633! \u0647\u064A\u0635\u062F\u0651 \u0639\u0646\u0643 \u0636\u0631\u0628\u0629 \u0648\u064A\u0631\u062C\u0639 \u064A\u062A\u0634\u062D\u0646","\u0627\u0644\u062F\u0631\u0639 \u0635\u062F\u0651\u0647\u0627! \u0627\u0644\u0634\u0645\u0633 \u062D\u0627\u0631\u0633\u0627\u0643"],campaign:["\u062E\u0644\u0651\u0635\u062A \u0643\u0644 \u0627\u0644\u0645\u0639\u0627\u0628\u062F! \u0625\u0646\u062A \u062D\u0627\u0631\u0633 \u0627\u0644\u0645\u0639\u0628\u062F \u0627\u0644\u0623\u0639\u0638\u0645!"],gust:["\u0627\u0644\u0644\u0647! \u0631\u064A\u0627\u062D \u0627\u0644\u062C\u0628\u0644 \u0628\u062A\u0647\u0628! \u0627\u062A\u0645\u0633\u0651\u0643 \u0643\u0648\u064A\u0633!"],sled:["\u064A\u0644\u0627 \u0628\u064A\u0646\u0627! \u0646\u0632\u0648\u0644 \u0628\u0627\u0644\u0645\u0632\u0644\u062C\u0629 \u0644\u062D\u062F \u0627\u0644\u0645\u0639\u0633\u0643\u0631!"],zone_giftun:["\u0639\u0645\u0642 \u062C\u062F\u064A\u062F! \u062D\u062F\u0627\u0626\u0642 \u062C\u0641\u062A\u0648\u0646 \u0641\u064A \u0627\u0644\u063A\u0631\u062F\u0642\u0629 \u2014 \u0645\u0631\u062C\u0627\u0646 \u0645\u0644\u0648\u0651\u0646 \u0648\u062F\u0644\u0627\u0641\u064A\u0646!"],zone_ras_temple:["\u0623\u0639\u0645\u0642 \u0639\u0645\u0642! \u0645\u0639\u0628\u062F \u0631\u0623\u0633 \u0645\u062D\u0645\u062F \u0627\u0644\u063A\u0627\u0631\u0642 \u2014 \u0643\u0646\u0632 \u0627\u0644\u0644\u0624\u0644\u0624 \u0627\u0644\u0643\u0628\u064A\u0631 \u0645\u0633\u062A\u0646\u064A\u0643!"],fact_siwa:["\u0631\u0645\u0644 \u0633\u064A\u0648\u0629 \u0628\u064A\u062E\u0628\u0651\u064A \u062D\u0641\u0631\u064A\u0627\u062A \u0628\u062D\u0631 \u0642\u062F\u064A\u0645!"],fact_dakhla:["\u0647\u0646\u0627 \u0644\u0642\u0648\u0627 \u062F\u064A\u0646\u0627\u0635\u0648\u0631 \u0627\u0644\u0645\u0646\u0635\u0648\u0631\u0627\u0635\u0648\u0631\u0633!"],fact_redsea:["\u062A\u0644\u0627\u0644 \u0627\u0644\u0628\u062D\u0631 \u0627\u0644\u0623\u062D\u0645\u0631 \u0641\u064A\u0647\u0627 \u062D\u0641\u0631\u064A\u0627\u062A \u0628\u062D\u0631 \u0642\u062F\u064A\u0645!"]},en:{go:["Let's go!","Go, champion, go!"],nitro:["Nitrooo! Fly, superstar!","Wow, so fast!","Nitro boost! Hold on tight!"],overtake:["You passed him! Bravo!","Great overtake, champion!","Yes! You are ahead!"],overtaken:["Don't worry, you'll pass him!","Stay close, your chance is coming!"],near:["Whoa! That was close!","Phew! Great driving!","Ooh! So close!"],bump:["Oops! Small bump, keep going!","No worries, champion, keep going!"],charge:["New nitro ready!","You have a nitro!"],pickup:["Yes! A coin!","You got a coin! Bravo!"],refill:["Don't worry! The kids fetched more balls \u2014 play on!"],trick:["Amazing trick! Wow!","What a move!"],draft:["Right behind him! The wind pushes you!","Slipstream! Extra speed!"],lap:["New lap! Keep going, champion!","Last lap! Give it everything!"],win:["You won, champion! First place!","Hooray! Racing star!"],lose:["Great racing! Try again and win!","So close! Next one is yours!"],count:["Get ready!"],shield:["Bravo! You earned the sun-disc shield! It blocks a hit for you, then charges back up","The shield blocked it! The sun is guarding you"],campaign:["You finished every temple! You are the greatest temple guardian!"],gust:["Whoa! The mountain wind is blowing! Hold on tight!"],sled:["Here we go! Sled ride home to base camp!"],zone_giftun:["New depth! Giftun Coral Gardens in Hurghada \u2014 colourful coral and dolphins!"],zone_ras_temple:["The deepest depth! The Ras Mohammed Sunken Temple \u2014 the great pearl treasure is waiting for you!"],fact_siwa:["Siwa's sand hides fossils of an ancient sea!"],fact_dakhla:["Mansourasaurus the dinosaur was found here!"],fact_redsea:["These hills hold fossils of an ancient sea!"]}},tm=[[/يا بطل/g,"\u064A\u0627 \u0628\u0637\u0644\u0629"]],yr=class{constructor(t={}){var e,n;this.base=t.base||"./",this.lang=t.lang==="en"?"en":"ar",this.girl=!!t.girl,this.clips=t.clips||{},this.cooldown=(e=t.cooldown)!=null?e:9,this.gap=(n=t.gap)!=null?n:4,this.muted=!1,this.unlocked=!1,this.lastSay=-1/0,this.lastEvent={},this.pick={},this.audio=null,this.failed=new Set}setMuted(t){let e=!!t;e!==this.muted&&(this.muted=e,this.muted&&this._stop())}unlock(){this.unlocked=!0;try{let t=window.speechSynthesis;t&&t.getVoices().length===0&&t.getVoices()}catch{}}_stop(){if(this.audio){try{this.audio.pause()}catch{}this.audio=null}try{window.speechSynthesis&&window.speechSynthesis.cancel()}catch{}}voiceUrl(t){return`${this.base}voice/${this.lang}/${t}.mp3`}playClip(t,e){if(this.muted||!this.unlocked)return!1;if(this._stop(),this.lastSay=performance.now()/1e3,this.failed.has(t))return e?this._speak(e):!1;let n=new Audio(this.voiceUrl(t));n.volume=.95;let i=()=>{this.failed.add(t),e&&this._speak(e)};n.onerror=i;let r=n.play();return r&&r.catch&&r.catch(i),this.audio=n,!0}_phrase(t){let e=Lo[this.lang]&&Lo[this.lang][t]||Lo.ar[t]||[];if(!e.length)return null;let n=((this.pick[t]=(this.pick[t]||0)+1)-1)%e.length,i=e[n];if(this.girl&&this.lang==="ar")for(let[r,a]of tm)i=i.replace(r,a);return{text:i,n:n+1}}say(t,e=performance.now()/1e3){var a;if(this.muted||!this.unlocked||e-this.lastSay<this.gap||e-((a=this.lastEvent[t])!=null?a:-1/0)<this.cooldown)return!1;let n=this._phrase(t);if(!n)return!1;this.lastSay=e,this.lastEvent[t]=e;let i=this.clips[t]||0,r=`${t}_${n.n}`;if(i>=n.n&&!this.failed.has(r)){let o=new Audio(this.voiceUrl(r));o.volume=.95,o.onerror=()=>{this.failed.add(r),this._speak(n.text)};let c=o.play();return c&&c.catch&&c.catch(()=>{this.failed.add(r),this._speak(n.text)}),this.audio=o,!0}return this._speak(n.text)}_speak(t){try{let e=window.speechSynthesis;if(!e)return!1;let n=new SpeechSynthesisUtterance(t);n.lang=this.lang==="ar"?"ar-EG":"en-US",n.rate=1.05,n.pitch=1.15;let r=e.getVoices().find(a=>a.lang&&a.lang.toLowerCase().startsWith(this.lang));return r&&(n.voice=r),e.cancel(),e.speak(n),!0}catch{return!1}}dispose(){this._stop()}};if(typeof document!="undefined"&&!document.getElementById("tw-emoji-font")){let s=document.createElement("style");s.id="tw-emoji-font";let t=new URL("../../fonts/TwemojiMozilla.ttf",location.href).href,e="U+1F000-1FAFF,U+2600-27BF,U+2B00-2BFF,U+2300-23FF,U+FE0F,U+200D,U+2122,U+2139,U+2194-21AA,U+2934-2935,U+3030,U+303D,U+3297,U+3299,U+00A9,U+00AE,U+203C,U+2049,U+25AA-25FE";s.textContent=`@font-face{font-family:Tajawal;src:url(${t});unicode-range:${e};font-weight:100 900;font-display:swap}`,document.head.appendChild(s);try{let n=document.fonts.add.bind(document.fonts);document.fonts.add=i=>{let r=n(i);if(i&&!i.__tw&&String(i.family).replace(/["']/g,"")==="Tajawal"){let a=new FontFace("Tajawal",`url(${t})`,{unicodeRange:e,weight:"100 900"});a.__tw=1,a.load().then(()=>n(a)).catch(()=>{})}return r}}catch{}}if(typeof document!="undefined"&&!document.getElementById("tw-icons")){let s=document.createElement("style");s.id="tw-icons",s.textContent=`.tw-lock{display:inline-block;position:relative;width:.85em;height:.62em;background:linear-gradient(#f2f6fc,#b8c6dc);border-radius:.12em;vertical-align:-.04em;margin:.25em .2em 0}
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
`,document.head.appendChild(s);let t=/(\u{1F512}|\u2B50|\u{1FA99}|\u2764|\u23F8|\u2B06|\u{1F3C1}|\u{1F451}|\u{1F402}|\u{1F921}|\u{1F504})\uFE0F?/gu,e={"\u{1F512}":"tw-lock","\u2B50":"tw-star","\u{1FA99}":"tw-coin","\u2764":"tw-heart","\u23F8":"tw-pause","\u2B06":"tw-up","\u{1F3C1}":"tw-flag","\u{1F451}":"tw-crown","\u{1F402}":"tw-horns","\u{1F921}":"tw-jester","\u{1F504}":"tw-restart"},n=()=>{if(!document.body)return;let o=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT),c=[];for(let l=o.nextNode();l;l=o.nextNode()){let h=l.parentNode;h&&/^(SCRIPT|STYLE|TEXTAREA|OPTION)$/.test(h.nodeName)||(t.lastIndex=0,t.test(l.nodeValue)&&c.push(l))}for(let l of c){let h=document.createDocumentFragment(),u=0,d=l.nodeValue;t.lastIndex=0;let p;for(;p=t.exec(d);){p.index>u&&h.append(d.slice(u,p.index));let m=document.createElement("span");m.className=e[p[1]],h.append(m),u=p.index+p[0].length}u<d.length&&h.append(d.slice(u)),l.parentNode.replaceChild(h,l)}},i=0,r=()=>{i||(i=setTimeout(()=>{i=0,n()},30))},a=()=>{new MutationObserver(r).observe(document.body,{childList:!0,subtree:!0,characterData:!0}),n()};document.body?a():document.addEventListener("DOMContentLoaded",a)}var em={win:"win",finish:"win",goal:"win",arrive:"win",lose:"lose",lost:"lose",crash:"oops",hit:"oops",hurt:"oops",bump:"oops",splat:"oops",fall:"oops",coin:"collect",star:"collect",pick:"collect",crystal:"collect",power:"collect",overtake:"overtake",nitro:"boost",boost:"boost",dash:"boost",combo:"combo",unlock:"levelup",lap:"levelup",wave:"levelup",miss:"near",draft:"near",leap:"near",go:"start"},Dl={};typeof window!="undefined"&&(window.__cheerSfx=s=>{let t=em[s];if(!t||!window.__cheer)return;let e=performance.now(),n=t==="collect"||t==="oops"?9e3:4500;e-(Dl[t]||-1e9)<n||(Dl[t]=e,window.__cheer(t,t==="win"||t==="lose"||t==="levelup"))});var nm={go:2,trick:3,bump:2,near:1,win:2,lose:2,count:1},im={title:["\u0641\u0631\u0633\u0627\u0646 \u0627\u0644\u0642\u0644\u0639\u0629","CITADEL KNIGHTS"],play:["\u0627\u0644\u0639\u0628","PLAY"],rounds:["\u0627\u0644\u062C\u0648\u0644\u0627\u062A","ROUNDS"],knights:["\u0627\u0644\u0641\u0631\u0633\u0627\u0646","KNIGHTS"],settings:["\u0627\u0644\u0625\u0639\u062F\u0627\u062F\u0627\u062A","SETTINGS"],quit:["\u062E\u0631\u0648\u062C","QUIT"],back:["\u0631\u062C\u0648\u0639","Back"],paused:["\u0627\u0633\u062A\u0631\u0627\u062D\u0629","PAUSED"],resume:["\u0643\u0645\u0651\u0644","RESUME"],restart:["\u0625\u0639\u0627\u062F\u0629","RESTART"],home:["\u0627\u0644\u0631\u0626\u064A\u0633\u064A\u0629","HOME"],next:["\u0627\u0644\u062C\u0648\u0644\u0629 \u0627\u0644\u062A\u0627\u0644\u064A\u0629","NEXT ROUND"],dash:["\u0627\u0646\u062F\u0641\u0627\u0639","DASH"],goal:["\u0647\u062F\u0641!","GOAL!"],go:["\u064A\u0644\u0627!","GO!"],round:["\u0627\u0644\u062C\u0648\u0644\u0629","Round"],sound:["\u0627\u0644\u0635\u0648\u062A","Sound"],diff:["\u0627\u0644\u0635\u0639\u0648\u0628\u0629","Difficulty"],easy:["\u0633\u0647\u0644","Easy"],normal:["\u0639\u0627\u062F\u064A","Normal"],hard:["\u0635\u0639\u0628","Hard"],victory:["\u0641\u0632\u062A\u0645! \u{1F3C6}","YOU WIN! \u{1F3C6}"],lose:["\u062D\u0638 \u0623\u0648\u0641\u0631 \u0627\u0644\u0645\u0631\u0629 \u0627\u0644\u062C\u0627\u064A\u0629","Good try!"],draw:["\u062A\u0639\u0627\u062F\u0644","DRAW"],coins:["\u0639\u0645\u0644\u0627\u062A","Coins"],earned:["\u0643\u0633\u0628\u062A","Earned"],locked:["\u062E\u0644\u0651\u0635 \u0627\u0644\u062C\u0648\u0644\u0629 \u0627\u0644\u0644\u064A \u0642\u0628\u0644\u0647\u0627","Finish the round before"],firstTo:["\u0627\u0644\u0623\u0648\u0644 \u0644\u0647\u062F\u0641\u064A\u0646 \u26BD","First to 2 \u26BD"],how:["\u0627\u0633\u062D\u0628 \u0628\u0625\u0635\u0628\u0639\u0643 \u0644\u0644\u062D\u0631\u0643\u0629\u060C \u0648\u0627\u0636\u063A\u0637 \u0627\u0646\u062F\u0641\u0627\u0639 \u0644\u062F\u0641\u0639 \u0627\u0644\u0632\u064A\u0631 \u0648\u0625\u0628\u0639\u0627\u062F \u0627\u0644\u062E\u0635\u0648\u0645","Drag to move, press DASH to shove the water jar and bump rivals"],how2:["\u0627\u062F\u0641\u0639 \u0627\u0644\u0632\u064A\u0631 \u0627\u0644\u0639\u0645\u0644\u0627\u0642 \u062F\u0627\u062E\u0644 \u0628\u0648\u0627\u0628\u0629 \u0627\u0644\u062E\u0635\u0645! \u0627\u0644\u0623\u0628\u0648\u0627\u0628 \u0627\u0644\u0645\u062E\u0641\u064A\u0629 \u0648\u0627\u0644\u0635\u062E\u0648\u0631 \u0648\u0627\u0644\u0637\u064A\u0646 \u0628\u062A\u062A\u0646\u0628\u0651\u0647 \u0642\u0628\u0644 \u0645\u0627 \u062A\u0634\u062A\u063A\u0644.","Push the giant water jar through the rival gate! Trapdoors, boulders and mud always warn you first."],colors:["\u0623\u0644\u0648\u0627\u0646 \u0627\u0644\u062F\u0631\u0639","Armour"],helmets:["\u0627\u0644\u062E\u0648\u0630\u0627\u062A","Helmets"],equipped:["\u0644\u0627\u0628\u0633\u0647","On"],notEnough:["\u0627\u0644\u0639\u0645\u0644\u0627\u062A \u0645\u0634 \u0643\u0641\u0627\u064A\u0629","Not enough coins"],tapSound:["\u{1F50A} \u062F\u0648\u0633 \u0647\u0646\u0627 \u0639\u0634\u0627\u0646 \u0627\u0644\u0635\u0648\u062A","\u{1F50A} Tap here for sound"],final:["\u0627\u0644\u0646\u0647\u0627\u0626\u064A","FINAL"],match:["\u0645\u0628\u0627\u0631\u0627\u0629","MATCH"],first:["\u0627\u0644\u0623\u0648\u0644 \u0644\u0647\u062F\u0641\u064A\u0646","FIRST TO 2"],ready:["\u0627\u0633\u062A\u0639\u062F\u061F","READY?"],tip:["\u0627\u062F\u0641\u0639 \u0627\u0644\u0632\u064A\u0631 \u062F\u0627\u062E\u0644 \u0628\u0648\u0627\u0628\u062A\u0647\u0645!","SHOVE IT THROUGH THEIR GATE!"],yourTeam:["\u0641\u0631\u064A\u0642\u0643","You"],rivals:["\u0627\u0644\u062E\u0635\u0648\u0645","Rivals"],win_m:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0648\u0631!","Well done!"],win_f:["\u0634\u0637\u0648\u0648\u0648\u0648\u0648\u0631\u0629!","Well done!"]},ut=Ll(im),ql={day:{sky:9097471,fog:13495039,sand:[15323290,14664840],hemi:1.5,sun:1.3,sunC:16774360,torch:!1},dusk:{sky:16752752,fog:16763040,sand:[14858362,14067818],hemi:1.25,sun:1.1,sunC:16760960,torch:!0},night:{sky:1845336,fog:2766960,sand:[12098164,11308648],hemi:.95,sun:.55,sunC:10137855,torch:!0},royal:{sky:8046847,fog:13166847,sand:[15784080,15125632],hemi:1.6,sun:1.35,sunC:16773312,torch:!1}},it={sphere:new lr(.5,16,12),cyl:new es(.5,.5,1,16),box:new ii(1,1,1),cone:new rr(.5,1,12),torus:new hr(.5,.08,8,24),star:new cr(.5,0)},Uo=new Map,zt=(s,t=0,e)=>{let n=`${s}|${t}|${e?JSON.stringify(e):""}`;return Uo.has(n)||Uo.set(n,new ze({color:s,emissive:t,...e||{}})),Uo.get(n)};function pe(s,t,e=0,n=0,i=0,r=1,a=1,o=1){let c=new Yt(s,t);return c.position.set(e,n,i),c.scale.set(r,a,o),c}function mt(s=0,t=0,e=0,n=0,i=0,r=0,a=1,o=1,c=1){let l=new ee;return l.compose(new D(s,t,e),new en().setFromEuler(new Ke(n,i,r)),new D(a,o,c)),l}function we(s){let t=s.map(({geo:u,matrix:d})=>{let p=u.clone();return d&&p.applyMatrix4(d),p}),e=0,n=0;for(let u of t)e+=u.attributes.position.count,n+=u.index?u.index.count:u.attributes.position.count;let i=new Float32Array(e*3),r=new Float32Array(e*3),a=new Float32Array(e*2),o=new(e>65535?Uint32Array:Uint16Array)(n),c=0,l=0;for(let u of t){let d=u.attributes.position,p=u.attributes.normal,m=u.attributes.uv;if(i.set(d.array,c*3),p&&r.set(p.array,c*3),m&&a.set(m.array,c*2),u.index){let A=u.index.array;for(let g=0;g<A.length;g++)o[l+g]=A[g]+c;l+=A.length}else{for(let A=0;A<d.count;A++)o[l+A]=c+A;l+=d.count}c+=d.count}let h=new _e;return h.setAttribute("position",new Ae(i,3)),h.setAttribute("normal",new Ae(r,3)),h.setAttribute("uv",new Ae(a,2)),h.setIndex(new Ae(o,1)),h}function sm(){let s=new Map;return{add(t,e,n){let i=s.get(t);i||(i=[],s.set(t,i)),i.push({geo:e,matrix:n})},flush(t){for(let[e,n]of s)t.add(new Yt(we(n),e));s.clear()}}}var _r=(s,t,e)=>s+(t-s)*e,Do=(s,t,e)=>s<t?t:s>e?e:s;function rs(s,t,e,n){let i=document.createElement("canvas");i.width=s,i.height=t,e(i.getContext("2d"),s,t);let r=new ir(i);return r.colorSpace=Re,r.anisotropy=4,n&&(r.wrapS=r.wrapT=ji,r.repeat.set(n[0],n[1])),r}function rm(){return rs(256,256,(s,t,e)=>{let n=["#b87a3c","#a86c34","#c48646","#9c6230"];for(let r=0;r<12;r++){s.fillStyle=n[r%4],s.fillRect(r*t/12,0,t/12+1,e),s.fillStyle="rgba(60,30,10,.85)",s.fillRect(r*t/12,0,3,e),s.strokeStyle="rgba(70,35,10,.25)";for(let a=0;a<6;a++){s.beginPath();let o=r*t/12+6+a*3;s.moveTo(o,0),s.lineTo(o+2,e),s.stroke()}}})}function am(s,t){let e=n=>`#${n.toString(16).padStart(6,"0")}`;return rs(256,256,(n,i,r)=>{n.fillStyle=e(s),n.fillRect(0,0,i,r/2),n.fillStyle=e(t),n.fillRect(0,r/2,i,r/2);let a=7,o=()=>(a=a*16807%2147483647,a/2147483647);for(let c=0;c<700;c++)n.fillStyle=`rgba(${o()>.5?"255,245,210":"120,90,50"},${.08+o()*.12})`,n.fillRect(o()*i,o()*r,1+o()*3,1+o()*2)},[1,1])}function om(){return rs(32,32,s=>{let t=s.createRadialGradient(16,16,1,16,16,15);t.addColorStop(0,"#fff"),t.addColorStop(1,"rgba(255,255,255,0)"),s.fillStyle=t,s.fillRect(0,0,32,32)})}function cm(s){return rs(128,64,(t,e,n)=>{t.clearRect(0,0,e,n),t.fillStyle=s;for(let i=0;i<2;i++){let r=i*64;t.beginPath(),t.moveTo(r+8,8),t.lineTo(r+36,n/2),t.lineTo(r+8,n-8),t.lineTo(r+24,n-8),t.lineTo(r+52,n/2),t.lineTo(r+24,8),t.fill()}},[8,1])}function lm(){return rs(128,128,(s,t,e)=>{s.clearRect(0,0,t,e),s.strokeStyle="rgba(255,255,255,.8)",s.lineWidth=3;for(let n=0;n<=8;n++)s.beginPath(),s.moveTo(n*t/8,0),s.lineTo(n*t/8,e),s.stroke(),s.beginPath(),s.moveTo(0,n*e/8),s.lineTo(t,n*e/8),s.stroke()},[3,1])}function hm(){let s=new Qt,t=new Qt,e=new Qt;s.add(t),t.add(e);let n=rm(),i=new Qt;i.rotation.z=Math.PI/2,e.add(i);let r=[],a=.95*he/1.15;for(let l=0;l<=10;l++){let h=-a+2*a*l/10,u=h/a;r.push(new Vt(he*(1-.16*u*u),h))}let o=new ze({map:n});i.add(new Yt(new sr(r,28),o));let c=new ze({color:10906162});return i.add(new Yt(we([-1,1].map(l=>({geo:new si(he*.84,24),matrix:mt(0,l*a,0,l*-Math.PI/2,0,0)}))),c)),i.add(new Yt(we([-1,1].map(l=>({geo:it.torus,matrix:mt(0,l*(a-.02),0,Math.PI/2,0,0,he*1.72,he*1.72,1.4)}))),zt(5593700))),i.add(new Yt(we([-.5,.5].map(l=>{let h=he*(1-.16*(l/a)**2)*2.02;return{geo:it.torus,matrix:mt(0,l,0,Math.PI/2,0,0,h,h,1.8)}})),zt(4869720))),i.add(new Yt(we([{geo:it.star,matrix:mt(he*.98,0,0,0,0,.7,.5,.5,.2)},{geo:it.star,matrix:mt(-he*.98,0,0,0,0,0,.5,.5,.2)}]),zt(16765498,8939008))),s.userData={yaw:t,roll:e,y:he},s}function um(s,t,e){let n=zt(16764730,6702080),i=zt(16184040);if(t==="plume"){let r=pe(it.sphere,zt(e,2236962),0,.5,-.18,.2,.55,.5);r.rotation.x=-.5,s.add(r)}else if(t==="crest")s.add(new Yt(we(Array.from({length:5},(r,a)=>({geo:it.box,matrix:mt(0,.44+Math.sin(a/4*Math.PI)*.1,-.3+a*.15,0,0,0,.1,.22+Math.sin(a/4*Math.PI)*.15,.14)}))),zt(e,2236962)));else if(t==="horns")s.add(new Yt(we([-1,1].map(r=>({geo:it.cone,matrix:mt(r*.5,.4,0,0,0,-r*.7,.2,.6,.2)}))),i));else if(t==="jester"){for(let r of[-1,1]){let a=pe(it.cone,zt(r>0?15219338:6961896),r*.34,.5,0,.3,.75,.3);a.rotation.z=-r*.9,s.add(a)}s.add(new Yt(we([-1,1].map(r=>({geo:it.sphere,matrix:mt(r*.72,.62,0,0,0,0,.14,.14,.14)}))),n))}else t==="crown"&&(s.add(new Yt(we([{geo:it.cyl,matrix:mt(0,.47,0,0,0,0,.62,.16,.62)},...Array.from({length:5},(r,a)=>{let o=a/5*Math.PI*2;return{geo:it.cone,matrix:mt(Math.cos(o)*.28,.65,Math.sin(o)*.28,0,0,0,.14,.28,.14)}})]),n)),s.add(pe(it.sphere,zt(15219258,4456448),0,.5,.31,.1,.1,.1)))}function Nl(s,t,e){let n=new Qt,i=new Qt;i.scale.setScalar(1.25),n.add(i);let r=zt(s,0),a=zt(12897496,1711656),o=zt(2764346);i.add(pe(it.sphere,r,0,1,0,.95,1.05,.75)),i.add(pe(it.cyl,zt(6964256),0,.82,0,.98,.13,.8)),i.add(pe(it.box,zt(16764730,6702080),0,.82,.4,.2,.18,.06));let c=new Qt,l=new Qt;for(let[f,v]of[[c,-.26],[l,.26]])f.position.set(v,.55,0),f.add(pe(it.cyl,a,0,-.2,0,.3,.45,.3),pe(it.box,o,0,-.45,.1,.34,.18,.5)),i.add(f);let h=new Qt,u=new Qt;for(let[f,v]of[[h,-.58],[u,.58]])f.position.set(v,1.35,0),f.add(new Yt(we([{geo:it.cyl,matrix:mt(0,-.3,0,0,0,0,.26,.6,.26)},{geo:it.sphere,matrix:mt(0,-.62,0,0,0,0,.3,.3,.3)}]),a)),i.add(f);let d=new Qt;d.position.set(-.24,-.32,.12),d.add(pe(it.cyl,r,0,0,0,.62,.08,.62)),d.children[0].rotation.z=Math.PI/2,d.add(new Yt(we([{geo:it.torus,matrix:mt(0,0,0,0,Math.PI/2,0,.94,.94,1.4)},{geo:it.cyl,matrix:mt(-.05,0,0,0,0,Math.PI/2,.22,.04,.22)}]),zt(16777215))),h.add(d);let p=new Qt;p.position.set(0,1.95,0),i.add(p),p.add(pe(it.sphere,a,0,0,0,.82,.78,.8)),p.add(new Yt(we([{geo:it.box,matrix:mt(0,.02,.36,0,0,0,.5,.12,.1)},{geo:it.box,matrix:mt(0,-.1,.38,0,0,0,.06,.22,.08)}]),zt(1316895))),um(p,t,s);let m=pe(new si(.85,18),new Ee({color:0,transparent:!0,opacity:.28,depthWrite:!1}),0,.03,0);m.rotation.x=-Math.PI/2,n.add(m);let A=new Qt;A.position.y=2.75,A.add(new Yt(we([0,1,2].map(f=>{let v=f*2.1;return{geo:it.star,matrix:mt(Math.cos(v)*.7,0,Math.sin(v)*.7,0,0,0,.36,.36,.16)}})),zt(16769098,11175936))),A.visible=!1,n.add(A);let g=null;if(e){g=new Qt;let f=pe(new Ui(1,1.25,28),new Ee({color:16769098,transparent:!0,opacity:.9,side:Ye,depthWrite:!1}),0,.05,0);f.rotation.x=-Math.PI/2,g.add(f);let v=pe(it.cone,zt(16769098,11175936),0,3.5,0,.7,.8,.7);v.rotation.x=Math.PI,g.add(v),g.userData.arrow=v,n.add(g)}return n.userData={inner:i,legL:c,legR:l,armL:h,armR:u,head:p,stars:A,shadow:m,marker:g,phase:Math.random()*6,sink:0},n}var qo=class{constructor(t,e,n){this.el=t,this.post=n||(()=>{}),ut.setLang(e.lang),ut.setGirl(e.gender==="girl"),this.age=Number(e.age)||5,this.save=Ml(e.save),this.base=e.base||"./",this.sound=new zi,this.sound.muted=!!this.save.muted,this.voice=new yr({base:this.base,lang:ut.getLang(),girl:e.gender==="girl",clips:nm}),this.voice.setMuted(this.sound.muted),this._voiceArm=()=>this.voice.unlock(),document.addEventListener("pointerdown",this._voiceArm,!0),document.getElementById("bk-style")||document.head.append(j("style",{id:"bk-style"},Ul("bk","#8a5a2a","#4a2a10","#ffd23a")+dm)),this.root=j("div",{class:"bk-root",dir:ut.getLang()==="en"?"ltr":"rtl"}),t.append(this.root),this.layer=j("div",{class:"bk-layer"}),this.mode="menu",this.clock=0,this.paused=!1,this.keys=new Set,this.shakeT=0,this.cheer=0,this.puffs=[],this._three(),this.root.append(this.layer),this._resize(),this.ro=new ResizeObserver(()=>this._resize()),this.ro.observe(t),this._bind(),this.last=performance.now(),this._fonts().then(()=>{this.showMenu(),this.renderer.setAnimationLoop(()=>this._frame())})}async _fonts(){try{let t=new FontFace("Tajawal",`url(${this.base}../../fonts/Tajawal-ExtraBold.ttf)`,{weight:"900"});await Promise.race([t.load().then(e=>document.fonts.add(e)),new Promise(e=>setTimeout(e,900))])}catch{}}_three(){this.renderer=new Qs({antialias:!0}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,1.5)),this.renderer.outputColorSpace=Re,this.root.prepend(this.renderer.domElement),this.scene=new tr,this.camera=new Pe(48,1,.5,400),this.hemi=new fr(16777215,10127992,1.5),this.scene.add(this.hemi),this.sun=new pr(16774360,1.3),this.sun.position.set(-14,30,18),this.scene.add(this.sun),this.arena=new Qt,this.scene.add(this.arena),this.dyn=new Qt,this.scene.add(this.dyn),this.dotTex=om(),this._buildArena(),this._buildParticles(),this.camPos=new D(0,30,30),this.camT=new D(0,0,0),this._look("day"),this.preview=null}_look(t){let e=ql[t]||ql.day;this.lookId=t,this.scene.background=new Nt(e.sky),this.scene.fog=new $s(e.fog,70,190),this.hemi.intensity=e.hemi,this.sun.intensity=e.sun,this.sun.color.set(e.sunC);let n=am(e.sand[0],e.sand[1]);n.repeat.set(1,1),this.pitchMat.map=n,this.pitchMat.needsUpdate=!0;for(let i of this.torches)i.visible=e.torch;this.torchPoles&&(this.torchPoles.visible=e.torch),this.groundMat.color.set(t==="night"?3489834:6989898)}_buildArena(){let t=this.arena,{hw:e,hl:n,gate:i,pocket:r}=Kt,a=sm();this.groundMat=new ze({color:6989898});let o=pe(new hn(300,300),this.groundMat);o.rotation.x=-Math.PI/2,o.position.y=-.05,t.add(o),this.pitchMat=new ze({color:16777215});let c=pe(new hn(e*2+.6,n*2+.6),this.pitchMat);c.rotation.x=-Math.PI/2,t.add(c);let l=new Ee({color:16774876,transparent:!0,opacity:.55}),h=new Ee({color:16777215,transparent:!0,opacity:.07,depthWrite:!1});for(let C=-4;C<4;C+=2)a.add(h,it.box,mt(0,.012,(C+.5)*6.5,0,0,0,e*2,.01,6.5));a.add(l,it.box,mt(0,.02,0,0,0,0,e*2,.01,.22)),a.add(l,new Ui(4.6,4.85,40),mt(0,.02,0,-Math.PI/2,0,0));for(let C of[-1,1]){a.add(l,it.box,mt(0,.02,C*(n-6),0,0,0,i*2+6,.01,.2));for(let x of[-1,1])a.add(l,it.box,mt(x*(i+3),.02,C*(n-3),0,0,0,.2,.01,6))}let u=zt(9067054),d=zt(5913114),p=(C,x,w,S)=>{let E=Math.hypot(w-C,S-x),T=Math.max(1,Math.round(E/3)),M=Math.atan2(w-C,S-x),_=new ee().makeRotationY(M).setPosition(C,0,x);for(let R=0;R<=T;R++){let k=R/T*E;a.add(d,it.cyl,_.clone().multiply(mt(0,.8,k,0,0,0,.34,1.7,.34))),a.add(u,it.sphere,_.clone().multiply(mt(0,1.7,k,0,0,0,.42,.42,.42)))}a.add(u,it.box,_.clone().multiply(mt(0,1.3,E/2,0,0,0,.16,.22,E))),a.add(u,it.box,_.clone().multiply(mt(0,.7,E/2,0,0,0,.16,.22,E)))};p(-e-.4,-n-.4,-e-.4,n+.4),p(e+.4,-n-.4,e+.4,n+.4);for(let C of[-1,1])p(-e-.4,C*(n+.4),-i,C*(n+.4)),p(i,C*(n+.4),e+.4,C*(n+.4));let m=lm(),A=new Ee({map:m,transparent:!0,side:Ye,depthWrite:!1}),g=new Ee({color:1182730});for(let C of[-1,1]){let x=C>0?2779880:vr,w=C*n,S=zt(11696722),E=zt(9067066);for(let T of[-i,i])a.add(S,it.box,mt(T,2.6,w,0,0,0,1.5,5.2,1.5)),a.add(E,it.box,mt(T,5.35,w,0,0,0,1.9,.35,1.9));a.add(S,it.box,mt(0,5.4,w,0,0,0,i*2+1.5,1.3,1.5));for(let T=-3;T<=3;T++)a.add(E,it.box,mt(T*(i*2/6),6.2,w,0,0,0,1.1,.5,1.7));a.add(zt(x,1118481),it.box,mt(0,4.55,w+C*.9,0,0,0,i*2-.4,.7,.12)),a.add(S,it.box,mt(0,4,w+C*(r+.9),0,0,0,e*2+8,8,1.6)),a.add(g,it.box,mt(0,2.2,w+C*(r+.05),0,0,0,i*2-.5,4.4,.1));for(let T of[-e-3,e+3])a.add(E,it.cyl,mt(T,5,w+C*(r+.9),0,0,0,3.2,10,3.2));a.add(A,new hn(i*2,3.4),mt(0,1.7,w+C*r,0,0,0));for(let T of[-i,i])a.add(A,new hn(r,3.4),mt(T,1.7,w+C*r/2,0,Math.PI/2,0));a.add(new ze({color:x,transparent:!0,opacity:.4}),it.box,mt(0,.02,w+C*r/2,0,0,0,i*2,.02,r))}this._buildStands(a),this._buildCastle(a),a.flush(t),this.torches=[];let f=new Ee({color:16754746}),v=[];for(let C of[-e-3,e+3])for(let x of[-n+4,0,n-4]){let w=new Qt;w.position.set(C,0,x);let S=pe(it.cone,f,0,3.5,0,.55,1.1,.55);w.add(S),w.userData.fl=S,w.visible=!1,t.add(w),this.torches.push(w),v.push({geo:it.cyl,matrix:mt(C,1.6,x,0,0,0,.22,3.2,.22)})}this.torchPoles=new Yt(we(v),zt(4861976)),this.torchPoles.visible=!1,t.add(this.torchPoles)}_buildStands(t){let e=this.arena,{hw:n,hl:i}=Kt,r=zt(8015400),a=[],o=(m,A,g,f,v,C)=>a.push({x:m,z:A,rowsAlong:g,rows:f,along:v,face:C});o(-n-3.5,0,"z",4,i*2,1),o(n+3.5,0,"z",4,i*2,-1);let c=[],l=[15223370,4885224,15777840,4900976,15231672,15921906,10115816,16747050];for(let m of a)for(let A=0;A<m.rows;A++){let g=1.4+A*1.7,f=.9+A*1.1,v=m.rowsAlong==="z",C=m.along;t.add(r,it.box,mt(m.x+(m.x<0?-1:1)*(g-1.4),f/2,0,0,0,0,1.7,f,C+3));let x=Math.floor(C/1.6);for(let w=0;w<x;w++){let S=-C/2+(w+A%2*.5)*(C/x),E=v?m.x+(m.x<0?-1:1)*(g-1.4):S,T=v?S:m.z+(m.z<0?-1:1)*(g-1.4);c.push({x:E,y:f+.95,z:T,c:l[(w*5+A*3+(E>0?1:0))%l.length],ph:w*1.7+A})}}let h=it.cone,u=it.sphere;this.crowd=c,this.crowdBody=new On(h,new ze({color:16777215}),c.length),this.crowdHead=new On(u,new ze({color:1578e4}),c.length);let d=new Nt;c.forEach((m,A)=>{d.set(m.c),this.crowdBody.setColorAt(A,d)}),e.add(this.crowdBody,this.crowdHead),this._crowdTick=0,this._updateCrowd(0,0);let p=[2779880,14170682,15777840];for(let m of[-n-1,n+1])for(let A=-2;A<=2;A++){let g=A*10;t.add(zt(4861976),it.cyl,mt(m,3.2,g,0,0,0,.18,6.4,.18)),t.add(zt(p[(A+2)%3]),it.box,mt(m+(m<0?.7:-.7),5.4,g,0,0,0,1.3,1.9,.08))}}_updateCrowd(t,e){let n=new ee,i=new D,r=new en,a=new D,o=new D;this.crowd.forEach((c,l)=>{let h=Math.max(0,Math.sin(t*(e>0?9:2.2)+c.ph))*(e>0?.55:.08);i.set(c.x,c.y-.45+h,c.z),a.set(.7,1,.7),n.compose(i,r,a),this.crowdBody.setMatrixAt(l,n),i.set(c.x,c.y+.28+h,c.z),o.set(.5,.5,.5),n.compose(i,r,o),this.crowdHead.setMatrixAt(l,n)}),this.crowdBody.instanceMatrix.needsUpdate=!0,this.crowdHead.instanceMatrix.needsUpdate=!0,this.crowdBody.instanceColor&&(this.crowdBody.instanceColor.needsUpdate=!0)}_buildCastle(t){let e=zt(12103840),n=zt(10130050),i=zt(13126202);for(let r of[-1,1]){let a=r*62;t.add(e,it.box,mt(0,6,a,0,0,0,70,12,4));for(let o=-17;o<=17;o++)t.add(n,it.box,mt(o*2,12.7,a,0,0,0,1.2,1.4,4.2));for(let o of[-34,-14,14,34])t.add(e,it.cyl,mt(o,10,a,0,0,0,6,20,6)),t.add(i,it.cone,mt(o,22.5,a,0,0,0,7.4,6,7.4)),t.add(zt(4861976),it.cyl,mt(o,28,a,0,0,0,.14,4,.14)),t.add(zt(o<0?2779880:14170682),it.box,mt(o+1.1,28.6,a,0,0,0,2,1.1,.06));t.add(zt(3811866),it.box,mt(0,3.5,a+r*-2.05,0,0,0,7,7,.3)),t.add(zt(3811866),it.cyl,mt(0,7,a+r*-2.05,0,0,0,7,.3,.3)),t.add(e,it.cyl,mt(0,14,a,0,0,0,9,28,9)),t.add(i,it.cone,mt(0,31,a,0,0,0,11,8,11))}for(let r=0;r<14;r++){let a=r/14*Math.PI*2;t.add(zt(4885066),it.sphere,mt(Math.cos(a)*110,0,Math.sin(a)*110,0,0,0,60,22,60))}}_buildParticles(){this.pN=220;let e=new Float32Array(220*3),n=new Float32Array(220*3);this.pGeo=new _e,this.pGeo.setAttribute("position",new Ae(e,3)),this.pGeo.setAttribute("color",new Ae(n,3)),this.pMat=new ts({size:.9,map:this.dotTex,vertexColors:!0,transparent:!0,depthWrite:!1,sizeAttenuation:!0}),this.points=new nr(this.pGeo,this.pMat),this.points.frustumCulled=!1,this.scene.add(this.points),this.parts=Array.from({length:220},()=>({life:0,x:0,y:-50,z:0,vx:0,vy:0,vz:0,r:1,g:1,b:1,grav:0})),this.pI=0}puff(t,e,n,i,r,a=3,o=-2,c=1.5){let l=new Nt(r);for(let h=0;h<i;h++){let u=this.parts[this.pI];this.pI=(this.pI+1)%this.pN;let d=Math.random()*Math.PI*2,p=(.3+Math.random())*a;Object.assign(u,{life:.5+Math.random()*.7,x:t,y:e,z:n,vx:Math.cos(d)*p,vz:Math.sin(d)*p,vy:Math.random()*c*2,r:l.r,g:l.g,b:l.b,grav:o})}}_tickParticles(t){let e=this.pGeo.attributes.position.array,n=this.pGeo.attributes.color.array;this.parts.forEach((i,r)=>{i.life>0&&(i.life-=t,i.vy+=i.grav*t,i.x+=i.vx*t,i.y+=i.vy*t,i.z+=i.vz*t,i.y<.05&&i.grav&&(i.y=.05,i.vy*=-.3,i.vx*=.8,i.vz*=.8));let a=i.life>0?Math.min(1,i.life*2):0;e[r*3]=i.x,e[r*3+1]=i.life>0?i.y:-50,e[r*3+2]=i.z,n[r*3]=i.r*a,n[r*3+1]=i.g*a,n[r*3+2]=i.b*a}),this.pGeo.attributes.position.needsUpdate=!0,this.pGeo.attributes.color.needsUpdate=!0}_clearDyn(){for(let t of[...this.dyn.children])this.dyn.remove(t);this.kMesh=[],this.barrelMesh=null,this.doorMesh=[],this.mudMesh=[],this.bouldMesh=new Map,this.lastEvt=null}_setupEntities(){this._clearDyn();let t=this.m,e=(Bn.find(r=>r.id===this.save.color)||Bn[0]).hex;this.playerColor=e;for(let r of t.knights){let a=Nl(r.team===0?e:vr,r.human?this.save.helmet:r.team===0?"bucket":r.slot===0?"horns":r.slot===1?"crest":"bucket",r.human&&this.real);a.userData.inner.scale.setScalar(1.1),this.dyn.add(a),this.kMesh.push(a)}this.barrelMesh=hm(),this.dyn.add(this.barrelMesh);let n=pe(new si(1.5,20),new Ee({color:0,transparent:!0,opacity:.3,depthWrite:!1}),0,.03,0);n.rotation.x=-Math.PI/2,this.dyn.add(n),this.barrelShadow=n;let i=zt(6964258);for(let r of t.doors){let a=new Qt;a.position.set(r.x,0,r.z);let o=r.half;a.add(pe(it.box,zt(1314828),0,.03,0,o*2,.04,o*2)),a.add(new Yt(we([{geo:it.box,matrix:mt(0,.06,-o-.12,0,0,0,o*2+.5,.14,.26)},{geo:it.box,matrix:mt(0,.06,o+.12,0,0,0,o*2+.5,.14,.26)},{geo:it.box,matrix:mt(-o-.12,.06,0,0,0,0,.26,.14,o*2)},{geo:it.box,matrix:mt(o+.12,.06,0,0,0,0,.26,.14,o*2)}]),zt(4861976)));let c=[];for(let h of[-1,1]){let u=new Qt;u.position.set(h*o,.1,0);let d=new Qt;d.position.x=-h*o/2,u.add(d),d.add(new Yt(we([{geo:it.box,matrix:mt(0,0,0,0,0,0,o,.12,o*2)},...[0,1,2,3].map(p=>({geo:it.box,matrix:mt(0,.07,(p-1.5)*o*.5,0,0,0,o-.1,.02,.06)})),{geo:it.cyl,matrix:mt(0,.09,0,0,0,0,.14,.04,.14)}]),i)),a.add(u),c.push(u)}let l=pe(it.box,new Ee({color:16726570,transparent:!0,opacity:0}),0,.2,0,o*2+.7,.05,o*2+.7);l.visible=!1,a.add(l),this.dyn.add(a),this.doorMesh.push({g:a,panels:c,tape:l,d:r})}if(t.muds.length){let r=new On(new si(3.2,28),new ze({color:5913120}),t.muds.length),a=new On(new Ui(3.2-.4,3.2,28),new ze({color:4073490}),t.muds.length),o=new On(it.sphere,zt(8016432),t.muds.length*7),c=new ye;t.muds.forEach((l,h)=>{c.position.set(l.x,.03,l.z),c.rotation.set(-Math.PI/2,0,0),c.scale.set(1,1,1),c.updateMatrix(),r.setMatrixAt(h,c.matrix),c.position.set(l.x,.035,l.z),c.updateMatrix(),a.setMatrixAt(h,c.matrix);for(let u=0;u<7;u++){let d=u*2.4,p=u%3/3+.4;c.position.set(l.x+Math.cos(d)*l.r*.6*p,.05,l.z+Math.sin(d)*l.r*.6*p),c.rotation.set(0,0,0),c.scale.set(.7,.18,.7),c.updateMatrix(),o.setMatrixAt(h*7+u,c.matrix)}}),r.instanceMatrix.needsUpdate=!0,a.instanceMatrix.needsUpdate=!0,o.instanceMatrix.needsUpdate=!0,this.dyn.add(r,a,o),this.mudMesh=[r,a,o]}this.chev=cm("#ffffff")}_boulderMesh(t){let e=this.bouldMesh.get(t.id);if(!e){let n=new Qt,i=new Yt(new or(1.1,1),new ze({color:9077880,flatShading:!0}));n.add(i);let r=pe(it.box,new Ee({map:null,color:16726570,transparent:!0,opacity:.3,depthWrite:!1}),0,.05,0,Kt.hw*2+2,.02,2.6),a=this.chev.clone();a.needsUpdate=!0,a.repeat.set(10,1);let o=pe(new hn(Kt.hw*2+2,2.2),new Ee({map:a,transparent:!0,opacity:.8,color:16769098,depthWrite:!1}),0,.08,0);o.rotation.x=-Math.PI/2,t.dir<0&&(o.rotation.z=Math.PI);let c=new Qt;c.add(r,o,n),this.dyn.add(c),e={wrap:c,rock:n,lane:r,arrows:o,ch:a},this.bouldMesh.set(t.id,e)}return e}_resize(){let t=this.el.getBoundingClientRect();this.cw=t.width||window.innerWidth,this.ch=t.height||window.innerHeight,this.u=Math.min(this.cw,this.ch)/100,this.root.style.setProperty("--u",`${this.u}px`),this.renderer.setSize(this.cw,this.ch,!1),this.camera.aspect=this.cw/this.ch,this.camera.fov=this.cw<this.ch?50:42,this.camera.updateProjectionMatrix()}_bind(){let t=()=>this.sound.unlock();for(let n of["pointerdown","pointerup","touchend","click","keydown"])this.root.addEventListener(n,t,{capture:!0,passive:!0});this.root.addEventListener("pointerdown",n=>{if(!(n.target.closest("button")||this.mode!=="play"||this.paused||this.stick)){if(this.stick={id:n.pointerId,ox:n.clientX,oy:n.clientY,x:0,z:0,fixed:!1},this.baseEl){let i=this.baseEl.getBoundingClientRect(),r=i.left+i.width/2,a=i.top+i.height/2;Math.hypot(n.clientX-r,n.clientY-a)<i.width*.75&&(this.stick.ox=r,this.stick.oy=a,this.stick.fixed=!0)}this._stickUi(!0,n)}}),this.root.addEventListener("pointermove",n=>{let i=this.stick;if(!i||i.id!==n.pointerId)return;let r=this.u*9,a=n.clientX-i.ox,o=n.clientY-i.oy,c=Math.hypot(a,o);c>r*1.6&&(i.ox+=a/c*(c-r*1.6),i.oy+=o/c*(c-r*1.6),a=n.clientX-i.ox,o=n.clientY-i.oy);let l=Math.min(1,Math.hypot(a,o)/r),h=Math.hypot(a,o)<this.u*1.2,u=Math.hypot(a,o)||1;i.x=h?0:a/u*l,i.z=h?0:o/u*l,this._stickUi(!0,n)});let e=n=>{this.stick&&this.stick.id===n.pointerId&&(this.stick=null,this._stickUi(!1))};this.root.addEventListener("pointerup",e),this.root.addEventListener("pointercancel",e),this._onKey=n=>{let i=n.key.toLowerCase();if(this.mode==="play"){if(["arrowleft","arrowright","arrowup","arrowdown"," ","w","a","s","d"].includes(i)&&n.preventDefault(),i===" "||i==="shift"){!this.paused&&this.m&&this.m.pressDash();return}if(i==="p"||i==="escape"){this.togglePause();return}this.keys.add(i)}},this._onKeyUp=n=>this.keys.delete(n.key.toLowerCase()),window.addEventListener("keydown",this._onKey),window.addEventListener("keyup",this._onKeyUp),this._onVis=()=>{document.hidden?(this.sound.suspend(),this.mode==="play"&&!this.paused&&this.togglePause()):this.sound.resume()},document.addEventListener("visibilitychange",this._onVis)}_stickUi(t,e){if(!this.stickEl)return;if(!t){this.stickEl.style.display="none",this.baseKnob&&(this.baseKnob.style.transform="");return}let n=this.root.getBoundingClientRect(),i=this.stick;if(i.fixed&&this.baseKnob){this.stickEl.style.display="none";let a=this.u*9;this.baseKnob.style.transform=`translate(${i.x*a}px,${i.z*a}px)`;return}this.stickEl.style.display="block",this.stickEl.style.left=`${i.ox-n.left}px`,this.stickEl.style.top=`${i.oy-n.top}px`;let r=this.u*9;this.knobEl.style.transform=`translate(${i.x*r}px,${i.z*r}px)`}_readInput(){let t=this.m,e=0,n=0,i=this.keys;if((i.has("arrowleft")||i.has("a"))&&(e-=1),(i.has("arrowright")||i.has("d"))&&(e+=1),(i.has("arrowup")||i.has("w"))&&(n-=1),(i.has("arrowdown")||i.has("s"))&&(n+=1),e||n){let r=Math.hypot(e,n);e/=r,n/=r}else this.stick&&(e=this.stick.x,n=this.stick.z);t.input.x=e,t.input.z=n}_clear(){this.layer.replaceChildren(),this.hudEls=null,this.stickEl=null}_soundPill(){let t=j("button",{class:"bk-soundpill",onclick:()=>this.sound.unlock()},ut.t("tapSound"));this.layer.append(t);let e=()=>{this.root.isConnected&&(t.style.display=!this.sound.ctx||this.sound.on||this.sound.muted?"none":"block",setTimeout(e,600))};e()}hint(t,e=2200){this.hintEl&&(this.hintEl.textContent=t,this.hintEl.classList.add("show"),clearTimeout(this._ht),this._ht=setTimeout(()=>this.hintEl&&this.hintEl.classList.remove("show"),e))}_persist(){this.post({type:"save",save:this.save})}_tap(t){return()=>{this.sound.play("tap"),t()}}_demo(){this.real=!1,this.m=new ss({round:Math.floor(Math.random()*un.length),diff:"normal",seed:(Date.now()&65535)+1,autoPlayer:!0,age:this.age}),this.m.knights.forEach(t=>{t.human=!1}),this._look(this.m.cfg.look),this._setupEntities()}showMenu(){this.mode="menu",this.paused=!1,this._clear(),this.sound.setMode("menu"),this.dyn.visible=!0,this.preview&&(this.preview.visible=!1),this._demo();let t=Math.min(this.save.unlocked-1,un.length-1);this.layer.append(j("div",{class:"bk-dim bk-clear"},j("div",{class:"bk-card"},j("div",{class:"bk-logo"},"\u{1F6E2}\uFE0F ",ut.t("title")," \u2694\uFE0F"),j("div",{class:"bk-coins"},`\u{1FA99} ${ut.num(this.save.coins)}`),j("div",{class:"bk-menu"},j("button",{class:"bk-btn",onclick:this._tap(()=>this.start(t))},"\u25B6 ",ut.t("play")),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showRounds())},"\u{1F3C6} ",ut.t("rounds")),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showShop())},"\u{1F6E1}\uFE0F ",ut.t("knights")),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showSettings())},"\u2699\uFE0F ",ut.t("settings")),j("button",{class:"bk-btn alt",onclick:()=>this.post({type:"exit"})},ut.t("quit")))))),this._soundPill()}showRounds(){this._clear();let t=ut.getLang()!=="en",e=un.map((n,i)=>{let r=i+1>this.save.unlocked,a=this.save.stars[i]||0;return j("button",{class:`bk-lv${r?" lock":""}${n.final?" fin":""}`,onclick:()=>{if(r){this.hint(ut.t("locked"));return}this.sound.play("tap"),this.start(i)}},j("i",{},r?"\u{1F512}":n.final?"\u{1F451}":ut.num(i+1)),j("span",{class:"bk-lvn"},t?n.ar:n.en),j("span",{},"\u2605".repeat(a)+"\u2606".repeat(3-a)))});this.layer.append(j("div",{class:"bk-dim"},j("div",{class:"bk-card"},j("div",{class:"bk-title"},"\u{1F3C6} ",ut.t("rounds")),j("div",{class:"bk-lvs"},e),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showMenu())},ut.t("back"))))),this.hintEl=j("div",{class:"bk-hint"}),this.layer.append(this.hintEl),this._soundPill()}showSettings(){this._clear();let t=j("button",{class:"bk-btn",onclick:()=>{this.save.muted=!this.save.muted,this.sound.setMuted(this.save.muted),this.voice.setMuted(this.save.muted),this._persist(),t.textContent=`${this.save.muted?"\u{1F507}":"\u{1F50A}"} ${ut.t("sound")}`,this.sound.play("tap")}},`${this.save.muted?"\u{1F507}":"\u{1F50A}"} ${ut.t("sound")}`),e=n=>j("button",{class:`bk-seg${this.save.diff===n?" on":""}`,onclick:()=>{this.save.diff=n,this._persist(),this.showSettings()}},ut.t(n));this.layer.append(j("div",{class:"bk-dim"},j("div",{class:"bk-card"},j("div",{class:"bk-title"},"\u2699\uFE0F ",ut.t("settings")),t,j("div",{class:"bk-small"},ut.t("diff")),j("div",{class:"bk-segs"},e("easy"),e("normal"),e("hard")),j("div",{class:"bk-small"},ut.t("how")),j("div",{class:"bk-small"},ut.t("how2")),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showMenu())},ut.t("back")))))}showShop(t="color"){this.mode="shop",this._clear(),this.dyn.visible=!1,this._ensurePreview();let e=ut.getLang()!=="en",n=j("div",{class:"bk-coins"},`\u{1FA99} ${ut.num(this.save.coins)}`),i=t==="color"?Bn:xr,r=t==="color"?this.save.owned.colors:this.save.owned.helmets,a=t==="color"?this.save.color:this.save.helmet,o=i.map(c=>{let l=r.includes(c.id),h=a===c.id,u=t==="color"?j("span",{class:"bk-sw",style:`background:#${c.hex.toString(16).padStart(6,"0")}`}):j("span",{class:"bk-sw hm"},{bucket:"\u{1FA96}",plume:"\u{1FAB6}",crest:"\u{1F3DB}\uFE0F",horns:"\u{1F402}",jester:"\u{1F921}",crown:"\u{1F451}"}[c.id]);return j("button",{class:`bk-item${h?" on":""}${l?"":" buy"}`,onclick:()=>{if(l)Vo(this.save,t,c.id),this.sound.play("tap");else{if(!Sl(this.save,t,c.id).ok){this.hint(ut.t("notEnough")),this.sound.play("warn");return}Vo(this.save,t,c.id),this.sound.play("coin")}this._persist(),this._previewRebuild(),this.showShop(t)}},u,j("span",{},e?c.ar:c.en),j("small",{},h?`\u2713 ${ut.t("equipped")}`:l?"":`\u{1FA99} ${ut.num(c.price)}`))});this.layer.append(j("div",{class:"bk-dim bk-bottom"},j("div",{class:"bk-card wide"},n,j("div",{class:"bk-segs"},j("button",{class:`bk-seg${t==="color"?" on":""}`,onclick:()=>this.showShop("color")},ut.t("colors")),j("button",{class:`bk-seg${t==="helmet"?" on":""}`,onclick:()=>this.showShop("helmet")},ut.t("helmets"))),j("div",{class:"bk-items"},o),j("button",{class:"bk-btn dark",onclick:this._tap(()=>this.showMenu())},ut.t("back"))))),this.hintEl=j("div",{class:"bk-hint",style:"top:calc(var(--u)*12)"}),this.layer.append(this.hintEl),this._soundPill()}_ensurePreview(){this.preview||(this.preview=new Qt,this.scene.add(this.preview)),this._previewRebuild(),this.preview.visible=!0}_previewRebuild(){for(let i of[...this.preview.children])this.preview.remove(i);let t=(Bn.find(i=>i.id===this.save.color)||Bn[0]).hex,e=Nl(t,this.save.helmet,!1);e.scale.setScalar(1.1),this.preview.add(e),this.previewKnight=e;let n=pe(it.cyl,zt(9067054),0,-.1,0,5,.3,5);this.preview.add(n)}start(t){this.round=t,this.real=!0,this.m=new ss({round:t,diff:this.save.diff,seed:(Date.now()&65535)+1,age:this.age}),this._look(this.m.cfg.look),this.dyn.visible=!0,this.preview&&(this.preview.visible=!1),this._setupEntities(),this.mode="play",this.paused=!1,this.over=!1,this.overT=0,this.stick=null,this.keys.clear(),this.cheer=0,this.lastScore=[0,0],this._clear(),this.sound.setMode("play"),this._hud(),this.camSnap=!0;let e=ut.getLang()!=="en",n=this.m.cfg;this.introT=1.9,this.introEl=j("div",{class:"bk-intro"},j("div",{class:"bk-plaque"},j("div",{class:"bk-ribbon"},`${ut.t("match")} ${ut.num(t+1)}`),j("div",{class:"bk-mname"},e?n.ar:n.en),j("div",{class:"bk-first"},ut.t("first")))),this.layer.append(this.introEl)}_hud(){let t=j("button",{class:"bk-round","aria-label":ut.t("paused"),onclick:()=>this.togglePause()},"\u23F8");this.scoreA=j("b",{},"0"),this.scoreB=j("b",{},"0"),this.timeEl=j("span",{class:"bk-time"},ut.t("firstTo"));let e=(i,r)=>j("i",{class:`bk-shield ${r==="\u2600"?"sun":"castle"}`,style:`--c:#${i.toString(16).padStart(6,"0")}`}),n=j("div",{class:"bk-board"},j("div",{class:"bk-score"},e(this.playerColor,"\u{1F3F0}"),this.scoreA,j("em",{},"-"),this.scoreB,e(vr,"\u2600")),this.timeEl);this.matchBadge=j("div",{class:"bk-mbadge"},j("small",{},ut.t("match")),j("b",{},ut.num(this.round+1))),this.baseKnob=j("div",{class:"bk-bknob"}),this.baseEl=j("div",{class:"bk-base"},this.baseKnob),this.dashFill=j("div",{class:"bk-dashfill"}),this.dashBtn=j("button",{class:"bk-dash","aria-label":ut.t("dash"),onpointerdown:i=>{i.preventDefault(),this.m&&!this.paused&&this.m.pressDash()}},this.dashFill,j("span",{},"\u{1F6E1}\uFE0F"),j("small",{},ut.t("dash"))),this.knobEl=j("div",{class:"bk-knob"}),this.stickEl=j("div",{class:"bk-stick"},this.knobEl),this.bannerEl=j("div",{class:"bk-banner"}),this.hintEl=j("div",{class:"bk-hint",style:"top:calc(var(--u)*22)"}),this.layer.append(j("div",{class:"bk-top",style:"direction:ltr"},this.matchBadge,n,t),this.baseEl,this.stickEl,this.dashBtn,this.bannerEl,this.hintEl),this._soundPill()}_banner(t,e,n=1800,i="#ffd23a",r=!1){let a=this.bannerEl;a&&(a.replaceChildren(...[j("div",{class:r?"bk-goalrib":"bk-bigtxt",style:r?"":`color:${i}`},t),e?j("div",{class:"bk-subtxt"},e):null].filter(Boolean)),a.classList.remove("show"),a.offsetWidth,a.classList.add("show"),clearTimeout(this._bt),this._bt=setTimeout(()=>a.classList.remove("show"),n))}togglePause(){this.mode!=="play"||this.over||(this.paused=!this.paused,this.paused?(this.pauseEl=j("div",{class:"bk-dim"},j("div",{class:"bk-card"},j("div",{class:"bk-title"},ut.t("paused")),j("button",{class:"bk-btn",onclick:()=>this.togglePause()},"\u25B6 ",ut.t("resume")),j("button",{class:"bk-btn dark",onclick:()=>{this.sound.play("tap"),this.start(this.round)}},"\u{1F504} ",ut.t("restart")),j("button",{class:"bk-btn dark",onclick:()=>{this.sound.play("tap"),this.showMenu()}},"\u{1F3E0} ",ut.t("home")))),this.layer.append(this.pauseEl)):this.pauseEl&&(this.pauseEl.remove(),this.pauseEl=null))}_results(t){let e=ut.getLang()!=="en";this.over=!0;let n=this.save.stars[this.round]||0;bl(this.save,this.round,t),this._persist(),this.sound.play(t.win?"win":"lose"),t.draw||this.voice.say(t.win?"win":"lose"),this.sound.setMode(null);let i=j("div",{class:"bk-stars"},[1,2,3].map(a=>j("span",{class:a<=t.stars?"":"off",style:`animation-delay:${a*.25}s`},"\u2B50"))),r=this.round===un.length-1;if(this.layer.append(j("div",{class:"bk-dim"},j("div",{class:"bk-card res"},j("div",{class:"bk-logo",style:`color:${t.win?"#ffd23a":t.draw?"#bcd":"#ff8a6a"}`},t.win?ut.t("victory"):t.draw?ut.t("draw"):ut.t("lose")),j("div",{class:"bk-bigscore"},`${ut.num(t.goals[0])} - ${ut.num(t.goals[1])}`),i,j("div",{class:"bk-small"},`${ut.t("earned")} \u{1FA99} ${ut.num(t.coins)}`,t.win?` \xB7 ${ut.t(this.age&&this.gender==="girl"?"win_f":"win_m")}`:""),t.win&&!r?j("button",{class:"bk-btn",onclick:()=>{this.sound.play("tap"),this.start(this.round+1)}},"\u25B6 ",ut.t("next")):null,j("button",{class:t.win?"bk-btn alt":"bk-btn",onclick:()=>{this.sound.play("tap"),this.start(this.round)}},"\u{1F504} ",ut.t("restart")),j("button",{class:"bk-btn dark",onclick:()=>{this.sound.play("tap"),this.showRounds()}},"\u{1F3C6} ",ut.t("rounds")),j("button",{class:"bk-btn dark",onclick:()=>{this.sound.play("tap"),this.showMenu()}},"\u{1F3E0} ",ut.t("home"))))),t.win)for(let a=0;a<40;a++)this.puff(this.camT.x+(Math.random()-.5)*14,8+Math.random()*5,this.camT.z-6+Math.random()*6,1,[16765498,16734858,5957887,8056954][a%4],2,-3,.5)}_events(t){let e=this.m,n=this.real;for(let i of t){let r=i.id!==void 0&&e.knights[i.id];switch(i.type){case"count":n&&(this.sound.play("count"),i.n>=3&&this.voice.say("count"),this._banner(ut.num(i.n),ut.t("ready"),900,"#fff"));break;case"go":n&&(this.sound.play("go"),this.voice.say("go"),this.sound.play("whistle"),this._banner(ut.t("go"),"",900,"#7af07a"),e.kickoffs===1&&this.hint(ut.t("tip"),3600));break;case"dash":r&&(this.puff(r.x,.3,r.z,8,15259824,2.5),n&&this.sound.play("dash"));break;case"barrelHit":{let a=e.barrel;this.puff(a.x,.8,a.z,5+Math.round(i.power*10),i.dash?16771488:15259824,3+i.power*4),n&&(this.sound.play("thud",i.power),i.dash&&this.sound.play("clang"),i.dash&&i.power>.5&&this.voice.say("trick")),i.power>.5&&(this.shakeT=Math.max(this.shakeT,.25+i.power*.2));break}case"fence":n&&this.sound.play("fence",i.power);break;case"stun":r&&(this.puff(r.x,1.8,r.z,14,16769098,4,-4,2),n&&this.sound.play("stun"));break;case"clash":n&&this.sound.play("clang");break;case"clang":n&&this.sound.play("clang");break;case"doorWarn":n&&this.sound.play("creak");break;case"doorOpen":n&&this.sound.play("dooropen");break;case"fall":r&&(this.puff(r.x,.4,r.z,12,6965802,3),n&&this.sound.play("doorfall"));break;case"boulderWarn":n&&(this.sound.play("warn"),this.voice.say("near"));break;case"boulderGo":n&&this.sound.play("rumble");break;case"goal":{this.cheer=3,this.goalTeam=i.team,this.shakeT=.5,n&&(this.sound.play(i.team===0?"goal":"conceded"),this.voice.say(i.team===0?"win":"bump"),i.team!==0&&this.sound.swell(.07,1.6),this._banner(ut.t("goal"),"",2300,i.team===0?"#ffd23a":"#ff8a8a",!0));let a=i.team===0?-Kt.hl:Kt.hl;for(let o=0;o<70;o++)this.puff((Math.random()-.5)*10,1+Math.random()*3,a+(i.team===0?1:-1)*Math.random()*3,1,[16765498,16734858,5957887,8056954,16777215][o%5],5,-4,3);break}case"over":n&&(this.over=!0,this.overT=1.2,this.resEv=i.result,this.sound.play("whistle"));break;default:break}}}_frame(){let t=performance.now(),e=Math.min(.05,(t-this.last)/1e3);this.last=t,this.clock+=e;let n=this.m;n&&this.dyn.visible&&(this.mode==="play"&&!this.paused&&this.introT>0?(this.introT-=e,this.introT<=0&&this.introEl&&(this.introEl.remove(),this.introEl=null)):this.mode==="play"&&!this.paused?(!this.over||this.overT>0)&&(this._readInput(),this._events(n.step(e))):this.mode==="menu"&&(this._events(n.step(e)),n.phase==="over"&&this._demo()),this.mode==="play"&&this.over&&this.resEv&&!this.resShown&&(this.overT-=e,this.overT<=0&&(this.resShown=!0,this._results(this.resEv))),this.mode==="play"&&!this.over&&(this.resShown=!1),this.mode==="play"&&this._hudUpdate()),this.cheer=Math.max(0,this.cheer-e),this.shakeT=Math.max(0,this.shakeT-e),this._crowdTick-=e,this._crowdTick<=0&&(this._crowdTick=1/20,this._updateCrowd(this.clock,this.cheer));for(let i of this.torches)i.visible&&i.userData.fl.scale.set(.55+Math.sin(this.clock*12+i.position.z)*.08,1.1+Math.sin(this.clock*9+i.position.x)*.2,.55);this._render(e)}_hudUpdate(){let t=this.m;this.scoreA.textContent!==String(t.score[0])&&(this.scoreA.textContent=ut.num(t.score[0])),this.scoreB.textContent!==String(t.score[1])&&(this.scoreB.textContent=ut.num(t.score[1]));let e=t.knights[0],n=Do(1-e.cd/(this.age<=4?1.1:1.5),0,1);this.dashFill.style.setProperty("--f",`${Math.round(n*100)}%`),this.dashBtn.classList.toggle("ready",n>=1)}_syncKnight(t,e,n){let i=e.userData,r=Math.hypot(t.vx,t.vz);e.position.set(t.x,0,t.z);let o=Math.atan2(t.fx,t.fz)-e.rotation.y;o=Math.atan2(Math.sin(o),Math.cos(o)),e.rotation.y+=o*Math.min(1,n*14),i.phase+=r*n*1.7;let c=Math.sin(i.phase)*Math.min(1,r/6),l=t.stun>0,h=!!t.fall&&l,u=this.cheer>0&&this.m.phase==="goal",d=u&&t.team===this.goalTeam,p=t.dash>0?.55:Math.min(.25,r*.03);i.legL.rotation.x=c*.9,i.legR.rotation.x=-c*.9,i.armL.rotation.x=t.dash>0?.9:-c*.8,i.armR.rotation.x=t.dash>0?.9:c*.8,i.armL.rotation.z=0,i.armR.rotation.z=0;let m=Math.abs(c)*.1*Math.min(1,r/6),A=p,g=0,f=1;if(d?(m=Math.abs(Math.sin(this.clock*8+t.id))*.9,i.armL.rotation.x=i.armR.rotation.x=-2.8,i.armL.rotation.z=-.3,i.armR.rotation.z=.3,A=0):u&&(A=.35,i.armL.rotation.x=i.armR.rotation.x=.2,m=0),l&&!h){let v=1-t.stun/(t.stunDur||1),C=Math.min(1,v*5);A=-C*1.45+Math.sin(this.clock*20)*.04*(1-C),g=Math.sin(this.clock*7)*.12*C,m=-.15*C,i.legL.rotation.x=i.legR.rotation.x=.3,i.armL.rotation.x=i.armR.rotation.x=-1.6,v<.2&&(g=v*18)}if(h){let v=1-t.stun/(t.stunDur||1);f=v<.2?1-v*5:v>.85?(v-.85)/.15:.001,t.fall&&e.position.set(t.fall.x+(t.x-t.fall.x),0,t.z)}i.inner.rotation.x=A,i.inner.rotation.z=g,i.inner.position.y=m,e.scale.set(1,Math.max(.001,f),1),i.shadow.scale.setScalar(Math.max(.5,1-m*.4)),i.stars.visible=l&&!h,i.stars.visible&&(i.stars.rotation.y=this.clock*5),i.inner.visible=!(h&&f<.01),i.marker&&(i.marker.userData.arrow.position.y=3.5+Math.sin(this.clock*6)*.2,i.marker.visible=!l),t.mud&&r>1&&Math.random()<n*8&&this.puff(t.x,.2,t.z,1,6965802,1.2,-3)}_render(t){let e=this.m,n=this.mode==="play"||this.mode==="menu";if(e&&this.dyn.visible){e.knights.forEach((l,h)=>this._syncKnight(l,this.kMesh[h],t));let i=e.barrel,r=this.barrelMesh,a=r.userData;r.position.set(i.x,a.y,i.z);let o=Math.hypot(i.vx,i.vz);if(o>.8){let h=Math.atan2(i.vx,i.vz)-a.yaw.rotation.y;h=Math.atan2(Math.sin(h),Math.cos(h)),a.yaw.rotation.y+=h*Math.min(1,t*10)}a.roll.rotation.x+=o*t/he,this.barrelShadow.position.set(i.x,.03,i.z),o>7&&Math.random()<t*14&&this.puff(i.x,.2,i.z,1,15259824,1.2,-1);for(let l of this.doorMesh){let h=l.d,u=h.state==="open"?1:0,d=0;h.state==="open"&&(u=Math.min(1,(2.4-h.t)*5)*Math.min(1,h.t*3)),h.state==="warn"&&(d=Math.sin(this.clock*40)*.04,u=0),l.panels[0].rotation.z=u*1.45+d,l.panels[1].rotation.z=-u*1.45-d,l.tape.visible=h.state==="warn",l.tape.material.opacity=h.state==="warn"?.35+Math.sin(this.clock*16)*.3:0,l.tape.scale.y=1}let c=new Set;for(let l of e.boulders){let h=this._boulderMesh(l);c.add(l.id),h.wrap.position.set(0,0,l.z),l.state==="warn"?(h.lane.material.opacity=.18+(Math.sin(this.clock*14)*.5+.5)*.3,h.arrows.visible=!0,h.ch.offset.x=-this.clock*.8*l.dir,h.rock.position.set(-l.dir*(Kt.hw+1.4),1.1,0),h.rock.rotation.z+=t):(h.lane.material.opacity=.1,h.arrows.visible=!1,h.rock.position.set(l.x,1.1,0),h.rock.rotation.z-=l.dir*t*10,h.rock.rotation.x+=t*2,Math.random()<t*20&&this.puff(l.x,.3,l.z,1,12101768,1.5,-2))}for(let[l,h]of this.bouldMesh)c.has(l)||(this.dyn.remove(h.wrap),this.bouldMesh.delete(l))}this._tickParticles(t),this._camera(t,n),this.renderer.render(this.scene,this.camera)}_camera(t,e){let n=this.camera,i=this.cw/this.ch,r=i<1;if(this.mode==="shop"&&this.preview){this.preview.rotation.y+=t*.8,n.position.set(0,3,13),n.lookAt(0,r?-1.2:-1.8,0);return}let a=this.m;if(!a)return;let o=n.fov*Math.PI/180,c=2*Math.atan(Math.tan(o/2)*i),l=r?17:30,h=r?21:28,u=Math.max(l/2/Math.tan(c/2),h/2/Math.tan(o/2)*.95),d=.95,p=a.barrel,m=a.knights[0],A=_r(p.x,m.x,this.real?.35:0),g=_r(p.z,m.z,this.real?.35:0),f=Math.max(0,Kt.hl-8);g=Do(g,-f,f);let v=Math.max(0,Kt.hw-(r?3:5));A=Do(A*(r?1:.4),-v,v),this.mode==="menu"&&(A=Math.sin(this.clock*.1)*3,g=Math.sin(this.clock*.15)*8);let x=this.camSnap?1:Math.min(1,t*3.5);this.camSnap=!1,this.camT.x=_r(this.camT.x,A,x),this.camT.z=_r(this.camT.z,g,x);let w=this.shakeT>0?this.shakeT*.35:0;n.position.set(this.camT.x+(Math.random()-.5)*w,Math.sin(d)*u,this.camT.z+Math.cos(d)*u+(Math.random()-.5)*w),n.lookAt(this.camT.x,0,this.camT.z-1)}pause(){this.sound.suspend(),this.mode==="play"&&!this.paused&&this.togglePause()}dispose(){this.renderer.setAnimationLoop(null),this.sound.dispose(),this.voice.dispose(),document.removeEventListener("pointerdown",this._voiceArm,!0),this.ro&&this.ro.disconnect(),document.removeEventListener("visibilitychange",this._onVis),window.removeEventListener("keydown",this._onKey),window.removeEventListener("keyup",this._onKeyUp),this.renderer.dispose();try{this.renderer.forceContextLoss()}catch{}this.root.remove()}},dm=`
.bk-logo{font-size:calc(var(--u)*7.4)!important}
.bk-dim.bk-clear{background:rgba(30,15,5,.28)}
.bk-dim.bk-bottom{align-items:flex-end;background:linear-gradient(180deg,rgba(0,0,0,0) 35%,rgba(20,10,0,.45))}
.bk-card.wide{width:calc(var(--u)*115);max-width:100%}
.bk-menu{display:flex;flex-direction:column;gap:calc(var(--u)*1.6);width:100%}
.bk-coins{font-weight:900;font-size:calc(var(--u)*4.4);background:rgba(0,0,0,.3);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*3.5)}
.bk-lv{border:calc(var(--u)*.45) solid #fff;font-family:inherit;border-radius:calc(var(--u)*3);padding:calc(var(--u)*1.2) calc(var(--u)*.6);color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3);background:linear-gradient(180deg,#e8a84a,#b8742a);box-shadow:0 calc(var(--u)*.6) 0 #6a3a10;min-height:calc(var(--u)*19);justify-content:center}
.bk-lv i{font-style:normal;font-size:calc(var(--u)*6)}.bk-lv .bk-lvn{font-size:calc(var(--u)*2.5);line-height:1.1;text-align:center}.bk-lv span:last-child{color:#ffe04a;font-size:calc(var(--u)*3)}
.bk-lv.fin{background:linear-gradient(180deg,#ffe04a,#d89a1a);color:#4a2a00}.bk-lv.fin span:last-child{color:#8a3a00}
.bk-lv.lock{filter:grayscale(1) brightness(.75)}
.bk-lvs{grid-template-columns:repeat(3,1fr)}
@media (orientation:landscape){.bk-lvs{grid-template-columns:repeat(5,1fr)}}
.bk-board{display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.4);direction:ltr}
.bk-score{display:flex;align-items:center;gap:calc(var(--u)*1.6);background:linear-gradient(180deg,#5a3a1a,#2a1608);border:calc(var(--u)*.55) solid #ffd23a;border-radius:calc(var(--u)*4);padding:calc(var(--u)*.7) calc(var(--u)*3);box-shadow:0 calc(var(--u)*.6) calc(var(--u)*1.4) rgba(0,0,0,.45)}
.bk-score b{font-size:calc(var(--u)*7.5);font-weight:900;color:#fff;min-width:calc(var(--u)*5);text-align:center;line-height:1}.bk-score em{font-style:normal;color:#ffd23a;font-size:calc(var(--u)*6);font-weight:900}
.bk-dot{display:block;width:calc(var(--u)*3.4);height:calc(var(--u)*3.4);border-radius:50%;border:calc(var(--u)*.4) solid #fff}
.bk-time{background:rgba(20,10,0,.72);color:#fff;font-weight:900;font-size:calc(var(--u)*4.4);border-radius:999px;padding:calc(var(--u)*.2) calc(var(--u)*3);border:calc(var(--u)*.3) solid #ffd23a}.bk-time.low{color:#ff8a6a;animation:bkpulse .6s infinite}
.bk-dash{position:absolute;right:max(calc(var(--u)*4),env(safe-area-inset-right));bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));width:calc(var(--u)*21);height:calc(var(--u)*21);border-radius:50%;border:calc(var(--u)*.9) solid #fff;font-family:inherit;color:#fff;font-weight:900;cursor:pointer;display:flex;flex-direction:column;align-items:center;justify-content:center;background:#6a3a1a;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) rgba(0,0,0,.5);overflow:hidden;padding:0;pointer-events:auto;touch-action:none}
.bk-dashfill{position:absolute;inset:0;--f:100%;background:conic-gradient(#ffb02a var(--f),rgba(40,20,5,.85) 0)}
.bk-dash span,.bk-dash small{position:relative}.bk-dash span{font-size:calc(var(--u)*8)}.bk-dash small{font-size:calc(var(--u)*3.2)}
.bk-dash.ready{animation:bkpulse 1s infinite;box-shadow:0 0 calc(var(--u)*3) #ffd23a}
.bk-stick{position:absolute;display:none;width:0;height:0;pointer-events:none}.bk-stick:before{content:'';position:absolute;left:calc(var(--u)*-14.4);top:calc(var(--u)*-14.4);width:calc(var(--u)*28.8);height:calc(var(--u)*28.8);border-radius:50%;border:calc(var(--u)*.6) solid rgba(255,255,255,.55);background:rgba(255,255,255,.12)}
.bk-knob{position:absolute;left:calc(var(--u)*-5);top:calc(var(--u)*-5);width:calc(var(--u)*10);height:calc(var(--u)*10);border-radius:50%;background:rgba(255,255,255,.7);box-shadow:0 0 calc(var(--u)*1.5) rgba(0,0,0,.4)}
.bk-banner{position:absolute;left:0;right:0;top:34%;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*1);opacity:0;pointer-events:none;transform:scale(.6)}
.bk-banner.show{animation:bkpop 2s ease-out forwards}
.bk-bigtxt{font-size:calc(var(--u)*17);font-weight:900;-webkit-text-stroke:calc(var(--u)*1) rgba(40,15,0,.95);paint-order:stroke fill;text-shadow:0 calc(var(--u)*1) calc(var(--u)*2) rgba(0,0,0,.4);line-height:1}
.bk-subtxt{font-size:calc(var(--u)*6);font-weight:900;color:#fff;background:rgba(30,15,0,.6);border-radius:999px;padding:calc(var(--u)*.6) calc(var(--u)*4)}
@keyframes bkpop{0%{opacity:0;transform:scale(.5)}12%{opacity:1;transform:scale(1.12)}22%{transform:scale(1)}80%{opacity:1}100%{opacity:0;transform:scale(1)}}
@keyframes bkpulse{50%{transform:scale(1.07)}}
.bk-card.res{gap:calc(var(--u)*1.2)}.bk-stars{direction:ltr}
@media (orientation:landscape){.bk-card.res{display:grid;grid-template-columns:1fr 1fr;width:calc(var(--u)*130);align-items:center}.bk-card.res>.bk-logo,.bk-card.res>.bk-bigscore,.bk-card.res>.bk-stars,.bk-card.res>.bk-small{grid-column:1/3}.bk-card.res .bk-btn{min-height:calc(var(--u)*9);font-size:calc(var(--u)*4)}.bk-card.res .bk-bigscore{font-size:calc(var(--u)*8)}.bk-card.res .bk-stars{font-size:calc(var(--u)*7)}.bk-card.res .bk-logo{font-size:calc(var(--u)*6)!important}}
.bk-top{align-items:flex-start}
.bk-mbadge{width:calc(var(--u)*10);height:calc(var(--u)*11);background:linear-gradient(180deg,#6a6a70,#34343a);border:calc(var(--u)*.5) solid #d8b45a;border-radius:calc(var(--u)*1.6) calc(var(--u)*1.6) calc(var(--u)*5) calc(var(--u)*5);display:flex;flex-direction:column;align-items:center;justify-content:center;color:#fff;font-weight:900;line-height:1}.bk-mbadge small{font-size:calc(var(--u)*2.1)}.bk-mbadge b{font-size:calc(var(--u)*5)}
.bk-shield.castle::after,.bk-shield.sun::after{content:'';display:block;width:100%;height:100%;background:center/62% no-repeat}
.bk-shield.castle::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cpath d='M8 56V22h8v6h8v-6h8v6h8v-6h8v6h8v-6h8v34Z' fill='%23fff'/%3E%3Cpath d='M26 56V40a6 6 0 0 1 12 0v16Z' fill='%234a2a10'/%3E%3C/svg%3E")}
.bk-shield.sun::after{background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Cg stroke='%23ffe27a' stroke-width='5' stroke-linecap='round'%3E%3Cpath d='M32 4v10M32 50v10M4 32h10M50 32h10M12 12l7 7M45 45l7 7M52 12l-7 7M19 45l-7 7'/%3E%3C/g%3E%3Ccircle cx='32' cy='32' r='13' fill='%23ffd23a'/%3E%3C/svg%3E")}
.bk-shield{width:calc(var(--u)*7);height:calc(var(--u)*8);margin:calc(var(--u)*-1.6) 0;background:linear-gradient(180deg,var(--c),#0006);border:calc(var(--u)*.5) solid #e8c860;border-radius:calc(var(--u)*1.2) calc(var(--u)*1.2) calc(var(--u)*4) calc(var(--u)*4);display:flex;align-items:center;justify-content:center;font-style:normal;font-size:calc(var(--u)*4.2);color:#fff}
.bk-score{border-color:#2a8a6a;background:linear-gradient(180deg,#1f6a52,#0f3a2c);padding:calc(var(--u)*.5) calc(var(--u)*2)}
.bk-score b{font-size:calc(var(--u)*6.4)}
.bk-time{font-size:calc(var(--u)*3.4);padding:0 calc(var(--u)*2.6);background:linear-gradient(180deg,#5a5a60,#2e2e34);border-color:#d8b45a}
.bk-intro{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;pointer-events:none;background:rgba(10,6,4,.35);animation:bkfade 1.9s linear forwards}
@keyframes bkfade{0%{opacity:0}8%{opacity:1}86%{opacity:1}100%{opacity:0}}
.bk-plaque{background:linear-gradient(180deg,#3a3a40,#1c1c22);border:calc(var(--u)*.9) solid #d8a840;border-radius:calc(var(--u)*3);padding:calc(var(--u)*5) calc(var(--u)*8);display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*2.6);min-width:calc(var(--u)*60);box-shadow:0 0 calc(var(--u)*3) #000a}
.bk-ribbon{background:linear-gradient(180deg,#2aa86a,#127a48);color:#fff;font-weight:900;font-size:calc(var(--u)*5.6);padding:calc(var(--u)*.8) calc(var(--u)*6);border-radius:calc(var(--u)*1);border:calc(var(--u)*.4) solid #e8c860;margin-top:calc(var(--u)*-9)}
.bk-mname{color:#fff;font-weight:900;font-size:calc(var(--u)*7.4);text-align:center;line-height:1.15;text-shadow:0 calc(var(--u)*.6) 0 #000}
.bk-first{background:linear-gradient(180deg,#fff,#d9d3c4);color:#2a2a2a;font-weight:900;font-size:calc(var(--u)*3.8);padding:calc(var(--u)*.7) calc(var(--u)*6);border-radius:999px;border:calc(var(--u)*.4) solid #b89040}
.bk-goalrib{background:linear-gradient(180deg,#2aa86a,#127a48);color:#fff;font-weight:900;font-size:calc(var(--u)*13);padding:calc(var(--u)*1) calc(var(--u)*10);border:calc(var(--u)*.8) solid #e8c860;border-radius:calc(var(--u)*1.6);text-shadow:0 calc(var(--u)*.8) 0 #0a4a2a;box-shadow:0 calc(var(--u)*1) calc(var(--u)*2) #0008;line-height:1.1}
.bk-hint{background:linear-gradient(180deg,#f2eee0,#d8d2bc)!important;color:#2a2418!important;border:calc(var(--u)*.4) solid #7a6a40;font-weight:900;border-radius:calc(var(--u)*3)!important}
.bk-base{position:absolute;left:max(calc(var(--u)*4),env(safe-area-inset-left));bottom:max(calc(var(--u)*5),env(safe-area-inset-bottom));width:calc(var(--u)*24);height:calc(var(--u)*24);border-radius:50%;border:calc(var(--u)*1.1) solid #d8b45a;background:radial-gradient(circle,#5a7a62,#2f4a3a);opacity:.9;pointer-events:none;box-shadow:0 calc(var(--u)*.8) calc(var(--u)*2) #0007}
.bk-bknob{position:absolute;left:50%;top:50%;width:calc(var(--u)*10);height:calc(var(--u)*10);margin:calc(var(--u)*-5) 0 0 calc(var(--u)*-5);border-radius:50%;background:radial-gradient(circle at 35% 30%,#8af0b0,#1f9a64);border:calc(var(--u)*.6) solid #e8c860}
.bk-dash{background:radial-gradient(circle,#ff8a2a,#d03a08)!important;border-color:#e8c060!important}
.bk-dash:not(.ready){background:radial-gradient(circle,#6a7078,#383c42)!important}
.bk-dash .bk-dashfill{background:conic-gradient(#35e0b0 var(--f),rgba(0,0,0,.25) 0);-webkit-mask:radial-gradient(circle,transparent 66%,#000 68%);mask:radial-gradient(circle,transparent 66%,#000 68%)}
.bk-dash span{display:none}.bk-dash small{font-size:calc(var(--u)*5.4)!important;text-shadow:0 calc(var(--u)*.4) 0 #0007}
.bk-bigscore{font-size:calc(var(--u)*12);font-weight:900;color:#fff;direction:ltr}
.bk-stars{font-size:calc(var(--u)*11)}.bk-stars span{display:inline-block;animation:bkpop2 .5s both}.bk-stars .off{filter:grayscale(1);opacity:.3}
@keyframes bkpop2{from{transform:scale(0) rotate(-90deg)}to{transform:scale(1)}}
.bk-segs{display:flex;gap:calc(var(--u)*1.4);width:100%}.bk-seg{flex:1;font-family:inherit;font-weight:900;font-size:calc(var(--u)*4);color:#fff;border:calc(var(--u)*.4) solid #fff;border-radius:999px;padding:calc(var(--u)*1.2);cursor:pointer;background:rgba(0,0,0,.3);min-height:calc(var(--u)*10)}.bk-seg.on{background:linear-gradient(180deg,#ffd23a,#e0951a);color:#4a2a00}
.bk-items{display:grid;grid-template-columns:repeat(4,1fr);gap:calc(var(--u)*1.4);width:100%}
.bk-item{font-family:inherit;font-weight:900;color:#fff;border:calc(var(--u)*.4) solid rgba(255,255,255,.6);border-radius:calc(var(--u)*3);padding:calc(var(--u)*1) calc(var(--u)*.4);cursor:pointer;display:flex;flex-direction:column;align-items:center;gap:calc(var(--u)*.3);background:rgba(0,0,0,.28);font-size:calc(var(--u)*2.7);min-height:calc(var(--u)*17)}
.bk-item.on{border-color:#ffd23a;background:rgba(255,210,58,.25)}.bk-item small{font-size:calc(var(--u)*2.6);color:#ffe04a}
.bk-sw{width:calc(var(--u)*7.5);height:calc(var(--u)*7.5);border-radius:50%;border:calc(var(--u)*.5) solid #fff;display:flex;align-items:center;justify-content:center;font-size:calc(var(--u)*5)}.bk-sw.hm{background:rgba(255,255,255,.15)}
@media (orientation:landscape){.bk-items{grid-template-columns:repeat(8,1fr)}.bk-card.wide{width:calc(var(--u)*150)}}
`,No={start(s,t,e){let n=new qo(s,t||{},e);return No.last=n,{dispose:()=>n.dispose(),pause:()=>n.pause()}}};window.BarrelKnights=No;var Pm=No;})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
