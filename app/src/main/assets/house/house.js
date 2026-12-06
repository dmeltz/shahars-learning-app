(()=>{var hd=Object.defineProperty,ud=Object.defineProperties;var dd=Object.getOwnPropertyDescriptors;var lc=Object.getOwnPropertySymbols;var fd=Object.prototype.hasOwnProperty,pd=Object.prototype.propertyIsEnumerable;var cc=(n,t,e)=>t in n?hd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,_e=(n,t)=>{for(var e in t||(t={}))fd.call(t,e)&&cc(n,e,t[e]);if(lc)for(var e of lc(t))pd.call(t,e)&&cc(n,e,t[e]);return n},Ie=(n,t)=>ud(n,dd(t));var Fl="162";var md=0,hc=1,gd=2;var kh=1,Pl=2,Si=3,Xi=0,An=1,wi=2,Hi=0,Qs=1,uc=2,dc=3,fc=4,xd=5,cs=100,_d=101,yd=102,pc=103,mc=104,vd=200,Md=201,bd=202,Ed=203,Xa=204,Ya=205,Sd=206,wd=207,Ad=208,Td=209,Cd=210,Rd=211,Fd=212,Pd=213,Id=214,Dd=0,Ld=1,zd=2,So=3,Nd=4,Ud=5,Bd=6,Od=7,Il=0,kd=1,Hd=2,Vi=0,Vd=1,Gd=2,Wd=3,Xd=4,Yd=5,qd=6,Zd=7;var Hh=300,nr=301,ir=302,qa=303,Za=304,Ko=306,$a=1e3,ti=1001,Ja=1002,qe=1003,gc=1004;var Sr=1005;var Sn=1006,ha=1007;var us=1008;var Gi=1009,$d=1010,Jd=1011,Dl=1012,Vh=1013,ki=1014,Ai=1015,Dr=1016,Gh=1017,Wh=1018,fs=1020,Kd=1021,ei=1023,jd=1024,Qd=1025,ps=1026,sr=1027,tf=1028,Xh=1029,ef=1030,Yh=1031,qh=1033,ua=33776,da=33777,fa=33778,pa=33779,xc=35840,_c=35841,yc=35842,vc=35843,Zh=36196,Mc=37492,bc=37496,Ec=37808,Sc=37809,wc=37810,Ac=37811,Tc=37812,Cc=37813,Rc=37814,Fc=37815,Pc=37816,Ic=37817,Dc=37818,Lc=37819,zc=37820,Nc=37821,ma=36492,Uc=36494,Bc=36495,nf=36283,Oc=36284,kc=36285,Hc=36286;var wo=2300,Ao=2301,ga=2302,Vc=2400,Gc=2401,Wc=2402;var sf=3200,rf=3201,$h=0,of=1,Oi="",Ke="srgb",Zi="srgb-linear",Ll="display-p3",jo="display-p3-linear",To="linear",De="srgb",Co="rec709",Ro="p3";var Ps=7680;var Xc=519,af=512,lf=513,cf=514,Jh=515,hf=516,uf=517,df=518,ff=519,Ka=35044;var Yc="300 es",ja=1035,Ti=2e3,Fo=2001,Yi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var xa=Math.PI/180,Qa=180/Math.PI;function Wi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]+"-"+un[t&255]+un[t>>8&255]+"-"+un[t>>16&15|64]+un[t>>24&255]+"-"+un[e&63|128]+un[e>>8&255]+"-"+un[e>>16&255]+un[e>>24&255]+un[i&255]+un[i>>8&255]+un[i>>16&255]+un[i>>24&255]).toLowerCase()}function wn(n,t,e){return Math.max(t,Math.min(e,n))}function pf(n,t){return(n%t+t)%t}function _a(n,t,e){return(1-e)*n+e*t}function qc(n){return(n&n-1)===0&&n!==0}function tl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ui(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var Jt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,a,o,c,h){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h)}set(t,e,i,s,r,a,o,c,h){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=c,u[6]=i,u[7]=a,u[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],c=i[6],h=i[1],u=i[4],d=i[7],f=i[2],m=i[5],_=i[8],v=s[0],g=s[3],p=s[6],C=s[1],b=s[4],P=s[7],R=s[2],F=s[5],D=s[8];return r[0]=a*v+o*C+c*R,r[3]=a*g+o*b+c*F,r[6]=a*p+o*P+c*D,r[1]=h*v+u*C+d*R,r[4]=h*g+u*b+d*F,r[7]=h*p+u*P+d*D,r[2]=f*v+m*C+_*R,r[5]=f*g+m*b+_*F,r[8]=f*p+m*P+_*D,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8];return e*a*u-e*o*h-i*r*u+i*o*c+s*r*h-s*a*c}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=u*a-o*h,f=o*c-u*r,m=h*r-a*c,_=e*d+i*f+s*m;if(_===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/_;return t[0]=d*v,t[1]=(s*h-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*c)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*c-h*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let c=Math.cos(r),h=Math.sin(r);return this.set(i*c,i*h,-i*(c*a+h*o)+a+t,-s*h,s*c,-s*(-h*a+c*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ya.makeScale(t,e)),this}rotate(t){return this.premultiply(ya.makeRotation(-t)),this}translate(t,e){return this.premultiply(ya.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ya=new ae;function Kh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Po(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function mf(){let n=Po("canvas");return n.style.display="block",n}var Zc={};function jh(n){n in Zc||(Zc[n]=!0,console.warn(n))}var $c=new ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Jc=new ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),jr={[Zi]:{transfer:To,primaries:Co,toReference:n=>n,fromReference:n=>n},[Ke]:{transfer:De,primaries:Co,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[jo]:{transfer:To,primaries:Ro,toReference:n=>n.applyMatrix3(Jc),fromReference:n=>n.applyMatrix3($c)},[Ll]:{transfer:De,primaries:Ro,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Jc),fromReference:n=>n.applyMatrix3($c).convertLinearToSRGB()}},gf=new Set([Zi,jo]),Se={enabled:!0,_workingColorSpace:Zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!gf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=jr[t].toReference,s=jr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return jr[n].primaries},getTransfer:function(n){return n===Oi?To:jr[n].transfer}};function tr(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function va(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,Io=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=Po("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Po("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=tr(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(tr(e[i]/255)*255):e[i]=tr(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},xf=0,Do=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:xf++}),this.uuid=Wi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ma(s[a].image)):r.push(Ma(s[a]))}else r=Ma(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ma(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Io.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var _f=0,Bn=class n extends Yi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ti,s=ti,r=Sn,a=us,o=ei,c=Gi,h=n.DEFAULT_ANISOTROPY,u=Oi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:_f++}),this.uuid=Wi(),this.name="",this.source=new Do(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=c,this.offset=new Jt(0,0),this.repeat=new Jt(1,1),this.center=new Jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Hh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case $a:t.x=t.x-Math.floor(t.x);break;case ti:t.x=t.x<0?0:1;break;case Ja:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case $a:t.y=t.y-Math.floor(t.y);break;case ti:t.y=t.y<0?0:1;break;case Ja:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Bn.DEFAULT_IMAGE=null;Bn.DEFAULT_MAPPING=Hh;Bn.DEFAULT_ANISOTROPY=1;var sn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,c=t.elements,h=c[0],u=c[4],d=c[8],f=c[1],m=c[5],_=c[9],v=c[2],g=c[6],p=c[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(_-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(_+g)<.1&&Math.abs(h+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(h+1)/2,P=(m+1)/2,R=(p+1)/2,F=(u+f)/4,D=(d+v)/4,O=(_+g)/4;return b>P&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=F/i,r=D/i):P>R?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=F/s,r=O/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=D/r,s=O/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-_)*(g-_)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(g-_)/C,this.y=(d-v)/C,this.z=(f-u)/C,this.w=Math.acos((h+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends Yi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Sn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Bn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Do(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ci=class extends el{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Lo=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var nl=class extends Bn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=qe,this.minFilter=qe,this.wrapR=ti,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var di=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let c=i[s+0],h=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],_=r[a+2],v=r[a+3];if(o===0){t[e+0]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=_,t[e+3]=v;return}if(d!==v||c!==f||h!==m||u!==_){let g=1-o,p=c*f+h*m+u*_+d*v,C=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),F=Math.atan2(R,p*C);g=Math.sin(g*F)/R,o=Math.sin(o*F)/R}let P=o*C;if(c=c*g+f*P,h=h*g+m*P,u=u*g+_*P,d=d*g+v*P,g===1-o){let R=1/Math.sqrt(c*c+h*h+u*u+d*d);c*=R,h*=R,u*=R,d*=R}}t[e]=c,t[e+1]=h,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],_=r[a+3];return t[e]=o*_+u*d+c*m-h*f,t[e+1]=c*_+u*f+h*d-o*m,t[e+2]=h*_+u*m+o*f-c*d,t[e+3]=u*_-o*d-c*f-h*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,c=Math.sin,h=o(i/2),u=o(s/2),d=o(r/2),f=c(i/2),m=c(s/2),_=c(r/2);switch(a){case"XYZ":this._x=f*u*d+h*m*_,this._y=h*m*d-f*u*_,this._z=h*u*_+f*m*d,this._w=h*u*d-f*m*_;break;case"YXZ":this._x=f*u*d+h*m*_,this._y=h*m*d-f*u*_,this._z=h*u*_-f*m*d,this._w=h*u*d+f*m*_;break;case"ZXY":this._x=f*u*d-h*m*_,this._y=h*m*d+f*u*_,this._z=h*u*_+f*m*d,this._w=h*u*d-f*m*_;break;case"ZYX":this._x=f*u*d-h*m*_,this._y=h*m*d+f*u*_,this._z=h*u*_-f*m*d,this._w=h*u*d+f*m*_;break;case"YZX":this._x=f*u*d+h*m*_,this._y=h*m*d+f*u*_,this._z=h*u*_-f*m*d,this._w=h*u*d-f*m*_;break;case"XZY":this._x=f*u*d-h*m*_,this._y=h*m*d-f*u*_,this._z=h*u*_+f*m*d,this._w=h*u*d+f*m*_;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],c=e[9],h=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-c)*m,this._y=(r-h)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-c)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+h)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-h)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(c+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+h)/m,this._y=(c+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(wn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,c=e._y,h=e._z,u=e._w;return this._x=i*u+a*o+s*h-r*c,this._y=s*u+a*c+r*o-i*h,this._z=r*u+a*h+i*c-s*o,this._w=a*u-i*o-s*c-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let c=1-o*o;if(c<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let h=Math.sqrt(c),u=Math.atan2(h,o),d=Math.sin((1-e)*u)/h,f=Math.sin(e*u)/h;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},k=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Kc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Kc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,c=t.w,h=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+c*h+a*d-o*u,this.y=i+c*u+o*h-r*d,this.z=s+c*d+r*u-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,c=e.z;return this.x=s*c-r*o,this.y=r*a-i*c,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return ba.copy(this).projectOnVector(t),this.sub(ba)}reflect(t){return this.sub(ba.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(wn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},ba=new k,Kc=new di,ms=class{constructor(t=new k(1/0,1/0,1/0),e=new k(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Jn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Jn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Jn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Jn):Jn.fromBufferAttribute(r,a),Jn.applyMatrix4(t.matrixWorld),this.expandByPoint(Jn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Qr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Qr.copy(i.boundingBox)),Qr.applyMatrix4(t.matrixWorld),this.union(Qr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Jn),Jn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(wr),to.subVectors(this.max,wr),Ds.subVectors(t.a,wr),Ls.subVectors(t.b,wr),zs.subVectors(t.c,wr),Di.subVectors(Ls,Ds),Li.subVectors(zs,Ls),ns.subVectors(Ds,zs);let e=[0,-Di.z,Di.y,0,-Li.z,Li.y,0,-ns.z,ns.y,Di.z,0,-Di.x,Li.z,0,-Li.x,ns.z,0,-ns.x,-Di.y,Di.x,0,-Li.y,Li.x,0,-ns.y,ns.x,0];return!Ea(e,Ds,Ls,zs,to)||(e=[1,0,0,0,1,0,0,0,1],!Ea(e,Ds,Ls,zs,to))?!1:(eo.crossVectors(Di,Li),e=[eo.x,eo.y,eo.z],Ea(e,Ds,Ls,zs,to))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Jn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Jn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(yi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),yi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),yi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),yi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),yi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),yi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),yi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),yi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(yi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},yi=[new k,new k,new k,new k,new k,new k,new k,new k],Jn=new k,Qr=new ms,Ds=new k,Ls=new k,zs=new k,Di=new k,Li=new k,ns=new k,wr=new k,to=new k,eo=new k,is=new k;function Ea(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){is.fromArray(n,r);let o=s.x*Math.abs(is.x)+s.y*Math.abs(is.y)+s.z*Math.abs(is.z),c=t.dot(is),h=e.dot(is),u=i.dot(is);if(Math.max(-Math.max(c,h,u),Math.min(c,h,u))>o)return!1}return!0}var yf=new ms,Ar=new k,Sa=new k,Lr=class{constructor(t=new k,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):yf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ar.subVectors(t,this.center);let e=Ar.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Ar,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Sa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ar.copy(t.center).add(Sa)),this.expandByPoint(Ar.copy(t.center).sub(Sa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},vi=new k,wa=new k,no=new k,zi=new k,Aa=new k,io=new k,Ta=new k,zo=class{constructor(t=new k,e=new k(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,vi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=vi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(vi.copy(this.origin).addScaledVector(this.direction,e),vi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){wa.copy(t).add(e).multiplyScalar(.5),no.copy(e).sub(t).normalize(),zi.copy(this.origin).sub(wa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(no),o=zi.dot(this.direction),c=-zi.dot(no),h=zi.lengthSq(),u=Math.abs(1-a*a),d,f,m,_;if(u>0)if(d=a*c-o,f=a*o-c,_=r*u,d>=0)if(f>=-_)if(f<=_){let v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*c)+h}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+h;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+h;else f<=-_?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h):f<=_?(d=0,f=Math.min(Math.max(-r,-c),r),m=f*(f+2*c)+h):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-c),r),m=-d*d+f*(f+2*c)+h);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*c)+h;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(wa).addScaledVector(no,f),m}intersectSphere(t,e){vi.subVectors(t.center,this.origin);let i=vi.dot(this.direction),s=vi.dot(vi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,c=i+a;return c<0?null:o<0?this.at(c,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,c,h=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return h>=0?(i=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(i=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,c=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,c=(t.min.z-f.z)*d),i>c||o>s)||((o>i||i!==i)&&(i=o),(c<s||s!==s)&&(s=c),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,vi)!==null}intersectTriangle(t,e,i,s,r){Aa.subVectors(e,t),io.subVectors(i,t),Ta.crossVectors(Aa,io);let a=this.direction.dot(Ta),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;zi.subVectors(this.origin,t);let c=o*this.direction.dot(io.crossVectors(zi,io));if(c<0)return null;let h=o*this.direction.dot(Aa.cross(zi));if(h<0||c+h>a)return null;let u=-o*zi.dot(Ta);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ve=class n{constructor(t,e,i,s,r,a,o,c,h,u,d,f,m,_,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,c,h,u,d,f,m,_,v,g)}set(t,e,i,s,r,a,o,c,h,u,d,f,m,_,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=c,p[2]=h,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=_,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Ns.setFromMatrixColumn(t,0).length(),r=1/Ns.setFromMatrixColumn(t,1).length(),a=1/Ns.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),c=Math.cos(s),h=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,_=o*u,v=o*d;e[0]=c*u,e[4]=-c*d,e[8]=h,e[1]=m+_*h,e[5]=f-v*h,e[9]=-o*c,e[2]=v-f*h,e[6]=_+m*h,e[10]=a*c}else if(t.order==="YXZ"){let f=c*u,m=c*d,_=h*u,v=h*d;e[0]=f+v*o,e[4]=_*o-m,e[8]=a*h,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-_,e[6]=v+f*o,e[10]=a*c}else if(t.order==="ZXY"){let f=c*u,m=c*d,_=h*u,v=h*d;e[0]=f-v*o,e[4]=-a*d,e[8]=_+m*o,e[1]=m+_*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*h,e[6]=o,e[10]=a*c}else if(t.order==="ZYX"){let f=a*u,m=a*d,_=o*u,v=o*d;e[0]=c*u,e[4]=_*h-m,e[8]=f*h+v,e[1]=c*d,e[5]=v*h+f,e[9]=m*h-_,e[2]=-h,e[6]=o*c,e[10]=a*c}else if(t.order==="YZX"){let f=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*u,e[4]=v-f*d,e[8]=_*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-h*u,e[6]=m*d+_,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*c,m=a*h,_=o*c,v=o*h;e[0]=c*u,e[4]=-d,e[8]=h*u,e[1]=f*d+v,e[5]=a*u,e[9]=m*d-_,e[2]=_*d-m,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(vf,t,Mf)}lookAt(t,e,i){let s=this.elements;return zn.subVectors(t,e),zn.lengthSq()===0&&(zn.z=1),zn.normalize(),Ni.crossVectors(i,zn),Ni.lengthSq()===0&&(Math.abs(i.z)===1?zn.x+=1e-4:zn.z+=1e-4,zn.normalize(),Ni.crossVectors(i,zn)),Ni.normalize(),so.crossVectors(zn,Ni),s[0]=Ni.x,s[4]=so.x,s[8]=zn.x,s[1]=Ni.y,s[5]=so.y,s[9]=zn.y,s[2]=Ni.z,s[6]=so.z,s[10]=zn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],c=i[8],h=i[12],u=i[1],d=i[5],f=i[9],m=i[13],_=i[2],v=i[6],g=i[10],p=i[14],C=i[3],b=i[7],P=i[11],R=i[15],F=s[0],D=s[4],O=s[8],tt=s[12],w=s[1],I=s[5],et=s[9],it=s[13],N=s[2],Y=s[6],j=s[10],U=s[14],G=s[3],Z=s[7],st=s[11],lt=s[15];return r[0]=a*F+o*w+c*N+h*G,r[4]=a*D+o*I+c*Y+h*Z,r[8]=a*O+o*et+c*j+h*st,r[12]=a*tt+o*it+c*U+h*lt,r[1]=u*F+d*w+f*N+m*G,r[5]=u*D+d*I+f*Y+m*Z,r[9]=u*O+d*et+f*j+m*st,r[13]=u*tt+d*it+f*U+m*lt,r[2]=_*F+v*w+g*N+p*G,r[6]=_*D+v*I+g*Y+p*Z,r[10]=_*O+v*et+g*j+p*st,r[14]=_*tt+v*it+g*U+p*lt,r[3]=C*F+b*w+P*N+R*G,r[7]=C*D+b*I+P*Y+R*Z,r[11]=C*O+b*et+P*j+R*st,r[15]=C*tt+b*it+P*U+R*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],c=t[9],h=t[13],u=t[2],d=t[6],f=t[10],m=t[14],_=t[3],v=t[7],g=t[11],p=t[15];return _*(+r*c*d-s*h*d-r*o*f+i*h*f+s*o*m-i*c*m)+v*(+e*c*m-e*h*f+r*a*f-s*a*m+s*h*u-r*c*u)+g*(+e*h*d-e*o*m-r*a*d+i*a*m+r*o*u-i*h*u)+p*(-s*o*u-e*c*d+e*o*f+s*a*d-i*a*f+i*c*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],c=t[6],h=t[7],u=t[8],d=t[9],f=t[10],m=t[11],_=t[12],v=t[13],g=t[14],p=t[15],C=d*g*h-v*f*h+v*c*m-o*g*m-d*c*p+o*f*p,b=_*f*h-u*g*h-_*c*m+a*g*m+u*c*p-a*f*p,P=u*v*h-_*d*h+_*o*m-a*v*m-u*o*p+a*d*p,R=_*d*c-u*v*c-_*o*f+a*v*f+u*o*g-a*d*g,F=e*C+i*b+s*P+r*R;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let D=1/F;return t[0]=C*D,t[1]=(v*f*r-d*g*r-v*s*m+i*g*m+d*s*p-i*f*p)*D,t[2]=(o*g*r-v*c*r+v*s*h-i*g*h-o*s*p+i*c*p)*D,t[3]=(d*c*r-o*f*r-d*s*h+i*f*h+o*s*m-i*c*m)*D,t[4]=b*D,t[5]=(u*g*r-_*f*r+_*s*m-e*g*m-u*s*p+e*f*p)*D,t[6]=(_*c*r-a*g*r-_*s*h+e*g*h+a*s*p-e*c*p)*D,t[7]=(a*f*r-u*c*r+u*s*h-e*f*h-a*s*m+e*c*m)*D,t[8]=P*D,t[9]=(_*d*r-u*v*r-_*i*m+e*v*m+u*i*p-e*d*p)*D,t[10]=(a*v*r-_*o*r+_*i*h-e*v*h-a*i*p+e*o*p)*D,t[11]=(u*o*r-a*d*r-u*i*h+e*d*h+a*i*m-e*o*m)*D,t[12]=R*D,t[13]=(u*v*s-_*d*s+_*i*f-e*v*f-u*i*g+e*d*g)*D,t[14]=(_*o*s-a*v*s-_*i*c+e*v*c+a*i*g-e*o*g)*D,t[15]=(a*d*s-u*o*s+u*i*c-e*d*c-a*i*f+e*o*f)*D,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,c=t.z,h=r*a,u=r*o;return this.set(h*a+i,h*o-s*c,h*c+s*o,0,h*o+s*c,u*o+i,u*c-s*a,0,h*c-s*o,u*c+s*a,r*c*c+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,c=e._w,h=r+r,u=a+a,d=o+o,f=r*h,m=r*u,_=r*d,v=a*u,g=a*d,p=o*d,C=c*h,b=c*u,P=c*d,R=i.x,F=i.y,D=i.z;return s[0]=(1-(v+p))*R,s[1]=(m+P)*R,s[2]=(_-b)*R,s[3]=0,s[4]=(m-P)*F,s[5]=(1-(f+p))*F,s[6]=(g+C)*F,s[7]=0,s[8]=(_+b)*D,s[9]=(g-C)*D,s[10]=(1-(f+v))*D,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Ns.set(s[0],s[1],s[2]).length(),a=Ns.set(s[4],s[5],s[6]).length(),o=Ns.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Kn.copy(this);let h=1/r,u=1/a,d=1/o;return Kn.elements[0]*=h,Kn.elements[1]*=h,Kn.elements[2]*=h,Kn.elements[4]*=u,Kn.elements[5]*=u,Kn.elements[6]*=u,Kn.elements[8]*=d,Kn.elements[9]*=d,Kn.elements[10]*=d,e.setFromRotationMatrix(Kn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ti){let c=this.elements,h=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,_;if(o===Ti)m=-(a+r)/(a-r),_=-2*a*r/(a-r);else if(o===Fo)m=-a/(a-r),_=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return c[0]=h,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=m,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ti){let c=this.elements,h=1/(e-t),u=1/(i-s),d=1/(a-r),f=(e+t)*h,m=(i+s)*u,_,v;if(o===Ti)_=(a+r)*d,v=-2*d;else if(o===Fo)_=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return c[0]=2*h,c[4]=0,c[8]=0,c[12]=-f,c[1]=0,c[5]=2*u,c[9]=0,c[13]=-m,c[2]=0,c[6]=0,c[10]=v,c[14]=-_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Ns=new k,Kn=new Ve,vf=new k(0,0,0),Mf=new k(1,1,1),Ni=new k,so=new k,zn=new k,jc=new Ve,Qc=new di,fi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],c=s[1],h=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(wn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-wn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(c,h)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(wn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(c,r));break;case"ZYX":this._y=Math.asin(-wn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(c,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(wn(c,-1,1)),Math.abs(c)<.9999999?(this._x=Math.atan2(-u,h),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-wn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return jc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(jc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Qc.setFromEuler(this),this.setFromQuaternion(Qc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};fi.DEFAULT_ORDER="XYZ";var zr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},bf=0,th=new k,Us=new di,Mi=new Ve,ro=new k,Tr=new k,Ef=new k,Sf=new di,eh=new k(1,0,0),nh=new k(0,1,0),ih=new k(0,0,1),wf={type:"added"},Af={type:"removed"},Ca={type:"childadded",child:null},Ra={type:"childremoved",child:null},fn=class n extends Yi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:bf++}),this.uuid=Wi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new k,e=new fi,i=new di,s=new k(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ve},normalMatrix:{value:new ae}}),this.matrix=new Ve,this.matrixWorld=new Ve,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.multiply(Us),this}rotateOnWorldAxis(t,e){return Us.setFromAxisAngle(t,e),this.quaternion.premultiply(Us),this}rotateX(t){return this.rotateOnAxis(eh,t)}rotateY(t){return this.rotateOnAxis(nh,t)}rotateZ(t){return this.rotateOnAxis(ih,t)}translateOnAxis(t,e){return th.copy(t).applyQuaternion(this.quaternion),this.position.add(th.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(eh,t)}translateY(t){return this.translateOnAxis(nh,t)}translateZ(t){return this.translateOnAxis(ih,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ro.copy(t):ro.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Tr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Mi.lookAt(Tr,ro,this.up):Mi.lookAt(ro,Tr,this.up),this.quaternion.setFromRotationMatrix(Mi),s&&(Mi.extractRotation(s.matrixWorld),Us.setFromRotationMatrix(Mi),this.quaternion.premultiply(Us.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(wf),Ca.child=t,this.dispatchEvent(Ca),Ca.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Af),Ra.child=t,this.dispatchEvent(Ra),Ra.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(Mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,t,Ef),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Tr,Sf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,c){return o[c.uuid]===void 0&&(o[c.uuid]=c.toJSON(t)),c.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let c=o.shapes;if(Array.isArray(c))for(let h=0,u=c.length;h<u;h++){let d=c[h];r(t.shapes,d)}else r(t.shapes,c)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let c=0,h=this.material.length;c<h;c++)o.push(r(t.materials,this.material[c]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let c=this.animations[o];s.animations.push(r(t.animations,c))}}if(e){let o=a(t.geometries),c=a(t.materials),h=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),_=a(t.nodes);o.length>0&&(i.geometries=o),c.length>0&&(i.materials=c),h.length>0&&(i.textures=h),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),_.length>0&&(i.nodes=_)}return i.object=s,i;function a(o){let c=[];for(let h in o){let u=o[h];delete u.metadata,c.push(u)}return c}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};fn.DEFAULT_UP=new k(0,1,0);fn.DEFAULT_MATRIX_AUTO_UPDATE=!0;fn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new k,bi=new k,Fa=new k,Ei=new k,Bs=new k,Os=new k,sh=new k,Pa=new k,Ia=new k,Da=new k,ds=class n{constructor(t=new k,e=new k,i=new k){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),jn.subVectors(t,e),s.cross(jn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){jn.subVectors(s,e),bi.subVectors(i,e),Fa.subVectors(t,e);let a=jn.dot(jn),o=jn.dot(bi),c=jn.dot(Fa),h=bi.dot(bi),u=bi.dot(Fa),d=a*h-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(h*c-o*u)*f,_=(a*u-o*c)*f;return r.set(1-m-_,_,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ei)===null?!1:Ei.x>=0&&Ei.y>=0&&Ei.x+Ei.y<=1}static getInterpolation(t,e,i,s,r,a,o,c){return this.getBarycoord(t,e,i,s,Ei)===null?(c.x=0,c.y=0,"z"in c&&(c.z=0),"w"in c&&(c.w=0),null):(c.setScalar(0),c.addScaledVector(r,Ei.x),c.addScaledVector(a,Ei.y),c.addScaledVector(o,Ei.z),c)}static isFrontFacing(t,e,i,s){return jn.subVectors(i,e),bi.subVectors(t,e),jn.cross(bi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return jn.subVectors(this.c,this.b),bi.subVectors(this.a,this.b),jn.cross(bi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Bs.subVectors(s,i),Os.subVectors(r,i),Pa.subVectors(t,i);let c=Bs.dot(Pa),h=Os.dot(Pa);if(c<=0&&h<=0)return e.copy(i);Ia.subVectors(t,s);let u=Bs.dot(Ia),d=Os.dot(Ia);if(u>=0&&d<=u)return e.copy(s);let f=c*d-u*h;if(f<=0&&c>=0&&u<=0)return a=c/(c-u),e.copy(i).addScaledVector(Bs,a);Da.subVectors(t,r);let m=Bs.dot(Da),_=Os.dot(Da);if(_>=0&&m<=_)return e.copy(r);let v=m*h-c*_;if(v<=0&&h>=0&&_<=0)return o=h/(h-_),e.copy(i).addScaledVector(Os,o);let g=u*_-m*d;if(g<=0&&d-u>=0&&m-_>=0)return sh.subVectors(r,s),o=(d-u)/(d-u+(m-_)),e.copy(s).addScaledVector(sh,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Bs,a).addScaledVector(Os,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Qh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ui={h:0,s:0,l:0},oo={h:0,s:0,l:0};function La(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=pf(t,1),e=wn(e,0,1),i=wn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=La(a,r,t+1/3),this.g=La(a,r,t),this.b=La(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=Qh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=tr(t.r),this.g=tr(t.g),this.b=tr(t.b),this}copyLinearToSRGB(t){return this.r=va(t.r),this.g=va(t.g),this.b=va(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Se.fromWorkingColorSpace(dn.copy(this),t),Math.round(wn(dn.r*255,0,255))*65536+Math.round(wn(dn.g*255,0,255))*256+Math.round(wn(dn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(dn.copy(this),e);let i=dn.r,s=dn.g,r=dn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),c,h,u=(o+a)/2;if(o===a)c=0,h=0;else{let d=a-o;switch(h=u<=.5?d/(a+o):d/(2-a-o),a){case i:c=(s-r)/d+(s<r?6:0);break;case s:c=(r-i)/d+2;break;case r:c=(i-s)/d+4;break}c/=6}return t.h=c,t.s=h,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(dn.copy(this),e),t.r=dn.r,t.g=dn.g,t.b=dn.b,t}getStyle(t=Ke){Se.fromWorkingColorSpace(dn.copy(this),t);let e=dn.r,i=dn.g,s=dn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ui),this.setHSL(Ui.h+t,Ui.s+e,Ui.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ui),t.getHSL(oo);let i=_a(Ui.h,oo.h,e),s=_a(Ui.s,oo.s,e),r=_a(Ui.l,oo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},dn=new Xt;Xt.NAMES=Qh;var Tf=0,qi=class extends Yi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Tf++}),this.uuid=Wi(),this.name="",this.type="Material",this.blending=Qs,this.side=Xi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xa,this.blendDst=Ya,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=So,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Xc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ps,this.stencilZFail=Ps,this.stencilZPass=Ps,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(i.blending=this.blending),this.side!==Xi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Xa&&(i.blendSrc=this.blendSrc),this.blendDst!==Ya&&(i.blendDst=this.blendDst),this.blendEquation!==cs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==So&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Xc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ps&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ps&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ps&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let c=r[o];delete c.metadata,a.push(c)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends qi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ye=new k,ao=new Jt,an=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Ka,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ai,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return jh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)ao.fromBufferAttribute(this,e),ao.applyMatrix3(t),this.setXY(e,ao.x,ao.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix3(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyMatrix4(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.applyNormalMatrix(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Ye.fromBufferAttribute(this,e),Ye.transformDirection(t),this.setXYZ(e,Ye.x,Ye.y,Ye.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ui(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ui(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ui(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ui(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ka&&(t.usage=this.usage),t}};var No=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Uo=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Un=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},Cf=0,Yn=new Ve,za=new fn,ks=new k,Nn=new ms,Cr=new ms,nn=new k,ni=class n extends Yi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Cf++}),this.uuid=Wi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?Uo:No)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return za.lookAt(t),za.updateMatrix(),this.applyMatrix4(za.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(ks).negate(),this.translate(ks.x,ks.y,ks.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Un(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ms);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new k(-1/0,-1/0,-1/0),new k(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Nn.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Nn.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Nn.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Nn.min),this.boundingBox.expandByPoint(Nn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Lr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new k,1/0);return}if(t){let i=this.boundingSphere.center;if(Nn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Cr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Nn.min,Cr.min),Nn.expandByPoint(nn),nn.addVectors(Nn.max,Cr.max),Nn.expandByPoint(nn)):(Nn.expandByPoint(Cr.min),Nn.expandByPoint(Cr.max))}Nn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],c=this.morphTargetsRelative;for(let h=0,u=o.count;h<u;h++)nn.fromBufferAttribute(o,h),c&&(ks.fromBufferAttribute(t,h),nn.add(ks)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],c=[];for(let O=0;O<i.count;O++)o[O]=new k,c[O]=new k;let h=new k,u=new k,d=new k,f=new Jt,m=new Jt,_=new Jt,v=new k,g=new k;function p(O,tt,w){h.fromBufferAttribute(i,O),u.fromBufferAttribute(i,tt),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,O),m.fromBufferAttribute(r,tt),_.fromBufferAttribute(r,w),u.sub(h),d.sub(h),m.sub(f),_.sub(f);let I=1/(m.x*_.y-_.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(_.y).addScaledVector(d,-m.y).multiplyScalar(I),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-_.x).multiplyScalar(I),o[O].add(v),o[tt].add(v),o[w].add(v),c[O].add(g),c[tt].add(g),c[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let O=0,tt=C.length;O<tt;++O){let w=C[O],I=w.start,et=w.count;for(let it=I,N=I+et;it<N;it+=3)p(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let b=new k,P=new k,R=new k,F=new k;function D(O){R.fromBufferAttribute(s,O),F.copy(R);let tt=o[O];b.copy(tt),b.sub(R.multiplyScalar(R.dot(tt))).normalize(),P.crossVectors(F,tt);let I=P.dot(c[O])<0?-1:1;a.setXYZW(O,b.x,b.y,b.z,I)}for(let O=0,tt=C.length;O<tt;++O){let w=C[O],I=w.start,et=w.count;for(let it=I,N=I+et;it<N;it+=3)D(t.getX(it+0)),D(t.getX(it+1)),D(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new k,r=new k,a=new k,o=new k,c=new k,h=new k,u=new k,d=new k;if(t)for(let f=0,m=t.count;f<m;f+=3){let _=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,_),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,_),c.fromBufferAttribute(i,v),h.fromBufferAttribute(i,g),o.add(u),c.add(u),h.add(u),i.setXYZ(_,o.x,o.y,o.z),i.setXYZ(v,c.x,c.y,c.z),i.setXYZ(g,h.x,h.y,h.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,c){let h=o.array,u=o.itemSize,d=o.normalized,f=new h.constructor(c.length*u),m=0,_=0;for(let v=0,g=c.length;v<g;v++){o.isInterleavedBufferAttribute?m=c[v]*o.data.stride+o.offset:m=c[v]*u;for(let p=0;p<u;p++)f[_++]=h[m++]}return new an(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let c=s[o],h=t(c,i);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let c=[],h=r[o];for(let u=0,d=h.length;u<d;u++){let f=h[u],m=t(f,i);c.push(m)}e.morphAttributes[o]=c}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,c=a.length;o<c;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let c=this.parameters;for(let h in c)c[h]!==void 0&&(t[h]=c[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let c in i){let h=i[c];t.data.attributes[c]=h.toJSON(t.data)}let s={},r=!1;for(let c in this.morphAttributes){let h=this.morphAttributes[c],u=[];for(let d=0,f=h.length;d<f;d++){let m=h[d];u.push(m.toJSON(t.data))}u.length>0&&(s[c]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let h in s){let u=s[h];this.setAttribute(h,u.clone(e))}let r=t.morphAttributes;for(let h in r){let u=[],d=r[h];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[h]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,u=a.length;h<u;h++){let d=a[h];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let c=t.boundingSphere;return c!==null&&(this.boundingSphere=c.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},rh=new Ve,ss=new zo,lo=new Lr,oh=new k,Hs=new k,Vs=new k,Gs=new k,Na=new k,co=new k,ho=new Jt,uo=new Jt,fo=new Jt,ah=new k,lh=new k,ch=new k,po=new k,mo=new k,Oe=class extends fn{constructor(t=new ni,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){co.set(0,0,0);for(let c=0,h=r.length;c<h;c++){let u=o[c],d=r[c];u!==0&&(Na.fromBufferAttribute(d,t),a?co.addScaledVector(Na,u):co.addScaledVector(Na.sub(e),u))}e.add(co)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),lo.copy(i.boundingSphere),lo.applyMatrix4(r),ss.copy(t.ray).recast(t.near),!(lo.containsPoint(ss.origin)===!1&&(ss.intersectSphere(lo,oh)===null||ss.origin.distanceToSquared(oh)>(t.far-t.near)**2))&&(rh.copy(r).invert(),ss.copy(t.ray).applyMatrix4(rh),!(i.boundingBox!==null&&ss.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ss)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,c=r.attributes.position,h=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=o.getX(P),D=o.getX(P+1),O=o.getX(P+2);s=go(this,p,t,i,h,u,d,F,D,O),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){let C=o.getX(g),b=o.getX(g+1),P=o.getX(g+2);s=go(this,a,t,i,h,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(c!==void 0)if(Array.isArray(a))for(let _=0,v=f.length;_<v;_++){let g=f[_],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(c.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=P,D=P+1,O=P+2;s=go(this,p,t,i,h,u,d,F,D,O),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let _=Math.max(0,m.start),v=Math.min(c.count,m.start+m.count);for(let g=_,p=v;g<p;g+=3){let C=g,b=g+1,P=g+2;s=go(this,a,t,i,h,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Rf(n,t,e,i,s,r,a,o){let c;if(t.side===An?c=i.intersectTriangle(a,r,s,!0,o):c=i.intersectTriangle(s,r,a,t.side===Xi,o),c===null)return null;mo.copy(o),mo.applyMatrix4(n.matrixWorld);let h=e.ray.origin.distanceTo(mo);return h<e.near||h>e.far?null:{distance:h,point:mo.clone(),object:n}}function go(n,t,e,i,s,r,a,o,c,h){n.getVertexPosition(o,Hs),n.getVertexPosition(c,Vs),n.getVertexPosition(h,Gs);let u=Rf(n,t,e,i,Hs,Vs,Gs,po);if(u){s&&(ho.fromBufferAttribute(s,o),uo.fromBufferAttribute(s,c),fo.fromBufferAttribute(s,h),u.uv=ds.getInterpolation(po,Hs,Vs,Gs,ho,uo,fo,new Jt)),r&&(ho.fromBufferAttribute(r,o),uo.fromBufferAttribute(r,c),fo.fromBufferAttribute(r,h),u.uv1=ds.getInterpolation(po,Hs,Vs,Gs,ho,uo,fo,new Jt)),a&&(ah.fromBufferAttribute(a,o),lh.fromBufferAttribute(a,c),ch.fromBufferAttribute(a,h),u.normal=ds.getInterpolation(po,Hs,Vs,Gs,ah,lh,ch,new k),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:c,c:h,normal:new k,materialIndex:0};ds.getNormal(Hs,Vs,Gs,d.normal),u.face=d}return u}var Tn=class n extends ni{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let c=[],h=[],u=[],d=[],f=0,m=0;_("z","y","x",-1,-1,i,e,t,a,r,0),_("z","y","x",1,-1,i,e,-t,a,r,1),_("x","z","y",1,1,t,i,e,s,a,2),_("x","z","y",1,-1,t,i,-e,s,a,3),_("x","y","z",1,-1,t,e,i,s,r,4),_("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(c),this.setAttribute("position",new Un(h,3)),this.setAttribute("normal",new Un(u,3)),this.setAttribute("uv",new Un(d,2));function _(v,g,p,C,b,P,R,F,D,O,tt){let w=P/D,I=R/O,et=P/2,it=R/2,N=F/2,Y=D+1,j=O+1,U=0,G=0,Z=new k;for(let st=0;st<j;st++){let lt=st*I-it;for(let _t=0;_t<Y;_t++){let Ut=_t*w-et;Z[v]=Ut*C,Z[g]=lt*b,Z[p]=N,h.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=F>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(_t/D),d.push(1-st/O),U+=1}}for(let st=0;st<O;st++)for(let lt=0;lt<D;lt++){let _t=f+lt+Y*st,Ut=f+lt+Y*(st+1),W=f+(lt+1)+Y*(st+1),at=f+(lt+1)+Y*st;c.push(_t,Ut,at),c.push(Ut,W,at),G+=6}o.addGroup(m,G,tt),m+=G,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Mn(n){let t={};for(let e=0;e<n.length;e++){let i=rr(n[e]);for(let s in i)t[s]=i[s]}return t}function Ff(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function tu(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var Pf={clone:rr,merge:Mn},If=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,pi=class extends qi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=If,this.fragmentShader=Df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rr(t.uniforms),this.uniformsGroups=Ff(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Bo=class extends fn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ve,this.projectionMatrix=new Ve,this.projectionMatrixInverse=new Ve,this.coordinateSystem=Ti}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Bi=new k,hh=new Jt,uh=new Jt,bn=class extends Bo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(xa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qa*2*Math.atan(Math.tan(xa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Bi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z),Bi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Bi.x,Bi.y).multiplyScalar(-t/Bi.z)}getViewSize(t,e){return this.getViewBounds(t,hh,uh),e.subVectors(uh,hh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(xa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let c=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/c,e-=a.offsetY*i/h,s*=a.width/c,i*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ws=-90,Xs=1,il=class extends fn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new bn(Ws,Xs,t,e);s.layers=this.layers,this.add(s);let r=new bn(Ws,Xs,t,e);r.layers=this.layers,this.add(r);let a=new bn(Ws,Xs,t,e);a.layers=this.layers,this.add(a);let o=new bn(Ws,Xs,t,e);o.layers=this.layers,this.add(o);let c=new bn(Ws,Xs,t,e);c.layers=this.layers,this.add(c);let h=new bn(Ws,Xs,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,c]=e;for(let h of e)this.remove(h);if(t===Ti)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),c.up.set(0,1,0),c.lookAt(0,0,-1);else if(t===Fo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),c.up.set(0,-1,0),c.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,c,h,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),_=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,c),t.setRenderTarget(i,4,s),t.render(e,h),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=_,i.texture.needsPMREMUpdate=!0}},Oo=class extends Bn{constructor(t,e,i,s,r,a,o,c,h,u){t=t!==void 0?t:[],e=e!==void 0?e:nr,super(t,e,i,s,r,a,o,c,h,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},sl=class extends Ci{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Oo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Sn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Tn(5,5,5),r=new pi({name:"CubemapFromEquirect",uniforms:rr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:An,blending:Hi});r.uniforms.tEquirect.value=e;let a=new Oe(s,r),o=e.minFilter;return e.minFilter===us&&(e.minFilter=Sn),new il(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ua=new k,Lf=new k,zf=new ae,Qn=class{constructor(t=new k(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ua.subVectors(i,e).cross(Lf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ua),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||zf.getNormalMatrix(t),s=this.coplanarPoint(Ua).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},rs=new Lr,xo=new k,Nr=class{constructor(t=new Qn,e=new Qn,i=new Qn,s=new Qn,r=new Qn,a=new Qn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ti){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],c=s[3],h=s[4],u=s[5],d=s[6],f=s[7],m=s[8],_=s[9],v=s[10],g=s[11],p=s[12],C=s[13],b=s[14],P=s[15];if(i[0].setComponents(c-r,f-h,g-m,P-p).normalize(),i[1].setComponents(c+r,f+h,g+m,P+p).normalize(),i[2].setComponents(c+a,f+u,g+_,P+C).normalize(),i[3].setComponents(c-a,f-u,g-_,P-C).normalize(),i[4].setComponents(c-o,f-d,g-v,P-b).normalize(),e===Ti)i[5].setComponents(c+o,f+d,g+v,P+b).normalize();else if(e===Fo)i[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),rs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),rs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(rs)}intersectsSprite(t){return rs.center.set(0,0,0),rs.radius=.7071067811865476,rs.applyMatrix4(t.matrixWorld),this.intersectsSphere(rs)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(xo.x=s.normal.x>0?t.max.x:t.min.x,xo.y=s.normal.y>0?t.max.y:t.min.y,xo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(xo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function eu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Nf(n,t){let e=t.isWebGL2,i=new WeakMap;function s(h,u){let d=h.array,f=h.usage,m=d.byteLength,_=n.createBuffer();n.bindBuffer(u,_),n.bufferData(u,d,f),h.onUploadCallback();let v;if(d instanceof Float32Array)v=n.FLOAT;else if(d instanceof Uint16Array)if(h.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=n.SHORT;else if(d instanceof Uint32Array)v=n.UNSIGNED_INT;else if(d instanceof Int32Array)v=n.INT;else if(d instanceof Int8Array)v=n.BYTE;else if(d instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:_,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:h.version,size:m}}function r(h,u,d){let f=u.array,m=u._updateRange,_=u.updateRanges;if(n.bindBuffer(d,h),m.count===-1&&_.length===0&&n.bufferSubData(d,0,f),_.length!==0){for(let v=0,g=_.length;v<g;v++){let p=_[v];e?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(h){return h.isInterleavedBufferAttribute&&(h=h.data),i.get(h)}function o(h){h.isInterleavedBufferAttribute&&(h=h.data);let u=i.get(h);u&&(n.deleteBuffer(u.buffer),i.delete(h))}function c(h,u){if(h.isGLBufferAttribute){let f=i.get(h);(!f||f.version<h.version)&&i.set(h,{buffer:h.buffer,type:h.type,bytesPerElement:h.elementSize,version:h.version});return}h.isInterleavedBufferAttribute&&(h=h.data);let d=i.get(h);if(d===void 0)i.set(h,s(h,u));else if(d.version<h.version){if(d.size!==h.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,h,u),d.version=h.version}}return{get:a,remove:o,update:c}}var or=class n extends ni{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),c=Math.floor(s),h=o+1,u=c+1,d=t/o,f=e/c,m=[],_=[],v=[],g=[];for(let p=0;p<u;p++){let C=p*f-a;for(let b=0;b<h;b++){let P=b*d-r;_.push(P,-C,0),v.push(0,0,1),g.push(b/o),g.push(1-p/c)}}for(let p=0;p<c;p++)for(let C=0;C<o;C++){let b=C+h*p,P=C+h*(p+1),R=C+1+h*(p+1),F=C+1+h*p;m.push(b,P,F),m.push(P,R,F)}this.setIndex(m),this.setAttribute("position",new Un(_,3)),this.setAttribute("normal",new Un(v,3)),this.setAttribute("uv",new Un(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},Uf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Bf=`#ifdef USE_ALPHAHASH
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
#endif`,Of=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,kf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Hf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Vf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Gf=`#ifdef USE_AOMAP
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
#endif`,Wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xf=`#ifdef USE_BATCHING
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
#endif`,Yf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,qf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,$f=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Jf=`#ifdef USE_IRIDESCENCE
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
#endif`,Kf=`#ifdef USE_BUMPMAP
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
#endif`,jf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,tp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,ep=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,np=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ip=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,rp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,op=`#define PI 3.141592653589793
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
} // validated`,ap=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lp=`vec3 transformedNormal = objectNormal;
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
#endif`,cp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,hp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,up=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,fp="gl_FragColor = linearToOutputTexel( gl_FragColor );",pp=`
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
}`,mp=`#ifdef USE_ENVMAP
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
#endif`,gp=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xp=`#ifdef USE_ENVMAP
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
#endif`,_p=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yp=`#ifdef USE_ENVMAP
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
#endif`,vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Mp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,bp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Ep=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Sp=`#ifdef USE_GRADIENTMAP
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
}`,wp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Ap=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Tp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Rp=`uniform bool receiveShadow;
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
#endif`,Fp=`#ifdef USE_ENVMAP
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
#endif`,Pp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,zp=`PhysicalMaterial material;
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
#endif`,Np=`struct PhysicalMaterial {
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
}`,Up=`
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
#endif`,Bp=`#if defined( RE_IndirectDiffuse )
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
#endif`,Op=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,kp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Gp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Wp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Xp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Yp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qp=`#if defined( USE_POINTS_UV )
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
#endif`,Zp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,$p=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,jp=`#ifdef USE_MORPHNORMALS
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
#endif`,Qp=`#ifdef USE_MORPHTARGETS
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
#endif`,tm=`#ifdef USE_MORPHTARGETS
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
#endif`,em=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,nm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,im=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,om=`#ifdef USE_NORMALMAP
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
#endif`,am=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,lm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,cm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,hm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,um=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,fm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,pm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,mm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,gm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,xm=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,_m=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ym=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Mm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bm=`float getShadowMask() {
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
}`,Em=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sm=`#ifdef USE_SKINNING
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
#endif`,wm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Am=`#ifdef USE_SKINNING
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
#endif`,Tm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Cm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Rm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Fm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Pm=`#ifdef USE_TRANSMISSION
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
#endif`,Im=`#ifdef USE_TRANSMISSION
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
#endif`,Dm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Nm=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Um=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bm=`uniform sampler2D t2D;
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
}`,Om=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,km=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gm=`#include <common>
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
}`,Wm=`#if DEPTH_PACKING == 3200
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
}`,Xm=`#define DISTANCE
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
}`,Ym=`#define DISTANCE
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
}`,qm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Zm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,$m=`uniform float scale;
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
}`,Jm=`uniform vec3 diffuse;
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
}`,Km=`#include <common>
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
}`,jm=`uniform vec3 diffuse;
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
}`,Qm=`#define LAMBERT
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
}`,t0=`#define LAMBERT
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
}`,e0=`#define MATCAP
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
}`,n0=`#define MATCAP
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
}`,i0=`#define NORMAL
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
}`,s0=`#define NORMAL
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
}`,r0=`#define PHONG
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
}`,o0=`#define PHONG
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
}`,a0=`#define STANDARD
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
}`,l0=`#define STANDARD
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
}`,c0=`#define TOON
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
}`,h0=`#define TOON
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
}`,u0=`uniform float size;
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
}`,d0=`uniform vec3 diffuse;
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
}`,f0=`#include <common>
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
}`,p0=`uniform vec3 color;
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
}`,m0=`uniform float rotation;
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
}`,g0=`uniform vec3 diffuse;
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
}`,oe={alphahash_fragment:Uf,alphahash_pars_fragment:Bf,alphamap_fragment:Of,alphamap_pars_fragment:kf,alphatest_fragment:Hf,alphatest_pars_fragment:Vf,aomap_fragment:Gf,aomap_pars_fragment:Wf,batching_pars_vertex:Xf,batching_vertex:Yf,begin_vertex:qf,beginnormal_vertex:Zf,bsdfs:$f,iridescence_fragment:Jf,bumpmap_pars_fragment:Kf,clipping_planes_fragment:jf,clipping_planes_pars_fragment:Qf,clipping_planes_pars_vertex:tp,clipping_planes_vertex:ep,color_fragment:np,color_pars_fragment:ip,color_pars_vertex:sp,color_vertex:rp,common:op,cube_uv_reflection_fragment:ap,defaultnormal_vertex:lp,displacementmap_pars_vertex:cp,displacementmap_vertex:hp,emissivemap_fragment:up,emissivemap_pars_fragment:dp,colorspace_fragment:fp,colorspace_pars_fragment:pp,envmap_fragment:mp,envmap_common_pars_fragment:gp,envmap_pars_fragment:xp,envmap_pars_vertex:_p,envmap_physical_pars_fragment:Fp,envmap_vertex:yp,fog_vertex:vp,fog_pars_vertex:Mp,fog_fragment:bp,fog_pars_fragment:Ep,gradientmap_pars_fragment:Sp,lightmap_fragment:wp,lightmap_pars_fragment:Ap,lights_lambert_fragment:Tp,lights_lambert_pars_fragment:Cp,lights_pars_begin:Rp,lights_toon_fragment:Pp,lights_toon_pars_fragment:Ip,lights_phong_fragment:Dp,lights_phong_pars_fragment:Lp,lights_physical_fragment:zp,lights_physical_pars_fragment:Np,lights_fragment_begin:Up,lights_fragment_maps:Bp,lights_fragment_end:Op,logdepthbuf_fragment:kp,logdepthbuf_pars_fragment:Hp,logdepthbuf_pars_vertex:Vp,logdepthbuf_vertex:Gp,map_fragment:Wp,map_pars_fragment:Xp,map_particle_fragment:Yp,map_particle_pars_fragment:qp,metalnessmap_fragment:Zp,metalnessmap_pars_fragment:$p,morphinstance_vertex:Jp,morphcolor_vertex:Kp,morphnormal_vertex:jp,morphtarget_pars_vertex:Qp,morphtarget_vertex:tm,normal_fragment_begin:em,normal_fragment_maps:nm,normal_pars_fragment:im,normal_pars_vertex:sm,normal_vertex:rm,normalmap_pars_fragment:om,clearcoat_normal_fragment_begin:am,clearcoat_normal_fragment_maps:lm,clearcoat_pars_fragment:cm,iridescence_pars_fragment:hm,opaque_fragment:um,packing:dm,premultiplied_alpha_fragment:fm,project_vertex:pm,dithering_fragment:mm,dithering_pars_fragment:gm,roughnessmap_fragment:xm,roughnessmap_pars_fragment:_m,shadowmap_pars_fragment:ym,shadowmap_pars_vertex:vm,shadowmap_vertex:Mm,shadowmask_pars_fragment:bm,skinbase_vertex:Em,skinning_pars_vertex:Sm,skinning_vertex:wm,skinnormal_vertex:Am,specularmap_fragment:Tm,specularmap_pars_fragment:Cm,tonemapping_fragment:Rm,tonemapping_pars_fragment:Fm,transmission_fragment:Pm,transmission_pars_fragment:Im,uv_pars_fragment:Dm,uv_pars_vertex:Lm,uv_vertex:zm,worldpos_vertex:Nm,background_vert:Um,background_frag:Bm,backgroundCube_vert:Om,backgroundCube_frag:km,cube_vert:Hm,cube_frag:Vm,depth_vert:Gm,depth_frag:Wm,distanceRGBA_vert:Xm,distanceRGBA_frag:Ym,equirect_vert:qm,equirect_frag:Zm,linedashed_vert:$m,linedashed_frag:Jm,meshbasic_vert:Km,meshbasic_frag:jm,meshlambert_vert:Qm,meshlambert_frag:t0,meshmatcap_vert:e0,meshmatcap_frag:n0,meshnormal_vert:i0,meshnormal_frag:s0,meshphong_vert:r0,meshphong_frag:o0,meshphysical_vert:a0,meshphysical_frag:l0,meshtoon_vert:c0,meshtoon_frag:h0,points_vert:u0,points_frag:d0,shadow_vert:f0,shadow_frag:p0,sprite_vert:m0,sprite_frag:g0},pt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new Jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new Jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},hi={basic:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:Mn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:Mn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:Mn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:Mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:Mn([pt.points,pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:Mn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:Mn([pt.common,pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:Mn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:Mn([pt.sprite,pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:Mn([pt.common,pt.displacementmap,{referencePosition:{value:new k},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:Mn([pt.lights,pt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};hi.physical={uniforms:Mn([hi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new Jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new Jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new Jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var _o={r:0,b:0,g:0},os=new fi,x0=new Ve;function _0(n,t,e,i,s,r,a){let o=new Xt(0),c=r===!0?0:1,h,u,d=null,f=0,m=null;function _(g,p){let C=!1,b=p.isScene===!0?p.background:null;b&&b.isTexture&&(b=(p.backgroundBlurriness>0?e:t).get(b)),b===null?v(o,c):b&&b.isColor&&(v(b,1),C=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),b&&(b.isCubeTexture||b.mapping===Ko)?(u===void 0&&(u=new Oe(new Tn(1,1,1),new pi({name:"BackgroundCubeMaterial",uniforms:rr(hi.backgroundCube.uniforms),vertexShader:hi.backgroundCube.vertexShader,fragmentShader:hi.backgroundCube.fragmentShader,side:An,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,D){this.matrixWorld.copyPosition(D.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),os.copy(p.backgroundRotation),os.x*=-1,os.y*=-1,os.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(os.y*=-1,os.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(x0.makeRotationFromEuler(os)),u.material.toneMapped=Se.getTransfer(b.colorSpace)!==De,(d!==b||f!==b.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(h===void 0&&(h=new Oe(new or(2,2),new pi({name:"BackgroundMaterial",uniforms:rr(hi.background.uniforms),vertexShader:hi.background.vertexShader,fragmentShader:hi.background.fragmentShader,side:Xi,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=b,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.toneMapped=Se.getTransfer(b.colorSpace)!==De,b.matrixAutoUpdate===!0&&b.updateMatrix(),h.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==n.toneMapping)&&(h.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null))}function v(g,p){g.getRGB(_o,tu(n)),i.buffers.color.setClear(_o.r,_o.g,_o.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),c=p,v(o,c)},getClearAlpha:function(){return c},setClearAlpha:function(g){c=g,v(o,c)},render:_}}function y0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},c=g(null),h=c,u=!1;function d(N,Y,j,U,G){let Z=!1;if(a){let st=v(U,j,Y);h!==st&&(h=st,m(h.object)),Z=p(N,U,j,G),Z&&C(N,U,j,G)}else{let st=Y.wireframe===!0;(h.geometry!==U.id||h.program!==j.id||h.wireframe!==st)&&(h.geometry=U.id,h.program=j.id,h.wireframe=st,Z=!0)}G!==null&&e.update(G,n.ELEMENT_ARRAY_BUFFER),(Z||u)&&(u=!1,O(N,Y,j,U),G!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(G).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(N){return i.isWebGL2?n.bindVertexArray(N):r.bindVertexArrayOES(N)}function _(N){return i.isWebGL2?n.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function v(N,Y,j){let U=j.wireframe===!0,G=o[N.id];G===void 0&&(G={},o[N.id]=G);let Z=G[Y.id];Z===void 0&&(Z={},G[Y.id]=Z);let st=Z[U];return st===void 0&&(st=g(f()),Z[U]=st),st}function g(N){let Y=[],j=[],U=[];for(let G=0;G<s;G++)Y[G]=0,j[G]=0,U[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:j,attributeDivisors:U,object:N,attributes:{},index:null}}function p(N,Y,j,U){let G=h.attributes,Z=Y.attributes,st=0,lt=j.getAttributes();for(let _t in lt)if(lt[_t].location>=0){let W=G[_t],at=Z[_t];if(at===void 0&&(_t==="instanceMatrix"&&N.instanceMatrix&&(at=N.instanceMatrix),_t==="instanceColor"&&N.instanceColor&&(at=N.instanceColor)),W===void 0||W.attribute!==at||at&&W.data!==at.data)return!0;st++}return h.attributesNum!==st||h.index!==U}function C(N,Y,j,U){let G={},Z=Y.attributes,st=0,lt=j.getAttributes();for(let _t in lt)if(lt[_t].location>=0){let W=Z[_t];W===void 0&&(_t==="instanceMatrix"&&N.instanceMatrix&&(W=N.instanceMatrix),_t==="instanceColor"&&N.instanceColor&&(W=N.instanceColor));let at={};at.attribute=W,W&&W.data&&(at.data=W.data),G[_t]=at,st++}h.attributes=G,h.attributesNum=st,h.index=U}function b(){let N=h.newAttributes;for(let Y=0,j=N.length;Y<j;Y++)N[Y]=0}function P(N){R(N,0)}function R(N,Y){let j=h.newAttributes,U=h.enabledAttributes,G=h.attributeDivisors;j[N]=1,U[N]===0&&(n.enableVertexAttribArray(N),U[N]=1),G[N]!==Y&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,Y),G[N]=Y)}function F(){let N=h.newAttributes,Y=h.enabledAttributes;for(let j=0,U=Y.length;j<U;j++)Y[j]!==N[j]&&(n.disableVertexAttribArray(j),Y[j]=0)}function D(N,Y,j,U,G,Z,st){st===!0?n.vertexAttribIPointer(N,Y,j,G,Z):n.vertexAttribPointer(N,Y,j,U,G,Z)}function O(N,Y,j,U){if(i.isWebGL2===!1&&(N.isInstancedMesh||U.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let G=U.attributes,Z=j.getAttributes(),st=Y.defaultAttributeValues;for(let lt in Z){let _t=Z[lt];if(_t.location>=0){let Ut=G[lt];if(Ut===void 0&&(lt==="instanceMatrix"&&N.instanceMatrix&&(Ut=N.instanceMatrix),lt==="instanceColor"&&N.instanceColor&&(Ut=N.instanceColor)),Ut!==void 0){let W=Ut.normalized,at=Ut.itemSize,xt=e.get(Ut);if(xt===void 0)continue;let Gt=xt.buffer,bt=xt.type,Et=xt.bytesPerElement,me=i.isWebGL2===!0&&(bt===n.INT||bt===n.UNSIGNED_INT||Ut.gpuType===Vh);if(Ut.isInterleavedBufferAttribute){let Pt=Ut.data,V=Pt.stride,$e=Ut.offset;if(Pt.isInstancedInterleavedBuffer){for(let Lt=0;Lt<_t.locationSize;Lt++)R(_t.location+Lt,Pt.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Pt.meshPerAttribute*Pt.count)}else for(let Lt=0;Lt<_t.locationSize;Lt++)P(_t.location+Lt);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Lt=0;Lt<_t.locationSize;Lt++)D(_t.location+Lt,at/_t.locationSize,bt,W,V*Et,($e+at/_t.locationSize*Lt)*Et,me)}else{if(Ut.isInstancedBufferAttribute){for(let Pt=0;Pt<_t.locationSize;Pt++)R(_t.location+Pt,Ut.meshPerAttribute);N.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ut.meshPerAttribute*Ut.count)}else for(let Pt=0;Pt<_t.locationSize;Pt++)P(_t.location+Pt);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Pt=0;Pt<_t.locationSize;Pt++)D(_t.location+Pt,at/_t.locationSize,bt,W,at*Et,at/_t.locationSize*Pt*Et,me)}}else if(st!==void 0){let W=st[lt];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(_t.location,W);break;case 3:n.vertexAttrib3fv(_t.location,W);break;case 4:n.vertexAttrib4fv(_t.location,W);break;default:n.vertexAttrib1fv(_t.location,W)}}}}F()}function tt(){et();for(let N in o){let Y=o[N];for(let j in Y){let U=Y[j];for(let G in U)_(U[G].object),delete U[G];delete Y[j]}delete o[N]}}function w(N){if(o[N.id]===void 0)return;let Y=o[N.id];for(let j in Y){let U=Y[j];for(let G in U)_(U[G].object),delete U[G];delete Y[j]}delete o[N.id]}function I(N){for(let Y in o){let j=o[Y];if(j[N.id]===void 0)continue;let U=j[N.id];for(let G in U)_(U[G].object),delete U[G];delete j[N.id]}}function et(){it(),u=!0,h!==c&&(h=c,m(h.object))}function it(){c.geometry=null,c.program=null,c.wireframe=!1}return{setup:d,reset:et,resetDefaultState:it,dispose:tt,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:P,disableUnusedAttributes:F}}function v0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,d){n.drawArrays(r,u,d),e.update(d,r,1)}function c(u,d,f){if(f===0)return;let m,_;if(s)m=n,_="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),_="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[_](r,u,d,f),e.update(d,r,f)}function h(u,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let _=0;_<f;_++)this.render(u[_],d[_]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,f);let _=0;for(let v=0;v<f;v++)_+=d[v];e.update(_,r,1)}}this.setMode=a,this.render=o,this.renderInstances=c,this.renderMultiDraw=h}function M0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let D=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(D.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(D){if(D==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";D="mediump"}return D==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",c=r(o);c!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",c,"instead."),o=c);let h=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),_=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,P=a||t.has("OES_texture_float"),R=b&&P,F=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:h,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:_,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:C,vertexTextures:b,floatFragmentTextures:P,floatVertexTextures:R,maxSamples:F}}function b0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Qn,o=new ae,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let _=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||_===null||_.length===0||r&&!g)r?u(null):h();else{let C=r?0:i,b=C*4,P=p.clippingState||null;c.value=P,P=u(_,f,b,m);for(let R=0;R!==b;++R)P[R]=e[R];p.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function h(){c.value!==e&&(c.value=e,c.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,m,_){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=c.value,_!==!0||g===null){let p=m+v*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,P=m;b!==v;++b,P+=4)a.copy(d[b]).applyMatrix4(C,o),a.normal.toArray(g,P),g[P+3]=a.constant}c.value=g,c.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function E0(n){let t=new WeakMap;function e(a,o){return o===qa?a.mapping=nr:o===Za&&(a.mapping=ir),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===qa||o===Za)if(t.has(a)){let c=t.get(a).texture;return e(c,a.mapping)}else{let c=a.image;if(c&&c.height>0){let h=new sl(c.height);return h.fromEquirectangularTexture(n,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let c=t.get(o);c!==void 0&&(t.delete(o),c.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var ko=class extends Bo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,c=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=u*this.view.offsetY,c=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,c,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ks=4,dh=[.125,.215,.35,.446,.526,.582],hs=20,Ba=new ko,fh=new Xt,Oa=null,ka=0,Ha=0,ls=(1+Math.sqrt(5))/2,Ys=1/ls,ph=[new k(1,1,1),new k(-1,1,1),new k(1,1,-1),new k(-1,1,-1),new k(0,ls,Ys),new k(0,ls,-Ys),new k(Ys,0,ls),new k(-Ys,0,ls),new k(ls,Ys,0),new k(-ls,Ys,0)],Ho=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Oa=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=xh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Oa,ka,Ha),t.scissorTest=!1,yo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===nr||t.mapping===ir?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Oa=this._renderer.getRenderTarget(),ka=this._renderer.getActiveCubeFace(),Ha=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Sn,minFilter:Sn,generateMipmaps:!1,type:Dr,format:ei,colorSpace:Zi,depthBuffer:!1},s=mh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=S0(r)),this._blurMaterial=w0(r,t,e)}return s}_compileMaterial(t){let e=new Oe(this._lodPlanes[0],t);this._renderer.compile(e,Ba)}_sceneToCubeUV(t,e,i,s){let o=new bn(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(fh),u.toneMapping=Vi,u.autoClear=!1;let m=new qn({name:"PMREM.Background",side:An,depthWrite:!1,depthTest:!1}),_=new Oe(new Tn,m),v=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,v=!0):(m.color.copy(fh),v=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(o.up.set(0,c[p],0),o.lookAt(h[p],0,0)):C===1?(o.up.set(0,0,c[p]),o.lookAt(0,h[p],0)):(o.up.set(0,c[p],0),o.lookAt(0,0,h[p]));let b=this._cubeSize;yo(s,C*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(_,o),u.render(t,o)}_.geometry.dispose(),_.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===nr||t.mapping===ir;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=xh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Oe(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let c=this._cubeSize;yo(e,0,0,3*c,2*c),i.setRenderTarget(e),i.render(a,Ba)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=ph[(s-1)%ph.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let c=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Oe(this._lodPlanes[s],h),f=h.uniforms,m=this._sizeLods[i]-1,_=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*hs-1),v=r/_,g=isFinite(r)?1+Math.floor(u*v):hs;g>hs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${hs}`);let p=[],C=0;for(let D=0;D<hs;++D){let O=D/v,tt=Math.exp(-O*O/2);p.push(tt),D===0?C+=tt:D<g&&(C+=2*tt)}for(let D=0;D<p.length;D++)p[D]=p[D]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=_,f.mipInt.value=b-i;let P=this._sizeLods[s],R=3*P*(s>b-Ks?s-b+Ks:0),F=4*(this._cubeSize-P);yo(e,R,F,3*P,2*P),c.setRenderTarget(e),c.render(d,Ba)}};function S0(n){let t=[],e=[],i=[],s=n,r=n-Ks+1+dh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let c=1/o;a>n-Ks?c=dh[a-n+Ks-1]:a===0&&(c=0),i.push(c);let h=1/(o-2),u=-h,d=1+h,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,_=6,v=3,g=2,p=1,C=new Float32Array(v*_*m),b=new Float32Array(g*_*m),P=new Float32Array(p*_*m);for(let F=0;F<m;F++){let D=F%3*2/3-1,O=F>2?0:-1,tt=[D,O,0,D+2/3,O,0,D+2/3,O+1,0,D,O,0,D+2/3,O+1,0,D,O+1,0];C.set(tt,v*_*F),b.set(f,g*_*F);let w=[F,F,F,F,F,F];P.set(w,p*_*F)}let R=new ni;R.setAttribute("position",new an(C,v)),R.setAttribute("uv",new an(b,g)),R.setAttribute("faceIndex",new an(P,p)),t.push(R),s>Ks&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function mh(n,t,e){let i=new Ci(n,t,e);return i.texture.mapping=Ko,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function yo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function w0(n,t,e){let i=new Float32Array(hs),s=new k(0,1,0);return new pi({name:"SphericalGaussianBlur",defines:{n:hs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function gh(){return new pi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:zl(),fragmentShader:`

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
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function xh(){return new pi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:zl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Hi,depthTest:!1,depthWrite:!1})}function zl(){return`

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
	`}function A0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let c=o.mapping,h=c===qa||c===Za,u=c===nr||c===ir;if(h||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new Ho(n)),d=h?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(h&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new Ho(n));let f=h?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let c=0,h=6;for(let u=0;u<h;u++)o[u]!==void 0&&c++;return c===h}function r(o){let c=o.target;c.removeEventListener("dispose",r);let h=t.get(c);h!==void 0&&(t.delete(c),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function T0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function C0(n,t,e,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let _ in f.attributes)t.remove(f.attributes[_]);for(let _ in f.morphAttributes){let v=f.morphAttributes[_];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function c(d){let f=d.attributes;for(let _ in f)t.update(f[_],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let _ in m){let v=m[_];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function h(d){let f=[],m=d.index,_=d.attributes.position,v=0;if(m!==null){let C=m.array;v=m.version;for(let b=0,P=C.length;b<P;b+=3){let R=C[b+0],F=C[b+1],D=C[b+2];f.push(R,F,F,D,D,R)}}else if(_!==void 0){let C=_.array;v=_.version;for(let b=0,P=C.length/3-1;b<P;b+=3){let R=b+0,F=b+1,D=b+2;f.push(R,F,F,D,D,R)}}else return;let g=new(Kh(f)?Uo:No)(f,1);g.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&h(d)}else h(d);return r.get(d)}return{get:o,update:c,getWireframeAttribute:u}}function R0(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,c;function h(m){o=m.type,c=m.bytesPerElement}function u(m,_){n.drawElements(r,_,o,m*c),e.update(_,r,1)}function d(m,_,v){if(v===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,_,o,m*c,v),e.update(_,r,v)}function f(m,_,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(m[p]/c,_[p]);else{g.multiDrawElementsWEBGL(r,_,0,o,m,0,v);let p=0;for(let C=0;C<v;C++)p+=_[C];e.update(p,r,1)}}this.setMode=a,this.setIndex=h,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function F0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function P0(n,t){return n[0]-t[0]}function I0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function D0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new sn,o=[];for(let h=0;h<8;h++)o[h]=[h,0];function c(h,u,d){let f=h.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,_=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==_){let et=function(){w.dispose(),r.delete(u),u.removeEventListener("dispose",et)};v!==void 0&&v.texture.dispose();let g=u.morphAttributes.position!==void 0,p=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],F=0;g===!0&&(F=1),p===!0&&(F=2),C===!0&&(F=3);let D=u.attributes.position.count*F,O=1;D>t.maxTextureSize&&(O=Math.ceil(D/t.maxTextureSize),D=t.maxTextureSize);let tt=new Float32Array(D*O*4*_),w=new Lo(tt,D,O,_);w.type=Ai,w.needsUpdate=!0;let I=F*4;for(let it=0;it<_;it++){let N=b[it],Y=P[it],j=R[it],U=D*O*4*it;for(let G=0;G<N.count;G++){let Z=G*I;g===!0&&(a.fromBufferAttribute(N,G),tt[U+Z+0]=a.x,tt[U+Z+1]=a.y,tt[U+Z+2]=a.z,tt[U+Z+3]=0),p===!0&&(a.fromBufferAttribute(Y,G),tt[U+Z+4]=a.x,tt[U+Z+5]=a.y,tt[U+Z+6]=a.z,tt[U+Z+7]=0),C===!0&&(a.fromBufferAttribute(j,G),tt[U+Z+8]=a.x,tt[U+Z+9]=a.y,tt[U+Z+10]=a.z,tt[U+Z+11]=j.itemSize===4?a.w:1)}}v={count:_,texture:w,size:new Jt(D,O)},r.set(u,v),u.addEventListener("dispose",et)}if(h.isInstancedMesh===!0&&h.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",h.morphTexture,e);else{let g=0;for(let C=0;C<f.length;C++)g+=f[C];let p=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,_=i[u.id];if(_===void 0||_.length!==m){_=[];for(let b=0;b<m;b++)_[b]=[b,0];i[u.id]=_}for(let b=0;b<m;b++){let P=_[b];P[0]=b,P[1]=f[b]}_.sort(I0);for(let b=0;b<8;b++)b<m&&_[b][1]?(o[b][0]=_[b][0],o[b][1]=_[b][1]):(o[b][0]=Number.MAX_SAFE_INTEGER,o[b][1]=0);o.sort(P0);let v=u.morphAttributes.position,g=u.morphAttributes.normal,p=0;for(let b=0;b<8;b++){let P=o[b],R=P[0],F=P[1];R!==Number.MAX_SAFE_INTEGER&&F?(v&&u.getAttribute("morphTarget"+b)!==v[R]&&u.setAttribute("morphTarget"+b,v[R]),g&&u.getAttribute("morphNormal"+b)!==g[R]&&u.setAttribute("morphNormal"+b,g[R]),s[b]=F,p+=F):(v&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),g&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),s[b]=0)}let C=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",C),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:c}}function L0(n,t,e,i){let s=new WeakMap;function r(c){let h=i.render.frame,u=c.geometry,d=t.get(c,u);if(s.get(d)!==h&&(t.update(d),s.set(d,h)),c.isInstancedMesh&&(c.hasEventListener("dispose",o)===!1&&c.addEventListener("dispose",o),s.get(c)!==h&&(e.update(c.instanceMatrix,n.ARRAY_BUFFER),c.instanceColor!==null&&e.update(c.instanceColor,n.ARRAY_BUFFER),s.set(c,h))),c.isSkinnedMesh){let f=c.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return d}function a(){s=new WeakMap}function o(c){let h=c.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Vo=class extends Bn{constructor(t,e,i,s,r,a,o,c,h,u){if(u=u!==void 0?u:ps,u!==ps&&u!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===ps&&(i=ki),i===void 0&&u===sr&&(i=fs),super(null,s,r,a,o,c,u,i,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:qe,this.minFilter=c!==void 0?c:qe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},nu=new Bn,iu=new Vo(1,1);iu.compareFunction=Jh;var su=new Lo,ru=new nl,ou=new Oo,_h=[],yh=[],vh=new Float32Array(16),Mh=new Float32Array(9),bh=new Float32Array(4);function cr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=_h[s];if(r===void 0&&(r=new Float32Array(s),_h[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function je(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function Qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Qo(n,t){let e=yh[t];e===void 0&&(e=new Int32Array(t),yh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function z0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function N0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2fv(this.addr,t),Qe(e,t)}}function U0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(je(e,t))return;n.uniform3fv(this.addr,t),Qe(e,t)}}function B0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4fv(this.addr,t),Qe(e,t)}}function O0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;bh.set(i),n.uniformMatrix2fv(this.addr,!1,bh),Qe(e,i)}}function k0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;Mh.set(i),n.uniformMatrix3fv(this.addr,!1,Mh),Qe(e,i)}}function H0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(je(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),Qe(e,t)}else{if(je(e,i))return;vh.set(i),n.uniformMatrix4fv(this.addr,!1,vh),Qe(e,i)}}function V0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function G0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2iv(this.addr,t),Qe(e,t)}}function W0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3iv(this.addr,t),Qe(e,t)}}function X0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4iv(this.addr,t),Qe(e,t)}}function Y0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function q0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(je(e,t))return;n.uniform2uiv(this.addr,t),Qe(e,t)}}function Z0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(je(e,t))return;n.uniform3uiv(this.addr,t),Qe(e,t)}}function $0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(je(e,t))return;n.uniform4uiv(this.addr,t),Qe(e,t)}}function J0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?iu:nu;e.setTexture2D(t||r,s)}function K0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||ru,s)}function j0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||ou,s)}function Q0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||su,s)}function tg(n){switch(n){case 5126:return z0;case 35664:return N0;case 35665:return U0;case 35666:return B0;case 35674:return O0;case 35675:return k0;case 35676:return H0;case 5124:case 35670:return V0;case 35667:case 35671:return G0;case 35668:case 35672:return W0;case 35669:case 35673:return X0;case 5125:return Y0;case 36294:return q0;case 36295:return Z0;case 36296:return $0;case 35678:case 36198:case 36298:case 36306:case 35682:return J0;case 35679:case 36299:case 36307:return K0;case 35680:case 36300:case 36308:case 36293:return j0;case 36289:case 36303:case 36311:case 36292:return Q0}}function eg(n,t){n.uniform1fv(this.addr,t)}function ng(n,t){let e=cr(t,this.size,2);n.uniform2fv(this.addr,e)}function ig(n,t){let e=cr(t,this.size,3);n.uniform3fv(this.addr,e)}function sg(n,t){let e=cr(t,this.size,4);n.uniform4fv(this.addr,e)}function rg(n,t){let e=cr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function og(n,t){let e=cr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function ag(n,t){let e=cr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function lg(n,t){n.uniform1iv(this.addr,t)}function cg(n,t){n.uniform2iv(this.addr,t)}function hg(n,t){n.uniform3iv(this.addr,t)}function ug(n,t){n.uniform4iv(this.addr,t)}function dg(n,t){n.uniform1uiv(this.addr,t)}function fg(n,t){n.uniform2uiv(this.addr,t)}function pg(n,t){n.uniform3uiv(this.addr,t)}function mg(n,t){n.uniform4uiv(this.addr,t)}function gg(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||nu,r[a])}function xg(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||ru,r[a])}function _g(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ou,r[a])}function yg(n,t,e){let i=this.cache,s=t.length,r=Qo(e,s);je(i,r)||(n.uniform1iv(this.addr,r),Qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||su,r[a])}function vg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}var rl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=tg(e.type)}},ol=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=vg(e.type)}},al=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Va=/(\w+)(\])?(\[|\.)?/g;function Eh(n,t){n.seq.push(t),n.map[t.id]=t}function Mg(n,t,e){let i=n.name,s=i.length;for(Va.lastIndex=0;;){let r=Va.exec(i),a=Va.lastIndex,o=r[1],c=r[2]==="]",h=r[3];if(c&&(o=o|0),h===void 0||h==="["&&a+2===s){Eh(e,h===void 0?new rl(o,n,t):new ol(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new al(o),Eh(e,d)),e=d}}}var er=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Mg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],c=i[o.id];c.needsUpdate!==!1&&o.setValue(t,c.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Sh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var bg=37297,Eg=0;function Sg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function wg(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===Ro&&e===Co?i="LinearDisplayP3ToLinearSRGB":t===Co&&e===Ro&&(i="LinearSRGBToLinearDisplayP3"),n){case Zi:case jo:return[i,"LinearTransferOETF"];case Ke:case Ll:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function wh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Sg(n.getShaderSource(t),a)}else return s}function Ag(n,t){let e=wg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Tg(n,t){let e;switch(t){case Vd:e="Linear";break;case Gd:e="Reinhard";break;case Wd:e="OptimizedCineon";break;case Xd:e="ACESFilmic";break;case qd:e="AgX";break;case Zd:e="Neutral";break;case Yd:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Cg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(js).join(`
`)}function Rg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(js).join(`
`)}function Fg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Pg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function js(n){return n!==""}function Ah(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Th(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Ig=/^[ \t]*#include +<([\w\d./]+)>/gm;function ll(n){return n.replace(Ig,Lg)}var Dg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Lg(n,t){let e=oe[t];if(e===void 0){let i=Dg.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return ll(e)}var zg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Ch(n){return n.replace(zg,Ng)}function Ng(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Rh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function Ug(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===kh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Pl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Si&&(t="SHADOWMAP_TYPE_VSM"),t}function Bg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case nr:case ir:t="ENVMAP_TYPE_CUBE";break;case Ko:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Og(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case ir:t="ENVMAP_MODE_REFRACTION";break}return t}function kg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Il:t="ENVMAP_BLENDING_MULTIPLY";break;case kd:t="ENVMAP_BLENDING_MIX";break;case Hd:t="ENVMAP_BLENDING_ADD";break}return t}function Hg(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function Vg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,c=Ug(e),h=Bg(e),u=Og(e),d=kg(e),f=Hg(e),m=e.isWebGL2?"":Cg(e),_=Rg(e),v=Fg(r),g=s.createProgram(),p,C,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(js).join(`
`),p.length>0&&(p+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(js).join(`
`),C.length>0&&(C+=`
`)):(p=[Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),C=[m,Rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+c:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Vi?"#define TONE_MAPPING":"",e.toneMapping!==Vi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Vi?Tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Ag("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(js).join(`
`)),a=ll(a),a=Ah(a,e),a=Th(a,e),o=ll(o),o=Ah(o,e),o=Th(o,e),a=Ch(a),o=Ch(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[_,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let P=b+p+a,R=b+C+o,F=Sh(s,s.VERTEX_SHADER,P),D=Sh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,F),s.attachShader(g,D),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function O(et){if(n.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),N=s.getShaderInfoLog(F).trim(),Y=s.getShaderInfoLog(D).trim(),j=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,F,D);else{let G=wh(s,F,"vertex"),Z=wh(s,D,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+et.name+`
Material Type: `+et.type+`

Program Info Log: `+it+`
`+G+`
`+Z)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(N===""||Y==="")&&(U=!1);U&&(et.diagnostics={runnable:j,programLog:it,vertexShader:{log:N,prefix:p},fragmentShader:{log:Y,prefix:C}})}s.deleteShader(F),s.deleteShader(D),tt=new er(s,g),w=Pg(s,g)}let tt;this.getUniforms=function(){return tt===void 0&&O(this),tt};let w;this.getAttributes=function(){return w===void 0&&O(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,bg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Eg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=F,this.fragmentShader=D,this}var Gg=0,cl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new hl(t),e.set(t,i)),i}},hl=class{constructor(t){this.id=Gg++,this.code=t,this.usedTimes=0}};function Wg(n,t,e,i,s,r,a){let o=new zr,c=new cl,h=new Set,u=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,_=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return h.add(w),w===0?"uv":`uv${w}`}function p(w,I,et,it,N){let Y=it.fog,j=N.geometry,U=w.isMeshStandardMaterial?it.environment:null,G=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),Z=G&&G.mapping===Ko?G.image.height:null,st=v[w.type];w.precision!==null&&(_=s.getMaxPrecision(w.precision),_!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",_,"instead."));let lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_t=lt!==void 0?lt.length:0,Ut=0;j.morphAttributes.position!==void 0&&(Ut=1),j.morphAttributes.normal!==void 0&&(Ut=2),j.morphAttributes.color!==void 0&&(Ut=3);let W,at,xt,Gt;if(st){let be=hi[st];W=be.vertexShader,at=be.fragmentShader}else W=w.vertexShader,at=w.fragmentShader,c.update(w),xt=c.getVertexShaderID(w),Gt=c.getFragmentShaderID(w);let bt=n.getRenderTarget(),Et=N.isInstancedMesh===!0,me=N.isBatchedMesh===!0,Pt=!!w.map,V=!!w.matcap,$e=!!G,Lt=!!w.aoMap,Wt=!!w.lightMap,zt=!!w.bumpMap,le=!!w.normalMap,ne=!!w.displacementMap,re=!!w.emissiveMap,ke=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,nt=w.iridescence>0,ct=w.sheen>0,ot=w.transmission>0,Kt=S&&!!w.anisotropyMap,Bt=Q&&!!w.clearcoatMap,ft=Q&&!!w.clearcoatNormalMap,yt=Q&&!!w.clearcoatRoughnessMap,Yt=nt&&!!w.iridescenceMap,ut=nt&&!!w.iridescenceThicknessMap,He=ct&&!!w.sheenColorMap,ce=ct&&!!w.sheenRoughnessMap,Ct=!!w.specularMap,Mt=!!w.specularColorMap,At=!!w.specularIntensityMap,fe=ot&&!!w.transmissionMap,qt=ot&&!!w.thicknessMap,xe=!!w.gradientMap,B=!!w.alphaMap,mt=w.alphaTest>0,X=!!w.alphaHash,dt=!!w.extensions,gt=Vi;w.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let he={isWebGL2:d,shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:at,defines:w.defines,customVertexShaderID:xt,customFragmentShaderID:Gt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:_,batching:me,instancing:Et,instancingColor:Et&&N.instanceColor!==null,instancingMorph:Et&&N.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Zi,alphaToCoverage:!!w.alphaToCoverage,map:Pt,matcap:V,envMap:$e,envMapMode:$e&&G.mapping,envMapCubeUVHeight:Z,aoMap:Lt,lightMap:Wt,bumpMap:zt,normalMap:le,displacementMap:m&&ne,emissiveMap:re,normalMapObjectSpace:le&&w.normalMapType===of,normalMapTangentSpace:le&&w.normalMapType===$h,metalnessMap:ke,roughnessMap:L,anisotropy:S,anisotropyMap:Kt,clearcoat:Q,clearcoatMap:Bt,clearcoatNormalMap:ft,clearcoatRoughnessMap:yt,iridescence:nt,iridescenceMap:Yt,iridescenceThicknessMap:ut,sheen:ct,sheenColorMap:He,sheenRoughnessMap:ce,specularMap:Ct,specularColorMap:Mt,specularIntensityMap:At,transmission:ot,transmissionMap:fe,thicknessMap:qt,gradientMap:xe,opaque:w.transparent===!1&&w.blending===Qs&&w.alphaToCoverage===!1,alphaMap:B,alphaTest:mt,alphaHash:X,combine:w.combine,mapUv:Pt&&g(w.map.channel),aoMapUv:Lt&&g(w.aoMap.channel),lightMapUv:Wt&&g(w.lightMap.channel),bumpMapUv:zt&&g(w.bumpMap.channel),normalMapUv:le&&g(w.normalMap.channel),displacementMapUv:ne&&g(w.displacementMap.channel),emissiveMapUv:re&&g(w.emissiveMap.channel),metalnessMapUv:ke&&g(w.metalnessMap.channel),roughnessMapUv:L&&g(w.roughnessMap.channel),anisotropyMapUv:Kt&&g(w.anisotropyMap.channel),clearcoatMapUv:Bt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Yt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:He&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:ce&&g(w.sheenRoughnessMap.channel),specularMapUv:Ct&&g(w.specularMap.channel),specularColorMapUv:Mt&&g(w.specularColorMap.channel),specularIntensityMapUv:At&&g(w.specularIntensityMap.channel),transmissionMapUv:fe&&g(w.transmissionMap.channel),thicknessMapUv:qt&&g(w.thicknessMap.channel),alphaMapUv:B&&g(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(le||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!j.attributes.uv&&(Pt||B),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:N.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ut,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&et.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Pt&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===De,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===wi,flipSided:w.side===An,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:dt&&w.extensions.derivatives===!0,extensionFragDepth:dt&&w.extensions.fragDepth===!0,extensionDrawBuffers:dt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:dt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:dt&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return he.vertexUv1s=h.has(1),he.vertexUv2s=h.has(2),he.vertexUv3s=h.has(3),h.clear(),he}function C(w){let I=[];if(w.shaderID?I.push(w.shaderID):(I.push(w.customVertexShaderID),I.push(w.customFragmentShaderID)),w.defines!==void 0)for(let et in w.defines)I.push(et),I.push(w.defines[et]);return w.isRawShaderMaterial===!1&&(b(I,w),P(I,w),I.push(n.outputColorSpace)),I.push(w.customProgramCacheKey),I.join()}function b(w,I){w.push(I.precision),w.push(I.outputColorSpace),w.push(I.envMapMode),w.push(I.envMapCubeUVHeight),w.push(I.mapUv),w.push(I.alphaMapUv),w.push(I.lightMapUv),w.push(I.aoMapUv),w.push(I.bumpMapUv),w.push(I.normalMapUv),w.push(I.displacementMapUv),w.push(I.emissiveMapUv),w.push(I.metalnessMapUv),w.push(I.roughnessMapUv),w.push(I.anisotropyMapUv),w.push(I.clearcoatMapUv),w.push(I.clearcoatNormalMapUv),w.push(I.clearcoatRoughnessMapUv),w.push(I.iridescenceMapUv),w.push(I.iridescenceThicknessMapUv),w.push(I.sheenColorMapUv),w.push(I.sheenRoughnessMapUv),w.push(I.specularMapUv),w.push(I.specularColorMapUv),w.push(I.specularIntensityMapUv),w.push(I.transmissionMapUv),w.push(I.thicknessMapUv),w.push(I.combine),w.push(I.fogExp2),w.push(I.sizeAttenuation),w.push(I.morphTargetsCount),w.push(I.morphAttributeCount),w.push(I.numDirLights),w.push(I.numPointLights),w.push(I.numSpotLights),w.push(I.numSpotLightMaps),w.push(I.numHemiLights),w.push(I.numRectAreaLights),w.push(I.numDirLightShadows),w.push(I.numPointLightShadows),w.push(I.numSpotLightShadows),w.push(I.numSpotLightShadowsWithMaps),w.push(I.numLightProbes),w.push(I.shadowMapType),w.push(I.toneMapping),w.push(I.numClippingPlanes),w.push(I.numClipIntersection),w.push(I.depthPacking)}function P(w,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.instancingMorph&&o.enable(4),I.matcap&&o.enable(5),I.envMap&&o.enable(6),I.normalMapObjectSpace&&o.enable(7),I.normalMapTangentSpace&&o.enable(8),I.clearcoat&&o.enable(9),I.iridescence&&o.enable(10),I.alphaTest&&o.enable(11),I.vertexColors&&o.enable(12),I.vertexAlphas&&o.enable(13),I.vertexUv1s&&o.enable(14),I.vertexUv2s&&o.enable(15),I.vertexUv3s&&o.enable(16),I.vertexTangents&&o.enable(17),I.anisotropy&&o.enable(18),I.alphaHash&&o.enable(19),I.batching&&o.enable(20),w.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.alphaToCoverage&&o.enable(20),w.push(o.mask)}function R(w){let I=v[w.type],et;if(I){let it=hi[I];et=Pf.clone(it.uniforms)}else et=w.uniforms;return et}function F(w,I){let et;for(let it=0,N=u.length;it<N;it++){let Y=u[it];if(Y.cacheKey===I){et=Y,++et.usedTimes;break}}return et===void 0&&(et=new Vg(n,I,w,r),u.push(et)),et}function D(w){if(--w.usedTimes===0){let I=u.indexOf(w);u[I]=u[u.length-1],u.pop(),w.destroy()}}function O(w){c.remove(w)}function tt(){c.dispose()}return{getParameters:p,getProgramCacheKey:C,getUniforms:R,acquireProgram:F,releaseProgram:D,releaseShaderCache:O,programs:u,dispose:tt}}function Xg(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function Yg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Fh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Ph(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,m,_,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:_,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=_,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,f,m,_,v,g){let p=a(d,f,m,_,v,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function c(d,f,m,_,v,g){let p=a(d,f,m,_,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function h(d,f){e.length>1&&e.sort(d||Yg),i.length>1&&i.sort(f||Fh),s.length>1&&s.sort(f||Fh)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:c,finish:u,sort:h}}function qg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Ph,n.set(i,[a])):s>=r.length?(a=new Ph,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function Zg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new k,color:new Xt};break;case"SpotLight":e={position:new k,direction:new k,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new k,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new k,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new k,halfWidth:new k,halfHeight:new k};break}return n[t.id]=e,e}}}function $g(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var Jg=0;function Kg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function jg(n,t){let e=new Zg,i=$g(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new k);let r=new k,a=new Ve,o=new Ve;function c(u,d){let f=0,m=0,_=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let v=0,g=0,p=0,C=0,b=0,P=0,R=0,F=0,D=0,O=0,tt=0;u.sort(Kg);let w=d===!0?Math.PI:1;for(let et=0,it=u.length;et<it;et++){let N=u[et],Y=N.color,j=N.intensity,U=N.distance,G=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)f+=Y.r*j*w,m+=Y.g*j*w,_+=Y.b*j*w;else if(N.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(N.sh.coefficients[Z],j);tt++}else if(N.isDirectionalLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*w),N.castShadow){let st=N.shadow,lt=i.get(N);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,s.directionalShadow[v]=lt,s.directionalShadowMap[v]=G,s.directionalShadowMatrix[v]=N.shadow.matrix,P++}s.directional[v]=Z,v++}else if(N.isSpotLight){let Z=e.get(N);Z.position.setFromMatrixPosition(N.matrixWorld),Z.color.copy(Y).multiplyScalar(j*w),Z.distance=U,Z.coneCos=Math.cos(N.angle),Z.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),Z.decay=N.decay,s.spot[p]=Z;let st=N.shadow;if(N.map&&(s.spotLightMap[D]=N.map,D++,st.updateMatrices(N),N.castShadow&&O++),s.spotLightMatrix[p]=st.matrix,N.castShadow){let lt=i.get(N);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,s.spotShadow[p]=lt,s.spotShadowMap[p]=G,F++}p++}else if(N.isRectAreaLight){let Z=e.get(N);Z.color.copy(Y).multiplyScalar(j),Z.halfWidth.set(N.width*.5,0,0),Z.halfHeight.set(0,N.height*.5,0),s.rectArea[C]=Z,C++}else if(N.isPointLight){let Z=e.get(N);if(Z.color.copy(N.color).multiplyScalar(N.intensity*w),Z.distance=N.distance,Z.decay=N.decay,N.castShadow){let st=N.shadow,lt=i.get(N);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,lt.shadowCameraNear=st.camera.near,lt.shadowCameraFar=st.camera.far,s.pointShadow[g]=lt,s.pointShadowMap[g]=G,s.pointShadowMatrix[g]=N.shadow.matrix,R++}s.point[g]=Z,g++}else if(N.isHemisphereLight){let Z=e.get(N);Z.skyColor.copy(N.color).multiplyScalar(j*w),Z.groundColor.copy(N.groundColor).multiplyScalar(j*w),s.hemi[b]=Z,b++}}C>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=_;let I=s.hash;(I.directionalLength!==v||I.pointLength!==g||I.spotLength!==p||I.rectAreaLength!==C||I.hemiLength!==b||I.numDirectionalShadows!==P||I.numPointShadows!==R||I.numSpotShadows!==F||I.numSpotMaps!==D||I.numLightProbes!==tt)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=C,s.point.length=g,s.hemi.length=b,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=F,s.spotShadowMap.length=F,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=F+D-O,s.spotLightMap.length=D,s.numSpotLightShadowsWithMaps=O,s.numLightProbes=tt,I.directionalLength=v,I.pointLength=g,I.spotLength=p,I.rectAreaLength=C,I.hemiLength=b,I.numDirectionalShadows=P,I.numPointShadows=R,I.numSpotShadows=F,I.numSpotMaps=D,I.numLightProbes=tt,s.version=Jg++)}function h(u,d){let f=0,m=0,_=0,v=0,g=0,p=d.matrixWorldInverse;for(let C=0,b=u.length;C<b;C++){let P=u[C];if(P.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(P.isSpotLight){let R=s.spot[_];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),_++}else if(P.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(P.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),m++}else if(P.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:c,setupView:h,state:s}}function Ih(n,t){let e=new jg(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function c(d){e.setup(i,d)}function h(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:c,setupLightsView:h,pushLight:a,pushShadow:o}}function Qg(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),c;return o===void 0?(c=new Ih(n,t),e.set(r,[c])):a>=o.length?(c=new Ih(n,t),o.push(c)):c=o[a],c}function s(){e=new WeakMap}return{get:i,dispose:s}}var ul=class extends qi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends qi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},tx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,ex=`uniform sampler2D shadow_pass;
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
}`;function nx(n,t,e){let i=new Nr,s=new Jt,r=new Jt,a=new sn,o=new ul({depthPacking:rf}),c=new dl,h={},u=e.maxTextureSize,d={[Xi]:An,[An]:Xi,[wi]:wi},f=new pi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Jt},radius:{value:4}},vertexShader:tx,fragmentShader:ex}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let _=new ni;_.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Oe(_,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=kh;let p=this.type;this.render=function(F,D,O){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let tt=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),et=n.state;et.setBlending(Hi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=p!==Si&&this.type===Si,N=p===Si&&this.type!==Si;for(let Y=0,j=F.length;Y<j;Y++){let U=F[Y],G=U.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Z=G.getFrameExtents();if(s.multiply(Z),r.copy(G.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,G.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,G.mapSize.y=r.y)),G.map===null||it===!0||N===!0){let lt=this.type!==Si?{minFilter:qe,magFilter:qe}:{};G.map!==null&&G.map.dispose(),G.map=new Ci(s.x,s.y,lt),G.map.texture.name=U.name+".shadowMap",G.camera.updateProjectionMatrix()}n.setRenderTarget(G.map),n.clear();let st=G.getViewportCount();for(let lt=0;lt<st;lt++){let _t=G.getViewport(lt);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),et.viewport(a),G.updateMatrices(U,lt),i=G.getFrustum(),P(D,O,G.camera,U,this.type)}G.isPointLightShadow!==!0&&this.type===Si&&C(G,O),G.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(tt,w,I)};function C(F,D){let O=t.update(v);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,m.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ci(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(D,null,O,f,v,null),m.uniforms.shadow_pass.value=F.mapPass.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(D,null,O,m,v,null)}function b(F,D,O,tt){let w=null,I=O.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)w=I;else if(w=O.isPointLight===!0?c:o,n.localClippingEnabled&&D.clipShadows===!0&&Array.isArray(D.clippingPlanes)&&D.clippingPlanes.length!==0||D.displacementMap&&D.displacementScale!==0||D.alphaMap&&D.alphaTest>0||D.map&&D.alphaTest>0){let et=w.uuid,it=D.uuid,N=h[et];N===void 0&&(N={},h[et]=N);let Y=N[it];Y===void 0&&(Y=w.clone(),N[it]=Y,D.addEventListener("dispose",R)),w=Y}if(w.visible=D.visible,w.wireframe=D.wireframe,tt===Si?w.side=D.shadowSide!==null?D.shadowSide:D.side:w.side=D.shadowSide!==null?D.shadowSide:d[D.side],w.alphaMap=D.alphaMap,w.alphaTest=D.alphaTest,w.map=D.map,w.clipShadows=D.clipShadows,w.clippingPlanes=D.clippingPlanes,w.clipIntersection=D.clipIntersection,w.displacementMap=D.displacementMap,w.displacementScale=D.displacementScale,w.displacementBias=D.displacementBias,w.wireframeLinewidth=D.wireframeLinewidth,w.linewidth=D.linewidth,O.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=n.properties.get(w);et.light=O}return w}function P(F,D,O,tt,w){if(F.visible===!1)return;if(F.layers.test(D.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Si)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(O.matrixWorldInverse,F.matrixWorld);let it=t.update(F),N=F.material;if(Array.isArray(N)){let Y=it.groups;for(let j=0,U=Y.length;j<U;j++){let G=Y[j],Z=N[G.materialIndex];if(Z&&Z.visible){let st=b(F,Z,tt,w);F.onBeforeShadow(n,F,D,O,it,st,G),n.renderBufferDirect(O,null,it,st,F,G),F.onAfterShadow(n,F,D,O,it,st,G)}}}else if(N.visible){let Y=b(F,N,tt,w);F.onBeforeShadow(n,F,D,O,it,Y,null),n.renderBufferDirect(O,null,it,Y,F,null),F.onAfterShadow(n,F,D,O,it,Y,null)}}let et=F.children;for(let it=0,N=et.length;it<N;it++)P(et[it],D,O,tt,w)}function R(F){F.target.removeEventListener("dispose",R);for(let O in h){let tt=h[O],w=F.target.uuid;w in tt&&(tt[w].dispose(),delete tt[w])}}}function ix(n,t,e){let i=e.isWebGL2;function s(){let B=!1,mt=new sn,X=null,dt=new sn(0,0,0,0);return{setMask:function(gt){X!==gt&&!B&&(n.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){B=gt},setClear:function(gt,he,be,ze,ln){ln===!0&&(gt*=ze,he*=ze,be*=ze),mt.set(gt,he,be,ze),dt.equals(mt)===!1&&(n.clearColor(gt,he,be,ze),dt.copy(mt))},reset:function(){B=!1,X=null,dt.set(-1,0,0,0)}}}function r(){let B=!1,mt=null,X=null,dt=null;return{setTest:function(gt){gt?Et(n.DEPTH_TEST):me(n.DEPTH_TEST)},setMask:function(gt){mt!==gt&&!B&&(n.depthMask(gt),mt=gt)},setFunc:function(gt){if(X!==gt){switch(gt){case Dd:n.depthFunc(n.NEVER);break;case Ld:n.depthFunc(n.ALWAYS);break;case zd:n.depthFunc(n.LESS);break;case So:n.depthFunc(n.LEQUAL);break;case Nd:n.depthFunc(n.EQUAL);break;case Ud:n.depthFunc(n.GEQUAL);break;case Bd:n.depthFunc(n.GREATER);break;case Od:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=gt}},setLocked:function(gt){B=gt},setClear:function(gt){dt!==gt&&(n.clearDepth(gt),dt=gt)},reset:function(){B=!1,mt=null,X=null,dt=null}}}function a(){let B=!1,mt=null,X=null,dt=null,gt=null,he=null,be=null,ze=null,ln=null;return{setTest:function(ye){B||(ye?Et(n.STENCIL_TEST):me(n.STENCIL_TEST))},setMask:function(ye){mt!==ye&&!B&&(n.stencilMask(ye),mt=ye)},setFunc:function(ye,Xe,In){(X!==ye||dt!==Xe||gt!==In)&&(n.stencilFunc(ye,Xe,In),X=ye,dt=Xe,gt=In)},setOp:function(ye,Xe,In){(he!==ye||be!==Xe||ze!==In)&&(n.stencilOp(ye,Xe,In),he=ye,be=Xe,ze=In)},setLocked:function(ye){B=ye},setClear:function(ye){ln!==ye&&(n.clearStencil(ye),ln=ye)},reset:function(){B=!1,mt=null,X=null,dt=null,gt=null,he=null,be=null,ze=null,ln=null}}}let o=new s,c=new r,h=new a,u=new WeakMap,d=new WeakMap,f={},m={},_=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,D=null,O=null,tt=new Xt(0,0,0),w=0,I=!1,et=null,it=null,N=null,Y=null,j=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,Z=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(st)[1]),G=Z>=1):st.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),G=Z>=2);let lt=null,_t={},Ut=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),at=new sn().fromArray(Ut),xt=new sn().fromArray(W);function Gt(B,mt,X,dt){let gt=new Uint8Array(4),he=n.createTexture();n.bindTexture(B,he),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let be=0;be<X;be++)i&&(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)?n.texImage3D(mt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(mt+be,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return he}let bt={};bt[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(bt[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),c.setClear(1),h.setClear(0),Et(n.DEPTH_TEST),c.setFunc(So),ne(!1),re(hc),Et(n.CULL_FACE),zt(Hi);function Et(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function me(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Pt(B,mt){return m[B]!==mt?(n.bindFramebuffer(B,mt),m[B]=mt,i&&(B===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=mt),B===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=mt)),!0):!1}function V(B,mt){let X=v,dt=!1;if(B){X=_.get(mt),X===void 0&&(X=[],_.set(mt,X));let gt=B.textures;if(X.length!==gt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let he=0,be=gt.length;he<be;he++)X[he]=n.COLOR_ATTACHMENT0+he;X.length=gt.length,dt=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,dt=!0);if(dt)if(e.isWebGL2)n.drawBuffers(X);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function $e(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Lt={[cs]:n.FUNC_ADD,[_d]:n.FUNC_SUBTRACT,[yd]:n.FUNC_REVERSE_SUBTRACT};if(i)Lt[pc]=n.MIN,Lt[mc]=n.MAX;else{let B=t.get("EXT_blend_minmax");B!==null&&(Lt[pc]=B.MIN_EXT,Lt[mc]=B.MAX_EXT)}let Wt={[vd]:n.ZERO,[Md]:n.ONE,[bd]:n.SRC_COLOR,[Xa]:n.SRC_ALPHA,[Cd]:n.SRC_ALPHA_SATURATE,[Ad]:n.DST_COLOR,[Sd]:n.DST_ALPHA,[Ed]:n.ONE_MINUS_SRC_COLOR,[Ya]:n.ONE_MINUS_SRC_ALPHA,[Td]:n.ONE_MINUS_DST_COLOR,[wd]:n.ONE_MINUS_DST_ALPHA,[Rd]:n.CONSTANT_COLOR,[Fd]:n.ONE_MINUS_CONSTANT_COLOR,[Pd]:n.CONSTANT_ALPHA,[Id]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(B,mt,X,dt,gt,he,be,ze,ln,ye){if(B===Hi){p===!0&&(me(n.BLEND),p=!1);return}if(p===!1&&(Et(n.BLEND),p=!0),B!==xd){if(B!==C||ye!==I){if((b!==cs||F!==cs)&&(n.blendEquation(n.FUNC_ADD),b=cs,F=cs),ye)switch(B){case Qs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFunc(n.ONE,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case Qs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case uc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case dc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case fc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}P=null,R=null,D=null,O=null,tt.set(0,0,0),w=0,C=B,I=ye}return}gt=gt||mt,he=he||X,be=be||dt,(mt!==b||gt!==F)&&(n.blendEquationSeparate(Lt[mt],Lt[gt]),b=mt,F=gt),(X!==P||dt!==R||he!==D||be!==O)&&(n.blendFuncSeparate(Wt[X],Wt[dt],Wt[he],Wt[be]),P=X,R=dt,D=he,O=be),(ze.equals(tt)===!1||ln!==w)&&(n.blendColor(ze.r,ze.g,ze.b,ln),tt.copy(ze),w=ln),C=B,I=!1}function le(B,mt){B.side===wi?me(n.CULL_FACE):Et(n.CULL_FACE);let X=B.side===An;mt&&(X=!X),ne(X),B.blending===Qs&&B.transparent===!1?zt(Hi):zt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),c.setFunc(B.depthFunc),c.setTest(B.depthTest),c.setMask(B.depthWrite),o.setMask(B.colorWrite);let dt=B.stencilWrite;h.setTest(dt),dt&&(h.setMask(B.stencilWriteMask),h.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),h.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),L(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?Et(n.SAMPLE_ALPHA_TO_COVERAGE):me(n.SAMPLE_ALPHA_TO_COVERAGE)}function ne(B){et!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),et=B)}function re(B){B!==md?(Et(n.CULL_FACE),B!==it&&(B===hc?n.cullFace(n.BACK):B===gd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):me(n.CULL_FACE),it=B}function ke(B){B!==N&&(G&&n.lineWidth(B),N=B)}function L(B,mt,X){B?(Et(n.POLYGON_OFFSET_FILL),(Y!==mt||j!==X)&&(n.polygonOffset(mt,X),Y=mt,j=X)):me(n.POLYGON_OFFSET_FILL)}function S(B){B?Et(n.SCISSOR_TEST):me(n.SCISSOR_TEST)}function Q(B){B===void 0&&(B=n.TEXTURE0+U-1),lt!==B&&(n.activeTexture(B),lt=B)}function nt(B,mt,X){X===void 0&&(lt===null?X=n.TEXTURE0+U-1:X=lt);let dt=_t[X];dt===void 0&&(dt={type:void 0,texture:void 0},_t[X]=dt),(dt.type!==B||dt.texture!==mt)&&(lt!==X&&(n.activeTexture(X),lt=X),n.bindTexture(B,mt||bt[B]),dt.type=B,dt.texture=mt)}function ct(){let B=_t[lt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Kt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function He(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ce(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ct(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Mt(B){at.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),at.copy(B))}function At(B){xt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),xt.copy(B))}function fe(B,mt){let X=d.get(mt);X===void 0&&(X=new WeakMap,d.set(mt,X));let dt=X.get(B);dt===void 0&&(dt=n.getUniformBlockIndex(mt,B.name),X.set(B,dt))}function qt(B,mt){let dt=d.get(mt).get(B);u.get(mt)!==dt&&(n.uniformBlockBinding(mt,dt,B.__bindingPointIndex),u.set(mt,dt))}function xe(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},lt=null,_t={},m={},_=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,D=null,O=null,tt=new Xt(0,0,0),w=0,I=!1,et=null,it=null,N=null,Y=null,j=null,at.set(0,0,n.canvas.width,n.canvas.height),xt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),c.reset(),h.reset()}return{buffers:{color:o,depth:c,stencil:h},enable:Et,disable:me,bindFramebuffer:Pt,drawBuffers:V,useProgram:$e,setBlending:zt,setMaterial:le,setFlipSided:ne,setCullFace:re,setLineWidth:ke,setPolygonOffset:L,setScissorTest:S,activeTexture:Q,bindTexture:nt,unbindTexture:ct,compressedTexImage2D:ot,compressedTexImage3D:Kt,texImage2D:ce,texImage3D:Ct,updateUBOMapping:fe,uniformBlockBinding:qt,texStorage2D:ut,texStorage3D:He,texSubImage2D:Bt,texSubImage3D:ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Yt,scissor:Mt,viewport:At,reset:xe}}function sx(n,t,e,i,s,r,a){let o=s.isWebGL2,c=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,h=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new Jt,d=new WeakMap,f,m=new WeakMap,_=!1;try{_=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function v(L,S){return _?new OffscreenCanvas(L,S):Po("canvas")}function g(L,S,Q,nt){let ct=1,ot=ke(L);if((ot.width>nt||ot.height>nt)&&(ct=nt/Math.max(ot.width,ot.height)),ct<1||S===!0)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let Kt=S?tl:Math.floor,Bt=Kt(ct*ot.width),ft=Kt(ct*ot.height);f===void 0&&(f=v(Bt,ft));let yt=Q?v(Bt,ft):f;return yt.width=Bt,yt.height=ft,yt.getContext("2d").drawImage(L,0,0,Bt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Bt+"x"+ft+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function p(L){let S=ke(L);return qc(S.width)&&qc(S.height)}function C(L){return o?!1:L.wrapS!==ti||L.wrapT!==ti||L.minFilter!==qe&&L.minFilter!==Sn}function b(L,S){return L.generateMipmaps&&S&&L.minFilter!==qe&&L.minFilter!==Sn}function P(L){n.generateMipmap(L)}function R(L,S,Q,nt,ct=!1){if(o===!1)return S;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot=S;if(S===n.RED&&(Q===n.FLOAT&&(ot=n.R32F),Q===n.HALF_FLOAT&&(ot=n.R16F),Q===n.UNSIGNED_BYTE&&(ot=n.R8)),S===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ot=n.R8UI),Q===n.UNSIGNED_SHORT&&(ot=n.R16UI),Q===n.UNSIGNED_INT&&(ot=n.R32UI),Q===n.BYTE&&(ot=n.R8I),Q===n.SHORT&&(ot=n.R16I),Q===n.INT&&(ot=n.R32I)),S===n.RG&&(Q===n.FLOAT&&(ot=n.RG32F),Q===n.HALF_FLOAT&&(ot=n.RG16F),Q===n.UNSIGNED_BYTE&&(ot=n.RG8)),S===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Q===n.UNSIGNED_INT&&(ot=n.RG32UI),Q===n.BYTE&&(ot=n.RG8I),Q===n.SHORT&&(ot=n.RG16I),Q===n.INT&&(ot=n.RG32I)),S===n.RGBA){let Kt=ct?To:Se.getTransfer(nt);Q===n.FLOAT&&(ot=n.RGBA32F),Q===n.HALF_FLOAT&&(ot=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ot=Kt===De?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function F(L,S,Q){return b(L,Q)===!0||L.isFramebufferTexture&&L.minFilter!==qe&&L.minFilter!==Sn?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function D(L){return L===qe||L===gc||L===Sr?n.NEAREST:n.LINEAR}function O(L){let S=L.target;S.removeEventListener("dispose",O),w(S),S.isVideoTexture&&d.delete(S)}function tt(L){let S=L.target;S.removeEventListener("dispose",tt),et(S)}function w(L){let S=i.get(L);if(S.__webglInit===void 0)return;let Q=L.source,nt=m.get(Q);if(nt){let ct=nt[S.__cacheKey];ct.usedTimes--,ct.usedTimes===0&&I(L),Object.keys(nt).length===0&&m.delete(Q)}i.remove(L)}function I(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let Q=L.source,nt=m.get(Q);delete nt[S.__cacheKey],a.memory.textures--}function et(L){let S=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ct=0;ct<S.__webglFramebuffer[nt].length;ct++)n.deleteFramebuffer(S.__webglFramebuffer[nt][ct]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=L.textures;for(let nt=0,ct=Q.length;nt<ct;nt++){let ot=i.get(Q[nt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(Q[nt])}i.remove(L)}let it=0;function N(){it=0}function Y(){let L=it;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),it+=1,L}function j(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function U(L,S){let Q=i.get(L);if(L.isVideoTexture&&ne(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{xt(Q,L,S);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+S)}function G(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){xt(Q,L,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+S)}function Z(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){xt(Q,L,S);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+S)}function st(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){Gt(Q,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+S)}let lt={[$a]:n.REPEAT,[ti]:n.CLAMP_TO_EDGE,[Ja]:n.MIRRORED_REPEAT},_t={[qe]:n.NEAREST,[gc]:n.NEAREST_MIPMAP_NEAREST,[Sr]:n.NEAREST_MIPMAP_LINEAR,[Sn]:n.LINEAR,[ha]:n.LINEAR_MIPMAP_NEAREST,[us]:n.LINEAR_MIPMAP_LINEAR},Ut={[af]:n.NEVER,[ff]:n.ALWAYS,[lf]:n.LESS,[Jh]:n.LEQUAL,[cf]:n.EQUAL,[df]:n.GEQUAL,[hf]:n.GREATER,[uf]:n.NOTEQUAL};function W(L,S,Q){if(S.type===Ai&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Sn||S.magFilter===ha||S.magFilter===Sr||S.magFilter===us||S.minFilter===Sn||S.minFilter===ha||S.minFilter===Sr||S.minFilter===us)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(n.texParameteri(L,n.TEXTURE_WRAP_S,lt[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,lt[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,lt[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,_t[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,_t[S.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==ti||S.wrapT!==ti)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,D(S.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,D(S.minFilter)),S.minFilter!==qe&&S.minFilter!==Sn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,Ut[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===qe||S.minFilter!==Sr&&S.minFilter!==us||S.type===Ai&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Dr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function at(L,S){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",O));let nt=S.source,ct=m.get(nt);ct===void 0&&(ct={},m.set(nt,ct));let ot=j(S);if(ot!==L.__cacheKey){ct[ot]===void 0&&(ct[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ct[ot].usedTimes++;let Kt=ct[L.__cacheKey];Kt!==void 0&&(ct[L.__cacheKey].usedTimes--,Kt.usedTimes===0&&I(S)),L.__cacheKey=ot,L.__webglTexture=ct[ot].texture}return Q}function xt(L,S,Q){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let ct=at(L,S),ot=S.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+Q);let Kt=i.get(ot);if(ot.version!==Kt.__version||ct===!0){e.activeTexture(n.TEXTURE0+Q);let Bt=Se.getPrimaries(Se.workingColorSpace),ft=S.colorSpace===Oi?null:Se.getPrimaries(S.colorSpace),yt=S.colorSpace===Oi||Bt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Yt=C(S)&&p(S.image)===!1,ut=g(S.image,Yt,!1,s.maxTextureSize);ut=re(S,ut);let He=p(ut)||o,ce=r.convert(S.format,S.colorSpace),Ct=r.convert(S.type),Mt=R(S.internalFormat,ce,Ct,S.colorSpace,S.isVideoTexture);W(nt,S,He);let At,fe=S.mipmaps,qt=o&&S.isVideoTexture!==!0&&Mt!==Zh,xe=Kt.__version===void 0||ct===!0,B=ot.dataReady,mt=F(S,ut,He);if(S.isDepthTexture)Mt=n.DEPTH_COMPONENT,o?S.type===Ai?Mt=n.DEPTH_COMPONENT32F:S.type===ki?Mt=n.DEPTH_COMPONENT24:S.type===fs?Mt=n.DEPTH24_STENCIL8:Mt=n.DEPTH_COMPONENT16:S.type===Ai&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ps&&Mt===n.DEPTH_COMPONENT&&S.type!==Dl&&S.type!==ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=ki,Ct=r.convert(S.type)),S.format===sr&&Mt===n.DEPTH_COMPONENT&&(Mt=n.DEPTH_STENCIL,S.type!==fs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=fs,Ct=r.convert(S.type))),xe&&(qt?e.texStorage2D(n.TEXTURE_2D,1,Mt,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,Mt,ut.width,ut.height,0,ce,Ct,null));else if(S.isDataTexture)if(fe.length>0&&He){qt&&xe&&e.texStorage2D(n.TEXTURE_2D,mt,Mt,fe[0].width,fe[0].height);for(let X=0,dt=fe.length;X<dt;X++)At=fe[X],qt?B&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ce,Ct,At.data):e.texImage2D(n.TEXTURE_2D,X,Mt,At.width,At.height,0,ce,Ct,At.data);S.generateMipmaps=!1}else qt?(xe&&e.texStorage2D(n.TEXTURE_2D,mt,Mt,ut.width,ut.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,ce,Ct,ut.data)):e.texImage2D(n.TEXTURE_2D,0,Mt,ut.width,ut.height,0,ce,Ct,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Mt,fe[0].width,fe[0].height,ut.depth);for(let X=0,dt=fe.length;X<dt;X++)At=fe[X],S.format!==ei?ce!==null?qt?B&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,ut.depth,ce,At.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,Mt,At.width,At.height,ut.depth,0,At.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,At.width,At.height,ut.depth,ce,Ct,At.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,Mt,At.width,At.height,ut.depth,0,ce,Ct,At.data)}else{qt&&xe&&e.texStorage2D(n.TEXTURE_2D,mt,Mt,fe[0].width,fe[0].height);for(let X=0,dt=fe.length;X<dt;X++)At=fe[X],S.format!==ei?ce!==null?qt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ce,At.data):e.compressedTexImage2D(n.TEXTURE_2D,X,Mt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,At.width,At.height,ce,Ct,At.data):e.texImage2D(n.TEXTURE_2D,X,Mt,At.width,At.height,0,ce,Ct,At.data)}else if(S.isDataArrayTexture)qt?(xe&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,Mt,ut.width,ut.height,ut.depth),B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,ce,Ct,ut.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,ut.width,ut.height,ut.depth,0,ce,Ct,ut.data);else if(S.isData3DTexture)qt?(xe&&e.texStorage3D(n.TEXTURE_3D,mt,Mt,ut.width,ut.height,ut.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,ce,Ct,ut.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,ut.width,ut.height,ut.depth,0,ce,Ct,ut.data);else if(S.isFramebufferTexture){if(xe)if(qt)e.texStorage2D(n.TEXTURE_2D,mt,Mt,ut.width,ut.height);else{let X=ut.width,dt=ut.height;for(let gt=0;gt<mt;gt++)e.texImage2D(n.TEXTURE_2D,gt,Mt,X,dt,0,ce,Ct,null),X>>=1,dt>>=1}}else if(fe.length>0&&He){if(qt&&xe){let X=ke(fe[0]);e.texStorage2D(n.TEXTURE_2D,mt,Mt,X.width,X.height)}for(let X=0,dt=fe.length;X<dt;X++)At=fe[X],qt?B&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,ce,Ct,At):e.texImage2D(n.TEXTURE_2D,X,Mt,ce,Ct,At);S.generateMipmaps=!1}else if(qt){if(xe){let X=ke(ut);e.texStorage2D(n.TEXTURE_2D,mt,Mt,X.width,X.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ce,Ct,ut)}else e.texImage2D(n.TEXTURE_2D,0,Mt,ce,Ct,ut);b(S,He)&&P(nt),Kt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Gt(L,S,Q){if(S.image.length!==6)return;let nt=at(L,S),ct=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Q);let ot=i.get(ct);if(ct.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+Q);let Kt=Se.getPrimaries(Se.workingColorSpace),Bt=S.colorSpace===Oi?null:Se.getPrimaries(S.colorSpace),ft=S.colorSpace===Oi||Kt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Yt=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let X=0;X<6;X++)!yt&&!Yt?ut[X]=g(S.image[X],!1,!0,s.maxCubemapSize):ut[X]=Yt?S.image[X].image:S.image[X],ut[X]=re(S,ut[X]);let He=ut[0],ce=p(He)||o,Ct=r.convert(S.format,S.colorSpace),Mt=r.convert(S.type),At=R(S.internalFormat,Ct,Mt,S.colorSpace),fe=o&&S.isVideoTexture!==!0,qt=ot.__version===void 0||nt===!0,xe=ct.dataReady,B=F(S,He,ce);W(n.TEXTURE_CUBE_MAP,S,ce);let mt;if(yt){fe&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,B,At,He.width,He.height);for(let X=0;X<6;X++){mt=ut[X].mipmaps;for(let dt=0;dt<mt.length;dt++){let gt=mt[dt];S.format!==ei?Ct!==null?fe?xe&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt,0,0,gt.width,gt.height,Ct,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt,At,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):fe?xe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt,0,0,gt.width,gt.height,Ct,Mt,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt,At,gt.width,gt.height,0,Ct,Mt,gt.data)}}}else{if(mt=S.mipmaps,fe&&qt){mt.length>0&&B++;let X=ke(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,B,At,X.width,X.height)}for(let X=0;X<6;X++)if(Yt){fe?xe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ut[X].width,ut[X].height,Ct,Mt,ut[X].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,ut[X].width,ut[X].height,0,Ct,Mt,ut[X].data);for(let dt=0;dt<mt.length;dt++){let he=mt[dt].image[X].image;fe?xe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt+1,0,0,he.width,he.height,Ct,Mt,he.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt+1,At,he.width,he.height,0,Ct,Mt,he.data)}}else{fe?xe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,Ct,Mt,ut[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,At,Ct,Mt,ut[X]);for(let dt=0;dt<mt.length;dt++){let gt=mt[dt];fe?xe&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt+1,0,0,Ct,Mt,gt.image[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,dt+1,At,Ct,Mt,gt.image[X])}}}b(S,ce)&&P(n.TEXTURE_CUBE_MAP),ot.__version=ct.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function bt(L,S,Q,nt,ct,ot){let Kt=r.convert(Q.format,Q.colorSpace),Bt=r.convert(Q.type),ft=R(Q.internalFormat,Kt,Bt,Q.colorSpace);if(!i.get(S).__hasExternalTextures){let Yt=Math.max(1,S.width>>ot),ut=Math.max(1,S.height>>ot);ct===n.TEXTURE_3D||ct===n.TEXTURE_2D_ARRAY?e.texImage3D(ct,ot,ft,Yt,ut,S.depth,0,Kt,Bt,null):e.texImage2D(ct,ot,ft,Yt,ut,0,Kt,Bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),le(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ct,i.get(Q).__webglTexture,0,zt(S)):(ct===n.TEXTURE_2D||ct>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ct<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ct,i.get(Q).__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Et(L,S,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer&&!S.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Q||le(S)){let ct=S.depthTexture;ct&&ct.isDepthTexture&&(ct.type===Ai?nt=n.DEPTH_COMPONENT32F:ct.type===ki&&(nt=n.DEPTH_COMPONENT24));let ot=zt(S);le(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,nt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,nt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(S.depthBuffer&&S.stencilBuffer){let nt=zt(S);Q&&le(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):le(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let nt=S.textures;for(let ct=0;ct<nt.length;ct++){let ot=nt[ct],Kt=r.convert(ot.format,ot.colorSpace),Bt=r.convert(ot.type),ft=R(ot.internalFormat,Kt,Bt,ot.colorSpace),yt=zt(S);Q&&le(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ft,S.width,S.height):le(S)?c.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function me(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let nt=i.get(S.depthTexture).__webglTexture,ct=zt(S);if(S.depthTexture.format===ps)le(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===sr)le(S)?c.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,ct):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Pt(L){let S=i.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");me(S.__webglFramebuffer,L)}else if(Q){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]=n.createRenderbuffer(),Et(S.__webglDepthbuffer[nt],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),Et(S.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function V(L,S,Q){let nt=i.get(L);S!==void 0&&bt(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Pt(L)}function $e(L){let S=L.texture,Q=i.get(L),nt=i.get(S);L.addEventListener("dispose",tt);let ct=L.textures,ot=L.isWebGLCubeRenderTarget===!0,Kt=ct.length>1,Bt=p(L)||o;if(Kt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++),ot){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let yt=0;yt<S.mipmaps.length;yt++)Q.__webglFramebuffer[ft][yt]=n.createFramebuffer()}else Q.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Kt)if(s.drawBuffers)for(let ft=0,yt=ct.length;ft<yt;ft++){let Yt=i.get(ct[ft]);Yt.__webglTexture===void 0&&(Yt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&le(L)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<ct.length;ft++){let yt=ct[ft];Q.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Yt=r.convert(yt.format,yt.colorSpace),ut=r.convert(yt.type),He=R(yt.internalFormat,Yt,ut,yt.colorSpace,L.isXRRenderTarget===!0),ce=zt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,He,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Et(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),W(n.TEXTURE_CUBE_MAP,S,Bt);for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)bt(Q.__webglFramebuffer[ft][yt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else bt(Q.__webglFramebuffer[ft],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);b(S,Bt)&&P(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let ft=0,yt=ct.length;ft<yt;ft++){let Yt=ct[ft],ut=i.get(Yt);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),W(n.TEXTURE_2D,Yt,Bt),bt(Q.__webglFramebuffer,L,Yt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),b(Yt,Bt)&&P(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?ft=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,nt.__webglTexture),W(ft,S,Bt),o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)bt(Q.__webglFramebuffer[yt],L,S,n.COLOR_ATTACHMENT0,ft,yt);else bt(Q.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,ft,0);b(S,Bt)&&P(ft),e.unbindTexture()}L.depthBuffer&&Pt(L)}function Lt(L){let S=p(L)||o,Q=L.textures;for(let nt=0,ct=Q.length;nt<ct;nt++){let ot=Q[nt];if(b(ot,S)){let Kt=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Bt=i.get(ot).__webglTexture;e.bindTexture(Kt,Bt),P(Kt),e.unbindTexture()}}}function Wt(L){if(o&&L.samples>0&&le(L)===!1){let S=L.textures,Q=L.width,nt=L.height,ct=n.COLOR_BUFFER_BIT,ot=[],Kt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(L),ft=S.length>1;if(ft)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){ot.push(n.COLOR_ATTACHMENT0+yt),L.depthBuffer&&ot.push(Kt);let Yt=Bt.__ignoreDepthValues!==void 0?Bt.__ignoreDepthValues:!1;if(Yt===!1&&(L.depthBuffer&&(ct|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ct|=n.STENCIL_BUFFER_BIT)),ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[yt]),Yt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Kt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Kt])),ft){let ut=i.get(S[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,Q,nt,0,0,Q,nt,ct,n.NEAREST),h&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[yt]);let Yt=i.get(S[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Yt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}}function zt(L){return Math.min(s.maxSamples,L.samples)}function le(L){let S=i.get(L);return o&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ne(L){let S=a.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function re(L,S){let Q=L.colorSpace,nt=L.format,ct=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===ja||Q!==Zi&&Q!==Oi&&(Se.getTransfer(Q)===De?o===!1?t.has("EXT_sRGB")===!0&&nt===ei?(L.format=ja,L.minFilter=Sn,L.generateMipmaps=!1):S=Io.sRGBToLinear(S):(nt!==ei||ct!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function ke(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=N,this.setTexture2D=U,this.setTexture2DArray=G,this.setTexture3D=Z,this.setTextureCube=st,this.rebindTextures=V,this.setupRenderTarget=$e,this.updateRenderTargetMipmap=Lt,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=Pt,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=le}function rx(n,t,e){let i=e.isWebGL2;function s(r,a=Oi){let o,c=Se.getTransfer(a);if(r===Gi)return n.UNSIGNED_BYTE;if(r===Gh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Wh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===$d)return n.BYTE;if(r===Jd)return n.SHORT;if(r===Dl)return n.UNSIGNED_SHORT;if(r===Vh)return n.INT;if(r===ki)return n.UNSIGNED_INT;if(r===Ai)return n.FLOAT;if(r===Dr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Kd)return n.ALPHA;if(r===ei)return n.RGBA;if(r===jd)return n.LUMINANCE;if(r===Qd)return n.LUMINANCE_ALPHA;if(r===ps)return n.DEPTH_COMPONENT;if(r===sr)return n.DEPTH_STENCIL;if(r===ja)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===tf)return n.RED;if(r===Xh)return n.RED_INTEGER;if(r===ef)return n.RG;if(r===Yh)return n.RG_INTEGER;if(r===qh)return n.RGBA_INTEGER;if(r===ua||r===da||r===fa||r===pa)if(c===De)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ua)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===da)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===fa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===pa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ua)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===da)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===fa)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===pa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===xc||r===_c||r===yc||r===vc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===xc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===_c)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===yc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===vc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Zh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Mc||r===bc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Mc)return c===De?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===bc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ec||r===Sc||r===wc||r===Ac||r===Tc||r===Cc||r===Rc||r===Fc||r===Pc||r===Ic||r===Dc||r===Lc||r===zc||r===Nc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Ec)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Sc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===wc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Ac)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Tc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Cc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Rc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Fc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Pc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Ic)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Dc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Lc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===zc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Nc)return c===De?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ma||r===Uc||r===Bc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ma)return c===De?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Uc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Bc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===nf||r===Oc||r===kc||r===Hc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ma)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Oc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===kc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Hc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===fs?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var fl=class extends bn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Re=class extends fn{constructor(){super(),this.isGroup=!0,this.type="Group"}},ox={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Re,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Re,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new k,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new k),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Re,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new k,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new k),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,c=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(h,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=h.joints["index-finger-tip"],d=h.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,_=.005;h.inputState.pinching&&f>m+_?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=m-_&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else c!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(c.matrix.fromArray(r.transform.matrix),c.matrix.decompose(c.position,c.rotation,c.scale),c.matrixWorldNeedsUpdate=!0,r.linearVelocity?(c.hasLinearVelocity=!0,c.linearVelocity.copy(r.linearVelocity)):c.hasLinearVelocity=!1,r.angularVelocity?(c.hasAngularVelocity=!0,c.angularVelocity.copy(r.angularVelocity)):c.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(ox)))}return o!==null&&(o.visible=s!==null),c!==null&&(c.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Re;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},ax=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,lx=`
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

}`,pl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Bn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new pi({extensions:{fragDepth:!0},vertexShader:ax,fragmentShader:lx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Oe(new or(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},ml=class extends Yi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",c=1,h=null,u=null,d=null,f=null,m=null,_=null,v=new pl,g=e.getContextAttributes(),p=null,C=null,b=[],P=[],R=new Jt,F=null,D=new bn;D.layers.enable(1),D.viewport=new sn;let O=new bn;O.layers.enable(2),O.viewport=new sn;let tt=[D,O],w=new fl;w.layers.enable(1),w.layers.enable(2);let I=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let at=b[W];return at===void 0&&(at=new Ir,b[W]=at),at.getTargetRaySpace()},this.getControllerGrip=function(W){let at=b[W];return at===void 0&&(at=new Ir,b[W]=at),at.getGripSpace()},this.getHand=function(W){let at=b[W];return at===void 0&&(at=new Ir,b[W]=at),at.getHandSpace()};function it(W){let at=P.indexOf(W.inputSource);if(at===-1)return;let xt=b[at];xt!==void 0&&(xt.update(W.inputSource,W.frame,h||a),xt.dispatchEvent({type:W.type,data:W.inputSource}))}function N(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<b.length;W++){let at=P[W];at!==null&&(P[W]=null,b[W].disconnect(at))}I=null,et=null,v.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,C=null,Ut.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return _},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",N),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let at={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Ci(m.framebufferWidth,m.framebufferHeight,{format:ei,type:Gi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,xt=null,Gt=null;g.depth&&(Gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?sr:ps,xt=g.stencil?fs:ki);let bt={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Ci(f.textureWidth,f.textureHeight,{format:ei,type:Gi,depthTexture:new Vo(f.textureWidth,f.textureHeight,xt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Et=t.properties.get(C);Et.__ignoreDepthValues=f.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(c),h=null,a=await s.requestReferenceSpace(o),Ut.setContext(s),Ut.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Y(W){for(let at=0;at<W.removed.length;at++){let xt=W.removed[at],Gt=P.indexOf(xt);Gt>=0&&(P[Gt]=null,b[Gt].disconnect(xt))}for(let at=0;at<W.added.length;at++){let xt=W.added[at],Gt=P.indexOf(xt);if(Gt===-1){for(let Et=0;Et<b.length;Et++)if(Et>=P.length){P.push(xt),Gt=Et;break}else if(P[Et]===null){P[Et]=xt,Gt=Et;break}if(Gt===-1)break}let bt=b[Gt];bt&&bt.connect(xt)}}let j=new k,U=new k;function G(W,at,xt){j.setFromMatrixPosition(at.matrixWorld),U.setFromMatrixPosition(xt.matrixWorld);let Gt=j.distanceTo(U),bt=at.projectionMatrix.elements,Et=xt.projectionMatrix.elements,me=bt[14]/(bt[10]-1),Pt=bt[14]/(bt[10]+1),V=(bt[9]+1)/bt[5],$e=(bt[9]-1)/bt[5],Lt=(bt[8]-1)/bt[0],Wt=(Et[8]+1)/Et[0],zt=me*Lt,le=me*Wt,ne=Gt/(-Lt+Wt),re=ne*-Lt;at.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(re),W.translateZ(ne),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let ke=me+ne,L=Pt+ne,S=zt-re,Q=le+(Gt-re),nt=V*Pt/L*ke,ct=$e*Pt/L*ke;W.projectionMatrix.makePerspective(S,Q,nt,ct,ke,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function Z(W,at){at===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(at.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;v.texture!==null&&(W.near=v.depthNear,W.far=v.depthFar),w.near=O.near=D.near=W.near,w.far=O.far=D.far=W.far,(I!==w.near||et!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,et=w.far,D.near=I,D.far=et,O.near=I,O.far=et,D.updateProjectionMatrix(),O.updateProjectionMatrix(),W.updateProjectionMatrix());let at=W.parent,xt=w.cameras;Z(w,at);for(let Gt=0;Gt<xt.length;Gt++)Z(xt[Gt],at);xt.length===2?G(w,D,O):w.projectionMatrix.copy(D.projectionMatrix),st(W,w,at)};function st(W,at,xt){xt===null?W.matrix.copy(at.matrixWorld):(W.matrix.copy(xt.matrixWorld),W.matrix.invert(),W.matrix.multiply(at.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qa*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return c},this.setFoveation=function(W){c=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null};let lt=null;function _t(W,at){if(u=at.getViewerPose(h||a),_=at,u!==null){let xt=u.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Gt=!1;xt.length!==w.cameras.length&&(w.cameras.length=0,Gt=!0);for(let Et=0;Et<xt.length;Et++){let me=xt[Et],Pt=null;if(m!==null)Pt=m.getViewport(me);else{let $e=d.getViewSubImage(f,me);Pt=$e.viewport,Et===0&&(t.setRenderTargetTextures(C,$e.colorTexture,f.ignoreDepthValues?void 0:$e.depthStencilTexture),t.setRenderTarget(C))}let V=tt[Et];V===void 0&&(V=new bn,V.layers.enable(Et),V.viewport=new sn,tt[Et]=V),V.matrix.fromArray(me.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(me.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Pt.x,Pt.y,Pt.width,Pt.height),Et===0&&(w.matrix.copy(V.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Gt===!0&&w.cameras.push(V)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let Et=d.getDepthInformation(xt[0]);Et&&Et.isValid&&Et.texture&&v.init(t,Et,s.renderState)}}for(let xt=0;xt<b.length;xt++){let Gt=P[xt],bt=b[xt];Gt!==null&&bt!==void 0&&bt.update(Gt,at,h||a)}v.render(t,w),lt&&lt(W,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),_=null}let Ut=new eu;Ut.setAnimationLoop(_t),this.setAnimationLoop=function(W){lt=W},this.dispose=function(){}}},as=new fi,cx=new Ve;function hx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,tu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,b,P){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,P)):p.isMeshMatcapMaterial?(r(g,p),_(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?c(g,p,C,b):p.isSpriteMaterial?h(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===An&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===An&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),b=C.envMap,P=C.envMapRotation;if(b&&(g.envMap.value=b,as.copy(P),as.x*=-1,as.y*=-1,as.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(as.y*=-1,as.z*=-1),g.envMapRotation.value.setFromMatrix4(cx.makeRotationFromEuler(as)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*R,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function c(g,p,C,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function h(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===An&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function _(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function ux(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function c(C,b){let P=b.program;i.uniformBlockBinding(C,P)}function h(C,b){let P=s[C.id];P===void 0&&(_(C),P=u(C),s[C.id]=P,C.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(C,R);let F=t.render.frame;r[C.id]!==F&&(f(C),r[C.id]=F)}function u(C){let b=d();C.__bindingPointIndex=b;let P=n.createBuffer(),R=C.__size,F=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,R,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,P),P}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let b=s[C.id],P=C.uniforms,R=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let F=0,D=P.length;F<D;F++){let O=Array.isArray(P[F])?P[F]:[P[F]];for(let tt=0,w=O.length;tt<w;tt++){let I=O[tt];if(m(I,F,tt,R)===!0){let et=I.__offset,it=Array.isArray(I.value)?I.value:[I.value],N=0;for(let Y=0;Y<it.length;Y++){let j=it[Y],U=v(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,et+N,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,N),N+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,et,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(C,b,P,R){let F=C.value,D=b+"_"+P;if(R[D]===void 0)return typeof F=="number"||typeof F=="boolean"?R[D]=F:R[D]=F.clone(),!0;{let O=R[D];if(typeof F=="number"||typeof F=="boolean"){if(O!==F)return R[D]=F,!0}else if(O.equals(F)===!1)return O.copy(F),!0}return!1}function _(C){let b=C.uniforms,P=0,R=16;for(let D=0,O=b.length;D<O;D++){let tt=Array.isArray(b[D])?b[D]:[b[D]];for(let w=0,I=tt.length;w<I;w++){let et=tt[w],it=Array.isArray(et.value)?et.value:[et.value];for(let N=0,Y=it.length;N<Y;N++){let j=it[N],U=v(j),G=P%R;G!==0&&R-G<U.boundary&&(P+=R-G),et.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=P,P+=U.storage}}}let F=P%R;return F>0&&(P+=R-F),C.__size=P,C.__cache={},this}function v(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function g(C){let b=C.target;b.removeEventListener("dispose",g);let P=a.indexOf(b.__bindingPointIndex);a.splice(P,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:c,update:h,dispose:p}}var ar=class{constructor(t={}){let{canvas:e=mf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:c=!0,preserveDrawingBuffer:h=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),_=new Int32Array(4),v=null,g=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let b=this,P=!1,R=0,F=0,D=null,O=-1,tt=null,w=new sn,I=new sn,et=null,it=new Xt(0),N=0,Y=e.width,j=e.height,U=1,G=null,Z=null,st=new sn(0,0,Y,j),lt=new sn(0,0,Y,j),_t=!1,Ut=new Nr,W=!1,at=!1,xt=null,Gt=new Ve,bt=new Jt,Et=new k,me={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Pt(){return D===null?U:1}let V=i;function $e(A,H){for(let $=0;$<A.length;$++){let K=A[$],q=e.getContext(K,H);if(q!==null)return q}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:c,preserveDrawingBuffer:h,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Fl}`),e.addEventListener("webglcontextlost",xe,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",mt,!1),V===null){let H=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&H.shift(),V=$e(H,A),V===null)throw $e(H)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Lt,Wt,zt,le,ne,re,ke,L,S,Q,nt,ct,ot,Kt,Bt,ft,yt,Yt,ut,He,ce,Ct,Mt,At;function fe(){Lt=new T0(V),Wt=new M0(V,Lt,t),Lt.init(Wt),Ct=new rx(V,Lt,Wt),zt=new ix(V,Lt,Wt),le=new F0(V),ne=new Xg,re=new sx(V,Lt,zt,ne,Wt,Ct,le),ke=new E0(b),L=new A0(b),S=new Nf(V,Wt),Mt=new y0(V,Lt,S,Wt),Q=new C0(V,S,le,Mt),nt=new L0(V,Q,S,le),ut=new D0(V,Wt,re),ft=new b0(ne),ct=new Wg(b,ke,L,Lt,Wt,Mt,ft),ot=new hx(b,ne),Kt=new qg,Bt=new Qg(Lt,Wt),Yt=new _0(b,ke,L,zt,nt,f,c),yt=new nx(b,nt,Wt),At=new ux(V,le,Wt,zt),He=new v0(V,Lt,le,Wt),ce=new R0(V,Lt,le,Wt),le.programs=ct.programs,b.capabilities=Wt,b.extensions=Lt,b.properties=ne,b.renderLists=Kt,b.shadowMap=yt,b.state=zt,b.info=le}fe();let qt=new ml(b,V);this.xr=qt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let A=Lt.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Lt.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(A){A!==void 0&&(U=A,this.setSize(Y,j,!1))},this.getSize=function(A){return A.set(Y,j)},this.setSize=function(A,H,$=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,j=H,e.width=Math.floor(A*U),e.height=Math.floor(H*U),$===!0&&(e.style.width=A+"px",e.style.height=H+"px"),this.setViewport(0,0,A,H)},this.getDrawingBufferSize=function(A){return A.set(Y*U,j*U).floor()},this.setDrawingBufferSize=function(A,H,$){Y=A,j=H,U=$,e.width=Math.floor(A*$),e.height=Math.floor(H*$),this.setViewport(0,0,A,H)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(st)},this.setViewport=function(A,H,$,K){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,H,$,K),zt.viewport(w.copy(st).multiplyScalar(U).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,H,$,K){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,H,$,K),zt.scissor(I.copy(lt).multiplyScalar(U).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(A){zt.setScissorTest(_t=A)},this.setOpaqueSort=function(A){G=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(Yt.getClearColor())},this.setClearColor=function(){Yt.setClearColor.apply(Yt,arguments)},this.getClearAlpha=function(){return Yt.getClearAlpha()},this.setClearAlpha=function(){Yt.setClearAlpha.apply(Yt,arguments)},this.clear=function(A=!0,H=!0,$=!0){let K=0;if(A){let q=!1;if(D!==null){let vt=D.texture.format;q=vt===qh||vt===Yh||vt===Xh}if(q){let vt=D.texture.type,wt=vt===Gi||vt===ki||vt===Dl||vt===fs||vt===Gh||vt===Wh,Nt=Yt.getClearColor(),Ot=Yt.getClearAlpha(),se=Nt.r,Zt=Nt.g,jt=Nt.b;wt?(m[0]=se,m[1]=Zt,m[2]=jt,m[3]=Ot,V.clearBufferuiv(V.COLOR,0,m)):(_[0]=se,_[1]=Zt,_[2]=jt,_[3]=Ot,V.clearBufferiv(V.COLOR,0,_))}else K|=V.COLOR_BUFFER_BIT}H&&(K|=V.DEPTH_BUFFER_BIT),$&&(K|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",xe,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Kt.dispose(),Bt.dispose(),ne.dispose(),ke.dispose(),L.dispose(),nt.dispose(),Mt.dispose(),At.dispose(),ct.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",ln),qt.removeEventListener("sessionend",ye),xt&&(xt.dispose(),xt=null),Xe.stop()};function xe(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=le.autoReset,H=yt.enabled,$=yt.autoUpdate,K=yt.needsUpdate,q=yt.type;fe(),le.autoReset=A,yt.enabled=H,yt.autoUpdate=$,yt.needsUpdate=K,yt.type=q}function mt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function X(A){let H=A.target;H.removeEventListener("dispose",X),dt(H)}function dt(A){gt(A),ne.remove(A)}function gt(A){let H=ne.get(A).programs;H!==void 0&&(H.forEach(function($){ct.releaseProgram($)}),A.isShaderMaterial&&ct.releaseShaderCache(A))}this.renderBufferDirect=function(A,H,$,K,q,vt){H===null&&(H=me);let wt=q.isMesh&&q.matrixWorld.determinant()<0,Nt=oa(A,H,$,K,q);zt.setMaterial(K,wt);let Ot=$.index,se=1;if(K.wireframe===!0){if(Ot=Q.getWireframeAttribute($),Ot===void 0)return;se=2}let Zt=$.drawRange,jt=$.attributes.position,Ne=Zt.start*se,cn=(Zt.start+Zt.count)*se;vt!==null&&(Ne=Math.max(Ne,vt.start*se),cn=Math.min(cn,(vt.start+vt.count)*se)),Ot!==null?(Ne=Math.max(Ne,0),cn=Math.min(cn,Ot.count)):jt!=null&&(Ne=Math.max(Ne,0),cn=Math.min(cn,jt.count));let Ue=cn-Ne;if(Ue<0||Ue===1/0)return;Mt.setup(q,K,Nt,$,Ot);let Vt,Pe=He;if(Ot!==null&&(Vt=S.get(Ot),Pe=ce,Pe.setIndex(Vt)),q.isMesh)K.wireframe===!0?(zt.setLineWidth(K.wireframeLinewidth*Pt()),Pe.setMode(V.LINES)):Pe.setMode(V.TRIANGLES);else if(q.isLine){let kt=K.linewidth;kt===void 0&&(kt=1),zt.setLineWidth(kt*Pt()),q.isLineSegments?Pe.setMode(V.LINES):q.isLineLoop?Pe.setMode(V.LINE_LOOP):Pe.setMode(V.LINE_STRIP)}else q.isPoints?Pe.setMode(V.POINTS):q.isSprite&&Pe.setMode(V.TRIANGLES);if(q.isBatchedMesh)Pe.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)Pe.renderInstances(Ne,Ue,q.count);else if($.isInstancedBufferGeometry){let kt=$._maxInstanceCount!==void 0?$._maxInstanceCount:1/0,Qi=Math.min($.instanceCount,kt);Pe.renderInstances(Ne,Ue,Qi)}else Pe.render(Ne,Ue)};function he(A,H,$){A.transparent===!0&&A.side===wi&&A.forceSinglePass===!1?(A.side=An,A.needsUpdate=!0,Ts(A,H,$),A.side=Xi,A.needsUpdate=!0,Ts(A,H,$),A.side=wi):Ts(A,H,$)}this.compile=function(A,H,$=null){$===null&&($=A),g=Bt.get($),g.init(),C.push(g),$.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),A!==$&&A.traverseVisible(function(q){q.isLight&&q.layers.test(H.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights(b._useLegacyLights);let K=new Set;return A.traverse(function(q){let vt=q.material;if(vt)if(Array.isArray(vt))for(let wt=0;wt<vt.length;wt++){let Nt=vt[wt];he(Nt,$,q),K.add(Nt)}else he(vt,$,q),K.add(vt)}),C.pop(),g=null,K},this.compileAsync=function(A,H,$=null){let K=this.compile(A,H,$);return new Promise(q=>{function vt(){if(K.forEach(function(wt){ne.get(wt).currentProgram.isReady()&&K.delete(wt)}),K.size===0){q(A);return}setTimeout(vt,10)}Lt.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let be=null;function ze(A){be&&be(A)}function ln(){Xe.stop()}function ye(){Xe.start()}let Xe=new eu;Xe.setAnimationLoop(ze),typeof self!="undefined"&&Xe.setContext(self),this.setAnimationLoop=function(A){be=A,qt.setAnimationLoop(A),A===null?Xe.stop():Xe.start()},qt.addEventListener("sessionstart",ln),qt.addEventListener("sessionend",ye),this.render=function(A,H){if(H!==void 0&&H.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),H.parent===null&&H.matrixWorldAutoUpdate===!0&&H.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(H),H=qt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,H,D),g=Bt.get(A,C.length),g.init(),C.push(g),Gt.multiplyMatrices(H.projectionMatrix,H.matrixWorldInverse),Ut.setFromProjectionMatrix(Gt),at=this.localClippingEnabled,W=ft.init(this.clippingPlanes,at),v=Kt.get(A,p.length),v.init(),p.push(v),In(A,H,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(G,Z),this.info.render.frame++,W===!0&&ft.beginShadows();let $=g.state.shadowsArray;if(yt.render($,A,H),W===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1)&&Yt.render(v,A),g.setupLights(b._useLegacyLights),H.isArrayCamera){let K=H.cameras;for(let q=0,vt=K.length;q<vt;q++){let wt=K[q];_r(v,A,wt,wt.viewport)}}else _r(v,A,H);D!==null&&(re.updateMultisampleRenderTarget(D),re.updateRenderTargetMipmap(D)),A.isScene===!0&&A.onAfterRender(b,A,H),Mt.resetDefaultState(),O=-1,tt=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function In(A,H,$,K){if(A.visible===!1)return;if(A.layers.test(H.layers)){if(A.isGroup)$=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(H);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ut.intersectsSprite(A)){K&&Et.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Gt);let wt=nt.update(A),Nt=A.material;Nt.visible&&v.push(A,wt,Nt,$,Et.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ut.intersectsObject(A))){let wt=nt.update(A),Nt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),Et.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),Et.copy(wt.boundingSphere.center)),Et.applyMatrix4(A.matrixWorld).applyMatrix4(Gt)),Array.isArray(Nt)){let Ot=wt.groups;for(let se=0,Zt=Ot.length;se<Zt;se++){let jt=Ot[se],Ne=Nt[jt.materialIndex];Ne&&Ne.visible&&v.push(A,wt,Ne,$,Et.z,jt)}}else Nt.visible&&v.push(A,wt,Nt,$,Et.z,null)}}let vt=A.children;for(let wt=0,Nt=vt.length;wt<Nt;wt++)In(vt[wt],H,$,K)}function _r(A,H,$,K){let q=A.opaque,vt=A.transmissive,wt=A.transparent;g.setupLightsView($),W===!0&&ft.setGlobalState(b.clippingPlanes,$),vt.length>0&&ra(q,vt,H,$),K&&zt.viewport(w.copy(K)),q.length>0&&As(q,H,$),vt.length>0&&As(vt,H,$),wt.length>0&&As(wt,H,$),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function ra(A,H,$,K){if(($.isScene===!0?$.overrideMaterial:null)!==null)return;let vt=Wt.isWebGL2;xt===null&&(xt=new Ci(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")?Dr:Gi,minFilter:us,samples:vt?4:0})),b.getDrawingBufferSize(bt),vt?xt.setSize(bt.x,bt.y):xt.setSize(tl(bt.x),tl(bt.y));let wt=b.getRenderTarget();b.setRenderTarget(xt),b.getClearColor(it),N=b.getClearAlpha(),N<1&&b.setClearColor(16777215,.5),b.clear();let Nt=b.toneMapping;b.toneMapping=Vi,As(A,$,K),re.updateMultisampleRenderTarget(xt),re.updateRenderTargetMipmap(xt);let Ot=!1;for(let se=0,Zt=H.length;se<Zt;se++){let jt=H[se],Ne=jt.object,cn=jt.geometry,Ue=jt.material,Vt=jt.group;if(Ue.side===wi&&Ne.layers.test(K.layers)){let Pe=Ue.side;Ue.side=An,Ue.needsUpdate=!0,Xr(Ne,$,K,cn,Ue,Vt),Ue.side=Pe,Ue.needsUpdate=!0,Ot=!0}}Ot===!0&&(re.updateMultisampleRenderTarget(xt),re.updateRenderTargetMipmap(xt)),b.setRenderTarget(wt),b.setClearColor(it,N),b.toneMapping=Nt}function As(A,H,$){let K=H.isScene===!0?H.overrideMaterial:null;for(let q=0,vt=A.length;q<vt;q++){let wt=A[q],Nt=wt.object,Ot=wt.geometry,se=K===null?wt.material:K,Zt=wt.group;Nt.layers.test($.layers)&&Xr(Nt,H,$,Ot,se,Zt)}}function Xr(A,H,$,K,q,vt){A.onBeforeRender(b,H,$,K,q,vt),A.modelViewMatrix.multiplyMatrices($.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(b,H,$,K,A,vt),q.transparent===!0&&q.side===wi&&q.forceSinglePass===!1?(q.side=An,q.needsUpdate=!0,b.renderBufferDirect($,H,K,q,A,vt),q.side=Xi,q.needsUpdate=!0,b.renderBufferDirect($,H,K,q,A,vt),q.side=wi):b.renderBufferDirect($,H,K,q,A,vt),A.onAfterRender(b,H,$,K,q,vt)}function Ts(A,H,$){H.isScene!==!0&&(H=me);let K=ne.get(A),q=g.state.lights,vt=g.state.shadowsArray,wt=q.state.version,Nt=ct.getParameters(A,q.state,vt,H,$),Ot=ct.getProgramCacheKey(Nt),se=K.programs;K.environment=A.isMeshStandardMaterial?H.environment:null,K.fog=H.fog,K.envMap=(A.isMeshStandardMaterial?L:ke).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?H.environmentRotation:A.envMapRotation,se===void 0&&(A.addEventListener("dispose",X),se=new Map,K.programs=se);let Zt=se.get(Ot);if(Zt!==void 0){if(K.currentProgram===Zt&&K.lightsStateVersion===wt)return yr(A,Nt),Zt}else Nt.uniforms=ct.getUniforms(A),A.onBuild($,Nt,b),A.onBeforeCompile(Nt,b),Zt=ct.acquireProgram(Nt,Ot),se.set(Ot,Zt),K.uniforms=Nt.uniforms;let jt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(jt.clippingPlanes=ft.uniform),yr(A,Nt),K.needsLights=pe(A),K.lightsStateVersion=wt,K.needsLights&&(jt.ambientLightColor.value=q.state.ambient,jt.lightProbe.value=q.state.probe,jt.directionalLights.value=q.state.directional,jt.directionalLightShadows.value=q.state.directionalShadow,jt.spotLights.value=q.state.spot,jt.spotLightShadows.value=q.state.spotShadow,jt.rectAreaLights.value=q.state.rectArea,jt.ltc_1.value=q.state.rectAreaLTC1,jt.ltc_2.value=q.state.rectAreaLTC2,jt.pointLights.value=q.state.point,jt.pointLightShadows.value=q.state.pointShadow,jt.hemisphereLights.value=q.state.hemi,jt.directionalShadowMap.value=q.state.directionalShadowMap,jt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,jt.spotShadowMap.value=q.state.spotShadowMap,jt.spotLightMatrix.value=q.state.spotLightMatrix,jt.spotLightMap.value=q.state.spotLightMap,jt.pointShadowMap.value=q.state.pointShadowMap,jt.pointShadowMatrix.value=q.state.pointShadowMatrix),K.currentProgram=Zt,K.uniformsList=null,Zt}function Cs(A){if(A.uniformsList===null){let H=A.currentProgram.getUniforms();A.uniformsList=er.seqWithValue(H.seq,A.uniforms)}return A.uniformsList}function yr(A,H){let $=ne.get(A);$.outputColorSpace=H.outputColorSpace,$.batching=H.batching,$.instancing=H.instancing,$.instancingColor=H.instancingColor,$.instancingMorph=H.instancingMorph,$.skinning=H.skinning,$.morphTargets=H.morphTargets,$.morphNormals=H.morphNormals,$.morphColors=H.morphColors,$.morphTargetsCount=H.morphTargetsCount,$.numClippingPlanes=H.numClippingPlanes,$.numIntersection=H.numClipIntersection,$.vertexAlphas=H.vertexAlphas,$.vertexTangents=H.vertexTangents,$.toneMapping=H.toneMapping}function oa(A,H,$,K,q){H.isScene!==!0&&(H=me),re.resetTextureUnits();let vt=H.fog,wt=K.isMeshStandardMaterial?H.environment:null,Nt=D===null?b.outputColorSpace:D.isXRRenderTarget===!0?D.texture.colorSpace:Zi,Ot=(K.isMeshStandardMaterial?L:ke).get(K.envMap||wt),se=K.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,Zt=!!$.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),jt=!!$.morphAttributes.position,Ne=!!$.morphAttributes.normal,cn=!!$.morphAttributes.color,Ue=Vi;K.toneMapped&&(D===null||D.isXRRenderTarget===!0)&&(Ue=b.toneMapping);let Vt=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,Pe=Vt!==void 0?Vt.length:0,kt=ne.get(K),Qi=g.state.lights;if(W===!0&&(at===!0||A!==tt)){let _n=A===tt&&K.id===O;ft.setState(K,A,_n)}let ve=!1;K.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Qi.state.version||kt.outputColorSpace!==Nt||q.isBatchedMesh&&kt.batching===!1||!q.isBatchedMesh&&kt.batching===!0||q.isInstancedMesh&&kt.instancing===!1||!q.isInstancedMesh&&kt.instancing===!0||q.isSkinnedMesh&&kt.skinning===!1||!q.isSkinnedMesh&&kt.skinning===!0||q.isInstancedMesh&&kt.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&kt.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&kt.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&kt.instancingMorph===!1&&q.morphTexture!==null||kt.envMap!==Ot||K.fog===!0&&kt.fog!==vt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ft.numPlanes||kt.numIntersection!==ft.numIntersection)||kt.vertexAlphas!==se||kt.vertexTangents!==Zt||kt.morphTargets!==jt||kt.morphNormals!==Ne||kt.morphColors!==cn||kt.toneMapping!==Ue||Wt.isWebGL2===!0&&kt.morphTargetsCount!==Pe)&&(ve=!0):(ve=!0,kt.__version=K.version);let Ln=kt.currentProgram;ve===!0&&(Ln=Ts(K,H,q));let Gn=!1,en=!1,vr=!1,Ht=Ln.getUniforms(),Wn=kt.uniforms;if(zt.useProgram(Ln.program)&&(Gn=!0,en=!0,vr=!0),K.id!==O&&(O=K.id,en=!0),Gn||tt!==A){Ht.setValue(V,"projectionMatrix",A.projectionMatrix),Ht.setValue(V,"viewMatrix",A.matrixWorldInverse);let _n=Ht.map.cameraPosition;_n!==void 0&&_n.setValue(V,Et.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&Ht.setValue(V,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&Ht.setValue(V,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,en=!0,vr=!0)}if(q.isSkinnedMesh){Ht.setOptional(V,q,"bindMatrix"),Ht.setOptional(V,q,"bindMatrixInverse");let _n=q.skeleton;_n&&(Wt.floatVertexTextures?(_n.boneTexture===null&&_n.computeBoneTexture(),Ht.setValue(V,"boneTexture",_n.boneTexture,re)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(Ht.setOptional(V,q,"batchingTexture"),Ht.setValue(V,"batchingTexture",q._matricesTexture,re));let ts=$.morphAttributes;if((ts.position!==void 0||ts.normal!==void 0||ts.color!==void 0&&Wt.isWebGL2===!0)&&ut.update(q,$,Ln),(en||kt.receiveShadow!==q.receiveShadow)&&(kt.receiveShadow=q.receiveShadow,Ht.setValue(V,"receiveShadow",q.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(Wn.envMap.value=Ot,Wn.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),en&&(Ht.setValue(V,"toneMappingExposure",b.toneMappingExposure),kt.needsLights&&Dn(Wn,vr),vt&&K.fog===!0&&ot.refreshFogUniforms(Wn,vt),ot.refreshMaterialUniforms(Wn,K,U,j,xt),er.upload(V,Cs(kt),Wn,re)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(er.upload(V,Cs(kt),Wn,re),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&Ht.setValue(V,"center",q.center),Ht.setValue(V,"modelViewMatrix",q.modelViewMatrix),Ht.setValue(V,"normalMatrix",q.normalMatrix),Ht.setValue(V,"modelMatrix",q.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let _n=K.uniformsGroups;for(let Rs=0,En=_n.length;Rs<En;Rs++)if(Wt.isWebGL2){let Yr=_n[Rs];At.update(Yr,Ln),At.bind(Yr,Ln)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Ln}function Dn(A,H){A.ambientLightColor.needsUpdate=H,A.lightProbe.needsUpdate=H,A.directionalLights.needsUpdate=H,A.directionalLightShadows.needsUpdate=H,A.pointLights.needsUpdate=H,A.pointLightShadows.needsUpdate=H,A.spotLights.needsUpdate=H,A.spotLightShadows.needsUpdate=H,A.rectAreaLights.needsUpdate=H,A.hemisphereLights.needsUpdate=H}function pe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return D},this.setRenderTargetTextures=function(A,H,$){ne.get(A.texture).__webglTexture=H,ne.get(A.depthTexture).__webglTexture=$;let K=ne.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=$===void 0,K.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,H){let $=ne.get(A);$.__webglFramebuffer=H,$.__useDefaultFramebuffer=H===void 0},this.setRenderTarget=function(A,H=0,$=0){D=A,R=H,F=$;let K=!0,q=null,vt=!1,wt=!1;if(A){let Ot=ne.get(A);Ot.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(V.FRAMEBUFFER,null),K=!1):Ot.__webglFramebuffer===void 0?re.setupRenderTarget(A):Ot.__hasExternalTextures&&re.rebindTextures(A,ne.get(A.texture).__webglTexture,ne.get(A.depthTexture).__webglTexture);let se=A.texture;(se.isData3DTexture||se.isDataArrayTexture||se.isCompressedArrayTexture)&&(wt=!0);let Zt=ne.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[H])?q=Zt[H][$]:q=Zt[H],vt=!0):Wt.isWebGL2&&A.samples>0&&re.useMultisampledRTT(A)===!1?q=ne.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?q=Zt[$]:q=Zt,w.copy(A.viewport),I.copy(A.scissor),et=A.scissorTest}else w.copy(st).multiplyScalar(U).floor(),I.copy(lt).multiplyScalar(U).floor(),et=_t;if(zt.bindFramebuffer(V.FRAMEBUFFER,q)&&Wt.drawBuffers&&K&&zt.drawBuffers(A,q),zt.viewport(w),zt.scissor(I),zt.setScissorTest(et),vt){let Ot=ne.get(A.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+H,Ot.__webglTexture,$)}else if(wt){let Ot=ne.get(A.texture),se=H||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ot.__webglTexture,$||0,se)}O=-1},this.readRenderTargetPixels=function(A,H,$,K,q,vt,wt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ne.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(Nt=Nt[wt]),Nt){zt.bindFramebuffer(V.FRAMEBUFFER,Nt);try{let Ot=A.texture,se=Ot.format,Zt=Ot.type;if(se!==ei&&Ct.convert(se)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let jt=Zt===Dr&&(Lt.has("EXT_color_buffer_half_float")||Wt.isWebGL2&&Lt.has("EXT_color_buffer_float"));if(Zt!==Gi&&Ct.convert(Zt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Ai&&(Wt.isWebGL2||Lt.has("OES_texture_float")||Lt.has("WEBGL_color_buffer_float")))&&!jt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}H>=0&&H<=A.width-K&&$>=0&&$<=A.height-q&&V.readPixels(H,$,K,q,Ct.convert(se),Ct.convert(Zt),vt)}finally{let Ot=D!==null?ne.get(D).__webglFramebuffer:null;zt.bindFramebuffer(V.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(A,H,$=0){let K=Math.pow(2,-$),q=Math.floor(H.image.width*K),vt=Math.floor(H.image.height*K);re.setTexture2D(H,0),V.copyTexSubImage2D(V.TEXTURE_2D,$,0,0,A.x,A.y,q,vt),zt.unbindTexture()},this.copyTextureToTexture=function(A,H,$,K=0){let q=H.image.width,vt=H.image.height,wt=Ct.convert($.format),Nt=Ct.convert($.type);re.setTexture2D($,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,$.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,$.unpackAlignment),H.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,K,A.x,A.y,q,vt,wt,Nt,H.image.data):H.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,K,A.x,A.y,H.mipmaps[0].width,H.mipmaps[0].height,wt,H.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,K,A.x,A.y,wt,Nt,H.image),K===0&&$.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(A,H,$,K,q=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=Math.round(A.max.x-A.min.x),wt=Math.round(A.max.y-A.min.y),Nt=A.max.z-A.min.z+1,Ot=Ct.convert(K.format),se=Ct.convert(K.type),Zt;if(K.isData3DTexture)re.setTexture3D(K,0),Zt=V.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)re.setTexture2DArray(K,0),Zt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,K.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,K.unpackAlignment);let jt=V.getParameter(V.UNPACK_ROW_LENGTH),Ne=V.getParameter(V.UNPACK_IMAGE_HEIGHT),cn=V.getParameter(V.UNPACK_SKIP_PIXELS),Ue=V.getParameter(V.UNPACK_SKIP_ROWS),Vt=V.getParameter(V.UNPACK_SKIP_IMAGES),Pe=$.isCompressedTexture?$.mipmaps[q]:$.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Pe.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Pe.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,A.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,A.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,A.min.z),$.isDataTexture||$.isData3DTexture?V.texSubImage3D(Zt,q,H.x,H.y,H.z,vt,wt,Nt,Ot,se,Pe.data):K.isCompressedArrayTexture?V.compressedTexSubImage3D(Zt,q,H.x,H.y,H.z,vt,wt,Nt,Ot,Pe.data):V.texSubImage3D(Zt,q,H.x,H.y,H.z,vt,wt,Nt,Ot,se,Pe),V.pixelStorei(V.UNPACK_ROW_LENGTH,jt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ne),V.pixelStorei(V.UNPACK_SKIP_PIXELS,cn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ue),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Vt),q===0&&K.generateMipmaps&&V.generateMipmap(Zt),zt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),zt.unbindTexture()},this.resetState=function(){R=0,F=0,D=null,zt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Ll?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===jo?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},gl=class extends ar{};gl.prototype.isWebGL1Renderer=!0;var Go=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Wo=class extends fn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new fi,this.environmentRotation=new fi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Xo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Ka,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Wi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return jh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Wi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},vn=new k,Ur=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyMatrix4(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.applyNormalMatrix(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)vn.fromBufferAttribute(this,e),vn.transformDirection(t),this.setXYZ(e,vn.x,vn.y,vn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ui(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ui(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ui(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ui(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ui(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},ii=class extends qi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},qs,Rr=new k,Zs=new k,$s=new k,Js=new Jt,Fr=new Jt,au=new Ve,vo=new k,Pr=new k,Mo=new k,Dh=new Jt,Ga=new Jt,Lh=new Jt,mi=class extends fn{constructor(t=new ii){if(super(),this.isSprite=!0,this.type="Sprite",qs===void 0){qs=new ni;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Xo(e,5);qs.setIndex([0,1,2,0,2,3]),qs.setAttribute("position",new Ur(i,3,0,!1)),qs.setAttribute("uv",new Ur(i,2,3,!1))}this.geometry=qs,this.material=t,this.center=new Jt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),au.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-$s.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;bo(vo.set(-.5,-.5,0),$s,a,Zs,s,r),bo(Pr.set(.5,-.5,0),$s,a,Zs,s,r),bo(Mo.set(.5,.5,0),$s,a,Zs,s,r),Dh.set(0,0),Ga.set(1,0),Lh.set(1,1);let o=t.ray.intersectTriangle(vo,Pr,Mo,!1,Rr);if(o===null&&(bo(Pr.set(-.5,.5,0),$s,a,Zs,s,r),Ga.set(0,1),o=t.ray.intersectTriangle(vo,Mo,Pr,!1,Rr),o===null))return;let c=t.ray.origin.distanceTo(Rr);c<t.near||c>t.far||e.push({distance:c,point:Rr.clone(),uv:ds.getInterpolation(Rr,vo,Pr,Mo,Dh,Ga,Lh,new Jt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function bo(n,t,e,i,s,r){Js.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Fr.x=r*Js.x-s*Js.y,Fr.y=s*Js.x+r*Js.y):Fr.copy(Js),n.copy(t),n.x+=Fr.x,n.y+=Fr.y,n.applyMatrix4(au)}var si=class extends Bn{constructor(t,e,i,s,r,a,o,c,h){super(t,e,i,s,r,a,o,c,h),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Br=class n extends ni{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],c=[],h=[],u=[],d=t,f=(e-t)/s,m=new k,_=new Jt;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),c.push(m.x,m.y,m.z),h.push(0,0,1),_.x=(m.x/e+1)/2,_.y=(m.y/e+1)/2,u.push(_.x,_.y)}d+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let C=p+g,b=C,P=C+i+1,R=C+i+2,F=C+1;o.push(b,P,F),o.push(P,R,F)}}this.setIndex(o),this.setAttribute("position",new Un(c,3)),this.setAttribute("normal",new Un(h,3)),this.setAttribute("uv",new Un(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ri=class extends qi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=$h,this.normalScale=new Jt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new fi,this.combine=Il,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Eo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var lr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let c=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===c)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends lr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Vc,endingEnd:Vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],c=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Gc:r=t,o=2*e-i;break;case Wc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(c===void 0)switch(this.getSettings_().endingEnd){case Gc:a=t,c=2*i-e;break;case Wc:a=1,c=i+s[1]-s[0];break;default:a=t-1,c=e}let h=(i-e)*.5,u=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(c-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,_=(i-e)/(s-e),v=_*_,g=v*_,p=-f*g+2*f*v-f*_,C=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*_+1,b=(-1-m)*g+(1.5+m)*v+.5*_,P=m*g-m*v;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+C*a[h+R]+b*a[c+R]+P*a[d+R];return r}},_l=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=t*o,h=c-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[h+f]*d+a[c+f]*u;return r}},yl=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},oi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Eo(e,this.TimeBufferType),this.values=Eo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Eo(t.times,Array),values:Eo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case wo:e=this.InterpolantFactoryMethodDiscrete;break;case Ao:e=this.InterpolantFactoryMethodLinear;break;case ga:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return wo;case this.InterpolantFactoryMethodLinear:return Ao;case this.InterpolantFactoryMethodSmooth:return ga}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let c=i[o];if(typeof c=="number"&&isNaN(c)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,c),t=!1;break}if(a!==null&&a>c){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,c,a),t=!1;break}a=c}if(s!==void 0&&dx(s))for(let o=0,c=s.length;o!==c;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ga,r=t.length-1,a=1;for(let o=1;o<r;++o){let c=!1,h=t[o],u=t[o+1];if(h!==u&&(o!==1||h!==t[0]))if(s)c=!0;else{let d=o*i,f=d-i,m=d+i;for(let _=0;_!==i;++_){let v=e[d+_];if(v!==e[f+_]||v!==e[m+_]){c=!0;break}}}if(c){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,c=a*i,h=0;h!==i;++h)e[c+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};oi.prototype.TimeBufferType=Float32Array;oi.prototype.ValueBufferType=Float32Array;oi.prototype.DefaultInterpolation=Ao;var gs=class extends oi{};gs.prototype.ValueTypeName="bool";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=wo;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;var vl=class extends oi{};vl.prototype.ValueTypeName="color";var Ml=class extends oi{};Ml.prototype.ValueTypeName="number";var bl=class extends lr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,c=(i-e)/(s-e),h=t*o;for(let u=h+o;h!==u;h+=4)di.slerpFlat(r,0,a,h-o,a,h,c);return r}},Or=class extends oi{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Or.prototype.ValueTypeName="quaternion";Or.prototype.DefaultInterpolation=Ao;Or.prototype.InterpolantFactoryMethodSmooth=void 0;var xs=class extends oi{};xs.prototype.ValueTypeName="string";xs.prototype.ValueBufferType=Array;xs.prototype.DefaultInterpolation=wo;xs.prototype.InterpolantFactoryMethodLinear=void 0;xs.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends oi{};El.prototype.ValueTypeName="vector";var Sl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,c,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return c?c(u):u},this.setURLModifier=function(u){return c=u,this},this.addHandler=function(u,d){return h.push(u,d),this},this.removeHandler=function(u){let d=h.indexOf(u);return d!==-1&&h.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=h.length;d<f;d+=2){let m=h[d],_=h[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return _}return null}}},fx=new Sl,wl=class{constructor(t){this.manager=t!==void 0?t:fx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};wl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Yo=class extends fn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},qo=class extends Yo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Wa=new Ve,zh=new k,Nh=new k,Al=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Jt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ve,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Nr,this._frameExtents=new Jt(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(zh),Nh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Nh),e.updateMatrixWorld(),Wa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Wa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Wa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Tl=class extends Al{constructor(){super(new ko(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Zo=class extends Yo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(fn.DEFAULT_UP),this.updateMatrix(),this.target=new fn,this.shadow=new Tl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var $o=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Uh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Uh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Uh(){return(typeof performance=="undefined"?Date:performance).now()}var Nl="\\[\\]\\.:\\/",px=new RegExp("["+Nl+"]","g"),Ul="[^"+Nl+"]",mx="[^"+Nl.replace("\\.","")+"]",gx=/((?:WC+[\/:])*)/.source.replace("WC",Ul),xx=/(WCOD+)?/.source.replace("WCOD",mx),_x=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ul),yx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ul),vx=new RegExp("^"+gx+xx+_x+yx+"$"),Mx=["material","materials","bones","map"],Cl=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(px,"")}static parseTrackName(t){let e=vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Mx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let c=i(o.children);if(c)return c}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let h=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===h){h=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}c=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(c=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Cl;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var h1=new Float32Array(1);var Bh=new Ve,Jo=class{constructor(t,e,i=0,s=1/0){this.ray=new zo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Bh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Bh),this}intersectObject(t,e=!0,i=[]){return Rl(t,this,i,e),i.sort(Oh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Rl(t[s],this,i,e);return i.sort(Oh),i}};function Oh(n,t){return n.distance-t.distance}function Rl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Rl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Fl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Fl);function cu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,c=new ni,h=0;for(let u=0;u<n.length;++u){let d=n[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;c.addGroup(h,m,u),h+=m}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let _=0;_<m.count;++_)d.push(m.getX(_)+u);u+=n[f].attributes.position.count}c.setIndex(d)}for(let u in r){let d=lu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;c.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;c.morphAttributes=c.morphAttributes||{},c.morphAttributes[u]=[];for(let f=0;f<d;++f){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][f]);let _=lu(m);if(!_)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;c.morphAttributes[u].push(_)}}return c}function lu(n){let t,e,i,s=-1,r=0;for(let h=0;h<n.length;++h){let u=n[h];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new an(a,e,i),c=0;for(let h=0;h<n.length;++h){let u=n[h];if(u.isInterleavedBufferAttribute){let d=c/e;for(let f=0,m=u.count;f<m;f++)for(let _=0;_<e;_++){let v=u.getComponent(f,_);o.setComponent(f+d,_,v)}}else a.set(u.array,c);c+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var bx=1/16;function _s(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function hr(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Ri={};function Ex(){return Ri.solid||(Ri.solid=new ri({vertexColors:!0})),Ri.solid}function Sx(){return Ri.glass||(Ri.glass=new ri({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Ri.glass}function wx(){return Ri.glow||(Ri.glow=new qn({vertexColors:!0})),Ri.glow}var ea=new Xt;function Cn(n,{scale:t=bx,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=_s(e),a={solid:[],glass:[],glow:[]};for(let c of n){if(!c)continue;let[h,u,d,f,m,_,v,g]=c;if(f<=0||m<=0||_<=0)continue;let p=new Tn(f*t,m*t,_*t);p.translate(h*t,(u+m/2)*t,d*t),ea.set(v);let C=1+(r()*2-1)*i,b=p.attributes.position.count,P=new Float32Array(b*3);for(let R=0;R<b;R++)P[R*3]=Math.min(1,ea.r*C),P[R*3+1]=Math.min(1,ea.g*C),P[R*3+2]=Math.min(1,ea.b*C);p.setAttribute("color",new an(P,3)),a[g&&a[g]?g:"solid"].push(p)}let o=new Re;for(let[c,h]of Object.entries(a)){if(!h.length)continue;let u=cu(h);h.forEach(m=>m.dispose());let d=c==="glass"?Sx():c==="glow"?wx():Ex(),f=new Oe(u,d);f.castShadow=s&&c!=="glass",f.receiveShadow=s,o.add(f)}return o}function hu(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,c,h,u,d,f]=a;t=Math.min(t,o-u/2),e=Math.max(e,o+u/2),s=Math.min(s,h-f/2),r=Math.max(r,h+f/2),i=Math.max(i,c+d)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var ai="#B9784A",Ae="#8A5634",uu="#D9A066",Ft="#FFFFFF",On="#F2EEE8",te="#2B1E3A";function rn(n,t,e,i,s,r,a=1){let o=[];for(let c=0;c<i;c+=a){let h=Math.round(Math.sqrt(Math.max(.25,i*i-(c+.5)*(c+.5))));o.push([n,t,e+c+a/2,h*2,s,a,r]),o.push([n,t,e-c-a/2,h*2,s,a,r])}return o}function ys(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let c=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,c*2,1,i,s]),a.push([n,t-o-1,r+i/2,c*2,1,i,s])}return a}var Ol={bed:()=>[[0,0,0,22,4,34,ai],[-10,0,-16,2,2,2,Ae],[10,0,-16,2,2,2,Ae],[-10,0,16,2,2,2,Ae],[10,0,16,2,2,2,Ae],[0,4,0,20,4,32,Ft],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,ai],[0,16,-17.5,18,2,2.4,uu],[0,0,17.5,22,10,2,ai]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,te],[-2,11,3.6,1,1.2,.4,te],[2,11,3.6,1,1.2,.4,te],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,ai],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Ft]],clock:()=>[...ys(0,0,6,1.5,Ae),...ys(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,te],[1.2,-.5,2.5,3.4,1,.4,te],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,te],[4.5,-.5,2.2,1,1,.4,te],[-4.5,-.5,2.2,1,1,.4,te]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,On],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,On],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,On],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Ae],[0,0,0,12,2,6,Ae],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,te],[0,16,1,2.4,13,1.6,Ae],[0,29,1,3.4,4,1.8,te],[0,3,2.6,4,1,.5,Ae],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,te],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Ft],[3.5,0,-6,2.5,9,2.5,Ft],[-3.5,0,6,2.5,9,2.5,Ft],[3.5,0,6,2.5,9,2.5,Ft],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Ft],[0,13,8.5,6,9,5,Ft],[0,18,11.5,6,6,9,Ft],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,te],[3.1,21,13,.4,1.5,1.5,te],[-2,24,10,1.5,2.5,1.5,Ft],[2,24,10,1.5,2.5,1.5,Ft],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Ae],[4.5,0,-4.5,1.5,8,1.5,Ae],[-4.5,0,4.5,1.5,8,1.5,Ae],[4.5,0,4.5,1.5,8,1.5,Ae],[0,8,0,11,1.5,11,ai],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Ae],[4.5,9.5,-4.8,1.5,10,1.5,Ae],[0,15,-4.8,9,4,1.2,ai]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Ft],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Ft],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Ft],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...rn(0,0,0,6,1.2,"#E0A458"),...rn(0,1.2,0,5,.5,"#E8473C"),...rn(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Ft],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Ft],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Ft],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Ft]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,te],[0,6.6,0,.8,.6,.8,te],[2.5,5.6,-1,.8,1,.8,te],[1,5,2.8,.8,.8,.8,te],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Ft],...ys(0,13.5,4.5,1.4,"#FF5C9A",-.7),...ys(0,13.5,3.2,1.6,"#FFD43B",-.8),...ys(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,te],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Ae],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,ai],[-6.5,1.5,4.6,11,4,.4,Ae],[6.5,1.5,4.6,11,4,.4,Ae],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Ft,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Ft],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,te]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Ae],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Ft],[-14,-7,1.5,4,3,2,Ft],[12,-8,1.5,6,3,2,Ft],[14,-7,1.5,4,3,2,Ft]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>Bl({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>Bl({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Ft],[0,4,-7.5,32,7,2,Ft],[0,4,7.5,32,7,2,Ft],[-15,4,0,2,7,13,Ft],[15,4,0,2,7,13,Ft],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Ft],[0,6,1.5,10,2,11,On],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Ft],[0,18,-5,12,1.4,5,On],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...ys(0,0,8,1,"#C9A227"),...ys(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Ft,"glow"],[-1,4,1.5,1,1,.2,Ft,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,te],[2.6,7,3.5,.4,1.2,1.2,te],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Ft],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Ft],[5,0,1,2,1,6,Ft],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Ft],[0,8,0,1.6,1.4,1.6,Ft],[0,9.4,0,1,1.6,1,Ft],[1,10.4,0,2.4,.8,1,Ft]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Ft],[3,7,5.6,1.5,1.5,.3,Ft],[0,11,0,2,.3,2,Ft],[5.6,7.5,1,.3,1.5,2,Ft],[-5.6,7.5,-2,.3,1.5,2,Ft]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...rn(0,e,0,i,1,Ft,.5))}return n.push([0,3,3.95,2.4,2,.4,te],[3.95,3,0,.4,2,2.4,te],[0,3,-3.95,2.4,2,.4,te],[-3.95,3,0,.4,2,2.4,te],[0,7.8,0,2.4,.4,2.4,te],[2.6,5.6,2.6,1.4,1.2,1.4,te],[-2.6,5.6,-2.6,1.4,1.2,1.4,te],[2.6,1.2,-2.6,1.4,1.2,1.4,te],[-2.6,1.2,2.6,1.4,1.2,1.4,te]),n},butterfly:()=>[[0,-1,0,1,1,6,te],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,te],[.7,0,-3.5,.3,.3,2,te]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,te],[0,-2.1,1.8,4.2,4.2,1,te],[0,-1.5,-3.8,3,3,2,te],[-.8,-.5,-4.85,.5,.8,.3,Ft],[.8,-.5,-4.85,.5,.8,.3,Ft],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,te]],bunny:()=>Bl({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Ft],[20,0,6,2,20,2,Ft],[0,18,6,42,2,2,Ft],[-20,0,-7,1.4,19,1.4,On],[20,0,-7,1.4,19,1.4,On],[0,18,-7,40,1.4,1.4,On],[-20,18,0,1.4,1.4,14,On],[20,18,0,1.4,1.4,14,On],[0,0,-7,40,.8,1.4,On],[-20,0,0,1.4,.8,14,On],[20,0,0,1.4,.8,14,On],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Ft],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,c=3.6-r*.6;for(let h of[-c,0,c])s.push([h,a,6.5-c,.3,o,.3,t],[h,a,6.5+c,.3,o,.3,t],[-c,a,6.5+h,.3,o,.3,t],[c,a,6.5+h,.3,o,.3,t]);s.push([0,a,6.5-c,2*c,.3,.3,t],[0,a,6.5+c,2*c,.3,.3,t],[-c,a,6.5,.3,.3,2*c,t],[c,a,6.5,.3,.3,2*c,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,te],[8,0,3,.5,6.1,6.2,te],[8,0,3,6.2,6.1,.5,te]),s},fountain:()=>[...rn(0,0,0,16,2,"#A9B1BC"),...rn(0,2,0,16,3,"#C0C7D1"),...rn(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...rn(0,13,0,7,2,"#C0C7D1"),...rn(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Ae],[15,0,13,16,2,12,Ae],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Ae],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Ae]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...rn(0,0,0,8,3,"#FF8A3D"),...rn(0,3,0,7,3,"#FF8A3D"),...rn(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...rn(0,0,0,20,.6,"#5CC0F7"),...rn(0,.6,0,15,.3,"#BDE7FF"),...rn(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...rn(-7,0,-6,9,.6,"#FF4F7B"),...rn(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...rn(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,ai],[0,4,7.8,13,3.5,.6,Ae],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,ai],[0,15.4,0,50,.3,28,Ft],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Ae])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Ae],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,ai])],sink:()=>[[0,0,0,52,15,17,Ft],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]],desk:()=>[[0,11,0,30,1.6,16,"#E8E2D8"],[0,12.6,0,29,.3,15,"#F7F4EE"],[-13.5,0,0,2,11,14,"#B8B2A8"],[13.5,0,0,2,11,14,"#B8B2A8"],[0,4,-6.5,25,7,1,"#CFC8BC"],[9,7,1,8,4,12,"#D8D1C5"],[9,8.6,7.1,3,.8,.4,"#8A8172"]],pc:()=>[[0,0,-3,5,.8,4,"#3A3A44"],[0,.8,-3.5,1.4,4,1.2,"#3A3A44"],[0,3.6,-3.2,15,9.5,1.3,"#26262E"],[0,4.2,-2.5,13.6,8.3,.2,"#5EC8FF","glow"],[-3,9.4,-2.3,6,1.2,.2,Ft,"glow"],[-2,7.4,-2.3,8,.9,.2,"#FFD43B","glow"],[-3.5,5.4,-2.3,4.5,1.2,.2,"#7ED957","glow"],[2.5,5.4,-2.3,4,1.2,.2,"#FF8FB1","glow"],[0,0,3.2,12,.7,3.6,"#E4E4EA"],[0,.7,3.2,11,.2,3,"#B9B9C4"],[8.6,0,3.4,1.8,.7,2.6,"#E4E4EA"]],ochair:()=>[[0,0,0,11,1,1.6,"#30303A"],[0,0,0,1.6,1,11,"#30303A"],[0,1,0,1.6,7,1.6,"#6B6B78"],[0,8,.5,11,2.2,11,"#3F5BD9"],[0,9.2,-5.2,1.6,2.5,1.2,"#6B6B78"],[0,11,-5.4,10,10,1.8,"#3F5BD9"],[0,12,-4.5,8,7,.4,"#5873F0"],[-5.8,10,1,1,3.5,1,"#30303A"],[5.8,10,1,1,3.5,1,"#30303A"],[-5.8,13,0,1.6,.8,7,"#30303A"],[5.8,13,0,1.6,.8,7,"#30303A"]],reception:()=>[[0,0,0,44,15,11,"#8E6CFF"],[0,15,0,46,1.2,13,"#F7F4EE"],[0,4,5.6,40,2,.4,"#FFD43B"],[-14,16.2,0,6,2,4,"#FFD43B"],[12,16.2,-1,4,6,1,"#26262E"],[12,16.6,-.4,3.4,5,.2,"#5EC8FF","glow"]],shelf:()=>[[0,0,0,26,30,8,ai],[0,0,3.9,23,28,.4,Ae],...[2,10,18].flatMap((n,t)=>[[0,n+6.6,3.5,23,.8,7,uu],...[-9,-5.5,-2,2,5.5,9].map((e,i)=>[e,n,3.2,2.6,6-(i+t)%3,6,["#FF5A5F","#3FA9F5","#FFD43B","#2EC27E","#8E6CFF","#FF9F43"][(i+t*2)%6]])])],cooler:()=>[[0,0,0,9,15,9,"#F2EEE8"],[0,10,4.6,5,3,.4,"#C0C7D1"],[-1.5,8,4.8,1.2,1.2,.8,"#3FA9F5"],[1.5,8,4.8,1.2,1.2,.8,"#FF5A5F"],[0,15,0,7,9,7,"#9FD8F5","glow"],[0,24,0,3,1.5,3,"#3FA9F5"]]};function Bl({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":te],[-2,8.6,6.55,1,1.4,.4,te],[2,8.6,6.55,1,1.4,.4,te]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var pn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},desk:{surface:12.9/16},pc:{small:!0},reception:{surface:16.2/16},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},du={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},ochair:{y:10.2,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]]},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var de={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},ge="#2B1E3A",we="#FFFFFF",Me="#FFD43B",kr="#E8B800",Ax="rgba(255,120,160,0.55)",Tx={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function na(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,c)=>{Tx[o].forEach((h,u)=>{h.split("").forEach((d,f)=>{d==="1"&&r.push([-a/2+(c*4+f+.5)*s,i+(4-u)*s,e,s,s,.3,t])})})}),r}var gi=(n,t,e,i=Me,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Cx(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function Rx(n,t,e){let i=(r,a,o=1,c=1)=>n.fillRect(r,a,o,c);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||ge;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=we,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=Ax,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=ge,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var ie=n=>n,kl={boni:ie({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:ie({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,Me]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:ie({skin:de.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,we],[-1,5,2.6,1,1,.3,we],[1,5,2.6,1,1,.3,we]),n.head.push(...gi(3.5,8.5,5.5))}}),noam:ie({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...gi(0,3,2.6))}}),pitzi:ie({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:ie({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:ie({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,Me])}}),lola:ie({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:ie({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:ie({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:ie({skin:de.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...gi(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:ie({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,Me])}}),astro:ie({skin:de.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>mu(n,"#FF5A5F")}),astro_g:ie({skin:de.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>mu(n,"#8E6CFF")}),goli:ie({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:we,shoes:ge,extra:n=>{n.body.push(...na("10",we,2.65)),n.root.push(...fu(6,0,4))}}),goli_g:ie({skin:de.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:we,shoes:ge,extra:n=>{n.body.push(...na("10",we,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...fu(6,0,4))}}),sali:ie({skin:de.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:we,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...na("7",we,2.65)),n.armR.push(...pu(0,-13.5,0))}}),sali_g:ie({skin:de.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:we,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...na("7",we,2.65)),n.armR.push(...pu(0,-13.5,0))}}),ginga:ie({skin:de.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:de.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,Me],[2,-2,2.8,1,2.5,.6,Me])}}),ginga_g:ie({skin:de.tan,hair:"#2B1E14",style:"ponytail",shirt:Me,pants:"#F4F4F8",shoes:de.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:ie({skin:de.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:ge,fringe:!1,extra:n=>gu(n,"#FF5A5F")}),turbo_g:ie({skin:de.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:ge,extra:n=>gu(n,"#FF5C9A")}),ninja:ie({skin:de.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:de.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>xu(n,Me)}),ninja_g:ie({skin:de.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:de.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>xu(n,we)}),wizard_b:ie({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:ge,extra:n=>_u(n,"#2F7BD6")}),wizard_g:ie({skin:de.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:ge,extra:n=>_u(n,"#8E6CFF")}),dancer_b:ie({skin:de.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:we,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,Me])}}),dancer_g:ie({skin:de.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:ie({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>yu(n)}),builder_g:ie({skin:de.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>yu(n)}),teacher_b:ie({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:ge,glasses:ge,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,we])}}),teacher_g:ie({skin:de.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:ge,glasses:ge,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,we]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,we])}}),police_b:ie({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:ge,fringe:!1,extra:n=>vu(n)}),police_g:ie({skin:de.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:ge,fringe:!1,extra:n=>vu(n)}),fire_b:ie({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:ge,fringe:!1,extra:n=>Mu(n)}),fire_g:ie({skin:de.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:ge,fringe:!1,extra:n=>Mu(n)}),manager_b:ie({skin:de.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:ge,extra:n=>bu(n)}),manager_g:ie({skin:de.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:ge,extra:n=>bu(n)}),pilot_b:ie({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:ge,fringe:!1,extra:n=>Eu(n)}),pilot_g:ie({skin:de.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:ge,fringe:!1,extra:n=>Eu(n)}),soldier_b:ie({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Su(n)}),soldier_g:ie({skin:de.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Su(n)})};function fu(n,t,e){return[[n,t,e,4.4,4.4,4.4,we],[n,t+1.4,e+2.25,1.6,1.6,.2,ge],[n+2.25,t+1.4,e,.2,1.6,1.6,ge],[n,t+4.45,e,1.6,.2,1.6,ge]]}function pu(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,ge],[n,t,e,.4,5.1,5.1,ge]]}function mu(n,t){n.head.push([0,10,0,12.4,1.6,12.4,we],[0,-.6,-6,12.4,10.6,1,we],[6,-.6,0,1,10.6,12.4,we],[-6,-.6,0,1,10.6,12.4,we],[0,-.6,6,12.4,1,1,we],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...gi(0,3.8,2.8,Me,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function gu(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,Me],[5.9,3,1,.4,3,1,Me]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function xu(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function _u(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...gi(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...gi(-2,4,2.6,Me,.6),...gi(2,1,2.6,Me,.6),...gi(-1,-3,3.1,Me,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...gi(0,-9,1.5,Me,.7))}function yu(n){n.head.push([0,8.5,0,11.2,3.2,11.2,Me],[0,8.5,.6,12.4,.8,12.4,Me],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,we],[0,5,2.6,9.2,1,.3,we]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function vu(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,ge],[0,9.5,5.6,1.6,1.6,.4,Me]),n.body.push([0,0,0,9.4,1.2,5.4,ge],[-2.4,5,2.6,1.4,1.4,.3,Me],...gi(2,4.5,2.6,Me,.5))}function Mu(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,Me]),n.body.push([0,1.5,0,9.4,1,5.4,Me],[0,4.5,0,9.4,1,5.4,Me]),n.armL.push([0,-4,0,3.4,1,3.6,Me]),n.armR.push([0,-4,0,3.4,1,3.6,Me]),n.legL.push([0,-3.5,0,4,.8,4.6,Me]),n.legR.push([0,-3.5,0,4,.8,4.6,Me])}function bu(n){n.body.push([0,4,2.55,3,4,.3,we],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function Eu(n){n.head.push([0,8.5,0,11,3,11,we],[0,8.5,6,9,.8,2.6,ge],[0,8.4,0,11.1,.8,11.1,ge],[0,9.5,5.6,2.4,1.4,.4,kr]),n.body.push([0,3,2.6,1,4,.3,kr],[-2.4,5.5,2.6,2,.8,.3,kr]),n.armL.push([0,-6,0,3.4,.8,3.6,kr]),n.armR.push([0,-6,0,3.4,.8,3.6,kr])}function Su(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,Me]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function Fx(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,we])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,ge]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,ge],[.8,4.2,4.95,.6,.8,.2,ge],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Px=Object.keys(kl);function Hl(n,{shadows:t=!0}={}){let e=kl[n]||kl.boni,i=_e({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Cx(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[D,O]of[[s.armL,1],[s.armR,-1]])D.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let D of[s.legL,s.legR])D.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&Fx(i,s),i.extra&&i.extra(s);let a=hr(n),o=(D,O)=>Cn(D,{seed:a+O,jitter:.035,shadows:t}),c=new Re,h=1/16,u=(D,O,tt,w,I)=>{let et=new Re;return et.position.set(O*h,tt*h,w*h),et.add(o(D,I)),c.add(et),et},d=u(s.legL,2.1,7,0,1),f=u(s.legR,-2.1,7,0,2),m=u(s.body,0,7,0,3),_=u(s.head,0,15,0,4),v=u(s.armL,6,14.5,0,5),g=u(s.armR,-6,14.5,0,6);s.root.length&&c.add(o(s.root,7));let p=document.createElement("canvas");p.width=20,p.height=20;let C=p.getContext("2d"),b=new si(p);b.magFilter=qe,b.minFilter=qe,b.colorSpace=Ke;let P=new Oe(new or(10*h,10*h),new ri({map:b}));P.position.set(0,5*h,5.02*h),_.add(P);let R="",F=D=>{D!==R&&(R=D,Rx(C,i,D),b.needsUpdate=!0)};return F("happy"),{id:n,root:c,head:_,body:m,armL:v,armR:g,legL:d,legR:f,setMood:F,height:25*h}}function Vl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,c=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=c,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var wu={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var Au=wu.layouts,Gl=n=>Au.find(t=>t.id===n)||Au[0];function Dx(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),Gl(n)}var Tu=Dx();function Lx(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:Tu.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||Tu.id,n.street=!0,n)}var kn=Lx(),ia=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),zx=7;function Nx(n){let t=ia(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!kn.street)return n;let s=(u,d)=>({x:i-d,z:u}),r=n.rooms.map(u=>{let d=s(u.x0,u.z0),f=s(u.x1,u.z1);return Ie(_e({},u),{x0:Math.min(d.x,f.x),x1:Math.max(d.x,f.x),z0:Math.min(d.z,f.z),z1:Math.max(d.z,f.z)})}),a=n.doors.map(u=>u.axis==="x"?Ie(_e({},u),{axis:"z",c:u.c,p:i-u.p}):Ie(_e({},u),{axis:"x",c:i-u.c,p:u.p})),o={N:"E",S:"W",W:"N",E:"S"},c={};Object.entries(n.windows||{}).forEach(([u,d])=>{let f=u[0],m=u.slice(1),_=o[m],v=g=>m==="W"||m==="E"?i-g:g;c[f+_]=Array.isArray(d)?d.map(v):v(d)});let h={to:s,back:(u,d)=>({x:d,z:i-u}),rot:3};return Ie(_e({},n),{rooms:r,doors:a,windows:c,turn:h})}var Wl=ia(Gl(kn.houses[0].layout).rooms).z1,Cu=Wl,Tt=[],Ge=[],gn={},Le=[];{let n=0;kn.houses.forEach((t,e)=>{let i=Nx(Gl(e===0?kn.houses[0].layout:t.layout)),s=ia(i.rooms),r=e===0?0:n+zx-s.x0,a=Wl-s.z1,o=e*5;i.rooms.forEach((h,u)=>Tt.push({x0:h.x0+r,x1:h.x1+r,z0:h.z0+a,z1:h.z1+a,garden:!!h.garden,kind:u,house:e})),i.doors.forEach(h=>Ge.push({a:h.a+o,b:h.b+o,axis:h.axis,c:h.c+(h.axis==="x"?r:a),p:h.p+(h.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([h,u])=>{let d=Number(h[0]),f=h.slice(1),m=f==="N"||f==="S"?r:a;gn[`${d+o}${f}`]=Array.isArray(u)?u.map(_=>_+m):u+m});let c={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Le.push(Ie(_e(Ie(_e({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),c),{garden:o+i.rooms.findIndex(h=>h.garden)})),n=Math.max(n,c.x1)})}var xn=kn.street?Tt.length:-1,Rt={roads:[],lines:[],blocks:{},buildings:[],park:-1,goods:[]},Ux=[["pasta","\u{1F35D}","pasta",16],["rice","\u{1F35A}","rice",15],["bread","\u{1F35E}","bread",14],["cheese","\u{1F9C0}","cheese",22],["eggs","\u{1F95A}","eggs",20],["milk","\u{1F95B}","milk",12],["apple","\u{1F34E}","apple",5],["banana","\u{1F34C}","banana",4],["orange","\u{1F34A}","orange",5],["pear","\u{1F350}","pear",6],["peach","\u{1F351}","peach",7],["mango","\u{1F96D}","mango",9],["kiwi","\u{1F95D}","kiwi",4],["lemon","\u{1F34B}","lemon",3],["avocado","\u{1F951}","avocado",8],["carrot","\u{1F955}","carrot",3],["tomato","\u{1F345}","tomato",4],["cucumber","\u{1F952}","cucumber",3],["potato","\u{1F954}","potato",4],["pepper","\u{1FAD1}","pepper",6],["onion","\u{1F9C5}","onion",3]].map(([n,t,e,i])=>({id:n,emoji:t,en:e,price:i,tag:i+" \u20AA"})),Bx={pasta:"#F2C14E",rice:"#FFFFFF",bread:"#C98A55",cheese:"#FFD43B",eggs:"#F3E2C3",milk:"#EAF4FF",apple:"#E53935",banana:"#FFE135",orange:"#FB8C00",pear:"#C0CA33",peach:"#FFAB91",mango:"#FFB300",kiwi:"#7CB342",lemon:"#FFF176",avocado:"#558B2F",carrot:"#FF7043",tomato:"#E53935",cucumber:"#43A047",potato:"#BCAAA4",pepper:"#66BB6A",onion:"#D7B899"},Vr=-2,bs=-3,Ms=[];if(kn.street){let n=Wl,t=9,e=Math.max(...Le.map(G=>G.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,c=n+101,h=(G,Z,st,lt,_t)=>(Tt.push({x0:Z,x1:lt,z0:st,z1:_t,garden:!0,street:!0,kind:-1,house:-1,name:G}),Rt.roads.push(Tt.length-1),Tt.length-1),u=h("top",i,n,s,n+t);for(let G of Le){let Z=Tt[G.garden];Ge.push({a:G.garden,b:u,axis:"z",c:n,p:Math.round((Z.x0+Z.x1)/2),gate:!0})}let d=h("left",i,n+t,i+t,a),f=h("left",i,a+t,i+t,o),m=h("right",s-t,n+t,s,a),_=h("right",s-t,a+t,s,o),v=h("mid",r,n+t,r+t,a),g=h("mid",r,a+t,r+t,o),p=h("cross",i-12,a,s+12,a+t),C=h("bottom",i,o,s,o+t),b=h("mid",r,o+t,r+t,c),P=(G,Z,st,lt,_t,Ut=t)=>Ge.push({a:G,b:Z,axis:st,c:lt,p:_t,w:Ut});for(let[G,Z,st]of[[u,d,i],[u,v,r],[u,m,s-t]])P(G,Z,"z",n+t,st+t/2);for(let[G,Z,st]of[[d,p,i],[v,p,r],[m,p,s-t]])P(G,Z,"z",a,st+t/2);for(let[G,Z,st]of[[p,f,i],[p,g,r],[p,_,s-t]])P(G,Z,"z",a+t,st+t/2);for(let[G,Z,st]of[[f,C,i],[g,C,r],[_,C,s-t]])P(G,Z,"z",o,st+t/2);P(C,b,"z",o+t,r+t/2);let R={x0:i+t,x1:r,z0:n+t,z1:a};Tt.push(Ie(_e({},R),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let F=Tt.length-1;Rt.park=F;let D=Math.round((R.x0+R.x1)/2),O=Math.round((R.z0+R.z1)/2);P(F,u,"z",R.z0,D,2.6),P(F,p,"z",R.z1,D,2.6),P(F,d,"x",R.x0,O,2.6),P(F,v,"x",R.x1,O,2.6);let tt=(R.z0+R.z1)/2-.9-1.2,w={x0:R.x0+4,x1:R.x0+12,z0:tt-8,z1:tt},I={x0:R.x1-11,x1:R.x1-4,z0:tt-6,z1:tt};Ms.push(w,I),Rt.pond=w,Rt.play=I,Rt.trees=[[R.x0+2.5,R.z0+2.5],[R.x1-2.5,R.z0+2.5],[R.x0+2.5,R.z1-2.5],[R.x1-2.5,R.z1-2.5],[R.x0+16,R.z0+4],[R.x0+18,R.z1-4]];for(let[G,Z]of Rt.trees)Ms.push({x0:G-.3,x1:G+.3,z0:Z-.3,z1:Z+.3});Rt.benches=[[D-3,R.z0+5.5],[D+3,R.z1-5.5]];for(let[G,Z]of Rt.benches)Ms.push({x0:G-1,x1:G+1,z0:Z-.35,z1:Z+.35});Rt.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:c},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Rt.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Rt.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:c,F:n,RW:t};let et=(G,Z,st,lt,_t,Ut,W,at,xt)=>Rt.buildings.push({x:G,z:Z,w:st,d:lt,floors:_t,color:Ut,sign:W,kind:at,sub:xt}),it={x0:r+t,x1:s-t,z0:n+t,z1:a},N={x0:i+t,x1:r,z0:a+t,z1:o},Y={x0:r+t,x1:s-t,z0:a+t,z1:o},j=(G,Z)=>{let st=(G.x1-G.x0-2-(Z-1)*1.5)/Z;return[...Array(Z)].map((lt,_t)=>({x:G.x0+1+st/2+_t*(st+1.5),w:st}))};{let G=kn.shops&&kn.shops.length?kn.shops:Hx(),Z=(it.x1-it.x0-2-1.5)/2,st=12;G.slice(0,4).forEach((lt,_t)=>{let Ut=it.x0+1+_t%2*(Z+1.5),W=_t<2;Vx(W?u:p,Ut,W?it.z0:it.z1-st,Z,st,W?"N":"S",lt,-4-_t)})}Ox(N,p),j(N,2).forEach((G,Z)=>et(G.x,N.z1-5,G.w,6,2,["#FFF3A0","#C8B6FF"][Z],["\u{1F4DA} \u05E1\u05E4\u05E8\u05D9\u05D9\u05D4","\u{1F3E6} \u05D1\u05E0\u05E7"][Z],"civic"));let U=j(Y,3);et(U[0].x,Y.z0+6,U[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),et(U[1].x,Y.z0+6,U[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),et(U[2].x,(Y.z0+Y.z1)/2,U[2].w,Y.z1-Y.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),et((U[0].x+U[1].x)/2,Y.z1-5.5,U[1].x-U[0].x+U[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),et(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),kx(C,r+t+1,o+t),et(r+t+29,o+t+7,10,8,1,"#FFE0E0","\u{1F4EE} \u05D3\u05D5\u05D0\u05E8","shop"),et(i-8,n+18,7,8,1,"#F7E3C8","","home"),et(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),et(s+8,n+18,8,8,1,"#DDE7F7","","home"),et(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}function Ox(n,t){let e=Math.round((n.x0+n.x1)/2),i=n.z0,s=(v,g,p,C,b,P,R)=>(Tt.push({x0:g,x1:C,z0:p,z1:b,garden:!1,kind:P,house:Vr,office:v,wall:R}),Tt.length-1),r=s("lobby",e-4,i,e+4,i+6,11,"#FFF3D6"),a=s("a",e-12,i,e-4,i+6,10,"#DCE9F7"),o=s("b",e+4,i,e+12,i+6,10,"#E2F4DC"),c=s("hall",e-12,i+6,e+12,i+9,12,"#F4F1EA"),h=s("c",e-12,i+9,e-4,i+15,10,"#FBE3EC"),u=s("mine",e-4,i+9,e+4,i+15,13,"#FFE7A8"),d=s("e",e+4,i+9,e+12,i+15,10,"#E8E0FF");Ge.push({a:r,b:t,axis:"z",c:i,p:e});for(let[v,g]of[[r,e],[a,e-8],[o,e+8]])Ge.push({a:v,b:c,axis:"z",c:i+6,p:g});for(let[v,g]of[[h,e-8],[u,e],[d,e+8]])Ge.push({a:v,b:c,axis:"z",c:i+9,p:g});gn[`${a}N`]=[e-10.5,e-6],gn[`${o}N`]=[e+6,e+10.5],gn[`${r}N`]=[e-2.6,e+2.6],gn[`${h}S`]=[e-10,e-6],gn[`${u}S`]=[e-2,e+2],gn[`${d}S`]=[e+6,e+10],gn[`${a}W`]=i+3,gn[`${h}W`]=i+12,gn[`${o}E`]=i+3,gn[`${d}E`]=i+12;let f=[],m=(v,g,p,C,b=0)=>f.push({id:"w:"+v,model:g,gx:p,gz:C,rot:b,inRoom:!0,locked:!0,town:!0}),_=(v,g,p)=>{m("desk_"+v,"desk",g,p),m("pc_"+v,"pc",g,p-.05),m("chair_"+v,"ochair",g,p+1.05,2)};_("a",e-8,i+1.4),m("plant_a","plant",e-11.2,i+5.1),m("shelf_a","shelf",e-4.5,i+3,3),_("b",e+8,i+1.4),m("cooler_b","cooler",e+11.3,i+5.2),m("plant_b","plant",e+4.8,i+5.1),_("c",e-8,i+11.4),m("shelf_c","shelf",e-11.5,i+12,1),m("plant_c","plant",e-4.8,i+14.2),_("e",e+8,i+11.4),m("plant_e","plant",e+11.2,i+14.2),m("books_e","books",e+8.7,i+11.3),_("mine",e+1.4,i+11.5),m("plant_mine","plant",e-3.2,i+14.2),m("shelf_mine","shelf",e-3.5,i+11.6,1),m("books_mine","books",e+2.15,i+11.35),m("pic_mine","picture",e+2.6,i+9.3),m("desk_boss","reception",e+2.3,i+3,3),m("plant_l1","plant",e-3.2,i+.9),m("plant_l2","plant",e+3.2,i+.9),m("cooler_l","cooler",e-3.3,i+4.6),m("clock_l","clock",e-2,i+5.8),Rt.office={lobby:r,hall:c,mine:u,rooms:[r,a,o,c,h,u,d],x0:e-12,x1:e+12,z0:i,z1:i+15,cx:e,items:f,chair:"w:chair_mine",boss:{id:"w:manager_g",model:"manager_g",x:e+3.3,z:i+3,yaw:-Math.PI/2},meet:{x:e+1.1,z:i+3},workers:[["teacher_g","a"],["pilot_b","b"],["builder_b","c"],["dancer_g","e"]].map(([v,g])=>({id:"w:"+v,model:v,chair:"w:chair_"+g}))}}function kx(n,t,e){Tt.push({x0:t,x1:t+18,z0:e,z1:e+12,garden:!1,kind:14,house:bs,shop:!0,wall:"#FFF8E6"});let r=Tt.length-1,a=t+3;Ge.push({a:r,b:n,axis:"z",c:e,p:a}),gn[`${r}N`]=[t+9,t+12.5,t+16],gn[`${r}E`]=e+6;let o=(g,p,C,b)=>Ms.push({x0:t+g,x1:t+p,z0:e+C,z1:e+b}),c={x0:6.5,x1:10,z0:1.6,z1:2.4};o(c.x0,c.x1,c.z0,c.z1),o(.3,1.7,.5,2.7);let h=[{z0:4.6,z1:5.4},{z0:8,z1:8.8}],u=4.5,d=15.5;for(let g of h)o(u,d,g.z0,g.z1);o(4.5,15.5,11.1,12);let f=kn.foods&&kn.foods.length?kn.foods:Ux,m=[{z:h[0].z0,out:-1},{z:h[0].z1,out:1},{z:h[1].z0,out:-1},{z:h[1].z1,out:1}],_=[],v=0;m.forEach((g,p)=>{let C=Math.floor(f.length/4)+(p<f.length%4?1:0),b=(d-u)/Math.max(1,C);for(let P=0;P<C;P++,v++){let R=t+u+b*(P+.5),F=e+g.z;_.push({food:f[v],x:R,z:F,w:b,out:g.out,stand:{x:R,z:F+g.out*.95},yaw:g.out<0?0:Math.PI})}}),Rt.store={room:r,x0:t,x1:t+18,z0:e,z1:e+12,cx:t+18/2,door:{x:a,z:e},entry:{x:a,z:e+1.7},outside:{x:a,z:e-2},counter:{x0:t+c.x0,x1:t+c.x1,z0:e+c.z0,z1:e+c.z1},cashier:{id:"g:cashier",model:"sali_g",x:t+8.6,z:e+.9,yaw:0},pay:{x:t+8.4,z:e+3.35},shopper:{id:"g:shopper",model:"teacher_b",x:t+12.5,z:e+10,yaw:Math.PI},rows:h.map(g=>({x0:t+u,x1:t+d,z0:e+g.z0,z1:e+g.z1})),slots:_}}function Hx(){let n=(t,e,i,s)=>({id:t,emoji:e,en:i,he:i,price:s});return[{key:"furniture",title:"\u{1F6CB}\uFE0F \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",sub:"Furniture",color:"#FFB86B",items:[n("bed","\u{1F6CF}\uFE0F","bed",300),n("sofa","\u{1F6CB}\uFE0F","sofa",350),n("table","\u{1F37D}\uFE0F","table",300),n("chair","\u{1FA91}","chair",120),n("armchair","\u{1F4BA}","armchair",200),n("bathtub","\u{1F6C1}","bathtub",400),n("toilet","\u{1F6BD}","toilet",250),n("nightstand","\u{1F5C4}\uFE0F","nightstand",150)]},{key:"decor",title:"\u{1F5BC}\uFE0F \u05E2\u05D9\u05E6\u05D5\u05D1 \u05DC\u05D1\u05D9\u05EA",sub:"Home decor",color:"#C8B6FF",items:[n("picture","\u{1F5BC}\uFE0F","picture",140),n("clock","\u{1F570}\uFE0F","clock",130),n("lamp","\u{1F4A1}","lamp",120),n("rug_heart","\u2764\uFE0F","heart rug",160),n("plant","\u{1FAB4}","plant",90),n("mirror","\u{1FA9E}","mirror",200)]},{key:"toys",title:"\u{1F9F8} \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD",sub:"Toys",color:"#FF8FB1",items:[n("teddy","\u{1F9F8}","teddy bear",150),n("guitar","\u{1F3B8}","guitar",350),n("ball","\u26BD","ball",110),n("piano","\u{1F3B9}","piano",700),n("tv","\u{1F4FA}","TV",500),n("unicorn","\u{1F984}","unicorn",900)]},{key:"garden",title:"\u{1F33B} \u05D2\u05D9\u05E0\u05D4 \u05D5\u05D7\u05D9\u05D5\u05EA",sub:"Garden & pets",color:"#9BE38F",items:[n("tree","\u{1F333}","tree",400),n("flower","\u{1F33B}","flower",90),n("cat","\u{1F431}","cat",600),n("dog","\u{1F436}","dog",600),n("fountain","\u26F2","fountain",700),n("butterfly","\u{1F98B}","butterfly",120)]}]}var Ru=n=>n<=bs;function Vx(n,t,e,i,s,r,a,o){Tt.push({x0:t,x1:t+i,z0:e,z1:e+s,garden:!1,kind:15,house:o,shop:!0,wall:a.wall||"#FFF6FB"});let c=Tt.length-1,h=r==="N"?1:-1,u=r==="N"?e:e+s,d=I=>t+I,f=I=>u+h*I,m=(I,et)=>({x:d(I),z:f(et)}),_=I=>h>0?I:Math.PI-I,v=(I,et,it,N)=>Ms.push({x0:d(I),x1:d(et),z0:Math.min(f(it),f(N)),z1:Math.max(f(it),f(N))}),g=t+3;Ge.push({a:c,b:n,axis:"z",c:u,p:g}),gn[`${c}${r}`]=[t+9,t+12.5],gn[`${c}E`]=e+s/2;let p={x0:6.5,x1:10,z0:1.6,z1:2.4};v(p.x0,p.x1,p.z0,p.z1),v(.3,1.7,.5,2.7);let C=a.items||[],b=[4.6,7.6,10.4],P=Math.max(1,Math.ceil(C.length/b.length)),R=3.6,D=(i-1.6-R)/P,O=Math.min(1.5,D-.45),tt=C.map((I,et)=>{let it=Math.floor(et/P),N=et%P,Y=R+D*(N+.5),j=b[it];return v(Y-O/2,Y+O/2,j-O/2,j+O/2),Ie(_e({item:I},m(Y,j)),{w:D,size:O,stand:m(Y,j-O/2-.75),yaw:_(0),rot:h>0?2:0})}),w={key:a.key,title:a.title,sub:a.sub,color:a.color||"#FFB86B",house:o,room:c,face:r,f:h,x0:t,x1:t+i,z0:e,z1:e+s,cx:t+i/2,door:{x:g,z:u},entry:m(3,1.7),outside:m(3,-2),counter:{x0:d(p.x0),x1:d(p.x1),z0:Math.min(f(p.z0),f(p.z1)),z1:Math.max(f(p.z0),f(p.z1))},cashier:Ie(_e({id:"s:"+a.key,model:a.cashier||"manager_b"},m(8.6,.9)),{yaw:_(0)}),pay:m(8.4,3.35),carts:[0,1,2].map(I=>m(1,1+I*.45)),spots:tt};Rt.goods.push(w)}var Fn=n=>n>=0&&Tt[n]?Tt[n].house:-1,Dt=ia(Tt),Hn={x0:Le[0].x0,x1:Le[0].x1,z0:Le[0].z0,z1:Le[0].z1},Xl={x:(Hn.x0+Hn.x1)/2,z:(Hn.z0+Hn.z1)/2},Rn=3,mn=.16,Zn=1.7,Hr=2.3,ur=.16;function Fu(n,t=0){let e=s=>Tt[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function Gx(n){let t=Ge.find(e=>e.gate&&e.a===Le[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function ee(n,t){for(let e=0;e<Tt.length;e++){let i=Tt[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Fi(n){let t=Tt[n];return new k((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var dr=[];function Pu(n,t){let e=0;for(let i of dr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function Wx(){let n=[];return Tt.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,c=Ge.filter(u=>(u.a===e||u.b===e)&&u.axis===s&&u.c===r&&u.p>a&&u.p<o).map(u=>u.p).sort((u,d)=>u-d),h=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:c,inward:h,lowered:!1,k:1})}}),n}function Iu(n,t,e){let i=Tt[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let h of["S","W","E"])s[h]<s[r]&&(r=h);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),c=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+mn,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-mn,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+mn,z:c,rotY:Math.PI/2}:{side:r,x:i.x1-mn,z:c,rotY:-Math.PI/2}}function Du(n){let t={walls:Wx(),wallGroups:[]},e=_s(7),i=Xl,s=[],r=Dt;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=d=>d[Math.floor(e()*d.length)];Tt.forEach(d=>{if(!d.street)for(let f=d.x0;f<d.x1;f++)for(let m=d.z0;m<d.z1;m++){let _;d.kind===0?_=a(["#E8B98A","#E2B080","#EDC296"]):d.kind===1?_=(f+m)%2?"#B8C7E0":"#FFFFFF":d.kind===2?_=a(["#D29E6C","#C99463","#D8A673"]):d.kind===3?_=(f+m)%2?"#CDEBFF":"#FFFFFF":d.kind===10?_=a(["#B9C6D8","#B3C0D2","#BECADB"]):d.kind===11?_=(f+m)%2?"#E9E2D6":"#F8F4EC":d.kind===12?_=a(["#D9D3C6","#D3CCBF"]):d.kind===13?_=a(["#F2C48D","#EDBD84","#F5CB97"]):d.kind===14?_=(f+m)%2?"#E6EEF2":"#FFFFFF":d.kind===15?_=a(["#E9D5B5","#E3CDAB","#EEDCBE"]):_=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(f+.5)*16,-3,(m+.5)*16,16,3,16,_])}});let o=[],c=(d,f)=>o.push([d*16,0,f*16,2,11,2,"#FFFFFF"],[d*16,11,f*16,1.4,1.4,1.4,"#F2EEE8"]);for(let d of Le){let f=d.garden,m=Tt[f],_=Ge.find(P=>(P.a===f||P.b===f)&&!P.gate),v=Ge.find(P=>P.gate&&P.a===f),g=[];if(_){let P=_.axis==="x"?{x:_.c,z:_.p}:{x:_.p,z:_.c},R=_.axis==="x"?{x:_.c===m.x0?1:-1,z:0}:{x:0,z:_.c===m.z0?1:-1},F=v?{x:v.p,z:v.c}:{x:P.x+R.x*(m.x1-m.x0),z:P.z+R.z*(m.z1-m.z0)},D=_.axis==="x"?{x:F.x,z:P.z}:{x:P.x,z:F.z};for(let[O,tt]of[[P,D],[D,F]]){let w=Math.ceil(Math.hypot(tt.x-O.x,tt.z-O.z)/.9);for(let I=0;I<=w;I++)g.push({x:O.x+(tt.x-O.x)*I/Math.max(w,1),z:O.z+(tt.z-O.z)*I/Math.max(w,1)})}g.forEach((O,tt)=>{ee(O.x,O.z)!==f&&!(v&&Math.abs(O.z-v.c)<.6)||s.push([O.x*16,-2.8,O.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let p=(P,R)=>g.some(F=>Math.abs(F.x-P)<.8&&Math.abs(F.z-R)<.8),C=(m.x1-m.x0)*(m.z1-m.z0);for(let P=0;P<Math.round(C/5);P++){let R=m.x0+.3+e()*(m.x1-m.x0-.6),F=m.z0+.3+e()*(m.z1-m.z0-.6);p(R,F)||s.push([R*16,0,F*16,1.2,2+e()*2,1.2,"#5CB83A"])}let b=(P,R)=>{let F=ee(P,R);return F>=0&&!Tt[F].garden};for(let P of["N","S","W","E"]){let R=P==="N"||P==="S",F=R?m.x0:m.z0,D=R?m.x1:m.z1,O=P==="N"?m.z0:P==="S"?m.z1:P==="W"?m.x0:m.x1,tt=P==="N"?m.z0+.1:P==="S"?m.z1-.1:P==="W"?m.x0+.1:m.x1-.1,w=P==="N"||P==="W"?-.4:.4,I=Y=>R?[Y,tt]:[tt,Y],et=Y=>R?b(Y,tt+w):b(tt+w,Y),it=Ge.filter(Y=>(Y.a===f||Y.b===f)&&Y.axis===(R?"z":"x")&&Y.c===O).map(Y=>Y.p),N=Y=>it.some(j=>Math.abs(Y-j)<.9);for(let Y=F+.5;Y<D;Y+=1){if(et(Y)||N(Y))continue;c(...I(Y));let j=Y+1;if(j<D&&!et(j)&&!N(j)){let[U,G]=I(Y+.5);o.push(R?[U*16,6,G*16,16,1.5,1,"#FFFFFF"]:[U*16,6,G*16,1,1.5,16,"#FFFFFF"])}}}}let h=(d,f)=>Tt.some(m=>d>m.x0-.6&&d<m.x1+.6&&f>m.z0-.6&&f<m.z1+.6);for(let d=0;d<40*Le.length;d++){let f=Dt.x0-6+e()*(Dt.x1-Dt.x0+12),m=Dt.z0-6+e()*(Cu-Dt.z0+6);h(f,m)||(e()<.5?s.push([f*16,-4,m*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([f*16,-4,m*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}xn>=0&&Yx(s,o,e,a);let u=Cn(s,{seed:3,jitter:.03});if(u.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),n.add(u),n.add(Cn(o,{seed:11,jitter:.03})),xn>=0&&n.add(t1()),t.roofs=[],xn>=0){Le.forEach((m,_)=>{let v=[],g=m.roof||(_===0?"#F27BA8":"#4A90D9"),p="#"+new Xt(g).multiplyScalar(.85).getHexString();Tt.forEach(b=>{if(b.house!==_||b.garden)return;let P=b.x1-b.x0,R=b.z1-b.z0,F=(b.x0+b.x1)/2,D=(b.z0+b.z1)/2;for(let O=0;O<5;O++){let tt=O*Math.min(P,R)*.11;if(P-tt*2<=.4||R-tt*2<=.4)break;v.push(rt(F,O*.4,D,P+.4-tt*2,.4,R+.4-tt*2,O%2?g:p))}});let C=Cn(v,{seed:40+_,jitter:.03});C.position.y=Rn,n.add(C),t.roofs.push({house:_,group:C,k:1})});let d=Rt.office;if(d){let m=d.x1-d.x0,_=d.z1-d.z0,v=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,p=[rt(v,0,g,m+.4,.3,_+.4,"#8796B0"),rt(v,.3,g,m-.6,.06,_-.6,"#A9B6CB")];for(let[b,P,R,F]of[[v,d.z0-.1,m+.4,.2],[v,d.z1+.1,m+.4,.2],[d.x0-.1,g,.2,_+.4],[d.x1+.1,g,.2,_+.4]])p.push(rt(b,.3,P,R,.4,F,"#6F7E99"));p.push(rt(v+6,.3,g+2,2,.8,2,"#C0C7D1"),rt(v-7,.3,g-3,1.4,.5,1.4,"#C0C7D1"));let C=Cn(p,{seed:77,jitter:.02});C.position.y=Rn,n.add(C),t.roofs.push({house:Vr,group:C,k:1})}let f=Rt.store;if(f){let m=f.x1-f.x0,_=f.z1-f.z0,v=(f.x0+f.x1)/2,g=(f.z0+f.z1)/2,p=[rt(v,0,g,m+.4,.3,_+.4,"#5CA86A"),rt(v,.3,g,m-.6,.06,_-.6,"#8ACB93")];for(let[R,F,D,O]of[[v,f.z0-.1,m+.4,.2],[v,f.z1+.1,m+.4,.2],[f.x0-.1,g,.2,_+.4],[f.x1+.1,g,.2,_+.4]])p.push(rt(R,.3,F,D,.4,O,"#3F8A4E"));let C=Cn(p,{seed:78,jitter:.02});C.position.y=Rn,n.add(C),t.roofs.push({house:bs,group:C,k:1});let b=new Re;t.foodPicks=[];let P=new qn({visible:!1});for(let R of f.slots){if(!R.food)continue;let F=Qx(R.food),D=Math.min(1,R.w*.8/F.scale.x);F.scale.multiplyScalar(D),F.position.set(R.x,1.62+F.scale.y/2,R.z+R.out*.3),F.userData={kind:"food",id:R.food.id},b.add(F);let O=new Oe(new Tn(R.w*.96,1.6,.55),P);O.position.set(R.x,.8,R.z+R.out*.22),O.userData={kind:"food",id:R.food.id},b.add(O),t.foodPicks.push(F,O)}n.add(b)}for(let m of Rt.goods){let _=m.x1-m.x0,v=m.z1-m.z0,g=(m.x0+m.x1)/2,p=(m.z0+m.z1)/2,C="#"+new Xt(m.color).multiplyScalar(.75).getHexString(),b=[rt(g,0,p,_+.4,.3,v+.4,C),rt(g,.3,p,_-.6,.06,v-.6,m.color)];for(let[R,F,D,O]of[[g,m.z0-.1,_+.4,.2],[g,m.z1+.1,_+.4,.2],[m.x0-.1,p,.2,v+.4],[m.x1+.1,p,.2,v+.4]])b.push(rt(R,.3,F,D,.4,O,C));let P=Cn(b,{seed:80+m.house,jitter:.02});P.position.y=Rn,n.add(P),t.roofs.push({house:m.house,group:P,k:1})}}return t.wallParent=new Re,n.add(t.wallParent),t.setWallColors=d=>Xx(t,d),t}function Xx(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||Tt[e.room].wall||"#FFF1DC",s=[],r=[],a=e.from;for(let f of e.doors)r.push([a,f-Zn/2,0,Rn],[f-Zn/2,f+Zn/2,Hr,Rn]),a=f+Zn/2;r.push([a,e.to,0,Rn]);let o=e.c+e.inward*mn/2,c=(f,m,_,v,g,p=mn,C=0,b)=>{let P=m-f;if(P<=0)return;let R=(f+m)/2,F=o+e.inward*C;e.axis==="z"?s.push([R*16,_*16,F*16,P*16,(v-_)*16,p*16,g,b]):s.push([F*16,_*16,R*16,p*16,(v-_)*16,P*16,g,b])};for(let[f,m,_,v]of r)c(f,m,_,v,i),c(f,m,_,Math.min(v,.18),"#FFFFFF",mn+.04,.02),Tt[e.room].kind===3&&c(f,m,_,Math.min(v,1.3),"#9FD8F5",mn+.04,.02),v>=Rn&&c(f,m,Rn-.12,Rn,"#FFFFFF",mn+.02,0);for(let f of e.doors)c(f-Zn/2-.12,f-Zn/2,0,Hr,"#FFFFFF",mn+.06,.02),c(f+Zn/2,f+Zn/2+.12,0,Hr,"#FFFFFF",mn+.06,.02),c(f-Zn/2-.12,f+Zn/2+.12,Hr,Hr+.12,"#FFFFFF",mn+.06,.02);let h=gn[`${e.room}${e.side}`],u=h==null?[]:Array.isArray(h)?h:[h];for(let f of u)c(f-1.05,f+1.05,1.05,2.55,"#FFFFFF",mn+.06,0),c(f-.9,f+.9,1.2,2.4,"#BDE7FF",mn+.08,0,"glow"),c(f-.04,f+.04,1.2,2.4,"#FFFFFF",mn+.1,0),c(f-.9,f+.9,1.76,1.84,"#FFFFFF",mn+.1,0);let d=Cn(s,{seed:e.room*10+e.c,jitter:.015});d.scale.y=e.k,e.group=d,n.wallGroups.push(d),n.wallParent.add(d)}}function Lu(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let c=o.house===r?0:1;o.k+=(c-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Rn+(1-o.k)*4}let a=o=>(n.roofs||[]).some(c=>c.house===Tt[o].house&&c.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let c=o.axis==="z"?t.z:t.x,h=o.axis==="z"?e.z:e.x,u=!s&&(c-o.c)*(h-o.c)<0;o.lowered=u;let d=u?.12:1;o.k+=(d-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function zu(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var rt=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function Yx(n,t,e,i){let{x0:s,x1:r,F:a}=Rt.box;for(let h of Rt.roads){let u=Tt[h];n.push(rt((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(h,u,d)=>Rt.lines.some(f=>f!==d&&(f.axis==="x"?Math.abs(u-f.c)<2.6&&h>f.a-.1&&h<f.b+.1:Math.abs(h-f.c)<2.6&&u>f.a-.1&&u<f.b+.1));for(let h of Rt.lines){let u=h.b-h.a,d=(h.a+h.b)/2;h.axis==="x"?n.push(rt(d,-.1,h.c,u,.1,5,"#5B5F6B")):n.push(rt(h.c,-.1,d,5,.1,u,"#5B5F6B"))}for(let h of Rt.lines)for(let u=h.a+1.5;u<h.b-1;u+=3){let[d,f]=h.axis==="x"?[u,h.c]:[h.c,u];o(d,f,h)||n.push(h.axis==="x"?rt(d,0,f,1.4,.02,.18,"#FFFFFF"):rt(d,0,f,.18,.02,1.4,"#FFFFFF"))}for(let h of Rt.lines.filter(u=>u.axis==="z"))for(let u of Rt.lines.filter(d=>d.axis==="x")){let d=h.c,f=u.c;if(!(d<u.a-2.6||d>u.b+2.6||f<h.a-2.6||f>h.b+2.6))for(let m=-2;m<=2;m++){for(let _ of[-4.2,4.2])f+_>h.a&&f+_<h.b&&n.push(rt(d+m*.9,0,f+_,.5,.02,1.6,"#FFFFFF"));for(let _ of[-4.2,4.2])d+_>u.a&&d+_<u.b&&n.push(rt(d+_,0,f+m*.9,1.6,.02,.5,"#FFFFFF"))}}for(let h=Math.floor(s)+.5;h<r;h+=1)ee(h,a-.5)>=0||t.push(rt(h,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let h of Rt.lines)for(let u=h.a+4;u<h.b-2;u+=11)for(let d of[-1,1]){let[f,m]=h.axis==="x"?[u,h.c+d*3.6]:[h.c+d*3.6,u];if(o(f,m,null)||ee(f,m)<0||!Tt[ee(f,m)].street)continue;let[_,v]=h.axis==="x"?[0,-d*.35]:[-d*.35,0];t.push(rt(f,0,m,.16,3.2,.16,"#59606E"),rt(f+_,3.2,m+v,h.axis==="x"?.3:.7,.12,h.axis==="x"?.7:.3,"#59606E"),rt(f+_*1.6,3.08,m+v*1.6,.36,.14,.36,"#FFF3B0","glow"))}Zx(n,t,e,i);for(let h of Rt.buildings)Jx(h,t,e);Rt.store&&Kx(n,t);for(let h of Rt.goods)jx(t,h);let c=Dt;for(let h=0;h<160;h++){let u=c.x0-14+e()*(c.x1-c.x0+28),d=c.z0-14+e()*(c.z1-c.z0+28);if(ee(u,d)>=0||qx(u,d,1.5)||Rt.buildings.some(m=>Math.abs(u-m.x)<m.w/2+1.5&&Math.abs(d-m.z)<m.d/2+1.5)||d>c.z0-2&&d<a&&u>c.x0&&u<c.x1)continue;let f=1.2+e()*1.2;n.push(rt(u,0,d,.3,f,.3,"#8B5A2B"),rt(u,f,d,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var qx=(n,t,e)=>Tt.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function Zx(n,t,e,i){let s=Tt[Rt.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(rt(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let _=0;_<120;_++)n.push(rt(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=Ge.filter(_=>_.a===Rt.park);n.push(rt(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),rt(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let _ of["N","S","W","E"]){let v=_==="N"||_==="S",g=v?s.x0:s.z0,p=v?s.x1:s.z1,C=_==="N"?s.z0:_==="S"?s.z1:_==="W"?s.x0:s.x1,b=C+(_==="N"||_==="W"?.15:-.15),P=o.filter(R=>R.axis===(v?"z":"x")&&R.c===C).map(R=>R.p);for(let R=g+.5;R<p;R+=1){if(P.some(O=>Math.abs(R-O)<1.4))continue;let[F,D]=v?[R,b]:[b,R];t.push(rt(F,0,D,v?1.02:.3,.55,v?.3:1.02,"#3E9B45"))}}let c=Rt.pond;n.push(rt((c.x0+c.x1)/2,-.1,(c.z0+c.z1)/2,c.x1-c.x0,.14,c.z1-c.z0,"#C9B79C")),n.push(rt((c.x0+c.x1)/2,-.06,(c.z0+c.z1)/2,c.x1-c.x0-.6,.14,c.z1-c.z0-.6,"#6EC6FF","glow")),n.push(rt(c.x0+2.5,.05,c.z0+3,.6,.3,.4,"#FFD43B"),rt(c.x0+2.75,.3,c.z0+3,.3,.25,.3,"#FFD43B")),n.push(rt(c.x1-2,.05,c.z1-2.5,1.4,.06,1.4,"#4CB050"));let h=Rt.play;n.push(rt((h.x0+h.x1)/2,-.05,(h.z0+h.z1)/2,h.x1-h.x0,.08,h.z1-h.z0,"#F2D7A0"));let u=h.x0+1.8,d=h.z0+2;t.push(rt(u,0,d,1.2,1.6,1.2,"#FF5C9A"),rt(u,1.6,d,1.4,.15,1.4,"#FFD43B"),rt(u,1.75,d,.1,.8,.1,"#FFFFFF"));for(let _=0;_<6;_++)t.push(rt(u+.9+_*.42,1.45-_*.27,d,.45,.12,.8,"#3FA9F5"));let f=h.x1-2.2,m=h.z1-2;t.push(rt(f-1.6,0,m,.15,2.2,.15,"#8E6CFF"),rt(f+1.6,0,m,.15,2.2,.15,"#8E6CFF"),rt(f,2.2,m,3.4,.15,.15,"#8E6CFF"));for(let _ of[-.7,.7])t.push(rt(f+_,.6,m,.6,.08,.35,"#FF8A3D"),rt(f+_-.25,.68,m,.03,1.5,.03,"#59606E"),rt(f+_+.25,.68,m,.03,1.5,.03,"#59606E"));for(let[_,v]of Rt.trees)t.push(rt(_,0,v,.4,1.8,.4,"#8B5A2B"),rt(_,1.6,v,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),rt(_,3.2,v,1.4,.8,1.4,"#5CC23A"));for(let[_,v]of Rt.benches)t.push(rt(_,.35,v,2,.12,.6,"#C88A54"),rt(_,.47,v-.28,2,.5,.1,"#C88A54"),rt(_-.85,0,v,.12,.35,.5,"#59606E"),rt(_+.85,0,v,.12,.35,.5,"#59606E"))}function $x(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,c,h]of i)for(let u=.3;u<16&&u<r;u+=.5){let d=ee(n.x+o*(h+u),n.z+c*(h+u));if(d>=0&&Tt[d].street){r=u,s=a;break}}return s}function Jx(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(rt(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(rt(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Xt(n.color).multiplyScalar(.8).getHexString()));let o=$x(n);n.face=o;let c=(u,d,f)=>{if(u==="S"||u==="N"){let m=n.z+(u==="S"?a+.03:-a-.03);t.push(rt(n.x+d,f,m,.9,.9,.08,"#BDE7FF","glow"))}else{let m=n.x+(u==="E"?r+.03:-r-.03);t.push(rt(m,f,n.z+d,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let d=u*2.2+1;for(let f of["S","N","E","W"]){let m=f==="S"||f==="N"?n.w:n.d,_=Math.max(1,Math.floor((m-1)/2.2));for(let v=0;v<_;v++){let g=-m/2+m/_*(v+.5);u===0&&f===o&&Math.abs(g)<1.6||c(f,g,d)}}}let h=(u,d,f)=>{o==="S"||o==="N"?t.push(rt(n.x,0,n.z+(o==="S"?a+.06:-a-.06),u,d,.12,f)):t.push(rt(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,d,u,f))};if(n.kind==="fire"?h(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?h(1.4,1.8,"#59606E"):h(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let u=n.z+(o==="S"?a+.5:-a-.5);for(let d=0;d<6;d++)t.push(rt(n.x-1.5+d*.6,2.15,u,.6,.12,1,d%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(rt(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(rt(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),rt(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(rt(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),rt(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(o==="S"?a+3:-a-3);t.push(rt(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let d of[-3,3])t.push(rt(n.x+d,0,u,.3,2.6,.3,"#DDDDDD"),rt(n.x+d+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function Kx(n,t){let e=Rt.store,i=e.counter,s=(i.x0+i.x1)/2,r=(i.z0+i.z1)/2,a=i.x1-i.x0,o=i.z1-i.z0;t.push(rt(s,0,r,a,.92,o,"#8E6CFF"),rt(s,.92,r,a+.1,.06,o+.1,"#FFFFFF")),t.push(rt(s+.6,.98,r,a-1.6,.03,o-.2,"#3A3A44"));let c=i.x0+.6;t.push(rt(c,.98,r,.55,.22,.45,"#59606E"),rt(c,1.2,r+.05,.42,.3,.06,"#59606E"),rt(c,1.24,r+.09,.34,.22,.02,"#BDE7FF","glow")),t.push(rt(s,2.35,r-.2,1.6,.4,.06,"#FFD43B"),rt(s-.5,2.75,r-.2,.04,.45,.04,"#59606E"),rt(s+.5,2.75,r-.2,.04,.45,.04,"#59606E"));for(let d=0;d<3;d++)Nu(t,e.x0+1,e.z0+1+d*.45);for(let d of e.rows){let f=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,_=d.x1-d.x0,v=d.z1-d.z0;t.push(rt(f,0,m,_,.12,v,"#59606E"),rt(f,0,m,_,1.6,.1,"#E8E0D0"));for(let g of[.5,.95])t.push(rt(f,g,m,_,.05,v,"#FFFFFF"));t.push(rt(d.x0+.05,0,m,.1,1.6,v,"#59606E"),rt(d.x1-.05,0,m,.1,1.6,v,"#59606E"))}for(let d of e.slots){if(!d.food)continue;let f=Bx[d.food.id]||"#C0C7D1",m="#"+new Xt(f).multiplyScalar(.82).getHexString(),_=Math.max(2,Math.floor((d.w-.3)/.3));for(let v of[.12,.55,1])for(let g=0;g<_;g++){let p=d.x-(_-1)*.3/2+g*.3;t.push(rt(p,v,d.z+d.out*.22,.24,.24,.24,(g+Math.round(v*10))%2?f:m))}t.push(rt(d.x,.47,d.z+d.out*.39,d.w-.1,.08,.03,f))}let h=(e.rows[0].x0+e.rows[0].x1)/2,u=e.rows[0].x1-e.rows[0].x0;t.push(rt(h,0,e.z1-.45,u,.95,.85,"#DDF3FF"),rt(h,.95,e.z1-.45,u-.1,.04,.75,"#BDE7FF","glow"));for(let d=e.rows[0].x0+1;d<e.rows[0].x1;d+=1.4)t.push(rt(d,.99,e.z1-.45,.6,.12,.4,["#FF8FB1","#8EC5FF","#FFE28A"][Math.round(d)%3]));for(let d=0;d<6;d++)t.push(rt(e.door.x-1.5+d*.6,2.4,e.z0-.5,.6,.12,1,d%2?"#FFFFFF":"#5CC26F"))}function jx(n,t){let e=t.counter,i=t.f,s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,a=e.x1-e.x0,o=e.z1-e.z0;n.push(rt(s,0,r,a,.92,o,t.color),rt(s,.92,r,a+.1,.06,o+.1,"#FFFFFF"));let c=e.x0+.6;n.push(rt(c,.98,r,.55,.22,.45,"#59606E"),rt(c,1.2,r+.05*i,.42,.3,.06,"#59606E"),rt(c,1.24,r+.09*i,.34,.22,.02,"#BDE7FF","glow")),n.push(rt(s,2.35,r-.2*i,1.6,.4,.06,"#FFD43B"));for(let h of t.carts)Nu(n,h.x,h.z);for(let h of t.spots)n.push(rt(h.x,0,h.z,h.size,.15,h.size,"#FFFFFF"),rt(h.x,0,h.z,h.size+.06,.05,h.size+.06,t.color));for(let h=0;h<6;h++)n.push(rt(t.door.x-1.5+h*.6,2.4,t.door.z-.5*i,.6,.12,1,h%2?"#FFFFFF":t.color))}function Nu(n,t,e){n.push(rt(t,.42,e,.55,.38,.75,"#C8D0DA"),rt(t,.46,e,.47,.32,.67,"#E9EDF2")),n.push(rt(t,.8,e-.42,.55,.05,.05,"#E53935"));for(let[i,s]of[[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]])n.push(rt(t+i,0,e+s,.08,.12,.08,"#3A3A44"))}function Qx(n){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=220,t.height=150,e.fillStyle="rgba(255,255,255,0.96)";let i=20;e.beginPath(),e.moveTo(i,0),e.arcTo(t.width,0,t.width,t.height,i),e.arcTo(t.width,t.height,0,t.height,i),e.arcTo(0,t.height,0,0,i),e.arcTo(0,0,t.width,0,i),e.closePath(),e.fill(),e.strokeStyle="#FFB300",e.lineWidth=6,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font="50px sans-serif",e.fillText(n.emoji||"",t.width/2,36),e.fillStyle="#3A2A4D",e.font="bold 36px sans-serif",e.fillText(n.en||n.id,t.width/2,86,t.width-16),e.fillStyle="#E8590C",e.font="bold 28px sans-serif",e.fillText(n.tag||n.price+" \u20AA",t.width/2,124,t.width-16);let s=new si(t);s.colorSpace=Ke;let r=new mi(new ii({map:s,depthWrite:!1}));return r.scale.set(.7*(t.width/t.height),.7,1),r}function vs(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let c=new si(e);c.colorSpace=Ke;let h=new mi(new ii({map:c,depthWrite:!1})),u=t?1.5:1;return h.scale.set(u*e.width/e.height,u,1),h}function t1(){let n=new Re;for(let r of Le){if(!r.name)continue;let a=Gx(Le.indexOf(r)),o=vs(r.name);o.position.set(a?a.x:(r.x0+r.x1)/2,2.6,Cu+.3),n.add(o)}for(let r of Rt.buildings){if(!r.sign)continue;let a=r.kind==="shop"||r.kind==="school",o=vs(r.sign,r.sub||(a&&!/מכולת|דואר|קפה|גלידריה/.test(r.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));o.position.set(r.x,r.top+1.3,r.z),n.add(o)}let t=Rt.office;if(t){let r=vs("\u{1F4BC} \u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u05E2\u05D5\u05D1\u05D3\u05D9\u05DD = \u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD \u2B50");r.position.set(t.cx,Rn+1.6,(t.z0+t.z1)/2),n.add(r),t.sign=r;let a=Tt[t.mine],o=vs(kn.office||"\u{1F4BC} \u05D4\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05D9");o.scale.multiplyScalar(.7),o.position.set((a.x0+a.x1)/2,2.55,a.z0+.4),n.add(o),t.mineSign=o}let e=Rt.store;if(e){let r=vs("\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","Grocery store");r.position.set(e.cx,Rn+1.6,(e.z0+e.z1)/2),n.add(r),e.sign=r}for(let r of Rt.goods){let a=vs(r.title,r.sub);a.position.set(r.cx,Rn+1.6,(r.z0+r.z1)/2),n.add(a),r.sign=a}let i=Tt[Rt.park],s=vs("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return s.position.set((i.x0+i.x1)/2,3,i.z0+.5),n.add(s),n}var gr=.3,tn=.25,Te=0,xi=0,Es=Dt.x0,Ss=Dt.z0;function Yl(n,t,e,i){Es=Math.max(Dt.x0,Math.floor(n)),Ss=Math.max(Dt.z0,Math.floor(t)),Te=Math.round((Math.min(Dt.x1,Math.ceil(e))-Es)/tn),xi=Math.round((Math.min(Dt.z1,Math.ceil(i))-Ss)/tn)}Yl(Dt.x0,Dt.z0,Dt.x1,Dt.z1);var Bu=[];Tt.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=Ge.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||Zn)/2}));Bu.push(Ie(_e({},i),{doors:s}))}});function Ou(n,t,e){if(n<Dt.x0+e+ur||n>Dt.x1-e-ur||t<Dt.z0+e+ur||t>Dt.z1-e-ur||ee(n,t)<0)return!0;for(let i of Bu){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=ur+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of Ms)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var mr=Math.round((Dt.x1-Dt.x0)/tn),ql=Math.round((Dt.z1-Dt.z0)/tn),Gr=null;function ku(){if(Gr)return Gr;Gr=new Uint8Array(mr*ql);for(let n=0;n<ql;n++)for(let t=0;t<mr;t++)Gr[n*mr+t]=Ou(Dt.x0+(t+.5)*tn,Dt.z0+(n+.5)*tn,gr)?1:0;return Gr}function Zl(n,t,e){if(e!==gr)return Ou(n,t,e);let i=Math.floor((n-Dt.x0)/tn),s=Math.floor((t-Dt.z0)/tn);return i<0||s<0||i>=mr||s>=ql?!0:ku()[s*mr+i]===1}function $l(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function Jl(n,t){let e=n,i=gr;return{blocked:(a,o)=>{if(Zl(a,o,i))return!0;for(let c of e)if($l(a,o,c,i))return!0;for(let c of t)if((c.x-a)**2+(c.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(Zl(a,o,i))return!0;for(let c of e)if($l(a,o,c,i))return!0;return!1},others:t,boxes:e}}var $i=n=>Es+(n+.5)*tn,Ji=n=>Ss+(n+.5)*tn,fr=n=>Math.min(Te-1,Math.max(0,Math.floor((n-Es)/tn))),pr=n=>Math.min(xi-1,Math.max(0,Math.floor((n-Ss)/tn)));function e1(n){let t=new Uint8Array(Te*xi),e=ku(),i=Math.round((Es-Dt.x0)/tn),s=Math.round((Ss-Dt.z0)/tn);for(let o=0;o<xi;o++){let c=(s+o)*mr+i;for(let h=0;h<Te;h++)t[o*Te+h]=e[c+h]}let r=gr,a=(o,c,h,u,d)=>{let f=Math.max(0,Math.floor((o-Es)/tn)),m=Math.min(Te-1,Math.floor((h-Es)/tn)),_=Math.max(0,Math.floor((c-Ss)/tn)),v=Math.min(xi-1,Math.floor((u-Ss)/tn));for(let g=_;g<=v;g++)for(let p=f;p<=m;p++)d($i(p),Ji(g))&&(t[g*Te+p]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(c,h)=>$l(c,h,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(c,h)=>(o.x-c)**2+(o.z-h)**2<(2*r)**2);return t}function n1(n,t){let e=new Float64Array(Te*xi).fill(1/0),i=new Int32Array(Te*xi).fill(-1),s=[],r=(c,h)=>{s.push([h,c]);let u=s.length-1;for(;u>0;){let d=u-1>>1;if(s[d][0]<=s[u][0])break;[s[d],s[u]]=[s[u],s[d]],u=d}},a=()=>{let c=s[0],h=s.pop();if(s.length){s[0]=h;let u=0;for(;;){let d=2*u+1,f=d+1,m=u;if(d<s.length&&s[d][0]<s[m][0]&&(m=d),f<s.length&&s[f][0]<s[m][0]&&(m=f),m===u)break;[s[m],s[u]]=[s[u],s[m]],u=m}}return c};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[c,h]=a();if(c>e[h])continue;let u=h%Te,d=h/Te|0;for(let[f,m,_]of o){let v=u+f,g=d+m;if(v<0||g<0||v>=Te||g>=xi)continue;let p=g*Te+v;if(n[p]||f&&m&&(n[d*Te+v]||n[g*Te+u]))continue;let C=c+_;C<e[p]&&(e[p]=C,i[p]=h,r(p,C))}}return{dist:e,prev:i}}function i1(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let c=o/a;if(n.blocked(t+(i-t)*c,e+(s-e)*c))return!1}return!0}function Hu(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,c=Math.min(e,s)-7,h=Math.max(e,s)+7;if(a>Dt.x0||c>Dt.z0||o<Dt.x1||h<Dt.z1){Yl(a,c,o,h);let d=Uu(n,t,e,i,s);if(d)return d}return Yl(Dt.x0,Dt.z0,Dt.x1,Dt.z1),Uu(n,t,e,i,s)}function Uu(n,t,e,i,s){let r=e1(n),a=pr(e)*Te+fr(t),o=[];if(r[a]){let p=-1,C=1/0;for(let b=Math.max(0,pr(e)-4);b<=Math.min(xi-1,pr(e)+4);b++)for(let P=Math.max(0,fr(t)-4);P<=Math.min(Te-1,fr(t)+4);P++){let R=b*Te+P,F=($i(P)-t)**2+(Ji(b)-e)**2;!r[R]&&F<C&&!Zl(($i(P)+t)/2,(Ji(b)+e)/2,.05)&&(C=F,p=R)}if(p<0)return null;a=p,o.push({x:$i(a%Te),z:Ji(a/Te|0)})}let{dist:c,prev:h}=n1(r,a),u=pr(s)*Te+fr(i),d={x:i,z:s};if(r[u]||n.blocked(i,s)){let p=-1,C=1/0,b=2.6,P=ee(i,s),R=Math.ceil(b/tn);for(let F=Math.max(0,pr(s)-R);F<=Math.min(xi-1,pr(s)+R);F++)for(let D=Math.max(0,fr(i)-R);D<=Math.min(Te-1,fr(i)+R);D++){let O=F*Te+D,tt=($i(D)-i)**2+(Ji(F)-s)**2;tt<=b*b&&c[O]<1/0&&tt<C&&ee($i(D),Ji(F))===P&&(C=tt,p=O)}if(p<0)return null;u=p,d={x:$i(u%Te),z:Ji(u/Te|0)}}else if(c[u]===1/0)return null;let f=[];for(let p=u;p>=0&&p!==a;p=h[p])f.unshift({x:$i(p%Te),z:Ji(p/Te|0)});f.length?f[f.length-1]=d:f.push(d);let m=o.length?o[0]:{x:t,z:e},_=[],v=m,g=0;for(;g<f.length;){let p=g;for(let C=f.length-1;C>g;C--)if(i1(n,v.x,v.z,f[C].x,f[C].z)){p=C;break}_.push(f[p]),v=f[p],g=p+1}return o.concat(_)}var li=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function s1(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(li(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(li(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(li(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(li(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(li(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),li(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(li(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(li(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),li(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(li(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),li(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:Cn(s,{seed:n.length*7,jitter:.02}),L:e}}function sa(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function Vu(n){if(xn<0||!Rt.ring)return{update(){},cars:[]};let t=Rt.ring,e=1.25,i=(m,_)=>({x:m,z:_}),s=sa([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=sa([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Rt.lines[4],o=Rt.lines[5],c=sa([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),h=sa([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),d=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[c,.1,"#FF9F43"],[h,.3,"#8E6CFF"],[h,.8,"#FFFFFF"]].map(([m,_,v,g])=>{let{g:p,L:C}=s1(v,g);return n.add(p),{loop:m,d:m.total*_,speed:0,max:g?3.2:4.5,g:p,L:C}});function f(m,_){for(let v of d){let g=v.loop.at(v.d),p=!1;for(let F of _){let D=F.x-g.x,O=F.z-g.z,tt=D*g.dx+O*g.dz,w=Math.abs(D*g.dz-O*g.dx);if(tt>0&&tt<v.L/2+2.2&&w<1.3){p=!0;break}}for(let F of d){if(F===v||F.loop!==v.loop)continue;let D=((F.d-v.d)%v.loop.total+v.loop.total)%v.loop.total;if(D>0&&D<(v.L+F.L)/2+2){p=!0;break}}let C=p?0:v.max;v.speed+=(C-v.speed)*Math.min(1,m*(p?6:1.5)),v.d+=v.speed*m;let b=v.loop.at(v.d);v.g.position.set(b.x,0,b.z);let R=Math.atan2(b.dx,b.dz)-v.g.rotation.y;R=Math.atan2(Math.sin(R),Math.cos(R)),v.g.rotation.y+=R*Math.min(1,m*8)}}return{update:f,cars:d}}var Vn=new URLSearchParams(location.search),xr=Vn.get("thumb"),Gu=window.Android,Wu={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),ws.items=ws.items.map(t=>t.id===n?Ie(_e({},t),{inRoom:!1}):t),Ki.setState(JSON.stringify(ws))},onTapBuddy(n){Ki.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onShop(n,t){console.log("shop",n,t)},onGoods(n,t,e){console.log("goods",n,t,e)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){Ki.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")},onWork(n,t){console.log("work",n,t),t==="boss"&&setTimeout(()=>Ki.bossSays("\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1! \u05D4\u05D9\u05D5\u05DD \u05DE\u05EA\u05DB\u05D5\u05E0\u05E0\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D1\u05DE\u05D3\u05E2\u05D9\u05DD \u{1F52C} \u05DC\u05DA \u05DC\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05DA","desk",n),300),t==="boss-out"&&setTimeout(()=>Ki.bossSays("\u05DC\u05D4\u05EA\u05E8\u05D0\u05D5\u05EA! \u{1F44B}","",n),300)}},Ce={};for(let n of Object.keys(Wu))Ce[n]=(...t)=>{try{return Gu?Gu[n](...t):Wu[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var Pn;try{Pn=new ar({antialias:!0,alpha:!!xr,preserveDrawingBuffer:!!xr})}catch(n){Pn=new ar({antialias:!1})}Pn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Pn.shadowMap.enabled=!0;Pn.shadowMap.type=Pl;document.body.appendChild(Pn.domElement);var Ze=new Wo,on=new bn(42,1,.3,600);Ze.add(new qo(16777215,13214586,1.5));var We=new Zo(16777215,1.9);We.castShadow=!0;We.shadow.mapSize.set(xr?1024:2048,xr?1024:2048);We.shadow.bias=-8e-4;We.shadow.normalBias=.02;Ze.add(We,We.target);function jl(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;Pn.setSize(n,t,!1),Pn.domElement.style.width=n+"px",Pn.domElement.style.height=t+"px",on.aspect=n/t,on.updateProjectionMatrix()}window.addEventListener("resize",jl);jl();var ji={};function Xu(n){if(!ji[n]){let t=Ol[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];ji[n]={boxes:e,bounds:hu(e)}}return ji[n]}var Wr=4/16,Fe=n=>n.model||n.id;function Kl(n,t=n){let{boxes:e,bounds:i}=Xu(n),s=Cn(e,{seed:hr(n)}),r=new Re;if(n==="ball"){let a=new Re;a.position.y=Wr,s.position.y=-Wr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(xr){let[n,t]=xr.split(":"),e,i;if(n==="item"){e=Kl(t);let h=ji[t].bounds,u=pn[t]||{};if(i={w:h.w/16,h:h.h/16,d:h.d/16,cy:u.wall||u.fly?0:h.h/32},u.wall||u.fly){let d=1/0,f=-1/0;ji[t].boxes.forEach(m=>{d=Math.min(d,m[1]),f=Math.max(f,m[1]+m[4])}),i.cy=(d+f)/32,i.h=(f-d)/16}}else{let h=Hl(t),u=Vn.get("mood")||"happy";if(h.setMood(u),Vl(h,.13,{cheer:u==="cheer"?1:0,sleepy:u==="sleepy"?1:0}),h.root.position.y=0,e=new Re,e.add(h.root),u==="sleepy"){let d=new ii({map:Yu(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([f,m,_])=>{let v=new mi(d);v.position.set(f,m,.2),v.scale.setScalar(_),e.add(v)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}Ze.add(e);let s=n==="item"?(pn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(on.fov*Math.PI/360)*.62,c=new k(0,i.cy,0);on.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),on.lookAt(c),We.position.set(3,8,6),We.shadow.camera.left=We.shadow.camera.bottom=-3,We.shadow.camera.right=We.shadow.camera.top=3,We.shadow.camera.updateProjectionMatrix(),Pn.setClearColor(0,0),Pn.render(Ze,on),window.__thumbDone=!0}else try{a1();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var r1=0,o1=setInterval(()=>{jl(),++r1>20&&clearInterval(o1)},250),Ki,ws;function a1(){Ze.background=new Xt("#BFE6FF"),Ze.fog=new Go("#BFE6FF",45,90);let n=Du(Ze),t=Xl,e=Math.max(Hn.x1-Hn.x0,Hn.z1-Hn.z0),i=Math.max(18,e*.75+2),s=(l,x)=>{We.position.set(l+8,30,x+14),We.target.position.set(l,0,x)};s(t.x,t.z),We.shadow.camera.left=-i,We.shadow.camera.right=i,We.shadow.camera.top=i,We.shadow.camera.bottom=-i,We.shadow.camera.near=5,We.shadow.camera.far=80,We.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Fi(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},c=0,h=null,u=Vu(Ze),d=xn>=0&&Rt.store?Rt.store:null,f=d?{x:d.pay.x,z:d.pay.z,door:{x:d.cashier.x,z:d.cashier.z}}:null,m=l=>d&&Fn(ee(l.holder.position.x,l.holder.position.z))===bs,_=xn>=0?Rt.goods:[],v=l=>_.find(x=>x.house===Fn(ee(l.holder.position.x,l.holder.position.z)))||null,g=l=>_.find(x=>x.key===l)||null,p=xn>=0&&Rt.office?Rt.office:null,C=Math.max(34,Math.max(Dt.x1-Dt.x0,Dt.z1-Dt.z0)*1.05),b=!1;function P(){let l=Math.cos(a.pitch);on.position.set(a.target.x+Math.sin(a.yaw)*l*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*l*a.dist),on.lookAt(a.target)}function R(l,x){c=l,b=!1,o.target.copy(Fi(l)).setY(.6),o.dist=Tt[l].street?20:Tt[l].garden?17:12.5,x&&(a.target.copy(o.target),a.dist=o.dist)}let F=new Map,D=new Re;Ze.add(D);function O(l){let x=Tt[l.room]||Tt[0],y=pn[Fe(l)]||{},M=Le[Fn(l.room)]?Le[Fn(l.room)].first:0,E=l.id.replace(/^o:/,"")===Fe(l)&&Fu(Fe(l),M);if(E&&ee(E.x,E.z)===l.room)return E;let z=Math.min(1,Math.max(0,(l.x||0)/.85)),T=Math.min(1,Math.max(0,(l.y||0)/.85)),J=_s(hr(l.id));if(y.small&&tt(l.room)){let ue=tt(l.room);return{x:ue.x0+.3+J()*(ue.x1-ue.x0-.6),z:ue.z0+.3+J()*(ue.z1-ue.z0-.6)}}if(y.wall&&!x.garden)return{x:x.x0+1+z*6,z:x.z0+.2};let St=x.x0+1+z*(x.x1-x.x0-2),It=x.z0+1.3+Math.max(0,(T-.4)/.6)*(x.z1-x.z0-2.3);return{x:St,z:It}}let tt=l=>dr.find(x=>x.room===l);function w(l,x){let y=ji[l]?ji[l].bounds:Xu(l).bounds,M=y.w/32,E=y.d/32;return x%2?{hx:E,hz:M}:{hx:M,hz:E}}function I(l){let{obj:x,data:y}=l,M=pn[Fe(y)]||{},E=y.gx,z=y.gz;if(E==null||z==null||isNaN(E)||isNaN(z)){let ht=O(y);E=ht.x,z=ht.z}let T=ee(E,z);T<0&&(T=y.room||0),l.room=T;let J=Tt[T];if(M.wall&&!J.garden){let ht=Iu(T,E,z);x.position.set(ht.x,1.85,ht.z),x.rotation.y=ht.rotY,l.wall=zu(n,T,ht.side),l.x=ht.x,l.z=ht.z}else{let{hx:ht,hz:St}=w(Fe(y),y.rot||0);E=Math.min(J.x1-ht-.17,Math.max(J.x0+ht+.17,E)),z=Math.min(J.z1-St-.17,Math.max(J.z0+St+.17,z)),J.x1-J.x0<ht*2+.34&&(E=(J.x0+J.x1)/2);let It=J.garden&&!M.fly?Ge.find(Qt=>Qt.gate&&Qt.a===T):null;It&&Math.abs(E-It.p)<ht+1&&z+St>It.c-1.4&&(z=It.c-1.4-St);let ue=M.fly||M.wall?1.7:M.small?Pu(E,z):0;x.position.set(E,ue,z),x.rotation.y=(y.rot||0)*Math.PI/2,l.wall=null,l.x=E,l.z=z,l.baseY=ue}}let et=l=>!!(pn[Fe(l)]||{}).surface;function it(){dr.length=0;for(let l of F.values()){let x=pn[Fe(l.data)]||{};if(!x.surface||l.wall)continue;let{hx:y,hz:M}=w(Fe(l.data),l.data.rot||0);dr.push({id:l.data.id,room:l.room,x0:l.x-y,x1:l.x+y,z0:l.z-M,z1:l.z+M,y:x.surface})}}function N(l){let x=dr.find(M=>M.id===l.data.id);if(!x)return[];let y=[];for(let M of F.values()){let E=pn[Fe(M.data)]||{};M===l||!E.small||!(M.baseY>0)||M.x>x.x0&&M.x<x.x1&&M.z>x.z0&&M.z<x.z1&&y.push({rec:M,dx:M.x-l.x,dz:M.z-l.z})}return y}function Y(){for(let l of F.values())(pn[Fe(l.data)]||{}).small&&!(A&&A.rec===l)&&I(l)}function j(l){let x=new Set,y=l.filter(E=>et(E)).concat(l.filter(E=>!et(E))),M=!1;for(let E of y){if(!E.inRoom)continue;!M&&!et(E)&&(it(),M=!0),x.add(E.id);let z=F.get(E.id);if(!z){let T=Kl(Fe(E),E.id);D.add(T),z={obj:T,data:E},F.set(E.id,z)}A&&A.rec===z||ze.has(z)||E.locked&&z.data.locked&&z.x!=null||(z.data=E,I(z))}for(let[E,z]of F)x.has(E)||(D.remove(z.obj),F.delete(E));it()}let U=new Map,G=new Re;Ze.add(G);let Z=!1,st="";function lt(l,x=Math.random){let y=Tt[l];return new k(y.x0+1.2+x()*(y.x1-y.x0-2.4),0,y.z0+1.6+x()*(y.z1-y.z0-2.8))}function _t(l,x,y){let M=ee(l.x,l.z),E=[];if(M>=0&&M!==x){let z={[M]:null},T=[M];for(;T.length;){let St=T.shift();if(St===x)break;for(let It of Ge){let ue=It.a===St?It.b:It.b===St?It.a:-1;ue>=0&&!(ue in z)&&(z[ue]={room:St,door:It},T.push(ue))}}let J=[],ht=x;for(;z[ht];)J.unshift({door:z[ht].door,from:z[ht].room,to:ht}),ht=z[ht].room;for(let{door:St,from:It,to:ue}of J){let Qt=Fi(It),$t=Fi(ue),hn=St.axis==="z"?new k(St.p,0,St.c):new k(St.c,0,St.p),Je=St.axis==="z"?Math.sign(Qt.z-St.c):Math.sign(Qt.x-St.c),yn=-Je,Xn=(Ii,ci)=>St.axis==="z"?new k(hn.x,0,hn.z+ci*Ii):new k(hn.x+ci*Ii,0,hn.z);E.push(Xn(.8,Je),hn.clone(),Xn(.8,yn))}}return E.push(y),E}function Ut(l){let x=new Set;l.forEach((y,M)=>{x.add(y.id);let E=U.get(y.id);if(!E){let z=Hl(y.model||y.id),T=new Re;T.add(z.root),T.userData={kind:"char",id:y.id},z.root.traverse(St=>{St.userData.charId=y.id}),G.add(T);let J=y.spot?new k(y.spot.x,0,y.spot.z):y.main?Fi(y.room).add(new k(.6,0,1.2)):lt(y.room,_s(hr(y.id)));T.position.copy(J),T.rotation.y=y.yaw!=null?y.yaw:.3,E=Ie(_e({id:y.id},z),{holder:T,room:y.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),U.set(y.id,E);let ht=y.spot?null:Et(E,J.x,J.z);ht&&T.position.set(ht.x,0,ht.z),y.still&&(E.stayT=1/0),y.chair&&(E.worker=!0,E.stayT=1/0,Kt(E,y.chair)),y.desk&&p&&Kt(E,p.chair)&&(E.atDesk=!0,E.fromDesk=!0,R(p.mine,!0))}if(E.main=y.main,E.index=M,E.hunger=y.hunger||0,E.guest=!!y.locked,y.town&&(E.town=!0,E.awake=!0),E.room!==y.room){E.room=y.room;let z=ee(E.holder.position.x,E.holder.position.z),T=!y.main&&(Vt===E.id||E.stayT>0)||!!E.carrying;if(z!==y.room&&!T){E.task=null,X(E);let J=y.main?Fi(y.room).add(new k(.6,0,1.2)):lt(y.room),ht=bt(E,J.x,J.z);E.path=ht||_t(E.holder.position,y.room,J),E.goal=null}}});for(let[y,M]of U)!x.has(y)&&!M.town&&(G.remove(M.holder),M.bubble&&M.bubble.remove(),U.delete(y))}function W(l,x,y=!0){let M=U.get(l);M&&(M.awake=!0,M.talk=x,M.talkName=null,M.talkT=3.2,M.cheerT=y?1.6:0)}function at(l,x,y,M=!1){let E=U.get(l);E&&(E.awake=!0,E.talk=y,E.talkName=x||null,E.talkT=Math.max(4.5,Math.min(9,y.length*.12)),E.cheerT=M?1.6:0)}function xt(l){let x=[];for(let M of F.values()){let E=pn[Fe(M.data)]||{};if(M.wall||E.wall||E.fly||E.flat||E.small&&M.baseY>0)continue;let{hx:z,hz:T}=w(Fe(M.data),M.data.rot||0);x.push({x0:M.x-z,x1:M.x+z,z0:M.z-T,z1:M.z+T})}let y=[];for(let M of U.values())M!==l&&y.push({x:M.holder.position.x,z:M.holder.position.z});return Jl(x,y)}function Gt(l){return l.map(x=>new k(x.x,0,x.z))}function bt(l,x,y){let M=Hu(xt(l),l.holder.position.x,l.holder.position.z,x,y);return M?Gt(M):null}function Et(l,x,y){let M=xt(l);if(!M.blocked(x,y))return null;for(let E=.25;E<3;E+=.25)for(let z=0;z<16;z++){let T=x+Math.cos(z/16*Math.PI*2)*E,J=y+Math.sin(z/16*Math.PI*2)*E;if(ee(T,J)===ee(x,y)&&!M.blocked(T,J))return{x:T,z:J}}return null}let me=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function Pt(l){l.path=[],l.goal=null,l.task=null,W(l.id,me[Math.floor(Math.random()*me.length)],!1),l.shakeT=.6}function V(l){l.shakeT=.6,Ce.onHungryNo(l.id)}function $e(l,x){if(!f||!l)return!1;l.awake=!0,l.task=null,l.kick=null,X(l);let y=x?f:d.entry,M=bt(l,y.x,y.z);return M?(l.path=M,l.goal=M.length?M[M.length-1].clone():null,l.waitT=0,l.stayT=60,x?(l.selfShop=!0,l.task={type:"shop"},Vt===l.id&&En(null),M.length||gt(l)):Gn(d.entry),!0):(x||Pt(l),!1)}function Lt(){let l=new Re,x=(y,M,E,z,T,J,ht)=>{let St=new Oe(new Tn(y,M,E),new ri({color:z}));St.position.set(T,J,ht),St.castShadow=!0,l.add(St)};x(.55,.05,.72,"#B7C0CC",0,.42,0),x(.04,.34,.72,"#C8D0DA",-.27,.6,0),x(.04,.34,.72,"#C8D0DA",.27,.6,0),x(.55,.34,.04,"#C8D0DA",0,.6,.36),x(.55,.34,.04,"#C8D0DA",0,.6,-.36),x(.6,.05,.05,"#E53935",0,.86,-.48),x(.04,.12,.12,"#C8D0DA",-.25,.8,-.42),x(.04,.12,.12,"#C8D0DA",.25,.8,-.42);for(let[y,M]of[[-.22,-.28],[.22,-.28],[-.22,.28],[.22,.28]])x(.04,.36,.04,"#8C95A3",y,.22,M),x(.06,.08,.1,"#3A3A44",y,.04,M);return l.userData.stuff=new Re,l.add(l.userData.stuff),l}function Wt(l,x){x&&!l.cart&&(l.cart=Lt(),l.cart.position.set(0,0,.72),l.holder.add(l.cart)),l.cart&&(l.cart.visible=x),!x&&l.cart&&zt(l,[])}function zt(l,x){if(!l.cart)return;let y=l.cart.userData.stuff;for(;y.children.length;){let E=y.children.pop();E.material&&E.material.map&&E.material.map.dispose(),E.material&&E.material.dispose()}let M=[];for(let E of x||[])for(let z=0;z<Math.min(E.n||1,8);z++)M.push(E.e);l.cartN=M.length,M.slice(0,16).forEach((E,z)=>{let T=ic(E);T.scale.setScalar(.24);let J=z%2,ht=Math.floor(z/2)%4,St=Math.floor(z/8);T.position.set(-.12+J*.24,.6+St*.14,-.26+ht*.17),y.add(T)})}let le=()=>U.get(Vt)||[...U.values()].find(l=>l.main);function ne(l,x){let y=d&&d.slots.find(M=>M.food&&M.food.id===x);return!y||!l||l.carrying||l.selfShop?!1:(l.awake=!0,_i(l,y.stand.x,y.stand.z,{type:"take",food:x,yaw:y.yaw})?(l.stayT=90,Gn(y.stand),Vt!==l.id&&(h=l.id),!0):(Pt(l),!1))}function re(l){return!d||!l?!1:(l.awake=!0,_i(l,d.pay.x,d.pay.z,{type:"pay"})?(l.stayT=90,Gn(d.pay),Vt!==l.id&&(h=l.id),!0):(Pt(l),!1))}function ke(l,x,y){let M=g(x),E=M&&M.spots.find(z=>z.item.id===y);return!E||!l||l.carrying||l.selfShop?!1:(l.awake=!0,_i(l,E.stand.x,E.stand.z,{type:"buy",shop:x,id:y,yaw:E.yaw})?(l.stayT=90,Gn(E.stand),Vt!==l.id&&(h=l.id),!0):(Pt(l),!1))}function L(l,x){let y=g(x);return!y||!l?!1:(l.awake=!0,_i(l,y.pay.x,y.pay.z,{type:"gpay",shop:x})?(l.stayT=90,Gn(y.pay),Vt!==l.id&&(h=l.id),!0):(Pt(l),!1))}function S(l,x){if(!x)return;let y=U.get(x.cashier.id),M=y?y.holder.position:x.cashier;l.holder.rotation.y=Math.atan2(M.x-l.holder.position.x,M.z-l.holder.position.z),y&&(y.holder.rotation.y=Math.atan2(l.holder.position.x-y.holder.position.x,l.holder.position.z-y.holder.position.z))}function Q(){let l=new qn({visible:!1});for(let x of _){x.picks=[];let y=new Re;for(let M of x.spots){let E=M.item.id,z=Kl(E,"disp:"+E);z.userData.kind="display";let T=ji[E].bounds,J=pn[E]||{},ht=Math.max(T.w,T.d)/16,St=Math.min(1,M.size*1.15/Math.max(.01,ht));z.scale.setScalar(St);let It=J.fly?.9:J.wall?.35:.15;z.position.set(M.x,It,M.z),z.rotation.y=M.rot*Math.PI/2,y.add(z);let ue=It+T.h/16*St,Qt=nt(M.item);Qt.position.set(M.x,Math.max(1.35,ue+.45),M.z),Qt.userData={kind:"goods",id:E,shop:x.key},y.add(Qt);let $t=new Oe(new Tn(M.size+.2,Math.max(1.2,ue),M.size+.2),l);$t.position.set(M.x,Math.max(1.2,ue)/2,M.z),$t.userData={kind:"goods",id:E,shop:x.key},y.add($t),x.picks.push(Qt,$t)}Ze.add(y)}}function nt(l){let x=document.createElement("canvas"),y=x.getContext("2d");x.width=240,x.height=150,y.fillStyle="rgba(255,255,255,0.96)";let M=20;y.beginPath(),y.moveTo(M,0),y.arcTo(x.width,0,x.width,x.height,M),y.arcTo(x.width,x.height,0,x.height,M),y.arcTo(0,x.height,0,0,M),y.arcTo(0,0,x.width,0,M),y.closePath(),y.fill(),y.strokeStyle="#8E6CFF",y.lineWidth=6,y.stroke(),y.textAlign="center",y.textBaseline="middle",y.font="48px sans-serif",y.fillText(l.emoji||"",x.width/2,36),y.fillStyle="#3A2A4D",y.font="bold 34px sans-serif",y.fillText(l.en||l.id,x.width/2,86,x.width-16),y.fillStyle="#E8590C",y.font="bold 30px sans-serif",y.fillText(l.price+" \u20AA",x.width/2,124,x.width-16);let E=new si(x);E.colorSpace=Ke;let z=new mi(new ii({map:E,depthWrite:!1}));return z.scale.set(.62*(x.width/x.height),.62,1),z}function ct(l){let x=U.get(d.cashier.id),y=x?x.holder.position:d.cashier;l.holder.rotation.y=Math.atan2(y.x-l.holder.position.x,y.z-l.holder.position.z),x&&(x.holder.rotation.y=Math.atan2(l.holder.position.x-x.holder.position.x,l.holder.position.z-x.holder.position.z))}function ot(l,x,y){l.awake=!0,l.task=null,X(l);let M=bt(l,x,y);return M?(l.path=M,l.goal=M[M.length-1].clone(),l.waitT=0,l.stayT=25,Gn(l.goal),!0):(Pt(l),!1)}function Kt(l,x){let y=F.get(x);return!y||!Mt(y)?!1:(l.seat={id:x,i:0,kind:"sit"},l.seatT=1/0,l.path=[],l.goal=null,mt(l,y),!0)}let Bt=l=>p&&Fn(ee(l.holder.position.x,l.holder.position.z))===Vr;function ft(l){return p?l.hunger>=2||l.selfShop?(V(l),!1):(l.awake=!0,l.atDesk&&l.seat&&l.seat.id===p.chair?(Ce.onWork(l.id,"desk"),!0):Bt(l)&&ee(l.holder.position.x,l.holder.position.z)!==p.lobby&&l.assigned?Yt(l):_i(l,p.meet.x,p.meet.z,{type:"boss"})?(l.stayT=90,Gn(p.meet),!0):(Pt(l),!1)):!1}function yt(l,x){if(l.bossT>0)return;l.bossT=5;let y=U.get(p.boss.id);x||(l.path=[],l.goal=null,l.task=null,y&&(l.holder.rotation.y=Math.atan2(y.holder.position.x-l.holder.position.x,y.holder.position.z-l.holder.position.z))),y&&(y.holder.rotation.y=Math.atan2(l.holder.position.x-y.holder.position.x,l.holder.position.z-y.holder.position.z)),Ce.onWork(l.id,x?"boss-out":"boss")}function Yt(l){let x=p&&F.get(p.chair);return x?(l.awake=!0,l.stayT=90,Vt!==l.id&&(h=l.id),xe(l,x,null,!1)):!1}let ut=0;function He(l){if(!p)return;for(let y of U.values())y.bossT>0&&(y.bossT-=l),y.deskT>0&&(y.deskT-=l,y.deskT<=0&&Yt(y));if(ut-=l,ut>0)return;ut=.25;let x=Ht.id!=null&&Math.hypot(Ht.x,Ht.y)>=.15;for(let y of U.values()){if(y.guest||y.town)continue;let M=ee(y.holder.position.x,y.holder.position.z);M===p.lobby?(!y.inLobby&&!(y.task&&y.task.type==="boss")&&yt(y,!!y.fromDesk),y.inLobby||(y.fromDesk=!1),y.inLobby=!0):y.inLobby=!1,M===p.mine?!y.inMine&&!y.seat&&!y.task&&!(Vt===y.id&&x)&&(y.inMine=!0,Yt(y)):y.inMine=!1,y.atDesk&&!(y.seat&&y.seat.id===p.chair)&&(y.atDesk=!1,Ce.onWork(y.id,"left"))}}let ce={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"]},Ct=l=>l[Math.floor(Math.random()*l.length)],Mt=l=>du[Fe(l.data)];function At(l,x){let y=Mt(l),[M,E,z=0]=y.spots[x],T=(l.data.rot||0)*Math.PI/2,J=M/16,ht=E/16;return{x:l.x+J*Math.cos(T)+ht*Math.sin(T),z:l.z-J*Math.sin(T)+ht*Math.cos(T),yaw:T+z,y:y.y/16,kind:y.kind||"sit"}}function fe(l,x,y){for(let M of U.values())if(M!==y&&(M.seat&&M.seat.id===l.data.id&&M.seat.i===x||M.task&&M.task.type==="sit"&&M.task.id===l.data.id&&M.task.i===x))return!0;return!1}function qt(l,x,y){let M=xt(l);for(let E of[0,Math.PI/2,-Math.PI/2,Math.PI]){let z=Math.sin(y.yaw+E),T=Math.cos(y.yaw+E);for(let J=.35;J<2.4;J+=.1){let ht=y.x+z*J,St=y.z+T*J;if(ee(ht,St)===x.room&&!M.blocked(ht,St))return{x:ht,z:St}}}return null}function xe(l,x,y,M){let E=Mt(x);if(!E||x.wall)return!1;if(l.seat&&l.seat.id===x.data.id)return!0;let z=E.spots.map((T,J)=>J).filter(T=>!fe(x,T,l)).map(T=>({i:T,sp:At(x,T)})).sort((T,J)=>y?Math.hypot(T.sp.x-y.x,T.sp.z-y.z)-Math.hypot(J.sp.x-y.x,J.sp.z-y.z):0);if(!z.length)return M||W(l.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;X(l);for(let{i:T,sp:J}of z){let ht=qt(l,x,J);if(!ht)continue;let St=bt(l,ht.x,ht.z);if(St)return l.task={type:"sit",id:x.data.id,i:T,forever:!M},l.path=St,l.goal=St.length?St[St.length-1].clone():null,l.waitT=0,M||Gn(new k(J.x,0,J.z)),St.length||gt(l),!0}return M||Pt(l),!1}function B(l,x,y,M){let E=At(x,y);if(l.seat={id:x.data.id,i:y,kind:E.kind},l.seatT=M?1/0:12+Math.random()*14,l.path=[],l.goal=null,mt(l,x),l.eatAfter){l.eatAfter=!1,l.seatT=Math.max(l.seatT,Zr+3),Fs(l);return}if(p&&x.data.id===p.chair){l.atDesk=!0,l.fromDesk=!0,l.seatT=1/0,W(l.id,"\u{1F4BB} \u05DC\u05E2\u05D1\u05D5\u05D3\u05D4!",!1),Ce.onWork(l.id,"desk");return}W(l.id,Ct(ce[E.kind]),!1)}function mt(l,x){let y=At(x,l.seat.i);l.holder.position.set(y.x,0,y.z),l.holder.rotation.y=y.yaw,l.seatY=y.y}function X(l){if(!l.seat)return;let x=F.get(l.seat.id),{kind:y,i:M}=l.seat;if(l.seat=null,l.root.rotation.x=0,x&&Mt(x)){let z=qt(l,x,At(x,M));z&&l.holder.position.set(z.x,0,z.z)}let E=Et(l,l.holder.position.x,l.holder.position.z);E&&l.holder.position.set(E.x,0,E.z),y==="toilet"&&W(l.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function dt(l,x,y){X(l);let M=l.holder.position,E=Math.atan2(x.x-M.x,x.z-M.z),z=xt(l);for(let T=0;T<12;T++){let J=E+(T%2?1:-1)*Math.ceil(T/2)*(Math.PI/6),ht=x.x-Math.sin(J)*.62,St=x.z-Math.cos(J)*.62;if(ee(ht,St)<0||z.blocked(ht,St))continue;let It=Math.hypot(ht-M.x,St-M.z)<.15?[]:bt(l,ht,St);if(It)return l.task={type:"kick",id:x.data.id,tries:0},y||(l.stayT=25),l.path=It,l.goal=It.length?It[It.length-1].clone():null,l.waitT=0,It.length||gt(l),!0}return y||Pt(l),!1}function gt(l){let x=l.task;if(l.task=null,!x)return;if(x.type==="shop"){l.selfShop=!1,l.atShop=!0,d&&ct(l),l.homeT=6,Ce.onAtShop(l.id,!0);return}if(x.type==="deliver"){Jr(l,x.eaters);return}if(x.type==="take"){l.holder.rotation.y=x.yaw,l.stayT=90,Ce.onShop(l.id,"take:"+x.food);return}if(x.type==="pay"){ct(l),l.stayT=90,Ce.onShop(l.id,"pay");return}if(x.type==="buy"){l.holder.rotation.y=x.yaw,l.stayT=90,Ce.onGoods(l.id,x.shop,"take:"+x.id);return}if(x.type==="gpay"){S(l,g(x.shop)),l.stayT=90,Ce.onGoods(l.id,x.shop,"pay");return}if(x.type==="boss"){yt(l,!1);return}if(x.type==="eat"){Fs(l);return}let y=F.get(x.id);if(!y){l.eatAfter&&(l.eatAfter=!1,Fs(l));return}if(x.type==="sit")Mt(y)&&!fe(y,x.i,l)?B(l,y,x.i,x.forever):l.eatAfter&&(l.eatAfter=!1,Fs(l));else if(x.type==="kick"){let M=l.holder.position;if(Math.hypot(y.x-M.x,y.z-M.z)>1.1){(x.tries||0)<3&&dt(l,y,!0)&&(l.task.tries=(x.tries||0)+1);return}l.kick={rec:y,t:0,done:!1,forever:x.forever},l.holder.rotation.y=Math.atan2(y.x-M.x,y.z-M.z)}}let he=.5;function be(l,x){let y=l.kick;y.t+=x;let M=y.t/he;if(l.legR.rotation.x=M<.4?.7*(M/.4):.7-1.9*Math.min(1,(M-.4)/.35),l.legL.rotation.x=0,l.armL.rotation.x=-l.legR.rotation.x*.6,l.armR.rotation.x=l.legR.rotation.x*.6,!y.done&&M>=.6&&(y.done=!0,F.has(y.rec.data.id))){let E=l.holder.position,z=y.rec.x-E.x,T=y.rec.z-E.z,J=Math.hypot(z,T)||1,ht=5.5+Math.random()*1.5;ln(y.rec,z/J*ht,T/J*ht,l),Math.random()<.5&&W(l.id,Ct(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}M>=1&&(l.kick=null)}let ze=new Set;function ln(l,x,y,M){l.vel={x,z:y},l.kicker=M||null,ze.add(l)}function ye(l){l.vel=null,ze.delete(l),Ue(l)}let Xe=1.2,In=7/16;function _r(l,x,y){let M=(l.data.rot||0)*Math.PI/2,E=x-l.x,z=y-l.z;return{lx:E*Math.cos(M)-z*Math.sin(M),lz:E*Math.sin(M)+z*Math.cos(M)}}function ra(l,x){if(!F.has(l.data.id)||A&&A.rec===l){ze.delete(l),l.vel=null;return}let y=l.vel,M=[],E=[];for(let It of F.values()){if(It===l)continue;let ue=pn[Fe(It.data)]||{};if(It.wall||ue.wall||ue.fly||ue.flat||ue.small&&It.baseY>0)continue;if(Fe(It.data)==="goal"){E.push(It);continue}let{hx:Qt,hz:$t}=w(Fe(It.data),It.data.rot||0);M.push({x0:It.x-Qt,x1:It.x+Qt,z0:It.z-$t,z1:It.z+$t})}let z=[];for(let It of U.values())It.seat||z.push({x:It.holder.position.x,z:It.holder.position.z});let T=Jl(M,z),J=!T.blocked(l.x,l.z),ht=Math.ceil(Math.hypot(y.x,y.z)*x/.08)||1;for(let It=0;It<ht;It++){let ue=x/ht,Qt=l.x+y.x*ue,$t=l.z+y.z*ue;if(J){let Je=Fn(l.room),yn=(Xn,Ii)=>T.blocked(Xn,Ii)||Fn(ee(Xn,Ii))!==Je;yn(Qt,l.z)&&(y.x=-y.x*.65,Qt=l.x),yn(Qt,$t)&&(y.z=-y.z*.65,$t=l.z),yn(Qt,$t)&&(Qt=l.x,$t=l.z)}for(let Je of E){let yn=_r(Je,l.x,l.z),Xn=_r(Je,Qt,$t);if(Math.abs(Xn.lx)<Xe+Wr&&Math.abs(Xn.lz)<In+Wr){if(yn.lz>=In&&Math.abs(Xn.lx)<Xe-.1){let ci=(Je.data.rot||0)*Math.PI/2,$n=Math.max(-Xe+.3,Math.min(Xe-.3,Xn.lx)),Kr=-.05;l.x=Je.x+$n*Math.cos(ci)+Kr*Math.sin(ci),l.z=Je.z-$n*Math.sin(ci)+Kr*Math.cos(ci),l.data=Ie(_e({},l.data),{gx:l.x,gz:l.z}),I(l),As(l,Je),ye(l);return}y.x=-y.x*.6,y.z=-y.z*.6,Qt=l.x,$t=l.z}}let hn=Math.hypot(Qt-l.x,$t-l.z);if(hn>0){let Je=new k(($t-l.z)/hn,0,-(Qt-l.x)/hn);Je.applyAxisAngle(new k(0,1,0),-l.obj.rotation.y);let yn=l.obj.userData.spin;yn&&yn.quaternion.premultiply(new di().setFromAxisAngle(Je,hn/Wr))}l.data=Ie(_e({},l.data),{gx:Qt,gz:$t}),I(l)}let St=Math.exp(-1.1*x);y.x*=St,y.z*=St,Math.hypot(y.x,y.z)<.25&&ye(l)}function As(l,x){let y=ee(x.x,x.z),M=l.kicker;M&&U.has(M.id)&&W(M.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let E of U.values())E===M||E.asleep||ee(E.holder.position.x,E.holder.position.z)===y&&W(E.id,Ct(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function Xr(l){if(Math.random()>.3||l.hunger>=2)return!1;let x=ee(l.holder.position.x,l.holder.position.z),y=[...F.values()].filter(z=>z.room===x&&!z.wall),M=y.filter(z=>Fe(z.data)==="ball"&&!z.vel),E=y.filter(z=>{let T=Mt(z);return T&&!T.kind});return M.length&&Math.random()<.45?dt(l,Ct(M),!0):E.length?xe(l,Ct(E),null,!0):!1}function Ts(l,x,y){l.bubble||(l.bubble=document.createElement("div"),l.bubble.className="bubble",r.appendChild(l.bubble));let M=(y||"")+"|"+x;if(l.bubble.dataset.key!==M){if(l.bubble.dataset.key=M,l.bubble.textContent="",l.bubble.classList.toggle("en",!!y),y){let ht=document.createElement("div");ht.className="who",ht.textContent=y,l.bubble.appendChild(ht)}l.bubble.appendChild(document.createTextNode(x))}let E=l.holder.position.clone();E.y+=1.95,E.project(on);let z=(E.x*.5+.5)*window.innerWidth,T=(-E.y*.5+.5)*window.innerHeight;l.bubble.style.display=E.z<1?"block":"none";let J=y?Math.min(120,window.innerWidth/2-4):90;l.bubble.style.left=Math.round(Math.min(window.innerWidth-J,Math.max(J,z)))+"px",l.bubble.style.top=Math.round(Math.max(30,T))+"px"}let Cs=new Jo,yr=new Jt,oa=new Qn(new k(0,1,0),0),Dn=new Map,pe=null,A=null,H={id:null,t:0},$=null;function K(l,x){let y=Pn.domElement.getBoundingClientRect();yr.set((l-y.left)/y.width*2-1,-((x-y.top)/y.height)*2+1),Cs.setFromCamera(yr,on)}function q(l,x){K(l,x);let y=[];for(let E of F.values())E.obj.visible&&y.push(E.obj);for(let E of U.values())y.push(E.holder);n.foodPicks&&d&&aa===bs&&y.push(...n.foodPicks);for(let E of _)E.picks&&aa===E.house&&y.push(...E.picks);let M=Cs.intersectObjects(y,!0);for(let E of M){let z=E.object;for(;z&&!z.userData.kind;)z=z.parent;if(z){if(z.userData.kind==="item")return{kind:"item",id:z.userData.id,point:E.point};if(z.userData.kind==="char")return{kind:"char",id:z.userData.id,point:E.point};if(z.userData.kind==="food")return{kind:"food",id:z.userData.id,point:E.point};if(z.userData.kind==="goods")return{kind:"goods",id:z.userData.id,shop:z.userData.shop,point:E.point}}}return null}function vt(l,x){K(l,x);let y=new k;return Cs.ray.intersectPlane(oa,y)?y:null}let wt=Pn.domElement;wt.addEventListener("pointerdown",l=>{if(wt.setPointerCapture(l.pointerId),Dn.set(l.pointerId,{x:l.clientX,y:l.clientY}),Dn.size===2){cn();let[y,M]=[...Dn.values()];pe={type:"pinch",d:Math.hypot(y.x-M.x,y.y-M.y),mx:(y.x+M.x)/2,my:(y.y+M.y)/2,dist:o.dist};return}if(Dn.size>2)return;let x=q(l.clientX,l.clientY);pe={type:"press",x0:l.clientX,y0:l.clientY,x:l.clientX,y:l.clientY,t0:performance.now(),hit:x,moved:!1}}),wt.addEventListener("pointermove",l=>{if(!Dn.has(l.pointerId))return;let x=Dn.get(l.pointerId);if(Dn.set(l.pointerId,{x:l.clientX,y:l.clientY}),!pe)return;if(pe.type==="pinch"&&Dn.size>=2){let[E,z]=[...Dn.values()],T=Math.hypot(E.x-z.x,E.y-z.y);o.dist=Math.min(C,Math.max(4,pe.dist*pe.d/Math.max(T,1))),a.dist=o.dist;let J=(E.x+z.x)/2,ht=(E.y+z.y)/2;Ot(J-pe.mx,ht-pe.my),pe.mx=J,pe.my=ht;return}if(pe.type!=="press"&&pe.type!=="turn"&&pe.type!=="drag")return;let y=l.clientX-x.x,M=l.clientY-x.y;if(pe.type==="press"){if(Math.hypot(l.clientX-pe.x0,l.clientY-pe.y0)<10)return;pe.moved=!0;let E=pe.hit;E&&E.kind==="item"&&!Vt&&!(F.get(E.id)&&F.get(E.id).data.locked)?Zt(E):pe.type="turn"}pe.type==="turn"?(o.yaw-=y*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+M*.006)),a.yaw=o.yaw,a.pitch=o.pitch):pe.type==="drag"&&jt(l.clientX,l.clientY)});let Nt=l=>{if(Dn.delete(l.pointerId),!!pe){if(pe.type==="pinch"){Dn.size===0&&(pe=null);return}pe.type==="press"&&!pe.moved&&se(pe.hit,l.clientX,l.clientY),pe.type==="drag"&&cn(),pe=null}};wt.addEventListener("pointerup",Nt),wt.addEventListener("pointercancel",Nt),wt.addEventListener("wheel",l=>{l.preventDefault(),o.dist=Math.min(C,Math.max(4,o.dist*(l.deltaY>0?1.1:.9)))},{passive:!1});function Ot(l,x){h=null;let y=a.dist*.0018,M=new k(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new k(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(M,-l*y).addScaledVector(E,x*y),o.target.x=Math.min(Dt.x1+2,Math.max(Dt.x0-2,o.target.x)),o.target.z=Math.min(Dt.z1+2,Math.max(Dt.z0-2,o.target.z)),a.target.copy(o.target)}function se(l,x,y){if(l&&l.kind==="goods"){let z=le();z&&!z.guest&&ke(z,l.shop,l.id);return}if(l&&l.kind==="food"){let z=le();z&&!z.guest&&ne(z,l.id);return}if(l&&l.kind==="char"&&U.get(l.id)&&U.get(l.id).guest){let z=le();z&&d&&l.id===d.cashier.id&&m(z)&&z.cartN>0&&re(z);let T=_.find(J=>J.cashier.id===l.id);z&&T&&v(z)===T&&z.cartN>0&&L(z,T.key),Ce.onTapBuddy(l.id);return}if(l&&l.kind==="char"){if(Vt===l.id){En(null);return}En(l.id),Ce.onTapBuddy(l.id);return}if(Vt){let z=U.get(Vt),T=l?l.point.clone().setY(0):vt(x,y);if(!z||!T)return;let J=l&&l.kind==="item"?F.get(l.id):null;if(z.hunger>=2&&!(d&&!J&&(Ru(Fn(ee(T.x,T.z)))||Math.hypot(T.x-d.door.x,T.z-d.door.z)<9))){V(z);return}if(J&&Mt(J)){z.awake=!0,z.stayT=25,xe(z,J,T,!1);return}if(J&&Fe(J.data)==="ball"){z.awake=!0,dt(z,J,!1);return}if(ee(T.x,T.z)<0){En(null);return}ot(z,T.x,T.z);return}if(!l){let z=vt(x,y),T=performance.now();if(z){let J=ee(z.x,z.z);if(J>=0&&H.id==="floor"+J&&T-H.t<350){Fn(J)===0&&Ce.onFocus(J),R(J),H={id:null,t:0};return}H={id:"floor"+J,t:T}}return}let M=F.get(l.id)&&F.get(l.id).data.locked,E=performance.now();if(!M&&H.id===l.id&&E-H.t<350){clearTimeout($),H={id:null,t:0},Ce.onStore(l.id);return}H={id:l.id,t:E},clearTimeout($),$=setTimeout(()=>{let z=F.get(l.id);if(!z)return;let T=pn[Fe(z.data)]||{};if(Fe(z.data)==="ball"){let ht=z.x-on.position.x,St=z.z-on.position.z,It=Math.hypot(ht,St)||1;ln(z,ht/It*4,St/It*4,null);return}if(T.wall&&!Tt[z.room].garden||z.data.locked)return;let J=N(z);if(z.data=Ie(_e({},z.data),{rot:((z.data.rot||0)+1)%4,gx:z.x,gz:z.z}),I(z),Ue(z),T.surface){it();for(let ht of J)ht.rec.data=Ie(_e({},ht.rec.data),{gx:z.x+ht.dz,gz:z.z-ht.dx,rot:((ht.rec.data.rot||0)+1)%4}),I(ht.rec),Ue(ht.rec);Y()}},360)}function Zt(l){pe.type="drag";let x=F.get(l.id);if(!x){pe.type="turn";return}let y=vt(pe.x0,pe.y0)||new k(x.x,0,x.z);A={kind:"item",rec:x,dx:x.x-y.x,dz:x.z-y.z,on:N(x)}}function jt(l,x){if(!A)return;let y=vt(l,x);if(!y)return;let M=Math.min(Hn.x1-.3,Math.max(Hn.x0+.3,y.x+A.dx)),E=Math.min(Hn.z1-.3,Math.max(Hn.z0+.3,y.z+A.dz));if(Fn(ee(M,E))!==0)return;let z=A.rec;z.data=Ie(_e({},z.data),{gx:M,gz:E}),I(z),Ne(),z.obj.position.y+=.25;for(let T of A.on)T.rec.obj.position.y+=.25}function Ne(){if(!A.on.length&&!et(A.rec.data))return;let l=A.rec;it();for(let x of A.on)x.rec.data=Ie(_e({},x.rec.data),{gx:l.x+x.dx,gz:l.z+x.dz}),I(x.rec)}function cn(){if(!A)return;let l=A.rec;I(l),Ne(),Ue(l);for(let y of A.on)Ue(y.rec);let x=et(l.data);A=null,x&&Y()}function Ue(l){if(l.data.locked){l.data=Ie(_e({},l.data),{gx:l.x,gz:l.z});return}l.data=Ie(_e({},l.data),{gx:l.x,gz:l.z,room:l.room});let x=Le[0],y=l.x-x.ox,M=l.z-x.oz,E=l.data.rot||0;if(x.turn){let z=x.turn.back(y,M);y=z.x,M=z.z,E=(E+4-x.turn.rot)%4}Ce.onMoved(l.data.id,y,M,E,l.room)}let Vt=null,Pe=new qn({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),kt=new Oe(new Br(.42,.56,32),Pe);kt.rotation.x=-Math.PI/2,kt.visible=!1,Ze.add(kt);let Qi=new qn({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),ve=new Oe(new Br(.16,.3,24),Qi);ve.rotation.x=-Math.PI/2,Ze.add(ve);let Ln=0;function Gn(l){ve.position.set(l.x,.04,l.z),Ln=1.4}let en=document.createElement("div");en.id="joy",en.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(en);let vr=en.querySelector(".knob"),Ht={id:null,x:0,y:0,cx:0,cy:0},Wn=52;function ts(){vr.style.transform=`translate(${Ht.x*Wn}px, ${Ht.y*Wn}px)`}en.addEventListener("pointerdown",l=>{if(l.target.classList.contains("close"))return;l.preventDefault(),l.stopPropagation(),en.setPointerCapture(l.pointerId);let x=en.getBoundingClientRect();Ht.id=l.pointerId,Ht.cx=x.left+x.width/2,Ht.cy=x.top+x.height/2,_n(l)});function _n(l){let x=(l.clientX-Ht.cx)/Wn,y=(l.clientY-Ht.cy)/Wn,M=Math.hypot(x,y);M>1&&(x/=M,y/=M),Ht.x=x,Ht.y=y,ts()}en.addEventListener("pointermove",l=>{l.pointerId===Ht.id&&_n(l)});let Rs=l=>{l.pointerId===Ht.id&&(Ht.id=null,Ht.x=Ht.y=0,ts())};en.addEventListener("pointerup",Rs),en.addEventListener("pointercancel",Rs),en.querySelector(".close").addEventListener("click",l=>{l.stopPropagation(),En(null)});function En(l){let x=l&&U.get(l);x&&x.selfShop&&(Ce.onHungryNo(l),l=null),Vt=l&&U.has(l)?l:null,kt.visible=!!Vt,en.style.display=Vt?"block":"none",Ht.id=null,Ht.x=Ht.y=0,ts()}En(null);function Yr(l,x){let y=Math.hypot(Ht.x,Ht.y);if(y<.15){l.joyWalk=0;return}l.task=null,l.kick=null,X(l);let M=new k(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new k(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),z=M.multiplyScalar(Ht.x).addScaledVector(E,-Ht.y),T=3.4*Math.min(1,y),J=l.holder.position,ht=xt(l),St=ht.blocked(J.x,J.z),It=(hn,Je)=>!ht.blocked(hn,Je)||St&&!ht.blockedStatic(hn,Je)&&Ql(ht,hn,Je)>Ql(ht,J.x,J.z),ue=z.x*T*x/Math.max(y,1e-6)*Math.min(1,y),Qt=z.z*T*x/Math.max(y,1e-6)*Math.min(1,y);It(J.x+ue,J.z+Qt)?(J.x+=ue,J.z+=Qt):It(J.x+ue,J.z)?J.x+=ue:It(J.x,J.z+Qt)&&(J.z+=Qt),l.path=[],l.goal=null,l.stayT=25,l.awake=!0,tc(l,Math.atan2(z.x,z.z),x),l.joyWalk=1,o.target.set(J.x,.6,J.z),b=!1;let $t=ee(J.x,J.z);$t>=0&&(c=$t)}function Ql(l,x,y){let M=1/0;for(let E of l.others)M=Math.min(M,Math.hypot(E.x-x,E.z-y));return M}function tc(l,x,y){let M=x-l.holder.rotation.y;M=Math.atan2(Math.sin(M),Math.cos(M)),l.holder.rotation.y+=M*Math.min(1,y*10)}let Mr=(l,x,y)=>{let M=document.createElement("button");M.textContent=l,M.title=x,M.addEventListener("click",E=>{E.stopPropagation(),y()}),document.getElementById("buttons").appendChild(M)},es=!1;try{es=localStorage.getItem("wallsUp")==="1"}catch(l){}Mr("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),Mr("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(C,e*1.6),o.dist*1.33),o.dist>=C-.5&&xn>=0&&(o.target.set((Dt.x0+Dt.x1)/2,.6,(Dt.z0+Dt.z1)/2),o.pitch=Math.max(o.pitch,1))}),Mr("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),Mr("\u{1F3E0}","whole house",()=>{if(b){R(c);return}b=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),Mr("\u{1F9F1}","walls",()=>{es=!es;try{localStorage.setItem("wallsUp",es?"1":"0")}catch(l){}ec.classList.toggle("on",es)});let ec=document.getElementById("buttons").lastElementChild;ec.classList.toggle("on",es);let qu=new $o,Pi=0,qr=[],Zu=0;function nc(){try{$u()}catch(l){++Zu===1&&window.houseError&&window.houseError(l&&l.message?l.message:String(l))}requestAnimationFrame(nc)}function $u(){let l=Math.min(.05,qu.getDelta());Pi+=l;let x=Math.min(1,l*6);a.yaw+=(o.yaw-a.yaw)*x,a.pitch+=(o.pitch-a.pitch)*x,a.dist+=(o.dist-a.dist)*x,a.target.lerp(o.target,x),P(),xn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let y=U.get(Vt)||[...U.values()].find(T=>T.main),M=y?Fn(ee(y.holder.position.x,y.holder.position.z)):0;aa=M,Lu(n,on.position,a.target,l,es,M),p&&p.sign&&(p.sign.visible=M!==Vr),d&&d.sign&&(d.sign.visible=M!==bs);for(let T of _)T.sign&&(T.sign.visible=M!==T.house);let E=[];for(let T of U.values())E.push({x:T.holder.position.x,z:T.holder.position.z});if(u.update(l,E),h){let T=U.get(h);!T||!T.path.length&&!T.task?h=null:o.target.set(T.holder.position.x,.6,T.holder.position.z)}Ze.fog.near=45+a.dist*1.5,Ze.fog.far=90+a.dist*3;for(let T of F.values())T.obj.visible=!(T.wall&&T.wall.k<.6),(pn[Fe(T.data)]||{}).fly&&!(A&&A.rec===T)&&(T.obj.position.y=T.baseY+Math.sin(Pi*2+T.x)*.15,T.obj.rotation.y=(T.data.rot||0)*Math.PI/2+Math.sin(Pi*.7+T.z)*.6);let z=!1;Vt&&!U.has(Vt)&&En(null);for(let T of U.values()){let J=Z&&!T.awake,ht=0;if(T.stayT>0&&(T.stayT-=l),T.seat&&!(Vt===T.id&&Ht.id!=null&&Math.hypot(Ht.x,Ht.y)>=.15)){let Qt=F.get(T.seat.id);!Qt||Qt.wall||!Mt(Qt)?X(T):(mt(T,Qt),T.seatT-=l,T.seatT<=0&&!J&&(X(T),T.idle=1+Math.random()*3))}else if(!T.kick){if(Vt===T.id&&Ht.id!=null)Yr(T,l),ht=T.joyWalk;else if(T.path.length){let Qt=T.path[0],$t=new k().subVectors(Qt,T.holder.position).setY(0),hn=!T.town&&T.goal&&(Tt[ee(T.holder.position.x,T.holder.position.z)]||{}).street,yn=(T.main||T.goal?3.2:1.6)*(hn?1.8:1)*l,Xn=T.holder.position.x+($t.length()>0?$t.x/$t.length()*Math.min(yn,$t.length()):0),Ii=T.holder.position.z+($t.length()>0?$t.z/$t.length()*Math.min(yn,$t.length()):0),ci=!1;for(let $n of U.values()){if($n===T)continue;let Kr=Math.hypot($n.holder.position.x-T.holder.position.x,$n.holder.position.z-T.holder.position.z),ac=Math.hypot($n.holder.position.x-Xn,$n.holder.position.z-Ii);if(ac<gr*2&&ac<Kr){ci=!0;break}}if(ci)if(T.goal){if(T.waitT=(T.waitT||0)+l,T.waitT>.8){T.waitT=0;let $n=bt(T,T.goal.x,T.goal.z);$n?T.path=$n:Pt(T)}}else T.path=[],T.idle=1+Math.random()*2;else $t.length()<=yn?(T.holder.position.copy(Qt),T.path.shift(),ht=1,T.path.length||(T.goal=null,T.task&&gt(T))):($t.normalize(),T.holder.position.addScaledVector($t,yn),tc(T,Math.atan2($t.x,$t.z),l),ht=1)}else if(!J){if(T.idle-=l,T.idle<=0&&(T.idle=3+Math.random()*5,!(!T.main&&!(T.stayT>0)&&Vt!==T.id&&Xr(T))))if(!T.main&&!(T.stayT>0)&&Vt!==T.id){let Qt=ee(T.holder.position.x,T.holder.position.z),$t=lt(T.town&&Qt>=0?ld(Qt):Qt>=0?Qt:T.room);T.path=bt(T,$t.x,$t.z)||[]}else T.lookAtCam=!0;if(T.lookAtCam||T.talkT>0){let $t=Math.atan2(on.position.x-T.holder.position.x,on.position.z-T.holder.position.z)-T.holder.rotation.y;$t=Math.atan2(Math.sin($t),Math.cos($t)),T.holder.rotation.y+=$t*Math.min(1,l*5),Math.abs($t)<.05&&(T.lookAtCam=!1)}}}T.talkT>0&&(T.talkT-=l),T.cheerT>0&&(T.cheerT-=l);let St=T.cheerT>0?1:0;T.setMood(St?"cheer":J?"sleepy":"happy");let It=T.seat&&T.seat.kind==="bed";Vl(T,Pi+T.phase,{walking:ht,cheer:T.seat?0:St,sleepy:J||It?1:0}),It&&T.setMood("sleepy"),T.seat&&(It?(T.root.rotation.x=-Math.PI/2,T.root.position.y=T.seatY,T.legL.rotation.x=T.legR.rotation.x=0,T.armL.rotation.x=T.armR.rotation.x=0):(T.root.rotation.x=0,T.root.position.y=T.seatY-7/16,T.legL.rotation.x=T.legR.rotation.x=-1.45,T.armL.rotation.x=T.armR.rotation.x=-.35,St?(T.armL.rotation.z=2.5,T.armR.rotation.z=-2.5):(T.worker||T.atDesk)&&(T.armL.rotation.x=-1.15+Math.sin(Pi*13+T.phase)*.12,T.armR.rotation.x=-1.15+Math.sin(Pi*11+T.phase+1)*.12))),T.kick&&be(T,l),T.eatT>0&&td(T,l),!T.guest&&!T.town&&(Ku(T,l),ed(T,l)),T.shakeT>0?(T.shakeT-=l,T.root.rotation.y=Math.sin(T.shakeT*30)*.25*(T.shakeT/.6)):T.root.rotation.y=0,Vt===T.id&&(kt.position.set(T.holder.position.x,T.seat?T.seatY+.03:.04,T.holder.position.z),kt.scale.setScalar(1+Math.sin(Pi*5)*.08));let ue=T.talkT>0?T.talk:null;!ue&&J&&!z&&st&&ee(T.holder.position.x,T.holder.position.z)===c&&(ue=st,z=!0),ue?Ts(T,ue,T.talkT>0?T.talkName:null):T.bubble&&(T.bubble.style.display="none"),T.asleep=J||T.seat&&T.seat.kind==="bed"}for(let T of[...ze])ra(T,l);nd(l),He(l),Ln>0?(Ln-=l,Qi.opacity=Math.min(1,Ln*1.5),ve.scale.setScalar(1+(1.4-Ln)*.5)):Qi.opacity=0,sd(l),Pn.render(Ze,on)}let Zr=7,br=[];function ic(l){let x=document.createElement("canvas");x.width=x.height=96;let y=x.getContext("2d");y.font="76px sans-serif",y.textAlign="center",y.textBaseline="middle",y.fillText(l,48,54);let M=new si(x);M.colorSpace=Ke;let E=new mi(new ii({map:M,depthWrite:!1}));return E.scale.set(.42,.42,.42),E}function Er(){let l=[...F.values()].filter(E=>!E.data.locked&&!E.wall&&Fn(E.room)===0),x=l.find(E=>Fe(E.data)==="table")||l.find(E=>Fe(E.data)==="coffee");if(x){let{hx:E,hz:z}=w(Fe(x.data),x.data.rot||0);return{x:x.x,z:x.z,y:(pn[Fe(x.data)]||{}).surface||.8,hx:E,hz:z,room:x.room,rec:x}}let y=Le[0].first+1,M=Fi(y);return{x:M.x,z:M.z,y:.05,hx:.3,hz:.3,room:y,rec:null}}function sc(l,x){let y=xt(l),M=null,E=1/0;for(let z=0;z<24;z++){let T=z/24*Math.PI*2,J=x.x+Math.cos(T)*(x.hx+.5),ht=x.z+Math.sin(T)*(x.hz+.5);if(ee(J,ht)!==x.room||y.blocked(J,ht))continue;let St=Math.hypot(J-l.holder.position.x,ht-l.holder.position.z);St<E&&(E=St,M={x:J,z:ht})}return M}function _i(l,x,y,M){X(l),l.kick=null;let E=bt(l,x,y);return E?(l.path=E,l.goal=E.length?E[E.length-1].clone():null,l.waitT=0,l.stayT=60,l.task=M,E.length||gt(l),!0):!1}function rc(l,x){if(!l.bag){l.bag=new Re;let y=new Oe(new Tn(.32,.34,.2),new ri({color:"#C8A26B"})),M=new Oe(new Tn(.22,.12,.12),new ri({color:"#5CC23A"}));M.position.y=.22,l.bag.add(y,M),l.bag.position.set(.42,.62,.12),l.holder.add(l.bag)}l.bag.visible=x}function Ju(l,x){let y=U.get(l);return!x||!x.length?!1:y?(y.homeT=0,y.selfShop=!1,Vt===y.id&&En(null),y.carrying=x,$r(y),Vt!==y.id&&(h=y.id),!0):(Jr(null,x),!0)}function $r(l){let x=l.carrying;if(!x)return;l.carryT=0;let y=Er(),M=sc(l,y)||{x:y.x,z:y.z+y.hz+.5};rc(l,!0),_i(l,M.x,M.z,{type:"deliver",eaters:x})||Jr(l,x)}function Ku(l,x){if(!l.carrying||l.eatT>0||l.task&&(l.task.type==="deliver"||l.task.type==="sit"))return;if(l.path.length||Vt===l.id&&Ht.id!=null){l.carryT=0;return}let y=Er();if(ee(l.holder.position.x,l.holder.position.z)===y.room){if(l.seat){Jr(l,l.carrying);return}$r(l);return}l.carryT=(l.carryT||0)+x,l.carryT>(Vt===l.id?6:2)&&(Vt===l.id&&En(null),W(l.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),$r(l))}function ju(l){let x=Er();if(l===x.room)for(let y of U.values())y.carrying&&!(y.task&&y.task.type==="deliver")&&!(y.eatT>0)&&$r(y)}function Jr(l,x){l&&(rc(l,!1),l.carrying=null);let y=Er(),M=[];for(let E of x)for(let z of E.food||[])M.push({f:z,eater:E.id});M.forEach((E,z)=>{let T=ic(E.f),J=z/Math.max(1,M.length)*Math.PI*2;T.position.set(y.x+Math.cos(J)*Math.min(.5,y.hx*.6),y.y+.2,y.z+Math.sin(J)*Math.min(.4,y.hz*.6)),Ze.add(T),br.push({sprite:T,eater:E.eater})}),l&&W(l.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let E of x){let z=U.get(E.id);z?Qu(z,y):Ce.onAte(E.id)}}function Qu(l,x){l.awake=!0,Vt===l.id&&En(null);let y=[...F.values()].filter(E=>E.room===x.room&&!E.wall&&Mt(E)&&!Mt(E).kind&&Math.hypot(E.x-x.x,E.z-x.z)<x.hx+x.hz+1.6);if(l.seat&&y.some(E=>E.data.id===l.seat.id)){l.seatT=Math.max(l.seatT,Zr+3),Fs(l);return}for(let E of y){if(l.eatAfter=!0,xe(l,E,{x:x.x,z:x.z},!0)){l.stayT=40;return}l.eatAfter=!1}let M=sc(l,x);(!M||!_i(l,M.x,M.z,{type:"eat"}))&&Fs(l)}function Fs(l){l.eatT=Zr,l.stayT=Math.max(l.stayT||0,Zr+2);let x=Er();l.seat||(l.holder.rotation.y=Math.atan2(x.x-l.holder.position.x,x.z-l.holder.position.z)),W(l.id,"Yum yum! \u{1F60B}",!1)}function td(l,x){if(l.eatT-=x,l.armR.rotation.x=-1.6+Math.sin(Pi*7)*.5,!(l.eatT>0)){l.eatT=0;for(let y=br.length-1;y>=0;y--)br[y].eater===l.id&&(Ze.remove(br[y].sprite),br.splice(y,1));l.cheerT=1.6,Ce.onAte(l.id)}}function ed(l,x){if(l.main||(l.reportT=(l.reportT||0)-x,l.reportT>0)||(l.reportT=1,l.path.length||Vt===l.id&&Ht.id!=null))return;let y=ee(l.holder.position.x,l.holder.position.z),M=y>=0&&Fn(y)===0?y-Le[0].first:-1;M===l.told&&(y===l.room||M<0)||M===l.told&&(l.toldAgainT=(l.toldAgainT||0)-1)>0||(l.toldAgainT=10,l.told=M,Ce.onBuddyRoom(l.id,M))}let l1=0,aa=0;function nd(l){for(let x of U.values())if(x.homeT>0&&(x.homeT-=l,x.homeT<=0&&!x.selfShop&&!x.task)){let y=lt(x.room),M=bt(x,y.x,y.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=0)}if(d)for(let x of U.values()){if(x.guest||x.town)continue;x.payT>0&&(x.payT-=l);let y=m(x);if(y&&!x.inShop?(x.inShop=!0,!x.selfShop&&!x.carrying&&(Wt(x,!0),Ce.onShop(x.id,"in"))):!y&&x.inShop&&x.cartN>0&&x.cart&&x.cart.visible&&!x.carrying?(x.holder.position.set(d.door.x,0,d.door.z+.7),x.holder.rotation.y=0,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Ce.onShop(x.id,"unpaid"))):!y&&x.inShop&&(x.inShop=!1,x.cart&&x.cart.visible&&(Wt(x,!1),Ce.onShop(x.id,"out"))),x.carrying&&x.cart&&x.cart.visible&&Wt(x,!1),!_.length||x.carrying||x.selfShop)continue;let M=v(x);if(M&&x.inGoods!==M.key)x.inGoods=M.key,Wt(x,!0),Ce.onGoods(x.id,M.key,"in");else if(!M&&x.inGoods){let E=g(x.inGoods);E&&x.cartN>0&&x.cart&&x.cart.visible?(x.holder.position.set(E.entry.x,0,E.door.z+.7*E.f),x.holder.rotation.y=E.f>0?0:Math.PI,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Ce.onGoods(x.id,E.key,"unpaid"))):(x.inGoods=null,Wt(x,!1),Ce.onGoods(x.id,E?E.key:"","out"))}}}let id=new ii({map:Yu(),transparent:!0,depthWrite:!1}),la=0;function sd(l){if(la-=l,la<=0){la=.9;for(let x of U.values()){if(!x.asleep)continue;let y=new mi(id);y.scale.set(.35,.35,.35),y.position.copy(x.holder.position).add(new k(.3,1.8,0)),y.userData.life=2.2,Ze.add(y),qr.push(y)}}for(let x=qr.length-1;x>=0;x--){let y=qr[x];y.userData.life-=l,y.position.y+=l*.35,y.position.x+=Math.sin(y.userData.life*3)*l*.2,y.material.opacity=1;let M=Math.max(0,y.userData.life/2.2);y.scale.setScalar(.2+(1-M)*.25),y.userData.life<=0&&(Ze.remove(y),qr.splice(x,1))}}let ca=-1;Ki={setState(l){try{cd(typeof l=="string"?JSON.parse(l):l)}catch(x){window.houseError&&window.houseError(x&&x.message?x.message:String(x))}},say:W,sayEn:at,bringHome(l,x){return Ju(l,typeof x=="string"?JSON.parse(x):x)},goShop(l,x){let y=l?U.get(l):U.get(Vt)||[...U.values()].find(M=>M.main);return!y||y.guest||y.town||y.selfShop&&!x||!$e(y,!!x)?!1:(x||(h=y.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(l){R(l)},cart(l,x){let y=U.get(l);y&&zt(y,typeof x=="string"?JSON.parse(x):x)},goShelf(l,x){return ne(U.get(l),x)},goPay(l){return re(U.get(l))},goStore(l){let x=g(l),y=le();return!x||!y||y.guest?!1:y.hunger>=2||y.selfShop?(V(y),!1):_i(y,x.entry.x,x.entry.z,null)?(y.stayT=60,Gn(x.entry),h=y.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):(Pt(y),!1)},goodsPay(l,x){return L(U.get(l),x)},goodsCashier(l,x,y){let M=g(l);M&&at(M.cashier.id,"Cashier",x,!!y)},goOut(l){let x=U.get(l);return!x||!d||!_i(x,d.outside.x,d.outside.z,null)?!1:(x.stayT=20,!0)},cashier(l,x){if(!d)return;at(d.cashier.id,"Cashier",l,!!x);let y=U.get(d.cashier.id);y&&(y.talkT=Math.max(y.talkT,5))},goWork(l){let x=l?U.get(l):U.get(Vt)||[...U.values()].find(y=>y.main);return!x||x.guest||x.town||!ft(x)?!1:(h=x.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0)},bossSays(l,x,y){if(!p)return;W(p.boss.id,l,!1);let M=U.get(p.boss.id);M&&(M.talkT=Math.max(5,Math.min(9,l.length*.09)));let E=U.get(y);E&&(x==="desk"&&(E.assigned=!0,E.deskT=2.6,E.path=[],E.goal=null),x==="wait"&&(E.resume=E.goal?E.goal.clone():null,E.path=[],E.goal=null,E.task=null,M&&(E.holder.rotation.y=Math.atan2(M.holder.position.x-E.holder.position.x,M.holder.position.z-E.holder.position.z))))},resume(l){let x=U.get(l);if(!x||!x.resume)return;let y=x.resume;x.resume=null;let M=bt(x,y.x,y.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=25)},bossCheer(l){p&&W(p.boss.id,l,!0)},pick(l){let x=U.get(l);x&&(En(l),b=!1,o.target.set(x.holder.position.x,.6,x.holder.position.z),o.dist=Math.min(o.dist,13),W(l,"\u{1F44B}",!0))},goTo(l){var T;let x=Le[l],y=U.get(Vt)||[...U.values()].find(J=>J.main);if(!x||!y)return!1;if(y.hunger>=2||y.selfShop)return V(y),!1;let M=Tt.map((J,ht)=>ht).filter(J=>Tt[J].house===l&&!Tt[J].garden),E=(T=M.find(J=>Tt[J].kind===2))!=null?T:M[0],z=Fi(E);return ot(y,z.x,z.z)?(h=y.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(l){if(b=!1,/^r\d+$/.test(l)){R(Number(l.slice(1))),ju(Number(l.slice(1))+Le[0].first);return}if(l==="street"&&xn>=0){let y=Tt[xn];o.target.set(Math.min(y.x1-8,Math.max(y.x0+8,a.target.x)),.6,y.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let x=Le[Number(String(l).slice(1))];x&&(o.target.set((x.x0+x.x1)/2,.6,(x.z0+x.z1)/2),o.dist=Math.max(26,Math.max(x.x1-x.x0,x.z1-x.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let rd=xn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((l,x)=>({id:"t:"+l,model:l,main:!1,locked:!0,town:!0,room:x%3===0&&Rt.park>=0?Rt.park:Rt.roads[x*3%Rt.roads.length]})):[],od=p?[{id:p.boss.id,model:p.boss.model,main:!1,locked:!0,town:!0,room:p.lobby,spot:p.boss,yaw:p.boss.yaw,still:!0},...p.workers.map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:p.lobby,chair:l.chair,spot:p.boss}))]:[],ad=(d?[d.cashier,d.shopper].map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:d.room,spot:l,yaw:l.yaw,still:!0})):[]).concat(_.map(l=>({id:l.cashier.id,model:l.cashier.model,main:!1,locked:!0,town:!0,room:l.room,spot:l.cashier,yaw:l.cashier.yaw,still:!0})));Q();function ld(l){let x=[l];for(let y of Ge){let M=y.a===l?y.b:y.b===l?y.a:-1;M>=0&&(Tt[M].street||Tt[M].park)&&x.push(M)}return x[Math.floor(Math.random()*x.length)]}function oc(l){let x=[];for(let y of l){if(y.town){x.push(y);continue}let M=Le[y.h||0];if(!M)continue;let E=_e({},y);y.h&&(E.room=(y.room||0)+M.first,E.locked=!0);let z="inRoom"in y;if(z&&M.turn&&(E.rot=((E.rot||0)+M.turn.rot)%4),z&&E.gx!=null&&E.gz!=null&&!isNaN(E.gx)&&!isNaN(E.gz)){let T=M.turn?M.turn.to(E.gx,E.gz):{x:E.gx,z:E.gz};E.gx=T.x+M.ox,E.gz=T.z+M.oz}x.push(E)}return x}function cd(l){{l.walls&&n.setWallColors(l.walls),Z=!!l.asleep,st=l.sleepLine||"",l.room!=null&&l.room!==ca&&(R(l.room,ca<0),ca=l.room),j(oc(l.items||[]).concat(p?p.items:[])),Ut(oc(l.buddies||[]).concat(rd,od,ad));let x=d&&U.get(d.shopper.id);x&&!x.cart&&(Wt(x,!0),zt(x,[{e:"\u{1F34E}",n:3},{e:"\u{1F95B}",n:1},{e:"\u{1F35E}",n:1}]))}}if(window.house=Ki,!window.Android){let l=Object.keys(Ol).filter(M=>!["desk","pc","ochair","reception","shelf","cooler"].includes(M)),x={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},y=_s(5);ws={room:Number(Vn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Vn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:l.filter(M=>Vn.get("items")!=="none").map(M=>{var E,z;return{id:M,room:(E=x[M])!=null?E:4,x:y()*.85,y:(z=pn[M])!=null&&z.wall?.2:.6+y()*.25,inRoom:!0}}),buddies:(Vn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((M,E)=>({id:M,room:E===0?Number(Vn.get("room")||0):E%5,main:E===0}))},Le.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((M,E)=>ws.items.push({id:"o:"+M,model:M,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[M],x:y()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((M,E)=>ws.buddies.push({id:"o:"+M,model:M,h:1,room:[2,4,0][E],main:!1}))),Ki.setState(ws),window.__debug={office:()=>p&&{lobby:p.lobby,meet:p.meet,rooms:p.rooms.map(M=>Tt[M]),doors:Ge.filter(M=>p.rooms.includes(M.a)||p.rooms.includes(M.b)),tries:[[p.meet.x,p.meet.z],[p.cx,p.z0+1],[p.cx,p.z0-1],[p.cx,p.z0+7.5],[p.cx,p.z0+12]].map(([M,E])=>({x:M,z:E,room:ee(M,E),blocked:xt(null).blocked(M,E),bs:xt(null).blockedStatic(M,E)}))},goods:()=>_.map(M=>({key:M.key,entry:M.entry,pay:M.pay,house:M.house,spots:M.spots.map(E=>_e({id:E.item.id},E.stand))})),store:()=>d&&{entry:d.entry,pay:d.pay,room:d.room,slots:d.slots.map(M=>_e({id:M.food&&M.food.id},M.stand))},cartOf:M=>{let E=U.get(M);return E&&E.cart?{on:E.cart.visible,n:E.cart.userData.stuff.children.length}:null},gates:()=>Ge.filter(M=>M.gate),roofs:()=>n.roofs.map(M=>[M.house,M.k,M.group.visible]),probe:(M,E)=>{let z=xt(null);return[ee(M,E),z.blockedStatic(M,E),z.blocked(M,E)]},walk:(M,E)=>{let z=U.get("boni");return!!bt(z,M,E)},project(M){let E=F.get(M),z=U.get(M),T=E?E.obj:z?z.holder:null;if(!T)return null;let J=T.position.clone();return J.y+=.3,J.project(on),{x:(J.x*.5+.5)*window.innerWidth,y:(-J.y*.5+.5)*window.innerHeight}},item(M){let E=F.get(M);return E&&{x:E.x,z:E.z,rot:E.data.rot||0,room:E.room}},screen(M,E){let z=new k(M,0,E).project(on);return{x:(z.x*.5+.5)*window.innerWidth,y:(-z.y*.5+.5)*window.innerHeight}},char(M){let E=U.get(M);return E&&{x:E.holder.position.x,z:E.holder.position.z,path:E.path.length,talk:E.talkT>0?E.talk:null,selected:Vt===M}},chars(){return[...U.keys()]},use(M,E){let z=U.get(M),T=F.get(E);return!z||!T?!1:Mt(T)?xe(z,T,null,!1):dt(z,T,!1)},state(M){let E=U.get(M);return E&&{seat:E.seat,task:E.task&&E.task.type,kick:!!E.kick,x:E.holder.position.x,z:E.holder.position.z}},rolling(){return ze.size},roll(M,E,z,T){let J=F.get(M);J&&ln(J,E,z,U.get(T))},place(M,E,z,T=0){let J=F.get(M);J&&(J.data=Ie(_e({},J.data),{gx:E,gz:z,rot:T}),I(J),it())},placeChar(M,E,z){let T=U.get(M);T&&(T.holder.position.set(E,0,z),T.path=[],T.stayT=99)},hit(M,E){let z=q(M,E);return z&&{kind:z.kind,id:z.id}},select(M){En(M)},tapFloor(M,E){let z=U.get(Vt);return z?ot(z,M,E):!1},world:()=>({houses:Le.map(M=>({x0:M.x0,x1:M.x1,z0:M.z0,z1:M.z1,first:M.first,garden:M.garden})),street:xn>=0?Tt[xn]:null})}}Vn.get("yaw")&&(o.yaw=a.yaw=Number(Vn.get("yaw"))),Vn.get("pitch")&&(o.pitch=a.pitch=Number(Vn.get("pitch"))),Vn.get("dist")&&(o.dist=a.dist=Number(Vn.get("dist"))),P(),nc();try{Ce.onReady()}catch(l){window.houseError&&window.houseError("bridge: "+l.message)}}function Yu(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new si(n);return e.magFilter=qe,e.colorSpace=Ke,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
