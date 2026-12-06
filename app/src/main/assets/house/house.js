(()=>{var Rd=Object.defineProperty,Pd=Object.defineProperties;var Dd=Object.getOwnPropertyDescriptors;var Mc=Object.getOwnPropertySymbols;var Id=Object.prototype.hasOwnProperty,Ld=Object.prototype.propertyIsEnumerable;var Ec=(n,t,e)=>t in n?Rd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,xe=(n,t)=>{for(var e in t||(t={}))Id.call(t,e)&&Ec(n,e,t[e]);if(Mc)for(var e of Mc(t))Ld.call(t,e)&&Ec(n,e,t[e]);return n},Ie=(n,t)=>Pd(n,Dd(t));var Ol="162";var zd=0,bc=1,Nd=2;var Qh=1,kl=2,Ti=3,Ji=0,zn=1,Ci=2,Yi=0,nr=1,Sc=2,wc=3,Ac=4,Ud=5,us=100,Bd=101,Od=102,Tc=103,Cc=104,kd=200,Hd=201,Gd=202,Vd=203,tl=204,el=205,Wd=206,Xd=207,Yd=208,qd=209,Zd=210,$d=211,Jd=212,Kd=213,jd=214,Qd=0,tf=1,ef=2,Po=3,nf=4,sf=5,rf=6,of=7,Hl=0,af=1,lf=2,qi=0,cf=1,hf=2,uf=3,df=4,ff=5,pf=6,mf=7;var tu=300,rr=301,or=302,nl=303,il=304,sa=306,sl=1e3,ri=1001,rl=1002,Ze=1003,Fc=1004;var wr=1005;var In=1006,ya=1007;var fs=1008;var Zi=1009,gf=1010,xf=1011,Gl=1012,eu=1013,Xi=1014,Fi=1015,Lr=1016,nu=1017,iu=1018,ms=1020,_f=1021,oi=1023,yf=1024,vf=1025,gs=1026,ar=1027,Mf=1028,su=1029,Ef=1030,ru=1031,ou=1033,va=33776,Ma=33777,Ea=33778,ba=33779,Rc=35840,Pc=35841,Dc=35842,Ic=35843,au=36196,Lc=37492,zc=37496,Nc=37808,Uc=37809,Bc=37810,Oc=37811,kc=37812,Hc=37813,Gc=37814,Vc=37815,Wc=37816,Xc=37817,Yc=37818,qc=37819,Zc=37820,$c=37821,Sa=36492,Jc=36494,Kc=36495,bf=36283,jc=36284,Qc=36285,th=36286;var Do=2300,Io=2301,wa=2302,eh=2400,nh=2401,ih=2402;var Sf=3200,wf=3201,lu=0,Af=1,Wi="",$e="srgb",Qi="srgb-linear",Vl="display-p3",ra="display-p3-linear",Lo="linear",Le="srgb",zo="rec709",No="p3";var Ls=7680;var sh=519,Tf=512,Cf=513,Ff=514,cu=515,Rf=516,Pf=517,Df=518,If=519,ol=35044;var rh="300 es",al=1035,Ri=2e3,Uo=2001,Ki=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},mn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Aa=Math.PI/180,ll=180/Math.PI;function $i(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(mn[n&255]+mn[n>>8&255]+mn[n>>16&255]+mn[n>>24&255]+"-"+mn[t&255]+mn[t>>8&255]+"-"+mn[t>>16&15|64]+mn[t>>24&255]+"-"+mn[e&63|128]+mn[e>>8&255]+"-"+mn[e>>16&255]+mn[e>>24&255]+mn[i&255]+mn[i>>8&255]+mn[i>>16&255]+mn[i>>24&255]).toLowerCase()}function Ln(n,t,e){return Math.max(t,Math.min(e,n))}function Lf(n,t){return(n%t+t)%t}function Ta(n,t,e){return(1-e)*n+e*t}function oh(n){return(n&n-1)===0&&n!==0}function cl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function mi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Ee(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},le=class n{constructor(t,e,i,s,r,a,o,h,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c)}set(t,e,i,s,r,a,o,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=h,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],y=i[8],v=s[0],g=s[3],p=s[6],C=s[1],E=s[4],P=s[7],R=s[2],F=s[5],I=s[8];return r[0]=a*v+o*C+h*R,r[3]=a*g+o*E+h*F,r[6]=a*p+o*P+h*I,r[1]=c*v+u*C+d*R,r[4]=c*g+u*E+d*F,r[7]=c*p+u*P+d*I,r[2]=f*v+m*C+y*R,r[5]=f*g+m*E+y*F,r[8]=f*p+m*P+y*I,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*h-u*r,m=c*r-a*h,y=e*d+i*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*h-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ca.makeScale(t,e)),this}rotate(t){return this.premultiply(Ca.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ca.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ca=new le;function hu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Bo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=Bo("canvas");return n.style.display="block",n}var ah={};function uu(n){n in ah||(ah[n]=!0,console.warn(n))}var lh=new le().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),ch=new le().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),ro={[Qi]:{transfer:Lo,primaries:zo,toReference:n=>n,fromReference:n=>n},[$e]:{transfer:Le,primaries:zo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[ra]:{transfer:Lo,primaries:No,toReference:n=>n.applyMatrix3(ch),fromReference:n=>n.applyMatrix3(lh)},[Vl]:{transfer:Le,primaries:No,toReference:n=>n.convertSRGBToLinear().applyMatrix3(ch),fromReference:n=>n.applyMatrix3(lh).convertLinearToSRGB()}},Nf=new Set([Qi,ra]),be={enabled:!0,_workingColorSpace:Qi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Nf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=ro[t].toReference,s=ro[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return ro[n].primaries},getTransfer:function(n){return n===Wi?Lo:ro[n].transfer}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Fa(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,Oo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=Bo("canvas")),zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Bo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ir(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ir(e[i]/255)*255):e[i]=ir(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uf=0,ko=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=$i(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ra(s[a].image)):r.push(Ra(s[a]))}else r=Ra(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Ra(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Oo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,Vn=class n extends Ki{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ri,s=ri,r=In,a=fs,o=oi,h=Zi,c=n.DEFAULT_ANISOTROPY,u=Wi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=$i(),this.name="",this.source=new ko(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new le,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==tu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sl:t.x=t.x-Math.floor(t.x);break;case ri:t.x=t.x<0?0:1;break;case rl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sl:t.y=t.y-Math.floor(t.y);break;case ri:t.y=t.y<0?0:1;break;case rl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Vn.DEFAULT_IMAGE=null;Vn.DEFAULT_MAPPING=tu;Vn.DEFAULT_ANISOTROPY=1;var ln=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],u=h[4],d=h[8],f=h[1],m=h[5],y=h[9],v=h[2],g=h[6],p=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(y+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let E=(c+1)/2,P=(m+1)/2,R=(p+1)/2,F=(u+f)/4,I=(d+v)/4,k=(y+g)/4;return E>P&&E>R?E<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(E),s=F/i,r=I/i):P>R?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=F/s,r=k/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=I/r,s=k/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-y)*(g-y)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(g-y)/C,this.y=(d-v)/C,this.z=(f-u)/C,this.w=Math.acos((c+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},hl=class extends Ki{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ln(0,0,t,e),this.scissorTest=!1,this.viewport=new ln(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:In,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Vn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new ko(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pi=class extends hl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Ho=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ul=class extends Vn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ze,this.minFilter=Ze,this.wrapR=ri,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var gi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let h=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(d!==v||h!==f||c!==m||u!==y){let g=1-o,p=h*f+c*m+u*y+d*v,C=p>=0?1:-1,E=1-p*p;if(E>Number.EPSILON){let R=Math.sqrt(E),F=Math.atan2(R,p*C);g=Math.sin(g*F)/R,o=Math.sin(o*F)/R}let P=o*C;if(h=h*g+f*P,c=c*g+m*P,u=u*g+y*P,d=d*g+v*P,g===1-o){let R=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=R,c*=R,u*=R,d*=R}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*d+h*m-c*f,t[e+1]=h*y+u*f+c*d-o*m,t[e+2]=c*y+u*m+o*f-h*d,t[e+3]=u*y-o*d-h*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=h(i/2),m=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"YXZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"ZXY":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"ZYX":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"YZX":this._x=f*u*d+c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d-f*m*y;break;case"XZY":this._x=f*u*d-c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d+f*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-h)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(h+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ln(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*h,this._y=s*u+a*h+r*o-i*c,this._z=r*u+a*c+i*h-s*o,this._w=a*u-i*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(hh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(hh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+h*c+a*d-o*u,this.y=i+h*u+o*c-r*d,this.z=s+h*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-i*h,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Pa.copy(this).projectOnVector(t),this.sub(Pa)}reflect(t){return this.sub(Pa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Ln(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Pa=new H,hh=new gi,xs=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ei.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ei.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ei.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ei):ei.fromBufferAttribute(r,a),ei.applyMatrix4(t.matrixWorld),this.expandByPoint(ei);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),oo.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),oo.copy(i.boundingBox)),oo.applyMatrix4(t.matrixWorld),this.union(oo)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ei),ei.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),ao.subVectors(this.max,Ar),Ns.subVectors(t.a,Ar),Us.subVectors(t.b,Ar),Bs.subVectors(t.c,Ar),Bi.subVectors(Us,Ns),Oi.subVectors(Bs,Us),ss.subVectors(Ns,Bs);let e=[0,-Bi.z,Bi.y,0,-Oi.z,Oi.y,0,-ss.z,ss.y,Bi.z,0,-Bi.x,Oi.z,0,-Oi.x,ss.z,0,-ss.x,-Bi.y,Bi.x,0,-Oi.y,Oi.x,0,-ss.y,ss.x,0];return!Da(e,Ns,Us,Bs,ao)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Ns,Us,Bs,ao))?!1:(lo.crossVectors(Bi,Oi),e=[lo.x,lo.y,lo.z],Da(e,Ns,Us,Bs,ao))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ei).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ei).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Ei=[new H,new H,new H,new H,new H,new H,new H,new H],ei=new H,oo=new xs,Ns=new H,Us=new H,Bs=new H,Bi=new H,Oi=new H,ss=new H,Ar=new H,ao=new H,lo=new H,rs=new H;function Da(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){rs.fromArray(n,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),h=t.dot(rs),c=e.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>o)return!1}return!0}var Of=new xs,Tr=new H,Ia=new H,zr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ia.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Ia)),this.expandByPoint(Tr.copy(t.center).sub(Ia))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},bi=new H,La=new H,co=new H,ki=new H,za=new H,ho=new H,Na=new H,Go=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,bi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=bi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(bi.copy(this.origin).addScaledVector(this.direction,e),bi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){La.copy(t).add(e).multiplyScalar(.5),co.copy(e).sub(t).normalize(),ki.copy(this.origin).sub(La);let r=t.distanceTo(e)*.5,a=-this.direction.dot(co),o=ki.dot(this.direction),h=-ki.dot(co),c=ki.lengthSq(),u=Math.abs(1-a*a),d,f,m,y;if(u>0)if(d=a*h-o,f=a*o-h,y=r*u,d>=0)if(f>=-y)if(f<=y){let v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*h)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f<=-y?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c):f<=y?(d=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(La).addScaledVector(co,f),m}intersectSphere(t,e){bi.subVectors(t.center,this.origin);let i=bi.dot(this.direction),s=bi.dot(bi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,h=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,h=(t.min.z-f.z)*d),i>h||o>s)||((o>i||i!==i)&&(i=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,bi)!==null}intersectTriangle(t,e,i,s,r){za.subVectors(e,t),ho.subVectors(i,t),Na.crossVectors(za,ho);let a=this.direction.dot(Na),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;ki.subVectors(this.origin,t);let h=o*this.direction.dot(ho.crossVectors(ki,ho));if(h<0)return null;let c=o*this.direction.dot(za.cross(ki));if(c<0||h+c>a)return null;let u=-o*ki.dot(Na);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ge=class n{constructor(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g)}set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=y,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=-h*d,e[8]=c,e[1]=m+y*c,e[5]=f-v*c,e[9]=-o*h,e[2]=v-f*c,e[6]=y+m*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f+v*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=y*c-m,e[8]=f*c+v,e[1]=h*d,e[5]=v*c+f,e[9]=m*c-y,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=v-f*d,e[8]=y*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+y,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=-d,e[8]=c*u,e[1]=f*d+v,e[5]=a*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kf,t,Hf)}lookAt(t,e,i){let s=this.elements;return kn.subVectors(t,e),kn.lengthSq()===0&&(kn.z=1),kn.normalize(),Hi.crossVectors(i,kn),Hi.lengthSq()===0&&(Math.abs(i.z)===1?kn.x+=1e-4:kn.z+=1e-4,kn.normalize(),Hi.crossVectors(i,kn)),Hi.normalize(),uo.crossVectors(kn,Hi),s[0]=Hi.x,s[4]=uo.x,s[8]=kn.x,s[1]=Hi.y,s[5]=uo.y,s[9]=kn.y,s[2]=Hi.z,s[6]=uo.z,s[10]=kn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],y=i[2],v=i[6],g=i[10],p=i[14],C=i[3],E=i[7],P=i[11],R=i[15],F=s[0],I=s[4],k=s[8],tt=s[12],w=s[1],D=s[5],et=s[9],it=s[13],U=s[2],Y=s[6],j=s[10],N=s[14],V=s[3],q=s[7],st=s[11],lt=s[15];return r[0]=a*F+o*w+h*U+c*V,r[4]=a*I+o*D+h*Y+c*q,r[8]=a*k+o*et+h*j+c*st,r[12]=a*tt+o*it+h*N+c*lt,r[1]=u*F+d*w+f*U+m*V,r[5]=u*I+d*D+f*Y+m*q,r[9]=u*k+d*et+f*j+m*st,r[13]=u*tt+d*it+f*N+m*lt,r[2]=y*F+v*w+g*U+p*V,r[6]=y*I+v*D+g*Y+p*q,r[10]=y*k+v*et+g*j+p*st,r[14]=y*tt+v*it+g*N+p*lt,r[3]=C*F+E*w+P*U+R*V,r[7]=C*I+E*D+P*Y+R*q,r[11]=C*k+E*et+P*j+R*st,r[15]=C*tt+E*it+P*N+R*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],y=t[3],v=t[7],g=t[11],p=t[15];return y*(+r*h*d-s*c*d-r*o*f+i*c*f+s*o*m-i*h*m)+v*(+e*h*m-e*c*f+r*a*f-s*a*m+s*c*u-r*h*u)+g*(+e*c*d-e*o*m-r*a*d+i*a*m+r*o*u-i*c*u)+p*(-s*o*u-e*h*d+e*o*f+s*a*d-i*a*f+i*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],y=t[12],v=t[13],g=t[14],p=t[15],C=d*g*c-v*f*c+v*h*m-o*g*m-d*h*p+o*f*p,E=y*f*c-u*g*c-y*h*m+a*g*m+u*h*p-a*f*p,P=u*v*c-y*d*c+y*o*m-a*v*m-u*o*p+a*d*p,R=y*d*h-u*v*h-y*o*f+a*v*f+u*o*g-a*d*g,F=e*C+i*E+s*P+r*R;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let I=1/F;return t[0]=C*I,t[1]=(v*f*r-d*g*r-v*s*m+i*g*m+d*s*p-i*f*p)*I,t[2]=(o*g*r-v*h*r+v*s*c-i*g*c-o*s*p+i*h*p)*I,t[3]=(d*h*r-o*f*r-d*s*c+i*f*c+o*s*m-i*h*m)*I,t[4]=E*I,t[5]=(u*g*r-y*f*r+y*s*m-e*g*m-u*s*p+e*f*p)*I,t[6]=(y*h*r-a*g*r-y*s*c+e*g*c+a*s*p-e*h*p)*I,t[7]=(a*f*r-u*h*r+u*s*c-e*f*c-a*s*m+e*h*m)*I,t[8]=P*I,t[9]=(y*d*r-u*v*r-y*i*m+e*v*m+u*i*p-e*d*p)*I,t[10]=(a*v*r-y*o*r+y*i*c-e*v*c-a*i*p+e*o*p)*I,t[11]=(u*o*r-a*d*r-u*i*c+e*d*c+a*i*m-e*o*m)*I,t[12]=R*I,t[13]=(u*v*s-y*d*s+y*i*f-e*v*f-u*i*g+e*d*g)*I,t[14]=(y*o*s-a*v*s-y*i*h+e*v*h+a*i*g-e*o*g)*I,t[15]=(a*d*s-u*o*s+u*i*h-e*d*h-a*i*f+e*o*f)*I,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*h,c*h+s*o,0,c*o+s*h,u*o+i,u*h-s*a,0,c*h-s*o,u*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,y=r*d,v=a*u,g=a*d,p=o*d,C=h*c,E=h*u,P=h*d,R=i.x,F=i.y,I=i.z;return s[0]=(1-(v+p))*R,s[1]=(m+P)*R,s[2]=(y-E)*R,s[3]=0,s[4]=(m-P)*F,s[5]=(1-(f+p))*F,s[6]=(g+C)*F,s[7]=0,s[8]=(y+E)*I,s[9]=(g-C)*I,s[10]=(1-(f+v))*I,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ni.copy(this);let c=1/r,u=1/a,d=1/o;return ni.elements[0]*=c,ni.elements[1]*=c,ni.elements[2]*=c,ni.elements[4]*=u,ni.elements[5]*=u,ni.elements[6]*=u,ni.elements[8]*=d,ni.elements[9]*=d,ni.elements[10]*=d,e.setFromRotationMatrix(ni),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Ri){let h=this.elements,c=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(o===Ri)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Uo)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Ri){let h=this.elements,c=1/(e-t),u=1/(i-s),d=1/(a-r),f=(e+t)*c,m=(i+s)*u,y,v;if(o===Ri)y=(a+r)*d,v=-2*d;else if(o===Uo)y=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*u,h[9]=0,h[13]=-m,h[2]=0,h[6]=0,h[10]=v,h[14]=-y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Os=new H,ni=new Ge,kf=new H(0,0,0),Hf=new H(1,1,1),Hi=new H,uo=new H,kn=new H,uh=new Ge,dh=new gi,xi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Ln(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ln(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ln(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Ln(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ln(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Ln(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return uh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(uh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return dh.setFromEuler(this),this.setFromQuaternion(dh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,fh=new H,ks=new gi,Si=new Ge,fo=new H,Cr=new H,Vf=new H,Wf=new gi,ph=new H(1,0,0),mh=new H(0,1,0),gh=new H(0,0,1),Xf={type:"added"},Yf={type:"removed"},Ua={type:"childadded",child:null},Ba={type:"childremoved",child:null},xn=class n extends Ki{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=$i(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new xi,i=new gi,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ge},normalMatrix:{value:new le}}),this.matrix=new Ge,this.matrixWorld=new Ge,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(ph,t)}rotateY(t){return this.rotateOnAxis(mh,t)}rotateZ(t){return this.rotateOnAxis(gh,t)}translateOnAxis(t,e){return fh.copy(t).applyQuaternion(this.quaternion),this.position.add(fh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(ph,t)}translateY(t){return this.translateOnAxis(mh,t)}translateZ(t){return this.translateOnAxis(gh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Si.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?fo.copy(t):fo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Si.lookAt(Cr,fo,this.up):Si.lookAt(fo,Cr,this.up),this.quaternion.setFromRotationMatrix(Si),s&&(Si.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(Si),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Si.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Si.multiply(t.parent.matrixWorld)),t.applyMatrix4(Si),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let h=[];for(let c in o){let u=o[c];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};xn.DEFAULT_UP=new H(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ii=new H,wi=new H,Oa=new H,Ai=new H,Hs=new H,Gs=new H,xh=new H,ka=new H,Ha=new H,Ga=new H,ps=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ii.subVectors(t,e),s.cross(ii);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ii.subVectors(s,e),wi.subVectors(i,e),Oa.subVectors(t,e);let a=ii.dot(ii),o=ii.dot(wi),h=ii.dot(Oa),c=wi.dot(wi),u=wi.dot(Oa),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*h-o*u)*f,y=(a*u-o*h)*f;return r.set(1-m-y,y,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,Ai)===null?!1:Ai.x>=0&&Ai.y>=0&&Ai.x+Ai.y<=1}static getInterpolation(t,e,i,s,r,a,o,h){return this.getBarycoord(t,e,i,s,Ai)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,Ai.x),h.addScaledVector(a,Ai.y),h.addScaledVector(o,Ai.z),h)}static isFrontFacing(t,e,i,s){return ii.subVectors(i,e),wi.subVectors(t,e),ii.cross(wi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ii.subVectors(this.c,this.b),wi.subVectors(this.a,this.b),ii.cross(wi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Gs.subVectors(r,i),ka.subVectors(t,i);let h=Hs.dot(ka),c=Gs.dot(ka);if(h<=0&&c<=0)return e.copy(i);Ha.subVectors(t,s);let u=Hs.dot(Ha),d=Gs.dot(Ha);if(u>=0&&d<=u)return e.copy(s);let f=h*d-u*c;if(f<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(i).addScaledVector(Hs,a);Ga.subVectors(t,r);let m=Hs.dot(Ga),y=Gs.dot(Ga);if(y>=0&&m<=y)return e.copy(r);let v=m*c-h*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(i).addScaledVector(Gs,o);let g=u*y-m*d;if(g<=0&&d-u>=0&&m-y>=0)return xh.subVectors(r,s),o=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(xh,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},du={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Gi={h:0,s:0,l:0},po={h:0,s:0,l:0};function Va(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Xt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,be.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=be.workingColorSpace){return this.r=t,this.g=e,this.b=i,be.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=be.workingColorSpace){if(t=Lf(t,1),e=Ln(e,0,1),i=Ln(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Va(a,r,t+1/3),this.g=Va(a,r,t),this.b=Va(a,r,t-1/3)}return be.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let i=du[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=Fa(t.r),this.g=Fa(t.g),this.b=Fa(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return be.fromWorkingColorSpace(gn.copy(this),t),Math.round(Ln(gn.r*255,0,255))*65536+Math.round(Ln(gn.g*255,0,255))*256+Math.round(Ln(gn.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=be.workingColorSpace){be.fromWorkingColorSpace(gn.copy(this),e);let i=gn.r,s=gn.g,r=gn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),h,c,u=(o+a)/2;if(o===a)h=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-i)/d+2;break;case r:h=(i-s)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=be.workingColorSpace){return be.fromWorkingColorSpace(gn.copy(this),e),t.r=gn.r,t.g=gn.g,t.b=gn.b,t}getStyle(t=$e){be.fromWorkingColorSpace(gn.copy(this),t);let e=gn.r,i=gn.g,s=gn.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Gi),this.setHSL(Gi.h+t,Gi.s+e,Gi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Gi),t.getHSL(po);let i=Ta(Gi.h,po.h,e),s=Ta(Gi.s,po.s,e),r=Ta(Gi.l,po.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},gn=new Xt;Xt.NAMES=du;var qf=0,ji=class extends Ki{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=$i(),this.name="",this.type="Material",this.blending=nr,this.side=Ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tl,this.blendDst=el,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Xt(0,0,0),this.blendAlpha=0,this.depthFunc=Po,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=sh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==Ji&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==tl&&(i.blendSrc=this.blendSrc),this.blendDst!==el&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Po&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==sh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},$n=class extends ji{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var qe=new H,mo=new $t,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Fi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return uu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)mo.fromBufferAttribute(this,e),mo.applyMatrix3(t),this.setXY(e,mo.x,mo.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix3(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyMatrix4(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.applyNormalMatrix(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)qe.fromBufferAttribute(this,e),qe.transformDirection(t),this.setXYZ(e,qe.x,qe.y,qe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=mi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=mi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=mi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=mi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ol&&(t.usage=this.usage),t}};var Vo=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Wo=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Gn=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zf=0,Zn=new Ge,Wa=new xn,Vs=new H,Hn=new xs,Fr=new xs,an=new H,ai=class n extends Ki{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=$i(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?Wo:Vo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new le().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Zn.makeRotationFromQuaternion(t),this.applyMatrix4(Zn),this}rotateX(t){return Zn.makeRotationX(t),this.applyMatrix4(Zn),this}rotateY(t){return Zn.makeRotationY(t),this.applyMatrix4(Zn),this}rotateZ(t){return Zn.makeRotationZ(t),this.applyMatrix4(Zn),this}translate(t,e,i){return Zn.makeTranslation(t,e,i),this.applyMatrix4(Zn),this}scale(t,e,i){return Zn.makeScale(t,e,i),this.applyMatrix4(Zn),this}lookAt(t){return Wa.lookAt(t),Wa.updateMatrix(),this.applyMatrix4(Wa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Gn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Hn.setFromBufferAttribute(r),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,Hn.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,Hn.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint(Hn.min),this.boundingBox.expandByPoint(Hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Hn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(an.addVectors(Hn.min,Fr.min),Hn.expandByPoint(an),an.addVectors(Hn.max,Fr.max),Hn.expandByPoint(an)):(Hn.expandByPoint(Fr.min),Hn.expandByPoint(Fr.max))}Hn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)an.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(an));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)an.fromBufferAttribute(o,c),h&&(Vs.fromBufferAttribute(t,c),an.add(Vs)),s=Math.max(s,i.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let k=0;k<i.count;k++)o[k]=new H,h[k]=new H;let c=new H,u=new H,d=new H,f=new $t,m=new $t,y=new $t,v=new H,g=new H;function p(k,tt,w){c.fromBufferAttribute(i,k),u.fromBufferAttribute(i,tt),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,tt),y.fromBufferAttribute(r,w),u.sub(c),d.sub(c),m.sub(f),y.sub(f);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(v.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(D),o[k].add(v),o[tt].add(v),o[w].add(v),h[k].add(g),h[tt].add(g),h[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,tt=C.length;k<tt;++k){let w=C[k],D=w.start,et=w.count;for(let it=D,U=D+et;it<U;it+=3)p(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let E=new H,P=new H,R=new H,F=new H;function I(k){R.fromBufferAttribute(s,k),F.copy(R);let tt=o[k];E.copy(tt),E.sub(R.multiplyScalar(R.dot(tt))).normalize(),P.crossVectors(F,tt);let D=P.dot(h[k])<0?-1:1;a.setXYZW(k,E.x,E.y,E.z,D)}for(let k=0,tt=C.length;k<tt;++k){let w=C[k],D=w.start,et=w.count;for(let it=D,U=D+et;it<U;it+=3)I(t.getX(it+0)),I(t.getX(it+1)),I(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,h=new H,c=new H,u=new H,d=new H;if(t)for(let f=0,m=t.count;f<m;f+=3){let y=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),h.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)an.fromBufferAttribute(t,e),an.normalize(),t.setXYZ(e,an.x,an.y,an.z)}toNonIndexed(){function t(o,h){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(h.length*u),m=0,y=0;for(let v=0,g=h.length;v<g;v++){o.isInterleavedBufferAttribute?m=h[v]*o.data.stride+o.offset:m=h[v]*u;for(let p=0;p<u;p++)f[y++]=c[m++]}return new un(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=t(f,i);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},_h=new Ge,os=new Go,go=new zr,yh=new H,Ws=new H,Xs=new H,Ys=new H,Xa=new H,xo=new H,_o=new $t,yo=new $t,vo=new $t,vh=new H,Mh=new H,Eh=new H,Mo=new H,Eo=new H,ze=class extends xn{constructor(t=new ai,e=new $n){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){xo.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=o[h],d=r[h];u!==0&&(Xa.fromBufferAttribute(d,t),a?xo.addScaledVector(Xa,u):xo.addScaledVector(Xa.sub(e),u))}e.add(xo)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),go.copy(i.boundingSphere),go.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(go.containsPoint(os.origin)===!1&&(os.intersectSphere(go,yh)===null||os.origin.distanceToSquared(yh)>(t.far-t.near)**2))&&(_h.copy(r).invert(),os.copy(t.ray).applyMatrix4(_h),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),E=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=E;P<R;P+=3){let F=o.getX(P),I=o.getX(P+1),k=o.getX(P+2);s=bo(this,p,t,i,c,u,d,F,I,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=o.getX(g),E=o.getX(g+1),P=o.getX(g+2);s=bo(this,a,t,i,c,u,d,C,E,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),E=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=E;P<R;P+=3){let F=P,I=P+1,k=P+2;s=bo(this,p,t,i,c,u,d,F,I,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=g,E=g+1,P=g+2;s=bo(this,a,t,i,c,u,d,C,E,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $f(n,t,e,i,s,r,a,o){let h;if(t.side===zn?h=i.intersectTriangle(a,r,s,!0,o):h=i.intersectTriangle(s,r,a,t.side===Ji,o),h===null)return null;Eo.copy(o),Eo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Eo);return c<e.near||c>e.far?null:{distance:c,point:Eo.clone(),object:n}}function bo(n,t,e,i,s,r,a,o,h,c){n.getVertexPosition(o,Ws),n.getVertexPosition(h,Xs),n.getVertexPosition(c,Ys);let u=$f(n,t,e,i,Ws,Xs,Ys,Mo);if(u){s&&(_o.fromBufferAttribute(s,o),yo.fromBufferAttribute(s,h),vo.fromBufferAttribute(s,c),u.uv=ps.getInterpolation(Mo,Ws,Xs,Ys,_o,yo,vo,new $t)),r&&(_o.fromBufferAttribute(r,o),yo.fromBufferAttribute(r,h),vo.fromBufferAttribute(r,c),u.uv1=ps.getInterpolation(Mo,Ws,Xs,Ys,_o,yo,vo,new $t)),a&&(vh.fromBufferAttribute(a,o),Mh.fromBufferAttribute(a,h),Eh.fromBufferAttribute(a,c),u.normal=ps.getInterpolation(Mo,Ws,Xs,Ys,vh,Mh,Eh,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:h,c,normal:new H,materialIndex:0};ps.getNormal(Ws,Xs,Ys,d.normal),u.face=d}return u}var Dn=class n extends ai{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],u=[],d=[],f=0,m=0;y("z","y","x",-1,-1,i,e,t,a,r,0),y("z","y","x",1,-1,i,e,-t,a,r,1),y("x","z","y",1,1,t,i,e,s,a,2),y("x","z","y",1,-1,t,i,-e,s,a,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Gn(c,3)),this.setAttribute("normal",new Gn(u,3)),this.setAttribute("uv",new Gn(d,2));function y(v,g,p,C,E,P,R,F,I,k,tt){let w=P/I,D=R/k,et=P/2,it=R/2,U=F/2,Y=I+1,j=k+1,N=0,V=0,q=new H;for(let st=0;st<j;st++){let lt=st*D-it;for(let xt=0;xt<Y;xt++){let kt=xt*w-et;q[v]=kt*C,q[g]=lt*E,q[p]=U,c.push(q.x,q.y,q.z),q[v]=0,q[g]=0,q[p]=F>0?1:-1,u.push(q.x,q.y,q.z),d.push(xt/I),d.push(1-st/k),N+=1}}for(let st=0;st<k;st++)for(let lt=0;lt<I;lt++){let xt=f+lt+Y*st,kt=f+lt+Y*(st+1),W=f+(lt+1)+Y*(st+1),at=f+(lt+1)+Y*st;h.push(xt,kt,at),h.push(kt,W,at),V+=6}o.addGroup(m,V,tt),m+=V,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Rn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Jf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function fu(n){return n.getRenderTarget()===null?n.outputColorSpace:be.workingColorSpace}var Kf={clone:lr,merge:Rn},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_i=class extends ji{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Xo=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ge,this.projectionMatrix=new Ge,this.projectionMatrixInverse=new Ge,this.coordinateSystem=Ri}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vi=new H,bh=new $t,Sh=new $t,Pn=class extends Xo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ll*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Aa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ll*2*Math.atan(Math.tan(Aa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Vi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z),Vi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Vi.x,Vi.y).multiplyScalar(-t/Vi.z)}getViewSize(t,e){return this.getViewBounds(t,bh,Sh),e.subVectors(Sh,bh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Aa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*i/c,s*=a.width/h,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Zs=1,dl=class extends xn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Pn(qs,Zs,t,e);s.layers=this.layers,this.add(s);let r=new Pn(qs,Zs,t,e);r.layers=this.layers,this.add(r);let a=new Pn(qs,Zs,t,e);a.layers=this.layers,this.add(a);let o=new Pn(qs,Zs,t,e);o.layers=this.layers,this.add(o);let h=new Pn(qs,Zs,t,e);h.layers=this.layers,this.add(h);let c=new Pn(qs,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===Ri)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Uo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Yo=class extends Vn{constructor(t,e,i,s,r,a,o,h,c,u){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,s,r,a,o,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},fl=class extends Pi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Yo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:In}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Dn(5,5,5),r=new _i({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:zn,blending:Yi});r.uniforms.tEquirect.value=e;let a=new ze(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=In),new dl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Ya=new H,tp=new H,ep=new le,si=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Ya.subVectors(i,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Ya),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ep.getNormalMatrix(t),s=this.coplanarPoint(Ya).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new zr,So=new H,Ur=class{constructor(t=new si,e=new si,i=new si,s=new si,r=new si,a=new si){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ri){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],y=s[9],v=s[10],g=s[11],p=s[12],C=s[13],E=s[14],P=s[15];if(i[0].setComponents(h-r,f-c,g-m,P-p).normalize(),i[1].setComponents(h+r,f+c,g+m,P+p).normalize(),i[2].setComponents(h+a,f+u,g+y,P+C).normalize(),i[3].setComponents(h-a,f-u,g-y,P-C).normalize(),i[4].setComponents(h-o,f-d,g-v,P-E).normalize(),e===Ri)i[5].setComponents(h+o,f+d,g+v,P+E).normalize();else if(e===Uo)i[5].setComponents(o,d,v,E).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(So.x=s.normal.x>0?t.max.x:t.min.x,So.y=s.normal.y>0?t.max.y:t.min.y,So.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(So)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function pu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function np(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let d=c.array,f=c.usage,m=d.byteLength,y=n.createBuffer();n.bindBuffer(u,y),n.bufferData(u,d,f),c.onUploadCallback();let v;if(d instanceof Float32Array)v=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=n.SHORT;else if(d instanceof Uint32Array)v=n.UNSIGNED_INT;else if(d instanceof Int32Array)v=n.INT;else if(d instanceof Int8Array)v=n.BYTE;else if(d instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,d){let f=u.array,m=u._updateRange,y=u.updateRanges;if(n.bindBuffer(d,c),m.count===-1&&y.length===0&&n.bufferSubData(d,0,f),y.length!==0){for(let v=0,g=y.length;v<g;v++){let p=y[v];e?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function h(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:h}}var cr=class n extends ai{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(s),c=o+1,u=h+1,d=t/o,f=e/h,m=[],y=[],v=[],g=[];for(let p=0;p<u;p++){let C=p*f-a;for(let E=0;E<c;E++){let P=E*d-r;y.push(P,-C,0),v.push(0,0,1),g.push(E/o),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let C=0;C<o;C++){let E=C+c*p,P=C+c*(p+1),R=C+1+c*(p+1),F=C+1+c*p;m.push(E,P,F),m.push(P,R,F)}this.setIndex(m),this.setAttribute("position",new Gn(y,3)),this.setAttribute("normal",new Gn(v,3)),this.setAttribute("uv",new Gn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sp=`#ifdef USE_ALPHAHASH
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
#endif`,rp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,op=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ap=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,lp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cp=`#ifdef USE_AOMAP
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
#endif`,hp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,up=`#ifdef USE_BATCHING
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
#endif`,dp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,fp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,mp=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gp=`#ifdef USE_IRIDESCENCE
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
#endif`,xp=`#ifdef USE_BUMPMAP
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
#endif`,_p=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ep=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ap=`#define PI 3.141592653589793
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
} // validated`,Tp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Cp=`vec3 transformedNormal = objectNormal;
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
#endif`,Fp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Rp=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Pp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Dp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ip="gl_FragColor = linearToOutputTexel( gl_FragColor );",Lp=`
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
}`,zp=`#ifdef USE_ENVMAP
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
#endif`,Np=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Up=`#ifdef USE_ENVMAP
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
#endif`,Bp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Op=`#ifdef USE_ENVMAP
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
#endif`,kp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Gp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Vp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wp=`#ifdef USE_GRADIENTMAP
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
}`,Xp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,Yp=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Zp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$p=`uniform bool receiveShadow;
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
#endif`,Jp=`#ifdef USE_ENVMAP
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
#endif`,Kp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,jp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Qp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,tm=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,em=`PhysicalMaterial material;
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
#endif`,nm=`struct PhysicalMaterial {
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
}`,im=`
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
#endif`,sm=`#if defined( RE_IndirectDiffuse )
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
#endif`,rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,om=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,am=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,cm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,hm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,um=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,dm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fm=`#if defined( USE_POINTS_UV )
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
#endif`,pm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,mm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,gm=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,xm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,_m=`#ifdef USE_MORPHNORMALS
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
#endif`,ym=`#ifdef USE_MORPHTARGETS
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
#endif`,vm=`#ifdef USE_MORPHTARGETS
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
#endif`,Mm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Em=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,bm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,wm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Am=`#ifdef USE_NORMALMAP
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
#endif`,Tm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Cm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Fm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Rm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Dm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Im=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Lm=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,zm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Nm=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Um=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Bm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Om=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,km=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Hm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Gm=`float getShadowMask() {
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
}`,Vm=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Wm=`#ifdef USE_SKINNING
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
#endif`,Xm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Ym=`#ifdef USE_SKINNING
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
#endif`,qm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Zm=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$m=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Jm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Km=`#ifdef USE_TRANSMISSION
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
#endif`,jm=`#ifdef USE_TRANSMISSION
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
#endif`,Qm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,n0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,i0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,s0=`uniform sampler2D t2D;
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
}`,r0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,l0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,c0=`#include <common>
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
}`,h0=`#if DEPTH_PACKING == 3200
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
}`,u0=`#define DISTANCE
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
}`,d0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,p0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,m0=`uniform float scale;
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
}`,g0=`uniform vec3 diffuse;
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
}`,x0=`#include <common>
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
}`,_0=`uniform vec3 diffuse;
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
}`,y0=`#define LAMBERT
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
}`,v0=`#define LAMBERT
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
}`,M0=`#define MATCAP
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
}`,E0=`#define MATCAP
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
}`,b0=`#define NORMAL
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
}`,S0=`#define NORMAL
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
}`,w0=`#define PHONG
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
}`,A0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,C0=`#define STANDARD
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
}`,F0=`#define TOON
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
}`,R0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,D0=`uniform vec3 diffuse;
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
}`,I0=`#include <common>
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
}`,L0=`uniform vec3 color;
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
}`,z0=`uniform float rotation;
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
}`,N0=`uniform vec3 diffuse;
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
}`,ae={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:Mp,color_fragment:Ep,color_pars_fragment:bp,color_pars_vertex:Sp,color_vertex:wp,common:Ap,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Fp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:zp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Jp,envmap_vertex:Op,fog_vertex:kp,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Wp,lightmap_fragment:Xp,lightmap_pars_fragment:Yp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Zp,lights_pars_begin:$p,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:Em,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:zm,dithering_pars_fragment:Nm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:km,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:qm,specularmap_pars_fragment:Zm,tonemapping_fragment:$m,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:x0,meshbasic_frag:_0,meshlambert_vert:y0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:E0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:A0,meshphysical_vert:T0,meshphysical_frag:C0,meshtoon_vert:F0,meshtoon_frag:R0,points_vert:P0,points_frag:D0,shadow_vert:I0,shadow_frag:L0,sprite_vert:z0,sprite_frag:N0},pt={common:{diffuse:{value:new Xt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new le}},envmap:{envMap:{value:null},envMapRotation:{value:new le},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new le}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new le}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new le},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new le},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new le},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new le}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new le}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new le}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Xt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Xt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0},uvTransform:{value:new le}},sprite:{diffuse:{value:new Xt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new le},alphaMap:{value:null},alphaMapTransform:{value:new le},alphaTest:{value:0}}},pi={basic:{uniforms:Rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:ae.meshbasic_vert,fragmentShader:ae.meshbasic_frag},lambert:{uniforms:Rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ae.meshlambert_vert,fragmentShader:ae.meshlambert_frag},phong:{uniforms:Rn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)},specular:{value:new Xt(1118481)},shininess:{value:30}}]),vertexShader:ae.meshphong_vert,fragmentShader:ae.meshphong_frag},standard:{uniforms:Rn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag},toon:{uniforms:Rn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Xt(0)}}]),vertexShader:ae.meshtoon_vert,fragmentShader:ae.meshtoon_frag},matcap:{uniforms:Rn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:ae.meshmatcap_vert,fragmentShader:ae.meshmatcap_frag},points:{uniforms:Rn([pt.points,pt.fog]),vertexShader:ae.points_vert,fragmentShader:ae.points_frag},dashed:{uniforms:Rn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ae.linedashed_vert,fragmentShader:ae.linedashed_frag},depth:{uniforms:Rn([pt.common,pt.displacementmap]),vertexShader:ae.depth_vert,fragmentShader:ae.depth_frag},normal:{uniforms:Rn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:ae.meshnormal_vert,fragmentShader:ae.meshnormal_frag},sprite:{uniforms:Rn([pt.sprite,pt.fog]),vertexShader:ae.sprite_vert,fragmentShader:ae.sprite_frag},background:{uniforms:{uvTransform:{value:new le},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ae.background_vert,fragmentShader:ae.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new le}},vertexShader:ae.backgroundCube_vert,fragmentShader:ae.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ae.cube_vert,fragmentShader:ae.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ae.equirect_vert,fragmentShader:ae.equirect_frag},distanceRGBA:{uniforms:Rn([pt.common,pt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ae.distanceRGBA_vert,fragmentShader:ae.distanceRGBA_frag},shadow:{uniforms:Rn([pt.lights,pt.fog,{color:{value:new Xt(0)},opacity:{value:1}}]),vertexShader:ae.shadow_vert,fragmentShader:ae.shadow_frag}};pi.physical={uniforms:Rn([pi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new le},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new le},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new le},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new le},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new le},sheen:{value:0},sheenColor:{value:new Xt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new le},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new le},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new le},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new le},attenuationDistance:{value:0},attenuationColor:{value:new Xt(0)},specularColor:{value:new Xt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new le},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new le},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new le}}]),vertexShader:ae.meshphysical_vert,fragmentShader:ae.meshphysical_frag};var wo={r:0,b:0,g:0},ls=new xi,U0=new Ge;function B0(n,t,e,i,s,r,a){let o=new Xt(0),h=r===!0?0:1,c,u,d=null,f=0,m=null;function y(g,p){let C=!1,E=p.isScene===!0?p.background:null;E&&E.isTexture&&(E=(p.backgroundBlurriness>0?e:t).get(E)),E===null?v(o,h):E&&E.isColor&&(v(E,1),C=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),E&&(E.isCubeTexture||E.mapping===sa)?(u===void 0&&(u=new ze(new Dn(1,1,1),new _i({name:"BackgroundCubeMaterial",uniforms:lr(pi.backgroundCube.uniforms),vertexShader:pi.backgroundCube.vertexShader,fragmentShader:pi.backgroundCube.fragmentShader,side:zn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,I){this.matrixWorld.copyPosition(I.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(p.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=E,u.material.uniforms.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(ls)),u.material.toneMapped=be.getTransfer(E.colorSpace)!==Le,(d!==E||f!==E.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=E,f=E.version,m=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):E&&E.isTexture&&(c===void 0&&(c=new ze(new cr(2,2),new _i({name:"BackgroundMaterial",uniforms:lr(pi.background.uniforms),vertexShader:pi.background.vertexShader,fragmentShader:pi.background.fragmentShader,side:Ji,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=E,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=be.getTransfer(E.colorSpace)!==Le,E.matrixAutoUpdate===!0&&E.updateMatrix(),c.material.uniforms.uvTransform.value.copy(E.matrix),(d!==E||f!==E.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=E,f=E.version,m=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,p){g.getRGB(wo,fu(n)),i.buffers.color.setClear(wo.r,wo.g,wo.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),h=p,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,v(o,h)},render:y}}function O0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},h=g(null),c=h,u=!1;function d(U,Y,j,N,V){let q=!1;if(a){let st=v(N,j,Y);c!==st&&(c=st,m(c.object)),q=p(U,N,j,V),q&&C(U,N,j,V)}else{let st=Y.wireframe===!0;(c.geometry!==N.id||c.program!==j.id||c.wireframe!==st)&&(c.geometry=N.id,c.program=j.id,c.wireframe=st,q=!0)}V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(q||u)&&(u=!1,k(U,Y,j,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,Y,j){let N=j.wireframe===!0,V=o[U.id];V===void 0&&(V={},o[U.id]=V);let q=V[Y.id];q===void 0&&(q={},V[Y.id]=q);let st=q[N];return st===void 0&&(st=g(f()),q[N]=st),st}function g(U){let Y=[],j=[],N=[];for(let V=0;V<s;V++)Y[V]=0,j[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:Y,enabledAttributes:j,attributeDivisors:N,object:U,attributes:{},index:null}}function p(U,Y,j,N){let V=c.attributes,q=Y.attributes,st=0,lt=j.getAttributes();for(let xt in lt)if(lt[xt].location>=0){let W=V[xt],at=q[xt];if(at===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(at=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(at=U.instanceColor)),W===void 0||W.attribute!==at||at&&W.data!==at.data)return!0;st++}return c.attributesNum!==st||c.index!==N}function C(U,Y,j,N){let V={},q=Y.attributes,st=0,lt=j.getAttributes();for(let xt in lt)if(lt[xt].location>=0){let W=q[xt];W===void 0&&(xt==="instanceMatrix"&&U.instanceMatrix&&(W=U.instanceMatrix),xt==="instanceColor"&&U.instanceColor&&(W=U.instanceColor));let at={};at.attribute=W,W&&W.data&&(at.data=W.data),V[xt]=at,st++}c.attributes=V,c.attributesNum=st,c.index=N}function E(){let U=c.newAttributes;for(let Y=0,j=U.length;Y<j;Y++)U[Y]=0}function P(U){R(U,0)}function R(U,Y){let j=c.newAttributes,N=c.enabledAttributes,V=c.attributeDivisors;j[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),V[U]!==Y&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,Y),V[U]=Y)}function F(){let U=c.newAttributes,Y=c.enabledAttributes;for(let j=0,N=Y.length;j<N;j++)Y[j]!==U[j]&&(n.disableVertexAttribArray(j),Y[j]=0)}function I(U,Y,j,N,V,q,st){st===!0?n.vertexAttribIPointer(U,Y,j,V,q):n.vertexAttribPointer(U,Y,j,N,V,q)}function k(U,Y,j,N){if(i.isWebGL2===!1&&(U.isInstancedMesh||N.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;E();let V=N.attributes,q=j.getAttributes(),st=Y.defaultAttributeValues;for(let lt in q){let xt=q[lt];if(xt.location>=0){let kt=V[lt];if(kt===void 0&&(lt==="instanceMatrix"&&U.instanceMatrix&&(kt=U.instanceMatrix),lt==="instanceColor"&&U.instanceColor&&(kt=U.instanceColor)),kt!==void 0){let W=kt.normalized,at=kt.itemSize,mt=e.get(kt);if(mt===void 0)continue;let Vt=mt.buffer,bt=mt.type,St=mt.bytesPerElement,pe=i.isWebGL2===!0&&(bt===n.INT||bt===n.UNSIGNED_INT||kt.gpuType===eu);if(kt.isInterleavedBufferAttribute){let It=kt.data,G=It.stride,Ke=kt.offset;if(It.isInstancedInterleavedBuffer){for(let Ut=0;Ut<xt.locationSize;Ut++)R(xt.location+Ut,It.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=It.meshPerAttribute*It.count)}else for(let Ut=0;Ut<xt.locationSize;Ut++)P(xt.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let Ut=0;Ut<xt.locationSize;Ut++)I(xt.location+Ut,at/xt.locationSize,bt,W,G*St,(Ke+at/xt.locationSize*Ut)*St,pe)}else{if(kt.isInstancedBufferAttribute){for(let It=0;It<xt.locationSize;It++)R(xt.location+It,kt.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let It=0;It<xt.locationSize;It++)P(xt.location+It);n.bindBuffer(n.ARRAY_BUFFER,Vt);for(let It=0;It<xt.locationSize;It++)I(xt.location+It,at/xt.locationSize,bt,W,at*St,at/xt.locationSize*It*St,pe)}}else if(st!==void 0){let W=st[lt];if(W!==void 0)switch(W.length){case 2:n.vertexAttrib2fv(xt.location,W);break;case 3:n.vertexAttrib3fv(xt.location,W);break;case 4:n.vertexAttrib4fv(xt.location,W);break;default:n.vertexAttrib1fv(xt.location,W)}}}}F()}function tt(){et();for(let U in o){let Y=o[U];for(let j in Y){let N=Y[j];for(let V in N)y(N[V].object),delete N[V];delete Y[j]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let Y=o[U.id];for(let j in Y){let N=Y[j];for(let V in N)y(N[V].object),delete N[V];delete Y[j]}delete o[U.id]}function D(U){for(let Y in o){let j=o[Y];if(j[U.id]===void 0)continue;let N=j[U.id];for(let V in N)y(N[V].object),delete N[V];delete j[U.id]}}function et(){it(),u=!0,c!==h&&(c=h,m(c.object))}function it(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:d,reset:et,resetDefaultState:it,dispose:tt,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:E,enableAttribute:P,disableUnusedAttributes:F}}function k0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,d){n.drawArrays(r,u,d),e.update(d,r,1)}function h(u,d,f){if(f===0)return;let m,y;if(s)m=n,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,d,f),e.update(d,r,f)}function c(u,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<f;y++)this.render(u[y],d[y]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,f);let y=0;for(let v=0;v<f;v++)y+=d[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function H0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let I=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(I.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(I){if(I==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";I="mediump"}return I==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),E=f>0,P=a||t.has("OES_texture_float"),R=E&&P,F=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:C,vertexTextures:E,floatFragmentTextures:P,floatVertexTextures:R,maxSamples:F}}function G0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new si,o=new le,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let y=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let C=r?0:i,E=C*4,P=p.clippingState||null;h.value=P,P=u(y,f,E,m);for(let R=0;R!==E;++R)P[R]=e[R];p.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,m,y){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=h.value,y!==!0||g===null){let p=m+v*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let E=0,P=m;E!==v;++E,P+=4)a.copy(d[E]).applyMatrix4(C,o),a.normal.toArray(g,P),g[P+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function V0(n){let t=new WeakMap;function e(a,o){return o===nl?a.mapping=rr:o===il&&(a.mapping=or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===nl||o===il)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new fl(h.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var qo=class extends Xo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,h=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tr=4,wh=[.125,.215,.35,.446,.526,.582],ds=20,qa=new qo,Ah=new Xt,Za=null,$a=0,Ja=0,hs=(1+Math.sqrt(5))/2,$s=1/hs,Th=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,hs,$s),new H(0,hs,-$s),new H($s,0,hs),new H(-$s,0,hs),new H(hs,$s,0),new H(-hs,$s,0)],Zo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Fh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Za,$a,Ja),t.scissorTest=!1,Ao(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Za=this._renderer.getRenderTarget(),$a=this._renderer.getActiveCubeFace(),Ja=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:In,minFilter:In,generateMipmaps:!1,type:Lr,format:oi,colorSpace:Qi,depthBuffer:!1},s=Ch(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ch(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return s}_compileMaterial(t){let e=new ze(this._lodPlanes[0],t);this._renderer.compile(e,qa)}_sceneToCubeUV(t,e,i,s){let o=new Pn(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Ah),u.toneMapping=qi,u.autoClear=!1;let m=new $n({name:"PMREM.Background",side:zn,depthWrite:!1,depthTest:!1}),y=new ze(new Dn,m),v=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,v=!0):(m.color.copy(Ah),v=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(o.up.set(0,h[p],0),o.lookAt(c[p],0,0)):C===1?(o.up.set(0,0,h[p]),o.lookAt(0,c[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,c[p]));let E=this._cubeSize;Ao(s,C*E,p>2?E:0,E,E),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Fh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ze(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;Ao(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,qa)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Th[(s-1)%Th.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new ze(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ds-1),v=r/y,g=isFinite(r)?1+Math.floor(u*v):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let p=[],C=0;for(let I=0;I<ds;++I){let k=I/v,tt=Math.exp(-k*k/2);p.push(tt),I===0?C+=tt:I<g&&(C+=2*tt)}for(let I=0;I<p.length;I++)p[I]=p[I]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:E}=this;f.dTheta.value=y,f.mipInt.value=E-i;let P=this._sizeLods[s],R=3*P*(s>E-tr?s-E+tr:0),F=4*(this._cubeSize-P);Ao(e,R,F,3*P,2*P),h.setRenderTarget(e),h.render(d,qa)}};function W0(n){let t=[],e=[],i=[],s=n,r=n-tr+1+wh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>n-tr?h=wh[a-n+tr-1]:a===0&&(h=0),i.push(h);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,y=6,v=3,g=2,p=1,C=new Float32Array(v*y*m),E=new Float32Array(g*y*m),P=new Float32Array(p*y*m);for(let F=0;F<m;F++){let I=F%3*2/3-1,k=F>2?0:-1,tt=[I,k,0,I+2/3,k,0,I+2/3,k+1,0,I,k,0,I+2/3,k+1,0,I,k+1,0];C.set(tt,v*y*F),E.set(f,g*y*F);let w=[F,F,F,F,F,F];P.set(w,p*y*F)}let R=new ai;R.setAttribute("position",new un(C,v)),R.setAttribute("uv",new un(E,g)),R.setAttribute("faceIndex",new un(P,p)),t.push(R),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ch(n,t,e){let i=new Pi(n,t,e);return i.texture.mapping=sa,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ao(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X0(n,t,e){let i=new Float32Array(ds),s=new H(0,1,0);return new _i({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Fh(){return new _i({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Wl(),fragmentShader:`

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
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Rh(){return new _i({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Wl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Yi,depthTest:!1,depthWrite:!1})}function Wl(){return`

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
	`}function Y0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,c=h===nl||h===il,u=h===rr||h===or;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new Zo(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new Zo(n));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let h=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&h++;return h===c}function r(o){let h=o.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,t,e,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);for(let y in f.morphAttributes){let v=f.morphAttributes[y];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function h(d){let f=d.attributes;for(let y in f)t.update(f[y],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let v=m[y];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let C=m.array;v=m.version;for(let E=0,P=C.length;E<P;E+=3){let R=C[E+0],F=C[E+1],I=C[E+2];f.push(R,F,F,I,I,R)}}else if(y!==void 0){let C=y.array;v=y.version;for(let E=0,P=C.length/3-1;E<P;E+=3){let R=E+0,F=E+1,I=E+2;f.push(R,F,F,I,I,R)}}else return;let g=new(hu(f)?Wo:Vo)(f,1);g.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:u}}function $0(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,h;function c(m){o=m.type,h=m.bytesPerElement}function u(m,y){n.drawElements(r,y,o,m*h),e.update(y,r,1)}function d(m,y,v){if(v===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,y,o,m*h,v),e.update(y,r,v)}function f(m,y,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(m[p]/h,y[p]);else{g.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let p=0;for(let C=0;C<v;C++)p+=y[C];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K0(n,t){return n[0]-t[0]}function j0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Q0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new ln,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function h(c,u,d){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let et=function(){w.dispose(),r.delete(u),u.removeEventListener("dispose",et)};v!==void 0&&v.texture.dispose();let g=u.morphAttributes.position!==void 0,p=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],F=0;g===!0&&(F=1),p===!0&&(F=2),C===!0&&(F=3);let I=u.attributes.position.count*F,k=1;I>t.maxTextureSize&&(k=Math.ceil(I/t.maxTextureSize),I=t.maxTextureSize);let tt=new Float32Array(I*k*4*y),w=new Ho(tt,I,k,y);w.type=Fi,w.needsUpdate=!0;let D=F*4;for(let it=0;it<y;it++){let U=E[it],Y=P[it],j=R[it],N=I*k*4*it;for(let V=0;V<U.count;V++){let q=V*D;g===!0&&(a.fromBufferAttribute(U,V),tt[N+q+0]=a.x,tt[N+q+1]=a.y,tt[N+q+2]=a.z,tt[N+q+3]=0),p===!0&&(a.fromBufferAttribute(Y,V),tt[N+q+4]=a.x,tt[N+q+5]=a.y,tt[N+q+6]=a.z,tt[N+q+7]=0),C===!0&&(a.fromBufferAttribute(j,V),tt[N+q+8]=a.x,tt[N+q+9]=a.y,tt[N+q+10]=a.z,tt[N+q+11]=j.itemSize===4?a.w:1)}}v={count:y,texture:w,size:new $t(I,k)},r.set(u,v),u.addEventListener("dispose",et)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let C=0;C<f.length;C++)g+=f[C];let p=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,y=i[u.id];if(y===void 0||y.length!==m){y=[];for(let E=0;E<m;E++)y[E]=[E,0];i[u.id]=y}for(let E=0;E<m;E++){let P=y[E];P[0]=E,P[1]=f[E]}y.sort(j0);for(let E=0;E<8;E++)E<m&&y[E][1]?(o[E][0]=y[E][0],o[E][1]=y[E][1]):(o[E][0]=Number.MAX_SAFE_INTEGER,o[E][1]=0);o.sort(K0);let v=u.morphAttributes.position,g=u.morphAttributes.normal,p=0;for(let E=0;E<8;E++){let P=o[E],R=P[0],F=P[1];R!==Number.MAX_SAFE_INTEGER&&F?(v&&u.getAttribute("morphTarget"+E)!==v[R]&&u.setAttribute("morphTarget"+E,v[R]),g&&u.getAttribute("morphNormal"+E)!==g[R]&&u.setAttribute("morphNormal"+E,g[R]),s[E]=F,p+=F):(v&&u.hasAttribute("morphTarget"+E)===!0&&u.deleteAttribute("morphTarget"+E),g&&u.hasAttribute("morphNormal"+E)===!0&&u.deleteAttribute("morphNormal"+E),s[E]=0)}let C=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",C),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:h}}function tg(n,t,e,i){let s=new WeakMap;function r(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var $o=class extends Vn{constructor(t,e,i,s,r,a,o,h,c,u){if(u=u!==void 0?u:gs,u!==gs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===gs&&(i=Xi),i===void 0&&u===ar&&(i=ms),super(null,s,r,a,o,h,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ze,this.minFilter=h!==void 0?h:Ze,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},mu=new Vn,gu=new $o(1,1);gu.compareFunction=cu;var xu=new Ho,_u=new ul,yu=new Yo,Ph=[],Dh=[],Ih=new Float32Array(16),Lh=new Float32Array(9),zh=new Float32Array(4);function dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Ph[s];if(r===void 0&&(r=new Float32Array(s),Ph[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function en(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function nn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function oa(n,t){let e=Dh[t];e===void 0&&(e=new Int32Array(t),Dh[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2fv(this.addr,t),nn(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(en(e,t))return;n.uniform3fv(this.addr,t),nn(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4fv(this.addr,t),nn(e,t)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;zh.set(i),n.uniformMatrix2fv(this.addr,!1,zh),nn(e,i)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Lh.set(i),n.uniformMatrix3fv(this.addr,!1,Lh),nn(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(en(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),nn(e,t)}else{if(en(e,i))return;Ih.set(i),n.uniformMatrix4fv(this.addr,!1,Ih),nn(e,i)}}function lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2iv(this.addr,t),nn(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3iv(this.addr,t),nn(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4iv(this.addr,t),nn(e,t)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(en(e,t))return;n.uniform2uiv(this.addr,t),nn(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(en(e,t))return;n.uniform3uiv(this.addr,t),nn(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(en(e,t))return;n.uniform4uiv(this.addr,t),nn(e,t)}}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?gu:mu;e.setTexture2D(t||r,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||_u,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||yu,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||xu,s)}function vg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Mg(n,t){n.uniform1fv(this.addr,t)}function Eg(n,t){let e=dr(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=dr(t,this.size,3);n.uniform3fv(this.addr,e)}function Sg(n,t){let e=dr(t,this.size,4);n.uniform4fv(this.addr,e)}function wg(n,t){let e=dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){let e=dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tg(n,t){let e=dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cg(n,t){n.uniform1iv(this.addr,t)}function Fg(n,t){n.uniform2iv(this.addr,t)}function Rg(n,t){n.uniform3iv(this.addr,t)}function Pg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ig(n,t){n.uniform2uiv(this.addr,t)}function Lg(n,t){n.uniform3uiv(this.addr,t)}function zg(n,t){n.uniform4uiv(this.addr,t)}function Ng(n,t,e){let i=this.cache,s=t.length,r=oa(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||mu,r[a])}function Ug(n,t,e){let i=this.cache,s=t.length,r=oa(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||_u,r[a])}function Bg(n,t,e){let i=this.cache,s=t.length,r=oa(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||yu,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=oa(e,s);en(i,r)||(n.uniform1iv(this.addr,r),nn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||xu,r[a])}function kg(n){switch(n){case 5126:return Mg;case 35664:return Eg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Ag;case 35676:return Tg;case 5124:case 35670:return Cg;case 35667:case 35671:return Fg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Ig;case 36295:return Lg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}var pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},gl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ka=/(\w+)(\])?(\[|\.)?/g;function Nh(n,t){n.seq.push(t),n.map[t.id]=t}function Hg(n,t,e){let i=n.name,s=i.length;for(Ka.lastIndex=0;;){let r=Ka.exec(i),a=Ka.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){Nh(e,c===void 0?new pl(o,n,t):new ml(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new gl(o),Nh(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Uh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gg=37297,Vg=0;function Wg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Xg(n){let t=be.getPrimaries(be.workingColorSpace),e=be.getPrimaries(n),i;switch(t===e?i="":t===No&&e===zo?i="LinearDisplayP3ToLinearSRGB":t===zo&&e===No&&(i="LinearSRGBToLinearDisplayP3"),n){case Qi:case ra:return[i,"LinearTransferOETF"];case $e:case Vl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Bh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wg(n.getShaderSource(t),a)}else return s}function Yg(n,t){let e=Xg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function qg(n,t){let e;switch(t){case cf:e="Linear";break;case hf:e="Reinhard";break;case uf:e="OptimizedCineon";break;case df:e="ACESFilmic";break;case pf:e="AgX";break;case mf:e="Neutral";break;case ff:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(er).join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function er(n){return n!==""}function Oh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function kh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function xl(n){return n.replace(jg,tx)}var Qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tx(n,t){let e=ae[t];if(e===void 0){let i=Qg.get(t);if(i!==void 0)e=ae[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return xl(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Hh(n){return n.replace(ex,nx)}function nx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Gh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ix(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===Qh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===kl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ti&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case sa:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function ox(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Hl:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case lf:t="ENVMAP_BLENDING_ADD";break}return t}function ax(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function lx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=ix(e),c=sx(e),u=rx(e),d=ox(e),f=ax(e),m=e.isWebGL2?"":Zg(e),y=$g(e),v=Jg(r),g=s.createProgram(),p,C,E=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(er).join(`
`),p.length>0&&(p+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(er).join(`
`),C.length>0&&(C+=`
`)):(p=[Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),C=[m,Gh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==qi?"#define TONE_MAPPING":"",e.toneMapping!==qi?ae.tonemapping_pars_fragment:"",e.toneMapping!==qi?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ae.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=xl(a),a=Oh(a,e),a=kh(a,e),o=xl(o),o=Oh(o,e),o=kh(o,e),a=Hh(a),o=Hh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(E=`#version 300 es
`,p=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===rh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===rh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let P=E+p+a,R=E+C+o,F=Uh(s,s.VERTEX_SHADER,P),I=Uh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,F),s.attachShader(g,I),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(et){if(n.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(F).trim(),Y=s.getShaderInfoLog(I).trim(),j=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,F,I);else{let V=Bh(s,F,"vertex"),q=Bh(s,I,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+et.name+`
Material Type: `+et.type+`

Program Info Log: `+it+`
`+V+`
`+q)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(U===""||Y==="")&&(N=!1);N&&(et.diagnostics={runnable:j,programLog:it,vertexShader:{log:U,prefix:p},fragmentShader:{log:Y,prefix:C}})}s.deleteShader(F),s.deleteShader(I),tt=new sr(s,g),w=Kg(s,g)}let tt;this.getUniforms=function(){return tt===void 0&&k(this),tt};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Gg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=F,this.fragmentShader=I,this}var cx=0,_l=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new yl(t),e.set(t,i)),i}},yl=class{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}};function hx(n,t,e,i,s,r,a){let o=new Nr,h=new _l,c=new Set,u=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,y=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,D,et,it,U){let Y=it.fog,j=U.geometry,N=w.isMeshStandardMaterial?it.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),q=V&&V.mapping===sa?V.image.height:null,st=v[w.type];w.precision!==null&&(y=s.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));let lt=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,xt=lt!==void 0?lt.length:0,kt=0;j.morphAttributes.position!==void 0&&(kt=1),j.morphAttributes.normal!==void 0&&(kt=2),j.morphAttributes.color!==void 0&&(kt=3);let W,at,mt,Vt;if(st){let ve=pi[st];W=ve.vertexShader,at=ve.fragmentShader}else W=w.vertexShader,at=w.fragmentShader,h.update(w),mt=h.getVertexShaderID(w),Vt=h.getFragmentShaderID(w);let bt=n.getRenderTarget(),St=U.isInstancedMesh===!0,pe=U.isBatchedMesh===!0,It=!!w.map,G=!!w.matcap,Ke=!!V,Ut=!!w.aoMap,Wt=!!w.lightMap,Bt=!!w.bumpMap,ce=!!w.normalMap,ee=!!w.displacementMap,oe=!!w.emissiveMap,Oe=!!w.metalnessMap,L=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,nt=w.iridescence>0,ht=w.sheen>0,ot=w.transmission>0,Yt=S&&!!w.anisotropyMap,Ot=Q&&!!w.clearcoatMap,ft=Q&&!!w.clearcoatNormalMap,yt=Q&&!!w.clearcoatRoughnessMap,Jt=nt&&!!w.iridescenceMap,dt=nt&&!!w.iridescenceThicknessMap,Ue=ht&&!!w.sheenColorMap,he=ht&&!!w.sheenRoughnessMap,zt=!!w.specularMap,At=!!w.specularColorMap,Mt=!!w.specularIntensityMap,ue=ot&&!!w.transmissionMap,qt=ot&&!!w.thicknessMap,we=!!w.gradientMap,B=!!w.alphaMap,_t=w.alphaTest>0,J=!!w.alphaHash,ut=!!w.extensions,gt=qi;w.toneMapped&&(bt===null||bt.isXRRenderTarget===!0)&&(gt=n.toneMapping);let ne={isWebGL2:d,shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:W,fragmentShader:at,defines:w.defines,customVertexShaderID:mt,customFragmentShaderID:Vt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:pe,instancing:St,instancingColor:St&&U.instanceColor!==null,instancingMorph:St&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:bt===null?n.outputColorSpace:bt.isXRRenderTarget===!0?bt.texture.colorSpace:Qi,alphaToCoverage:!!w.alphaToCoverage,map:It,matcap:G,envMap:Ke,envMapMode:Ke&&V.mapping,envMapCubeUVHeight:q,aoMap:Ut,lightMap:Wt,bumpMap:Bt,normalMap:ce,displacementMap:m&&ee,emissiveMap:oe,normalMapObjectSpace:ce&&w.normalMapType===Af,normalMapTangentSpace:ce&&w.normalMapType===lu,metalnessMap:Oe,roughnessMap:L,anisotropy:S,anisotropyMap:Yt,clearcoat:Q,clearcoatMap:Ot,clearcoatNormalMap:ft,clearcoatRoughnessMap:yt,iridescence:nt,iridescenceMap:Jt,iridescenceThicknessMap:dt,sheen:ht,sheenColorMap:Ue,sheenRoughnessMap:he,specularMap:zt,specularColorMap:At,specularIntensityMap:Mt,transmission:ot,transmissionMap:ue,thicknessMap:qt,gradientMap:we,opaque:w.transparent===!1&&w.blending===nr&&w.alphaToCoverage===!1,alphaMap:B,alphaTest:_t,alphaHash:J,combine:w.combine,mapUv:It&&g(w.map.channel),aoMapUv:Ut&&g(w.aoMap.channel),lightMapUv:Wt&&g(w.lightMap.channel),bumpMapUv:Bt&&g(w.bumpMap.channel),normalMapUv:ce&&g(w.normalMap.channel),displacementMapUv:ee&&g(w.displacementMap.channel),emissiveMapUv:oe&&g(w.emissiveMap.channel),metalnessMapUv:Oe&&g(w.metalnessMap.channel),roughnessMapUv:L&&g(w.roughnessMap.channel),anisotropyMapUv:Yt&&g(w.anisotropyMap.channel),clearcoatMapUv:Ot&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ue&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:he&&g(w.sheenRoughnessMap.channel),specularMapUv:zt&&g(w.specularMap.channel),specularColorMapUv:At&&g(w.specularColorMap.channel),specularIntensityMapUv:Mt&&g(w.specularIntensityMap.channel),transmissionMapUv:ue&&g(w.transmissionMap.channel),thicknessMapUv:qt&&g(w.thicknessMap.channel),alphaMapUv:B&&g(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(ce||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(It||B),fog:!!Y,useFog:w.fog===!0,fogExp2:!!Y&&Y.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:xt,morphTextureStride:kt,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&et.length>0,shadowMapType:n.shadowMap.type,toneMapping:gt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:It&&w.map.isVideoTexture===!0&&be.getTransfer(w.map.colorSpace)===Le,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ci,flipSided:w.side===zn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:ut&&w.extensions.derivatives===!0,extensionFragDepth:ut&&w.extensions.fragDepth===!0,extensionDrawBuffers:ut&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:ut&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ut&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ut&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return ne.vertexUv1s=c.has(1),ne.vertexUv2s=c.has(2),ne.vertexUv3s=c.has(3),c.clear(),ne}function C(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let et in w.defines)D.push(et),D.push(w.defines[et]);return w.isRawShaderMaterial===!1&&(E(D,w),P(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function E(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function P(w,D){o.disableAll(),D.isWebGL2&&o.enable(0),D.supportsVertexTextures&&o.enable(1),D.instancing&&o.enable(2),D.instancingColor&&o.enable(3),D.instancingMorph&&o.enable(4),D.matcap&&o.enable(5),D.envMap&&o.enable(6),D.normalMapObjectSpace&&o.enable(7),D.normalMapTangentSpace&&o.enable(8),D.clearcoat&&o.enable(9),D.iridescence&&o.enable(10),D.alphaTest&&o.enable(11),D.vertexColors&&o.enable(12),D.vertexAlphas&&o.enable(13),D.vertexUv1s&&o.enable(14),D.vertexUv2s&&o.enable(15),D.vertexUv3s&&o.enable(16),D.vertexTangents&&o.enable(17),D.anisotropy&&o.enable(18),D.alphaHash&&o.enable(19),D.batching&&o.enable(20),w.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.skinning&&o.enable(4),D.morphTargets&&o.enable(5),D.morphNormals&&o.enable(6),D.morphColors&&o.enable(7),D.premultipliedAlpha&&o.enable(8),D.shadowMapEnabled&&o.enable(9),D.useLegacyLights&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.alphaToCoverage&&o.enable(20),w.push(o.mask)}function R(w){let D=v[w.type],et;if(D){let it=pi[D];et=Kf.clone(it.uniforms)}else et=w.uniforms;return et}function F(w,D){let et;for(let it=0,U=u.length;it<U;it++){let Y=u[it];if(Y.cacheKey===D){et=Y,++et.usedTimes;break}}return et===void 0&&(et=new lx(n,D,w,r),u.push(et)),et}function I(w){if(--w.usedTimes===0){let D=u.indexOf(w);u[D]=u[u.length-1],u.pop(),w.destroy()}}function k(w){h.remove(w)}function tt(){h.dispose()}return{getParameters:p,getProgramCacheKey:C,getUniforms:R,acquireProgram:F,releaseProgram:I,releaseShaderCache:k,programs:u,dispose:tt}}function ux(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Vh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Wh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,m,y,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function h(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||dx),i.length>1&&i.sort(f||Vh),s.length>1&&s.sort(f||Vh)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Wh,n.set(i,[a])):s>=r.length?(a=new Wh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Xt};break;case"SpotLight":e={position:new H,direction:new H,color:new Xt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Xt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Xt,groundColor:new Xt};break;case"RectAreaLight":e={color:new Xt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gx=0;function xx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n,t){let e=new px,i=mx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new H);let r=new H,a=new Ge,o=new Ge;function h(u,d){let f=0,m=0,y=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let v=0,g=0,p=0,C=0,E=0,P=0,R=0,F=0,I=0,k=0,tt=0;u.sort(xx);let w=d===!0?Math.PI:1;for(let et=0,it=u.length;et<it;et++){let U=u[et],Y=U.color,j=U.intensity,N=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=Y.r*j*w,m+=Y.g*j*w,y+=Y.b*j*w;else if(U.isLightProbe){for(let q=0;q<9;q++)s.probe[q].addScaledVector(U.sh.coefficients[q],j);tt++}else if(U.isDirectionalLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let st=U.shadow,lt=i.get(U);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,s.directionalShadow[v]=lt,s.directionalShadowMap[v]=V,s.directionalShadowMatrix[v]=U.shadow.matrix,P++}s.directional[v]=q,v++}else if(U.isSpotLight){let q=e.get(U);q.position.setFromMatrixPosition(U.matrixWorld),q.color.copy(Y).multiplyScalar(j*w),q.distance=N,q.coneCos=Math.cos(U.angle),q.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),q.decay=U.decay,s.spot[p]=q;let st=U.shadow;if(U.map&&(s.spotLightMap[I]=U.map,I++,st.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[p]=st.matrix,U.castShadow){let lt=i.get(U);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,s.spotShadow[p]=lt,s.spotShadowMap[p]=V,F++}p++}else if(U.isRectAreaLight){let q=e.get(U);q.color.copy(Y).multiplyScalar(j),q.halfWidth.set(U.width*.5,0,0),q.halfHeight.set(0,U.height*.5,0),s.rectArea[C]=q,C++}else if(U.isPointLight){let q=e.get(U);if(q.color.copy(U.color).multiplyScalar(U.intensity*w),q.distance=U.distance,q.decay=U.decay,U.castShadow){let st=U.shadow,lt=i.get(U);lt.shadowBias=st.bias,lt.shadowNormalBias=st.normalBias,lt.shadowRadius=st.radius,lt.shadowMapSize=st.mapSize,lt.shadowCameraNear=st.camera.near,lt.shadowCameraFar=st.camera.far,s.pointShadow[g]=lt,s.pointShadowMap[g]=V,s.pointShadowMatrix[g]=U.shadow.matrix,R++}s.point[g]=q,g++}else if(U.isHemisphereLight){let q=e.get(U);q.skyColor.copy(U.color).multiplyScalar(j*w),q.groundColor.copy(U.groundColor).multiplyScalar(j*w),s.hemi[E]=q,E++}}C>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=y;let D=s.hash;(D.directionalLength!==v||D.pointLength!==g||D.spotLength!==p||D.rectAreaLength!==C||D.hemiLength!==E||D.numDirectionalShadows!==P||D.numPointShadows!==R||D.numSpotShadows!==F||D.numSpotMaps!==I||D.numLightProbes!==tt)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=C,s.point.length=g,s.hemi.length=E,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=F,s.spotShadowMap.length=F,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=F+I-k,s.spotLightMap.length=I,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=tt,D.directionalLength=v,D.pointLength=g,D.spotLength=p,D.rectAreaLength=C,D.hemiLength=E,D.numDirectionalShadows=P,D.numPointShadows=R,D.numSpotShadows=F,D.numSpotMaps=I,D.numLightProbes=tt,s.version=gx++)}function c(u,d){let f=0,m=0,y=0,v=0,g=0,p=d.matrixWorldInverse;for(let C=0,E=u.length;C<E;C++){let P=u[C];if(P.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(P.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),y++}else if(P.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(P.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),m++}else if(P.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:h,setupView:c,state:s}}function Xh(n,t){let e=new _x(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function h(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),h;return o===void 0?(h=new Xh(n,t),e.set(r,[h])):a>=o.length?(h=new Xh(n,t),o.push(h)):h=o[a],h}function s(){e=new WeakMap}return{get:i,dispose:s}}var vl=class extends ji{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ml=class extends ji{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Mx=`uniform sampler2D shadow_pass;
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
}`;function Ex(n,t,e){let i=new Ur,s=new $t,r=new $t,a=new ln,o=new vl({depthPacking:wf}),h=new Ml,c={},u=e.maxTextureSize,d={[Ji]:zn,[zn]:Ji,[Ci]:Ci},f=new _i({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:vx,fragmentShader:Mx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new ai;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ze(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Qh;let p=this.type;this.render=function(F,I,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let tt=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),et=n.state;et.setBlending(Yi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=p!==Ti&&this.type===Ti,U=p===Ti&&this.type!==Ti;for(let Y=0,j=F.length;Y<j;Y++){let N=F[Y],V=N.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let q=V.getFrameExtents();if(s.multiply(q),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/q.x),s.x=r.x*q.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/q.y),s.y=r.y*q.y,V.mapSize.y=r.y)),V.map===null||it===!0||U===!0){let lt=this.type!==Ti?{minFilter:Ze,magFilter:Ze}:{};V.map!==null&&V.map.dispose(),V.map=new Pi(s.x,s.y,lt),V.map.texture.name=N.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let st=V.getViewportCount();for(let lt=0;lt<st;lt++){let xt=V.getViewport(lt);a.set(r.x*xt.x,r.y*xt.y,r.x*xt.z,r.y*xt.w),et.viewport(a),V.updateMatrices(N,lt),i=V.getFrustum(),P(I,k,V.camera,N,this.type)}V.isPointLightShadow!==!0&&this.type===Ti&&C(V,k),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(tt,w,D)};function C(F,I){let k=t.update(v);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,m.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Pi(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(I,null,k,f,v,null),m.uniforms.shadow_pass.value=F.mapPass.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(I,null,k,m,v,null)}function E(F,I,k,tt){let w=null,D=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)w=D;else if(w=k.isPointLight===!0?h:o,n.localClippingEnabled&&I.clipShadows===!0&&Array.isArray(I.clippingPlanes)&&I.clippingPlanes.length!==0||I.displacementMap&&I.displacementScale!==0||I.alphaMap&&I.alphaTest>0||I.map&&I.alphaTest>0){let et=w.uuid,it=I.uuid,U=c[et];U===void 0&&(U={},c[et]=U);let Y=U[it];Y===void 0&&(Y=w.clone(),U[it]=Y,I.addEventListener("dispose",R)),w=Y}if(w.visible=I.visible,w.wireframe=I.wireframe,tt===Ti?w.side=I.shadowSide!==null?I.shadowSide:I.side:w.side=I.shadowSide!==null?I.shadowSide:d[I.side],w.alphaMap=I.alphaMap,w.alphaTest=I.alphaTest,w.map=I.map,w.clipShadows=I.clipShadows,w.clippingPlanes=I.clippingPlanes,w.clipIntersection=I.clipIntersection,w.displacementMap=I.displacementMap,w.displacementScale=I.displacementScale,w.displacementBias=I.displacementBias,w.wireframeLinewidth=I.wireframeLinewidth,w.linewidth=I.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=n.properties.get(w);et.light=k}return w}function P(F,I,k,tt,w){if(F.visible===!1)return;if(F.layers.test(I.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ti)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);let it=t.update(F),U=F.material;if(Array.isArray(U)){let Y=it.groups;for(let j=0,N=Y.length;j<N;j++){let V=Y[j],q=U[V.materialIndex];if(q&&q.visible){let st=E(F,q,tt,w);F.onBeforeShadow(n,F,I,k,it,st,V),n.renderBufferDirect(k,null,it,st,F,V),F.onAfterShadow(n,F,I,k,it,st,V)}}}else if(U.visible){let Y=E(F,U,tt,w);F.onBeforeShadow(n,F,I,k,it,Y,null),n.renderBufferDirect(k,null,it,Y,F,null),F.onAfterShadow(n,F,I,k,it,Y,null)}}let et=F.children;for(let it=0,U=et.length;it<U;it++)P(et[it],I,k,tt,w)}function R(F){F.target.removeEventListener("dispose",R);for(let k in c){let tt=c[k],w=F.target.uuid;w in tt&&(tt[w].dispose(),delete tt[w])}}}function bx(n,t,e){let i=e.isWebGL2;function s(){let B=!1,_t=new ln,J=null,ut=new ln(0,0,0,0);return{setMask:function(gt){J!==gt&&!B&&(n.colorMask(gt,gt,gt,gt),J=gt)},setLocked:function(gt){B=gt},setClear:function(gt,ne,ve,je,Qe){Qe===!0&&(gt*=je,ne*=je,ve*=je),_t.set(gt,ne,ve,je),ut.equals(_t)===!1&&(n.clearColor(gt,ne,ve,je),ut.copy(_t))},reset:function(){B=!1,J=null,ut.set(-1,0,0,0)}}}function r(){let B=!1,_t=null,J=null,ut=null;return{setTest:function(gt){gt?St(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(gt){_t!==gt&&!B&&(n.depthMask(gt),_t=gt)},setFunc:function(gt){if(J!==gt){switch(gt){case Qd:n.depthFunc(n.NEVER);break;case tf:n.depthFunc(n.ALWAYS);break;case ef:n.depthFunc(n.LESS);break;case Po:n.depthFunc(n.LEQUAL);break;case nf:n.depthFunc(n.EQUAL);break;case sf:n.depthFunc(n.GEQUAL);break;case rf:n.depthFunc(n.GREATER);break;case of:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=gt}},setLocked:function(gt){B=gt},setClear:function(gt){ut!==gt&&(n.clearDepth(gt),ut=gt)},reset:function(){B=!1,_t=null,J=null,ut=null}}}function a(){let B=!1,_t=null,J=null,ut=null,gt=null,ne=null,ve=null,je=null,Qe=null;return{setTest:function(ge){B||(ge?St(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(ge){_t!==ge&&!B&&(n.stencilMask(ge),_t=ge)},setFunc:function(ge,rn,Sn){(J!==ge||ut!==rn||gt!==Sn)&&(n.stencilFunc(ge,rn,Sn),J=ge,ut=rn,gt=Sn)},setOp:function(ge,rn,Sn){(ne!==ge||ve!==rn||je!==Sn)&&(n.stencilOp(ge,rn,Sn),ne=ge,ve=rn,je=Sn)},setLocked:function(ge){B=ge},setClear:function(ge){Qe!==ge&&(n.clearStencil(ge),Qe=ge)},reset:function(){B=!1,_t=null,J=null,ut=null,gt=null,ne=null,ve=null,je=null,Qe=null}}}let o=new s,h=new r,c=new a,u=new WeakMap,d=new WeakMap,f={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,E=null,P=null,R=null,F=null,I=null,k=null,tt=new Xt(0,0,0),w=0,D=!1,et=null,it=null,U=null,Y=null,j=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,q=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(st)[1]),V=q>=1):st.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),V=q>=2);let lt=null,xt={},kt=n.getParameter(n.SCISSOR_BOX),W=n.getParameter(n.VIEWPORT),at=new ln().fromArray(kt),mt=new ln().fromArray(W);function Vt(B,_t,J,ut){let gt=new Uint8Array(4),ne=n.createTexture();n.bindTexture(B,ne),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ve=0;ve<J;ve++)i&&(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)?n.texImage3D(_t,0,n.RGBA,1,1,ut,0,n.RGBA,n.UNSIGNED_BYTE,gt):n.texImage2D(_t+ve,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,gt);return ne}let bt={};bt[n.TEXTURE_2D]=Vt(n.TEXTURE_2D,n.TEXTURE_2D,1),bt[n.TEXTURE_CUBE_MAP]=Vt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(bt[n.TEXTURE_2D_ARRAY]=Vt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),bt[n.TEXTURE_3D]=Vt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),St(n.DEPTH_TEST),h.setFunc(Po),ee(!1),oe(bc),St(n.CULL_FACE),Bt(Yi);function St(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function pe(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function It(B,_t){return m[B]!==_t?(n.bindFramebuffer(B,_t),m[B]=_t,i&&(B===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=_t),B===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=_t)),!0):!1}function G(B,_t){let J=v,ut=!1;if(B){J=y.get(_t),J===void 0&&(J=[],y.set(_t,J));let gt=B.textures;if(J.length!==gt.length||J[0]!==n.COLOR_ATTACHMENT0){for(let ne=0,ve=gt.length;ne<ve;ne++)J[ne]=n.COLOR_ATTACHMENT0+ne;J.length=gt.length,ut=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,ut=!0);if(ut)if(e.isWebGL2)n.drawBuffers(J);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(J);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ke(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Ut={[us]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[Od]:n.FUNC_REVERSE_SUBTRACT};if(i)Ut[Tc]=n.MIN,Ut[Cc]=n.MAX;else{let B=t.get("EXT_blend_minmax");B!==null&&(Ut[Tc]=B.MIN_EXT,Ut[Cc]=B.MAX_EXT)}let Wt={[kd]:n.ZERO,[Hd]:n.ONE,[Gd]:n.SRC_COLOR,[tl]:n.SRC_ALPHA,[Zd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[el]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(B,_t,J,ut,gt,ne,ve,je,Qe,ge){if(B===Yi){p===!0&&(pe(n.BLEND),p=!1);return}if(p===!1&&(St(n.BLEND),p=!0),B!==Ud){if(B!==C||ge!==D){if((E!==us||F!==us)&&(n.blendEquation(n.FUNC_ADD),E=us,F=us),ge)switch(B){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFunc(n.ONE,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Sc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Ac:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}P=null,R=null,I=null,k=null,tt.set(0,0,0),w=0,C=B,D=ge}return}gt=gt||_t,ne=ne||J,ve=ve||ut,(_t!==E||gt!==F)&&(n.blendEquationSeparate(Ut[_t],Ut[gt]),E=_t,F=gt),(J!==P||ut!==R||ne!==I||ve!==k)&&(n.blendFuncSeparate(Wt[J],Wt[ut],Wt[ne],Wt[ve]),P=J,R=ut,I=ne,k=ve),(je.equals(tt)===!1||Qe!==w)&&(n.blendColor(je.r,je.g,je.b,Qe),tt.copy(je),w=Qe),C=B,D=!1}function ce(B,_t){B.side===Ci?pe(n.CULL_FACE):St(n.CULL_FACE);let J=B.side===zn;_t&&(J=!J),ee(J),B.blending===nr&&B.transparent===!1?Bt(Yi):Bt(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),o.setMask(B.colorWrite);let ut=B.stencilWrite;c.setTest(ut),ut&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),L(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(B){et!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),et=B)}function oe(B){B!==zd?(St(n.CULL_FACE),B!==it&&(B===bc?n.cullFace(n.BACK):B===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),it=B}function Oe(B){B!==U&&(V&&n.lineWidth(B),U=B)}function L(B,_t,J){B?(St(n.POLYGON_OFFSET_FILL),(Y!==_t||j!==J)&&(n.polygonOffset(_t,J),Y=_t,j=J)):pe(n.POLYGON_OFFSET_FILL)}function S(B){B?St(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Q(B){B===void 0&&(B=n.TEXTURE0+N-1),lt!==B&&(n.activeTexture(B),lt=B)}function nt(B,_t,J){J===void 0&&(lt===null?J=n.TEXTURE0+N-1:J=lt);let ut=xt[J];ut===void 0&&(ut={type:void 0,texture:void 0},xt[J]=ut),(ut.type!==B||ut.texture!==_t)&&(lt!==J&&(n.activeTexture(J),lt=J),n.bindTexture(B,_t||bt[B]),ut.type=B,ut.texture=_t)}function ht(){let B=xt[lt];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function ot(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Yt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ot(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Ue(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function he(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function At(B){at.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),at.copy(B))}function Mt(B){mt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),mt.copy(B))}function ue(B,_t){let J=d.get(_t);J===void 0&&(J=new WeakMap,d.set(_t,J));let ut=J.get(B);ut===void 0&&(ut=n.getUniformBlockIndex(_t,B.name),J.set(B,ut))}function qt(B,_t){let ut=d.get(_t).get(B);u.get(_t)!==ut&&(n.uniformBlockBinding(_t,ut,B.__bindingPointIndex),u.set(_t,ut))}function we(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},lt=null,xt={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,E=null,P=null,R=null,F=null,I=null,k=null,tt=new Xt(0,0,0),w=0,D=!1,et=null,it=null,U=null,Y=null,j=null,at.set(0,0,n.canvas.width,n.canvas.height),mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:St,disable:pe,bindFramebuffer:It,drawBuffers:G,useProgram:Ke,setBlending:Bt,setMaterial:ce,setFlipSided:ee,setCullFace:oe,setLineWidth:Oe,setPolygonOffset:L,setScissorTest:S,activeTexture:Q,bindTexture:nt,unbindTexture:ht,compressedTexImage2D:ot,compressedTexImage3D:Yt,texImage2D:he,texImage3D:zt,updateUBOMapping:ue,uniformBlockBinding:qt,texStorage2D:dt,texStorage3D:Ue,texSubImage2D:Ot,texSubImage3D:ft,compressedTexSubImage2D:yt,compressedTexSubImage3D:Jt,scissor:At,viewport:Mt,reset:we}}function Sx(n,t,e,i,s,r,a){let o=s.isWebGL2,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,d=new WeakMap,f,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(L){}function v(L,S){return y?new OffscreenCanvas(L,S):Bo("canvas")}function g(L,S,Q,nt){let ht=1,ot=Oe(L);if((ot.width>nt||ot.height>nt)&&(ht=nt/Math.max(ot.width,ot.height)),ht<1||S===!0)if(typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&L instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&L instanceof ImageBitmap||typeof VideoFrame!="undefined"&&L instanceof VideoFrame){let Yt=S?cl:Math.floor,Ot=Yt(ht*ot.width),ft=Yt(ht*ot.height);f===void 0&&(f=v(Ot,ft));let yt=Q?v(Ot,ft):f;return yt.width=Ot,yt.height=ft,yt.getContext("2d").drawImage(L,0,0,Ot,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+ot.width+"x"+ot.height+") to ("+Ot+"x"+ft+")."),yt}else return"data"in L&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+ot.width+"x"+ot.height+")."),L;return L}function p(L){let S=Oe(L);return oh(S.width)&&oh(S.height)}function C(L){return o?!1:L.wrapS!==ri||L.wrapT!==ri||L.minFilter!==Ze&&L.minFilter!==In}function E(L,S){return L.generateMipmaps&&S&&L.minFilter!==Ze&&L.minFilter!==In}function P(L){n.generateMipmap(L)}function R(L,S,Q,nt,ht=!1){if(o===!1)return S;if(L!==null){if(n[L]!==void 0)return n[L];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+L+"'")}let ot=S;if(S===n.RED&&(Q===n.FLOAT&&(ot=n.R32F),Q===n.HALF_FLOAT&&(ot=n.R16F),Q===n.UNSIGNED_BYTE&&(ot=n.R8)),S===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ot=n.R8UI),Q===n.UNSIGNED_SHORT&&(ot=n.R16UI),Q===n.UNSIGNED_INT&&(ot=n.R32UI),Q===n.BYTE&&(ot=n.R8I),Q===n.SHORT&&(ot=n.R16I),Q===n.INT&&(ot=n.R32I)),S===n.RG&&(Q===n.FLOAT&&(ot=n.RG32F),Q===n.HALF_FLOAT&&(ot=n.RG16F),Q===n.UNSIGNED_BYTE&&(ot=n.RG8)),S===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(ot=n.RG8UI),Q===n.UNSIGNED_SHORT&&(ot=n.RG16UI),Q===n.UNSIGNED_INT&&(ot=n.RG32UI),Q===n.BYTE&&(ot=n.RG8I),Q===n.SHORT&&(ot=n.RG16I),Q===n.INT&&(ot=n.RG32I)),S===n.RGBA){let Yt=ht?Lo:be.getTransfer(nt);Q===n.FLOAT&&(ot=n.RGBA32F),Q===n.HALF_FLOAT&&(ot=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(ot=Yt===Le?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(ot=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(ot=n.RGB5_A1)}return(ot===n.R16F||ot===n.R32F||ot===n.RG16F||ot===n.RG32F||ot===n.RGBA16F||ot===n.RGBA32F)&&t.get("EXT_color_buffer_float"),ot}function F(L,S,Q){return E(L,Q)===!0||L.isFramebufferTexture&&L.minFilter!==Ze&&L.minFilter!==In?Math.log2(Math.max(S.width,S.height))+1:L.mipmaps!==void 0&&L.mipmaps.length>0?L.mipmaps.length:L.isCompressedTexture&&Array.isArray(L.image)?S.mipmaps.length:1}function I(L){return L===Ze||L===Fc||L===wr?n.NEAREST:n.LINEAR}function k(L){let S=L.target;S.removeEventListener("dispose",k),w(S),S.isVideoTexture&&d.delete(S)}function tt(L){let S=L.target;S.removeEventListener("dispose",tt),et(S)}function w(L){let S=i.get(L);if(S.__webglInit===void 0)return;let Q=L.source,nt=m.get(Q);if(nt){let ht=nt[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&D(L),Object.keys(nt).length===0&&m.delete(Q)}i.remove(L)}function D(L){let S=i.get(L);n.deleteTexture(S.__webglTexture);let Q=L.source,nt=m.get(Q);delete nt[S.__cacheKey],a.memory.textures--}function et(L){let S=i.get(L);if(L.depthTexture&&L.depthTexture.dispose(),L.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ht=0;ht<S.__webglFramebuffer[nt].length;ht++)n.deleteFramebuffer(S.__webglFramebuffer[nt][ht]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=L.textures;for(let nt=0,ht=Q.length;nt<ht;nt++){let ot=i.get(Q[nt]);ot.__webglTexture&&(n.deleteTexture(ot.__webglTexture),a.memory.textures--),i.remove(Q[nt])}i.remove(L)}let it=0;function U(){it=0}function Y(){let L=it;return L>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+L+" texture units while this GPU supports only "+s.maxTextures),it+=1,L}function j(L){let S=[];return S.push(L.wrapS),S.push(L.wrapT),S.push(L.wrapR||0),S.push(L.magFilter),S.push(L.minFilter),S.push(L.anisotropy),S.push(L.internalFormat),S.push(L.format),S.push(L.type),S.push(L.generateMipmaps),S.push(L.premultiplyAlpha),S.push(L.flipY),S.push(L.unpackAlignment),S.push(L.colorSpace),S.join()}function N(L,S){let Q=i.get(L);if(L.isVideoTexture&&ee(L),L.isRenderTargetTexture===!1&&L.version>0&&Q.__version!==L.version){let nt=L.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{mt(Q,L,S);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+S)}function V(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){mt(Q,L,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+S)}function q(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){mt(Q,L,S);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+S)}function st(L,S){let Q=i.get(L);if(L.version>0&&Q.__version!==L.version){Vt(Q,L,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+S)}let lt={[sl]:n.REPEAT,[ri]:n.CLAMP_TO_EDGE,[rl]:n.MIRRORED_REPEAT},xt={[Ze]:n.NEAREST,[Fc]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[In]:n.LINEAR,[ya]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},kt={[Tf]:n.NEVER,[If]:n.ALWAYS,[Cf]:n.LESS,[cu]:n.LEQUAL,[Ff]:n.EQUAL,[Df]:n.GEQUAL,[Rf]:n.GREATER,[Pf]:n.NOTEQUAL};function W(L,S,Q){if(S.type===Fi&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===In||S.magFilter===ya||S.magFilter===wr||S.magFilter===fs||S.minFilter===In||S.minFilter===ya||S.minFilter===wr||S.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(n.texParameteri(L,n.TEXTURE_WRAP_S,lt[S.wrapS]),n.texParameteri(L,n.TEXTURE_WRAP_T,lt[S.wrapT]),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,lt[S.wrapR]),n.texParameteri(L,n.TEXTURE_MAG_FILTER,xt[S.magFilter]),n.texParameteri(L,n.TEXTURE_MIN_FILTER,xt[S.minFilter])):(n.texParameteri(L,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(L,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(L===n.TEXTURE_3D||L===n.TEXTURE_2D_ARRAY)&&n.texParameteri(L,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==ri||S.wrapT!==ri)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(L,n.TEXTURE_MAG_FILTER,I(S.magFilter)),n.texParameteri(L,n.TEXTURE_MIN_FILTER,I(S.minFilter)),S.minFilter!==Ze&&S.minFilter!==In&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(L,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(L,n.TEXTURE_COMPARE_FUNC,kt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Ze||S.minFilter!==wr&&S.minFilter!==fs||S.type===Fi&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Lr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(L,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function at(L,S){let Q=!1;L.__webglInit===void 0&&(L.__webglInit=!0,S.addEventListener("dispose",k));let nt=S.source,ht=m.get(nt);ht===void 0&&(ht={},m.set(nt,ht));let ot=j(S);if(ot!==L.__cacheKey){ht[ot]===void 0&&(ht[ot]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ht[ot].usedTimes++;let Yt=ht[L.__cacheKey];Yt!==void 0&&(ht[L.__cacheKey].usedTimes--,Yt.usedTimes===0&&D(S)),L.__cacheKey=ot,L.__webglTexture=ht[ot].texture}return Q}function mt(L,S,Q){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let ht=at(L,S),ot=S.source;e.bindTexture(nt,L.__webglTexture,n.TEXTURE0+Q);let Yt=i.get(ot);if(ot.version!==Yt.__version||ht===!0){e.activeTexture(n.TEXTURE0+Q);let Ot=be.getPrimaries(be.workingColorSpace),ft=S.colorSpace===Wi?null:be.getPrimaries(S.colorSpace),yt=S.colorSpace===Wi||Ot===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let Jt=C(S)&&p(S.image)===!1,dt=g(S.image,Jt,!1,s.maxTextureSize);dt=oe(S,dt);let Ue=p(dt)||o,he=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),At=R(S.internalFormat,he,zt,S.colorSpace,S.isVideoTexture);W(nt,S,Ue);let Mt,ue=S.mipmaps,qt=o&&S.isVideoTexture!==!0&&At!==au,we=Yt.__version===void 0||ht===!0,B=ot.dataReady,_t=F(S,dt,Ue);if(S.isDepthTexture)At=n.DEPTH_COMPONENT,o?S.type===Fi?At=n.DEPTH_COMPONENT32F:S.type===Xi?At=n.DEPTH_COMPONENT24:S.type===ms?At=n.DEPTH24_STENCIL8:At=n.DEPTH_COMPONENT16:S.type===Fi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===gs&&At===n.DEPTH_COMPONENT&&S.type!==Gl&&S.type!==Xi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Xi,zt=r.convert(S.type)),S.format===ar&&At===n.DEPTH_COMPONENT&&(At=n.DEPTH_STENCIL,S.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ms,zt=r.convert(S.type))),we&&(qt?e.texStorage2D(n.TEXTURE_2D,1,At,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,At,dt.width,dt.height,0,he,zt,null));else if(S.isDataTexture)if(ue.length>0&&Ue){qt&&we&&e.texStorage2D(n.TEXTURE_2D,_t,At,ue[0].width,ue[0].height);for(let J=0,ut=ue.length;J<ut;J++)Mt=ue[J],qt?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Mt.width,Mt.height,he,zt,Mt.data):e.texImage2D(n.TEXTURE_2D,J,At,Mt.width,Mt.height,0,he,zt,Mt.data);S.generateMipmaps=!1}else qt?(we&&e.texStorage2D(n.TEXTURE_2D,_t,At,dt.width,dt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,he,zt,dt.data)):e.texImage2D(n.TEXTURE_2D,0,At,dt.width,dt.height,0,he,zt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){qt&&we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,ue[0].width,ue[0].height,dt.depth);for(let J=0,ut=ue.length;J<ut;J++)Mt=ue[J],S.format!==oi?he!==null?qt?B&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,dt.depth,he,Mt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,At,Mt.width,Mt.height,dt.depth,0,Mt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,Mt.width,Mt.height,dt.depth,he,zt,Mt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,At,Mt.width,Mt.height,dt.depth,0,he,zt,Mt.data)}else{qt&&we&&e.texStorage2D(n.TEXTURE_2D,_t,At,ue[0].width,ue[0].height);for(let J=0,ut=ue.length;J<ut;J++)Mt=ue[J],S.format!==oi?he!==null?qt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,Mt.width,Mt.height,he,Mt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,At,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,Mt.width,Mt.height,he,zt,Mt.data):e.texImage2D(n.TEXTURE_2D,J,At,Mt.width,Mt.height,0,he,zt,Mt.data)}else if(S.isDataArrayTexture)qt?(we&&e.texStorage3D(n.TEXTURE_2D_ARRAY,_t,At,dt.width,dt.height,dt.depth),B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,he,zt,dt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,dt.width,dt.height,dt.depth,0,he,zt,dt.data);else if(S.isData3DTexture)qt?(we&&e.texStorage3D(n.TEXTURE_3D,_t,At,dt.width,dt.height,dt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,he,zt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,At,dt.width,dt.height,dt.depth,0,he,zt,dt.data);else if(S.isFramebufferTexture){if(we)if(qt)e.texStorage2D(n.TEXTURE_2D,_t,At,dt.width,dt.height);else{let J=dt.width,ut=dt.height;for(let gt=0;gt<_t;gt++)e.texImage2D(n.TEXTURE_2D,gt,At,J,ut,0,he,zt,null),J>>=1,ut>>=1}}else if(ue.length>0&&Ue){if(qt&&we){let J=Oe(ue[0]);e.texStorage2D(n.TEXTURE_2D,_t,At,J.width,J.height)}for(let J=0,ut=ue.length;J<ut;J++)Mt=ue[J],qt?B&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,he,zt,Mt):e.texImage2D(n.TEXTURE_2D,J,At,he,zt,Mt);S.generateMipmaps=!1}else if(qt){if(we){let J=Oe(dt);e.texStorage2D(n.TEXTURE_2D,_t,At,J.width,J.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,he,zt,dt)}else e.texImage2D(n.TEXTURE_2D,0,At,he,zt,dt);E(S,Ue)&&P(nt),Yt.__version=ot.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function Vt(L,S,Q){if(S.image.length!==6)return;let nt=at(L,S),ht=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,L.__webglTexture,n.TEXTURE0+Q);let ot=i.get(ht);if(ht.version!==ot.__version||nt===!0){e.activeTexture(n.TEXTURE0+Q);let Yt=be.getPrimaries(be.workingColorSpace),Ot=S.colorSpace===Wi?null:be.getPrimaries(S.colorSpace),ft=S.colorSpace===Wi||Yt===Ot?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,Jt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let J=0;J<6;J++)!yt&&!Jt?dt[J]=g(S.image[J],!1,!0,s.maxCubemapSize):dt[J]=Jt?S.image[J].image:S.image[J],dt[J]=oe(S,dt[J]);let Ue=dt[0],he=p(Ue)||o,zt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),Mt=R(S.internalFormat,zt,At,S.colorSpace),ue=o&&S.isVideoTexture!==!0,qt=ot.__version===void 0||nt===!0,we=ht.dataReady,B=F(S,Ue,he);W(n.TEXTURE_CUBE_MAP,S,he);let _t;if(yt){ue&&qt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,B,Mt,Ue.width,Ue.height);for(let J=0;J<6;J++){_t=dt[J].mipmaps;for(let ut=0;ut<_t.length;ut++){let gt=_t[ut];S.format!==oi?zt!==null?ue?we&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,gt.width,gt.height,zt,gt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Mt,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ue?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,0,0,gt.width,gt.height,zt,At,gt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut,Mt,gt.width,gt.height,0,zt,At,gt.data)}}}else{if(_t=S.mipmaps,ue&&qt){_t.length>0&&B++;let J=Oe(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,B,Mt,J.width,J.height)}for(let J=0;J<6;J++)if(Jt){ue?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,dt[J].width,dt[J].height,zt,At,dt[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Mt,dt[J].width,dt[J].height,0,zt,At,dt[J].data);for(let ut=0;ut<_t.length;ut++){let ne=_t[ut].image[J].image;ue?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,ne.width,ne.height,zt,At,ne.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Mt,ne.width,ne.height,0,zt,At,ne.data)}}else{ue?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,At,dt[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,Mt,zt,At,dt[J]);for(let ut=0;ut<_t.length;ut++){let gt=_t[ut];ue?we&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,0,0,zt,At,gt.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,ut+1,Mt,zt,At,gt.image[J])}}}E(S,he)&&P(n.TEXTURE_CUBE_MAP),ot.__version=ht.version,S.onUpdate&&S.onUpdate(S)}L.__version=S.version}function bt(L,S,Q,nt,ht,ot){let Yt=r.convert(Q.format,Q.colorSpace),Ot=r.convert(Q.type),ft=R(Q.internalFormat,Yt,Ot,Q.colorSpace);if(!i.get(S).__hasExternalTextures){let Jt=Math.max(1,S.width>>ot),dt=Math.max(1,S.height>>ot);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,ot,ft,Jt,dt,S.depth,0,Yt,Ot,null):e.texImage2D(ht,ot,ft,Jt,dt,0,Yt,Ot,null)}e.bindFramebuffer(n.FRAMEBUFFER,L),ce(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ht,i.get(Q).__webglTexture,0,Bt(S)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ht,i.get(Q).__webglTexture,ot),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(L,S,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,L),S.depthBuffer&&!S.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Q||ce(S)){let ht=S.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Fi?nt=n.DEPTH_COMPONENT32F:ht.type===Xi&&(nt=n.DEPTH_COMPONENT24));let ot=Bt(S);ce(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ot,nt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,ot,nt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,L)}else if(S.depthBuffer&&S.stencilBuffer){let nt=Bt(S);Q&&ce(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):ce(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,L)}else{let nt=S.textures;for(let ht=0;ht<nt.length;ht++){let ot=nt[ht],Yt=r.convert(ot.format,ot.colorSpace),Ot=r.convert(ot.type),ft=R(ot.internalFormat,Yt,Ot,ot.colorSpace),yt=Bt(S);Q&&ce(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,ft,S.width,S.height):ce(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(L,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,L),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let nt=i.get(S.depthTexture).__webglTexture,ht=Bt(S);if(S.depthTexture.format===gs)ce(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===ar)ce(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function It(L){let S=i.get(L),Q=L.isWebGLCubeRenderTarget===!0;if(L.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");pe(S.__webglFramebuffer,L)}else if(Q){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]=n.createRenderbuffer(),St(S.__webglDepthbuffer[nt],L,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),St(S.__webglDepthbuffer,L,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(L,S,Q){let nt=i.get(L);S!==void 0&&bt(nt.__webglFramebuffer,L,L.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&It(L)}function Ke(L){let S=L.texture,Q=i.get(L),nt=i.get(S);L.addEventListener("dispose",tt);let ht=L.textures,ot=L.isWebGLCubeRenderTarget===!0,Yt=ht.length>1,Ot=p(L)||o;if(Yt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++),ot){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let yt=0;yt<S.mipmaps.length;yt++)Q.__webglFramebuffer[ft][yt]=n.createFramebuffer()}else Q.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Yt)if(s.drawBuffers)for(let ft=0,yt=ht.length;ft<yt;ft++){let Jt=i.get(ht[ft]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&L.samples>0&&ce(L)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<ht.length;ft++){let yt=ht[ft];Q.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Jt=r.convert(yt.format,yt.colorSpace),dt=r.convert(yt.type),Ue=R(yt.internalFormat,Jt,dt,yt.colorSpace,L.isXRRenderTarget===!0),he=Bt(L);n.renderbufferStorageMultisample(n.RENDERBUFFER,he,Ue,L.width,L.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),L.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),St(Q.__webglDepthRenderbuffer,L,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(ot){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),W(n.TEXTURE_CUBE_MAP,S,Ot);for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)bt(Q.__webglFramebuffer[ft][yt],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,yt);else bt(Q.__webglFramebuffer[ft],L,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);E(S,Ot)&&P(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Yt){for(let ft=0,yt=ht.length;ft<yt;ft++){let Jt=ht[ft],dt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),W(n.TEXTURE_2D,Jt,Ot),bt(Q.__webglFramebuffer,L,Jt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),E(Jt,Ot)&&P(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((L.isWebGL3DRenderTarget||L.isWebGLArrayRenderTarget)&&(o?ft=L.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,nt.__webglTexture),W(ft,S,Ot),o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)bt(Q.__webglFramebuffer[yt],L,S,n.COLOR_ATTACHMENT0,ft,yt);else bt(Q.__webglFramebuffer,L,S,n.COLOR_ATTACHMENT0,ft,0);E(S,Ot)&&P(ft),e.unbindTexture()}L.depthBuffer&&It(L)}function Ut(L){let S=p(L)||o,Q=L.textures;for(let nt=0,ht=Q.length;nt<ht;nt++){let ot=Q[nt];if(E(ot,S)){let Yt=L.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Ot=i.get(ot).__webglTexture;e.bindTexture(Yt,Ot),P(Yt),e.unbindTexture()}}}function Wt(L){if(o&&L.samples>0&&ce(L)===!1){let S=L.textures,Q=L.width,nt=L.height,ht=n.COLOR_BUFFER_BIT,ot=[],Yt=L.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Ot=i.get(L),ft=S.length>1;if(ft)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){ot.push(n.COLOR_ATTACHMENT0+yt),L.depthBuffer&&ot.push(Yt);let Jt=Ot.__ignoreDepthValues!==void 0?Ot.__ignoreDepthValues:!1;if(Jt===!1&&(L.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),L.stencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[yt]),Jt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Yt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Yt])),ft){let dt=i.get(S[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,Q,nt,0,0,Q,nt,ht,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,ot)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,Ot.__webglColorRenderbuffer[yt]);let Jt=i.get(S[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Ot.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Ot.__webglMultisampledFramebuffer)}}function Bt(L){return Math.min(s.maxSamples,L.samples)}function ce(L){let S=i.get(L);return o&&L.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function ee(L){let S=a.render.frame;d.get(L)!==S&&(d.set(L,S),L.update())}function oe(L,S){let Q=L.colorSpace,nt=L.format,ht=L.type;return L.isCompressedTexture===!0||L.isVideoTexture===!0||L.format===al||Q!==Qi&&Q!==Wi&&(be.getTransfer(Q)===Le?o===!1?t.has("EXT_sRGB")===!0&&nt===oi?(L.format=al,L.minFilter=In,L.generateMipmaps=!1):S=Oo.sRGBToLinear(S):(nt!==oi||ht!==Zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Oe(L){return typeof HTMLImageElement!="undefined"&&L instanceof HTMLImageElement?(u.width=L.naturalWidth||L.width,u.height=L.naturalHeight||L.height):typeof VideoFrame!="undefined"&&L instanceof VideoFrame?(u.width=L.displayWidth,u.height=L.displayHeight):(u.width=L.width,u.height=L.height),u}this.allocateTextureUnit=Y,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=q,this.setTextureCube=st,this.rebindTextures=G,this.setupRenderTarget=Ke,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=Wt,this.setupDepthRenderbuffer=It,this.setupFrameBufferTexture=bt,this.useMultisampledRTT=ce}function wx(n,t,e){let i=e.isWebGL2;function s(r,a=Wi){let o,h=be.getTransfer(a);if(r===Zi)return n.UNSIGNED_BYTE;if(r===nu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===iu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===gf)return n.BYTE;if(r===xf)return n.SHORT;if(r===Gl)return n.UNSIGNED_SHORT;if(r===eu)return n.INT;if(r===Xi)return n.UNSIGNED_INT;if(r===Fi)return n.FLOAT;if(r===Lr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===_f)return n.ALPHA;if(r===oi)return n.RGBA;if(r===yf)return n.LUMINANCE;if(r===vf)return n.LUMINANCE_ALPHA;if(r===gs)return n.DEPTH_COMPONENT;if(r===ar)return n.DEPTH_STENCIL;if(r===al)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Mf)return n.RED;if(r===su)return n.RED_INTEGER;if(r===Ef)return n.RG;if(r===ru)return n.RG_INTEGER;if(r===ou)return n.RGBA_INTEGER;if(r===va||r===Ma||r===Ea||r===ba)if(h===Le)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===va)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===va)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ma)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ba)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Rc||r===Pc||r===Dc||r===Ic)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Rc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Pc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Dc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Ic)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===au)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Lc||r===zc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Lc)return h===Le?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===zc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Nc||r===Uc||r===Bc||r===Oc||r===kc||r===Hc||r===Gc||r===Vc||r===Wc||r===Xc||r===Yc||r===qc||r===Zc||r===$c)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Nc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Uc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Bc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Oc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===kc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Hc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Gc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Vc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Wc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Xc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Yc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===qc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Zc)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===$c)return h===Le?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Sa||r===Jc||r===Kc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Sa)return h===Le?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Jc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Kc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===bf||r===jc||r===Qc||r===th)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Sa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===jc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Qc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===th)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ms?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var El=class extends Pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ae=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ae,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ae,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ae,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&f>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ae;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Cx=`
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

}`,bl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Vn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new _i({extensions:{fragDepth:!0},vertexShader:Tx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new ze(new cr(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Sl=class extends Ki{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,u=null,d=null,f=null,m=null,y=null,v=new bl,g=e.getContextAttributes(),p=null,C=null,E=[],P=[],R=new $t,F=null,I=new Pn;I.layers.enable(1),I.viewport=new ln;let k=new Pn;k.layers.enable(2),k.viewport=new ln;let tt=[I,k],w=new El;w.layers.enable(1),w.layers.enable(2);let D=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let at=E[W];return at===void 0&&(at=new Ir,E[W]=at),at.getTargetRaySpace()},this.getControllerGrip=function(W){let at=E[W];return at===void 0&&(at=new Ir,E[W]=at),at.getGripSpace()},this.getHand=function(W){let at=E[W];return at===void 0&&(at=new Ir,E[W]=at),at.getHandSpace()};function it(W){let at=P.indexOf(W.inputSource);if(at===-1)return;let mt=E[at];mt!==void 0&&(mt.update(W.inputSource,W.frame,c||a),mt.dispatchEvent({type:W.type,data:W.inputSource}))}function U(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",Y);for(let W=0;W<E.length;W++){let at=P[W];at!==null&&(P[W]=null,E[W].disconnect(at))}D=null,et=null,v.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,C=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",U),s.addEventListener("inputsourceschange",Y),g.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let at={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Pi(m.framebufferWidth,m.framebufferHeight,{format:oi,type:Zi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let at=null,mt=null,Vt=null;g.depth&&(Vt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=g.stencil?ar:gs,mt=g.stencil?ms:Xi);let bt={colorFormat:e.RGBA8,depthFormat:Vt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(bt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Pi(f.textureWidth,f.textureHeight,{format:oi,type:Zi,depthTexture:new $o(f.textureWidth,f.textureHeight,mt,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let St=t.properties.get(C);St.__ignoreDepthValues=f.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function Y(W){for(let at=0;at<W.removed.length;at++){let mt=W.removed[at],Vt=P.indexOf(mt);Vt>=0&&(P[Vt]=null,E[Vt].disconnect(mt))}for(let at=0;at<W.added.length;at++){let mt=W.added[at],Vt=P.indexOf(mt);if(Vt===-1){for(let St=0;St<E.length;St++)if(St>=P.length){P.push(mt),Vt=St;break}else if(P[St]===null){P[St]=mt,Vt=St;break}if(Vt===-1)break}let bt=E[Vt];bt&&bt.connect(mt)}}let j=new H,N=new H;function V(W,at,mt){j.setFromMatrixPosition(at.matrixWorld),N.setFromMatrixPosition(mt.matrixWorld);let Vt=j.distanceTo(N),bt=at.projectionMatrix.elements,St=mt.projectionMatrix.elements,pe=bt[14]/(bt[10]-1),It=bt[14]/(bt[10]+1),G=(bt[9]+1)/bt[5],Ke=(bt[9]-1)/bt[5],Ut=(bt[8]-1)/bt[0],Wt=(St[8]+1)/St[0],Bt=pe*Ut,ce=pe*Wt,ee=Vt/(-Ut+Wt),oe=ee*-Ut;at.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(oe),W.translateZ(ee),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert();let Oe=pe+ee,L=It+ee,S=Bt-oe,Q=ce+(Vt-oe),nt=G*It/L*Oe,ht=Ke*It/L*Oe;W.projectionMatrix.makePerspective(S,Q,nt,ht,Oe,L),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}function q(W,at){at===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(at.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;v.texture!==null&&(W.near=v.depthNear,W.far=v.depthFar),w.near=k.near=I.near=W.near,w.far=k.far=I.far=W.far,(D!==w.near||et!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,et=w.far,I.near=D,I.far=et,k.near=D,k.far=et,I.updateProjectionMatrix(),k.updateProjectionMatrix(),W.updateProjectionMatrix());let at=W.parent,mt=w.cameras;q(w,at);for(let Vt=0;Vt<mt.length;Vt++)q(mt[Vt],at);mt.length===2?V(w,I,k):w.projectionMatrix.copy(I.projectionMatrix),st(W,w,at)};function st(W,at,mt){mt===null?W.matrix.copy(at.matrixWorld):(W.matrix.copy(mt.matrixWorld),W.matrix.invert(),W.matrix.multiply(at.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(at.projectionMatrix),W.projectionMatrixInverse.copy(at.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=ll*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(W){h=W,f!==null&&(f.fixedFoveation=W),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null};let lt=null;function xt(W,at){if(u=at.getViewerPose(c||a),y=at,u!==null){let mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Vt=!1;mt.length!==w.cameras.length&&(w.cameras.length=0,Vt=!0);for(let St=0;St<mt.length;St++){let pe=mt[St],It=null;if(m!==null)It=m.getViewport(pe);else{let Ke=d.getViewSubImage(f,pe);It=Ke.viewport,St===0&&(t.setRenderTargetTextures(C,Ke.colorTexture,f.ignoreDepthValues?void 0:Ke.depthStencilTexture),t.setRenderTarget(C))}let G=tt[St];G===void 0&&(G=new Pn,G.layers.enable(St),G.viewport=new ln,tt[St]=G),G.matrix.fromArray(pe.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(pe.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(It.x,It.y,It.width,It.height),St===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Vt===!0&&w.cameras.push(G)}let bt=s.enabledFeatures;if(bt&&bt.includes("depth-sensing")){let St=d.getDepthInformation(mt[0]);St&&St.isValid&&St.texture&&v.init(t,St,s.renderState)}}for(let mt=0;mt<E.length;mt++){let Vt=P[mt],bt=E[mt];Vt!==null&&bt!==void 0&&bt.update(Vt,at,c||a)}v.render(t,w),lt&&lt(W,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),y=null}let kt=new pu;kt.setAnimationLoop(xt),this.setAnimationLoop=function(W){lt=W},this.dispose=function(){}}},cs=new xi,Fx=new Ge;function Rx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,fu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,E,P){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,P)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?h(g,p,C,E):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===zn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===zn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),E=C.envMap,P=C.envMapRotation;if(E&&(g.envMap.value=E,cs.copy(P),cs.x*=-1,cs.y*=-1,cs.z*=-1,E.isCubeTexture&&E.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(cs)),g.flipEnvMap.value=E.isCubeTexture&&E.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*R,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,C,E){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=E*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===zn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(C,E){let P=E.program;i.uniformBlockBinding(C,P)}function c(C,E){let P=s[C.id];P===void 0&&(y(C),P=u(C),s[C.id]=P,C.addEventListener("dispose",g));let R=E.program;i.updateUBOMapping(C,R);let F=t.render.frame;r[C.id]!==F&&(f(C),r[C.id]=F)}function u(C){let E=d();C.__bindingPointIndex=E;let P=n.createBuffer(),R=C.__size,F=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,R,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,E,P),P}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let E=s[C.id],P=C.uniforms,R=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,E);for(let F=0,I=P.length;F<I;F++){let k=Array.isArray(P[F])?P[F]:[P[F]];for(let tt=0,w=k.length;tt<w;tt++){let D=k[tt];if(m(D,F,tt,R)===!0){let et=D.__offset,it=Array.isArray(D.value)?D.value:[D.value],U=0;for(let Y=0;Y<it.length;Y++){let j=it[Y],N=v(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,et+U,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,et,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(C,E,P,R){let F=C.value,I=E+"_"+P;if(R[I]===void 0)return typeof F=="number"||typeof F=="boolean"?R[I]=F:R[I]=F.clone(),!0;{let k=R[I];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return R[I]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function y(C){let E=C.uniforms,P=0,R=16;for(let I=0,k=E.length;I<k;I++){let tt=Array.isArray(E[I])?E[I]:[E[I]];for(let w=0,D=tt.length;w<D;w++){let et=tt[w],it=Array.isArray(et.value)?et.value:[et.value];for(let U=0,Y=it.length;U<Y;U++){let j=it[U],N=v(j),V=P%R;V!==0&&R-V<N.boundary&&(P+=R-V),et.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=P,P+=N.storage}}}let F=P%R;return F>0&&(P+=R-F),C.__size=P,C.__cache={},this}function v(C){let E={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(E.boundary=4,E.storage=4):C.isVector2?(E.boundary=8,E.storage=8):C.isVector3||C.isColor?(E.boundary=16,E.storage=12):C.isVector4?(E.boundary=16,E.storage=16):C.isMatrix3?(E.boundary=48,E.storage=48):C.isMatrix4?(E.boundary=64,E.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),E}function g(C){let E=C.target;E.removeEventListener("dispose",g);let P=a.indexOf(E.__bindingPointIndex);a.splice(P,1),n.deleteBuffer(s[E.id]),delete s[E.id],delete r[E.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}var hr=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,g=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this._useLegacyLights=!1,this.toneMapping=qi,this.toneMappingExposure=1;let E=this,P=!1,R=0,F=0,I=null,k=-1,tt=null,w=new ln,D=new ln,et=null,it=new Xt(0),U=0,Y=e.width,j=e.height,N=1,V=null,q=null,st=new ln(0,0,Y,j),lt=new ln(0,0,Y,j),xt=!1,kt=new Ur,W=!1,at=!1,mt=null,Vt=new Ge,bt=new $t,St=new H,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function It(){return I===null?N:1}let G=i;function Ke(A,O){for(let Z=0;Z<A.length;Z++){let K=A[Z],$=e.getContext(K,O);if($!==null)return $}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ol}`),e.addEventListener("webglcontextlost",we,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",_t,!1),G===null){let O=["webgl2","webgl","experimental-webgl"];if(E.isWebGL1Renderer===!0&&O.shift(),G=Ke(O,A),G===null)throw Ke(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ut,Wt,Bt,ce,ee,oe,Oe,L,S,Q,nt,ht,ot,Yt,Ot,ft,yt,Jt,dt,Ue,he,zt,At,Mt;function ue(){Ut=new q0(G),Wt=new H0(G,Ut,t),Ut.init(Wt),zt=new wx(G,Ut,Wt),Bt=new bx(G,Ut,Wt),ce=new J0(G),ee=new ux,oe=new Sx(G,Ut,Bt,ee,Wt,zt,ce),Oe=new V0(E),L=new Y0(E),S=new np(G,Wt),At=new O0(G,Ut,S,Wt),Q=new Z0(G,S,ce,At),nt=new tg(G,Q,S,ce),dt=new Q0(G,Wt,oe),ft=new G0(ee),ht=new hx(E,Oe,L,Ut,Wt,At,ft),ot=new Rx(E,ee),Yt=new fx,Ot=new yx(Ut,Wt),Jt=new B0(E,Oe,L,Bt,nt,f,h),yt=new Ex(E,nt,Wt),Mt=new Px(G,ce,Wt,Bt),Ue=new k0(G,Ut,ce,Wt),he=new $0(G,Ut,ce,Wt),ce.programs=ht.programs,E.capabilities=Wt,E.extensions=Ut,E.properties=ee,E.renderLists=Yt,E.shadowMap=yt,E.state=Bt,E.info=ce}ue();let qt=new Sl(E,G);this.xr=qt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(Y,j,!1))},this.getSize=function(A){return A.set(Y,j)},this.setSize=function(A,O,Z=!0){if(qt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}Y=A,j=O,e.width=Math.floor(A*N),e.height=Math.floor(O*N),Z===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(Y*N,j*N).floor()},this.setDrawingBufferSize=function(A,O,Z){Y=A,j=O,N=Z,e.width=Math.floor(A*Z),e.height=Math.floor(O*Z),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(st)},this.setViewport=function(A,O,Z,K){A.isVector4?st.set(A.x,A.y,A.z,A.w):st.set(A,O,Z,K),Bt.viewport(w.copy(st).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(lt)},this.setScissor=function(A,O,Z,K){A.isVector4?lt.set(A.x,A.y,A.z,A.w):lt.set(A,O,Z,K),Bt.scissor(D.copy(lt).multiplyScalar(N).round())},this.getScissorTest=function(){return xt},this.setScissorTest=function(A){Bt.setScissorTest(xt=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){q=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(A=!0,O=!0,Z=!0){let K=0;if(A){let $=!1;if(I!==null){let vt=I.texture.format;$=vt===ou||vt===ru||vt===su}if($){let vt=I.texture.type,Tt=vt===Zi||vt===Xi||vt===Gl||vt===ms||vt===nu||vt===iu,Lt=Jt.getClearColor(),Ht=Jt.getClearAlpha(),re=Lt.r,Zt=Lt.g,Kt=Lt.b;Tt?(m[0]=re,m[1]=Zt,m[2]=Kt,m[3]=Ht,G.clearBufferuiv(G.COLOR,0,m)):(y[0]=re,y[1]=Zt,y[2]=Kt,y[3]=Ht,G.clearBufferiv(G.COLOR,0,y))}else K|=G.COLOR_BUFFER_BIT}O&&(K|=G.DEPTH_BUFFER_BIT),Z&&(K|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(K)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",we,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",_t,!1),Yt.dispose(),Ot.dispose(),ee.dispose(),Oe.dispose(),L.dispose(),nt.dispose(),At.dispose(),Mt.dispose(),ht.dispose(),qt.dispose(),qt.removeEventListener("sessionstart",Qe),qt.removeEventListener("sessionend",ge),mt&&(mt.dispose(),mt=null),rn.stop()};function we(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=ce.autoReset,O=yt.enabled,Z=yt.autoUpdate,K=yt.needsUpdate,$=yt.type;ue(),ce.autoReset=A,yt.enabled=O,yt.autoUpdate=Z,yt.needsUpdate=K,yt.type=$}function _t(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function J(A){let O=A.target;O.removeEventListener("dispose",J),ut(O)}function ut(A){gt(A),ee.remove(A)}function gt(A){let O=ee.get(A).programs;O!==void 0&&(O.forEach(function(Z){ht.releaseProgram(Z)}),A.isShaderMaterial&&ht.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Z,K,$,vt){O===null&&(O=pe);let Tt=$.isMesh&&$.matrixWorld.determinant()<0,Lt=Jr(A,O,Z,K,$);Bt.setMaterial(K,Tt);let Ht=Z.index,re=1;if(K.wireframe===!0){if(Ht=Q.getWireframeAttribute(Z),Ht===void 0)return;re=2}let Zt=Z.drawRange,Kt=Z.attributes.position,ke=Zt.start*re,dn=(Zt.start+Zt.count)*re;vt!==null&&(ke=Math.max(ke,vt.start*re),dn=Math.min(dn,(vt.start+vt.count)*re)),Ht!==null?(ke=Math.max(ke,0),dn=Math.min(dn,Ht.count)):Kt!=null&&(ke=Math.max(ke,0),dn=Math.min(dn,Kt.count));let Xe=dn-ke;if(Xe<0||Xe===1/0)return;At.setup($,K,Lt,Z,Ht);let wn,Ct=Ue;if(Ht!==null&&(wn=S.get(Ht),Ct=he,Ct.setIndex(wn)),$.isMesh)K.wireframe===!0?(Bt.setLineWidth(K.wireframeLinewidth*It()),Ct.setMode(G.LINES)):Ct.setMode(G.TRIANGLES);else if($.isLine){let ie=K.linewidth;ie===void 0&&(ie=1),Bt.setLineWidth(ie*It()),$.isLineSegments?Ct.setMode(G.LINES):$.isLineLoop?Ct.setMode(G.LINE_LOOP):Ct.setMode(G.LINE_STRIP)}else $.isPoints?Ct.setMode(G.POINTS):$.isSprite&&Ct.setMode(G.TRIANGLES);if($.isBatchedMesh)Ct.renderMultiDraw($._multiDrawStarts,$._multiDrawCounts,$._multiDrawCount);else if($.isInstancedMesh)Ct.renderInstances(ke,Xe,$.count);else if(Z.isInstancedBufferGeometry){let ie=Z._maxInstanceCount!==void 0?Z._maxInstanceCount:1/0,fi=Math.min(Z.instanceCount,ie);Ct.renderInstances(ke,Xe,fi)}else Ct.render(ke,Xe)};function ne(A,O,Z){A.transparent===!0&&A.side===Ci&&A.forceSinglePass===!1?(A.side=zn,A.needsUpdate=!0,Fs(A,O,Z),A.side=Ji,A.needsUpdate=!0,Fs(A,O,Z),A.side=Ci):Fs(A,O,Z)}this.compile=function(A,O,Z=null){Z===null&&(Z=A),g=Ot.get(Z),g.init(),C.push(g),Z.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),A!==Z&&A.traverseVisible(function($){$.isLight&&$.layers.test(O.layers)&&(g.pushLight($),$.castShadow&&g.pushShadow($))}),g.setupLights(E._useLegacyLights);let K=new Set;return A.traverse(function($){let vt=$.material;if(vt)if(Array.isArray(vt))for(let Tt=0;Tt<vt.length;Tt++){let Lt=vt[Tt];ne(Lt,Z,$),K.add(Lt)}else ne(vt,Z,$),K.add(vt)}),C.pop(),g=null,K},this.compileAsync=function(A,O,Z=null){let K=this.compile(A,O,Z);return new Promise($=>{function vt(){if(K.forEach(function(Tt){ee.get(Tt).currentProgram.isReady()&&K.delete(Tt)}),K.size===0){$(A);return}setTimeout(vt,10)}Ut.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ve=null;function je(A){ve&&ve(A)}function Qe(){rn.stop()}function ge(){rn.start()}let rn=new pu;rn.setAnimationLoop(je),typeof self!="undefined"&&rn.setContext(self),this.setAnimationLoop=function(A){ve=A,qt.setAnimationLoop(A),A===null?rn.stop():rn.start()},qt.addEventListener("sessionstart",Qe),qt.addEventListener("sessionend",ge),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),qt.enabled===!0&&qt.isPresenting===!0&&(qt.cameraAutoUpdate===!0&&qt.updateCamera(O),O=qt.getCamera()),A.isScene===!0&&A.onBeforeRender(E,A,O,I),g=Ot.get(A,C.length),g.init(),C.push(g),Vt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),kt.setFromProjectionMatrix(Vt),at=this.localClippingEnabled,W=ft.init(this.clippingPlanes,at),v=Yt.get(A,p.length),v.init(),p.push(v),Sn(A,O,0,E.sortObjects),v.finish(),E.sortObjects===!0&&v.sort(V,q),this.info.render.frame++,W===!0&&ft.beginShadows();let Z=g.state.shadowsArray;if(yt.render(Z,A,O),W===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(qt.enabled===!1||qt.isPresenting===!1||qt.hasDepthSensing()===!1)&&Jt.render(v,A),g.setupLights(E._useLegacyLights),O.isArrayCamera){let K=O.cameras;for(let $=0,vt=K.length;$<vt;$++){let Tt=K[$];Mr(v,A,Tt,Tt.viewport)}}else Mr(v,A,O);I!==null&&(oe.updateMultisampleRenderTarget(I),oe.updateRenderTargetMipmap(I)),A.isScene===!0&&A.onAfterRender(E,A,O),At.resetDefaultState(),k=-1,tt=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Sn(A,O,Z,K){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Z=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||kt.intersectsSprite(A)){K&&St.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Vt);let Tt=nt.update(A),Lt=A.material;Lt.visible&&v.push(A,Tt,Lt,Z,St.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||kt.intersectsObject(A))){let Tt=nt.update(A),Lt=A.material;if(K&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),St.copy(A.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),St.copy(Tt.boundingSphere.center)),St.applyMatrix4(A.matrixWorld).applyMatrix4(Vt)),Array.isArray(Lt)){let Ht=Tt.groups;for(let re=0,Zt=Ht.length;re<Zt;re++){let Kt=Ht[re],ke=Lt[Kt.materialIndex];ke&&ke.visible&&v.push(A,Tt,ke,Z,St.z,Kt)}}else Lt.visible&&v.push(A,Tt,Lt,Z,St.z,null)}}let vt=A.children;for(let Tt=0,Lt=vt.length;Tt<Lt;Tt++)Sn(vt[Tt],O,Z,K)}function Mr(A,O,Z,K){let $=A.opaque,vt=A.transmissive,Tt=A.transparent;g.setupLightsView(Z),W===!0&&ft.setGlobalState(E.clippingPlanes,Z),vt.length>0&&qr($,vt,O,Z),K&&Bt.viewport(w.copy(K)),$.length>0&&Cs($,O,Z),vt.length>0&&Cs(vt,O,Z),Tt.length>0&&Cs(Tt,O,Z),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function qr(A,O,Z,K){if((Z.isScene===!0?Z.overrideMaterial:null)!==null)return;let vt=Wt.isWebGL2;mt===null&&(mt=new Pi(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")?Lr:Zi,minFilter:fs,samples:vt?4:0})),E.getDrawingBufferSize(bt),vt?mt.setSize(bt.x,bt.y):mt.setSize(cl(bt.x),cl(bt.y));let Tt=E.getRenderTarget();E.setRenderTarget(mt),E.getClearColor(it),U=E.getClearAlpha(),U<1&&E.setClearColor(16777215,.5),E.clear();let Lt=E.toneMapping;E.toneMapping=qi,Cs(A,Z,K),oe.updateMultisampleRenderTarget(mt),oe.updateRenderTargetMipmap(mt);let Ht=!1;for(let re=0,Zt=O.length;re<Zt;re++){let Kt=O[re],ke=Kt.object,dn=Kt.geometry,Xe=Kt.material,wn=Kt.group;if(Xe.side===Ci&&ke.layers.test(K.layers)){let Ct=Xe.side;Xe.side=zn,Xe.needsUpdate=!0,Zr(ke,Z,K,dn,Xe,wn),Xe.side=Ct,Xe.needsUpdate=!0,Ht=!0}}Ht===!0&&(oe.updateMultisampleRenderTarget(mt),oe.updateRenderTargetMipmap(mt)),E.setRenderTarget(Tt),E.setClearColor(it,U),E.toneMapping=Lt}function Cs(A,O,Z){let K=O.isScene===!0?O.overrideMaterial:null;for(let $=0,vt=A.length;$<vt;$++){let Tt=A[$],Lt=Tt.object,Ht=Tt.geometry,re=K===null?Tt.material:K,Zt=Tt.group;Lt.layers.test(Z.layers)&&Zr(Lt,O,Z,Ht,re,Zt)}}function Zr(A,O,Z,K,$,vt){A.onBeforeRender(E,O,Z,K,$,vt),A.modelViewMatrix.multiplyMatrices(Z.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),$.onBeforeRender(E,O,Z,K,A,vt),$.transparent===!0&&$.side===Ci&&$.forceSinglePass===!1?($.side=zn,$.needsUpdate=!0,E.renderBufferDirect(Z,O,K,$,A,vt),$.side=Ji,$.needsUpdate=!0,E.renderBufferDirect(Z,O,K,$,A,vt),$.side=Ci):E.renderBufferDirect(Z,O,K,$,A,vt),A.onAfterRender(E,O,Z,K,$,vt)}function Fs(A,O,Z){O.isScene!==!0&&(O=pe);let K=ee.get(A),$=g.state.lights,vt=g.state.shadowsArray,Tt=$.state.version,Lt=ht.getParameters(A,$.state,vt,O,Z),Ht=ht.getProgramCacheKey(Lt),re=K.programs;K.environment=A.isMeshStandardMaterial?O.environment:null,K.fog=O.fog,K.envMap=(A.isMeshStandardMaterial?L:Oe).get(A.envMap||K.environment),K.envMapRotation=K.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,re===void 0&&(A.addEventListener("dispose",J),re=new Map,K.programs=re);let Zt=re.get(Ht);if(Zt!==void 0){if(K.currentProgram===Zt&&K.lightsStateVersion===Tt)return Rs(A,Lt),Zt}else Lt.uniforms=ht.getUniforms(A),A.onBuild(Z,Lt,E),A.onBeforeCompile(Lt,E),Zt=ht.acquireProgram(Lt,Ht),re.set(Ht,Zt),K.uniforms=Lt.uniforms;let Kt=K.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=ft.uniform),Rs(A,Lt),K.needsLights=On(A),K.lightsStateVersion=Tt,K.needsLights&&(Kt.ambientLightColor.value=$.state.ambient,Kt.lightProbe.value=$.state.probe,Kt.directionalLights.value=$.state.directional,Kt.directionalLightShadows.value=$.state.directionalShadow,Kt.spotLights.value=$.state.spot,Kt.spotLightShadows.value=$.state.spotShadow,Kt.rectAreaLights.value=$.state.rectArea,Kt.ltc_1.value=$.state.rectAreaLTC1,Kt.ltc_2.value=$.state.rectAreaLTC2,Kt.pointLights.value=$.state.point,Kt.pointLightShadows.value=$.state.pointShadow,Kt.hemisphereLights.value=$.state.hemi,Kt.directionalShadowMap.value=$.state.directionalShadowMap,Kt.directionalShadowMatrix.value=$.state.directionalShadowMatrix,Kt.spotShadowMap.value=$.state.spotShadowMap,Kt.spotLightMatrix.value=$.state.spotLightMatrix,Kt.spotLightMap.value=$.state.spotLightMap,Kt.pointShadowMap.value=$.state.pointShadowMap,Kt.pointShadowMatrix.value=$.state.pointShadowMatrix),K.currentProgram=Zt,K.uniformsList=null,Zt}function $r(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=sr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Rs(A,O){let Z=ee.get(A);Z.outputColorSpace=O.outputColorSpace,Z.batching=O.batching,Z.instancing=O.instancing,Z.instancingColor=O.instancingColor,Z.instancingMorph=O.instancingMorph,Z.skinning=O.skinning,Z.morphTargets=O.morphTargets,Z.morphNormals=O.morphNormals,Z.morphColors=O.morphColors,Z.morphTargetsCount=O.morphTargetsCount,Z.numClippingPlanes=O.numClippingPlanes,Z.numIntersection=O.numClipIntersection,Z.vertexAlphas=O.vertexAlphas,Z.vertexTangents=O.vertexTangents,Z.toneMapping=O.toneMapping}function Jr(A,O,Z,K,$){O.isScene!==!0&&(O=pe),oe.resetTextureUnits();let vt=O.fog,Tt=K.isMeshStandardMaterial?O.environment:null,Lt=I===null?E.outputColorSpace:I.isXRRenderTarget===!0?I.texture.colorSpace:Qi,Ht=(K.isMeshStandardMaterial?L:Oe).get(K.envMap||Tt),re=K.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,Zt=!!Z.attributes.tangent&&(!!K.normalMap||K.anisotropy>0),Kt=!!Z.morphAttributes.position,ke=!!Z.morphAttributes.normal,dn=!!Z.morphAttributes.color,Xe=qi;K.toneMapped&&(I===null||I.isXRRenderTarget===!0)&&(Xe=E.toneMapping);let wn=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,Ct=wn!==void 0?wn.length:0,ie=ee.get(K),fi=g.state.lights;if(W===!0&&(at===!0||A!==tt)){let pn=A===tt&&K.id===k;ft.setState(K,A,pn)}let Me=!1;K.version===ie.__version?(ie.needsLights&&ie.lightsStateVersion!==fi.state.version||ie.outputColorSpace!==Lt||$.isBatchedMesh&&ie.batching===!1||!$.isBatchedMesh&&ie.batching===!0||$.isInstancedMesh&&ie.instancing===!1||!$.isInstancedMesh&&ie.instancing===!0||$.isSkinnedMesh&&ie.skinning===!1||!$.isSkinnedMesh&&ie.skinning===!0||$.isInstancedMesh&&ie.instancingColor===!0&&$.instanceColor===null||$.isInstancedMesh&&ie.instancingColor===!1&&$.instanceColor!==null||$.isInstancedMesh&&ie.instancingMorph===!0&&$.morphTexture===null||$.isInstancedMesh&&ie.instancingMorph===!1&&$.morphTexture!==null||ie.envMap!==Ht||K.fog===!0&&ie.fog!==vt||ie.numClippingPlanes!==void 0&&(ie.numClippingPlanes!==ft.numPlanes||ie.numIntersection!==ft.numIntersection)||ie.vertexAlphas!==re||ie.vertexTangents!==Zt||ie.morphTargets!==Kt||ie.morphNormals!==ke||ie.morphColors!==dn||ie.toneMapping!==Xe||Wt.isWebGL2===!0&&ie.morphTargetsCount!==Ct)&&(Me=!0):(Me=!0,ie.__version=K.version);let qn=ie.currentProgram;Me===!0&&(qn=Fs(K,O,$));let Ni=!1,An=!1,fn=!1,on=qn.getUniforms(),de=ie.uniforms;if(Bt.useProgram(qn.program)&&(Ni=!0,An=!0,fn=!0),K.id!==k&&(k=K.id,An=!0),Ni||tt!==A){on.setValue(G,"projectionMatrix",A.projectionMatrix),on.setValue(G,"viewMatrix",A.matrixWorldInverse);let pn=on.map.cameraPosition;pn!==void 0&&pn.setValue(G,St.setFromMatrixPosition(A.matrixWorld)),Wt.logarithmicDepthBuffer&&on.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(K.isMeshPhongMaterial||K.isMeshToonMaterial||K.isMeshLambertMaterial||K.isMeshBasicMaterial||K.isMeshStandardMaterial||K.isShaderMaterial)&&on.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,An=!0,fn=!0)}if($.isSkinnedMesh){on.setOptional(G,$,"bindMatrix"),on.setOptional(G,$,"bindMatrixInverse");let pn=$.skeleton;pn&&(Wt.floatVertexTextures?(pn.boneTexture===null&&pn.computeBoneTexture(),on.setValue(G,"boneTexture",pn.boneTexture,oe)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}$.isBatchedMesh&&(on.setOptional(G,$,"batchingTexture"),on.setValue(G,"batchingTexture",$._matricesTexture,oe));let Ui=Z.morphAttributes;if((Ui.position!==void 0||Ui.normal!==void 0||Ui.color!==void 0&&Wt.isWebGL2===!0)&&dt.update($,Z,qn),(An||ie.receiveShadow!==$.receiveShadow)&&(ie.receiveShadow=$.receiveShadow,on.setValue(G,"receiveShadow",$.receiveShadow)),K.isMeshGouraudMaterial&&K.envMap!==null&&(de.envMap.value=Ht,de.flipEnvMap.value=Ht.isCubeTexture&&Ht.isRenderTargetTexture===!1?-1:1),An&&(on.setValue(G,"toneMappingExposure",E.toneMappingExposure),ie.needsLights&&pa(de,fn),vt&&K.fog===!0&&ot.refreshFogUniforms(de,vt),ot.refreshMaterialUniforms(de,K,N,j,mt),sr.upload(G,$r(ie),de,oe)),K.isShaderMaterial&&K.uniformsNeedUpdate===!0&&(sr.upload(G,$r(ie),de,oe),K.uniformsNeedUpdate=!1),K.isSpriteMaterial&&on.setValue(G,"center",$.center),on.setValue(G,"modelViewMatrix",$.modelViewMatrix),on.setValue(G,"normalMatrix",$.normalMatrix),on.setValue(G,"modelMatrix",$.matrixWorld),K.isShaderMaterial||K.isRawShaderMaterial){let pn=K.uniformsGroups;for(let Ps=0,Kr=pn.length;Ps<Kr;Ps++)if(Wt.isWebGL2){let Tn=pn[Ps];Mt.update(Tn,qn),Mt.bind(Tn,qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return qn}function pa(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function On(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return I},this.setRenderTargetTextures=function(A,O,Z){ee.get(A.texture).__webglTexture=O,ee.get(A.depthTexture).__webglTexture=Z;let K=ee.get(A);K.__hasExternalTextures=!0,K.__autoAllocateDepthBuffer=Z===void 0,K.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),K.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let Z=ee.get(A);Z.__webglFramebuffer=O,Z.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Z=0){I=A,R=O,F=Z;let K=!0,$=null,vt=!1,Tt=!1;if(A){let Ht=ee.get(A);Ht.__useDefaultFramebuffer!==void 0?(Bt.bindFramebuffer(G.FRAMEBUFFER,null),K=!1):Ht.__webglFramebuffer===void 0?oe.setupRenderTarget(A):Ht.__hasExternalTextures&&oe.rebindTextures(A,ee.get(A.texture).__webglTexture,ee.get(A.depthTexture).__webglTexture);let re=A.texture;(re.isData3DTexture||re.isDataArrayTexture||re.isCompressedArrayTexture)&&(Tt=!0);let Zt=ee.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Zt[O])?$=Zt[O][Z]:$=Zt[O],vt=!0):Wt.isWebGL2&&A.samples>0&&oe.useMultisampledRTT(A)===!1?$=ee.get(A).__webglMultisampledFramebuffer:Array.isArray(Zt)?$=Zt[Z]:$=Zt,w.copy(A.viewport),D.copy(A.scissor),et=A.scissorTest}else w.copy(st).multiplyScalar(N).floor(),D.copy(lt).multiplyScalar(N).floor(),et=xt;if(Bt.bindFramebuffer(G.FRAMEBUFFER,$)&&Wt.drawBuffers&&K&&Bt.drawBuffers(A,$),Bt.viewport(w),Bt.scissor(D),Bt.setScissorTest(et),vt){let Ht=ee.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ht.__webglTexture,Z)}else if(Tt){let Ht=ee.get(A.texture),re=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ht.__webglTexture,Z||0,re)}k=-1},this.readRenderTargetPixels=function(A,O,Z,K,$,vt,Tt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=ee.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&Tt!==void 0&&(Lt=Lt[Tt]),Lt){Bt.bindFramebuffer(G.FRAMEBUFFER,Lt);try{let Ht=A.texture,re=Ht.format,Zt=Ht.type;if(re!==oi&&zt.convert(re)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Zt===Lr&&(Ut.has("EXT_color_buffer_half_float")||Wt.isWebGL2&&Ut.has("EXT_color_buffer_float"));if(Zt!==Zi&&zt.convert(Zt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Fi&&(Wt.isWebGL2||Ut.has("OES_texture_float")||Ut.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-K&&Z>=0&&Z<=A.height-$&&G.readPixels(O,Z,K,$,zt.convert(re),zt.convert(Zt),vt)}finally{let Ht=I!==null?ee.get(I).__webglFramebuffer:null;Bt.bindFramebuffer(G.FRAMEBUFFER,Ht)}}},this.copyFramebufferToTexture=function(A,O,Z=0){let K=Math.pow(2,-Z),$=Math.floor(O.image.width*K),vt=Math.floor(O.image.height*K);oe.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,Z,0,0,A.x,A.y,$,vt),Bt.unbindTexture()},this.copyTextureToTexture=function(A,O,Z,K=0){let $=O.image.width,vt=O.image.height,Tt=zt.convert(Z.format),Lt=zt.convert(Z.type);oe.setTexture2D(Z,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Z.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Z.unpackAlignment),O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,K,A.x,A.y,$,vt,Tt,Lt,O.image.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,K,A.x,A.y,O.mipmaps[0].width,O.mipmaps[0].height,Tt,O.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,K,A.x,A.y,Tt,Lt,O.image),K===0&&Z.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),Bt.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Z,K,$=0){if(E.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=Math.round(A.max.x-A.min.x),Tt=Math.round(A.max.y-A.min.y),Lt=A.max.z-A.min.z+1,Ht=zt.convert(K.format),re=zt.convert(K.type),Zt;if(K.isData3DTexture)oe.setTexture3D(K,0),Zt=G.TEXTURE_3D;else if(K.isDataArrayTexture||K.isCompressedArrayTexture)oe.setTexture2DArray(K,0),Zt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,K.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,K.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,K.unpackAlignment);let Kt=G.getParameter(G.UNPACK_ROW_LENGTH),ke=G.getParameter(G.UNPACK_IMAGE_HEIGHT),dn=G.getParameter(G.UNPACK_SKIP_PIXELS),Xe=G.getParameter(G.UNPACK_SKIP_ROWS),wn=G.getParameter(G.UNPACK_SKIP_IMAGES),Ct=Z.isCompressedTexture?Z.mipmaps[$]:Z.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,Ct.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ct.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,A.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,A.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,A.min.z),Z.isDataTexture||Z.isData3DTexture?G.texSubImage3D(Zt,$,O.x,O.y,O.z,vt,Tt,Lt,Ht,re,Ct.data):K.isCompressedArrayTexture?G.compressedTexSubImage3D(Zt,$,O.x,O.y,O.z,vt,Tt,Lt,Ht,Ct.data):G.texSubImage3D(Zt,$,O.x,O.y,O.z,vt,Tt,Lt,Ht,re,Ct),G.pixelStorei(G.UNPACK_ROW_LENGTH,Kt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ke),G.pixelStorei(G.UNPACK_SKIP_PIXELS,dn),G.pixelStorei(G.UNPACK_SKIP_ROWS,Xe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,wn),$===0&&K.generateMipmaps&&G.generateMipmap(Zt),Bt.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?oe.setTextureCube(A,0):A.isData3DTexture?oe.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?oe.setTexture2DArray(A,0):oe.setTexture2D(A,0),Bt.unbindTexture()},this.resetState=function(){R=0,F=0,I=null,Bt.reset(),At.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ri}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Vl?"display-p3":"srgb",e.unpackColorSpace=be.workingColorSpace===ra?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},wl=class extends hr{};wl.prototype.isWebGL1Renderer=!0;var Jo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Xt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ko=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xi,this.environmentRotation=new xi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},jo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ol,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=$i()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return uu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=$i()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Fn=new H,Br=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyMatrix4(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.applyNormalMatrix(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Fn.fromBufferAttribute(this,e),Fn.transformDirection(t),this.setXYZ(e,Fn.x,Fn.y,Fn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=mi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Ee(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Ee(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=mi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=mi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=mi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=mi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Ee(e,this.array),i=Ee(i,this.array),s=Ee(s,this.array),r=Ee(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Jn=class extends ji{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Xt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Rr=new H,Ks=new H,js=new H,Qs=new $t,Pr=new $t,vu=new Ge,To=new H,Dr=new H,Co=new H,Yh=new $t,ja=new $t,qh=new $t,li=class extends xn{constructor(t=new Jn){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new ai;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new jo(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Br(i,3,0,!1)),Js.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new $t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),vu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Fo(To.set(-.5,-.5,0),js,a,Ks,s,r),Fo(Dr.set(.5,-.5,0),js,a,Ks,s,r),Fo(Co.set(.5,.5,0),js,a,Ks,s,r),Yh.set(0,0),ja.set(1,0),qh.set(1,1);let o=t.ray.intersectTriangle(To,Dr,Co,!1,Rr);if(o===null&&(Fo(Dr.set(-.5,.5,0),js,a,Ks,s,r),ja.set(0,1),o=t.ray.intersectTriangle(To,Co,Dr,!1,Rr),o===null))return;let h=t.ray.origin.distanceTo(Rr);h<t.near||h>t.far||e.push({distance:h,point:Rr.clone(),uv:ps.getInterpolation(Rr,To,Dr,Co,Yh,ja,qh,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Fo(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*Qs.x-s*Qs.y,Pr.y=s*Qs.x+r*Qs.y):Pr.copy(Qs),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(vu)}var Kn=class extends Vn{constructor(t,e,i,s,r,a,o,h,c){super(t,e,i,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class n extends ai{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],h=[],c=[],u=[],d=t,f=(e-t)/s,m=new H,y=new $t;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),h.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let C=p+g,E=C,P=C+i+1,R=C+i+2,F=C+1;o.push(E,P,F),o.push(P,R,F)}}this.setIndex(o),this.setAttribute("position",new Gn(h,3)),this.setAttribute("normal",new Gn(c,3)),this.setAttribute("uv",new Gn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ci=class extends ji{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Xt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Xt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xi,this.combine=Hl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Ro(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Al=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:eh,endingEnd:eh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case nh:r=t,o=2*e-i;break;case ih:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case nh:a=t,h=2*i-e;break;case ih:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(i-e)/(s-e),v=y*y,g=v*y,p=-f*g+2*f*v-f*y,C=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*y+1,E=(-1-m)*g+(1.5+m)*v+.5*y,P=m*g-m*v;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+C*a[c+R]+E*a[h+R]+P*a[d+R];return r}},Tl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[h+f]*u;return r}},Cl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hi=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ro(e,this.TimeBufferType),this.values=Ro(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Ro(t.times,Array),values:Ro(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Al(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Do:e=this.InterpolantFactoryMethodDiscrete;break;case Io:e=this.InterpolantFactoryMethodLinear;break;case wa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Do;case this.InterpolantFactoryMethodLinear:return Io;case this.InterpolantFactoryMethodSmooth:return wa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Dx(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===wa,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)h=!0;else{let d=o*i,f=d-i,m=d+i;for(let y=0;y!==i;++y){let v=e[d+y];if(v!==e[f+y]||v!==e[m+y]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,c=0;c!==i;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hi.prototype.TimeBufferType=Float32Array;hi.prototype.ValueBufferType=Float32Array;hi.prototype.DefaultInterpolation=Io;var _s=class extends hi{};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Do;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Fl=class extends hi{};Fl.prototype.ValueTypeName="color";var Rl=class extends hi{};Rl.prototype.ValueTypeName="number";var Pl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)gi.slerpFlat(r,0,a,c-o,a,c,h);return r}},kr=class extends hi{InterpolantFactoryMethodLinear(t){return new Pl(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.DefaultInterpolation=Io;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends hi{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Do;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Dl=class extends hi{};Dl.prototype.ValueTypeName="vector";var Il=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},Ix=new Il,Ll=class{constructor(t){this.manager=t!==void 0?t:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ll.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qo=class extends xn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Xt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ta=class extends Qo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Xt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Qa=new Ge,Zh=new H,$h=new H,zl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new Ge,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new ln(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;Zh.setFromMatrixPosition(t.matrixWorld),e.position.copy(Zh),$h.setFromMatrixPosition(t.target.matrixWorld),e.lookAt($h),e.updateMatrixWorld(),Qa.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Qa),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Qa)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Nl=class extends zl{constructor(){super(new qo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ea=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(xn.DEFAULT_UP),this.updateMatrix(),this.target=new xn,this.shadow=new Nl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var na=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Jh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Jh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Jh(){return(typeof performance=="undefined"?Date:performance).now()}var Xl="\\[\\]\\.:\\/",Lx=new RegExp("["+Xl+"]","g"),Yl="[^"+Xl+"]",zx="[^"+Xl.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Yl),Ux=/(WCOD+)?/.source.replace("WCOD",zx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Yl),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Yl),kx=new RegExp("^"+Nx+Ux+Bx+Ox+"$"),Hx=["material","materials","bones","map"],Ul=class{constructor(t,e,i){let s=i||Be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Be=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Be.Composite=Ul;Be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Be.prototype.GetterByBindingType=[Be.prototype._getValue_direct,Be.prototype._getValue_array,Be.prototype._getValue_arrayElement,Be.prototype._getValue_toArray];Be.prototype.SetterByBindingTypeAndVersioning=[[Be.prototype._setValue_direct,Be.prototype._setValue_direct_setNeedsUpdate,Be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_array,Be.prototype._setValue_array_setNeedsUpdate,Be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_arrayElement,Be.prototype._setValue_arrayElement_setNeedsUpdate,Be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Be.prototype._setValue_fromArray,Be.prototype._setValue_fromArray_setNeedsUpdate,Be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var P1=new Float32Array(1);var Kh=new Ge,ia=class{constructor(t,e,i=0,s=1/0){this.ray=new Go(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Kh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Kh),this}intersectObject(t,e=!0,i=[]){return Bl(t,this,i,e),i.sort(jh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Bl(t[s],this,i,e);return i.sort(jh),i}};function jh(n,t){return n.distance-t.distance}function Bl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Bl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ol}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ol);function Eu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,h=new ai,c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+u);u+=n[f].attributes.position.count}h.setIndex(d)}for(let u in r){let d=Mu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let f=0;f<d;++f){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][f]);let y=Mu(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(y)}}return h}function Mu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new un(a,e,i),h=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=h/e;for(let f=0,m=u.count;f<m;f++)for(let y=0;y<e;y++){let v=u.getComponent(f,y);o.setComponent(f+d,y,v)}}else a.set(u.array,h);h+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Gx=1/16;function vs(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function fr(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Di={};function Vx(){return Di.solid||(Di.solid=new ci({vertexColors:!0})),Di.solid}function Wx(){return Di.glass||(Di.glass=new ci({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Di.glass}function Xx(){return Di.glow||(Di.glow=new $n({vertexColors:!0})),Di.glow}var la=new Xt;function _n(n,{scale:t=Gx,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=vs(e),a={solid:[],glass:[],glow:[]};for(let h of n){if(!h)continue;let[c,u,d,f,m,y,v,g]=h;if(f<=0||m<=0||y<=0)continue;let p=new Dn(f*t,m*t,y*t);p.translate(c*t,(u+m/2)*t,d*t),la.set(v);let C=1+(r()*2-1)*i,E=p.attributes.position.count,P=new Float32Array(E*3);for(let R=0;R<E;R++)P[R*3]=Math.min(1,la.r*C),P[R*3+1]=Math.min(1,la.g*C),P[R*3+2]=Math.min(1,la.b*C);p.setAttribute("color",new un(P,3)),a[g&&a[g]?g:"solid"].push(p)}let o=new Ae;for(let[h,c]of Object.entries(a)){if(!c.length)continue;let u=Eu(c);c.forEach(m=>m.dispose());let d=h==="glass"?Wx():h==="glow"?Xx():Vx(),f=new ze(u,d);f.castShadow=s&&h!=="glass",f.receiveShadow=s,o.add(f)}return o}function bu(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,h,c,u,d,f]=a;t=Math.min(t,o-u/2),e=Math.max(e,o+u/2),s=Math.min(s,c-f/2),r=Math.max(r,c+f/2),i=Math.max(i,h+d)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var ui="#B9784A",Te="#8A5634",Su="#D9A066",Dt="#FFFFFF",Wn="#F2EEE8",Qt="#2B1E3A";function cn(n,t,e,i,s,r,a=1){let o=[];for(let h=0;h<i;h+=a){let c=Math.round(Math.sqrt(Math.max(.25,i*i-(h+.5)*(h+.5))));o.push([n,t,e+h+a/2,c*2,s,a,r]),o.push([n,t,e-h-a/2,c*2,s,a,r])}return o}function Ms(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let h=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,h*2,1,i,s]),a.push([n,t-o-1,r+i/2,h*2,1,i,s])}return a}var Zl={bed:()=>[[0,0,0,22,4,34,ui],[-10,0,-16,2,2,2,Te],[10,0,-16,2,2,2,Te],[-10,0,16,2,2,2,Te],[10,0,16,2,2,2,Te],[0,4,0,20,4,32,Dt],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,ui],[0,16,-17.5,18,2,2.4,Su],[0,0,17.5,22,10,2,ui]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,Qt],[-2,11,3.6,1,1.2,.4,Qt],[2,11,3.6,1,1.2,.4,Qt],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,ui],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Dt]],clock:()=>[...Ms(0,0,6,1.5,Te),...Ms(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,Qt],[1.2,-.5,2.5,3.4,1,.4,Qt],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,Qt],[4.5,-.5,2.2,1,1,.4,Qt],[-4.5,-.5,2.2,1,1,.4,Qt]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,Wn],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,Wn],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,Wn],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Te],[0,0,0,12,2,6,Te],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,Qt],[0,16,1,2.4,13,1.6,Te],[0,29,1,3.4,4,1.8,Qt],[0,3,2.6,4,1,.5,Te],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,Qt],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Dt],[3.5,0,-6,2.5,9,2.5,Dt],[-3.5,0,6,2.5,9,2.5,Dt],[3.5,0,6,2.5,9,2.5,Dt],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Dt],[0,13,8.5,6,9,5,Dt],[0,18,11.5,6,6,9,Dt],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,Qt],[3.1,21,13,.4,1.5,1.5,Qt],[-2,24,10,1.5,2.5,1.5,Dt],[2,24,10,1.5,2.5,1.5,Dt],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Te],[4.5,0,-4.5,1.5,8,1.5,Te],[-4.5,0,4.5,1.5,8,1.5,Te],[4.5,0,4.5,1.5,8,1.5,Te],[0,8,0,11,1.5,11,ui],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Te],[4.5,9.5,-4.8,1.5,10,1.5,Te],[0,15,-4.8,9,4,1.2,ui]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Dt],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Dt],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Dt],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...cn(0,0,0,6,1.2,"#E0A458"),...cn(0,1.2,0,5,.5,"#E8473C"),...cn(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Dt],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Dt],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Dt],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Dt]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,Qt],[0,6.6,0,.8,.6,.8,Qt],[2.5,5.6,-1,.8,1,.8,Qt],[1,5,2.8,.8,.8,.8,Qt],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Dt],...Ms(0,13.5,4.5,1.4,"#FF5C9A",-.7),...Ms(0,13.5,3.2,1.6,"#FFD43B",-.8),...Ms(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,Qt],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Te],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,ui],[-6.5,1.5,4.6,11,4,.4,Te],[6.5,1.5,4.6,11,4,.4,Te],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Dt,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Dt],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,Qt]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Te],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Dt],[-14,-7,1.5,4,3,2,Dt],[12,-8,1.5,6,3,2,Dt],[14,-7,1.5,4,3,2,Dt]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>ql({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>ql({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Dt],[0,4,-7.5,32,7,2,Dt],[0,4,7.5,32,7,2,Dt],[-15,4,0,2,7,13,Dt],[15,4,0,2,7,13,Dt],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Dt],[0,6,1.5,10,2,11,Wn],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Dt],[0,18,-5,12,1.4,5,Wn],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...Ms(0,0,8,1,"#C9A227"),...Ms(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Dt,"glow"],[-1,4,1.5,1,1,.2,Dt,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,Qt],[2.6,7,3.5,.4,1.2,1.2,Qt],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Dt],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Dt],[5,0,1,2,1,6,Dt],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Dt],[0,8,0,1.6,1.4,1.6,Dt],[0,9.4,0,1,1.6,1,Dt],[1,10.4,0,2.4,.8,1,Dt]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Dt],[3,7,5.6,1.5,1.5,.3,Dt],[0,11,0,2,.3,2,Dt],[5.6,7.5,1,.3,1.5,2,Dt],[-5.6,7.5,-2,.3,1.5,2,Dt]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...cn(0,e,0,i,1,Dt,.5))}return n.push([0,3,3.95,2.4,2,.4,Qt],[3.95,3,0,.4,2,2.4,Qt],[0,3,-3.95,2.4,2,.4,Qt],[-3.95,3,0,.4,2,2.4,Qt],[0,7.8,0,2.4,.4,2.4,Qt],[2.6,5.6,2.6,1.4,1.2,1.4,Qt],[-2.6,5.6,-2.6,1.4,1.2,1.4,Qt],[2.6,1.2,-2.6,1.4,1.2,1.4,Qt],[-2.6,1.2,2.6,1.4,1.2,1.4,Qt]),n},butterfly:()=>[[0,-1,0,1,1,6,Qt],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,Qt],[.7,0,-3.5,.3,.3,2,Qt]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,Qt],[0,-2.1,1.8,4.2,4.2,1,Qt],[0,-1.5,-3.8,3,3,2,Qt],[-.8,-.5,-4.85,.5,.8,.3,Dt],[.8,-.5,-4.85,.5,.8,.3,Dt],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,Qt]],bunny:()=>ql({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Dt],[20,0,6,2,20,2,Dt],[0,18,6,42,2,2,Dt],[-20,0,-7,1.4,19,1.4,Wn],[20,0,-7,1.4,19,1.4,Wn],[0,18,-7,40,1.4,1.4,Wn],[-20,18,0,1.4,1.4,14,Wn],[20,18,0,1.4,1.4,14,Wn],[0,0,-7,40,.8,1.4,Wn],[-20,0,0,1.4,.8,14,Wn],[20,0,0,1.4,.8,14,Wn],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Dt],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,h=3.6-r*.6;for(let c of[-h,0,h])s.push([c,a,6.5-h,.3,o,.3,t],[c,a,6.5+h,.3,o,.3,t],[-h,a,6.5+c,.3,o,.3,t],[h,a,6.5+c,.3,o,.3,t]);s.push([0,a,6.5-h,2*h,.3,.3,t],[0,a,6.5+h,2*h,.3,.3,t],[-h,a,6.5,.3,.3,2*h,t],[h,a,6.5,.3,.3,2*h,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,Qt],[8,0,3,.5,6.1,6.2,Qt],[8,0,3,6.2,6.1,.5,Qt]),s},fountain:()=>[...cn(0,0,0,16,2,"#A9B1BC"),...cn(0,2,0,16,3,"#C0C7D1"),...cn(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...cn(0,13,0,7,2,"#C0C7D1"),...cn(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Te],[15,0,13,16,2,12,Te],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Te],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Te]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...cn(0,0,0,8,3,"#FF8A3D"),...cn(0,3,0,7,3,"#FF8A3D"),...cn(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...cn(0,0,0,20,.6,"#5CC0F7"),...cn(0,.6,0,15,.3,"#BDE7FF"),...cn(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...cn(-7,0,-6,9,.6,"#FF4F7B"),...cn(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...cn(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,ui],[0,4,7.8,13,3.5,.6,Te],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,ui],[0,15.4,0,50,.3,28,Dt],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Te])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Te],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,ui])],sink:()=>[[0,0,0,52,15,17,Dt],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]],desk:()=>[[0,11,0,30,1.6,16,"#E8E2D8"],[0,12.6,0,29,.3,15,"#F7F4EE"],[-13.5,0,0,2,11,14,"#B8B2A8"],[13.5,0,0,2,11,14,"#B8B2A8"],[0,4,-6.5,25,7,1,"#CFC8BC"],[9,7,1,8,4,12,"#D8D1C5"],[9,8.6,7.1,3,.8,.4,"#8A8172"]],pc:()=>[[0,0,-3,5,.8,4,"#3A3A44"],[0,.8,-3.5,1.4,4,1.2,"#3A3A44"],[0,3.6,-3.2,15,9.5,1.3,"#26262E"],[0,4.2,-2.5,13.6,8.3,.2,"#5EC8FF","glow"],[-3,9.4,-2.3,6,1.2,.2,Dt,"glow"],[-2,7.4,-2.3,8,.9,.2,"#FFD43B","glow"],[-3.5,5.4,-2.3,4.5,1.2,.2,"#7ED957","glow"],[2.5,5.4,-2.3,4,1.2,.2,"#FF8FB1","glow"],[0,0,3.2,12,.7,3.6,"#E4E4EA"],[0,.7,3.2,11,.2,3,"#B9B9C4"],[8.6,0,3.4,1.8,.7,2.6,"#E4E4EA"]],ochair:()=>[[0,0,0,11,1,1.6,"#30303A"],[0,0,0,1.6,1,11,"#30303A"],[0,1,0,1.6,7,1.6,"#6B6B78"],[0,8,.5,11,2.2,11,"#3F5BD9"],[0,9.2,-5.2,1.6,2.5,1.2,"#6B6B78"],[0,11,-5.4,10,10,1.8,"#3F5BD9"],[0,12,-4.5,8,7,.4,"#5873F0"],[-5.8,10,1,1,3.5,1,"#30303A"],[5.8,10,1,1,3.5,1,"#30303A"],[-5.8,13,0,1.6,.8,7,"#30303A"],[5.8,13,0,1.6,.8,7,"#30303A"]],reception:()=>[[0,0,0,44,15,11,"#8E6CFF"],[0,15,0,46,1.2,13,"#F7F4EE"],[0,4,5.6,40,2,.4,"#FFD43B"],[-14,16.2,0,6,2,4,"#FFD43B"],[12,16.2,-1,4,6,1,"#26262E"],[12,16.6,-.4,3.4,5,.2,"#5EC8FF","glow"]],shelf:()=>[[0,0,0,26,30,8,ui],[0,0,3.9,23,28,.4,Te],...[2,10,18].flatMap((n,t)=>[[0,n+6.6,3.5,23,.8,7,Su],...[-9,-5.5,-2,2,5.5,9].map((e,i)=>[e,n,3.2,2.6,6-(i+t)%3,6,["#FF5A5F","#3FA9F5","#FFD43B","#2EC27E","#8E6CFF","#FF9F43"][(i+t*2)%6]])])],cooler:()=>[[0,0,0,9,15,9,"#F2EEE8"],[0,10,4.6,5,3,.4,"#C0C7D1"],[-1.5,8,4.8,1.2,1.2,.8,"#3FA9F5"],[1.5,8,4.8,1.2,1.2,.8,"#FF5A5F"],[0,15,0,7,9,7,"#9FD8F5","glow"],[0,24,0,3,1.5,3,"#3FA9F5"]]};function ql({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":Qt],[-2,8.6,6.55,1,1.4,.4,Qt],[2,8.6,6.55,1,1.4,.4,Qt]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var yn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},desk:{surface:12.9/16},pc:{small:!0},reception:{surface:16.2/16},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},wu={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},ochair:{y:10.2,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]],kind:"piano"},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var fe={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},me="#2B1E3A",Se="#FFFFFF",ye="#FFD43B",Hr="#E8B800",Yx="rgba(255,120,160,0.55)",qx={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function ca(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,h)=>{qx[o].forEach((c,u)=>{c.split("").forEach((d,f)=>{d==="1"&&r.push([-a/2+(h*4+f+.5)*s,i+(4-u)*s,e,s,s,.3,t])})})}),r}var yi=(n,t,e,i=ye,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Zx(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function $x(n,t,e){let i=(r,a,o=1,h=1)=>n.fillRect(r,a,o,h);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||me;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=Se,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=Yx,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=me,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var se=n=>n,$l={boni:se({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:se({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,ye]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:se({skin:fe.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,Se],[-1,5,2.6,1,1,.3,Se],[1,5,2.6,1,1,.3,Se]),n.head.push(...yi(3.5,8.5,5.5))}}),noam:se({skin:fe.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...yi(0,3,2.6))}}),pitzi:se({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:se({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:se({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,ye])}}),lola:se({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:se({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:se({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:se({skin:fe.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...yi(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:se({skin:fe.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,ye])}}),astro:se({skin:fe.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>Cu(n,"#FF5A5F")}),astro_g:se({skin:fe.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>Cu(n,"#8E6CFF")}),goli:se({skin:fe.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:Se,shoes:me,extra:n=>{n.body.push(...ca("10",Se,2.65)),n.root.push(...Au(6,0,4))}}),goli_g:se({skin:fe.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:Se,shoes:me,extra:n=>{n.body.push(...ca("10",Se,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...Au(6,0,4))}}),sali:se({skin:fe.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:Se,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...ca("7",Se,2.65)),n.armR.push(...Tu(0,-13.5,0))}}),sali_g:se({skin:fe.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:Se,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...ca("7",Se,2.65)),n.armR.push(...Tu(0,-13.5,0))}}),ginga:se({skin:fe.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:fe.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,ye],[2,-2,2.8,1,2.5,.6,ye])}}),ginga_g:se({skin:fe.tan,hair:"#2B1E14",style:"ponytail",shirt:ye,pants:"#F4F4F8",shoes:fe.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:se({skin:fe.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:me,fringe:!1,extra:n=>Fu(n,"#FF5A5F")}),turbo_g:se({skin:fe.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:me,extra:n=>Fu(n,"#FF5C9A")}),ninja:se({skin:fe.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:fe.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>Ru(n,ye)}),ninja_g:se({skin:fe.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:fe.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>Ru(n,Se)}),wizard_b:se({skin:fe.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:me,extra:n=>Pu(n,"#2F7BD6")}),wizard_g:se({skin:fe.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:me,extra:n=>Pu(n,"#8E6CFF")}),dancer_b:se({skin:fe.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:Se,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,ye])}}),dancer_g:se({skin:fe.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:se({skin:fe.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Du(n)}),builder_g:se({skin:fe.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Du(n)}),teacher_b:se({skin:fe.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:me,glasses:me,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,Se])}}),teacher_g:se({skin:fe.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:me,glasses:me,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,Se]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,Se])}}),police_b:se({skin:fe.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:me,fringe:!1,extra:n=>Iu(n)}),police_g:se({skin:fe.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:me,fringe:!1,extra:n=>Iu(n)}),fire_b:se({skin:fe.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:me,fringe:!1,extra:n=>Lu(n)}),fire_g:se({skin:fe.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:me,fringe:!1,extra:n=>Lu(n)}),manager_b:se({skin:fe.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:me,extra:n=>zu(n)}),manager_g:se({skin:fe.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:me,extra:n=>zu(n)}),pilot_b:se({skin:fe.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:me,fringe:!1,extra:n=>Nu(n)}),pilot_g:se({skin:fe.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:me,fringe:!1,extra:n=>Nu(n)}),soldier_b:se({skin:fe.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Uu(n)}),soldier_g:se({skin:fe.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Uu(n)})};function Au(n,t,e){return[[n,t,e,4.4,4.4,4.4,Se],[n,t+1.4,e+2.25,1.6,1.6,.2,me],[n+2.25,t+1.4,e,.2,1.6,1.6,me],[n,t+4.45,e,1.6,.2,1.6,me]]}function Tu(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,me],[n,t,e,.4,5.1,5.1,me]]}function Cu(n,t){n.head.push([0,10,0,12.4,1.6,12.4,Se],[0,-.6,-6,12.4,10.6,1,Se],[6,-.6,0,1,10.6,12.4,Se],[-6,-.6,0,1,10.6,12.4,Se],[0,-.6,6,12.4,1,1,Se],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...yi(0,3.8,2.8,ye,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function Fu(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,ye],[5.9,3,1,.4,3,1,ye]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function Ru(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function Pu(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...yi(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...yi(-2,4,2.6,ye,.6),...yi(2,1,2.6,ye,.6),...yi(-1,-3,3.1,ye,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...yi(0,-9,1.5,ye,.7))}function Du(n){n.head.push([0,8.5,0,11.2,3.2,11.2,ye],[0,8.5,.6,12.4,.8,12.4,ye],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,Se],[0,5,2.6,9.2,1,.3,Se]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function Iu(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,me],[0,9.5,5.6,1.6,1.6,.4,ye]),n.body.push([0,0,0,9.4,1.2,5.4,me],[-2.4,5,2.6,1.4,1.4,.3,ye],...yi(2,4.5,2.6,ye,.5))}function Lu(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,ye]),n.body.push([0,1.5,0,9.4,1,5.4,ye],[0,4.5,0,9.4,1,5.4,ye]),n.armL.push([0,-4,0,3.4,1,3.6,ye]),n.armR.push([0,-4,0,3.4,1,3.6,ye]),n.legL.push([0,-3.5,0,4,.8,4.6,ye]),n.legR.push([0,-3.5,0,4,.8,4.6,ye])}function zu(n){n.body.push([0,4,2.55,3,4,.3,Se],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function Nu(n){n.head.push([0,8.5,0,11,3,11,Se],[0,8.5,6,9,.8,2.6,me],[0,8.4,0,11.1,.8,11.1,me],[0,9.5,5.6,2.4,1.4,.4,Hr]),n.body.push([0,3,2.6,1,4,.3,Hr],[-2.4,5.5,2.6,2,.8,.3,Hr]),n.armL.push([0,-6,0,3.4,.8,3.6,Hr]),n.armR.push([0,-6,0,3.4,.8,3.6,Hr])}function Uu(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,ye]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function Jx(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,Se])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,me]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,me],[.8,4.2,4.95,.6,.8,.2,me],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Kx=Object.keys($l);function Jl(n,{shadows:t=!0}={}){let e=$l[n]||$l.boni,i=xe({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Zx(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[I,k]of[[s.armL,1],[s.armR,-1]])I.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let I of[s.legL,s.legR])I.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&Jx(i,s),i.extra&&i.extra(s);let a=fr(n),o=(I,k)=>_n(I,{seed:a+k,jitter:.035,shadows:t}),h=new Ae,c=1/16,u=(I,k,tt,w,D)=>{let et=new Ae;return et.position.set(k*c,tt*c,w*c),et.add(o(I,D)),h.add(et),et},d=u(s.legL,2.1,7,0,1),f=u(s.legR,-2.1,7,0,2),m=u(s.body,0,7,0,3),y=u(s.head,0,15,0,4),v=u(s.armL,6,14.5,0,5),g=u(s.armR,-6,14.5,0,6);s.root.length&&h.add(o(s.root,7));let p=document.createElement("canvas");p.width=20,p.height=20;let C=p.getContext("2d"),E=new Kn(p);E.magFilter=Ze,E.minFilter=Ze,E.colorSpace=$e;let P=new ze(new cr(10*c,10*c),new ci({map:E}));P.position.set(0,5*c,5.02*c),y.add(P);let R="",F=I=>{I!==R&&(R=I,$x(C,i,I),E.needsUpdate=!0)};return F("happy"),{id:n,root:h,head:y,body:m,armL:v,armR:g,legL:d,legR:f,setMood:F,height:25*c}}function Kl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,h=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=h,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var Bu={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var Vr=Bu.layouts,jl=n=>Vr.find(t=>t.id===n)||Vr[0];function Qx(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),jl(n)}var Ou=Qx();function t1(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:Ou.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||Ou.id,n.street=!0,n)}var En=t1(),ha=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),e1=7;function n1(n){let t=ha(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!En.street)return n;let s=(u,d)=>({x:i-d,z:u}),r=n.rooms.map(u=>{let d=s(u.x0,u.z0),f=s(u.x1,u.z1);return Ie(xe({},u),{x0:Math.min(d.x,f.x),x1:Math.max(d.x,f.x),z0:Math.min(d.z,f.z),z1:Math.max(d.z,f.z)})}),a=n.doors.map(u=>u.axis==="x"?Ie(xe({},u),{axis:"z",c:u.c,p:i-u.p}):Ie(xe({},u),{axis:"x",c:i-u.c,p:u.p})),o={N:"E",S:"W",W:"N",E:"S"},h={};Object.entries(n.windows||{}).forEach(([u,d])=>{let f=u[0],m=u.slice(1),y=o[m],v=g=>m==="W"||m==="E"?i-g:g;h[f+y]=Array.isArray(d)?d.map(v):v(d)});let c={to:s,back:(u,d)=>({x:d,z:i-u}),rot:3};return Ie(xe({},n),{rooms:r,doors:a,windows:h,turn:c})}var Ql=ha(jl(En.houses[0].layout).rooms).z1,Gu=Ql,Ft=[],Ve=[],Mn={},Ne=[];{let n=0;En.houses.forEach((t,e)=>{let i=n1(jl(e===0?En.houses[0].layout:t.layout)),s=ha(i.rooms),r=e===0?0:n+e1-s.x0,a=Ql-s.z1,o=e*5;i.rooms.forEach((c,u)=>Ft.push({x0:c.x0+r,x1:c.x1+r,z0:c.z0+a,z1:c.z1+a,garden:!!c.garden,kind:u,house:e})),i.doors.forEach(c=>Ve.push({a:c.a+o,b:c.b+o,axis:c.axis,c:c.c+(c.axis==="x"?r:a),p:c.p+(c.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([c,u])=>{let d=Number(c[0]),f=c.slice(1),m=f==="N"||f==="S"?r:a;Mn[`${d+o}${f}`]=Array.isArray(u)?u.map(y=>y+m):u+m});let h={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Ne.push(Ie(xe(Ie(xe({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),h),{garden:o+i.rooms.findIndex(c=>c.garden)})),n=Math.max(n,h.x1)})}var bn=En.street?Ft.length:-1,Pt={roads:[],lines:[],blocks:{},buildings:[],park:-1,goods:[]},i1=[["pasta","\u{1F35D}","pasta",16],["rice","\u{1F35A}","rice",15],["bread","\u{1F35E}","bread",14],["cheese","\u{1F9C0}","cheese",22],["eggs","\u{1F95A}","eggs",20],["milk","\u{1F95B}","milk",12],["apple","\u{1F34E}","apple",5],["banana","\u{1F34C}","banana",4],["orange","\u{1F34A}","orange",5],["pear","\u{1F350}","pear",6],["peach","\u{1F351}","peach",7],["mango","\u{1F96D}","mango",9],["kiwi","\u{1F95D}","kiwi",4],["lemon","\u{1F34B}","lemon",3],["avocado","\u{1F951}","avocado",8],["carrot","\u{1F955}","carrot",3],["tomato","\u{1F345}","tomato",4],["cucumber","\u{1F952}","cucumber",3],["potato","\u{1F954}","potato",4],["pepper","\u{1FAD1}","pepper",6],["onion","\u{1F9C5}","onion",3]].map(([n,t,e,i])=>({id:n,emoji:t,en:e,price:i,tag:i+" \u20AA"})),s1={pasta:"#F2C14E",rice:"#FFFFFF",bread:"#C98A55",cheese:"#FFD43B",eggs:"#F3E2C3",milk:"#EAF4FF",apple:"#E53935",banana:"#FFE135",orange:"#FB8C00",pear:"#C0CA33",peach:"#FFAB91",mango:"#FFB300",kiwi:"#7CB342",lemon:"#FFF176",avocado:"#558B2F",carrot:"#FF7043",tomato:"#E53935",cucumber:"#43A047",potato:"#BCAAA4",pepper:"#66BB6A",onion:"#D7B899"},Wr=-2,Ss=-3,bs=[];if(En.street){let n=Ql,t=9,e=Math.max(...Ne.map(V=>V.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,h=n+101,c=(V,q,st,lt,xt)=>(Ft.push({x0:q,x1:lt,z0:st,z1:xt,garden:!0,street:!0,kind:-1,house:-1,name:V}),Pt.roads.push(Ft.length-1),Ft.length-1),u=c("top",i,n,s,n+t);for(let V of Ne){let q=Ft[V.garden];Ve.push({a:V.garden,b:u,axis:"z",c:n,p:Math.round((q.x0+q.x1)/2),gate:!0})}let d=c("left",i,n+t,i+t,a),f=c("left",i,a+t,i+t,o),m=c("right",s-t,n+t,s,a),y=c("right",s-t,a+t,s,o),v=c("mid",r,n+t,r+t,a),g=c("mid",r,a+t,r+t,o),p=c("cross",i-12,a,s+12,a+t),C=c("bottom",i,o,s,o+t),E=c("mid",r,o+t,r+t,h),P=(V,q,st,lt,xt,kt=t)=>Ve.push({a:V,b:q,axis:st,c:lt,p:xt,w:kt});for(let[V,q,st]of[[u,d,i],[u,v,r],[u,m,s-t]])P(V,q,"z",n+t,st+t/2);for(let[V,q,st]of[[d,p,i],[v,p,r],[m,p,s-t]])P(V,q,"z",a,st+t/2);for(let[V,q,st]of[[p,f,i],[p,g,r],[p,y,s-t]])P(V,q,"z",a+t,st+t/2);for(let[V,q,st]of[[f,C,i],[g,C,r],[y,C,s-t]])P(V,q,"z",o,st+t/2);P(C,E,"z",o+t,r+t/2);let R={x0:i+t,x1:r,z0:n+t,z1:a};Ft.push(Ie(xe({},R),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let F=Ft.length-1;Pt.park=F;let I=Math.round((R.x0+R.x1)/2),k=Math.round((R.z0+R.z1)/2);P(F,u,"z",R.z0,I,2.6),P(F,p,"z",R.z1,I,2.6),P(F,d,"x",R.x0,k,2.6),P(F,v,"x",R.x1,k,2.6);let tt=(R.z0+R.z1)/2-.9-1.2,w={x0:R.x0+4,x1:R.x0+12,z0:tt-8,z1:tt},D={x0:R.x1-11,x1:R.x1-4,z0:tt-6,z1:tt};bs.push(w,D),Pt.pond=w,Pt.play=D,Pt.trees=[[R.x0+2.5,R.z0+2.5],[R.x1-2.5,R.z0+2.5],[R.x0+2.5,R.z1-2.5],[R.x1-2.5,R.z1-2.5],[R.x0+16,R.z0+4],[R.x0+18,R.z1-4]];for(let[V,q]of Pt.trees)bs.push({x0:V-.3,x1:V+.3,z0:q-.3,z1:q+.3});Pt.benches=[[I-3,R.z0+5.5],[I+3,R.z1-5.5]];for(let[V,q]of Pt.benches)bs.push({x0:V-1,x1:V+1,z0:q-.35,z1:q+.35});Pt.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:h},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Pt.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Pt.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:h,F:n,RW:t};let et=(V,q,st,lt,xt,kt,W,at,mt)=>Pt.buildings.push({x:V,z:q,w:st,d:lt,floors:xt,color:kt,sign:W,kind:at,sub:mt}),it={x0:r+t,x1:s-t,z0:n+t,z1:a},U={x0:i+t,x1:r,z0:a+t,z1:o},Y={x0:r+t,x1:s-t,z0:a+t,z1:o},j=(V,q)=>{let st=(V.x1-V.x0-2-(q-1)*1.5)/q;return[...Array(q)].map((lt,xt)=>({x:V.x0+1+st/2+xt*(st+1.5),w:st}))};{let V=En.shops&&En.shops.length?En.shops:ku(),q=(it.x1-it.x0-2-1.5)/2,st=12;V.filter(lt=>lt.key!=="homes").slice(0,4).forEach((lt,xt)=>{let kt=it.x0+1+xt%2*(q+1.5),W=xt<2;Hu(W?u:p,kt,W?it.z0:it.z1-st,q,st,W?"N":"S",lt,-4-xt)})}r1(U,p),j(U,2).forEach((V,q)=>et(V.x,U.z1-5,V.w,6,2,["#FFF3A0","#C8B6FF"][q],["\u{1F4DA} \u05E1\u05E4\u05E8\u05D9\u05D9\u05D4","\u{1F3E6} \u05D1\u05E0\u05E7"][q],"civic"));let N=j(Y,3);et(N[0].x,Y.z0+6,N[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),et(N[1].x,Y.z0+6,N[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),et(N[2].x,(Y.z0+Y.z1)/2,N[2].w,Y.z1-Y.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),et((N[0].x+N[1].x)/2,Y.z1-5.5,N[1].x-N[0].x+N[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),et(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),o1(C,r+t+1,o+t);{let q=(En.shops&&En.shops.length?En.shops:ku()).find(lt=>lt.key==="homes"),st=r+t+21;q&&Hu(C,st,o+t,s-t-1-st,12,"N",q,-8)}et(i-8,n+18,7,8,1,"#F7E3C8","","home"),et(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),et(s+8,n+18,8,8,1,"#DDE7F7","","home"),et(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}function r1(n,t){let e=Math.round((n.x0+n.x1)/2),i=n.z0,s=(v,g,p,C,E,P,R)=>(Ft.push({x0:g,x1:C,z0:p,z1:E,garden:!1,kind:P,house:Wr,office:v,wall:R}),Ft.length-1),r=s("lobby",e-4,i,e+4,i+6,11,"#FFF3D6"),a=s("a",e-12,i,e-4,i+6,10,"#DCE9F7"),o=s("b",e+4,i,e+12,i+6,10,"#E2F4DC"),h=s("hall",e-12,i+6,e+12,i+9,12,"#F4F1EA"),c=s("c",e-12,i+9,e-4,i+15,10,"#FBE3EC"),u=s("mine",e-4,i+9,e+4,i+15,13,"#FFE7A8"),d=s("e",e+4,i+9,e+12,i+15,10,"#E8E0FF");Ve.push({a:r,b:t,axis:"z",c:i,p:e});for(let[v,g]of[[r,e],[a,e-8],[o,e+8]])Ve.push({a:v,b:h,axis:"z",c:i+6,p:g});for(let[v,g]of[[c,e-8],[u,e],[d,e+8]])Ve.push({a:v,b:h,axis:"z",c:i+9,p:g});Mn[`${a}N`]=[e-10.5,e-6],Mn[`${o}N`]=[e+6,e+10.5],Mn[`${r}N`]=[e-2.6,e+2.6],Mn[`${c}S`]=[e-10,e-6],Mn[`${u}S`]=[e-2,e+2],Mn[`${d}S`]=[e+6,e+10],Mn[`${a}W`]=i+3,Mn[`${c}W`]=i+12,Mn[`${o}E`]=i+3,Mn[`${d}E`]=i+12;let f=[],m=(v,g,p,C,E=0)=>f.push({id:"w:"+v,model:g,gx:p,gz:C,rot:E,inRoom:!0,locked:!0,town:!0}),y=(v,g,p)=>{m("desk_"+v,"desk",g,p),m("pc_"+v,"pc",g,p-.05),m("chair_"+v,"ochair",g,p+1.05,2)};y("a",e-8,i+1.4),m("plant_a","plant",e-11.2,i+5.1),m("shelf_a","shelf",e-4.5,i+3,3),y("b",e+8,i+1.4),m("cooler_b","cooler",e+11.3,i+5.2),m("plant_b","plant",e+4.8,i+5.1),y("c",e-8,i+11.4),m("shelf_c","shelf",e-11.5,i+12,1),m("plant_c","plant",e-4.8,i+14.2),y("e",e+8,i+11.4),m("plant_e","plant",e+11.2,i+14.2),m("books_e","books",e+8.7,i+11.3),y("mine",e+1.4,i+11.5),m("plant_mine","plant",e-3.2,i+14.2),m("shelf_mine","shelf",e-3.5,i+11.6,1),m("books_mine","books",e+2.15,i+11.35),m("pic_mine","picture",e+2.6,i+9.3),m("desk_boss","reception",e+2.3,i+3,3),m("plant_l1","plant",e-3.2,i+.9),m("plant_l2","plant",e+3.2,i+.9),m("cooler_l","cooler",e-3.3,i+4.6),m("clock_l","clock",e-2,i+5.8),Pt.office={lobby:r,hall:h,mine:u,rooms:[r,a,o,h,c,u,d],x0:e-12,x1:e+12,z0:i,z1:i+15,cx:e,items:f,chair:"w:chair_mine",boss:{id:"w:manager_g",model:"manager_g",x:e+3.3,z:i+3,yaw:-Math.PI/2},meet:{x:e+1.1,z:i+3},workers:[["teacher_g","a"],["pilot_b","b"],["builder_b","c"],["dancer_g","e"]].map(([v,g])=>({id:"w:"+v,model:v,chair:"w:chair_"+g}))}}function o1(n,t,e){Ft.push({x0:t,x1:t+18,z0:e,z1:e+12,garden:!1,kind:14,house:Ss,shop:!0,wall:"#FFF8E6"});let r=Ft.length-1,a=t+3;Ve.push({a:r,b:n,axis:"z",c:e,p:a}),Mn[`${r}N`]=[t+9,t+12.5,t+16],Mn[`${r}E`]=e+6;let o=(g,p,C,E)=>bs.push({x0:t+g,x1:t+p,z0:e+C,z1:e+E}),h={x0:6.5,x1:10,z0:1.6,z1:2.4};o(h.x0,h.x1,h.z0,h.z1),o(.3,1.7,.5,2.7);let c=[{z0:4.6,z1:5.4},{z0:8,z1:8.8}],u=4.5,d=15.5;for(let g of c)o(u,d,g.z0,g.z1);o(4.5,15.5,11.1,12);let f=En.foods&&En.foods.length?En.foods:i1,m=[{z:c[0].z0,out:-1},{z:c[0].z1,out:1},{z:c[1].z0,out:-1},{z:c[1].z1,out:1}],y=[],v=0;m.forEach((g,p)=>{let C=Math.floor(f.length/4)+(p<f.length%4?1:0),E=(d-u)/Math.max(1,C);for(let P=0;P<C;P++,v++){let R=t+u+E*(P+.5),F=e+g.z;y.push({food:f[v],x:R,z:F,w:E,out:g.out,stand:{x:R,z:F+g.out*.95},yaw:g.out<0?0:Math.PI})}}),Pt.store={room:r,x0:t,x1:t+18,z0:e,z1:e+12,cx:t+18/2,door:{x:a,z:e},entry:{x:a,z:e+1.7},outside:{x:a,z:e-2},counter:{x0:t+h.x0,x1:t+h.x1,z0:e+h.z0,z1:e+h.z1},cashier:{id:"g:cashier",model:"sali_g",x:t+8.6,z:e+.9,yaw:0},pay:{x:t+8.4,z:e+3.35},shopper:{id:"g:shopper",model:"teacher_b",x:t+12.5,z:e+10,yaw:Math.PI},rows:c.map(g=>({x0:t+u,x1:t+d,z0:e+g.z0,z1:e+g.z1})),slots:y}}function ku(){let n=(t,e,i,s)=>({id:t,emoji:e,en:i,he:i,price:s});return[{key:"furniture",title:"\u{1F6CB}\uFE0F \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",sub:"Furniture",color:"#FFB86B",items:[n("bed","\u{1F6CF}\uFE0F","bed",300),n("sofa","\u{1F6CB}\uFE0F","sofa",350),n("table","\u{1F37D}\uFE0F","table",300),n("chair","\u{1FA91}","chair",120),n("armchair","\u{1F4BA}","armchair",200),n("bathtub","\u{1F6C1}","bathtub",400),n("toilet","\u{1F6BD}","toilet",250),n("nightstand","\u{1F5C4}\uFE0F","nightstand",150)]},{key:"decor",title:"\u{1F5BC}\uFE0F \u05E2\u05D9\u05E6\u05D5\u05D1 \u05DC\u05D1\u05D9\u05EA",sub:"Home decor",color:"#C8B6FF",items:[n("picture","\u{1F5BC}\uFE0F","picture",140),n("clock","\u{1F570}\uFE0F","clock",130),n("lamp","\u{1F4A1}","lamp",120),n("rug_heart","\u2764\uFE0F","heart rug",160),n("plant","\u{1FAB4}","plant",90),n("mirror","\u{1FA9E}","mirror",200)]},{key:"toys",title:"\u{1F9F8} \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD",sub:"Toys",color:"#FF8FB1",items:[n("teddy","\u{1F9F8}","teddy bear",150),n("guitar","\u{1F3B8}","guitar",350),n("ball","\u26BD","ball",110),n("piano","\u{1F3B9}","piano",700),n("tv","\u{1F4FA}","TV",500),n("unicorn","\u{1F984}","unicorn",900)]},{key:"homes",title:"\u{1F3E1} \u05D7\u05E0\u05D5\u05EA \u05D1\u05EA\u05D9\u05DD",sub:"Houses for sale",color:"#8EC5FF",items:Vr.map(t=>({id:"layout:"+t.id,layout:t.id,emoji:"\u{1F3E0}",en:t.id,price:t.price||0,tag:t.price?t.price+" \u20AA":"\u2713 free"}))},{key:"garden",title:"\u{1F33B} \u05D2\u05D9\u05E0\u05D4 \u05D5\u05D7\u05D9\u05D5\u05EA",sub:"Garden & pets",color:"#9BE38F",items:[n("tree","\u{1F333}","tree",400),n("flower","\u{1F33B}","flower",90),n("cat","\u{1F431}","cat",600),n("dog","\u{1F436}","dog",600),n("fountain","\u26F2","fountain",700),n("butterfly","\u{1F98B}","butterfly",120)]}]}var Vu=n=>n<=Ss;function Hu(n,t,e,i,s,r,a,o){Ft.push({x0:t,x1:t+i,z0:e,z1:e+s,garden:!1,kind:15,house:o,shop:!0,wall:a.wall||"#FFF6FB"});let h=Ft.length-1,c=r==="N"?1:-1,u=r==="N"?e:e+s,d=D=>t+D,f=D=>u+c*D,m=(D,et)=>({x:d(D),z:f(et)}),y=D=>c>0?D:Math.PI-D,v=(D,et,it,U)=>bs.push({x0:d(D),x1:d(et),z0:Math.min(f(it),f(U)),z1:Math.max(f(it),f(U))}),g=t+3;Ve.push({a:h,b:n,axis:"z",c:u,p:g}),Mn[`${h}${r}`]=[t+9,t+12.5],Mn[`${h}E`]=e+s/2;let p={x0:6.5,x1:10,z0:1.6,z1:2.4};v(p.x0,p.x1,p.z0,p.z1),v(.3,1.7,.5,2.7);let C=a.items||[],E=[4.6,7.6,10.4],P=Math.max(1,Math.ceil(C.length/E.length)),R=3.6,I=(i-1.6-R)/P,k=Math.min(1.5,I-.45),tt=C.map((D,et)=>{let it=Math.floor(et/P),U=et%P,Y=R+I*(U+.5),j=E[it];return v(Y-k/2,Y+k/2,j-k/2,j+k/2),Ie(xe({item:D},m(Y,j)),{w:I,size:k,stand:m(Y,j-k/2-.75),yaw:y(0),rot:c>0?2:0})}),w={key:a.key,title:a.title,sub:a.sub,color:a.color||"#FFB86B",house:o,room:h,face:r,f:c,x0:t,x1:t+i,z0:e,z1:e+s,cx:t+i/2,door:{x:g,z:u},entry:m(3,1.7),outside:m(3,-2),counter:{x0:d(p.x0),x1:d(p.x1),z0:Math.min(f(p.z0),f(p.z1)),z1:Math.max(f(p.z0),f(p.z1))},cashier:Ie(xe({id:"s:"+a.key,model:a.cashier||"manager_b"},m(8.6,.9)),{yaw:y(0)}),pay:m(8.4,3.35),carts:[0,1,2].map(D=>m(1,1+D*.45)),spots:tt};Pt.goods.push(w)}var Un=n=>n>=0&&Ft[n]?Ft[n].house:-1,Nt=ha(Ft),Xn={x0:Ne[0].x0,x1:Ne[0].x1,z0:Ne[0].z0,z1:Ne[0].z1},tc={x:(Xn.x0+Xn.x1)/2,z:(Xn.z0+Xn.z1)/2},Nn=3,vn=.16,jn=1.7,Gr=2.3,pr=.16;function Wu(n,t=0){let e=s=>Ft[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function a1(n){let t=Ve.find(e=>e.gate&&e.a===Ne[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function te(n,t){for(let e=0;e<Ft.length;e++){let i=Ft[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Ii(n){let t=Ft[n];return new H((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var mr=[];function Xu(n,t){let e=0;for(let i of mr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function l1(){let n=[];return Ft.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,h=Ve.filter(u=>(u.a===e||u.b===e)&&u.axis===s&&u.c===r&&u.p>a&&u.p<o).map(u=>u.p).sort((u,d)=>u-d),c=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:h,inward:c,lowered:!1,k:1})}}),n}function Yu(n,t,e){let i=Ft[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let c of["S","W","E"])s[c]<s[r]&&(r=c);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),h=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+vn,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-vn,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+vn,z:h,rotY:Math.PI/2}:{side:r,x:i.x1-vn,z:h,rotY:-Math.PI/2}}function qu(n){let t={walls:l1(),wallGroups:[]},e=vs(7),i=tc,s=[],r=Nt;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=d=>d[Math.floor(e()*d.length)];Ft.forEach(d=>{if(!d.street)for(let f=d.x0;f<d.x1;f++)for(let m=d.z0;m<d.z1;m++){let y;d.kind===0?y=a(["#E8B98A","#E2B080","#EDC296"]):d.kind===1?y=(f+m)%2?"#B8C7E0":"#FFFFFF":d.kind===2?y=a(["#D29E6C","#C99463","#D8A673"]):d.kind===3?y=(f+m)%2?"#CDEBFF":"#FFFFFF":d.kind===10?y=a(["#B9C6D8","#B3C0D2","#BECADB"]):d.kind===11?y=(f+m)%2?"#E9E2D6":"#F8F4EC":d.kind===12?y=a(["#D9D3C6","#D3CCBF"]):d.kind===13?y=a(["#F2C48D","#EDBD84","#F5CB97"]):d.kind===14?y=(f+m)%2?"#E6EEF2":"#FFFFFF":d.kind===15?y=a(["#E9D5B5","#E3CDAB","#EEDCBE"]):y=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(f+.5)*16,-3,(m+.5)*16,16,3,16,y])}});let o=[],h=(d,f)=>o.push([d*16,0,f*16,2,11,2,"#FFFFFF"],[d*16,11,f*16,1.4,1.4,1.4,"#F2EEE8"]);for(let d of Ne){let f=d.garden,m=Ft[f],y=Ve.find(P=>(P.a===f||P.b===f)&&!P.gate),v=Ve.find(P=>P.gate&&P.a===f),g=[];if(y){let P=y.axis==="x"?{x:y.c,z:y.p}:{x:y.p,z:y.c},R=y.axis==="x"?{x:y.c===m.x0?1:-1,z:0}:{x:0,z:y.c===m.z0?1:-1},F=v?{x:v.p,z:v.c}:{x:P.x+R.x*(m.x1-m.x0),z:P.z+R.z*(m.z1-m.z0)},I=y.axis==="x"?{x:F.x,z:P.z}:{x:P.x,z:F.z};for(let[k,tt]of[[P,I],[I,F]]){let w=Math.ceil(Math.hypot(tt.x-k.x,tt.z-k.z)/.9);for(let D=0;D<=w;D++)g.push({x:k.x+(tt.x-k.x)*D/Math.max(w,1),z:k.z+(tt.z-k.z)*D/Math.max(w,1)})}g.forEach((k,tt)=>{te(k.x,k.z)!==f&&!(v&&Math.abs(k.z-v.c)<.6)||s.push([k.x*16,-2.8,k.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let p=(P,R)=>g.some(F=>Math.abs(F.x-P)<.8&&Math.abs(F.z-R)<.8),C=(m.x1-m.x0)*(m.z1-m.z0);for(let P=0;P<Math.round(C/5);P++){let R=m.x0+.3+e()*(m.x1-m.x0-.6),F=m.z0+.3+e()*(m.z1-m.z0-.6);p(R,F)||s.push([R*16,0,F*16,1.2,2+e()*2,1.2,"#5CB83A"])}let E=(P,R)=>{let F=te(P,R);return F>=0&&!Ft[F].garden};for(let P of["N","S","W","E"]){let R=P==="N"||P==="S",F=R?m.x0:m.z0,I=R?m.x1:m.z1,k=P==="N"?m.z0:P==="S"?m.z1:P==="W"?m.x0:m.x1,tt=P==="N"?m.z0+.1:P==="S"?m.z1-.1:P==="W"?m.x0+.1:m.x1-.1,w=P==="N"||P==="W"?-.4:.4,D=Y=>R?[Y,tt]:[tt,Y],et=Y=>R?E(Y,tt+w):E(tt+w,Y),it=Ve.filter(Y=>(Y.a===f||Y.b===f)&&Y.axis===(R?"z":"x")&&Y.c===k).map(Y=>Y.p),U=Y=>it.some(j=>Math.abs(Y-j)<.9);for(let Y=F+.5;Y<I;Y+=1){if(et(Y)||U(Y))continue;h(...D(Y));let j=Y+1;if(j<I&&!et(j)&&!U(j)){let[N,V]=D(Y+.5);o.push(R?[N*16,6,V*16,16,1.5,1,"#FFFFFF"]:[N*16,6,V*16,1,1.5,16,"#FFFFFF"])}}}}let c=(d,f)=>Ft.some(m=>d>m.x0-.6&&d<m.x1+.6&&f>m.z0-.6&&f<m.z1+.6);for(let d=0;d<40*Ne.length;d++){let f=Nt.x0-6+e()*(Nt.x1-Nt.x0+12),m=Nt.z0-6+e()*(Gu-Nt.z0+6);c(f,m)||(e()<.5?s.push([f*16,-4,m*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([f*16,-4,m*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}bn>=0&&h1(s,o,e,a);let u=_n(s,{seed:3,jitter:.03});if(u.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),n.add(u),n.add(_n(o,{seed:11,jitter:.03})),bn>=0&&n.add(_1()),t.roofs=[],bn>=0){Ne.forEach((m,y)=>{let v=[],g=m.roof||(y===0?"#F27BA8":"#4A90D9"),p="#"+new Xt(g).multiplyScalar(.85).getHexString();Ft.forEach(E=>{if(E.house!==y||E.garden)return;let P=E.x1-E.x0,R=E.z1-E.z0,F=(E.x0+E.x1)/2,I=(E.z0+E.z1)/2;for(let k=0;k<5;k++){let tt=k*Math.min(P,R)*.11;if(P-tt*2<=.4||R-tt*2<=.4)break;v.push(rt(F,k*.4,I,P+.4-tt*2,.4,R+.4-tt*2,k%2?g:p))}});let C=_n(v,{seed:40+y,jitter:.03});C.position.y=Nn,n.add(C),t.roofs.push({house:y,group:C,k:1})});let d=Pt.office;if(d){let m=d.x1-d.x0,y=d.z1-d.z0,v=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,p=[rt(v,0,g,m+.4,.3,y+.4,"#8796B0"),rt(v,.3,g,m-.6,.06,y-.6,"#A9B6CB")];for(let[E,P,R,F]of[[v,d.z0-.1,m+.4,.2],[v,d.z1+.1,m+.4,.2],[d.x0-.1,g,.2,y+.4],[d.x1+.1,g,.2,y+.4]])p.push(rt(E,.3,P,R,.4,F,"#6F7E99"));p.push(rt(v+6,.3,g+2,2,.8,2,"#C0C7D1"),rt(v-7,.3,g-3,1.4,.5,1.4,"#C0C7D1"));let C=_n(p,{seed:77,jitter:.02});C.position.y=Nn,n.add(C),t.roofs.push({house:Wr,group:C,k:1})}let f=Pt.store;if(f){let m=f.x1-f.x0,y=f.z1-f.z0,v=(f.x0+f.x1)/2,g=(f.z0+f.z1)/2,p=[rt(v,0,g,m+.4,.3,y+.4,"#5CA86A"),rt(v,.3,g,m-.6,.06,y-.6,"#8ACB93")];for(let[R,F,I,k]of[[v,f.z0-.1,m+.4,.2],[v,f.z1+.1,m+.4,.2],[f.x0-.1,g,.2,y+.4],[f.x1+.1,g,.2,y+.4]])p.push(rt(R,.3,F,I,.4,k,"#3F8A4E"));let C=_n(p,{seed:78,jitter:.02});C.position.y=Nn,n.add(C),t.roofs.push({house:Ss,group:C,k:1});let E=new Ae;t.foodPicks=[];let P=new $n({visible:!1});for(let R of f.slots){if(!R.food)continue;let F=x1(R.food),I=Math.min(1,R.w*.8/F.scale.x);F.scale.multiplyScalar(I),F.position.set(R.x,1.62+F.scale.y/2,R.z+R.out*.3),F.userData={kind:"food",id:R.food.id},E.add(F);let k=new ze(new Dn(R.w*.96,1.6,.55),P);k.position.set(R.x,.8,R.z+R.out*.22),k.userData={kind:"food",id:R.food.id},E.add(k),t.foodPicks.push(F,k)}n.add(E)}for(let m of Pt.goods){let y=m.x1-m.x0,v=m.z1-m.z0,g=(m.x0+m.x1)/2,p=(m.z0+m.z1)/2,C="#"+new Xt(m.color).multiplyScalar(.75).getHexString(),E=[rt(g,0,p,y+.4,.3,v+.4,C),rt(g,.3,p,y-.6,.06,v-.6,m.color)];for(let[R,F,I,k]of[[g,m.z0-.1,y+.4,.2],[g,m.z1+.1,y+.4,.2],[m.x0-.1,p,.2,v+.4],[m.x1+.1,p,.2,v+.4]])E.push(rt(R,.3,F,I,.4,k,C));let P=_n(E,{seed:80+m.house,jitter:.02});P.position.y=Nn,n.add(P),t.roofs.push({house:m.house,group:P,k:1})}}return t.wallParent=new Ae,n.add(t.wallParent),t.setWallColors=d=>c1(t,d),t}function c1(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||Ft[e.room].wall||"#FFF1DC",s=[],r=[],a=e.from;for(let f of e.doors)r.push([a,f-jn/2,0,Nn],[f-jn/2,f+jn/2,Gr,Nn]),a=f+jn/2;r.push([a,e.to,0,Nn]);let o=e.c+e.inward*vn/2,h=(f,m,y,v,g,p=vn,C=0,E)=>{let P=m-f;if(P<=0)return;let R=(f+m)/2,F=o+e.inward*C;e.axis==="z"?s.push([R*16,y*16,F*16,P*16,(v-y)*16,p*16,g,E]):s.push([F*16,y*16,R*16,p*16,(v-y)*16,P*16,g,E])};for(let[f,m,y,v]of r)h(f,m,y,v,i),h(f,m,y,Math.min(v,.18),"#FFFFFF",vn+.04,.02),Ft[e.room].kind===3&&h(f,m,y,Math.min(v,1.3),"#9FD8F5",vn+.04,.02),v>=Nn&&h(f,m,Nn-.12,Nn,"#FFFFFF",vn+.02,0);for(let f of e.doors)h(f-jn/2-.12,f-jn/2,0,Gr,"#FFFFFF",vn+.06,.02),h(f+jn/2,f+jn/2+.12,0,Gr,"#FFFFFF",vn+.06,.02),h(f-jn/2-.12,f+jn/2+.12,Gr,Gr+.12,"#FFFFFF",vn+.06,.02);let c=Mn[`${e.room}${e.side}`],u=c==null?[]:Array.isArray(c)?c:[c];for(let f of u)h(f-1.05,f+1.05,1.05,2.55,"#FFFFFF",vn+.06,0),h(f-.9,f+.9,1.2,2.4,"#BDE7FF",vn+.08,0,"glow"),h(f-.04,f+.04,1.2,2.4,"#FFFFFF",vn+.1,0),h(f-.9,f+.9,1.76,1.84,"#FFFFFF",vn+.1,0);let d=_n(s,{seed:e.room*10+e.c,jitter:.015});d.scale.y=e.k,e.group=d,n.wallGroups.push(d),n.wallParent.add(d)}}function Zu(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let h=o.house===r?0:1;o.k+=(h-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Nn+(1-o.k)*4}let a=o=>(n.roofs||[]).some(h=>h.house===Ft[o].house&&h.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let h=o.axis==="z"?t.z:t.x,c=o.axis==="z"?e.z:e.x,u=!s&&(h-o.c)*(c-o.c)<0;o.lowered=u;let d=u?.12:1;o.k+=(d-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function $u(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var rt=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function h1(n,t,e,i){let{x0:s,x1:r,F:a}=Pt.box;for(let c of Pt.roads){let u=Ft[c];n.push(rt((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(c,u,d)=>Pt.lines.some(f=>f!==d&&(f.axis==="x"?Math.abs(u-f.c)<2.6&&c>f.a-.1&&c<f.b+.1:Math.abs(c-f.c)<2.6&&u>f.a-.1&&u<f.b+.1));for(let c of Pt.lines){let u=c.b-c.a,d=(c.a+c.b)/2;c.axis==="x"?n.push(rt(d,-.1,c.c,u,.1,5,"#5B5F6B")):n.push(rt(c.c,-.1,d,5,.1,u,"#5B5F6B"))}for(let c of Pt.lines)for(let u=c.a+1.5;u<c.b-1;u+=3){let[d,f]=c.axis==="x"?[u,c.c]:[c.c,u];o(d,f,c)||n.push(c.axis==="x"?rt(d,0,f,1.4,.02,.18,"#FFFFFF"):rt(d,0,f,.18,.02,1.4,"#FFFFFF"))}for(let c of Pt.lines.filter(u=>u.axis==="z"))for(let u of Pt.lines.filter(d=>d.axis==="x")){let d=c.c,f=u.c;if(!(d<u.a-2.6||d>u.b+2.6||f<c.a-2.6||f>c.b+2.6))for(let m=-2;m<=2;m++){for(let y of[-4.2,4.2])f+y>c.a&&f+y<c.b&&n.push(rt(d+m*.9,0,f+y,.5,.02,1.6,"#FFFFFF"));for(let y of[-4.2,4.2])d+y>u.a&&d+y<u.b&&n.push(rt(d+y,0,f+m*.9,1.6,.02,.5,"#FFFFFF"))}}for(let c=Math.floor(s)+.5;c<r;c+=1)te(c,a-.5)>=0||t.push(rt(c,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let c of Pt.lines)for(let u=c.a+4;u<c.b-2;u+=11)for(let d of[-1,1]){let[f,m]=c.axis==="x"?[u,c.c+d*3.6]:[c.c+d*3.6,u];if(o(f,m,null)||te(f,m)<0||!Ft[te(f,m)].street)continue;let[y,v]=c.axis==="x"?[0,-d*.35]:[-d*.35,0];t.push(rt(f,0,m,.16,3.2,.16,"#59606E"),rt(f+y,3.2,m+v,c.axis==="x"?.3:.7,.12,c.axis==="x"?.7:.3,"#59606E"),rt(f+y*1.6,3.08,m+v*1.6,.36,.14,.36,"#FFF3B0","glow"))}d1(n,t,e,i);for(let c of Pt.buildings)p1(c,t,e);Pt.store&&m1(n,t);for(let c of Pt.goods)g1(t,c);let h=Nt;for(let c=0;c<160;c++){let u=h.x0-14+e()*(h.x1-h.x0+28),d=h.z0-14+e()*(h.z1-h.z0+28);if(te(u,d)>=0||u1(u,d,1.5)||Pt.buildings.some(m=>Math.abs(u-m.x)<m.w/2+1.5&&Math.abs(d-m.z)<m.d/2+1.5)||d>h.z0-2&&d<a&&u>h.x0&&u<h.x1)continue;let f=1.2+e()*1.2;n.push(rt(u,0,d,.3,f,.3,"#8B5A2B"),rt(u,f,d,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var u1=(n,t,e)=>Ft.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function d1(n,t,e,i){let s=Ft[Pt.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(rt(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let y=0;y<120;y++)n.push(rt(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=Ve.filter(y=>y.a===Pt.park);n.push(rt(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),rt(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let y of["N","S","W","E"]){let v=y==="N"||y==="S",g=v?s.x0:s.z0,p=v?s.x1:s.z1,C=y==="N"?s.z0:y==="S"?s.z1:y==="W"?s.x0:s.x1,E=C+(y==="N"||y==="W"?.15:-.15),P=o.filter(R=>R.axis===(v?"z":"x")&&R.c===C).map(R=>R.p);for(let R=g+.5;R<p;R+=1){if(P.some(k=>Math.abs(R-k)<1.4))continue;let[F,I]=v?[R,E]:[E,R];t.push(rt(F,0,I,v?1.02:.3,.55,v?.3:1.02,"#3E9B45"))}}let h=Pt.pond;n.push(rt((h.x0+h.x1)/2,-.1,(h.z0+h.z1)/2,h.x1-h.x0,.14,h.z1-h.z0,"#C9B79C")),n.push(rt((h.x0+h.x1)/2,-.06,(h.z0+h.z1)/2,h.x1-h.x0-.6,.14,h.z1-h.z0-.6,"#6EC6FF","glow")),n.push(rt(h.x0+2.5,.05,h.z0+3,.6,.3,.4,"#FFD43B"),rt(h.x0+2.75,.3,h.z0+3,.3,.25,.3,"#FFD43B")),n.push(rt(h.x1-2,.05,h.z1-2.5,1.4,.06,1.4,"#4CB050"));let c=Pt.play;n.push(rt((c.x0+c.x1)/2,-.05,(c.z0+c.z1)/2,c.x1-c.x0,.08,c.z1-c.z0,"#F2D7A0"));let u=c.x0+1.8,d=c.z0+2;t.push(rt(u,0,d,1.2,1.6,1.2,"#FF5C9A"),rt(u,1.6,d,1.4,.15,1.4,"#FFD43B"),rt(u,1.75,d,.1,.8,.1,"#FFFFFF"));for(let y=0;y<6;y++)t.push(rt(u+.9+y*.42,1.45-y*.27,d,.45,.12,.8,"#3FA9F5"));let f=c.x1-2.2,m=c.z1-2;t.push(rt(f-1.6,0,m,.15,2.2,.15,"#8E6CFF"),rt(f+1.6,0,m,.15,2.2,.15,"#8E6CFF"),rt(f,2.2,m,3.4,.15,.15,"#8E6CFF"));for(let y of[-.7,.7])t.push(rt(f+y,.6,m,.6,.08,.35,"#FF8A3D"),rt(f+y-.25,.68,m,.03,1.5,.03,"#59606E"),rt(f+y+.25,.68,m,.03,1.5,.03,"#59606E"));for(let[y,v]of Pt.trees)t.push(rt(y,0,v,.4,1.8,.4,"#8B5A2B"),rt(y,1.6,v,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),rt(y,3.2,v,1.4,.8,1.4,"#5CC23A"));for(let[y,v]of Pt.benches)t.push(rt(y,.35,v,2,.12,.6,"#C88A54"),rt(y,.47,v-.28,2,.5,.1,"#C88A54"),rt(y-.85,0,v,.12,.35,.5,"#59606E"),rt(y+.85,0,v,.12,.35,.5,"#59606E"))}function f1(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,h,c]of i)for(let u=.3;u<16&&u<r;u+=.5){let d=te(n.x+o*(c+u),n.z+h*(c+u));if(d>=0&&Ft[d].street){r=u,s=a;break}}return s}function p1(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(rt(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(rt(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Xt(n.color).multiplyScalar(.8).getHexString()));let o=f1(n);n.face=o;let h=(u,d,f)=>{if(u==="S"||u==="N"){let m=n.z+(u==="S"?a+.03:-a-.03);t.push(rt(n.x+d,f,m,.9,.9,.08,"#BDE7FF","glow"))}else{let m=n.x+(u==="E"?r+.03:-r-.03);t.push(rt(m,f,n.z+d,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let d=u*2.2+1;for(let f of["S","N","E","W"]){let m=f==="S"||f==="N"?n.w:n.d,y=Math.max(1,Math.floor((m-1)/2.2));for(let v=0;v<y;v++){let g=-m/2+m/y*(v+.5);u===0&&f===o&&Math.abs(g)<1.6||h(f,g,d)}}}let c=(u,d,f)=>{o==="S"||o==="N"?t.push(rt(n.x,0,n.z+(o==="S"?a+.06:-a-.06),u,d,.12,f)):t.push(rt(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,d,u,f))};if(n.kind==="fire"?c(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?c(1.4,1.8,"#59606E"):c(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let u=n.z+(o==="S"?a+.5:-a-.5);for(let d=0;d<6;d++)t.push(rt(n.x-1.5+d*.6,2.15,u,.6,.12,1,d%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(rt(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(rt(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),rt(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(rt(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),rt(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(o==="S"?a+3:-a-3);t.push(rt(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let d of[-3,3])t.push(rt(n.x+d,0,u,.3,2.6,.3,"#DDDDDD"),rt(n.x+d+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function m1(n,t){let e=Pt.store,i=e.counter,s=(i.x0+i.x1)/2,r=(i.z0+i.z1)/2,a=i.x1-i.x0,o=i.z1-i.z0;t.push(rt(s,0,r,a,.92,o,"#8E6CFF"),rt(s,.92,r,a+.1,.06,o+.1,"#FFFFFF")),t.push(rt(s+.6,.98,r,a-1.6,.03,o-.2,"#3A3A44"));let h=i.x0+.6;t.push(rt(h,.98,r,.55,.22,.45,"#59606E"),rt(h,1.2,r+.05,.42,.3,.06,"#59606E"),rt(h,1.24,r+.09,.34,.22,.02,"#BDE7FF","glow")),t.push(rt(s,2.35,r-.2,1.6,.4,.06,"#FFD43B"),rt(s-.5,2.75,r-.2,.04,.45,.04,"#59606E"),rt(s+.5,2.75,r-.2,.04,.45,.04,"#59606E"));for(let d=0;d<3;d++)Ju(t,e.x0+1,e.z0+1+d*.45);for(let d of e.rows){let f=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,y=d.x1-d.x0,v=d.z1-d.z0;t.push(rt(f,0,m,y,.12,v,"#59606E"),rt(f,0,m,y,1.6,.1,"#E8E0D0"));for(let g of[.5,.95])t.push(rt(f,g,m,y,.05,v,"#FFFFFF"));t.push(rt(d.x0+.05,0,m,.1,1.6,v,"#59606E"),rt(d.x1-.05,0,m,.1,1.6,v,"#59606E"))}for(let d of e.slots){if(!d.food)continue;let f=s1[d.food.id]||"#C0C7D1",m="#"+new Xt(f).multiplyScalar(.82).getHexString(),y=Math.max(2,Math.floor((d.w-.3)/.3));for(let v of[.12,.55,1])for(let g=0;g<y;g++){let p=d.x-(y-1)*.3/2+g*.3;t.push(rt(p,v,d.z+d.out*.22,.24,.24,.24,(g+Math.round(v*10))%2?f:m))}t.push(rt(d.x,.47,d.z+d.out*.39,d.w-.1,.08,.03,f))}let c=(e.rows[0].x0+e.rows[0].x1)/2,u=e.rows[0].x1-e.rows[0].x0;t.push(rt(c,0,e.z1-.45,u,.95,.85,"#DDF3FF"),rt(c,.95,e.z1-.45,u-.1,.04,.75,"#BDE7FF","glow"));for(let d=e.rows[0].x0+1;d<e.rows[0].x1;d+=1.4)t.push(rt(d,.99,e.z1-.45,.6,.12,.4,["#FF8FB1","#8EC5FF","#FFE28A"][Math.round(d)%3]));for(let d=0;d<6;d++)t.push(rt(e.door.x-1.5+d*.6,2.4,e.z0-.5,.6,.12,1,d%2?"#FFFFFF":"#5CC26F"))}function g1(n,t){let e=t.counter,i=t.f,s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,a=e.x1-e.x0,o=e.z1-e.z0;n.push(rt(s,0,r,a,.92,o,t.color),rt(s,.92,r,a+.1,.06,o+.1,"#FFFFFF"));let h=e.x0+.6;n.push(rt(h,.98,r,.55,.22,.45,"#59606E"),rt(h,1.2,r+.05*i,.42,.3,.06,"#59606E"),rt(h,1.24,r+.09*i,.34,.22,.02,"#BDE7FF","glow")),n.push(rt(s,2.35,r-.2*i,1.6,.4,.06,"#FFD43B"));for(let c of t.carts)Ju(n,c.x,c.z);for(let c of t.spots)n.push(rt(c.x,0,c.z,c.size,.15,c.size,"#FFFFFF"),rt(c.x,0,c.z,c.size+.06,.05,c.size+.06,t.color));for(let c=0;c<6;c++)n.push(rt(t.door.x-1.5+c*.6,2.4,t.door.z-.5*i,.6,.12,1,c%2?"#FFFFFF":t.color))}function Ju(n,t,e){n.push(rt(t,.42,e,.55,.38,.75,"#C8D0DA"),rt(t,.46,e,.47,.32,.67,"#E9EDF2")),n.push(rt(t,.8,e-.42,.55,.05,.05,"#E53935"));for(let[i,s]of[[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]])n.push(rt(t+i,0,e+s,.08,.12,.08,"#3A3A44"))}function x1(n){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=220,t.height=150,e.fillStyle="rgba(255,255,255,0.96)";let i=20;e.beginPath(),e.moveTo(i,0),e.arcTo(t.width,0,t.width,t.height,i),e.arcTo(t.width,t.height,0,t.height,i),e.arcTo(0,t.height,0,0,i),e.arcTo(0,0,t.width,0,i),e.closePath(),e.fill(),e.strokeStyle="#FFB300",e.lineWidth=6,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font="50px sans-serif",e.fillText(n.emoji||"",t.width/2,36),e.fillStyle="#3A2A4D",e.font="bold 36px sans-serif",e.fillText(n.en||n.id,t.width/2,86,t.width-16),e.fillStyle="#E8590C",e.font="bold 28px sans-serif",e.fillText(n.tag||n.price+" \u20AA",t.width/2,124,t.width-16);let s=new Kn(t);s.colorSpace=$e;let r=new li(new Jn({map:s,depthWrite:!1}));return r.scale.set(.7*(t.width/t.height),.7,1),r}function Es(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let h=new Kn(e);h.colorSpace=$e;let c=new li(new Jn({map:h,depthWrite:!1})),u=t?1.5:1;return c.scale.set(u*e.width/e.height,u,1),c}function _1(){let n=new Ae;for(let r of Ne){if(!r.name)continue;let a=a1(Ne.indexOf(r)),o=Es(r.name);o.position.set(a?a.x:(r.x0+r.x1)/2,2.6,Gu+.3),n.add(o)}for(let r of Pt.buildings){if(!r.sign)continue;let a=r.kind==="shop"||r.kind==="school",o=Es(r.sign,r.sub||(a&&!/מכולת|דואר|קפה|גלידריה/.test(r.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));o.position.set(r.x,r.top+1.3,r.z),n.add(o)}let t=Pt.office;if(t){let r=Es("\u{1F4BC} \u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u05E2\u05D5\u05D1\u05D3\u05D9\u05DD = \u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD \u2B50");r.position.set(t.cx,Nn+1.6,(t.z0+t.z1)/2),n.add(r),t.sign=r;let a=Ft[t.mine],o=Es(En.office||"\u{1F4BC} \u05D4\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05D9");o.scale.multiplyScalar(.7),o.position.set((a.x0+a.x1)/2,2.55,a.z0+.4),n.add(o),t.mineSign=o}let e=Pt.store;if(e){let r=Es("\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","Grocery store");r.position.set(e.cx,Nn+1.6,(e.z0+e.z1)/2),n.add(r),e.sign=r}for(let r of Pt.goods){let a=Es(r.title,r.sub);a.position.set(r.cx,Nn+1.6,(r.z0+r.z1)/2),n.add(a),r.sign=a}let i=Ft[Pt.park],s=Es("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return s.position.set((i.x0+i.x1)/2,3,i.z0+.5),n.add(s),n}var yr=.3,sn=.25,Ce=0,vi=0,ws=Nt.x0,As=Nt.z0;function ec(n,t,e,i){ws=Math.max(Nt.x0,Math.floor(n)),As=Math.max(Nt.z0,Math.floor(t)),Ce=Math.round((Math.min(Nt.x1,Math.ceil(e))-ws)/sn),vi=Math.round((Math.min(Nt.z1,Math.ceil(i))-As)/sn)}ec(Nt.x0,Nt.z0,Nt.x1,Nt.z1);var ju=[];Ft.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=Ve.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||jn)/2}));ju.push(Ie(xe({},i),{doors:s}))}});function Qu(n,t,e){if(n<Nt.x0+e+pr||n>Nt.x1-e-pr||t<Nt.z0+e+pr||t>Nt.z1-e-pr||te(n,t)<0)return!0;for(let i of ju){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=pr+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of bs)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var _r=Math.round((Nt.x1-Nt.x0)/sn),nc=Math.round((Nt.z1-Nt.z0)/sn),Xr=null;function td(){if(Xr)return Xr;Xr=new Uint8Array(_r*nc);for(let n=0;n<nc;n++)for(let t=0;t<_r;t++)Xr[n*_r+t]=Qu(Nt.x0+(t+.5)*sn,Nt.z0+(n+.5)*sn,yr)?1:0;return Xr}function ic(n,t,e){if(e!==yr)return Qu(n,t,e);let i=Math.floor((n-Nt.x0)/sn),s=Math.floor((t-Nt.z0)/sn);return i<0||s<0||i>=_r||s>=nc?!0:td()[s*_r+i]===1}function sc(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function rc(n,t){let e=n,i=yr;return{blocked:(a,o)=>{if(ic(a,o,i))return!0;for(let h of e)if(sc(a,o,h,i))return!0;for(let h of t)if((h.x-a)**2+(h.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(ic(a,o,i))return!0;for(let h of e)if(sc(a,o,h,i))return!0;return!1},others:t,boxes:e}}var ts=n=>ws+(n+.5)*sn,es=n=>As+(n+.5)*sn,gr=n=>Math.min(Ce-1,Math.max(0,Math.floor((n-ws)/sn))),xr=n=>Math.min(vi-1,Math.max(0,Math.floor((n-As)/sn)));function y1(n){let t=new Uint8Array(Ce*vi),e=td(),i=Math.round((ws-Nt.x0)/sn),s=Math.round((As-Nt.z0)/sn);for(let o=0;o<vi;o++){let h=(s+o)*_r+i;for(let c=0;c<Ce;c++)t[o*Ce+c]=e[h+c]}let r=yr,a=(o,h,c,u,d)=>{let f=Math.max(0,Math.floor((o-ws)/sn)),m=Math.min(Ce-1,Math.floor((c-ws)/sn)),y=Math.max(0,Math.floor((h-As)/sn)),v=Math.min(vi-1,Math.floor((u-As)/sn));for(let g=y;g<=v;g++)for(let p=f;p<=m;p++)d(ts(p),es(g))&&(t[g*Ce+p]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(h,c)=>sc(h,c,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(h,c)=>(o.x-h)**2+(o.z-c)**2<(2*r)**2);return t}function v1(n,t){let e=new Float64Array(Ce*vi).fill(1/0),i=new Int32Array(Ce*vi).fill(-1),s=[],r=(h,c)=>{s.push([c,h]);let u=s.length-1;for(;u>0;){let d=u-1>>1;if(s[d][0]<=s[u][0])break;[s[d],s[u]]=[s[u],s[d]],u=d}},a=()=>{let h=s[0],c=s.pop();if(s.length){s[0]=c;let u=0;for(;;){let d=2*u+1,f=d+1,m=u;if(d<s.length&&s[d][0]<s[m][0]&&(m=d),f<s.length&&s[f][0]<s[m][0]&&(m=f),m===u)break;[s[m],s[u]]=[s[u],s[m]],u=m}}return h};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[h,c]=a();if(h>e[c])continue;let u=c%Ce,d=c/Ce|0;for(let[f,m,y]of o){let v=u+f,g=d+m;if(v<0||g<0||v>=Ce||g>=vi)continue;let p=g*Ce+v;if(n[p]||f&&m&&(n[d*Ce+v]||n[g*Ce+u]))continue;let C=h+y;C<e[p]&&(e[p]=C,i[p]=c,r(p,C))}}return{dist:e,prev:i}}function M1(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let h=o/a;if(n.blocked(t+(i-t)*h,e+(s-e)*h))return!1}return!0}function ed(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,h=Math.min(e,s)-7,c=Math.max(e,s)+7;if(a>Nt.x0||h>Nt.z0||o<Nt.x1||c<Nt.z1){ec(a,h,o,c);let d=Ku(n,t,e,i,s);if(d)return d}return ec(Nt.x0,Nt.z0,Nt.x1,Nt.z1),Ku(n,t,e,i,s)}function Ku(n,t,e,i,s){let r=y1(n),a=xr(e)*Ce+gr(t),o=[];if(r[a]){let p=-1,C=1/0;for(let E=Math.max(0,xr(e)-4);E<=Math.min(vi-1,xr(e)+4);E++)for(let P=Math.max(0,gr(t)-4);P<=Math.min(Ce-1,gr(t)+4);P++){let R=E*Ce+P,F=(ts(P)-t)**2+(es(E)-e)**2;!r[R]&&F<C&&!ic((ts(P)+t)/2,(es(E)+e)/2,.05)&&(C=F,p=R)}if(p<0)return null;a=p,o.push({x:ts(a%Ce),z:es(a/Ce|0)})}let{dist:h,prev:c}=v1(r,a),u=xr(s)*Ce+gr(i),d={x:i,z:s};if(r[u]||n.blocked(i,s)){let p=-1,C=1/0,E=2.6,P=te(i,s),R=Math.ceil(E/sn);for(let F=Math.max(0,xr(s)-R);F<=Math.min(vi-1,xr(s)+R);F++)for(let I=Math.max(0,gr(i)-R);I<=Math.min(Ce-1,gr(i)+R);I++){let k=F*Ce+I,tt=(ts(I)-i)**2+(es(F)-s)**2;tt<=E*E&&h[k]<1/0&&tt<C&&te(ts(I),es(F))===P&&(C=tt,p=k)}if(p<0)return null;u=p,d={x:ts(u%Ce),z:es(u/Ce|0)}}else if(h[u]===1/0)return null;let f=[];for(let p=u;p>=0&&p!==a;p=c[p])f.unshift({x:ts(p%Ce),z:es(p/Ce|0)});f.length?f[f.length-1]=d:f.push(d);let m=o.length?o[0]:{x:t,z:e},y=[],v=m,g=0;for(;g<f.length;){let p=g;for(let C=f.length-1;C>g;C--)if(M1(n,v.x,v.z,f[C].x,f[C].z)){p=C;break}y.push(f[p]),v=f[p],g=p+1}return o.concat(y)}var di=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function E1(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(di(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(di(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(di(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(di(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(di(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),di(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(di(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(di(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),di(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(di(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),di(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:_n(s,{seed:n.length*7,jitter:.02}),L:e}}function ua(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function nd(n){if(bn<0||!Pt.ring)return{update(){},cars:[]};let t=Pt.ring,e=1.25,i=(m,y)=>({x:m,z:y}),s=ua([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=ua([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Pt.lines[4],o=Pt.lines[5],h=ua([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),c=ua([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),d=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[h,.1,"#FF9F43"],[c,.3,"#8E6CFF"],[c,.8,"#FFFFFF"]].map(([m,y,v,g])=>{let{g:p,L:C}=E1(v,g);return n.add(p),{loop:m,d:m.total*y,speed:0,max:g?3.2:4.5,g:p,L:C}});function f(m,y){for(let v of d){let g=v.loop.at(v.d),p=!1;for(let F of y){let I=F.x-g.x,k=F.z-g.z,tt=I*g.dx+k*g.dz,w=Math.abs(I*g.dz-k*g.dx);if(tt>0&&tt<v.L/2+2.2&&w<1.3){p=!0;break}}for(let F of d){if(F===v||F.loop!==v.loop)continue;let I=((F.d-v.d)%v.loop.total+v.loop.total)%v.loop.total;if(I>0&&I<(v.L+F.L)/2+2){p=!0;break}}let C=p?0:v.max;v.speed+=(C-v.speed)*Math.min(1,m*(p?6:1.5)),v.d+=v.speed*m;let E=v.loop.at(v.d);v.g.position.set(E.x,0,E.z);let R=Math.atan2(E.dx,E.dz)-v.g.rotation.y;R=Math.atan2(Math.sin(R),Math.cos(R)),v.g.rotation.y+=R*Math.min(1,m*8)}}return{update:f,cars:d}}var Li=[{id:"twinkle",name:"\u05DB\u05D5\u05DB\u05D1 \u05E7\u05D8\u05DF",emoji:"\u2B50",bpm:110,notes:"C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2"},{id:"yonatan",name:"\u05D9\u05D5\u05E0\u05EA\u05DF \u05D4\u05E7\u05D8\u05DF",emoji:"\u{1F333}",bpm:132,notes:"G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4"},{id:"birthday",name:"\u05D9\u05D5\u05DD \u05D4\u05D5\u05DC\u05D3\u05EA \u05E9\u05DE\u05D7",emoji:"\u{1F382}",bpm:100,notes:"G4:0.75 G4:0.25 A4 G4 C5 B4:2 G4:0.75 G4:0.25 A4 G4 D5 C5:2 G4:0.75 G4:0.25 G5 E5 C5 B4 A4:2 F5:0.75 F5:0.25 E5 C5 D5 C5:3"},{id:"joy",name:"\u05E9\u05D9\u05E8 \u05D4\u05E9\u05DE\u05D7\u05D4",emoji:"\u{1F60A}",bpm:120,notes:"E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2 D4 D4 E4 C4 D4 E4:0.5 F4:0.5 E4 C4 D4 E4:0.5 F4:0.5 E4 D4 C4 D4 G3:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2"},{id:"jacques",name:"\u05D4\u05D0\u05DD \u05D0\u05EA\u05D4 \u05D9\u05E9\u05DF",emoji:"\u{1F514}",bpm:120,notes:"C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2"},{id:"farm",name:"\u05DC\u05D3\u05D5\u05D3 \u05DE\u05E9\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05D7\u05D5\u05D5\u05D4",emoji:"\u{1F42E}",bpm:130,notes:"G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R D4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R"}],b1={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function S1(n){let[t,e]=n.split(":"),i=e?parseFloat(e):1;if(t==="R")return{f:0,b:i};let s=b1[t[0]]+(t[1]==="#"?1:0),a=12*(parseInt(t[t.length-1],10)+1)+s;return{f:440*Math.pow(2,(a-69)/12),b:i}}for(let n of Li)n.seq=n.notes.trim().split(/\s+/).map(S1);var Je=null,da=null;function fa(){try{if(!Je){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;Je=new n;let t=Je.createDynamicsCompressor();da=Je.createGain(),da.gain.value=.5,da.connect(t),t.connect(Je.destination),document.addEventListener("visibilitychange",()=>{Je&&(document.hidden?Je.suspend():Je.resume())})}Je.state==="suspended"&&!document.hidden&&Je.resume()}catch(n){Je=null}}function w1(n,t,e){let i=Math.min(1.6,e+.5),s=Je.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.5,t+.012),s.gain.exponentialRampToValueAtTime(.18,t+.25),s.gain.exponentialRampToValueAtTime(1e-4,t+i);let r=Je.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(8e3,n*8),t),r.frequency.exponentialRampToValueAtTime(Math.max(400,n*2),t+i),s.connect(r),r.connect(da);for(let[a,o,h]of[[1,"triangle",.9],[2,"sine",.25],[.5,"sine",.3]]){let c=Je.createOscillator();c.type=o,c.frequency.value=n*a;let u=Je.createGain();u.gain.value=h,c.connect(u),u.connect(s),c.start(t),c.stop(t+i+.05)}}function id(n){let t={tune:n,i:0,next:0,hits:0,pending:[]};return t.setTune=e=>{t.tune=(e%Li.length+Li.length)%Li.length,t.i=0,t.next=Je?Je.currentTime+.15:0,t.pending=[]},t.step=()=>{if(!Je||Je.state!=="running")return 0;let e=Je.currentTime;t.next<e&&(t.next=e+.05);let i=Li[t.tune],s=60/i.bpm;for(;t.next<e+.25;){if(t.i>=i.seq.length){t.i=0,t.next+=s*2;continue}let a=i.seq[t.i++];a.f&&(w1(a.f,t.next,a.b*s),t.pending.push(t.next)),t.next+=a.b*s}let r=0;for(;t.pending.length&&t.pending[0]<=e;)t.pending.shift(),r++;return r},t}var Yn=new URLSearchParams(location.search),vr=Yn.get("thumb"),sd=window.Android,rd={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),Ts.items=Ts.items.map(t=>t.id===n?Ie(xe({},t),{inRoom:!1}):t),ns.setState(JSON.stringify(Ts))},onTapBuddy(n){ns.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onShop(n,t){console.log("shop",n,t)},onGoods(n,t,e){console.log("goods",n,t,e)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){ns.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")},onWork(n,t){console.log("work",n,t),t==="boss"&&setTimeout(()=>ns.bossSays("\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1! \u05D4\u05D9\u05D5\u05DD \u05DE\u05EA\u05DB\u05D5\u05E0\u05E0\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D1\u05DE\u05D3\u05E2\u05D9\u05DD \u{1F52C} \u05DC\u05DA \u05DC\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05DA","desk",n),300),t==="boss-out"&&setTimeout(()=>ns.bossSays("\u05DC\u05D4\u05EA\u05E8\u05D0\u05D5\u05EA! \u{1F44B}","",n),300)}},Fe={};for(let n of Object.keys(rd))Fe[n]=(...t)=>{try{return sd?sd[n](...t):rd[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var Bn;try{Bn=new hr({antialias:!0,alpha:!!vr,preserveDrawingBuffer:!!vr})}catch(n){Bn=new hr({antialias:!1})}Bn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Bn.shadowMap.enabled=!0;Bn.shadowMap.type=kl;document.body.appendChild(Bn.domElement);var We=new Ko,hn=new Pn(42,1,.3,600);We.add(new ta(16777215,13214586,1.5));var Ye=new ea(16777215,1.9);Ye.castShadow=!0;Ye.shadow.mapSize.set(vr?1024:2048,vr?1024:2048);Ye.shadow.bias=-8e-4;Ye.shadow.normalBias=.02;We.add(Ye,Ye.target);function ac(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;Bn.setSize(n,t,!1),Bn.domElement.style.width=n+"px",Bn.domElement.style.height=t+"px",hn.aspect=n/t,hn.updateProjectionMatrix()}window.addEventListener("resize",ac);ac();var zi={};function od(n){if(!zi[n]){let t=Zl[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];zi[n]={boxes:e,bounds:bu(e)}}return zi[n]}var Yr=4/16,Pe=n=>n.model||n.id;function oc(n,t=n){let{boxes:e,bounds:i}=od(n),s=_n(e,{seed:fr(n)}),r=new Ae;if(n==="ball"){let a=new Ae;a.position.y=Yr,s.position.y=-Yr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(vr){let[n,t]=vr.split(":"),e,i;if(n==="item"){e=oc(t);let c=zi[t].bounds,u=yn[t]||{};if(i={w:c.w/16,h:c.h/16,d:c.d/16,cy:u.wall||u.fly?0:c.h/32},u.wall||u.fly){let d=1/0,f=-1/0;zi[t].boxes.forEach(m=>{d=Math.min(d,m[1]),f=Math.max(f,m[1]+m[4])}),i.cy=(d+f)/32,i.h=(f-d)/16}}else{let c=Jl(t),u=Yn.get("mood")||"happy";if(c.setMood(u),Kl(c,.13,{cheer:u==="cheer"?1:0,sleepy:u==="sleepy"?1:0}),c.root.position.y=0,e=new Ae,e.add(c.root),u==="sleepy"){let d=new Jn({map:ad(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([f,m,y])=>{let v=new li(d);v.position.set(f,m,.2),v.scale.setScalar(y),e.add(v)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}We.add(e);let s=n==="item"?(yn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(hn.fov*Math.PI/360)*.62,h=new H(0,i.cy,0);hn.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),hn.lookAt(h),Ye.position.set(3,8,6),Ye.shadow.camera.left=Ye.shadow.camera.bottom=-3,Ye.shadow.camera.right=Ye.shadow.camera.top=3,Ye.shadow.camera.updateProjectionMatrix(),Bn.setClearColor(0,0),Bn.render(We,hn),window.__thumbDone=!0}else try{C1();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var A1=0,T1=setInterval(()=>{ac(),++A1>20&&clearInterval(T1)},250),ns,Ts;function C1(){We.background=new Xt("#BFE6FF"),We.fog=new Jo("#BFE6FF",45,90);let n=qu(We),t=tc,e=Math.max(Xn.x1-Xn.x0,Xn.z1-Xn.z0),i=Math.max(18,e*.75+2),s=(l,x)=>{Ye.position.set(l+8,30,x+14),Ye.target.position.set(l,0,x)};s(t.x,t.z),Ye.shadow.camera.left=-i,Ye.shadow.camera.right=i,Ye.shadow.camera.top=i,Ye.shadow.camera.bottom=-i,Ye.shadow.camera.near=5,Ye.shadow.camera.far=80,Ye.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Ii(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},h=0,c=null,u=nd(We),d=bn>=0&&Pt.store?Pt.store:null,f=d?{x:d.pay.x,z:d.pay.z,door:{x:d.cashier.x,z:d.cashier.z}}:null,m=l=>d&&Un(te(l.holder.position.x,l.holder.position.z))===Ss,y=bn>=0?Pt.goods:[],v=l=>y.find(x=>x.house===Un(te(l.holder.position.x,l.holder.position.z)))||null,g=l=>y.find(x=>x.key===l)||null,p=bn>=0&&Pt.office?Pt.office:null,C=Math.max(34,Math.max(Nt.x1-Nt.x0,Nt.z1-Nt.z0)*1.05),E=!1;function P(){let l=Math.cos(a.pitch);hn.position.set(a.target.x+Math.sin(a.yaw)*l*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*l*a.dist),hn.lookAt(a.target)}function R(l,x){h=l,E=!1,o.target.copy(Ii(l)).setY(.6),o.dist=Ft[l].street?20:Ft[l].garden?17:12.5,x&&(a.target.copy(o.target),a.dist=o.dist)}let F=new Map,I=new Ae;We.add(I);function k(l){let x=Ft[l.room]||Ft[0],_=yn[Pe(l)]||{},M=Ne[Un(l.room)]?Ne[Un(l.room)].first:0,b=l.id.replace(/^o:/,"")===Pe(l)&&Wu(Pe(l),M);if(b&&te(b.x,b.z)===l.room)return b;let z=Math.min(1,Math.max(0,(l.x||0)/.85)),T=Math.min(1,Math.max(0,(l.y||0)/.85)),X=vs(fr(l.id));if(_.small&&tt(l.room)){let jt=tt(l.room);return{x:jt.x0+.3+X()*(jt.x1-jt.x0-.6),z:jt.z0+.3+X()*(jt.z1-jt.z0-.6)}}if(_.wall&&!x.garden)return{x:x.x0+1+z*6,z:x.z0+.2};let Et=x.x0+1+z*(x.x1-x.x0-2),Rt=x.z0+1.3+Math.max(0,(T-.4)/.6)*(x.z1-x.z0-2.3);return{x:Et,z:Rt}}let tt=l=>mr.find(x=>x.room===l);function w(l,x){let _=zi[l]?zi[l].bounds:od(l).bounds,M=_.w/32,b=_.d/32;return x%2?{hx:b,hz:M}:{hx:M,hz:b}}function D(l){let{obj:x,data:_}=l,M=yn[Pe(_)]||{},b=_.gx,z=_.gz;if(b==null||z==null||isNaN(b)||isNaN(z)){let ct=k(_);b=ct.x,z=ct.z}let T=te(b,z);T<0&&(T=_.room||0),l.room=T;let X=Ft[T];if(M.wall&&!X.garden){let ct=Yu(T,b,z);x.position.set(ct.x,1.85,ct.z),x.rotation.y=ct.rotY,l.wall=$u(n,T,ct.side),l.x=ct.x,l.z=ct.z}else{let{hx:ct,hz:Et}=w(Pe(_),_.rot||0);b=Math.min(X.x1-ct-.17,Math.max(X.x0+ct+.17,b)),z=Math.min(X.z1-Et-.17,Math.max(X.z0+Et+.17,z)),X.x1-X.x0<ct*2+.34&&(b=(X.x0+X.x1)/2);let Rt=X.garden&&!M.fly?Ve.find(wt=>wt.gate&&wt.a===T):null;Rt&&Math.abs(b-Rt.p)<ct+1&&z+Et>Rt.c-1.4&&(z=Rt.c-1.4-Et);let jt=M.fly||M.wall?1.7:M.small?Xu(b,z):0;x.position.set(b,jt,z),x.rotation.y=(_.rot||0)*Math.PI/2,l.wall=null,l.x=b,l.z=z,l.baseY=jt}}let et=l=>!!(yn[Pe(l)]||{}).surface;function it(){mr.length=0;for(let l of F.values()){let x=yn[Pe(l.data)]||{};if(!x.surface||l.wall)continue;let{hx:_,hz:M}=w(Pe(l.data),l.data.rot||0);mr.push({id:l.data.id,room:l.room,x0:l.x-_,x1:l.x+_,z0:l.z-M,z1:l.z+M,y:x.surface})}}function U(l){let x=mr.find(M=>M.id===l.data.id);if(!x)return[];let _=[];for(let M of F.values()){let b=yn[Pe(M.data)]||{};M===l||!b.small||!(M.baseY>0)||M.x>x.x0&&M.x<x.x1&&M.z>x.z0&&M.z<x.z1&&_.push({rec:M,dx:M.x-l.x,dz:M.z-l.z})}return _}function Y(){for(let l of F.values())(yn[Pe(l.data)]||{}).small&&!(O&&O.rec===l)&&D(l)}function j(l){let x=new Set,_=l.filter(b=>et(b)).concat(l.filter(b=>!et(b))),M=!1;for(let b of _){if(!b.inRoom)continue;!M&&!et(b)&&(it(),M=!0),x.add(b.id);let z=F.get(b.id);if(!z){let T=oc(Pe(b),b.id);I.add(T),z={obj:T,data:b},F.set(b.id,z)}O&&O.rec===z||Qe.has(z)||b.locked&&z.data.locked&&z.x!=null||(z.data=b,D(z))}for(let[b,z]of F)x.has(b)||(I.remove(z.obj),F.delete(b));it()}let N=new Map,V=new Ae;We.add(V);let q=!1,st="";function lt(l,x=Math.random){let _=Ft[l];return new H(_.x0+1.2+x()*(_.x1-_.x0-2.4),0,_.z0+1.6+x()*(_.z1-_.z0-2.8))}function xt(l,x,_){let M=te(l.x,l.z),b=[];if(M>=0&&M!==x){let z={[M]:null},T=[M];for(;T.length;){let Et=T.shift();if(Et===x)break;for(let Rt of Ve){let jt=Rt.a===Et?Rt.b:Rt.b===Et?Rt.a:-1;jt>=0&&!(jt in z)&&(z[jt]={room:Et,door:Rt},T.push(jt))}}let X=[],ct=x;for(;z[ct];)X.unshift({door:z[ct].door,from:z[ct].room,to:ct}),ct=z[ct].room;for(let{door:Et,from:Rt,to:jt}of X){let wt=Ii(Rt),Gt=Ii(jt),De=Et.axis==="z"?new H(Et.p,0,Et.c):new H(Et.c,0,Et.p),_e=Et.axis==="z"?Math.sign(wt.z-Et.c):Math.sign(wt.x-Et.c),Re=-_e,He=(tn,Cn)=>Et.axis==="z"?new H(De.x,0,De.z+Cn*tn):new H(De.x+Cn*tn,0,De.z);b.push(He(.8,_e),De.clone(),He(.8,Re))}}return b.push(_),b}function kt(l){let x=new Set;l.forEach((_,M)=>{x.add(_.id);let b=N.get(_.id);if(!b){let z=Jl(_.model||_.id),T=new Ae;T.add(z.root),T.userData={kind:"char",id:_.id},z.root.traverse(Et=>{Et.userData.charId=_.id}),V.add(T);let X=_.spot?new H(_.spot.x,0,_.spot.z):_.main?Ii(_.room).add(new H(.6,0,1.2)):lt(_.room,vs(fr(_.id)));T.position.copy(X),T.rotation.y=_.yaw!=null?_.yaw:.3,b=Ie(xe({id:_.id},z),{holder:T,room:_.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),N.set(_.id,b);let ct=_.spot?null:St(b,X.x,X.z);ct&&T.position.set(ct.x,0,ct.z),_.still&&(b.stayT=1/0),_.chair&&(b.worker=!0,b.stayT=1/0,Ot(b,_.chair)),_.desk&&p&&Ot(b,p.chair)&&(b.atDesk=!0,b.fromDesk=!0,R(p.mine,!0))}if(b.main=_.main,b.index=M,b.hunger=_.hunger||0,b.guest=!!_.locked,_.town&&(b.town=!0,b.awake=!0),b.room!==_.room){b.room=_.room;let z=te(b.holder.position.x,b.holder.position.z),T=!_.main&&(Ct===b.id||b.stayT>0)||!!b.carrying;if(z!==_.room&&!T){b.task=null,ut(b);let X=_.main?Ii(_.room).add(new H(.6,0,1.2)):lt(_.room),ct=bt(b,X.x,X.z);b.path=ct||xt(b.holder.position,_.room,X),b.goal=null}}});for(let[_,M]of N)!x.has(_)&&!M.town&&(V.remove(M.holder),M.bubble&&M.bubble.remove(),N.delete(_))}function W(l,x,_=!0){let M=N.get(l);M&&(M.awake=!0,M.talk=x,M.talkName=null,M.talkT=3.2,M.cheerT=_?1.6:0)}function at(l,x,_,M=!1){let b=N.get(l);b&&(b.awake=!0,b.talk=_,b.talkName=x||null,b.talkT=Math.max(4.5,Math.min(9,_.length*.12)),b.cheerT=M?1.6:0)}function mt(l){let x=[];for(let M of F.values()){let b=yn[Pe(M.data)]||{};if(M.wall||b.wall||b.fly||b.flat||b.small&&M.baseY>0)continue;let{hx:z,hz:T}=w(Pe(M.data),M.data.rot||0);x.push({x0:M.x-z,x1:M.x+z,z0:M.z-T,z1:M.z+T})}let _=[];for(let M of N.values())M!==l&&_.push({x:M.holder.position.x,z:M.holder.position.z});return rc(x,_)}function Vt(l){return l.map(x=>new H(x.x,0,x.z))}function bt(l,x,_){let M=ed(mt(l),l.holder.position.x,l.holder.position.z,x,_);return M?Vt(M):null}function St(l,x,_){let M=mt(l);if(!M.blocked(x,_))return null;for(let b=.25;b<3;b+=.25)for(let z=0;z<16;z++){let T=x+Math.cos(z/16*Math.PI*2)*b,X=_+Math.sin(z/16*Math.PI*2)*b;if(te(T,X)===te(x,_)&&!M.blocked(T,X))return{x:T,z:X}}return null}let pe=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function It(l){l.path=[],l.goal=null,l.task=null,W(l.id,pe[Math.floor(Math.random()*pe.length)],!1),l.shakeT=.6}function G(l){l.shakeT=.6,Fe.onHungryNo(l.id)}function Ke(l,x){if(!f||!l)return!1;l.awake=!0,l.task=null,l.kick=null,ut(l);let _=x?f:d.entry,M=bt(l,_.x,_.z);return M?(l.path=M,l.goal=M.length?M[M.length-1].clone():null,l.waitT=0,l.stayT=60,x?(l.selfShop=!0,l.task={type:"shop"},Ct===l.id&&Tn(null),M.length||ne(l)):An(d.entry),!0):(x||It(l),!1)}function Ut(){let l=new Ae,x=(_,M,b,z,T,X,ct)=>{let Et=new ze(new Dn(_,M,b),new ci({color:z}));Et.position.set(T,X,ct),Et.castShadow=!0,l.add(Et)};x(.55,.05,.72,"#B7C0CC",0,.42,0),x(.04,.34,.72,"#C8D0DA",-.27,.6,0),x(.04,.34,.72,"#C8D0DA",.27,.6,0),x(.55,.34,.04,"#C8D0DA",0,.6,.36),x(.55,.34,.04,"#C8D0DA",0,.6,-.36),x(.6,.05,.05,"#E53935",0,.86,-.48),x(.04,.12,.12,"#C8D0DA",-.25,.8,-.42),x(.04,.12,.12,"#C8D0DA",.25,.8,-.42);for(let[_,M]of[[-.22,-.28],[.22,-.28],[-.22,.28],[.22,.28]])x(.04,.36,.04,"#8C95A3",_,.22,M),x(.06,.08,.1,"#3A3A44",_,.04,M);return l.userData.stuff=new Ae,l.add(l.userData.stuff),l}function Wt(l,x){x&&!l.cart&&(l.cart=Ut(),l.cart.position.set(0,0,.72),l.holder.add(l.cart)),l.cart&&(l.cart.visible=x),!x&&l.cart&&Bt(l,[])}function Bt(l,x){if(!l.cart)return;let _=l.cart.userData.stuff;for(;_.children.length;){let b=_.children.pop();b.material&&b.material.map&&b.material.map.dispose(),b.material&&b.material.dispose()}let M=[];for(let b of x||[])for(let z=0;z<Math.min(b.n||1,8);z++)M.push(b.e);l.cartN=M.length,M.slice(0,16).forEach((b,z)=>{let T=gc(b);T.scale.setScalar(.24);let X=z%2,ct=Math.floor(z/2)%4,Et=Math.floor(z/8);T.position.set(-.12+X*.24,.6+Et*.14,-.26+ct*.17),_.add(T)})}let ce=()=>N.get(Ct)||[...N.values()].find(l=>l.main);function ee(l,x){let _=d&&d.slots.find(M=>M.food&&M.food.id===x);return!_||!l||l.carrying||l.selfShop?!1:(l.awake=!0,Mi(l,_.stand.x,_.stand.z,{type:"take",food:x,yaw:_.yaw})?(l.stayT=90,An(_.stand),Ct!==l.id&&(c=l.id),!0):(It(l),!1))}function oe(l){return!d||!l?!1:(l.awake=!0,Mi(l,d.pay.x,d.pay.z,{type:"pay"})?(l.stayT=90,An(d.pay),Ct!==l.id&&(c=l.id),!0):(It(l),!1))}function Oe(l,x,_){let M=g(x),b=M&&M.spots.find(z=>z.item.id===_);return!b||!l||l.carrying||l.selfShop?!1:(l.awake=!0,Mi(l,b.stand.x,b.stand.z,{type:"buy",shop:x,id:_,yaw:b.yaw})?(l.stayT=90,An(b.stand),Ct!==l.id&&(c=l.id),!0):(It(l),!1))}function L(l,x){let _=g(x);return!_||!l?!1:(l.awake=!0,Mi(l,_.pay.x,_.pay.z,{type:"gpay",shop:x})?(l.stayT=90,An(_.pay),Ct!==l.id&&(c=l.id),!0):(It(l),!1))}function S(l,x){if(!x)return;let _=N.get(x.cashier.id),M=_?_.holder.position:x.cashier;l.holder.rotation.y=Math.atan2(M.x-l.holder.position.x,M.z-l.holder.position.z),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z))}function Q(){let l=new $n({visible:!1});for(let x of y){x.picks=[];let _=new Ae;for(let M of x.spots){let b=M.item.id;if(M.item.layout){let De=Vr.find(tn=>tn.id===M.item.layout),_e=De?nt(De,M.size*1.25):new Ae;_e.position.set(M.x,.15,M.z),_e.rotation.y=M.rot*Math.PI/2,_.add(_e);let Re=ht(M.item);Re.position.set(M.x,1.3,M.z),Re.userData={kind:"goods",id:b,shop:x.key},_.add(Re);let He=new ze(new Dn(M.size+.3,1.2,M.size+.3),l);He.position.set(M.x,.6,M.z),He.userData={kind:"goods",id:b,shop:x.key},_.add(He),x.picks.push(Re,He);continue}let z=M.item.paint?_n([[0,0,0,7,8,7,"#C0C7D1"],[0,1,0,7.2,5,7.2,M.item.paint],[0,8,0,6,.6,6,"#8C95A3"],[1,8.6,1,3,.4,2,M.item.paint],[0,9,0,.6,3,6.5,"#59606E"]],{seed:9}):oc(b,"disp:"+b);M.item.paint&&(zi[b]={boxes:[],bounds:{w:7.2,d:7.2,h:12}},z.scale.setScalar(2.2)),z.userData.kind="display";let T=zi[b].bounds,X=yn[b]||{},ct=Math.max(T.w,T.d)/16,Et=M.item.paint?2.2:Math.min(1,M.size*1.15/Math.max(.01,ct));z.scale.setScalar(Et);let Rt=X.fly?.9:X.wall?.35:.15;z.position.set(M.x,Rt,M.z),z.rotation.y=M.rot*Math.PI/2,_.add(z);let jt=Rt+T.h/16*Et,wt=ht(M.item);wt.position.set(M.x,Math.max(1.35,jt+.45),M.z),wt.userData={kind:"goods",id:b,shop:x.key},_.add(wt);let Gt=new ze(new Dn(M.size+.2,Math.max(1.2,jt),M.size+.2),l);Gt.position.set(M.x,Math.max(1.2,jt)/2,M.z),Gt.userData={kind:"goods",id:b,shop:x.key},_.add(Gt),x.picks.push(wt,Gt)}We.add(_)}}function nt(l,x){let _=l.rooms,M=Math.min(..._.map(wt=>wt.x0)),b=Math.max(..._.map(wt=>wt.x1)),z=Math.min(..._.map(wt=>wt.z0)),T=Math.max(..._.map(wt=>wt.z1)),X=x/Math.max(b-M,T-z),ct=(M+b)/2,Et=(z+T)/2,Rt=["#E8B98A","#B8C7E0","#D29E6C","#CDEBFF","#7ED957"],jt=[];return _.forEach((wt,Gt)=>{let De=(wt.x1-wt.x0)*X,_e=(wt.z1-wt.z0)*X,Re=((wt.x0+wt.x1)/2-ct)*X,He=((wt.z0+wt.z1)/2-Et)*X;if(jt.push([Re*16,0,He*16,De*16,.6,_e*16,Rt[Gt]||"#FFFFFF"]),Gt===4)return;let tn=.5,Cn=3.5;jt.push([Re*16,0,(He-_e/2)*16+tn/2,De*16,Cn,tn,"#FFF1DC"],[Re*16,0,(He+_e/2)*16-tn/2,De*16,Cn,tn,"#FFF1DC"]),jt.push([(Re-De/2)*16+tn/2,0,He*16,tn,Cn,_e*16,"#FFF1DC"],[(Re+De/2)*16-tn/2,0,He*16,tn,Cn,_e*16,"#FFF1DC"])}),_n(jt,{seed:5,jitter:.01})}function ht(l){let x=document.createElement("canvas"),_=x.getContext("2d");x.width=240,x.height=150,_.fillStyle="rgba(255,255,255,0.96)";let M=20;_.beginPath(),_.moveTo(M,0),_.arcTo(x.width,0,x.width,x.height,M),_.arcTo(x.width,x.height,0,x.height,M),_.arcTo(0,x.height,0,0,M),_.arcTo(0,0,x.width,0,M),_.closePath(),_.fill(),_.strokeStyle="#8E6CFF",_.lineWidth=6,_.stroke(),_.textAlign="center",_.textBaseline="middle",_.font="48px sans-serif",_.fillText(l.emoji||"",x.width/2,36),_.fillStyle="#3A2A4D",_.font="bold 34px sans-serif",_.fillText(l.en||l.id,x.width/2,86,x.width-16),_.fillStyle="#E8590C",_.font="bold 30px sans-serif",_.fillText(l.tag||l.price+" \u20AA",x.width/2,124,x.width-16);let b=new Kn(x);b.colorSpace=$e;let z=new li(new Jn({map:b,depthWrite:!1}));return z.scale.set(.62*(x.width/x.height),.62,1),z}function ot(l){let x=N.get(d.cashier.id),_=x?x.holder.position:d.cashier;l.holder.rotation.y=Math.atan2(_.x-l.holder.position.x,_.z-l.holder.position.z),x&&(x.holder.rotation.y=Math.atan2(l.holder.position.x-x.holder.position.x,l.holder.position.z-x.holder.position.z))}function Yt(l,x,_){l.awake=!0,l.task=null,ut(l);let M=bt(l,x,_);return M?(l.path=M,l.goal=M[M.length-1].clone(),l.waitT=0,l.stayT=25,An(l.goal),!0):(It(l),!1)}function Ot(l,x){let _=F.get(x);return!_||!Mt(_)?!1:(l.seat={id:x,i:0,kind:"sit"},l.seatT=1/0,l.path=[],l.goal=null,J(l,_),!0)}let ft=l=>p&&Un(te(l.holder.position.x,l.holder.position.z))===Wr;function yt(l){return p?l.hunger>=2||l.selfShop?(G(l),!1):(l.awake=!0,l.atDesk&&l.seat&&l.seat.id===p.chair?(Fe.onWork(l.id,"desk"),!0):ft(l)&&te(l.holder.position.x,l.holder.position.z)!==p.lobby&&l.assigned?dt(l):Mi(l,p.meet.x,p.meet.z,{type:"boss"})?(l.stayT=90,An(p.meet),!0):(It(l),!1)):!1}function Jt(l,x){if(l.bossT>0)return;l.bossT=5;let _=N.get(p.boss.id);x||(l.path=[],l.goal=null,l.task=null,_&&(l.holder.rotation.y=Math.atan2(_.holder.position.x-l.holder.position.x,_.holder.position.z-l.holder.position.z))),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z)),Fe.onWork(l.id,x?"boss-out":"boss")}function dt(l){let x=p&&F.get(p.chair);return x?(l.awake=!0,l.stayT=90,Ct!==l.id&&(c=l.id),B(l,x,null,!1)):!1}let Ue=0;function he(l){if(!p)return;for(let _ of N.values())_.bossT>0&&(_.bossT-=l),_.deskT>0&&(_.deskT-=l,_.deskT<=0&&dt(_));if(Ue-=l,Ue>0)return;Ue=.25;let x=de.id!=null&&Math.hypot(de.x,de.y)>=.15;for(let _ of N.values()){if(_.guest||_.town)continue;let M=te(_.holder.position.x,_.holder.position.z);M===p.lobby?(!_.inLobby&&!(_.task&&_.task.type==="boss")&&Jt(_,!!_.fromDesk),_.inLobby||(_.fromDesk=!1),_.inLobby=!0):_.inLobby=!1,M===p.mine?!_.inMine&&!_.seat&&!_.task&&!(Ct===_.id&&x)&&(_.inMine=!0,dt(_)):_.inMine=!1,_.atDesk&&!(_.seat&&_.seat.id===p.chair)&&(_.atDesk=!1,Fe.onWork(_.id,"left"))}}let zt={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"],piano:["\u{1F3B9}"]},At=l=>l[Math.floor(Math.random()*l.length)],Mt=l=>wu[Pe(l.data)];function ue(l,x){let _=Mt(l),[M,b,z=0]=_.spots[x],T=(l.data.rot||0)*Math.PI/2,X=M/16,ct=b/16;return{x:l.x+X*Math.cos(T)+ct*Math.sin(T),z:l.z-X*Math.sin(T)+ct*Math.cos(T),yaw:T+z,y:_.y/16,kind:_.kind||"sit"}}function qt(l,x,_){for(let M of N.values())if(M!==_&&(M.seat&&M.seat.id===l.data.id&&M.seat.i===x||M.task&&M.task.type==="sit"&&M.task.id===l.data.id&&M.task.i===x))return!0;return!1}function we(l,x,_){let M=mt(l);for(let b of[0,Math.PI/2,-Math.PI/2,Math.PI]){let z=Math.sin(_.yaw+b),T=Math.cos(_.yaw+b);for(let X=.35;X<2.4;X+=.1){let ct=_.x+z*X,Et=_.z+T*X;if(te(ct,Et)===x.room&&!M.blocked(ct,Et))return{x:ct,z:Et}}}return null}function B(l,x,_,M){let b=Mt(x);if(!b||x.wall)return!1;if(l.seat&&l.seat.id===x.data.id)return!0;let z=b.spots.map((T,X)=>X).filter(T=>!qt(x,T,l)).map(T=>({i:T,sp:ue(x,T)})).sort((T,X)=>_?Math.hypot(T.sp.x-_.x,T.sp.z-_.z)-Math.hypot(X.sp.x-_.x,X.sp.z-_.z):0);if(!z.length)return M||W(l.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;ut(l);for(let{i:T,sp:X}of z){let ct=we(l,x,X);if(!ct)continue;let Et=bt(l,ct.x,ct.z);if(Et)return l.task={type:"sit",id:x.data.id,i:T,forever:!M},l.path=Et,l.goal=Et.length?Et[Et.length-1].clone():null,l.waitT=0,M||An(new H(X.x,0,X.z)),Et.length||ne(l),!0}return M||It(l),!1}function _t(l,x,_,M){let b=ue(x,_);if(l.seat={id:x.data.id,i:_,kind:b.kind},l.seatT=M?1/0:12+Math.random()*14,l.path=[],l.goal=null,J(l,x),l.eatAfter){l.eatAfter=!1,l.seatT=Math.max(l.seatT,eo+3),Is(l);return}if(p&&x.data.id===p.chair){l.atDesk=!0,l.fromDesk=!0,l.seatT=1/0,W(l.id,"\u{1F4BB} \u05DC\u05E2\u05D1\u05D5\u05D3\u05D4!",!1),Fe.onWork(l.id,"desk");return}if(b.kind==="piano"){dd(l);return}W(l.id,At(zt[b.kind]),!1)}function J(l,x){let _=ue(x,l.seat.i);l.holder.position.set(_.x,0,_.z),l.holder.rotation.y=_.yaw,l.seatY=_.y}function ut(l){if(!l.seat)return;let x=F.get(l.seat.id),{kind:_,i:M}=l.seat;if(l.seat=null,l.player&&fc(l),l.root.rotation.x=0,x&&Mt(x)){let z=we(l,x,ue(x,M));z&&l.holder.position.set(z.x,0,z.z)}let b=St(l,l.holder.position.x,l.holder.position.z);b&&l.holder.position.set(b.x,0,b.z),_==="toilet"&&W(l.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function gt(l,x,_){ut(l);let M=l.holder.position,b=Math.atan2(x.x-M.x,x.z-M.z),z=mt(l);for(let T=0;T<12;T++){let X=b+(T%2?1:-1)*Math.ceil(T/2)*(Math.PI/6),ct=x.x-Math.sin(X)*.62,Et=x.z-Math.cos(X)*.62;if(te(ct,Et)<0||z.blocked(ct,Et))continue;let Rt=Math.hypot(ct-M.x,Et-M.z)<.15?[]:bt(l,ct,Et);if(Rt)return l.task={type:"kick",id:x.data.id,tries:0},_||(l.stayT=25),l.path=Rt,l.goal=Rt.length?Rt[Rt.length-1].clone():null,l.waitT=0,Rt.length||ne(l),!0}return _||It(l),!1}function ne(l){let x=l.task;if(l.task=null,!x)return;if(x.type==="shop"){l.selfShop=!1,l.atShop=!0,d&&ot(l),l.homeT=6,Fe.onAtShop(l.id,!0);return}if(x.type==="deliver"){io(l,x.eaters);return}if(x.type==="take"){l.holder.rotation.y=x.yaw,l.stayT=90,Fe.onShop(l.id,"take:"+x.food);return}if(x.type==="pay"){ot(l),l.stayT=90,Fe.onShop(l.id,"pay");return}if(x.type==="buy"){l.holder.rotation.y=x.yaw,l.stayT=90,Fe.onGoods(l.id,x.shop,"take:"+x.id);return}if(x.type==="gpay"){S(l,g(x.shop)),l.stayT=90,Fe.onGoods(l.id,x.shop,"pay");return}if(x.type==="boss"){Jt(l,!1);return}if(x.type==="eat"){Is(l);return}let _=F.get(x.id);if(!_){l.eatAfter&&(l.eatAfter=!1,Is(l));return}if(x.type==="sit")Mt(_)&&!qt(_,x.i,l)?_t(l,_,x.i,x.forever):l.eatAfter&&(l.eatAfter=!1,Is(l));else if(x.type==="kick"){let M=l.holder.position;if(Math.hypot(_.x-M.x,_.z-M.z)>1.1){(x.tries||0)<3&&gt(l,_,!0)&&(l.task.tries=(x.tries||0)+1);return}l.kick={rec:_,t:0,done:!1,forever:x.forever},l.holder.rotation.y=Math.atan2(_.x-M.x,_.z-M.z)}}let ve=.5;function je(l,x){let _=l.kick;_.t+=x;let M=_.t/ve;if(l.legR.rotation.x=M<.4?.7*(M/.4):.7-1.9*Math.min(1,(M-.4)/.35),l.legL.rotation.x=0,l.armL.rotation.x=-l.legR.rotation.x*.6,l.armR.rotation.x=l.legR.rotation.x*.6,!_.done&&M>=.6&&(_.done=!0,F.has(_.rec.data.id))){let b=l.holder.position,z=_.rec.x-b.x,T=_.rec.z-b.z,X=Math.hypot(z,T)||1,ct=5.5+Math.random()*1.5;ge(_.rec,z/X*ct,T/X*ct,l),Math.random()<.5&&W(l.id,At(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}M>=1&&(l.kick=null)}let Qe=new Set;function ge(l,x,_,M){l.vel={x,z:_},l.kicker=M||null,Qe.add(l)}function rn(l){l.vel=null,Qe.delete(l),wn(l)}let Sn=1.2,Mr=7/16;function qr(l,x,_){let M=(l.data.rot||0)*Math.PI/2,b=x-l.x,z=_-l.z;return{lx:b*Math.cos(M)-z*Math.sin(M),lz:b*Math.sin(M)+z*Math.cos(M)}}function Cs(l,x){if(!F.has(l.data.id)||O&&O.rec===l){Qe.delete(l),l.vel=null;return}let _=l.vel,M=[],b=[];for(let Rt of F.values()){if(Rt===l)continue;let jt=yn[Pe(Rt.data)]||{};if(Rt.wall||jt.wall||jt.fly||jt.flat||jt.small&&Rt.baseY>0)continue;if(Pe(Rt.data)==="goal"){b.push(Rt);continue}let{hx:wt,hz:Gt}=w(Pe(Rt.data),Rt.data.rot||0);M.push({x0:Rt.x-wt,x1:Rt.x+wt,z0:Rt.z-Gt,z1:Rt.z+Gt})}let z=[];for(let Rt of N.values())Rt.seat||z.push({x:Rt.holder.position.x,z:Rt.holder.position.z});let T=rc(M,z),X=!T.blocked(l.x,l.z),ct=Math.ceil(Math.hypot(_.x,_.z)*x/.08)||1;for(let Rt=0;Rt<ct;Rt++){let jt=x/ct,wt=l.x+_.x*jt,Gt=l.z+_.z*jt;if(X){let _e=Un(l.room),Re=(He,tn)=>T.blocked(He,tn)||Un(te(He,tn))!==_e;Re(wt,l.z)&&(_.x=-_.x*.65,wt=l.x),Re(wt,Gt)&&(_.z=-_.z*.65,Gt=l.z),Re(wt,Gt)&&(wt=l.x,Gt=l.z)}for(let _e of b){let Re=qr(_e,l.x,l.z),He=qr(_e,wt,Gt);if(Math.abs(He.lx)<Sn+Yr&&Math.abs(He.lz)<Mr+Yr){if(Re.lz>=Mr&&Math.abs(He.lx)<Sn-.1){let Cn=(_e.data.rot||0)*Math.PI/2,ti=Math.max(-Sn+.3,Math.min(Sn-.3,He.lx)),so=-.05;l.x=_e.x+ti*Math.cos(Cn)+so*Math.sin(Cn),l.z=_e.z-ti*Math.sin(Cn)+so*Math.cos(Cn),l.data=Ie(xe({},l.data),{gx:l.x,gz:l.z}),D(l),Zr(l,_e),rn(l);return}_.x=-_.x*.6,_.z=-_.z*.6,wt=l.x,Gt=l.z}}let De=Math.hypot(wt-l.x,Gt-l.z);if(De>0){let _e=new H((Gt-l.z)/De,0,-(wt-l.x)/De);_e.applyAxisAngle(new H(0,1,0),-l.obj.rotation.y);let Re=l.obj.userData.spin;Re&&Re.quaternion.premultiply(new gi().setFromAxisAngle(_e,De/Yr))}l.data=Ie(xe({},l.data),{gx:wt,gz:Gt}),D(l)}let Et=Math.exp(-1.1*x);_.x*=Et,_.z*=Et,Math.hypot(_.x,_.z)<.25&&rn(l)}function Zr(l,x){let _=te(x.x,x.z),M=l.kicker;M&&N.has(M.id)&&W(M.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let b of N.values())b===M||b.asleep||te(b.holder.position.x,b.holder.position.z)===_&&W(b.id,At(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function Fs(l){if(Math.random()>.3||l.hunger>=2)return!1;let x=te(l.holder.position.x,l.holder.position.z),_=[...F.values()].filter(z=>z.room===x&&!z.wall),M=_.filter(z=>Pe(z.data)==="ball"&&!z.vel),b=_.filter(z=>{let T=Mt(z);return T&&!T.kind});return M.length&&Math.random()<.45?gt(l,At(M),!0):b.length?B(l,At(b),null,!0):!1}function $r(l,x,_){l.bubble||(l.bubble=document.createElement("div"),l.bubble.className="bubble",r.appendChild(l.bubble));let M=(_||"")+"|"+x;if(l.bubble.dataset.key!==M){if(l.bubble.dataset.key=M,l.bubble.textContent="",l.bubble.classList.toggle("en",!!_),_){let ct=document.createElement("div");ct.className="who",ct.textContent=_,l.bubble.appendChild(ct)}l.bubble.appendChild(document.createTextNode(x))}let b=l.holder.position.clone();b.y+=1.95,b.project(hn);let z=(b.x*.5+.5)*window.innerWidth,T=(-b.y*.5+.5)*window.innerHeight;l.bubble.style.display=b.z<1?"block":"none";let X=_?Math.min(120,window.innerWidth/2-4):90;l.bubble.style.left=Math.round(Math.min(window.innerWidth-X,Math.max(X,z)))+"px",l.bubble.style.top=Math.round(Math.max(30,T))+"px"}let Rs=new ia,Jr=new $t,pa=new si(new H(0,1,0),0),On=new Map,A=null,O=null,Z={id:null,t:0},K=null;function $(l,x){let _=Bn.domElement.getBoundingClientRect();Jr.set((l-_.left)/_.width*2-1,-((x-_.top)/_.height)*2+1),Rs.setFromCamera(Jr,hn)}function vt(l,x){$(l,x);let _=[];for(let b of F.values())b.obj.visible&&_.push(b.obj);for(let b of N.values())_.push(b.holder);n.foodPicks&&d&&ga===Ss&&_.push(...n.foodPicks);for(let b of y)b.picks&&ga===b.house&&_.push(...b.picks);let M=Rs.intersectObjects(_,!0);for(let b of M){let z=b.object;for(;z&&!z.userData.kind;)z=z.parent;if(z){if(z.userData.kind==="item")return{kind:"item",id:z.userData.id,point:b.point};if(z.userData.kind==="char")return{kind:"char",id:z.userData.id,point:b.point};if(z.userData.kind==="food")return{kind:"food",id:z.userData.id,point:b.point};if(z.userData.kind==="goods")return{kind:"goods",id:z.userData.id,shop:z.userData.shop,point:b.point}}}return null}function Tt(l,x){$(l,x);let _=new H;return Rs.ray.intersectPlane(pa,_)?_:null}let Lt=Bn.domElement;Lt.addEventListener("pointerdown",l=>{if(Lt.setPointerCapture(l.pointerId),On.set(l.pointerId,{x:l.clientX,y:l.clientY}),On.size===2){Xe();let[_,M]=[...On.values()];A={type:"pinch",d:Math.hypot(_.x-M.x,_.y-M.y),mx:(_.x+M.x)/2,my:(_.y+M.y)/2,dist:o.dist};return}if(On.size>2)return;let x=vt(l.clientX,l.clientY);A={type:"press",x0:l.clientX,y0:l.clientY,x:l.clientX,y:l.clientY,t0:performance.now(),hit:x,moved:!1}}),Lt.addEventListener("pointermove",l=>{if(!On.has(l.pointerId))return;let x=On.get(l.pointerId);if(On.set(l.pointerId,{x:l.clientX,y:l.clientY}),!A)return;if(A.type==="pinch"&&On.size>=2){let[b,z]=[...On.values()],T=Math.hypot(b.x-z.x,b.y-z.y);o.dist=Math.min(C,Math.max(4,A.dist*A.d/Math.max(T,1))),a.dist=o.dist;let X=(b.x+z.x)/2,ct=(b.y+z.y)/2;re(X-A.mx,ct-A.my),A.mx=X,A.my=ct;return}if(A.type!=="press"&&A.type!=="turn"&&A.type!=="drag")return;let _=l.clientX-x.x,M=l.clientY-x.y;if(A.type==="press"){if(Math.hypot(l.clientX-A.x0,l.clientY-A.y0)<10)return;A.moved=!0;let b=A.hit;b&&b.kind==="item"&&!Ct&&!(F.get(b.id)&&F.get(b.id).data.locked)?Kt(b):A.type="turn"}A.type==="turn"?(o.yaw-=_*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+M*.006)),a.yaw=o.yaw,a.pitch=o.pitch):A.type==="drag"&&ke(l.clientX,l.clientY)});let Ht=l=>{if(On.delete(l.pointerId),!!A){if(A.type==="pinch"){On.size===0&&(A=null);return}A.type==="press"&&!A.moved&&Zt(A.hit,l.clientX,l.clientY),A.type==="drag"&&Xe(),A=null}};Lt.addEventListener("pointerup",Ht),Lt.addEventListener("pointercancel",Ht),Lt.addEventListener("wheel",l=>{l.preventDefault(),o.dist=Math.min(C,Math.max(4,o.dist*(l.deltaY>0?1.1:.9)))},{passive:!1});function re(l,x){c=null;let _=a.dist*.0018,M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),b=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(M,-l*_).addScaledVector(b,x*_),o.target.x=Math.min(Nt.x1+2,Math.max(Nt.x0-2,o.target.x)),o.target.z=Math.min(Nt.z1+2,Math.max(Nt.z0-2,o.target.z)),a.target.copy(o.target)}function Zt(l,x,_){if(l&&l.kind==="goods"){let z=ce();z&&!z.guest&&Oe(z,l.shop,l.id);return}if(l&&l.kind==="food"){let z=ce();z&&!z.guest&&ee(z,l.id);return}if(l&&l.kind==="char"&&N.get(l.id)&&N.get(l.id).guest){let z=ce();z&&d&&l.id===d.cashier.id&&m(z)&&z.cartN>0&&oe(z);let T=y.find(X=>X.cashier.id===l.id);z&&T&&v(z)===T&&z.cartN>0&&L(z,T.key),Fe.onTapBuddy(l.id);return}if(l&&l.kind==="char"){if(Ct===l.id){Tn(null);return}Tn(l.id),Fe.onTapBuddy(l.id);return}if(Ct){let z=N.get(Ct),T=l?l.point.clone().setY(0):Tt(x,_);if(!z||!T)return;let X=l&&l.kind==="item"?F.get(l.id):null;if(z.hunger>=2&&!(d&&!X&&(Vu(Un(te(T.x,T.z)))||Math.hypot(T.x-d.door.x,T.z-d.door.z)<9))){G(z);return}if(X&&Mt(X)&&Mt(X).kind==="piano"&&(fa(),z.player&&z.seat&&z.seat.id===X.data.id)){ma(z,z.player.tune+1);return}if(X&&Mt(X)){z.awake=!0,z.stayT=25,B(z,X,T,!1);return}if(X&&Pe(X.data)==="ball"){z.awake=!0,gt(z,X,!1);return}if(te(T.x,T.z)<0){Tn(null);return}Yt(z,T.x,T.z);return}if(!l){let z=Tt(x,_),T=performance.now();if(z){let X=te(z.x,z.z);if(X>=0&&Z.id==="floor"+X&&T-Z.t<350){Un(X)===0&&Fe.onFocus(X),R(X),Z={id:null,t:0};return}Z={id:"floor"+X,t:T}}return}let M=F.get(l.id)&&F.get(l.id).data.locked,b=performance.now();if(!M&&Z.id===l.id&&b-Z.t<350){clearTimeout(K),Z={id:null,t:0},Fe.onStore(l.id);return}Z={id:l.id,t:b},clearTimeout(K),K=setTimeout(()=>{let z=F.get(l.id);if(!z)return;let T=yn[Pe(z.data)]||{};if(Pe(z.data)==="ball"){let ct=z.x-hn.position.x,Et=z.z-hn.position.z,Rt=Math.hypot(ct,Et)||1;ge(z,ct/Rt*4,Et/Rt*4,null);return}if(T.wall&&!Ft[z.room].garden||z.data.locked)return;let X=U(z);if(z.data=Ie(xe({},z.data),{rot:((z.data.rot||0)+1)%4,gx:z.x,gz:z.z}),D(z),wn(z),T.surface){it();for(let ct of X)ct.rec.data=Ie(xe({},ct.rec.data),{gx:z.x+ct.dz,gz:z.z-ct.dx,rot:((ct.rec.data.rot||0)+1)%4}),D(ct.rec),wn(ct.rec);Y()}},360)}function Kt(l){A.type="drag";let x=F.get(l.id);if(!x){A.type="turn";return}let _=Tt(A.x0,A.y0)||new H(x.x,0,x.z);O={kind:"item",rec:x,dx:x.x-_.x,dz:x.z-_.z,on:U(x)}}function ke(l,x){if(!O)return;let _=Tt(l,x);if(!_)return;let M=Math.min(Xn.x1-.3,Math.max(Xn.x0+.3,_.x+O.dx)),b=Math.min(Xn.z1-.3,Math.max(Xn.z0+.3,_.z+O.dz));if(Un(te(M,b))!==0)return;let z=O.rec;z.data=Ie(xe({},z.data),{gx:M,gz:b}),D(z),dn(),z.obj.position.y+=.25;for(let T of O.on)T.rec.obj.position.y+=.25}function dn(){if(!O.on.length&&!et(O.rec.data))return;let l=O.rec;it();for(let x of O.on)x.rec.data=Ie(xe({},x.rec.data),{gx:l.x+x.dx,gz:l.z+x.dz}),D(x.rec)}function Xe(){if(!O)return;let l=O.rec;D(l),dn(),wn(l);for(let _ of O.on)wn(_.rec);let x=et(l.data);O=null,x&&Y()}function wn(l){if(l.data.locked){l.data=Ie(xe({},l.data),{gx:l.x,gz:l.z});return}l.data=Ie(xe({},l.data),{gx:l.x,gz:l.z,room:l.room});let x=Ne[0],_=l.x-x.ox,M=l.z-x.oz,b=l.data.rot||0;if(x.turn){let z=x.turn.back(_,M);_=z.x,M=z.z,b=(b+4-x.turn.rot)%4}Fe.onMoved(l.data.id,_,M,b,l.room)}let Ct=null,ie=new $n({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),fi=new ze(new Or(.42,.56,32),ie);fi.rotation.x=-Math.PI/2,fi.visible=!1,We.add(fi);let Me=new $n({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),qn=new ze(new Or(.16,.3,24),Me);qn.rotation.x=-Math.PI/2,We.add(qn);let Ni=0;function An(l){qn.position.set(l.x,.04,l.z),Ni=1.4}let fn=document.createElement("div");fn.id="joy",fn.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(fn);let on=fn.querySelector(".knob"),de={id:null,x:0,y:0,cx:0,cy:0},Ui=52;function pn(){on.style.transform=`translate(${de.x*Ui}px, ${de.y*Ui}px)`}fn.addEventListener("pointerdown",l=>{if(l.target.classList.contains("close"))return;l.preventDefault(),l.stopPropagation(),fn.setPointerCapture(l.pointerId);let x=fn.getBoundingClientRect();de.id=l.pointerId,de.cx=x.left+x.width/2,de.cy=x.top+x.height/2,Ps(l)});function Ps(l){let x=(l.clientX-de.cx)/Ui,_=(l.clientY-de.cy)/Ui,M=Math.hypot(x,_);M>1&&(x/=M,_/=M),de.x=x,de.y=_,pn()}fn.addEventListener("pointermove",l=>{l.pointerId===de.id&&Ps(l)});let Kr=l=>{l.pointerId===de.id&&(de.id=null,de.x=de.y=0,pn())};fn.addEventListener("pointerup",Kr),fn.addEventListener("pointercancel",Kr),fn.querySelector(".close").addEventListener("click",l=>{l.stopPropagation(),Tn(null)});function Tn(l){let x=l&&N.get(l);x&&x.selfShop&&(Fe.onHungryNo(l),l=null),Ct=l&&N.has(l)?l:null,fi.visible=!!Ct,fn.style.display=Ct?"block":"none",de.id=null,de.x=de.y=0,pn()}Tn(null);function ld(l,x){let _=Math.hypot(de.x,de.y);if(_<.15){l.joyWalk=0;return}l.task=null,l.kick=null,ut(l);let M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),b=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),z=M.multiplyScalar(de.x).addScaledVector(b,-de.y),T=3.4*Math.min(1,_),X=l.holder.position,ct=mt(l),Et=ct.blocked(X.x,X.z),Rt=(De,_e)=>!ct.blocked(De,_e)||Et&&!ct.blockedStatic(De,_e)&&lc(ct,De,_e)>lc(ct,X.x,X.z),jt=z.x*T*x/Math.max(_,1e-6)*Math.min(1,_),wt=z.z*T*x/Math.max(_,1e-6)*Math.min(1,_);Rt(X.x+jt,X.z+wt)?(X.x+=jt,X.z+=wt):Rt(X.x+jt,X.z)?X.x+=jt:Rt(X.x,X.z+wt)&&(X.z+=wt),l.path=[],l.goal=null,l.stayT=25,l.awake=!0,cc(l,Math.atan2(z.x,z.z),x),l.joyWalk=1,o.target.set(X.x,.6,X.z),E=!1;let Gt=te(X.x,X.z);Gt>=0&&(h=Gt)}function lc(l,x,_){let M=1/0;for(let b of l.others)M=Math.min(M,Math.hypot(b.x-x,b.z-_));return M}function cc(l,x,_){let M=x-l.holder.rotation.y;M=Math.atan2(Math.sin(M),Math.cos(M)),l.holder.rotation.y+=M*Math.min(1,_*10)}let Er=(l,x,_)=>{let M=document.createElement("button");M.textContent=l,M.title=x,M.addEventListener("click",b=>{b.stopPropagation(),_()}),document.getElementById("buttons").appendChild(M)},is=!1;try{is=localStorage.getItem("wallsUp")==="1"}catch(l){}Er("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),Er("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(C,e*1.6),o.dist*1.33),o.dist>=C-.5&&bn>=0&&(o.target.set((Nt.x0+Nt.x1)/2,.6,(Nt.z0+Nt.z1)/2),o.pitch=Math.max(o.pitch,1))}),Er("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),Er("\u{1F3E0}","whole house",()=>{if(E){R(h);return}E=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),Er("\u{1F9F1}","walls",()=>{is=!is;try{localStorage.setItem("wallsUp",is?"1":"0")}catch(l){}hc.classList.toggle("on",is)});let hc=document.getElementById("buttons").lastElementChild;hc.classList.toggle("on",is);let cd=new na,Qn=0,jr=[],hd=0;function uc(){try{ud()}catch(l){++hd===1&&window.houseError&&window.houseError(l&&l.message?l.message:String(l))}requestAnimationFrame(uc)}function ud(){let l=Math.min(.05,cd.getDelta());Qn+=l;let x=Math.min(1,l*6);a.yaw+=(o.yaw-a.yaw)*x,a.pitch+=(o.pitch-a.pitch)*x,a.dist+=(o.dist-a.dist)*x,a.target.lerp(o.target,x),P(),bn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let _=N.get(Ct)||[...N.values()].find(T=>T.main),M=_?Un(te(_.holder.position.x,_.holder.position.z)):0;ga=M,Zu(n,hn.position,a.target,l,is,M),p&&p.sign&&(p.sign.visible=M!==Wr),d&&d.sign&&(d.sign.visible=M!==Ss);for(let T of y)T.sign&&(T.sign.visible=M!==T.house);let b=[];for(let T of N.values())b.push({x:T.holder.position.x,z:T.holder.position.z});if(u.update(l,b),c){let T=N.get(c);!T||!T.path.length&&!T.task?c=null:o.target.set(T.holder.position.x,.6,T.holder.position.z)}We.fog.near=45+a.dist*1.5,We.fog.far=90+a.dist*3;for(let T of F.values())T.obj.visible=!(T.wall&&T.wall.k<.6),(yn[Pe(T.data)]||{}).fly&&!(O&&O.rec===T)&&(T.obj.position.y=T.baseY+Math.sin(Qn*2+T.x)*.15,T.obj.rotation.y=(T.data.rot||0)*Math.PI/2+Math.sin(Qn*.7+T.z)*.6);let z=!1;Ct&&!N.has(Ct)&&Tn(null);for(let T of N.values()){let X=q&&!T.awake,ct=0;if(T.stayT>0&&(T.stayT-=l),T.seat&&!(Ct===T.id&&de.id!=null&&Math.hypot(de.x,de.y)>=.15)){let wt=F.get(T.seat.id);!wt||wt.wall||!Mt(wt)?ut(T):(J(T,wt),T.seatT-=l,T.seatT<=0&&!X&&(ut(T),T.idle=1+Math.random()*3))}else if(!T.kick){if(Ct===T.id&&de.id!=null)ld(T,l),ct=T.joyWalk;else if(T.path.length){let wt=T.path[0],Gt=new H().subVectors(wt,T.holder.position).setY(0),De=!T.town&&T.goal&&(Ft[te(T.holder.position.x,T.holder.position.z)]||{}).street,Re=(T.main||T.goal?3.2:1.6)*(De?1.8:1)*l,He=T.holder.position.x+(Gt.length()>0?Gt.x/Gt.length()*Math.min(Re,Gt.length()):0),tn=T.holder.position.z+(Gt.length()>0?Gt.z/Gt.length()*Math.min(Re,Gt.length()):0),Cn=!1;for(let ti of N.values()){if(ti===T)continue;let so=Math.hypot(ti.holder.position.x-T.holder.position.x,ti.holder.position.z-T.holder.position.z),vc=Math.hypot(ti.holder.position.x-He,ti.holder.position.z-tn);if(vc<yr*2&&vc<so){Cn=!0;break}}if(Cn)if(T.goal){if(T.waitT=(T.waitT||0)+l,T.waitT>.8){T.waitT=0;let ti=bt(T,T.goal.x,T.goal.z);ti?T.path=ti:It(T)}}else T.path=[],T.idle=1+Math.random()*2;else Gt.length()<=Re?(T.holder.position.copy(wt),T.path.shift(),ct=1,T.path.length||(T.goal=null,T.task&&ne(T))):(Gt.normalize(),T.holder.position.addScaledVector(Gt,Re),cc(T,Math.atan2(Gt.x,Gt.z),l),ct=1)}else if(!X){if(T.idle-=l,T.idle<=0&&(T.idle=3+Math.random()*5,!(!T.main&&!(T.stayT>0)&&Ct!==T.id&&Fs(T))))if(!T.main&&!(T.stayT>0)&&Ct!==T.id){let wt=te(T.holder.position.x,T.holder.position.z),Gt=lt(T.town&&wt>=0?Cd(wt):wt>=0?wt:T.room);T.path=bt(T,Gt.x,Gt.z)||[]}else T.lookAtCam=!0;if(T.lookAtCam||T.talkT>0){let Gt=Math.atan2(hn.position.x-T.holder.position.x,hn.position.z-T.holder.position.z)-T.holder.rotation.y;Gt=Math.atan2(Math.sin(Gt),Math.cos(Gt)),T.holder.rotation.y+=Gt*Math.min(1,l*5),Math.abs(Gt)<.05&&(T.lookAtCam=!1)}}}T.talkT>0&&(T.talkT-=l),T.cheerT>0&&(T.cheerT-=l);let Et=T.cheerT>0?1:0;T.setMood(Et?"cheer":X?"sleepy":"happy");let Rt=T.seat&&T.seat.kind==="bed";if(Kl(T,Qn+T.phase,{walking:ct,cheer:T.seat?0:Et,sleepy:X||Rt?1:0}),Rt&&T.setMood("sleepy"),T.seat)if(Rt)T.root.rotation.x=-Math.PI/2,T.root.position.y=T.seatY,T.legL.rotation.x=T.legR.rotation.x=0,T.armL.rotation.x=T.armR.rotation.x=0;else if(T.root.rotation.x=0,T.root.position.y=T.seatY-7/16,T.legL.rotation.x=T.legR.rotation.x=-1.45,T.armL.rotation.x=T.armR.rotation.x=-.35,Et)T.armL.rotation.z=2.5,T.armR.rotation.z=-2.5;else if(T.player){let wt=T.pressT>0?T.pressT/.16:0;T.armL.rotation.x=-1.2+(T.hand===0?wt*.25:Math.sin(Qn*3+T.phase)*.04),T.armR.rotation.x=-1.2+(T.hand===1?wt*.25:Math.sin(Qn*3+T.phase+2)*.04),T.armL.rotation.z=.12,T.armR.rotation.z=-.12,T.head.rotation.z=Math.sin(Qn*2.2+T.phase)*.1}else(T.worker||T.atDesk)&&(T.armL.rotation.x=-1.15+Math.sin(Qn*13+T.phase)*.12,T.armR.rotation.x=-1.15+Math.sin(Qn*11+T.phase+1)*.12);T.kick&&je(T,l),T.player&&fd(T,l),T.eatT>0&&vd(T,l),!T.guest&&!T.town&&(xd(T,l),Md(T,l)),T.shakeT>0?(T.shakeT-=l,T.root.rotation.y=Math.sin(T.shakeT*30)*.25*(T.shakeT/.6)):T.root.rotation.y=0,Ct===T.id&&(fi.position.set(T.holder.position.x,T.seat?T.seatY+.03:.04,T.holder.position.z),fi.scale.setScalar(1+Math.sin(Qn*5)*.08));let jt=T.talkT>0?T.talk:null;!jt&&X&&!z&&st&&te(T.holder.position.x,T.holder.position.z)===h&&(jt=st,z=!0),jt?$r(T,jt,T.talkT>0?T.talkName:null):T.bubble&&(T.bubble.style.display="none"),T.asleep=X||T.seat&&T.seat.kind==="bed"}for(let T of[...Qe])Cs(T,l);Ed(l),he(l),Ni>0?(Ni-=l,Me.opacity=Math.min(1,Ni*1.5),qn.scale.setScalar(1+(1.4-Ni)*.5)):Me.opacity=0,Sd(l),md(l),Bn.render(We,hn)}let dc=-1,Qr=null,Ds=document.createElement("div");Ds.id="piano",document.body.appendChild(Ds);function dd(l){fa(),l.player=id(0),l.hand=0,l.pressT=0,ma(l,(dc+1)%Li.length)}function fc(l){l.player=null,l.pressT=0,Qr===l&&(Qr=[...N.values()].find(x=>x.player)||null,pc())}function ma(l,x){l.player.setTune(x),dc=l.player.tune;let _=Li[l.player.tune];W(l.id,`\u{1F3B9} ${_.emoji} ${_.name}`,!1),Qr=l,pc()}function pc(){let l=Qr;if(Ds.textContent="",Ds.style.display=l&&l.player?"flex":"none",!l||!l.player)return;let x=document.createElement("button");x.textContent="\u23F9 \u05D3\u05D9",x.className="stop",x.addEventListener("click",_=>{_.stopPropagation(),ut(l),l.stayT=0,l.idle=1}),Ds.appendChild(x),Li.forEach((_,M)=>{let b=document.createElement("button");b.textContent=`${_.emoji} ${_.name}`,M===l.player.tune&&(b.className="on"),b.addEventListener("click",z=>{z.stopPropagation(),fa(),l.player&&ma(l,M)}),Ds.appendChild(b)})}function fd(l,x){if(!(l.seat&&l.seat.kind==="piano")){fc(l);return}if(l.pressT>0&&(l.pressT-=x),l.player.step()){l.hand=1-l.hand,l.pressT=.16;let M=F.get(l.seat.id);M&&Math.random()<.6&&pd(M)}}let mc=["\u{1F3B5}","\u{1F3B6}","\u266A"].map(l=>{let x=document.createElement("canvas");x.width=x.height=64;let _=x.getContext("2d");_.font="48px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillStyle="#8E6CFF",_.fillText(l,32,36);let M=new Kn(x);return M.colorSpace=$e,new Jn({map:M,transparent:!0,depthWrite:!1})}),to=[];function pd(l){let x=new li(mc[Math.floor(Math.random()*mc.length)].clone());x.scale.setScalar(.3),x.position.set(l.x+(Math.random()-.5)*1.2,1.4,l.z+(Math.random()-.5)*.4),x.userData.life=1.8,x.userData.dx=(Math.random()-.5)*.4,We.add(x),to.push(x)}function md(l){for(let x=to.length-1;x>=0;x--){let _=to[x];_.userData.life-=l,_.position.y+=l*.6,_.position.x+=_.userData.dx*l,_.material.opacity=Math.max(0,Math.min(1,_.userData.life/.8)),_.userData.life<=0&&(We.remove(_),_.material.dispose(),to.splice(x,1))}}let eo=7,br=[];function gc(l){let x=document.createElement("canvas");x.width=x.height=96;let _=x.getContext("2d");_.font="76px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(l,48,54);let M=new Kn(x);M.colorSpace=$e;let b=new li(new Jn({map:M,depthWrite:!1}));return b.scale.set(.42,.42,.42),b}function Sr(){let l=[...F.values()].filter(b=>!b.data.locked&&!b.wall&&Un(b.room)===0),x=l.find(b=>Pe(b.data)==="table")||l.find(b=>Pe(b.data)==="coffee");if(x){let{hx:b,hz:z}=w(Pe(x.data),x.data.rot||0);return{x:x.x,z:x.z,y:(yn[Pe(x.data)]||{}).surface||.8,hx:b,hz:z,room:x.room,rec:x}}let _=Ne[0].first+1,M=Ii(_);return{x:M.x,z:M.z,y:.05,hx:.3,hz:.3,room:_,rec:null}}function xc(l,x){let _=mt(l),M=null,b=1/0;for(let z=0;z<24;z++){let T=z/24*Math.PI*2,X=x.x+Math.cos(T)*(x.hx+.5),ct=x.z+Math.sin(T)*(x.hz+.5);if(te(X,ct)!==x.room||_.blocked(X,ct))continue;let Et=Math.hypot(X-l.holder.position.x,ct-l.holder.position.z);Et<b&&(b=Et,M={x:X,z:ct})}return M}function Mi(l,x,_,M){ut(l),l.kick=null;let b=bt(l,x,_);return b?(l.path=b,l.goal=b.length?b[b.length-1].clone():null,l.waitT=0,l.stayT=60,l.task=M,b.length||ne(l),!0):!1}function _c(l,x){if(!l.bag){l.bag=new Ae;let _=new ze(new Dn(.32,.34,.2),new ci({color:"#C8A26B"})),M=new ze(new Dn(.22,.12,.12),new ci({color:"#5CC23A"}));M.position.y=.22,l.bag.add(_,M),l.bag.position.set(.42,.62,.12),l.holder.add(l.bag)}l.bag.visible=x}function gd(l,x){let _=N.get(l);return!x||!x.length?!1:_?(_.homeT=0,_.selfShop=!1,Ct===_.id&&Tn(null),_.carrying=x,no(_),Ct!==_.id&&(c=_.id),!0):(io(null,x),!0)}function no(l){let x=l.carrying;if(!x)return;l.carryT=0;let _=Sr(),M=xc(l,_)||{x:_.x,z:_.z+_.hz+.5};_c(l,!0),Mi(l,M.x,M.z,{type:"deliver",eaters:x})||io(l,x)}function xd(l,x){if(!l.carrying||l.eatT>0||l.task&&(l.task.type==="deliver"||l.task.type==="sit"))return;if(l.path.length||Ct===l.id&&de.id!=null){l.carryT=0;return}let _=Sr();if(te(l.holder.position.x,l.holder.position.z)===_.room){if(l.seat){io(l,l.carrying);return}no(l);return}l.carryT=(l.carryT||0)+x,l.carryT>(Ct===l.id?6:2)&&(Ct===l.id&&Tn(null),W(l.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),no(l))}function _d(l){let x=Sr();if(l===x.room)for(let _ of N.values())_.carrying&&!(_.task&&_.task.type==="deliver")&&!(_.eatT>0)&&no(_)}function io(l,x){l&&(_c(l,!1),l.carrying=null);let _=Sr(),M=[];for(let b of x)for(let z of b.food||[])M.push({f:z,eater:b.id});M.forEach((b,z)=>{let T=gc(b.f),X=z/Math.max(1,M.length)*Math.PI*2;T.position.set(_.x+Math.cos(X)*Math.min(.5,_.hx*.6),_.y+.2,_.z+Math.sin(X)*Math.min(.4,_.hz*.6)),We.add(T),br.push({sprite:T,eater:b.eater})}),l&&W(l.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let b of x){let z=N.get(b.id);z?yd(z,_):Fe.onAte(b.id)}}function yd(l,x){l.awake=!0,Ct===l.id&&Tn(null);let _=[...F.values()].filter(b=>b.room===x.room&&!b.wall&&Mt(b)&&!Mt(b).kind&&Math.hypot(b.x-x.x,b.z-x.z)<x.hx+x.hz+1.6);if(l.seat&&_.some(b=>b.data.id===l.seat.id)){l.seatT=Math.max(l.seatT,eo+3),Is(l);return}for(let b of _){if(l.eatAfter=!0,B(l,b,{x:x.x,z:x.z},!0)){l.stayT=40;return}l.eatAfter=!1}let M=xc(l,x);(!M||!Mi(l,M.x,M.z,{type:"eat"}))&&Is(l)}function Is(l){l.eatT=eo,l.stayT=Math.max(l.stayT||0,eo+2);let x=Sr();l.seat||(l.holder.rotation.y=Math.atan2(x.x-l.holder.position.x,x.z-l.holder.position.z)),W(l.id,"Yum yum! \u{1F60B}",!1)}function vd(l,x){if(l.eatT-=x,l.armR.rotation.x=-1.6+Math.sin(Qn*7)*.5,!(l.eatT>0)){l.eatT=0;for(let _=br.length-1;_>=0;_--)br[_].eater===l.id&&(We.remove(br[_].sprite),br.splice(_,1));l.cheerT=1.6,Fe.onAte(l.id)}}function Md(l,x){if(l.main||(l.reportT=(l.reportT||0)-x,l.reportT>0)||(l.reportT=1,l.path.length||Ct===l.id&&de.id!=null))return;let _=te(l.holder.position.x,l.holder.position.z),M=_>=0&&Un(_)===0?_-Ne[0].first:-1;M===l.told&&(_===l.room||M<0)||M===l.told&&(l.toldAgainT=(l.toldAgainT||0)-1)>0||(l.toldAgainT=10,l.told=M,Fe.onBuddyRoom(l.id,M))}let F1=0,ga=0;function Ed(l){for(let x of N.values())if(x.homeT>0&&(x.homeT-=l,x.homeT<=0&&!x.selfShop&&!x.task)){let _=lt(x.room),M=bt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=0)}if(d)for(let x of N.values()){if(x.guest||x.town)continue;x.payT>0&&(x.payT-=l);let _=m(x);if(_&&!x.inShop?(x.inShop=!0,!x.selfShop&&!x.carrying&&(Wt(x,!0),Fe.onShop(x.id,"in"))):!_&&x.inShop&&x.cartN>0&&x.cart&&x.cart.visible&&!x.carrying?(x.holder.position.set(d.door.x,0,d.door.z+.7),x.holder.rotation.y=0,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Fe.onShop(x.id,"unpaid"))):!_&&x.inShop&&(x.inShop=!1,x.cart&&x.cart.visible&&(Wt(x,!1),Fe.onShop(x.id,"out"))),x.carrying&&x.cart&&x.cart.visible&&Wt(x,!1),!y.length||x.carrying||x.selfShop)continue;let M=v(x);if(M&&x.inGoods!==M.key)x.inGoods=M.key,Wt(x,!0),Fe.onGoods(x.id,M.key,"in");else if(!M&&x.inGoods){let b=g(x.inGoods);b&&x.cartN>0&&x.cart&&x.cart.visible?(x.holder.position.set(b.entry.x,0,b.door.z+.7*b.f),x.holder.rotation.y=b.f>0?0:Math.PI,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Fe.onGoods(x.id,b.key,"unpaid"))):(x.inGoods=null,Wt(x,!1),Fe.onGoods(x.id,b?b.key:"","out"))}}}let bd=new Jn({map:ad(),transparent:!0,depthWrite:!1}),xa=0;function Sd(l){if(xa-=l,xa<=0){xa=.9;for(let x of N.values()){if(!x.asleep)continue;let _=new li(bd);_.scale.set(.35,.35,.35),_.position.copy(x.holder.position).add(new H(.3,1.8,0)),_.userData.life=2.2,We.add(_),jr.push(_)}}for(let x=jr.length-1;x>=0;x--){let _=jr[x];_.userData.life-=l,_.position.y+=l*.35,_.position.x+=Math.sin(_.userData.life*3)*l*.2,_.material.opacity=1;let M=Math.max(0,_.userData.life/2.2);_.scale.setScalar(.2+(1-M)*.25),_.userData.life<=0&&(We.remove(_),jr.splice(x,1))}}let _a=-1;ns={setState(l){try{Fd(typeof l=="string"?JSON.parse(l):l)}catch(x){window.houseError&&window.houseError(x&&x.message?x.message:String(x))}},say:W,sayEn:at,bringHome(l,x){return gd(l,typeof x=="string"?JSON.parse(x):x)},goShop(l,x){let _=l?N.get(l):N.get(Ct)||[...N.values()].find(M=>M.main);return!_||_.guest||_.town||_.selfShop&&!x||!Ke(_,!!x)?!1:(x||(c=_.id,E=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(l){R(l)},cart(l,x){let _=N.get(l);_&&Bt(_,typeof x=="string"?JSON.parse(x):x)},goShelf(l,x){return ee(N.get(l),x)},goPay(l){return oe(N.get(l))},goStore(l){let x=g(l),_=ce();return!x||!_||_.guest?!1:_.hunger>=2||_.selfShop?(G(_),!1):Mi(_,x.entry.x,x.entry.z,null)?(_.stayT=60,An(x.entry),c=_.id,E=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):(It(_),!1)},goodsPay(l,x){return L(N.get(l),x)},goodsCashier(l,x,_){let M=g(l);M&&at(M.cashier.id,"Cashier",x,!!_)},goOut(l){let x=N.get(l);return!x||!d||!Mi(x,d.outside.x,d.outside.z,null)?!1:(x.stayT=20,!0)},cashier(l,x){if(!d)return;at(d.cashier.id,"Cashier",l,!!x);let _=N.get(d.cashier.id);_&&(_.talkT=Math.max(_.talkT,5))},goWork(l){let x=l?N.get(l):N.get(Ct)||[...N.values()].find(_=>_.main);return!x||x.guest||x.town||!yt(x)?!1:(c=x.id,E=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0)},bossSays(l,x,_){if(!p)return;W(p.boss.id,l,!1);let M=N.get(p.boss.id);M&&(M.talkT=Math.max(5,Math.min(9,l.length*.09)));let b=N.get(_);b&&(x==="desk"&&(b.assigned=!0,b.deskT=2.6,b.path=[],b.goal=null),x==="wait"&&(b.resume=b.goal?b.goal.clone():null,b.path=[],b.goal=null,b.task=null,M&&(b.holder.rotation.y=Math.atan2(M.holder.position.x-b.holder.position.x,M.holder.position.z-b.holder.position.z))))},resume(l){let x=N.get(l);if(!x||!x.resume)return;let _=x.resume;x.resume=null;let M=bt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=25)},bossCheer(l){p&&W(p.boss.id,l,!0)},pick(l){let x=N.get(l);x&&(Tn(l),E=!1,o.target.set(x.holder.position.x,.6,x.holder.position.z),o.dist=Math.min(o.dist,13),W(l,"\u{1F44B}",!0))},goTo(l){var T;let x=Ne[l],_=N.get(Ct)||[...N.values()].find(X=>X.main);if(!x||!_)return!1;if(_.hunger>=2||_.selfShop)return G(_),!1;let M=Ft.map((X,ct)=>ct).filter(X=>Ft[X].house===l&&!Ft[X].garden),b=(T=M.find(X=>Ft[X].kind===2))!=null?T:M[0],z=Ii(b);return Yt(_,z.x,z.z)?(c=_.id,E=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(l){if(E=!1,/^r\d+$/.test(l)){R(Number(l.slice(1))),_d(Number(l.slice(1))+Ne[0].first);return}if(l==="street"&&bn>=0){let _=Ft[bn];o.target.set(Math.min(_.x1-8,Math.max(_.x0+8,a.target.x)),.6,_.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let x=Ne[Number(String(l).slice(1))];x&&(o.target.set((x.x0+x.x1)/2,.6,(x.z0+x.z1)/2),o.dist=Math.max(26,Math.max(x.x1-x.x0,x.z1-x.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let wd=bn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((l,x)=>({id:"t:"+l,model:l,main:!1,locked:!0,town:!0,room:x%3===0&&Pt.park>=0?Pt.park:Pt.roads[x*3%Pt.roads.length]})):[],Ad=p?[{id:p.boss.id,model:p.boss.model,main:!1,locked:!0,town:!0,room:p.lobby,spot:p.boss,yaw:p.boss.yaw,still:!0},...p.workers.map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:p.lobby,chair:l.chair,spot:p.boss}))]:[],Td=(d?[d.cashier,d.shopper].map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:d.room,spot:l,yaw:l.yaw,still:!0})):[]).concat(y.map(l=>({id:l.cashier.id,model:l.cashier.model,main:!1,locked:!0,town:!0,room:l.room,spot:l.cashier,yaw:l.cashier.yaw,still:!0})));Q();function Cd(l){let x=[l];for(let _ of Ve){let M=_.a===l?_.b:_.b===l?_.a:-1;M>=0&&(Ft[M].street||Ft[M].park)&&x.push(M)}return x[Math.floor(Math.random()*x.length)]}function yc(l){let x=[];for(let _ of l){if(_.town){x.push(_);continue}let M=Ne[_.h||0];if(!M)continue;let b=xe({},_);_.h&&(b.room=(_.room||0)+M.first,b.locked=!0);let z="inRoom"in _;if(z&&M.turn&&(b.rot=((b.rot||0)+M.turn.rot)%4),z&&b.gx!=null&&b.gz!=null&&!isNaN(b.gx)&&!isNaN(b.gz)){let T=M.turn?M.turn.to(b.gx,b.gz):{x:b.gx,z:b.gz};b.gx=T.x+M.ox,b.gz=T.z+M.oz}x.push(b)}return x}function Fd(l){{l.walls&&n.setWallColors(l.walls),q=!!l.asleep,st=l.sleepLine||"",l.room!=null&&l.room!==_a&&(R(l.room,_a<0),_a=l.room),j(yc(l.items||[]).concat(p?p.items:[])),kt(yc(l.buddies||[]).concat(wd,Ad,Td));let x=d&&N.get(d.shopper.id);x&&!x.cart&&(Wt(x,!0),Bt(x,[{e:"\u{1F34E}",n:3},{e:"\u{1F95B}",n:1},{e:"\u{1F35E}",n:1}]))}}if(window.house=ns,!window.Android){let l=Object.keys(Zl).filter(M=>!["desk","pc","ochair","reception","shelf","cooler"].includes(M)),x={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},_=vs(5);Ts={room:Number(Yn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Yn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:l.filter(M=>Yn.get("items")!=="none").map(M=>{var b,z;return{id:M,room:(b=x[M])!=null?b:4,x:_()*.85,y:(z=yn[M])!=null&&z.wall?.2:.6+_()*.25,inRoom:!0}}),buddies:(Yn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((M,b)=>({id:M,room:b===0?Number(Yn.get("room")||0):b%5,main:b===0}))},Ne.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((M,b)=>Ts.items.push({id:"o:"+M,model:M,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[M],x:_()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((M,b)=>Ts.buddies.push({id:"o:"+M,model:M,h:1,room:[2,4,0][b],main:!1}))),ns.setState(Ts),window.__debug={office:()=>p&&{lobby:p.lobby,meet:p.meet,rooms:p.rooms.map(M=>Ft[M]),doors:Ve.filter(M=>p.rooms.includes(M.a)||p.rooms.includes(M.b)),tries:[[p.meet.x,p.meet.z],[p.cx,p.z0+1],[p.cx,p.z0-1],[p.cx,p.z0+7.5],[p.cx,p.z0+12]].map(([M,b])=>({x:M,z:b,room:te(M,b),blocked:mt(null).blocked(M,b),bs:mt(null).blockedStatic(M,b)}))},goods:()=>y.map(M=>({key:M.key,entry:M.entry,pay:M.pay,house:M.house,spots:M.spots.map(b=>xe({id:b.item.id},b.stand))})),store:()=>d&&{entry:d.entry,pay:d.pay,room:d.room,slots:d.slots.map(M=>xe({id:M.food&&M.food.id},M.stand))},cartOf:M=>{let b=N.get(M);return b&&b.cart?{on:b.cart.visible,n:b.cart.userData.stuff.children.length}:null},gates:()=>Ve.filter(M=>M.gate),roofs:()=>n.roofs.map(M=>[M.house,M.k,M.group.visible]),probe:(M,b)=>{let z=mt(null);return[te(M,b),z.blockedStatic(M,b),z.blocked(M,b)]},walk:(M,b)=>{let z=N.get("boni");return!!bt(z,M,b)},project(M){let b=F.get(M),z=N.get(M),T=b?b.obj:z?z.holder:null;if(!T)return null;let X=T.position.clone();return X.y+=.3,X.project(hn),{x:(X.x*.5+.5)*window.innerWidth,y:(-X.y*.5+.5)*window.innerHeight}},item(M){let b=F.get(M);return b&&{x:b.x,z:b.z,rot:b.data.rot||0,room:b.room}},screen(M,b){let z=new H(M,0,b).project(hn);return{x:(z.x*.5+.5)*window.innerWidth,y:(-z.y*.5+.5)*window.innerHeight}},char(M){let b=N.get(M);return b&&{x:b.holder.position.x,z:b.holder.position.z,path:b.path.length,talk:b.talkT>0?b.talk:null,selected:Ct===M}},chars(){return[...N.keys()]},use(M,b){let z=N.get(M),T=F.get(b);return!z||!T?!1:Mt(T)?B(z,T,null,!1):gt(z,T,!1)},state(M){let b=N.get(M);return b&&{seat:b.seat,task:b.task&&b.task.type,kick:!!b.kick,x:b.holder.position.x,z:b.holder.position.z}},rolling(){return Qe.size},roll(M,b,z,T){let X=F.get(M);X&&ge(X,b,z,N.get(T))},place(M,b,z,T=0){let X=F.get(M);X&&(X.data=Ie(xe({},X.data),{gx:b,gz:z,rot:T}),D(X),it())},placeChar(M,b,z){let T=N.get(M);T&&(T.holder.position.set(b,0,z),T.path=[],T.stayT=99)},hit(M,b){let z=vt(M,b);return z&&{kind:z.kind,id:z.id}},select(M){Tn(M)},tapFloor(M,b){let z=N.get(Ct);return z?Yt(z,M,b):!1},world:()=>({houses:Ne.map(M=>({x0:M.x0,x1:M.x1,z0:M.z0,z1:M.z1,first:M.first,garden:M.garden})),street:bn>=0?Ft[bn]:null})}}Yn.get("yaw")&&(o.yaw=a.yaw=Number(Yn.get("yaw"))),Yn.get("pitch")&&(o.pitch=a.pitch=Number(Yn.get("pitch"))),Yn.get("dist")&&(o.dist=a.dist=Number(Yn.get("dist"))),P(),uc();try{Fe.onReady()}catch(l){window.houseError&&window.houseError("bridge: "+l.message)}}function ad(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new Kn(n);return e.magFilter=Ze,e.colorSpace=$e,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
