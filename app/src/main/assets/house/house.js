(()=>{var tf=Object.defineProperty,ef=Object.defineProperties;var nf=Object.getOwnPropertyDescriptors;var tc=Object.getOwnPropertySymbols;var sf=Object.prototype.hasOwnProperty,rf=Object.prototype.propertyIsEnumerable;var ec=(n,t,e)=>t in n?tf(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,Te=(n,t)=>{for(var e in t||(t={}))sf.call(t,e)&&ec(n,e,t[e]);if(tc)for(var e of tc(t))rf.call(t,e)&&ec(n,e,t[e]);return n},Ne=(n,t)=>ef(n,nf(t));var wl="162";var of=0,nc=1,af=2;var Ih=1,Al=2,Ei=3,qi=0,wn=1,wi=2,Gi=0,js=1,ic=2,sc=3,rc=4,lf=5,hs=100,cf=101,hf=102,oc=103,ac=104,uf=200,ff=201,df=202,pf=203,ka=204,Ha=205,mf=206,gf=207,xf=208,_f=209,yf=210,vf=211,Mf=212,bf=213,Sf=214,Ef=0,wf=1,Af=2,bo=3,Tf=4,Cf=5,Rf=6,Ff=7,Tl=0,Pf=1,If=2,Wi=0,Lf=1,Df=2,zf=3,Nf=4,Uf=5,Bf=6,Of=7;var Lh=300,er=301,nr=302,Va=303,Ga=304,$o=306,Wa=1e3,jn=1001,Xa=1002,Ye=1003,lc=1004;var Er=1005;var Sn=1006,ra=1007;var fs=1008;var Xi=1009,kf=1010,Hf=1011,Cl=1012,Dh=1013,Vi=1014,Ai=1015,Lr=1016,zh=1017,Nh=1018,ps=1020,Vf=1021,Qn=1023,Gf=1024,Wf=1025,ms=1026,ir=1027,Xf=1028,Uh=1029,Yf=1030,Bh=1031,Oh=1033,oa=33776,aa=33777,la=33778,ca=33779,cc=35840,hc=35841,uc=35842,fc=35843,kh=36196,dc=37492,pc=37496,mc=37808,gc=37809,xc=37810,_c=37811,yc=37812,vc=37813,Mc=37814,bc=37815,Sc=37816,Ec=37817,wc=37818,Ac=37819,Tc=37820,Cc=37821,ha=36492,Rc=36494,Fc=36495,qf=36283,Pc=36284,Ic=36285,Lc=36286;var So=2300,Eo=2301,ua=2302,Dc=2400,zc=2401,Nc=2402;var Zf=3200,$f=3201,Hh=0,Jf=1,Hi="",nn="srgb",Ji="srgb-linear",Rl="display-p3",Jo="display-p3-linear",wo="linear",Pe="srgb",Ao="rec709",To="p3";var Fs=7680;var Uc=519,Kf=512,jf=513,Qf=514,Vh=515,td=516,ed=517,nd=518,id=519,Ya=35044;var Bc="300 es",qa=1035,Ti=2e3,Co=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},cn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var fa=Math.PI/180,Za=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(cn[n&255]+cn[n>>8&255]+cn[n>>16&255]+cn[n>>24&255]+"-"+cn[t&255]+cn[t>>8&255]+"-"+cn[t>>16&15|64]+cn[t>>24&255]+"-"+cn[e&63|128]+cn[e>>8&255]+"-"+cn[e>>16&255]+cn[e>>24&255]+cn[i&255]+cn[i>>8&255]+cn[i>>16&255]+cn[i>>24&255]).toLowerCase()}function En(n,t,e){return Math.max(t,Math.min(e,n))}function sd(n,t){return(n%t+t)%t}function da(n,t,e){return(1-e)*n+e*t}function Oc(n){return(n&n-1)===0&&n!==0}function $a(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function hi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Zt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},re=class n{constructor(t,e,i,s,r,a,o,l,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h)}set(t,e,i,s,r,a,o,l,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=l,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],h=i[1],u=i[4],f=i[7],d=i[2],p=i[5],x=i[8],v=s[0],g=s[3],m=s[6],C=s[1],M=s[4],R=s[7],F=s[2],P=s[5],I=s[8];return r[0]=a*v+o*C+l*F,r[3]=a*g+o*M+l*P,r[6]=a*m+o*R+l*I,r[1]=h*v+u*C+f*F,r[4]=h*g+u*M+f*P,r[7]=h*m+u*R+f*I,r[2]=d*v+p*C+x*F,r[5]=d*g+p*M+x*P,r[8]=d*m+p*R+x*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=u*a-o*h,d=o*l-u*r,p=h*r-a*l,x=e*f+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/x;return t[0]=f*v,t[1]=(s*h-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=d*v,t[4]=(u*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(i*l-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(i*l,i*h,-i*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(pa.makeScale(t,e)),this}rotate(t){return this.premultiply(pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},pa=new re;function Gh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Ro(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function rd(){let n=Ro("canvas");return n.style.display="block",n}var kc={};function Wh(n){n in kc||(kc[n]=!0,console.warn(n))}var Hc=new re().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vc=new re().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Jr={[Ji]:{transfer:wo,primaries:Ao,toReference:n=>n,fromReference:n=>n},[nn]:{transfer:Pe,primaries:Ao,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Jo]:{transfer:wo,primaries:To,toReference:n=>n.applyMatrix3(Vc),fromReference:n=>n.applyMatrix3(Hc)},[Rl]:{transfer:Pe,primaries:To,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Vc),fromReference:n=>n.applyMatrix3(Hc).convertLinearToSRGB()}},od=new Set([Ji,Jo]),be={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!od.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Jr[t].toReference,s=Jr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Jr[n].primaries},getTransfer:function(n){return n===Hi?wo:Jr[n].transfer}};function Qs(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ma(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Ps,Fo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ps===void 0&&(Ps=Ro("canvas")),Ps.width=t.width,Ps.height=t.height;let i=Ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Ro("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Qs(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Qs(e[i]/255)*255):e[i]=Qs(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},ad=0,Po=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:ad++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ga(s[a].image)):r.push(ga(s[a]))}else r=ga(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function ga(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Fo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ld=0,In=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=jn,s=jn,r=Sn,a=fs,o=Qn,l=Xi,h=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ld++}),this.uuid=Yi(),this.name="",this.source=new Po(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Zt(0,0),this.repeat=new Zt(1,1),this.center=new Zt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new re,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Lh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Wa:t.x=t.x-Math.floor(t.x);break;case jn:t.x=t.x<0?0:1;break;case Xa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Wa:t.y=t.y-Math.floor(t.y);break;case jn:t.y=t.y<0?0:1;break;case Xa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};In.DEFAULT_IMAGE=null;In.DEFAULT_MAPPING=Lh;In.DEFAULT_ANISOTROPY=1;var sn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,h=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],v=l[2],g=l[6],m=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-v)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+v)<.1&&Math.abs(x+g)<.1&&Math.abs(h+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(h+1)/2,R=(p+1)/2,F=(m+1)/2,P=(u+d)/4,I=(f+v)/4,B=(x+g)/4;return M>R&&M>F?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=P/i,r=I/i):R>F?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=P/s,r=B/s):F<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(F),i=I/r,s=B/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-x)*(g-x)+(f-v)*(f-v)+(d-u)*(d-u));return Math.abs(C)<.001&&(C=1),this.x=(g-x)/C,this.y=(f-v)/C,this.z=(d-u)/C,this.w=Math.acos((h+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ja=class extends Zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new In(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Po(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends Ja{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Io=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ka=class extends In{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ye,this.minFilter=Ye,this.wrapR=jn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ui=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],h=i[s+1],u=i[s+2],f=i[s+3],d=r[a+0],p=r[a+1],x=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=v;return}if(f!==v||l!==d||h!==p||u!==x){let g=1-o,m=l*d+h*p+u*x+f*v,C=m>=0?1:-1,M=1-m*m;if(M>Number.EPSILON){let F=Math.sqrt(M),P=Math.atan2(F,m*C);g=Math.sin(g*P)/F,o=Math.sin(o*P)/F}let R=o*C;if(l=l*g+d*R,h=h*g+p*R,u=u*g+x*R,f=f*g+v*R,g===1-o){let F=1/Math.sqrt(l*l+h*h+u*u+f*f);l*=F,h*=F,u*=F,f*=F}}t[e]=l,t[e+1]=h,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],h=i[s+2],u=i[s+3],f=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+u*f+l*p-h*d,t[e+1]=l*x+u*d+h*f-o*p,t[e+2]=h*x+u*p+o*d-l*f,t[e+3]=u*x-o*f-l*d-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(i/2),u=o(s/2),f=o(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*u*f+h*p*x,this._y=h*p*f-d*u*x,this._z=h*u*x+d*p*f,this._w=h*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+h*p*x,this._y=h*p*f-d*u*x,this._z=h*u*x-d*p*f,this._w=h*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-h*p*x,this._y=h*p*f+d*u*x,this._z=h*u*x+d*p*f,this._w=h*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-h*p*x,this._y=h*p*f+d*u*x,this._z=h*u*x-d*p*f,this._w=h*u*f+d*p*x;break;case"YZX":this._x=d*u*f+h*p*x,this._y=h*p*f+d*u*x,this._z=h*u*x-d*p*f,this._w=h*u*f-d*p*x;break;case"XZY":this._x=d*u*f-h*p*x,this._y=h*p*f-d*u*x,this._z=h*u*x+d*p*f,this._w=h*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],u=e[6],f=e[10],d=i+o+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(i>o&&i>f){let p=2*Math.sqrt(1+i-o-f);this._w=(u-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>f){let p=2*Math.sqrt(1+o-i-f);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-i-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(En(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*l,this._y=s*u+a*l+r*o-i*h,this._z=r*u+a*h+i*l-s*o,this._w=a*u-i*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),u=Math.atan2(h,o),f=Math.sin((1-e)*u)/h,d=Math.sin(e*u)/h;return this._w=a*f+this._w*d,this._x=i*f+this._x*d,this._y=s*f+this._y*d,this._z=r*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},O=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Gc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Gc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),f=2*(r*i-a*e);return this.x=e+l*h+a*f-o*u,this.y=i+l*u+o*h-r*f,this.z=s+l*f+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return xa.copy(this).projectOnVector(t),this.sub(xa)}reflect(t){return this.sub(xa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(En(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},xa=new O,Gc=new ui,gs=class{constructor(t=new O(1/0,1/0,1/0),e=new O(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Zn):Zn.fromBufferAttribute(r,a),Zn.applyMatrix4(t.matrixWorld),this.expandByPoint(Zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Kr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Kr.copy(i.boundingBox)),Kr.applyMatrix4(t.matrixWorld),this.union(Kr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Zn),Zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),jr.subVectors(this.max,wr),Is.subVectors(t.a,wr),Ls.subVectors(t.b,wr),Ds.subVectors(t.c,wr),zi.subVectors(Ls,Is),Ni.subVectors(Ds,Ls),is.subVectors(Is,Ds);let e=[0,-zi.z,zi.y,0,-Ni.z,Ni.y,0,-is.z,is.y,zi.z,0,-zi.x,Ni.z,0,-Ni.x,is.z,0,-is.x,-zi.y,zi.x,0,-Ni.y,Ni.x,0,-is.y,is.x,0];return!_a(e,Is,Ls,Ds,jr)||(e=[1,0,0,0,1,0,0,0,1],!_a(e,Is,Ls,Ds,jr))?!1:(Qr.crossVectors(zi,Ni),e=[Qr.x,Qr.y,Qr.z],_a(e,Is,Ls,Ds,jr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new O,new O,new O,new O,new O,new O,new O,new O],Zn=new O,Kr=new gs,Is=new O,Ls=new O,Ds=new O,zi=new O,Ni=new O,is=new O,wr=new O,jr=new O,Qr=new O,ss=new O;function _a(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){ss.fromArray(n,r);let o=s.x*Math.abs(ss.x)+s.y*Math.abs(ss.y)+s.z*Math.abs(ss.z),l=t.dot(ss),h=e.dot(ss),u=i.dot(ss);if(Math.max(-Math.max(l,h,u),Math.min(l,h,u))>o)return!1}return!0}var cd=new gs,Ar=new O,ya=new O,Dr=class{constructor(t=new O,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):cd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ya.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(ya)),this.expandByPoint(Ar.copy(t.center).sub(ya))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new O,va=new O,to=new O,Ui=new O,Ma=new O,eo=new O,ba=new O,Lo=class{constructor(t=new O,e=new O(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){va.copy(t).add(e).multiplyScalar(.5),to.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(va);let r=t.distanceTo(e)*.5,a=-this.direction.dot(to),o=Ui.dot(this.direction),l=-Ui.dot(to),h=Ui.lengthSq(),u=Math.abs(1-a*a),f,d,p,x;if(u>0)if(f=a*l-o,d=a*o-l,x=r*u,f>=0)if(d>=-x)if(d<=x){let v=1/u;f*=v,d*=v,p=f*(f+a*d+2*o)+d*(a*f+d+2*l)+h}else d=r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;else d=-r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;else d<=-x?(f=Math.max(0,-(-a*r+o)),d=f>0?-r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+h):d<=x?(f=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+h):(f=Math.max(0,-(a*r+o)),d=f>0?r:Math.min(Math.max(-r,-l),r),p=-f*f+d*(d+2*l)+h);else d=a>0?-r:r,f=Math.max(0,-(a*d+o)),p=-f*f+d*(d+2*l)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,f),s&&s.copy(va).addScaledVector(to,d),p}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,h=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return h>=0?(i=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(i=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),u>=0?(r=(t.min.y-d.y)*u,a=(t.max.y-d.y)*u):(r=(t.max.y-d.y)*u,a=(t.min.y-d.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),f>=0?(o=(t.min.z-d.z)*f,l=(t.max.z-d.z)*f):(o=(t.max.z-d.z)*f,l=(t.min.z-d.z)*f),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){Ma.subVectors(e,t),eo.subVectors(i,t),ba.crossVectors(Ma,eo);let a=this.direction.dot(ba),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,t);let l=o*this.direction.dot(eo.crossVectors(Ui,eo));if(l<0)return null;let h=o*this.direction.dot(Ma.cross(Ui));if(h<0||l+h>a)return null;let u=-o*Ui.dot(ba);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(t,e,i,s,r,a,o,l,h,u,f,d,p,x,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,h,u,f,d,p,x,v,g)}set(t,e,i,s,r,a,o,l,h,u,f,d,p,x,v,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=h,m[6]=u,m[10]=f,m[14]=d,m[3]=p,m[7]=x,m[11]=v,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/zs.setFromMatrixColumn(t,0).length(),r=1/zs.setFromMatrixColumn(t,1).length(),a=1/zs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),h=Math.sin(s),u=Math.cos(r),f=Math.sin(r);if(t.order==="XYZ"){let d=a*u,p=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=-l*f,e[8]=h,e[1]=p+x*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=x+p*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*u,p=l*f,x=h*u,v=h*f;e[0]=d+v*o,e[4]=x*o-p,e[8]=a*h,e[1]=a*f,e[5]=a*u,e[9]=-o,e[2]=p*o-x,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*u,p=l*f,x=h*u,v=h*f;e[0]=d-v*o,e[4]=-a*f,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*u,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*u,p=a*f,x=o*u,v=o*f;e[0]=l*u,e[4]=x*h-p,e[8]=d*h+v,e[1]=l*f,e[5]=v*h+d,e[9]=p*h-x,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*h,x=o*l,v=o*h;e[0]=l*u,e[4]=v-d*f,e[8]=x*f+p,e[1]=f,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=p*f+x,e[10]=d-v*f}else if(t.order==="XZY"){let d=a*l,p=a*h,x=o*l,v=o*h;e[0]=l*u,e[4]=-f,e[8]=h*u,e[1]=d*f+v,e[5]=a*u,e[9]=p*f-x,e[2]=x*f-p,e[6]=o*u,e[10]=v*f+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(hd,t,ud)}lookAt(t,e,i){let s=this.elements;return Rn.subVectors(t,e),Rn.lengthSq()===0&&(Rn.z=1),Rn.normalize(),Bi.crossVectors(i,Rn),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Rn.x+=1e-4:Rn.z+=1e-4,Rn.normalize(),Bi.crossVectors(i,Rn)),Bi.normalize(),no.crossVectors(Rn,Bi),s[0]=Bi.x,s[4]=no.x,s[8]=Rn.x,s[1]=Bi.y,s[5]=no.y,s[9]=Rn.y,s[2]=Bi.z,s[6]=no.z,s[10]=Rn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],h=i[12],u=i[1],f=i[5],d=i[9],p=i[13],x=i[2],v=i[6],g=i[10],m=i[14],C=i[3],M=i[7],R=i[11],F=i[15],P=s[0],I=s[4],B=s[8],Q=s[12],w=s[1],z=s[5],nt=s[9],ot=s[13],D=s[2],Y=s[6],J=s[10],tt=s[14],V=s[3],W=s[7],st=s[11],rt=s[15];return r[0]=a*P+o*w+l*D+h*V,r[4]=a*I+o*z+l*Y+h*W,r[8]=a*B+o*nt+l*J+h*st,r[12]=a*Q+o*ot+l*tt+h*rt,r[1]=u*P+f*w+d*D+p*V,r[5]=u*I+f*z+d*Y+p*W,r[9]=u*B+f*nt+d*J+p*st,r[13]=u*Q+f*ot+d*tt+p*rt,r[2]=x*P+v*w+g*D+m*V,r[6]=x*I+v*z+g*Y+m*W,r[10]=x*B+v*nt+g*J+m*st,r[14]=x*Q+v*ot+g*tt+m*rt,r[3]=C*P+M*w+R*D+F*V,r[7]=C*I+M*z+R*Y+F*W,r[11]=C*B+M*nt+R*J+F*st,r[15]=C*Q+M*ot+R*tt+F*rt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],u=t[2],f=t[6],d=t[10],p=t[14],x=t[3],v=t[7],g=t[11],m=t[15];return x*(+r*l*f-s*h*f-r*o*d+i*h*d+s*o*p-i*l*p)+v*(+e*l*p-e*h*d+r*a*d-s*a*p+s*h*u-r*l*u)+g*(+e*h*f-e*o*p-r*a*f+i*a*p+r*o*u-i*h*u)+m*(-s*o*u-e*l*f+e*o*d+s*a*f-i*a*d+i*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],u=t[8],f=t[9],d=t[10],p=t[11],x=t[12],v=t[13],g=t[14],m=t[15],C=f*g*h-v*d*h+v*l*p-o*g*p-f*l*m+o*d*m,M=x*d*h-u*g*h-x*l*p+a*g*p+u*l*m-a*d*m,R=u*v*h-x*f*h+x*o*p-a*v*p-u*o*m+a*f*m,F=x*f*l-u*v*l-x*o*d+a*v*d+u*o*g-a*f*g,P=e*C+i*M+s*R+r*F;if(P===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/P;return t[0]=C*I,t[1]=(v*d*r-f*g*r-v*s*p+i*g*p+f*s*m-i*d*m)*I,t[2]=(o*g*r-v*l*r+v*s*h-i*g*h-o*s*m+i*l*m)*I,t[3]=(f*l*r-o*d*r-f*s*h+i*d*h+o*s*p-i*l*p)*I,t[4]=M*I,t[5]=(u*g*r-x*d*r+x*s*p-e*g*p-u*s*m+e*d*m)*I,t[6]=(x*l*r-a*g*r-x*s*h+e*g*h+a*s*m-e*l*m)*I,t[7]=(a*d*r-u*l*r+u*s*h-e*d*h-a*s*p+e*l*p)*I,t[8]=R*I,t[9]=(x*f*r-u*v*r-x*i*p+e*v*p+u*i*m-e*f*m)*I,t[10]=(a*v*r-x*o*r+x*i*h-e*v*h-a*i*m+e*o*m)*I,t[11]=(u*o*r-a*f*r-u*i*h+e*f*h+a*i*p-e*o*p)*I,t[12]=F*I,t[13]=(u*v*s-x*f*s+x*i*d-e*v*d-u*i*g+e*f*g)*I,t[14]=(x*o*s-a*v*s-x*i*l+e*v*l+a*i*g-e*o*g)*I,t[15]=(a*f*s-u*o*s+u*i*l-e*f*l-a*i*d+e*o*d)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*l,h*l+s*o,0,h*o+s*l,u*o+i,u*l-s*a,0,h*l-s*o,u*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,u=a+a,f=o+o,d=r*h,p=r*u,x=r*f,v=a*u,g=a*f,m=o*f,C=l*h,M=l*u,R=l*f,F=i.x,P=i.y,I=i.z;return s[0]=(1-(v+m))*F,s[1]=(p+R)*F,s[2]=(x-M)*F,s[3]=0,s[4]=(p-R)*P,s[5]=(1-(d+m))*P,s[6]=(g+C)*P,s[7]=0,s[8]=(x+M)*I,s[9]=(g-C)*I,s[10]=(1-(d+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=zs.set(s[0],s[1],s[2]).length(),a=zs.set(s[4],s[5],s[6]).length(),o=zs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],$n.copy(this);let h=1/r,u=1/a,f=1/o;return $n.elements[0]*=h,$n.elements[1]*=h,$n.elements[2]*=h,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=f,$n.elements[9]*=f,$n.elements[10]*=f,e.setFromRotationMatrix($n),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ti){let l=this.elements,h=2*r/(e-t),u=2*r/(i-s),f=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(o===Ti)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===Co)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=f,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ti){let l=this.elements,h=1/(e-t),u=1/(i-s),f=1/(a-r),d=(e+t)*h,p=(i+s)*u,x,v;if(o===Ti)x=(a+r)*f,v=-2*f;else if(o===Co)x=r*f,v=-1*f;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},zs=new O,$n=new Oe,hd=new O(0,0,0),ud=new O(1,1,1),Bi=new O,no=new O,Rn=new O,Wc=new Oe,Xc=new ui,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],u=s[9],f=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(En(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-En(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-f,r),this._z=0);break;case"ZXY":this._x=Math.asin(En(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-En(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(En(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-f,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-En(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Wc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Wc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Xc.setFromEuler(this),this.setFromQuaternion(Xc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},fd=0,Yc=new O,Ns=new ui,Mi=new Oe,io=new O,Tr=new O,dd=new O,pd=new ui,qc=new O(1,0,0),Zc=new O(0,1,0),$c=new O(0,0,1),md={type:"added"},gd={type:"removed"},Sa={type:"childadded",child:null},Ea={type:"childremoved",child:null},un=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:fd++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new O,e=new fi,i=new ui,s=new O(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new re}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.multiply(Ns),this}rotateOnWorldAxis(t,e){return Ns.setFromAxisAngle(t,e),this.quaternion.premultiply(Ns),this}rotateX(t){return this.rotateOnAxis(qc,t)}rotateY(t){return this.rotateOnAxis(Zc,t)}rotateZ(t){return this.rotateOnAxis($c,t)}translateOnAxis(t,e){return Yc.copy(t).applyQuaternion(this.quaternion),this.position.add(Yc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(qc,t)}translateY(t){return this.translateOnAxis(Zc,t)}translateZ(t){return this.translateOnAxis($c,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?io.copy(t):io.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Tr,io,this.up):Mi.lookAt(io,Tr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Ns.setFromRotationMatrix(Mi),this.quaternion.premultiply(Ns.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(md),Sa.child=t,this.dispatchEvent(Sa),Sa.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(gd),Ea.child=t,this.dispatchEvent(Ea),Ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,dd),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,pd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,u=l.length;h<u;h++){let f=l[h];r(t.shapes,f)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),u=a(t.images),f=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),f.length>0&&(i.shapes=f),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let h in o){let u=o[h];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};un.DEFAULT_UP=new O(0,1,0);un.DEFAULT_MATRIX_AUTO_UPDATE=!0;un.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Jn=new O,bi=new O,wa=new O,Si=new O,Us=new O,Bs=new O,Jc=new O,Aa=new O,Ta=new O,Ca=new O,ds=class n{constructor(t=new O,e=new O,i=new O){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Jn.subVectors(t,e),s.cross(Jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Jn.subVectors(s,e),bi.subVectors(i,e),wa.subVectors(t,e);let a=Jn.dot(Jn),o=Jn.dot(bi),l=Jn.dot(wa),h=bi.dot(bi),u=bi.dot(wa),f=a*h-o*o;if(f===0)return r.set(0,0,0),null;let d=1/f,p=(h*l-o*u)*d,x=(a*u-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Si)===null?!1:Si.x>=0&&Si.y>=0&&Si.x+Si.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,Si)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Si.x),l.addScaledVector(a,Si.y),l.addScaledVector(o,Si.z),l)}static isFrontFacing(t,e,i,s){return Jn.subVectors(i,e),bi.subVectors(t,e),Jn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),Jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Us.subVectors(s,i),Bs.subVectors(r,i),Aa.subVectors(t,i);let l=Us.dot(Aa),h=Bs.dot(Aa);if(l<=0&&h<=0)return e.copy(i);Ta.subVectors(t,s);let u=Us.dot(Ta),f=Bs.dot(Ta);if(u>=0&&f<=u)return e.copy(s);let d=l*f-u*h;if(d<=0&&l>=0&&u<=0)return a=l/(l-u),e.copy(i).addScaledVector(Us,a);Ca.subVectors(t,r);let p=Us.dot(Ca),x=Bs.dot(Ca);if(x>=0&&p<=x)return e.copy(r);let v=p*h-l*x;if(v<=0&&h>=0&&x<=0)return o=h/(h-x),e.copy(i).addScaledVector(Bs,o);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Jc.subVectors(r,s),o=(f-u)/(f-u+(p-x)),e.copy(s).addScaledVector(Jc,o);let m=1/(g+v+d);return a=v*m,o=d*m,e.copy(i).addScaledVector(Us,a).addScaledVector(Bs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Xh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},so={h:0,s:0,l:0};function Ra(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var qt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=nn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=sd(t,1),e=En(e,0,1),i=En(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ra(a,r,t+1/3),this.g=Ra(a,r,t),this.b=Ra(a,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=nn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=nn){let i=Xh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Qs(t.r),this.g=Qs(t.g),this.b=Qs(t.b),this}copyLinearToSRGB(t){return this.r=ma(t.r),this.g=ma(t.g),this.b=ma(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=nn){return be.fromWorkingColorSpace(hn.copy(this),t),Math.round(En(hn.r*255,0,255))*65536+Math.round(En(hn.g*255,0,255))*256+Math.round(En(hn.b*255,0,255))}getHexString(t=nn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(hn.copy(this),e);let i=hn.r,s=hn.g,r=hn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,h,u=(o+a)/2;if(o===a)l=0,h=0;else{let f=a-o;switch(h=u<=.5?f/(a+o):f/(2-a-o),a){case i:l=(s-r)/f+(s<r?6:0);break;case s:l=(r-i)/f+2;break;case r:l=(i-s)/f+4;break}l/=6}return t.h=l,t.s=h,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(hn.copy(this),e),t.r=hn.r,t.g=hn.g,t.b=hn.b,t}getStyle(t=nn){be.fromWorkingColorSpace(hn.copy(this),t);let e=hn.r,i=hn.g,s=hn.b;return t!==nn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(so);let i=da(Oi.h,so.h,e),s=da(Oi.s,so.s,e),r=da(Oi.l,so.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new qt;qt.NAMES=Xh;var xd=0,$i=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:xd++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=js,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=ka,this.blendDst=Ha,this.blendEquation=hs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qt(0,0,0),this.blendAlpha=0,this.depthFunc=bo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Uc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Fs,this.stencilZFail=Fs,this.stencilZPass=Fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==js&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==ka&&(i.blendSrc=this.blendSrc),this.blendDst!==Ha&&(i.blendDst=this.blendDst),this.blendEquation!==hs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==bo&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Uc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ti=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Xe=new O,ro=new Zt,an=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Wh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ro.fromBufferAttribute(this,e),ro.applyMatrix3(t),this.setXY(e,ro.x,ro.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix3(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyMatrix4(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.applyNormalMatrix(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Xe.fromBufferAttribute(this,e),Xe.transformDirection(t),this.setXYZ(e,Xe.x,Xe.y,Xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=hi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=hi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=hi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=hi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ya&&(t.usage=this.usage),t}};var Do=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var zo=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Pn=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},_d=0,Hn=new Oe,Fa=new un,Os=new O,Fn=new gs,Cr=new gs,en=new O,ei=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:_d++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Gh(t)?zo:Do)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new re().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Hn.makeRotationFromQuaternion(t),this.applyMatrix4(Hn),this}rotateX(t){return Hn.makeRotationX(t),this.applyMatrix4(Hn),this}rotateY(t){return Hn.makeRotationY(t),this.applyMatrix4(Hn),this}rotateZ(t){return Hn.makeRotationZ(t),this.applyMatrix4(Hn),this}translate(t,e,i){return Hn.makeTranslation(t,e,i),this.applyMatrix4(Hn),this}scale(t,e,i){return Hn.makeScale(t,e,i),this.applyMatrix4(Hn),this}lookAt(t){return Fa.lookAt(t),Fa.updateMatrix(),this.applyMatrix4(Fa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Os).negate(),this.translate(Os.x,Os.y,Os.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Pn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new O(-1/0,-1/0,-1/0),new O(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Fn.setFromBufferAttribute(r),this.morphTargetsRelative?(en.addVectors(this.boundingBox.min,Fn.min),this.boundingBox.expandByPoint(en),en.addVectors(this.boundingBox.max,Fn.max),this.boundingBox.expandByPoint(en)):(this.boundingBox.expandByPoint(Fn.min),this.boundingBox.expandByPoint(Fn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Dr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new O,1/0);return}if(t){let i=this.boundingSphere.center;if(Fn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(en.addVectors(Fn.min,Cr.min),Fn.expandByPoint(en),en.addVectors(Fn.max,Cr.max),Fn.expandByPoint(en)):(Fn.expandByPoint(Cr.min),Fn.expandByPoint(Cr.max))}Fn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)en.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(en));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)en.fromBufferAttribute(o,h),l&&(Os.fromBufferAttribute(t,h),en.add(Os)),s=Math.max(s,i.distanceToSquared(en))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let B=0;B<i.count;B++)o[B]=new O,l[B]=new O;let h=new O,u=new O,f=new O,d=new Zt,p=new Zt,x=new Zt,v=new O,g=new O;function m(B,Q,w){h.fromBufferAttribute(i,B),u.fromBufferAttribute(i,Q),f.fromBufferAttribute(i,w),d.fromBufferAttribute(r,B),p.fromBufferAttribute(r,Q),x.fromBufferAttribute(r,w),u.sub(h),f.sub(h),p.sub(d),x.sub(d);let z=1/(p.x*x.y-x.x*p.y);isFinite(z)&&(v.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(z),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(z),o[B].add(v),o[Q].add(v),o[w].add(v),l[B].add(g),l[Q].add(g),l[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let B=0,Q=C.length;B<Q;++B){let w=C[B],z=w.start,nt=w.count;for(let ot=z,D=z+nt;ot<D;ot+=3)m(t.getX(ot+0),t.getX(ot+1),t.getX(ot+2))}let M=new O,R=new O,F=new O,P=new O;function I(B){F.fromBufferAttribute(s,B),P.copy(F);let Q=o[B];M.copy(Q),M.sub(F.multiplyScalar(F.dot(Q))).normalize(),R.crossVectors(P,Q);let z=R.dot(l[B])<0?-1:1;a.setXYZW(B,M.x,M.y,M.z,z)}for(let B=0,Q=C.length;B<Q;++B){let w=C[B],z=w.start,nt=w.count;for(let ot=z,D=z+nt;ot<D;ot+=3)I(t.getX(ot+0)),I(t.getX(ot+1)),I(t.getX(ot+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new O,r=new O,a=new O,o=new O,l=new O,h=new O,u=new O,f=new O;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),v=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(u),l.add(u),h.add(u),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),u.subVectors(a,r),f.subVectors(s,r),u.cross(f),i.setXYZ(d+0,u.x,u.y,u.z),i.setXYZ(d+1,u.x,u.y,u.z),i.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)en.fromBufferAttribute(t,e),en.normalize(),t.setXYZ(e,en.x,en.y,en.z)}toNonIndexed(){function t(o,l){let h=o.array,u=o.itemSize,f=o.normalized,d=new h.constructor(l.length*u),p=0,x=0;for(let v=0,g=l.length;v<g;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*u;for(let m=0;m<u;m++)d[x++]=h[p++]}return new an(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let u=0,f=h.length;u<f;u++){let d=h[u],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let h=i[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],u=[];for(let f=0,d=h.length;f<d;f++){let p=h[f];u.push(p.toJSON(t.data))}u.length>0&&(s[l]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],f=r[h];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let f=a[h];this.addGroup(f.start,f.count,f.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new Oe,rs=new Lo,oo=new Dr,jc=new O,ks=new O,Hs=new O,Vs=new O,Pa=new O,ao=new O,lo=new Zt,co=new Zt,ho=new Zt,Qc=new O,th=new O,eh=new O,uo=new O,fo=new O,Ue=class extends un{constructor(t=new ei,e=new ti){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){ao.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let u=o[l],f=r[l];u!==0&&(Pa.fromBufferAttribute(f,t),a?ao.addScaledVector(Pa,u):ao.addScaledVector(Pa.sub(e),u))}e.add(ao)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),oo.copy(i.boundingSphere),oo.applyMatrix4(r),rs.copy(t.ray).recast(t.near),!(oo.containsPoint(rs.origin)===!1&&(rs.intersectSphere(oo,jc)===null||rs.origin.distanceToSquared(jc)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),rs.copy(t.ray).applyMatrix4(Kc),!(i.boundingBox!==null&&rs.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,rs)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,f=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],C=Math.max(g.start,p.start),M=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let R=C,F=M;R<F;R+=3){let P=o.getX(R),I=o.getX(R+1),B=o.getX(R+2);s=po(this,m,t,i,h,u,f,P,I,B),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let C=o.getX(g),M=o.getX(g+1),R=o.getX(g+2);s=po(this,a,t,i,h,u,f,C,M,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,v=d.length;x<v;x++){let g=d[x],m=a[g.materialIndex],C=Math.max(g.start,p.start),M=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let R=C,F=M;R<F;R+=3){let P=R,I=R+1,B=R+2;s=po(this,m,t,i,h,u,f,P,I,B),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let g=x,m=v;g<m;g+=3){let C=g,M=g+1,R=g+2;s=po(this,a,t,i,h,u,f,C,M,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function yd(n,t,e,i,s,r,a,o){let l;if(t.side===wn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===qi,o),l===null)return null;fo.copy(o),fo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(fo);return h<e.near||h>e.far?null:{distance:h,point:fo.clone(),object:n}}function po(n,t,e,i,s,r,a,o,l,h){n.getVertexPosition(o,ks),n.getVertexPosition(l,Hs),n.getVertexPosition(h,Vs);let u=yd(n,t,e,i,ks,Hs,Vs,uo);if(u){s&&(lo.fromBufferAttribute(s,o),co.fromBufferAttribute(s,l),ho.fromBufferAttribute(s,h),u.uv=ds.getInterpolation(uo,ks,Hs,Vs,lo,co,ho,new Zt)),r&&(lo.fromBufferAttribute(r,o),co.fromBufferAttribute(r,l),ho.fromBufferAttribute(r,h),u.uv1=ds.getInterpolation(uo,ks,Hs,Vs,lo,co,ho,new Zt)),a&&(Qc.fromBufferAttribute(a,o),th.fromBufferAttribute(a,l),eh.fromBufferAttribute(a,h),u.normal=ds.getInterpolation(uo,ks,Hs,Vs,Qc,th,eh,new O),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new O,materialIndex:0};ds.getNormal(ks,Hs,Vs,f.normal),u.face=f}return u}var Ln=class n extends ei{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Pn(h,3)),this.setAttribute("normal",new Pn(u,3)),this.setAttribute("uv",new Pn(f,2));function x(v,g,m,C,M,R,F,P,I,B,Q){let w=R/I,z=F/B,nt=R/2,ot=F/2,D=P/2,Y=I+1,J=B+1,tt=0,V=0,W=new O;for(let st=0;st<J;st++){let rt=st*z-ot;for(let yt=0;yt<Y;yt++){let It=yt*w-nt;W[v]=It*C,W[g]=rt*M,W[m]=D,h.push(W.x,W.y,W.z),W[v]=0,W[g]=0,W[m]=P>0?1:-1,u.push(W.x,W.y,W.z),f.push(yt/I),f.push(1-st/B),tt+=1}}for(let st=0;st<B;st++)for(let rt=0;rt<I;rt++){let yt=d+rt+Y*st,It=d+rt+Y*(st+1),K=d+(rt+1)+Y*(st+1),it=d+(rt+1)+Y*st;l.push(yt,It,it),l.push(It,K,it),V+=6}o.addGroup(p,V,Q),p+=V,d+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function sr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function xn(n){let t={};for(let e=0;e<n.length;e++){let i=sr(n[e]);for(let s in i)t[s]=i[s]}return t}function vd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Yh(n){return n.getRenderTarget()===null?n.outputColorSpace:be.workingColorSpace}var Md={clone:sr,merge:xn},bd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Sd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,di=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=bd,this.fragmentShader=Sd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=sr(t.uniforms),this.uniformsGroups=vd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},No=class extends un{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new O,nh=new Zt,ih=new Zt,_n=class extends No{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Za*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(fa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Za*2*Math.atan(Math.tan(fa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,nh,ih),e.subVectors(ih,nh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(fa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/h,s*=a.width/l,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Gs=-90,Ws=1,ja=class extends un{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new _n(Gs,Ws,t,e);s.layers=this.layers,this.add(s);let r=new _n(Gs,Ws,t,e);r.layers=this.layers,this.add(r);let a=new _n(Gs,Ws,t,e);a.layers=this.layers,this.add(a);let o=new _n(Gs,Ws,t,e);o.layers=this.layers,this.add(o);let l=new _n(Gs,Ws,t,e);l.layers=this.layers,this.add(l);let h=new _n(Gs,Ws,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Co)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,u]=this.children,f=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(f,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},Uo=class extends In{constructor(t,e,i,s,r,a,o,l,h,u){t=t!==void 0?t:[],e=e!==void 0?e:er,super(t,e,i,s,r,a,o,l,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Qa=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Uo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ln(5,5,5),r=new di({name:"CubemapFromEquirect",uniforms:sr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:wn,blending:Gi});r.uniforms.tEquirect.value=e;let a=new Ue(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Sn),new ja(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ia=new O,Ed=new O,wd=new re,Kn=class{constructor(t=new O(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ia.subVectors(i,e).cross(Ed.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ia),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||wd.getNormalMatrix(t),s=this.coplanarPoint(Ia).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},os=new Dr,mo=new O,Nr=class{constructor(t=new Kn,e=new Kn,i=new Kn,s=new Kn,r=new Kn,a=new Kn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],u=s[5],f=s[6],d=s[7],p=s[8],x=s[9],v=s[10],g=s[11],m=s[12],C=s[13],M=s[14],R=s[15];if(i[0].setComponents(l-r,d-h,g-p,R-m).normalize(),i[1].setComponents(l+r,d+h,g+p,R+m).normalize(),i[2].setComponents(l+a,d+u,g+x,R+C).normalize(),i[3].setComponents(l-a,d-u,g-x,R-C).normalize(),i[4].setComponents(l-o,d-f,g-v,R-M).normalize(),e===Ti)i[5].setComponents(l+o,d+f,g+v,R+M).normalize();else if(e===Co)i[5].setComponents(o,f,v,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),os.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),os.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(os)}intersectsSprite(t){return os.center.set(0,0,0),os.radius=.7071067811865476,os.applyMatrix4(t.matrixWorld),this.intersectsSphere(os)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(mo.x=s.normal.x>0?t.max.x:t.min.x,mo.y=s.normal.y>0?t.max.y:t.min.y,mo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(mo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function qh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Ad(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,u){let f=h.array,d=h.usage,p=f.byteLength,x=n.createBuffer();n.bindBuffer(u,x),n.bufferData(u,f,d),h.onUploadCallback();let v;if(f instanceof Float32Array)v=n.FLOAT;else if(f instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(f instanceof Int16Array)v=n.SHORT;else if(f instanceof Uint32Array)v=n.UNSIGNED_INT;else if(f instanceof Int32Array)v=n.INT;else if(f instanceof Int8Array)v=n.BYTE;else if(f instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(f instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+f);return{buffer:x,type:v,bytesPerElement:f.BYTES_PER_ELEMENT,version:h.version,size:p}}function r(h,u,f){let d=u.array,p=u._updateRange,x=u.updateRanges;if(n.bindBuffer(f,h),p.count===-1&&x.length===0&&n.bufferSubData(f,0,d),x.length!==0){for(let v=0,g=x.length;v<g;v++){let m=x[v];e?n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(f,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}u.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(f,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function l(h,u){if(h.isGLBufferAttribute){let d=i.get(h);(!d||d.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let f=i.get(h);if(f===void 0)i.set(h,s(h,u));else if(f.version<h.version){if(f.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(f.buffer,h,u),f.version=h.version}}return{get:a,remove:o,update:l}}var rr=class n extends ei{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),h=o+1,u=l+1,f=t/o,d=e/l,p=[],x=[],v=[],g=[];for(let m=0;m<u;m++){let C=m*d-a;for(let M=0;M<h;M++){let R=M*f-r;x.push(R,-C,0),v.push(0,0,1),g.push(M/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let C=0;C<o;C++){let M=C+h*m,R=C+h*(m+1),F=C+1+h*(m+1),P=C+1+h*m;p.push(M,R,P),p.push(R,F,P)}this.setIndex(p),this.setAttribute("position",new Pn(x,3)),this.setAttribute("normal",new Pn(v,3)),this.setAttribute("uv",new Pn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Td=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Cd=`#ifdef USE_ALPHAHASH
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
#endif`,Rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Pd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Id=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ld=`#ifdef USE_AOMAP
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
#endif`,Dd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,zd=`#ifdef USE_BATCHING
	attribute float batchId;
	uniform highp sampler2D batchingTexture;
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
#endif`,Nd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Ud=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Od=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,kd=`#ifdef USE_IRIDESCENCE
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
#endif`,Hd=`#ifdef USE_BUMPMAP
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
#endif`,Vd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Gd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Yd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Zd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,$d=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Jd=`#define PI 3.141592653589793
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
float luminance( const in vec3 rgb ) {
	const vec3 weights = vec3( 0.2126729, 0.7151522, 0.0721750 );
	return dot( weights, rgb );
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
} // validated`,Kd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,jd=`vec3 transformedNormal = objectNormal;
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
#endif`,Qd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ep=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,np=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",sp=`
const mat3 LINEAR_SRGB_TO_LINEAR_DISPLAY_P3 = mat3(
	vec3( 0.8224621, 0.177538, 0.0 ),
	vec3( 0.0331941, 0.9668058, 0.0 ),
	vec3( 0.0170827, 0.0723974, 0.9105199 )
);
const mat3 LINEAR_DISPLAY_P3_TO_LINEAR_SRGB = mat3(
	vec3( 1.2249401, - 0.2249404, 0.0 ),
	vec3( - 0.0420569, 1.0420571, 0.0 ),
	vec3( - 0.0196376, - 0.0786361, 1.0982735 )
);
vec4 LinearSRGBToLinearDisplayP3( in vec4 value ) {
	return vec4( value.rgb * LINEAR_SRGB_TO_LINEAR_DISPLAY_P3, value.a );
}
vec4 LinearDisplayP3ToLinearSRGB( in vec4 value ) {
	return vec4( value.rgb * LINEAR_DISPLAY_P3_TO_LINEAR_SRGB, value.a );
}
vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}
vec4 LinearToLinear( in vec4 value ) {
	return value;
}
vec4 LinearTosRGB( in vec4 value ) {
	return sRGBTransferOETF( value );
}`,rp=`#ifdef USE_ENVMAP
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
#endif`,op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,ap=`#ifdef USE_ENVMAP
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
#endif`,lp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cp=`#ifdef USE_ENVMAP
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
#endif`,hp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,up=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,dp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pp=`#ifdef USE_GRADIENTMAP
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
}`,mp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,gp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,xp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_p=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,yp=`uniform bool receiveShadow;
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
	#if defined ( LEGACY_LIGHTS )
		if ( cutoffDistance > 0.0 && decayExponent > 0.0 ) {
			return pow( saturate( - lightDistance / cutoffDistance + 1.0 ), decayExponent );
		}
		return 1.0;
	#else
		float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
		if ( cutoffDistance > 0.0 ) {
			distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
		}
		return distanceFalloff;
	#endif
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
#endif`,vp=`#ifdef USE_ENVMAP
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
#endif`,Mp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,bp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Sp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ep=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wp=`PhysicalMaterial material;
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
#endif`,Ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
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
}`,Tp=`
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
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
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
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
#endif`,Cp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Rp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ip=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Lp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Dp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Np=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Up=`#if defined( USE_POINTS_UV )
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
#endif`,Bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Op=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		objectNormal += morphNormal0 * morphTargetInfluences[ 0 ];
		objectNormal += morphNormal1 * morphTargetInfluences[ 1 ];
		objectNormal += morphNormal2 * morphTargetInfluences[ 2 ];
		objectNormal += morphNormal3 * morphTargetInfluences[ 3 ];
	#endif
#endif`,Gp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
	#endif
	#ifdef MORPHTARGETS_TEXTURE
		#ifndef USE_INSTANCING_MORPH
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
	#else
		#ifndef USE_MORPHNORMALS
			uniform float morphTargetInfluences[ 8 ];
		#else
			uniform float morphTargetInfluences[ 4 ];
		#endif
	#endif
#endif`,Wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
			if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
		}
	#else
		transformed += morphTarget0 * morphTargetInfluences[ 0 ];
		transformed += morphTarget1 * morphTargetInfluences[ 1 ];
		transformed += morphTarget2 * morphTargetInfluences[ 2 ];
		transformed += morphTarget3 * morphTargetInfluences[ 3 ];
		#ifndef USE_MORPHNORMALS
			transformed += morphTarget4 * morphTargetInfluences[ 4 ];
			transformed += morphTarget5 * morphTargetInfluences[ 5 ];
			transformed += morphTarget6 * morphTargetInfluences[ 6 ];
			transformed += morphTarget7 * morphTargetInfluences[ 7 ];
		#endif
	#endif
#endif`,Xp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Yp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,qp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Zp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$p=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Jp=`#ifdef USE_NORMALMAP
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
#endif`,Kp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,jp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Qp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,tm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,em=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,nm=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;
const vec3 PackFactors = vec3( 256. * 256. * 256., 256. * 256., 256. );
const vec4 UnpackFactors = UnpackDownscale / vec4( PackFactors, 1. );
const float ShiftRight8 = 1. / 256.;
vec4 packDepthToRGBA( const in float v ) {
	vec4 r = vec4( fract( v * PackFactors ), v );
	r.yzw -= r.xyz * ShiftRight8;	return r * PackUpscale;
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors );
}
vec2 packDepthToRG( in highp float v ) {
	return packDepthToRGBA( v ).yx;
}
float unpackRGToDepth( const in highp vec2 v ) {
	return unpackRGBAToDepth( vec4( v.xy, 0.0, 0.0 ) );
}
vec4 pack2HalfToRGBA( vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( vec4 v ) {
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
}`,im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,sm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,rm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,am=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,lm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,cm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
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
		return shadow;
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
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
		vec3 lightToPosition = shadowCoord.xyz;
		float dp = ( length( lightToPosition ) - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );		dp += shadowBias;
		vec3 bd3D = normalize( lightToPosition );
		#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
			vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
			return (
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
			return texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
		#endif
	}
#endif`,hm=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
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
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,um=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,fm=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,pm=`#ifdef USE_SKINNING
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
#endif`,mm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,gm=`#ifdef USE_SKINNING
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
#endif`,xm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_m=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,ym=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vm=`#ifndef saturate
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
vec3 OptimizedCineonToneMapping( vec3 color ) {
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
	float startCompression = 0.8 - 0.04;
	float desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min(color.r, min(color.g, color.b));
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max(color.r, max(color.g, color.b));
	if (peak < startCompression) return color;
	float d = 1. - startCompression;
	float newPeak = 1. - d * d / (peak + d - startCompression);
	color *= newPeak / peak;
	float g = 1. - 1. / (desaturation * (peak - newPeak) + 1.);
	return mix(color, vec3(1, 1, 1), g);
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,Mm=`#ifdef USE_TRANSMISSION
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
		pos, modelMatrix, viewMatrix, projectionMatrix, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,bm=`#ifdef USE_TRANSMISSION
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
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
		vec3 refractedRayExit = position + transmissionRay;
		vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
		vec2 refractionCoords = ndcPos.xy / ndcPos.w;
		refractionCoords += 1.0;
		refractionCoords /= 2.0;
		vec4 transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
		vec3 transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Em=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Tm=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Cm=`uniform sampler2D t2D;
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
}`,Rm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Pm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Im=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Lm=`#include <common>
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
}`,Dm=`#if DEPTH_PACKING == 3200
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
	#endif
}`,zm=`#define DISTANCE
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
}`,Nm=`#define DISTANCE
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
}`,Um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Bm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Om=`uniform float scale;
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
}`,km=`uniform vec3 diffuse;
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
}`,Hm=`#include <common>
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
}`,Vm=`uniform vec3 diffuse;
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
}`,Gm=`#define LAMBERT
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
}`,Wm=`#define LAMBERT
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
}`,Xm=`#define MATCAP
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
}`,Ym=`#define MATCAP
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
}`,qm=`#define NORMAL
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
}`,Zm=`#define NORMAL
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
}`,$m=`#define PHONG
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
}`,Jm=`#define PHONG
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
}`,Km=`#define STANDARD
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
}`,jm=`#define STANDARD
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
}`,Qm=`#define TOON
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
}`,t0=`#define TOON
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
}`,e0=`uniform float size;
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
}`,n0=`uniform vec3 diffuse;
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
}`,i0=`#include <common>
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
}`,s0=`uniform vec3 color;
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
}`,r0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix * vec4( 0.0, 0.0, 0.0, 1.0 );
	vec2 scale;
	scale.x = length( vec3( modelMatrix[ 0 ].x, modelMatrix[ 0 ].y, modelMatrix[ 0 ].z ) );
	scale.y = length( vec3( modelMatrix[ 1 ].x, modelMatrix[ 1 ].y, modelMatrix[ 1 ].z ) );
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
}`,o0=`uniform vec3 diffuse;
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
}`,se={alphahash_fragment:Td,alphahash_pars_fragment:Cd,alphamap_fragment:Rd,alphamap_pars_fragment:Fd,alphatest_fragment:Pd,alphatest_pars_fragment:Id,aomap_fragment:Ld,aomap_pars_fragment:Dd,batching_pars_vertex:zd,batching_vertex:Nd,begin_vertex:Ud,beginnormal_vertex:Bd,bsdfs:Od,iridescence_fragment:kd,bumpmap_pars_fragment:Hd,clipping_planes_fragment:Vd,clipping_planes_pars_fragment:Gd,clipping_planes_pars_vertex:Wd,clipping_planes_vertex:Xd,color_fragment:Yd,color_pars_fragment:qd,color_pars_vertex:Zd,color_vertex:$d,common:Jd,cube_uv_reflection_fragment:Kd,defaultnormal_vertex:jd,displacementmap_pars_vertex:Qd,displacementmap_vertex:tp,emissivemap_fragment:ep,emissivemap_pars_fragment:np,colorspace_fragment:ip,colorspace_pars_fragment:sp,envmap_fragment:rp,envmap_common_pars_fragment:op,envmap_pars_fragment:ap,envmap_pars_vertex:lp,envmap_physical_pars_fragment:vp,envmap_vertex:cp,fog_vertex:hp,fog_pars_vertex:up,fog_fragment:fp,fog_pars_fragment:dp,gradientmap_pars_fragment:pp,lightmap_fragment:mp,lightmap_pars_fragment:gp,lights_lambert_fragment:xp,lights_lambert_pars_fragment:_p,lights_pars_begin:yp,lights_toon_fragment:Mp,lights_toon_pars_fragment:bp,lights_phong_fragment:Sp,lights_phong_pars_fragment:Ep,lights_physical_fragment:wp,lights_physical_pars_fragment:Ap,lights_fragment_begin:Tp,lights_fragment_maps:Cp,lights_fragment_end:Rp,logdepthbuf_fragment:Fp,logdepthbuf_pars_fragment:Pp,logdepthbuf_pars_vertex:Ip,logdepthbuf_vertex:Lp,map_fragment:Dp,map_pars_fragment:zp,map_particle_fragment:Np,map_particle_pars_fragment:Up,metalnessmap_fragment:Bp,metalnessmap_pars_fragment:Op,morphinstance_vertex:kp,morphcolor_vertex:Hp,morphnormal_vertex:Vp,morphtarget_pars_vertex:Gp,morphtarget_vertex:Wp,normal_fragment_begin:Xp,normal_fragment_maps:Yp,normal_pars_fragment:qp,normal_pars_vertex:Zp,normal_vertex:$p,normalmap_pars_fragment:Jp,clearcoat_normal_fragment_begin:Kp,clearcoat_normal_fragment_maps:jp,clearcoat_pars_fragment:Qp,iridescence_pars_fragment:tm,opaque_fragment:em,packing:nm,premultiplied_alpha_fragment:im,project_vertex:sm,dithering_fragment:rm,dithering_pars_fragment:om,roughnessmap_fragment:am,roughnessmap_pars_fragment:lm,shadowmap_pars_fragment:cm,shadowmap_pars_vertex:hm,shadowmap_vertex:um,shadowmask_pars_fragment:fm,skinbase_vertex:dm,skinning_pars_vertex:pm,skinning_vertex:mm,skinnormal_vertex:gm,specularmap_fragment:xm,specularmap_pars_fragment:_m,tonemapping_fragment:ym,tonemapping_pars_fragment:vm,transmission_fragment:Mm,transmission_pars_fragment:bm,uv_pars_fragment:Sm,uv_pars_vertex:Em,uv_vertex:wm,worldpos_vertex:Am,background_vert:Tm,background_frag:Cm,backgroundCube_vert:Rm,backgroundCube_frag:Fm,cube_vert:Pm,cube_frag:Im,depth_vert:Lm,depth_frag:Dm,distanceRGBA_vert:zm,distanceRGBA_frag:Nm,equirect_vert:Um,equirect_frag:Bm,linedashed_vert:Om,linedashed_frag:km,meshbasic_vert:Hm,meshbasic_frag:Vm,meshlambert_vert:Gm,meshlambert_frag:Wm,meshmatcap_vert:Xm,meshmatcap_frag:Ym,meshnormal_vert:qm,meshnormal_frag:Zm,meshphong_vert:$m,meshphong_frag:Jm,meshphysical_vert:Km,meshphysical_frag:jm,meshtoon_vert:Qm,meshtoon_frag:t0,points_vert:e0,points_frag:n0,shadow_vert:i0,shadow_frag:s0,sprite_vert:r0,sprite_frag:o0},mt={common:{diffuse:{value:new qt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new re}},envmap:{envMap:{value:null},envMapRotation:{value:new re},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new re}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new re}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new re},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new re},normalScale:{value:new Zt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new re},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new re}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new re}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new re}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0},uvTransform:{value:new re}},sprite:{diffuse:{value:new qt(16777215)},opacity:{value:1},center:{value:new Zt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new re},alphaMap:{value:null},alphaMapTransform:{value:new re},alphaTest:{value:0}}},ci={basic:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:se.meshbasic_vert,fragmentShader:se.meshbasic_frag},lambert:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:se.meshlambert_vert,fragmentShader:se.meshlambert_frag},phong:{uniforms:xn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},specular:{value:new qt(1118481)},shininess:{value:30}}]),vertexShader:se.meshphong_vert,fragmentShader:se.meshphong_frag},standard:{uniforms:xn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new qt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag},toon:{uniforms:xn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new qt(0)}}]),vertexShader:se.meshtoon_vert,fragmentShader:se.meshtoon_frag},matcap:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:se.meshmatcap_vert,fragmentShader:se.meshmatcap_frag},points:{uniforms:xn([mt.points,mt.fog]),vertexShader:se.points_vert,fragmentShader:se.points_frag},dashed:{uniforms:xn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:se.linedashed_vert,fragmentShader:se.linedashed_frag},depth:{uniforms:xn([mt.common,mt.displacementmap]),vertexShader:se.depth_vert,fragmentShader:se.depth_frag},normal:{uniforms:xn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:se.meshnormal_vert,fragmentShader:se.meshnormal_frag},sprite:{uniforms:xn([mt.sprite,mt.fog]),vertexShader:se.sprite_vert,fragmentShader:se.sprite_frag},background:{uniforms:{uvTransform:{value:new re},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:se.background_vert,fragmentShader:se.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new re}},vertexShader:se.backgroundCube_vert,fragmentShader:se.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:se.cube_vert,fragmentShader:se.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:se.equirect_vert,fragmentShader:se.equirect_frag},distanceRGBA:{uniforms:xn([mt.common,mt.displacementmap,{referencePosition:{value:new O},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:se.distanceRGBA_vert,fragmentShader:se.distanceRGBA_frag},shadow:{uniforms:xn([mt.lights,mt.fog,{color:{value:new qt(0)},opacity:{value:1}}]),vertexShader:se.shadow_vert,fragmentShader:se.shadow_frag}};ci.physical={uniforms:xn([ci.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new re},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new re},clearcoatNormalScale:{value:new Zt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new re},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new re},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new re},sheen:{value:0},sheenColor:{value:new qt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new re},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new re},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new re},transmissionSamplerSize:{value:new Zt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new re},attenuationDistance:{value:0},attenuationColor:{value:new qt(0)},specularColor:{value:new qt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new re},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new re},anisotropyVector:{value:new Zt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new re}}]),vertexShader:se.meshphysical_vert,fragmentShader:se.meshphysical_frag};var go={r:0,b:0,g:0},as=new fi,a0=new Oe;function l0(n,t,e,i,s,r,a){let o=new qt(0),l=r===!0?0:1,h,u,f=null,d=0,p=null;function x(g,m){let C=!1,M=m.isScene===!0?m.background:null;M&&M.isTexture&&(M=(m.backgroundBlurriness>0?e:t).get(M)),M===null?v(o,l):M&&M.isColor&&(v(M,1),C=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===$o)?(u===void 0&&(u=new Ue(new Ln(1,1,1),new di({name:"BackgroundCubeMaterial",uniforms:sr(ci.backgroundCube.uniforms),vertexShader:ci.backgroundCube.vertexShader,fragmentShader:ci.backgroundCube.fragmentShader,side:wn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(F,P,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),as.copy(m.backgroundRotation),as.x*=-1,as.y*=-1,as.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),u.material.uniforms.envMap.value=M,u.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(a0.makeRotationFromEuler(as)),u.material.toneMapped=be.getTransfer(M.colorSpace)!==Pe,(f!==M||d!==M.version||p!==n.toneMapping)&&(u.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):M&&M.isTexture&&(h===void 0&&(h=new Ue(new rr(2,2),new di({name:"BackgroundMaterial",uniforms:sr(ci.background.uniforms),vertexShader:ci.background.vertexShader,fragmentShader:ci.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=M,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.toneMapped=be.getTransfer(M.colorSpace)!==Pe,M.matrixAutoUpdate===!0&&M.updateMatrix(),h.material.uniforms.uvTransform.value.copy(M.matrix),(f!==M||d!==M.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,f=M,d=M.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function v(g,m){g.getRGB(go,Yh(n)),i.buffers.color.setClear(go.r,go.g,go.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,v(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,v(o,l)},render:x}}function c0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),h=l,u=!1;function f(D,Y,J,tt,V){let W=!1;if(a){let st=v(tt,J,Y);h!==st&&(h=st,p(h.object)),W=m(D,tt,J,V),W&&C(D,tt,J,V)}else{let st=Y.wireframe===!0;(h.geometry!==tt.id||h.program!==J.id||h.wireframe!==st)&&(h.geometry=tt.id,h.program=J.id,h.wireframe=st,W=!0)}V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(W||u)&&(u=!1,B(D,Y,J,tt),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(D){return i.isWebGL2?n.bindVertexArray(D):r.bindVertexArrayOES(D)}function x(D){return i.isWebGL2?n.deleteVertexArray(D):r.deleteVertexArrayOES(D)}function v(D,Y,J){let tt=J.wireframe===!0,V=o[D.id];V===void 0&&(V={},o[D.id]=V);let W=V[Y.id];W===void 0&&(W={},V[Y.id]=W);let st=W[tt];return st===void 0&&(st=g(d()),W[tt]=st),st}function g(D){let Y=[],J=[],tt=[];for(let V=0;V<s;V++)Y[V]=0,J[V]=0,tt[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:J,attributeDivisors:tt,object:D,attributes:{},index:null}}function m(D,Y,J,tt){let V=h.attributes,W=Y.attributes,st=0,rt=J.getAttributes();for(let yt in rt)if(rt[yt].location>=0){let K=V[yt],it=W[yt];if(it===void 0&&(yt==="instanceMatrix"&&D.instanceMatrix&&(it=D.instanceMatrix),yt==="instanceColor"&&D.instanceColor&&(it=D.instanceColor)),K===void 0||K.attribute!==it||it&&K.data!==it.data)return!0;st++}return h.attributesNum!==st||h.index!==tt}function C(D,Y,J,tt){let V={},W=Y.attributes,st=0,rt=J.getAttributes();for(let yt in rt)if(rt[yt].location>=0){let K=W[yt];K===void 0&&(yt==="instanceMatrix"&&D.instanceMatrix&&(K=D.instanceMatrix),yt==="instanceColor"&&D.instanceColor&&(K=D.instanceColor));let it={};it.attribute=K,K&&K.data&&(it.data=K.data),V[yt]=it,st++}h.attributes=V,h.attributesNum=st,h.index=tt}function M(){let D=h.newAttributes;for(let Y=0,J=D.length;Y<J;Y++)D[Y]=0}function R(D){F(D,0)}function F(D,Y){let J=h.newAttributes,tt=h.enabledAttributes,V=h.attributeDivisors;J[D]=1,tt[D]===0&&(n.enableVertexAttribArray(D),tt[D]=1),V[D]!==Y&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](D,Y),V[D]=Y)}function P(){let D=h.newAttributes,Y=h.enabledAttributes;for(let J=0,tt=Y.length;J<tt;J++)Y[J]!==D[J]&&(n.disableVertexAttribArray(J),Y[J]=0)}function I(D,Y,J,tt,V,W,st){st===!0?n.vertexAttribIPointer(D,Y,J,V,W):n.vertexAttribPointer(D,Y,J,tt,V,W)}function B(D,Y,J,tt){if(i.isWebGL2===!1&&(D.isInstancedMesh||tt.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let V=tt.attributes,W=J.getAttributes(),st=Y.defaultAttributeValues;for(let rt in W){let yt=W[rt];if(yt.location>=0){let It=V[rt];if(It===void 0&&(rt==="instanceMatrix"&&D.instanceMatrix&&(It=D.instanceMatrix),rt==="instanceColor"&&D.instanceColor&&(It=D.instanceColor)),It!==void 0){let K=It.normalized,it=It.itemSize,Mt=e.get(It);if(Mt===void 0)continue;let kt=Mt.buffer,St=Mt.type,bt=Mt.bytesPerElement,me=i.isWebGL2===!0&&(St===n.INT||St===n.UNSIGNED_INT||It.gpuType===Dh);if(It.isInterleavedBufferAttribute){let Xt=It.data,H=Xt.stride,He=It.offset;if(Xt.isInstancedInterleavedBuffer){for(let zt=0;zt<yt.locationSize;zt++)F(yt.location+zt,Xt.meshPerAttribute);D.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=Xt.meshPerAttribute*Xt.count)}else for(let zt=0;zt<yt.locationSize;zt++)R(yt.location+zt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let zt=0;zt<yt.locationSize;zt++)I(yt.location+zt,it/yt.locationSize,St,K,H*bt,(He+it/yt.locationSize*zt)*bt,me)}else{if(It.isInstancedBufferAttribute){for(let Xt=0;Xt<yt.locationSize;Xt++)F(yt.location+Xt,It.meshPerAttribute);D.isInstancedMesh!==!0&&tt._maxInstanceCount===void 0&&(tt._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Xt=0;Xt<yt.locationSize;Xt++)R(yt.location+Xt);n.bindBuffer(n.ARRAY_BUFFER,kt);for(let Xt=0;Xt<yt.locationSize;Xt++)I(yt.location+Xt,it/yt.locationSize,St,K,it*bt,it/yt.locationSize*Xt*bt,me)}}else if(st!==void 0){let K=st[rt];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(yt.location,K);break;case 3:n.vertexAttrib3fv(yt.location,K);break;case 4:n.vertexAttrib4fv(yt.location,K);break;default:n.vertexAttrib1fv(yt.location,K)}}}}P()}function Q(){nt();for(let D in o){let Y=o[D];for(let J in Y){let tt=Y[J];for(let V in tt)x(tt[V].object),delete tt[V];delete Y[J]}delete o[D]}}function w(D){if(o[D.id]===void 0)return;let Y=o[D.id];for(let J in Y){let tt=Y[J];for(let V in tt)x(tt[V].object),delete tt[V];delete Y[J]}delete o[D.id]}function z(D){for(let Y in o){let J=o[Y];if(J[D.id]===void 0)continue;let tt=J[D.id];for(let V in tt)x(tt[V].object),delete tt[V];delete J[D.id]}}function nt(){ot(),u=!0,h!==l&&(h=l,p(h.object))}function ot(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:f,reset:nt,resetDefaultState:ot,dispose:Q,releaseStatesOfGeometry:w,releaseStatesOfProgram:z,initAttributes:M,enableAttribute:R,disableUnusedAttributes:P}}function h0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,f){n.drawArrays(r,u,f),e.update(f,r,1)}function l(u,f,d){if(d===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,u,f,d),e.update(f,r,d)}function h(u,f,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(u[x],f[x]);else{p.multiDrawArraysWEBGL(r,u,0,f,0,d);let x=0;for(let v=0;v<d;v++)x+=f[v];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=h}function u0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=d>0,R=a||t.has("OES_texture_float"),F=M&&R,P=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:f,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:v,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:C,vertexTextures:M,floatFragmentTextures:R,floatVertexTextures:F,maxSamples:P}}function f0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Kn,o=new re,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||i!==0||s;return s=d,i=f.length,p},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(f,d){e=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,v=f.clipIntersection,g=f.clipShadows,m=n.get(f);if(!s||x===null||x.length===0||r&&!g)r?u(null):h();else{let C=r?0:i,M=C*4,R=m.clippingState||null;l.value=R,R=u(x,d,M,p);for(let F=0;F!==M;++F)R[F]=e[F];m.clippingState=R,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(f,d,p,x){let v=f!==null?f.length:0,g=null;if(v!==0){if(g=l.value,x!==!0||g===null){let m=p+v*4,C=d.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<m)&&(g=new Float32Array(m));for(let M=0,R=p;M!==v;++M,R+=4)a.copy(f[M]).applyMatrix4(C,o),a.normal.toArray(g,R),g[R+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function d0(n){let t=new WeakMap;function e(a,o){return o===Va?a.mapping=er:o===Ga&&(a.mapping=nr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Va||o===Ga)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Qa(l.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Bo=class extends No{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Js=4,sh=[.125,.215,.35,.446,.526,.582],us=20,La=new Bo,rh=new qt,Da=null,za=0,Na=0,cs=(1+Math.sqrt(5))/2,Xs=1/cs,oh=[new O(1,1,1),new O(-1,1,1),new O(1,1,-1),new O(-1,1,-1),new O(0,cs,Xs),new O(0,cs,-Xs),new O(Xs,0,cs),new O(-Xs,0,cs),new O(cs,Xs,0),new O(-cs,Xs,0)],Oo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Da=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ch(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Da,za,Na),t.scissorTest=!1,xo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===er||t.mapping===nr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Da=this._renderer.getRenderTarget(),za=this._renderer.getActiveCubeFace(),Na=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Lr,format:Qn,colorSpace:Ji,depthBuffer:!1},s=ah(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=ah(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(r)),this._blurMaterial=m0(r,t,e)}return s}_compileMaterial(t){let e=new Ue(this._lodPlanes[0],t);this._renderer.compile(e,La)}_sceneToCubeUV(t,e,i,s){let o=new _n(90,1,e,i),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,f=u.autoClear,d=u.toneMapping;u.getClearColor(rh),u.toneMapping=Wi,u.autoClear=!1;let p=new ti({name:"PMREM.Background",side:wn,depthWrite:!1,depthTest:!1}),x=new Ue(new Ln,p),v=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,v=!0):(p.color.copy(rh),v=!0);for(let m=0;m<6;m++){let C=m%3;C===0?(o.up.set(0,l[m],0),o.lookAt(h[m],0,0)):C===1?(o.up.set(0,0,l[m]),o.lookAt(0,h[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,h[m]));let M=this._cubeSize;xo(s,C*M,m>2?M:0,M,M),u.setRenderTarget(s),v&&u.render(x,o),u.render(t,o)}x.geometry.dispose(),x.material.dispose(),u.toneMapping=d,u.autoClear=f,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===er||t.mapping===nr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=ch()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ue(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;xo(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,La)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=oh[(s-1)%oh.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new Ue(this._lodPlanes[s],h),d=h.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*us-1),v=r/x,g=isFinite(r)?1+Math.floor(u*v):us;g>us&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${us}`);let m=[],C=0;for(let I=0;I<us;++I){let B=I/v,Q=Math.exp(-B*B/2);m.push(Q),I===0?C+=Q:I<g&&(C+=2*Q)}for(let I=0;I<m.length;I++)m[I]=m[I]/C;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:M}=this;d.dTheta.value=x,d.mipInt.value=M-i;let R=this._sizeLods[s],F=3*R*(s>M-Js?s-M+Js:0),P=4*(this._cubeSize-R);xo(e,F,P,3*R,2*R),l.setRenderTarget(e),l.render(f,La)}};function p0(n){let t=[],e=[],i=[],s=n,r=n-Js+1+sh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Js?l=sh[a-n+Js-1]:a===0&&(l=0),i.push(l);let h=1/(o-2),u=-h,f=1+h,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,v=3,g=2,m=1,C=new Float32Array(v*x*p),M=new Float32Array(g*x*p),R=new Float32Array(m*x*p);for(let P=0;P<p;P++){let I=P%3*2/3-1,B=P>2?0:-1,Q=[I,B,0,I+2/3,B,0,I+2/3,B+1,0,I,B,0,I+2/3,B+1,0,I,B+1,0];C.set(Q,v*x*P),M.set(d,g*x*P);let w=[P,P,P,P,P,P];R.set(w,m*x*P)}let F=new ei;F.setAttribute("position",new an(C,v)),F.setAttribute("uv",new an(M,g)),F.setAttribute("faceIndex",new an(R,m)),t.push(F),s>Js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function ah(n,t,e){let i=new Ci(n,t,e);return i.texture.mapping=$o,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function xo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function m0(n,t,e){let i=new Float32Array(us),s=new O(0,1,0);return new di({name:"SphericalGaussianBlur",defines:{n:us,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function lh(){return new di({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Fl(),fragmentShader:`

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
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function ch(){return new di({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Fl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Gi,depthTest:!1,depthWrite:!1})}function Fl(){return`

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
	`}function g0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,h=l===Va||l===Ga,u=l===er||l===nr;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let f=t.get(o);return e===null&&(e=new Oo(n)),f=h?e.fromEquirectangular(o,f):e.fromCubemap(o,f),t.set(o,f),f.texture}else{if(t.has(o))return t.get(o).texture;{let f=o.image;if(h&&f&&f.height>0||u&&f&&s(f)){e===null&&(e=new Oo(n));let d=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function x0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function _0(n,t,e,i){let s={},r=new WeakMap;function a(f){let d=f.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let v=d.morphAttributes[x];for(let g=0,m=v.length;g<m;g++)t.remove(v[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(f,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(f){let d=f.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=f.morphAttributes;for(let x in p){let v=p[x];for(let g=0,m=v.length;g<m;g++)t.update(v[g],n.ARRAY_BUFFER)}}function h(f){let d=[],p=f.index,x=f.attributes.position,v=0;if(p!==null){let C=p.array;v=p.version;for(let M=0,R=C.length;M<R;M+=3){let F=C[M+0],P=C[M+1],I=C[M+2];d.push(F,P,P,I,I,F)}}else if(x!==void 0){let C=x.array;v=x.version;for(let M=0,R=C.length/3-1;M<R;M+=3){let F=M+0,P=M+1,I=M+2;d.push(F,P,P,I,I,F)}}else return;let g=new(Gh(d)?zo:Do)(d,1);g.version=v;let m=r.get(f);m&&t.remove(m),r.set(f,g)}function u(f){let d=r.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&h(f)}else h(f);return r.get(f)}return{get:o,update:l,getWireframeAttribute:u}}function y0(n,t,e,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function h(p){o=p.type,l=p.bytesPerElement}function u(p,x){n.drawElements(r,x,o,p*l),e.update(x,r,1)}function f(p,x,v){if(v===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,o,p*l,v),e.update(x,r,v)}function d(p,x,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<v;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,o,p,0,v);let m=0;for(let C=0;C<v;C++)m+=x[C];e.update(m,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=f,this.renderMultiDraw=d}function v0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function M0(n,t){return n[0]-t[0]}function b0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function S0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new sn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function l(h,u,f){let d=h.morphTargetInfluences;if(t.isWebGL2===!0){let p=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,x=p!==void 0?p.length:0,v=r.get(u);if(v===void 0||v.count!==x){let nt=function(){w.dispose(),r.delete(u),u.removeEventListener("dispose",nt)};v!==void 0&&v.texture.dispose();let g=u.morphAttributes.position!==void 0,m=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,M=u.morphAttributes.position||[],R=u.morphAttributes.normal||[],F=u.morphAttributes.color||[],P=0;g===!0&&(P=1),m===!0&&(P=2),C===!0&&(P=3);let I=u.attributes.position.count*P,B=1;I>t.maxTextureSize&&(B=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let Q=new Float32Array(I*B*4*x),w=new Io(Q,I,B,x);w.type=Ai,w.needsUpdate=!0;let z=P*4;for(let ot=0;ot<x;ot++){let D=M[ot],Y=R[ot],J=F[ot],tt=I*B*4*ot;for(let V=0;V<D.count;V++){let W=V*z;g===!0&&(a.fromBufferAttribute(D,V),Q[tt+W+0]=a.x,Q[tt+W+1]=a.y,Q[tt+W+2]=a.z,Q[tt+W+3]=0),m===!0&&(a.fromBufferAttribute(Y,V),Q[tt+W+4]=a.x,Q[tt+W+5]=a.y,Q[tt+W+6]=a.z,Q[tt+W+7]=0),C===!0&&(a.fromBufferAttribute(J,V),Q[tt+W+8]=a.x,Q[tt+W+9]=a.y,Q[tt+W+10]=a.z,Q[tt+W+11]=J.itemSize===4?a.w:1)}}v={count:x,texture:w,size:new Zt(I,B)},r.set(u,v),u.addEventListener("dispose",nt)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)f.getUniforms().setValue(n,"morphTexture",h.morphTexture,e);else{let g=0;for(let C=0;C<d.length;C++)g+=d[C];let m=u.morphTargetsRelative?1:1-g;f.getUniforms().setValue(n,"morphTargetBaseInfluence",m),f.getUniforms().setValue(n,"morphTargetInfluences",d)}f.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),f.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let p=d===void 0?0:d.length,x=i[u.id];if(x===void 0||x.length!==p){x=[];for(let M=0;M<p;M++)x[M]=[M,0];i[u.id]=x}for(let M=0;M<p;M++){let R=x[M];R[0]=M,R[1]=d[M]}x.sort(b0);for(let M=0;M<8;M++)M<p&&x[M][1]?(o[M][0]=x[M][0],o[M][1]=x[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(M0);let v=u.morphAttributes.position,g=u.morphAttributes.normal,m=0;for(let M=0;M<8;M++){let R=o[M],F=R[0],P=R[1];F!==Number.MAX_SAFE_INTEGER&&P?(v&&u.getAttribute("morphTarget"+M)!==v[F]&&u.setAttribute("morphTarget"+M,v[F]),g&&u.getAttribute("morphNormal"+M)!==g[F]&&u.setAttribute("morphNormal"+M,g[F]),s[M]=P,m+=P):(v&&u.hasAttribute("morphTarget"+M)===!0&&u.deleteAttribute("morphTarget"+M),g&&u.hasAttribute("morphNormal"+M)===!0&&u.deleteAttribute("morphNormal"+M),s[M]=0)}let C=u.morphTargetsRelative?1:1-m;f.getUniforms().setValue(n,"morphTargetBaseInfluence",C),f.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function E0(n,t,e,i){let s=new WeakMap;function r(l){let h=i.render.frame,u=l.geometry,f=t.get(l,u);if(s.get(f)!==h&&(t.update(f),s.set(f,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return f}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var ko=class extends In{constructor(t,e,i,s,r,a,o,l,h,u){if(u=u!==void 0?u:ms,u!==ms&&u!==ir)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ms&&(i=Vi),i===void 0&&u===ir&&(i=ps),super(null,s,r,a,o,l,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ye,this.minFilter=l!==void 0?l:Ye,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Zh=new In,$h=new ko(1,1);$h.compareFunction=Vh;var Jh=new Io,Kh=new Ka,jh=new Uo,hh=[],uh=[],fh=new Float32Array(16),dh=new Float32Array(9),ph=new Float32Array(4);function lr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=hh[s];if(r===void 0&&(r=new Float32Array(s),hh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Ke(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Ko(n,t){let e=uh[t];e===void 0&&(e=new Int32Array(t),uh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function w0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function A0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2fv(this.addr,t),Ke(e,t)}}function T0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Je(e,t))return;n.uniform3fv(this.addr,t),Ke(e,t)}}function C0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4fv(this.addr,t),Ke(e,t)}}function R0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;ph.set(i),n.uniformMatrix2fv(this.addr,!1,ph),Ke(e,i)}}function F0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;dh.set(i),n.uniformMatrix3fv(this.addr,!1,dh),Ke(e,i)}}function P0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Ke(e,t)}else{if(Je(e,i))return;fh.set(i),n.uniformMatrix4fv(this.addr,!1,fh),Ke(e,i)}}function I0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function L0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2iv(this.addr,t),Ke(e,t)}}function D0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3iv(this.addr,t),Ke(e,t)}}function z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4iv(this.addr,t),Ke(e,t)}}function N0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Je(e,t))return;n.uniform2uiv(this.addr,t),Ke(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Je(e,t))return;n.uniform3uiv(this.addr,t),Ke(e,t)}}function O0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Je(e,t))return;n.uniform4uiv(this.addr,t),Ke(e,t)}}function k0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?$h:Zh;e.setTexture2D(t||r,s)}function H0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Kh,s)}function V0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||jh,s)}function G0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Jh,s)}function W0(n){switch(n){case 5126:return w0;case 35664:return A0;case 35665:return T0;case 35666:return C0;case 35674:return R0;case 35675:return F0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return z0;case 5125:return N0;case 36294:return U0;case 36295:return B0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return G0}}function X0(n,t){n.uniform1fv(this.addr,t)}function Y0(n,t){let e=lr(t,this.size,2);n.uniform2fv(this.addr,e)}function q0(n,t){let e=lr(t,this.size,3);n.uniform3fv(this.addr,e)}function Z0(n,t){let e=lr(t,this.size,4);n.uniform4fv(this.addr,e)}function $0(n,t){let e=lr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function J0(n,t){let e=lr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function K0(n,t){let e=lr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function j0(n,t){n.uniform1iv(this.addr,t)}function Q0(n,t){n.uniform2iv(this.addr,t)}function tg(n,t){n.uniform3iv(this.addr,t)}function eg(n,t){n.uniform4iv(this.addr,t)}function ng(n,t){n.uniform1uiv(this.addr,t)}function ig(n,t){n.uniform2uiv(this.addr,t)}function sg(n,t){n.uniform3uiv(this.addr,t)}function rg(n,t){n.uniform4uiv(this.addr,t)}function og(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Zh,r[a])}function ag(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Kh,r[a])}function lg(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||jh,r[a])}function cg(n,t,e){let i=this.cache,s=t.length,r=Ko(e,s);Je(i,r)||(n.uniform1iv(this.addr,r),Ke(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Jh,r[a])}function hg(n){switch(n){case 5126:return X0;case 35664:return Y0;case 35665:return q0;case 35666:return Z0;case 35674:return $0;case 35675:return J0;case 35676:return K0;case 5124:case 35670:return j0;case 35667:case 35671:return Q0;case 35668:case 35672:return tg;case 35669:case 35673:return eg;case 5125:return ng;case 36294:return ig;case 36295:return sg;case 36296:return rg;case 35678:case 36198:case 36298:case 36306:case 35682:return og;case 35679:case 36299:case 36307:return ag;case 35680:case 36300:case 36308:case 36293:return lg;case 36289:case 36303:case 36311:case 36292:return cg}}var tl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=W0(e.type)}},el=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=hg(e.type)}},nl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ua=/(\w+)(\])?(\[|\.)?/g;function mh(n,t){n.seq.push(t),n.map[t.id]=t}function ug(n,t,e){let i=n.name,s=i.length;for(Ua.lastIndex=0;;){let r=Ua.exec(i),a=Ua.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){mh(e,h===void 0?new tl(o,n,t):new el(o,n,t));break}else{let f=e.map[o];f===void 0&&(f=new nl(o),mh(e,f)),e=f}}}var tr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ug(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function gh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var fg=37297,dg=0;function pg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function mg(n){let t=be.getPrimaries(be.workingColorSpace),e=be.getPrimaries(n),i;switch(t===e?i="":t===To&&e===Ao?i="LinearDisplayP3ToLinearSRGB":t===Ao&&e===To&&(i="LinearSRGBToLinearDisplayP3"),n){case Ji:case Jo:return[i,"LinearTransferOETF"];case nn:case Rl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function xh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+pg(n.getShaderSource(t),a)}else return s}function gg(n,t){let e=mg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function xg(n,t){let e;switch(t){case Lf:e="Linear";break;case Df:e="Reinhard";break;case zf:e="OptimizedCineon";break;case Nf:e="ACESFilmic";break;case Bf:e="AgX";break;case Of:e="Neutral";break;case Uf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function _g(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ks).join(`
`)}function yg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ks).join(`
`)}function vg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ks(n){return n!==""}function _h(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function yh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var bg=/^[ \t]*#include +<([\w\d./]+)>/gm;function il(n){return n.replace(bg,Eg)}var Sg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Eg(n,t){let e=se[t];if(e===void 0){let i=Sg.get(t);if(i!==void 0)e=se[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return il(e)}var wg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(n){return n.replace(wg,Ag)}function Ag(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Mh(n){let t=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	`;return n.isWebGL2&&(t+=`precision ${n.precision} sampler3D;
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
		`),n.precision==="highp"?t+=`
#define HIGH_PRECISION`:n.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Tg(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Ih?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Al?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ei&&(t="SHADOWMAP_TYPE_VSM"),t}function Cg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case er:case nr:t="ENVMAP_TYPE_CUBE";break;case $o:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Rg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case nr:t="ENVMAP_MODE_REFRACTION";break}return t}function Fg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Tl:t="ENVMAP_BLENDING_MULTIPLY";break;case Pf:t="ENVMAP_BLENDING_MIX";break;case If:t="ENVMAP_BLENDING_ADD";break}return t}function Pg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Ig(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=Tg(e),h=Cg(e),u=Rg(e),f=Fg(e),d=Pg(e),p=e.isWebGL2?"":_g(e),x=yg(e),v=vg(r),g=s.createProgram(),m,C,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ks).join(`
`),m.length>0&&(m+=`
`),C=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Ks).join(`
`),C.length>0&&(C+=`
`)):(m=[Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ks).join(`
`),C=[p,Mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?se.tonemapping_pars_fragment:"",e.toneMapping!==Wi?xg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",se.colorspace_pars_fragment,gg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ks).join(`
`)),a=il(a),a=_h(a,e),a=yh(a,e),o=il(o),o=_h(o,e),o=yh(o,e),a=vh(a),o=vh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Bc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Bc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let R=M+m+a,F=M+C+o,P=gh(s,s.VERTEX_SHADER,R),I=gh(s,s.FRAGMENT_SHADER,F);s.attachShader(g,P),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function B(nt){if(n.debug.checkShaderErrors){let ot=s.getProgramInfoLog(g).trim(),D=s.getShaderInfoLog(P).trim(),Y=s.getShaderInfoLog(I).trim(),J=!0,tt=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(J=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,P,I);else{let V=xh(s,P,"vertex"),W=xh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+nt.name+`
Material Type: `+nt.type+`

Program Info Log: `+ot+`
`+V+`
`+W)}else ot!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ot):(D===""||Y==="")&&(tt=!1);tt&&(nt.diagnostics={runnable:J,programLog:ot,vertexShader:{log:D,prefix:m},fragmentShader:{log:Y,prefix:C}})}s.deleteShader(P),s.deleteShader(I),Q=new tr(s,g),w=Mg(s,g)}let Q;this.getUniforms=function(){return Q===void 0&&B(this),Q};let w;this.getAttributes=function(){return w===void 0&&B(this),w};let z=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return z===!1&&(z=s.getProgramParameter(g,fg)),z},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=dg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=P,this.fragmentShader=I,this}var Lg=0,sl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new rl(t),e.set(t,i)),i}},rl=class{constructor(t){this.id=Lg++,this.code=t,this.usedTimes=0}};function Dg(n,t,e,i,s,r,a){let o=new zr,l=new sl,h=new Set,u=[],f=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,x=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return h.add(w),w===0?"uv":`uv${w}`}function m(w,z,nt,ot,D){let Y=ot.fog,J=D.geometry,tt=w.isMeshStandardMaterial?ot.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||tt),W=V&&V.mapping===$o?V.image.height:null,st=v[w.type];w.precision!==null&&(x=s.getMaxPrecision(w.precision),x!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",x,"instead."));let rt=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,yt=rt!==void 0?rt.length:0,It=0;J.morphAttributes.position!==void 0&&(It=1),J.morphAttributes.normal!==void 0&&(It=2),J.morphAttributes.color!==void 0&&(It=3);let K,it,Mt,kt;if(st){let ve=ci[st];K=ve.vertexShader,it=ve.fragmentShader}else K=w.vertexShader,it=w.fragmentShader,l.update(w),Mt=l.getVertexShaderID(w),kt=l.getFragmentShaderID(w);let St=n.getRenderTarget(),bt=D.isInstancedMesh===!0,me=D.isBatchedMesh===!0,Xt=!!w.map,H=!!w.matcap,He=!!V,zt=!!w.aoMap,ee=!!w.lightMap,Bt=!!w.bumpMap,he=!!w.normalMap,$t=!!w.displacementMap,ie=!!w.emissiveMap,ze=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,j=w.clearcoat>0,et=w.iridescence>0,lt=w.sheen>0,at=w.transmission>0,Ht=S&&!!w.anisotropyMap,Rt=j&&!!w.clearcoatMap,dt=j&&!!w.clearcoatNormalMap,xt=j&&!!w.clearcoatRoughnessMap,Jt=et&&!!w.iridescenceMap,ht=et&&!!w.iridescenceThicknessMap,Be=lt&&!!w.sheenColorMap,ne=lt&&!!w.sheenRoughnessMap,Et=!!w.specularMap,wt=!!w.specularColorMap,At=!!w.specularIntensityMap,ue=at&&!!w.transmissionMap,Kt=at&&!!w.thicknessMap,ge=!!w.gradientMap,U=!!w.alphaMap,gt=w.alphaTest>0,X=!!w.alphaHash,ft=!!w.extensions,_t=Wi;w.toneMapped&&(St===null||St.isXRRenderTarget===!0)&&(_t=n.toneMapping);let ae={isWebGL2:f,shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:it,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:kt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:x,batching:me,instancing:bt,instancingColor:bt&&D.instanceColor!==null,instancingMorph:bt&&D.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:St===null?n.outputColorSpace:St.isXRRenderTarget===!0?St.texture.colorSpace:Ji,alphaToCoverage:!!w.alphaToCoverage,map:Xt,matcap:H,envMap:He,envMapMode:He&&V.mapping,envMapCubeUVHeight:W,aoMap:zt,lightMap:ee,bumpMap:Bt,normalMap:he,displacementMap:p&&$t,emissiveMap:ie,normalMapObjectSpace:he&&w.normalMapType===Jf,normalMapTangentSpace:he&&w.normalMapType===Hh,metalnessMap:ze,roughnessMap:L,anisotropy:S,anisotropyMap:Ht,clearcoat:j,clearcoatMap:Rt,clearcoatNormalMap:dt,clearcoatRoughnessMap:xt,iridescence:et,iridescenceMap:Jt,iridescenceThicknessMap:ht,sheen:lt,sheenColorMap:Be,sheenRoughnessMap:ne,specularMap:Et,specularColorMap:wt,specularIntensityMap:At,transmission:at,transmissionMap:ue,thicknessMap:Kt,gradientMap:ge,opaque:w.transparent===!1&&w.blending===js&&w.alphaToCoverage===!1,alphaMap:U,alphaTest:gt,alphaHash:X,combine:w.combine,mapUv:Xt&&g(w.map.channel),aoMapUv:zt&&g(w.aoMap.channel),lightMapUv:ee&&g(w.lightMap.channel),bumpMapUv:Bt&&g(w.bumpMap.channel),normalMapUv:he&&g(w.normalMap.channel),displacementMapUv:$t&&g(w.displacementMap.channel),emissiveMapUv:ie&&g(w.emissiveMap.channel),metalnessMapUv:ze&&g(w.metalnessMap.channel),roughnessMapUv:L&&g(w.roughnessMap.channel),anisotropyMapUv:Ht&&g(w.anisotropyMap.channel),clearcoatMapUv:Rt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ht&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Be&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(w.sheenRoughnessMap.channel),specularMapUv:Et&&g(w.specularMap.channel),specularColorMapUv:wt&&g(w.specularColorMap.channel),specularIntensityMapUv:At&&g(w.specularIntensityMap.channel),transmissionMapUv:ue&&g(w.transmissionMap.channel),thicknessMapUv:Kt&&g(w.thicknessMap.channel),alphaMapUv:U&&g(w.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(he||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:D.isPoints===!0&&!!J.attributes.uv&&(Xt||U),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:D.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:It,numDirLights:z.directional.length,numPointLights:z.point.length,numSpotLights:z.spot.length,numSpotLightMaps:z.spotLightMap.length,numRectAreaLights:z.rectArea.length,numHemiLights:z.hemi.length,numDirLightShadows:z.directionalShadowMap.length,numPointLightShadows:z.pointShadowMap.length,numSpotLightShadows:z.spotShadowMap.length,numSpotLightShadowsWithMaps:z.numSpotLightShadowsWithMaps,numLightProbes:z.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&nt.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Xt&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wi,flipSided:w.side===wn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:ft&&w.extensions.derivatives===!0,extensionFragDepth:ft&&w.extensions.fragDepth===!0,extensionDrawBuffers:ft&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:ft&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ft&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ft&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:f||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:f||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:f||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ae.vertexUv1s=h.has(1),ae.vertexUv2s=h.has(2),ae.vertexUv3s=h.has(3),h.clear(),ae}function C(w){let z=[];if(w.shaderID?z.push(w.shaderID):(z.push(w.customVertexShaderID),z.push(w.customFragmentShaderID)),w.defines!==void 0)for(let nt in w.defines)z.push(nt),z.push(w.defines[nt]);return w.isRawShaderMaterial===!1&&(M(z,w),R(z,w),z.push(n.outputColorSpace)),z.push(w.customProgramCacheKey),z.join()}function M(w,z){w.push(z.precision),w.push(z.outputColorSpace),w.push(z.envMapMode),w.push(z.envMapCubeUVHeight),w.push(z.mapUv),w.push(z.alphaMapUv),w.push(z.lightMapUv),w.push(z.aoMapUv),w.push(z.bumpMapUv),w.push(z.normalMapUv),w.push(z.displacementMapUv),w.push(z.emissiveMapUv),w.push(z.metalnessMapUv),w.push(z.roughnessMapUv),w.push(z.anisotropyMapUv),w.push(z.clearcoatMapUv),w.push(z.clearcoatNormalMapUv),w.push(z.clearcoatRoughnessMapUv),w.push(z.iridescenceMapUv),w.push(z.iridescenceThicknessMapUv),w.push(z.sheenColorMapUv),w.push(z.sheenRoughnessMapUv),w.push(z.specularMapUv),w.push(z.specularColorMapUv),w.push(z.specularIntensityMapUv),w.push(z.transmissionMapUv),w.push(z.thicknessMapUv),w.push(z.combine),w.push(z.fogExp2),w.push(z.sizeAttenuation),w.push(z.morphTargetsCount),w.push(z.morphAttributeCount),w.push(z.numDirLights),w.push(z.numPointLights),w.push(z.numSpotLights),w.push(z.numSpotLightMaps),w.push(z.numHemiLights),w.push(z.numRectAreaLights),w.push(z.numDirLightShadows),w.push(z.numPointLightShadows),w.push(z.numSpotLightShadows),w.push(z.numSpotLightShadowsWithMaps),w.push(z.numLightProbes),w.push(z.shadowMapType),w.push(z.toneMapping),w.push(z.numClippingPlanes),w.push(z.numClipIntersection),w.push(z.depthPacking)}function R(w,z){o.disableAll(),z.isWebGL2&&o.enable(0),z.supportsVertexTextures&&o.enable(1),z.instancing&&o.enable(2),z.instancingColor&&o.enable(3),z.instancingMorph&&o.enable(4),z.matcap&&o.enable(5),z.envMap&&o.enable(6),z.normalMapObjectSpace&&o.enable(7),z.normalMapTangentSpace&&o.enable(8),z.clearcoat&&o.enable(9),z.iridescence&&o.enable(10),z.alphaTest&&o.enable(11),z.vertexColors&&o.enable(12),z.vertexAlphas&&o.enable(13),z.vertexUv1s&&o.enable(14),z.vertexUv2s&&o.enable(15),z.vertexUv3s&&o.enable(16),z.vertexTangents&&o.enable(17),z.anisotropy&&o.enable(18),z.alphaHash&&o.enable(19),z.batching&&o.enable(20),w.push(o.mask),o.disableAll(),z.fog&&o.enable(0),z.useFog&&o.enable(1),z.flatShading&&o.enable(2),z.logarithmicDepthBuffer&&o.enable(3),z.skinning&&o.enable(4),z.morphTargets&&o.enable(5),z.morphNormals&&o.enable(6),z.morphColors&&o.enable(7),z.premultipliedAlpha&&o.enable(8),z.shadowMapEnabled&&o.enable(9),z.useLegacyLights&&o.enable(10),z.doubleSided&&o.enable(11),z.flipSided&&o.enable(12),z.useDepthPacking&&o.enable(13),z.dithering&&o.enable(14),z.transmission&&o.enable(15),z.sheen&&o.enable(16),z.opaque&&o.enable(17),z.pointsUvs&&o.enable(18),z.decodeVideoTexture&&o.enable(19),z.alphaToCoverage&&o.enable(20),w.push(o.mask)}function F(w){let z=v[w.type],nt;if(z){let ot=ci[z];nt=Md.clone(ot.uniforms)}else nt=w.uniforms;return nt}function P(w,z){let nt;for(let ot=0,D=u.length;ot<D;ot++){let Y=u[ot];if(Y.cacheKey===z){nt=Y,++nt.usedTimes;break}}return nt===void 0&&(nt=new Ig(n,z,w,r),u.push(nt)),nt}function I(w){if(--w.usedTimes===0){let z=u.indexOf(w);u[z]=u[u.length-1],u.pop(),w.destroy()}}function B(w){l.remove(w)}function Q(){l.dispose()}return{getParameters:m,getProgramCacheKey:C,getUniforms:F,acquireProgram:P,releaseProgram:I,releaseShaderCache:B,programs:u,dispose:Q}}function zg(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Ng(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function bh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Sh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(f,d,p,x,v,g){let m=n[t];return m===void 0?(m={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:v,group:g},n[t]=m):(m.id=f.id,m.object=f,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=f.renderOrder,m.z=v,m.group=g),t++,m}function o(f,d,p,x,v,g){let m=a(f,d,p,x,v,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(f,d,p,x,v,g){let m=a(f,d,p,x,v,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function h(f,d){e.length>1&&e.sort(f||Ng),i.length>1&&i.sort(d||bh),s.length>1&&s.sort(d||bh)}function u(){for(let f=t,d=n.length;f<d;f++){let p=n[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:u,sort:h}}function Ug(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Sh,n.set(i,[a])):s>=r.length?(a=new Sh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Bg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new O,color:new qt};break;case"SpotLight":e={position:new O,direction:new O,color:new qt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new O,color:new qt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new O,skyColor:new qt,groundColor:new qt};break;case"RectAreaLight":e={color:new qt,position:new O,halfWidth:new O,halfHeight:new O};break}return n[t.id]=e,e}}}function Og(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Zt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var kg=0;function Hg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Vg(n,t){let e=new Bg,i=Og(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new O);let r=new O,a=new Oe,o=new Oe;function l(u,f){let d=0,p=0,x=0;for(let nt=0;nt<9;nt++)s.probe[nt].set(0,0,0);let v=0,g=0,m=0,C=0,M=0,R=0,F=0,P=0,I=0,B=0,Q=0;u.sort(Hg);let w=f===!0?Math.PI:1;for(let nt=0,ot=u.length;nt<ot;nt++){let D=u[nt],Y=D.color,J=D.intensity,tt=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)d+=Y.r*J*w,p+=Y.g*J*w,x+=Y.b*J*w;else if(D.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(D.sh.coefficients[W],J);Q++}else if(D.isDirectionalLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity*w),D.castShadow){let st=D.shadow,rt=i.get(D);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,s.directionalShadow[v]=rt,s.directionalShadowMap[v]=V,s.directionalShadowMatrix[v]=D.shadow.matrix,R++}s.directional[v]=W,v++}else if(D.isSpotLight){let W=e.get(D);W.position.setFromMatrixPosition(D.matrixWorld),W.color.copy(Y).multiplyScalar(J*w),W.distance=tt,W.coneCos=Math.cos(D.angle),W.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),W.decay=D.decay,s.spot[m]=W;let st=D.shadow;if(D.map&&(s.spotLightMap[I]=D.map,I++,st.updateMatrices(D),D.castShadow&&B++),s.spotLightMatrix[m]=st.matrix,D.castShadow){let rt=i.get(D);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,s.spotShadow[m]=rt,s.spotShadowMap[m]=V,P++}m++}else if(D.isRectAreaLight){let W=e.get(D);W.color.copy(Y).multiplyScalar(J),W.halfWidth.set(D.width*.5,0,0),W.halfHeight.set(0,D.height*.5,0),s.rectArea[C]=W,C++}else if(D.isPointLight){let W=e.get(D);if(W.color.copy(D.color).multiplyScalar(D.intensity*w),W.distance=D.distance,W.decay=D.decay,D.castShadow){let st=D.shadow,rt=i.get(D);rt.shadowBias=st.bias,rt.shadowNormalBias=st.normalBias,rt.shadowRadius=st.radius,rt.shadowMapSize=st.mapSize,rt.shadowCameraNear=st.camera.near,rt.shadowCameraFar=st.camera.far,s.pointShadow[g]=rt,s.pointShadowMap[g]=V,s.pointShadowMatrix[g]=D.shadow.matrix,F++}s.point[g]=W,g++}else if(D.isHemisphereLight){let W=e.get(D);W.skyColor.copy(D.color).multiplyScalar(J*w),W.groundColor.copy(D.groundColor).multiplyScalar(J*w),s.hemi[M]=W,M++}}C>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let z=s.hash;(z.directionalLength!==v||z.pointLength!==g||z.spotLength!==m||z.rectAreaLength!==C||z.hemiLength!==M||z.numDirectionalShadows!==R||z.numPointShadows!==F||z.numSpotShadows!==P||z.numSpotMaps!==I||z.numLightProbes!==Q)&&(s.directional.length=v,s.spot.length=m,s.rectArea.length=C,s.point.length=g,s.hemi.length=M,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=F,s.pointShadowMap.length=F,s.spotShadow.length=P,s.spotShadowMap.length=P,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=F,s.spotLightMatrix.length=P+I-B,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=B,s.numLightProbes=Q,z.directionalLength=v,z.pointLength=g,z.spotLength=m,z.rectAreaLength=C,z.hemiLength=M,z.numDirectionalShadows=R,z.numPointShadows=F,z.numSpotShadows=P,z.numSpotMaps=I,z.numLightProbes=Q,s.version=kg++)}function h(u,f){let d=0,p=0,x=0,v=0,g=0,m=f.matrixWorldInverse;for(let C=0,M=u.length;C<M;C++){let R=u[C];if(R.isDirectionalLight){let F=s.directional[d];F.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(m),d++}else if(R.isSpotLight){let F=s.spot[x];F.position.setFromMatrixPosition(R.matrixWorld),F.position.applyMatrix4(m),F.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),F.direction.sub(r),F.direction.transformDirection(m),x++}else if(R.isRectAreaLight){let F=s.rectArea[v];F.position.setFromMatrixPosition(R.matrixWorld),F.position.applyMatrix4(m),o.identity(),a.copy(R.matrixWorld),a.premultiply(m),o.extractRotation(a),F.halfWidth.set(R.width*.5,0,0),F.halfHeight.set(0,R.height*.5,0),F.halfWidth.applyMatrix4(o),F.halfHeight.applyMatrix4(o),v++}else if(R.isPointLight){let F=s.point[p];F.position.setFromMatrixPosition(R.matrixWorld),F.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let F=s.hemi[g];F.direction.setFromMatrixPosition(R.matrixWorld),F.direction.transformDirection(m),g++}}}return{setup:l,setupView:h,state:s}}function Eh(n,t){let e=new Vg(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(f){i.push(f)}function o(f){s.push(f)}function l(f){e.setup(i,f)}function h(f){e.setupView(i,f)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:h,pushLight:a,pushShadow:o}}function Gg(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Eh(n,t),e.set(r,[l])):a>=o.length?(l=new Eh(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var ol=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Zf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},al=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Wg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Xg=`uniform sampler2D shadow_pass;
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
}`;function Yg(n,t,e){let i=new Nr,s=new Zt,r=new Zt,a=new sn,o=new ol({depthPacking:$f}),l=new al,h={},u=e.maxTextureSize,f={[qi]:wn,[wn]:qi,[wi]:wi},d=new di({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Zt},radius:{value:4}},vertexShader:Wg,fragmentShader:Xg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ei;x.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ue(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ih;let m=this.type;this.render=function(P,I,B){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||P.length===0)return;let Q=n.getRenderTarget(),w=n.getActiveCubeFace(),z=n.getActiveMipmapLevel(),nt=n.state;nt.setBlending(Gi),nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let ot=m!==Ei&&this.type===Ei,D=m===Ei&&this.type!==Ei;for(let Y=0,J=P.length;Y<J;Y++){let tt=P[Y],V=tt.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let W=V.getFrameExtents();if(s.multiply(W),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/W.x),s.x=r.x*W.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/W.y),s.y=r.y*W.y,V.mapSize.y=r.y)),V.map===null||ot===!0||D===!0){let rt=this.type!==Ei?{minFilter:Ye,magFilter:Ye}:{};V.map!==null&&V.map.dispose(),V.map=new Ci(s.x,s.y,rt),V.map.texture.name=tt.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let st=V.getViewportCount();for(let rt=0;rt<st;rt++){let yt=V.getViewport(rt);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),nt.viewport(a),V.updateMatrices(tt,rt),i=V.getFrustum(),R(I,B,V.camera,tt,this.type)}V.isPointLightShadow!==!0&&this.type===Ei&&C(V,B),V.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(Q,w,z)};function C(P,I){let B=t.update(v);d.defines.VSM_SAMPLES!==P.blurSamples&&(d.defines.VSM_SAMPLES=P.blurSamples,p.defines.VSM_SAMPLES=P.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),P.mapPass===null&&(P.mapPass=new Ci(s.x,s.y)),d.uniforms.shadow_pass.value=P.map.texture,d.uniforms.resolution.value=P.mapSize,d.uniforms.radius.value=P.radius,n.setRenderTarget(P.mapPass),n.clear(),n.renderBufferDirect(I,null,B,d,v,null),p.uniforms.shadow_pass.value=P.mapPass.texture,p.uniforms.resolution.value=P.mapSize,p.uniforms.radius.value=P.radius,n.setRenderTarget(P.map),n.clear(),n.renderBufferDirect(I,null,B,p,v,null)}function M(P,I,B,Q){let w=null,z=B.isPointLight===!0?P.customDistanceMaterial:P.customDepthMaterial;if(z!==void 0)w=z;else if(w=B.isPointLight===!0?l:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let nt=w.uuid,ot=I.uuid,D=h[nt];D===void 0&&(D={},h[nt]=D);let Y=D[ot];Y===void 0&&(Y=w.clone(),D[ot]=Y,I.addEventListener("dispose",F)),w=Y}if(w.visible=I.visible,w.wireframe=I.wireframe,Q===Ei?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:f[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,B.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let nt=n.properties.get(w);nt.light=B}return w}function R(P,I,B,Q,w){if(P.visible===!1)return;if(P.layers.test(I.layers)&&(P.isMesh||P.isLine||P.isPoints)&&(P.castShadow||P.receiveShadow&&w===Ei)&&(!P.frustumCulled||i.intersectsObject(P))){P.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,P.matrixWorld);let ot=t.update(P),D=P.material;if(Array.isArray(D)){let Y=ot.groups;for(let J=0,tt=Y.length;J<tt;J++){let V=Y[J],W=D[V.materialIndex];if(W&&W.visible){let st=M(P,W,Q,w);P.onBeforeShadow(n,P,I,B,ot,st,V),n.renderBufferDirect(B,null,ot,st,P,V),P.onAfterShadow(n,P,I,B,ot,st,V)}}}else if(D.visible){let Y=M(P,D,Q,w);P.onBeforeShadow(n,P,I,B,ot,Y,null),n.renderBufferDirect(B,null,ot,Y,P,null),P.onAfterShadow(n,P,I,B,ot,Y,null)}}let nt=P.children;for(let ot=0,D=nt.length;ot<D;ot++)R(nt[ot],I,B,Q,w)}function F(P){P.target.removeEventListener("dispose",F);for(let B in h){let Q=h[B],w=P.target.uuid;w in Q&&(Q[w].dispose(),delete Q[w])}}}function qg(n,t,e){let i=e.isWebGL2;function s(){let U=!1,gt=new sn,X=null,ft=new sn(0,0,0,0);return{setMask:function(_t){X!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),X=_t)},setLocked:function(_t){U=_t},setClear:function(_t,ae,ve,qe,Mn){Mn===!0&&(_t*=qe,ae*=qe,ve*=qe),gt.set(_t,ae,ve,qe),ft.equals(gt)===!1&&(n.clearColor(_t,ae,ve,qe),ft.copy(gt))},reset:function(){U=!1,X=null,ft.set(-1,0,0,0)}}}function r(){let U=!1,gt=null,X=null,ft=null;return{setTest:function(_t){_t?bt(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(_t){gt!==_t&&!U&&(n.depthMask(_t),gt=_t)},setFunc:function(_t){if(X!==_t){switch(_t){case Ef:n.depthFunc(n.NEVER);break;case wf:n.depthFunc(n.ALWAYS);break;case Af:n.depthFunc(n.LESS);break;case bo:n.depthFunc(n.LEQUAL);break;case Tf:n.depthFunc(n.EQUAL);break;case Cf:n.depthFunc(n.GEQUAL);break;case Rf:n.depthFunc(n.GREATER);break;case Ff:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=_t}},setLocked:function(_t){U=_t},setClear:function(_t){ft!==_t&&(n.clearDepth(_t),ft=_t)},reset:function(){U=!1,gt=null,X=null,ft=null}}}function a(){let U=!1,gt=null,X=null,ft=null,_t=null,ae=null,ve=null,qe=null,Mn=null;return{setTest:function(_e){U||(_e?bt(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(_e){gt!==_e&&!U&&(n.stencilMask(_e),gt=_e)},setFunc:function(_e,tn,On){(X!==_e||ft!==tn||_t!==On)&&(n.stencilFunc(_e,tn,On),X=_e,ft=tn,_t=On)},setOp:function(_e,tn,On){(ae!==_e||ve!==tn||qe!==On)&&(n.stencilOp(_e,tn,On),ae=_e,ve=tn,qe=On)},setLocked:function(_e){U=_e},setClear:function(_e){Mn!==_e&&(n.clearStencil(_e),Mn=_e)},reset:function(){U=!1,gt=null,X=null,ft=null,_t=null,ae=null,ve=null,qe=null,Mn=null}}}let o=new s,l=new r,h=new a,u=new WeakMap,f=new WeakMap,d={},p={},x=new WeakMap,v=[],g=null,m=!1,C=null,M=null,R=null,F=null,P=null,I=null,B=null,Q=new qt(0,0,0),w=0,z=!1,nt=null,ot=null,D=null,Y=null,J=null,tt=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,W=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(st)[1]),V=W>=1):st.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),V=W>=2);let rt=null,yt={},It=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),it=new sn().fromArray(It),Mt=new sn().fromArray(K);function kt(U,gt,X,ft){let _t=new Uint8Array(4),ae=n.createTexture();n.bindTexture(U,ae),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<X;ve++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(gt,0,n.RGBA,1,1,ft,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(gt+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return ae}let St={};St[n.TEXTURE_2D]=kt(n.TEXTURE_2D,n.TEXTURE_2D,1),St[n.TEXTURE_CUBE_MAP]=kt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(St[n.TEXTURE_2D_ARRAY]=kt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),St[n.TEXTURE_3D]=kt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),h.setClear(0),bt(n.DEPTH_TEST),l.setFunc(bo),$t(!1),ie(nc),bt(n.CULL_FACE),Bt(Gi);function bt(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function me(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Xt(U,gt){return p[U]!==gt?(n.bindFramebuffer(U,gt),p[U]=gt,i&&(U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=gt),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=gt)),!0):!1}function H(U,gt){let X=v,ft=!1;if(U){X=x.get(gt),X===void 0&&(X=[],x.set(gt,X));let _t=U.textures;if(X.length!==_t.length||X[0]!==n.COLOR_ATTACHMENT0){for(let ae=0,ve=_t.length;ae<ve;ae++)X[ae]=n.COLOR_ATTACHMENT0+ae;X.length=_t.length,ft=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ft=!0);if(ft)if(e.isWebGL2)n.drawBuffers(X);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function He(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let zt={[hs]:n.FUNC_ADD,[cf]:n.FUNC_SUBTRACT,[hf]:n.FUNC_REVERSE_SUBTRACT};if(i)zt[oc]=n.MIN,zt[ac]=n.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(zt[oc]=U.MIN_EXT,zt[ac]=U.MAX_EXT)}let ee={[uf]:n.ZERO,[ff]:n.ONE,[df]:n.SRC_COLOR,[ka]:n.SRC_ALPHA,[yf]:n.SRC_ALPHA_SATURATE,[xf]:n.DST_COLOR,[mf]:n.DST_ALPHA,[pf]:n.ONE_MINUS_SRC_COLOR,[Ha]:n.ONE_MINUS_SRC_ALPHA,[_f]:n.ONE_MINUS_DST_COLOR,[gf]:n.ONE_MINUS_DST_ALPHA,[vf]:n.CONSTANT_COLOR,[Mf]:n.ONE_MINUS_CONSTANT_COLOR,[bf]:n.CONSTANT_ALPHA,[Sf]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(U,gt,X,ft,_t,ae,ve,qe,Mn,_e){if(U===Gi){m===!0&&(me(n.BLEND),m=!1);return}if(m===!1&&(bt(n.BLEND),m=!0),U!==lf){if(U!==C||_e!==z){if((M!==hs||P!==hs)&&(n.blendEquation(n.FUNC_ADD),M=hs,P=hs),_e)switch(U){case js:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.ONE,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case js:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case ic:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case rc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}R=null,F=null,I=null,B=null,Q.set(0,0,0),w=0,C=U,z=_e}return}_t=_t||gt,ae=ae||X,ve=ve||ft,(gt!==M||_t!==P)&&(n.blendEquationSeparate(zt[gt],zt[_t]),M=gt,P=_t),(X!==R||ft!==F||ae!==I||ve!==B)&&(n.blendFuncSeparate(ee[X],ee[ft],ee[ae],ee[ve]),R=X,F=ft,I=ae,B=ve),(qe.equals(Q)===!1||Mn!==w)&&(n.blendColor(qe.r,qe.g,qe.b,Mn),Q.copy(qe),w=Mn),C=U,z=!1}function he(U,gt){U.side===wi?me(n.CULL_FACE):bt(n.CULL_FACE);let X=U.side===wn;gt&&(X=!X),$t(X),U.blending===js&&U.transparent===!1?Bt(Gi):Bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let ft=U.stencilWrite;h.setTest(ft),ft&&(h.setMask(U.stencilWriteMask),h.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),h.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),L(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?bt(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function $t(U){nt!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),nt=U)}function ie(U){U!==of?(bt(n.CULL_FACE),U!==ot&&(U===nc?n.cullFace(n.BACK):U===af?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),ot=U}function ze(U){U!==D&&(V&&n.lineWidth(U),D=U)}function L(U,gt,X){U?(bt(n.POLYGON_OFFSET_FILL),(Y!==gt||J!==X)&&(n.polygonOffset(gt,X),Y=gt,J=X)):me(n.POLYGON_OFFSET_FILL)}function S(U){U?bt(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function j(U){U===void 0&&(U=n.TEXTURE0+tt-1),rt!==U&&(n.activeTexture(U),rt=U)}function et(U,gt,X){X===void 0&&(rt===null?X=n.TEXTURE0+tt-1:X=rt);let ft=yt[X];ft===void 0&&(ft={type:void 0,texture:void 0},yt[X]=ft),(ft.type!==U||ft.texture!==gt)&&(rt!==X&&(n.activeTexture(X),rt=X),n.bindTexture(U,gt||St[U]),ft.type=U,ft.texture=gt)}function lt(){let U=yt[rt];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function at(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Rt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ht(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Be(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function wt(U){it.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),it.copy(U))}function At(U){Mt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),Mt.copy(U))}function ue(U,gt){let X=f.get(gt);X===void 0&&(X=new WeakMap,f.set(gt,X));let ft=X.get(U);ft===void 0&&(ft=n.getUniformBlockIndex(gt,U.name),X.set(U,ft))}function Kt(U,gt){let ft=f.get(gt).get(U);u.get(gt)!==ft&&(n.uniformBlockBinding(gt,ft,U.__bindingPointIndex),u.set(gt,ft))}function ge(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},rt=null,yt={},p={},x=new WeakMap,v=[],g=null,m=!1,C=null,M=null,R=null,F=null,P=null,I=null,B=null,Q=new qt(0,0,0),w=0,z=!1,nt=null,ot=null,D=null,Y=null,J=null,it.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),h.reset()}return{buffers:{color:o,depth:l,stencil:h},enable:bt,disable:me,bindFramebuffer:Xt,drawBuffers:H,useProgram:He,setBlending:Bt,setMaterial:he,setFlipSided:$t,setCullFace:ie,setLineWidth:ze,setPolygonOffset:L,setScissorTest:S,activeTexture:j,bindTexture:et,unbindTexture:lt,compressedTexImage2D:at,compressedTexImage3D:Ht,texImage2D:ne,texImage3D:Et,updateUBOMapping:ue,uniformBlockBinding:Kt,texStorage2D:ht,texStorage3D:Be,texSubImage2D:Rt,texSubImage3D:dt,compressedTexSubImage2D:xt,compressedTexSubImage3D:Jt,scissor:wt,viewport:At,reset:ge}}function Zg(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Zt,f=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function v(L,S){return x?new OffscreenCanvas(L,S):Ro("canvas")}function g(L,S,j,et){let lt=1,at=ze(L);if((at.width>et||at.height>et)&&(lt=et/Math.max(at.width,at.height)),lt<1||S===!0)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let Ht=S?$a:Math.floor,Rt=Ht(lt*at.width),dt=Ht(lt*at.height);d===void 0&&(d=v(Rt,dt));let xt=j?v(Rt,dt):d;return xt.width=Rt,xt.height=dt,xt.getContext("2d").drawImage(L,0,0,Rt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+at.width+"x"+at.height+") to ("+Rt+"x"+dt+")."),xt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+at.width+"x"+at.height+")."),L;return L}function m(L){let S=ze(L);return Oc(S.width)&&Oc(S.height)}function C(L){return o?!1:L.wrapS!==jn||L.wrapT!==jn||L.minFilter!==Ye&&L.minFilter!==Sn}function M(L,S){return L.generateMipmaps&&S&&L.minFilter!==Ye&&L.minFilter!==Sn}function R(L){n.generateMipmap(L)}function F(L,S,j,et,lt=!1){if(o===!1)return S;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let at=S;if(S===n.RED&&(j===n.FLOAT&&(at=n.R32F),j===n.HALF_FLOAT&&(at=n.R16F),j===n.UNSIGNED_BYTE&&(at=n.R8)),S===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.R8UI),j===n.UNSIGNED_SHORT&&(at=n.R16UI),j===n.UNSIGNED_INT&&(at=n.R32UI),j===n.BYTE&&(at=n.R8I),j===n.SHORT&&(at=n.R16I),j===n.INT&&(at=n.R32I)),S===n.RG&&(j===n.FLOAT&&(at=n.RG32F),j===n.HALF_FLOAT&&(at=n.RG16F),j===n.UNSIGNED_BYTE&&(at=n.RG8)),S===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(at=n.RG8UI),j===n.UNSIGNED_SHORT&&(at=n.RG16UI),j===n.UNSIGNED_INT&&(at=n.RG32UI),j===n.BYTE&&(at=n.RG8I),j===n.SHORT&&(at=n.RG16I),j===n.INT&&(at=n.RG32I)),S===n.RGBA){let Ht=lt?wo:be.getTransfer(et);j===n.FLOAT&&(at=n.RGBA32F),j===n.HALF_FLOAT&&(at=n.RGBA16F),j===n.UNSIGNED_BYTE&&(at=Ht===Pe?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(at=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(at=n.RGB5_A1)}return(at===n.R16F||at===n.R32F||at===n.RG16F||at===n.RG32F||at===n.RGBA16F||at===n.RGBA32F)&&t.get("EXT_color_buffer_float"),at}function P(L,S,j){return M(L,j)===!0||L.isFramebufferTexture&&L.minFilter!==Ye&&L.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function I(L){return L===Ye||L===lc||L===Er?n.NEAREST:n.LINEAR}function B(L){let S=L.target;S.removeEventListener("dispose",B),w(S),S.isVideoTexture&&f.delete(S)}function Q(L){let S=L.target;S.removeEventListener("dispose",Q),nt(S)}function w(L){let S=i.get(L);if(S.__webglInit===void 0)return;let j=L.source,et=p.get(j);if(et){let lt=et[S.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&z(L),Object.keys(et).length===0&&p.delete(j)}i.remove(L)}function z(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let j=L.source,et=p.get(j);delete et[S.__cacheKey],a.memory.textures--}function nt(L){let S=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(S.__webglFramebuffer[et]))for(let lt=0;lt<S.__webglFramebuffer[et].length;lt++)n.deleteFramebuffer(S.__webglFramebuffer[et][lt]);else n.deleteFramebuffer(S.__webglFramebuffer[et]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[et])}else{if(Array.isArray(S.__webglFramebuffer))for(let et=0;et<S.__webglFramebuffer.length;et++)n.deleteFramebuffer(S.__webglFramebuffer[et]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let et=0;et<S.__webglColorRenderbuffer.length;et++)S.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[et]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let j=L.textures;for(let et=0,lt=j.length;et<lt;et++){let at=i.get(j[et]);at.__webglTexture&&(n.deleteTexture(at.__webglTexture),a.memory.textures--),i.remove(j[et])}i.remove(L)}let ot=0;function D(){ot=0}function Y(){let L=ot;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),ot+=1,L}function J(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function tt(L,S){let j=i.get(L);if(L.isVideoTexture&&$t(L),L.isRenderTargetTexture===!1&&L.version>0&&j.__version!==L.version){let et=L.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(j,L,S);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+S)}function V(L,S){let j=i.get(L);if(L.version>0&&j.__version!==L.version){Mt(j,L,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+S)}function W(L,S){let j=i.get(L);if(L.version>0&&j.__version!==L.version){Mt(j,L,S);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+S)}function st(L,S){let j=i.get(L);if(L.version>0&&j.__version!==L.version){kt(j,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+S)}let rt={[Wa]:n.REPEAT,[jn]:n.CLAMP_TO_EDGE,[Xa]:n.MIRRORED_REPEAT},yt={[Ye]:n.NEAREST,[lc]:n.NEAREST_MIPMAP_NEAREST,[Er]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[ra]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},It={[Kf]:n.NEVER,[id]:n.ALWAYS,[jf]:n.LESS,[Vh]:n.LEQUAL,[Qf]:n.EQUAL,[nd]:n.GEQUAL,[td]:n.GREATER,[ed]:n.NOTEQUAL};function K(L,S,j){if(S.type===Ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===ra||S.magFilter===Er||S.magFilter===fs||S.minFilter===Sn||S.minFilter===ra||S.minFilter===Er||S.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(n.texParameteri(L,n.TEXTURE_WRAP_S,rt[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,rt[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,rt[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,yt[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,yt[S.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==jn||S.wrapT!==jn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,I(S.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,I(S.minFilter)),S.minFilter!==Ye&&S.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,It[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ye||S.minFilter!==Er&&S.minFilter!==fs||S.type===Ai&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Lr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function it(L,S){let j=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",B));let et=S.source,lt=p.get(et);lt===void 0&&(lt={},p.set(et,lt));let at=J(S);if(at!==L.__cacheKey){lt[at]===void 0&&(lt[at]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),lt[at].usedTimes++;let Ht=lt[L.__cacheKey];Ht!==void 0&&(lt[L.__cacheKey].usedTimes--,Ht.usedTimes===0&&z(S)),L.__cacheKey=at,L.__webglTexture=lt[at].texture}return j}function Mt(L,S,j){let et=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(et=n.TEXTURE_3D);let lt=it(L,S),at=S.source;e.bindTexture(et,L.__webglTexture,n.TEXTURE0+j);let Ht=i.get(at);if(at.version!==Ht.__version||lt===!0){e.activeTexture(n.TEXTURE0+j);let Rt=be.getPrimaries(be.workingColorSpace),dt=S.colorSpace===Hi?null:be.getPrimaries(S.colorSpace),xt=S.colorSpace===Hi||Rt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Jt=C(S)&&m(S.image)===!1,ht=g(S.image,Jt,!1,s.maxTextureSize);ht=ie(S,ht);let Be=m(ht)||o,ne=r.convert(S.format,S.colorSpace),Et=r.convert(S.type),wt=F(S.internalFormat,ne,Et,S.colorSpace,S.isVideoTexture);K(et,S,Be);let At,ue=S.mipmaps,Kt=o&&S.isVideoTexture!==!0&&wt!==kh,ge=Ht.__version===void 0||lt===!0,U=at.dataReady,gt=P(S,ht,Be);if(S.isDepthTexture)wt=n.DEPTH_COMPONENT,o?S.type===Ai?wt=n.DEPTH_COMPONENT32F:S.type===Vi?wt=n.DEPTH_COMPONENT24:S.type===ps?wt=n.DEPTH24_STENCIL8:wt=n.DEPTH_COMPONENT16:S.type===Ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ms&&wt===n.DEPTH_COMPONENT&&S.type!==Cl&&S.type!==Vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Vi,Et=r.convert(S.type)),S.format===ir&&wt===n.DEPTH_COMPONENT&&(wt=n.DEPTH_STENCIL,S.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ps,Et=r.convert(S.type))),ge&&(Kt?e.texStorage2D(n.TEXTURE_2D,1,wt,ht.width,ht.height):e.texImage2D(n.TEXTURE_2D,0,wt,ht.width,ht.height,0,ne,Et,null));else if(S.isDataTexture)if(ue.length>0&&Be){Kt&&ge&&e.texStorage2D(n.TEXTURE_2D,gt,wt,ue[0].width,ue[0].height);for(let X=0,ft=ue.length;X<ft;X++)At=ue[X],Kt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ne,Et,At.data):e.texImage2D(n.TEXTURE_2D,X,wt,At.width,At.height,0,ne,Et,At.data);S.generateMipmaps=!1}else Kt?(ge&&e.texStorage2D(n.TEXTURE_2D,gt,wt,ht.width,ht.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ht.width,ht.height,ne,Et,ht.data)):e.texImage2D(n.TEXTURE_2D,0,wt,ht.width,ht.height,0,ne,Et,ht.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Kt&&ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,wt,ue[0].width,ue[0].height,ht.depth);for(let X=0,ft=ue.length;X<ft;X++)At=ue[X],S.format!==Qn?ne!==null?Kt?U&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,ht.depth,ne,At.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,wt,At.width,At.height,ht.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,ht.depth,ne,Et,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,wt,At.width,At.height,ht.depth,0,ne,Et,At.data)}else{Kt&&ge&&e.texStorage2D(n.TEXTURE_2D,gt,wt,ue[0].width,ue[0].height);for(let X=0,ft=ue.length;X<ft;X++)At=ue[X],S.format!==Qn?ne!==null?Kt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ne,At.data):e.compressedTexImage2D(n.TEXTURE_2D,X,wt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ne,Et,At.data):e.texImage2D(n.TEXTURE_2D,X,wt,At.width,At.height,0,ne,Et,At.data)}else if(S.isDataArrayTexture)Kt?(ge&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,wt,ht.width,ht.height,ht.depth),U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ht.width,ht.height,ht.depth,ne,Et,ht.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,wt,ht.width,ht.height,ht.depth,0,ne,Et,ht.data);else if(S.isData3DTexture)Kt?(ge&&e.texStorage3D(n.TEXTURE_3D,gt,wt,ht.width,ht.height,ht.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ht.width,ht.height,ht.depth,ne,Et,ht.data)):e.texImage3D(n.TEXTURE_3D,0,wt,ht.width,ht.height,ht.depth,0,ne,Et,ht.data);else if(S.isFramebufferTexture){if(ge)if(Kt)e.texStorage2D(n.TEXTURE_2D,gt,wt,ht.width,ht.height);else{let X=ht.width,ft=ht.height;for(let _t=0;_t<gt;_t++)e.texImage2D(n.TEXTURE_2D,_t,wt,X,ft,0,ne,Et,null),X>>=1,ft>>=1}}else if(ue.length>0&&Be){if(Kt&&ge){let X=ze(ue[0]);e.texStorage2D(n.TEXTURE_2D,gt,wt,X.width,X.height)}for(let X=0,ft=ue.length;X<ft;X++)At=ue[X],Kt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,ne,Et,At):e.texImage2D(n.TEXTURE_2D,X,wt,ne,Et,At);S.generateMipmaps=!1}else if(Kt){if(ge){let X=ze(ht);e.texStorage2D(n.TEXTURE_2D,gt,wt,X.width,X.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,Et,ht)}else e.texImage2D(n.TEXTURE_2D,0,wt,ne,Et,ht);M(S,Be)&&R(et),Ht.__version=at.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function kt(L,S,j){if(S.image.length!==6)return;let et=it(L,S),lt=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+j);let at=i.get(lt);if(lt.version!==at.__version||et===!0){e.activeTexture(n.TEXTURE0+j);let Ht=be.getPrimaries(be.workingColorSpace),Rt=S.colorSpace===Hi?null:be.getPrimaries(S.colorSpace),dt=S.colorSpace===Hi||Ht===Rt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let xt=S.isCompressedTexture||S.image[0].isCompressedTexture,Jt=S.image[0]&&S.image[0].isDataTexture,ht=[];for(let X=0;X<6;X++)!xt&&!Jt?ht[X]=g(S.image[X],!1,!0,s.maxCubemapSize):ht[X]=Jt?S.image[X].image:S.image[X],ht[X]=ie(S,ht[X]);let Be=ht[0],ne=m(Be)||o,Et=r.convert(S.format,S.colorSpace),wt=r.convert(S.type),At=F(S.internalFormat,Et,wt,S.colorSpace),ue=o&&S.isVideoTexture!==!0,Kt=at.__version===void 0||et===!0,ge=lt.dataReady,U=P(S,Be,ne);K(n.TEXTURE_CUBE_MAP,S,ne);let gt;if(xt){ue&&Kt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,U,At,Be.width,Be.height);for(let X=0;X<6;X++){gt=ht[X].mipmaps;for(let ft=0;ft<gt.length;ft++){let _t=gt[ft];S.format!==Qn?Et!==null?ue?ge&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft,0,0,_t.width,_t.height,Et,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft,At,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?ge&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft,0,0,_t.width,_t.height,Et,wt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft,At,_t.width,_t.height,0,Et,wt,_t.data)}}}else{if(gt=S.mipmaps,ue&&Kt){gt.length>0&&U++;let X=ze(ht[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,U,At,X.width,X.height)}for(let X=0;X<6;X++)if(Jt){ue?ge&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ht[X].width,ht[X].height,Et,wt,ht[X].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,ht[X].width,ht[X].height,0,Et,wt,ht[X].data);for(let ft=0;ft<gt.length;ft++){let ae=gt[ft].image[X].image;ue?ge&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft+1,0,0,ae.width,ae.height,Et,wt,ae.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft+1,At,ae.width,ae.height,0,Et,wt,ae.data)}}else{ue?ge&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Et,wt,ht[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,Et,wt,ht[X]);for(let ft=0;ft<gt.length;ft++){let _t=gt[ft];ue?ge&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft+1,0,0,Et,wt,_t.image[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ft+1,At,Et,wt,_t.image[X])}}}M(S,ne)&&R(n.TEXTURE_CUBE_MAP),at.__version=lt.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function St(L,S,j,et,lt,at){let Ht=r.convert(j.format,j.colorSpace),Rt=r.convert(j.type),dt=F(j.internalFormat,Ht,Rt,j.colorSpace);if(!i.get(S).__hasExternalTextures){let Jt=Math.max(1,S.width>>at),ht=Math.max(1,S.height>>at);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,at,dt,Jt,ht,S.depth,0,Ht,Rt,null):e.texImage2D(lt,at,dt,Jt,ht,0,Ht,Rt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),he(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,lt,i.get(j).__webglTexture,0,Bt(S)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,lt,i.get(j).__webglTexture,at),e.bindFramebuffer(n.FRAMEBUFFER,null)}function bt(L,S,j){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer&&!S.stencilBuffer){let et=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(j||he(S)){let lt=S.depthTexture;lt&&lt.isDepthTexture&&(lt.type===Ai?et=n.DEPTH_COMPONENT32F:lt.type===Vi&&(et=n.DEPTH_COMPONENT24));let at=Bt(S);he(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,at,et,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,at,et,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,et,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(S.depthBuffer&&S.stencilBuffer){let et=Bt(S);j&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,S.width,S.height):he(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let et=S.textures;for(let lt=0;lt<et.length;lt++){let at=et[lt],Ht=r.convert(at.format,at.colorSpace),Rt=r.convert(at.type),dt=F(at.internalFormat,Ht,Rt,at.colorSpace),xt=Bt(S);j&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,dt,S.width,S.height):he(S)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,dt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,dt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),tt(S.depthTexture,0);let et=i.get(S.depthTexture).__webglTexture,lt=Bt(S);if(S.depthTexture.format===ms)he(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(S.depthTexture.format===ir)he(S)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Xt(L){let S=i.get(L),j=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");me(S.__webglFramebuffer,L)}else if(j){S.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[et]),S.__webglDepthbuffer[et]=n.createRenderbuffer(),bt(S.__webglDepthbuffer[et],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),bt(S.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(L,S,j){let et=i.get(L);S!==void 0&&St(et.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Xt(L)}function He(L){let S=L.texture,j=i.get(L),et=i.get(S);L.addEventListener("dispose",Q);let lt=L.textures,at=L.isWebGLCubeRenderTarget===!0,Ht=lt.length>1,Rt=m(L)||o;if(Ht||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=S.version,a.memory.textures++),at){j.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(o&&S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer[dt]=[];for(let xt=0;xt<S.mipmaps.length;xt++)j.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else j.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){j.__webglFramebuffer=[];for(let dt=0;dt<S.mipmaps.length;dt++)j.__webglFramebuffer[dt]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Ht)if(s.drawBuffers)for(let dt=0,xt=lt.length;dt<xt;dt++){let Jt=i.get(lt[dt]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&he(L)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let dt=0;dt<lt.length;dt++){let xt=lt[dt];j.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[dt]);let Jt=r.convert(xt.format,xt.colorSpace),ht=r.convert(xt.type),Be=F(xt.internalFormat,Jt,ht,xt.colorSpace,L.isXRRenderTarget===!0),ne=Bt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Be,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,j.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),bt(j.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(at){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),K(n.TEXTURE_CUBE_MAP,S,Rt);for(let dt=0;dt<6;dt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)St(j.__webglFramebuffer[dt][xt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else St(j.__webglFramebuffer[dt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);M(S,Rt)&&R(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Ht){for(let dt=0,xt=lt.length;dt<xt;dt++){let Jt=lt[dt],ht=i.get(Jt);e.bindTexture(n.TEXTURE_2D,ht.__webglTexture),K(n.TEXTURE_2D,Jt,Rt),St(j.__webglFramebuffer,L,Jt,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),M(Jt,Rt)&&R(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?dt=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,et.__webglTexture),K(dt,S,Rt),o&&S.mipmaps&&S.mipmaps.length>0)for(let xt=0;xt<S.mipmaps.length;xt++)St(j.__webglFramebuffer[xt],L,S,n.COLOR_ATTACHMENT0,dt,xt);else St(j.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,dt,0);M(S,Rt)&&R(dt),e.unbindTexture()}L.depthBuffer&&Xt(L)}function zt(L){let S=m(L)||o,j=L.textures;for(let et=0,lt=j.length;et<lt;et++){let at=j[et];if(M(at,S)){let Ht=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Rt=i.get(at).__webglTexture;e.bindTexture(Ht,Rt),R(Ht),e.unbindTexture()}}}function ee(L){if(o&&L.samples>0&&he(L)===!1){let S=L.textures,j=L.width,et=L.height,lt=n.COLOR_BUFFER_BIT,at=[],Ht=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Rt=i.get(L),dt=S.length>1;if(dt)for(let xt=0;xt<S.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglFramebuffer);for(let xt=0;xt<S.length;xt++){at.push(n.COLOR_ATTACHMENT0+xt),L.depthBuffer&&at.push(Ht);let Jt=Rt.__ignoreDepthValues!==void 0?Rt.__ignoreDepthValues:!1;if(Jt===!1&&(L.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),dt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]),Jt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Ht]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Ht])),dt){let ht=i.get(S[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ht,0)}n.blitFramebuffer(0,0,j,et,0,0,j,et,lt,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,at)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<S.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,Rt.__webglColorRenderbuffer[xt]);let Jt=i.get(S[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Rt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Rt.__webglMultisampledFramebuffer)}}function Bt(L){return Math.min(s.maxSamples,L.samples)}function he(L){let S=i.get(L);return o&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function $t(L){let S=a.render.frame;f.get(L)!==S&&(f.set(L,S),L.update())}function ie(L,S){let j=L.colorSpace,et=L.format,lt=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===qa||j!==Ji&&j!==Hi&&(be.getTransfer(j)===Pe?o===!1?t.has("EXT_sRGB")===!0&&et===Qn?(L.format=qa,L.minFilter=Sn,L.generateMipmaps=!1):S=Fo.sRGBToLinear(S):(et!==Qn||lt!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),S}function ze(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=D,this.setTexture2D=tt,this.setTexture2DArray=V,this.setTexture3D=W,this.setTextureCube=st,this.rebindTextures=H,this.setupRenderTarget=He,this.updateRenderTargetMipmap=zt,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=Xt,this.setupFrameBufferTexture=St,this.useMultisampledRTT=he}function $g(n,t,e){let i=e.isWebGL2;function s(r,a=Hi){let o,l=be.getTransfer(a);if(r===Xi)return n.UNSIGNED_BYTE;if(r===zh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Nh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===kf)return n.BYTE;if(r===Hf)return n.SHORT;if(r===Cl)return n.UNSIGNED_SHORT;if(r===Dh)return n.INT;if(r===Vi)return n.UNSIGNED_INT;if(r===Ai)return n.FLOAT;if(r===Lr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Vf)return n.ALPHA;if(r===Qn)return n.RGBA;if(r===Gf)return n.LUMINANCE;if(r===Wf)return n.LUMINANCE_ALPHA;if(r===ms)return n.DEPTH_COMPONENT;if(r===ir)return n.DEPTH_STENCIL;if(r===qa)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Xf)return n.RED;if(r===Uh)return n.RED_INTEGER;if(r===Yf)return n.RG;if(r===Bh)return n.RG_INTEGER;if(r===Oh)return n.RGBA_INTEGER;if(r===oa||r===aa||r===la||r===ca)if(l===Pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===oa)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===aa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===la)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ca)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===oa)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===aa)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===la)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ca)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===cc||r===hc||r===uc||r===fc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===cc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===hc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===uc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===fc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===kh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===dc||r===pc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===dc)return l===Pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===pc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mc||r===gc||r===xc||r===_c||r===yc||r===vc||r===Mc||r===bc||r===Sc||r===Ec||r===wc||r===Ac||r===Tc||r===Cc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===mc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===xc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===_c)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===vc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ec)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Ac)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Tc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Cc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ha||r===Rc||r===Fc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ha)return l===Pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Rc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Fc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===qf||r===Pc||r===Ic||r===Lc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ha)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Pc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Ic)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Lc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ps?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ll=class extends _n{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ie=class extends un{constructor(){super(),this.isGroup=!0,this.type="Group"}},Jg={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ie,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ie,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new O,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new O),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ie,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new O,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new O),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),m=this._getHandJoint(h,v);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let u=h.joints["index-finger-tip"],f=h.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;h.inputState.pinching&&d>p+x?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=p-x&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Jg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ie;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,jg=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepthEXT = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,cl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new In,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new di({extensions:{fragDepth:!0},vertexShader:Kg,fragmentShader:jg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ue(new rr(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},hl=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,u=null,f=null,d=null,p=null,x=null,v=new cl,g=e.getContextAttributes(),m=null,C=null,M=[],R=[],F=new Zt,P=null,I=new _n;I.layers.enable(1),I.viewport=new sn;let B=new _n;B.layers.enable(2),B.viewport=new sn;let Q=[I,B],w=new ll;w.layers.enable(1),w.layers.enable(2);let z=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let it=M[K];return it===void 0&&(it=new Ir,M[K]=it),it.getTargetRaySpace()},this.getControllerGrip=function(K){let it=M[K];return it===void 0&&(it=new Ir,M[K]=it),it.getGripSpace()},this.getHand=function(K){let it=M[K];return it===void 0&&(it=new Ir,M[K]=it),it.getHandSpace()};function ot(K){let it=R.indexOf(K.inputSource);if(it===-1)return;let Mt=M[it];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,h||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function D(){s.removeEventListener("select",ot),s.removeEventListener("selectstart",ot),s.removeEventListener("selectend",ot),s.removeEventListener("squeeze",ot),s.removeEventListener("squeezestart",ot),s.removeEventListener("squeezeend",ot),s.removeEventListener("end",D),s.removeEventListener("inputsourceschange",Y);for(let K=0;K<M.length;K++){let it=R[K];it!==null&&(R[K]=null,M[K].disconnect(it))}z=null,nt=null,v.reset(),t.setRenderTarget(m),p=null,d=null,f=null,s=null,C=null,It.stop(),i.isPresenting=!1,t.setPixelRatio(P),t.setSize(F.width,F.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(K){h=K},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",ot),s.addEventListener("selectstart",ot),s.addEventListener("selectend",ot),s.addEventListener("squeeze",ot),s.addEventListener("squeezestart",ot),s.addEventListener("squeezeend",ot),s.addEventListener("end",D),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),P=t.getPixelRatio(),t.getSize(F),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let it={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,it),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),C=new Ci(p.framebufferWidth,p.framebufferHeight,{format:Qn,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let it=null,Mt=null,kt=null;g.depth&&(kt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,it=g.stencil?ir:ms,Mt=g.stencil?ps:Vi);let St={colorFormat:e.RGBA8,depthFormat:kt,scaleFactor:r};f=new XRWebGLBinding(s,e),d=f.createProjectionLayer(St),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),C=new Ci(d.textureWidth,d.textureHeight,{format:Qn,type:Xi,depthTexture:new ko(d.textureWidth,d.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,it),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let bt=t.properties.get(C);bt.__ignoreDepthValues=d.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),It.setContext(s),It.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Y(K){for(let it=0;it<K.removed.length;it++){let Mt=K.removed[it],kt=R.indexOf(Mt);kt>=0&&(R[kt]=null,M[kt].disconnect(Mt))}for(let it=0;it<K.added.length;it++){let Mt=K.added[it],kt=R.indexOf(Mt);if(kt===-1){for(let bt=0;bt<M.length;bt++)if(bt>=R.length){R.push(Mt),kt=bt;break}else if(R[bt]===null){R[bt]=Mt,kt=bt;break}if(kt===-1)break}let St=M[kt];St&&St.connect(Mt)}}let J=new O,tt=new O;function V(K,it,Mt){J.setFromMatrixPosition(it.matrixWorld),tt.setFromMatrixPosition(Mt.matrixWorld);let kt=J.distanceTo(tt),St=it.projectionMatrix.elements,bt=Mt.projectionMatrix.elements,me=St[14]/(St[10]-1),Xt=St[14]/(St[10]+1),H=(St[9]+1)/St[5],He=(St[9]-1)/St[5],zt=(St[8]-1)/St[0],ee=(bt[8]+1)/bt[0],Bt=me*zt,he=me*ee,$t=kt/(-zt+ee),ie=$t*-zt;it.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ie),K.translateZ($t),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let ze=me+$t,L=Xt+$t,S=Bt-ie,j=he+(kt-ie),et=H*Xt/L*ze,lt=He*Xt/L*ze;K.projectionMatrix.makePerspective(S,j,et,lt,ze,L),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function W(K,it){it===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(it.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.texture!==null&&(K.near=v.depthNear,K.far=v.depthFar),w.near=B.near=I.near=K.near,w.far=B.far=I.far=K.far,(z!==w.near||nt!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),z=w.near,nt=w.far,I.near=z,I.far=nt,B.near=z,B.far=nt,I.updateProjectionMatrix(),B.updateProjectionMatrix(),K.updateProjectionMatrix());let it=K.parent,Mt=w.cameras;W(w,it);for(let kt=0;kt<Mt.length;kt++)W(Mt[kt],it);Mt.length===2?V(w,I,B):w.projectionMatrix.copy(I.projectionMatrix),st(K,w,it)};function st(K,it,Mt){Mt===null?K.matrix.copy(it.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(it.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(it.projectionMatrix),K.projectionMatrixInverse.copy(it.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Za*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null};let rt=null;function yt(K,it){if(u=it.getViewerPose(h||a),x=it,u!==null){let Mt=u.views;p!==null&&(t.setRenderTargetFramebuffer(C,p.framebuffer),t.setRenderTarget(C));let kt=!1;Mt.length!==w.cameras.length&&(w.cameras.length=0,kt=!0);for(let bt=0;bt<Mt.length;bt++){let me=Mt[bt],Xt=null;if(p!==null)Xt=p.getViewport(me);else{let He=f.getViewSubImage(d,me);Xt=He.viewport,bt===0&&(t.setRenderTargetTextures(C,He.colorTexture,d.ignoreDepthValues?void 0:He.depthStencilTexture),t.setRenderTarget(C))}let H=Q[bt];H===void 0&&(H=new _n,H.layers.enable(bt),H.viewport=new sn,Q[bt]=H),H.matrix.fromArray(me.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(me.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Xt.x,Xt.y,Xt.width,Xt.height),bt===0&&(w.matrix.copy(H.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),kt===!0&&w.cameras.push(H)}let St=s.enabledFeatures;if(St&&St.includes("depth-sensing")){let bt=f.getDepthInformation(Mt[0]);bt&&bt.isValid&&bt.texture&&v.init(t,bt,s.renderState)}}for(let Mt=0;Mt<M.length;Mt++){let kt=R[Mt],St=M[Mt];kt!==null&&St!==void 0&&St.update(kt,it,h||a)}v.render(t,w),rt&&rt(K,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),x=null}let It=new qh;It.setAnimationLoop(yt),this.setAnimationLoop=function(K){rt=K},this.dispose=function(){}}},ls=new fi,Qg=new Oe;function tx(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Yh(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,C,M,R){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),f(g,m)):m.isMeshPhongMaterial?(r(g,m),u(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,R)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),v(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,C,M):m.isSpriteMaterial?h(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===wn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===wn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let C=t.get(m),M=C.envMap,R=C.envMapRotation;if(M&&(g.envMap.value=M,ls.copy(R),ls.x*=-1,ls.y*=-1,ls.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),g.envMapRotation.value.setFromMatrix4(Qg.makeRotationFromEuler(ls)),g.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let F=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*F,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,C,M){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*C,g.scale.value=M*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function u(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function f(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,C){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===wn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function v(g,m){let C=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ex(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(C,M){let R=M.program;i.uniformBlockBinding(C,R)}function h(C,M){let R=s[C.id];R===void 0&&(x(C),R=u(C),s[C.id]=R,C.addEventListener("dispose",g));let F=M.program;i.updateUBOMapping(C,F);let P=t.render.frame;r[C.id]!==P&&(d(C),r[C.id]=P)}function u(C){let M=f();C.__bindingPointIndex=M;let R=n.createBuffer(),F=C.__size,P=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,F,P),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,R),R}function f(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(C){let M=s[C.id],R=C.uniforms,F=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let P=0,I=R.length;P<I;P++){let B=Array.isArray(R[P])?R[P]:[R[P]];for(let Q=0,w=B.length;Q<w;Q++){let z=B[Q];if(p(z,P,Q,F)===!0){let nt=z.__offset,ot=Array.isArray(z.value)?z.value:[z.value],D=0;for(let Y=0;Y<ot.length;Y++){let J=ot[Y],tt=v(J);typeof J=="number"||typeof J=="boolean"?(z.__data[0]=J,n.bufferSubData(n.UNIFORM_BUFFER,nt+D,z.__data)):J.isMatrix3?(z.__data[0]=J.elements[0],z.__data[1]=J.elements[1],z.__data[2]=J.elements[2],z.__data[3]=0,z.__data[4]=J.elements[3],z.__data[5]=J.elements[4],z.__data[6]=J.elements[5],z.__data[7]=0,z.__data[8]=J.elements[6],z.__data[9]=J.elements[7],z.__data[10]=J.elements[8],z.__data[11]=0):(J.toArray(z.__data,D),D+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,nt,z.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(C,M,R,F){let P=C.value,I=M+"_"+R;if(F[I]===void 0)return typeof P=="number"||typeof P=="boolean"?F[I]=P:F[I]=P.clone(),!0;{let B=F[I];if(typeof P=="number"||typeof P=="boolean"){if(B!==P)return F[I]=P,!0}else if(B.equals(P)===!1)return B.copy(P),!0}return!1}function x(C){let M=C.uniforms,R=0,F=16;for(let I=0,B=M.length;I<B;I++){let Q=Array.isArray(M[I])?M[I]:[M[I]];for(let w=0,z=Q.length;w<z;w++){let nt=Q[w],ot=Array.isArray(nt.value)?nt.value:[nt.value];for(let D=0,Y=ot.length;D<Y;D++){let J=ot[D],tt=v(J),V=R%F;V!==0&&F-V<tt.boundary&&(R+=F-V),nt.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=R,R+=tt.storage}}}let P=R%F;return P>0&&(R+=F-P),C.__size=R,C.__cache={},this}function v(C){let M={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(M.boundary=4,M.storage=4):C.isVector2?(M.boundary=8,M.storage=8):C.isVector3||C.isColor?(M.boundary=16,M.storage=12):C.isVector4?(M.boundary=16,M.storage=16):C.isMatrix3?(M.boundary=48,M.storage=48):C.isMatrix4?(M.boundary=64,M.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),M}function g(C){let M=C.target;M.removeEventListener("dispose",g);let R=a.indexOf(M.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function m(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:l,update:h,dispose:m}}var or=class{constructor(t={}){let{canvas:e=rd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),x=new Int32Array(4),v=null,g=null,m=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=nn,this._useLegacyLights=!1,this.toneMapping=Wi,this.toneMappingExposure=1;let M=this,R=!1,F=0,P=0,I=null,B=-1,Q=null,w=new sn,z=new sn,nt=null,ot=new qt(0),D=0,Y=e.width,J=e.height,tt=1,V=null,W=null,st=new sn(0,0,Y,J),rt=new sn(0,0,Y,J),yt=!1,It=new Nr,K=!1,it=!1,Mt=null,kt=new Oe,St=new Zt,bt=new O,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Xt(){return I===null?tt:1}let H=i;function He(A,k){for(let q=0;q<A.length;q++){let Z=A[q],G=e.getContext(Z,k);if(G!==null)return G}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${wl}`),e.addEventListener("webglcontextlost",ge,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",gt,!1),H===null){let k=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&k.shift(),H=He(k,A),H===null)throw He(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let zt,ee,Bt,he,$t,ie,ze,L,S,j,et,lt,at,Ht,Rt,dt,xt,Jt,ht,Be,ne,Et,wt,At;function ue(){zt=new x0(H),ee=new u0(H,zt,t),zt.init(ee),Et=new $g(H,zt,ee),Bt=new qg(H,zt,ee),he=new v0(H),$t=new zg,ie=new Zg(H,zt,Bt,$t,ee,Et,he),ze=new d0(M),L=new g0(M),S=new Ad(H,ee),wt=new c0(H,zt,S,ee),j=new _0(H,S,he,wt),et=new E0(H,j,S,he),ht=new S0(H,ee,ie),dt=new f0($t),lt=new Dg(M,ze,L,zt,ee,wt,dt),at=new tx(M,$t),Ht=new Ug,Rt=new Gg(zt,ee),Jt=new l0(M,ze,L,Bt,et,d,l),xt=new Yg(M,et,ee),At=new ex(H,he,ee,Bt),Be=new h0(H,zt,he,ee),ne=new y0(H,zt,he,ee),he.programs=lt.programs,M.capabilities=ee,M.extensions=zt,M.properties=$t,M.renderLists=Ht,M.shadowMap=xt,M.state=Bt,M.info=he}ue();let Kt=new hl(M,H);this.xr=Kt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let A=zt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=zt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return tt},this.setPixelRatio=function(A){A!==void 0&&(tt=A,this.setSize(Y,J,!1))},this.getSize=function(A){return A.set(Y,J)},this.setSize=function(A,k,q=!0){if(Kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,J=k,e.width=Math.floor(A*tt),e.height=Math.floor(k*tt),q===!0&&(e.style.width=A+"px",e.style.height=k+"px"),this.setViewport(0,0,A,k)},this.getDrawingBufferSize=function(A){return A.set(Y*tt,J*tt).floor()},this.setDrawingBufferSize=function(A,k,q){Y=A,J=k,tt=q,e.width=Math.floor(A*q),e.height=Math.floor(k*q),this.setViewport(0,0,A,k)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(st)},this.setViewport=function(A,k,q,Z){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,k,q,Z),Bt.viewport(w.copy(st).multiplyScalar(tt).round())},this.getScissor=function(A){return A.copy(rt)},this.setScissor=function(A,k,q,Z){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,k,q,Z),Bt.scissor(z.copy(rt).multiplyScalar(tt).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(A){Bt.setScissorTest(yt=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){W=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(A=!0,k=!0,q=!0){let Z=0;if(A){let G=!1;if(I!==null){let vt=I.texture.format;G=vt===Oh||vt===Bh||vt===Uh}if(G){let vt=I.texture.type,Tt=vt===Xi||vt===Vi||vt===Cl||vt===ps||vt===zh||vt===Nh,pt=Jt.getClearColor(),Ot=Jt.getClearAlpha(),Vt=pt.r,Gt=pt.g,Wt=pt.b;Tt?(p[0]=Vt,p[1]=Gt,p[2]=Wt,p[3]=Ot,H.clearBufferuiv(H.COLOR,0,p)):(x[0]=Vt,x[1]=Gt,x[2]=Wt,x[3]=Ot,H.clearBufferiv(H.COLOR,0,x))}else Z|=H.COLOR_BUFFER_BIT}k&&(Z|=H.DEPTH_BUFFER_BIT),q&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",ge,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Ht.dispose(),Rt.dispose(),$t.dispose(),ze.dispose(),L.dispose(),et.dispose(),wt.dispose(),At.dispose(),lt.dispose(),Kt.dispose(),Kt.removeEventListener("sessionstart",Mn),Kt.removeEventListener("sessionend",_e),Mt&&(Mt.dispose(),Mt=null),tn.stop()};function ge(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let A=he.autoReset,k=xt.enabled,q=xt.autoUpdate,Z=xt.needsUpdate,G=xt.type;ue(),he.autoReset=A,xt.enabled=k,xt.autoUpdate=q,xt.needsUpdate=Z,xt.type=G}function gt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function X(A){let k=A.target;k.removeEventListener("dispose",X),ft(k)}function ft(A){_t(A),$t.remove(A)}function _t(A){let k=$t.get(A).programs;k!==void 0&&(k.forEach(function(q){lt.releaseProgram(q)}),A.isShaderMaterial&&lt.releaseShaderCache(A))}this.renderBufferDirect=function(A,k,q,Z,G,vt){k===null&&(k=me);let Tt=G.isMesh&&G.matrixWorld.determinant()<0,pt=As(A,k,q,Z,G);Bt.setMaterial(Z,Tt);let Ot=q.index,Vt=1;if(Z.wireframe===!0){if(Ot=j.getWireframeAttribute(q),Ot===void 0)return;Vt=2}let Gt=q.drawRange,Wt=q.attributes.position,we=Gt.start*Vt,We=(Gt.start+Gt.count)*Vt;vt!==null&&(we=Math.max(we,vt.start*Vt),We=Math.min(We,(vt.start+vt.count)*Vt)),Ot!==null?(we=Math.max(we,0),We=Math.min(We,Ot.count)):Wt!=null&&(we=Math.max(we,0),We=Math.min(We,Wt.count));let xe=We-we;if(xe<0||xe===1/0)return;wt.setup(G,Z,pt,q,Ot);let Xn,Lt=Be;if(Ot!==null&&(Xn=S.get(Ot),Lt=ne,Lt.setIndex(Xn)),G.isMesh)Z.wireframe===!0?(Bt.setLineWidth(Z.wireframeLinewidth*Xt()),Lt.setMode(H.LINES)):Lt.setMode(H.TRIANGLES);else if(G.isLine){let Yt=Z.linewidth;Yt===void 0&&(Yt=1),Bt.setLineWidth(Yt*Xt()),G.isLineSegments?Lt.setMode(H.LINES):G.isLineLoop?Lt.setMode(H.LINE_LOOP):Lt.setMode(H.LINE_STRIP)}else G.isPoints?Lt.setMode(H.POINTS):G.isSprite&&Lt.setMode(H.TRIANGLES);if(G.isBatchedMesh)Lt.renderMultiDraw(G._multiDrawStarts,G._multiDrawCounts,G._multiDrawCount);else if(G.isInstancedMesh)Lt.renderInstances(we,xe,G.count);else if(q.isInstancedBufferGeometry){let Yt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ts=Math.min(q.instanceCount,Yt);Lt.renderInstances(we,xe,ts)}else Lt.render(we,xe)};function ae(A,k,q){A.transparent===!0&&A.side===wi&&A.forceSinglePass===!1?(A.side=wn,A.needsUpdate=!0,Ii(A,k,q),A.side=qi,A.needsUpdate=!0,Ii(A,k,q),A.side=wi):Ii(A,k,q)}this.compile=function(A,k,q=null){q===null&&(q=A),g=Rt.get(q),g.init(),C.push(g),q.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),A!==q&&A.traverseVisible(function(G){G.isLight&&G.layers.test(k.layers)&&(g.pushLight(G),G.castShadow&&g.pushShadow(G))}),g.setupLights(M._useLegacyLights);let Z=new Set;return A.traverse(function(G){let vt=G.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let pt=vt[Tt];ae(pt,q,G),Z.add(pt)}else ae(vt,q,G),Z.add(vt)}),C.pop(),g=null,Z},this.compileAsync=function(A,k,q=null){let Z=this.compile(A,k,q);return new Promise(G=>{function vt(){if(Z.forEach(function(Tt){$t.get(Tt).currentProgram.isReady()&&Z.delete(Tt)}),Z.size===0){G(A);return}setTimeout(vt,10)}zt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ve=null;function qe(A){ve&&ve(A)}function Mn(){tn.stop()}function _e(){tn.start()}let tn=new qh;tn.setAnimationLoop(qe),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(A){ve=A,Kt.setAnimationLoop(A),A===null?tn.stop():tn.start()},Kt.addEventListener("sessionstart",Mn),Kt.addEventListener("sessionend",_e),this.render=function(A,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Kt.enabled===!0&&Kt.isPresenting===!0&&(Kt.cameraAutoUpdate===!0&&Kt.updateCamera(k),k=Kt.getCamera()),A.isScene===!0&&A.onBeforeRender(M,A,k,I),g=Rt.get(A,C.length),g.init(),C.push(g),kt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),It.setFromProjectionMatrix(kt),it=this.localClippingEnabled,K=dt.init(this.clippingPlanes,it),v=Ht.get(A,m.length),v.init(),m.push(v),On(A,k,0,M.sortObjects),v.finish(),M.sortObjects===!0&&v.sort(V,W),this.info.render.frame++,K===!0&&dt.beginShadows();let q=g.state.shadowsArray;if(xt.render(q,A,k),K===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Kt.enabled===!1||Kt.isPresenting===!1||Kt.hasDepthSensing()===!1)&&Jt.render(v,A),g.setupLights(M._useLegacyLights),k.isArrayCamera){let Z=k.cameras;for(let G=0,vt=Z.length;G<vt;G++){let Tt=Z[G];bn(v,A,Tt,Tt.viewport)}}else bn(v,A,k);I!==null&&(ie.updateMultisampleRenderTarget(I),ie.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(M,A,k),wt.resetDefaultState(),B=-1,Q=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,m.pop(),m.length>0?v=m[m.length-1]:v=null};function On(A,k,q,Z){if(A.visible===!1)return;if(A.layers.test(k.layers)){if(A.isGroup)q=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(k);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||It.intersectsSprite(A)){Z&&bt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(kt);let Tt=et.update(A),pt=A.material;pt.visible&&v.push(A,Tt,pt,q,bt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||It.intersectsObject(A))){let Tt=et.update(A),pt=A.material;if(Z&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),bt.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),bt.copy(Tt.boundingSphere.center)),bt.applyMatrix4(A.matrixWorld).applyMatrix4(kt)),Array.isArray(pt)){let Ot=Tt.groups;for(let Vt=0,Gt=Ot.length;Vt<Gt;Vt++){let Wt=Ot[Vt],we=pt[Wt.materialIndex];we&&we.visible&&v.push(A,Tt,we,q,bt.z,Wt)}}else pt.visible&&v.push(A,Tt,pt,q,bt.z,null)}}let vt=A.children;for(let Tt=0,pt=vt.length;Tt<pt;Tt++)On(vt[Tt],k,q,Z)}function bn(A,k,q,Z){let G=A.opaque,vt=A.transmissive,Tt=A.transparent;g.setupLightsView(q),K===!0&&dt.setGlobalState(M.clippingPlanes,q),vt.length>0&&fe(G,vt,k,q),Z&&Bt.viewport(w.copy(Z)),G.length>0&&Ee(G,k,q),vt.length>0&&Ee(vt,k,q),Tt.length>0&&Ee(Tt,k,q),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function fe(A,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let vt=ee.isWebGL2;Mt===null&&(Mt=new Ci(1,1,{generateMipmaps:!0,type:zt.has("EXT_color_buffer_half_float")?Lr:Xi,minFilter:fs,samples:vt?4:0})),M.getDrawingBufferSize(St),vt?Mt.setSize(St.x,St.y):Mt.setSize($a(St.x),$a(St.y));let Tt=M.getRenderTarget();M.setRenderTarget(Mt),M.getClearColor(ot),D=M.getClearAlpha(),D<1&&M.setClearColor(16777215,.5),M.clear();let pt=M.toneMapping;M.toneMapping=Wi,Ee(A,q,Z),ie.updateMultisampleRenderTarget(Mt),ie.updateRenderTargetMipmap(Mt);let Ot=!1;for(let Vt=0,Gt=k.length;Vt<Gt;Vt++){let Wt=k[Vt],we=Wt.object,We=Wt.geometry,xe=Wt.material,Xn=Wt.group;if(xe.side===wi&&we.layers.test(Z.layers)){let Lt=xe.side;xe.side=wn,xe.needsUpdate=!0,Wn(we,q,Z,We,xe,Xn),xe.side=Lt,xe.needsUpdate=!0,Ot=!0}}Ot===!0&&(ie.updateMultisampleRenderTarget(Mt),ie.updateRenderTargetMipmap(Mt)),M.setRenderTarget(Tt),M.setClearColor(ot,D),M.toneMapping=pt}function Ee(A,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let G=0,vt=A.length;G<vt;G++){let Tt=A[G],pt=Tt.object,Ot=Tt.geometry,Vt=Z===null?Tt.material:Z,Gt=Tt.group;pt.layers.test(q.layers)&&Wn(pt,k,q,Ot,Vt,Gt)}}function Wn(A,k,q,Z,G,vt){A.onBeforeRender(M,k,q,Z,G,vt),A.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),G.onBeforeRender(M,k,q,Z,A,vt),G.transparent===!0&&G.side===wi&&G.forceSinglePass===!1?(G.side=wn,G.needsUpdate=!0,M.renderBufferDirect(q,k,Z,G,A,vt),G.side=qi,G.needsUpdate=!0,M.renderBufferDirect(q,k,Z,G,A,vt),G.side=wi):M.renderBufferDirect(q,k,Z,G,A,vt),A.onAfterRender(M,k,q,Z,G,vt)}function Ii(A,k,q){k.isScene!==!0&&(k=me);let Z=$t.get(A),G=g.state.lights,vt=g.state.shadowsArray,Tt=G.state.version,pt=lt.getParameters(A,G.state,vt,k,q),Ot=lt.getProgramCacheKey(pt),Vt=Z.programs;Z.environment=A.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(A.isMeshStandardMaterial?L:ze).get(A.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&A.envMap===null?k.environmentRotation:A.envMapRotation,Vt===void 0&&(A.addEventListener("dispose",X),Vt=new Map,Z.programs=Vt);let Gt=Vt.get(Ot);if(Gt!==void 0){if(Z.currentProgram===Gt&&Z.lightsStateVersion===Tt)return vr(A,pt),Gt}else pt.uniforms=lt.getUniforms(A),A.onBuild(q,pt,M),A.onBeforeCompile(pt,M),Gt=lt.acquireProgram(pt,Ot),Vt.set(Ot,Gt),Z.uniforms=pt.uniforms;let Wt=Z.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Wt.clippingPlanes=dt.uniform),vr(A,pt),Z.needsLights=Xr(A),Z.lightsStateVersion=Tt,Z.needsLights&&(Wt.ambientLightColor.value=G.state.ambient,Wt.lightProbe.value=G.state.probe,Wt.directionalLights.value=G.state.directional,Wt.directionalLightShadows.value=G.state.directionalShadow,Wt.spotLights.value=G.state.spot,Wt.spotLightShadows.value=G.state.spotShadow,Wt.rectAreaLights.value=G.state.rectArea,Wt.ltc_1.value=G.state.rectAreaLTC1,Wt.ltc_2.value=G.state.rectAreaLTC2,Wt.pointLights.value=G.state.point,Wt.pointLightShadows.value=G.state.pointShadow,Wt.hemisphereLights.value=G.state.hemi,Wt.directionalShadowMap.value=G.state.directionalShadowMap,Wt.directionalShadowMatrix.value=G.state.directionalShadowMatrix,Wt.spotShadowMap.value=G.state.spotShadowMap,Wt.spotLightMatrix.value=G.state.spotLightMatrix,Wt.spotLightMap.value=G.state.spotLightMap,Wt.pointShadowMap.value=G.state.pointShadowMap,Wt.pointShadowMatrix.value=G.state.pointShadowMatrix),Z.currentProgram=Gt,Z.uniformsList=null,Gt}function yr(A){if(A.uniformsList===null){let k=A.currentProgram.getUniforms();A.uniformsList=tr.seqWithValue(k.seq,A.uniforms)}return A.uniformsList}function vr(A,k){let q=$t.get(A);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function As(A,k,q,Z,G){k.isScene!==!0&&(k=me),ie.resetTextureUnits();let vt=k.fog,Tt=Z.isMeshStandardMaterial?k.environment:null,pt=I===null?M.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Ji,Ot=(Z.isMeshStandardMaterial?L:ze).get(Z.envMap||Tt),Vt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Gt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),Wt=!!q.morphAttributes.position,we=!!q.morphAttributes.normal,We=!!q.morphAttributes.color,xe=Wi;Z.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(xe=M.toneMapping);let Xn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Lt=Xn!==void 0?Xn.length:0,Yt=$t.get(Z),ts=g.state.lights;if(K===!0&&(it===!0||A!==Q)){let pn=A===Q&&Z.id===B;dt.setState(Z,A,pn)}let Ae=!1;Z.version===Yt.__version?(Yt.needsLights&&Yt.lightsStateVersion!==ts.state.version||Yt.outputColorSpace!==pt||G.isBatchedMesh&&Yt.batching===!1||!G.isBatchedMesh&&Yt.batching===!0||G.isInstancedMesh&&Yt.instancing===!1||!G.isInstancedMesh&&Yt.instancing===!0||G.isSkinnedMesh&&Yt.skinning===!1||!G.isSkinnedMesh&&Yt.skinning===!0||G.isInstancedMesh&&Yt.instancingColor===!0&&G.instanceColor===null||G.isInstancedMesh&&Yt.instancingColor===!1&&G.instanceColor!==null||G.isInstancedMesh&&Yt.instancingMorph===!0&&G.morphTexture===null||G.isInstancedMesh&&Yt.instancingMorph===!1&&G.morphTexture!==null||Yt.envMap!==Ot||Z.fog===!0&&Yt.fog!==vt||Yt.numClippingPlanes!==void 0&&(Yt.numClippingPlanes!==dt.numPlanes||Yt.numIntersection!==dt.numIntersection)||Yt.vertexAlphas!==Vt||Yt.vertexTangents!==Gt||Yt.morphTargets!==Wt||Yt.morphNormals!==we||Yt.morphColors!==We||Yt.toneMapping!==xe||ee.isWebGL2===!0&&Yt.morphTargetsCount!==Lt)&&(Ae=!0):(Ae=!0,Yt.__version=Z.version);let oi=Yt.currentProgram;Ae===!0&&(oi=Ii(Z,k,G));let dn=!1,es=!1,Ts=!1,Ze=oi.getUniforms(),Cn=Yt.uniforms;if(Bt.useProgram(oi.program)&&(dn=!0,es=!0,Ts=!0),Z.id!==B&&(B=Z.id,es=!0),dn||Q!==A){Ze.setValue(H,"projectionMatrix",A.projectionMatrix),Ze.setValue(H,"viewMatrix",A.matrixWorldInverse);let pn=Ze.map.cameraPosition;pn!==void 0&&pn.setValue(H,bt.setFromMatrixPosition(A.matrixWorld)),ee.logarithmicDepthBuffer&&Ze.setValue(H,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&Ze.setValue(H,"isOrthographic",A.isOrthographicCamera===!0),Q!==A&&(Q=A,es=!0,Ts=!0)}if(G.isSkinnedMesh){Ze.setOptional(H,G,"bindMatrix"),Ze.setOptional(H,G,"bindMatrixInverse");let pn=G.skeleton;pn&&(ee.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),Ze.setValue(H,"boneTexture",pn.boneTexture,ie)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}G.isBatchedMesh&&(Ze.setOptional(H,G,"batchingTexture"),Ze.setValue(H,"batchingTexture",G._matricesTexture,ie));let Yn=q.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0&&ee.isWebGL2===!0)&&ht.update(G,q,oi),(es||Yt.receiveShadow!==G.receiveShadow)&&(Yt.receiveShadow=G.receiveShadow,Ze.setValue(H,"receiveShadow",G.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Cn.envMap.value=Ot,Cn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),es&&(Ze.setValue(H,"toneMappingExposure",M.toneMappingExposure),Yt.needsLights&&Li(Cn,Ts),vt&&Z.fog===!0&&at.refreshFogUniforms(Cn,vt),at.refreshMaterialUniforms(Cn,Z,tt,J,Mt),tr.upload(H,yr(Yt),Cn,ie)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(tr.upload(H,yr(Yt),Cn,ie),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&Ze.setValue(H,"center",G.center),Ze.setValue(H,"modelViewMatrix",G.modelViewMatrix),Ze.setValue(H,"normalMatrix",G.normalMatrix),Ze.setValue(H,"modelMatrix",G.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let pn=Z.uniformsGroups;for(let Mr=0,ai=pn.length;Mr<ai;Mr++)if(ee.isWebGL2){let ns=pn[Mr];At.update(ns,oi),At.bind(ns,oi)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return oi}function Li(A,k){A.ambientLightColor.needsUpdate=k,A.lightProbe.needsUpdate=k,A.directionalLights.needsUpdate=k,A.directionalLightShadows.needsUpdate=k,A.pointLights.needsUpdate=k,A.pointLightShadows.needsUpdate=k,A.spotLights.needsUpdate=k,A.spotLightShadows.needsUpdate=k,A.rectAreaLights.needsUpdate=k,A.hemisphereLights.needsUpdate=k}function Xr(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return F},this.getActiveMipmapLevel=function(){return P},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,k,q){$t.get(A.texture).__webglTexture=k,$t.get(A.depthTexture).__webglTexture=q;let Z=$t.get(A);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||zt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,k){let q=$t.get(A);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(A,k=0,q=0){I=A,F=k,P=q;let Z=!0,G=null,vt=!1,Tt=!1;if(A){let Ot=$t.get(A);Ot.__useDefaultFramebuffer!==void 0?(Bt.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1):Ot.__webglFramebuffer===void 0?ie.setupRenderTarget(A):Ot.__hasExternalTextures&&ie.rebindTextures(A,$t.get(A.texture).__webglTexture,$t.get(A.depthTexture).__webglTexture);let Vt=A.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Tt=!0);let Gt=$t.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Gt[k])?G=Gt[k][q]:G=Gt[k],vt=!0):ee.isWebGL2&&A.samples>0&&ie.useMultisampledRTT(A)===!1?G=$t.get(A).__webglMultisampledFramebuffer:Array.isArray(Gt)?G=Gt[q]:G=Gt,w.copy(A.viewport),z.copy(A.scissor),nt=A.scissorTest}else w.copy(st).multiplyScalar(tt).floor(),z.copy(rt).multiplyScalar(tt).floor(),nt=yt;if(Bt.bindFramebuffer(H.FRAMEBUFFER,G)&&ee.drawBuffers&&Z&&Bt.drawBuffers(A,G),Bt.viewport(w),Bt.scissor(z),Bt.setScissorTest(nt),vt){let Ot=$t.get(A.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,Ot.__webglTexture,q)}else if(Tt){let Ot=$t.get(A.texture),Vt=k||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,Ot.__webglTexture,q||0,Vt)}B=-1},this.readRenderTargetPixels=function(A,k,q,Z,G,vt,Tt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let pt=$t.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(pt=pt[Tt]),pt){Bt.bindFramebuffer(H.FRAMEBUFFER,pt);try{let Ot=A.texture,Vt=Ot.format,Gt=Ot.type;if(Vt!==Qn&&Et.convert(Vt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Wt=Gt===Lr&&(zt.has("EXT_color_buffer_half_float")||ee.isWebGL2&&zt.has("EXT_color_buffer_float"));if(Gt!==Xi&&Et.convert(Gt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Gt===Ai&&(ee.isWebGL2||zt.has("OES_texture_float")||zt.has("WEBGL_color_buffer_float")))&&!Wt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=A.width-Z&&q>=0&&q<=A.height-G&&H.readPixels(k,q,Z,G,Et.convert(Vt),Et.convert(Gt),vt)}finally{let Ot=I!==null?$t.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(A,k,q=0){let Z=Math.pow(2,-q),G=Math.floor(k.image.width*Z),vt=Math.floor(k.image.height*Z);ie.setTexture2D(k,0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,A.x,A.y,G,vt),Bt.unbindTexture()},this.copyTextureToTexture=function(A,k,q,Z=0){let G=k.image.width,vt=k.image.height,Tt=Et.convert(q.format),pt=Et.convert(q.type);ie.setTexture2D(q,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Z,A.x,A.y,G,vt,Tt,pt,k.image.data):k.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Z,A.x,A.y,k.mipmaps[0].width,k.mipmaps[0].height,Tt,k.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,Z,A.x,A.y,Tt,pt,k.image),Z===0&&q.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),Bt.unbindTexture()},this.copyTextureToTexture3D=function(A,k,q,Z,G=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=Math.round(A.max.x-A.min.x),Tt=Math.round(A.max.y-A.min.y),pt=A.max.z-A.min.z+1,Ot=Et.convert(Z.format),Vt=Et.convert(Z.type),Gt;if(Z.isData3DTexture)ie.setTexture3D(Z,0),Gt=H.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)ie.setTexture2DArray(Z,0),Gt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let Wt=H.getParameter(H.UNPACK_ROW_LENGTH),we=H.getParameter(H.UNPACK_IMAGE_HEIGHT),We=H.getParameter(H.UNPACK_SKIP_PIXELS),xe=H.getParameter(H.UNPACK_SKIP_ROWS),Xn=H.getParameter(H.UNPACK_SKIP_IMAGES),Lt=q.isCompressedTexture?q.mipmaps[G]:q.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,Lt.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Lt.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,A.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,A.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,A.min.z),q.isDataTexture||q.isData3DTexture?H.texSubImage3D(Gt,G,k.x,k.y,k.z,vt,Tt,pt,Ot,Vt,Lt.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D(Gt,G,k.x,k.y,k.z,vt,Tt,pt,Ot,Lt.data):H.texSubImage3D(Gt,G,k.x,k.y,k.z,vt,Tt,pt,Ot,Vt,Lt),H.pixelStorei(H.UNPACK_ROW_LENGTH,Wt),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,we),H.pixelStorei(H.UNPACK_SKIP_PIXELS,We),H.pixelStorei(H.UNPACK_SKIP_ROWS,xe),H.pixelStorei(H.UNPACK_SKIP_IMAGES,Xn),G===0&&Z.generateMipmaps&&H.generateMipmap(Gt),Bt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?ie.setTextureCube(A,0):A.isData3DTexture?ie.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?ie.setTexture2DArray(A,0):ie.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){F=0,P=0,I=null,Bt.reset(),wt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Rl?"display-p3":"srgb",e.unpackColorSpace=be.workingColorSpace===Jo?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},ul=class extends or{};ul.prototype.isWebGL1Renderer=!0;var Ho=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new qt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Vo=class extends un{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Go=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ya,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Wh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},gn=new O,Ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyMatrix4(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.applyNormalMatrix(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)gn.fromBufferAttribute(this,e),gn.transformDirection(t),this.setXYZ(e,gn.x,gn.y,gn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=hi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=hi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=hi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=hi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=hi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},pi=class extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Ys,Rr=new O,qs=new O,Zs=new O,$s=new Zt,Fr=new Zt,Qh=new Oe,_o=new O,Pr=new O,yo=new O,wh=new Zt,Ba=new Zt,Ah=new Zt,Ri=class extends un{constructor(t=new pi){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new ei;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Go(e,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new Ur(i,3,0,!1)),Ys.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=Ys,this.material=t,this.center=new Zt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),qs.setFromMatrixScale(this.matrixWorld),Qh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Zs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&qs.multiplyScalar(-Zs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;vo(_o.set(-.5,-.5,0),Zs,a,qs,s,r),vo(Pr.set(.5,-.5,0),Zs,a,qs,s,r),vo(yo.set(.5,.5,0),Zs,a,qs,s,r),wh.set(0,0),Ba.set(1,0),Ah.set(1,1);let o=t.ray.intersectTriangle(_o,Pr,yo,!1,Rr);if(o===null&&(vo(Pr.set(-.5,.5,0),Zs,a,qs,s,r),Ba.set(0,1),o=t.ray.intersectTriangle(_o,yo,Pr,!1,Rr),o===null))return;let l=t.ray.origin.distanceTo(Rr);l<t.near||l>t.far||e.push({distance:l,point:Rr.clone(),uv:ds.getInterpolation(Rr,_o,Pr,yo,wh,Ba,Ah,new Zt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function vo(n,t,e,i,s,r){$s.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*$s.x-s*$s.y,Fr.y=s*$s.x+r*$s.y):Fr.copy($s),n.copy(t),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(Qh)}var mi=class extends In{constructor(t,e,i,s,r,a,o,l,h){super(t,e,i,s,r,a,o,l,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Br=class n extends ei{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],h=[],u=[],f=t,d=(e-t)/s,p=new O,x=new Zt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=f*Math.cos(m),p.y=f*Math.sin(m),l.push(p.x,p.y,p.z),h.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,u.push(x.x,x.y)}f+=d}for(let v=0;v<s;v++){let g=v*(i+1);for(let m=0;m<i;m++){let C=m+g,M=C,R=C+i+1,F=C+i+2,P=C+1;o.push(M,R,P),o.push(R,F,P)}}this.setIndex(o),this.setAttribute("position",new Pn(l,3)),this.setAttribute("normal",new Pn(h,3)),this.setAttribute("uv",new Pn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ni=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hh,this.normalScale=new Zt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Tl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Mo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function nx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ar=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fl=class extends ar{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Dc,endingEnd:Dc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case zc:r=t,o=2*e-i;break;case Nc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case zc:a=t,l=2*i-e;break;case Nc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),v=x*x,g=v*x,m=-d*g+2*d*v-d*x,C=(1+d)*g+(-1.5-2*d)*v+(-.5+d)*x+1,M=(-1-p)*g+(1.5+p)*v+.5*x,R=p*g-p*v;for(let F=0;F!==o;++F)r[F]=m*a[u+F]+C*a[h+F]+M*a[l+F]+R*a[f+F];return r}},dl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,u=(i-e)/(s-e),f=1-u;for(let d=0;d!==o;++d)r[d]=a[h+d]*f+a[l+d]*u;return r}},pl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ii=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mo(e,this.TimeBufferType),this.values=Mo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Mo(t.times,Array),values:Mo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new pl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new fl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case So:e=this.InterpolantFactoryMethodDiscrete;break;case Eo:e=this.InterpolantFactoryMethodLinear;break;case ua:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return So;case this.InterpolantFactoryMethodLinear:return Eo;case this.InterpolantFactoryMethodSmooth:return ua}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&nx(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ua,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)l=!0;else{let f=o*i,d=f-i,p=f+i;for(let x=0;x!==i;++x){let v=e[f+x];if(v!==e[d+x]||v!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let f=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[f+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,h=0;h!==i;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ii.prototype.TimeBufferType=Float32Array;ii.prototype.ValueBufferType=Float32Array;ii.prototype.DefaultInterpolation=Eo;var xs=class extends ii{};xs.prototype.ValueTypeName="bool";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=So;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var ml=class extends ii{};ml.prototype.ValueTypeName="color";var gl=class extends ii{};gl.prototype.ValueTypeName="number";var xl=class extends ar{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)ui.slerpFlat(r,0,a,h-o,a,h,l);return r}},Or=class extends ii{InterpolantFactoryMethodLinear(t){return new xl(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=Eo;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var _s=class extends ii{};_s.prototype.ValueTypeName="string";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=So;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var _l=class extends ii{};_l.prototype.ValueTypeName="vector";var yl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return h.push(u,f),this},this.removeHandler=function(u){let f=h.indexOf(u);return f!==-1&&h.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=h.length;f<d;f+=2){let p=h[f],x=h[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null}}},ix=new yl,vl=class{constructor(t){this.manager=t!==void 0?t:ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};vl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Wo=class extends un{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new qt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Xo=class extends Wo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Oa=new Oe,Th=new O,Ch=new O,Ml=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Zt(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Zt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Th.setFromMatrixPosition(t.matrixWorld),e.position.copy(Th),Ch.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Ch),e.updateMatrixWorld(),Oa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Oa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Oa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var bl=class extends Ml{constructor(){super(new Bo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Yo=class extends Wo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(un.DEFAULT_UP),this.updateMatrix(),this.target=new un,this.shadow=new bl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var qo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Rh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Rh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Rh(){return(typeof performance=="undefined"?Date:performance).now()}var Pl="\\[\\]\\.:\\/",sx=new RegExp("["+Pl+"]","g"),Il="[^"+Pl+"]",rx="[^"+Pl.replace("\\.","")+"]",ox=/((?:WC+[\/:])*)/.source.replace("WC",Il),ax=/(WCOD+)?/.source.replace("WCOD",rx),lx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Il),cx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Il),hx=new RegExp("^"+ox+ax+lx+cx+"$"),ux=["material","materials","bones","map"],Sl=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(sx,"")}static parseTrackName(t){let e=hx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);ux.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=Sl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var jx=new Float32Array(1);var Fh=new Oe,Zo=class{constructor(t,e,i=0,s=1/0){this.ray=new Lo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Fh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Fh),this}intersectObject(t,e=!0,i=[]){return El(t,this,i,e),i.sort(Ph),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)El(t[s],this,i,e);return i.sort(Ph),i}};function Ph(n,t){return n.distance-t.distance}function El(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)El(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:wl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=wl);function eu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new ei,h=0;for(let u=0;u<n.length;++u){let f=n[u],d=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(f.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(f.morphAttributes[p])}if(t){let p;if(e)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(h,p,u),h+=p}}if(e){let u=0,f=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=n[d].attributes.position.count}l.setIndex(f)}for(let u in r){let f=tu(r[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in a){let f=a[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let v=0;v<a[u].length;++v)p.push(a[u][v][d]);let x=tu(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function tu(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new an(a,e,i),l=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let f=l/e;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<e;x++){let v=u.getComponent(d,x);o.setComponent(d+f,x,v)}}else a.set(u.array,l);l+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var fx=1/16;function ys(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function cr(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Fi={};function dx(){return Fi.solid||(Fi.solid=new ni({vertexColors:!0})),Fi.solid}function px(){return Fi.glass||(Fi.glass=new ni({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Fi.glass}function mx(){return Fi.glow||(Fi.glow=new ti({vertexColors:!0})),Fi.glow}var Qo=new qt;function Dn(n,{scale:t=fx,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=ys(e),a={solid:[],glass:[],glow:[]};for(let l of n){if(!l)continue;let[h,u,f,d,p,x,v,g]=l;if(d<=0||p<=0||x<=0)continue;let m=new Ln(d*t,p*t,x*t);m.translate(h*t,(u+p/2)*t,f*t),Qo.set(v);let C=1+(r()*2-1)*i,M=m.attributes.position.count,R=new Float32Array(M*3);for(let F=0;F<M;F++)R[F*3]=Math.min(1,Qo.r*C),R[F*3+1]=Math.min(1,Qo.g*C),R[F*3+2]=Math.min(1,Qo.b*C);m.setAttribute("color",new an(R,3)),a[g&&a[g]?g:"solid"].push(m)}let o=new Ie;for(let[l,h]of Object.entries(a)){if(!h.length)continue;let u=eu(h);h.forEach(p=>p.dispose());let f=l==="glass"?px():l==="glow"?mx():dx(),d=new Ue(u,f);d.castShadow=s&&l!=="glass",d.receiveShadow=s,o.add(d)}return o}function nu(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,l,h,u,f,d]=a;t=Math.min(t,o-u/2),e=Math.max(e,o+u/2),s=Math.min(s,h-d/2),r=Math.max(r,h+d/2),i=Math.max(i,l+f)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var si="#B9784A",Ce="#8A5634",iu="#D9A066",Ft="#FFFFFF",zn="#F2EEE8",jt="#2B1E3A";function rn(n,t,e,i,s,r,a=1){let o=[];for(let l=0;l<i;l+=a){let h=Math.round(Math.sqrt(Math.max(.25,i*i-(l+.5)*(l+.5))));o.push([n,t,e+l+a/2,h*2,s,a,r]),o.push([n,t,e-l-a/2,h*2,s,a,r])}return o}function vs(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let l=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,l*2,1,i,s]),a.push([n,t-o-1,r+i/2,l*2,1,i,s])}return a}var Dl={bed:()=>[[0,0,0,22,4,34,si],[-10,0,-16,2,2,2,Ce],[10,0,-16,2,2,2,Ce],[-10,0,16,2,2,2,Ce],[10,0,16,2,2,2,Ce],[0,4,0,20,4,32,Ft],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,si],[0,16,-17.5,18,2,2.4,iu],[0,0,17.5,22,10,2,si]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,jt],[-2,11,3.6,1,1.2,.4,jt],[2,11,3.6,1,1.2,.4,jt],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,si],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Ft]],clock:()=>[...vs(0,0,6,1.5,Ce),...vs(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,jt],[1.2,-.5,2.5,3.4,1,.4,jt],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,jt],[4.5,-.5,2.2,1,1,.4,jt],[-4.5,-.5,2.2,1,1,.4,jt]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,zn],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,zn],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,zn],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Ce],[0,0,0,12,2,6,Ce],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,jt],[0,16,1,2.4,13,1.6,Ce],[0,29,1,3.4,4,1.8,jt],[0,3,2.6,4,1,.5,Ce],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,jt],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Ft],[3.5,0,-6,2.5,9,2.5,Ft],[-3.5,0,6,2.5,9,2.5,Ft],[3.5,0,6,2.5,9,2.5,Ft],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Ft],[0,13,8.5,6,9,5,Ft],[0,18,11.5,6,6,9,Ft],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,jt],[3.1,21,13,.4,1.5,1.5,jt],[-2,24,10,1.5,2.5,1.5,Ft],[2,24,10,1.5,2.5,1.5,Ft],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Ce],[4.5,0,-4.5,1.5,8,1.5,Ce],[-4.5,0,4.5,1.5,8,1.5,Ce],[4.5,0,4.5,1.5,8,1.5,Ce],[0,8,0,11,1.5,11,si],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Ce],[4.5,9.5,-4.8,1.5,10,1.5,Ce],[0,15,-4.8,9,4,1.2,si]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Ft],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Ft],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Ft],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...rn(0,0,0,6,1.2,"#E0A458"),...rn(0,1.2,0,5,.5,"#E8473C"),...rn(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Ft],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Ft],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Ft],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Ft]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,jt],[0,6.6,0,.8,.6,.8,jt],[2.5,5.6,-1,.8,1,.8,jt],[1,5,2.8,.8,.8,.8,jt],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Ft],...vs(0,13.5,4.5,1.4,"#FF5C9A",-.7),...vs(0,13.5,3.2,1.6,"#FFD43B",-.8),...vs(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,jt],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Ce],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,si],[-6.5,1.5,4.6,11,4,.4,Ce],[6.5,1.5,4.6,11,4,.4,Ce],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Ft,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Ft],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,jt]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Ce],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Ft],[-14,-7,1.5,4,3,2,Ft],[12,-8,1.5,6,3,2,Ft],[14,-7,1.5,4,3,2,Ft]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>Ll({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>Ll({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Ft],[0,4,-7.5,32,7,2,Ft],[0,4,7.5,32,7,2,Ft],[-15,4,0,2,7,13,Ft],[15,4,0,2,7,13,Ft],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Ft],[0,6,1.5,10,2,11,zn],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Ft],[0,18,-5,12,1.4,5,zn],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...vs(0,0,8,1,"#C9A227"),...vs(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Ft,"glow"],[-1,4,1.5,1,1,.2,Ft,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,jt],[2.6,7,3.5,.4,1.2,1.2,jt],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Ft],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Ft],[5,0,1,2,1,6,Ft],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Ft],[0,8,0,1.6,1.4,1.6,Ft],[0,9.4,0,1,1.6,1,Ft],[1,10.4,0,2.4,.8,1,Ft]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Ft],[3,7,5.6,1.5,1.5,.3,Ft],[0,11,0,2,.3,2,Ft],[5.6,7.5,1,.3,1.5,2,Ft],[-5.6,7.5,-2,.3,1.5,2,Ft]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...rn(0,e,0,i,1,Ft,.5))}return n.push([0,3,3.95,2.4,2,.4,jt],[3.95,3,0,.4,2,2.4,jt],[0,3,-3.95,2.4,2,.4,jt],[-3.95,3,0,.4,2,2.4,jt],[0,7.8,0,2.4,.4,2.4,jt],[2.6,5.6,2.6,1.4,1.2,1.4,jt],[-2.6,5.6,-2.6,1.4,1.2,1.4,jt],[2.6,1.2,-2.6,1.4,1.2,1.4,jt],[-2.6,1.2,2.6,1.4,1.2,1.4,jt]),n},butterfly:()=>[[0,-1,0,1,1,6,jt],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,jt],[.7,0,-3.5,.3,.3,2,jt]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,jt],[0,-2.1,1.8,4.2,4.2,1,jt],[0,-1.5,-3.8,3,3,2,jt],[-.8,-.5,-4.85,.5,.8,.3,Ft],[.8,-.5,-4.85,.5,.8,.3,Ft],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,jt]],bunny:()=>Ll({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Ft],[20,0,6,2,20,2,Ft],[0,18,6,42,2,2,Ft],[-20,0,-7,1.4,19,1.4,zn],[20,0,-7,1.4,19,1.4,zn],[0,18,-7,40,1.4,1.4,zn],[-20,18,0,1.4,1.4,14,zn],[20,18,0,1.4,1.4,14,zn],[0,0,-7,40,.8,1.4,zn],[-20,0,0,1.4,.8,14,zn],[20,0,0,1.4,.8,14,zn],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Ft],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,l=3.6-r*.6;for(let h of[-l,0,l])s.push([h,a,6.5-l,.3,o,.3,t],[h,a,6.5+l,.3,o,.3,t],[-l,a,6.5+h,.3,o,.3,t],[l,a,6.5+h,.3,o,.3,t]);s.push([0,a,6.5-l,2*l,.3,.3,t],[0,a,6.5+l,2*l,.3,.3,t],[-l,a,6.5,.3,.3,2*l,t],[l,a,6.5,.3,.3,2*l,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,jt],[8,0,3,.5,6.1,6.2,jt],[8,0,3,6.2,6.1,.5,jt]),s},fountain:()=>[...rn(0,0,0,16,2,"#A9B1BC"),...rn(0,2,0,16,3,"#C0C7D1"),...rn(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...rn(0,13,0,7,2,"#C0C7D1"),...rn(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Ce],[15,0,13,16,2,12,Ce],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Ce],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Ce]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...rn(0,0,0,8,3,"#FF8A3D"),...rn(0,3,0,7,3,"#FF8A3D"),...rn(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...rn(0,0,0,20,.6,"#5CC0F7"),...rn(0,.6,0,15,.3,"#BDE7FF"),...rn(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...rn(-7,0,-6,9,.6,"#FF4F7B"),...rn(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...rn(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,si],[0,4,7.8,13,3.5,.6,Ce],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,si],[0,15.4,0,50,.3,28,Ft],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Ce])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Ce],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,si])],sink:()=>[[0,0,0,52,15,17,Ft],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]],desk:()=>[[0,11,0,30,1.6,16,"#E8E2D8"],[0,12.6,0,29,.3,15,"#F7F4EE"],[-13.5,0,0,2,11,14,"#B8B2A8"],[13.5,0,0,2,11,14,"#B8B2A8"],[0,4,-6.5,25,7,1,"#CFC8BC"],[9,7,1,8,4,12,"#D8D1C5"],[9,8.6,7.1,3,.8,.4,"#8A8172"]],pc:()=>[[0,0,-3,5,.8,4,"#3A3A44"],[0,.8,-3.5,1.4,4,1.2,"#3A3A44"],[0,3.6,-3.2,15,9.5,1.3,"#26262E"],[0,4.2,-2.5,13.6,8.3,.2,"#5EC8FF","glow"],[-3,9.4,-2.3,6,1.2,.2,Ft,"glow"],[-2,7.4,-2.3,8,.9,.2,"#FFD43B","glow"],[-3.5,5.4,-2.3,4.5,1.2,.2,"#7ED957","glow"],[2.5,5.4,-2.3,4,1.2,.2,"#FF8FB1","glow"],[0,0,3.2,12,.7,3.6,"#E4E4EA"],[0,.7,3.2,11,.2,3,"#B9B9C4"],[8.6,0,3.4,1.8,.7,2.6,"#E4E4EA"]],ochair:()=>[[0,0,0,11,1,1.6,"#30303A"],[0,0,0,1.6,1,11,"#30303A"],[0,1,0,1.6,7,1.6,"#6B6B78"],[0,8,.5,11,2.2,11,"#3F5BD9"],[0,9.2,-5.2,1.6,2.5,1.2,"#6B6B78"],[0,11,-5.4,10,10,1.8,"#3F5BD9"],[0,12,-4.5,8,7,.4,"#5873F0"],[-5.8,10,1,1,3.5,1,"#30303A"],[5.8,10,1,1,3.5,1,"#30303A"],[-5.8,13,0,1.6,.8,7,"#30303A"],[5.8,13,0,1.6,.8,7,"#30303A"]],reception:()=>[[0,0,0,44,15,11,"#8E6CFF"],[0,15,0,46,1.2,13,"#F7F4EE"],[0,4,5.6,40,2,.4,"#FFD43B"],[-14,16.2,0,6,2,4,"#FFD43B"],[12,16.2,-1,4,6,1,"#26262E"],[12,16.6,-.4,3.4,5,.2,"#5EC8FF","glow"]],shelf:()=>[[0,0,0,26,30,8,si],[0,0,3.9,23,28,.4,Ce],...[2,10,18].flatMap((n,t)=>[[0,n+6.6,3.5,23,.8,7,iu],...[-9,-5.5,-2,2,5.5,9].map((e,i)=>[e,n,3.2,2.6,6-(i+t)%3,6,["#FF5A5F","#3FA9F5","#FFD43B","#2EC27E","#8E6CFF","#FF9F43"][(i+t*2)%6]])])],cooler:()=>[[0,0,0,9,15,9,"#F2EEE8"],[0,10,4.6,5,3,.4,"#C0C7D1"],[-1.5,8,4.8,1.2,1.2,.8,"#3FA9F5"],[1.5,8,4.8,1.2,1.2,.8,"#FF5A5F"],[0,15,0,7,9,7,"#9FD8F5","glow"],[0,24,0,3,1.5,3,"#3FA9F5"]]};function Ll({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":jt],[-2,8.6,6.55,1,1.4,.4,jt],[2,8.6,6.55,1,1.4,.4,jt]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var yn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},desk:{surface:12.9/16},pc:{small:!0},reception:{surface:16.2/16},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},su={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},ochair:{y:10.2,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]]},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var ce={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},pe="#2B1E3A",Se="#FFFFFF",ye="#FFD43B",kr="#E8B800",gx="rgba(255,120,160,0.55)",xx={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function ta(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,l)=>{xx[o].forEach((h,u)=>{h.split("").forEach((f,d)=>{f==="1"&&r.push([-a/2+(l*4+d+.5)*s,i+(4-u)*s,e,s,s,.3,t])})})}),r}var gi=(n,t,e,i=ye,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function _x(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function yx(n,t,e){let i=(r,a,o=1,l=1)=>n.fillRect(r,a,o,l);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||pe;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=Se,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=gx,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=pe,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var Qt=n=>n,zl={boni:Qt({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:Qt({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,ye]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:Qt({skin:ce.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,Se],[-1,5,2.6,1,1,.3,Se],[1,5,2.6,1,1,.3,Se]),n.head.push(...gi(3.5,8.5,5.5))}}),noam:Qt({skin:ce.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...gi(0,3,2.6))}}),pitzi:Qt({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:Qt({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:Qt({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,ye])}}),lola:Qt({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:Qt({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:Qt({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:Qt({skin:ce.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...gi(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:Qt({skin:ce.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,ye])}}),astro:Qt({skin:ce.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>au(n,"#FF5A5F")}),astro_g:Qt({skin:ce.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>au(n,"#8E6CFF")}),goli:Qt({skin:ce.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:Se,shoes:pe,extra:n=>{n.body.push(...ta("10",Se,2.65)),n.root.push(...ru(6,0,4))}}),goli_g:Qt({skin:ce.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:Se,shoes:pe,extra:n=>{n.body.push(...ta("10",Se,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...ru(6,0,4))}}),sali:Qt({skin:ce.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:Se,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...ta("7",Se,2.65)),n.armR.push(...ou(0,-13.5,0))}}),sali_g:Qt({skin:ce.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:Se,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...ta("7",Se,2.65)),n.armR.push(...ou(0,-13.5,0))}}),ginga:Qt({skin:ce.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:ce.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,ye],[2,-2,2.8,1,2.5,.6,ye])}}),ginga_g:Qt({skin:ce.tan,hair:"#2B1E14",style:"ponytail",shirt:ye,pants:"#F4F4F8",shoes:ce.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:Qt({skin:ce.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:pe,fringe:!1,extra:n=>lu(n,"#FF5A5F")}),turbo_g:Qt({skin:ce.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:pe,extra:n=>lu(n,"#FF5C9A")}),ninja:Qt({skin:ce.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:ce.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>cu(n,ye)}),ninja_g:Qt({skin:ce.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:ce.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>cu(n,Se)}),wizard_b:Qt({skin:ce.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:pe,extra:n=>hu(n,"#2F7BD6")}),wizard_g:Qt({skin:ce.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:pe,extra:n=>hu(n,"#8E6CFF")}),dancer_b:Qt({skin:ce.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:Se,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,ye])}}),dancer_g:Qt({skin:ce.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:Qt({skin:ce.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>uu(n)}),builder_g:Qt({skin:ce.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>uu(n)}),teacher_b:Qt({skin:ce.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:pe,glasses:pe,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,Se])}}),teacher_g:Qt({skin:ce.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:pe,glasses:pe,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,Se]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,Se])}}),police_b:Qt({skin:ce.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:pe,fringe:!1,extra:n=>fu(n)}),police_g:Qt({skin:ce.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:pe,fringe:!1,extra:n=>fu(n)}),fire_b:Qt({skin:ce.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:pe,fringe:!1,extra:n=>du(n)}),fire_g:Qt({skin:ce.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:pe,fringe:!1,extra:n=>du(n)}),manager_b:Qt({skin:ce.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:pe,extra:n=>pu(n)}),manager_g:Qt({skin:ce.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:pe,extra:n=>pu(n)}),pilot_b:Qt({skin:ce.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:pe,fringe:!1,extra:n=>mu(n)}),pilot_g:Qt({skin:ce.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:pe,fringe:!1,extra:n=>mu(n)}),soldier_b:Qt({skin:ce.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>gu(n)}),soldier_g:Qt({skin:ce.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>gu(n)})};function ru(n,t,e){return[[n,t,e,4.4,4.4,4.4,Se],[n,t+1.4,e+2.25,1.6,1.6,.2,pe],[n+2.25,t+1.4,e,.2,1.6,1.6,pe],[n,t+4.45,e,1.6,.2,1.6,pe]]}function ou(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,pe],[n,t,e,.4,5.1,5.1,pe]]}function au(n,t){n.head.push([0,10,0,12.4,1.6,12.4,Se],[0,-.6,-6,12.4,10.6,1,Se],[6,-.6,0,1,10.6,12.4,Se],[-6,-.6,0,1,10.6,12.4,Se],[0,-.6,6,12.4,1,1,Se],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...gi(0,3.8,2.8,ye,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function lu(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,ye],[5.9,3,1,.4,3,1,ye]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function cu(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function hu(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...gi(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...gi(-2,4,2.6,ye,.6),...gi(2,1,2.6,ye,.6),...gi(-1,-3,3.1,ye,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...gi(0,-9,1.5,ye,.7))}function uu(n){n.head.push([0,8.5,0,11.2,3.2,11.2,ye],[0,8.5,.6,12.4,.8,12.4,ye],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,Se],[0,5,2.6,9.2,1,.3,Se]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function fu(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,pe],[0,9.5,5.6,1.6,1.6,.4,ye]),n.body.push([0,0,0,9.4,1.2,5.4,pe],[-2.4,5,2.6,1.4,1.4,.3,ye],...gi(2,4.5,2.6,ye,.5))}function du(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,ye]),n.body.push([0,1.5,0,9.4,1,5.4,ye],[0,4.5,0,9.4,1,5.4,ye]),n.armL.push([0,-4,0,3.4,1,3.6,ye]),n.armR.push([0,-4,0,3.4,1,3.6,ye]),n.legL.push([0,-3.5,0,4,.8,4.6,ye]),n.legR.push([0,-3.5,0,4,.8,4.6,ye])}function pu(n){n.body.push([0,4,2.55,3,4,.3,Se],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function mu(n){n.head.push([0,8.5,0,11,3,11,Se],[0,8.5,6,9,.8,2.6,pe],[0,8.4,0,11.1,.8,11.1,pe],[0,9.5,5.6,2.4,1.4,.4,kr]),n.body.push([0,3,2.6,1,4,.3,kr],[-2.4,5.5,2.6,2,.8,.3,kr]),n.armL.push([0,-6,0,3.4,.8,3.6,kr]),n.armR.push([0,-6,0,3.4,.8,3.6,kr])}function gu(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,ye]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function vx(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,Se])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,pe]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,pe],[.8,4.2,4.95,.6,.8,.2,pe],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Mx=Object.keys(zl);function Nl(n,{shadows:t=!0}={}){let e=zl[n]||zl.boni,i=Te({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(..._x(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[I,B]of[[s.armL,1],[s.armR,-1]])I.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let I of[s.legL,s.legR])I.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&vx(i,s),i.extra&&i.extra(s);let a=cr(n),o=(I,B)=>Dn(I,{seed:a+B,jitter:.035,shadows:t}),l=new Ie,h=1/16,u=(I,B,Q,w,z)=>{let nt=new Ie;return nt.position.set(B*h,Q*h,w*h),nt.add(o(I,z)),l.add(nt),nt},f=u(s.legL,2.1,7,0,1),d=u(s.legR,-2.1,7,0,2),p=u(s.body,0,7,0,3),x=u(s.head,0,15,0,4),v=u(s.armL,6,14.5,0,5),g=u(s.armR,-6,14.5,0,6);s.root.length&&l.add(o(s.root,7));let m=document.createElement("canvas");m.width=20,m.height=20;let C=m.getContext("2d"),M=new mi(m);M.magFilter=Ye,M.minFilter=Ye,M.colorSpace=nn;let R=new Ue(new rr(10*h,10*h),new ni({map:M}));R.position.set(0,5*h,5.02*h),x.add(R);let F="",P=I=>{I!==F&&(F=I,yx(C,i,I),M.needsUpdate=!0)};return P("happy"),{id:n,root:l,head:x,body:p,armL:v,armR:g,legL:f,legR:d,setMood:P,height:25*h}}function Ul(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,l=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=l,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var xu={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var _u=xu.layouts,Bl=n=>_u.find(t=>t.id===n)||_u[0];function Sx(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),Bl(n)}var yu=Sx();function Ex(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:yu.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||yu.id,n.street=!0,n)}var xi=Ex(),ea=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),wx=7;function Ax(n){let t=ea(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!xi.street)return n;let s=(u,f)=>({x:i-f,z:u}),r=n.rooms.map(u=>{let f=s(u.x0,u.z0),d=s(u.x1,u.z1);return Ne(Te({},u),{x0:Math.min(f.x,d.x),x1:Math.max(f.x,d.x),z0:Math.min(f.z,d.z),z1:Math.max(f.z,d.z)})}),a=n.doors.map(u=>u.axis==="x"?Ne(Te({},u),{axis:"z",c:u.c,p:i-u.p}):Ne(Te({},u),{axis:"x",c:i-u.c,p:u.p})),o={N:"E",S:"W",W:"N",E:"S"},l={};Object.entries(n.windows||{}).forEach(([u,f])=>{let d=u[0],p=u.slice(1),x=o[p],v=g=>p==="W"||p==="E"?i-g:g;l[d+x]=Array.isArray(f)?f.map(v):v(f)});let h={to:s,back:(u,f)=>({x:f,z:i-u}),rot:3};return Ne(Te({},n),{rooms:r,doors:a,windows:l,turn:h})}var Ol=ea(Bl(xi.houses[0].layout).rooms).z1,vu=Ol,Pt=[],Ve=[],An={},Le=[];{let n=0;xi.houses.forEach((t,e)=>{let i=Ax(Bl(e===0?xi.houses[0].layout:t.layout)),s=ea(i.rooms),r=e===0?0:n+wx-s.x0,a=Ol-s.z1,o=e*5;i.rooms.forEach((h,u)=>Pt.push({x0:h.x0+r,x1:h.x1+r,z0:h.z0+a,z1:h.z1+a,garden:!!h.garden,kind:u,house:e})),i.doors.forEach(h=>Ve.push({a:h.a+o,b:h.b+o,axis:h.axis,c:h.c+(h.axis==="x"?r:a),p:h.p+(h.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([h,u])=>{let f=Number(h[0]),d=h.slice(1),p=d==="N"||d==="S"?r:a;An[`${f+o}${d}`]=Array.isArray(u)?u.map(x=>x+p):u+p});let l={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Le.push(Ne(Te(Ne(Te({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),l),{garden:o+i.rooms.findIndex(h=>h.garden)})),n=Math.max(n,l.x1)})}var vn=xi.street?Pt.length:-1,Ut={roads:[],lines:[],blocks:{},buildings:[],park:-1},Tx=[["pasta","\u{1F35D}","pasta",16],["rice","\u{1F35A}","rice",15],["bread","\u{1F35E}","bread",14],["cheese","\u{1F9C0}","cheese",22],["eggs","\u{1F95A}","eggs",20],["milk","\u{1F95B}","milk",12],["apple","\u{1F34E}","apple",5],["banana","\u{1F34C}","banana",4],["orange","\u{1F34A}","orange",5],["pear","\u{1F350}","pear",6],["peach","\u{1F351}","peach",7],["mango","\u{1F96D}","mango",9],["kiwi","\u{1F95D}","kiwi",4],["lemon","\u{1F34B}","lemon",3],["avocado","\u{1F951}","avocado",8],["carrot","\u{1F955}","carrot",3],["tomato","\u{1F345}","tomato",4],["cucumber","\u{1F952}","cucumber",3],["potato","\u{1F954}","potato",4],["pepper","\u{1FAD1}","pepper",6],["onion","\u{1F9C5}","onion",3]].map(([n,t,e,i])=>({id:n,emoji:t,en:e,price:i,tag:i+" \u20AA"})),Cx={pasta:"#F2C14E",rice:"#FFFFFF",bread:"#C98A55",cheese:"#FFD43B",eggs:"#F3E2C3",milk:"#EAF4FF",apple:"#E53935",banana:"#FFE135",orange:"#FB8C00",pear:"#C0CA33",peach:"#FFAB91",mango:"#FFB300",kiwi:"#7CB342",lemon:"#FFF176",avocado:"#558B2F",carrot:"#FF7043",tomato:"#E53935",cucumber:"#43A047",potato:"#BCAAA4",pepper:"#66BB6A",onion:"#D7B899"},Vr=-2,Ms=-3,ur=[];if(xi.street){let n=Ol,t=9,e=Math.max(...Le.map(V=>V.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,l=n+101,h=(V,W,st,rt,yt)=>(Pt.push({x0:W,x1:rt,z0:st,z1:yt,garden:!0,street:!0,kind:-1,house:-1,name:V}),Ut.roads.push(Pt.length-1),Pt.length-1),u=h("top",i,n,s,n+t);for(let V of Le){let W=Pt[V.garden];Ve.push({a:V.garden,b:u,axis:"z",c:n,p:Math.round((W.x0+W.x1)/2),gate:!0})}let f=h("left",i,n+t,i+t,a),d=h("left",i,a+t,i+t,o),p=h("right",s-t,n+t,s,a),x=h("right",s-t,a+t,s,o),v=h("mid",r,n+t,r+t,a),g=h("mid",r,a+t,r+t,o),m=h("cross",i-12,a,s+12,a+t),C=h("bottom",i,o,s,o+t),M=h("mid",r,o+t,r+t,l),R=(V,W,st,rt,yt,It=t)=>Ve.push({a:V,b:W,axis:st,c:rt,p:yt,w:It});for(let[V,W,st]of[[u,f,i],[u,v,r],[u,p,s-t]])R(V,W,"z",n+t,st+t/2);for(let[V,W,st]of[[f,m,i],[v,m,r],[p,m,s-t]])R(V,W,"z",a,st+t/2);for(let[V,W,st]of[[m,d,i],[m,g,r],[m,x,s-t]])R(V,W,"z",a+t,st+t/2);for(let[V,W,st]of[[d,C,i],[g,C,r],[x,C,s-t]])R(V,W,"z",o,st+t/2);R(C,M,"z",o+t,r+t/2);let F={x0:i+t,x1:r,z0:n+t,z1:a};Pt.push(Ne(Te({},F),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let P=Pt.length-1;Ut.park=P;let I=Math.round((F.x0+F.x1)/2),B=Math.round((F.z0+F.z1)/2);R(P,u,"z",F.z0,I,2.6),R(P,m,"z",F.z1,I,2.6),R(P,f,"x",F.x0,B,2.6),R(P,v,"x",F.x1,B,2.6);let Q=(F.z0+F.z1)/2-.9-1.2,w={x0:F.x0+4,x1:F.x0+12,z0:Q-8,z1:Q},z={x0:F.x1-11,x1:F.x1-4,z0:Q-6,z1:Q};ur.push(w,z),Ut.pond=w,Ut.play=z,Ut.trees=[[F.x0+2.5,F.z0+2.5],[F.x1-2.5,F.z0+2.5],[F.x0+2.5,F.z1-2.5],[F.x1-2.5,F.z1-2.5],[F.x0+16,F.z0+4],[F.x0+18,F.z1-4]];for(let[V,W]of Ut.trees)ur.push({x0:V-.3,x1:V+.3,z0:W-.3,z1:W+.3});Ut.benches=[[I-3,F.z0+5.5],[I+3,F.z1-5.5]];for(let[V,W]of Ut.benches)ur.push({x0:V-1,x1:V+1,z0:W-.35,z1:W+.35});Ut.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:l},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Ut.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Ut.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:l,F:n,RW:t};let nt=(V,W,st,rt,yt,It,K,it,Mt)=>Ut.buildings.push({x:V,z:W,w:st,d:rt,floors:yt,color:It,sign:K,kind:it,sub:Mt}),ot={x0:r+t,x1:s-t,z0:n+t,z1:a},D={x0:i+t,x1:r,z0:a+t,z1:o},Y={x0:r+t,x1:s-t,z0:a+t,z1:o},J=(V,W)=>{let st=(V.x1-V.x0-2-(W-1)*1.5)/W;return[...Array(W)].map((rt,yt)=>({x:V.x0+1+st/2+yt*(st+1.5),w:st}))};J(ot,3).forEach((V,W)=>nt(V.x,ot.z0+6,V.w,9,1,["#FFB86B","#FF8FB1","#FFE28A"][W],["\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD","\u{1F9F8} \u05D7\u05E0\u05D5\u05EA \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD","\u{1F4FA} \u05DE\u05D5\u05E6\u05E8\u05D9 \u05D7\u05E9\u05DE\u05DC"][W],"shop")),J(ot,2).forEach((V,W)=>nt(V.x,ot.z1-6,V.w,8,1,["#E2D3FF","#FFD1B0"][W],["\u2615 \u05D1\u05D9\u05EA \u05E7\u05E4\u05D4","\u{1F366} \u05D2\u05DC\u05D9\u05D3\u05E8\u05D9\u05D4"][W],"shop")),Rx(D,m),J(D,2).forEach((V,W)=>nt(V.x,D.z1-5,V.w,6,2,["#FFF3A0","#C8B6FF"][W],["\u{1F4DA} \u05E1\u05E4\u05E8\u05D9\u05D9\u05D4","\u{1F3E6} \u05D1\u05E0\u05E7"][W],"civic"));let tt=J(Y,3);nt(tt[0].x,Y.z0+6,tt[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),nt(tt[1].x,Y.z0+6,tt[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),nt(tt[2].x,(Y.z0+Y.z1)/2,tt[2].w,Y.z1-Y.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),nt((tt[0].x+tt[1].x)/2,Y.z1-5.5,tt[1].x-tt[0].x+tt[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),nt(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),Fx(C,r+t+1,o+t),nt(r+t+29,o+t+7,10,8,1,"#FFE0E0","\u{1F4EE} \u05D3\u05D5\u05D0\u05E8","shop"),nt(i-8,n+18,7,8,1,"#F7E3C8","","home"),nt(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),nt(s+8,n+18,8,8,1,"#DDE7F7","","home"),nt(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}function Rx(n,t){let e=Math.round((n.x0+n.x1)/2),i=n.z0,s=(v,g,m,C,M,R,F)=>(Pt.push({x0:g,x1:C,z0:m,z1:M,garden:!1,kind:R,house:Vr,office:v,wall:F}),Pt.length-1),r=s("lobby",e-4,i,e+4,i+6,11,"#FFF3D6"),a=s("a",e-12,i,e-4,i+6,10,"#DCE9F7"),o=s("b",e+4,i,e+12,i+6,10,"#E2F4DC"),l=s("hall",e-12,i+6,e+12,i+9,12,"#F4F1EA"),h=s("c",e-12,i+9,e-4,i+15,10,"#FBE3EC"),u=s("mine",e-4,i+9,e+4,i+15,13,"#FFE7A8"),f=s("e",e+4,i+9,e+12,i+15,10,"#E8E0FF");Ve.push({a:r,b:t,axis:"z",c:i,p:e});for(let[v,g]of[[r,e],[a,e-8],[o,e+8]])Ve.push({a:v,b:l,axis:"z",c:i+6,p:g});for(let[v,g]of[[h,e-8],[u,e],[f,e+8]])Ve.push({a:v,b:l,axis:"z",c:i+9,p:g});An[`${a}N`]=[e-10.5,e-6],An[`${o}N`]=[e+6,e+10.5],An[`${r}N`]=[e-2.6,e+2.6],An[`${h}S`]=[e-10,e-6],An[`${u}S`]=[e-2,e+2],An[`${f}S`]=[e+6,e+10],An[`${a}W`]=i+3,An[`${h}W`]=i+12,An[`${o}E`]=i+3,An[`${f}E`]=i+12;let d=[],p=(v,g,m,C,M=0)=>d.push({id:"w:"+v,model:g,gx:m,gz:C,rot:M,inRoom:!0,locked:!0,town:!0}),x=(v,g,m)=>{p("desk_"+v,"desk",g,m),p("pc_"+v,"pc",g,m-.05),p("chair_"+v,"ochair",g,m+1.05,2)};x("a",e-8,i+1.4),p("plant_a","plant",e-11.2,i+5.1),p("shelf_a","shelf",e-4.5,i+3,3),x("b",e+8,i+1.4),p("cooler_b","cooler",e+11.3,i+5.2),p("plant_b","plant",e+4.8,i+5.1),x("c",e-8,i+11.4),p("shelf_c","shelf",e-11.5,i+12,1),p("plant_c","plant",e-4.8,i+14.2),x("e",e+8,i+11.4),p("plant_e","plant",e+11.2,i+14.2),p("books_e","books",e+8.7,i+11.3),x("mine",e+1.4,i+11.5),p("plant_mine","plant",e-3.2,i+14.2),p("shelf_mine","shelf",e-3.5,i+11.6,1),p("books_mine","books",e+2.15,i+11.35),p("pic_mine","picture",e+2.6,i+9.3),p("desk_boss","reception",e+2.3,i+3,3),p("plant_l1","plant",e-3.2,i+.9),p("plant_l2","plant",e+3.2,i+.9),p("cooler_l","cooler",e-3.3,i+4.6),p("clock_l","clock",e-2,i+5.8),Ut.office={lobby:r,hall:l,mine:u,rooms:[r,a,o,l,h,u,f],x0:e-12,x1:e+12,z0:i,z1:i+15,cx:e,items:d,chair:"w:chair_mine",boss:{id:"w:manager_g",model:"manager_g",x:e+3.3,z:i+3,yaw:-Math.PI/2},meet:{x:e+1.1,z:i+3},workers:[["teacher_g","a"],["pilot_b","b"],["builder_b","c"],["dancer_g","e"]].map(([v,g])=>({id:"w:"+v,model:v,chair:"w:chair_"+g}))}}function Fx(n,t,e){Pt.push({x0:t,x1:t+18,z0:e,z1:e+12,garden:!1,kind:14,house:Ms,shop:!0,wall:"#FFF8E6"});let r=Pt.length-1,a=t+3;Ve.push({a:r,b:n,axis:"z",c:e,p:a}),An[`${r}N`]=[t+9,t+12.5,t+16],An[`${r}E`]=e+6;let o=(g,m,C,M)=>ur.push({x0:t+g,x1:t+m,z0:e+C,z1:e+M}),l={x0:6.5,x1:10,z0:1.6,z1:2.4};o(l.x0,l.x1,l.z0,l.z1),o(.3,1.7,.5,2.7);let h=[{z0:4.6,z1:5.4},{z0:8,z1:8.8}],u=4.5,f=15.5;for(let g of h)o(u,f,g.z0,g.z1);o(4.5,15.5,11.1,12);let d=xi.foods&&xi.foods.length?xi.foods:Tx,p=[{z:h[0].z0,out:-1},{z:h[0].z1,out:1},{z:h[1].z0,out:-1},{z:h[1].z1,out:1}],x=[],v=0;p.forEach((g,m)=>{let C=Math.floor(d.length/4)+(m<d.length%4?1:0),M=(f-u)/Math.max(1,C);for(let R=0;R<C;R++,v++){let F=t+u+M*(R+.5),P=e+g.z;x.push({food:d[v],x:F,z:P,w:M,out:g.out,stand:{x:F,z:P+g.out*.95},yaw:g.out<0?0:Math.PI})}}),Ut.store={room:r,x0:t,x1:t+18,z0:e,z1:e+12,cx:t+18/2,door:{x:a,z:e},entry:{x:a,z:e+1.7},outside:{x:a,z:e-2},counter:{x0:t+l.x0,x1:t+l.x1,z0:e+l.z0,z1:e+l.z1},cashier:{id:"g:cashier",model:"sali_g",x:t+8.6,z:e+.9,yaw:0},pay:{x:t+8.4,z:e+3.35},shopper:{id:"g:shopper",model:"teacher_b",x:t+12.5,z:e+10,yaw:Math.PI},rows:h.map(g=>({x0:t+u,x1:t+f,z0:e+g.z0,z1:e+g.z1})),slots:x}}var Un=n=>n>=0&&Pt[n]?Pt[n].house:-1,Dt=ea(Pt),Nn={x0:Le[0].x0,x1:Le[0].x1,z0:Le[0].z0,z1:Le[0].z1},kl={x:(Nn.x0+Nn.x1)/2,z:(Nn.z0+Nn.z1)/2},Gn=3,fn=.16,Vn=1.7,Hr=2.3,fr=.16;function Mu(n,t=0){let e=s=>Pt[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function Px(n){let t=Ve.find(e=>e.gate&&e.a===Le[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function te(n,t){for(let e=0;e<Pt.length;e++){let i=Pt[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Pi(n){let t=Pt[n];return new O((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var dr=[];function bu(n,t){let e=0;for(let i of dr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function Ix(){let n=[];return Pt.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,l=Ve.filter(u=>(u.a===e||u.b===e)&&u.axis===s&&u.c===r&&u.p>a&&u.p<o).map(u=>u.p).sort((u,f)=>u-f),h=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:l,inward:h,lowered:!1,k:1})}}),n}function Su(n,t,e){let i=Pt[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let h of["S","W","E"])s[h]<s[r]&&(r=h);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),l=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+fn,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-fn,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+fn,z:l,rotY:Math.PI/2}:{side:r,x:i.x1-fn,z:l,rotY:-Math.PI/2}}function Eu(n){let t={walls:Ix(),wallGroups:[]},e=ys(7),i=kl,s=[],r=Dt;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=f=>f[Math.floor(e()*f.length)];Pt.forEach(f=>{if(!f.street)for(let d=f.x0;d<f.x1;d++)for(let p=f.z0;p<f.z1;p++){let x;f.kind===0?x=a(["#E8B98A","#E2B080","#EDC296"]):f.kind===1?x=(d+p)%2?"#B8C7E0":"#FFFFFF":f.kind===2?x=a(["#D29E6C","#C99463","#D8A673"]):f.kind===3?x=(d+p)%2?"#CDEBFF":"#FFFFFF":f.kind===10?x=a(["#B9C6D8","#B3C0D2","#BECADB"]):f.kind===11?x=(d+p)%2?"#E9E2D6":"#F8F4EC":f.kind===12?x=a(["#D9D3C6","#D3CCBF"]):f.kind===13?x=a(["#F2C48D","#EDBD84","#F5CB97"]):f.kind===14?x=(d+p)%2?"#E6EEF2":"#FFFFFF":x=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(d+.5)*16,-3,(p+.5)*16,16,3,16,x])}});let o=[],l=(f,d)=>o.push([f*16,0,d*16,2,11,2,"#FFFFFF"],[f*16,11,d*16,1.4,1.4,1.4,"#F2EEE8"]);for(let f of Le){let d=f.garden,p=Pt[d],x=Ve.find(R=>(R.a===d||R.b===d)&&!R.gate),v=Ve.find(R=>R.gate&&R.a===d),g=[];if(x){let R=x.axis==="x"?{x:x.c,z:x.p}:{x:x.p,z:x.c},F=x.axis==="x"?{x:x.c===p.x0?1:-1,z:0}:{x:0,z:x.c===p.z0?1:-1},P=v?{x:v.p,z:v.c}:{x:R.x+F.x*(p.x1-p.x0),z:R.z+F.z*(p.z1-p.z0)},I=x.axis==="x"?{x:P.x,z:R.z}:{x:R.x,z:P.z};for(let[B,Q]of[[R,I],[I,P]]){let w=Math.ceil(Math.hypot(Q.x-B.x,Q.z-B.z)/.9);for(let z=0;z<=w;z++)g.push({x:B.x+(Q.x-B.x)*z/Math.max(w,1),z:B.z+(Q.z-B.z)*z/Math.max(w,1)})}g.forEach((B,Q)=>{te(B.x,B.z)!==d&&!(v&&Math.abs(B.z-v.c)<.6)||s.push([B.x*16,-2.8,B.z*16,14,3,14,Q%2?"#D8D2C4":"#CFC8B8"])})}let m=(R,F)=>g.some(P=>Math.abs(P.x-R)<.8&&Math.abs(P.z-F)<.8),C=(p.x1-p.x0)*(p.z1-p.z0);for(let R=0;R<Math.round(C/5);R++){let F=p.x0+.3+e()*(p.x1-p.x0-.6),P=p.z0+.3+e()*(p.z1-p.z0-.6);m(F,P)||s.push([F*16,0,P*16,1.2,2+e()*2,1.2,"#5CB83A"])}let M=(R,F)=>{let P=te(R,F);return P>=0&&!Pt[P].garden};for(let R of["N","S","W","E"]){let F=R==="N"||R==="S",P=F?p.x0:p.z0,I=F?p.x1:p.z1,B=R==="N"?p.z0:R==="S"?p.z1:R==="W"?p.x0:p.x1,Q=R==="N"?p.z0+.1:R==="S"?p.z1-.1:R==="W"?p.x0+.1:p.x1-.1,w=R==="N"||R==="W"?-.4:.4,z=Y=>F?[Y,Q]:[Q,Y],nt=Y=>F?M(Y,Q+w):M(Q+w,Y),ot=Ve.filter(Y=>(Y.a===d||Y.b===d)&&Y.axis===(F?"z":"x")&&Y.c===B).map(Y=>Y.p),D=Y=>ot.some(J=>Math.abs(Y-J)<.9);for(let Y=P+.5;Y<I;Y+=1){if(nt(Y)||D(Y))continue;l(...z(Y));let J=Y+1;if(J<I&&!nt(J)&&!D(J)){let[tt,V]=z(Y+.5);o.push(F?[tt*16,6,V*16,16,1.5,1,"#FFFFFF"]:[tt*16,6,V*16,1,1.5,16,"#FFFFFF"])}}}}let h=(f,d)=>Pt.some(p=>f>p.x0-.6&&f<p.x1+.6&&d>p.z0-.6&&d<p.z1+.6);for(let f=0;f<40*Le.length;f++){let d=Dt.x0-6+e()*(Dt.x1-Dt.x0+12),p=Dt.z0-6+e()*(vu-Dt.z0+6);h(d,p)||(e()<.5?s.push([d*16,-4,p*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([d*16,-4,p*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}vn>=0&&Dx(s,o,e,a);let u=Dn(s,{seed:3,jitter:.03});if(u.traverse(f=>{f.isMesh&&(f.castShadow=!1)}),n.add(u),n.add(Dn(o,{seed:11,jitter:.03})),vn>=0&&n.add(Vx()),t.roofs=[],vn>=0){Le.forEach((p,x)=>{let v=[],g=p.roof||(x===0?"#F27BA8":"#4A90D9"),m="#"+new qt(g).multiplyScalar(.85).getHexString();Pt.forEach(M=>{if(M.house!==x||M.garden)return;let R=M.x1-M.x0,F=M.z1-M.z0,P=(M.x0+M.x1)/2,I=(M.z0+M.z1)/2;for(let B=0;B<5;B++){let Q=B*Math.min(R,F)*.11;if(R-Q*2<=.4||F-Q*2<=.4)break;v.push(ut(P,B*.4,I,R+.4-Q*2,.4,F+.4-Q*2,B%2?g:m))}});let C=Dn(v,{seed:40+x,jitter:.03});C.position.y=Gn,n.add(C),t.roofs.push({house:x,group:C,k:1})});let f=Ut.office;if(f){let p=f.x1-f.x0,x=f.z1-f.z0,v=(f.x0+f.x1)/2,g=(f.z0+f.z1)/2,m=[ut(v,0,g,p+.4,.3,x+.4,"#8796B0"),ut(v,.3,g,p-.6,.06,x-.6,"#A9B6CB")];for(let[M,R,F,P]of[[v,f.z0-.1,p+.4,.2],[v,f.z1+.1,p+.4,.2],[f.x0-.1,g,.2,x+.4],[f.x1+.1,g,.2,x+.4]])m.push(ut(M,.3,R,F,.4,P,"#6F7E99"));m.push(ut(v+6,.3,g+2,2,.8,2,"#C0C7D1"),ut(v-7,.3,g-3,1.4,.5,1.4,"#C0C7D1"));let C=Dn(m,{seed:77,jitter:.02});C.position.y=Gn,n.add(C),t.roofs.push({house:Vr,group:C,k:1})}let d=Ut.store;if(d){let p=d.x1-d.x0,x=d.z1-d.z0,v=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,m=[ut(v,0,g,p+.4,.3,x+.4,"#5CA86A"),ut(v,.3,g,p-.6,.06,x-.6,"#8ACB93")];for(let[F,P,I,B]of[[v,d.z0-.1,p+.4,.2],[v,d.z1+.1,p+.4,.2],[d.x0-.1,g,.2,x+.4],[d.x1+.1,g,.2,x+.4]])m.push(ut(F,.3,P,I,.4,B,"#3F8A4E"));let C=Dn(m,{seed:78,jitter:.02});C.position.y=Gn,n.add(C),t.roofs.push({house:Ms,group:C,k:1});let M=new Ie;t.foodPicks=[];let R=new ti({visible:!1});for(let F of d.slots){if(!F.food)continue;let P=Hx(F.food),I=Math.min(1,F.w*.8/P.scale.x);P.scale.multiplyScalar(I),P.position.set(F.x,1.62+P.scale.y/2,F.z+F.out*.3),P.userData={kind:"food",id:F.food.id},M.add(P);let B=new Ue(new Ln(F.w*.96,1.6,.55),R);B.position.set(F.x,.8,F.z+F.out*.22),B.userData={kind:"food",id:F.food.id},M.add(B),t.foodPicks.push(P,B)}n.add(M)}}return t.wallParent=new Ie,n.add(t.wallParent),t.setWallColors=f=>Lx(t,f),t}function Lx(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||Pt[e.room].wall||"#FFF1DC",s=[],r=[],a=e.from;for(let d of e.doors)r.push([a,d-Vn/2,0,Gn],[d-Vn/2,d+Vn/2,Hr,Gn]),a=d+Vn/2;r.push([a,e.to,0,Gn]);let o=e.c+e.inward*fn/2,l=(d,p,x,v,g,m=fn,C=0,M)=>{let R=p-d;if(R<=0)return;let F=(d+p)/2,P=o+e.inward*C;e.axis==="z"?s.push([F*16,x*16,P*16,R*16,(v-x)*16,m*16,g,M]):s.push([P*16,x*16,F*16,m*16,(v-x)*16,R*16,g,M])};for(let[d,p,x,v]of r)l(d,p,x,v,i),l(d,p,x,Math.min(v,.18),"#FFFFFF",fn+.04,.02),Pt[e.room].kind===3&&l(d,p,x,Math.min(v,1.3),"#9FD8F5",fn+.04,.02),v>=Gn&&l(d,p,Gn-.12,Gn,"#FFFFFF",fn+.02,0);for(let d of e.doors)l(d-Vn/2-.12,d-Vn/2,0,Hr,"#FFFFFF",fn+.06,.02),l(d+Vn/2,d+Vn/2+.12,0,Hr,"#FFFFFF",fn+.06,.02),l(d-Vn/2-.12,d+Vn/2+.12,Hr,Hr+.12,"#FFFFFF",fn+.06,.02);let h=An[`${e.room}${e.side}`],u=h==null?[]:Array.isArray(h)?h:[h];for(let d of u)l(d-1.05,d+1.05,1.05,2.55,"#FFFFFF",fn+.06,0),l(d-.9,d+.9,1.2,2.4,"#BDE7FF",fn+.08,0,"glow"),l(d-.04,d+.04,1.2,2.4,"#FFFFFF",fn+.1,0),l(d-.9,d+.9,1.76,1.84,"#FFFFFF",fn+.1,0);let f=Dn(s,{seed:e.room*10+e.c,jitter:.015});f.scale.y=e.k,e.group=f,n.wallGroups.push(f),n.wallParent.add(f)}}function wu(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let l=o.house===r?0:1;o.k+=(l-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Gn+(1-o.k)*4}let a=o=>(n.roofs||[]).some(l=>l.house===Pt[o].house&&l.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let l=o.axis==="z"?t.z:t.x,h=o.axis==="z"?e.z:e.x,u=!s&&(l-o.c)*(h-o.c)<0;o.lowered=u;let f=u?.12:1;o.k+=(f-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function Au(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var ut=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function Dx(n,t,e,i){let{x0:s,x1:r,F:a}=Ut.box;for(let h of Ut.roads){let u=Pt[h];n.push(ut((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(h,u,f)=>Ut.lines.some(d=>d!==f&&(d.axis==="x"?Math.abs(u-d.c)<2.6&&h>d.a-.1&&h<d.b+.1:Math.abs(h-d.c)<2.6&&u>d.a-.1&&u<d.b+.1));for(let h of Ut.lines){let u=h.b-h.a,f=(h.a+h.b)/2;h.axis==="x"?n.push(ut(f,-.1,h.c,u,.1,5,"#5B5F6B")):n.push(ut(h.c,-.1,f,5,.1,u,"#5B5F6B"))}for(let h of Ut.lines)for(let u=h.a+1.5;u<h.b-1;u+=3){let[f,d]=h.axis==="x"?[u,h.c]:[h.c,u];o(f,d,h)||n.push(h.axis==="x"?ut(f,0,d,1.4,.02,.18,"#FFFFFF"):ut(f,0,d,.18,.02,1.4,"#FFFFFF"))}for(let h of Ut.lines.filter(u=>u.axis==="z"))for(let u of Ut.lines.filter(f=>f.axis==="x")){let f=h.c,d=u.c;if(!(f<u.a-2.6||f>u.b+2.6||d<h.a-2.6||d>h.b+2.6))for(let p=-2;p<=2;p++){for(let x of[-4.2,4.2])d+x>h.a&&d+x<h.b&&n.push(ut(f+p*.9,0,d+x,.5,.02,1.6,"#FFFFFF"));for(let x of[-4.2,4.2])f+x>u.a&&f+x<u.b&&n.push(ut(f+x,0,d+p*.9,1.6,.02,.5,"#FFFFFF"))}}for(let h=Math.floor(s)+.5;h<r;h+=1)te(h,a-.5)>=0||t.push(ut(h,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let h of Ut.lines)for(let u=h.a+4;u<h.b-2;u+=11)for(let f of[-1,1]){let[d,p]=h.axis==="x"?[u,h.c+f*3.6]:[h.c+f*3.6,u];if(o(d,p,null)||te(d,p)<0||!Pt[te(d,p)].street)continue;let[x,v]=h.axis==="x"?[0,-f*.35]:[-f*.35,0];t.push(ut(d,0,p,.16,3.2,.16,"#59606E"),ut(d+x,3.2,p+v,h.axis==="x"?.3:.7,.12,h.axis==="x"?.7:.3,"#59606E"),ut(d+x*1.6,3.08,p+v*1.6,.36,.14,.36,"#FFF3B0","glow"))}Nx(n,t,e,i);for(let h of Ut.buildings)Bx(h,t,e);Ut.store&&Ox(n,t);let l=Dt;for(let h=0;h<160;h++){let u=l.x0-14+e()*(l.x1-l.x0+28),f=l.z0-14+e()*(l.z1-l.z0+28);if(te(u,f)>=0||zx(u,f,1.5)||Ut.buildings.some(p=>Math.abs(u-p.x)<p.w/2+1.5&&Math.abs(f-p.z)<p.d/2+1.5)||f>l.z0-2&&f<a&&u>l.x0&&u<l.x1)continue;let d=1.2+e()*1.2;n.push(ut(u,0,f,.3,d,.3,"#8B5A2B"),ut(u,d,f,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var zx=(n,t,e)=>Pt.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function Nx(n,t,e,i){let s=Pt[Ut.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(ut(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let x=0;x<120;x++)n.push(ut(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=Ve.filter(x=>x.a===Ut.park);n.push(ut(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),ut(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let x of["N","S","W","E"]){let v=x==="N"||x==="S",g=v?s.x0:s.z0,m=v?s.x1:s.z1,C=x==="N"?s.z0:x==="S"?s.z1:x==="W"?s.x0:s.x1,M=C+(x==="N"||x==="W"?.15:-.15),R=o.filter(F=>F.axis===(v?"z":"x")&&F.c===C).map(F=>F.p);for(let F=g+.5;F<m;F+=1){if(R.some(B=>Math.abs(F-B)<1.4))continue;let[P,I]=v?[F,M]:[M,F];t.push(ut(P,0,I,v?1.02:.3,.55,v?.3:1.02,"#3E9B45"))}}let l=Ut.pond;n.push(ut((l.x0+l.x1)/2,-.1,(l.z0+l.z1)/2,l.x1-l.x0,.14,l.z1-l.z0,"#C9B79C")),n.push(ut((l.x0+l.x1)/2,-.06,(l.z0+l.z1)/2,l.x1-l.x0-.6,.14,l.z1-l.z0-.6,"#6EC6FF","glow")),n.push(ut(l.x0+2.5,.05,l.z0+3,.6,.3,.4,"#FFD43B"),ut(l.x0+2.75,.3,l.z0+3,.3,.25,.3,"#FFD43B")),n.push(ut(l.x1-2,.05,l.z1-2.5,1.4,.06,1.4,"#4CB050"));let h=Ut.play;n.push(ut((h.x0+h.x1)/2,-.05,(h.z0+h.z1)/2,h.x1-h.x0,.08,h.z1-h.z0,"#F2D7A0"));let u=h.x0+1.8,f=h.z0+2;t.push(ut(u,0,f,1.2,1.6,1.2,"#FF5C9A"),ut(u,1.6,f,1.4,.15,1.4,"#FFD43B"),ut(u,1.75,f,.1,.8,.1,"#FFFFFF"));for(let x=0;x<6;x++)t.push(ut(u+.9+x*.42,1.45-x*.27,f,.45,.12,.8,"#3FA9F5"));let d=h.x1-2.2,p=h.z1-2;t.push(ut(d-1.6,0,p,.15,2.2,.15,"#8E6CFF"),ut(d+1.6,0,p,.15,2.2,.15,"#8E6CFF"),ut(d,2.2,p,3.4,.15,.15,"#8E6CFF"));for(let x of[-.7,.7])t.push(ut(d+x,.6,p,.6,.08,.35,"#FF8A3D"),ut(d+x-.25,.68,p,.03,1.5,.03,"#59606E"),ut(d+x+.25,.68,p,.03,1.5,.03,"#59606E"));for(let[x,v]of Ut.trees)t.push(ut(x,0,v,.4,1.8,.4,"#8B5A2B"),ut(x,1.6,v,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),ut(x,3.2,v,1.4,.8,1.4,"#5CC23A"));for(let[x,v]of Ut.benches)t.push(ut(x,.35,v,2,.12,.6,"#C88A54"),ut(x,.47,v-.28,2,.5,.1,"#C88A54"),ut(x-.85,0,v,.12,.35,.5,"#59606E"),ut(x+.85,0,v,.12,.35,.5,"#59606E"))}function Ux(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,l,h]of i)for(let u=.3;u<16&&u<r;u+=.5){let f=te(n.x+o*(h+u),n.z+l*(h+u));if(f>=0&&Pt[f].street){r=u,s=a;break}}return s}function Bx(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(ut(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(ut(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new qt(n.color).multiplyScalar(.8).getHexString()));let o=Ux(n);n.face=o;let l=(u,f,d)=>{if(u==="S"||u==="N"){let p=n.z+(u==="S"?a+.03:-a-.03);t.push(ut(n.x+f,d,p,.9,.9,.08,"#BDE7FF","glow"))}else{let p=n.x+(u==="E"?r+.03:-r-.03);t.push(ut(p,d,n.z+f,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let f=u*2.2+1;for(let d of["S","N","E","W"]){let p=d==="S"||d==="N"?n.w:n.d,x=Math.max(1,Math.floor((p-1)/2.2));for(let v=0;v<x;v++){let g=-p/2+p/x*(v+.5);u===0&&d===o&&Math.abs(g)<1.6||l(d,g,f)}}}let h=(u,f,d)=>{o==="S"||o==="N"?t.push(ut(n.x,0,n.z+(o==="S"?a+.06:-a-.06),u,f,.12,d)):t.push(ut(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,f,u,d))};if(n.kind==="fire"?h(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?h(1.4,1.8,"#59606E"):h(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let u=n.z+(o==="S"?a+.5:-a-.5);for(let f=0;f<6;f++)t.push(ut(n.x-1.5+f*.6,2.15,u,.6,.12,1,f%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(ut(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(ut(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),ut(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(ut(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),ut(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(o==="S"?a+3:-a-3);t.push(ut(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let f of[-3,3])t.push(ut(n.x+f,0,u,.3,2.6,.3,"#DDDDDD"),ut(n.x+f+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function Ox(n,t){let e=Ut.store,i=e.counter,s=(i.x0+i.x1)/2,r=(i.z0+i.z1)/2,a=i.x1-i.x0,o=i.z1-i.z0;t.push(ut(s,0,r,a,.92,o,"#8E6CFF"),ut(s,.92,r,a+.1,.06,o+.1,"#FFFFFF")),t.push(ut(s+.6,.98,r,a-1.6,.03,o-.2,"#3A3A44"));let l=i.x0+.6;t.push(ut(l,.98,r,.55,.22,.45,"#59606E"),ut(l,1.2,r+.05,.42,.3,.06,"#59606E"),ut(l,1.24,r+.09,.34,.22,.02,"#BDE7FF","glow")),t.push(ut(s,2.35,r-.2,1.6,.4,.06,"#FFD43B"),ut(s-.5,2.75,r-.2,.04,.45,.04,"#59606E"),ut(s+.5,2.75,r-.2,.04,.45,.04,"#59606E"));for(let f=0;f<3;f++)kx(t,e.x0+1,e.z0+1+f*.45);for(let f of e.rows){let d=(f.x0+f.x1)/2,p=(f.z0+f.z1)/2,x=f.x1-f.x0,v=f.z1-f.z0;t.push(ut(d,0,p,x,.12,v,"#59606E"),ut(d,0,p,x,1.6,.1,"#E8E0D0"));for(let g of[.5,.95])t.push(ut(d,g,p,x,.05,v,"#FFFFFF"));t.push(ut(f.x0+.05,0,p,.1,1.6,v,"#59606E"),ut(f.x1-.05,0,p,.1,1.6,v,"#59606E"))}for(let f of e.slots){if(!f.food)continue;let d=Cx[f.food.id]||"#C0C7D1",p="#"+new qt(d).multiplyScalar(.82).getHexString(),x=Math.max(2,Math.floor((f.w-.3)/.3));for(let v of[.12,.55,1])for(let g=0;g<x;g++){let m=f.x-(x-1)*.3/2+g*.3;t.push(ut(m,v,f.z+f.out*.22,.24,.24,.24,(g+Math.round(v*10))%2?d:p))}t.push(ut(f.x,.47,f.z+f.out*.39,f.w-.1,.08,.03,d))}let h=(e.rows[0].x0+e.rows[0].x1)/2,u=e.rows[0].x1-e.rows[0].x0;t.push(ut(h,0,e.z1-.45,u,.95,.85,"#DDF3FF"),ut(h,.95,e.z1-.45,u-.1,.04,.75,"#BDE7FF","glow"));for(let f=e.rows[0].x0+1;f<e.rows[0].x1;f+=1.4)t.push(ut(f,.99,e.z1-.45,.6,.12,.4,["#FF8FB1","#8EC5FF","#FFE28A"][Math.round(f)%3]));for(let f=0;f<6;f++)t.push(ut(e.door.x-1.5+f*.6,2.4,e.z0-.5,.6,.12,1,f%2?"#FFFFFF":"#5CC26F"))}function kx(n,t,e){n.push(ut(t,.42,e,.55,.38,.75,"#C8D0DA"),ut(t,.46,e,.47,.32,.67,"#E9EDF2")),n.push(ut(t,.8,e-.42,.55,.05,.05,"#E53935"));for(let[i,s]of[[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]])n.push(ut(t+i,0,e+s,.08,.12,.08,"#3A3A44"))}function Hx(n){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=220,t.height=150,e.fillStyle="rgba(255,255,255,0.96)";let i=20;e.beginPath(),e.moveTo(i,0),e.arcTo(t.width,0,t.width,t.height,i),e.arcTo(t.width,t.height,0,t.height,i),e.arcTo(0,t.height,0,0,i),e.arcTo(0,0,t.width,0,i),e.closePath(),e.fill(),e.strokeStyle="#FFB300",e.lineWidth=6,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font="50px sans-serif",e.fillText(n.emoji||"",t.width/2,36),e.fillStyle="#3A2A4D",e.font="bold 36px sans-serif",e.fillText(n.en||n.id,t.width/2,86,t.width-16),e.fillStyle="#E8590C",e.font="bold 28px sans-serif",e.fillText(n.tag||n.price+" \u20AA",t.width/2,124,t.width-16);let s=new mi(t);s.colorSpace=nn;let r=new Ri(new pi({map:s,depthWrite:!1}));return r.scale.set(.7*(t.width/t.height),.7,1),r}function hr(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let l=new mi(e);l.colorSpace=nn;let h=new Ri(new pi({map:l,depthWrite:!1})),u=t?1.5:1;return h.scale.set(u*e.width/e.height,u,1),h}function Vx(){let n=new Ie;for(let r of Le){if(!r.name)continue;let a=Px(Le.indexOf(r)),o=hr(r.name);o.position.set(a?a.x:(r.x0+r.x1)/2,2.6,vu+.3),n.add(o)}for(let r of Ut.buildings){if(!r.sign)continue;let a=r.kind==="shop"||r.kind==="school",o=hr(r.sign,r.sub||(a&&!/מכולת|דואר|קפה|גלידריה/.test(r.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));o.position.set(r.x,r.top+1.3,r.z),n.add(o)}let t=Ut.office;if(t){let r=hr("\u{1F4BC} \u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u05E2\u05D5\u05D1\u05D3\u05D9\u05DD = \u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD \u2B50");r.position.set(t.cx,Gn+1.6,(t.z0+t.z1)/2),n.add(r),t.sign=r;let a=Pt[t.mine],o=hr(xi.office||"\u{1F4BC} \u05D4\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05D9");o.scale.multiplyScalar(.7),o.position.set((a.x0+a.x1)/2,2.55,a.z0+.4),n.add(o),t.mineSign=o}let e=Ut.store;if(e){let r=hr("\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","Grocery store");r.position.set(e.cx,Gn+1.6,(e.z0+e.z1)/2),n.add(r),e.sign=r}let i=Pt[Ut.park],s=hr("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return s.position.set((i.x0+i.x1)/2,3,i.z0+.5),n.add(s),n}var xr=.3,je=.25,Re=0,_i=0,bs=Dt.x0,Ss=Dt.z0;function Hl(n,t,e,i){bs=Math.max(Dt.x0,Math.floor(n)),Ss=Math.max(Dt.z0,Math.floor(t)),Re=Math.round((Math.min(Dt.x1,Math.ceil(e))-bs)/je),_i=Math.round((Math.min(Dt.z1,Math.ceil(i))-Ss)/je)}Hl(Dt.x0,Dt.z0,Dt.x1,Dt.z1);var Cu=[];Pt.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=Ve.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||Vn)/2}));Cu.push(Ne(Te({},i),{doors:s}))}});function Ru(n,t,e){if(n<Dt.x0+e+fr||n>Dt.x1-e-fr||t<Dt.z0+e+fr||t>Dt.z1-e-fr||te(n,t)<0)return!0;for(let i of Cu){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=fr+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of ur)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var gr=Math.round((Dt.x1-Dt.x0)/je),Vl=Math.round((Dt.z1-Dt.z0)/je),Gr=null;function Fu(){if(Gr)return Gr;Gr=new Uint8Array(gr*Vl);for(let n=0;n<Vl;n++)for(let t=0;t<gr;t++)Gr[n*gr+t]=Ru(Dt.x0+(t+.5)*je,Dt.z0+(n+.5)*je,xr)?1:0;return Gr}function Gl(n,t,e){if(e!==xr)return Ru(n,t,e);let i=Math.floor((n-Dt.x0)/je),s=Math.floor((t-Dt.z0)/je);return i<0||s<0||i>=gr||s>=Vl?!0:Fu()[s*gr+i]===1}function Wl(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function Xl(n,t){let e=n,i=xr;return{blocked:(a,o)=>{if(Gl(a,o,i))return!0;for(let l of e)if(Wl(a,o,l,i))return!0;for(let l of t)if((l.x-a)**2+(l.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(Gl(a,o,i))return!0;for(let l of e)if(Wl(a,o,l,i))return!0;return!1},others:t,boxes:e}}var Ki=n=>bs+(n+.5)*je,ji=n=>Ss+(n+.5)*je,pr=n=>Math.min(Re-1,Math.max(0,Math.floor((n-bs)/je))),mr=n=>Math.min(_i-1,Math.max(0,Math.floor((n-Ss)/je)));function Gx(n){let t=new Uint8Array(Re*_i),e=Fu(),i=Math.round((bs-Dt.x0)/je),s=Math.round((Ss-Dt.z0)/je);for(let o=0;o<_i;o++){let l=(s+o)*gr+i;for(let h=0;h<Re;h++)t[o*Re+h]=e[l+h]}let r=xr,a=(o,l,h,u,f)=>{let d=Math.max(0,Math.floor((o-bs)/je)),p=Math.min(Re-1,Math.floor((h-bs)/je)),x=Math.max(0,Math.floor((l-Ss)/je)),v=Math.min(_i-1,Math.floor((u-Ss)/je));for(let g=x;g<=v;g++)for(let m=d;m<=p;m++)f(Ki(m),ji(g))&&(t[g*Re+m]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(l,h)=>Wl(l,h,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(l,h)=>(o.x-l)**2+(o.z-h)**2<(2*r)**2);return t}function Wx(n,t){let e=new Float64Array(Re*_i).fill(1/0),i=new Int32Array(Re*_i).fill(-1),s=[],r=(l,h)=>{s.push([h,l]);let u=s.length-1;for(;u>0;){let f=u-1>>1;if(s[f][0]<=s[u][0])break;[s[f],s[u]]=[s[u],s[f]],u=f}},a=()=>{let l=s[0],h=s.pop();if(s.length){s[0]=h;let u=0;for(;;){let f=2*u+1,d=f+1,p=u;if(f<s.length&&s[f][0]<s[p][0]&&(p=f),d<s.length&&s[d][0]<s[p][0]&&(p=d),p===u)break;[s[p],s[u]]=[s[u],s[p]],u=p}}return l};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[l,h]=a();if(l>e[h])continue;let u=h%Re,f=h/Re|0;for(let[d,p,x]of o){let v=u+d,g=f+p;if(v<0||g<0||v>=Re||g>=_i)continue;let m=g*Re+v;if(n[m]||d&&p&&(n[f*Re+v]||n[g*Re+u]))continue;let C=l+x;C<e[m]&&(e[m]=C,i[m]=h,r(m,C))}}return{dist:e,prev:i}}function Xx(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let l=o/a;if(n.blocked(t+(i-t)*l,e+(s-e)*l))return!1}return!0}function Pu(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,l=Math.min(e,s)-7,h=Math.max(e,s)+7;if(a>Dt.x0||l>Dt.z0||o<Dt.x1||h<Dt.z1){Hl(a,l,o,h);let f=Tu(n,t,e,i,s);if(f)return f}return Hl(Dt.x0,Dt.z0,Dt.x1,Dt.z1),Tu(n,t,e,i,s)}function Tu(n,t,e,i,s){let r=Gx(n),a=mr(e)*Re+pr(t),o=[];if(r[a]){let m=-1,C=1/0;for(let M=Math.max(0,mr(e)-4);M<=Math.min(_i-1,mr(e)+4);M++)for(let R=Math.max(0,pr(t)-4);R<=Math.min(Re-1,pr(t)+4);R++){let F=M*Re+R,P=(Ki(R)-t)**2+(ji(M)-e)**2;!r[F]&&P<C&&!Gl((Ki(R)+t)/2,(ji(M)+e)/2,.05)&&(C=P,m=F)}if(m<0)return null;a=m,o.push({x:Ki(a%Re),z:ji(a/Re|0)})}let{dist:l,prev:h}=Wx(r,a),u=mr(s)*Re+pr(i),f={x:i,z:s};if(r[u]||n.blocked(i,s)){let m=-1,C=1/0,M=2.6,R=te(i,s),F=Math.ceil(M/je);for(let P=Math.max(0,mr(s)-F);P<=Math.min(_i-1,mr(s)+F);P++)for(let I=Math.max(0,pr(i)-F);I<=Math.min(Re-1,pr(i)+F);I++){let B=P*Re+I,Q=(Ki(I)-i)**2+(ji(P)-s)**2;Q<=M*M&&l[B]<1/0&&Q<C&&te(Ki(I),ji(P))===R&&(C=Q,m=B)}if(m<0)return null;u=m,f={x:Ki(u%Re),z:ji(u/Re|0)}}else if(l[u]===1/0)return null;let d=[];for(let m=u;m>=0&&m!==a;m=h[m])d.unshift({x:Ki(m%Re),z:ji(m/Re|0)});d.length?d[d.length-1]=f:d.push(f);let p=o.length?o[0]:{x:t,z:e},x=[],v=p,g=0;for(;g<d.length;){let m=g;for(let C=d.length-1;C>g;C--)if(Xx(n,v.x,v.z,d[C].x,d[C].z)){m=C;break}x.push(d[m]),v=d[m],g=m+1}return o.concat(x)}var ri=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function Yx(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(ri(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(ri(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(ri(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(ri(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(ri(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),ri(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(ri(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(ri(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),ri(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(ri(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),ri(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:Dn(s,{seed:n.length*7,jitter:.02}),L:e}}function na(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function Iu(n){if(vn<0||!Ut.ring)return{update(){},cars:[]};let t=Ut.ring,e=1.25,i=(p,x)=>({x:p,z:x}),s=na([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=na([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Ut.lines[4],o=Ut.lines[5],l=na([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),h=na([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),f=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[l,.1,"#FF9F43"],[h,.3,"#8E6CFF"],[h,.8,"#FFFFFF"]].map(([p,x,v,g])=>{let{g:m,L:C}=Yx(v,g);return n.add(m),{loop:p,d:p.total*x,speed:0,max:g?3.2:4.5,g:m,L:C}});function d(p,x){for(let v of f){let g=v.loop.at(v.d),m=!1;for(let P of x){let I=P.x-g.x,B=P.z-g.z,Q=I*g.dx+B*g.dz,w=Math.abs(I*g.dz-B*g.dx);if(Q>0&&Q<v.L/2+2.2&&w<1.3){m=!0;break}}for(let P of f){if(P===v||P.loop!==v.loop)continue;let I=((P.d-v.d)%v.loop.total+v.loop.total)%v.loop.total;if(I>0&&I<(v.L+P.L)/2+2){m=!0;break}}let C=m?0:v.max;v.speed+=(C-v.speed)*Math.min(1,p*(m?6:1.5)),v.d+=v.speed*p;let M=v.loop.at(v.d);v.g.position.set(M.x,0,M.z);let F=Math.atan2(M.dx,M.dz)-v.g.rotation.y;F=Math.atan2(Math.sin(F),Math.cos(F)),v.g.rotation.y+=F*Math.min(1,p*8)}}return{update:d,cars:f}}var Bn=new URLSearchParams(location.search),_r=Bn.get("thumb"),Lu=window.Android,Du={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),Es.items=Es.items.map(t=>t.id===n?Ne(Te({},t),{inRoom:!1}):t),Qi.setState(JSON.stringify(Es))},onTapBuddy(n){Qi.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onShop(n,t){console.log("shop",n,t)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){Qi.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")},onWork(n,t){console.log("work",n,t),t==="boss"&&setTimeout(()=>Qi.bossSays("\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1! \u05D4\u05D9\u05D5\u05DD \u05DE\u05EA\u05DB\u05D5\u05E0\u05E0\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D1\u05DE\u05D3\u05E2\u05D9\u05DD \u{1F52C} \u05DC\u05DA \u05DC\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05DA","desk",n),300),t==="boss-out"&&setTimeout(()=>Qi.bossSays("\u05DC\u05D4\u05EA\u05E8\u05D0\u05D5\u05EA! \u{1F44B}","",n),300)}},ke={};for(let n of Object.keys(Du))ke[n]=(...t)=>{try{return Lu?Lu[n](...t):Du[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var Tn;try{Tn=new or({antialias:!0,alpha:!!_r,preserveDrawingBuffer:!!_r})}catch(n){Tn=new or({antialias:!1})}Tn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Tn.shadowMap.enabled=!0;Tn.shadowMap.type=Al;document.body.appendChild(Tn.domElement);var Qe=new Vo,on=new _n(42,1,.3,600);Qe.add(new Xo(16777215,13214586,1.5));var Ge=new Yo(16777215,1.9);Ge.castShadow=!0;Ge.shadow.mapSize.set(_r?1024:2048,_r?1024:2048);Ge.shadow.bias=-8e-4;Ge.shadow.normalBias=.02;Qe.add(Ge,Ge.target);function Yl(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;Tn.setSize(n,t,!1),Tn.domElement.style.width=n+"px",Tn.domElement.style.height=t+"px",on.aspect=n/t,on.updateProjectionMatrix()}window.addEventListener("resize",Yl);Yl();var ws={};function zu(n){if(!ws[n]){let t=Dl[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];ws[n]={boxes:e,bounds:nu(e)}}return ws[n]}var Wr=4/16,Fe=n=>n.model||n.id;function Nu(n,t=n){let{boxes:e,bounds:i}=zu(n),s=Dn(e,{seed:cr(n)}),r=new Ie;if(n==="ball"){let a=new Ie;a.position.y=Wr,s.position.y=-Wr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(_r){let[n,t]=_r.split(":"),e,i;if(n==="item"){e=Nu(t);let h=ws[t].bounds,u=yn[t]||{};if(i={w:h.w/16,h:h.h/16,d:h.d/16,cy:u.wall||u.fly?0:h.h/32},u.wall||u.fly){let f=1/0,d=-1/0;ws[t].boxes.forEach(p=>{f=Math.min(f,p[1]),d=Math.max(d,p[1]+p[4])}),i.cy=(f+d)/32,i.h=(d-f)/16}}else{let h=Nl(t),u=Bn.get("mood")||"happy";if(h.setMood(u),Ul(h,.13,{cheer:u==="cheer"?1:0,sleepy:u==="sleepy"?1:0}),h.root.position.y=0,e=new Ie,e.add(h.root),u==="sleepy"){let f=new pi({map:Uu(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([d,p,x])=>{let v=new Ri(f);v.position.set(d,p,.2),v.scale.setScalar(x),e.add(v)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}Qe.add(e);let s=n==="item"?(yn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(on.fov*Math.PI/360)*.62,l=new O(0,i.cy,0);on.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),on.lookAt(l),Ge.position.set(3,8,6),Ge.shadow.camera.left=Ge.shadow.camera.bottom=-3,Ge.shadow.camera.right=Ge.shadow.camera.top=3,Ge.shadow.camera.updateProjectionMatrix(),Tn.setClearColor(0,0),Tn.render(Qe,on),window.__thumbDone=!0}else try{$x();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var qx=0,Zx=setInterval(()=>{Yl(),++qx>20&&clearInterval(Zx)},250),Qi,Es;function $x(){Qe.background=new qt("#BFE6FF"),Qe.fog=new Ho("#BFE6FF",45,90);let n=Eu(Qe),t=kl,e=Math.max(Nn.x1-Nn.x0,Nn.z1-Nn.z0),i=Math.max(18,e*.75+2),s=(c,_)=>{Ge.position.set(c+8,30,_+14),Ge.target.position.set(c,0,_)};s(t.x,t.z),Ge.shadow.camera.left=-i,Ge.shadow.camera.right=i,Ge.shadow.camera.top=i,Ge.shadow.camera.bottom=-i,Ge.shadow.camera.near=5,Ge.shadow.camera.far=80,Ge.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Pi(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},l=0,h=null,u=Iu(Qe),f=vn>=0&&Ut.store?Ut.store:null,d=f?{x:f.pay.x,z:f.pay.z,door:{x:f.cashier.x,z:f.cashier.z}}:null,p=c=>f&&Un(te(c.holder.position.x,c.holder.position.z))===Ms,x=vn>=0&&Ut.office?Ut.office:null,v=Math.max(34,Math.max(Dt.x1-Dt.x0,Dt.z1-Dt.z0)*1.05),g=!1;function m(){let c=Math.cos(a.pitch);on.position.set(a.target.x+Math.sin(a.yaw)*c*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*c*a.dist),on.lookAt(a.target)}function C(c,_){l=c,g=!1,o.target.copy(Pi(c)).setY(.6),o.dist=Pt[c].street?20:Pt[c].garden?17:12.5,_&&(a.target.copy(o.target),a.dist=o.dist)}let M=new Map,R=new Ie;Qe.add(R);function F(c){let _=Pt[c.room]||Pt[0],y=yn[Fe(c)]||{},b=Le[Un(c.room)]?Le[Un(c.room)].first:0,E=c.id.replace(/^o:/,"")===Fe(c)&&Mu(Fe(c),b);if(E&&te(E.x,E.z)===c.room)return E;let N=Math.min(1,Math.max(0,(c.x||0)/.85)),T=Math.min(1,Math.max(0,(c.y||0)/.85)),$=ys(cr(c.id));if(y.small&&P(c.room)){let de=P(c.room);return{x:de.x0+.3+$()*(de.x1-de.x0-.6),z:de.z0+.3+$()*(de.z1-de.z0-.6)}}if(y.wall&&!_.garden)return{x:_.x0+1+N*6,z:_.z0+.2};let Ct=_.x0+1+N*(_.x1-_.x0-2),Nt=_.z0+1.3+Math.max(0,(T-.4)/.6)*(_.z1-_.z0-2.3);return{x:Ct,z:Nt}}let P=c=>dr.find(_=>_.room===c);function I(c,_){let y=ws[c]?ws[c].bounds:zu(c).bounds,b=y.w/32,E=y.d/32;return _%2?{hx:E,hz:b}:{hx:b,hz:E}}function B(c){let{obj:_,data:y}=c,b=yn[Fe(y)]||{},E=y.gx,N=y.gz;if(E==null||N==null||isNaN(E)||isNaN(N)){let ct=F(y);E=ct.x,N=ct.z}let T=te(E,N);T<0&&(T=y.room||0),c.room=T;let $=Pt[T];if(b.wall&&!$.garden){let ct=Su(T,E,N);_.position.set(ct.x,1.85,ct.z),_.rotation.y=ct.rotY,c.wall=Au(n,T,ct.side),c.x=ct.x,c.z=ct.z}else{let{hx:ct,hz:Ct}=I(Fe(y),y.rot||0);E=Math.min($.x1-ct-.17,Math.max($.x0+ct+.17,E)),N=Math.min($.z1-Ct-.17,Math.max($.z0+Ct+.17,N)),$.x1-$.x0<ct*2+.34&&(E=($.x0+$.x1)/2);let Nt=$.garden&&!b.fly?Ve.find(le=>le.gate&&le.a===T):null;Nt&&Math.abs(E-Nt.p)<ct+1&&N+Ct>Nt.c-1.4&&(N=Nt.c-1.4-Ct);let de=b.fly||b.wall?1.7:b.small?bu(E,N):0;_.position.set(E,de,N),_.rotation.y=(y.rot||0)*Math.PI/2,c.wall=null,c.x=E,c.z=N,c.baseY=de}}let Q=c=>!!(yn[Fe(c)]||{}).surface;function w(){dr.length=0;for(let c of M.values()){let _=yn[Fe(c.data)]||{};if(!_.surface||c.wall)continue;let{hx:y,hz:b}=I(Fe(c.data),c.data.rot||0);dr.push({id:c.data.id,room:c.room,x0:c.x-y,x1:c.x+y,z0:c.z-b,z1:c.z+b,y:_.surface})}}function z(c){let _=dr.find(b=>b.id===c.data.id);if(!_)return[];let y=[];for(let b of M.values()){let E=yn[Fe(b.data)]||{};b===c||!E.small||!(b.baseY>0)||b.x>_.x0&&b.x<_.x1&&b.z>_.z0&&b.z<_.z1&&y.push({rec:b,dx:b.x-c.x,dz:b.z-c.z})}return y}function nt(){for(let c of M.values())(yn[Fe(c.data)]||{}).small&&!(Ee&&Ee.rec===c)&&B(c)}function ot(c){let _=new Set,y=c.filter(E=>Q(E)).concat(c.filter(E=>!Q(E))),b=!1;for(let E of y){if(!E.inRoom)continue;!b&&!Q(E)&&(w(),b=!0),_.add(E.id);let N=M.get(E.id);if(!N){let T=Nu(Fe(E),E.id);R.add(T),N={obj:T,data:E},M.set(E.id,N)}Ee&&Ee.rec===N||ge.has(N)||E.locked&&N.data.locked&&N.x!=null||(N.data=E,B(N))}for(let[E,N]of M)_.has(E)||(R.remove(N.obj),M.delete(E));w()}let D=new Map,Y=new Ie;Qe.add(Y);let J=!1,tt="";function V(c,_=Math.random){let y=Pt[c];return new O(y.x0+1.2+_()*(y.x1-y.x0-2.4),0,y.z0+1.6+_()*(y.z1-y.z0-2.8))}function W(c,_,y){let b=te(c.x,c.z),E=[];if(b>=0&&b!==_){let N={[b]:null},T=[b];for(;T.length;){let Ct=T.shift();if(Ct===_)break;for(let Nt of Ve){let de=Nt.a===Ct?Nt.b:Nt.b===Ct?Nt.a:-1;de>=0&&!(de in N)&&(N[de]={room:Ct,door:Nt},T.push(de))}}let $=[],ct=_;for(;N[ct];)$.unshift({door:N[ct].door,from:N[ct].room,to:ct}),ct=N[ct].room;for(let{door:Ct,from:Nt,to:de}of $){let le=Pi(Nt),oe=Pi(de),ln=Ct.axis==="z"?new O(Ct.p,0,Ct.c):new O(Ct.c,0,Ct.p),$e=Ct.axis==="z"?Math.sign(le.z-Ct.c):Math.sign(le.x-Ct.c),mn=-$e,kn=(Di,li)=>Ct.axis==="z"?new O(ln.x,0,ln.z+li*Di):new O(ln.x+li*Di,0,ln.z);E.push(kn(.8,$e),ln.clone(),kn(.8,mn))}}return E.push(y),E}function st(c){let _=new Set;c.forEach((y,b)=>{_.add(y.id);let E=D.get(y.id);if(!E){let N=Nl(y.model||y.id),T=new Ie;T.add(N.root),T.userData={kind:"char",id:y.id},N.root.traverse(Ct=>{Ct.userData.charId=y.id}),Y.add(T);let $=y.spot?new O(y.spot.x,0,y.spot.z):y.main?Pi(y.room).add(new O(.6,0,1.2)):V(y.room,ys(cr(y.id)));T.position.copy($),T.rotation.y=y.yaw!=null?y.yaw:.3,E=Ne(Te({id:y.id},N),{holder:T,room:y.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),D.set(y.id,E);let ct=y.spot?null:Mt(E,$.x,$.z);ct&&T.position.set(ct.x,0,ct.z),y.still&&(E.stayT=1/0),y.chair&&(E.worker=!0,E.stayT=1/0,ie(E,y.chair)),y.desk&&x&&ie(E,x.chair)&&(E.atDesk=!0,E.fromDesk=!0,C(x.mine,!0))}if(E.main=y.main,E.index=b,E.hunger=y.hunger||0,E.guest=!!y.locked,y.town&&(E.town=!0,E.awake=!0),E.room!==y.room){E.room=y.room;let N=te(E.holder.position.x,E.holder.position.z),T=!y.main&&(pt===E.id||E.stayT>0)||!!E.carrying;if(N!==y.room&&!T){E.task=null,Et(E);let $=y.main?Pi(y.room).add(new O(.6,0,1.2)):V(y.room),ct=it(E,$.x,$.z);E.path=ct||W(E.holder.position,y.room,$),E.goal=null}}});for(let[y,b]of D)!_.has(y)&&!b.town&&(Y.remove(b.holder),b.bubble&&b.bubble.remove(),D.delete(y))}function rt(c,_,y=!0){let b=D.get(c);b&&(b.awake=!0,b.talk=_,b.talkName=null,b.talkT=3.2,b.cheerT=y?1.6:0)}function yt(c,_,y,b=!1){let E=D.get(c);E&&(E.awake=!0,E.talk=y,E.talkName=_||null,E.talkT=Math.max(4.5,Math.min(9,y.length*.12)),E.cheerT=b?1.6:0)}function It(c){let _=[];for(let b of M.values()){let E=yn[Fe(b.data)]||{};if(b.wall||E.wall||E.fly||E.flat||E.small&&b.baseY>0)continue;let{hx:N,hz:T}=I(Fe(b.data),b.data.rot||0);_.push({x0:b.x-N,x1:b.x+N,z0:b.z-T,z1:b.z+T})}let y=[];for(let b of D.values())b!==c&&y.push({x:b.holder.position.x,z:b.holder.position.z});return Xl(_,y)}function K(c){return c.map(_=>new O(_.x,0,_.z))}function it(c,_,y){let b=Pu(It(c),c.holder.position.x,c.holder.position.z,_,y);return b?K(b):null}function Mt(c,_,y){let b=It(c);if(!b.blocked(_,y))return null;for(let E=.25;E<3;E+=.25)for(let N=0;N<16;N++){let T=_+Math.cos(N/16*Math.PI*2)*E,$=y+Math.sin(N/16*Math.PI*2)*E;if(te(T,$)===te(_,y)&&!b.blocked(T,$))return{x:T,z:$}}return null}let kt=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function St(c){c.path=[],c.goal=null,c.task=null,rt(c.id,kt[Math.floor(Math.random()*kt.length)],!1),c.shakeT=.6}function bt(c){c.shakeT=.6,ke.onHungryNo(c.id)}function me(c,_){if(!d||!c)return!1;c.awake=!0,c.task=null,c.kick=null,Et(c);let y=_?d:f.entry,b=it(c,y.x,y.z);return b?(c.path=b,c.goal=b.length?b[b.length-1].clone():null,c.waitT=0,c.stayT=60,_?(c.selfShop=!0,c.task={type:"shop"},pt===c.id&&dn(null),b.length||At(c)):We(f.entry),!0):(_||St(c),!1)}function Xt(){let c=new Ie,_=(y,b,E,N,T,$,ct)=>{let Ct=new Ue(new Ln(y,b,E),new ni({color:N}));Ct.position.set(T,$,ct),Ct.castShadow=!0,c.add(Ct)};_(.55,.05,.72,"#B7C0CC",0,.42,0),_(.04,.34,.72,"#C8D0DA",-.27,.6,0),_(.04,.34,.72,"#C8D0DA",.27,.6,0),_(.55,.34,.04,"#C8D0DA",0,.6,.36),_(.55,.34,.04,"#C8D0DA",0,.6,-.36),_(.6,.05,.05,"#E53935",0,.86,-.48),_(.04,.12,.12,"#C8D0DA",-.25,.8,-.42),_(.04,.12,.12,"#C8D0DA",.25,.8,-.42);for(let[y,b]of[[-.22,-.28],[.22,-.28],[-.22,.28],[.22,.28]])_(.04,.36,.04,"#8C95A3",y,.22,b),_(.06,.08,.1,"#3A3A44",y,.04,b);return c.userData.stuff=new Ie,c.add(c.userData.stuff),c}function H(c,_){_&&!c.cart&&(c.cart=Xt(),c.cart.position.set(0,0,.72),c.holder.add(c.cart)),c.cart&&(c.cart.visible=_),!_&&c.cart&&He(c,[])}function He(c,_){if(!c.cart)return;let y=c.cart.userData.stuff;for(;y.children.length;){let E=y.children.pop();E.material&&E.material.map&&E.material.map.dispose(),E.material&&E.material.dispose()}let b=[];for(let E of _||[])for(let N=0;N<Math.min(E.n||1,8);N++)b.push(E.e);c.cartN=b.length,b.slice(0,16).forEach((E,N)=>{let T=Zl(E);T.scale.setScalar(.24);let $=N%2,ct=Math.floor(N/2)%4,Ct=Math.floor(N/8);T.position.set(-.12+$*.24,.6+Ct*.14,-.26+ct*.17),y.add(T)})}let zt=()=>D.get(pt)||[...D.values()].find(c=>c.main);function ee(c,_){let y=f&&f.slots.find(b=>b.food&&b.food.id===_);return!y||!c||c.carrying||c.selfShop?!1:(c.awake=!0,Cs(c,y.stand.x,y.stand.z,{type:"take",food:_,yaw:y.yaw})?(c.stayT=90,We(y.stand),pt!==c.id&&(h=c.id),!0):(St(c),!1))}function Bt(c){return!f||!c?!1:(c.awake=!0,Cs(c,f.pay.x,f.pay.z,{type:"pay"})?(c.stayT=90,We(f.pay),pt!==c.id&&(h=c.id),!0):(St(c),!1))}function he(c){let _=D.get(f.cashier.id),y=_?_.holder.position:f.cashier;c.holder.rotation.y=Math.atan2(y.x-c.holder.position.x,y.z-c.holder.position.z),_&&(_.holder.rotation.y=Math.atan2(c.holder.position.x-_.holder.position.x,c.holder.position.z-_.holder.position.z))}function $t(c,_,y){c.awake=!0,c.task=null,Et(c);let b=it(c,_,y);return b?(c.path=b,c.goal=b[b.length-1].clone(),c.waitT=0,c.stayT=25,We(c.goal),!0):(St(c),!1)}function ie(c,_){let y=M.get(_);return!y||!Rt(y)?!1:(c.seat={id:_,i:0,kind:"sit"},c.seatT=1/0,c.path=[],c.goal=null,ne(c,y),!0)}let ze=c=>x&&Un(te(c.holder.position.x,c.holder.position.z))===Vr;function L(c){return x?c.hunger>=2||c.selfShop?(bt(c),!1):(c.awake=!0,c.atDesk&&c.seat&&c.seat.id===x.chair?(ke.onWork(c.id,"desk"),!0):ze(c)&&te(c.holder.position.x,c.holder.position.z)!==x.lobby&&c.assigned?j(c):Cs(c,x.meet.x,x.meet.z,{type:"boss"})?(c.stayT=90,We(x.meet),!0):(St(c),!1)):!1}function S(c,_){if(c.bossT>0)return;c.bossT=5;let y=D.get(x.boss.id);_||(c.path=[],c.goal=null,c.task=null,y&&(c.holder.rotation.y=Math.atan2(y.holder.position.x-c.holder.position.x,y.holder.position.z-c.holder.position.z))),y&&(y.holder.rotation.y=Math.atan2(c.holder.position.x-y.holder.position.x,c.holder.position.z-y.holder.position.z)),ke.onWork(c.id,_?"boss-out":"boss")}function j(c){let _=x&&M.get(x.chair);return _?(c.awake=!0,c.stayT=90,pt!==c.id&&(h=c.id),ht(c,_,null,!1)):!1}let et=0;function lt(c){if(!x)return;for(let y of D.values())y.bossT>0&&(y.bossT-=c),y.deskT>0&&(y.deskT-=c,y.deskT<=0&&j(y));if(et-=c,et>0)return;et=.25;let _=Lt.id!=null&&Math.hypot(Lt.x,Lt.y)>=.15;for(let y of D.values()){if(y.guest||y.town)continue;let b=te(y.holder.position.x,y.holder.position.z);b===x.lobby?(!y.inLobby&&!(y.task&&y.task.type==="boss")&&S(y,!!y.fromDesk),y.inLobby||(y.fromDesk=!1),y.inLobby=!0):y.inLobby=!1,b===x.mine?!y.inMine&&!y.seat&&!y.task&&!(pt===y.id&&_)&&(y.inMine=!0,j(y)):y.inMine=!1,y.atDesk&&!(y.seat&&y.seat.id===x.chair)&&(y.atDesk=!1,ke.onWork(y.id,"left"))}}let at={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"]},Ht=c=>c[Math.floor(Math.random()*c.length)],Rt=c=>su[Fe(c.data)];function dt(c,_){let y=Rt(c),[b,E,N=0]=y.spots[_],T=(c.data.rot||0)*Math.PI/2,$=b/16,ct=E/16;return{x:c.x+$*Math.cos(T)+ct*Math.sin(T),z:c.z-$*Math.sin(T)+ct*Math.cos(T),yaw:T+N,y:y.y/16,kind:y.kind||"sit"}}function xt(c,_,y){for(let b of D.values())if(b!==y&&(b.seat&&b.seat.id===c.data.id&&b.seat.i===_||b.task&&b.task.type==="sit"&&b.task.id===c.data.id&&b.task.i===_))return!0;return!1}function Jt(c,_,y){let b=It(c);for(let E of[0,Math.PI/2,-Math.PI/2,Math.PI]){let N=Math.sin(y.yaw+E),T=Math.cos(y.yaw+E);for(let $=.35;$<2.4;$+=.1){let ct=y.x+N*$,Ct=y.z+T*$;if(te(ct,Ct)===_.room&&!b.blocked(ct,Ct))return{x:ct,z:Ct}}}return null}function ht(c,_,y,b){let E=Rt(_);if(!E||_.wall)return!1;if(c.seat&&c.seat.id===_.data.id)return!0;let N=E.spots.map((T,$)=>$).filter(T=>!xt(_,T,c)).map(T=>({i:T,sp:dt(_,T)})).sort((T,$)=>y?Math.hypot(T.sp.x-y.x,T.sp.z-y.z)-Math.hypot($.sp.x-y.x,$.sp.z-y.z):0);if(!N.length)return b||rt(c.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;Et(c);for(let{i:T,sp:$}of N){let ct=Jt(c,_,$);if(!ct)continue;let Ct=it(c,ct.x,ct.z);if(Ct)return c.task={type:"sit",id:_.data.id,i:T,forever:!b},c.path=Ct,c.goal=Ct.length?Ct[Ct.length-1].clone():null,c.waitT=0,b||We(new O($.x,0,$.z)),Ct.length||At(c),!0}return b||St(c),!1}function Be(c,_,y,b){let E=dt(_,y);if(c.seat={id:_.data.id,i:y,kind:E.kind},c.seatT=b?1/0:12+Math.random()*14,c.path=[],c.goal=null,ne(c,_),c.eatAfter){c.eatAfter=!1,c.seatT=Math.max(c.seatT,Yr+3),Rs(c);return}if(x&&_.data.id===x.chair){c.atDesk=!0,c.fromDesk=!0,c.seatT=1/0,rt(c.id,"\u{1F4BB} \u05DC\u05E2\u05D1\u05D5\u05D3\u05D4!",!1),ke.onWork(c.id,"desk");return}rt(c.id,Ht(at[E.kind]),!1)}function ne(c,_){let y=dt(_,c.seat.i);c.holder.position.set(y.x,0,y.z),c.holder.rotation.y=y.yaw,c.seatY=y.y}function Et(c){if(!c.seat)return;let _=M.get(c.seat.id),{kind:y,i:b}=c.seat;if(c.seat=null,c.root.rotation.x=0,_&&Rt(_)){let N=Jt(c,_,dt(_,b));N&&c.holder.position.set(N.x,0,N.z)}let E=Mt(c,c.holder.position.x,c.holder.position.z);E&&c.holder.position.set(E.x,0,E.z),y==="toilet"&&rt(c.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function wt(c,_,y){Et(c);let b=c.holder.position,E=Math.atan2(_.x-b.x,_.z-b.z),N=It(c);for(let T=0;T<12;T++){let $=E+(T%2?1:-1)*Math.ceil(T/2)*(Math.PI/6),ct=_.x-Math.sin($)*.62,Ct=_.z-Math.cos($)*.62;if(te(ct,Ct)<0||N.blocked(ct,Ct))continue;let Nt=Math.hypot(ct-b.x,Ct-b.z)<.15?[]:it(c,ct,Ct);if(Nt)return c.task={type:"kick",id:_.data.id,tries:0},y||(c.stayT=25),c.path=Nt,c.goal=Nt.length?Nt[Nt.length-1].clone():null,c.waitT=0,Nt.length||At(c),!0}return y||St(c),!1}function At(c){let _=c.task;if(c.task=null,!_)return;if(_.type==="shop"){c.selfShop=!1,c.atShop=!0,f&&he(c),c.homeT=6,ke.onAtShop(c.id,!0);return}if(_.type==="deliver"){Zr(c,_.eaters);return}if(_.type==="take"){c.holder.rotation.y=_.yaw,c.stayT=90,ke.onShop(c.id,"take:"+_.food);return}if(_.type==="pay"){he(c),c.stayT=90,ke.onShop(c.id,"pay");return}if(_.type==="boss"){S(c,!1);return}if(_.type==="eat"){Rs(c);return}let y=M.get(_.id);if(!y){c.eatAfter&&(c.eatAfter=!1,Rs(c));return}if(_.type==="sit")Rt(y)&&!xt(y,_.i,c)?Be(c,y,_.i,_.forever):c.eatAfter&&(c.eatAfter=!1,Rs(c));else if(_.type==="kick"){let b=c.holder.position;if(Math.hypot(y.x-b.x,y.z-b.z)>1.1){(_.tries||0)<3&&wt(c,y,!0)&&(c.task.tries=(_.tries||0)+1);return}c.kick={rec:y,t:0,done:!1,forever:_.forever},c.holder.rotation.y=Math.atan2(y.x-b.x,y.z-b.z)}}let ue=.5;function Kt(c,_){let y=c.kick;y.t+=_;let b=y.t/ue;if(c.legR.rotation.x=b<.4?.7*(b/.4):.7-1.9*Math.min(1,(b-.4)/.35),c.legL.rotation.x=0,c.armL.rotation.x=-c.legR.rotation.x*.6,c.armR.rotation.x=c.legR.rotation.x*.6,!y.done&&b>=.6&&(y.done=!0,M.has(y.rec.data.id))){let E=c.holder.position,N=y.rec.x-E.x,T=y.rec.z-E.z,$=Math.hypot(N,T)||1,ct=5.5+Math.random()*1.5;U(y.rec,N/$*ct,T/$*ct,c),Math.random()<.5&&rt(c.id,Ht(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}b>=1&&(c.kick=null)}let ge=new Set;function U(c,_,y,b){c.vel={x:_,z:y},c.kicker=b||null,ge.add(c)}function gt(c){c.vel=null,ge.delete(c),Tt(c)}let X=1.2,ft=7/16;function _t(c,_,y){let b=(c.data.rot||0)*Math.PI/2,E=_-c.x,N=y-c.z;return{lx:E*Math.cos(b)-N*Math.sin(b),lz:E*Math.sin(b)+N*Math.cos(b)}}function ae(c,_){if(!M.has(c.data.id)||Ee&&Ee.rec===c){ge.delete(c),c.vel=null;return}let y=c.vel,b=[],E=[];for(let Nt of M.values()){if(Nt===c)continue;let de=yn[Fe(Nt.data)]||{};if(Nt.wall||de.wall||de.fly||de.flat||de.small&&Nt.baseY>0)continue;if(Fe(Nt.data)==="goal"){E.push(Nt);continue}let{hx:le,hz:oe}=I(Fe(Nt.data),Nt.data.rot||0);b.push({x0:Nt.x-le,x1:Nt.x+le,z0:Nt.z-oe,z1:Nt.z+oe})}let N=[];for(let Nt of D.values())Nt.seat||N.push({x:Nt.holder.position.x,z:Nt.holder.position.z});let T=Xl(b,N),$=!T.blocked(c.x,c.z),ct=Math.ceil(Math.hypot(y.x,y.z)*_/.08)||1;for(let Nt=0;Nt<ct;Nt++){let de=_/ct,le=c.x+y.x*de,oe=c.z+y.z*de;if($){let $e=Un(c.room),mn=(kn,Di)=>T.blocked(kn,Di)||Un(te(kn,Di))!==$e;mn(le,c.z)&&(y.x=-y.x*.65,le=c.x),mn(le,oe)&&(y.z=-y.z*.65,oe=c.z),mn(le,oe)&&(le=c.x,oe=c.z)}for(let $e of E){let mn=_t($e,c.x,c.z),kn=_t($e,le,oe);if(Math.abs(kn.lx)<X+Wr&&Math.abs(kn.lz)<ft+Wr){if(mn.lz>=ft&&Math.abs(kn.lx)<X-.1){let li=($e.data.rot||0)*Math.PI/2,qn=Math.max(-X+.3,Math.min(X-.3,kn.lx)),$r=-.05;c.x=$e.x+qn*Math.cos(li)+$r*Math.sin(li),c.z=$e.z-qn*Math.sin(li)+$r*Math.cos(li),c.data=Ne(Te({},c.data),{gx:c.x,gz:c.z}),B(c),ve(c,$e),gt(c);return}y.x=-y.x*.6,y.z=-y.z*.6,le=c.x,oe=c.z}}let ln=Math.hypot(le-c.x,oe-c.z);if(ln>0){let $e=new O((oe-c.z)/ln,0,-(le-c.x)/ln);$e.applyAxisAngle(new O(0,1,0),-c.obj.rotation.y);let mn=c.obj.userData.spin;mn&&mn.quaternion.premultiply(new ui().setFromAxisAngle($e,ln/Wr))}c.data=Ne(Te({},c.data),{gx:le,gz:oe}),B(c)}let Ct=Math.exp(-1.1*_);y.x*=Ct,y.z*=Ct,Math.hypot(y.x,y.z)<.25&&gt(c)}function ve(c,_){let y=te(_.x,_.z),b=c.kicker;b&&D.has(b.id)&&rt(b.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let E of D.values())E===b||E.asleep||te(E.holder.position.x,E.holder.position.z)===y&&rt(E.id,Ht(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function qe(c){if(Math.random()>.3||c.hunger>=2)return!1;let _=te(c.holder.position.x,c.holder.position.z),y=[...M.values()].filter(N=>N.room===_&&!N.wall),b=y.filter(N=>Fe(N.data)==="ball"&&!N.vel),E=y.filter(N=>{let T=Rt(N);return T&&!T.kind});return b.length&&Math.random()<.45?wt(c,Ht(b),!0):E.length?ht(c,Ht(E),null,!0):!1}function Mn(c,_,y){c.bubble||(c.bubble=document.createElement("div"),c.bubble.className="bubble",r.appendChild(c.bubble));let b=(y||"")+"|"+_;if(c.bubble.dataset.key!==b){if(c.bubble.dataset.key=b,c.bubble.textContent="",c.bubble.classList.toggle("en",!!y),y){let ct=document.createElement("div");ct.className="who",ct.textContent=y,c.bubble.appendChild(ct)}c.bubble.appendChild(document.createTextNode(_))}let E=c.holder.position.clone();E.y+=1.95,E.project(on);let N=(E.x*.5+.5)*window.innerWidth,T=(-E.y*.5+.5)*window.innerHeight;c.bubble.style.display=E.z<1?"block":"none";let $=y?Math.min(120,window.innerWidth/2-4):90;c.bubble.style.left=Math.round(Math.min(window.innerWidth-$,Math.max($,N)))+"px",c.bubble.style.top=Math.round(Math.max(30,T))+"px"}let _e=new Zo,tn=new Zt,On=new Kn(new O(0,1,0),0),bn=new Map,fe=null,Ee=null,Wn={id:null,t:0},Ii=null;function yr(c,_){let y=Tn.domElement.getBoundingClientRect();tn.set((c-y.left)/y.width*2-1,-((_-y.top)/y.height)*2+1),_e.setFromCamera(tn,on)}function vr(c,_){yr(c,_);let y=[];for(let E of M.values())E.obj.visible&&y.push(E.obj);for(let E of D.values())y.push(E.holder);n.foodPicks&&f&&Kl===Ms&&y.push(...n.foodPicks);let b=_e.intersectObjects(y,!0);for(let E of b){let N=E.object;for(;N&&!N.userData.kind;)N=N.parent;if(N){if(N.userData.kind==="item")return{kind:"item",id:N.userData.id,point:E.point};if(N.userData.kind==="char")return{kind:"char",id:N.userData.id,point:E.point};if(N.userData.kind==="food")return{kind:"food",id:N.userData.id,point:E.point}}}return null}function As(c,_){yr(c,_);let y=new O;return _e.ray.intersectPlane(On,y)?y:null}let Li=Tn.domElement;Li.addEventListener("pointerdown",c=>{if(Li.setPointerCapture(c.pointerId),bn.set(c.pointerId,{x:c.clientX,y:c.clientY}),bn.size===2){vt();let[y,b]=[...bn.values()];fe={type:"pinch",d:Math.hypot(y.x-b.x,y.y-b.y),mx:(y.x+b.x)/2,my:(y.y+b.y)/2,dist:o.dist};return}if(bn.size>2)return;let _=vr(c.clientX,c.clientY);fe={type:"press",x0:c.clientX,y0:c.clientY,x:c.clientX,y:c.clientY,t0:performance.now(),hit:_,moved:!1}}),Li.addEventListener("pointermove",c=>{if(!bn.has(c.pointerId))return;let _=bn.get(c.pointerId);if(bn.set(c.pointerId,{x:c.clientX,y:c.clientY}),!fe)return;if(fe.type==="pinch"&&bn.size>=2){let[E,N]=[...bn.values()],T=Math.hypot(E.x-N.x,E.y-N.y);o.dist=Math.min(v,Math.max(4,fe.dist*fe.d/Math.max(T,1))),a.dist=o.dist;let $=(E.x+N.x)/2,ct=(E.y+N.y)/2;A($-fe.mx,ct-fe.my),fe.mx=$,fe.my=ct;return}if(fe.type!=="press"&&fe.type!=="turn"&&fe.type!=="drag")return;let y=c.clientX-_.x,b=c.clientY-_.y;if(fe.type==="press"){if(Math.hypot(c.clientX-fe.x0,c.clientY-fe.y0)<10)return;fe.moved=!0;let E=fe.hit;E&&E.kind==="item"&&!pt&&!(M.get(E.id)&&M.get(E.id).data.locked)?q(E):fe.type="turn"}fe.type==="turn"?(o.yaw-=y*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+b*.006)),a.yaw=o.yaw,a.pitch=o.pitch):fe.type==="drag"&&Z(c.clientX,c.clientY)});let Xr=c=>{if(bn.delete(c.pointerId),!!fe){if(fe.type==="pinch"){bn.size===0&&(fe=null);return}fe.type==="press"&&!fe.moved&&k(fe.hit,c.clientX,c.clientY),fe.type==="drag"&&vt(),fe=null}};Li.addEventListener("pointerup",Xr),Li.addEventListener("pointercancel",Xr),Li.addEventListener("wheel",c=>{c.preventDefault(),o.dist=Math.min(v,Math.max(4,o.dist*(c.deltaY>0?1.1:.9)))},{passive:!1});function A(c,_){h=null;let y=a.dist*.0018,b=new O(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new O(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(b,-c*y).addScaledVector(E,_*y),o.target.x=Math.min(Dt.x1+2,Math.max(Dt.x0-2,o.target.x)),o.target.z=Math.min(Dt.z1+2,Math.max(Dt.z0-2,o.target.z)),a.target.copy(o.target)}function k(c,_,y){if(c&&c.kind==="food"){let N=zt();N&&!N.guest&&ee(N,c.id);return}if(c&&c.kind==="char"&&D.get(c.id)&&D.get(c.id).guest){ke.onTapBuddy(c.id);return}if(c&&c.kind==="char"){if(pt===c.id){dn(null);return}dn(c.id),ke.onTapBuddy(c.id);return}if(pt){let N=D.get(pt),T=c?c.point.clone().setY(0):As(_,y);if(!N||!T)return;let $=c&&c.kind==="item"?M.get(c.id):null;if(N.hunger>=2&&!(f&&!$&&(Un(te(T.x,T.z))===Ms||Math.hypot(T.x-f.door.x,T.z-f.door.z)<9))){bt(N);return}if($&&Rt($)){N.awake=!0,N.stayT=25,ht(N,$,T,!1);return}if($&&Fe($.data)==="ball"){N.awake=!0,wt(N,$,!1);return}if(te(T.x,T.z)<0){dn(null);return}$t(N,T.x,T.z);return}if(!c){let N=As(_,y),T=performance.now();if(N){let $=te(N.x,N.z);if($>=0&&Wn.id==="floor"+$&&T-Wn.t<350){Un($)===0&&ke.onFocus($),C($),Wn={id:null,t:0};return}Wn={id:"floor"+$,t:T}}return}let b=M.get(c.id)&&M.get(c.id).data.locked,E=performance.now();if(!b&&Wn.id===c.id&&E-Wn.t<350){clearTimeout(Ii),Wn={id:null,t:0},ke.onStore(c.id);return}Wn={id:c.id,t:E},clearTimeout(Ii),Ii=setTimeout(()=>{let N=M.get(c.id);if(!N)return;let T=yn[Fe(N.data)]||{};if(Fe(N.data)==="ball"){let ct=N.x-on.position.x,Ct=N.z-on.position.z,Nt=Math.hypot(ct,Ct)||1;U(N,ct/Nt*4,Ct/Nt*4,null);return}if(T.wall&&!Pt[N.room].garden||N.data.locked)return;let $=z(N);if(N.data=Ne(Te({},N.data),{rot:((N.data.rot||0)+1)%4,gx:N.x,gz:N.z}),B(N),Tt(N),T.surface){w();for(let ct of $)ct.rec.data=Ne(Te({},ct.rec.data),{gx:N.x+ct.dz,gz:N.z-ct.dx,rot:((ct.rec.data.rot||0)+1)%4}),B(ct.rec),Tt(ct.rec);nt()}},360)}function q(c){fe.type="drag";let _=M.get(c.id);if(!_){fe.type="turn";return}let y=As(fe.x0,fe.y0)||new O(_.x,0,_.z);Ee={kind:"item",rec:_,dx:_.x-y.x,dz:_.z-y.z,on:z(_)}}function Z(c,_){if(!Ee)return;let y=As(c,_);if(!y)return;let b=Math.min(Nn.x1-.3,Math.max(Nn.x0+.3,y.x+Ee.dx)),E=Math.min(Nn.z1-.3,Math.max(Nn.z0+.3,y.z+Ee.dz));if(Un(te(b,E))!==0)return;let N=Ee.rec;N.data=Ne(Te({},N.data),{gx:b,gz:E}),B(N),G(),N.obj.position.y+=.25;for(let T of Ee.on)T.rec.obj.position.y+=.25}function G(){if(!Ee.on.length&&!Q(Ee.rec.data))return;let c=Ee.rec;w();for(let _ of Ee.on)_.rec.data=Ne(Te({},_.rec.data),{gx:c.x+_.dx,gz:c.z+_.dz}),B(_.rec)}function vt(){if(!Ee)return;let c=Ee.rec;B(c),G(),Tt(c);for(let y of Ee.on)Tt(y.rec);let _=Q(c.data);Ee=null,_&&nt()}function Tt(c){if(c.data.locked){c.data=Ne(Te({},c.data),{gx:c.x,gz:c.z});return}c.data=Ne(Te({},c.data),{gx:c.x,gz:c.z,room:c.room});let _=Le[0],y=c.x-_.ox,b=c.z-_.oz,E=c.data.rot||0;if(_.turn){let N=_.turn.back(y,b);y=N.x,b=N.z,E=(E+4-_.turn.rot)%4}ke.onMoved(c.data.id,y,b,E,c.room)}let pt=null,Ot=new ti({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),Vt=new Ue(new Br(.42,.56,32),Ot);Vt.rotation.x=-Math.PI/2,Vt.visible=!1,Qe.add(Vt);let Gt=new ti({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),Wt=new Ue(new Br(.16,.3,24),Gt);Wt.rotation.x=-Math.PI/2,Qe.add(Wt);let we=0;function We(c){Wt.position.set(c.x,.04,c.z),we=1.4}let xe=document.createElement("div");xe.id="joy",xe.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(xe);let Xn=xe.querySelector(".knob"),Lt={id:null,x:0,y:0,cx:0,cy:0},Yt=52;function ts(){Xn.style.transform=`translate(${Lt.x*Yt}px, ${Lt.y*Yt}px)`}xe.addEventListener("pointerdown",c=>{if(c.target.classList.contains("close"))return;c.preventDefault(),c.stopPropagation(),xe.setPointerCapture(c.pointerId);let _=xe.getBoundingClientRect();Lt.id=c.pointerId,Lt.cx=_.left+_.width/2,Lt.cy=_.top+_.height/2,Ae(c)});function Ae(c){let _=(c.clientX-Lt.cx)/Yt,y=(c.clientY-Lt.cy)/Yt,b=Math.hypot(_,y);b>1&&(_/=b,y/=b),Lt.x=_,Lt.y=y,ts()}xe.addEventListener("pointermove",c=>{c.pointerId===Lt.id&&Ae(c)});let oi=c=>{c.pointerId===Lt.id&&(Lt.id=null,Lt.x=Lt.y=0,ts())};xe.addEventListener("pointerup",oi),xe.addEventListener("pointercancel",oi),xe.querySelector(".close").addEventListener("click",c=>{c.stopPropagation(),dn(null)});function dn(c){let _=c&&D.get(c);_&&_.selfShop&&(ke.onHungryNo(c),c=null),pt=c&&D.has(c)?c:null,Vt.visible=!!pt,xe.style.display=pt?"block":"none",Lt.id=null,Lt.x=Lt.y=0,ts()}dn(null);function es(c,_){let y=Math.hypot(Lt.x,Lt.y);if(y<.15){c.joyWalk=0;return}c.task=null,c.kick=null,Et(c);let b=new O(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new O(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),N=b.multiplyScalar(Lt.x).addScaledVector(E,-Lt.y),T=3.4*Math.min(1,y),$=c.holder.position,ct=It(c),Ct=ct.blocked($.x,$.z),Nt=(ln,$e)=>!ct.blocked(ln,$e)||Ct&&!ct.blockedStatic(ln,$e)&&Ts(ct,ln,$e)>Ts(ct,$.x,$.z),de=N.x*T*_/Math.max(y,1e-6)*Math.min(1,y),le=N.z*T*_/Math.max(y,1e-6)*Math.min(1,y);Nt($.x+de,$.z+le)?($.x+=de,$.z+=le):Nt($.x+de,$.z)?$.x+=de:Nt($.x,$.z+le)&&($.z+=le),c.path=[],c.goal=null,c.stayT=25,c.awake=!0,Ze(c,Math.atan2(N.x,N.z),_),c.joyWalk=1,o.target.set($.x,.6,$.z),g=!1;let oe=te($.x,$.z);oe>=0&&(l=oe)}function Ts(c,_,y){let b=1/0;for(let E of c.others)b=Math.min(b,Math.hypot(E.x-_,E.z-y));return b}function Ze(c,_,y){let b=_-c.holder.rotation.y;b=Math.atan2(Math.sin(b),Math.cos(b)),c.holder.rotation.y+=b*Math.min(1,y*10)}let Cn=(c,_,y)=>{let b=document.createElement("button");b.textContent=c,b.title=_,b.addEventListener("click",E=>{E.stopPropagation(),y()}),document.getElementById("buttons").appendChild(b)},Yn=!1;try{Yn=localStorage.getItem("wallsUp")==="1"}catch(c){}Cn("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),Cn("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(v,e*1.6),o.dist*1.33),o.dist>=v-.5&&vn>=0&&(o.target.set((Dt.x0+Dt.x1)/2,.6,(Dt.z0+Dt.z1)/2),o.pitch=Math.max(o.pitch,1))}),Cn("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),Cn("\u{1F3E0}","whole house",()=>{if(g){C(l);return}g=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),Cn("\u{1F9F1}","walls",()=>{Yn=!Yn;try{localStorage.setItem("wallsUp",Yn?"1":"0")}catch(c){}pn.classList.toggle("on",Yn)});let pn=document.getElementById("buttons").lastElementChild;pn.classList.toggle("on",Yn);let Mr=new qo,ai=0,ns=[],Bu=0;function ql(){try{Ou()}catch(c){++Bu===1&&window.houseError&&window.houseError(c&&c.message?c.message:String(c))}requestAnimationFrame(ql)}function Ou(){let c=Math.min(.05,Mr.getDelta());ai+=c;let _=Math.min(1,c*6);a.yaw+=(o.yaw-a.yaw)*_,a.pitch+=(o.pitch-a.pitch)*_,a.dist+=(o.dist-a.dist)*_,a.target.lerp(o.target,_),m(),vn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let y=D.get(pt)||[...D.values()].find(T=>T.main),b=y?Un(te(y.holder.position.x,y.holder.position.z)):0;Kl=b,wu(n,on.position,a.target,c,Yn,b),x&&x.sign&&(x.sign.visible=b!==Vr),f&&f.sign&&(f.sign.visible=b!==Ms);let E=[];for(let T of D.values())E.push({x:T.holder.position.x,z:T.holder.position.z});if(u.update(c,E),h){let T=D.get(h);!T||!T.path.length&&!T.task?h=null:o.target.set(T.holder.position.x,.6,T.holder.position.z)}Qe.fog.near=45+a.dist*1.5,Qe.fog.far=90+a.dist*3;for(let T of M.values())T.obj.visible=!(T.wall&&T.wall.k<.6),(yn[Fe(T.data)]||{}).fly&&!(Ee&&Ee.rec===T)&&(T.obj.position.y=T.baseY+Math.sin(ai*2+T.x)*.15,T.obj.rotation.y=(T.data.rot||0)*Math.PI/2+Math.sin(ai*.7+T.z)*.6);let N=!1;pt&&!D.has(pt)&&dn(null);for(let T of D.values()){let $=J&&!T.awake,ct=0;if(T.stayT>0&&(T.stayT-=c),T.seat&&!(pt===T.id&&Lt.id!=null&&Math.hypot(Lt.x,Lt.y)>=.15)){let le=M.get(T.seat.id);!le||le.wall||!Rt(le)?Et(T):(ne(T,le),T.seatT-=c,T.seatT<=0&&!$&&(Et(T),T.idle=1+Math.random()*3))}else if(!T.kick){if(pt===T.id&&Lt.id!=null)es(T,c),ct=T.joyWalk;else if(T.path.length){let le=T.path[0],oe=new O().subVectors(le,T.holder.position).setY(0),ln=!T.town&&T.goal&&(Pt[te(T.holder.position.x,T.holder.position.z)]||{}).street,mn=(T.main||T.goal?3.2:1.6)*(ln?1.8:1)*c,kn=T.holder.position.x+(oe.length()>0?oe.x/oe.length()*Math.min(mn,oe.length()):0),Di=T.holder.position.z+(oe.length()>0?oe.z/oe.length()*Math.min(mn,oe.length()):0),li=!1;for(let qn of D.values()){if(qn===T)continue;let $r=Math.hypot(qn.holder.position.x-T.holder.position.x,qn.holder.position.z-T.holder.position.z),Ql=Math.hypot(qn.holder.position.x-kn,qn.holder.position.z-Di);if(Ql<xr*2&&Ql<$r){li=!0;break}}if(li)if(T.goal){if(T.waitT=(T.waitT||0)+c,T.waitT>.8){T.waitT=0;let qn=it(T,T.goal.x,T.goal.z);qn?T.path=qn:St(T)}}else T.path=[],T.idle=1+Math.random()*2;else oe.length()<=mn?(T.holder.position.copy(le),T.path.shift(),ct=1,T.path.length||(T.goal=null,T.task&&At(T))):(oe.normalize(),T.holder.position.addScaledVector(oe,mn),Ze(T,Math.atan2(oe.x,oe.z),c),ct=1)}else if(!$){if(T.idle-=c,T.idle<=0&&(T.idle=3+Math.random()*5,!(!T.main&&!(T.stayT>0)&&pt!==T.id&&qe(T))))if(!T.main&&!(T.stayT>0)&&pt!==T.id){let le=te(T.holder.position.x,T.holder.position.z),oe=V(T.town&&le>=0?ju(le):le>=0?le:T.room);T.path=it(T,oe.x,oe.z)||[]}else T.lookAtCam=!0;if(T.lookAtCam||T.talkT>0){let oe=Math.atan2(on.position.x-T.holder.position.x,on.position.z-T.holder.position.z)-T.holder.rotation.y;oe=Math.atan2(Math.sin(oe),Math.cos(oe)),T.holder.rotation.y+=oe*Math.min(1,c*5),Math.abs(oe)<.05&&(T.lookAtCam=!1)}}}T.talkT>0&&(T.talkT-=c),T.cheerT>0&&(T.cheerT-=c);let Ct=T.cheerT>0?1:0;T.setMood(Ct?"cheer":$?"sleepy":"happy");let Nt=T.seat&&T.seat.kind==="bed";Ul(T,ai+T.phase,{walking:ct,cheer:T.seat?0:Ct,sleepy:$||Nt?1:0}),Nt&&T.setMood("sleepy"),T.seat&&(Nt?(T.root.rotation.x=-Math.PI/2,T.root.position.y=T.seatY,T.legL.rotation.x=T.legR.rotation.x=0,T.armL.rotation.x=T.armR.rotation.x=0):(T.root.rotation.x=0,T.root.position.y=T.seatY-7/16,T.legL.rotation.x=T.legR.rotation.x=-1.45,T.armL.rotation.x=T.armR.rotation.x=-.35,Ct?(T.armL.rotation.z=2.5,T.armR.rotation.z=-2.5):(T.worker||T.atDesk)&&(T.armL.rotation.x=-1.15+Math.sin(ai*13+T.phase)*.12,T.armR.rotation.x=-1.15+Math.sin(ai*11+T.phase+1)*.12))),T.kick&&Kt(T,c),T.eatT>0&&Wu(T,c),!T.guest&&!T.town&&(Hu(T,c),Xu(T,c)),T.shakeT>0?(T.shakeT-=c,T.root.rotation.y=Math.sin(T.shakeT*30)*.25*(T.shakeT/.6)):T.root.rotation.y=0,pt===T.id&&(Vt.position.set(T.holder.position.x,T.seat?T.seatY+.03:.04,T.holder.position.z),Vt.scale.setScalar(1+Math.sin(ai*5)*.08));let de=T.talkT>0?T.talk:null;!de&&$&&!N&&tt&&te(T.holder.position.x,T.holder.position.z)===l&&(de=tt,N=!0),de?Mn(T,de,T.talkT>0?T.talkName:null):T.bubble&&(T.bubble.style.display="none"),T.asleep=$||T.seat&&T.seat.kind==="bed"}for(let T of[...ge])ae(T,c);Yu(c),lt(c),we>0?(we-=c,Gt.opacity=Math.min(1,we*1.5),Wt.scale.setScalar(1+(1.4-we)*.5)):Gt.opacity=0,Zu(c),Tn.render(Qe,on)}let Yr=7,br=[];function Zl(c){let _=document.createElement("canvas");_.width=_.height=96;let y=_.getContext("2d");y.font="76px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(c,48,54);let b=new mi(_);b.colorSpace=nn;let E=new Ri(new pi({map:b,depthWrite:!1}));return E.scale.set(.42,.42,.42),E}function Sr(){let c=[...M.values()].filter(E=>!E.data.locked&&!E.wall&&Un(E.room)===0),_=c.find(E=>Fe(E.data)==="table")||c.find(E=>Fe(E.data)==="coffee");if(_){let{hx:E,hz:N}=I(Fe(_.data),_.data.rot||0);return{x:_.x,z:_.z,y:(yn[Fe(_.data)]||{}).surface||.8,hx:E,hz:N,room:_.room,rec:_}}let y=Le[0].first+1,b=Pi(y);return{x:b.x,z:b.z,y:.05,hx:.3,hz:.3,room:y,rec:null}}function $l(c,_){let y=It(c),b=null,E=1/0;for(let N=0;N<24;N++){let T=N/24*Math.PI*2,$=_.x+Math.cos(T)*(_.hx+.5),ct=_.z+Math.sin(T)*(_.hz+.5);if(te($,ct)!==_.room||y.blocked($,ct))continue;let Ct=Math.hypot($-c.holder.position.x,ct-c.holder.position.z);Ct<E&&(E=Ct,b={x:$,z:ct})}return b}function Cs(c,_,y,b){Et(c),c.kick=null;let E=it(c,_,y);return E?(c.path=E,c.goal=E.length?E[E.length-1].clone():null,c.waitT=0,c.stayT=60,c.task=b,E.length||At(c),!0):!1}function Jl(c,_){if(!c.bag){c.bag=new Ie;let y=new Ue(new Ln(.32,.34,.2),new ni({color:"#C8A26B"})),b=new Ue(new Ln(.22,.12,.12),new ni({color:"#5CC23A"}));b.position.y=.22,c.bag.add(y,b),c.bag.position.set(.42,.62,.12),c.holder.add(c.bag)}c.bag.visible=_}function ku(c,_){let y=D.get(c);return!_||!_.length?!1:y?(y.homeT=0,y.selfShop=!1,pt===y.id&&dn(null),y.carrying=_,qr(y),pt!==y.id&&(h=y.id),!0):(Zr(null,_),!0)}function qr(c){let _=c.carrying;if(!_)return;c.carryT=0;let y=Sr(),b=$l(c,y)||{x:y.x,z:y.z+y.hz+.5};Jl(c,!0),Cs(c,b.x,b.z,{type:"deliver",eaters:_})||Zr(c,_)}function Hu(c,_){if(!c.carrying||c.eatT>0||c.task&&(c.task.type==="deliver"||c.task.type==="sit"))return;if(c.path.length||pt===c.id&&Lt.id!=null){c.carryT=0;return}let y=Sr();if(te(c.holder.position.x,c.holder.position.z)===y.room){if(c.seat){Zr(c,c.carrying);return}qr(c);return}c.carryT=(c.carryT||0)+_,c.carryT>(pt===c.id?6:2)&&(pt===c.id&&dn(null),rt(c.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),qr(c))}function Vu(c){let _=Sr();if(c===_.room)for(let y of D.values())y.carrying&&!(y.task&&y.task.type==="deliver")&&!(y.eatT>0)&&qr(y)}function Zr(c,_){c&&(Jl(c,!1),c.carrying=null);let y=Sr(),b=[];for(let E of _)for(let N of E.food||[])b.push({f:N,eater:E.id});b.forEach((E,N)=>{let T=Zl(E.f),$=N/Math.max(1,b.length)*Math.PI*2;T.position.set(y.x+Math.cos($)*Math.min(.5,y.hx*.6),y.y+.2,y.z+Math.sin($)*Math.min(.4,y.hz*.6)),Qe.add(T),br.push({sprite:T,eater:E.eater})}),c&&rt(c.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let E of _){let N=D.get(E.id);N?Gu(N,y):ke.onAte(E.id)}}function Gu(c,_){c.awake=!0,pt===c.id&&dn(null);let y=[...M.values()].filter(E=>E.room===_.room&&!E.wall&&Rt(E)&&!Rt(E).kind&&Math.hypot(E.x-_.x,E.z-_.z)<_.hx+_.hz+1.6);if(c.seat&&y.some(E=>E.data.id===c.seat.id)){c.seatT=Math.max(c.seatT,Yr+3),Rs(c);return}for(let E of y){if(c.eatAfter=!0,ht(c,E,{x:_.x,z:_.z},!0)){c.stayT=40;return}c.eatAfter=!1}let b=$l(c,_);(!b||!Cs(c,b.x,b.z,{type:"eat"}))&&Rs(c)}function Rs(c){c.eatT=Yr,c.stayT=Math.max(c.stayT||0,Yr+2);let _=Sr();c.seat||(c.holder.rotation.y=Math.atan2(_.x-c.holder.position.x,_.z-c.holder.position.z)),rt(c.id,"Yum yum! \u{1F60B}",!1)}function Wu(c,_){if(c.eatT-=_,c.armR.rotation.x=-1.6+Math.sin(ai*7)*.5,!(c.eatT>0)){c.eatT=0;for(let y=br.length-1;y>=0;y--)br[y].eater===c.id&&(Qe.remove(br[y].sprite),br.splice(y,1));c.cheerT=1.6,ke.onAte(c.id)}}function Xu(c,_){if(c.main||(c.reportT=(c.reportT||0)-_,c.reportT>0)||(c.reportT=1,c.path.length||pt===c.id&&Lt.id!=null))return;let y=te(c.holder.position.x,c.holder.position.z),b=y>=0&&Un(y)===0?y-Le[0].first:-1;b===c.told&&(y===c.room||b<0)||b===c.told&&(c.toldAgainT=(c.toldAgainT||0)-1)>0||(c.toldAgainT=10,c.told=b,ke.onBuddyRoom(c.id,b))}let Jx=0,Kl=0;function Yu(c){for(let _ of D.values())if(_.homeT>0&&(_.homeT-=c,_.homeT<=0&&!_.selfShop&&!_.task)){let y=V(_.room),b=it(_,y.x,y.z);b&&(_.path=b,_.goal=b.length?b[b.length-1].clone():null,_.stayT=0)}if(f)for(let _ of D.values()){if(_.guest||_.town)continue;_.payT>0&&(_.payT-=c);let y=p(_);y&&!_.inShop?(_.inShop=!0,!_.selfShop&&!_.carrying&&(H(_,!0),ke.onShop(_.id,"in"))):!y&&_.inShop&&_.cartN>0&&_.cart&&_.cart.visible&&!_.carrying?(_.holder.position.set(f.door.x,0,f.door.z+.7),_.holder.rotation.y=0,_.path=[],_.goal=null,_.task=null,_.payT>0||(_.payT=4,_.shakeT=.6,ke.onShop(_.id,"unpaid"))):!y&&_.inShop&&(_.inShop=!1,_.cart&&_.cart.visible&&(H(_,!1),ke.onShop(_.id,"out"))),_.carrying&&_.cart&&_.cart.visible&&H(_,!1)}}let qu=new pi({map:Uu(),transparent:!0,depthWrite:!1}),ia=0;function Zu(c){if(ia-=c,ia<=0){ia=.9;for(let _ of D.values()){if(!_.asleep)continue;let y=new Ri(qu);y.scale.set(.35,.35,.35),y.position.copy(_.holder.position).add(new O(.3,1.8,0)),y.userData.life=2.2,Qe.add(y),ns.push(y)}}for(let _=ns.length-1;_>=0;_--){let y=ns[_];y.userData.life-=c,y.position.y+=c*.35,y.position.x+=Math.sin(y.userData.life*3)*c*.2,y.material.opacity=1;let b=Math.max(0,y.userData.life/2.2);y.scale.setScalar(.2+(1-b)*.25),y.userData.life<=0&&(Qe.remove(y),ns.splice(_,1))}}let sa=-1;Qi={setState(c){try{Qu(typeof c=="string"?JSON.parse(c):c)}catch(_){window.houseError&&window.houseError(_&&_.message?_.message:String(_))}},say:rt,sayEn:yt,bringHome(c,_){return ku(c,typeof _=="string"?JSON.parse(_):_)},goShop(c,_){let y=c?D.get(c):D.get(pt)||[...D.values()].find(b=>b.main);return!y||y.guest||y.town||y.selfShop&&!_||!me(y,!!_)?!1:(_||(h=y.id,g=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(c){C(c)},cart(c,_){let y=D.get(c);y&&He(y,typeof _=="string"?JSON.parse(_):_)},goShelf(c,_){return ee(D.get(c),_)},goPay(c){return Bt(D.get(c))},goOut(c){let _=D.get(c);return!_||!f||!Cs(_,f.outside.x,f.outside.z,null)?!1:(_.stayT=20,!0)},cashier(c,_){if(!f)return;yt(f.cashier.id,"Cashier",c,!!_);let y=D.get(f.cashier.id);y&&(y.talkT=Math.max(y.talkT,5))},goWork(c){let _=c?D.get(c):D.get(pt)||[...D.values()].find(y=>y.main);return!_||_.guest||_.town||!L(_)?!1:(h=_.id,g=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0)},bossSays(c,_,y){if(!x)return;rt(x.boss.id,c,!1);let b=D.get(x.boss.id);b&&(b.talkT=Math.max(5,Math.min(9,c.length*.09)));let E=D.get(y);E&&(_==="desk"&&(E.assigned=!0,E.deskT=2.6,E.path=[],E.goal=null),_==="wait"&&(E.resume=E.goal?E.goal.clone():null,E.path=[],E.goal=null,E.task=null,b&&(E.holder.rotation.y=Math.atan2(b.holder.position.x-E.holder.position.x,b.holder.position.z-E.holder.position.z))))},resume(c){let _=D.get(c);if(!_||!_.resume)return;let y=_.resume;_.resume=null;let b=it(_,y.x,y.z);b&&(_.path=b,_.goal=b.length?b[b.length-1].clone():null,_.stayT=25)},bossCheer(c){x&&rt(x.boss.id,c,!0)},pick(c){let _=D.get(c);_&&(dn(c),g=!1,o.target.set(_.holder.position.x,.6,_.holder.position.z),o.dist=Math.min(o.dist,13),rt(c,"\u{1F44B}",!0))},goTo(c){var T;let _=Le[c],y=D.get(pt)||[...D.values()].find($=>$.main);if(!_||!y)return!1;if(y.hunger>=2||y.selfShop)return bt(y),!1;let b=Pt.map(($,ct)=>ct).filter($=>Pt[$].house===c&&!Pt[$].garden),E=(T=b.find($=>Pt[$].kind===2))!=null?T:b[0],N=Pi(E);return $t(y,N.x,N.z)?(h=y.id,g=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(c){if(g=!1,/^r\d+$/.test(c)){C(Number(c.slice(1))),Vu(Number(c.slice(1))+Le[0].first);return}if(c==="street"&&vn>=0){let y=Pt[vn];o.target.set(Math.min(y.x1-8,Math.max(y.x0+8,a.target.x)),.6,y.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let _=Le[Number(String(c).slice(1))];_&&(o.target.set((_.x0+_.x1)/2,.6,(_.z0+_.z1)/2),o.dist=Math.max(26,Math.max(_.x1-_.x0,_.z1-_.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let $u=vn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((c,_)=>({id:"t:"+c,model:c,main:!1,locked:!0,town:!0,room:_%3===0&&Ut.park>=0?Ut.park:Ut.roads[_*3%Ut.roads.length]})):[],Ju=x?[{id:x.boss.id,model:x.boss.model,main:!1,locked:!0,town:!0,room:x.lobby,spot:x.boss,yaw:x.boss.yaw,still:!0},...x.workers.map(c=>({id:c.id,model:c.model,main:!1,locked:!0,town:!0,room:x.lobby,chair:c.chair,spot:x.boss}))]:[],Ku=f?[f.cashier,f.shopper].map(c=>({id:c.id,model:c.model,main:!1,locked:!0,town:!0,room:f.room,spot:c,yaw:c.yaw,still:!0})):[];function ju(c){let _=[c];for(let y of Ve){let b=y.a===c?y.b:y.b===c?y.a:-1;b>=0&&(Pt[b].street||Pt[b].park)&&_.push(b)}return _[Math.floor(Math.random()*_.length)]}function jl(c){let _=[];for(let y of c){if(y.town){_.push(y);continue}let b=Le[y.h||0];if(!b)continue;let E=Te({},y);y.h&&(E.room=(y.room||0)+b.first,E.locked=!0);let N="inRoom"in y;if(N&&b.turn&&(E.rot=((E.rot||0)+b.turn.rot)%4),N&&E.gx!=null&&E.gz!=null&&!isNaN(E.gx)&&!isNaN(E.gz)){let T=b.turn?b.turn.to(E.gx,E.gz):{x:E.gx,z:E.gz};E.gx=T.x+b.ox,E.gz=T.z+b.oz}_.push(E)}return _}function Qu(c){{c.walls&&n.setWallColors(c.walls),J=!!c.asleep,tt=c.sleepLine||"",c.room!=null&&c.room!==sa&&(C(c.room,sa<0),sa=c.room),ot(jl(c.items||[]).concat(x?x.items:[])),st(jl(c.buddies||[]).concat($u,Ju,Ku));let _=f&&D.get(f.shopper.id);_&&!_.cart&&(H(_,!0),He(_,[{e:"\u{1F34E}",n:3},{e:"\u{1F95B}",n:1},{e:"\u{1F35E}",n:1}]))}}if(window.house=Qi,!window.Android){let c=Object.keys(Dl).filter(b=>!["desk","pc","ochair","reception","shelf","cooler"].includes(b)),_={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},y=ys(5);Es={room:Number(Bn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Bn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:c.filter(b=>Bn.get("items")!=="none").map(b=>{var E,N;return{id:b,room:(E=_[b])!=null?E:4,x:y()*.85,y:(N=yn[b])!=null&&N.wall?.2:.6+y()*.25,inRoom:!0}}),buddies:(Bn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((b,E)=>({id:b,room:E===0?Number(Bn.get("room")||0):E%5,main:E===0}))},Le.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((b,E)=>Es.items.push({id:"o:"+b,model:b,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[b],x:y()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((b,E)=>Es.buddies.push({id:"o:"+b,model:b,h:1,room:[2,4,0][E],main:!1}))),Qi.setState(Es),window.__debug={office:()=>x&&{lobby:x.lobby,meet:x.meet,rooms:x.rooms.map(b=>Pt[b]),doors:Ve.filter(b=>x.rooms.includes(b.a)||x.rooms.includes(b.b)),tries:[[x.meet.x,x.meet.z],[x.cx,x.z0+1],[x.cx,x.z0-1],[x.cx,x.z0+7.5],[x.cx,x.z0+12]].map(([b,E])=>({x:b,z:E,room:te(b,E),blocked:It(null).blocked(b,E),bs:It(null).blockedStatic(b,E)}))},store:()=>f&&{entry:f.entry,pay:f.pay,room:f.room,slots:f.slots.map(b=>Te({id:b.food&&b.food.id},b.stand))},cartOf:b=>{let E=D.get(b);return E&&E.cart?{on:E.cart.visible,n:E.cart.userData.stuff.children.length}:null},gates:()=>Ve.filter(b=>b.gate),roofs:()=>n.roofs.map(b=>[b.house,b.k,b.group.visible]),probe:(b,E)=>{let N=It(null);return[te(b,E),N.blockedStatic(b,E),N.blocked(b,E)]},walk:(b,E)=>{let N=D.get("boni");return!!it(N,b,E)},project(b){let E=M.get(b),N=D.get(b),T=E?E.obj:N?N.holder:null;if(!T)return null;let $=T.position.clone();return $.y+=.3,$.project(on),{x:($.x*.5+.5)*window.innerWidth,y:(-$.y*.5+.5)*window.innerHeight}},item(b){let E=M.get(b);return E&&{x:E.x,z:E.z,rot:E.data.rot||0,room:E.room}},screen(b,E){let N=new O(b,0,E).project(on);return{x:(N.x*.5+.5)*window.innerWidth,y:(-N.y*.5+.5)*window.innerHeight}},char(b){let E=D.get(b);return E&&{x:E.holder.position.x,z:E.holder.position.z,path:E.path.length,talk:E.talkT>0?E.talk:null,selected:pt===b}},chars(){return[...D.keys()]},use(b,E){let N=D.get(b),T=M.get(E);return!N||!T?!1:Rt(T)?ht(N,T,null,!1):wt(N,T,!1)},state(b){let E=D.get(b);return E&&{seat:E.seat,task:E.task&&E.task.type,kick:!!E.kick,x:E.holder.position.x,z:E.holder.position.z}},rolling(){return ge.size},roll(b,E,N,T){let $=M.get(b);$&&U($,E,N,D.get(T))},place(b,E,N,T=0){let $=M.get(b);$&&($.data=Ne(Te({},$.data),{gx:E,gz:N,rot:T}),B($),w())},placeChar(b,E,N){let T=D.get(b);T&&(T.holder.position.set(E,0,N),T.path=[],T.stayT=99)},hit(b,E){let N=vr(b,E);return N&&{kind:N.kind,id:N.id}},select(b){dn(b)},tapFloor(b,E){let N=D.get(pt);return N?$t(N,b,E):!1},world:()=>({houses:Le.map(b=>({x0:b.x0,x1:b.x1,z0:b.z0,z1:b.z1,first:b.first,garden:b.garden})),street:vn>=0?Pt[vn]:null})}}Bn.get("yaw")&&(o.yaw=a.yaw=Number(Bn.get("yaw"))),Bn.get("pitch")&&(o.pitch=a.pitch=Number(Bn.get("pitch"))),Bn.get("dist")&&(o.dist=a.dist=Number(Bn.get("dist"))),m(),ql();try{ke.onReady()}catch(c){window.houseError&&window.houseError("bridge: "+c.message)}}function Uu(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new mi(n);return e.magFilter=Ye,e.colorSpace=nn,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
