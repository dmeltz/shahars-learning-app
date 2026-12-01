(()=>{var cu=Object.defineProperty,hu=Object.defineProperties;var uu=Object.getOwnPropertyDescriptors;var wl=Object.getOwnPropertySymbols;var du=Object.prototype.hasOwnProperty,fu=Object.prototype.propertyIsEnumerable;var Al=(n,t,e)=>t in n?cu(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,Te=(n,t)=>{for(var e in t||(t={}))du.call(t,e)&&Al(n,e,t[e]);if(wl)for(var e of wl(t))fu.call(t,e)&&Al(n,e,t[e]);return n},ze=(n,t)=>hu(n,uu(t));var nl="162";var pu=0,Tl=1,mu=2;var ih=1,il=2,oi=3,wi=0,yn=1,ai=2,Mi=0,zs=1,Cl=2,Rl=3,Fl=4,gu=5,qi=100,xu=101,_u=102,Pl=103,Il=104,yu=200,vu=201,Mu=202,Su=203,xa=204,_a=205,bu=206,Eu=207,wu=208,Au=209,Tu=210,Cu=211,Ru=212,Fu=213,Pu=214,Iu=0,Lu=1,Du=2,to=3,zu=4,Uu=5,Nu=6,Bu=7,sl=0,Ou=1,ku=2,Si=0,Hu=1,Vu=2,Gu=3,Wu=4,Xu=5,Yu=6,qu=7;var sh=300,Bs=301,Os=302,ya=303,va=304,Co=306,Ma=1e3,On=1001,Sa=1002,Xe=1003,Ll=1004;var sr=1005;var xn=1006,Uo=1007;var Ji=1008;var bi=1009,Zu=1010,Ju=1011,rl=1012,rh=1013,vi=1014,li=1015,fr=1016,oh=1017,ah=1018,Ki=1020,$u=1021,kn=1023,Ku=1024,ju=1025,ji=1026,ks=1027,Qu=1028,lh=1029,td=1030,ch=1031,hh=1033,No=33776,Bo=33777,Oo=33778,ko=33779,Dl=35840,zl=35841,Ul=35842,Nl=35843,uh=36196,Bl=37492,Ol=37496,kl=37808,Hl=37809,Vl=37810,Gl=37811,Wl=37812,Xl=37813,Yl=37814,ql=37815,Zl=37816,Jl=37817,$l=37818,Kl=37819,jl=37820,Ql=37821,Ho=36492,tc=36494,ec=36495,ed=36283,nc=36284,ic=36285,sc=36286;var eo=2300,no=2301,Vo=2302,rc=2400,oc=2401,ac=2402;var nd=3200,id=3201,dh=0,sd=1,yi="",on="srgb",Fi="srgb-linear",ol="display-p3",Ro="display-p3-linear",io="linear",Fe="srgb",so="rec709",ro="p3";var fs=7680;var lc=519,rd=512,od=513,ad=514,fh=515,ld=516,cd=517,hd=518,ud=519,ba=35044;var cc="300 es",Ea=1035,ci=2e3,oo=2001,Ai=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},sn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Go=Math.PI/180,wa=180/Math.PI;function Ei(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(sn[n&255]+sn[n>>8&255]+sn[n>>16&255]+sn[n>>24&255]+"-"+sn[t&255]+sn[t>>8&255]+"-"+sn[t>>16&15|64]+sn[t>>24&255]+"-"+sn[e&63|128]+sn[e>>8&255]+"-"+sn[e>>16&255]+sn[e>>24&255]+sn[i&255]+sn[i>>8&255]+sn[i>>16&255]+sn[i>>24&255]).toLowerCase()}function _n(n,t,e){return Math.max(t,Math.min(e,n))}function dd(n,t){return(n%t+t)%t}function Wo(n,t,e){return(1-e)*n+e*t}function hc(n){return(n&n-1)===0&&n!==0}function Aa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Yn(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_n(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ie=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],d=i[7],u=i[2],f=i[5],x=i[8],_=s[0],m=s[3],p=s[6],w=s[1],M=s[4],b=s[7],T=s[2],I=s[5],P=s[8];return r[0]=a*_+o*w+l*T,r[3]=a*m+o*M+l*I,r[6]=a*p+o*b+l*P,r[1]=c*_+h*w+d*T,r[4]=c*m+h*M+d*I,r[7]=c*p+h*b+d*P,r[2]=u*_+f*w+x*T,r[5]=u*m+f*M+x*I,r[8]=u*p+f*b+x*P,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=h*a-o*c,u=o*l-h*r,f=c*r-a*l,x=e*d+i*u+s*f;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=d*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=u*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=f*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Xo.makeScale(t,e)),this}rotate(t){return this.premultiply(Xo.makeRotation(-t)),this}translate(t,e){return this.premultiply(Xo.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Xo=new ie;function ph(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function ao(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function fd(){let n=ao("canvas");return n.style.display="block",n}var uc={};function mh(n){n in uc||(uc[n]=!0,console.warn(n))}var dc=new ie().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),fc=new ie().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Rr={[Fi]:{transfer:io,primaries:so,toReference:n=>n,fromReference:n=>n},[on]:{transfer:Fe,primaries:so,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[Ro]:{transfer:io,primaries:ro,toReference:n=>n.applyMatrix3(fc),fromReference:n=>n.applyMatrix3(dc)},[ol]:{transfer:Fe,primaries:ro,toReference:n=>n.convertSRGBToLinear().applyMatrix3(fc),fromReference:n=>n.applyMatrix3(dc).convertLinearToSRGB()}},pd=new Set([Fi,Ro]),Se={enabled:!0,_workingColorSpace:Fi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!pd.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Rr[t].toReference,s=Rr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Rr[n].primaries},getTransfer:function(n){return n===yi?io:Rr[n].transfer}};function Us(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Yo(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var ps,lo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{ps===void 0&&(ps=ao("canvas")),ps.width=t.width,ps.height=t.height;let i=ps.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=ps}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=ao("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Us(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Us(e[i]/255)*255):e[i]=Us(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},md=0,co=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:md++}),this.uuid=Ei(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(qo(s[a].image)):r.push(qo(s[a]))}else r=qo(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function qo(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?lo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var gd=0,wn=class n extends Ai{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=On,s=On,r=xn,a=Ji,o=kn,l=bi,c=n.DEFAULT_ANISOTROPY,h=yi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:gd++}),this.uuid=Ei(),this.name="",this.source=new co(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ie,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==sh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ma:t.x=t.x-Math.floor(t.x);break;case On:t.x=t.x<0?0:1;break;case Sa:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ma:t.y=t.y-Math.floor(t.y);break;case On:t.y=t.y<0?0:1;break;case Sa:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};wn.DEFAULT_IMAGE=null;wn.DEFAULT_MAPPING=sh;wn.DEFAULT_ANISOTROPY=1;var $e=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],d=l[8],u=l[1],f=l[5],x=l[9],_=l[2],m=l[6],p=l[10];if(Math.abs(h-u)<.01&&Math.abs(d-_)<.01&&Math.abs(x-m)<.01){if(Math.abs(h+u)<.1&&Math.abs(d+_)<.1&&Math.abs(x+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let M=(c+1)/2,b=(f+1)/2,T=(p+1)/2,I=(h+u)/4,P=(d+_)/4,G=(x+m)/4;return M>b&&M>T?M<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(M),s=I/i,r=P/i):b>T?b<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(b),i=I/s,r=G/s):T<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(T),i=P/r,s=G/r),this.set(i,s,r,e),this}let w=Math.sqrt((m-x)*(m-x)+(d-_)*(d-_)+(u-h)*(u-h));return Math.abs(w)<.001&&(w=1),this.x=(m-x)/w,this.y=(d-_)/w,this.z=(u-h)/w,this.w=Math.acos((c+f+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Ta=class extends Ai{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new $e(0,0,t,e),this.scissorTest=!1,this.viewport=new $e(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:xn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new wn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new co(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends Ta{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ho=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ca=class extends wn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=On,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var qn=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],d=i[s+3],u=r[a+0],f=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d;return}if(o===1){t[e+0]=u,t[e+1]=f,t[e+2]=x,t[e+3]=_;return}if(d!==_||l!==u||c!==f||h!==x){let m=1-o,p=l*u+c*f+h*x+d*_,w=p>=0?1:-1,M=1-p*p;if(M>Number.EPSILON){let T=Math.sqrt(M),I=Math.atan2(T,p*w);m=Math.sin(m*I)/T,o=Math.sin(o*I)/T}let b=o*w;if(l=l*m+u*b,c=c*m+f*b,h=h*m+x*b,d=d*m+_*b,m===1-o){let T=1/Math.sqrt(l*l+c*c+h*h+d*d);l*=T,c*=T,h*=T,d*=T}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],d=r[a],u=r[a+1],f=r[a+2],x=r[a+3];return t[e]=o*x+h*d+l*f-c*u,t[e+1]=l*x+h*u+c*d-o*f,t[e+2]=c*x+h*f+o*u-l*d,t[e+3]=h*x-o*d-l*u-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),d=o(r/2),u=l(i/2),f=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"YXZ":this._x=u*h*d+c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"ZXY":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d-u*f*x;break;case"ZYX":this._x=u*h*d-c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d+u*f*x;break;case"YZX":this._x=u*h*d+c*f*x,this._y=c*f*d+u*h*x,this._z=c*h*x-u*f*d,this._w=c*h*d-u*f*x;break;case"XZY":this._x=u*h*d-c*f*x,this._y=c*f*d-u*h*x,this._z=c*h*x+u*f*d,this._w=c*h*d+u*f*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],d=e[10],u=i+o+d;if(u>0){let f=.5/Math.sqrt(u+1);this._w=.25/f,this._x=(h-l)*f,this._y=(r-c)*f,this._z=(a-s)*f}else if(i>o&&i>d){let f=2*Math.sqrt(1+i-o-d);this._w=(h-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+c)/f}else if(o>d){let f=2*Math.sqrt(1+o-i-d);this._w=(r-c)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+h)/f}else{let f=2*Math.sqrt(1+d-i-o);this._w=(a-s)/f,this._x=(r+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(_n(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*i+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),d=Math.sin((1-e)*h)/c,u=Math.sin(e*h)/c;return this._w=a*d+this._w*u,this._x=i*d+this._x*u,this._y=s*d+this._y*u,this._z=r*d+this._z*u,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(pc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(pc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+l*c+a*d-o*h,this.y=i+l*h+o*c-r*d,this.z=s+l*d+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Zo.copy(this).projectOnVector(t),this.sub(Zo)}reflect(t){return this.sub(Zo.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(_n(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Zo=new B,pc=new qn,Qi=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(zn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(zn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=zn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,zn):zn.fromBufferAttribute(r,a),zn.applyMatrix4(t.matrixWorld),this.expandByPoint(zn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Fr.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Fr.copy(i.boundingBox)),Fr.applyMatrix4(t.matrixWorld),this.union(Fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,zn),zn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(rr),Pr.subVectors(this.max,rr),ms.subVectors(t.a,rr),gs.subVectors(t.b,rr),xs.subVectors(t.c,rr),fi.subVectors(gs,ms),pi.subVectors(xs,gs),ki.subVectors(ms,xs);let e=[0,-fi.z,fi.y,0,-pi.z,pi.y,0,-ki.z,ki.y,fi.z,0,-fi.x,pi.z,0,-pi.x,ki.z,0,-ki.x,-fi.y,fi.x,0,-pi.y,pi.x,0,-ki.y,ki.x,0];return!Jo(e,ms,gs,xs,Pr)||(e=[1,0,0,0,1,0,0,0,1],!Jo(e,ms,gs,xs,Pr))?!1:(Ir.crossVectors(fi,pi),e=[Ir.x,Ir.y,Ir.z],Jo(e,ms,gs,xs,Pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,zn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(zn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(ei[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),ei[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),ei[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),ei[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),ei[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),ei[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),ei[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),ei[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(ei),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},ei=[new B,new B,new B,new B,new B,new B,new B,new B],zn=new B,Fr=new Qi,ms=new B,gs=new B,xs=new B,fi=new B,pi=new B,ki=new B,rr=new B,Pr=new B,Ir=new B,Hi=new B;function Jo(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Hi.fromArray(n,r);let o=s.x*Math.abs(Hi.x)+s.y*Math.abs(Hi.y)+s.z*Math.abs(Hi.z),l=t.dot(Hi),c=e.dot(Hi),h=i.dot(Hi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var xd=new Qi,or=new B,$o=new B,pr=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):xd.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;or.subVectors(t,this.center);let e=or.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(or,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):($o.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(or.copy(t.center).add($o)),this.expandByPoint(or.copy(t.center).sub($o))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},ni=new B,Ko=new B,Lr=new B,mi=new B,jo=new B,Dr=new B,Qo=new B,uo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,ni)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=ni.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(ni.copy(this.origin).addScaledVector(this.direction,e),ni.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ko.copy(t).add(e).multiplyScalar(.5),Lr.copy(e).sub(t).normalize(),mi.copy(this.origin).sub(Ko);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Lr),o=mi.dot(this.direction),l=-mi.dot(Lr),c=mi.lengthSq(),h=Math.abs(1-a*a),d,u,f,x;if(h>0)if(d=a*l-o,u=a*o-l,x=r*h,d>=0)if(u>=-x)if(u<=x){let _=1/h;d*=_,u*=_,f=d*(d+a*u+2*o)+u*(a*d+u+2*l)+c}else u=r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u=-r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;else u<=-x?(d=Math.max(0,-(-a*r+o)),u=d>0?-r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c):u<=x?(d=0,u=Math.min(Math.max(-r,-l),r),f=u*(u+2*l)+c):(d=Math.max(0,-(a*r+o)),u=d>0?r:Math.min(Math.max(-r,-l),r),f=-d*d+u*(u+2*l)+c);else u=a>0?-r:r,d=Math.max(0,-(a*u+o)),f=-d*d+u*(u+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ko).addScaledVector(Lr,u),f}intersectSphere(t,e){ni.subVectors(t.center,this.origin);let i=ni.dot(this.direction),s=ni.dot(ni)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,d=1/this.direction.z,u=this.origin;return c>=0?(i=(t.min.x-u.x)*c,s=(t.max.x-u.x)*c):(i=(t.max.x-u.x)*c,s=(t.min.x-u.x)*c),h>=0?(r=(t.min.y-u.y)*h,a=(t.max.y-u.y)*h):(r=(t.max.y-u.y)*h,a=(t.min.y-u.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-u.z)*d,l=(t.max.z-u.z)*d):(o=(t.max.z-u.z)*d,l=(t.min.z-u.z)*d),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,ni)!==null}intersectTriangle(t,e,i,s,r){jo.subVectors(e,t),Dr.subVectors(i,t),Qo.crossVectors(jo,Dr);let a=this.direction.dot(Qo),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;mi.subVectors(this.origin,t);let l=o*this.direction.dot(Dr.crossVectors(mi,Dr));if(l<0)return null;let c=o*this.direction.dot(jo.cross(mi));if(c<0||l+c>a)return null;let h=-o*mi.dot(Qo);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Be=class n{constructor(t,e,i,s,r,a,o,l,c,h,d,u,f,x,_,m){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,d,u,f,x,_,m)}set(t,e,i,s,r,a,o,l,c,h,d,u,f,x,_,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=d,p[14]=u,p[3]=f,p[7]=x,p[11]=_,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/_s.setFromMatrixColumn(t,0).length(),r=1/_s.setFromMatrixColumn(t,1).length(),a=1/_s.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let u=a*h,f=a*d,x=o*h,_=o*d;e[0]=l*h,e[4]=-l*d,e[8]=c,e[1]=f+x*c,e[5]=u-_*c,e[9]=-o*l,e[2]=_-u*c,e[6]=x+f*c,e[10]=a*l}else if(t.order==="YXZ"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u+_*o,e[4]=x*o-f,e[8]=a*c,e[1]=a*d,e[5]=a*h,e[9]=-o,e[2]=f*o-x,e[6]=_+u*o,e[10]=a*l}else if(t.order==="ZXY"){let u=l*h,f=l*d,x=c*h,_=c*d;e[0]=u-_*o,e[4]=-a*d,e[8]=x+f*o,e[1]=f+x*o,e[5]=a*h,e[9]=_-u*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let u=a*h,f=a*d,x=o*h,_=o*d;e[0]=l*h,e[4]=x*c-f,e[8]=u*c+_,e[1]=l*d,e[5]=_*c+u,e[9]=f*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-u*d,e[8]=x*d+f,e[1]=d,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*d+x,e[10]=u-_*d}else if(t.order==="XZY"){let u=a*l,f=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-d,e[8]=c*h,e[1]=u*d+_,e[5]=a*h,e[9]=f*d-x,e[2]=x*d-f,e[6]=o*h,e[10]=_*d+u}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(_d,t,yd)}lookAt(t,e,i){let s=this.elements;return Sn.subVectors(t,e),Sn.lengthSq()===0&&(Sn.z=1),Sn.normalize(),gi.crossVectors(i,Sn),gi.lengthSq()===0&&(Math.abs(i.z)===1?Sn.x+=1e-4:Sn.z+=1e-4,Sn.normalize(),gi.crossVectors(i,Sn)),gi.normalize(),zr.crossVectors(Sn,gi),s[0]=gi.x,s[4]=zr.x,s[8]=Sn.x,s[1]=gi.y,s[5]=zr.y,s[9]=Sn.y,s[2]=gi.z,s[6]=zr.z,s[10]=Sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],d=i[5],u=i[9],f=i[13],x=i[2],_=i[6],m=i[10],p=i[14],w=i[3],M=i[7],b=i[11],T=i[15],I=s[0],P=s[4],G=s[8],tt=s[12],y=s[1],R=s[5],it=s[9],nt=s[13],z=s[2],q=s[6],Z=s[10],k=s[14],H=s[3],K=s[7],rt=s[11],ct=s[15];return r[0]=a*I+o*y+l*z+c*H,r[4]=a*P+o*R+l*q+c*K,r[8]=a*G+o*it+l*Z+c*rt,r[12]=a*tt+o*nt+l*k+c*ct,r[1]=h*I+d*y+u*z+f*H,r[5]=h*P+d*R+u*q+f*K,r[9]=h*G+d*it+u*Z+f*rt,r[13]=h*tt+d*nt+u*k+f*ct,r[2]=x*I+_*y+m*z+p*H,r[6]=x*P+_*R+m*q+p*K,r[10]=x*G+_*it+m*Z+p*rt,r[14]=x*tt+_*nt+m*k+p*ct,r[3]=w*I+M*y+b*z+T*H,r[7]=w*P+M*R+b*q+T*K,r[11]=w*G+M*it+b*Z+T*rt,r[15]=w*tt+M*nt+b*k+T*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],d=t[6],u=t[10],f=t[14],x=t[3],_=t[7],m=t[11],p=t[15];return x*(+r*l*d-s*c*d-r*o*u+i*c*u+s*o*f-i*l*f)+_*(+e*l*f-e*c*u+r*a*u-s*a*f+s*c*h-r*l*h)+m*(+e*c*d-e*o*f-r*a*d+i*a*f+r*o*h-i*c*h)+p*(-s*o*h-e*l*d+e*o*u+s*a*d-i*a*u+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],d=t[9],u=t[10],f=t[11],x=t[12],_=t[13],m=t[14],p=t[15],w=d*m*c-_*u*c+_*l*f-o*m*f-d*l*p+o*u*p,M=x*u*c-h*m*c-x*l*f+a*m*f+h*l*p-a*u*p,b=h*_*c-x*d*c+x*o*f-a*_*f-h*o*p+a*d*p,T=x*d*l-h*_*l-x*o*u+a*_*u+h*o*m-a*d*m,I=e*w+i*M+s*b+r*T;if(I===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let P=1/I;return t[0]=w*P,t[1]=(_*u*r-d*m*r-_*s*f+i*m*f+d*s*p-i*u*p)*P,t[2]=(o*m*r-_*l*r+_*s*c-i*m*c-o*s*p+i*l*p)*P,t[3]=(d*l*r-o*u*r-d*s*c+i*u*c+o*s*f-i*l*f)*P,t[4]=M*P,t[5]=(h*m*r-x*u*r+x*s*f-e*m*f-h*s*p+e*u*p)*P,t[6]=(x*l*r-a*m*r-x*s*c+e*m*c+a*s*p-e*l*p)*P,t[7]=(a*u*r-h*l*r+h*s*c-e*u*c-a*s*f+e*l*f)*P,t[8]=b*P,t[9]=(x*d*r-h*_*r-x*i*f+e*_*f+h*i*p-e*d*p)*P,t[10]=(a*_*r-x*o*r+x*i*c-e*_*c-a*i*p+e*o*p)*P,t[11]=(h*o*r-a*d*r-h*i*c+e*d*c+a*i*f-e*o*f)*P,t[12]=T*P,t[13]=(h*_*s-x*d*s+x*i*u-e*_*u-h*i*m+e*d*m)*P,t[14]=(x*o*s-a*_*s-x*i*l+e*_*l+a*i*m-e*o*m)*P,t[15]=(a*d*s-h*o*s+h*i*l-e*d*l-a*i*u+e*o*u)*P,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,d=o+o,u=r*c,f=r*h,x=r*d,_=a*h,m=a*d,p=o*d,w=l*c,M=l*h,b=l*d,T=i.x,I=i.y,P=i.z;return s[0]=(1-(_+p))*T,s[1]=(f+b)*T,s[2]=(x-M)*T,s[3]=0,s[4]=(f-b)*I,s[5]=(1-(u+p))*I,s[6]=(m+w)*I,s[7]=0,s[8]=(x+M)*P,s[9]=(m-w)*P,s[10]=(1-(u+_))*P,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=_s.set(s[0],s[1],s[2]).length(),a=_s.set(s[4],s[5],s[6]).length(),o=_s.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Un.copy(this);let c=1/r,h=1/a,d=1/o;return Un.elements[0]*=c,Un.elements[1]*=c,Un.elements[2]*=c,Un.elements[4]*=h,Un.elements[5]*=h,Un.elements[6]*=h,Un.elements[8]*=d,Un.elements[9]*=d,Un.elements[10]*=d,e.setFromRotationMatrix(Un),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=ci){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),d=(e+t)/(e-t),u=(i+s)/(i-s),f,x;if(o===ci)f=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===oo)f=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=h,l[9]=u,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=ci){let l=this.elements,c=1/(e-t),h=1/(i-s),d=1/(a-r),u=(e+t)*c,f=(i+s)*h,x,_;if(o===ci)x=(a+r)*d,_=-2*d;else if(o===oo)x=r*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-u,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},_s=new B,Un=new Be,_d=new B(0,0,0),yd=new B(1,1,1),gi=new B,zr=new B,Sn=new B,mc=new Be,gc=new qn,Zn=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],d=s[2],u=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin(_n(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(u,c),this._z=0);break;case"YXZ":this._x=Math.asin(-_n(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(_n(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-_n(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(u,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(_n(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-_n(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(u,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return mc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(mc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return gc.setFromEuler(this),this.setFromQuaternion(gc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Zn.DEFAULT_ORDER="XYZ";var mr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},vd=0,xc=new B,ys=new qn,ii=new Be,Ur=new B,ar=new B,Md=new B,Sd=new qn,_c=new B(1,0,0),yc=new B(0,1,0),vc=new B(0,0,1),bd={type:"added"},Ed={type:"removed"},ta={type:"childadded",child:null},ea={type:"childremoved",child:null},an=class n extends Ai{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vd++}),this.uuid=Ei(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new Zn,i=new qn,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Be},normalMatrix:{value:new ie}}),this.matrix=new Be,this.matrixWorld=new Be,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new mr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.multiply(ys),this}rotateOnWorldAxis(t,e){return ys.setFromAxisAngle(t,e),this.quaternion.premultiply(ys),this}rotateX(t){return this.rotateOnAxis(_c,t)}rotateY(t){return this.rotateOnAxis(yc,t)}rotateZ(t){return this.rotateOnAxis(vc,t)}translateOnAxis(t,e){return xc.copy(t).applyQuaternion(this.quaternion),this.position.add(xc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(_c,t)}translateY(t){return this.translateOnAxis(yc,t)}translateZ(t){return this.translateOnAxis(vc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(ii.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Ur.copy(t):Ur.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),ar.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?ii.lookAt(ar,Ur,this.up):ii.lookAt(Ur,ar,this.up),this.quaternion.setFromRotationMatrix(ii),s&&(ii.extractRotation(s.matrixWorld),ys.setFromRotationMatrix(ii),this.quaternion.premultiply(ys.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(bd),ta.child=t,this.dispatchEvent(ta),ta.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Ed),ea.child=t,this.dispatchEvent(ea),ea.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),ii.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),ii.multiply(t.parent.matrixWorld)),t.applyMatrix4(ii),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,t,Md),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ar,Sd,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let d=l[c];r(t.shapes,d)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),d=a(t.shapes),u=a(t.skeletons),f=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),d.length>0&&(i.shapes=d),u.length>0&&(i.skeletons=u),f.length>0&&(i.animations=f),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};an.DEFAULT_UP=new B(0,1,0);an.DEFAULT_MATRIX_AUTO_UPDATE=!0;an.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Nn=new B,si=new B,na=new B,ri=new B,vs=new B,Ms=new B,Mc=new B,ia=new B,sa=new B,ra=new B,$i=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Nn.subVectors(t,e),s.cross(Nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Nn.subVectors(s,e),si.subVectors(i,e),na.subVectors(t,e);let a=Nn.dot(Nn),o=Nn.dot(si),l=Nn.dot(na),c=si.dot(si),h=si.dot(na),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let u=1/d,f=(c*l-o*h)*u,x=(a*h-o*l)*u;return r.set(1-f-x,x,f)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,ri)===null?!1:ri.x>=0&&ri.y>=0&&ri.x+ri.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,ri)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ri.x),l.addScaledVector(a,ri.y),l.addScaledVector(o,ri.z),l)}static isFrontFacing(t,e,i,s){return Nn.subVectors(i,e),si.subVectors(t,e),Nn.cross(si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Nn.subVectors(this.c,this.b),si.subVectors(this.a,this.b),Nn.cross(si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;vs.subVectors(s,i),Ms.subVectors(r,i),ia.subVectors(t,i);let l=vs.dot(ia),c=Ms.dot(ia);if(l<=0&&c<=0)return e.copy(i);sa.subVectors(t,s);let h=vs.dot(sa),d=Ms.dot(sa);if(h>=0&&d<=h)return e.copy(s);let u=l*d-h*c;if(u<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(vs,a);ra.subVectors(t,r);let f=vs.dot(ra),x=Ms.dot(ra);if(x>=0&&f<=x)return e.copy(r);let _=f*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Ms,o);let m=h*x-f*d;if(m<=0&&d-h>=0&&f-x>=0)return Mc.subVectors(r,s),o=(d-h)/(d-h+(f-x)),e.copy(s).addScaledVector(Mc,o);let p=1/(m+_+u);return a=_*p,o=u*p,e.copy(i).addScaledVector(vs,a).addScaledVector(Ms,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},gh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},xi={h:0,s:0,l:0},Nr={h:0,s:0,l:0};function oa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Jt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=on){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=dd(t,1),e=_n(e,0,1),i=_n(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=oa(a,r,t+1/3),this.g=oa(a,r,t),this.b=oa(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=on){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=on){let i=gh[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Us(t.r),this.g=Us(t.g),this.b=Us(t.b),this}copyLinearToSRGB(t){return this.r=Yo(t.r),this.g=Yo(t.g),this.b=Yo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=on){return Se.fromWorkingColorSpace(rn.copy(this),t),Math.round(_n(rn.r*255,0,255))*65536+Math.round(_n(rn.g*255,0,255))*256+Math.round(_n(rn.b*255,0,255))}getHexString(t=on){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(rn.copy(this),e);let i=rn.r,s=rn.g,r=rn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let d=a-o;switch(c=h<=.5?d/(a+o):d/(2-a-o),a){case i:l=(s-r)/d+(s<r?6:0);break;case s:l=(r-i)/d+2;break;case r:l=(i-s)/d+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(rn.copy(this),e),t.r=rn.r,t.g=rn.g,t.b=rn.b,t}getStyle(t=on){Se.fromWorkingColorSpace(rn.copy(this),t);let e=rn.r,i=rn.g,s=rn.b;return t!==on?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(xi),this.setHSL(xi.h+t,xi.s+e,xi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(xi),t.getHSL(Nr);let i=Wo(xi.h,Nr.h,e),s=Wo(xi.s,Nr.s,e),r=Wo(xi.l,Nr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},rn=new Jt;Jt.NAMES=gh;var wd=0,Ti=class extends Ai{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:wd++}),this.uuid=Ei(),this.name="",this.type="Material",this.blending=zs,this.side=wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=xa,this.blendDst=_a,this.blendEquation=qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Jt(0,0,0),this.blendAlpha=0,this.depthFunc=to,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=lc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=fs,this.stencilZFail=fs,this.stencilZPass=fs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==zs&&(i.blending=this.blending),this.side!==wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==xa&&(i.blendSrc=this.blendSrc),this.blendDst!==_a&&(i.blendDst=this.blendDst),this.blendEquation!==qi&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==to&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==lc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==fs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==fs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==fs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ui=class extends Ti{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new B,Br=new qt,tn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=ba,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=li,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return mh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Br.fromBufferAttribute(this,e),Br.applyMatrix3(t),this.setXY(e,Br.x,Br.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Yn(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Yn(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Yn(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Yn(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==ba&&(t.usage=this.usage),t}};var fo=class extends tn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var po=class extends tn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var En=class extends tn{constructor(t,e,i){super(new Float32Array(t),e,i)}},Ad=0,In=new Be,aa=new an,Ss=new B,bn=new Qi,lr=new Qi,Je=new B,Hn=class n extends Ai{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Ad++}),this.uuid=Ei(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(ph(t)?po:fo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ie().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return In.makeRotationFromQuaternion(t),this.applyMatrix4(In),this}rotateX(t){return In.makeRotationX(t),this.applyMatrix4(In),this}rotateY(t){return In.makeRotationY(t),this.applyMatrix4(In),this}rotateZ(t){return In.makeRotationZ(t),this.applyMatrix4(In),this}translate(t,e,i){return In.makeTranslation(t,e,i),this.applyMatrix4(In),this}scale(t,e,i){return In.makeScale(t,e,i),this.applyMatrix4(In),this}lookAt(t){return aa.lookAt(t),aa.updateMatrix(),this.applyMatrix4(aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ss).negate(),this.translate(Ss.x,Ss.y,Ss.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new En(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Qi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];bn.setFromBufferAttribute(r),this.morphTargetsRelative?(Je.addVectors(this.boundingBox.min,bn.min),this.boundingBox.expandByPoint(Je),Je.addVectors(this.boundingBox.max,bn.max),this.boundingBox.expandByPoint(Je)):(this.boundingBox.expandByPoint(bn.min),this.boundingBox.expandByPoint(bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];lr.setFromBufferAttribute(o),this.morphTargetsRelative?(Je.addVectors(bn.min,lr.min),bn.expandByPoint(Je),Je.addVectors(bn.max,lr.max),bn.expandByPoint(Je)):(bn.expandByPoint(lr.min),bn.expandByPoint(lr.max))}bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Je.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Je));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Je.fromBufferAttribute(o,c),l&&(Ss.fromBufferAttribute(t,c),Je.add(Ss)),s=Math.max(s,i.distanceToSquared(Je))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<i.count;G++)o[G]=new B,l[G]=new B;let c=new B,h=new B,d=new B,u=new qt,f=new qt,x=new qt,_=new B,m=new B;function p(G,tt,y){c.fromBufferAttribute(i,G),h.fromBufferAttribute(i,tt),d.fromBufferAttribute(i,y),u.fromBufferAttribute(r,G),f.fromBufferAttribute(r,tt),x.fromBufferAttribute(r,y),h.sub(c),d.sub(c),f.sub(u),x.sub(u);let R=1/(f.x*x.y-x.x*f.y);isFinite(R)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(d,-f.y).multiplyScalar(R),m.copy(d).multiplyScalar(f.x).addScaledVector(h,-x.x).multiplyScalar(R),o[G].add(_),o[tt].add(_),o[y].add(_),l[G].add(m),l[tt].add(m),l[y].add(m))}let w=this.groups;w.length===0&&(w=[{start:0,count:t.count}]);for(let G=0,tt=w.length;G<tt;++G){let y=w[G],R=y.start,it=y.count;for(let nt=R,z=R+it;nt<z;nt+=3)p(t.getX(nt+0),t.getX(nt+1),t.getX(nt+2))}let M=new B,b=new B,T=new B,I=new B;function P(G){T.fromBufferAttribute(s,G),I.copy(T);let tt=o[G];M.copy(tt),M.sub(T.multiplyScalar(T.dot(tt))).normalize(),b.crossVectors(I,tt);let R=b.dot(l[G])<0?-1:1;a.setXYZW(G,M.x,M.y,M.z,R)}for(let G=0,tt=w.length;G<tt;++G){let y=w[G],R=y.start,it=y.count;for(let nt=R,z=R+it;nt<z;nt+=3)P(t.getX(nt+0)),P(t.getX(nt+1)),P(t.getX(nt+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new tn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let u=0,f=i.count;u<f;u++)i.setXYZ(u,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,d=new B;if(t)for(let u=0,f=t.count;u<f;u+=3){let x=t.getX(u+0),_=t.getX(u+1),m=t.getX(u+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,m),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let u=0,f=e.count;u<f;u+=3)s.fromBufferAttribute(e,u+0),r.fromBufferAttribute(e,u+1),a.fromBufferAttribute(e,u+2),h.subVectors(a,r),d.subVectors(s,r),h.cross(d),i.setXYZ(u+0,h.x,h.y,h.z),i.setXYZ(u+1,h.x,h.y,h.z),i.setXYZ(u+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Je.fromBufferAttribute(t,e),Je.normalize(),t.setXYZ(e,Je.x,Je.y,Je.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,d=o.normalized,u=new c.constructor(l.length*h),f=0,x=0;for(let _=0,m=l.length;_<m;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*h;for(let p=0;p<h;p++)u[x++]=c[f++]}return new tn(u,h,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,d=c.length;h<d;h++){let u=c[h],f=t(u,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let d=0,u=c.length;d<u;d++){let f=c[d];h.push(f.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],d=r[c];for(let u=0,f=d.length;u<f;u++)h.push(d[u].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Sc=new Be,Vi=new uo,Or=new pr,bc=new B,bs=new B,Es=new B,ws=new B,la=new B,kr=new B,Hr=new qt,Vr=new qt,Gr=new qt,Ec=new B,wc=new B,Ac=new B,Wr=new B,Xr=new B,Ke=class extends an{constructor(t=new Hn,e=new ui){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){kr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],d=r[l];h!==0&&(la.fromBufferAttribute(d,t),a?kr.addScaledVector(la,h):kr.addScaledVector(la.sub(e),h))}e.add(kr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Or.copy(i.boundingSphere),Or.applyMatrix4(r),Vi.copy(t.ray).recast(t.near),!(Or.containsPoint(Vi.origin)===!1&&(Vi.intersectSphere(Or,bc)===null||Vi.origin.distanceToSquared(bc)>(t.far-t.near)**2))&&(Sc.copy(r).invert(),Vi.copy(t.ray).applyMatrix4(Sc),!(i.boundingBox!==null&&Vi.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,Vi)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,d=r.attributes.normal,u=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,T=M;b<T;b+=3){let I=o.getX(b),P=o.getX(b+1),G=o.getX(b+2);s=Yr(this,p,t,i,c,h,d,I,P,G),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let w=o.getX(m),M=o.getX(m+1),b=o.getX(m+2);s=Yr(this,a,t,i,c,h,d,w,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=u.length;x<_;x++){let m=u[x],p=a[m.materialIndex],w=Math.max(m.start,f.start),M=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let b=w,T=M;b<T;b+=3){let I=b,P=b+1,G=b+2;s=Yr(this,p,t,i,c,h,d,I,P,G),s&&(s.faceIndex=Math.floor(b/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let x=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let m=x,p=_;m<p;m+=3){let w=m,M=m+1,b=m+2;s=Yr(this,a,t,i,c,h,d,w,M,b),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Td(n,t,e,i,s,r,a,o){let l;if(t.side===yn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===wi,o),l===null)return null;Xr.copy(o),Xr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Xr);return c<e.near||c>e.far?null:{distance:c,point:Xr.clone(),object:n}}function Yr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,bs),n.getVertexPosition(l,Es),n.getVertexPosition(c,ws);let h=Td(n,t,e,i,bs,Es,ws,Wr);if(h){s&&(Hr.fromBufferAttribute(s,o),Vr.fromBufferAttribute(s,l),Gr.fromBufferAttribute(s,c),h.uv=$i.getInterpolation(Wr,bs,Es,ws,Hr,Vr,Gr,new qt)),r&&(Hr.fromBufferAttribute(r,o),Vr.fromBufferAttribute(r,l),Gr.fromBufferAttribute(r,c),h.uv1=$i.getInterpolation(Wr,bs,Es,ws,Hr,Vr,Gr,new qt)),a&&(Ec.fromBufferAttribute(a,o),wc.fromBufferAttribute(a,l),Ac.fromBufferAttribute(a,c),h.normal=$i.getInterpolation(Wr,bs,Es,ws,Ec,wc,Ac,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let d={a:o,b:l,c,normal:new B,materialIndex:0};$i.getNormal(bs,Es,ws,d.normal),h.face=d}return h}var ts=class n extends Hn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],d=[],u=0,f=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new En(c,3)),this.setAttribute("normal",new En(h,3)),this.setAttribute("uv",new En(d,2));function x(_,m,p,w,M,b,T,I,P,G,tt){let y=b/P,R=T/G,it=b/2,nt=T/2,z=I/2,q=P+1,Z=G+1,k=0,H=0,K=new B;for(let rt=0;rt<Z;rt++){let ct=rt*R-nt;for(let yt=0;yt<q;yt++){let kt=yt*y-it;K[_]=kt*w,K[m]=ct*M,K[p]=z,c.push(K.x,K.y,K.z),K[_]=0,K[m]=0,K[p]=I>0?1:-1,h.push(K.x,K.y,K.z),d.push(yt/P),d.push(1-rt/G),k+=1}}for(let rt=0;rt<G;rt++)for(let ct=0;ct<P;ct++){let yt=u+ct+q*rt,kt=u+ct+q*(rt+1),$=u+(ct+1)+q*(rt+1),at=u+(ct+1)+q*rt;l.push(yt,kt,at),l.push(kt,$,at),H+=6}o.addGroup(f,H,tt),f+=H,u+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Hs(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function fn(n){let t={};for(let e=0;e<n.length;e++){let i=Hs(n[e]);for(let s in i)t[s]=i[s]}return t}function Cd(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function xh(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var Rd={clone:Hs,merge:fn},Fd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Pd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Jn=class extends Ti{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Fd,this.fragmentShader=Pd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Hs(t.uniforms),this.uniformsGroups=Cd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},mo=class extends an{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Be,this.projectionMatrix=new Be,this.projectionMatrixInverse=new Be,this.coordinateSystem=ci}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},_i=new B,Tc=new qt,Cc=new qt,pn=class extends mo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=wa*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Go*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return wa*2*Math.atan(Math.tan(Go*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){_i.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(_i.x,_i.y).multiplyScalar(-t/_i.z),_i.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(_i.x,_i.y).multiplyScalar(-t/_i.z)}getViewSize(t,e){return this.getViewBounds(t,Tc,Cc),e.subVectors(Cc,Tc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Go*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},As=-90,Ts=1,Ra=class extends an{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new pn(As,Ts,t,e);s.layers=this.layers,this.add(s);let r=new pn(As,Ts,t,e);r.layers=this.layers,this.add(r);let a=new pn(As,Ts,t,e);a.layers=this.layers,this.add(a);let o=new pn(As,Ts,t,e);o.layers=this.layers,this.add(o);let l=new pn(As,Ts,t,e);l.layers=this.layers,this.add(l);let c=new pn(As,Ts,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===ci)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===oo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,d=t.getRenderTarget(),u=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(d,u,f),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},go=class extends wn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Bs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Fa=class extends hi{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new go(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:xn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ts(5,5,5),r=new Jn({name:"CubemapFromEquirect",uniforms:Hs(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:yn,blending:Mi});r.uniforms.tEquirect.value=e;let a=new Ke(s,r),o=e.minFilter;return e.minFilter===Ji&&(e.minFilter=xn),new Ra(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},ca=new B,Id=new B,Ld=new ie,Bn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=ca.subVectors(i,e).cross(Id.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(ca),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||Ld.getNormalMatrix(t),s=this.coplanarPoint(ca).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Gi=new pr,qr=new B,gr=class{constructor(t=new Bn,e=new Bn,i=new Bn,s=new Bn,r=new Bn,a=new Bn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=ci){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],d=s[6],u=s[7],f=s[8],x=s[9],_=s[10],m=s[11],p=s[12],w=s[13],M=s[14],b=s[15];if(i[0].setComponents(l-r,u-c,m-f,b-p).normalize(),i[1].setComponents(l+r,u+c,m+f,b+p).normalize(),i[2].setComponents(l+a,u+h,m+x,b+w).normalize(),i[3].setComponents(l-a,u-h,m-x,b-w).normalize(),i[4].setComponents(l-o,u-d,m-_,b-M).normalize(),e===ci)i[5].setComponents(l+o,u+d,m+_,b+M).normalize();else if(e===oo)i[5].setComponents(o,d,_,M).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Gi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Gi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Gi)}intersectsSprite(t){return Gi.center.set(0,0,0),Gi.radius=.7071067811865476,Gi.applyMatrix4(t.matrixWorld),this.intersectsSphere(Gi)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(qr.x=s.normal.x>0?t.max.x:t.min.x,qr.y=s.normal.y>0?t.max.y:t.min.y,qr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(qr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function _h(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function Dd(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let d=c.array,u=c.usage,f=d.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,d,u),c.onUploadCallback();let _;if(d instanceof Float32Array)_=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)_=n.SHORT;else if(d instanceof Uint32Array)_=n.UNSIGNED_INT;else if(d instanceof Int32Array)_=n.INT;else if(d instanceof Int8Array)_=n.BYTE;else if(d instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:x,type:_,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,h,d){let u=h.array,f=h._updateRange,x=h.updateRanges;if(n.bindBuffer(d,c),f.count===-1&&x.length===0&&n.bufferSubData(d,0,u),x.length!==0){for(let _=0,m=x.length;_<m;_++){let p=x[_];e?n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u,p.start,p.count):n.bufferSubData(d,p.start*u.BYTES_PER_ELEMENT,u.subarray(p.start,p.start+p.count))}h.clearUpdateRanges()}f.count!==-1&&(e?n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u,f.offset,f.count):n.bufferSubData(d,f.offset*u.BYTES_PER_ELEMENT,u.subarray(f.offset,f.offset+f.count)),f.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let u=i.get(c);(!u||u.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,h));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,h),d.version=c.version}}return{get:a,remove:o,update:l}}var Vs=class n extends Hn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,d=t/o,u=e/l,f=[],x=[],_=[],m=[];for(let p=0;p<h;p++){let w=p*u-a;for(let M=0;M<c;M++){let b=M*d-r;x.push(b,-w,0),_.push(0,0,1),m.push(M/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let w=0;w<o;w++){let M=w+c*p,b=w+c*(p+1),T=w+1+c*(p+1),I=w+1+c*p;f.push(M,b,I),f.push(b,T,I)}this.setIndex(f),this.setAttribute("position",new En(x,3)),this.setAttribute("normal",new En(_,3)),this.setAttribute("uv",new En(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},zd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Ud=`#ifdef USE_ALPHAHASH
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
#endif`,Nd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,kd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hd=`#ifdef USE_AOMAP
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
#endif`,Vd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gd=`#ifdef USE_BATCHING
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
#endif`,Wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Yd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Zd=`#ifdef USE_IRIDESCENCE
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
#endif`,Jd=`#ifdef USE_BUMPMAP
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
#endif`,$d=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Kd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,jd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Qd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ef=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,nf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,sf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,rf=`#define PI 3.141592653589793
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
} // validated`,of=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,af=`vec3 transformedNormal = objectNormal;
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
#endif`,lf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,cf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,hf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,uf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,df="gl_FragColor = linearToOutputTexel( gl_FragColor );",ff=`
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
}`,pf=`#ifdef USE_ENVMAP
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
#endif`,mf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,gf=`#ifdef USE_ENVMAP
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
#endif`,xf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,_f=`#ifdef USE_ENVMAP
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
#endif`,yf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sf=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bf=`#ifdef USE_GRADIENTMAP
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
}`,Ef=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,wf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Af=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Tf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cf=`uniform bool receiveShadow;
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
#endif`,Rf=`#ifdef USE_ENVMAP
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
#endif`,Ff=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,If=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lf=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Df=`PhysicalMaterial material;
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
#endif`,zf=`struct PhysicalMaterial {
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
}`,Uf=`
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
#endif`,Nf=`#if defined( RE_IndirectDiffuse )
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
#endif`,Bf=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Of=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kf=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Hf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,Vf=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Gf=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wf=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xf=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Yf=`#if defined( USE_POINTS_UV )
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
#endif`,qf=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zf=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jf=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,$f=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Kf=`#ifdef USE_MORPHNORMALS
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
#endif`,jf=`#ifdef USE_MORPHTARGETS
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
#endif`,Qf=`#ifdef USE_MORPHTARGETS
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
#endif`,tp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,ep=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,np=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ip=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,rp=`#ifdef USE_NORMALMAP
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
#endif`,op=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,hp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,up=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,dp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,fp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,pp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,_p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,vp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Mp=`float getShadowMask() {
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
}`,Sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,bp=`#ifdef USE_SKINNING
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
#endif`,Ep=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,wp=`#ifdef USE_SKINNING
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
#endif`,Ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Tp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Fp=`#ifdef USE_TRANSMISSION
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
#endif`,Pp=`#ifdef USE_TRANSMISSION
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
#endif`,Ip=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,zp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Up=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Np=`uniform sampler2D t2D;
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
}`,Bp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Op=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Hp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vp=`#include <common>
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
}`,Gp=`#if DEPTH_PACKING == 3200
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
}`,Wp=`#define DISTANCE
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
}`,Xp=`#define DISTANCE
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
}`,Yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,qp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zp=`uniform float scale;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,$p=`#include <common>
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
}`,Kp=`uniform vec3 diffuse;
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
}`,jp=`#define LAMBERT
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
}`,Qp=`#define LAMBERT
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
}`,tm=`#define MATCAP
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
}`,em=`#define MATCAP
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
}`,nm=`#define NORMAL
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
}`,im=`#define NORMAL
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
}`,sm=`#define PHONG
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
}`,rm=`#define PHONG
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
}`,om=`#define STANDARD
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
}`,am=`#define STANDARD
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
}`,lm=`#define TOON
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
}`,cm=`#define TOON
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
}`,hm=`uniform float size;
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
}`,um=`uniform vec3 diffuse;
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
}`,dm=`#include <common>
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
}`,fm=`uniform vec3 color;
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
}`,pm=`uniform float rotation;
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
}`,mm=`uniform vec3 diffuse;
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
}`,ne={alphahash_fragment:zd,alphahash_pars_fragment:Ud,alphamap_fragment:Nd,alphamap_pars_fragment:Bd,alphatest_fragment:Od,alphatest_pars_fragment:kd,aomap_fragment:Hd,aomap_pars_fragment:Vd,batching_pars_vertex:Gd,batching_vertex:Wd,begin_vertex:Xd,beginnormal_vertex:Yd,bsdfs:qd,iridescence_fragment:Zd,bumpmap_pars_fragment:Jd,clipping_planes_fragment:$d,clipping_planes_pars_fragment:Kd,clipping_planes_pars_vertex:jd,clipping_planes_vertex:Qd,color_fragment:tf,color_pars_fragment:ef,color_pars_vertex:nf,color_vertex:sf,common:rf,cube_uv_reflection_fragment:of,defaultnormal_vertex:af,displacementmap_pars_vertex:lf,displacementmap_vertex:cf,emissivemap_fragment:hf,emissivemap_pars_fragment:uf,colorspace_fragment:df,colorspace_pars_fragment:ff,envmap_fragment:pf,envmap_common_pars_fragment:mf,envmap_pars_fragment:gf,envmap_pars_vertex:xf,envmap_physical_pars_fragment:Rf,envmap_vertex:_f,fog_vertex:yf,fog_pars_vertex:vf,fog_fragment:Mf,fog_pars_fragment:Sf,gradientmap_pars_fragment:bf,lightmap_fragment:Ef,lightmap_pars_fragment:wf,lights_lambert_fragment:Af,lights_lambert_pars_fragment:Tf,lights_pars_begin:Cf,lights_toon_fragment:Ff,lights_toon_pars_fragment:Pf,lights_phong_fragment:If,lights_phong_pars_fragment:Lf,lights_physical_fragment:Df,lights_physical_pars_fragment:zf,lights_fragment_begin:Uf,lights_fragment_maps:Nf,lights_fragment_end:Bf,logdepthbuf_fragment:Of,logdepthbuf_pars_fragment:kf,logdepthbuf_pars_vertex:Hf,logdepthbuf_vertex:Vf,map_fragment:Gf,map_pars_fragment:Wf,map_particle_fragment:Xf,map_particle_pars_fragment:Yf,metalnessmap_fragment:qf,metalnessmap_pars_fragment:Zf,morphinstance_vertex:Jf,morphcolor_vertex:$f,morphnormal_vertex:Kf,morphtarget_pars_vertex:jf,morphtarget_vertex:Qf,normal_fragment_begin:tp,normal_fragment_maps:ep,normal_pars_fragment:np,normal_pars_vertex:ip,normal_vertex:sp,normalmap_pars_fragment:rp,clearcoat_normal_fragment_begin:op,clearcoat_normal_fragment_maps:ap,clearcoat_pars_fragment:lp,iridescence_pars_fragment:cp,opaque_fragment:hp,packing:up,premultiplied_alpha_fragment:dp,project_vertex:fp,dithering_fragment:pp,dithering_pars_fragment:mp,roughnessmap_fragment:gp,roughnessmap_pars_fragment:xp,shadowmap_pars_fragment:_p,shadowmap_pars_vertex:yp,shadowmap_vertex:vp,shadowmask_pars_fragment:Mp,skinbase_vertex:Sp,skinning_pars_vertex:bp,skinning_vertex:Ep,skinnormal_vertex:wp,specularmap_fragment:Ap,specularmap_pars_fragment:Tp,tonemapping_fragment:Cp,tonemapping_pars_fragment:Rp,transmission_fragment:Fp,transmission_pars_fragment:Pp,uv_pars_fragment:Ip,uv_pars_vertex:Lp,uv_vertex:Dp,worldpos_vertex:zp,background_vert:Up,background_frag:Np,backgroundCube_vert:Bp,backgroundCube_frag:Op,cube_vert:kp,cube_frag:Hp,depth_vert:Vp,depth_frag:Gp,distanceRGBA_vert:Wp,distanceRGBA_frag:Xp,equirect_vert:Yp,equirect_frag:qp,linedashed_vert:Zp,linedashed_frag:Jp,meshbasic_vert:$p,meshbasic_frag:Kp,meshlambert_vert:jp,meshlambert_frag:Qp,meshmatcap_vert:tm,meshmatcap_frag:em,meshnormal_vert:nm,meshnormal_frag:im,meshphong_vert:sm,meshphong_frag:rm,meshphysical_vert:om,meshphysical_frag:am,meshtoon_vert:lm,meshtoon_frag:cm,points_vert:hm,points_frag:um,shadow_vert:dm,shadow_frag:fm,sprite_vert:pm,sprite_frag:mm},ft={common:{diffuse:{value:new Jt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ie}},envmap:{envMap:{value:null},envMapRotation:{value:new ie},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ie}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ie}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ie},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ie},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ie},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ie}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ie}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ie}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Jt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Jt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0},uvTransform:{value:new ie}},sprite:{diffuse:{value:new Jt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ie},alphaMap:{value:null},alphaMapTransform:{value:new ie},alphaTest:{value:0}}},Xn={basic:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:ne.meshbasic_vert,fragmentShader:ne.meshbasic_frag},lambert:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ne.meshlambert_vert,fragmentShader:ne.meshlambert_frag},phong:{uniforms:fn([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)},specular:{value:new Jt(1118481)},shininess:{value:30}}]),vertexShader:ne.meshphong_vert,fragmentShader:ne.meshphong_frag},standard:{uniforms:fn([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag},toon:{uniforms:fn([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Jt(0)}}]),vertexShader:ne.meshtoon_vert,fragmentShader:ne.meshtoon_frag},matcap:{uniforms:fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:ne.meshmatcap_vert,fragmentShader:ne.meshmatcap_frag},points:{uniforms:fn([ft.points,ft.fog]),vertexShader:ne.points_vert,fragmentShader:ne.points_frag},dashed:{uniforms:fn([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ne.linedashed_vert,fragmentShader:ne.linedashed_frag},depth:{uniforms:fn([ft.common,ft.displacementmap]),vertexShader:ne.depth_vert,fragmentShader:ne.depth_frag},normal:{uniforms:fn([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:ne.meshnormal_vert,fragmentShader:ne.meshnormal_frag},sprite:{uniforms:fn([ft.sprite,ft.fog]),vertexShader:ne.sprite_vert,fragmentShader:ne.sprite_frag},background:{uniforms:{uvTransform:{value:new ie},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ne.background_vert,fragmentShader:ne.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ie}},vertexShader:ne.backgroundCube_vert,fragmentShader:ne.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ne.cube_vert,fragmentShader:ne.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ne.equirect_vert,fragmentShader:ne.equirect_frag},distanceRGBA:{uniforms:fn([ft.common,ft.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ne.distanceRGBA_vert,fragmentShader:ne.distanceRGBA_frag},shadow:{uniforms:fn([ft.lights,ft.fog,{color:{value:new Jt(0)},opacity:{value:1}}]),vertexShader:ne.shadow_vert,fragmentShader:ne.shadow_frag}};Xn.physical={uniforms:fn([Xn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ie},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ie},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ie},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ie},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ie},sheen:{value:0},sheenColor:{value:new Jt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ie},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ie},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ie},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ie},attenuationDistance:{value:0},attenuationColor:{value:new Jt(0)},specularColor:{value:new Jt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ie},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ie},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ie}}]),vertexShader:ne.meshphysical_vert,fragmentShader:ne.meshphysical_frag};var Zr={r:0,b:0,g:0},Wi=new Zn,gm=new Be;function xm(n,t,e,i,s,r,a){let o=new Jt(0),l=r===!0?0:1,c,h,d=null,u=0,f=null;function x(m,p){let w=!1,M=p.isScene===!0?p.background:null;M&&M.isTexture&&(M=(p.backgroundBlurriness>0?e:t).get(M)),M===null?_(o,l):M&&M.isColor&&(_(M,1),w=!0);let b=n.xr.getEnvironmentBlendMode();b==="additive"?i.buffers.color.setClear(0,0,0,1,a):b==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||w)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),M&&(M.isCubeTexture||M.mapping===Co)?(h===void 0&&(h=new Ke(new ts(1,1,1),new Jn({name:"BackgroundCubeMaterial",uniforms:Hs(Xn.backgroundCube.uniforms),vertexShader:Xn.backgroundCube.vertexShader,fragmentShader:Xn.backgroundCube.fragmentShader,side:yn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(T,I,P){this.matrixWorld.copyPosition(P.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Wi.copy(p.backgroundRotation),Wi.x*=-1,Wi.y*=-1,Wi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Wi.y*=-1,Wi.z*=-1),h.material.uniforms.envMap.value=M,h.material.uniforms.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(gm.makeRotationFromEuler(Wi)),h.material.toneMapped=Se.getTransfer(M.colorSpace)!==Fe,(d!==M||u!==M.version||f!==n.toneMapping)&&(h.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),h.layers.enableAll(),m.unshift(h,h.geometry,h.material,0,0,null)):M&&M.isTexture&&(c===void 0&&(c=new Ke(new Vs(2,2),new Jn({name:"BackgroundMaterial",uniforms:Hs(Xn.background.uniforms),vertexShader:Xn.background.vertexShader,fragmentShader:Xn.background.fragmentShader,side:wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=M,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Se.getTransfer(M.colorSpace)!==Fe,M.matrixAutoUpdate===!0&&M.updateMatrix(),c.material.uniforms.uvTransform.value.copy(M.matrix),(d!==M||u!==M.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=M,u=M.version,f=n.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function _(m,p){m.getRGB(Zr,xh(n)),i.buffers.color.setClear(Zr.r,Zr.g,Zr.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(m,p=1){o.set(m),l=p,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,_(o,l)},render:x}}function _m(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=m(null),c=l,h=!1;function d(z,q,Z,k,H){let K=!1;if(a){let rt=_(k,Z,q);c!==rt&&(c=rt,f(c.object)),K=p(z,k,Z,H),K&&w(z,k,Z,H)}else{let rt=q.wireframe===!0;(c.geometry!==k.id||c.program!==Z.id||c.wireframe!==rt)&&(c.geometry=k.id,c.program=Z.id,c.wireframe=rt,K=!0)}H!==null&&e.update(H,n.ELEMENT_ARRAY_BUFFER),(K||h)&&(h=!1,G(z,q,Z,k),H!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(H).buffer))}function u(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function f(z){return i.isWebGL2?n.bindVertexArray(z):r.bindVertexArrayOES(z)}function x(z){return i.isWebGL2?n.deleteVertexArray(z):r.deleteVertexArrayOES(z)}function _(z,q,Z){let k=Z.wireframe===!0,H=o[z.id];H===void 0&&(H={},o[z.id]=H);let K=H[q.id];K===void 0&&(K={},H[q.id]=K);let rt=K[k];return rt===void 0&&(rt=m(u()),K[k]=rt),rt}function m(z){let q=[],Z=[],k=[];for(let H=0;H<s;H++)q[H]=0,Z[H]=0,k[H]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:Z,attributeDivisors:k,object:z,attributes:{},index:null}}function p(z,q,Z,k){let H=c.attributes,K=q.attributes,rt=0,ct=Z.getAttributes();for(let yt in ct)if(ct[yt].location>=0){let $=H[yt],at=K[yt];if(at===void 0&&(yt==="instanceMatrix"&&z.instanceMatrix&&(at=z.instanceMatrix),yt==="instanceColor"&&z.instanceColor&&(at=z.instanceColor)),$===void 0||$.attribute!==at||at&&$.data!==at.data)return!0;rt++}return c.attributesNum!==rt||c.index!==k}function w(z,q,Z,k){let H={},K=q.attributes,rt=0,ct=Z.getAttributes();for(let yt in ct)if(ct[yt].location>=0){let $=K[yt];$===void 0&&(yt==="instanceMatrix"&&z.instanceMatrix&&($=z.instanceMatrix),yt==="instanceColor"&&z.instanceColor&&($=z.instanceColor));let at={};at.attribute=$,$&&$.data&&(at.data=$.data),H[yt]=at,rt++}c.attributes=H,c.attributesNum=rt,c.index=k}function M(){let z=c.newAttributes;for(let q=0,Z=z.length;q<Z;q++)z[q]=0}function b(z){T(z,0)}function T(z,q){let Z=c.newAttributes,k=c.enabledAttributes,H=c.attributeDivisors;Z[z]=1,k[z]===0&&(n.enableVertexAttribArray(z),k[z]=1),H[z]!==q&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](z,q),H[z]=q)}function I(){let z=c.newAttributes,q=c.enabledAttributes;for(let Z=0,k=q.length;Z<k;Z++)q[Z]!==z[Z]&&(n.disableVertexAttribArray(Z),q[Z]=0)}function P(z,q,Z,k,H,K,rt){rt===!0?n.vertexAttribIPointer(z,q,Z,H,K):n.vertexAttribPointer(z,q,Z,k,H,K)}function G(z,q,Z,k){if(i.isWebGL2===!1&&(z.isInstancedMesh||k.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;M();let H=k.attributes,K=Z.getAttributes(),rt=q.defaultAttributeValues;for(let ct in K){let yt=K[ct];if(yt.location>=0){let kt=H[ct];if(kt===void 0&&(ct==="instanceMatrix"&&z.instanceMatrix&&(kt=z.instanceMatrix),ct==="instanceColor"&&z.instanceColor&&(kt=z.instanceColor)),kt!==void 0){let $=kt.normalized,at=kt.itemSize,_t=e.get(kt);if(_t===void 0)continue;let Lt=_t.buffer,Tt=_t.type,vt=_t.bytesPerElement,de=i.isWebGL2===!0&&(Tt===n.INT||Tt===n.UNSIGNED_INT||kt.gpuType===rh);if(kt.isInterleavedBufferAttribute){let Ht=kt.data,V=Ht.stride,Ge=kt.offset;if(Ht.isInstancedInterleavedBuffer){for(let Et=0;Et<yt.locationSize;Et++)T(yt.location+Et,Ht.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Et=0;Et<yt.locationSize;Et++)b(yt.location+Et);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Et=0;Et<yt.locationSize;Et++)P(yt.location+Et,at/yt.locationSize,Tt,$,V*vt,(Ge+at/yt.locationSize*Et)*vt,de)}else{if(kt.isInstancedBufferAttribute){for(let Ht=0;Ht<yt.locationSize;Ht++)T(yt.location+Ht,kt.meshPerAttribute);z.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=kt.meshPerAttribute*kt.count)}else for(let Ht=0;Ht<yt.locationSize;Ht++)b(yt.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Ht=0;Ht<yt.locationSize;Ht++)P(yt.location+Ht,at/yt.locationSize,Tt,$,at*vt,at/yt.locationSize*Ht*vt,de)}}else if(rt!==void 0){let $=rt[ct];if($!==void 0)switch($.length){case 2:n.vertexAttrib2fv(yt.location,$);break;case 3:n.vertexAttrib3fv(yt.location,$);break;case 4:n.vertexAttrib4fv(yt.location,$);break;default:n.vertexAttrib1fv(yt.location,$)}}}}I()}function tt(){it();for(let z in o){let q=o[z];for(let Z in q){let k=q[Z];for(let H in k)x(k[H].object),delete k[H];delete q[Z]}delete o[z]}}function y(z){if(o[z.id]===void 0)return;let q=o[z.id];for(let Z in q){let k=q[Z];for(let H in k)x(k[H].object),delete k[H];delete q[Z]}delete o[z.id]}function R(z){for(let q in o){let Z=o[q];if(Z[z.id]===void 0)continue;let k=Z[z.id];for(let H in k)x(k[H].object),delete k[H];delete Z[z.id]}}function it(){nt(),h=!0,c!==l&&(c=l,f(c.object))}function nt(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:d,reset:it,resetDefaultState:nt,dispose:tt,releaseStatesOfGeometry:y,releaseStatesOfProgram:R,initAttributes:M,enableAttribute:b,disableUnusedAttributes:I}}function ym(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,d){n.drawArrays(r,h,d),e.update(d,r,1)}function l(h,d,u){if(u===0)return;let f,x;if(s)f=n,x="drawArraysInstanced";else if(f=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[x](r,h,d,u),e.update(d,r,u)}function c(h,d,u){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let x=0;x<u;x++)this.render(h[x],d[x]);else{f.multiDrawArraysWEBGL(r,h,0,d,0,u);let x=0;for(let _=0;_<u;_++)x+=d[_];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function vm(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let P=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(P.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(P){if(P==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";P="mediump"}return P==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),u=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),m=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),w=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),M=u>0,b=a||t.has("OES_texture_float"),T=M&&b,I=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:d,maxVertexTextures:u,maxTextureSize:f,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:w,vertexTextures:M,floatFragmentTextures:b,floatVertexTextures:T,maxSamples:I}}function Mm(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Bn,o=new ie,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,u){let f=d.length!==0||u||i!==0||s;return s=u,i=d.length,f},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,u){e=h(d,u,0)},this.setState=function(d,u,f){let x=d.clippingPlanes,_=d.clipIntersection,m=d.clipShadows,p=n.get(d);if(!s||x===null||x.length===0||r&&!m)r?h(null):c();else{let w=r?0:i,M=w*4,b=p.clippingState||null;l.value=b,b=h(x,u,M,f);for(let T=0;T!==M;++T)b[T]=e[T];p.clippingState=b,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=w}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(d,u,f,x){let _=d!==null?d.length:0,m=null;if(_!==0){if(m=l.value,x!==!0||m===null){let p=f+_*4,w=u.matrixWorldInverse;o.getNormalMatrix(w),(m===null||m.length<p)&&(m=new Float32Array(p));for(let M=0,b=f;M!==_;++M,b+=4)a.copy(d[M]).applyMatrix4(w,o),a.normal.toArray(m,b),m[b+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,m}}function Sm(n){let t=new WeakMap;function e(a,o){return o===ya?a.mapping=Bs:o===va&&(a.mapping=Os),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===ya||o===va)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Fa(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var xo=class extends mo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ls=4,Rc=[.125,.215,.35,.446,.526,.582],Zi=20,ha=new xo,Fc=new Jt,ua=null,da=0,fa=0,Yi=(1+Math.sqrt(5))/2,Cs=1/Yi,Pc=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,Yi,Cs),new B(0,Yi,-Cs),new B(Cs,0,Yi),new B(-Cs,0,Yi),new B(Yi,Cs,0),new B(-Yi,Cs,0)],_o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Dc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(ua,da,fa),t.scissorTest=!1,Jr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Bs||t.mapping===Os?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),ua=this._renderer.getRenderTarget(),da=this._renderer.getActiveCubeFace(),fa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:xn,minFilter:xn,generateMipmaps:!1,type:fr,format:kn,colorSpace:Fi,depthBuffer:!1},s=Ic(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Ic(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=bm(r)),this._blurMaterial=Em(r,t,e)}return s}_compileMaterial(t){let e=new Ke(this._lodPlanes[0],t);this._renderer.compile(e,ha)}_sceneToCubeUV(t,e,i,s){let o=new pn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,d=h.autoClear,u=h.toneMapping;h.getClearColor(Fc),h.toneMapping=Si,h.autoClear=!1;let f=new ui({name:"PMREM.Background",side:yn,depthWrite:!1,depthTest:!1}),x=new Ke(new ts,f),_=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,_=!0):(f.color.copy(Fc),_=!0);for(let p=0;p<6;p++){let w=p%3;w===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):w===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let M=this._cubeSize;Jr(s,w*M,p>2?M:0,M,M),h.setRenderTarget(s),_&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=u,h.autoClear=d,t.background=m}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Bs||t.mapping===Os;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Dc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Lc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ke(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Jr(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ha)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Pc[(s-1)%Pc.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,d=new Ke(this._lodPlanes[s],c),u=c.uniforms,f=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Zi-1),_=r/x,m=isFinite(r)?1+Math.floor(h*_):Zi;m>Zi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Zi}`);let p=[],w=0;for(let P=0;P<Zi;++P){let G=P/_,tt=Math.exp(-G*G/2);p.push(tt),P===0?w+=tt:P<m&&(w+=2*tt)}for(let P=0;P<p.length;P++)p[P]=p[P]/w;u.envMap.value=t.texture,u.samples.value=m,u.weights.value=p,u.latitudinal.value=a==="latitudinal",o&&(u.poleAxis.value=o);let{_lodMax:M}=this;u.dTheta.value=x,u.mipInt.value=M-i;let b=this._sizeLods[s],T=3*b*(s>M-Ls?s-M+Ls:0),I=4*(this._cubeSize-b);Jr(e,T,I,3*b,2*b),l.setRenderTarget(e),l.render(d,ha)}};function bm(n){let t=[],e=[],i=[],s=n,r=n-Ls+1+Rc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Ls?l=Rc[a-n+Ls-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,d=1+c,u=[h,h,d,h,d,d,h,h,d,d,h,d],f=6,x=6,_=3,m=2,p=1,w=new Float32Array(_*x*f),M=new Float32Array(m*x*f),b=new Float32Array(p*x*f);for(let I=0;I<f;I++){let P=I%3*2/3-1,G=I>2?0:-1,tt=[P,G,0,P+2/3,G,0,P+2/3,G+1,0,P,G,0,P+2/3,G+1,0,P,G+1,0];w.set(tt,_*x*I),M.set(u,m*x*I);let y=[I,I,I,I,I,I];b.set(y,p*x*I)}let T=new Hn;T.setAttribute("position",new tn(w,_)),T.setAttribute("uv",new tn(M,m)),T.setAttribute("faceIndex",new tn(b,p)),t.push(T),s>Ls&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Ic(n,t,e){let i=new hi(n,t,e);return i.texture.mapping=Co,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Jr(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Em(n,t,e){let i=new Float32Array(Zi),s=new B(0,1,0);return new Jn({name:"SphericalGaussianBlur",defines:{n:Zi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:al(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Lc(){return new Jn({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:al(),fragmentShader:`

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
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function Dc(){return new Jn({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:al(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Mi,depthTest:!1,depthWrite:!1})}function al(){return`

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
	`}function wm(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===ya||l===va,h=l===Bs||l===Os;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new _o(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||h&&d&&s(d)){e===null&&(e=new _o(n));let u=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,u),o.addEventListener("dispose",r),u.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Am(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Tm(n,t,e,i){let s={},r=new WeakMap;function a(d){let u=d.target;u.index!==null&&t.remove(u.index);for(let x in u.attributes)t.remove(u.attributes[x]);for(let x in u.morphAttributes){let _=u.morphAttributes[x];for(let m=0,p=_.length;m<p;m++)t.remove(_[m])}u.removeEventListener("dispose",a),delete s[u.id];let f=r.get(u);f&&(t.remove(f),r.delete(u)),i.releaseStatesOfGeometry(u),u.isInstancedBufferGeometry===!0&&delete u._maxInstanceCount,e.memory.geometries--}function o(d,u){return s[u.id]===!0||(u.addEventListener("dispose",a),s[u.id]=!0,e.memory.geometries++),u}function l(d){let u=d.attributes;for(let x in u)t.update(u[x],n.ARRAY_BUFFER);let f=d.morphAttributes;for(let x in f){let _=f[x];for(let m=0,p=_.length;m<p;m++)t.update(_[m],n.ARRAY_BUFFER)}}function c(d){let u=[],f=d.index,x=d.attributes.position,_=0;if(f!==null){let w=f.array;_=f.version;for(let M=0,b=w.length;M<b;M+=3){let T=w[M+0],I=w[M+1],P=w[M+2];u.push(T,I,I,P,P,T)}}else if(x!==void 0){let w=x.array;_=x.version;for(let M=0,b=w.length/3-1;M<b;M+=3){let T=M+0,I=M+1,P=M+2;u.push(T,I,I,P,P,T)}}else return;let m=new(ph(u)?po:fo)(u,1);m.version=_;let p=r.get(d);p&&t.remove(p),r.set(d,m)}function h(d){let u=r.get(d);if(u){let f=d.index;f!==null&&u.version<f.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:l,getWireframeAttribute:h}}function Cm(n,t,e,i){let s=i.isWebGL2,r;function a(f){r=f}let o,l;function c(f){o=f.type,l=f.bytesPerElement}function h(f,x){n.drawElements(r,x,o,f*l),e.update(x,r,1)}function d(f,x,_){if(_===0)return;let m,p;if(s)m=n,p="drawElementsInstanced";else if(m=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,x,o,f*l,_),e.update(x,r,_)}function u(f,x,_){if(_===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<_;p++)this.render(f[p]/l,x[p]);else{m.multiDrawElementsWEBGL(r,x,0,o,f,0,_);let p=0;for(let w=0;w<_;w++)p+=x[w];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=d,this.renderMultiDraw=u}function Rm(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function Fm(n,t){return n[0]-t[0]}function Pm(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Im(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new $e,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,d){let u=c.morphTargetInfluences;if(t.isWebGL2===!0){let f=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=f!==void 0?f.length:0,_=r.get(h);if(_===void 0||_.count!==x){let it=function(){y.dispose(),r.delete(h),h.removeEventListener("dispose",it)};_!==void 0&&_.texture.dispose();let m=h.morphAttributes.position!==void 0,p=h.morphAttributes.normal!==void 0,w=h.morphAttributes.color!==void 0,M=h.morphAttributes.position||[],b=h.morphAttributes.normal||[],T=h.morphAttributes.color||[],I=0;m===!0&&(I=1),p===!0&&(I=2),w===!0&&(I=3);let P=h.attributes.position.count*I,G=1;P>t.maxTextureSize&&(G=Math.ceil(P/t.maxTextureSize),P=t.maxTextureSize);let tt=new Float32Array(P*G*4*x),y=new ho(tt,P,G,x);y.type=li,y.needsUpdate=!0;let R=I*4;for(let nt=0;nt<x;nt++){let z=M[nt],q=b[nt],Z=T[nt],k=P*G*4*nt;for(let H=0;H<z.count;H++){let K=H*R;m===!0&&(a.fromBufferAttribute(z,H),tt[k+K+0]=a.x,tt[k+K+1]=a.y,tt[k+K+2]=a.z,tt[k+K+3]=0),p===!0&&(a.fromBufferAttribute(q,H),tt[k+K+4]=a.x,tt[k+K+5]=a.y,tt[k+K+6]=a.z,tt[k+K+7]=0),w===!0&&(a.fromBufferAttribute(Z,H),tt[k+K+8]=a.x,tt[k+K+9]=a.y,tt[k+K+10]=a.z,tt[k+K+11]=Z.itemSize===4?a.w:1)}}_={count:x,texture:y,size:new qt(P,G)},r.set(h,_),h.addEventListener("dispose",it)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let m=0;for(let w=0;w<u.length;w++)m+=u[w];let p=h.morphTargetsRelative?1:1-m;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",u)}d.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let f=u===void 0?0:u.length,x=i[h.id];if(x===void 0||x.length!==f){x=[];for(let M=0;M<f;M++)x[M]=[M,0];i[h.id]=x}for(let M=0;M<f;M++){let b=x[M];b[0]=M,b[1]=u[M]}x.sort(Pm);for(let M=0;M<8;M++)M<f&&x[M][1]?(o[M][0]=x[M][0],o[M][1]=x[M][1]):(o[M][0]=Number.MAX_SAFE_INTEGER,o[M][1]=0);o.sort(Fm);let _=h.morphAttributes.position,m=h.morphAttributes.normal,p=0;for(let M=0;M<8;M++){let b=o[M],T=b[0],I=b[1];T!==Number.MAX_SAFE_INTEGER&&I?(_&&h.getAttribute("morphTarget"+M)!==_[T]&&h.setAttribute("morphTarget"+M,_[T]),m&&h.getAttribute("morphNormal"+M)!==m[T]&&h.setAttribute("morphNormal"+M,m[T]),s[M]=I,p+=I):(_&&h.hasAttribute("morphTarget"+M)===!0&&h.deleteAttribute("morphTarget"+M),m&&h.hasAttribute("morphNormal"+M)===!0&&h.deleteAttribute("morphNormal"+M),s[M]=0)}let w=h.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",w),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function Lm(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,d=t.get(l,h);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let u=l.skeleton;s.get(u)!==c&&(u.update(),s.set(u,c))}return d}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var yo=class extends wn{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:ji,h!==ji&&h!==ks)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===ji&&(i=vi),i===void 0&&h===ks&&(i=Ki),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=l!==void 0?l:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},yh=new wn,vh=new yo(1,1);vh.compareFunction=fh;var Mh=new ho,Sh=new Ca,bh=new go,zc=[],Uc=[],Nc=new Float32Array(16),Bc=new Float32Array(9),Oc=new Float32Array(4);function Xs(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=zc[s];if(r===void 0&&(r=new Float32Array(s),zc[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Fo(n,t){let e=Uc[t];e===void 0&&(e=new Int32Array(t),Uc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function Dm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function Um(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function Nm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function Bm(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Oc.set(i),n.uniformMatrix2fv(this.addr,!1,Oc),qe(e,i)}}function Om(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Bc.set(i),n.uniformMatrix3fv(this.addr,!1,Bc),qe(e,i)}}function km(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Nc.set(i),n.uniformMatrix4fv(this.addr,!1,Nc),qe(e,i)}}function Hm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function Vm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function Gm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function Wm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function Xm(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function Ym(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function qm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function Zm(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function Jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?vh:yh;e.setTexture2D(t||r,s)}function $m(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Sh,s)}function Km(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||bh,s)}function jm(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Mh,s)}function Qm(n){switch(n){case 5126:return Dm;case 35664:return zm;case 35665:return Um;case 35666:return Nm;case 35674:return Bm;case 35675:return Om;case 35676:return km;case 5124:case 35670:return Hm;case 35667:case 35671:return Vm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return Ym;case 36295:return qm;case 36296:return Zm;case 35678:case 36198:case 36298:case 36306:case 35682:return Jm;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Km;case 36289:case 36303:case 36311:case 36292:return jm}}function t0(n,t){n.uniform1fv(this.addr,t)}function e0(n,t){let e=Xs(t,this.size,2);n.uniform2fv(this.addr,e)}function n0(n,t){let e=Xs(t,this.size,3);n.uniform3fv(this.addr,e)}function i0(n,t){let e=Xs(t,this.size,4);n.uniform4fv(this.addr,e)}function s0(n,t){let e=Xs(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function r0(n,t){let e=Xs(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function o0(n,t){let e=Xs(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function a0(n,t){n.uniform1iv(this.addr,t)}function l0(n,t){n.uniform2iv(this.addr,t)}function c0(n,t){n.uniform3iv(this.addr,t)}function h0(n,t){n.uniform4iv(this.addr,t)}function u0(n,t){n.uniform1uiv(this.addr,t)}function d0(n,t){n.uniform2uiv(this.addr,t)}function f0(n,t){n.uniform3uiv(this.addr,t)}function p0(n,t){n.uniform4uiv(this.addr,t)}function m0(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||yh,r[a])}function g0(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Sh,r[a])}function x0(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||bh,r[a])}function _0(n,t,e){let i=this.cache,s=t.length,r=Fo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Mh,r[a])}function y0(n){switch(n){case 5126:return t0;case 35664:return e0;case 35665:return n0;case 35666:return i0;case 35674:return s0;case 35675:return r0;case 35676:return o0;case 5124:case 35670:return a0;case 35667:case 35671:return l0;case 35668:case 35672:return c0;case 35669:case 35673:return h0;case 5125:return u0;case 36294:return d0;case 36295:return f0;case 36296:return p0;case 35678:case 36198:case 36298:case 36306:case 35682:return m0;case 35679:case 36299:case 36307:return g0;case 35680:case 36300:case 36308:case 36293:return x0;case 36289:case 36303:case 36311:case 36292:return _0}}var Pa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=Qm(e.type)}},Ia=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=y0(e.type)}},La=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},pa=/(\w+)(\])?(\[|\.)?/g;function kc(n,t){n.seq.push(t),n.map[t.id]=t}function v0(n,t,e){let i=n.name,s=i.length;for(pa.lastIndex=0;;){let r=pa.exec(i),a=pa.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){kc(e,c===void 0?new Pa(o,n,t):new Ia(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new La(o),kc(e,d)),e=d}}}var Ns=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);v0(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Hc(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var M0=37297,S0=0;function b0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function E0(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===ro&&e===so?i="LinearDisplayP3ToLinearSRGB":t===so&&e===ro&&(i="LinearSRGBToLinearDisplayP3"),n){case Fi:case Ro:return[i,"LinearTransferOETF"];case on:case ol:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Vc(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+b0(n.getShaderSource(t),a)}else return s}function w0(n,t){let e=E0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function A0(n,t){let e;switch(t){case Hu:e="Linear";break;case Vu:e="Reinhard";break;case Gu:e="OptimizedCineon";break;case Wu:e="ACESFilmic";break;case Yu:e="AgX";break;case qu:e="Neutral";break;case Xu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function T0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ds).join(`
`)}function C0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ds).join(`
`)}function R0(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function F0(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ds(n){return n!==""}function Gc(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Wc(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var P0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Da(n){return n.replace(P0,L0)}var I0=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function L0(n,t){let e=ne[t];if(e===void 0){let i=I0.get(t);if(i!==void 0)e=ne[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return Da(e)}var D0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Xc(n){return n.replace(D0,z0)}function z0(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Yc(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function U0(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===ih?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===il?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===oi&&(t="SHADOWMAP_TYPE_VSM"),t}function N0(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Bs:case Os:t="ENVMAP_TYPE_CUBE";break;case Co:t="ENVMAP_TYPE_CUBE_UV";break}return t}function B0(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Os:t="ENVMAP_MODE_REFRACTION";break}return t}function O0(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case sl:t="ENVMAP_BLENDING_MULTIPLY";break;case Ou:t="ENVMAP_BLENDING_MIX";break;case ku:t="ENVMAP_BLENDING_ADD";break}return t}function k0(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function H0(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=U0(e),c=N0(e),h=B0(e),d=O0(e),u=k0(e),f=e.isWebGL2?"":T0(e),x=C0(e),_=R0(r),m=s.createProgram(),p,w,M=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ds).join(`
`),p.length>0&&(p+=`
`),w=[f,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ds).join(`
`),w.length>0&&(w+=`
`)):(p=[Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ds).join(`
`),w=[f,Yc(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+d:"",u?"#define CUBEUV_TEXEL_WIDTH "+u.texelWidth:"",u?"#define CUBEUV_TEXEL_HEIGHT "+u.texelHeight:"",u?"#define CUBEUV_MAX_MIP "+u.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Si?"#define TONE_MAPPING":"",e.toneMapping!==Si?ne.tonemapping_pars_fragment:"",e.toneMapping!==Si?A0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ne.colorspace_pars_fragment,w0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ds).join(`
`)),a=Da(a),a=Gc(a,e),a=Wc(a,e),o=Da(o),o=Gc(o,e),o=Wc(o,e),a=Xc(a),o=Xc(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,p=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,w=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+w);let b=M+p+a,T=M+w+o,I=Hc(s,s.VERTEX_SHADER,b),P=Hc(s,s.FRAGMENT_SHADER,T);s.attachShader(m,I),s.attachShader(m,P),e.index0AttributeName!==void 0?s.bindAttribLocation(m,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(m,0,"position"),s.linkProgram(m);function G(it){if(n.debug.checkShaderErrors){let nt=s.getProgramInfoLog(m).trim(),z=s.getShaderInfoLog(I).trim(),q=s.getShaderInfoLog(P).trim(),Z=!0,k=!0;if(s.getProgramParameter(m,s.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,m,I,P);else{let H=Vc(s,I,"vertex"),K=Vc(s,P,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(m,s.VALIDATE_STATUS)+`

Material Name: `+it.name+`
Material Type: `+it.type+`

Program Info Log: `+nt+`
`+H+`
`+K)}else nt!==""?console.warn("THREE.WebGLProgram: Program Info Log:",nt):(z===""||q==="")&&(k=!1);k&&(it.diagnostics={runnable:Z,programLog:nt,vertexShader:{log:z,prefix:p},fragmentShader:{log:q,prefix:w}})}s.deleteShader(I),s.deleteShader(P),tt=new Ns(s,m),y=F0(s,m)}let tt;this.getUniforms=function(){return tt===void 0&&G(this),tt};let y;this.getAttributes=function(){return y===void 0&&G(this),y};let R=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return R===!1&&(R=s.getProgramParameter(m,M0)),R},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(m),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=S0++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=I,this.fragmentShader=P,this}var V0=0,za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ua(t),e.set(t,i)),i}},Ua=class{constructor(t){this.id=V0++,this.code=t,this.usedTimes=0}};function G0(n,t,e,i,s,r,a){let o=new mr,l=new za,c=new Set,h=[],d=s.isWebGL2,u=s.logarithmicDepthBuffer,f=s.vertexTextures,x=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function m(y){return c.add(y),y===0?"uv":`uv${y}`}function p(y,R,it,nt,z){let q=nt.fog,Z=z.geometry,k=y.isMeshStandardMaterial?nt.environment:null,H=(y.isMeshStandardMaterial?e:t).get(y.envMap||k),K=H&&H.mapping===Co?H.image.height:null,rt=_[y.type];y.precision!==null&&(x=s.getMaxPrecision(y.precision),x!==y.precision&&console.warn("THREE.WebGLProgram.getParameters:",y.precision,"not supported, using",x,"instead."));let ct=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,yt=ct!==void 0?ct.length:0,kt=0;Z.morphAttributes.position!==void 0&&(kt=1),Z.morphAttributes.normal!==void 0&&(kt=2),Z.morphAttributes.color!==void 0&&(kt=3);let $,at,_t,Lt;if(rt){let xe=Xn[rt];$=xe.vertexShader,at=xe.fragmentShader}else $=y.vertexShader,at=y.fragmentShader,l.update(y),_t=l.getVertexShaderID(y),Lt=l.getFragmentShaderID(y);let Tt=n.getRenderTarget(),vt=z.isInstancedMesh===!0,de=z.isBatchedMesh===!0,Ht=!!y.map,V=!!y.matcap,Ge=!!H,Et=!!y.aoMap,Zt=!!y.lightMap,zt=!!y.bumpMap,he=!!y.normalMap,ee=!!y.displacementMap,Gt=!!y.emissiveMap,Re=!!y.metalnessMap,F=!!y.roughnessMap,v=y.anisotropy>0,j=y.clearcoat>0,et=y.iridescence>0,lt=y.sheen>0,st=y.transmission>0,Kt=v&&!!y.anisotropyMap,Bt=j&&!!y.clearcoatMap,ut=j&&!!y.clearcoatNormalMap,pt=j&&!!y.clearcoatRoughnessMap,jt=et&&!!y.iridescenceMap,ot=et&&!!y.iridescenceThicknessMap,Ft=lt&&!!y.sheenColorMap,Mt=lt&&!!y.sheenRoughnessMap,St=!!y.specularMap,bt=!!y.specularColorMap,wt=!!y.specularIntensityMap,ce=st&&!!y.transmissionMap,Vt=st&&!!y.thicknessMap,me=!!y.gradientMap,U=!!y.alphaMap,mt=y.alphaTest>0,X=!!y.alphaHash,ht=!!y.extensions,xt=Si;y.toneMapped&&(Tt===null||Tt.isXRRenderTarget===!0)&&(xt=n.toneMapping);let re={isWebGL2:d,shaderID:rt,shaderType:y.type,shaderName:y.name,vertexShader:$,fragmentShader:at,defines:y.defines,customVertexShaderID:_t,customFragmentShaderID:Lt,isRawShaderMaterial:y.isRawShaderMaterial===!0,glslVersion:y.glslVersion,precision:x,batching:de,instancing:vt,instancingColor:vt&&z.instanceColor!==null,instancingMorph:vt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:Tt===null?n.outputColorSpace:Tt.isXRRenderTarget===!0?Tt.texture.colorSpace:Fi,alphaToCoverage:!!y.alphaToCoverage,map:Ht,matcap:V,envMap:Ge,envMapMode:Ge&&H.mapping,envMapCubeUVHeight:K,aoMap:Et,lightMap:Zt,bumpMap:zt,normalMap:he,displacementMap:f&&ee,emissiveMap:Gt,normalMapObjectSpace:he&&y.normalMapType===sd,normalMapTangentSpace:he&&y.normalMapType===dh,metalnessMap:Re,roughnessMap:F,anisotropy:v,anisotropyMap:Kt,clearcoat:j,clearcoatMap:Bt,clearcoatNormalMap:ut,clearcoatRoughnessMap:pt,iridescence:et,iridescenceMap:jt,iridescenceThicknessMap:ot,sheen:lt,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:St,specularColorMap:bt,specularIntensityMap:wt,transmission:st,transmissionMap:ce,thicknessMap:Vt,gradientMap:me,opaque:y.transparent===!1&&y.blending===zs&&y.alphaToCoverage===!1,alphaMap:U,alphaTest:mt,alphaHash:X,combine:y.combine,mapUv:Ht&&m(y.map.channel),aoMapUv:Et&&m(y.aoMap.channel),lightMapUv:Zt&&m(y.lightMap.channel),bumpMapUv:zt&&m(y.bumpMap.channel),normalMapUv:he&&m(y.normalMap.channel),displacementMapUv:ee&&m(y.displacementMap.channel),emissiveMapUv:Gt&&m(y.emissiveMap.channel),metalnessMapUv:Re&&m(y.metalnessMap.channel),roughnessMapUv:F&&m(y.roughnessMap.channel),anisotropyMapUv:Kt&&m(y.anisotropyMap.channel),clearcoatMapUv:Bt&&m(y.clearcoatMap.channel),clearcoatNormalMapUv:ut&&m(y.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:pt&&m(y.clearcoatRoughnessMap.channel),iridescenceMapUv:jt&&m(y.iridescenceMap.channel),iridescenceThicknessMapUv:ot&&m(y.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&m(y.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&m(y.sheenRoughnessMap.channel),specularMapUv:St&&m(y.specularMap.channel),specularColorMapUv:bt&&m(y.specularColorMap.channel),specularIntensityMapUv:wt&&m(y.specularIntensityMap.channel),transmissionMapUv:ce&&m(y.transmissionMap.channel),thicknessMapUv:Vt&&m(y.thicknessMap.channel),alphaMapUv:U&&m(y.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(he||v),vertexColors:y.vertexColors,vertexAlphas:y.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!Z.attributes.uv&&(Ht||U),fog:!!q,useFog:y.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:y.flatShading===!0,sizeAttenuation:y.sizeAttenuation===!0,logarithmicDepthBuffer:u,skinning:z.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:kt,numDirLights:R.directional.length,numPointLights:R.point.length,numSpotLights:R.spot.length,numSpotLightMaps:R.spotLightMap.length,numRectAreaLights:R.rectArea.length,numHemiLights:R.hemi.length,numDirLightShadows:R.directionalShadowMap.length,numPointLightShadows:R.pointShadowMap.length,numSpotLightShadows:R.spotShadowMap.length,numSpotLightShadowsWithMaps:R.numSpotLightShadowsWithMaps,numLightProbes:R.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:y.dithering,shadowMapEnabled:n.shadowMap.enabled&&it.length>0,shadowMapType:n.shadowMap.type,toneMapping:xt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ht&&y.map.isVideoTexture===!0&&Se.getTransfer(y.map.colorSpace)===Fe,premultipliedAlpha:y.premultipliedAlpha,doubleSided:y.side===ai,flipSided:y.side===yn,useDepthPacking:y.depthPacking>=0,depthPacking:y.depthPacking||0,index0AttributeName:y.index0AttributeName,extensionDerivatives:ht&&y.extensions.derivatives===!0,extensionFragDepth:ht&&y.extensions.fragDepth===!0,extensionDrawBuffers:ht&&y.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&y.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&y.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ht&&y.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:y.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function w(y){let R=[];if(y.shaderID?R.push(y.shaderID):(R.push(y.customVertexShaderID),R.push(y.customFragmentShaderID)),y.defines!==void 0)for(let it in y.defines)R.push(it),R.push(y.defines[it]);return y.isRawShaderMaterial===!1&&(M(R,y),b(R,y),R.push(n.outputColorSpace)),R.push(y.customProgramCacheKey),R.join()}function M(y,R){y.push(R.precision),y.push(R.outputColorSpace),y.push(R.envMapMode),y.push(R.envMapCubeUVHeight),y.push(R.mapUv),y.push(R.alphaMapUv),y.push(R.lightMapUv),y.push(R.aoMapUv),y.push(R.bumpMapUv),y.push(R.normalMapUv),y.push(R.displacementMapUv),y.push(R.emissiveMapUv),y.push(R.metalnessMapUv),y.push(R.roughnessMapUv),y.push(R.anisotropyMapUv),y.push(R.clearcoatMapUv),y.push(R.clearcoatNormalMapUv),y.push(R.clearcoatRoughnessMapUv),y.push(R.iridescenceMapUv),y.push(R.iridescenceThicknessMapUv),y.push(R.sheenColorMapUv),y.push(R.sheenRoughnessMapUv),y.push(R.specularMapUv),y.push(R.specularColorMapUv),y.push(R.specularIntensityMapUv),y.push(R.transmissionMapUv),y.push(R.thicknessMapUv),y.push(R.combine),y.push(R.fogExp2),y.push(R.sizeAttenuation),y.push(R.morphTargetsCount),y.push(R.morphAttributeCount),y.push(R.numDirLights),y.push(R.numPointLights),y.push(R.numSpotLights),y.push(R.numSpotLightMaps),y.push(R.numHemiLights),y.push(R.numRectAreaLights),y.push(R.numDirLightShadows),y.push(R.numPointLightShadows),y.push(R.numSpotLightShadows),y.push(R.numSpotLightShadowsWithMaps),y.push(R.numLightProbes),y.push(R.shadowMapType),y.push(R.toneMapping),y.push(R.numClippingPlanes),y.push(R.numClipIntersection),y.push(R.depthPacking)}function b(y,R){o.disableAll(),R.isWebGL2&&o.enable(0),R.supportsVertexTextures&&o.enable(1),R.instancing&&o.enable(2),R.instancingColor&&o.enable(3),R.instancingMorph&&o.enable(4),R.matcap&&o.enable(5),R.envMap&&o.enable(6),R.normalMapObjectSpace&&o.enable(7),R.normalMapTangentSpace&&o.enable(8),R.clearcoat&&o.enable(9),R.iridescence&&o.enable(10),R.alphaTest&&o.enable(11),R.vertexColors&&o.enable(12),R.vertexAlphas&&o.enable(13),R.vertexUv1s&&o.enable(14),R.vertexUv2s&&o.enable(15),R.vertexUv3s&&o.enable(16),R.vertexTangents&&o.enable(17),R.anisotropy&&o.enable(18),R.alphaHash&&o.enable(19),R.batching&&o.enable(20),y.push(o.mask),o.disableAll(),R.fog&&o.enable(0),R.useFog&&o.enable(1),R.flatShading&&o.enable(2),R.logarithmicDepthBuffer&&o.enable(3),R.skinning&&o.enable(4),R.morphTargets&&o.enable(5),R.morphNormals&&o.enable(6),R.morphColors&&o.enable(7),R.premultipliedAlpha&&o.enable(8),R.shadowMapEnabled&&o.enable(9),R.useLegacyLights&&o.enable(10),R.doubleSided&&o.enable(11),R.flipSided&&o.enable(12),R.useDepthPacking&&o.enable(13),R.dithering&&o.enable(14),R.transmission&&o.enable(15),R.sheen&&o.enable(16),R.opaque&&o.enable(17),R.pointsUvs&&o.enable(18),R.decodeVideoTexture&&o.enable(19),R.alphaToCoverage&&o.enable(20),y.push(o.mask)}function T(y){let R=_[y.type],it;if(R){let nt=Xn[R];it=Rd.clone(nt.uniforms)}else it=y.uniforms;return it}function I(y,R){let it;for(let nt=0,z=h.length;nt<z;nt++){let q=h[nt];if(q.cacheKey===R){it=q,++it.usedTimes;break}}return it===void 0&&(it=new H0(n,R,y,r),h.push(it)),it}function P(y){if(--y.usedTimes===0){let R=h.indexOf(y);h[R]=h[h.length-1],h.pop(),y.destroy()}}function G(y){l.remove(y)}function tt(){l.dispose()}return{getParameters:p,getProgramCacheKey:w,getUniforms:T,acquireProgram:I,releaseProgram:P,releaseShaderCache:G,programs:h,dispose:tt}}function W0(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function X0(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function qc(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Zc(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,u,f,x,_,m){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:u,material:f,groupOrder:x,renderOrder:d.renderOrder,z:_,group:m},n[t]=p):(p.id=d.id,p.object=d,p.geometry=u,p.material=f,p.groupOrder=x,p.renderOrder=d.renderOrder,p.z=_,p.group=m),t++,p}function o(d,u,f,x,_,m){let p=a(d,u,f,x,_,m);f.transmission>0?i.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(d,u,f,x,_,m){let p=a(d,u,f,x,_,m);f.transmission>0?i.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,u){e.length>1&&e.sort(d||X0),i.length>1&&i.sort(u||qc),s.length>1&&s.sort(u||qc)}function h(){for(let d=t,u=n.length;d<u;d++){let f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Y0(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Zc,n.set(i,[a])):s>=r.length?(a=new Zc,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function q0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Jt};break;case"SpotLight":e={position:new B,direction:new B,color:new Jt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Jt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Jt,groundColor:new Jt};break;case"RectAreaLight":e={color:new Jt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function Z0(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var J0=0;function $0(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function K0(n,t){let e=new q0,i=Z0(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,a=new Be,o=new Be;function l(h,d){let u=0,f=0,x=0;for(let it=0;it<9;it++)s.probe[it].set(0,0,0);let _=0,m=0,p=0,w=0,M=0,b=0,T=0,I=0,P=0,G=0,tt=0;h.sort($0);let y=d===!0?Math.PI:1;for(let it=0,nt=h.length;it<nt;it++){let z=h[it],q=z.color,Z=z.intensity,k=z.distance,H=z.shadow&&z.shadow.map?z.shadow.map.texture:null;if(z.isAmbientLight)u+=q.r*Z*y,f+=q.g*Z*y,x+=q.b*Z*y;else if(z.isLightProbe){for(let K=0;K<9;K++)s.probe[K].addScaledVector(z.sh.coefficients[K],Z);tt++}else if(z.isDirectionalLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity*y),z.castShadow){let rt=z.shadow,ct=i.get(z);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,s.directionalShadow[_]=ct,s.directionalShadowMap[_]=H,s.directionalShadowMatrix[_]=z.shadow.matrix,b++}s.directional[_]=K,_++}else if(z.isSpotLight){let K=e.get(z);K.position.setFromMatrixPosition(z.matrixWorld),K.color.copy(q).multiplyScalar(Z*y),K.distance=k,K.coneCos=Math.cos(z.angle),K.penumbraCos=Math.cos(z.angle*(1-z.penumbra)),K.decay=z.decay,s.spot[p]=K;let rt=z.shadow;if(z.map&&(s.spotLightMap[P]=z.map,P++,rt.updateMatrices(z),z.castShadow&&G++),s.spotLightMatrix[p]=rt.matrix,z.castShadow){let ct=i.get(z);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,s.spotShadow[p]=ct,s.spotShadowMap[p]=H,I++}p++}else if(z.isRectAreaLight){let K=e.get(z);K.color.copy(q).multiplyScalar(Z),K.halfWidth.set(z.width*.5,0,0),K.halfHeight.set(0,z.height*.5,0),s.rectArea[w]=K,w++}else if(z.isPointLight){let K=e.get(z);if(K.color.copy(z.color).multiplyScalar(z.intensity*y),K.distance=z.distance,K.decay=z.decay,z.castShadow){let rt=z.shadow,ct=i.get(z);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,ct.shadowCameraNear=rt.camera.near,ct.shadowCameraFar=rt.camera.far,s.pointShadow[m]=ct,s.pointShadowMap[m]=H,s.pointShadowMatrix[m]=z.shadow.matrix,T++}s.point[m]=K,m++}else if(z.isHemisphereLight){let K=e.get(z);K.skyColor.copy(z.color).multiplyScalar(Z*y),K.groundColor.copy(z.groundColor).multiplyScalar(Z*y),s.hemi[M]=K,M++}}w>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_FLOAT_1,s.rectAreaLTC2=ft.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=ft.LTC_HALF_1,s.rectAreaLTC2=ft.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=u,s.ambient[1]=f,s.ambient[2]=x;let R=s.hash;(R.directionalLength!==_||R.pointLength!==m||R.spotLength!==p||R.rectAreaLength!==w||R.hemiLength!==M||R.numDirectionalShadows!==b||R.numPointShadows!==T||R.numSpotShadows!==I||R.numSpotMaps!==P||R.numLightProbes!==tt)&&(s.directional.length=_,s.spot.length=p,s.rectArea.length=w,s.point.length=m,s.hemi.length=M,s.directionalShadow.length=b,s.directionalShadowMap.length=b,s.pointShadow.length=T,s.pointShadowMap.length=T,s.spotShadow.length=I,s.spotShadowMap.length=I,s.directionalShadowMatrix.length=b,s.pointShadowMatrix.length=T,s.spotLightMatrix.length=I+P-G,s.spotLightMap.length=P,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=tt,R.directionalLength=_,R.pointLength=m,R.spotLength=p,R.rectAreaLength=w,R.hemiLength=M,R.numDirectionalShadows=b,R.numPointShadows=T,R.numSpotShadows=I,R.numSpotMaps=P,R.numLightProbes=tt,s.version=J0++)}function c(h,d){let u=0,f=0,x=0,_=0,m=0,p=d.matrixWorldInverse;for(let w=0,M=h.length;w<M;w++){let b=h[w];if(b.isDirectionalLight){let T=s.directional[u];T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),u++}else if(b.isSpotLight){let T=s.spot[x];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),T.direction.setFromMatrixPosition(b.matrixWorld),r.setFromMatrixPosition(b.target.matrixWorld),T.direction.sub(r),T.direction.transformDirection(p),x++}else if(b.isRectAreaLight){let T=s.rectArea[_];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),o.identity(),a.copy(b.matrixWorld),a.premultiply(p),o.extractRotation(a),T.halfWidth.set(b.width*.5,0,0),T.halfHeight.set(0,b.height*.5,0),T.halfWidth.applyMatrix4(o),T.halfHeight.applyMatrix4(o),_++}else if(b.isPointLight){let T=s.point[f];T.position.setFromMatrixPosition(b.matrixWorld),T.position.applyMatrix4(p),f++}else if(b.isHemisphereLight){let T=s.hemi[m];T.direction.setFromMatrixPosition(b.matrixWorld),T.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:s}}function Jc(n,t){let e=new K0(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function l(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function j0(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new Jc(n,t),e.set(r,[l])):a>=o.length?(l=new Jc(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var Na=class extends Ti{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=nd,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ba=class extends Ti{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Q0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,tg=`uniform sampler2D shadow_pass;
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
}`;function eg(n,t,e){let i=new gr,s=new qt,r=new qt,a=new $e,o=new Na({depthPacking:id}),l=new Ba,c={},h=e.maxTextureSize,d={[wi]:yn,[yn]:wi,[ai]:ai},u=new Jn({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Q0,fragmentShader:tg}),f=u.clone();f.defines.HORIZONTAL_PASS=1;let x=new Hn;x.setAttribute("position",new tn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ke(x,u),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=ih;let p=this.type;this.render=function(I,P,G){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||I.length===0)return;let tt=n.getRenderTarget(),y=n.getActiveCubeFace(),R=n.getActiveMipmapLevel(),it=n.state;it.setBlending(Mi),it.buffers.color.setClear(1,1,1,1),it.buffers.depth.setTest(!0),it.setScissorTest(!1);let nt=p!==oi&&this.type===oi,z=p===oi&&this.type!==oi;for(let q=0,Z=I.length;q<Z;q++){let k=I[q],H=k.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let K=H.getFrameExtents();if(s.multiply(K),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/K.x),s.x=r.x*K.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/K.y),s.y=r.y*K.y,H.mapSize.y=r.y)),H.map===null||nt===!0||z===!0){let ct=this.type!==oi?{minFilter:Xe,magFilter:Xe}:{};H.map!==null&&H.map.dispose(),H.map=new hi(s.x,s.y,ct),H.map.texture.name=k.name+".shadowMap",H.camera.updateProjectionMatrix()}n.setRenderTarget(H.map),n.clear();let rt=H.getViewportCount();for(let ct=0;ct<rt;ct++){let yt=H.getViewport(ct);a.set(r.x*yt.x,r.y*yt.y,r.x*yt.z,r.y*yt.w),it.viewport(a),H.updateMatrices(k,ct),i=H.getFrustum(),b(P,G,H.camera,k,this.type)}H.isPointLightShadow!==!0&&this.type===oi&&w(H,G),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,n.setRenderTarget(tt,y,R)};function w(I,P){let G=t.update(_);u.defines.VSM_SAMPLES!==I.blurSamples&&(u.defines.VSM_SAMPLES=I.blurSamples,f.defines.VSM_SAMPLES=I.blurSamples,u.needsUpdate=!0,f.needsUpdate=!0),I.mapPass===null&&(I.mapPass=new hi(s.x,s.y)),u.uniforms.shadow_pass.value=I.map.texture,u.uniforms.resolution.value=I.mapSize,u.uniforms.radius.value=I.radius,n.setRenderTarget(I.mapPass),n.clear(),n.renderBufferDirect(P,null,G,u,_,null),f.uniforms.shadow_pass.value=I.mapPass.texture,f.uniforms.resolution.value=I.mapSize,f.uniforms.radius.value=I.radius,n.setRenderTarget(I.map),n.clear(),n.renderBufferDirect(P,null,G,f,_,null)}function M(I,P,G,tt){let y=null,R=G.isPointLight===!0?I.customDistanceMaterial:I.customDepthMaterial;if(R!==void 0)y=R;else if(y=G.isPointLight===!0?l:o,n.localClippingEnabled&&P.clipShadows===!0&&Array.isArray(P.clippingPlanes)&&P.clippingPlanes.length!==0||P.displacementMap&&P.displacementScale!==0||P.alphaMap&&P.alphaTest>0||P.map&&P.alphaTest>0){let it=y.uuid,nt=P.uuid,z=c[it];z===void 0&&(z={},c[it]=z);let q=z[nt];q===void 0&&(q=y.clone(),z[nt]=q,P.addEventListener("dispose",T)),y=q}if(y.visible=P.visible,y.wireframe=P.wireframe,tt===oi?y.side=P.shadowSide!==null?P.shadowSide:P.side:y.side=P.shadowSide!==null?P.shadowSide:d[P.side],y.alphaMap=P.alphaMap,y.alphaTest=P.alphaTest,y.map=P.map,y.clipShadows=P.clipShadows,y.clippingPlanes=P.clippingPlanes,y.clipIntersection=P.clipIntersection,y.displacementMap=P.displacementMap,y.displacementScale=P.displacementScale,y.displacementBias=P.displacementBias,y.wireframeLinewidth=P.wireframeLinewidth,y.linewidth=P.linewidth,G.isPointLight===!0&&y.isMeshDistanceMaterial===!0){let it=n.properties.get(y);it.light=G}return y}function b(I,P,G,tt,y){if(I.visible===!1)return;if(I.layers.test(P.layers)&&(I.isMesh||I.isLine||I.isPoints)&&(I.castShadow||I.receiveShadow&&y===oi)&&(!I.frustumCulled||i.intersectsObject(I))){I.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,I.matrixWorld);let nt=t.update(I),z=I.material;if(Array.isArray(z)){let q=nt.groups;for(let Z=0,k=q.length;Z<k;Z++){let H=q[Z],K=z[H.materialIndex];if(K&&K.visible){let rt=M(I,K,tt,y);I.onBeforeShadow(n,I,P,G,nt,rt,H),n.renderBufferDirect(G,null,nt,rt,I,H),I.onAfterShadow(n,I,P,G,nt,rt,H)}}}else if(z.visible){let q=M(I,z,tt,y);I.onBeforeShadow(n,I,P,G,nt,q,null),n.renderBufferDirect(G,null,nt,q,I,null),I.onAfterShadow(n,I,P,G,nt,q,null)}}let it=I.children;for(let nt=0,z=it.length;nt<z;nt++)b(it[nt],P,G,tt,y)}function T(I){I.target.removeEventListener("dispose",T);for(let G in c){let tt=c[G],y=I.target.uuid;y in tt&&(tt[y].dispose(),delete tt[y])}}}function ng(n,t,e){let i=e.isWebGL2;function s(){let U=!1,mt=new $e,X=null,ht=new $e(0,0,0,0);return{setMask:function(xt){X!==xt&&!U&&(n.colorMask(xt,xt,xt,xt),X=xt)},setLocked:function(xt){U=xt},setClear:function(xt,re,xe,Ie,fe){fe===!0&&(xt*=Ie,re*=Ie,xe*=Ie),mt.set(xt,re,xe,Ie),ht.equals(mt)===!1&&(n.clearColor(xt,re,xe,Ie),ht.copy(mt))},reset:function(){U=!1,X=null,ht.set(-1,0,0,0)}}}function r(){let U=!1,mt=null,X=null,ht=null;return{setTest:function(xt){xt?vt(n.DEPTH_TEST):de(n.DEPTH_TEST)},setMask:function(xt){mt!==xt&&!U&&(n.depthMask(xt),mt=xt)},setFunc:function(xt){if(X!==xt){switch(xt){case Iu:n.depthFunc(n.NEVER);break;case Lu:n.depthFunc(n.ALWAYS);break;case Du:n.depthFunc(n.LESS);break;case to:n.depthFunc(n.LEQUAL);break;case zu:n.depthFunc(n.EQUAL);break;case Uu:n.depthFunc(n.GEQUAL);break;case Nu:n.depthFunc(n.GREATER);break;case Bu:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}X=xt}},setLocked:function(xt){U=xt},setClear:function(xt){ht!==xt&&(n.clearDepth(xt),ht=xt)},reset:function(){U=!1,mt=null,X=null,ht=null}}}function a(){let U=!1,mt=null,X=null,ht=null,xt=null,re=null,xe=null,Ie=null,fe=null;return{setTest:function(ye){U||(ye?vt(n.STENCIL_TEST):de(n.STENCIL_TEST))},setMask:function(ye){mt!==ye&&!U&&(n.stencilMask(ye),mt=ye)},setFunc:function(ye,Ue,gn){(X!==ye||ht!==Ue||xt!==gn)&&(n.stencilFunc(ye,Ue,gn),X=ye,ht=Ue,xt=gn)},setOp:function(ye,Ue,gn){(re!==ye||xe!==Ue||Ie!==gn)&&(n.stencilOp(ye,Ue,gn),re=ye,xe=Ue,Ie=gn)},setLocked:function(ye){U=ye},setClear:function(ye){fe!==ye&&(n.clearStencil(ye),fe=ye)},reset:function(){U=!1,mt=null,X=null,ht=null,xt=null,re=null,xe=null,Ie=null,fe=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,d=new WeakMap,u={},f={},x=new WeakMap,_=[],m=null,p=!1,w=null,M=null,b=null,T=null,I=null,P=null,G=null,tt=new Jt(0,0,0),y=0,R=!1,it=null,nt=null,z=null,q=null,Z=null,k=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),H=!1,K=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(K=parseFloat(/^WebGL (\d)/.exec(rt)[1]),H=K>=1):rt.indexOf("OpenGL ES")!==-1&&(K=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),H=K>=2);let ct=null,yt={},kt=n.getParameter(n.SCISSOR_BOX),$=n.getParameter(n.VIEWPORT),at=new $e().fromArray(kt),_t=new $e().fromArray($);function Lt(U,mt,X,ht){let xt=new Uint8Array(4),re=n.createTexture();n.bindTexture(U,re),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let xe=0;xe<X;xe++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(mt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,xt):n.texImage2D(mt+xe,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,xt);return re}let Tt={};Tt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Tt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Tt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Tt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),vt(n.DEPTH_TEST),l.setFunc(to),ee(!1),Gt(Tl),vt(n.CULL_FACE),zt(Mi);function vt(U){u[U]!==!0&&(n.enable(U),u[U]=!0)}function de(U){u[U]!==!1&&(n.disable(U),u[U]=!1)}function Ht(U,mt){return f[U]!==mt?(n.bindFramebuffer(U,mt),f[U]=mt,i&&(U===n.DRAW_FRAMEBUFFER&&(f[n.FRAMEBUFFER]=mt),U===n.FRAMEBUFFER&&(f[n.DRAW_FRAMEBUFFER]=mt)),!0):!1}function V(U,mt){let X=_,ht=!1;if(U){X=x.get(mt),X===void 0&&(X=[],x.set(mt,X));let xt=U.textures;if(X.length!==xt.length||X[0]!==n.COLOR_ATTACHMENT0){for(let re=0,xe=xt.length;re<xe;re++)X[re]=n.COLOR_ATTACHMENT0+re;X.length=xt.length,ht=!0}}else X[0]!==n.BACK&&(X[0]=n.BACK,ht=!0);if(ht)if(e.isWebGL2)n.drawBuffers(X);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(X);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ge(U){return m!==U?(n.useProgram(U),m=U,!0):!1}let Et={[qi]:n.FUNC_ADD,[xu]:n.FUNC_SUBTRACT,[_u]:n.FUNC_REVERSE_SUBTRACT};if(i)Et[Pl]=n.MIN,Et[Il]=n.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Et[Pl]=U.MIN_EXT,Et[Il]=U.MAX_EXT)}let Zt={[yu]:n.ZERO,[vu]:n.ONE,[Mu]:n.SRC_COLOR,[xa]:n.SRC_ALPHA,[Tu]:n.SRC_ALPHA_SATURATE,[wu]:n.DST_COLOR,[bu]:n.DST_ALPHA,[Su]:n.ONE_MINUS_SRC_COLOR,[_a]:n.ONE_MINUS_SRC_ALPHA,[Au]:n.ONE_MINUS_DST_COLOR,[Eu]:n.ONE_MINUS_DST_ALPHA,[Cu]:n.CONSTANT_COLOR,[Ru]:n.ONE_MINUS_CONSTANT_COLOR,[Fu]:n.CONSTANT_ALPHA,[Pu]:n.ONE_MINUS_CONSTANT_ALPHA};function zt(U,mt,X,ht,xt,re,xe,Ie,fe,ye){if(U===Mi){p===!0&&(de(n.BLEND),p=!1);return}if(p===!1&&(vt(n.BLEND),p=!0),U!==gu){if(U!==w||ye!==R){if((M!==qi||I!==qi)&&(n.blendEquation(n.FUNC_ADD),M=qi,I=qi),ye)switch(U){case zs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.ONE,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case zs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Cl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Rl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Fl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,T=null,P=null,G=null,tt.set(0,0,0),y=0,w=U,R=ye}return}xt=xt||mt,re=re||X,xe=xe||ht,(mt!==M||xt!==I)&&(n.blendEquationSeparate(Et[mt],Et[xt]),M=mt,I=xt),(X!==b||ht!==T||re!==P||xe!==G)&&(n.blendFuncSeparate(Zt[X],Zt[ht],Zt[re],Zt[xe]),b=X,T=ht,P=re,G=xe),(Ie.equals(tt)===!1||fe!==y)&&(n.blendColor(Ie.r,Ie.g,Ie.b,fe),tt.copy(Ie),y=fe),w=U,R=!1}function he(U,mt){U.side===ai?de(n.CULL_FACE):vt(n.CULL_FACE);let X=U.side===yn;mt&&(X=!X),ee(X),U.blending===zs&&U.transparent===!1?zt(Mi):zt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let ht=U.stencilWrite;c.setTest(ht),ht&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),F(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?vt(n.SAMPLE_ALPHA_TO_COVERAGE):de(n.SAMPLE_ALPHA_TO_COVERAGE)}function ee(U){it!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),it=U)}function Gt(U){U!==pu?(vt(n.CULL_FACE),U!==nt&&(U===Tl?n.cullFace(n.BACK):U===mu?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):de(n.CULL_FACE),nt=U}function Re(U){U!==z&&(H&&n.lineWidth(U),z=U)}function F(U,mt,X){U?(vt(n.POLYGON_OFFSET_FILL),(q!==mt||Z!==X)&&(n.polygonOffset(mt,X),q=mt,Z=X)):de(n.POLYGON_OFFSET_FILL)}function v(U){U?vt(n.SCISSOR_TEST):de(n.SCISSOR_TEST)}function j(U){U===void 0&&(U=n.TEXTURE0+k-1),ct!==U&&(n.activeTexture(U),ct=U)}function et(U,mt,X){X===void 0&&(ct===null?X=n.TEXTURE0+k-1:X=ct);let ht=yt[X];ht===void 0&&(ht={type:void 0,texture:void 0},yt[X]=ht),(ht.type!==U||ht.texture!==mt)&&(ct!==X&&(n.activeTexture(X),ct=X),n.bindTexture(U,mt||Tt[U]),ht.type=U,ht.texture=mt)}function lt(){let U=yt[ct];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function st(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Kt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Bt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ut(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function pt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function jt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ot(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ft(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function bt(U){at.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),at.copy(U))}function wt(U){_t.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),_t.copy(U))}function ce(U,mt){let X=d.get(mt);X===void 0&&(X=new WeakMap,d.set(mt,X));let ht=X.get(U);ht===void 0&&(ht=n.getUniformBlockIndex(mt,U.name),X.set(U,ht))}function Vt(U,mt){let ht=d.get(mt).get(U);h.get(mt)!==ht&&(n.uniformBlockBinding(mt,ht,U.__bindingPointIndex),h.set(mt,ht))}function me(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},ct=null,yt={},f={},x=new WeakMap,_=[],m=null,p=!1,w=null,M=null,b=null,T=null,I=null,P=null,G=null,tt=new Jt(0,0,0),y=0,R=!1,it=null,nt=null,z=null,q=null,Z=null,at.set(0,0,n.canvas.width,n.canvas.height),_t.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:vt,disable:de,bindFramebuffer:Ht,drawBuffers:V,useProgram:Ge,setBlending:zt,setMaterial:he,setFlipSided:ee,setCullFace:Gt,setLineWidth:Re,setPolygonOffset:F,setScissorTest:v,activeTexture:j,bindTexture:et,unbindTexture:lt,compressedTexImage2D:st,compressedTexImage3D:Kt,texImage2D:Mt,texImage3D:St,updateUBOMapping:ce,uniformBlockBinding:Vt,texStorage2D:ot,texStorage3D:Ft,texSubImage2D:Bt,texSubImage3D:ut,compressedTexSubImage2D:pt,compressedTexSubImage3D:jt,scissor:bt,viewport:wt,reset:me}}function ig(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new qt,d=new WeakMap,u,f=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(F){}function _(F,v){return x?new OffscreenCanvas(F,v):ao("canvas")}function m(F,v,j,et){let lt=1,st=Re(F);if((st.width>et||st.height>et)&&(lt=et/Math.max(st.width,st.height)),lt<1||v===!0)if(typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&F instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&F instanceof ImageBitmap||typeof VideoFrame!="undefined"&&F instanceof VideoFrame){let Kt=v?Aa:Math.floor,Bt=Kt(lt*st.width),ut=Kt(lt*st.height);u===void 0&&(u=_(Bt,ut));let pt=j?_(Bt,ut):u;return pt.width=Bt,pt.height=ut,pt.getContext("2d").drawImage(F,0,0,Bt,ut),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+st.width+"x"+st.height+") to ("+Bt+"x"+ut+")."),pt}else return"data"in F&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+st.width+"x"+st.height+")."),F;return F}function p(F){let v=Re(F);return hc(v.width)&&hc(v.height)}function w(F){return o?!1:F.wrapS!==On||F.wrapT!==On||F.minFilter!==Xe&&F.minFilter!==xn}function M(F,v){return F.generateMipmaps&&v&&F.minFilter!==Xe&&F.minFilter!==xn}function b(F){n.generateMipmap(F)}function T(F,v,j,et,lt=!1){if(o===!1)return v;if(F!==null){if(n[F]!==void 0)return n[F];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+F+"'")}let st=v;if(v===n.RED&&(j===n.FLOAT&&(st=n.R32F),j===n.HALF_FLOAT&&(st=n.R16F),j===n.UNSIGNED_BYTE&&(st=n.R8)),v===n.RED_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.R8UI),j===n.UNSIGNED_SHORT&&(st=n.R16UI),j===n.UNSIGNED_INT&&(st=n.R32UI),j===n.BYTE&&(st=n.R8I),j===n.SHORT&&(st=n.R16I),j===n.INT&&(st=n.R32I)),v===n.RG&&(j===n.FLOAT&&(st=n.RG32F),j===n.HALF_FLOAT&&(st=n.RG16F),j===n.UNSIGNED_BYTE&&(st=n.RG8)),v===n.RG_INTEGER&&(j===n.UNSIGNED_BYTE&&(st=n.RG8UI),j===n.UNSIGNED_SHORT&&(st=n.RG16UI),j===n.UNSIGNED_INT&&(st=n.RG32UI),j===n.BYTE&&(st=n.RG8I),j===n.SHORT&&(st=n.RG16I),j===n.INT&&(st=n.RG32I)),v===n.RGBA){let Kt=lt?io:Se.getTransfer(et);j===n.FLOAT&&(st=n.RGBA32F),j===n.HALF_FLOAT&&(st=n.RGBA16F),j===n.UNSIGNED_BYTE&&(st=Kt===Fe?n.SRGB8_ALPHA8:n.RGBA8),j===n.UNSIGNED_SHORT_4_4_4_4&&(st=n.RGBA4),j===n.UNSIGNED_SHORT_5_5_5_1&&(st=n.RGB5_A1)}return(st===n.R16F||st===n.R32F||st===n.RG16F||st===n.RG32F||st===n.RGBA16F||st===n.RGBA32F)&&t.get("EXT_color_buffer_float"),st}function I(F,v,j){return M(F,j)===!0||F.isFramebufferTexture&&F.minFilter!==Xe&&F.minFilter!==xn?Math.log2(Math.max(v.width,v.height))+1:F.mipmaps!==void 0&&F.mipmaps.length>0?F.mipmaps.length:F.isCompressedTexture&&Array.isArray(F.image)?v.mipmaps.length:1}function P(F){return F===Xe||F===Ll||F===sr?n.NEAREST:n.LINEAR}function G(F){let v=F.target;v.removeEventListener("dispose",G),y(v),v.isVideoTexture&&d.delete(v)}function tt(F){let v=F.target;v.removeEventListener("dispose",tt),it(v)}function y(F){let v=i.get(F);if(v.__webglInit===void 0)return;let j=F.source,et=f.get(j);if(et){let lt=et[v.__cacheKey];lt.usedTimes--,lt.usedTimes===0&&R(F),Object.keys(et).length===0&&f.delete(j)}i.remove(F)}function R(F){let v=i.get(F);n.deleteTexture(v.__webglTexture);let j=F.source,et=f.get(j);delete et[v.__cacheKey],a.memory.textures--}function it(F){let v=i.get(F);if(F.depthTexture&&F.depthTexture.dispose(),F.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let lt=0;lt<v.__webglFramebuffer[et].length;lt++)n.deleteFramebuffer(v.__webglFramebuffer[et][lt]);else n.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)n.deleteFramebuffer(v.__webglFramebuffer[et]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let j=F.textures;for(let et=0,lt=j.length;et<lt;et++){let st=i.get(j[et]);st.__webglTexture&&(n.deleteTexture(st.__webglTexture),a.memory.textures--),i.remove(j[et])}i.remove(F)}let nt=0;function z(){nt=0}function q(){let F=nt;return F>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+F+" texture units while this GPU supports only "+s.maxTextures),nt+=1,F}function Z(F){let v=[];return v.push(F.wrapS),v.push(F.wrapT),v.push(F.wrapR||0),v.push(F.magFilter),v.push(F.minFilter),v.push(F.anisotropy),v.push(F.internalFormat),v.push(F.format),v.push(F.type),v.push(F.generateMipmaps),v.push(F.premultiplyAlpha),v.push(F.flipY),v.push(F.unpackAlignment),v.push(F.colorSpace),v.join()}function k(F,v){let j=i.get(F);if(F.isVideoTexture&&ee(F),F.isRenderTargetTexture===!1&&F.version>0&&j.__version!==F.version){let et=F.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{_t(j,F,v);return}}e.bindTexture(n.TEXTURE_2D,j.__webglTexture,n.TEXTURE0+v)}function H(F,v){let j=i.get(F);if(F.version>0&&j.__version!==F.version){_t(j,F,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,j.__webglTexture,n.TEXTURE0+v)}function K(F,v){let j=i.get(F);if(F.version>0&&j.__version!==F.version){_t(j,F,v);return}e.bindTexture(n.TEXTURE_3D,j.__webglTexture,n.TEXTURE0+v)}function rt(F,v){let j=i.get(F);if(F.version>0&&j.__version!==F.version){Lt(j,F,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,j.__webglTexture,n.TEXTURE0+v)}let ct={[Ma]:n.REPEAT,[On]:n.CLAMP_TO_EDGE,[Sa]:n.MIRRORED_REPEAT},yt={[Xe]:n.NEAREST,[Ll]:n.NEAREST_MIPMAP_NEAREST,[sr]:n.NEAREST_MIPMAP_LINEAR,[xn]:n.LINEAR,[Uo]:n.LINEAR_MIPMAP_NEAREST,[Ji]:n.LINEAR_MIPMAP_LINEAR},kt={[rd]:n.NEVER,[ud]:n.ALWAYS,[od]:n.LESS,[fh]:n.LEQUAL,[ad]:n.EQUAL,[hd]:n.GEQUAL,[ld]:n.GREATER,[cd]:n.NOTEQUAL};function $(F,v,j){if(v.type===li&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===xn||v.magFilter===Uo||v.magFilter===sr||v.magFilter===Ji||v.minFilter===xn||v.minFilter===Uo||v.minFilter===sr||v.minFilter===Ji)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),j?(n.texParameteri(F,n.TEXTURE_WRAP_S,ct[v.wrapS]),n.texParameteri(F,n.TEXTURE_WRAP_T,ct[v.wrapT]),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,ct[v.wrapR]),n.texParameteri(F,n.TEXTURE_MAG_FILTER,yt[v.magFilter]),n.texParameteri(F,n.TEXTURE_MIN_FILTER,yt[v.minFilter])):(n.texParameteri(F,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(F,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY)&&n.texParameteri(F,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==On||v.wrapT!==On)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(F,n.TEXTURE_MAG_FILTER,P(v.magFilter)),n.texParameteri(F,n.TEXTURE_MIN_FILTER,P(v.minFilter)),v.minFilter!==Xe&&v.minFilter!==xn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(F,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(F,n.TEXTURE_COMPARE_FUNC,kt[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Xe||v.minFilter!==sr&&v.minFilter!==Ji||v.type===li&&t.has("OES_texture_float_linear")===!1||o===!1&&v.type===fr&&t.has("OES_texture_half_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(F,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function at(F,v){let j=!1;F.__webglInit===void 0&&(F.__webglInit=!0,v.addEventListener("dispose",G));let et=v.source,lt=f.get(et);lt===void 0&&(lt={},f.set(et,lt));let st=Z(v);if(st!==F.__cacheKey){lt[st]===void 0&&(lt[st]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,j=!0),lt[st].usedTimes++;let Kt=lt[F.__cacheKey];Kt!==void 0&&(lt[F.__cacheKey].usedTimes--,Kt.usedTimes===0&&R(v)),F.__cacheKey=st,F.__webglTexture=lt[st].texture}return j}function _t(F,v,j){let et=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=n.TEXTURE_3D);let lt=at(F,v),st=v.source;e.bindTexture(et,F.__webglTexture,n.TEXTURE0+j);let Kt=i.get(st);if(st.version!==Kt.__version||lt===!0){e.activeTexture(n.TEXTURE0+j);let Bt=Se.getPrimaries(Se.workingColorSpace),ut=v.colorSpace===yi?null:Se.getPrimaries(v.colorSpace),pt=v.colorSpace===yi||Bt===ut?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let jt=w(v)&&p(v.image)===!1,ot=m(v.image,jt,!1,s.maxTextureSize);ot=Gt(v,ot);let Ft=p(ot)||o,Mt=r.convert(v.format,v.colorSpace),St=r.convert(v.type),bt=T(v.internalFormat,Mt,St,v.colorSpace,v.isVideoTexture);$(et,v,Ft);let wt,ce=v.mipmaps,Vt=o&&v.isVideoTexture!==!0&&bt!==uh,me=Kt.__version===void 0||lt===!0,U=st.dataReady,mt=I(v,ot,Ft);if(v.isDepthTexture)bt=n.DEPTH_COMPONENT,o?v.type===li?bt=n.DEPTH_COMPONENT32F:v.type===vi?bt=n.DEPTH_COMPONENT24:v.type===Ki?bt=n.DEPTH24_STENCIL8:bt=n.DEPTH_COMPONENT16:v.type===li&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===ji&&bt===n.DEPTH_COMPONENT&&v.type!==rl&&v.type!==vi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=vi,St=r.convert(v.type)),v.format===ks&&bt===n.DEPTH_COMPONENT&&(bt=n.DEPTH_STENCIL,v.type!==Ki&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=Ki,St=r.convert(v.type))),me&&(Vt?e.texStorage2D(n.TEXTURE_2D,1,bt,ot.width,ot.height):e.texImage2D(n.TEXTURE_2D,0,bt,ot.width,ot.height,0,Mt,St,null));else if(v.isDataTexture)if(ce.length>0&&Ft){Vt&&me&&e.texStorage2D(n.TEXTURE_2D,mt,bt,ce[0].width,ce[0].height);for(let X=0,ht=ce.length;X<ht;X++)wt=ce[X],Vt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,wt.width,wt.height,Mt,St,wt.data):e.texImage2D(n.TEXTURE_2D,X,bt,wt.width,wt.height,0,Mt,St,wt.data);v.generateMipmaps=!1}else Vt?(me&&e.texStorage2D(n.TEXTURE_2D,mt,bt,ot.width,ot.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ot.width,ot.height,Mt,St,ot.data)):e.texImage2D(n.TEXTURE_2D,0,bt,ot.width,ot.height,0,Mt,St,ot.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Vt&&me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,bt,ce[0].width,ce[0].height,ot.depth);for(let X=0,ht=ce.length;X<ht;X++)wt=ce[X],v.format!==kn?Mt!==null?Vt?U&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,wt.width,wt.height,ot.depth,Mt,wt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,X,bt,wt.width,wt.height,ot.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,X,0,0,0,wt.width,wt.height,ot.depth,Mt,St,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,X,bt,wt.width,wt.height,ot.depth,0,Mt,St,wt.data)}else{Vt&&me&&e.texStorage2D(n.TEXTURE_2D,mt,bt,ce[0].width,ce[0].height);for(let X=0,ht=ce.length;X<ht;X++)wt=ce[X],v.format!==kn?Mt!==null?Vt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,X,0,0,wt.width,wt.height,Mt,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,X,bt,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,wt.width,wt.height,Mt,St,wt.data):e.texImage2D(n.TEXTURE_2D,X,bt,wt.width,wt.height,0,Mt,St,wt.data)}else if(v.isDataArrayTexture)Vt?(me&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,bt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Mt,St,ot.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,bt,ot.width,ot.height,ot.depth,0,Mt,St,ot.data);else if(v.isData3DTexture)Vt?(me&&e.texStorage3D(n.TEXTURE_3D,mt,bt,ot.width,ot.height,ot.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Mt,St,ot.data)):e.texImage3D(n.TEXTURE_3D,0,bt,ot.width,ot.height,ot.depth,0,Mt,St,ot.data);else if(v.isFramebufferTexture){if(me)if(Vt)e.texStorage2D(n.TEXTURE_2D,mt,bt,ot.width,ot.height);else{let X=ot.width,ht=ot.height;for(let xt=0;xt<mt;xt++)e.texImage2D(n.TEXTURE_2D,xt,bt,X,ht,0,Mt,St,null),X>>=1,ht>>=1}}else if(ce.length>0&&Ft){if(Vt&&me){let X=Re(ce[0]);e.texStorage2D(n.TEXTURE_2D,mt,bt,X.width,X.height)}for(let X=0,ht=ce.length;X<ht;X++)wt=ce[X],Vt?U&&e.texSubImage2D(n.TEXTURE_2D,X,0,0,Mt,St,wt):e.texImage2D(n.TEXTURE_2D,X,bt,Mt,St,wt);v.generateMipmaps=!1}else if(Vt){if(me){let X=Re(ot);e.texStorage2D(n.TEXTURE_2D,mt,bt,X.width,X.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,Mt,St,ot)}else e.texImage2D(n.TEXTURE_2D,0,bt,Mt,St,ot);M(v,Ft)&&b(et),Kt.__version=st.version,v.onUpdate&&v.onUpdate(v)}F.__version=v.version}function Lt(F,v,j){if(v.image.length!==6)return;let et=at(F,v),lt=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,F.__webglTexture,n.TEXTURE0+j);let st=i.get(lt);if(lt.version!==st.__version||et===!0){e.activeTexture(n.TEXTURE0+j);let Kt=Se.getPrimaries(Se.workingColorSpace),Bt=v.colorSpace===yi?null:Se.getPrimaries(v.colorSpace),ut=v.colorSpace===yi||Kt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ut);let pt=v.isCompressedTexture||v.image[0].isCompressedTexture,jt=v.image[0]&&v.image[0].isDataTexture,ot=[];for(let X=0;X<6;X++)!pt&&!jt?ot[X]=m(v.image[X],!1,!0,s.maxCubemapSize):ot[X]=jt?v.image[X].image:v.image[X],ot[X]=Gt(v,ot[X]);let Ft=ot[0],Mt=p(Ft)||o,St=r.convert(v.format,v.colorSpace),bt=r.convert(v.type),wt=T(v.internalFormat,St,bt,v.colorSpace),ce=o&&v.isVideoTexture!==!0,Vt=st.__version===void 0||et===!0,me=lt.dataReady,U=I(v,Ft,Mt);$(n.TEXTURE_CUBE_MAP,v,Mt);let mt;if(pt){ce&&Vt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,U,wt,Ft.width,Ft.height);for(let X=0;X<6;X++){mt=ot[X].mipmaps;for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];v.format!==kn?St!==null?ce?me&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,xt.width,xt.height,St,xt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,wt,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?me&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,0,0,xt.width,xt.height,St,bt,xt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht,wt,xt.width,xt.height,0,St,bt,xt.data)}}}else{if(mt=v.mipmaps,ce&&Vt){mt.length>0&&U++;let X=Re(ot[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,U,wt,X.width,X.height)}for(let X=0;X<6;X++)if(jt){ce?me&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,ot[X].width,ot[X].height,St,bt,ot[X].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,wt,ot[X].width,ot[X].height,0,St,bt,ot[X].data);for(let ht=0;ht<mt.length;ht++){let re=mt[ht].image[X].image;ce?me&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,re.width,re.height,St,bt,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,wt,re.width,re.height,0,St,bt,re.data)}}else{ce?me&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,0,0,St,bt,ot[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,0,wt,St,bt,ot[X]);for(let ht=0;ht<mt.length;ht++){let xt=mt[ht];ce?me&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,0,0,St,bt,xt.image[X]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+X,ht+1,wt,St,bt,xt.image[X])}}}M(v,Mt)&&b(n.TEXTURE_CUBE_MAP),st.__version=lt.version,v.onUpdate&&v.onUpdate(v)}F.__version=v.version}function Tt(F,v,j,et,lt,st){let Kt=r.convert(j.format,j.colorSpace),Bt=r.convert(j.type),ut=T(j.internalFormat,Kt,Bt,j.colorSpace);if(!i.get(v).__hasExternalTextures){let jt=Math.max(1,v.width>>st),ot=Math.max(1,v.height>>st);lt===n.TEXTURE_3D||lt===n.TEXTURE_2D_ARRAY?e.texImage3D(lt,st,ut,jt,ot,v.depth,0,Kt,Bt,null):e.texImage2D(lt,st,ut,jt,ot,0,Kt,Bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,F),he(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,lt,i.get(j).__webglTexture,0,zt(v)):(lt===n.TEXTURE_2D||lt>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&lt<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,lt,i.get(j).__webglTexture,st),e.bindFramebuffer(n.FRAMEBUFFER,null)}function vt(F,v,j){if(n.bindRenderbuffer(n.RENDERBUFFER,F),v.depthBuffer&&!v.stencilBuffer){let et=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(j||he(v)){let lt=v.depthTexture;lt&&lt.isDepthTexture&&(lt.type===li?et=n.DEPTH_COMPONENT32F:lt.type===vi&&(et=n.DEPTH_COMPONENT24));let st=zt(v);he(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,st,et,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,st,et,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,et,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,F)}else if(v.depthBuffer&&v.stencilBuffer){let et=zt(v);j&&he(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,v.width,v.height):he(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,F)}else{let et=v.textures;for(let lt=0;lt<et.length;lt++){let st=et[lt],Kt=r.convert(st.format,st.colorSpace),Bt=r.convert(st.type),ut=T(st.internalFormat,Kt,Bt,st.colorSpace),pt=zt(v);j&&he(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,pt,ut,v.width,v.height):he(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,pt,ut,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,ut,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function de(F,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,F),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),k(v.depthTexture,0);let et=i.get(v.depthTexture).__webglTexture,lt=zt(v);if(v.depthTexture.format===ji)he(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===ks)he(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,lt):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ht(F){let v=i.get(F),j=F.isWebGLCubeRenderTarget===!0;if(F.depthTexture&&!v.__autoAllocateDepthBuffer){if(j)throw new Error("target.depthTexture not supported in Cube render targets");de(v.__webglFramebuffer,F)}else if(j){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]=n.createRenderbuffer(),vt(v.__webglDepthbuffer[et],F,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),vt(v.__webglDepthbuffer,F,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function V(F,v,j){let et=i.get(F);v!==void 0&&Tt(et.__webglFramebuffer,F,F.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),j!==void 0&&Ht(F)}function Ge(F){let v=F.texture,j=i.get(F),et=i.get(v);F.addEventListener("dispose",tt);let lt=F.textures,st=F.isWebGLCubeRenderTarget===!0,Kt=lt.length>1,Bt=p(F)||o;if(Kt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=v.version,a.memory.textures++),st){j.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(o&&v.mipmaps&&v.mipmaps.length>0){j.__webglFramebuffer[ut]=[];for(let pt=0;pt<v.mipmaps.length;pt++)j.__webglFramebuffer[ut][pt]=n.createFramebuffer()}else j.__webglFramebuffer[ut]=n.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){j.__webglFramebuffer=[];for(let ut=0;ut<v.mipmaps.length;ut++)j.__webglFramebuffer[ut]=n.createFramebuffer()}else j.__webglFramebuffer=n.createFramebuffer();if(Kt)if(s.drawBuffers)for(let ut=0,pt=lt.length;ut<pt;ut++){let jt=i.get(lt[ut]);jt.__webglTexture===void 0&&(jt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&F.samples>0&&he(F)===!1){j.__webglMultisampledFramebuffer=n.createFramebuffer(),j.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,j.__webglMultisampledFramebuffer);for(let ut=0;ut<lt.length;ut++){let pt=lt[ut];j.__webglColorRenderbuffer[ut]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,j.__webglColorRenderbuffer[ut]);let jt=r.convert(pt.format,pt.colorSpace),ot=r.convert(pt.type),Ft=T(pt.internalFormat,jt,ot,pt.colorSpace,F.isXRRenderTarget===!0),Mt=zt(F);n.renderbufferStorageMultisample(n.RENDERBUFFER,Mt,Ft,F.width,F.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ut,n.RENDERBUFFER,j.__webglColorRenderbuffer[ut])}n.bindRenderbuffer(n.RENDERBUFFER,null),F.depthBuffer&&(j.__webglDepthRenderbuffer=n.createRenderbuffer(),vt(j.__webglDepthRenderbuffer,F,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(st){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),$(n.TEXTURE_CUBE_MAP,v,Bt);for(let ut=0;ut<6;ut++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)Tt(j.__webglFramebuffer[ut][pt],F,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,pt);else Tt(j.__webglFramebuffer[ut],F,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);M(v,Bt)&&b(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Kt){for(let ut=0,pt=lt.length;ut<pt;ut++){let jt=lt[ut],ot=i.get(jt);e.bindTexture(n.TEXTURE_2D,ot.__webglTexture),$(n.TEXTURE_2D,jt,Bt),Tt(j.__webglFramebuffer,F,jt,n.COLOR_ATTACHMENT0+ut,n.TEXTURE_2D,0),M(jt,Bt)&&b(n.TEXTURE_2D)}e.unbindTexture()}else{let ut=n.TEXTURE_2D;if((F.isWebGL3DRenderTarget||F.isWebGLArrayRenderTarget)&&(o?ut=F.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ut,et.__webglTexture),$(ut,v,Bt),o&&v.mipmaps&&v.mipmaps.length>0)for(let pt=0;pt<v.mipmaps.length;pt++)Tt(j.__webglFramebuffer[pt],F,v,n.COLOR_ATTACHMENT0,ut,pt);else Tt(j.__webglFramebuffer,F,v,n.COLOR_ATTACHMENT0,ut,0);M(v,Bt)&&b(ut),e.unbindTexture()}F.depthBuffer&&Ht(F)}function Et(F){let v=p(F)||o,j=F.textures;for(let et=0,lt=j.length;et<lt;et++){let st=j[et];if(M(st,v)){let Kt=F.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Bt=i.get(st).__webglTexture;e.bindTexture(Kt,Bt),b(Kt),e.unbindTexture()}}}function Zt(F){if(o&&F.samples>0&&he(F)===!1){let v=F.textures,j=F.width,et=F.height,lt=n.COLOR_BUFFER_BIT,st=[],Kt=F.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(F),ut=v.length>1;if(ut)for(let pt=0;pt<v.length;pt++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let pt=0;pt<v.length;pt++){st.push(n.COLOR_ATTACHMENT0+pt),F.depthBuffer&&st.push(Kt);let jt=Bt.__ignoreDepthValues!==void 0?Bt.__ignoreDepthValues:!1;if(jt===!1&&(F.depthBuffer&&(lt|=n.DEPTH_BUFFER_BIT),F.stencilBuffer&&(lt|=n.STENCIL_BUFFER_BIT)),ut&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[pt]),jt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Kt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Kt])),ut){let ot=i.get(v[pt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ot,0)}n.blitFramebuffer(0,0,j,et,0,0,j,et,lt,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,st)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ut)for(let pt=0;pt<v.length;pt++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[pt]);let jt=i.get(v[pt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}}function zt(F){return Math.min(s.maxSamples,F.samples)}function he(F){let v=i.get(F);return o&&F.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function ee(F){let v=a.render.frame;d.get(F)!==v&&(d.set(F,v),F.update())}function Gt(F,v){let j=F.colorSpace,et=F.format,lt=F.type;return F.isCompressedTexture===!0||F.isVideoTexture===!0||F.format===Ea||j!==Fi&&j!==yi&&(Se.getTransfer(j)===Fe?o===!1?t.has("EXT_sRGB")===!0&&et===kn?(F.format=Ea,F.minFilter=xn,F.generateMipmaps=!1):v=lo.sRGBToLinear(v):(et!==kn||lt!==bi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",j)),v}function Re(F){return typeof HTMLImageElement!="undefined"&&F instanceof HTMLImageElement?(h.width=F.naturalWidth||F.width,h.height=F.naturalHeight||F.height):typeof VideoFrame!="undefined"&&F instanceof VideoFrame?(h.width=F.displayWidth,h.height=F.displayHeight):(h.width=F.width,h.height=F.height),h}this.allocateTextureUnit=q,this.resetTextureUnits=z,this.setTexture2D=k,this.setTexture2DArray=H,this.setTexture3D=K,this.setTextureCube=rt,this.rebindTextures=V,this.setupRenderTarget=Ge,this.updateRenderTargetMipmap=Et,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Tt,this.useMultisampledRTT=he}function sg(n,t,e){let i=e.isWebGL2;function s(r,a=yi){let o,l=Se.getTransfer(a);if(r===bi)return n.UNSIGNED_BYTE;if(r===oh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===ah)return n.UNSIGNED_SHORT_5_5_5_1;if(r===Zu)return n.BYTE;if(r===Ju)return n.SHORT;if(r===rl)return n.UNSIGNED_SHORT;if(r===rh)return n.INT;if(r===vi)return n.UNSIGNED_INT;if(r===li)return n.FLOAT;if(r===fr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===$u)return n.ALPHA;if(r===kn)return n.RGBA;if(r===Ku)return n.LUMINANCE;if(r===ju)return n.LUMINANCE_ALPHA;if(r===ji)return n.DEPTH_COMPONENT;if(r===ks)return n.DEPTH_STENCIL;if(r===Ea)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Qu)return n.RED;if(r===lh)return n.RED_INTEGER;if(r===td)return n.RG;if(r===ch)return n.RG_INTEGER;if(r===hh)return n.RGBA_INTEGER;if(r===No||r===Bo||r===Oo||r===ko)if(l===Fe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===No)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Bo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Oo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===No)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Bo)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Oo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===ko)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Dl||r===zl||r===Ul||r===Nl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Dl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===zl)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ul)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Nl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===uh)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Bl||r===Ol)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Bl)return l===Fe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Ol)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===kl||r===Hl||r===Vl||r===Gl||r===Wl||r===Xl||r===Yl||r===ql||r===Zl||r===Jl||r===$l||r===Kl||r===jl||r===Ql)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===kl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Hl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Vl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Gl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Wl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Xl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Yl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===ql)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Zl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Jl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===$l)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Kl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===jl)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Ql)return l===Fe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===Ho||r===tc||r===ec)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===Ho)return l===Fe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===tc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===ec)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===ed||r===nc||r===ic||r===sc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===Ho)return o.COMPRESSED_RED_RGTC1_EXT;if(r===nc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===ic)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===sc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===Ki?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Oa=class extends pn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},He=class extends an{constructor(){super(),this.isGroup=!0,this.type="Group"}},rg={type:"move"},dr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new He,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new He,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new He,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let m=e.getJointPose(_,i),p=this._getHandJoint(c,_);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],u=h.position.distanceTo(d.position),f=.02,x=.005;c.inputState.pinching&&u>f+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&u<=f-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(rg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new He;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},og=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ag=`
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

}`,ka=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new wn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new Jn({extensions:{fragDepth:!0},vertexShader:og,fragmentShader:ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ke(new Vs(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},Ha=class extends Ai{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,d=null,u=null,f=null,x=null,_=new ka,m=e.getContextAttributes(),p=null,w=null,M=[],b=[],T=new qt,I=null,P=new pn;P.layers.enable(1),P.viewport=new $e;let G=new pn;G.layers.enable(2),G.viewport=new $e;let tt=[P,G],y=new Oa;y.layers.enable(1),y.layers.enable(2);let R=null,it=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function($){let at=M[$];return at===void 0&&(at=new dr,M[$]=at),at.getTargetRaySpace()},this.getControllerGrip=function($){let at=M[$];return at===void 0&&(at=new dr,M[$]=at),at.getGripSpace()},this.getHand=function($){let at=M[$];return at===void 0&&(at=new dr,M[$]=at),at.getHandSpace()};function nt($){let at=b.indexOf($.inputSource);if(at===-1)return;let _t=M[at];_t!==void 0&&(_t.update($.inputSource,$.frame,c||a),_t.dispatchEvent({type:$.type,data:$.inputSource}))}function z(){s.removeEventListener("select",nt),s.removeEventListener("selectstart",nt),s.removeEventListener("selectend",nt),s.removeEventListener("squeeze",nt),s.removeEventListener("squeezestart",nt),s.removeEventListener("squeezeend",nt),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",q);for(let $=0;$<M.length;$++){let at=b[$];at!==null&&(b[$]=null,M[$].disconnect(at))}R=null,it=null,_.reset(),t.setRenderTarget(p),f=null,u=null,d=null,s=null,w=null,kt.stop(),i.isPresenting=!1,t.setPixelRatio(I),t.setSize(T.width,T.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function($){r=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function($){o=$,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function($){c=$},this.getBaseLayer=function(){return u!==null?u:f},this.getBinding=function(){return d},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function($){if(s=$,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",nt),s.addEventListener("selectstart",nt),s.addEventListener("selectend",nt),s.addEventListener("squeeze",nt),s.addEventListener("squeezestart",nt),s.addEventListener("squeezeend",nt),s.addEventListener("end",z),s.addEventListener("inputsourceschange",q),m.xrCompatible!==!0&&await e.makeXRCompatible(),I=t.getPixelRatio(),t.getSize(T),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let at={antialias:s.renderState.layers===void 0?m.antialias:!0,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,at),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),w=new hi(f.framebufferWidth,f.framebufferHeight,{format:kn,type:bi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let at=null,_t=null,Lt=null;m.depth&&(Lt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,at=m.stencil?ks:ji,_t=m.stencil?Ki:vi);let Tt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(s,e),u=d.createProjectionLayer(Tt),s.updateRenderState({layers:[u]}),t.setPixelRatio(1),t.setSize(u.textureWidth,u.textureHeight,!1),w=new hi(u.textureWidth,u.textureHeight,{format:kn,type:bi,depthTexture:new yo(u.textureWidth,u.textureHeight,_t,void 0,void 0,void 0,void 0,void 0,void 0,at),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0});let vt=t.properties.get(w);vt.__ignoreDepthValues=u.ignoreDepthValues}w.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),kt.setContext(s),kt.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function q($){for(let at=0;at<$.removed.length;at++){let _t=$.removed[at],Lt=b.indexOf(_t);Lt>=0&&(b[Lt]=null,M[Lt].disconnect(_t))}for(let at=0;at<$.added.length;at++){let _t=$.added[at],Lt=b.indexOf(_t);if(Lt===-1){for(let vt=0;vt<M.length;vt++)if(vt>=b.length){b.push(_t),Lt=vt;break}else if(b[vt]===null){b[vt]=_t,Lt=vt;break}if(Lt===-1)break}let Tt=M[Lt];Tt&&Tt.connect(_t)}}let Z=new B,k=new B;function H($,at,_t){Z.setFromMatrixPosition(at.matrixWorld),k.setFromMatrixPosition(_t.matrixWorld);let Lt=Z.distanceTo(k),Tt=at.projectionMatrix.elements,vt=_t.projectionMatrix.elements,de=Tt[14]/(Tt[10]-1),Ht=Tt[14]/(Tt[10]+1),V=(Tt[9]+1)/Tt[5],Ge=(Tt[9]-1)/Tt[5],Et=(Tt[8]-1)/Tt[0],Zt=(vt[8]+1)/vt[0],zt=de*Et,he=de*Zt,ee=Lt/(-Et+Zt),Gt=ee*-Et;at.matrixWorld.decompose($.position,$.quaternion,$.scale),$.translateX(Gt),$.translateZ(ee),$.matrixWorld.compose($.position,$.quaternion,$.scale),$.matrixWorldInverse.copy($.matrixWorld).invert();let Re=de+ee,F=Ht+ee,v=zt-Gt,j=he+(Lt-Gt),et=V*Ht/F*Re,lt=Ge*Ht/F*Re;$.projectionMatrix.makePerspective(v,j,et,lt,Re,F),$.projectionMatrixInverse.copy($.projectionMatrix).invert()}function K($,at){at===null?$.matrixWorld.copy($.matrix):$.matrixWorld.multiplyMatrices(at.matrixWorld,$.matrix),$.matrixWorldInverse.copy($.matrixWorld).invert()}this.updateCamera=function($){if(s===null)return;_.texture!==null&&($.near=_.depthNear,$.far=_.depthFar),y.near=G.near=P.near=$.near,y.far=G.far=P.far=$.far,(R!==y.near||it!==y.far)&&(s.updateRenderState({depthNear:y.near,depthFar:y.far}),R=y.near,it=y.far,P.near=R,P.far=it,G.near=R,G.far=it,P.updateProjectionMatrix(),G.updateProjectionMatrix(),$.updateProjectionMatrix());let at=$.parent,_t=y.cameras;K(y,at);for(let Lt=0;Lt<_t.length;Lt++)K(_t[Lt],at);_t.length===2?H(y,P,G):y.projectionMatrix.copy(P.projectionMatrix),rt($,y,at)};function rt($,at,_t){_t===null?$.matrix.copy(at.matrixWorld):($.matrix.copy(_t.matrixWorld),$.matrix.invert(),$.matrix.multiply(at.matrixWorld)),$.matrix.decompose($.position,$.quaternion,$.scale),$.updateMatrixWorld(!0),$.projectionMatrix.copy(at.projectionMatrix),$.projectionMatrixInverse.copy(at.projectionMatrixInverse),$.isPerspectiveCamera&&($.fov=wa*2*Math.atan(1/$.projectionMatrix.elements[5]),$.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(u===null&&f===null))return l},this.setFoveation=function($){l=$,u!==null&&(u.fixedFoveation=$),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=$)},this.hasDepthSensing=function(){return _.texture!==null};let ct=null;function yt($,at){if(h=at.getViewerPose(c||a),x=at,h!==null){let _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(w,f.framebuffer),t.setRenderTarget(w));let Lt=!1;_t.length!==y.cameras.length&&(y.cameras.length=0,Lt=!0);for(let vt=0;vt<_t.length;vt++){let de=_t[vt],Ht=null;if(f!==null)Ht=f.getViewport(de);else{let Ge=d.getViewSubImage(u,de);Ht=Ge.viewport,vt===0&&(t.setRenderTargetTextures(w,Ge.colorTexture,u.ignoreDepthValues?void 0:Ge.depthStencilTexture),t.setRenderTarget(w))}let V=tt[vt];V===void 0&&(V=new pn,V.layers.enable(vt),V.viewport=new $e,tt[vt]=V),V.matrix.fromArray(de.transform.matrix),V.matrix.decompose(V.position,V.quaternion,V.scale),V.projectionMatrix.fromArray(de.projectionMatrix),V.projectionMatrixInverse.copy(V.projectionMatrix).invert(),V.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),vt===0&&(y.matrix.copy(V.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),Lt===!0&&y.cameras.push(V)}let Tt=s.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")){let vt=d.getDepthInformation(_t[0]);vt&&vt.isValid&&vt.texture&&_.init(t,vt,s.renderState)}}for(let _t=0;_t<M.length;_t++){let Lt=b[_t],Tt=M[_t];Lt!==null&&Tt!==void 0&&Tt.update(Lt,at,c||a)}_.render(t,y),ct&&ct($,at),at.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:at}),x=null}let kt=new _h;kt.setAnimationLoop(yt),this.setAnimationLoop=function($){ct=$},this.dispose=function(){}}},Xi=new Zn,lg=new Be;function cg(n,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,xh(n)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,w,M,b){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),d(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),u(m,p),p.isMeshPhysicalMaterial&&f(m,p,b)):p.isMeshMatcapMaterial?(r(m,p),x(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),_(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,w,M):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===yn&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===yn&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let w=t.get(p),M=w.envMap,b=w.envMapRotation;if(M&&(m.envMap.value=M,Xi.copy(b),Xi.x*=-1,Xi.y*=-1,Xi.z*=-1,M.isCubeTexture&&M.isRenderTargetTexture===!1&&(Xi.y*=-1,Xi.z*=-1),m.envMapRotation.value.setFromMatrix4(lg.makeRotationFromEuler(Xi)),m.flipEnvMap.value=M.isCubeTexture&&M.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let T=n._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*T,e(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,w,M){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*w,m.scale.value=M*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function d(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function u(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),t.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,w){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===yn&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=w.texture,m.transmissionSamplerSize.value.set(w.width,w.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,p){p.matcap&&(m.matcap.value=p.matcap)}function _(m,p){let w=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(w.matrixWorld),m.nearDistance.value=w.shadow.camera.near,m.farDistance.value=w.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function hg(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(w,M){let b=M.program;i.uniformBlockBinding(w,b)}function c(w,M){let b=s[w.id];b===void 0&&(x(w),b=h(w),s[w.id]=b,w.addEventListener("dispose",m));let T=M.program;i.updateUBOMapping(w,T);let I=t.render.frame;r[w.id]!==I&&(u(w),r[w.id]=I)}function h(w){let M=d();w.__bindingPointIndex=M;let b=n.createBuffer(),T=w.__size,I=w.usage;return n.bindBuffer(n.UNIFORM_BUFFER,b),n.bufferData(n.UNIFORM_BUFFER,T,I),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,M,b),b}function d(){for(let w=0;w<o;w++)if(a.indexOf(w)===-1)return a.push(w),w;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function u(w){let M=s[w.id],b=w.uniforms,T=w.__cache;n.bindBuffer(n.UNIFORM_BUFFER,M);for(let I=0,P=b.length;I<P;I++){let G=Array.isArray(b[I])?b[I]:[b[I]];for(let tt=0,y=G.length;tt<y;tt++){let R=G[tt];if(f(R,I,tt,T)===!0){let it=R.__offset,nt=Array.isArray(R.value)?R.value:[R.value],z=0;for(let q=0;q<nt.length;q++){let Z=nt[q],k=_(Z);typeof Z=="number"||typeof Z=="boolean"?(R.__data[0]=Z,n.bufferSubData(n.UNIFORM_BUFFER,it+z,R.__data)):Z.isMatrix3?(R.__data[0]=Z.elements[0],R.__data[1]=Z.elements[1],R.__data[2]=Z.elements[2],R.__data[3]=0,R.__data[4]=Z.elements[3],R.__data[5]=Z.elements[4],R.__data[6]=Z.elements[5],R.__data[7]=0,R.__data[8]=Z.elements[6],R.__data[9]=Z.elements[7],R.__data[10]=Z.elements[8],R.__data[11]=0):(Z.toArray(R.__data,z),z+=k.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,it,R.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(w,M,b,T){let I=w.value,P=M+"_"+b;if(T[P]===void 0)return typeof I=="number"||typeof I=="boolean"?T[P]=I:T[P]=I.clone(),!0;{let G=T[P];if(typeof I=="number"||typeof I=="boolean"){if(G!==I)return T[P]=I,!0}else if(G.equals(I)===!1)return G.copy(I),!0}return!1}function x(w){let M=w.uniforms,b=0,T=16;for(let P=0,G=M.length;P<G;P++){let tt=Array.isArray(M[P])?M[P]:[M[P]];for(let y=0,R=tt.length;y<R;y++){let it=tt[y],nt=Array.isArray(it.value)?it.value:[it.value];for(let z=0,q=nt.length;z<q;z++){let Z=nt[z],k=_(Z),H=b%T;H!==0&&T-H<k.boundary&&(b+=T-H),it.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),it.__offset=b,b+=k.storage}}}let I=b%T;return I>0&&(b+=T-I),w.__size=b,w.__cache={},this}function _(w){let M={boundary:0,storage:0};return typeof w=="number"||typeof w=="boolean"?(M.boundary=4,M.storage=4):w.isVector2?(M.boundary=8,M.storage=8):w.isVector3||w.isColor?(M.boundary=16,M.storage=12):w.isVector4?(M.boundary=16,M.storage=16):w.isMatrix3?(M.boundary=48,M.storage=48):w.isMatrix4?(M.boundary=64,M.storage=64):w.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",w),M}function m(w){let M=w.target;M.removeEventListener("dispose",m);let b=a.indexOf(M.__bindingPointIndex);a.splice(b,1),n.deleteBuffer(s[M.id]),delete s[M.id],delete r[M.id]}function p(){for(let w in s)n.deleteBuffer(s[w]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Gs=class{constructor(t={}){let{canvas:e=fd(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let u;i!==null?u=i.getContextAttributes().alpha:u=a;let f=new Uint32Array(4),x=new Int32Array(4),_=null,m=null,p=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=on,this._useLegacyLights=!1,this.toneMapping=Si,this.toneMappingExposure=1;let M=this,b=!1,T=0,I=0,P=null,G=-1,tt=null,y=new $e,R=new $e,it=null,nt=new Jt(0),z=0,q=e.width,Z=e.height,k=1,H=null,K=null,rt=new $e(0,0,q,Z),ct=new $e(0,0,q,Z),yt=!1,kt=new gr,$=!1,at=!1,_t=null,Lt=new Be,Tt=new qt,vt=new B,de={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return P===null?k:1}let V=i;function Ge(S,O){for(let Y=0;Y<S.length;Y++){let J=S[Y],W=e.getContext(J,O);if(W!==null)return W}return null}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${nl}`),e.addEventListener("webglcontextlost",me,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",mt,!1),V===null){let O=["webgl2","webgl","experimental-webgl"];if(M.isWebGL1Renderer===!0&&O.shift(),V=Ge(O,S),V===null)throw Ge(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&V instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),V.getShaderPrecisionFormat===void 0&&(V.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let Et,Zt,zt,he,ee,Gt,Re,F,v,j,et,lt,st,Kt,Bt,ut,pt,jt,ot,Ft,Mt,St,bt,wt;function ce(){Et=new Am(V),Zt=new vm(V,Et,t),Et.init(Zt),St=new sg(V,Et,Zt),zt=new ng(V,Et,Zt),he=new Rm(V),ee=new W0,Gt=new ig(V,Et,zt,ee,Zt,St,he),Re=new Sm(M),F=new wm(M),v=new Dd(V,Zt),bt=new _m(V,Et,v,Zt),j=new Tm(V,v,he,bt),et=new Lm(V,j,v,he),ot=new Im(V,Zt,Gt),ut=new Mm(ee),lt=new G0(M,Re,F,Et,Zt,bt,ut),st=new cg(M,ee),Kt=new Y0,Bt=new j0(Et,Zt),jt=new xm(M,Re,F,zt,et,u,l),pt=new eg(M,et,Zt),wt=new hg(V,he,Zt,zt),Ft=new ym(V,Et,he,Zt),Mt=new Cm(V,Et,he,Zt),he.programs=lt.programs,M.capabilities=Zt,M.extensions=Et,M.properties=ee,M.renderLists=Kt,M.shadowMap=pt,M.state=zt,M.info=he}ce();let Vt=new Ha(M,V);this.xr=Vt,this.getContext=function(){return V},this.getContextAttributes=function(){return V.getContextAttributes()},this.forceContextLoss=function(){let S=Et.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=Et.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return k},this.setPixelRatio=function(S){S!==void 0&&(k=S,this.setSize(q,Z,!1))},this.getSize=function(S){return S.set(q,Z)},this.setSize=function(S,O,Y=!0){if(Vt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=S,Z=O,e.width=Math.floor(S*k),e.height=Math.floor(O*k),Y===!0&&(e.style.width=S+"px",e.style.height=O+"px"),this.setViewport(0,0,S,O)},this.getDrawingBufferSize=function(S){return S.set(q*k,Z*k).floor()},this.setDrawingBufferSize=function(S,O,Y){q=S,Z=O,k=Y,e.width=Math.floor(S*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,S,O)},this.getCurrentViewport=function(S){return S.copy(y)},this.getViewport=function(S){return S.copy(rt)},this.setViewport=function(S,O,Y,J){S.isVector4?rt.set(S.x,S.y,S.z,S.w):rt.set(S,O,Y,J),zt.viewport(y.copy(rt).multiplyScalar(k).round())},this.getScissor=function(S){return S.copy(ct)},this.setScissor=function(S,O,Y,J){S.isVector4?ct.set(S.x,S.y,S.z,S.w):ct.set(S,O,Y,J),zt.scissor(R.copy(ct).multiplyScalar(k).round())},this.getScissorTest=function(){return yt},this.setScissorTest=function(S){zt.setScissorTest(yt=S)},this.setOpaqueSort=function(S){H=S},this.setTransparentSort=function(S){K=S},this.getClearColor=function(S){return S.copy(jt.getClearColor())},this.setClearColor=function(){jt.setClearColor.apply(jt,arguments)},this.getClearAlpha=function(){return jt.getClearAlpha()},this.setClearAlpha=function(){jt.setClearAlpha.apply(jt,arguments)},this.clear=function(S=!0,O=!0,Y=!0){let J=0;if(S){let W=!1;if(P!==null){let gt=P.texture.format;W=gt===hh||gt===ch||gt===lh}if(W){let gt=P.texture.type,At=gt===bi||gt===vi||gt===rl||gt===Ki||gt===oh||gt===ah,Nt=jt.getClearColor(),Ut=jt.getClearAlpha(),Wt=Nt.r,Xt=Nt.g,Yt=Nt.b;At?(f[0]=Wt,f[1]=Xt,f[2]=Yt,f[3]=Ut,V.clearBufferuiv(V.COLOR,0,f)):(x[0]=Wt,x[1]=Xt,x[2]=Yt,x[3]=Ut,V.clearBufferiv(V.COLOR,0,x))}else J|=V.COLOR_BUFFER_BIT}O&&(J|=V.DEPTH_BUFFER_BIT),Y&&(J|=V.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),V.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",me,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Kt.dispose(),Bt.dispose(),ee.dispose(),Re.dispose(),F.dispose(),et.dispose(),bt.dispose(),wt.dispose(),lt.dispose(),Vt.dispose(),Vt.removeEventListener("sessionstart",fe),Vt.removeEventListener("sessionend",ye),_t&&(_t.dispose(),_t=null),Ue.stop()};function me(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),b=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),b=!1;let S=he.autoReset,O=pt.enabled,Y=pt.autoUpdate,J=pt.needsUpdate,W=pt.type;ce(),he.autoReset=S,pt.enabled=O,pt.autoUpdate=Y,pt.needsUpdate=J,pt.type=W}function mt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function X(S){let O=S.target;O.removeEventListener("dispose",X),ht(O)}function ht(S){xt(S),ee.remove(S)}function xt(S){let O=ee.get(S).programs;O!==void 0&&(O.forEach(function(Y){lt.releaseProgram(Y)}),S.isShaderMaterial&&lt.releaseShaderCache(S))}this.renderBufferDirect=function(S,O,Y,J,W,gt){O===null&&(O=de);let At=W.isMesh&&W.matrixWorld.determinant()<0,Nt=er(S,O,Y,J,W);zt.setMaterial(J,At);let Ut=Y.index,Wt=1;if(J.wireframe===!0){if(Ut=j.getWireframeAttribute(Y),Ut===void 0)return;Wt=2}let Xt=Y.drawRange,Yt=Y.attributes.position,Le=Xt.start*Wt,hn=(Xt.start+Xt.count)*Wt;gt!==null&&(Le=Math.max(Le,gt.start*Wt),hn=Math.min(hn,(gt.start+gt.count)*Wt)),Ut!==null?(Le=Math.max(Le,0),hn=Math.min(hn,Ut.count)):Yt!=null&&(Le=Math.max(Le,0),hn=Math.min(hn,Yt.count));let Ne=hn-Le;if(Ne<0||Ne===1/0)return;bt.setup(W,J,Nt,Y,Ut);let Dn,Ee=Ft;if(Ut!==null&&(Dn=v.get(Ut),Ee=Mt,Ee.setIndex(Dn)),W.isMesh)J.wireframe===!0?(zt.setLineWidth(J.wireframeLinewidth*Ht()),Ee.setMode(V.LINES)):Ee.setMode(V.TRIANGLES);else if(W.isLine){let Qt=J.linewidth;Qt===void 0&&(Qt=1),zt.setLineWidth(Qt*Ht()),W.isLineSegments?Ee.setMode(V.LINES):W.isLineLoop?Ee.setMode(V.LINE_LOOP):Ee.setMode(V.LINE_STRIP)}else W.isPoints?Ee.setMode(V.POINTS):W.isSprite&&Ee.setMode(V.TRIANGLES);if(W.isBatchedMesh)Ee.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)Ee.renderInstances(Le,Ne,W.count);else if(Y.isInstancedBufferGeometry){let Qt=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,nr=Math.min(Y.instanceCount,Qt);Ee.renderInstances(Le,Ne,nr)}else Ee.render(Le,Ne)};function re(S,O,Y){S.transparent===!0&&S.side===ai&&S.forceSinglePass===!1?(S.side=yn,S.needsUpdate=!0,ds(S,O,Y),S.side=wi,S.needsUpdate=!0,ds(S,O,Y),S.side=ai):ds(S,O,Y)}this.compile=function(S,O,Y=null){Y===null&&(Y=S),m=Bt.get(Y),m.init(),w.push(m),Y.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),S!==Y&&S.traverseVisible(function(W){W.isLight&&W.layers.test(O.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(M._useLegacyLights);let J=new Set;return S.traverse(function(W){let gt=W.material;if(gt)if(Array.isArray(gt))for(let At=0;At<gt.length;At++){let Nt=gt[At];re(Nt,Y,W),J.add(Nt)}else re(gt,Y,W),J.add(gt)}),w.pop(),m=null,J},this.compileAsync=function(S,O,Y=null){let J=this.compile(S,O,Y);return new Promise(W=>{function gt(){if(J.forEach(function(At){ee.get(At).currentProgram.isReady()&&J.delete(At)}),J.size===0){W(S);return}setTimeout(gt,10)}Et.get("KHR_parallel_shader_compile")!==null?gt():setTimeout(gt,10)})};let xe=null;function Ie(S){xe&&xe(S)}function fe(){Ue.stop()}function ye(){Ue.start()}let Ue=new _h;Ue.setAnimationLoop(Ie),typeof self!="undefined"&&Ue.setContext(self),this.setAnimationLoop=function(S){xe=S,Vt.setAnimationLoop(S),S===null?Ue.stop():Ue.start()},Vt.addEventListener("sessionstart",fe),Vt.addEventListener("sessionend",ye),this.render=function(S,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(b===!0)return;S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Vt.enabled===!0&&Vt.isPresenting===!0&&(Vt.cameraAutoUpdate===!0&&Vt.updateCamera(O),O=Vt.getCamera()),S.isScene===!0&&S.onBeforeRender(M,S,O,P),m=Bt.get(S,w.length),m.init(),w.push(m),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),kt.setFromProjectionMatrix(Lt),at=this.localClippingEnabled,$=ut.init(this.clippingPlanes,at),_=Kt.get(S,p.length),_.init(),p.push(_),gn(S,O,0,M.sortObjects),_.finish(),M.sortObjects===!0&&_.sort(H,K),this.info.render.frame++,$===!0&&ut.beginShadows();let Y=m.state.shadowsArray;if(pt.render(Y,S,O),$===!0&&ut.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Vt.enabled===!1||Vt.isPresenting===!1||Vt.hasDepthSensing()===!1)&&jt.render(_,S),m.setupLights(M._useLegacyLights),O.isArrayCamera){let J=O.cameras;for(let W=0,gt=J.length;W<gt;W++){let At=J[W];Ui(_,S,At,At.viewport)}}else Ui(_,S,O);P!==null&&(Gt.updateMultisampleRenderTarget(P),Gt.updateRenderTargetMipmap(P)),S.isScene===!0&&S.onAfterRender(M,S,O),bt.resetDefaultState(),G=-1,tt=null,w.pop(),w.length>0?m=w[w.length-1]:m=null,p.pop(),p.length>0?_=p[p.length-1]:_=null};function gn(S,O,Y,J){if(S.visible===!1)return;if(S.layers.test(O.layers)){if(S.isGroup)Y=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(O);else if(S.isLight)m.pushLight(S),S.castShadow&&m.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||kt.intersectsSprite(S)){J&&vt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(Lt);let At=et.update(S),Nt=S.material;Nt.visible&&_.push(S,At,Nt,Y,vt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||kt.intersectsObject(S))){let At=et.update(S),Nt=S.material;if(J&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),vt.copy(S.boundingSphere.center)):(At.boundingSphere===null&&At.computeBoundingSphere(),vt.copy(At.boundingSphere.center)),vt.applyMatrix4(S.matrixWorld).applyMatrix4(Lt)),Array.isArray(Nt)){let Ut=At.groups;for(let Wt=0,Xt=Ut.length;Wt<Xt;Wt++){let Yt=Ut[Wt],Le=Nt[Yt.materialIndex];Le&&Le.visible&&_.push(S,At,Le,Y,vt.z,Yt)}}else Nt.visible&&_.push(S,At,Nt,Y,vt.z,null)}}let gt=S.children;for(let At=0,Nt=gt.length;At<Nt;At++)gn(gt[At],O,Y,J)}function Ui(S,O,Y,J){let W=S.opaque,gt=S.transmissive,At=S.transparent;m.setupLightsView(Y),$===!0&&ut.setGlobalState(M.clippingPlanes,Y),gt.length>0&&Ni(W,gt,O,Y),J&&zt.viewport(y.copy(J)),W.length>0&&Bi(W,O,Y),gt.length>0&&Bi(gt,O,Y),At.length>0&&Bi(At,O,Y),zt.buffers.depth.setTest(!0),zt.buffers.depth.setMask(!0),zt.buffers.color.setMask(!0),zt.setPolygonOffset(!1)}function Ni(S,O,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let gt=Zt.isWebGL2;_t===null&&(_t=new hi(1,1,{generateMipmaps:!0,type:Et.has("EXT_color_buffer_half_float")?fr:bi,minFilter:Ji,samples:gt?4:0})),M.getDrawingBufferSize(Tt),gt?_t.setSize(Tt.x,Tt.y):_t.setSize(Aa(Tt.x),Aa(Tt.y));let At=M.getRenderTarget();M.setRenderTarget(_t),M.getClearColor(nt),z=M.getClearAlpha(),z<1&&M.setClearColor(16777215,.5),M.clear();let Nt=M.toneMapping;M.toneMapping=Si,Bi(S,Y,J),Gt.updateMultisampleRenderTarget(_t),Gt.updateRenderTargetMipmap(_t);let Ut=!1;for(let Wt=0,Xt=O.length;Wt<Xt;Wt++){let Yt=O[Wt],Le=Yt.object,hn=Yt.geometry,Ne=Yt.material,Dn=Yt.group;if(Ne.side===ai&&Le.layers.test(J.layers)){let Ee=Ne.side;Ne.side=yn,Ne.needsUpdate=!0,cn(Le,Y,J,hn,Ne,Dn),Ne.side=Ee,Ne.needsUpdate=!0,Ut=!0}}Ut===!0&&(Gt.updateMultisampleRenderTarget(_t),Gt.updateRenderTargetMipmap(_t)),M.setRenderTarget(At),M.setClearColor(nt,z),M.toneMapping=Nt}function Bi(S,O,Y){let J=O.isScene===!0?O.overrideMaterial:null;for(let W=0,gt=S.length;W<gt;W++){let At=S[W],Nt=At.object,Ut=At.geometry,Wt=J===null?At.material:J,Xt=At.group;Nt.layers.test(Y.layers)&&cn(Nt,O,Y,Ut,Wt,Xt)}}function cn(S,O,Y,J,W,gt){S.onBeforeRender(M,O,Y,J,W,gt),S.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),W.onBeforeRender(M,O,Y,J,S,gt),W.transparent===!0&&W.side===ai&&W.forceSinglePass===!1?(W.side=yn,W.needsUpdate=!0,M.renderBufferDirect(Y,O,J,W,S,gt),W.side=wi,W.needsUpdate=!0,M.renderBufferDirect(Y,O,J,W,S,gt),W.side=ai):M.renderBufferDirect(Y,O,J,W,S,gt),S.onAfterRender(M,O,Y,J,W,gt)}function ds(S,O,Y){O.isScene!==!0&&(O=de);let J=ee.get(S),W=m.state.lights,gt=m.state.shadowsArray,At=W.state.version,Nt=lt.getParameters(S,W.state,gt,O,Y),Ut=lt.getProgramCacheKey(Nt),Wt=J.programs;J.environment=S.isMeshStandardMaterial?O.environment:null,J.fog=O.fog,J.envMap=(S.isMeshStandardMaterial?F:Re).get(S.envMap||J.environment),J.envMapRotation=J.environment!==null&&S.envMap===null?O.environmentRotation:S.envMapRotation,Wt===void 0&&(S.addEventListener("dispose",X),Wt=new Map,J.programs=Wt);let Xt=Wt.get(Ut);if(Xt!==void 0){if(J.currentProgram===Xt&&J.lightsStateVersion===At)return Oi(S,Nt),Xt}else Nt.uniforms=lt.getUniforms(S),S.onBuild(Y,Nt,M),S.onBeforeCompile(Nt,M),Xt=lt.acquireProgram(Nt,Ut),Wt.set(Ut,Xt),J.uniforms=Nt.uniforms;let Yt=J.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Yt.clippingPlanes=ut.uniform),Oi(S,Nt),J.needsLights=Tr(S),J.lightsStateVersion=At,J.needsLights&&(Yt.ambientLightColor.value=W.state.ambient,Yt.lightProbe.value=W.state.probe,Yt.directionalLights.value=W.state.directional,Yt.directionalLightShadows.value=W.state.directionalShadow,Yt.spotLights.value=W.state.spot,Yt.spotLightShadows.value=W.state.spotShadow,Yt.rectAreaLights.value=W.state.rectArea,Yt.ltc_1.value=W.state.rectAreaLTC1,Yt.ltc_2.value=W.state.rectAreaLTC2,Yt.pointLights.value=W.state.point,Yt.pointLightShadows.value=W.state.pointShadow,Yt.hemisphereLights.value=W.state.hemi,Yt.directionalShadowMap.value=W.state.directionalShadowMap,Yt.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Yt.spotShadowMap.value=W.state.spotShadowMap,Yt.spotLightMatrix.value=W.state.spotLightMatrix,Yt.spotLightMap.value=W.state.spotLightMap,Yt.pointShadowMap.value=W.state.pointShadowMap,Yt.pointShadowMatrix.value=W.state.pointShadowMatrix),J.currentProgram=Xt,J.uniformsList=null,Xt}function ve(S){if(S.uniformsList===null){let O=S.currentProgram.getUniforms();S.uniformsList=Ns.seqWithValue(O.seq,S.uniforms)}return S.uniformsList}function Oi(S,O){let Y=ee.get(S);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function er(S,O,Y,J,W){O.isScene!==!0&&(O=de),Gt.resetTextureUnits();let gt=O.fog,At=J.isMeshStandardMaterial?O.environment:null,Nt=P===null?M.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Fi,Ut=(J.isMeshStandardMaterial?F:Re).get(J.envMap||At),Wt=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,Xt=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Yt=!!Y.morphAttributes.position,Le=!!Y.morphAttributes.normal,hn=!!Y.morphAttributes.color,Ne=Si;J.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(Ne=M.toneMapping);let Dn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,Ee=Dn!==void 0?Dn.length:0,Qt=ee.get(J),nr=m.state.lights;if($===!0&&(at===!0||S!==tt)){let E=S===tt&&J.id===G;ut.setState(J,S,E)}let we=!1;J.version===Qt.__version?(Qt.needsLights&&Qt.lightsStateVersion!==nr.state.version||Qt.outputColorSpace!==Nt||W.isBatchedMesh&&Qt.batching===!1||!W.isBatchedMesh&&Qt.batching===!0||W.isInstancedMesh&&Qt.instancing===!1||!W.isInstancedMesh&&Qt.instancing===!0||W.isSkinnedMesh&&Qt.skinning===!1||!W.isSkinnedMesh&&Qt.skinning===!0||W.isInstancedMesh&&Qt.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&Qt.instancingColor===!1&&W.instanceColor!==null||W.isInstancedMesh&&Qt.instancingMorph===!0&&W.morphTexture===null||W.isInstancedMesh&&Qt.instancingMorph===!1&&W.morphTexture!==null||Qt.envMap!==Ut||J.fog===!0&&Qt.fog!==gt||Qt.numClippingPlanes!==void 0&&(Qt.numClippingPlanes!==ut.numPlanes||Qt.numIntersection!==ut.numIntersection)||Qt.vertexAlphas!==Wt||Qt.vertexTangents!==Xt||Qt.morphTargets!==Yt||Qt.morphNormals!==Le||Qt.morphColors!==hn||Qt.toneMapping!==Ne||Zt.isWebGL2===!0&&Qt.morphTargetsCount!==Ee)&&(we=!0):(we=!0,Qt.__version=J.version);let Qn=Qt.currentProgram;we===!0&&(Qn=ds(J,O,W));let g=!1,L=!1,A=!1,C=Qn.getUniforms(),D=Qt.uniforms;if(zt.useProgram(Qn.program)&&(g=!0,L=!0,A=!0),J.id!==G&&(G=J.id,L=!0),g||tt!==S){C.setValue(V,"projectionMatrix",S.projectionMatrix),C.setValue(V,"viewMatrix",S.matrixWorldInverse);let E=C.map.cameraPosition;E!==void 0&&E.setValue(V,vt.setFromMatrixPosition(S.matrixWorld)),Zt.logarithmicDepthBuffer&&C.setValue(V,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&C.setValue(V,"isOrthographic",S.isOrthographicCamera===!0),tt!==S&&(tt=S,L=!0,A=!0)}if(W.isSkinnedMesh){C.setOptional(V,W,"bindMatrix"),C.setOptional(V,W,"bindMatrixInverse");let E=W.skeleton;E&&(Zt.floatVertexTextures?(E.boneTexture===null&&E.computeBoneTexture(),C.setValue(V,"boneTexture",E.boneTexture,Gt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(C.setOptional(V,W,"batchingTexture"),C.setValue(V,"batchingTexture",W._matricesTexture,Gt));let N=Y.morphAttributes;if((N.position!==void 0||N.normal!==void 0||N.color!==void 0&&Zt.isWebGL2===!0)&&ot.update(W,Y,Qn),(L||Qt.receiveShadow!==W.receiveShadow)&&(Qt.receiveShadow=W.receiveShadow,C.setValue(V,"receiveShadow",W.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(D.envMap.value=Ut,D.flipEnvMap.value=Ut.isCubeTexture&&Ut.isRenderTargetTexture===!1?-1:1),L&&(C.setValue(V,"toneMappingExposure",M.toneMappingExposure),Qt.needsLights&&Ar(D,A),gt&&J.fog===!0&&st.refreshFogUniforms(D,gt),st.refreshMaterialUniforms(D,J,k,Z,_t),Ns.upload(V,ve(Qt),D,Gt)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(Ns.upload(V,ve(Qt),D,Gt),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&C.setValue(V,"center",W.center),C.setValue(V,"modelViewMatrix",W.modelViewMatrix),C.setValue(V,"normalMatrix",W.normalMatrix),C.setValue(V,"modelMatrix",W.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let E=J.uniformsGroups;for(let Q=0,dt=E.length;Q<dt;Q++)if(Zt.isWebGL2){let Pt=E[Q];wt.update(Pt,Qn),wt.bind(Pt,Qn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Qn}function Ar(S,O){S.ambientLightColor.needsUpdate=O,S.lightProbe.needsUpdate=O,S.directionalLights.needsUpdate=O,S.directionalLightShadows.needsUpdate=O,S.pointLights.needsUpdate=O,S.pointLightShadows.needsUpdate=O,S.spotLights.needsUpdate=O,S.spotLightShadows.needsUpdate=O,S.rectAreaLights.needsUpdate=O,S.hemisphereLights.needsUpdate=O}function Tr(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return T},this.getActiveMipmapLevel=function(){return I},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(S,O,Y){ee.get(S.texture).__webglTexture=O,ee.get(S.depthTexture).__webglTexture=Y;let J=ee.get(S);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||Et.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,O){let Y=ee.get(S);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(S,O=0,Y=0){P=S,T=O,I=Y;let J=!0,W=null,gt=!1,At=!1;if(S){let Ut=ee.get(S);Ut.__useDefaultFramebuffer!==void 0?(zt.bindFramebuffer(V.FRAMEBUFFER,null),J=!1):Ut.__webglFramebuffer===void 0?Gt.setupRenderTarget(S):Ut.__hasExternalTextures&&Gt.rebindTextures(S,ee.get(S.texture).__webglTexture,ee.get(S.depthTexture).__webglTexture);let Wt=S.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(At=!0);let Xt=ee.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Xt[O])?W=Xt[O][Y]:W=Xt[O],gt=!0):Zt.isWebGL2&&S.samples>0&&Gt.useMultisampledRTT(S)===!1?W=ee.get(S).__webglMultisampledFramebuffer:Array.isArray(Xt)?W=Xt[Y]:W=Xt,y.copy(S.viewport),R.copy(S.scissor),it=S.scissorTest}else y.copy(rt).multiplyScalar(k).floor(),R.copy(ct).multiplyScalar(k).floor(),it=yt;if(zt.bindFramebuffer(V.FRAMEBUFFER,W)&&Zt.drawBuffers&&J&&zt.drawBuffers(S,W),zt.viewport(y),zt.scissor(R),zt.setScissorTest(it),gt){let Ut=ee.get(S.texture);V.framebufferTexture2D(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,V.TEXTURE_CUBE_MAP_POSITIVE_X+O,Ut.__webglTexture,Y)}else if(At){let Ut=ee.get(S.texture),Wt=O||0;V.framebufferTextureLayer(V.FRAMEBUFFER,V.COLOR_ATTACHMENT0,Ut.__webglTexture,Y||0,Wt)}G=-1},this.readRenderTargetPixels=function(S,O,Y,J,W,gt,At){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=ee.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&At!==void 0&&(Nt=Nt[At]),Nt){zt.bindFramebuffer(V.FRAMEBUFFER,Nt);try{let Ut=S.texture,Wt=Ut.format,Xt=Ut.type;if(Wt!==kn&&St.convert(Wt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Yt=Xt===fr&&(Et.has("EXT_color_buffer_half_float")||Zt.isWebGL2&&Et.has("EXT_color_buffer_float"));if(Xt!==bi&&St.convert(Xt)!==V.getParameter(V.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Xt===li&&(Zt.isWebGL2||Et.has("OES_texture_float")||Et.has("WEBGL_color_buffer_float")))&&!Yt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=S.width-J&&Y>=0&&Y<=S.height-W&&V.readPixels(O,Y,J,W,St.convert(Wt),St.convert(Xt),gt)}finally{let Ut=P!==null?ee.get(P).__webglFramebuffer:null;zt.bindFramebuffer(V.FRAMEBUFFER,Ut)}}},this.copyFramebufferToTexture=function(S,O,Y=0){let J=Math.pow(2,-Y),W=Math.floor(O.image.width*J),gt=Math.floor(O.image.height*J);Gt.setTexture2D(O,0),V.copyTexSubImage2D(V.TEXTURE_2D,Y,0,0,S.x,S.y,W,gt),zt.unbindTexture()},this.copyTextureToTexture=function(S,O,Y,J=0){let W=O.image.width,gt=O.image.height,At=St.convert(Y.format),Nt=St.convert(Y.type);Gt.setTexture2D(Y,0),V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,Y.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,Y.unpackAlignment),O.isDataTexture?V.texSubImage2D(V.TEXTURE_2D,J,S.x,S.y,W,gt,At,Nt,O.image.data):O.isCompressedTexture?V.compressedTexSubImage2D(V.TEXTURE_2D,J,S.x,S.y,O.mipmaps[0].width,O.mipmaps[0].height,At,O.mipmaps[0].data):V.texSubImage2D(V.TEXTURE_2D,J,S.x,S.y,At,Nt,O.image),J===0&&Y.generateMipmaps&&V.generateMipmap(V.TEXTURE_2D),zt.unbindTexture()},this.copyTextureToTexture3D=function(S,O,Y,J,W=0){if(M.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let gt=Math.round(S.max.x-S.min.x),At=Math.round(S.max.y-S.min.y),Nt=S.max.z-S.min.z+1,Ut=St.convert(J.format),Wt=St.convert(J.type),Xt;if(J.isData3DTexture)Gt.setTexture3D(J,0),Xt=V.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)Gt.setTexture2DArray(J,0),Xt=V.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}V.pixelStorei(V.UNPACK_FLIP_Y_WEBGL,J.flipY),V.pixelStorei(V.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),V.pixelStorei(V.UNPACK_ALIGNMENT,J.unpackAlignment);let Yt=V.getParameter(V.UNPACK_ROW_LENGTH),Le=V.getParameter(V.UNPACK_IMAGE_HEIGHT),hn=V.getParameter(V.UNPACK_SKIP_PIXELS),Ne=V.getParameter(V.UNPACK_SKIP_ROWS),Dn=V.getParameter(V.UNPACK_SKIP_IMAGES),Ee=Y.isCompressedTexture?Y.mipmaps[W]:Y.image;V.pixelStorei(V.UNPACK_ROW_LENGTH,Ee.width),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Ee.height),V.pixelStorei(V.UNPACK_SKIP_PIXELS,S.min.x),V.pixelStorei(V.UNPACK_SKIP_ROWS,S.min.y),V.pixelStorei(V.UNPACK_SKIP_IMAGES,S.min.z),Y.isDataTexture||Y.isData3DTexture?V.texSubImage3D(Xt,W,O.x,O.y,O.z,gt,At,Nt,Ut,Wt,Ee.data):J.isCompressedArrayTexture?V.compressedTexSubImage3D(Xt,W,O.x,O.y,O.z,gt,At,Nt,Ut,Ee.data):V.texSubImage3D(Xt,W,O.x,O.y,O.z,gt,At,Nt,Ut,Wt,Ee),V.pixelStorei(V.UNPACK_ROW_LENGTH,Yt),V.pixelStorei(V.UNPACK_IMAGE_HEIGHT,Le),V.pixelStorei(V.UNPACK_SKIP_PIXELS,hn),V.pixelStorei(V.UNPACK_SKIP_ROWS,Ne),V.pixelStorei(V.UNPACK_SKIP_IMAGES,Dn),W===0&&J.generateMipmaps&&V.generateMipmap(Xt),zt.unbindTexture()},this.initTexture=function(S){S.isCubeTexture?Gt.setTextureCube(S,0):S.isData3DTexture?Gt.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?Gt.setTexture2DArray(S,0):Gt.setTexture2D(S,0),zt.unbindTexture()},this.resetState=function(){T=0,I=0,P=null,zt.reset(),bt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===ol?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===Ro?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Va=class extends Gs{};Va.prototype.isWebGL1Renderer=!0;var vo=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Jt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Mo=class extends an{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Zn,this.environmentRotation=new Zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},So=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=ba,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Ei()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return mh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Ei()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new B,xr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=Yn(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=Yn(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=Yn(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=Yn(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=Yn(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new tn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ci=class extends Ti{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Jt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Rs,cr=new B,Fs=new B,Ps=new B,Is=new qt,hr=new qt,Eh=new Be,$r=new B,ur=new B,Kr=new B,$c=new qt,ma=new qt,Kc=new qt,es=class extends an{constructor(t=new Ci){if(super(),this.isSprite=!0,this.type="Sprite",Rs===void 0){Rs=new Hn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new So(e,5);Rs.setIndex([0,1,2,0,2,3]),Rs.setAttribute("position",new xr(i,3,0,!1)),Rs.setAttribute("uv",new xr(i,2,3,!1))}this.geometry=Rs,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Fs.setFromMatrixScale(this.matrixWorld),Eh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Ps.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Fs.multiplyScalar(-Ps.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;jr($r.set(-.5,-.5,0),Ps,a,Fs,s,r),jr(ur.set(.5,-.5,0),Ps,a,Fs,s,r),jr(Kr.set(.5,.5,0),Ps,a,Fs,s,r),$c.set(0,0),ma.set(1,0),Kc.set(1,1);let o=t.ray.intersectTriangle($r,ur,Kr,!1,cr);if(o===null&&(jr(ur.set(-.5,.5,0),Ps,a,Fs,s,r),ma.set(0,1),o=t.ray.intersectTriangle($r,Kr,ur,!1,cr),o===null))return;let l=t.ray.origin.distanceTo(cr);l<t.near||l>t.far||e.push({distance:l,point:cr.clone(),uv:$i.getInterpolation(cr,$r,ur,Kr,$c,ma,Kc,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function jr(n,t,e,i,s,r){Is.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(hr.x=r*Is.x-s*Is.y,hr.y=s*Is.x+r*Is.y):hr.copy(Is),n.copy(t),n.x+=hr.x,n.y+=hr.y,n.applyMatrix4(Eh)}var Ri=class extends wn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var _r=class n extends Hn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],d=t,u=(e-t)/s,f=new B,x=new qt;for(let _=0;_<=s;_++){for(let m=0;m<=i;m++){let p=r+m/i*a;f.x=d*Math.cos(p),f.y=d*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),x.x=(f.x/e+1)/2,x.y=(f.y/e+1)/2,h.push(x.x,x.y)}d+=u}for(let _=0;_<s;_++){let m=_*(i+1);for(let p=0;p<i;p++){let w=p+m,M=w,b=w+i+1,T=w+i+2,I=w+1;o.push(M,b,I),o.push(b,T,I)}}this.setIndex(o),this.setAttribute("position",new En(l,3)),this.setAttribute("normal",new En(c,3)),this.setAttribute("uv",new En(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ns=class extends Ti{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Jt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Jt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=dh,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Zn,this.combine=sl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Qr(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function ug(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var Ws=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ga=class extends Ws{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:rc,endingEnd:rc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case oc:r=t,o=2*e-i;break;case ac:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case oc:a=t,l=2*i-e;break;case ac:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,d=this._offsetNext,u=this._weightPrev,f=this._weightNext,x=(i-e)/(s-e),_=x*x,m=_*x,p=-u*m+2*u*_-u*x,w=(1+u)*m+(-1.5-2*u)*_+(-.5+u)*x+1,M=(-1-f)*m+(1.5+f)*_+.5*x,b=f*m-f*_;for(let T=0;T!==o;++T)r[T]=p*a[h+T]+w*a[c+T]+M*a[l+T]+b*a[d+T];return r}},Wa=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),d=1-h;for(let u=0;u!==o;++u)r[u]=a[c+u]*d+a[l+u]*h;return r}},Xa=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Vn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Qr(e,this.TimeBufferType),this.values=Qr(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Qr(t.times,Array),values:Qr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Xa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Wa(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Ga(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case eo:e=this.InterpolantFactoryMethodDiscrete;break;case no:e=this.InterpolantFactoryMethodLinear;break;case Vo:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return eo;case this.InterpolantFactoryMethodLinear:return no;case this.InterpolantFactoryMethodSmooth:return Vo}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&ug(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Vo,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let d=o*i,u=d-i,f=d+i;for(let x=0;x!==i;++x){let _=e[d+x];if(_!==e[u+x]||_!==e[f+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let d=o*i,u=a*i;for(let f=0;f!==i;++f)e[u+f]=e[d+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Vn.prototype.TimeBufferType=Float32Array;Vn.prototype.ValueBufferType=Float32Array;Vn.prototype.DefaultInterpolation=no;var is=class extends Vn{};is.prototype.ValueTypeName="bool";is.prototype.ValueBufferType=Array;is.prototype.DefaultInterpolation=eo;is.prototype.InterpolantFactoryMethodLinear=void 0;is.prototype.InterpolantFactoryMethodSmooth=void 0;var Ya=class extends Vn{};Ya.prototype.ValueTypeName="color";var qa=class extends Vn{};qa.prototype.ValueTypeName="number";var Za=class extends Ws{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)qn.slerpFlat(r,0,a,c-o,a,c,l);return r}},yr=class extends Vn{InterpolantFactoryMethodLinear(t){return new Za(this.times,this.values,this.getValueSize(),t)}};yr.prototype.ValueTypeName="quaternion";yr.prototype.DefaultInterpolation=no;yr.prototype.InterpolantFactoryMethodSmooth=void 0;var ss=class extends Vn{};ss.prototype.ValueTypeName="string";ss.prototype.ValueBufferType=Array;ss.prototype.DefaultInterpolation=eo;ss.prototype.InterpolantFactoryMethodLinear=void 0;ss.prototype.InterpolantFactoryMethodSmooth=void 0;var Ja=class extends Vn{};Ja.prototype.ValueTypeName="vector";var $a=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,d){return c.push(h,d),this},this.removeHandler=function(h){let d=c.indexOf(h);return d!==-1&&c.splice(d,2),this},this.getHandler=function(h){for(let d=0,u=c.length;d<u;d+=2){let f=c[d],x=c[d+1];if(f.global&&(f.lastIndex=0),f.test(h))return x}return null}}},dg=new $a,Ka=class{constructor(t){this.manager=t!==void 0?t:dg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Ka.DEFAULT_MATERIAL_NAME="__DEFAULT";var bo=class extends an{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Jt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Eo=class extends bo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Jt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ga=new Be,jc=new B,Qc=new B,ja=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Be,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new gr,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new $e(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;jc.setFromMatrixPosition(t.matrixWorld),e.position.copy(jc),Qc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Qc),e.updateMatrixWorld(),ga.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ga),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ga)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Qa=class extends ja{constructor(){super(new xo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},wo=class extends bo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(an.DEFAULT_UP),this.updateMatrix(),this.target=new an,this.shadow=new Qa}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Ao=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=th(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=th();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function th(){return(typeof performance=="undefined"?Date:performance).now()}var ll="\\[\\]\\.:\\/",fg=new RegExp("["+ll+"]","g"),cl="[^"+ll+"]",pg="[^"+ll.replace("\\.","")+"]",mg=/((?:WC+[\/:])*)/.source.replace("WC",cl),gg=/(WCOD+)?/.source.replace("WCOD",pg),xg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",cl),_g=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",cl),yg=new RegExp("^"+mg+gg+xg+_g+"$"),vg=["material","materials","bones","map"],tl=class{constructor(t,e,i){let s=i||Pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},Pe=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(fg,"")}static parseTrackName(t){let e=yg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);vg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Pe.Composite=tl;Pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Pe.prototype.GetterByBindingType=[Pe.prototype._getValue_direct,Pe.prototype._getValue_array,Pe.prototype._getValue_arrayElement,Pe.prototype._getValue_toArray];Pe.prototype.SetterByBindingTypeAndVersioning=[[Pe.prototype._setValue_direct,Pe.prototype._setValue_direct_setNeedsUpdate,Pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_array,Pe.prototype._setValue_array_setNeedsUpdate,Pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_arrayElement,Pe.prototype._setValue_arrayElement_setNeedsUpdate,Pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Pe.prototype._setValue_fromArray,Pe.prototype._setValue_fromArray_setNeedsUpdate,Pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qg=new Float32Array(1);var eh=new Be,To=class{constructor(t,e,i=0,s=1/0){this.ray=new uo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new mr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return eh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(eh),this}intersectObject(t,e=!0,i=[]){return el(t,this,i,e),i.sort(nh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)el(t[s],this,i,e);return i.sort(nh),i}};function nh(n,t){return n.distance-t.distance}function el(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)el(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:nl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=nl);function Ah(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Hn,c=0;for(let h=0;h<n.length;++h){let d=n[h],u=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let f in d.attributes){if(!i.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+f+'" attribute exists among all geometries, or in none of them.'),null;r[f]===void 0&&(r[f]=[]),r[f].push(d.attributes[f]),u++}if(u!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let f in d.morphAttributes){if(!s.has(f))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[f]===void 0&&(a[f]=[]),a[f].push(d.morphAttributes[f])}if(t){let f;if(e)f=d.index.count;else if(d.attributes.position!==void 0)f=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,f,h),c+=f}}if(e){let h=0,d=[];for(let u=0;u<n.length;++u){let f=n[u].index;for(let x=0;x<f.count;++x)d.push(f.getX(x)+h);h+=n[u].attributes.position.count}l.setIndex(d)}for(let h in r){let d=wh(r[h]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,d)}for(let h in a){let d=a[h][0].length;if(d===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let u=0;u<d;++u){let f=[];for(let _=0;_<a[h].length;++_)f.push(a[h][_][u]);let x=wh(f);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function wh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new tn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let d=l/e;for(let u=0,f=h.count;u<f;u++)for(let x=0;x<e;x++){let _=h.getComponent(u,x);o.setComponent(u+d,x,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Mg=1/16;function rs(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function Ys(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var di={};function Sg(){return di.solid||(di.solid=new ns({vertexColors:!0})),di.solid}function bg(){return di.glass||(di.glass=new ns({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),di.glass}function Eg(){return di.glow||(di.glow=new ui({vertexColors:!0})),di.glow}var Io=new Jt;function Gn(n,{scale:t=Mg,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=rs(e),a={solid:[],glass:[],glow:[]};for(let l of n){if(!l)continue;let[c,h,d,u,f,x,_,m]=l;if(u<=0||f<=0||x<=0)continue;let p=new ts(u*t,f*t,x*t);p.translate(c*t,(h+f/2)*t,d*t),Io.set(_);let w=1+(r()*2-1)*i,M=p.attributes.position.count,b=new Float32Array(M*3);for(let T=0;T<M;T++)b[T*3]=Math.min(1,Io.r*w),b[T*3+1]=Math.min(1,Io.g*w),b[T*3+2]=Math.min(1,Io.b*w);p.setAttribute("color",new tn(b,3)),a[m&&a[m]?m:"solid"].push(p)}let o=new He;for(let[l,c]of Object.entries(a)){if(!c.length)continue;let h=Ah(c);c.forEach(f=>f.dispose());let d=l==="glass"?bg():l==="glow"?Eg():Sg(),u=new Ke(h,d);u.castShadow=s&&l!=="glass",u.receiveShadow=s,o.add(u)}return o}function Th(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,l,c,h,d,u]=a;t=Math.min(t,o-h/2),e=Math.max(e,o+h/2),s=Math.min(s,c-u/2),r=Math.max(r,c+u/2),i=Math.max(i,l+d)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var $n="#B9784A",Ce="#8A5634",wg="#D9A066",Rt="#FFFFFF",An="#F2EEE8",$t="#2B1E3A";function je(n,t,e,i,s,r,a=1){let o=[];for(let l=0;l<i;l+=a){let c=Math.round(Math.sqrt(Math.max(.25,i*i-(l+.5)*(l+.5))));o.push([n,t,e+l+a/2,c*2,s,a,r]),o.push([n,t,e-l-a/2,c*2,s,a,r])}return o}function os(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let l=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,l*2,1,i,s]),a.push([n,t-o-1,r+i/2,l*2,1,i,s])}return a}var ul={bed:()=>[[0,0,0,22,4,34,$n],[-10,0,-16,2,2,2,Ce],[10,0,-16,2,2,2,Ce],[-10,0,16,2,2,2,Ce],[10,0,16,2,2,2,Ce],[0,4,0,20,4,32,Rt],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,$n],[0,16,-17.5,18,2,2.4,wg],[0,0,17.5,22,10,2,$n]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,$t],[-2,11,3.6,1,1.2,.4,$t],[2,11,3.6,1,1.2,.4,$t],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,$n],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Rt]],clock:()=>[...os(0,0,6,1.5,Ce),...os(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,$t],[1.2,-.5,2.5,3.4,1,.4,$t],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,$t],[4.5,-.5,2.2,1,1,.4,$t],[-4.5,-.5,2.2,1,1,.4,$t]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,An],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,An],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,An],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Ce],[0,0,0,12,2,6,Ce],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,$t],[0,16,1,2.4,13,1.6,Ce],[0,29,1,3.4,4,1.8,$t],[0,3,2.6,4,1,.5,Ce],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,$t],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Rt],[3.5,0,-6,2.5,9,2.5,Rt],[-3.5,0,6,2.5,9,2.5,Rt],[3.5,0,6,2.5,9,2.5,Rt],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Rt],[0,13,8.5,6,9,5,Rt],[0,18,11.5,6,6,9,Rt],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,$t],[3.1,21,13,.4,1.5,1.5,$t],[-2,24,10,1.5,2.5,1.5,Rt],[2,24,10,1.5,2.5,1.5,Rt],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Ce],[4.5,0,-4.5,1.5,8,1.5,Ce],[-4.5,0,4.5,1.5,8,1.5,Ce],[4.5,0,4.5,1.5,8,1.5,Ce],[0,8,0,11,1.5,11,$n],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Ce],[4.5,9.5,-4.8,1.5,10,1.5,Ce],[0,15,-4.8,9,4,1.2,$n]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Rt],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Rt],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Rt],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...je(0,0,0,6,1.2,"#E0A458"),...je(0,1.2,0,5,.5,"#E8473C"),...je(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Rt],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Rt],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Rt],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Rt]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,$t],[0,6.6,0,.8,.6,.8,$t],[2.5,5.6,-1,.8,1,.8,$t],[1,5,2.8,.8,.8,.8,$t],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Rt],...os(0,13.5,4.5,1.4,"#FF5C9A",-.7),...os(0,13.5,3.2,1.6,"#FFD43B",-.8),...os(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,$t],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Ce],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,$n],[-6.5,1.5,4.6,11,4,.4,Ce],[6.5,1.5,4.6,11,4,.4,Ce],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Rt,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Rt],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,$t]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Ce],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Rt],[-14,-7,1.5,4,3,2,Rt],[12,-8,1.5,6,3,2,Rt],[14,-7,1.5,4,3,2,Rt]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>hl({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>hl({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Rt],[0,4,-7.5,32,7,2,Rt],[0,4,7.5,32,7,2,Rt],[-15,4,0,2,7,13,Rt],[15,4,0,2,7,13,Rt],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Rt],[0,6,1.5,10,2,11,An],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Rt],[0,18,-5,12,1.4,5,An],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...os(0,0,8,1,"#C9A227"),...os(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Rt,"glow"],[-1,4,1.5,1,1,.2,Rt,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,$t],[2.6,7,3.5,.4,1.2,1.2,$t],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Rt],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Rt],[5,0,1,2,1,6,Rt],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Rt],[0,8,0,1.6,1.4,1.6,Rt],[0,9.4,0,1,1.6,1,Rt],[1,10.4,0,2.4,.8,1,Rt]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Rt],[3,7,5.6,1.5,1.5,.3,Rt],[0,11,0,2,.3,2,Rt],[5.6,7.5,1,.3,1.5,2,Rt],[-5.6,7.5,-2,.3,1.5,2,Rt]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...je(0,e,0,i,1,Rt,.5))}return n.push([0,3,3.95,2.4,2,.4,$t],[3.95,3,0,.4,2,2.4,$t],[0,3,-3.95,2.4,2,.4,$t],[-3.95,3,0,.4,2,2.4,$t],[0,7.8,0,2.4,.4,2.4,$t],[2.6,5.6,2.6,1.4,1.2,1.4,$t],[-2.6,5.6,-2.6,1.4,1.2,1.4,$t],[2.6,1.2,-2.6,1.4,1.2,1.4,$t],[-2.6,1.2,2.6,1.4,1.2,1.4,$t]),n},butterfly:()=>[[0,-1,0,1,1,6,$t],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,$t],[.7,0,-3.5,.3,.3,2,$t]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,$t],[0,-2.1,1.8,4.2,4.2,1,$t],[0,-1.5,-3.8,3,3,2,$t],[-.8,-.5,-4.85,.5,.8,.3,Rt],[.8,-.5,-4.85,.5,.8,.3,Rt],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,$t]],bunny:()=>hl({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Rt],[20,0,6,2,20,2,Rt],[0,18,6,42,2,2,Rt],[-20,0,-7,1.4,19,1.4,An],[20,0,-7,1.4,19,1.4,An],[0,18,-7,40,1.4,1.4,An],[-20,18,0,1.4,1.4,14,An],[20,18,0,1.4,1.4,14,An],[0,0,-7,40,.8,1.4,An],[-20,0,0,1.4,.8,14,An],[20,0,0,1.4,.8,14,An],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Rt],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,l=3.6-r*.6;for(let c of[-l,0,l])s.push([c,a,6.5-l,.3,o,.3,t],[c,a,6.5+l,.3,o,.3,t],[-l,a,6.5+c,.3,o,.3,t],[l,a,6.5+c,.3,o,.3,t]);s.push([0,a,6.5-l,2*l,.3,.3,t],[0,a,6.5+l,2*l,.3,.3,t],[-l,a,6.5,.3,.3,2*l,t],[l,a,6.5,.3,.3,2*l,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,$t],[8,0,3,.5,6.1,6.2,$t],[8,0,3,6.2,6.1,.5,$t]),s},fountain:()=>[...je(0,0,0,16,2,"#A9B1BC"),...je(0,2,0,16,3,"#C0C7D1"),...je(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...je(0,13,0,7,2,"#C0C7D1"),...je(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Ce],[15,0,13,16,2,12,Ce],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Ce],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Ce]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...je(0,0,0,8,3,"#FF8A3D"),...je(0,3,0,7,3,"#FF8A3D"),...je(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...je(0,0,0,20,.6,"#5CC0F7"),...je(0,.6,0,15,.3,"#BDE7FF"),...je(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...je(-7,0,-6,9,.6,"#FF4F7B"),...je(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...je(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,$n],[0,4,7.8,13,3.5,.6,Ce],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,$n],[0,15.4,0,50,.3,28,Rt],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Ce])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Ce],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,$n])],sink:()=>[[0,0,0,52,15,17,Rt],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]]};function hl({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":$t],[-2,8.6,6.55,1,1.4,.4,$t],[2,8.6,6.55,1,1.4,.4,$t]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var vn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},Ch={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var le={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},pe="#2B1E3A",be="#FFFFFF",_e="#FFD43B",vr="#E8B800",Ag="rgba(255,120,160,0.55)",Tg={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function Lo(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,l)=>{Tg[o].forEach((c,h)=>{c.split("").forEach((d,u)=>{d==="1"&&r.push([-a/2+(l*4+u+.5)*s,i+(4-h)*s,e,s,s,.3,t])})})}),r}var Kn=(n,t,e,i=_e,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Cg(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function Rg(n,t,e){let i=(r,a,o=1,l=1)=>n.fillRect(r,a,o,l);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||pe;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=be,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=Ag,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=pe,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var te=n=>n,dl={boni:te({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:te({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,_e]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:te({skin:le.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,be],[-1,5,2.6,1,1,.3,be],[1,5,2.6,1,1,.3,be]),n.head.push(...Kn(3.5,8.5,5.5))}}),noam:te({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...Kn(0,3,2.6))}}),pitzi:te({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:te({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:te({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,_e])}}),lola:te({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:te({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:te({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:te({skin:le.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...Kn(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:te({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,_e])}}),astro:te({skin:le.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>Ph(n,"#FF5A5F")}),astro_g:te({skin:le.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>Ph(n,"#8E6CFF")}),goli:te({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:be,shoes:pe,extra:n=>{n.body.push(...Lo("10",be,2.65)),n.root.push(...Rh(6,0,4))}}),goli_g:te({skin:le.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:be,shoes:pe,extra:n=>{n.body.push(...Lo("10",be,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...Rh(6,0,4))}}),sali:te({skin:le.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...Lo("7",be,2.65)),n.armR.push(...Fh(0,-13.5,0))}}),sali_g:te({skin:le.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...Lo("7",be,2.65)),n.armR.push(...Fh(0,-13.5,0))}}),ginga:te({skin:le.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:le.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,_e],[2,-2,2.8,1,2.5,.6,_e])}}),ginga_g:te({skin:le.tan,hair:"#2B1E14",style:"ponytail",shirt:_e,pants:"#F4F4F8",shoes:le.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:te({skin:le.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:pe,fringe:!1,extra:n=>Ih(n,"#FF5A5F")}),turbo_g:te({skin:le.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:pe,extra:n=>Ih(n,"#FF5C9A")}),ninja:te({skin:le.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:le.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>Lh(n,_e)}),ninja_g:te({skin:le.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:le.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>Lh(n,be)}),wizard_b:te({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:pe,extra:n=>Dh(n,"#2F7BD6")}),wizard_g:te({skin:le.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:pe,extra:n=>Dh(n,"#8E6CFF")}),dancer_b:te({skin:le.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:be,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,_e])}}),dancer_g:te({skin:le.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:te({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>zh(n)}),builder_g:te({skin:le.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>zh(n)}),teacher_b:te({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:pe,glasses:pe,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),teacher_g:te({skin:le.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:pe,glasses:pe,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,be]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),police_b:te({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:pe,fringe:!1,extra:n=>Uh(n)}),police_g:te({skin:le.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:pe,fringe:!1,extra:n=>Uh(n)}),fire_b:te({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:pe,fringe:!1,extra:n=>Nh(n)}),fire_g:te({skin:le.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:pe,fringe:!1,extra:n=>Nh(n)}),manager_b:te({skin:le.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:pe,extra:n=>Bh(n)}),manager_g:te({skin:le.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:pe,extra:n=>Bh(n)}),pilot_b:te({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:pe,fringe:!1,extra:n=>Oh(n)}),pilot_g:te({skin:le.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:pe,fringe:!1,extra:n=>Oh(n)}),soldier_b:te({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>kh(n)}),soldier_g:te({skin:le.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>kh(n)})};function Rh(n,t,e){return[[n,t,e,4.4,4.4,4.4,be],[n,t+1.4,e+2.25,1.6,1.6,.2,pe],[n+2.25,t+1.4,e,.2,1.6,1.6,pe],[n,t+4.45,e,1.6,.2,1.6,pe]]}function Fh(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,pe],[n,t,e,.4,5.1,5.1,pe]]}function Ph(n,t){n.head.push([0,10,0,12.4,1.6,12.4,be],[0,-.6,-6,12.4,10.6,1,be],[6,-.6,0,1,10.6,12.4,be],[-6,-.6,0,1,10.6,12.4,be],[0,-.6,6,12.4,1,1,be],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...Kn(0,3.8,2.8,_e,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function Ih(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,_e],[5.9,3,1,.4,3,1,_e]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function Lh(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function Dh(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...Kn(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...Kn(-2,4,2.6,_e,.6),...Kn(2,1,2.6,_e,.6),...Kn(-1,-3,3.1,_e,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...Kn(0,-9,1.5,_e,.7))}function zh(n){n.head.push([0,8.5,0,11.2,3.2,11.2,_e],[0,8.5,.6,12.4,.8,12.4,_e],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,be],[0,5,2.6,9.2,1,.3,be]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function Uh(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,pe],[0,9.5,5.6,1.6,1.6,.4,_e]),n.body.push([0,0,0,9.4,1.2,5.4,pe],[-2.4,5,2.6,1.4,1.4,.3,_e],...Kn(2,4.5,2.6,_e,.5))}function Nh(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,_e]),n.body.push([0,1.5,0,9.4,1,5.4,_e],[0,4.5,0,9.4,1,5.4,_e]),n.armL.push([0,-4,0,3.4,1,3.6,_e]),n.armR.push([0,-4,0,3.4,1,3.6,_e]),n.legL.push([0,-3.5,0,4,.8,4.6,_e]),n.legR.push([0,-3.5,0,4,.8,4.6,_e])}function Bh(n){n.body.push([0,4,2.55,3,4,.3,be],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function Oh(n){n.head.push([0,8.5,0,11,3,11,be],[0,8.5,6,9,.8,2.6,pe],[0,8.4,0,11.1,.8,11.1,pe],[0,9.5,5.6,2.4,1.4,.4,vr]),n.body.push([0,3,2.6,1,4,.3,vr],[-2.4,5.5,2.6,2,.8,.3,vr]),n.armL.push([0,-6,0,3.4,.8,3.6,vr]),n.armR.push([0,-6,0,3.4,.8,3.6,vr])}function kh(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,_e]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function Fg(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,be])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,pe]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,pe],[.8,4.2,4.95,.6,.8,.2,pe],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Pg=Object.keys(dl);function fl(n,{shadows:t=!0}={}){let e=dl[n]||dl.boni,i=Te({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Cg(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[P,G]of[[s.armL,1],[s.armR,-1]])P.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let P of[s.legL,s.legR])P.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&Fg(i,s),i.extra&&i.extra(s);let a=Ys(n),o=(P,G)=>Gn(P,{seed:a+G,jitter:.035,shadows:t}),l=new He,c=1/16,h=(P,G,tt,y,R)=>{let it=new He;return it.position.set(G*c,tt*c,y*c),it.add(o(P,R)),l.add(it),it},d=h(s.legL,2.1,7,0,1),u=h(s.legR,-2.1,7,0,2),f=h(s.body,0,7,0,3),x=h(s.head,0,15,0,4),_=h(s.armL,6,14.5,0,5),m=h(s.armR,-6,14.5,0,6);s.root.length&&l.add(o(s.root,7));let p=document.createElement("canvas");p.width=20,p.height=20;let w=p.getContext("2d"),M=new Ri(p);M.magFilter=Xe,M.minFilter=Xe,M.colorSpace=on;let b=new Ke(new Vs(10*c,10*c),new ns({map:M}));b.position.set(0,5*c,5.02*c),x.add(b);let T="",I=P=>{P!==T&&(T=P,Rg(w,i,P),M.needsUpdate=!0)};return I("happy"),{id:n,root:l,head:x,body:f,armL:_,armR:m,legL:d,legR:u,setMood:I,height:25*c}}function pl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,l=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=l,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var Hh={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var Vh=Hh.layouts,gl=n=>Vh.find(t=>t.id===n)||Vh[0];function Lg(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),gl(n)}var Gh=Lg();function Dg(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:Gh.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||Gh.id,n.street=!0,n)}var qs=Dg(),Do=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),zg=7;function Ug(n){let t=Do(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!qs.street)return n;let s=(h,d)=>({x:i-d,z:h}),r=n.rooms.map(h=>{let d=s(h.x0,h.z0),u=s(h.x1,h.z1);return ze(Te({},h),{x0:Math.min(d.x,u.x),x1:Math.max(d.x,u.x),z0:Math.min(d.z,u.z),z1:Math.max(d.z,u.z)})}),a=n.doors.map(h=>h.axis==="x"?ze(Te({},h),{axis:"z",c:h.c,p:i-h.p}):ze(Te({},h),{axis:"x",c:i-h.c,p:h.p})),o={N:"E",S:"W",W:"N",E:"S"},l={};Object.entries(n.windows||{}).forEach(([h,d])=>{let u=h[0],f=h.slice(1),x=o[f],_=m=>f==="W"||f==="E"?i-m:m;l[u+x]=Array.isArray(d)?d.map(_):_(d)});let c={to:s,back:(h,d)=>({x:d,z:i-h}),rot:3};return ze(Te({},n),{rooms:r,doors:a,windows:l,turn:c})}var xl=Do(gl(qs.houses[0].layout).rooms).z1,Wh=xl,Ot=[],mn=[],Xh={},Oe=[];{let n=0;qs.houses.forEach((t,e)=>{let i=Ug(gl(e===0?qs.houses[0].layout:t.layout)),s=Do(i.rooms),r=e===0?0:n+zg-s.x0,a=xl-s.z1,o=e*5;i.rooms.forEach((c,h)=>Ot.push({x0:c.x0+r,x1:c.x1+r,z0:c.z0+a,z1:c.z1+a,garden:!!c.garden,kind:h,house:e})),i.doors.forEach(c=>mn.push({a:c.a+o,b:c.b+o,axis:c.axis,c:c.c+(c.axis==="x"?r:a),p:c.p+(c.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([c,h])=>{let d=Number(c[0]),u=c.slice(1),f=u==="N"||u==="S"?r:a;Xh[`${d+o}${u}`]=Array.isArray(h)?h.map(x=>x+f):h+f});let l={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Oe.push(ze(Te(ze(Te({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),l),{garden:o+i.rooms.findIndex(c=>c.garden)})),n=Math.max(n,l.x1)})}var Cn=qs.street?Ot.length:-1,se={roads:[],lines:[],blocks:{},buildings:[],park:-1},Sr=[];if(qs.street){let n=xl,t=9,e=Math.max(...Oe.map(k=>k.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,l=n+101,c=(k,H,K,rt,ct)=>(Ot.push({x0:H,x1:rt,z0:K,z1:ct,garden:!0,street:!0,kind:-1,house:-1,name:k}),se.roads.push(Ot.length-1),Ot.length-1),h=c("top",i,n,s,n+t);for(let k of Oe){let H=Ot[k.garden];mn.push({a:k.garden,b:h,axis:"z",c:n,p:Math.round((H.x0+H.x1)/2),gate:!0})}let d=c("left",i,n+t,i+t,a),u=c("left",i,a+t,i+t,o),f=c("right",s-t,n+t,s,a),x=c("right",s-t,a+t,s,o),_=c("mid",r,n+t,r+t,a),m=c("mid",r,a+t,r+t,o),p=c("cross",i-12,a,s+12,a+t),w=c("bottom",i,o,s,o+t),M=c("mid",r,o+t,r+t,l),b=(k,H,K,rt,ct,yt=t)=>mn.push({a:k,b:H,axis:K,c:rt,p:ct,w:yt});for(let[k,H,K]of[[h,d,i],[h,_,r],[h,f,s-t]])b(k,H,"z",n+t,K+t/2);for(let[k,H,K]of[[d,p,i],[_,p,r],[f,p,s-t]])b(k,H,"z",a,K+t/2);for(let[k,H,K]of[[p,u,i],[p,m,r],[p,x,s-t]])b(k,H,"z",a+t,K+t/2);for(let[k,H,K]of[[u,w,i],[m,w,r],[x,w,s-t]])b(k,H,"z",o,K+t/2);b(w,M,"z",o+t,r+t/2);let T={x0:i+t,x1:r,z0:n+t,z1:a};Ot.push(ze(Te({},T),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let I=Ot.length-1;se.park=I;let P=Math.round((T.x0+T.x1)/2),G=Math.round((T.z0+T.z1)/2);b(I,h,"z",T.z0,P,2.6),b(I,p,"z",T.z1,P,2.6),b(I,d,"x",T.x0,G,2.6),b(I,_,"x",T.x1,G,2.6);let tt={x0:T.x0+4,x1:T.x0+12,z0:T.z0+9,z1:T.z0+17},y={x0:T.x1-11,x1:T.x1-4,z0:T.z0+10,z1:T.z0+16};Sr.push(tt,y),se.pond=tt,se.play=y,se.trees=[[T.x0+2.5,T.z0+2.5],[T.x1-2.5,T.z0+2.5],[T.x0+2.5,T.z1-2.5],[T.x1-2.5,T.z1-2.5],[T.x0+16,T.z0+4],[T.x0+18,T.z1-4]];for(let[k,H]of se.trees)Sr.push({x0:k-.3,x1:k+.3,z0:H-.3,z1:H+.3});se.benches=[[P-3,T.z0+5.5],[P+3,T.z1-5.5]];for(let[k,H]of se.benches)Sr.push({x0:k-1,x1:k+1,z0:H-.35,z1:H+.35});se.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:l},{axis:"x",c:a+t/2,a:i-12,b:s+12}],se.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},se.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:l,F:n,RW:t};let R=(k,H,K,rt,ct,yt,kt,$)=>se.buildings.push({x:k,z:H,w:K,d:rt,floors:ct,color:yt,sign:kt,kind:$}),it={x0:r+t,x1:s-t,z0:n+t,z1:a},nt={x0:i+t,x1:r,z0:a+t,z1:o},z={x0:r+t,x1:s-t,z0:a+t,z1:o},q=(k,H)=>{let K=(k.x1-k.x0-2-(H-1)*1.5)/H;return[...Array(H)].map((rt,ct)=>({x:k.x0+1+K/2+ct*(K+1.5),w:K}))};q(it,3).forEach((k,H)=>R(k.x,it.z0+6,k.w,9,1,["#FFB86B","#FF8FB1","#FFE28A"][H],["\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD","\u{1F9F8} \u05D7\u05E0\u05D5\u05EA \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD","\u{1F4FA} \u05DE\u05D5\u05E6\u05E8\u05D9 \u05D7\u05E9\u05DE\u05DC"][H],"shop")),q(it,2).forEach((k,H)=>R(k.x,it.z1-6,k.w,8,1,["#E2D3FF","#FFD1B0"][H],["\u2615 \u05D1\u05D9\u05EA \u05E7\u05E4\u05D4","\u{1F366} \u05D2\u05DC\u05D9\u05D3\u05E8\u05D9\u05D4"][H],"shop")),q(nt,2).forEach((k,H)=>R(k.x,nt.z0+6.5,k.w,9,2,["#8EC5FF","#9BE29B"][H],["\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA","\u2797 \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D7\u05E9\u05D1\u05D5\u05DF"][H],"school")),q(nt,2).forEach((k,H)=>R(k.x,nt.z1-6,k.w,8,2,["#FFF3A0","#C8B6FF"][H],["\u{1F4D6} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05E2\u05D1\u05E8\u05D9\u05EA","\u{1F52C} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05DE\u05D3\u05E2\u05D9\u05DD"][H],"school"));let Z=q(z,3);R(Z[0].x,z.z0+6,Z[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),R(Z[1].x,z.z0+6,Z[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),R(Z[2].x,(z.z0+z.z1)/2,Z[2].w,z.z1-z.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),R((Z[0].x+Z[1].x)/2,z.z1-5.5,Z[1].x-Z[0].x+Z[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),R(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),R(r+t+9,o+t+7,14,8,1,"#BFE3C0","\u{1F3EA} \u05E1\u05D5\u05E4\u05E8","shop"),R(r+t+26,o+t+7,10,8,1,"#FFE0E0","\u{1F4EE} \u05D3\u05D5\u05D0\u05E8","shop"),R(i-8,n+18,7,8,1,"#F7E3C8","","home"),R(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),R(s+8,n+18,8,8,1,"#DDE7F7","","home"),R(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}var Ii=n=>n>=0&&Ot[n]?Ot[n].house:-1,It=Do(Ot),Tn={x0:Oe[0].x0,x1:Oe[0].x1,z0:Oe[0].z0,z1:Oe[0].z1},_l={x:(Tn.x0+Tn.x1)/2,z:(Tn.z0+Tn.z1)/2},Pi=3,ln=.16,Ln=1.7,Mr=2.3,Zs=.16;function Yh(n,t=0){let e=s=>Ot[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function Ng(n){let t=mn.find(e=>e.gate&&e.a===Oe[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function ge(n,t){for(let e=0;e<Ot.length;e++){let i=Ot[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Li(n){let t=Ot[n];return new B((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var Js=[];function qh(n,t){let e=0;for(let i of Js)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function Bg(){let n=[];return Ot.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,l=mn.filter(h=>(h.a===e||h.b===e)&&h.axis===s&&h.c===r&&h.p>a&&h.p<o).map(h=>h.p).sort((h,d)=>h-d),c=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:l,inward:c,lowered:!1,k:1})}}),n}function Zh(n,t,e){let i=Ot[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let c of["S","W","E"])s[c]<s[r]&&(r=c);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),l=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+ln,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-ln,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+ln,z:l,rotY:Math.PI/2}:{side:r,x:i.x1-ln,z:l,rotY:-Math.PI/2}}function Jh(n){let t={walls:Bg(),wallGroups:[]},e=rs(7),i=_l,s=[],r=It;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=d=>d[Math.floor(e()*d.length)];Ot.forEach(d=>{if(!d.street)for(let u=d.x0;u<d.x1;u++)for(let f=d.z0;f<d.z1;f++){let x;d.kind===0?x=a(["#E8B98A","#E2B080","#EDC296"]):d.kind===1?x=(u+f)%2?"#B8C7E0":"#FFFFFF":d.kind===2?x=a(["#D29E6C","#C99463","#D8A673"]):d.kind===3?x=(u+f)%2?"#CDEBFF":"#FFFFFF":x=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(u+.5)*16,-3,(f+.5)*16,16,3,16,x])}});let o=[],l=(d,u)=>o.push([d*16,0,u*16,2,11,2,"#FFFFFF"],[d*16,11,u*16,1.4,1.4,1.4,"#F2EEE8"]);for(let d of Oe){let u=d.garden,f=Ot[u],x=mn.find(b=>(b.a===u||b.b===u)&&!b.gate),_=mn.find(b=>b.gate&&b.a===u),m=[];if(x){let b=x.axis==="x"?{x:x.c,z:x.p}:{x:x.p,z:x.c},T=x.axis==="x"?{x:x.c===f.x0?1:-1,z:0}:{x:0,z:x.c===f.z0?1:-1},I=_?{x:_.p,z:_.c}:{x:b.x+T.x*(f.x1-f.x0),z:b.z+T.z*(f.z1-f.z0)},P=x.axis==="x"?{x:I.x,z:b.z}:{x:b.x,z:I.z};for(let[G,tt]of[[b,P],[P,I]]){let y=Math.ceil(Math.hypot(tt.x-G.x,tt.z-G.z)/.9);for(let R=0;R<=y;R++)m.push({x:G.x+(tt.x-G.x)*R/Math.max(y,1),z:G.z+(tt.z-G.z)*R/Math.max(y,1)})}m.forEach((G,tt)=>{ge(G.x,G.z)!==u&&!(_&&Math.abs(G.z-_.c)<.6)||s.push([G.x*16,-2.8,G.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let p=(b,T)=>m.some(I=>Math.abs(I.x-b)<.8&&Math.abs(I.z-T)<.8),w=(f.x1-f.x0)*(f.z1-f.z0);for(let b=0;b<Math.round(w/5);b++){let T=f.x0+.3+e()*(f.x1-f.x0-.6),I=f.z0+.3+e()*(f.z1-f.z0-.6);p(T,I)||s.push([T*16,0,I*16,1.2,2+e()*2,1.2,"#5CB83A"])}let M=(b,T)=>{let I=ge(b,T);return I>=0&&!Ot[I].garden};for(let b of["N","S","W","E"]){let T=b==="N"||b==="S",I=T?f.x0:f.z0,P=T?f.x1:f.z1,G=b==="N"?f.z0:b==="S"?f.z1:b==="W"?f.x0:f.x1,tt=b==="N"?f.z0+.1:b==="S"?f.z1-.1:b==="W"?f.x0+.1:f.x1-.1,y=b==="N"||b==="W"?-.4:.4,R=q=>T?[q,tt]:[tt,q],it=q=>T?M(q,tt+y):M(tt+y,q),nt=mn.filter(q=>(q.a===u||q.b===u)&&q.axis===(T?"z":"x")&&q.c===G).map(q=>q.p),z=q=>nt.some(Z=>Math.abs(q-Z)<.9);for(let q=I+.5;q<P;q+=1){if(it(q)||z(q))continue;l(...R(q));let Z=q+1;if(Z<P&&!it(Z)&&!z(Z)){let[k,H]=R(q+.5);o.push(T?[k*16,6,H*16,16,1.5,1,"#FFFFFF"]:[k*16,6,H*16,1,1.5,16,"#FFFFFF"])}}}}let c=(d,u)=>Ot.some(f=>d>f.x0-.6&&d<f.x1+.6&&u>f.z0-.6&&u<f.z1+.6);for(let d=0;d<40*Oe.length;d++){let u=It.x0-6+e()*(It.x1-It.x0+12),f=It.z0-6+e()*(Wh-It.z0+6);c(u,f)||(e()<.5?s.push([u*16,-4,f*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([u*16,-4,f*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}Cn>=0&&kg(s,o,e,a);let h=Gn(s,{seed:3,jitter:.03});return h.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),n.add(h),n.add(Gn(o,{seed:11,jitter:.03})),Cn>=0&&n.add(Wg()),t.roofs=[],Cn>=0&&Oe.forEach((d,u)=>{let f=[],x=d.roof||(u===0?"#F27BA8":"#4A90D9"),_="#"+new Jt(x).multiplyScalar(.85).getHexString();Ot.forEach(p=>{if(p.house!==u||p.garden)return;let w=p.x1-p.x0,M=p.z1-p.z0,b=(p.x0+p.x1)/2,T=(p.z0+p.z1)/2;for(let I=0;I<5;I++){let P=I*Math.min(w,M)*.11;if(w-P*2<=.4||M-P*2<=.4)break;f.push(Ct(b,I*.4,T,w+.4-P*2,.4,M+.4-P*2,I%2?x:_))}});let m=Gn(f,{seed:40+u,jitter:.03});m.position.y=Pi,n.add(m),t.roofs.push({house:u,group:m,k:1})}),t.wallParent=new He,n.add(t.wallParent),t.setWallColors=d=>Og(t,d),t}function Og(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||"#FFF1DC",s=[],r=[],a=e.from;for(let u of e.doors)r.push([a,u-Ln/2,0,Pi],[u-Ln/2,u+Ln/2,Mr,Pi]),a=u+Ln/2;r.push([a,e.to,0,Pi]);let o=e.c+e.inward*ln/2,l=(u,f,x,_,m,p=ln,w=0,M)=>{let b=f-u;if(b<=0)return;let T=(u+f)/2,I=o+e.inward*w;e.axis==="z"?s.push([T*16,x*16,I*16,b*16,(_-x)*16,p*16,m,M]):s.push([I*16,x*16,T*16,p*16,(_-x)*16,b*16,m,M])};for(let[u,f,x,_]of r)l(u,f,x,_,i),l(u,f,x,Math.min(_,.18),"#FFFFFF",ln+.04,.02),Ot[e.room].kind===3&&l(u,f,x,Math.min(_,1.3),"#9FD8F5",ln+.04,.02),_>=Pi&&l(u,f,Pi-.12,Pi,"#FFFFFF",ln+.02,0);for(let u of e.doors)l(u-Ln/2-.12,u-Ln/2,0,Mr,"#FFFFFF",ln+.06,.02),l(u+Ln/2,u+Ln/2+.12,0,Mr,"#FFFFFF",ln+.06,.02),l(u-Ln/2-.12,u+Ln/2+.12,Mr,Mr+.12,"#FFFFFF",ln+.06,.02);let c=Xh[`${e.room}${e.side}`],h=c==null?[]:Array.isArray(c)?c:[c];for(let u of h)l(u-1.05,u+1.05,1.05,2.55,"#FFFFFF",ln+.06,0),l(u-.9,u+.9,1.2,2.4,"#BDE7FF",ln+.08,0,"glow"),l(u-.04,u+.04,1.2,2.4,"#FFFFFF",ln+.1,0),l(u-.9,u+.9,1.76,1.84,"#FFFFFF",ln+.1,0);let d=Gn(s,{seed:e.room*10+e.c,jitter:.015});d.scale.y=e.k,e.group=d,n.wallGroups.push(d),n.wallParent.add(d)}}function $h(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let l=o.house===r?0:1;o.k+=(l-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Pi+(1-o.k)*4}let a=o=>(n.roofs||[]).some(l=>l.house===Ot[o].house&&l.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let l=o.axis==="z"?t.z:t.x,c=o.axis==="z"?e.z:e.x,h=!s&&(l-o.c)*(c-o.c)<0;o.lowered=h;let d=h?.12:1;o.k+=(d-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function Kh(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var Ct=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function kg(n,t,e,i){let{x0:s,x1:r,F:a}=se.box;for(let d of se.roads){let u=Ot[d];n.push(Ct((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(d,u,f)=>se.lines.some(x=>x!==f&&(x.axis==="x"?Math.abs(u-x.c)<2.6&&d>x.a-.1&&d<x.b+.1:Math.abs(d-x.c)<2.6&&u>x.a-.1&&u<x.b+.1));for(let d of se.lines){let u=d.b-d.a,f=(d.a+d.b)/2;d.axis==="x"?n.push(Ct(f,-.1,d.c,u,.1,5,"#5B5F6B")):n.push(Ct(d.c,-.1,f,5,.1,u,"#5B5F6B"))}for(let d of se.lines)for(let u=d.a+1.5;u<d.b-1;u+=3){let[f,x]=d.axis==="x"?[u,d.c]:[d.c,u];o(f,x,d)||n.push(d.axis==="x"?Ct(f,0,x,1.4,.02,.18,"#FFFFFF"):Ct(f,0,x,.18,.02,1.4,"#FFFFFF"))}let l=se.lines[4],c=se.lines[5];for(let d=-2;d<=2;d++){for(let u of[-4.2,4.2])n.push(Ct(l.c+d*.9,0,c.c+u,.5,.02,1.6,"#FFFFFF"));for(let u of[-4.2,4.2])n.push(Ct(l.c+u,0,c.c+d*.9,1.6,.02,.5,"#FFFFFF"))}for(let d=Math.floor(s)+.5;d<r;d+=1)ge(d,a-.5)>=0||t.push(Ct(d,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let d of se.lines)for(let u=d.a+4;u<d.b-2;u+=11)for(let f of[-1,1]){let[x,_]=d.axis==="x"?[u,d.c+f*3.6]:[d.c+f*3.6,u];if(o(x,_,null)||ge(x,_)<0||!Ot[ge(x,_)].street)continue;let[m,p]=d.axis==="x"?[0,-f*.35]:[-f*.35,0];t.push(Ct(x,0,_,.16,3.2,.16,"#59606E"),Ct(x+m,3.2,_+p,d.axis==="x"?.3:.7,.12,d.axis==="x"?.7:.3,"#59606E"),Ct(x+m*1.6,3.08,_+p*1.6,.36,.14,.36,"#FFF3B0","glow"))}Vg(n,t,e,i);for(let d of se.buildings)Gg(d,t,e);let h=It;for(let d=0;d<160;d++){let u=h.x0-14+e()*(h.x1-h.x0+28),f=h.z0-14+e()*(h.z1-h.z0+28);if(ge(u,f)>=0||Hg(u,f,1.5)||se.buildings.some(_=>Math.abs(u-_.x)<_.w/2+1.5&&Math.abs(f-_.z)<_.d/2+1.5)||f>h.z0-2&&f<a&&u>h.x0&&u<h.x1)continue;let x=1.2+e()*1.2;n.push(Ct(u,0,f,.3,x,.3,"#8B5A2B"),Ct(u,x,f,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var Hg=(n,t,e)=>Ot.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function Vg(n,t,e,i){let s=Ot[se.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(Ct(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let x=0;x<120;x++)n.push(Ct(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=mn.filter(x=>x.a===se.park);n.push(Ct(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),Ct(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let x of["N","S","W","E"]){let _=x==="N"||x==="S",m=_?s.x0:s.z0,p=_?s.x1:s.z1,w=x==="N"?s.z0:x==="S"?s.z1:x==="W"?s.x0:s.x1,M=w+(x==="N"||x==="W"?.15:-.15),b=o.filter(T=>T.axis===(_?"z":"x")&&T.c===w).map(T=>T.p);for(let T=m+.5;T<p;T+=1){if(b.some(G=>Math.abs(T-G)<1.4))continue;let[I,P]=_?[T,M]:[M,T];t.push(Ct(I,0,P,_?1.02:.3,.55,_?.3:1.02,"#3E9B45"))}}let l=se.pond;n.push(Ct((l.x0+l.x1)/2,-.1,(l.z0+l.z1)/2,l.x1-l.x0,.14,l.z1-l.z0,"#C9B79C")),n.push(Ct((l.x0+l.x1)/2,-.06,(l.z0+l.z1)/2,l.x1-l.x0-.6,.14,l.z1-l.z0-.6,"#6EC6FF","glow")),n.push(Ct(l.x0+2.5,.05,l.z0+3,.6,.3,.4,"#FFD43B"),Ct(l.x0+2.75,.3,l.z0+3,.3,.25,.3,"#FFD43B")),n.push(Ct(l.x1-2,.05,l.z1-2.5,1.4,.06,1.4,"#4CB050"));let c=se.play;n.push(Ct((c.x0+c.x1)/2,-.05,(c.z0+c.z1)/2,c.x1-c.x0,.08,c.z1-c.z0,"#F2D7A0"));let h=c.x0+1.8,d=c.z0+2;t.push(Ct(h,0,d,1.2,1.6,1.2,"#FF5C9A"),Ct(h,1.6,d,1.4,.15,1.4,"#FFD43B"),Ct(h,1.75,d,.1,.8,.1,"#FFFFFF"));for(let x=0;x<6;x++)t.push(Ct(h+.9+x*.42,1.45-x*.27,d,.45,.12,.8,"#3FA9F5"));let u=c.x1-2.2,f=c.z1-2;t.push(Ct(u-1.6,0,f,.15,2.2,.15,"#8E6CFF"),Ct(u+1.6,0,f,.15,2.2,.15,"#8E6CFF"),Ct(u,2.2,f,3.4,.15,.15,"#8E6CFF"));for(let x of[-.7,.7])t.push(Ct(u+x,.6,f,.6,.08,.35,"#FF8A3D"),Ct(u+x-.25,.68,f,.03,1.5,.03,"#59606E"),Ct(u+x+.25,.68,f,.03,1.5,.03,"#59606E"));for(let[x,_]of se.trees)t.push(Ct(x,0,_,.4,1.8,.4,"#8B5A2B"),Ct(x,1.6,_,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),Ct(x,3.2,_,1.4,.8,1.4,"#5CC23A"));for(let[x,_]of se.benches)t.push(Ct(x,.35,_,2,.12,.6,"#C88A54"),Ct(x,.47,_-.28,2,.5,.1,"#C88A54"),Ct(x-.85,0,_,.12,.35,.5,"#59606E"),Ct(x+.85,0,_,.12,.35,.5,"#59606E"))}function Gg(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(Ct(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(Ct(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Jt(n.color).multiplyScalar(.8).getHexString()));let o=[["S",0,1,a],["N",0,-1,a],["E",1,0,r],["W",-1,0,r]],l="S",c=1/0;for(let[u,f,x,_]of o)for(let m=.3;m<16&&m<c;m+=.5){let p=ge(n.x+f*(_+m),n.z+x*(_+m));if(p>=0&&Ot[p].street){c=m,l=u;break}}n.face=l;let h=(u,f,x)=>{if(u==="S"||u==="N"){let _=n.z+(u==="S"?a+.03:-a-.03);t.push(Ct(n.x+f,x,_,.9,.9,.08,"#BDE7FF","glow"))}else{let _=n.x+(u==="E"?r+.03:-r-.03);t.push(Ct(_,x,n.z+f,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let f=u*2.2+1;for(let x of["S","N","E","W"]){let _=x==="S"||x==="N"?n.w:n.d,m=Math.max(1,Math.floor((_-1)/2.2));for(let p=0;p<m;p++){let w=-_/2+_/m*(p+.5);u===0&&x===l&&Math.abs(w)<1.6||h(x,w,f)}}}let d=(u,f,x)=>{l==="S"||l==="N"?t.push(Ct(n.x,0,n.z+(l==="S"?a+.06:-a-.06),u,f,.12,x)):t.push(Ct(n.x+(l==="E"?r+.06:-r-.06),0,n.z,.12,f,u,x))};if(n.kind==="fire"?d(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?d(1.4,1.8,"#59606E"):d(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(l==="S"||l==="N")){let u=n.z+(l==="S"?a+.5:-a-.5);for(let f=0;f<6;f++)t.push(Ct(n.x-1.5+f*.6,2.15,u,.6,.12,1,f%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(Ct(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(Ct(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),Ct(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(Ct(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),Ct(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(l==="S"?a+3:-a-3);t.push(Ct(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let f of[-3,3])t.push(Ct(n.x+f,0,u,.3,2.6,.3,"#DDDDDD"),Ct(n.x+f+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function ml(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let l=new Ri(e);l.colorSpace=on;let c=new es(new Ci({map:l,depthWrite:!1})),h=t?1.5:1;return c.scale.set(h*e.width/e.height,h,1),c}function Wg(){let n=new He;for(let i of Oe){if(!i.name)continue;let s=Ng(Oe.indexOf(i)),r=ml(i.name);r.position.set(s?s.x:(i.x0+i.x1)/2,2.6,Wh+.3),n.add(r)}for(let i of se.buildings){if(!i.sign)continue;let s=i.kind==="shop"||i.kind==="school",r=ml(i.sign,s&&!/סופר|דואר|קפה|גלידריה/.test(i.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null);r.position.set(i.x,i.top+1.3,i.z),n.add(r)}let t=Ot[se.park],e=ml("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return e.position.set((t.x0+t.x1)/2,3,t.z0+.5),n.add(e),n}var Qs=.3,Ze=.25,Ae=0,jn=0,as=It.x0,ls=It.z0;function yl(n,t,e,i){as=Math.max(It.x0,Math.floor(n)),ls=Math.max(It.z0,Math.floor(t)),Ae=Math.round((Math.min(It.x1,Math.ceil(e))-as)/Ze),jn=Math.round((Math.min(It.z1,Math.ceil(i))-ls)/Ze)}yl(It.x0,It.z0,It.x1,It.z1);var Qh=[];Ot.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=mn.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||Ln)/2}));Qh.push(ze(Te({},i),{doors:s}))}});function tu(n,t,e){if(n<It.x0+e+Zs||n>It.x1-e-Zs||t<It.z0+e+Zs||t>It.z1-e-Zs||ge(n,t)<0)return!0;for(let i of Qh){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=Zs+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of Sr)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var js=Math.round((It.x1-It.x0)/Ze),vl=Math.round((It.z1-It.z0)/Ze),br=null;function eu(){if(br)return br;br=new Uint8Array(js*vl);for(let n=0;n<vl;n++)for(let t=0;t<js;t++)br[n*js+t]=tu(It.x0+(t+.5)*Ze,It.z0+(n+.5)*Ze,Qs)?1:0;return br}function Ml(n,t,e){if(e!==Qs)return tu(n,t,e);let i=Math.floor((n-It.x0)/Ze),s=Math.floor((t-It.z0)/Ze);return i<0||s<0||i>=js||s>=vl?!0:eu()[s*js+i]===1}function Sl(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function bl(n,t){let e=n,i=Qs;return{blocked:(a,o)=>{if(Ml(a,o,i))return!0;for(let l of e)if(Sl(a,o,l,i))return!0;for(let l of t)if((l.x-a)**2+(l.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(Ml(a,o,i))return!0;for(let l of e)if(Sl(a,o,l,i))return!0;return!1},others:t,boxes:e}}var Di=n=>as+(n+.5)*Ze,zi=n=>ls+(n+.5)*Ze,$s=n=>Math.min(Ae-1,Math.max(0,Math.floor((n-as)/Ze))),Ks=n=>Math.min(jn-1,Math.max(0,Math.floor((n-ls)/Ze)));function Xg(n){let t=new Uint8Array(Ae*jn),e=eu(),i=Math.round((as-It.x0)/Ze),s=Math.round((ls-It.z0)/Ze);for(let o=0;o<jn;o++){let l=(s+o)*js+i;for(let c=0;c<Ae;c++)t[o*Ae+c]=e[l+c]}let r=Qs,a=(o,l,c,h,d)=>{let u=Math.max(0,Math.floor((o-as)/Ze)),f=Math.min(Ae-1,Math.floor((c-as)/Ze)),x=Math.max(0,Math.floor((l-ls)/Ze)),_=Math.min(jn-1,Math.floor((h-ls)/Ze));for(let m=x;m<=_;m++)for(let p=u;p<=f;p++)d(Di(p),zi(m))&&(t[m*Ae+p]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(l,c)=>Sl(l,c,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(l,c)=>(o.x-l)**2+(o.z-c)**2<(2*r)**2);return t}function Yg(n,t){let e=new Float64Array(Ae*jn).fill(1/0),i=new Int32Array(Ae*jn).fill(-1),s=[],r=(l,c)=>{s.push([c,l]);let h=s.length-1;for(;h>0;){let d=h-1>>1;if(s[d][0]<=s[h][0])break;[s[d],s[h]]=[s[h],s[d]],h=d}},a=()=>{let l=s[0],c=s.pop();if(s.length){s[0]=c;let h=0;for(;;){let d=2*h+1,u=d+1,f=h;if(d<s.length&&s[d][0]<s[f][0]&&(f=d),u<s.length&&s[u][0]<s[f][0]&&(f=u),f===h)break;[s[f],s[h]]=[s[h],s[f]],h=f}}return l};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[l,c]=a();if(l>e[c])continue;let h=c%Ae,d=c/Ae|0;for(let[u,f,x]of o){let _=h+u,m=d+f;if(_<0||m<0||_>=Ae||m>=jn)continue;let p=m*Ae+_;if(n[p]||u&&f&&(n[d*Ae+_]||n[m*Ae+h]))continue;let w=l+x;w<e[p]&&(e[p]=w,i[p]=c,r(p,w))}}return{dist:e,prev:i}}function qg(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let l=o/a;if(n.blocked(t+(i-t)*l,e+(s-e)*l))return!1}return!0}function nu(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,l=Math.min(e,s)-7,c=Math.max(e,s)+7;if(a>It.x0||l>It.z0||o<It.x1||c<It.z1){yl(a,l,o,c);let d=jh(n,t,e,i,s);if(d)return d}return yl(It.x0,It.z0,It.x1,It.z1),jh(n,t,e,i,s)}function jh(n,t,e,i,s){let r=Xg(n),a=Ks(e)*Ae+$s(t),o=[];if(r[a]){let p=-1,w=1/0;for(let M=Math.max(0,Ks(e)-4);M<=Math.min(jn-1,Ks(e)+4);M++)for(let b=Math.max(0,$s(t)-4);b<=Math.min(Ae-1,$s(t)+4);b++){let T=M*Ae+b,I=(Di(b)-t)**2+(zi(M)-e)**2;!r[T]&&I<w&&!Ml((Di(b)+t)/2,(zi(M)+e)/2,.05)&&(w=I,p=T)}if(p<0)return null;a=p,o.push({x:Di(a%Ae),z:zi(a/Ae|0)})}let{dist:l,prev:c}=Yg(r,a),h=Ks(s)*Ae+$s(i),d={x:i,z:s};if(r[h]||n.blocked(i,s)){let p=-1,w=1/0,M=2.6,b=ge(i,s),T=Math.ceil(M/Ze);for(let I=Math.max(0,Ks(s)-T);I<=Math.min(jn-1,Ks(s)+T);I++)for(let P=Math.max(0,$s(i)-T);P<=Math.min(Ae-1,$s(i)+T);P++){let G=I*Ae+P,tt=(Di(P)-i)**2+(zi(I)-s)**2;tt<=M*M&&l[G]<1/0&&tt<w&&ge(Di(P),zi(I))===b&&(w=tt,p=G)}if(p<0)return null;h=p,d={x:Di(h%Ae),z:zi(h/Ae|0)}}else if(l[h]===1/0)return null;let u=[];for(let p=h;p>=0&&p!==a;p=c[p])u.unshift({x:Di(p%Ae),z:zi(p/Ae|0)});u.length?u[u.length-1]=d:u.push(d);let f=o.length?o[0]:{x:t,z:e},x=[],_=f,m=0;for(;m<u.length;){let p=m;for(let w=u.length-1;w>m;w--)if(qg(n,_.x,_.z,u[w].x,u[w].z)){p=w;break}x.push(u[p]),_=u[p],m=p+1}return o.concat(x)}var Wn=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function Zg(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(Wn(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(Wn(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(Wn(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(Wn(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(Wn(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),Wn(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(Wn(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(Wn(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),Wn(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(Wn(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),Wn(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:Gn(s,{seed:n.length*7,jitter:.02}),L:e}}function zo(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function iu(n){if(Cn<0||!se.ring)return{update(){},cars:[]};let t=se.ring,e=1.25,i=(f,x)=>({x:f,z:x}),s=zo([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=zo([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=se.lines[4],o=se.lines[5],l=zo([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),c=zo([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),d=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[l,.1,"#FF9F43"],[c,.3,"#8E6CFF"],[c,.8,"#FFFFFF"]].map(([f,x,_,m])=>{let{g:p,L:w}=Zg(_,m);return n.add(p),{loop:f,d:f.total*x,speed:0,max:m?3.2:4.5,g:p,L:w}});function u(f,x){for(let _ of d){let m=_.loop.at(_.d),p=!1;for(let I of x){let P=I.x-m.x,G=I.z-m.z,tt=P*m.dx+G*m.dz,y=Math.abs(P*m.dz-G*m.dx);if(tt>0&&tt<_.L/2+2.2&&y<1.3){p=!0;break}}for(let I of d){if(I===_||I.loop!==_.loop)continue;let P=((I.d-_.d)%_.loop.total+_.loop.total)%_.loop.total;if(P>0&&P<(_.L+I.L)/2+2){p=!0;break}}let w=p?0:_.max;_.speed+=(w-_.speed)*Math.min(1,f*(p?6:1.5)),_.d+=_.speed*f;let M=_.loop.at(_.d);_.g.position.set(M.x,0,M.z);let T=Math.atan2(M.dx,M.dz)-_.g.rotation.y;T=Math.atan2(Math.sin(T),Math.cos(T)),_.g.rotation.y+=T*Math.min(1,f*8)}}return{update:u,cars:d}}var Rn=new URLSearchParams(location.search),tr=Rn.get("thumb"),su=window.Android,ru={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),hs.items=hs.items.map(t=>t.id===n?ze(Te({},t),{inRoom:!1}):t),wr.setState(JSON.stringify(hs))},onTapBuddy(n){wr.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)}},cs={};for(let n of Object.keys(ru))cs[n]=(...t)=>{try{return su?su[n](...t):ru[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var Mn;try{Mn=new Gs({antialias:!0,alpha:!!tr,preserveDrawingBuffer:!!tr})}catch(n){Mn=new Gs({antialias:!1})}Mn.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Mn.shadowMap.enabled=!0;Mn.shadowMap.type=il;document.body.appendChild(Mn.domElement);var en=new Mo,Qe=new pn(42,1,.3,600);en.add(new Eo(16777215,13214586,1.5));var Ve=new wo(16777215,1.9);Ve.castShadow=!0;Ve.shadow.mapSize.set(tr?1024:2048,tr?1024:2048);Ve.shadow.bias=-8e-4;Ve.shadow.normalBias=.02;en.add(Ve,Ve.target);function El(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;Mn.setSize(n,t,!1),Mn.domElement.style.width=n+"px",Mn.domElement.style.height=t+"px",Qe.aspect=n/t,Qe.updateProjectionMatrix()}window.addEventListener("resize",El);El();var us={};function ou(n){if(!us[n]){let t=ul[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];us[n]={boxes:e,bounds:Th(e)}}return us[n]}var Er=4/16,ke=n=>n.model||n.id;function au(n,t=n){let{boxes:e,bounds:i}=ou(n),s=Gn(e,{seed:Ys(n)}),r=new He;if(n==="ball"){let a=new He;a.position.y=Er,s.position.y=-Er,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(tr){let[n,t]=tr.split(":"),e,i;if(n==="item"){e=au(t);let c=us[t].bounds,h=vn[t]||{};if(i={w:c.w/16,h:c.h/16,d:c.d/16,cy:h.wall||h.fly?0:c.h/32},h.wall||h.fly){let d=1/0,u=-1/0;us[t].boxes.forEach(f=>{d=Math.min(d,f[1]),u=Math.max(u,f[1]+f[4])}),i.cy=(d+u)/32,i.h=(u-d)/16}}else{let c=fl(t),h=Rn.get("mood")||"happy";if(c.setMood(h),pl(c,.13,{cheer:h==="cheer"?1:0,sleepy:h==="sleepy"?1:0}),c.root.position.y=0,e=new He,e.add(c.root),h==="sleepy"){let d=new Ci({map:lu(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([u,f,x])=>{let _=new es(d);_.position.set(u,f,.2),_.scale.setScalar(x),e.add(_)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}en.add(e);let s=n==="item"?(vn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(Qe.fov*Math.PI/360)*.62,l=new B(0,i.cy,0);Qe.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),Qe.lookAt(l),Ve.position.set(3,8,6),Ve.shadow.camera.left=Ve.shadow.camera.bottom=-3,Ve.shadow.camera.right=Ve.shadow.camera.top=3,Ve.shadow.camera.updateProjectionMatrix(),Mn.setClearColor(0,0),Mn.render(en,Qe),window.__thumbDone=!0}else try{Kg();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var Jg=0,$g=setInterval(()=>{El(),++Jg>20&&clearInterval($g)},250),wr,hs;function Kg(){en.background=new Jt("#BFE6FF"),en.fog=new vo("#BFE6FF",45,90);let n=Jh(en),t=_l,e=Math.max(Tn.x1-Tn.x0,Tn.z1-Tn.z0),i=Math.max(18,e*.75+2),s=(g,L)=>{Ve.position.set(g+8,30,L+14),Ve.target.position.set(g,0,L)};s(t.x,t.z),Ve.shadow.camera.left=-i,Ve.shadow.camera.right=i,Ve.shadow.camera.top=i,Ve.shadow.camera.bottom=-i,Ve.shadow.camera.near=5,Ve.shadow.camera.far=80,Ve.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Li(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},l=0,c=null,h=iu(en),d=Math.max(34,Math.max(It.x1-It.x0,It.z1-It.z0)*1.05),u=!1;function f(){let g=Math.cos(a.pitch);Qe.position.set(a.target.x+Math.sin(a.yaw)*g*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*g*a.dist),Qe.lookAt(a.target)}function x(g,L){l=g,u=!1,o.target.copy(Li(g)).setY(.6),o.dist=Ot[g].street?20:Ot[g].garden?17:12.5,L&&(a.target.copy(o.target),a.dist=o.dist)}let _=new Map,m=new He;en.add(m);function p(g){let L=Ot[g.room]||Ot[0],A=vn[ke(g)]||{},C=Oe[Ii(g.room)]?Oe[Ii(g.room)].first:0,D=g.id.replace(/^o:/,"")===ke(g)&&Yh(ke(g),C);if(D&&ge(D.x,D.z)===g.room)return D;let N=Math.min(1,Math.max(0,(g.x||0)/.85)),E=Math.min(1,Math.max(0,(g.y||0)/.85)),Q=rs(Ys(g.id));if(A.small&&w(g.room)){let ue=w(g.room);return{x:ue.x0+.3+Q()*(ue.x1-ue.x0-.6),z:ue.z0+.3+Q()*(ue.z1-ue.z0-.6)}}if(A.wall&&!L.garden)return{x:L.x0+1+N*6,z:L.z0+.2};let Pt=L.x0+1+N*(L.x1-L.x0-2),Dt=L.z0+1.3+Math.max(0,(E-.4)/.6)*(L.z1-L.z0-2.3);return{x:Pt,z:Dt}}let w=g=>Js.find(L=>L.room===g);function M(g,L){let A=us[g]?us[g].bounds:ou(g).bounds,C=A.w/32,D=A.d/32;return L%2?{hx:D,hz:C}:{hx:C,hz:D}}function b(g){let{obj:L,data:A}=g,C=vn[ke(A)]||{},D=A.gx,N=A.gz;if(D==null||N==null||isNaN(D)||isNaN(N)){let dt=p(A);D=dt.x,N=dt.z}let E=ge(D,N);E<0&&(E=A.room||0),g.room=E;let Q=Ot[E];if(C.wall&&!Q.garden){let dt=Zh(E,D,N);L.position.set(dt.x,1.85,dt.z),L.rotation.y=dt.rotY,g.wall=Kh(n,E,dt.side),g.x=dt.x,g.z=dt.z}else{let{hx:dt,hz:Pt}=M(ke(A),A.rot||0);D=Math.min(Q.x1-dt-.17,Math.max(Q.x0+dt+.17,D)),N=Math.min(Q.z1-Pt-.17,Math.max(Q.z0+Pt+.17,N)),Q.x1-Q.x0<dt*2+.34&&(D=(Q.x0+Q.x1)/2);let Dt=Q.garden&&!C.fly?mn.find(ae=>ae.gate&&ae.a===E):null;Dt&&Math.abs(D-Dt.p)<dt+1&&N+Pt>Dt.c-1.4&&(N=Dt.c-1.4-Pt);let ue=C.fly||C.wall?1.7:C.small?qh(D,N):0;L.position.set(D,ue,N),L.rotation.y=(A.rot||0)*Math.PI/2,g.wall=null,g.x=D,g.z=N,g.baseY=ue}}let T=g=>!!(vn[ke(g)]||{}).surface;function I(){Js.length=0;for(let g of _.values()){let L=vn[ke(g.data)]||{};if(!L.surface||g.wall)continue;let{hx:A,hz:C}=M(ke(g.data),g.data.rot||0);Js.push({id:g.data.id,room:g.room,x0:g.x-A,x1:g.x+A,z0:g.z-C,z1:g.z+C,y:L.surface})}}function P(g){let L=Js.find(C=>C.id===g.data.id);if(!L)return[];let A=[];for(let C of _.values()){let D=vn[ke(C.data)]||{};C===g||!D.small||!(C.baseY>0)||C.x>L.x0&&C.x<L.x1&&C.z>L.z0&&C.z<L.z1&&A.push({rec:C,dx:C.x-g.x,dz:C.z-g.z})}return A}function G(){for(let g of _.values())(vn[ke(g.data)]||{}).small&&!(Mt&&Mt.rec===g)&&b(g)}function tt(g){let L=new Set,A=g.filter(D=>T(D)).concat(g.filter(D=>!T(D))),C=!1;for(let D of A){if(!D.inRoom)continue;!C&&!T(D)&&(I(),C=!0),L.add(D.id);let N=_.get(D.id);if(!N){let E=au(ke(D),D.id);m.add(E),N={obj:E,data:D},_.set(D.id,N)}Mt&&Mt.rec===N||Gt.has(N)||D.locked&&N.data.locked&&N.x!=null||(N.data=D,b(N))}for(let[D,N]of _)L.has(D)||(m.remove(N.obj),_.delete(D));I()}let y=new Map,R=new He;en.add(R);let it=!1,nt="";function z(g,L=Math.random){let A=Ot[g];return new B(A.x0+1.2+L()*(A.x1-A.x0-2.4),0,A.z0+1.6+L()*(A.z1-A.z0-2.8))}function q(g,L,A){let C=ge(g.x,g.z),D=[];if(C>=0&&C!==L){let N={[C]:null},E=[C];for(;E.length;){let Pt=E.shift();if(Pt===L)break;for(let Dt of mn){let ue=Dt.a===Pt?Dt.b:Dt.b===Pt?Dt.a:-1;ue>=0&&!(ue in N)&&(N[ue]={room:Pt,door:Dt},E.push(ue))}}let Q=[],dt=L;for(;N[dt];)Q.unshift({door:N[dt].door,from:N[dt].room,to:dt}),dt=N[dt].room;for(let{door:Pt,from:Dt,to:ue}of Q){let ae=Li(Dt),oe=Li(ue),un=Pt.axis==="z"?new B(Pt.p,0,Pt.c):new B(Pt.c,0,Pt.p),De=Pt.axis==="z"?Math.sign(ae.z-Pt.c):Math.sign(ae.x-Pt.c),Fn=-De,Pn=(ti,nn)=>Pt.axis==="z"?new B(un.x,0,un.z+nn*ti):new B(un.x+nn*ti,0,un.z);D.push(Pn(.8,De),un.clone(),Pn(.8,Fn))}}return D.push(A),D}function Z(g){let L=new Set;g.forEach((A,C)=>{L.add(A.id);let D=y.get(A.id);if(!D){let N=fl(A.model||A.id),E=new He;E.add(N.root),E.userData={kind:"char",id:A.id},N.root.traverse(Pt=>{Pt.userData.charId=A.id}),R.add(E);let Q=A.main?Li(A.room).add(new B(.6,0,1.2)):z(A.room,rs(Ys(A.id)));E.position.copy(Q),E.rotation.y=.3,D=ze(Te({id:A.id},N),{holder:E,room:A.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),y.set(A.id,D);let dt=ct(D,Q.x,Q.z);dt&&E.position.set(dt.x,0,dt.z)}if(D.main=A.main,D.index=C,D.guest=!!A.locked,A.town&&(D.town=!0,D.awake=!0),D.room!==A.room){D.room=A.room;let N=ge(D.holder.position.x,D.holder.position.z),E=!A.main&&(fe===D.id||D.stayT>0);if(N!==A.room&&!E){D.task=null,Et(D);let Q=A.main?Li(A.room).add(new B(.6,0,1.2)):z(A.room),dt=rt(D,Q.x,Q.z);D.path=dt||q(D.holder.position,A.room,Q),D.goal=null}}});for(let[A,C]of y)!L.has(A)&&!C.town&&(R.remove(C.holder),C.bubble&&C.bubble.remove(),y.delete(A))}function k(g,L,A=!0){let C=y.get(g);C&&(C.awake=!0,C.talk=L,C.talkT=3.2,C.cheerT=A?1.6:0)}function H(g){let L=[];for(let C of _.values()){let D=vn[ke(C.data)]||{};if(C.wall||D.wall||D.fly||D.flat||D.small&&C.baseY>0)continue;let{hx:N,hz:E}=M(ke(C.data),C.data.rot||0);L.push({x0:C.x-N,x1:C.x+N,z0:C.z-E,z1:C.z+E})}let A=[];for(let C of y.values())C!==g&&A.push({x:C.holder.position.x,z:C.holder.position.z});return bl(L,A)}function K(g){return g.map(L=>new B(L.x,0,L.z))}function rt(g,L,A){let C=nu(H(g),g.holder.position.x,g.holder.position.z,L,A);return C?K(C):null}function ct(g,L,A){let C=H(g);if(!C.blocked(L,A))return null;for(let D=.25;D<3;D+=.25)for(let N=0;N<16;N++){let E=L+Math.cos(N/16*Math.PI*2)*D,Q=A+Math.sin(N/16*Math.PI*2)*D;if(ge(E,Q)===ge(L,A)&&!C.blocked(E,Q))return{x:E,z:Q}}return null}let yt=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function kt(g){g.path=[],g.goal=null,g.task=null,k(g.id,yt[Math.floor(Math.random()*yt.length)],!1),g.shakeT=.6}function $(g,L,A){g.awake=!0,g.task=null,Et(g);let C=rt(g,L,A);return C?(g.path=C,g.goal=C[C.length-1].clone(),g.waitT=0,g.stayT=25,Bi(g.goal),!0):(kt(g),!1)}let at={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"]},_t=g=>g[Math.floor(Math.random()*g.length)],Lt=g=>Ch[ke(g.data)];function Tt(g,L){let A=Lt(g),[C,D,N=0]=A.spots[L],E=(g.data.rot||0)*Math.PI/2,Q=C/16,dt=D/16;return{x:g.x+Q*Math.cos(E)+dt*Math.sin(E),z:g.z-Q*Math.sin(E)+dt*Math.cos(E),yaw:E+N,y:A.y/16,kind:A.kind||"sit"}}function vt(g,L,A){for(let C of y.values())if(C!==A&&(C.seat&&C.seat.id===g.data.id&&C.seat.i===L||C.task&&C.task.type==="sit"&&C.task.id===g.data.id&&C.task.i===L))return!0;return!1}function de(g,L,A){let C=H(g);for(let D of[0,Math.PI/2,-Math.PI/2,Math.PI]){let N=Math.sin(A.yaw+D),E=Math.cos(A.yaw+D);for(let Q=.35;Q<2.4;Q+=.1){let dt=A.x+N*Q,Pt=A.z+E*Q;if(ge(dt,Pt)===L.room&&!C.blocked(dt,Pt))return{x:dt,z:Pt}}}return null}function Ht(g,L,A,C){let D=Lt(L);if(!D||L.wall)return!1;if(g.seat&&g.seat.id===L.data.id)return!0;let N=D.spots.map((E,Q)=>Q).filter(E=>!vt(L,E,g)).map(E=>({i:E,sp:Tt(L,E)})).sort((E,Q)=>A?Math.hypot(E.sp.x-A.x,E.sp.z-A.z)-Math.hypot(Q.sp.x-A.x,Q.sp.z-A.z):0);if(!N.length)return C||k(g.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;Et(g);for(let{i:E,sp:Q}of N){let dt=de(g,L,Q);if(!dt)continue;let Pt=rt(g,dt.x,dt.z);if(Pt)return g.task={type:"sit",id:L.data.id,i:E,forever:!C},g.path=Pt,g.goal=Pt.length?Pt[Pt.length-1].clone():null,g.waitT=0,C||Bi(new B(Q.x,0,Q.z)),Pt.length||zt(g),!0}return C||kt(g),!1}function V(g,L,A,C){let D=Tt(L,A);g.seat={id:L.data.id,i:A,kind:D.kind},g.seatT=C?1/0:12+Math.random()*14,g.path=[],g.goal=null,Ge(g,L),k(g.id,_t(at[D.kind]),!1)}function Ge(g,L){let A=Tt(L,g.seat.i);g.holder.position.set(A.x,0,A.z),g.holder.rotation.y=A.yaw,g.seatY=A.y}function Et(g){if(!g.seat)return;let L=_.get(g.seat.id),{kind:A,i:C}=g.seat;if(g.seat=null,g.root.rotation.x=0,L&&Lt(L)){let N=de(g,L,Tt(L,C));N&&g.holder.position.set(N.x,0,N.z)}let D=ct(g,g.holder.position.x,g.holder.position.z);D&&g.holder.position.set(D.x,0,D.z),A==="toilet"&&k(g.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function Zt(g,L,A){Et(g);let C=g.holder.position,D=Math.atan2(L.x-C.x,L.z-C.z),N=H(g);for(let E=0;E<12;E++){let Q=D+(E%2?1:-1)*Math.ceil(E/2)*(Math.PI/6),dt=L.x-Math.sin(Q)*.62,Pt=L.z-Math.cos(Q)*.62;if(ge(dt,Pt)<0||N.blocked(dt,Pt))continue;let Dt=Math.hypot(dt-C.x,Pt-C.z)<.15?[]:rt(g,dt,Pt);if(Dt)return g.task={type:"kick",id:L.data.id,tries:0},A||(g.stayT=25),g.path=Dt,g.goal=Dt.length?Dt[Dt.length-1].clone():null,g.waitT=0,Dt.length||zt(g),!0}return A||kt(g),!1}function zt(g){let L=g.task;if(g.task=null,!L)return;let A=_.get(L.id);if(A){if(L.type==="sit")Lt(A)&&!vt(A,L.i,g)&&V(g,A,L.i,L.forever);else if(L.type==="kick"){let C=g.holder.position;if(Math.hypot(A.x-C.x,A.z-C.z)>1.1){(L.tries||0)<3&&Zt(g,A,!0)&&(g.task.tries=(L.tries||0)+1);return}g.kick={rec:A,t:0,done:!1,forever:L.forever},g.holder.rotation.y=Math.atan2(A.x-C.x,A.z-C.z)}}}let he=.5;function ee(g,L){let A=g.kick;A.t+=L;let C=A.t/he;if(g.legR.rotation.x=C<.4?.7*(C/.4):.7-1.9*Math.min(1,(C-.4)/.35),g.legL.rotation.x=0,g.armL.rotation.x=-g.legR.rotation.x*.6,g.armR.rotation.x=g.legR.rotation.x*.6,!A.done&&C>=.6&&(A.done=!0,_.has(A.rec.data.id))){let D=g.holder.position,N=A.rec.x-D.x,E=A.rec.z-D.z,Q=Math.hypot(N,E)||1,dt=5.5+Math.random()*1.5;Re(A.rec,N/Q*dt,E/Q*dt,g),Math.random()<.5&&k(g.id,_t(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}C>=1&&(g.kick=null)}let Gt=new Set;function Re(g,L,A,C){g.vel={x:L,z:A},g.kicker=C||null,Gt.add(g)}function F(g){g.vel=null,Gt.delete(g),Ie(g)}let v=1.2,j=7/16;function et(g,L,A){let C=(g.data.rot||0)*Math.PI/2,D=L-g.x,N=A-g.z;return{lx:D*Math.cos(C)-N*Math.sin(C),lz:D*Math.sin(C)+N*Math.cos(C)}}function lt(g,L){if(!_.has(g.data.id)||Mt&&Mt.rec===g){Gt.delete(g),g.vel=null;return}let A=g.vel,C=[],D=[];for(let Dt of _.values()){if(Dt===g)continue;let ue=vn[ke(Dt.data)]||{};if(Dt.wall||ue.wall||ue.fly||ue.flat||ue.small&&Dt.baseY>0)continue;if(ke(Dt.data)==="goal"){D.push(Dt);continue}let{hx:ae,hz:oe}=M(ke(Dt.data),Dt.data.rot||0);C.push({x0:Dt.x-ae,x1:Dt.x+ae,z0:Dt.z-oe,z1:Dt.z+oe})}let N=[];for(let Dt of y.values())Dt.seat||N.push({x:Dt.holder.position.x,z:Dt.holder.position.z});let E=bl(C,N),Q=!E.blocked(g.x,g.z),dt=Math.ceil(Math.hypot(A.x,A.z)*L/.08)||1;for(let Dt=0;Dt<dt;Dt++){let ue=L/dt,ae=g.x+A.x*ue,oe=g.z+A.z*ue;if(Q){let De=Ii(g.room),Fn=(Pn,ti)=>E.blocked(Pn,ti)||Ii(ge(Pn,ti))!==De;Fn(ae,g.z)&&(A.x=-A.x*.65,ae=g.x),Fn(ae,oe)&&(A.z=-A.z*.65,oe=g.z),Fn(ae,oe)&&(ae=g.x,oe=g.z)}for(let De of D){let Fn=et(De,g.x,g.z),Pn=et(De,ae,oe);if(Math.abs(Pn.lx)<v+Er&&Math.abs(Pn.lz)<j+Er){if(Fn.lz>=j&&Math.abs(Pn.lx)<v-.1){let nn=(De.data.rot||0)*Math.PI/2,Cr=Math.max(-v+.3,Math.min(v-.3,Pn.lx)),ir=-.05;g.x=De.x+Cr*Math.cos(nn)+ir*Math.sin(nn),g.z=De.z-Cr*Math.sin(nn)+ir*Math.cos(nn),g.data=ze(Te({},g.data),{gx:g.x,gz:g.z}),b(g),st(g,De),F(g);return}A.x=-A.x*.6,A.z=-A.z*.6,ae=g.x,oe=g.z}}let un=Math.hypot(ae-g.x,oe-g.z);if(un>0){let De=new B((oe-g.z)/un,0,-(ae-g.x)/un);De.applyAxisAngle(new B(0,1,0),-g.obj.rotation.y);let Fn=g.obj.userData.spin;Fn&&Fn.quaternion.premultiply(new qn().setFromAxisAngle(De,un/Er))}g.data=ze(Te({},g.data),{gx:ae,gz:oe}),b(g)}let Pt=Math.exp(-1.1*L);A.x*=Pt,A.z*=Pt,Math.hypot(A.x,A.z)<.25&&F(g)}function st(g,L){let A=ge(L.x,L.z),C=g.kicker;C&&y.has(C.id)&&k(C.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let D of y.values())D===C||D.asleep||ge(D.holder.position.x,D.holder.position.z)===A&&k(D.id,_t(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function Kt(g){if(Math.random()>.3)return!1;let L=ge(g.holder.position.x,g.holder.position.z),A=[..._.values()].filter(N=>N.room===L&&!N.wall),C=A.filter(N=>ke(N.data)==="ball"&&!N.vel),D=A.filter(N=>{let E=Lt(N);return E&&!E.kind});return C.length&&Math.random()<.45?Zt(g,_t(C),!0):D.length?Ht(g,_t(D),null,!0):!1}function Bt(g,L){g.bubble||(g.bubble=document.createElement("div"),g.bubble.className="bubble",r.appendChild(g.bubble)),g.bubble.textContent!==L&&(g.bubble.textContent=L);let A=g.holder.position.clone();A.y+=1.95,A.project(Qe);let C=(A.x*.5+.5)*window.innerWidth,D=(-A.y*.5+.5)*window.innerHeight;g.bubble.style.display=A.z<1?"block":"none",g.bubble.style.left=Math.round(Math.min(window.innerWidth-90,Math.max(90,C)))+"px",g.bubble.style.top=Math.round(Math.max(30,D))+"px"}let ut=new To,pt=new qt,jt=new Bn(new B(0,1,0),0),ot=new Map,Ft=null,Mt=null,St={id:null,t:0},bt=null;function wt(g,L){let A=Mn.domElement.getBoundingClientRect();pt.set((g-A.left)/A.width*2-1,-((L-A.top)/A.height)*2+1),ut.setFromCamera(pt,Qe)}function ce(g,L){wt(g,L);let A=[];for(let D of _.values())D.obj.visible&&A.push(D.obj);for(let D of y.values())A.push(D.holder);let C=ut.intersectObjects(A,!0);for(let D of C){let N=D.object;for(;N&&!N.userData.kind;)N=N.parent;if(N){if(N.userData.kind==="item")return{kind:"item",id:N.userData.id,point:D.point};if(N.userData.kind==="char")return{kind:"char",id:N.userData.id,point:D.point}}}return null}function Vt(g,L){wt(g,L);let A=new B;return ut.ray.intersectPlane(jt,A)?A:null}let me=Mn.domElement;me.addEventListener("pointerdown",g=>{if(me.setPointerCapture(g.pointerId),ot.set(g.pointerId,{x:g.clientX,y:g.clientY}),ot.size===2){xe();let[A,C]=[...ot.values()];Ft={type:"pinch",d:Math.hypot(A.x-C.x,A.y-C.y),mx:(A.x+C.x)/2,my:(A.y+C.y)/2,dist:o.dist};return}if(ot.size>2)return;let L=ce(g.clientX,g.clientY);Ft={type:"press",x0:g.clientX,y0:g.clientY,x:g.clientX,y:g.clientY,t0:performance.now(),hit:L,moved:!1}}),me.addEventListener("pointermove",g=>{if(!ot.has(g.pointerId))return;let L=ot.get(g.pointerId);if(ot.set(g.pointerId,{x:g.clientX,y:g.clientY}),!Ft)return;if(Ft.type==="pinch"&&ot.size>=2){let[D,N]=[...ot.values()],E=Math.hypot(D.x-N.x,D.y-N.y);o.dist=Math.min(d,Math.max(4,Ft.dist*Ft.d/Math.max(E,1))),a.dist=o.dist;let Q=(D.x+N.x)/2,dt=(D.y+N.y)/2;mt(Q-Ft.mx,dt-Ft.my),Ft.mx=Q,Ft.my=dt;return}if(Ft.type!=="press"&&Ft.type!=="turn"&&Ft.type!=="drag")return;let A=g.clientX-L.x,C=g.clientY-L.y;if(Ft.type==="press"){if(Math.hypot(g.clientX-Ft.x0,g.clientY-Ft.y0)<10)return;Ft.moved=!0;let D=Ft.hit;D&&D.kind==="item"&&!fe&&!(_.get(D.id)&&_.get(D.id).data.locked)?ht(D):Ft.type="turn"}Ft.type==="turn"?(o.yaw-=A*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+C*.006)),a.yaw=o.yaw,a.pitch=o.pitch):Ft.type==="drag"&&xt(g.clientX,g.clientY)});let U=g=>{if(ot.delete(g.pointerId),!!Ft){if(Ft.type==="pinch"){ot.size===0&&(Ft=null);return}Ft.type==="press"&&!Ft.moved&&X(Ft.hit,g.clientX,g.clientY),Ft.type==="drag"&&xe(),Ft=null}};me.addEventListener("pointerup",U),me.addEventListener("pointercancel",U),me.addEventListener("wheel",g=>{g.preventDefault(),o.dist=Math.min(d,Math.max(4,o.dist*(g.deltaY>0?1.1:.9)))},{passive:!1});function mt(g,L){c=null;let A=a.dist*.0018,C=new B(Math.cos(a.yaw),0,-Math.sin(a.yaw)),D=new B(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(C,-g*A).addScaledVector(D,L*A),o.target.x=Math.min(It.x1+2,Math.max(It.x0-2,o.target.x)),o.target.z=Math.min(It.z1+2,Math.max(It.z0-2,o.target.z)),a.target.copy(o.target)}function X(g,L,A){if(g&&g.kind==="char"&&y.get(g.id)&&y.get(g.id).guest){cs.onTapBuddy(g.id);return}if(g&&g.kind==="char"){if(fe===g.id){S(null);return}S(g.id),cs.onTapBuddy(g.id);return}if(fe){let N=y.get(fe),E=g?g.point.clone().setY(0):Vt(L,A);if(!N||!E)return;let Q=g&&g.kind==="item"?_.get(g.id):null;if(Q&&Lt(Q)){N.awake=!0,N.stayT=25,Ht(N,Q,E,!1);return}if(Q&&ke(Q.data)==="ball"){N.awake=!0,Zt(N,Q,!1);return}if(ge(E.x,E.z)<0){S(null);return}$(N,E.x,E.z);return}if(!g){let N=Vt(L,A),E=performance.now();if(N){let Q=ge(N.x,N.z);if(Q>=0&&St.id==="floor"+Q&&E-St.t<350){Ii(Q)===0&&cs.onFocus(Q),x(Q),St={id:null,t:0};return}St={id:"floor"+Q,t:E}}return}let C=_.get(g.id)&&_.get(g.id).data.locked,D=performance.now();if(!C&&St.id===g.id&&D-St.t<350){clearTimeout(bt),St={id:null,t:0},cs.onStore(g.id);return}St={id:g.id,t:D},clearTimeout(bt),bt=setTimeout(()=>{let N=_.get(g.id);if(!N)return;let E=vn[ke(N.data)]||{};if(ke(N.data)==="ball"){let dt=N.x-Qe.position.x,Pt=N.z-Qe.position.z,Dt=Math.hypot(dt,Pt)||1;Re(N,dt/Dt*4,Pt/Dt*4,null);return}if(E.wall&&!Ot[N.room].garden||N.data.locked)return;let Q=P(N);if(N.data=ze(Te({},N.data),{rot:((N.data.rot||0)+1)%4,gx:N.x,gz:N.z}),b(N),Ie(N),E.surface){I();for(let dt of Q)dt.rec.data=ze(Te({},dt.rec.data),{gx:N.x+dt.dz,gz:N.z-dt.dx,rot:((dt.rec.data.rot||0)+1)%4}),b(dt.rec),Ie(dt.rec);G()}},360)}function ht(g){Ft.type="drag";let L=_.get(g.id);if(!L){Ft.type="turn";return}let A=Vt(Ft.x0,Ft.y0)||new B(L.x,0,L.z);Mt={kind:"item",rec:L,dx:L.x-A.x,dz:L.z-A.z,on:P(L)}}function xt(g,L){if(!Mt)return;let A=Vt(g,L);if(!A)return;let C=Math.min(Tn.x1-.3,Math.max(Tn.x0+.3,A.x+Mt.dx)),D=Math.min(Tn.z1-.3,Math.max(Tn.z0+.3,A.z+Mt.dz));if(Ii(ge(C,D))!==0)return;let N=Mt.rec;N.data=ze(Te({},N.data),{gx:C,gz:D}),b(N),re(),N.obj.position.y+=.25;for(let E of Mt.on)E.rec.obj.position.y+=.25}function re(){if(!Mt.on.length&&!T(Mt.rec.data))return;let g=Mt.rec;I();for(let L of Mt.on)L.rec.data=ze(Te({},L.rec.data),{gx:g.x+L.dx,gz:g.z+L.dz}),b(L.rec)}function xe(){if(!Mt)return;let g=Mt.rec;b(g),re(),Ie(g);for(let A of Mt.on)Ie(A.rec);let L=T(g.data);Mt=null,L&&G()}function Ie(g){if(g.data.locked){g.data=ze(Te({},g.data),{gx:g.x,gz:g.z});return}g.data=ze(Te({},g.data),{gx:g.x,gz:g.z,room:g.room});let L=Oe[0],A=g.x-L.ox,C=g.z-L.oz,D=g.data.rot||0;if(L.turn){let N=L.turn.back(A,C);A=N.x,C=N.z,D=(D+4-L.turn.rot)%4}cs.onMoved(g.data.id,A,C,D,g.room)}let fe=null,ye=new ui({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),Ue=new Ke(new _r(.42,.56,32),ye);Ue.rotation.x=-Math.PI/2,Ue.visible=!1,en.add(Ue);let gn=new ui({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),Ui=new Ke(new _r(.16,.3,24),gn);Ui.rotation.x=-Math.PI/2,en.add(Ui);let Ni=0;function Bi(g){Ui.position.set(g.x,.04,g.z),Ni=1.4}let cn=document.createElement("div");cn.id="joy",cn.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(cn);let ds=cn.querySelector(".knob"),ve={id:null,x:0,y:0,cx:0,cy:0},Oi=52;function er(){ds.style.transform=`translate(${ve.x*Oi}px, ${ve.y*Oi}px)`}cn.addEventListener("pointerdown",g=>{if(g.target.classList.contains("close"))return;g.preventDefault(),g.stopPropagation(),cn.setPointerCapture(g.pointerId);let L=cn.getBoundingClientRect();ve.id=g.pointerId,ve.cx=L.left+L.width/2,ve.cy=L.top+L.height/2,Ar(g)});function Ar(g){let L=(g.clientX-ve.cx)/Oi,A=(g.clientY-ve.cy)/Oi,C=Math.hypot(L,A);C>1&&(L/=C,A/=C),ve.x=L,ve.y=A,er()}cn.addEventListener("pointermove",g=>{g.pointerId===ve.id&&Ar(g)});let Tr=g=>{g.pointerId===ve.id&&(ve.id=null,ve.x=ve.y=0,er())};cn.addEventListener("pointerup",Tr),cn.addEventListener("pointercancel",Tr),cn.querySelector(".close").addEventListener("click",g=>{g.stopPropagation(),S(null)});function S(g){fe=g&&y.has(g)?g:null,Ue.visible=!!fe,cn.style.display=fe?"block":"none",ve.id=null,ve.x=ve.y=0,er()}S(null);function O(g,L){let A=Math.hypot(ve.x,ve.y);if(A<.15){g.joyWalk=0;return}g.task=null,g.kick=null,Et(g);let C=new B(Math.cos(a.yaw),0,-Math.sin(a.yaw)),D=new B(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),N=C.multiplyScalar(ve.x).addScaledVector(D,-ve.y),E=3.4*Math.min(1,A),Q=g.holder.position,dt=H(g),Pt=dt.blocked(Q.x,Q.z),Dt=(un,De)=>!dt.blocked(un,De)||Pt&&!dt.blockedStatic(un,De)&&Y(dt,un,De)>Y(dt,Q.x,Q.z),ue=N.x*E*L/Math.max(A,1e-6)*Math.min(1,A),ae=N.z*E*L/Math.max(A,1e-6)*Math.min(1,A);Dt(Q.x+ue,Q.z+ae)?(Q.x+=ue,Q.z+=ae):Dt(Q.x+ue,Q.z)?Q.x+=ue:Dt(Q.x,Q.z+ae)&&(Q.z+=ae),g.path=[],g.goal=null,g.stayT=25,g.awake=!0,J(g,Math.atan2(N.x,N.z),L),g.joyWalk=1,o.target.set(Q.x,.6,Q.z),u=!1;let oe=ge(Q.x,Q.z);oe>=0&&(l=oe)}function Y(g,L,A){let C=1/0;for(let D of g.others)C=Math.min(C,Math.hypot(D.x-L,D.z-A));return C}function J(g,L,A){let C=L-g.holder.rotation.y;C=Math.atan2(Math.sin(C),Math.cos(C)),g.holder.rotation.y+=C*Math.min(1,A*10)}let W=(g,L,A)=>{let C=document.createElement("button");C.textContent=g,C.title=L,C.addEventListener("click",D=>{D.stopPropagation(),A()}),document.getElementById("buttons").appendChild(C)},gt=!1;try{gt=localStorage.getItem("wallsUp")==="1"}catch(g){}W("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),W("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(d,e*1.6),o.dist*1.33),o.dist>=d-.5&&Cn>=0&&(o.target.set((It.x0+It.x1)/2,.6,(It.z0+It.z1)/2),o.pitch=Math.max(o.pitch,1))}),W("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),W("\u{1F3E0}","whole house",()=>{if(u){x(l);return}u=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),W("\u{1F9F1}","walls",()=>{gt=!gt;try{localStorage.setItem("wallsUp",gt?"1":"0")}catch(g){}At.classList.toggle("on",gt)});let At=document.getElementById("buttons").lastElementChild;At.classList.toggle("on",gt);let Nt=new Ao,Ut=0,Wt=[],Xt=0;function Yt(){try{Le()}catch(g){++Xt===1&&window.houseError&&window.houseError(g&&g.message?g.message:String(g))}requestAnimationFrame(Yt)}function Le(){let g=Math.min(.05,Nt.getDelta());Ut+=g;let L=Math.min(1,g*6);a.yaw+=(o.yaw-a.yaw)*L,a.pitch+=(o.pitch-a.pitch)*L,a.dist+=(o.dist-a.dist)*L,a.target.lerp(o.target,L),f(),Cn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let A=y.get(fe)||[...y.values()].find(E=>E.main),C=A?Ii(ge(A.holder.position.x,A.holder.position.z)):0;$h(n,Qe.position,a.target,g,gt,C);let D=[];for(let E of y.values())D.push({x:E.holder.position.x,z:E.holder.position.z});if(h.update(g,D),c){let E=y.get(c);!E||!E.path.length&&!E.task?c=null:o.target.set(E.holder.position.x,.6,E.holder.position.z)}en.fog.near=45+a.dist*1.5,en.fog.far=90+a.dist*3;for(let E of _.values())E.obj.visible=!(E.wall&&E.wall.k<.6),(vn[ke(E.data)]||{}).fly&&!(Mt&&Mt.rec===E)&&(E.obj.position.y=E.baseY+Math.sin(Ut*2+E.x)*.15,E.obj.rotation.y=(E.data.rot||0)*Math.PI/2+Math.sin(Ut*.7+E.z)*.6);let N=!1;fe&&!y.has(fe)&&S(null);for(let E of y.values()){let Q=it&&!E.awake,dt=0;if(E.stayT>0&&(E.stayT-=g),E.seat&&!(fe===E.id&&ve.id!=null&&Math.hypot(ve.x,ve.y)>=.15)){let ae=_.get(E.seat.id);!ae||ae.wall||!Lt(ae)?Et(E):(Ge(E,ae),E.seatT-=g,E.seatT<=0&&!Q&&(Et(E),E.idle=1+Math.random()*3))}else if(!E.kick){if(fe===E.id&&ve.id!=null)O(E,g),dt=E.joyWalk;else if(E.path.length){let ae=E.path[0],oe=new B().subVectors(ae,E.holder.position).setY(0),De=(E.main||E.goal?3.2:1.6)*g,Fn=E.holder.position.x+(oe.length()>0?oe.x/oe.length()*Math.min(De,oe.length()):0),Pn=E.holder.position.z+(oe.length()>0?oe.z/oe.length()*Math.min(De,oe.length()):0),ti=!1;for(let nn of y.values()){if(nn===E)continue;let Cr=Math.hypot(nn.holder.position.x-E.holder.position.x,nn.holder.position.z-E.holder.position.z),ir=Math.hypot(nn.holder.position.x-Fn,nn.holder.position.z-Pn);if(ir<Qs*2&&ir<Cr){ti=!0;break}}if(ti)if(E.goal){if(E.waitT=(E.waitT||0)+g,E.waitT>.8){E.waitT=0;let nn=rt(E,E.goal.x,E.goal.z);nn?E.path=nn:kt(E)}}else E.path=[],E.idle=1+Math.random()*2;else oe.length()<=De?(E.holder.position.copy(ae),E.path.shift(),dt=1,E.path.length||(E.goal=null,E.task&&zt(E))):(oe.normalize(),E.holder.position.addScaledVector(oe,De),J(E,Math.atan2(oe.x,oe.z),g),dt=1)}else if(!Q){if(E.idle-=g,E.idle<=0&&(E.idle=3+Math.random()*5,!(!E.main&&!(E.stayT>0)&&fe!==E.id&&Kt(E))))if(!E.main&&!(E.stayT>0)&&fe!==E.id){let ae=ge(E.holder.position.x,E.holder.position.z),oe=z(E.town&&ae>=0?nr(ae):ae>=0?ae:E.room);E.path=rt(E,oe.x,oe.z)||[]}else E.lookAtCam=!0;if(E.lookAtCam||E.talkT>0){let oe=Math.atan2(Qe.position.x-E.holder.position.x,Qe.position.z-E.holder.position.z)-E.holder.rotation.y;oe=Math.atan2(Math.sin(oe),Math.cos(oe)),E.holder.rotation.y+=oe*Math.min(1,g*5),Math.abs(oe)<.05&&(E.lookAtCam=!1)}}}E.talkT>0&&(E.talkT-=g),E.cheerT>0&&(E.cheerT-=g);let Pt=E.cheerT>0?1:0;E.setMood(Pt?"cheer":Q?"sleepy":"happy");let Dt=E.seat&&E.seat.kind==="bed";pl(E,Ut+E.phase,{walking:dt,cheer:E.seat?0:Pt,sleepy:Q||Dt?1:0}),Dt&&E.setMood("sleepy"),E.seat&&(Dt?(E.root.rotation.x=-Math.PI/2,E.root.position.y=E.seatY,E.legL.rotation.x=E.legR.rotation.x=0,E.armL.rotation.x=E.armR.rotation.x=0):(E.root.rotation.x=0,E.root.position.y=E.seatY-7/16,E.legL.rotation.x=E.legR.rotation.x=-1.45,E.armL.rotation.x=E.armR.rotation.x=-.35,Pt&&(E.armL.rotation.z=2.5,E.armR.rotation.z=-2.5))),E.kick&&ee(E,g),E.shakeT>0?(E.shakeT-=g,E.root.rotation.y=Math.sin(E.shakeT*30)*.25*(E.shakeT/.6)):E.root.rotation.y=0,fe===E.id&&(Ue.position.set(E.holder.position.x,E.seat?E.seatY+.03:.04,E.holder.position.z),Ue.scale.setScalar(1+Math.sin(Ut*5)*.08));let ue=E.talkT>0?E.talk:null;!ue&&Q&&!N&&nt&&ge(E.holder.position.x,E.holder.position.z)===l&&(ue=nt,N=!0),ue?Bt(E,ue):E.bubble&&(E.bubble.style.display="none"),E.asleep=Q||E.seat&&E.seat.kind==="bed"}for(let E of[...Gt])lt(E,g);Ni>0?(Ni-=g,gn.opacity=Math.min(1,Ni*1.5),Ui.scale.setScalar(1+(1.4-Ni)*.5)):gn.opacity=0,Dn(g),Mn.render(en,Qe)}let hn=new Ci({map:lu(),transparent:!0,depthWrite:!1}),Ne=0;function Dn(g){if(Ne-=g,Ne<=0){Ne=.9;for(let L of y.values()){if(!L.asleep)continue;let A=new es(hn);A.scale.set(.35,.35,.35),A.position.copy(L.holder.position).add(new B(.3,1.8,0)),A.userData.life=2.2,en.add(A),Wt.push(A)}}for(let L=Wt.length-1;L>=0;L--){let A=Wt[L];A.userData.life-=g,A.position.y+=g*.35,A.position.x+=Math.sin(A.userData.life*3)*g*.2,A.material.opacity=1;let C=Math.max(0,A.userData.life/2.2);A.scale.setScalar(.2+(1-C)*.25),A.userData.life<=0&&(en.remove(A),Wt.splice(L,1))}}let Ee=-1;wr={setState(g){try{Qn(typeof g=="string"?JSON.parse(g):g)}catch(L){window.houseError&&window.houseError(L&&L.message?L.message:String(L))}},say:k,focus(g){x(g)},pick(g){let L=y.get(g);L&&(S(g),u=!1,o.target.set(L.holder.position.x,.6,L.holder.position.z),o.dist=Math.min(o.dist,13),k(g,"\u{1F44B}",!0))},goTo(g){var E;let L=Oe[g],A=y.get(fe)||[...y.values()].find(Q=>Q.main);if(!L||!A)return!1;let C=Ot.map((Q,dt)=>dt).filter(Q=>Ot[Q].house===g&&!Ot[Q].garden),D=(E=C.find(Q=>Ot[Q].kind===2))!=null?E:C[0],N=Li(D);return $(A,N.x,N.z)?(c=A.id,u=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(g){if(u=!1,/^r\d+$/.test(g)){x(Number(g.slice(1)));return}if(g==="street"&&Cn>=0){let A=Ot[Cn];o.target.set(Math.min(A.x1-8,Math.max(A.x0+8,a.target.x)),.6,A.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let L=Oe[Number(String(g).slice(1))];L&&(o.target.set((L.x0+L.x1)/2,.6,(L.z0+L.z1)/2),o.dist=Math.max(26,Math.max(L.x1-L.x0,L.z1-L.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let Qt=Cn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((g,L)=>({id:"t:"+g,model:g,main:!1,locked:!0,town:!0,room:L%3===0&&se.park>=0?se.park:se.roads[L*3%se.roads.length]})):[];function nr(g){let L=[g];for(let A of mn){let C=A.a===g?A.b:A.b===g?A.a:-1;C>=0&&(Ot[C].street||Ot[C].park)&&L.push(C)}return L[Math.floor(Math.random()*L.length)]}function we(g){let L=[];for(let A of g){if(A.town){L.push(A);continue}let C=Oe[A.h||0];if(!C)continue;let D=Te({},A);A.h&&(D.room=(A.room||0)+C.first,D.locked=!0);let N="inRoom"in A;if(N&&C.turn&&(D.rot=((D.rot||0)+C.turn.rot)%4),N&&D.gx!=null&&D.gz!=null&&!isNaN(D.gx)&&!isNaN(D.gz)){let E=C.turn?C.turn.to(D.gx,D.gz):{x:D.gx,z:D.gz};D.gx=E.x+C.ox,D.gz=E.z+C.oz}L.push(D)}return L}function Qn(g){g.walls&&n.setWallColors(g.walls),it=!!g.asleep,nt=g.sleepLine||"",g.room!=null&&g.room!==Ee&&(x(g.room,Ee<0),Ee=g.room),tt(we(g.items||[])),Z(we(g.buddies||[]).concat(Qt))}if(window.house=wr,!window.Android){let g=Object.keys(ul),L={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},A=rs(5);hs={room:Number(Rn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Rn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:g.filter(C=>Rn.get("items")!=="none").map(C=>{var D,N;return{id:C,room:(D=L[C])!=null?D:4,x:A()*.85,y:(N=vn[C])!=null&&N.wall?.2:.6+A()*.25,inRoom:!0}}),buddies:(Rn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((C,D)=>({id:C,room:D===0?Number(Rn.get("room")||0):D%5,main:D===0}))},Oe.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((C,D)=>hs.items.push({id:"o:"+C,model:C,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[C],x:A()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((C,D)=>hs.buddies.push({id:"o:"+C,model:C,h:1,room:[2,4,0][D],main:!1}))),wr.setState(hs),window.__debug={project(C){let D=_.get(C),N=y.get(C),E=D?D.obj:N?N.holder:null;if(!E)return null;let Q=E.position.clone();return Q.y+=.3,Q.project(Qe),{x:(Q.x*.5+.5)*window.innerWidth,y:(-Q.y*.5+.5)*window.innerHeight}},item(C){let D=_.get(C);return D&&{x:D.x,z:D.z,rot:D.data.rot||0,room:D.room}},screen(C,D){let N=new B(C,0,D).project(Qe);return{x:(N.x*.5+.5)*window.innerWidth,y:(-N.y*.5+.5)*window.innerHeight}},char(C){let D=y.get(C);return D&&{x:D.holder.position.x,z:D.holder.position.z,path:D.path.length,talk:D.talkT>0?D.talk:null,selected:fe===C}},chars(){return[...y.keys()]},use(C,D){let N=y.get(C),E=_.get(D);return!N||!E?!1:Lt(E)?Ht(N,E,null,!1):Zt(N,E,!1)},state(C){let D=y.get(C);return D&&{seat:D.seat,task:D.task&&D.task.type,kick:!!D.kick,x:D.holder.position.x,z:D.holder.position.z}},rolling(){return Gt.size},roll(C,D,N,E){let Q=_.get(C);Q&&Re(Q,D,N,y.get(E))},place(C,D,N,E=0){let Q=_.get(C);Q&&(Q.data=ze(Te({},Q.data),{gx:D,gz:N,rot:E}),b(Q),I())},placeChar(C,D,N){let E=y.get(C);E&&(E.holder.position.set(D,0,N),E.path=[],E.stayT=99)},hit(C,D){let N=ce(C,D);return N&&{kind:N.kind,id:N.id}},select(C){S(C)},tapFloor(C,D){let N=y.get(fe);return N?$(N,C,D):!1},world:()=>({houses:Oe.map(C=>({x0:C.x0,x1:C.x1,z0:C.z0,z1:C.z1,first:C.first,garden:C.garden})),street:Cn>=0?Ot[Cn]:null})}}Rn.get("yaw")&&(o.yaw=a.yaw=Number(Rn.get("yaw"))),Rn.get("pitch")&&(o.pitch=a.pitch=Number(Rn.get("pitch"))),Rn.get("dist")&&(o.dist=a.dist=Number(Rn.get("dist"))),f(),Yt();try{cs.onReady()}catch(g){window.houseError&&window.houseError("bridge: "+g.message)}}function lu(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new Ri(n);return e.magFilter=Xe,e.colorSpace=on,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
