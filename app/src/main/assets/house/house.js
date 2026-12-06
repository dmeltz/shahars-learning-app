(()=>{var Rd=Object.defineProperty,Pd=Object.defineProperties;var Dd=Object.getOwnPropertyDescriptors;var vc=Object.getOwnPropertySymbols;var Id=Object.prototype.hasOwnProperty,Ld=Object.prototype.propertyIsEnumerable;var Mc=(n,t,e)=>t in n?Rd(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,ge=(n,t)=>{for(var e in t||(t={}))Id.call(t,e)&&Mc(n,e,t[e]);if(vc)for(var e of vc(t))Ld.call(t,e)&&Mc(n,e,t[e]);return n},Ce=(n,t)=>Pd(n,Dd(t));var Bl="162";var zd=0,Ec=1,Nd=2;var jh=1,Ol=2,Ai=3,$i=0,Fn=1,Ti=2,Xi=0,nr=1,bc=2,Sc=3,wc=4,Ud=5,us=100,Bd=101,Od=102,Ac=103,Tc=104,kd=200,Hd=201,Gd=202,Vd=203,Qa=204,tl=205,Wd=206,Xd=207,Yd=208,qd=209,Zd=210,$d=211,Jd=212,Kd=213,jd=214,Qd=0,tf=1,ef=2,Ro=3,nf=4,sf=5,rf=6,of=7,kl=0,af=1,lf=2,Yi=0,cf=1,hf=2,uf=3,df=4,ff=5,pf=6,mf=7;var Qh=300,rr=301,or=302,el=303,nl=304,ia=306,il=1e3,ii=1001,sl=1002,Xe=1003,Cc=1004;var wr=1005;var Tn=1006,_a=1007;var fs=1008;var qi=1009,gf=1010,xf=1011,Hl=1012,tu=1013,Wi=1014,Ci=1015,Lr=1016,eu=1017,nu=1018,ms=1020,_f=1021,si=1023,yf=1024,vf=1025,gs=1026,ar=1027,Mf=1028,iu=1029,Ef=1030,su=1031,ru=1033,ya=33776,va=33777,Ma=33778,Ea=33779,Fc=35840,Rc=35841,Pc=35842,Dc=35843,ou=36196,Ic=37492,Lc=37496,zc=37808,Nc=37809,Uc=37810,Bc=37811,Oc=37812,kc=37813,Hc=37814,Gc=37815,Vc=37816,Wc=37817,Xc=37818,Yc=37819,qc=37820,Zc=37821,ba=36492,$c=36494,Jc=36495,bf=36283,Kc=36284,jc=36285,Qc=36286;var Po=2300,Do=2301,Sa=2302,th=2400,eh=2401,nh=2402;var Sf=3200,wf=3201,au=0,Af=1,Vi="",Ye="srgb",ji="srgb-linear",Gl="display-p3",sa="display-p3-linear",Io="linear",Pe="srgb",Lo="rec709",zo="p3";var Ls=7680;var ih=519,Tf=512,Cf=513,Ff=514,lu=515,Rf=516,Pf=517,Df=518,If=519,rl=35044;var sh="300 es",ol=1035,Fi=2e3,No=2001,Ji=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},fn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var wa=Math.PI/180,al=180/Math.PI;function Zi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(fn[n&255]+fn[n>>8&255]+fn[n>>16&255]+fn[n>>24&255]+"-"+fn[t&255]+fn[t>>8&255]+"-"+fn[t>>16&15|64]+fn[t>>24&255]+"-"+fn[e&63|128]+fn[e>>8&255]+"-"+fn[e>>16&255]+fn[e>>24&255]+fn[i&255]+fn[i>>8&255]+fn[i>>16&255]+fn[i>>24&255]).toLowerCase()}function Cn(n,t,e){return Math.max(t,Math.min(e,n))}function Lf(n,t){return(n%t+t)%t}function Aa(n,t,e){return(1-e)*n+e*t}function rh(n){return(n&n-1)===0&&n!==0}function ll(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function pi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ae=class n{constructor(t,e,i,s,r,a,o,h,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c)}set(t,e,i,s,r,a,o,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=h,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],y=i[8],v=s[0],g=s[3],p=s[6],C=s[1],b=s[4],P=s[7],R=s[2],F=s[5],L=s[8];return r[0]=a*v+o*C+h*R,r[3]=a*g+o*b+h*F,r[6]=a*p+o*P+h*L,r[1]=c*v+u*C+d*R,r[4]=c*g+u*b+d*F,r[7]=c*p+u*P+d*L,r[2]=f*v+m*C+y*R,r[5]=f*g+m*b+y*F,r[8]=f*p+m*P+y*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*h-u*r,m=c*r-a*h,y=e*d+i*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*h-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ta.makeScale(t,e)),this}rotate(t){return this.premultiply(Ta.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ta.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ta=new ae;function cu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Uo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function zf(){let n=Uo("canvas");return n.style.display="block",n}var oh={};function hu(n){n in oh||(oh[n]=!0,console.warn(n))}var ah=new ae().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),lh=new ae().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),so={[ji]:{transfer:Io,primaries:Lo,toReference:n=>n,fromReference:n=>n},[Ye]:{transfer:Pe,primaries:Lo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[sa]:{transfer:Io,primaries:zo,toReference:n=>n.applyMatrix3(lh),fromReference:n=>n.applyMatrix3(ah)},[Gl]:{transfer:Pe,primaries:zo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(lh),fromReference:n=>n.applyMatrix3(ah).convertLinearToSRGB()}},Nf=new Set([ji,sa]),Ee={enabled:!0,_workingColorSpace:ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Nf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=so[t].toReference,s=so[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return so[n].primaries},getTransfer:function(n){return n===Vi?Io:so[n].transfer}};function ir(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ca(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var zs,Bo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{zs===void 0&&(zs=Uo("canvas")),zs.width=t.width,zs.height=t.height;let i=zs.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=zs}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Uo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=ir(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(ir(e[i]/255)*255):e[i]=ir(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Uf=0,Oo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Uf++}),this.uuid=Zi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Fa(s[a].image)):r.push(Fa(s[a]))}else r=Fa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Fa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?Bo.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,On=class n extends Ji{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=ii,s=ii,r=Tn,a=fs,o=si,h=qi,c=n.DEFAULT_ANISOTROPY,u=Vi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Zi(),this.name="",this.source=new Oo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ae,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Qh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case il:t.x=t.x-Math.floor(t.x);break;case ii:t.x=t.x<0?0:1;break;case sl:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case il:t.y=t.y-Math.floor(t.y);break;case ii:t.y=t.y<0?0:1;break;case sl:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};On.DEFAULT_IMAGE=null;On.DEFAULT_MAPPING=Qh;On.DEFAULT_ANISOTROPY=1;var sn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],u=h[4],d=h[8],f=h[1],m=h[5],y=h[9],v=h[2],g=h[6],p=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(y+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,P=(m+1)/2,R=(p+1)/2,F=(u+f)/4,L=(d+v)/4,k=(y+g)/4;return b>P&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=F/i,r=L/i):P>R?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=F/s,r=k/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=L/r,s=k/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-y)*(g-y)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(g-y)/C,this.y=(d-v)/C,this.z=(f-u)/C,this.w=Math.acos((c+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},cl=class extends Ji{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new sn(0,0,t,e),this.scissorTest=!1,this.viewport=new sn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Tn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new On(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Oo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends cl{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},ko=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var hl=class extends On{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Xe,this.minFilter=Xe,this.wrapR=ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var mi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let h=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(d!==v||h!==f||c!==m||u!==y){let g=1-o,p=h*f+c*m+u*y+d*v,C=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),F=Math.atan2(R,p*C);g=Math.sin(g*F)/R,o=Math.sin(o*F)/R}let P=o*C;if(h=h*g+f*P,c=c*g+m*P,u=u*g+y*P,d=d*g+v*P,g===1-o){let R=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=R,c*=R,u*=R,d*=R}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*d+h*m-c*f,t[e+1]=h*y+u*f+c*d-o*m,t[e+2]=c*y+u*m+o*f-h*d,t[e+3]=u*y-o*d-h*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=h(i/2),m=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"YXZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"ZXY":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"ZYX":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"YZX":this._x=f*u*d+c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d-f*m*y;break;case"XZY":this._x=f*u*d-c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d+f*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-h)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(h+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Cn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*h,this._y=s*u+a*h+r*o-i*c,this._z=r*u+a*c+i*h-s*o,this._w=a*u-i*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(ch.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(ch.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+h*c+a*d-o*u,this.y=i+h*u+o*c-r*d,this.z=s+h*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-i*h,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ra.copy(this).projectOnVector(t),this.sub(Ra)}reflect(t){return this.sub(Ra.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Cn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ra=new H,ch=new mi,xs=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Qn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Qn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Qn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Qn):Qn.fromBufferAttribute(r,a),Qn.applyMatrix4(t.matrixWorld),this.expandByPoint(Qn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ro.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ro.copy(i.boundingBox)),ro.applyMatrix4(t.matrixWorld),this.union(ro)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Qn),Qn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),oo.subVectors(this.max,Ar),Ns.subVectors(t.a,Ar),Us.subVectors(t.b,Ar),Bs.subVectors(t.c,Ar),Ui.subVectors(Us,Ns),Bi.subVectors(Bs,Us),ss.subVectors(Ns,Bs);let e=[0,-Ui.z,Ui.y,0,-Bi.z,Bi.y,0,-ss.z,ss.y,Ui.z,0,-Ui.x,Bi.z,0,-Bi.x,ss.z,0,-ss.x,-Ui.y,Ui.x,0,-Bi.y,Bi.x,0,-ss.y,ss.x,0];return!Pa(e,Ns,Us,Bs,oo)||(e=[1,0,0,0,1,0,0,0,1],!Pa(e,Ns,Us,Bs,oo))?!1:(ao.crossVectors(Ui,Bi),e=[ao.x,ao.y,ao.z],Pa(e,Ns,Us,Bs,oo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Qn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Qn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new H,new H,new H,new H,new H,new H,new H,new H],Qn=new H,ro=new xs,Ns=new H,Us=new H,Bs=new H,Ui=new H,Bi=new H,ss=new H,Ar=new H,oo=new H,ao=new H,rs=new H;function Pa(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){rs.fromArray(n,r);let o=s.x*Math.abs(rs.x)+s.y*Math.abs(rs.y)+s.z*Math.abs(rs.z),h=t.dot(rs),c=e.dot(rs),u=i.dot(rs);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>o)return!1}return!0}var Of=new xs,Tr=new H,Da=new H,zr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Of.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Da.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(Da)),this.expandByPoint(Tr.copy(t.center).sub(Da))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new H,Ia=new H,lo=new H,Oi=new H,La=new H,co=new H,za=new H,Ho=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){Ia.copy(t).add(e).multiplyScalar(.5),lo.copy(e).sub(t).normalize(),Oi.copy(this.origin).sub(Ia);let r=t.distanceTo(e)*.5,a=-this.direction.dot(lo),o=Oi.dot(this.direction),h=-Oi.dot(lo),c=Oi.lengthSq(),u=Math.abs(1-a*a),d,f,m,y;if(u>0)if(d=a*h-o,f=a*o-h,y=r*u,d>=0)if(f>=-y)if(f<=y){let v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*h)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f<=-y?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c):f<=y?(d=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(Ia).addScaledVector(lo,f),m}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,h=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,h=(t.min.z-f.z)*d),i>h||o>s)||((o>i||i!==i)&&(i=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){La.subVectors(e,t),co.subVectors(i,t),za.crossVectors(La,co);let a=this.direction.dot(za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Oi.subVectors(this.origin,t);let h=o*this.direction.dot(co.crossVectors(Oi,co));if(h<0)return null;let c=o*this.direction.dot(La.cross(Oi));if(c<0||h+c>a)return null;let u=-o*Oi.dot(za);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Oe=class n{constructor(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g)}set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=y,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Os.setFromMatrixColumn(t,0).length(),r=1/Os.setFromMatrixColumn(t,1).length(),a=1/Os.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=-h*d,e[8]=c,e[1]=m+y*c,e[5]=f-v*c,e[9]=-o*h,e[2]=v-f*c,e[6]=y+m*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f+v*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=y*c-m,e[8]=f*c+v,e[1]=h*d,e[5]=v*c+f,e[9]=m*c-y,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=v-f*d,e[8]=y*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+y,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=-d,e[8]=c*u,e[1]=f*d+v,e[5]=a*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(kf,t,Hf)}lookAt(t,e,i){let s=this.elements;return Nn.subVectors(t,e),Nn.lengthSq()===0&&(Nn.z=1),Nn.normalize(),ki.crossVectors(i,Nn),ki.lengthSq()===0&&(Math.abs(i.z)===1?Nn.x+=1e-4:Nn.z+=1e-4,Nn.normalize(),ki.crossVectors(i,Nn)),ki.normalize(),ho.crossVectors(Nn,ki),s[0]=ki.x,s[4]=ho.x,s[8]=Nn.x,s[1]=ki.y,s[5]=ho.y,s[9]=Nn.y,s[2]=ki.z,s[6]=ho.z,s[10]=Nn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],y=i[2],v=i[6],g=i[10],p=i[14],C=i[3],b=i[7],P=i[11],R=i[15],F=s[0],L=s[4],k=s[8],tt=s[12],w=s[1],D=s[5],et=s[9],it=s[13],U=s[2],X=s[6],j=s[10],N=s[14],V=s[3],Z=s[7],rt=s[11],ct=s[15];return r[0]=a*F+o*w+h*U+c*V,r[4]=a*L+o*D+h*X+c*Z,r[8]=a*k+o*et+h*j+c*rt,r[12]=a*tt+o*it+h*N+c*ct,r[1]=u*F+d*w+f*U+m*V,r[5]=u*L+d*D+f*X+m*Z,r[9]=u*k+d*et+f*j+m*rt,r[13]=u*tt+d*it+f*N+m*ct,r[2]=y*F+v*w+g*U+p*V,r[6]=y*L+v*D+g*X+p*Z,r[10]=y*k+v*et+g*j+p*rt,r[14]=y*tt+v*it+g*N+p*ct,r[3]=C*F+b*w+P*U+R*V,r[7]=C*L+b*D+P*X+R*Z,r[11]=C*k+b*et+P*j+R*rt,r[15]=C*tt+b*it+P*N+R*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],y=t[3],v=t[7],g=t[11],p=t[15];return y*(+r*h*d-s*c*d-r*o*f+i*c*f+s*o*m-i*h*m)+v*(+e*h*m-e*c*f+r*a*f-s*a*m+s*c*u-r*h*u)+g*(+e*c*d-e*o*m-r*a*d+i*a*m+r*o*u-i*c*u)+p*(-s*o*u-e*h*d+e*o*f+s*a*d-i*a*f+i*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],y=t[12],v=t[13],g=t[14],p=t[15],C=d*g*c-v*f*c+v*h*m-o*g*m-d*h*p+o*f*p,b=y*f*c-u*g*c-y*h*m+a*g*m+u*h*p-a*f*p,P=u*v*c-y*d*c+y*o*m-a*v*m-u*o*p+a*d*p,R=y*d*h-u*v*h-y*o*f+a*v*f+u*o*g-a*d*g,F=e*C+i*b+s*P+r*R;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/F;return t[0]=C*L,t[1]=(v*f*r-d*g*r-v*s*m+i*g*m+d*s*p-i*f*p)*L,t[2]=(o*g*r-v*h*r+v*s*c-i*g*c-o*s*p+i*h*p)*L,t[3]=(d*h*r-o*f*r-d*s*c+i*f*c+o*s*m-i*h*m)*L,t[4]=b*L,t[5]=(u*g*r-y*f*r+y*s*m-e*g*m-u*s*p+e*f*p)*L,t[6]=(y*h*r-a*g*r-y*s*c+e*g*c+a*s*p-e*h*p)*L,t[7]=(a*f*r-u*h*r+u*s*c-e*f*c-a*s*m+e*h*m)*L,t[8]=P*L,t[9]=(y*d*r-u*v*r-y*i*m+e*v*m+u*i*p-e*d*p)*L,t[10]=(a*v*r-y*o*r+y*i*c-e*v*c-a*i*p+e*o*p)*L,t[11]=(u*o*r-a*d*r-u*i*c+e*d*c+a*i*m-e*o*m)*L,t[12]=R*L,t[13]=(u*v*s-y*d*s+y*i*f-e*v*f-u*i*g+e*d*g)*L,t[14]=(y*o*s-a*v*s-y*i*h+e*v*h+a*i*g-e*o*g)*L,t[15]=(a*d*s-u*o*s+u*i*h-e*d*h-a*i*f+e*o*f)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*h,c*h+s*o,0,c*o+s*h,u*o+i,u*h-s*a,0,c*h-s*o,u*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,y=r*d,v=a*u,g=a*d,p=o*d,C=h*c,b=h*u,P=h*d,R=i.x,F=i.y,L=i.z;return s[0]=(1-(v+p))*R,s[1]=(m+P)*R,s[2]=(y-b)*R,s[3]=0,s[4]=(m-P)*F,s[5]=(1-(f+p))*F,s[6]=(g+C)*F,s[7]=0,s[8]=(y+b)*L,s[9]=(g-C)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Os.set(s[0],s[1],s[2]).length(),a=Os.set(s[4],s[5],s[6]).length(),o=Os.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ti.copy(this);let c=1/r,u=1/a,d=1/o;return ti.elements[0]*=c,ti.elements[1]*=c,ti.elements[2]*=c,ti.elements[4]*=u,ti.elements[5]*=u,ti.elements[6]*=u,ti.elements[8]*=d,ti.elements[9]*=d,ti.elements[10]*=d,e.setFromRotationMatrix(ti),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Fi){let h=this.elements,c=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(o===Fi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===No)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fi){let h=this.elements,c=1/(e-t),u=1/(i-s),d=1/(a-r),f=(e+t)*c,m=(i+s)*u,y,v;if(o===Fi)y=(a+r)*d,v=-2*d;else if(o===No)y=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*u,h[9]=0,h[13]=-m,h[2]=0,h[6]=0,h[10]=v,h[14]=-y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Os=new H,ti=new Oe,kf=new H(0,0,0),Hf=new H(1,1,1),ki=new H,ho=new H,Nn=new H,hh=new Oe,uh=new mi,gi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Cn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Cn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Cn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Cn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Cn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Cn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return hh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(hh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return uh.setFromEuler(this),this.setFromQuaternion(uh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};gi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,dh=new H,ks=new mi,bi=new Oe,uo=new H,Cr=new H,Vf=new H,Wf=new mi,fh=new H(1,0,0),ph=new H(0,1,0),mh=new H(0,0,1),Xf={type:"added"},Yf={type:"removed"},Na={type:"childadded",child:null},Ua={type:"childremoved",child:null},mn=class n extends Ji{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Zi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new gi,i=new mi,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Oe},normalMatrix:{value:new ae}}),this.matrix=new Oe,this.matrixWorld=new Oe,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.multiply(ks),this}rotateOnWorldAxis(t,e){return ks.setFromAxisAngle(t,e),this.quaternion.premultiply(ks),this}rotateX(t){return this.rotateOnAxis(fh,t)}rotateY(t){return this.rotateOnAxis(ph,t)}rotateZ(t){return this.rotateOnAxis(mh,t)}translateOnAxis(t,e){return dh.copy(t).applyQuaternion(this.quaternion),this.position.add(dh.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(fh,t)}translateY(t){return this.translateOnAxis(ph,t)}translateZ(t){return this.translateOnAxis(mh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?uo.copy(t):uo.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Cr,uo,this.up):bi.lookAt(uo,Cr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),ks.setFromRotationMatrix(bi),this.quaternion.premultiply(ks.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Xf),Na.child=t,this.dispatchEvent(Na),Na.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Yf),Ua.child=t,this.dispatchEvent(Ua),Ua.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Vf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,Wf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let h=[];for(let c in o){let u=o[c];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};mn.DEFAULT_UP=new H(0,1,0);mn.DEFAULT_MATRIX_AUTO_UPDATE=!0;mn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ei=new H,Si=new H,Ba=new H,wi=new H,Hs=new H,Gs=new H,gh=new H,Oa=new H,ka=new H,Ha=new H,ps=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ei.subVectors(t,e),s.cross(ei);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ei.subVectors(s,e),Si.subVectors(i,e),Ba.subVectors(t,e);let a=ei.dot(ei),o=ei.dot(Si),h=ei.dot(Ba),c=Si.dot(Si),u=Si.dot(Ba),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*h-o*u)*f,y=(a*u-o*h)*f;return r.set(1-m-y,y,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,h){return this.getBarycoord(t,e,i,s,wi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,wi.x),h.addScaledVector(a,wi.y),h.addScaledVector(o,wi.z),h)}static isFrontFacing(t,e,i,s){return ei.subVectors(i,e),Si.subVectors(t,e),ei.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ei.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ei.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Hs.subVectors(s,i),Gs.subVectors(r,i),Oa.subVectors(t,i);let h=Hs.dot(Oa),c=Gs.dot(Oa);if(h<=0&&c<=0)return e.copy(i);ka.subVectors(t,s);let u=Hs.dot(ka),d=Gs.dot(ka);if(u>=0&&d<=u)return e.copy(s);let f=h*d-u*c;if(f<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(i).addScaledVector(Hs,a);Ha.subVectors(t,r);let m=Hs.dot(Ha),y=Gs.dot(Ha);if(y>=0&&m<=y)return e.copy(r);let v=m*c-h*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(i).addScaledVector(Gs,o);let g=u*y-m*d;if(g<=0&&d-u>=0&&m-y>=0)return gh.subVectors(r,s),o=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(gh,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Hs,a).addScaledVector(Gs,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},uu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Hi={h:0,s:0,l:0},fo={h:0,s:0,l:0};function Ga(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Vt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ye){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ee.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Ee.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ee.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Ee.workingColorSpace){if(t=Lf(t,1),e=Cn(e,0,1),i=Cn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Ga(a,r,t+1/3),this.g=Ga(a,r,t),this.b=Ga(a,r,t-1/3)}return Ee.toWorkingColorSpace(this,s),this}setStyle(t,e=Ye){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ye){let i=uu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=ir(t.r),this.g=ir(t.g),this.b=ir(t.b),this}copyLinearToSRGB(t){return this.r=Ca(t.r),this.g=Ca(t.g),this.b=Ca(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ye){return Ee.fromWorkingColorSpace(pn.copy(this),t),Math.round(Cn(pn.r*255,0,255))*65536+Math.round(Cn(pn.g*255,0,255))*256+Math.round(Cn(pn.b*255,0,255))}getHexString(t=Ye){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ee.workingColorSpace){Ee.fromWorkingColorSpace(pn.copy(this),e);let i=pn.r,s=pn.g,r=pn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),h,c,u=(o+a)/2;if(o===a)h=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-i)/d+2;break;case r:h=(i-s)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=Ee.workingColorSpace){return Ee.fromWorkingColorSpace(pn.copy(this),e),t.r=pn.r,t.g=pn.g,t.b=pn.b,t}getStyle(t=Ye){Ee.fromWorkingColorSpace(pn.copy(this),t);let e=pn.r,i=pn.g,s=pn.b;return t!==Ye?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Hi),this.setHSL(Hi.h+t,Hi.s+e,Hi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Hi),t.getHSL(fo);let i=Aa(Hi.h,fo.h,e),s=Aa(Hi.s,fo.s,e),r=Aa(Hi.l,fo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},pn=new Vt;Vt.NAMES=uu;var qf=0,Ki=class extends Ji{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:qf++}),this.uuid=Zi(),this.name="",this.type="Material",this.blending=nr,this.side=$i,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Qa,this.blendDst=tl,this.blendEquation=us,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=Ro,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ih,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ls,this.stencilZFail=Ls,this.stencilZPass=Ls,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==nr&&(i.blending=this.blending),this.side!==$i&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Qa&&(i.blendSrc=this.blendSrc),this.blendDst!==tl&&(i.blendDst=this.blendDst),this.blendEquation!==us&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Ro&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ih&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ls&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ls&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ls&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},qn=class extends Ki{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var We=new H,po=new $t,an=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=rl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return hu("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)po.fromBufferAttribute(this,e),po.applyMatrix3(t),this.setXY(e,po.x,po.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix3(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyMatrix4(t),this.setXYZ(e,We.x,We.y,We.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.applyNormalMatrix(t),this.setXYZ(e,We.x,We.y,We.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)We.fromBufferAttribute(this,e),We.transformDirection(t),this.setXYZ(e,We.x,We.y,We.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==rl&&(t.usage=this.usage),t}};var Go=class extends an{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Vo=class extends an{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Bn=class extends an{constructor(t,e,i){super(new Float32Array(t),e,i)}},Zf=0,Yn=new Oe,Va=new mn,Vs=new H,Un=new xs,Fr=new xs,nn=new H,ri=class n extends Ji{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Zf++}),this.uuid=Zi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(cu(t)?Vo:Go)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ae().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Yn.makeRotationFromQuaternion(t),this.applyMatrix4(Yn),this}rotateX(t){return Yn.makeRotationX(t),this.applyMatrix4(Yn),this}rotateY(t){return Yn.makeRotationY(t),this.applyMatrix4(Yn),this}rotateZ(t){return Yn.makeRotationZ(t),this.applyMatrix4(Yn),this}translate(t,e,i){return Yn.makeTranslation(t,e,i),this.applyMatrix4(Yn),this}scale(t,e,i){return Yn.makeScale(t,e,i),this.applyMatrix4(Yn),this}lookAt(t){return Va.lookAt(t),Va.updateMatrix(),this.applyMatrix4(Va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Bn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Un.setFromBufferAttribute(r),this.morphTargetsRelative?(nn.addVectors(this.boundingBox.min,Un.min),this.boundingBox.expandByPoint(nn),nn.addVectors(this.boundingBox.max,Un.max),this.boundingBox.expandByPoint(nn)):(this.boundingBox.expandByPoint(Un.min),this.boundingBox.expandByPoint(Un.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Un.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(nn.addVectors(Un.min,Fr.min),Un.expandByPoint(nn),nn.addVectors(Un.max,Fr.max),Un.expandByPoint(nn)):(Un.expandByPoint(Fr.min),Un.expandByPoint(Fr.max))}Un.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)nn.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(nn));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)nn.fromBufferAttribute(o,c),h&&(Vs.fromBufferAttribute(t,c),nn.add(Vs)),s=Math.max(s,i.distanceToSquared(nn))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new an(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let k=0;k<i.count;k++)o[k]=new H,h[k]=new H;let c=new H,u=new H,d=new H,f=new $t,m=new $t,y=new $t,v=new H,g=new H;function p(k,tt,w){c.fromBufferAttribute(i,k),u.fromBufferAttribute(i,tt),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,tt),y.fromBufferAttribute(r,w),u.sub(c),d.sub(c),m.sub(f),y.sub(f);let D=1/(m.x*y.y-y.x*m.y);isFinite(D)&&(v.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(D),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(D),o[k].add(v),o[tt].add(v),o[w].add(v),h[k].add(g),h[tt].add(g),h[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,tt=C.length;k<tt;++k){let w=C[k],D=w.start,et=w.count;for(let it=D,U=D+et;it<U;it+=3)p(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let b=new H,P=new H,R=new H,F=new H;function L(k){R.fromBufferAttribute(s,k),F.copy(R);let tt=o[k];b.copy(tt),b.sub(R.multiplyScalar(R.dot(tt))).normalize(),P.crossVectors(F,tt);let D=P.dot(h[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,D)}for(let k=0,tt=C.length;k<tt;++k){let w=C[k],D=w.start,et=w.count;for(let it=D,U=D+et;it<U;it+=3)L(t.getX(it+0)),L(t.getX(it+1)),L(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new an(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,h=new H,c=new H,u=new H,d=new H;if(t)for(let f=0,m=t.count;f<m;f+=3){let y=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),h.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)nn.fromBufferAttribute(t,e),nn.normalize(),t.setXYZ(e,nn.x,nn.y,nn.z)}toNonIndexed(){function t(o,h){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(h.length*u),m=0,y=0;for(let v=0,g=h.length;v<g;v++){o.isInterleavedBufferAttribute?m=h[v]*o.data.stride+o.offset:m=h[v]*u;for(let p=0;p<u;p++)f[y++]=c[m++]}return new an(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=t(f,i);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},xh=new Oe,os=new Ho,mo=new zr,_h=new H,Ws=new H,Xs=new H,Ys=new H,Wa=new H,go=new H,xo=new $t,_o=new $t,yo=new $t,yh=new H,vh=new H,Mh=new H,vo=new H,Mo=new H,Ne=class extends mn{constructor(t=new ri,e=new qn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){go.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=o[h],d=r[h];u!==0&&(Wa.fromBufferAttribute(d,t),a?go.addScaledVector(Wa,u):go.addScaledVector(Wa.sub(e),u))}e.add(go)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),mo.copy(i.boundingSphere),mo.applyMatrix4(r),os.copy(t.ray).recast(t.near),!(mo.containsPoint(os.origin)===!1&&(os.intersectSphere(mo,_h)===null||os.origin.distanceToSquared(_h)>(t.far-t.near)**2))&&(xh.copy(r).invert(),os.copy(t.ray).applyMatrix4(xh),!(i.boundingBox!==null&&os.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,os)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=o.getX(P),L=o.getX(P+1),k=o.getX(P+2);s=Eo(this,p,t,i,c,u,d,F,L,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=o.getX(g),b=o.getX(g+1),P=o.getX(g+2);s=Eo(this,a,t,i,c,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=P,L=P+1,k=P+2;s=Eo(this,p,t,i,c,u,d,F,L,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=g,b=g+1,P=g+2;s=Eo(this,a,t,i,c,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function $f(n,t,e,i,s,r,a,o){let h;if(t.side===Fn?h=i.intersectTriangle(a,r,s,!0,o):h=i.intersectTriangle(s,r,a,t.side===$i,o),h===null)return null;Mo.copy(o),Mo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(Mo);return c<e.near||c>e.far?null:{distance:c,point:Mo.clone(),object:n}}function Eo(n,t,e,i,s,r,a,o,h,c){n.getVertexPosition(o,Ws),n.getVertexPosition(h,Xs),n.getVertexPosition(c,Ys);let u=$f(n,t,e,i,Ws,Xs,Ys,vo);if(u){s&&(xo.fromBufferAttribute(s,o),_o.fromBufferAttribute(s,h),yo.fromBufferAttribute(s,c),u.uv=ps.getInterpolation(vo,Ws,Xs,Ys,xo,_o,yo,new $t)),r&&(xo.fromBufferAttribute(r,o),_o.fromBufferAttribute(r,h),yo.fromBufferAttribute(r,c),u.uv1=ps.getInterpolation(vo,Ws,Xs,Ys,xo,_o,yo,new $t)),a&&(yh.fromBufferAttribute(a,o),vh.fromBufferAttribute(a,h),Mh.fromBufferAttribute(a,c),u.normal=ps.getInterpolation(vo,Ws,Xs,Ys,yh,vh,Mh,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:h,c,normal:new H,materialIndex:0};ps.getNormal(Ws,Xs,Ys,d.normal),u.face=d}return u}var Rn=class n extends ri{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],u=[],d=[],f=0,m=0;y("z","y","x",-1,-1,i,e,t,a,r,0),y("z","y","x",1,-1,i,e,-t,a,r,1),y("x","z","y",1,1,t,i,e,s,a,2),y("x","z","y",1,-1,t,i,-e,s,a,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new Bn(c,3)),this.setAttribute("normal",new Bn(u,3)),this.setAttribute("uv",new Bn(d,2));function y(v,g,p,C,b,P,R,F,L,k,tt){let w=P/L,D=R/k,et=P/2,it=R/2,U=F/2,X=L+1,j=k+1,N=0,V=0,Z=new H;for(let rt=0;rt<j;rt++){let ct=rt*D-it;for(let gt=0;gt<X;gt++){let Ot=gt*w-et;Z[v]=Ot*C,Z[g]=ct*b,Z[p]=U,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=F>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(gt/L),d.push(1-rt/k),N+=1}}for(let rt=0;rt<k;rt++)for(let ct=0;ct<L;ct++){let gt=f+ct+X*rt,Ot=f+ct+X*(rt+1),K=f+(ct+1)+X*(rt+1),st=f+(ct+1)+X*rt;h.push(gt,Ot,st),h.push(Ot,K,st),V+=6}o.addGroup(m,V,tt),m+=V,f+=N}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function lr(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function wn(n){let t={};for(let e=0;e<n.length;e++){let i=lr(n[e]);for(let s in i)t[s]=i[s]}return t}function Jf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function du(n){return n.getRenderTarget()===null?n.outputColorSpace:Ee.workingColorSpace}var Kf={clone:lr,merge:wn},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,xi=class extends Ki{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=lr(t.uniforms),this.uniformsGroups=Jf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Wo=class extends mn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Oe,this.projectionMatrix=new Oe,this.projectionMatrixInverse=new Oe,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gi=new H,Eh=new $t,bh=new $t,An=class extends Wo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=al*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(wa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return al*2*Math.atan(Math.tan(wa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Gi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z),Gi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Gi.x,Gi.y).multiplyScalar(-t/Gi.z)}getViewSize(t,e){return this.getViewBounds(t,Eh,bh),e.subVectors(bh,Eh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(wa*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*i/c,s*=a.width/h,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},qs=-90,Zs=1,ul=class extends mn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new An(qs,Zs,t,e);s.layers=this.layers,this.add(s);let r=new An(qs,Zs,t,e);r.layers=this.layers,this.add(r);let a=new An(qs,Zs,t,e);a.layers=this.layers,this.add(a);let o=new An(qs,Zs,t,e);o.layers=this.layers,this.add(o);let h=new An(qs,Zs,t,e);h.layers=this.layers,this.add(h);let c=new An(qs,Zs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===No)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},Xo=class extends On{constructor(t,e,i,s,r,a,o,h,c,u){t=t!==void 0?t:[],e=e!==void 0?e:rr,super(t,e,i,s,r,a,o,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},dl=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new Xo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Tn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Rn(5,5,5),r=new xi({name:"CubemapFromEquirect",uniforms:lr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Fn,blending:Xi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===fs&&(e.minFilter=Tn),new ul(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Xa=new H,tp=new H,ep=new ae,ni=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Xa.subVectors(i,e).cross(tp.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Xa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||ep.getNormalMatrix(t),s=this.coplanarPoint(Xa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},as=new zr,bo=new H,Ur=class{constructor(t=new ni,e=new ni,i=new ni,s=new ni,r=new ni,a=new ni){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],y=s[9],v=s[10],g=s[11],p=s[12],C=s[13],b=s[14],P=s[15];if(i[0].setComponents(h-r,f-c,g-m,P-p).normalize(),i[1].setComponents(h+r,f+c,g+m,P+p).normalize(),i[2].setComponents(h+a,f+u,g+y,P+C).normalize(),i[3].setComponents(h-a,f-u,g-y,P-C).normalize(),i[4].setComponents(h-o,f-d,g-v,P-b).normalize(),e===Fi)i[5].setComponents(h+o,f+d,g+v,P+b).normalize();else if(e===No)i[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),as.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),as.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(as)}intersectsSprite(t){return as.center.set(0,0,0),as.radius=.7071067811865476,as.applyMatrix4(t.matrixWorld),this.intersectsSphere(as)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(bo.x=s.normal.x>0?t.max.x:t.min.x,bo.y=s.normal.y>0?t.max.y:t.min.y,bo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(bo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function fu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function np(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let d=c.array,f=c.usage,m=d.byteLength,y=n.createBuffer();n.bindBuffer(u,y),n.bufferData(u,d,f),c.onUploadCallback();let v;if(d instanceof Float32Array)v=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=n.SHORT;else if(d instanceof Uint32Array)v=n.UNSIGNED_INT;else if(d instanceof Int32Array)v=n.INT;else if(d instanceof Int8Array)v=n.BYTE;else if(d instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,d){let f=u.array,m=u._updateRange,y=u.updateRanges;if(n.bindBuffer(d,c),m.count===-1&&y.length===0&&n.bufferSubData(d,0,f),y.length!==0){for(let v=0,g=y.length;v<g;v++){let p=y[v];e?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function h(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:h}}var cr=class n extends ri{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(s),c=o+1,u=h+1,d=t/o,f=e/h,m=[],y=[],v=[],g=[];for(let p=0;p<u;p++){let C=p*f-a;for(let b=0;b<c;b++){let P=b*d-r;y.push(P,-C,0),v.push(0,0,1),g.push(b/o),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let C=0;C<o;C++){let b=C+c*p,P=C+c*(p+1),R=C+1+c*(p+1),F=C+1+c*p;m.push(b,P,F),m.push(P,R,F)}this.setIndex(m),this.setAttribute("position",new Bn(y,3)),this.setAttribute("normal",new Bn(v,3)),this.setAttribute("uv",new Bn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ip=`#ifdef USE_ALPHAHASH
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
}`,oe={alphahash_fragment:ip,alphahash_pars_fragment:sp,alphamap_fragment:rp,alphamap_pars_fragment:op,alphatest_fragment:ap,alphatest_pars_fragment:lp,aomap_fragment:cp,aomap_pars_fragment:hp,batching_pars_vertex:up,batching_vertex:dp,begin_vertex:fp,beginnormal_vertex:pp,bsdfs:mp,iridescence_fragment:gp,bumpmap_pars_fragment:xp,clipping_planes_fragment:_p,clipping_planes_pars_fragment:yp,clipping_planes_pars_vertex:vp,clipping_planes_vertex:Mp,color_fragment:Ep,color_pars_fragment:bp,color_pars_vertex:Sp,color_vertex:wp,common:Ap,cube_uv_reflection_fragment:Tp,defaultnormal_vertex:Cp,displacementmap_pars_vertex:Fp,displacementmap_vertex:Rp,emissivemap_fragment:Pp,emissivemap_pars_fragment:Dp,colorspace_fragment:Ip,colorspace_pars_fragment:Lp,envmap_fragment:zp,envmap_common_pars_fragment:Np,envmap_pars_fragment:Up,envmap_pars_vertex:Bp,envmap_physical_pars_fragment:Jp,envmap_vertex:Op,fog_vertex:kp,fog_pars_vertex:Hp,fog_fragment:Gp,fog_pars_fragment:Vp,gradientmap_pars_fragment:Wp,lightmap_fragment:Xp,lightmap_pars_fragment:Yp,lights_lambert_fragment:qp,lights_lambert_pars_fragment:Zp,lights_pars_begin:$p,lights_toon_fragment:Kp,lights_toon_pars_fragment:jp,lights_phong_fragment:Qp,lights_phong_pars_fragment:tm,lights_physical_fragment:em,lights_physical_pars_fragment:nm,lights_fragment_begin:im,lights_fragment_maps:sm,lights_fragment_end:rm,logdepthbuf_fragment:om,logdepthbuf_pars_fragment:am,logdepthbuf_pars_vertex:lm,logdepthbuf_vertex:cm,map_fragment:hm,map_pars_fragment:um,map_particle_fragment:dm,map_particle_pars_fragment:fm,metalnessmap_fragment:pm,metalnessmap_pars_fragment:mm,morphinstance_vertex:gm,morphcolor_vertex:xm,morphnormal_vertex:_m,morphtarget_pars_vertex:ym,morphtarget_vertex:vm,normal_fragment_begin:Mm,normal_fragment_maps:Em,normal_pars_fragment:bm,normal_pars_vertex:Sm,normal_vertex:wm,normalmap_pars_fragment:Am,clearcoat_normal_fragment_begin:Tm,clearcoat_normal_fragment_maps:Cm,clearcoat_pars_fragment:Fm,iridescence_pars_fragment:Rm,opaque_fragment:Pm,packing:Dm,premultiplied_alpha_fragment:Im,project_vertex:Lm,dithering_fragment:zm,dithering_pars_fragment:Nm,roughnessmap_fragment:Um,roughnessmap_pars_fragment:Bm,shadowmap_pars_fragment:Om,shadowmap_pars_vertex:km,shadowmap_vertex:Hm,shadowmask_pars_fragment:Gm,skinbase_vertex:Vm,skinning_pars_vertex:Wm,skinning_vertex:Xm,skinnormal_vertex:Ym,specularmap_fragment:qm,specularmap_pars_fragment:Zm,tonemapping_fragment:$m,tonemapping_pars_fragment:Jm,transmission_fragment:Km,transmission_pars_fragment:jm,uv_pars_fragment:Qm,uv_pars_vertex:t0,uv_vertex:e0,worldpos_vertex:n0,background_vert:i0,background_frag:s0,backgroundCube_vert:r0,backgroundCube_frag:o0,cube_vert:a0,cube_frag:l0,depth_vert:c0,depth_frag:h0,distanceRGBA_vert:u0,distanceRGBA_frag:d0,equirect_vert:f0,equirect_frag:p0,linedashed_vert:m0,linedashed_frag:g0,meshbasic_vert:x0,meshbasic_frag:_0,meshlambert_vert:y0,meshlambert_frag:v0,meshmatcap_vert:M0,meshmatcap_frag:E0,meshnormal_vert:b0,meshnormal_frag:S0,meshphong_vert:w0,meshphong_frag:A0,meshphysical_vert:T0,meshphysical_frag:C0,meshtoon_vert:F0,meshtoon_frag:R0,points_vert:P0,points_frag:D0,shadow_vert:I0,shadow_frag:L0,sprite_vert:z0,sprite_frag:N0},pt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ae}},envmap:{envMap:{value:null},envMapRotation:{value:new ae},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ae}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ae}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ae},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ae},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ae},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ae}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ae}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ae}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0},uvTransform:{value:new ae}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ae},alphaMap:{value:null},alphaMapTransform:{value:new ae},alphaTest:{value:0}}},fi={basic:{uniforms:wn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.fog]),vertexShader:oe.meshbasic_vert,fragmentShader:oe.meshbasic_frag},lambert:{uniforms:wn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:oe.meshlambert_vert,fragmentShader:oe.meshlambert_frag},phong:{uniforms:wn([pt.common,pt.specularmap,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:oe.meshphong_vert,fragmentShader:oe.meshphong_frag},standard:{uniforms:wn([pt.common,pt.envmap,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.roughnessmap,pt.metalnessmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag},toon:{uniforms:wn([pt.common,pt.aomap,pt.lightmap,pt.emissivemap,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.gradientmap,pt.fog,pt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:oe.meshtoon_vert,fragmentShader:oe.meshtoon_frag},matcap:{uniforms:wn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,pt.fog,{matcap:{value:null}}]),vertexShader:oe.meshmatcap_vert,fragmentShader:oe.meshmatcap_frag},points:{uniforms:wn([pt.points,pt.fog]),vertexShader:oe.points_vert,fragmentShader:oe.points_frag},dashed:{uniforms:wn([pt.common,pt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:oe.linedashed_vert,fragmentShader:oe.linedashed_frag},depth:{uniforms:wn([pt.common,pt.displacementmap]),vertexShader:oe.depth_vert,fragmentShader:oe.depth_frag},normal:{uniforms:wn([pt.common,pt.bumpmap,pt.normalmap,pt.displacementmap,{opacity:{value:1}}]),vertexShader:oe.meshnormal_vert,fragmentShader:oe.meshnormal_frag},sprite:{uniforms:wn([pt.sprite,pt.fog]),vertexShader:oe.sprite_vert,fragmentShader:oe.sprite_frag},background:{uniforms:{uvTransform:{value:new ae},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:oe.background_vert,fragmentShader:oe.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ae}},vertexShader:oe.backgroundCube_vert,fragmentShader:oe.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:oe.cube_vert,fragmentShader:oe.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:oe.equirect_vert,fragmentShader:oe.equirect_frag},distanceRGBA:{uniforms:wn([pt.common,pt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:oe.distanceRGBA_vert,fragmentShader:oe.distanceRGBA_frag},shadow:{uniforms:wn([pt.lights,pt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:oe.shadow_vert,fragmentShader:oe.shadow_frag}};fi.physical={uniforms:wn([fi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ae},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ae},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ae},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ae},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ae},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ae},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ae},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ae},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ae},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ae},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ae},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ae}}]),vertexShader:oe.meshphysical_vert,fragmentShader:oe.meshphysical_frag};var So={r:0,b:0,g:0},ls=new gi,U0=new Oe;function B0(n,t,e,i,s,r,a){let o=new Vt(0),h=r===!0?0:1,c,u,d=null,f=0,m=null;function y(g,p){let C=!1,b=p.isScene===!0?p.background:null;b&&b.isTexture&&(b=(p.backgroundBlurriness>0?e:t).get(b)),b===null?v(o,h):b&&b.isColor&&(v(b,1),C=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),b&&(b.isCubeTexture||b.mapping===ia)?(u===void 0&&(u=new Ne(new Rn(1,1,1),new xi({name:"BackgroundCubeMaterial",uniforms:lr(fi.backgroundCube.uniforms),vertexShader:fi.backgroundCube.vertexShader,fragmentShader:fi.backgroundCube.fragmentShader,side:Fn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),ls.copy(p.backgroundRotation),ls.x*=-1,ls.y*=-1,ls.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(ls.y*=-1,ls.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(U0.makeRotationFromEuler(ls)),u.material.toneMapped=Ee.getTransfer(b.colorSpace)!==Pe,(d!==b||f!==b.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ne(new cr(2,2),new xi({name:"BackgroundMaterial",uniforms:lr(fi.background.uniforms),vertexShader:fi.background.vertexShader,fragmentShader:fi.background.fragmentShader,side:$i,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Ee.getTransfer(b.colorSpace)!==Pe,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,p){g.getRGB(So,du(n)),i.buffers.color.setClear(So.r,So.g,So.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),h=p,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,v(o,h)},render:y}}function O0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},h=g(null),c=h,u=!1;function d(U,X,j,N,V){let Z=!1;if(a){let rt=v(N,j,X);c!==rt&&(c=rt,m(c.object)),Z=p(U,N,j,V),Z&&C(U,N,j,V)}else{let rt=X.wireframe===!0;(c.geometry!==N.id||c.program!==j.id||c.wireframe!==rt)&&(c.geometry=N.id,c.program=j.id,c.wireframe=rt,Z=!0)}V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||u)&&(u=!1,k(U,X,j,N),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(U){return i.isWebGL2?n.bindVertexArray(U):r.bindVertexArrayOES(U)}function y(U){return i.isWebGL2?n.deleteVertexArray(U):r.deleteVertexArrayOES(U)}function v(U,X,j){let N=j.wireframe===!0,V=o[U.id];V===void 0&&(V={},o[U.id]=V);let Z=V[X.id];Z===void 0&&(Z={},V[X.id]=Z);let rt=Z[N];return rt===void 0&&(rt=g(f()),Z[N]=rt),rt}function g(U){let X=[],j=[],N=[];for(let V=0;V<s;V++)X[V]=0,j[V]=0,N[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:j,attributeDivisors:N,object:U,attributes:{},index:null}}function p(U,X,j,N){let V=c.attributes,Z=X.attributes,rt=0,ct=j.getAttributes();for(let gt in ct)if(ct[gt].location>=0){let K=V[gt],st=Z[gt];if(st===void 0&&(gt==="instanceMatrix"&&U.instanceMatrix&&(st=U.instanceMatrix),gt==="instanceColor"&&U.instanceColor&&(st=U.instanceColor)),K===void 0||K.attribute!==st||st&&K.data!==st.data)return!0;rt++}return c.attributesNum!==rt||c.index!==N}function C(U,X,j,N){let V={},Z=X.attributes,rt=0,ct=j.getAttributes();for(let gt in ct)if(ct[gt].location>=0){let K=Z[gt];K===void 0&&(gt==="instanceMatrix"&&U.instanceMatrix&&(K=U.instanceMatrix),gt==="instanceColor"&&U.instanceColor&&(K=U.instanceColor));let st={};st.attribute=K,K&&K.data&&(st.data=K.data),V[gt]=st,rt++}c.attributes=V,c.attributesNum=rt,c.index=N}function b(){let U=c.newAttributes;for(let X=0,j=U.length;X<j;X++)U[X]=0}function P(U){R(U,0)}function R(U,X){let j=c.newAttributes,N=c.enabledAttributes,V=c.attributeDivisors;j[U]=1,N[U]===0&&(n.enableVertexAttribArray(U),N[U]=1),V[U]!==X&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](U,X),V[U]=X)}function F(){let U=c.newAttributes,X=c.enabledAttributes;for(let j=0,N=X.length;j<N;j++)X[j]!==U[j]&&(n.disableVertexAttribArray(j),X[j]=0)}function L(U,X,j,N,V,Z,rt){rt===!0?n.vertexAttribIPointer(U,X,j,V,Z):n.vertexAttribPointer(U,X,j,N,V,Z)}function k(U,X,j,N){if(i.isWebGL2===!1&&(U.isInstancedMesh||N.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let V=N.attributes,Z=j.getAttributes(),rt=X.defaultAttributeValues;for(let ct in Z){let gt=Z[ct];if(gt.location>=0){let Ot=V[ct];if(Ot===void 0&&(ct==="instanceMatrix"&&U.instanceMatrix&&(Ot=U.instanceMatrix),ct==="instanceColor"&&U.instanceColor&&(Ot=U.instanceColor)),Ot!==void 0){let K=Ot.normalized,st=Ot.itemSize,Mt=e.get(Ot);if(Mt===void 0)continue;let Lt=Mt.buffer,Dt=Mt.type,yt=Mt.bytesPerElement,pe=i.isWebGL2===!0&&(Dt===n.INT||Dt===n.UNSIGNED_INT||Ot.gpuType===tu);if(Ot.isInterleavedBufferAttribute){let Ht=Ot.data,G=Ht.stride,Be=Ot.offset;if(Ht.isInstancedInterleavedBuffer){for(let Ut=0;Ut<gt.locationSize;Ut++)R(gt.location+Ut,Ht.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Ut=0;Ut<gt.locationSize;Ut++)P(gt.location+Ut);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Ut=0;Ut<gt.locationSize;Ut++)L(gt.location+Ut,st/gt.locationSize,Dt,K,G*yt,(Be+st/gt.locationSize*Ut)*yt,pe)}else{if(Ot.isInstancedBufferAttribute){for(let Ht=0;Ht<gt.locationSize;Ht++)R(gt.location+Ht,Ot.meshPerAttribute);U.isInstancedMesh!==!0&&N._maxInstanceCount===void 0&&(N._maxInstanceCount=Ot.meshPerAttribute*Ot.count)}else for(let Ht=0;Ht<gt.locationSize;Ht++)P(gt.location+Ht);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Ht=0;Ht<gt.locationSize;Ht++)L(gt.location+Ht,st/gt.locationSize,Dt,K,st*yt,st/gt.locationSize*Ht*yt,pe)}}else if(rt!==void 0){let K=rt[ct];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(gt.location,K);break;case 3:n.vertexAttrib3fv(gt.location,K);break;case 4:n.vertexAttrib4fv(gt.location,K);break;default:n.vertexAttrib1fv(gt.location,K)}}}}F()}function tt(){et();for(let U in o){let X=o[U];for(let j in X){let N=X[j];for(let V in N)y(N[V].object),delete N[V];delete X[j]}delete o[U]}}function w(U){if(o[U.id]===void 0)return;let X=o[U.id];for(let j in X){let N=X[j];for(let V in N)y(N[V].object),delete N[V];delete X[j]}delete o[U.id]}function D(U){for(let X in o){let j=o[X];if(j[U.id]===void 0)continue;let N=j[U.id];for(let V in N)y(N[V].object),delete N[V];delete j[U.id]}}function et(){it(),u=!0,c!==h&&(c=h,m(c.object))}function it(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:d,reset:et,resetDefaultState:it,dispose:tt,releaseStatesOfGeometry:w,releaseStatesOfProgram:D,initAttributes:b,enableAttribute:P,disableUnusedAttributes:F}}function k0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,d){n.drawArrays(r,u,d),e.update(d,r,1)}function h(u,d,f){if(f===0)return;let m,y;if(s)m=n,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,d,f),e.update(d,r,f)}function c(u,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<f;y++)this.render(u[y],d[y]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,f);let y=0;for(let v=0;v<f;v++)y+=d[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function H0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,P=a||t.has("OES_texture_float"),R=b&&P,F=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:C,vertexTextures:b,floatFragmentTextures:P,floatVertexTextures:R,maxSamples:F}}function G0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ni,o=new ae,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let y=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let C=r?0:i,b=C*4,P=p.clippingState||null;h.value=P,P=u(y,f,b,m);for(let R=0;R!==b;++R)P[R]=e[R];p.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,m,y){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=h.value,y!==!0||g===null){let p=m+v*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,P=m;b!==v;++b,P+=4)a.copy(d[b]).applyMatrix4(C,o),a.normal.toArray(g,P),g[P+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function V0(n){let t=new WeakMap;function e(a,o){return o===el?a.mapping=rr:o===nl&&(a.mapping=or),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===el||o===nl)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new dl(h.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Yo=class extends Wo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,h=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},tr=4,Sh=[.125,.215,.35,.446,.526,.582],ds=20,Ya=new Yo,wh=new Vt,qa=null,Za=0,$a=0,hs=(1+Math.sqrt(5))/2,$s=1/hs,Ah=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,hs,$s),new H(0,hs,-$s),new H($s,0,hs),new H(-$s,0,hs),new H(hs,$s,0),new H(-hs,$s,0)],qo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Fh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Ch(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(qa,Za,$a),t.scissorTest=!1,wo(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===rr||t.mapping===or?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),qa=this._renderer.getRenderTarget(),Za=this._renderer.getActiveCubeFace(),$a=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Tn,minFilter:Tn,generateMipmaps:!1,type:Lr,format:si,colorSpace:ji,depthBuffer:!1},s=Th(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Th(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=W0(r)),this._blurMaterial=X0(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Ya)}_sceneToCubeUV(t,e,i,s){let o=new An(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(wh),u.toneMapping=Yi,u.autoClear=!1;let m=new qn({name:"PMREM.Background",side:Fn,depthWrite:!1,depthTest:!1}),y=new Ne(new Rn,m),v=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,v=!0):(m.color.copy(wh),v=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(o.up.set(0,h[p],0),o.lookAt(c[p],0,0)):C===1?(o.up.set(0,0,h[p]),o.lookAt(0,c[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;wo(s,C*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===rr||t.mapping===or;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Fh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Ch());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;wo(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,Ya)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ah[(s-1)%Ah.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ne(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*ds-1),v=r/y,g=isFinite(r)?1+Math.floor(u*v):ds;g>ds&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ds}`);let p=[],C=0;for(let L=0;L<ds;++L){let k=L/v,tt=Math.exp(-k*k/2);p.push(tt),L===0?C+=tt:L<g&&(C+=2*tt)}for(let L=0;L<p.length;L++)p[L]=p[L]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=y,f.mipInt.value=b-i;let P=this._sizeLods[s],R=3*P*(s>b-tr?s-b+tr:0),F=4*(this._cubeSize-P);wo(e,R,F,3*P,2*P),h.setRenderTarget(e),h.render(d,Ya)}};function W0(n){let t=[],e=[],i=[],s=n,r=n-tr+1+Sh.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>n-tr?h=Sh[a-n+tr-1]:a===0&&(h=0),i.push(h);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,y=6,v=3,g=2,p=1,C=new Float32Array(v*y*m),b=new Float32Array(g*y*m),P=new Float32Array(p*y*m);for(let F=0;F<m;F++){let L=F%3*2/3-1,k=F>2?0:-1,tt=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];C.set(tt,v*y*F),b.set(f,g*y*F);let w=[F,F,F,F,F,F];P.set(w,p*y*F)}let R=new ri;R.setAttribute("position",new an(C,v)),R.setAttribute("uv",new an(b,g)),R.setAttribute("faceIndex",new an(P,p)),t.push(R),s>tr&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Th(n,t,e){let i=new Ri(n,t,e);return i.texture.mapping=ia,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function wo(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function X0(n,t,e){let i=new Float32Array(ds),s=new H(0,1,0);return new xi({name:"SphericalGaussianBlur",defines:{n:ds,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Ch(){return new xi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Vl(),fragmentShader:`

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
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Fh(){return new xi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Xi,depthTest:!1,depthWrite:!1})}function Vl(){return`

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
	`}function Y0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,c=h===el||h===nl,u=h===rr||h===or;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new qo(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new qo(n));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let h=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&h++;return h===c}function r(o){let h=o.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function q0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function Z0(n,t,e,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);for(let y in f.morphAttributes){let v=f.morphAttributes[y];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function h(d){let f=d.attributes;for(let y in f)t.update(f[y],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let v=m[y];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let C=m.array;v=m.version;for(let b=0,P=C.length;b<P;b+=3){let R=C[b+0],F=C[b+1],L=C[b+2];f.push(R,F,F,L,L,R)}}else if(y!==void 0){let C=y.array;v=y.version;for(let b=0,P=C.length/3-1;b<P;b+=3){let R=b+0,F=b+1,L=b+2;f.push(R,F,F,L,L,R)}}else return;let g=new(cu(f)?Vo:Go)(f,1);g.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:u}}function $0(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,h;function c(m){o=m.type,h=m.bytesPerElement}function u(m,y){n.drawElements(r,y,o,m*h),e.update(y,r,1)}function d(m,y,v){if(v===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,y,o,m*h,v),e.update(y,r,v)}function f(m,y,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(m[p]/h,y[p]);else{g.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let p=0;for(let C=0;C<v;C++)p+=y[C];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function J0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function K0(n,t){return n[0]-t[0]}function j0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function Q0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new sn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function h(c,u,d){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let et=function(){w.dispose(),r.delete(u),u.removeEventListener("dispose",et)};v!==void 0&&v.texture.dispose();let g=u.morphAttributes.position!==void 0,p=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],F=0;g===!0&&(F=1),p===!0&&(F=2),C===!0&&(F=3);let L=u.attributes.position.count*F,k=1;L>t.maxTextureSize&&(k=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let tt=new Float32Array(L*k*4*y),w=new ko(tt,L,k,y);w.type=Ci,w.needsUpdate=!0;let D=F*4;for(let it=0;it<y;it++){let U=b[it],X=P[it],j=R[it],N=L*k*4*it;for(let V=0;V<U.count;V++){let Z=V*D;g===!0&&(a.fromBufferAttribute(U,V),tt[N+Z+0]=a.x,tt[N+Z+1]=a.y,tt[N+Z+2]=a.z,tt[N+Z+3]=0),p===!0&&(a.fromBufferAttribute(X,V),tt[N+Z+4]=a.x,tt[N+Z+5]=a.y,tt[N+Z+6]=a.z,tt[N+Z+7]=0),C===!0&&(a.fromBufferAttribute(j,V),tt[N+Z+8]=a.x,tt[N+Z+9]=a.y,tt[N+Z+10]=a.z,tt[N+Z+11]=j.itemSize===4?a.w:1)}}v={count:y,texture:w,size:new $t(L,k)},r.set(u,v),u.addEventListener("dispose",et)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let C=0;C<f.length;C++)g+=f[C];let p=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,y=i[u.id];if(y===void 0||y.length!==m){y=[];for(let b=0;b<m;b++)y[b]=[b,0];i[u.id]=y}for(let b=0;b<m;b++){let P=y[b];P[0]=b,P[1]=f[b]}y.sort(j0);for(let b=0;b<8;b++)b<m&&y[b][1]?(o[b][0]=y[b][0],o[b][1]=y[b][1]):(o[b][0]=Number.MAX_SAFE_INTEGER,o[b][1]=0);o.sort(K0);let v=u.morphAttributes.position,g=u.morphAttributes.normal,p=0;for(let b=0;b<8;b++){let P=o[b],R=P[0],F=P[1];R!==Number.MAX_SAFE_INTEGER&&F?(v&&u.getAttribute("morphTarget"+b)!==v[R]&&u.setAttribute("morphTarget"+b,v[R]),g&&u.getAttribute("morphNormal"+b)!==g[R]&&u.setAttribute("morphNormal"+b,g[R]),s[b]=F,p+=F):(v&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),g&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),s[b]=0)}let C=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",C),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:h}}function tg(n,t,e,i){let s=new WeakMap;function r(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Zo=class extends On{constructor(t,e,i,s,r,a,o,h,c,u){if(u=u!==void 0?u:gs,u!==gs&&u!==ar)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===gs&&(i=Wi),i===void 0&&u===ar&&(i=ms),super(null,s,r,a,o,h,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Xe,this.minFilter=h!==void 0?h:Xe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},pu=new On,mu=new Zo(1,1);mu.compareFunction=lu;var gu=new ko,xu=new hl,_u=new Xo,Rh=[],Ph=[],Dh=new Float32Array(16),Ih=new Float32Array(9),Lh=new Float32Array(4);function dr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Rh[s];if(r===void 0&&(r=new Float32Array(s),Rh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ke(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function je(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function ra(n,t){let e=Ph[t];e===void 0&&(e=new Int32Array(t),Ph[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function eg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function ng(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2fv(this.addr,t),je(e,t)}}function ig(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ke(e,t))return;n.uniform3fv(this.addr,t),je(e,t)}}function sg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4fv(this.addr,t),je(e,t)}}function rg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Lh.set(i),n.uniformMatrix2fv(this.addr,!1,Lh),je(e,i)}}function og(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Ih.set(i),n.uniformMatrix3fv(this.addr,!1,Ih),je(e,i)}}function ag(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ke(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),je(e,t)}else{if(Ke(e,i))return;Dh.set(i),n.uniformMatrix4fv(this.addr,!1,Dh),je(e,i)}}function lg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function cg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2iv(this.addr,t),je(e,t)}}function hg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3iv(this.addr,t),je(e,t)}}function ug(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4iv(this.addr,t),je(e,t)}}function dg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ke(e,t))return;n.uniform2uiv(this.addr,t),je(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ke(e,t))return;n.uniform3uiv(this.addr,t),je(e,t)}}function mg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ke(e,t))return;n.uniform4uiv(this.addr,t),je(e,t)}}function gg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?mu:pu;e.setTexture2D(t||r,s)}function xg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||xu,s)}function _g(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||_u,s)}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||gu,s)}function vg(n){switch(n){case 5126:return eg;case 35664:return ng;case 35665:return ig;case 35666:return sg;case 35674:return rg;case 35675:return og;case 35676:return ag;case 5124:case 35670:return lg;case 35667:case 35671:return cg;case 35668:case 35672:return hg;case 35669:case 35673:return ug;case 5125:return dg;case 36294:return fg;case 36295:return pg;case 36296:return mg;case 35678:case 36198:case 36298:case 36306:case 35682:return gg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return _g;case 36289:case 36303:case 36311:case 36292:return yg}}function Mg(n,t){n.uniform1fv(this.addr,t)}function Eg(n,t){let e=dr(t,this.size,2);n.uniform2fv(this.addr,e)}function bg(n,t){let e=dr(t,this.size,3);n.uniform3fv(this.addr,e)}function Sg(n,t){let e=dr(t,this.size,4);n.uniform4fv(this.addr,e)}function wg(n,t){let e=dr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Ag(n,t){let e=dr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Tg(n,t){let e=dr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Cg(n,t){n.uniform1iv(this.addr,t)}function Fg(n,t){n.uniform2iv(this.addr,t)}function Rg(n,t){n.uniform3iv(this.addr,t)}function Pg(n,t){n.uniform4iv(this.addr,t)}function Dg(n,t){n.uniform1uiv(this.addr,t)}function Ig(n,t){n.uniform2uiv(this.addr,t)}function Lg(n,t){n.uniform3uiv(this.addr,t)}function zg(n,t){n.uniform4uiv(this.addr,t)}function Ng(n,t,e){let i=this.cache,s=t.length,r=ra(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||pu,r[a])}function Ug(n,t,e){let i=this.cache,s=t.length,r=ra(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||xu,r[a])}function Bg(n,t,e){let i=this.cache,s=t.length,r=ra(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||_u,r[a])}function Og(n,t,e){let i=this.cache,s=t.length,r=ra(e,s);Ke(i,r)||(n.uniform1iv(this.addr,r),je(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||gu,r[a])}function kg(n){switch(n){case 5126:return Mg;case 35664:return Eg;case 35665:return bg;case 35666:return Sg;case 35674:return wg;case 35675:return Ag;case 35676:return Tg;case 5124:case 35670:return Cg;case 35667:case 35671:return Fg;case 35668:case 35672:return Rg;case 35669:case 35673:return Pg;case 5125:return Dg;case 36294:return Ig;case 36295:return Lg;case 36296:return zg;case 35678:case 36198:case 36298:case 36306:case 35682:return Ng;case 35679:case 36299:case 36307:return Ug;case 35680:case 36300:case 36308:case 36293:return Bg;case 36289:case 36303:case 36311:case 36292:return Og}}var fl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=vg(e.type)}},pl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=kg(e.type)}},ml=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ja=/(\w+)(\])?(\[|\.)?/g;function zh(n,t){n.seq.push(t),n.map[t.id]=t}function Hg(n,t,e){let i=n.name,s=i.length;for(Ja.lastIndex=0;;){let r=Ja.exec(i),a=Ja.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){zh(e,c===void 0?new fl(o,n,t):new pl(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new ml(o),zh(e,d)),e=d}}}var sr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Hg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Nh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Gg=37297,Vg=0;function Wg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Xg(n){let t=Ee.getPrimaries(Ee.workingColorSpace),e=Ee.getPrimaries(n),i;switch(t===e?i="":t===zo&&e===Lo?i="LinearDisplayP3ToLinearSRGB":t===Lo&&e===zo&&(i="LinearSRGBToLinearDisplayP3"),n){case ji:case sa:return[i,"LinearTransferOETF"];case Ye:case Gl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Uh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Wg(n.getShaderSource(t),a)}else return s}function Yg(n,t){let e=Xg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function qg(n,t){let e;switch(t){case cf:e="Linear";break;case hf:e="Reinhard";break;case uf:e="OptimizedCineon";break;case df:e="ACESFilmic";break;case pf:e="AgX";break;case mf:e="Neutral";break;case ff:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Zg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(er).join(`
`)}function $g(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(er).join(`
`)}function Jg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Kg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function er(n){return n!==""}function Bh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Oh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var jg=/^[ \t]*#include +<([\w\d./]+)>/gm;function gl(n){return n.replace(jg,tx)}var Qg=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function tx(n,t){let e=oe[t];if(e===void 0){let i=Qg.get(t);if(i!==void 0)e=oe[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return gl(e)}var ex=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function kh(n){return n.replace(ex,nx)}function nx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Hh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ix(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===jh?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Ol?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function sx(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case rr:case or:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function rx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case or:t="ENVMAP_MODE_REFRACTION";break}return t}function ox(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case kl:t="ENVMAP_BLENDING_MULTIPLY";break;case af:t="ENVMAP_BLENDING_MIX";break;case lf:t="ENVMAP_BLENDING_ADD";break}return t}function ax(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function lx(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=ix(e),c=sx(e),u=rx(e),d=ox(e),f=ax(e),m=e.isWebGL2?"":Zg(e),y=$g(e),v=Jg(r),g=s.createProgram(),p,C,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(er).join(`
`),p.length>0&&(p+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(er).join(`
`),C.length>0&&(C+=`
`)):(p=[Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(er).join(`
`),C=[m,Hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yi?"#define TONE_MAPPING":"",e.toneMapping!==Yi?oe.tonemapping_pars_fragment:"",e.toneMapping!==Yi?qg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",oe.colorspace_pars_fragment,Yg("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(er).join(`
`)),a=gl(a),a=Bh(a,e),a=Oh(a,e),o=gl(o),o=Bh(o,e),o=Oh(o,e),a=kh(a),o=kh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===sh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===sh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let P=b+p+a,R=b+C+o,F=Nh(s,s.VERTEX_SHADER,P),L=Nh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,F),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(et){if(n.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),U=s.getShaderInfoLog(F).trim(),X=s.getShaderInfoLog(L).trim(),j=!0,N=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,F,L);else{let V=Uh(s,F,"vertex"),Z=Uh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+et.name+`
Material Type: `+et.type+`

Program Info Log: `+it+`
`+V+`
`+Z)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(U===""||X==="")&&(N=!1);N&&(et.diagnostics={runnable:j,programLog:it,vertexShader:{log:U,prefix:p},fragmentShader:{log:X,prefix:C}})}s.deleteShader(F),s.deleteShader(L),tt=new sr(s,g),w=Kg(s,g)}let tt;this.getUniforms=function(){return tt===void 0&&k(this),tt};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let D=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=s.getProgramParameter(g,Gg)),D},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Vg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=F,this.fragmentShader=L,this}var cx=0,xl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new _l(t),e.set(t,i)),i}},_l=class{constructor(t){this.id=cx++,this.code=t,this.usedTimes=0}};function hx(n,t,e,i,s,r,a){let o=new Nr,h=new xl,c=new Set,u=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,y=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,D,et,it,U){let X=it.fog,j=U.geometry,N=w.isMeshStandardMaterial?it.environment:null,V=(w.isMeshStandardMaterial?e:t).get(w.envMap||N),Z=V&&V.mapping===ia?V.image.height:null,rt=v[w.type];w.precision!==null&&(y=s.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));let ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,gt=ct!==void 0?ct.length:0,Ot=0;j.morphAttributes.position!==void 0&&(Ot=1),j.morphAttributes.normal!==void 0&&(Ot=2),j.morphAttributes.color!==void 0&&(Ot=3);let K,st,Mt,Lt;if(rt){let ye=fi[rt];K=ye.vertexShader,st=ye.fragmentShader}else K=w.vertexShader,st=w.fragmentShader,h.update(w),Mt=h.getVertexShaderID(w),Lt=h.getFragmentShaderID(w);let Dt=n.getRenderTarget(),yt=U.isInstancedMesh===!0,pe=U.isBatchedMesh===!0,Ht=!!w.map,G=!!w.matcap,Be=!!V,Ut=!!w.aoMap,se=!!w.lightMap,It=!!w.bumpMap,he=!!w.normalMap,Wt=!!w.displacementMap,re=!!w.emissiveMap,Ie=!!w.metalnessMap,z=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,nt=w.iridescence>0,ut=w.sheen>0,lt=w.transmission>0,Xt=S&&!!w.anisotropyMap,Bt=Q&&!!w.clearcoatMap,ft=Q&&!!w.clearcoatNormalMap,_t=Q&&!!w.clearcoatRoughnessMap,Jt=nt&&!!w.iridescenceMap,dt=nt&&!!w.iridescenceThicknessMap,Le=ut&&!!w.sheenColorMap,le=ut&&!!w.sheenRoughnessMap,zt=!!w.specularMap,St=!!w.specularColorMap,bt=!!w.specularIntensityMap,ce=lt&&!!w.transmissionMap,Yt=lt&&!!w.thicknessMap,Se=!!w.gradientMap,B=!!w.alphaMap,xt=w.alphaTest>0,$=!!w.alphaHash,ht=!!w.extensions,mt=Yi;w.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(mt=n.toneMapping);let te={isWebGL2:d,shaderID:rt,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:st,defines:w.defines,customVertexShaderID:Mt,customFragmentShaderID:Lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:pe,instancing:yt,instancingColor:yt&&U.instanceColor!==null,instancingMorph:yt&&U.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:ji,alphaToCoverage:!!w.alphaToCoverage,map:Ht,matcap:G,envMap:Be,envMapMode:Be&&V.mapping,envMapCubeUVHeight:Z,aoMap:Ut,lightMap:se,bumpMap:It,normalMap:he,displacementMap:m&&Wt,emissiveMap:re,normalMapObjectSpace:he&&w.normalMapType===Af,normalMapTangentSpace:he&&w.normalMapType===au,metalnessMap:Ie,roughnessMap:z,anisotropy:S,anisotropyMap:Xt,clearcoat:Q,clearcoatMap:Bt,clearcoatNormalMap:ft,clearcoatRoughnessMap:_t,iridescence:nt,iridescenceMap:Jt,iridescenceThicknessMap:dt,sheen:ut,sheenColorMap:Le,sheenRoughnessMap:le,specularMap:zt,specularColorMap:St,specularIntensityMap:bt,transmission:lt,transmissionMap:ce,thicknessMap:Yt,gradientMap:Se,opaque:w.transparent===!1&&w.blending===nr&&w.alphaToCoverage===!1,alphaMap:B,alphaTest:xt,alphaHash:$,combine:w.combine,mapUv:Ht&&g(w.map.channel),aoMapUv:Ut&&g(w.aoMap.channel),lightMapUv:se&&g(w.lightMap.channel),bumpMapUv:It&&g(w.bumpMap.channel),normalMapUv:he&&g(w.normalMap.channel),displacementMapUv:Wt&&g(w.displacementMap.channel),emissiveMapUv:re&&g(w.emissiveMap.channel),metalnessMapUv:Ie&&g(w.metalnessMap.channel),roughnessMapUv:z&&g(w.roughnessMap.channel),anisotropyMapUv:Xt&&g(w.anisotropyMap.channel),clearcoatMapUv:Bt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:ft&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:_t&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:Jt&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:dt&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:le&&g(w.sheenRoughnessMap.channel),specularMapUv:zt&&g(w.specularMap.channel),specularColorMapUv:St&&g(w.specularColorMap.channel),specularIntensityMapUv:bt&&g(w.specularIntensityMap.channel),transmissionMapUv:ce&&g(w.transmissionMap.channel),thicknessMapUv:Yt&&g(w.thicknessMap.channel),alphaMapUv:B&&g(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(he||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!j.attributes.uv&&(Ht||B),fog:!!X,useFog:w.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:U.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:gt,morphTextureStride:Ot,numDirLights:D.directional.length,numPointLights:D.point.length,numSpotLights:D.spot.length,numSpotLightMaps:D.spotLightMap.length,numRectAreaLights:D.rectArea.length,numHemiLights:D.hemi.length,numDirLightShadows:D.directionalShadowMap.length,numPointLightShadows:D.pointShadowMap.length,numSpotLightShadows:D.spotShadowMap.length,numSpotLightShadowsWithMaps:D.numSpotLightShadowsWithMaps,numLightProbes:D.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&et.length>0,shadowMapType:n.shadowMap.type,toneMapping:mt,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ht&&w.map.isVideoTexture===!0&&Ee.getTransfer(w.map.colorSpace)===Pe,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ti,flipSided:w.side===Fn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:ht&&w.extensions.derivatives===!0,extensionFragDepth:ht&&w.extensions.fragDepth===!0,extensionDrawBuffers:ht&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:ht&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ht&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ht&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return te.vertexUv1s=c.has(1),te.vertexUv2s=c.has(2),te.vertexUv3s=c.has(3),c.clear(),te}function C(w){let D=[];if(w.shaderID?D.push(w.shaderID):(D.push(w.customVertexShaderID),D.push(w.customFragmentShaderID)),w.defines!==void 0)for(let et in w.defines)D.push(et),D.push(w.defines[et]);return w.isRawShaderMaterial===!1&&(b(D,w),P(D,w),D.push(n.outputColorSpace)),D.push(w.customProgramCacheKey),D.join()}function b(w,D){w.push(D.precision),w.push(D.outputColorSpace),w.push(D.envMapMode),w.push(D.envMapCubeUVHeight),w.push(D.mapUv),w.push(D.alphaMapUv),w.push(D.lightMapUv),w.push(D.aoMapUv),w.push(D.bumpMapUv),w.push(D.normalMapUv),w.push(D.displacementMapUv),w.push(D.emissiveMapUv),w.push(D.metalnessMapUv),w.push(D.roughnessMapUv),w.push(D.anisotropyMapUv),w.push(D.clearcoatMapUv),w.push(D.clearcoatNormalMapUv),w.push(D.clearcoatRoughnessMapUv),w.push(D.iridescenceMapUv),w.push(D.iridescenceThicknessMapUv),w.push(D.sheenColorMapUv),w.push(D.sheenRoughnessMapUv),w.push(D.specularMapUv),w.push(D.specularColorMapUv),w.push(D.specularIntensityMapUv),w.push(D.transmissionMapUv),w.push(D.thicknessMapUv),w.push(D.combine),w.push(D.fogExp2),w.push(D.sizeAttenuation),w.push(D.morphTargetsCount),w.push(D.morphAttributeCount),w.push(D.numDirLights),w.push(D.numPointLights),w.push(D.numSpotLights),w.push(D.numSpotLightMaps),w.push(D.numHemiLights),w.push(D.numRectAreaLights),w.push(D.numDirLightShadows),w.push(D.numPointLightShadows),w.push(D.numSpotLightShadows),w.push(D.numSpotLightShadowsWithMaps),w.push(D.numLightProbes),w.push(D.shadowMapType),w.push(D.toneMapping),w.push(D.numClippingPlanes),w.push(D.numClipIntersection),w.push(D.depthPacking)}function P(w,D){o.disableAll(),D.isWebGL2&&o.enable(0),D.supportsVertexTextures&&o.enable(1),D.instancing&&o.enable(2),D.instancingColor&&o.enable(3),D.instancingMorph&&o.enable(4),D.matcap&&o.enable(5),D.envMap&&o.enable(6),D.normalMapObjectSpace&&o.enable(7),D.normalMapTangentSpace&&o.enable(8),D.clearcoat&&o.enable(9),D.iridescence&&o.enable(10),D.alphaTest&&o.enable(11),D.vertexColors&&o.enable(12),D.vertexAlphas&&o.enable(13),D.vertexUv1s&&o.enable(14),D.vertexUv2s&&o.enable(15),D.vertexUv3s&&o.enable(16),D.vertexTangents&&o.enable(17),D.anisotropy&&o.enable(18),D.alphaHash&&o.enable(19),D.batching&&o.enable(20),w.push(o.mask),o.disableAll(),D.fog&&o.enable(0),D.useFog&&o.enable(1),D.flatShading&&o.enable(2),D.logarithmicDepthBuffer&&o.enable(3),D.skinning&&o.enable(4),D.morphTargets&&o.enable(5),D.morphNormals&&o.enable(6),D.morphColors&&o.enable(7),D.premultipliedAlpha&&o.enable(8),D.shadowMapEnabled&&o.enable(9),D.useLegacyLights&&o.enable(10),D.doubleSided&&o.enable(11),D.flipSided&&o.enable(12),D.useDepthPacking&&o.enable(13),D.dithering&&o.enable(14),D.transmission&&o.enable(15),D.sheen&&o.enable(16),D.opaque&&o.enable(17),D.pointsUvs&&o.enable(18),D.decodeVideoTexture&&o.enable(19),D.alphaToCoverage&&o.enable(20),w.push(o.mask)}function R(w){let D=v[w.type],et;if(D){let it=fi[D];et=Kf.clone(it.uniforms)}else et=w.uniforms;return et}function F(w,D){let et;for(let it=0,U=u.length;it<U;it++){let X=u[it];if(X.cacheKey===D){et=X,++et.usedTimes;break}}return et===void 0&&(et=new lx(n,D,w,r),u.push(et)),et}function L(w){if(--w.usedTimes===0){let D=u.indexOf(w);u[D]=u[u.length-1],u.pop(),w.destroy()}}function k(w){h.remove(w)}function tt(){h.dispose()}return{getParameters:p,getProgramCacheKey:C,getUniforms:R,acquireProgram:F,releaseProgram:L,releaseShaderCache:k,programs:u,dispose:tt}}function ux(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function dx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Gh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Vh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,m,y,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function h(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||dx),i.length>1&&i.sort(f||Gh),s.length>1&&s.sort(f||Gh)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function fx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Vh,n.set(i,[a])):s>=r.length?(a=new Vh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function px(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Vt};break;case"SpotLight":e={position:new H,direction:new H,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function mx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var gx=0;function xx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function _x(n,t){let e=new px,i=mx(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new H);let r=new H,a=new Oe,o=new Oe;function h(u,d){let f=0,m=0,y=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let v=0,g=0,p=0,C=0,b=0,P=0,R=0,F=0,L=0,k=0,tt=0;u.sort(xx);let w=d===!0?Math.PI:1;for(let et=0,it=u.length;et<it;et++){let U=u[et],X=U.color,j=U.intensity,N=U.distance,V=U.shadow&&U.shadow.map?U.shadow.map.texture:null;if(U.isAmbientLight)f+=X.r*j*w,m+=X.g*j*w,y+=X.b*j*w;else if(U.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(U.sh.coefficients[Z],j);tt++}else if(U.isDirectionalLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity*w),U.castShadow){let rt=U.shadow,ct=i.get(U);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,s.directionalShadow[v]=ct,s.directionalShadowMap[v]=V,s.directionalShadowMatrix[v]=U.shadow.matrix,P++}s.directional[v]=Z,v++}else if(U.isSpotLight){let Z=e.get(U);Z.position.setFromMatrixPosition(U.matrixWorld),Z.color.copy(X).multiplyScalar(j*w),Z.distance=N,Z.coneCos=Math.cos(U.angle),Z.penumbraCos=Math.cos(U.angle*(1-U.penumbra)),Z.decay=U.decay,s.spot[p]=Z;let rt=U.shadow;if(U.map&&(s.spotLightMap[L]=U.map,L++,rt.updateMatrices(U),U.castShadow&&k++),s.spotLightMatrix[p]=rt.matrix,U.castShadow){let ct=i.get(U);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,s.spotShadow[p]=ct,s.spotShadowMap[p]=V,F++}p++}else if(U.isRectAreaLight){let Z=e.get(U);Z.color.copy(X).multiplyScalar(j),Z.halfWidth.set(U.width*.5,0,0),Z.halfHeight.set(0,U.height*.5,0),s.rectArea[C]=Z,C++}else if(U.isPointLight){let Z=e.get(U);if(Z.color.copy(U.color).multiplyScalar(U.intensity*w),Z.distance=U.distance,Z.decay=U.decay,U.castShadow){let rt=U.shadow,ct=i.get(U);ct.shadowBias=rt.bias,ct.shadowNormalBias=rt.normalBias,ct.shadowRadius=rt.radius,ct.shadowMapSize=rt.mapSize,ct.shadowCameraNear=rt.camera.near,ct.shadowCameraFar=rt.camera.far,s.pointShadow[g]=ct,s.pointShadowMap[g]=V,s.pointShadowMatrix[g]=U.shadow.matrix,R++}s.point[g]=Z,g++}else if(U.isHemisphereLight){let Z=e.get(U);Z.skyColor.copy(U.color).multiplyScalar(j*w),Z.groundColor.copy(U.groundColor).multiplyScalar(j*w),s.hemi[b]=Z,b++}}C>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_FLOAT_1,s.rectAreaLTC2=pt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=pt.LTC_HALF_1,s.rectAreaLTC2=pt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=y;let D=s.hash;(D.directionalLength!==v||D.pointLength!==g||D.spotLength!==p||D.rectAreaLength!==C||D.hemiLength!==b||D.numDirectionalShadows!==P||D.numPointShadows!==R||D.numSpotShadows!==F||D.numSpotMaps!==L||D.numLightProbes!==tt)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=C,s.point.length=g,s.hemi.length=b,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=F,s.spotShadowMap.length=F,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=F+L-k,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=tt,D.directionalLength=v,D.pointLength=g,D.spotLength=p,D.rectAreaLength=C,D.hemiLength=b,D.numDirectionalShadows=P,D.numPointShadows=R,D.numSpotShadows=F,D.numSpotMaps=L,D.numLightProbes=tt,s.version=gx++)}function c(u,d){let f=0,m=0,y=0,v=0,g=0,p=d.matrixWorldInverse;for(let C=0,b=u.length;C<b;C++){let P=u[C];if(P.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(P.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),y++}else if(P.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(P.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),m++}else if(P.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:h,setupView:c,state:s}}function Wh(n,t){let e=new _x(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function h(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function yx(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),h;return o===void 0?(h=new Wh(n,t),e.set(r,[h])):a>=o.length?(h=new Wh(n,t),o.push(h)):h=o[a],h}function s(){e=new WeakMap}return{get:i,dispose:s}}var yl=class extends Ki{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Sf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends Ki{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vx=`void main() {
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
}`;function Ex(n,t,e){let i=new Ur,s=new $t,r=new $t,a=new sn,o=new yl({depthPacking:wf}),h=new vl,c={},u=e.maxTextureSize,d={[$i]:Fn,[Fn]:$i,[Ti]:Ti},f=new xi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:vx,fragmentShader:Mx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new ri;y.setAttribute("position",new an(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=jh;let p=this.type;this.render=function(F,L,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let tt=n.getRenderTarget(),w=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),et=n.state;et.setBlending(Xi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=p!==Ai&&this.type===Ai,U=p===Ai&&this.type!==Ai;for(let X=0,j=F.length;X<j;X++){let N=F[X],V=N.shadow;if(V===void 0){console.warn("THREE.WebGLShadowMap:",N,"has no shadow.");continue}if(V.autoUpdate===!1&&V.needsUpdate===!1)continue;s.copy(V.mapSize);let Z=V.getFrameExtents();if(s.multiply(Z),r.copy(V.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,V.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,V.mapSize.y=r.y)),V.map===null||it===!0||U===!0){let ct=this.type!==Ai?{minFilter:Xe,magFilter:Xe}:{};V.map!==null&&V.map.dispose(),V.map=new Ri(s.x,s.y,ct),V.map.texture.name=N.name+".shadowMap",V.camera.updateProjectionMatrix()}n.setRenderTarget(V.map),n.clear();let rt=V.getViewportCount();for(let ct=0;ct<rt;ct++){let gt=V.getViewport(ct);a.set(r.x*gt.x,r.y*gt.y,r.x*gt.z,r.y*gt.w),et.viewport(a),V.updateMatrices(N,ct),i=V.getFrustum(),P(L,k,V.camera,N,this.type)}V.isPointLightShadow!==!0&&this.type===Ai&&C(V,k),V.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(tt,w,D)};function C(F,L){let k=t.update(v);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,m.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ri(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(L,null,k,f,v,null),m.uniforms.shadow_pass.value=F.mapPass.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(L,null,k,m,v,null)}function b(F,L,k,tt){let w=null,D=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(D!==void 0)w=D;else if(w=k.isPointLight===!0?h:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let et=w.uuid,it=L.uuid,U=c[et];U===void 0&&(U={},c[et]=U);let X=U[it];X===void 0&&(X=w.clone(),U[it]=X,L.addEventListener("dispose",R)),w=X}if(w.visible=L.visible,w.wireframe=L.wireframe,tt===Ai?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=n.properties.get(w);et.light=k}return w}function P(F,L,k,tt,w){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ai)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);let it=t.update(F),U=F.material;if(Array.isArray(U)){let X=it.groups;for(let j=0,N=X.length;j<N;j++){let V=X[j],Z=U[V.materialIndex];if(Z&&Z.visible){let rt=b(F,Z,tt,w);F.onBeforeShadow(n,F,L,k,it,rt,V),n.renderBufferDirect(k,null,it,rt,F,V),F.onAfterShadow(n,F,L,k,it,rt,V)}}}else if(U.visible){let X=b(F,U,tt,w);F.onBeforeShadow(n,F,L,k,it,X,null),n.renderBufferDirect(k,null,it,X,F,null),F.onAfterShadow(n,F,L,k,it,X,null)}}let et=F.children;for(let it=0,U=et.length;it<U;it++)P(et[it],L,k,tt,w)}function R(F){F.target.removeEventListener("dispose",R);for(let k in c){let tt=c[k],w=F.target.uuid;w in tt&&(tt[w].dispose(),delete tt[w])}}}function bx(n,t,e){let i=e.isWebGL2;function s(){let B=!1,xt=new sn,$=null,ht=new sn(0,0,0,0);return{setMask:function(mt){$!==mt&&!B&&(n.colorMask(mt,mt,mt,mt),$=mt)},setLocked:function(mt){B=mt},setClear:function(mt,te,ye,Ze,$e){$e===!0&&(mt*=Ze,te*=Ze,ye*=Ze),xt.set(mt,te,ye,Ze),ht.equals(xt)===!1&&(n.clearColor(mt,te,ye,Ze),ht.copy(xt))},reset:function(){B=!1,$=null,ht.set(-1,0,0,0)}}}function r(){let B=!1,xt=null,$=null,ht=null;return{setTest:function(mt){mt?yt(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(mt){xt!==mt&&!B&&(n.depthMask(mt),xt=mt)},setFunc:function(mt){if($!==mt){switch(mt){case Qd:n.depthFunc(n.NEVER);break;case tf:n.depthFunc(n.ALWAYS);break;case ef:n.depthFunc(n.LESS);break;case Ro:n.depthFunc(n.LEQUAL);break;case nf:n.depthFunc(n.EQUAL);break;case sf:n.depthFunc(n.GEQUAL);break;case rf:n.depthFunc(n.GREATER);break;case of:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}$=mt}},setLocked:function(mt){B=mt},setClear:function(mt){ht!==mt&&(n.clearDepth(mt),ht=mt)},reset:function(){B=!1,xt=null,$=null,ht=null}}}function a(){let B=!1,xt=null,$=null,ht=null,mt=null,te=null,ye=null,Ze=null,$e=null;return{setTest:function(xe){B||(xe?yt(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(xe){xt!==xe&&!B&&(n.stencilMask(xe),xt=xe)},setFunc:function(xe,tn,vn){($!==xe||ht!==tn||mt!==vn)&&(n.stencilFunc(xe,tn,vn),$=xe,ht=tn,mt=vn)},setOp:function(xe,tn,vn){(te!==xe||ye!==tn||Ze!==vn)&&(n.stencilOp(xe,tn,vn),te=xe,ye=tn,Ze=vn)},setLocked:function(xe){B=xe},setClear:function(xe){$e!==xe&&(n.clearStencil(xe),$e=xe)},reset:function(){B=!1,xt=null,$=null,ht=null,mt=null,te=null,ye=null,Ze=null,$e=null}}}let o=new s,h=new r,c=new a,u=new WeakMap,d=new WeakMap,f={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,L=null,k=null,tt=new Vt(0,0,0),w=0,D=!1,et=null,it=null,U=null,X=null,j=null,N=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Z=0,rt=n.getParameter(n.VERSION);rt.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(rt)[1]),V=Z>=1):rt.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(rt)[1]),V=Z>=2);let ct=null,gt={},Ot=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),st=new sn().fromArray(Ot),Mt=new sn().fromArray(K);function Lt(B,xt,$,ht){let mt=new Uint8Array(4),te=n.createTexture();n.bindTexture(B,te),n.texParameteri(B,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(B,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<$;ye++)i&&(B===n.TEXTURE_3D||B===n.TEXTURE_2D_ARRAY)?n.texImage3D(xt,0,n.RGBA,1,1,ht,0,n.RGBA,n.UNSIGNED_BYTE,mt):n.texImage2D(xt+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,mt);return te}let Dt={};Dt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Dt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),yt(n.DEPTH_TEST),h.setFunc(Ro),Wt(!1),re(Ec),yt(n.CULL_FACE),It(Xi);function yt(B){f[B]!==!0&&(n.enable(B),f[B]=!0)}function pe(B){f[B]!==!1&&(n.disable(B),f[B]=!1)}function Ht(B,xt){return m[B]!==xt?(n.bindFramebuffer(B,xt),m[B]=xt,i&&(B===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=xt),B===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=xt)),!0):!1}function G(B,xt){let $=v,ht=!1;if(B){$=y.get(xt),$===void 0&&($=[],y.set(xt,$));let mt=B.textures;if($.length!==mt.length||$[0]!==n.COLOR_ATTACHMENT0){for(let te=0,ye=mt.length;te<ye;te++)$[te]=n.COLOR_ATTACHMENT0+te;$.length=mt.length,ht=!0}}else $[0]!==n.BACK&&($[0]=n.BACK,ht=!0);if(ht)if(e.isWebGL2)n.drawBuffers($);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL($);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Be(B){return g!==B?(n.useProgram(B),g=B,!0):!1}let Ut={[us]:n.FUNC_ADD,[Bd]:n.FUNC_SUBTRACT,[Od]:n.FUNC_REVERSE_SUBTRACT};if(i)Ut[Ac]=n.MIN,Ut[Tc]=n.MAX;else{let B=t.get("EXT_blend_minmax");B!==null&&(Ut[Ac]=B.MIN_EXT,Ut[Tc]=B.MAX_EXT)}let se={[kd]:n.ZERO,[Hd]:n.ONE,[Gd]:n.SRC_COLOR,[Qa]:n.SRC_ALPHA,[Zd]:n.SRC_ALPHA_SATURATE,[Yd]:n.DST_COLOR,[Wd]:n.DST_ALPHA,[Vd]:n.ONE_MINUS_SRC_COLOR,[tl]:n.ONE_MINUS_SRC_ALPHA,[qd]:n.ONE_MINUS_DST_COLOR,[Xd]:n.ONE_MINUS_DST_ALPHA,[$d]:n.CONSTANT_COLOR,[Jd]:n.ONE_MINUS_CONSTANT_COLOR,[Kd]:n.CONSTANT_ALPHA,[jd]:n.ONE_MINUS_CONSTANT_ALPHA};function It(B,xt,$,ht,mt,te,ye,Ze,$e,xe){if(B===Xi){p===!0&&(pe(n.BLEND),p=!1);return}if(p===!1&&(yt(n.BLEND),p=!0),B!==Ud){if(B!==C||xe!==D){if((b!==us||F!==us)&&(n.blendEquation(n.FUNC_ADD),b=us,F=us),xe)switch(B){case nr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bc:n.blendFunc(n.ONE,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}else switch(B){case nr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case bc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Sc:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case wc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",B);break}P=null,R=null,L=null,k=null,tt.set(0,0,0),w=0,C=B,D=xe}return}mt=mt||xt,te=te||$,ye=ye||ht,(xt!==b||mt!==F)&&(n.blendEquationSeparate(Ut[xt],Ut[mt]),b=xt,F=mt),($!==P||ht!==R||te!==L||ye!==k)&&(n.blendFuncSeparate(se[$],se[ht],se[te],se[ye]),P=$,R=ht,L=te,k=ye),(Ze.equals(tt)===!1||$e!==w)&&(n.blendColor(Ze.r,Ze.g,Ze.b,$e),tt.copy(Ze),w=$e),C=B,D=!1}function he(B,xt){B.side===Ti?pe(n.CULL_FACE):yt(n.CULL_FACE);let $=B.side===Fn;xt&&($=!$),Wt($),B.blending===nr&&B.transparent===!1?It(Xi):It(B.blending,B.blendEquation,B.blendSrc,B.blendDst,B.blendEquationAlpha,B.blendSrcAlpha,B.blendDstAlpha,B.blendColor,B.blendAlpha,B.premultipliedAlpha),h.setFunc(B.depthFunc),h.setTest(B.depthTest),h.setMask(B.depthWrite),o.setMask(B.colorWrite);let ht=B.stencilWrite;c.setTest(ht),ht&&(c.setMask(B.stencilWriteMask),c.setFunc(B.stencilFunc,B.stencilRef,B.stencilFuncMask),c.setOp(B.stencilFail,B.stencilZFail,B.stencilZPass)),z(B.polygonOffset,B.polygonOffsetFactor,B.polygonOffsetUnits),B.alphaToCoverage===!0?yt(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function Wt(B){et!==B&&(B?n.frontFace(n.CW):n.frontFace(n.CCW),et=B)}function re(B){B!==zd?(yt(n.CULL_FACE),B!==it&&(B===Ec?n.cullFace(n.BACK):B===Nd?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),it=B}function Ie(B){B!==U&&(V&&n.lineWidth(B),U=B)}function z(B,xt,$){B?(yt(n.POLYGON_OFFSET_FILL),(X!==xt||j!==$)&&(n.polygonOffset(xt,$),X=xt,j=$)):pe(n.POLYGON_OFFSET_FILL)}function S(B){B?yt(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Q(B){B===void 0&&(B=n.TEXTURE0+N-1),ct!==B&&(n.activeTexture(B),ct=B)}function nt(B,xt,$){$===void 0&&(ct===null?$=n.TEXTURE0+N-1:$=ct);let ht=gt[$];ht===void 0&&(ht={type:void 0,texture:void 0},gt[$]=ht),(ht.type!==B||ht.texture!==xt)&&(ct!==$&&(n.activeTexture($),ct=$),n.bindTexture(B,xt||Dt[B]),ht.type=B,ht.texture=xt)}function ut(){let B=gt[ct];B!==void 0&&B.type!==void 0&&(n.bindTexture(B.type,null),B.type=void 0,B.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Xt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Bt(){try{n.texSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function ft(){try{n.texSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function _t(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Jt(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function dt(){try{n.texStorage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function Le(){try{n.texStorage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function le(){try{n.texImage2D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(B){console.error("THREE.WebGLState:",B)}}function St(B){st.equals(B)===!1&&(n.scissor(B.x,B.y,B.z,B.w),st.copy(B))}function bt(B){Mt.equals(B)===!1&&(n.viewport(B.x,B.y,B.z,B.w),Mt.copy(B))}function ce(B,xt){let $=d.get(xt);$===void 0&&($=new WeakMap,d.set(xt,$));let ht=$.get(B);ht===void 0&&(ht=n.getUniformBlockIndex(xt,B.name),$.set(B,ht))}function Yt(B,xt){let ht=d.get(xt).get(B);u.get(xt)!==ht&&(n.uniformBlockBinding(xt,ht,B.__bindingPointIndex),u.set(xt,ht))}function Se(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ct=null,gt={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,L=null,k=null,tt=new Vt(0,0,0),w=0,D=!1,et=null,it=null,U=null,X=null,j=null,st.set(0,0,n.canvas.width,n.canvas.height),Mt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:yt,disable:pe,bindFramebuffer:Ht,drawBuffers:G,useProgram:Be,setBlending:It,setMaterial:he,setFlipSided:Wt,setCullFace:re,setLineWidth:Ie,setPolygonOffset:z,setScissorTest:S,activeTexture:Q,bindTexture:nt,unbindTexture:ut,compressedTexImage2D:lt,compressedTexImage3D:Xt,texImage2D:le,texImage3D:zt,updateUBOMapping:ce,uniformBlockBinding:Yt,texStorage2D:dt,texStorage3D:Le,texSubImage2D:Bt,texSubImage3D:ft,compressedTexSubImage2D:_t,compressedTexSubImage3D:Jt,scissor:St,viewport:bt,reset:Se}}function Sx(n,t,e,i,s,r,a){let o=s.isWebGL2,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,d=new WeakMap,f,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function v(z,S){return y?new OffscreenCanvas(z,S):Uo("canvas")}function g(z,S,Q,nt){let ut=1,lt=Ie(z);if((lt.width>nt||lt.height>nt)&&(ut=nt/Math.max(lt.width,lt.height)),ut<1||S===!0)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let Xt=S?ll:Math.floor,Bt=Xt(ut*lt.width),ft=Xt(ut*lt.height);f===void 0&&(f=v(Bt,ft));let _t=Q?v(Bt,ft):f;return _t.width=Bt,_t.height=ft,_t.getContext("2d").drawImage(z,0,0,Bt,ft),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+Bt+"x"+ft+")."),_t}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),z;return z}function p(z){let S=Ie(z);return rh(S.width)&&rh(S.height)}function C(z){return o?!1:z.wrapS!==ii||z.wrapT!==ii||z.minFilter!==Xe&&z.minFilter!==Tn}function b(z,S){return z.generateMipmaps&&S&&z.minFilter!==Xe&&z.minFilter!==Tn}function P(z){n.generateMipmap(z)}function R(z,S,Q,nt,ut=!1){if(o===!1)return S;if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let lt=S;if(S===n.RED&&(Q===n.FLOAT&&(lt=n.R32F),Q===n.HALF_FLOAT&&(lt=n.R16F),Q===n.UNSIGNED_BYTE&&(lt=n.R8)),S===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.R8UI),Q===n.UNSIGNED_SHORT&&(lt=n.R16UI),Q===n.UNSIGNED_INT&&(lt=n.R32UI),Q===n.BYTE&&(lt=n.R8I),Q===n.SHORT&&(lt=n.R16I),Q===n.INT&&(lt=n.R32I)),S===n.RG&&(Q===n.FLOAT&&(lt=n.RG32F),Q===n.HALF_FLOAT&&(lt=n.RG16F),Q===n.UNSIGNED_BYTE&&(lt=n.RG8)),S===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Q===n.UNSIGNED_INT&&(lt=n.RG32UI),Q===n.BYTE&&(lt=n.RG8I),Q===n.SHORT&&(lt=n.RG16I),Q===n.INT&&(lt=n.RG32I)),S===n.RGBA){let Xt=ut?Io:Ee.getTransfer(nt);Q===n.FLOAT&&(lt=n.RGBA32F),Q===n.HALF_FLOAT&&(lt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(lt=Xt===Pe?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function F(z,S,Q){return b(z,Q)===!0||z.isFramebufferTexture&&z.minFilter!==Xe&&z.minFilter!==Tn?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function L(z){return z===Xe||z===Cc||z===wr?n.NEAREST:n.LINEAR}function k(z){let S=z.target;S.removeEventListener("dispose",k),w(S),S.isVideoTexture&&d.delete(S)}function tt(z){let S=z.target;S.removeEventListener("dispose",tt),et(S)}function w(z){let S=i.get(z);if(S.__webglInit===void 0)return;let Q=z.source,nt=m.get(Q);if(nt){let ut=nt[S.__cacheKey];ut.usedTimes--,ut.usedTimes===0&&D(z),Object.keys(nt).length===0&&m.delete(Q)}i.remove(z)}function D(z){let S=i.get(z);n.deleteTexture(S.__webglTexture);let Q=z.source,nt=m.get(Q);delete nt[S.__cacheKey],a.memory.textures--}function et(z){let S=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ut=0;ut<S.__webglFramebuffer[nt].length;ut++)n.deleteFramebuffer(S.__webglFramebuffer[nt][ut]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=z.textures;for(let nt=0,ut=Q.length;nt<ut;nt++){let lt=i.get(Q[nt]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(Q[nt])}i.remove(z)}let it=0;function U(){it=0}function X(){let z=it;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),it+=1,z}function j(z){let S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function N(z,S){let Q=i.get(z);if(z.isVideoTexture&&Wt(z),z.isRenderTargetTexture===!1&&z.version>0&&Q.__version!==z.version){let nt=z.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Mt(Q,z,S);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+S)}function V(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Mt(Q,z,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+S)}function Z(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Mt(Q,z,S);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+S)}function rt(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Lt(Q,z,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+S)}let ct={[il]:n.REPEAT,[ii]:n.CLAMP_TO_EDGE,[sl]:n.MIRRORED_REPEAT},gt={[Xe]:n.NEAREST,[Cc]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[Tn]:n.LINEAR,[_a]:n.LINEAR_MIPMAP_NEAREST,[fs]:n.LINEAR_MIPMAP_LINEAR},Ot={[Tf]:n.NEVER,[If]:n.ALWAYS,[Cf]:n.LESS,[lu]:n.LEQUAL,[Ff]:n.EQUAL,[Df]:n.GEQUAL,[Rf]:n.GREATER,[Pf]:n.NOTEQUAL};function K(z,S,Q){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Tn||S.magFilter===_a||S.magFilter===wr||S.magFilter===fs||S.minFilter===Tn||S.minFilter===_a||S.minFilter===wr||S.minFilter===fs)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(n.texParameteri(z,n.TEXTURE_WRAP_S,ct[S.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,ct[S.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,ct[S.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,gt[S.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,gt[S.minFilter])):(n.texParameteri(z,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(z,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==ii||S.wrapT!==ii)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(z,n.TEXTURE_MAG_FILTER,L(S.magFilter)),n.texParameteri(z,n.TEXTURE_MIN_FILTER,L(S.minFilter)),S.minFilter!==Xe&&S.minFilter!==Tn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,Ot[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Xe||S.minFilter!==wr&&S.minFilter!==fs||S.type===Ci&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Lr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function st(z,S){let Q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",k));let nt=S.source,ut=m.get(nt);ut===void 0&&(ut={},m.set(nt,ut));let lt=j(S);if(lt!==z.__cacheKey){ut[lt]===void 0&&(ut[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ut[lt].usedTimes++;let Xt=ut[z.__cacheKey];Xt!==void 0&&(ut[z.__cacheKey].usedTimes--,Xt.usedTimes===0&&D(S)),z.__cacheKey=lt,z.__webglTexture=ut[lt].texture}return Q}function Mt(z,S,Q){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let ut=st(z,S),lt=S.source;e.bindTexture(nt,z.__webglTexture,n.TEXTURE0+Q);let Xt=i.get(lt);if(lt.version!==Xt.__version||ut===!0){e.activeTexture(n.TEXTURE0+Q);let Bt=Ee.getPrimaries(Ee.workingColorSpace),ft=S.colorSpace===Vi?null:Ee.getPrimaries(S.colorSpace),_t=S.colorSpace===Vi||Bt===ft?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Jt=C(S)&&p(S.image)===!1,dt=g(S.image,Jt,!1,s.maxTextureSize);dt=re(S,dt);let Le=p(dt)||o,le=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),St=R(S.internalFormat,le,zt,S.colorSpace,S.isVideoTexture);K(nt,S,Le);let bt,ce=S.mipmaps,Yt=o&&S.isVideoTexture!==!0&&St!==ou,Se=Xt.__version===void 0||ut===!0,B=lt.dataReady,xt=F(S,dt,Le);if(S.isDepthTexture)St=n.DEPTH_COMPONENT,o?S.type===Ci?St=n.DEPTH_COMPONENT32F:S.type===Wi?St=n.DEPTH_COMPONENT24:S.type===ms?St=n.DEPTH24_STENCIL8:St=n.DEPTH_COMPONENT16:S.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===gs&&St===n.DEPTH_COMPONENT&&S.type!==Hl&&S.type!==Wi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Wi,zt=r.convert(S.type)),S.format===ar&&St===n.DEPTH_COMPONENT&&(St=n.DEPTH_STENCIL,S.type!==ms&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ms,zt=r.convert(S.type))),Se&&(Yt?e.texStorage2D(n.TEXTURE_2D,1,St,dt.width,dt.height):e.texImage2D(n.TEXTURE_2D,0,St,dt.width,dt.height,0,le,zt,null));else if(S.isDataTexture)if(ce.length>0&&Le){Yt&&Se&&e.texStorage2D(n.TEXTURE_2D,xt,St,ce[0].width,ce[0].height);for(let $=0,ht=ce.length;$<ht;$++)bt=ce[$],Yt?B&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,le,zt,bt.data):e.texImage2D(n.TEXTURE_2D,$,St,bt.width,bt.height,0,le,zt,bt.data);S.generateMipmaps=!1}else Yt?(Se&&e.texStorage2D(n.TEXTURE_2D,xt,St,dt.width,dt.height),B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,dt.width,dt.height,le,zt,dt.data)):e.texImage2D(n.TEXTURE_2D,0,St,dt.width,dt.height,0,le,zt,dt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Yt&&Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,St,ce[0].width,ce[0].height,dt.depth);for(let $=0,ht=ce.length;$<ht;$++)bt=ce[$],S.format!==si?le!==null?Yt?B&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,dt.depth,le,bt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,$,St,bt.width,bt.height,dt.depth,0,bt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,$,0,0,0,bt.width,bt.height,dt.depth,le,zt,bt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,$,St,bt.width,bt.height,dt.depth,0,le,zt,bt.data)}else{Yt&&Se&&e.texStorage2D(n.TEXTURE_2D,xt,St,ce[0].width,ce[0].height);for(let $=0,ht=ce.length;$<ht;$++)bt=ce[$],S.format!==si?le!==null?Yt?B&&e.compressedTexSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,le,bt.data):e.compressedTexImage2D(n.TEXTURE_2D,$,St,bt.width,bt.height,0,bt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Yt?B&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,bt.width,bt.height,le,zt,bt.data):e.texImage2D(n.TEXTURE_2D,$,St,bt.width,bt.height,0,le,zt,bt.data)}else if(S.isDataArrayTexture)Yt?(Se&&e.texStorage3D(n.TEXTURE_2D_ARRAY,xt,St,dt.width,dt.height,dt.depth),B&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,dt.width,dt.height,dt.depth,le,zt,dt.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,St,dt.width,dt.height,dt.depth,0,le,zt,dt.data);else if(S.isData3DTexture)Yt?(Se&&e.texStorage3D(n.TEXTURE_3D,xt,St,dt.width,dt.height,dt.depth),B&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,dt.width,dt.height,dt.depth,le,zt,dt.data)):e.texImage3D(n.TEXTURE_3D,0,St,dt.width,dt.height,dt.depth,0,le,zt,dt.data);else if(S.isFramebufferTexture){if(Se)if(Yt)e.texStorage2D(n.TEXTURE_2D,xt,St,dt.width,dt.height);else{let $=dt.width,ht=dt.height;for(let mt=0;mt<xt;mt++)e.texImage2D(n.TEXTURE_2D,mt,St,$,ht,0,le,zt,null),$>>=1,ht>>=1}}else if(ce.length>0&&Le){if(Yt&&Se){let $=Ie(ce[0]);e.texStorage2D(n.TEXTURE_2D,xt,St,$.width,$.height)}for(let $=0,ht=ce.length;$<ht;$++)bt=ce[$],Yt?B&&e.texSubImage2D(n.TEXTURE_2D,$,0,0,le,zt,bt):e.texImage2D(n.TEXTURE_2D,$,St,le,zt,bt);S.generateMipmaps=!1}else if(Yt){if(Se){let $=Ie(dt);e.texStorage2D(n.TEXTURE_2D,xt,St,$.width,$.height)}B&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,le,zt,dt)}else e.texImage2D(n.TEXTURE_2D,0,St,le,zt,dt);b(S,Le)&&P(nt),Xt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Lt(z,S,Q){if(S.image.length!==6)return;let nt=st(z,S),ut=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+Q);let lt=i.get(ut);if(ut.version!==lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Q);let Xt=Ee.getPrimaries(Ee.workingColorSpace),Bt=S.colorSpace===Vi?null:Ee.getPrimaries(S.colorSpace),ft=S.colorSpace===Vi||Xt===Bt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,ft);let _t=S.isCompressedTexture||S.image[0].isCompressedTexture,Jt=S.image[0]&&S.image[0].isDataTexture,dt=[];for(let $=0;$<6;$++)!_t&&!Jt?dt[$]=g(S.image[$],!1,!0,s.maxCubemapSize):dt[$]=Jt?S.image[$].image:S.image[$],dt[$]=re(S,dt[$]);let Le=dt[0],le=p(Le)||o,zt=r.convert(S.format,S.colorSpace),St=r.convert(S.type),bt=R(S.internalFormat,zt,St,S.colorSpace),ce=o&&S.isVideoTexture!==!0,Yt=lt.__version===void 0||nt===!0,Se=ut.dataReady,B=F(S,Le,le);K(n.TEXTURE_CUBE_MAP,S,le);let xt;if(_t){ce&&Yt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,B,bt,Le.width,Le.height);for(let $=0;$<6;$++){xt=dt[$].mipmaps;for(let ht=0;ht<xt.length;ht++){let mt=xt[ht];S.format!==si?zt!==null?ce?Se&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht,0,0,mt.width,mt.height,zt,mt.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht,bt,mt.width,mt.height,0,mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ce?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht,0,0,mt.width,mt.height,zt,St,mt.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht,bt,mt.width,mt.height,0,zt,St,mt.data)}}}else{if(xt=S.mipmaps,ce&&Yt){xt.length>0&&B++;let $=Ie(dt[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,B,bt,$.width,$.height)}for(let $=0;$<6;$++)if(Jt){ce?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,dt[$].width,dt[$].height,zt,St,dt[$].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,bt,dt[$].width,dt[$].height,0,zt,St,dt[$].data);for(let ht=0;ht<xt.length;ht++){let te=xt[ht].image[$].image;ce?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht+1,0,0,te.width,te.height,zt,St,te.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht+1,bt,te.width,te.height,0,zt,St,te.data)}}else{ce?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,0,0,zt,St,dt[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,0,bt,zt,St,dt[$]);for(let ht=0;ht<xt.length;ht++){let mt=xt[ht];ce?Se&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht+1,0,0,zt,St,mt.image[$]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+$,ht+1,bt,zt,St,mt.image[$])}}}b(S,le)&&P(n.TEXTURE_CUBE_MAP),lt.__version=ut.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Dt(z,S,Q,nt,ut,lt){let Xt=r.convert(Q.format,Q.colorSpace),Bt=r.convert(Q.type),ft=R(Q.internalFormat,Xt,Bt,Q.colorSpace);if(!i.get(S).__hasExternalTextures){let Jt=Math.max(1,S.width>>lt),dt=Math.max(1,S.height>>lt);ut===n.TEXTURE_3D||ut===n.TEXTURE_2D_ARRAY?e.texImage3D(ut,lt,ft,Jt,dt,S.depth,0,Xt,Bt,null):e.texImage2D(ut,lt,ft,Jt,dt,0,Xt,Bt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ut,i.get(Q).__webglTexture,0,It(S)):(ut===n.TEXTURE_2D||ut>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ut<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ut,i.get(Q).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function yt(z,S,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,z),S.depthBuffer&&!S.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Q||he(S)){let ut=S.depthTexture;ut&&ut.isDepthTexture&&(ut.type===Ci?nt=n.DEPTH_COMPONENT32F:ut.type===Wi&&(nt=n.DEPTH_COMPONENT24));let lt=It(S);he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,nt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,nt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,z)}else if(S.depthBuffer&&S.stencilBuffer){let nt=It(S);Q&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,z)}else{let nt=S.textures;for(let ut=0;ut<nt.length;ut++){let lt=nt[ut],Xt=r.convert(lt.format,lt.colorSpace),Bt=r.convert(lt.type),ft=R(lt.internalFormat,Xt,Bt,lt.colorSpace),_t=It(S);Q&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,_t,ft,S.width,S.height):he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,_t,ft,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,ft,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(z,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),N(S.depthTexture,0);let nt=i.get(S.depthTexture).__webglTexture,ut=It(S);if(S.depthTexture.format===gs)he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===ar)he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,ut):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Ht(z){let S=i.get(z),Q=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");pe(S.__webglFramebuffer,z)}else if(Q){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]=n.createRenderbuffer(),yt(S.__webglDepthbuffer[nt],z,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),yt(S.__webglDepthbuffer,z,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(z,S,Q){let nt=i.get(z);S!==void 0&&Dt(nt.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Ht(z)}function Be(z){let S=z.texture,Q=i.get(z),nt=i.get(S);z.addEventListener("dispose",tt);let ut=z.textures,lt=z.isWebGLCubeRenderTarget===!0,Xt=ut.length>1,Bt=p(z)||o;if(Xt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++),lt){Q.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[ft]=[];for(let _t=0;_t<S.mipmaps.length;_t++)Q.__webglFramebuffer[ft][_t]=n.createFramebuffer()}else Q.__webglFramebuffer[ft]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let ft=0;ft<S.mipmaps.length;ft++)Q.__webglFramebuffer[ft]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Xt)if(s.drawBuffers)for(let ft=0,_t=ut.length;ft<_t;ft++){let Jt=i.get(ut[ft]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&z.samples>0&&he(z)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let ft=0;ft<ut.length;ft++){let _t=ut[ft];Q.__webglColorRenderbuffer[ft]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft]);let Jt=r.convert(_t.format,_t.colorSpace),dt=r.convert(_t.type),Le=R(_t.internalFormat,Jt,dt,_t.colorSpace,z.isXRRenderTarget===!0),le=It(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,le,Le,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ft,n.RENDERBUFFER,Q.__webglColorRenderbuffer[ft])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),yt(Q.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),K(n.TEXTURE_CUBE_MAP,S,Bt);for(let ft=0;ft<6;ft++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Dt(Q.__webglFramebuffer[ft][_t],z,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else Dt(Q.__webglFramebuffer[ft],z,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);b(S,Bt)&&P(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Xt){for(let ft=0,_t=ut.length;ft<_t;ft++){let Jt=ut[ft],dt=i.get(Jt);e.bindTexture(n.TEXTURE_2D,dt.__webglTexture),K(n.TEXTURE_2D,Jt,Bt),Dt(Q.__webglFramebuffer,z,Jt,n.COLOR_ATTACHMENT0+ft,n.TEXTURE_2D,0),b(Jt,Bt)&&P(n.TEXTURE_2D)}e.unbindTexture()}else{let ft=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(o?ft=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(ft,nt.__webglTexture),K(ft,S,Bt),o&&S.mipmaps&&S.mipmaps.length>0)for(let _t=0;_t<S.mipmaps.length;_t++)Dt(Q.__webglFramebuffer[_t],z,S,n.COLOR_ATTACHMENT0,ft,_t);else Dt(Q.__webglFramebuffer,z,S,n.COLOR_ATTACHMENT0,ft,0);b(S,Bt)&&P(ft),e.unbindTexture()}z.depthBuffer&&Ht(z)}function Ut(z){let S=p(z)||o,Q=z.textures;for(let nt=0,ut=Q.length;nt<ut;nt++){let lt=Q[nt];if(b(lt,S)){let Xt=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,Bt=i.get(lt).__webglTexture;e.bindTexture(Xt,Bt),P(Xt),e.unbindTexture()}}}function se(z){if(o&&z.samples>0&&he(z)===!1){let S=z.textures,Q=z.width,nt=z.height,ut=n.COLOR_BUFFER_BIT,lt=[],Xt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Bt=i.get(z),ft=S.length>1;if(ft)for(let _t=0;_t<S.length;_t++)e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglFramebuffer);for(let _t=0;_t<S.length;_t++){lt.push(n.COLOR_ATTACHMENT0+_t),z.depthBuffer&&lt.push(Xt);let Jt=Bt.__ignoreDepthValues!==void 0?Bt.__ignoreDepthValues:!1;if(Jt===!1&&(z.depthBuffer&&(ut|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&(ut|=n.STENCIL_BUFFER_BIT)),ft&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[_t]),Jt===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Xt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Xt])),ft){let dt=i.get(S[_t]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,dt,0)}n.blitFramebuffer(0,0,Q,nt,0,0,Q,nt,ut,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<S.length;_t++){e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.RENDERBUFFER,Bt.__webglColorRenderbuffer[_t]);let Jt=i.get(S[_t]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,Bt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+_t,n.TEXTURE_2D,Jt,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,Bt.__webglMultisampledFramebuffer)}}function It(z){return Math.min(s.maxSamples,z.samples)}function he(z){let S=i.get(z);return o&&z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Wt(z){let S=a.render.frame;d.get(z)!==S&&(d.set(z,S),z.update())}function re(z,S){let Q=z.colorSpace,nt=z.format,ut=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===ol||Q!==ji&&Q!==Vi&&(Ee.getTransfer(Q)===Pe?o===!1?t.has("EXT_sRGB")===!0&&nt===si?(z.format=ol,z.minFilter=Tn,z.generateMipmaps=!1):S=Bo.sRGBToLinear(S):(nt!==si||ut!==qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Ie(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=X,this.resetTextureUnits=U,this.setTexture2D=N,this.setTexture2DArray=V,this.setTexture3D=Z,this.setTextureCube=rt,this.rebindTextures=G,this.setupRenderTarget=Be,this.updateRenderTargetMipmap=Ut,this.updateMultisampleRenderTarget=se,this.setupDepthRenderbuffer=Ht,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=he}function wx(n,t,e){let i=e.isWebGL2;function s(r,a=Vi){let o,h=Ee.getTransfer(a);if(r===qi)return n.UNSIGNED_BYTE;if(r===eu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===nu)return n.UNSIGNED_SHORT_5_5_5_1;if(r===gf)return n.BYTE;if(r===xf)return n.SHORT;if(r===Hl)return n.UNSIGNED_SHORT;if(r===tu)return n.INT;if(r===Wi)return n.UNSIGNED_INT;if(r===Ci)return n.FLOAT;if(r===Lr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===_f)return n.ALPHA;if(r===si)return n.RGBA;if(r===yf)return n.LUMINANCE;if(r===vf)return n.LUMINANCE_ALPHA;if(r===gs)return n.DEPTH_COMPONENT;if(r===ar)return n.DEPTH_STENCIL;if(r===ol)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Mf)return n.RED;if(r===iu)return n.RED_INTEGER;if(r===Ef)return n.RG;if(r===su)return n.RG_INTEGER;if(r===ru)return n.RGBA_INTEGER;if(r===ya||r===va||r===Ma||r===Ea)if(h===Pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===ya)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===va)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===Ma)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===ya)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===va)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===Ma)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Fc||r===Rc||r===Pc||r===Dc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Fc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Rc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Pc)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Dc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===ou)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ic||r===Lc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ic)return h===Pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Lc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===zc||r===Nc||r===Uc||r===Bc||r===Oc||r===kc||r===Hc||r===Gc||r===Vc||r===Wc||r===Xc||r===Yc||r===qc||r===Zc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===zc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Nc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Uc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===Bc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Oc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===kc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Hc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Gc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Vc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Wc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===Xc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Yc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===qc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Zc)return h===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ba||r===$c||r===Jc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ba)return h===Pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===$c)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Jc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===bf||r===Kc||r===jc||r===Qc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ba)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Kc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===jc)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Qc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ms?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var Ml=class extends An{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Fe=class extends mn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ax={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Fe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Fe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Fe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&f>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ax)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Fe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Tx=`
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

}`,El=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new On,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new xi({extensions:{fragDepth:!0},vertexShader:Tx,fragmentShader:Cx,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ne(new cr(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},bl=class extends Ji{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,u=null,d=null,f=null,m=null,y=null,v=new El,g=e.getContextAttributes(),p=null,C=null,b=[],P=[],R=new $t,F=null,L=new An;L.layers.enable(1),L.viewport=new sn;let k=new An;k.layers.enable(2),k.viewport=new sn;let tt=[L,k],w=new Ml;w.layers.enable(1),w.layers.enable(2);let D=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let st=b[K];return st===void 0&&(st=new Ir,b[K]=st),st.getTargetRaySpace()},this.getControllerGrip=function(K){let st=b[K];return st===void 0&&(st=new Ir,b[K]=st),st.getGripSpace()},this.getHand=function(K){let st=b[K];return st===void 0&&(st=new Ir,b[K]=st),st.getHandSpace()};function it(K){let st=P.indexOf(K.inputSource);if(st===-1)return;let Mt=b[st];Mt!==void 0&&(Mt.update(K.inputSource,K.frame,c||a),Mt.dispatchEvent({type:K.type,data:K.inputSource}))}function U(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",U),s.removeEventListener("inputsourceschange",X);for(let K=0;K<b.length;K++){let st=P[K];st!==null&&(P[K]=null,b[K].disconnect(st))}D=null,et=null,v.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,C=null,Ot.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",U),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let st={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,st),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Ri(m.framebufferWidth,m.framebufferHeight,{format:si,type:qi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let st=null,Mt=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,st=g.stencil?ar:gs,Mt=g.stencil?ms:Wi);let Dt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Ri(f.textureWidth,f.textureHeight,{format:si,type:qi,depthTexture:new Zo(f.textureWidth,f.textureHeight,Mt,void 0,void 0,void 0,void 0,void 0,void 0,st),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let yt=t.properties.get(C);yt.__ignoreDepthValues=f.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),Ot.setContext(s),Ot.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(K){for(let st=0;st<K.removed.length;st++){let Mt=K.removed[st],Lt=P.indexOf(Mt);Lt>=0&&(P[Lt]=null,b[Lt].disconnect(Mt))}for(let st=0;st<K.added.length;st++){let Mt=K.added[st],Lt=P.indexOf(Mt);if(Lt===-1){for(let yt=0;yt<b.length;yt++)if(yt>=P.length){P.push(Mt),Lt=yt;break}else if(P[yt]===null){P[yt]=Mt,Lt=yt;break}if(Lt===-1)break}let Dt=b[Lt];Dt&&Dt.connect(Mt)}}let j=new H,N=new H;function V(K,st,Mt){j.setFromMatrixPosition(st.matrixWorld),N.setFromMatrixPosition(Mt.matrixWorld);let Lt=j.distanceTo(N),Dt=st.projectionMatrix.elements,yt=Mt.projectionMatrix.elements,pe=Dt[14]/(Dt[10]-1),Ht=Dt[14]/(Dt[10]+1),G=(Dt[9]+1)/Dt[5],Be=(Dt[9]-1)/Dt[5],Ut=(Dt[8]-1)/Dt[0],se=(yt[8]+1)/yt[0],It=pe*Ut,he=pe*se,Wt=Lt/(-Ut+se),re=Wt*-Ut;st.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(re),K.translateZ(Wt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let Ie=pe+Wt,z=Ht+Wt,S=It-re,Q=he+(Lt-re),nt=G*Ht/z*Ie,ut=Be*Ht/z*Ie;K.projectionMatrix.makePerspective(S,Q,nt,ut,Ie,z),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Z(K,st){st===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(st.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.texture!==null&&(K.near=v.depthNear,K.far=v.depthFar),w.near=k.near=L.near=K.near,w.far=k.far=L.far=K.far,(D!==w.near||et!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),D=w.near,et=w.far,L.near=D,L.far=et,k.near=D,k.far=et,L.updateProjectionMatrix(),k.updateProjectionMatrix(),K.updateProjectionMatrix());let st=K.parent,Mt=w.cameras;Z(w,st);for(let Lt=0;Lt<Mt.length;Lt++)Z(Mt[Lt],st);Mt.length===2?V(w,L,k):w.projectionMatrix.copy(L.projectionMatrix),rt(K,w,st)};function rt(K,st,Mt){Mt===null?K.matrix.copy(st.matrixWorld):(K.matrix.copy(Mt.matrixWorld),K.matrix.invert(),K.matrix.multiply(st.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(st.projectionMatrix),K.projectionMatrixInverse.copy(st.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=al*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(K){h=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null};let ct=null;function gt(K,st){if(u=st.getViewerPose(c||a),y=st,u!==null){let Mt=u.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Lt=!1;Mt.length!==w.cameras.length&&(w.cameras.length=0,Lt=!0);for(let yt=0;yt<Mt.length;yt++){let pe=Mt[yt],Ht=null;if(m!==null)Ht=m.getViewport(pe);else{let Be=d.getViewSubImage(f,pe);Ht=Be.viewport,yt===0&&(t.setRenderTargetTextures(C,Be.colorTexture,f.ignoreDepthValues?void 0:Be.depthStencilTexture),t.setRenderTarget(C))}let G=tt[yt];G===void 0&&(G=new An,G.layers.enable(yt),G.viewport=new sn,tt[yt]=G),G.matrix.fromArray(pe.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(pe.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Ht.x,Ht.y,Ht.width,Ht.height),yt===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Lt===!0&&w.cameras.push(G)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let yt=d.getDepthInformation(Mt[0]);yt&&yt.isValid&&yt.texture&&v.init(t,yt,s.renderState)}}for(let Mt=0;Mt<b.length;Mt++){let Lt=P[Mt],Dt=b[Mt];Lt!==null&&Dt!==void 0&&Dt.update(Lt,st,c||a)}v.render(t,w),ct&&ct(K,st),st.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:st}),y=null}let Ot=new fu;Ot.setAnimationLoop(gt),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}},cs=new gi,Fx=new Oe;function Rx(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,du(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,b,P){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,P)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?h(g,p,C,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Fn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Fn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),b=C.envMap,P=C.envMapRotation;if(b&&(g.envMap.value=b,cs.copy(P),cs.x*=-1,cs.y*=-1,cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),g.envMapRotation.value.setFromMatrix4(Fx.makeRotationFromEuler(cs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*R,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,C,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Fn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Px(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(C,b){let P=b.program;i.uniformBlockBinding(C,P)}function c(C,b){let P=s[C.id];P===void 0&&(y(C),P=u(C),s[C.id]=P,C.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(C,R);let F=t.render.frame;r[C.id]!==F&&(f(C),r[C.id]=F)}function u(C){let b=d();C.__bindingPointIndex=b;let P=n.createBuffer(),R=C.__size,F=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,R,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,P),P}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let b=s[C.id],P=C.uniforms,R=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let F=0,L=P.length;F<L;F++){let k=Array.isArray(P[F])?P[F]:[P[F]];for(let tt=0,w=k.length;tt<w;tt++){let D=k[tt];if(m(D,F,tt,R)===!0){let et=D.__offset,it=Array.isArray(D.value)?D.value:[D.value],U=0;for(let X=0;X<it.length;X++){let j=it[X],N=v(j);typeof j=="number"||typeof j=="boolean"?(D.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,et+U,D.__data)):j.isMatrix3?(D.__data[0]=j.elements[0],D.__data[1]=j.elements[1],D.__data[2]=j.elements[2],D.__data[3]=0,D.__data[4]=j.elements[3],D.__data[5]=j.elements[4],D.__data[6]=j.elements[5],D.__data[7]=0,D.__data[8]=j.elements[6],D.__data[9]=j.elements[7],D.__data[10]=j.elements[8],D.__data[11]=0):(j.toArray(D.__data,U),U+=N.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,et,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(C,b,P,R){let F=C.value,L=b+"_"+P;if(R[L]===void 0)return typeof F=="number"||typeof F=="boolean"?R[L]=F:R[L]=F.clone(),!0;{let k=R[L];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return R[L]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function y(C){let b=C.uniforms,P=0,R=16;for(let L=0,k=b.length;L<k;L++){let tt=Array.isArray(b[L])?b[L]:[b[L]];for(let w=0,D=tt.length;w<D;w++){let et=tt[w],it=Array.isArray(et.value)?et.value:[et.value];for(let U=0,X=it.length;U<X;U++){let j=it[U],N=v(j),V=P%R;V!==0&&R-V<N.boundary&&(P+=R-V),et.__data=new Float32Array(N.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=P,P+=N.storage}}}let F=P%R;return F>0&&(P+=R-F),C.__size=P,C.__cache={},this}function v(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function g(C){let b=C.target;b.removeEventListener("dispose",g);let P=a.indexOf(b.__bindingPointIndex);a.splice(P,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}var hr=class{constructor(t={}){let{canvas:e=zf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,g=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ye,this._useLegacyLights=!1,this.toneMapping=Yi,this.toneMappingExposure=1;let b=this,P=!1,R=0,F=0,L=null,k=-1,tt=null,w=new sn,D=new sn,et=null,it=new Vt(0),U=0,X=e.width,j=e.height,N=1,V=null,Z=null,rt=new sn(0,0,X,j),ct=new sn(0,0,X,j),gt=!1,Ot=new Ur,K=!1,st=!1,Mt=null,Lt=new Oe,Dt=new $t,yt=new H,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ht(){return L===null?N:1}let G=i;function Be(A,O){for(let Y=0;Y<A.length;Y++){let J=A[Y],q=e.getContext(J,O);if(q!==null)return q}return null}try{let A={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Bl}`),e.addEventListener("webglcontextlost",Se,!1),e.addEventListener("webglcontextrestored",B,!1),e.addEventListener("webglcontextcreationerror",xt,!1),G===null){let O=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&O.shift(),G=Be(O,A),G===null)throw Be(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let Ut,se,It,he,Wt,re,Ie,z,S,Q,nt,ut,lt,Xt,Bt,ft,_t,Jt,dt,Le,le,zt,St,bt;function ce(){Ut=new q0(G),se=new H0(G,Ut,t),Ut.init(se),zt=new wx(G,Ut,se),It=new bx(G,Ut,se),he=new J0(G),Wt=new ux,re=new Sx(G,Ut,It,Wt,se,zt,he),Ie=new V0(b),z=new Y0(b),S=new np(G,se),St=new O0(G,Ut,S,se),Q=new Z0(G,S,he,St),nt=new tg(G,Q,S,he),dt=new Q0(G,se,re),ft=new G0(Wt),ut=new hx(b,Ie,z,Ut,se,St,ft),lt=new Rx(b,Wt),Xt=new fx,Bt=new yx(Ut,se),Jt=new B0(b,Ie,z,It,nt,f,h),_t=new Ex(b,nt,se),bt=new Px(G,he,se,It),Le=new k0(G,Ut,he,se),le=new $0(G,Ut,he,se),he.programs=ut.programs,b.capabilities=se,b.extensions=Ut,b.properties=Wt,b.renderLists=Xt,b.shadowMap=_t,b.state=It,b.info=he}ce();let Yt=new bl(b,G);this.xr=Yt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let A=Ut.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=Ut.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return N},this.setPixelRatio=function(A){A!==void 0&&(N=A,this.setSize(X,j,!1))},this.getSize=function(A){return A.set(X,j)},this.setSize=function(A,O,Y=!0){if(Yt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=A,j=O,e.width=Math.floor(A*N),e.height=Math.floor(O*N),Y===!0&&(e.style.width=A+"px",e.style.height=O+"px"),this.setViewport(0,0,A,O)},this.getDrawingBufferSize=function(A){return A.set(X*N,j*N).floor()},this.setDrawingBufferSize=function(A,O,Y){X=A,j=O,N=Y,e.width=Math.floor(A*Y),e.height=Math.floor(O*Y),this.setViewport(0,0,A,O)},this.getCurrentViewport=function(A){return A.copy(w)},this.getViewport=function(A){return A.copy(rt)},this.setViewport=function(A,O,Y,J){A.isVector4?rt.set(A.x,A.y,A.z,A.w):rt.set(A,O,Y,J),It.viewport(w.copy(rt).multiplyScalar(N).round())},this.getScissor=function(A){return A.copy(ct)},this.setScissor=function(A,O,Y,J){A.isVector4?ct.set(A.x,A.y,A.z,A.w):ct.set(A,O,Y,J),It.scissor(D.copy(ct).multiplyScalar(N).round())},this.getScissorTest=function(){return gt},this.setScissorTest=function(A){It.setScissorTest(gt=A)},this.setOpaqueSort=function(A){V=A},this.setTransparentSort=function(A){Z=A},this.getClearColor=function(A){return A.copy(Jt.getClearColor())},this.setClearColor=function(){Jt.setClearColor.apply(Jt,arguments)},this.getClearAlpha=function(){return Jt.getClearAlpha()},this.setClearAlpha=function(){Jt.setClearAlpha.apply(Jt,arguments)},this.clear=function(A=!0,O=!0,Y=!0){let J=0;if(A){let q=!1;if(L!==null){let Et=L.texture.format;q=Et===ru||Et===su||Et===iu}if(q){let Et=L.texture.type,wt=Et===qi||Et===Wi||Et===Hl||Et===ms||Et===eu||Et===nu,Rt=Jt.getClearColor(),kt=Jt.getClearAlpha(),ie=Rt.r,qt=Rt.g,Kt=Rt.b;wt?(m[0]=ie,m[1]=qt,m[2]=Kt,m[3]=kt,G.clearBufferuiv(G.COLOR,0,m)):(y[0]=ie,y[1]=qt,y[2]=Kt,y[3]=kt,G.clearBufferiv(G.COLOR,0,y))}else J|=G.COLOR_BUFFER_BIT}O&&(J|=G.DEPTH_BUFFER_BIT),Y&&(J|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear(J)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Se,!1),e.removeEventListener("webglcontextrestored",B,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),Xt.dispose(),Bt.dispose(),Wt.dispose(),Ie.dispose(),z.dispose(),nt.dispose(),St.dispose(),bt.dispose(),ut.dispose(),Yt.dispose(),Yt.removeEventListener("sessionstart",$e),Yt.removeEventListener("sessionend",xe),Mt&&(Mt.dispose(),Mt=null),tn.stop()};function Se(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function B(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let A=he.autoReset,O=_t.enabled,Y=_t.autoUpdate,J=_t.needsUpdate,q=_t.type;ce(),he.autoReset=A,_t.enabled=O,_t.autoUpdate=Y,_t.needsUpdate=J,_t.type=q}function xt(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function $(A){let O=A.target;O.removeEventListener("dispose",$),ht(O)}function ht(A){mt(A),Wt.remove(A)}function mt(A){let O=Wt.get(A).programs;O!==void 0&&(O.forEach(function(Y){ut.releaseProgram(Y)}),A.isShaderMaterial&&ut.releaseShaderCache(A))}this.renderBufferDirect=function(A,O,Y,J,q,Et){O===null&&(O=pe);let wt=q.isMesh&&q.matrixWorld.determinant()<0,Rt=$r(A,O,Y,J,q);It.setMaterial(J,wt);let kt=Y.index,ie=1;if(J.wireframe===!0){if(kt=Q.getWireframeAttribute(Y),kt===void 0)return;ie=2}let qt=Y.drawRange,Kt=Y.attributes.position,Ue=qt.start*ie,ln=(qt.start+qt.count)*ie;Et!==null&&(Ue=Math.max(Ue,Et.start*ie),ln=Math.min(ln,(Et.start+Et.count)*ie)),kt!==null?(Ue=Math.max(Ue,0),ln=Math.min(ln,kt.count)):Kt!=null&&(Ue=Math.max(Ue,0),ln=Math.min(ln,Kt.count));let Ge=ln-Ue;if(Ge<0||Ge===1/0)return;St.setup(q,J,Rt,Y,kt);let Mn,At=Le;if(kt!==null&&(Mn=S.get(kt),At=le,At.setIndex(Mn)),q.isMesh)J.wireframe===!0?(It.setLineWidth(J.wireframeLinewidth*Ht()),At.setMode(G.LINES)):At.setMode(G.TRIANGLES);else if(q.isLine){let ee=J.linewidth;ee===void 0&&(ee=1),It.setLineWidth(ee*Ht()),q.isLineSegments?At.setMode(G.LINES):q.isLineLoop?At.setMode(G.LINE_LOOP):At.setMode(G.LINE_STRIP)}else q.isPoints?At.setMode(G.POINTS):q.isSprite&&At.setMode(G.TRIANGLES);if(q.isBatchedMesh)At.renderMultiDraw(q._multiDrawStarts,q._multiDrawCounts,q._multiDrawCount);else if(q.isInstancedMesh)At.renderInstances(Ue,Ge,q.count);else if(Y.isInstancedBufferGeometry){let ee=Y._maxInstanceCount!==void 0?Y._maxInstanceCount:1/0,ui=Math.min(Y.instanceCount,ee);At.renderInstances(Ue,Ge,ui)}else At.render(Ue,Ge)};function te(A,O,Y){A.transparent===!0&&A.side===Ti&&A.forceSinglePass===!1?(A.side=Fn,A.needsUpdate=!0,Fs(A,O,Y),A.side=$i,A.needsUpdate=!0,Fs(A,O,Y),A.side=Ti):Fs(A,O,Y)}this.compile=function(A,O,Y=null){Y===null&&(Y=A),g=Bt.get(Y),g.init(),C.push(g),Y.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),A!==Y&&A.traverseVisible(function(q){q.isLight&&q.layers.test(O.layers)&&(g.pushLight(q),q.castShadow&&g.pushShadow(q))}),g.setupLights(b._useLegacyLights);let J=new Set;return A.traverse(function(q){let Et=q.material;if(Et)if(Array.isArray(Et))for(let wt=0;wt<Et.length;wt++){let Rt=Et[wt];te(Rt,Y,q),J.add(Rt)}else te(Et,Y,q),J.add(Et)}),C.pop(),g=null,J},this.compileAsync=function(A,O,Y=null){let J=this.compile(A,O,Y);return new Promise(q=>{function Et(){if(J.forEach(function(wt){Wt.get(wt).currentProgram.isReady()&&J.delete(wt)}),J.size===0){q(A);return}setTimeout(Et,10)}Ut.get("KHR_parallel_shader_compile")!==null?Et():setTimeout(Et,10)})};let ye=null;function Ze(A){ye&&ye(A)}function $e(){tn.stop()}function xe(){tn.start()}let tn=new fu;tn.setAnimationLoop(Ze),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(A){ye=A,Yt.setAnimationLoop(A),A===null?tn.stop():tn.start()},Yt.addEventListener("sessionstart",$e),Yt.addEventListener("sessionend",xe),this.render=function(A,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),Yt.enabled===!0&&Yt.isPresenting===!0&&(Yt.cameraAutoUpdate===!0&&Yt.updateCamera(O),O=Yt.getCamera()),A.isScene===!0&&A.onBeforeRender(b,A,O,L),g=Bt.get(A,C.length),g.init(),C.push(g),Lt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),Ot.setFromProjectionMatrix(Lt),st=this.localClippingEnabled,K=ft.init(this.clippingPlanes,st),v=Xt.get(A,p.length),v.init(),p.push(v),vn(A,O,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(V,Z),this.info.render.frame++,K===!0&&ft.beginShadows();let Y=g.state.shadowsArray;if(_t.render(Y,A,O),K===!0&&ft.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Yt.enabled===!1||Yt.isPresenting===!1||Yt.hasDepthSensing()===!1)&&Jt.render(v,A),g.setupLights(b._useLegacyLights),O.isArrayCamera){let J=O.cameras;for(let q=0,Et=J.length;q<Et;q++){let wt=J[q];Mr(v,A,wt,wt.viewport)}}else Mr(v,A,O);L!==null&&(re.updateMultisampleRenderTarget(L),re.updateRenderTargetMipmap(L)),A.isScene===!0&&A.onAfterRender(b,A,O),St.resetDefaultState(),k=-1,tt=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function vn(A,O,Y,J){if(A.visible===!1)return;if(A.layers.test(O.layers)){if(A.isGroup)Y=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(O);else if(A.isLight)g.pushLight(A),A.castShadow&&g.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||Ot.intersectsSprite(A)){J&&yt.setFromMatrixPosition(A.matrixWorld).applyMatrix4(Lt);let wt=nt.update(A),Rt=A.material;Rt.visible&&v.push(A,wt,Rt,Y,yt.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||Ot.intersectsObject(A))){let wt=nt.update(A),Rt=A.material;if(J&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),yt.copy(A.boundingSphere.center)):(wt.boundingSphere===null&&wt.computeBoundingSphere(),yt.copy(wt.boundingSphere.center)),yt.applyMatrix4(A.matrixWorld).applyMatrix4(Lt)),Array.isArray(Rt)){let kt=wt.groups;for(let ie=0,qt=kt.length;ie<qt;ie++){let Kt=kt[ie],Ue=Rt[Kt.materialIndex];Ue&&Ue.visible&&v.push(A,wt,Ue,Y,yt.z,Kt)}}else Rt.visible&&v.push(A,wt,Rt,Y,yt.z,null)}}let Et=A.children;for(let wt=0,Rt=Et.length;wt<Rt;wt++)vn(Et[wt],O,Y,J)}function Mr(A,O,Y,J){let q=A.opaque,Et=A.transmissive,wt=A.transparent;g.setupLightsView(Y),K===!0&&ft.setGlobalState(b.clippingPlanes,Y),Et.length>0&&Yr(q,Et,O,Y),J&&It.viewport(w.copy(J)),q.length>0&&Cs(q,O,Y),Et.length>0&&Cs(Et,O,Y),wt.length>0&&Cs(wt,O,Y),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function Yr(A,O,Y,J){if((Y.isScene===!0?Y.overrideMaterial:null)!==null)return;let Et=se.isWebGL2;Mt===null&&(Mt=new Ri(1,1,{generateMipmaps:!0,type:Ut.has("EXT_color_buffer_half_float")?Lr:qi,minFilter:fs,samples:Et?4:0})),b.getDrawingBufferSize(Dt),Et?Mt.setSize(Dt.x,Dt.y):Mt.setSize(ll(Dt.x),ll(Dt.y));let wt=b.getRenderTarget();b.setRenderTarget(Mt),b.getClearColor(it),U=b.getClearAlpha(),U<1&&b.setClearColor(16777215,.5),b.clear();let Rt=b.toneMapping;b.toneMapping=Yi,Cs(A,Y,J),re.updateMultisampleRenderTarget(Mt),re.updateRenderTargetMipmap(Mt);let kt=!1;for(let ie=0,qt=O.length;ie<qt;ie++){let Kt=O[ie],Ue=Kt.object,ln=Kt.geometry,Ge=Kt.material,Mn=Kt.group;if(Ge.side===Ti&&Ue.layers.test(J.layers)){let At=Ge.side;Ge.side=Fn,Ge.needsUpdate=!0,qr(Ue,Y,J,ln,Ge,Mn),Ge.side=At,Ge.needsUpdate=!0,kt=!0}}kt===!0&&(re.updateMultisampleRenderTarget(Mt),re.updateRenderTargetMipmap(Mt)),b.setRenderTarget(wt),b.setClearColor(it,U),b.toneMapping=Rt}function Cs(A,O,Y){let J=O.isScene===!0?O.overrideMaterial:null;for(let q=0,Et=A.length;q<Et;q++){let wt=A[q],Rt=wt.object,kt=wt.geometry,ie=J===null?wt.material:J,qt=wt.group;Rt.layers.test(Y.layers)&&qr(Rt,O,Y,kt,ie,qt)}}function qr(A,O,Y,J,q,Et){A.onBeforeRender(b,O,Y,J,q,Et),A.modelViewMatrix.multiplyMatrices(Y.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),q.onBeforeRender(b,O,Y,J,A,Et),q.transparent===!0&&q.side===Ti&&q.forceSinglePass===!1?(q.side=Fn,q.needsUpdate=!0,b.renderBufferDirect(Y,O,J,q,A,Et),q.side=$i,q.needsUpdate=!0,b.renderBufferDirect(Y,O,J,q,A,Et),q.side=Ti):b.renderBufferDirect(Y,O,J,q,A,Et),A.onAfterRender(b,O,Y,J,q,Et)}function Fs(A,O,Y){O.isScene!==!0&&(O=pe);let J=Wt.get(A),q=g.state.lights,Et=g.state.shadowsArray,wt=q.state.version,Rt=ut.getParameters(A,q.state,Et,O,Y),kt=ut.getProgramCacheKey(Rt),ie=J.programs;J.environment=A.isMeshStandardMaterial?O.environment:null,J.fog=O.fog,J.envMap=(A.isMeshStandardMaterial?z:Ie).get(A.envMap||J.environment),J.envMapRotation=J.environment!==null&&A.envMap===null?O.environmentRotation:A.envMapRotation,ie===void 0&&(A.addEventListener("dispose",$),ie=new Map,J.programs=ie);let qt=ie.get(kt);if(qt!==void 0){if(J.currentProgram===qt&&J.lightsStateVersion===wt)return Rs(A,Rt),qt}else Rt.uniforms=ut.getUniforms(A),A.onBuild(Y,Rt,b),A.onBeforeCompile(Rt,b),qt=ut.acquireProgram(Rt,kt),ie.set(kt,qt),J.uniforms=Rt.uniforms;let Kt=J.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Kt.clippingPlanes=ft.uniform),Rs(A,Rt),J.needsLights=zn(A),J.lightsStateVersion=wt,J.needsLights&&(Kt.ambientLightColor.value=q.state.ambient,Kt.lightProbe.value=q.state.probe,Kt.directionalLights.value=q.state.directional,Kt.directionalLightShadows.value=q.state.directionalShadow,Kt.spotLights.value=q.state.spot,Kt.spotLightShadows.value=q.state.spotShadow,Kt.rectAreaLights.value=q.state.rectArea,Kt.ltc_1.value=q.state.rectAreaLTC1,Kt.ltc_2.value=q.state.rectAreaLTC2,Kt.pointLights.value=q.state.point,Kt.pointLightShadows.value=q.state.pointShadow,Kt.hemisphereLights.value=q.state.hemi,Kt.directionalShadowMap.value=q.state.directionalShadowMap,Kt.directionalShadowMatrix.value=q.state.directionalShadowMatrix,Kt.spotShadowMap.value=q.state.spotShadowMap,Kt.spotLightMatrix.value=q.state.spotLightMatrix,Kt.spotLightMap.value=q.state.spotLightMap,Kt.pointShadowMap.value=q.state.pointShadowMap,Kt.pointShadowMatrix.value=q.state.pointShadowMatrix),J.currentProgram=qt,J.uniformsList=null,qt}function Zr(A){if(A.uniformsList===null){let O=A.currentProgram.getUniforms();A.uniformsList=sr.seqWithValue(O.seq,A.uniforms)}return A.uniformsList}function Rs(A,O){let Y=Wt.get(A);Y.outputColorSpace=O.outputColorSpace,Y.batching=O.batching,Y.instancing=O.instancing,Y.instancingColor=O.instancingColor,Y.instancingMorph=O.instancingMorph,Y.skinning=O.skinning,Y.morphTargets=O.morphTargets,Y.morphNormals=O.morphNormals,Y.morphColors=O.morphColors,Y.morphTargetsCount=O.morphTargetsCount,Y.numClippingPlanes=O.numClippingPlanes,Y.numIntersection=O.numClipIntersection,Y.vertexAlphas=O.vertexAlphas,Y.vertexTangents=O.vertexTangents,Y.toneMapping=O.toneMapping}function $r(A,O,Y,J,q){O.isScene!==!0&&(O=pe),re.resetTextureUnits();let Et=O.fog,wt=J.isMeshStandardMaterial?O.environment:null,Rt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:ji,kt=(J.isMeshStandardMaterial?z:Ie).get(J.envMap||wt),ie=J.vertexColors===!0&&!!Y.attributes.color&&Y.attributes.color.itemSize===4,qt=!!Y.attributes.tangent&&(!!J.normalMap||J.anisotropy>0),Kt=!!Y.morphAttributes.position,Ue=!!Y.morphAttributes.normal,ln=!!Y.morphAttributes.color,Ge=Yi;J.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(Ge=b.toneMapping);let Mn=Y.morphAttributes.position||Y.morphAttributes.normal||Y.morphAttributes.color,At=Mn!==void 0?Mn.length:0,ee=Wt.get(J),ui=g.state.lights;if(K===!0&&(st===!0||A!==tt)){let hn=A===tt&&J.id===k;ft.setState(J,A,hn)}let ve=!1;J.version===ee.__version?(ee.needsLights&&ee.lightsStateVersion!==ui.state.version||ee.outputColorSpace!==Rt||q.isBatchedMesh&&ee.batching===!1||!q.isBatchedMesh&&ee.batching===!0||q.isInstancedMesh&&ee.instancing===!1||!q.isInstancedMesh&&ee.instancing===!0||q.isSkinnedMesh&&ee.skinning===!1||!q.isSkinnedMesh&&ee.skinning===!0||q.isInstancedMesh&&ee.instancingColor===!0&&q.instanceColor===null||q.isInstancedMesh&&ee.instancingColor===!1&&q.instanceColor!==null||q.isInstancedMesh&&ee.instancingMorph===!0&&q.morphTexture===null||q.isInstancedMesh&&ee.instancingMorph===!1&&q.morphTexture!==null||ee.envMap!==kt||J.fog===!0&&ee.fog!==Et||ee.numClippingPlanes!==void 0&&(ee.numClippingPlanes!==ft.numPlanes||ee.numIntersection!==ft.numIntersection)||ee.vertexAlphas!==ie||ee.vertexTangents!==qt||ee.morphTargets!==Kt||ee.morphNormals!==Ue||ee.morphColors!==ln||ee.toneMapping!==Ge||se.isWebGL2===!0&&ee.morphTargetsCount!==At)&&(ve=!0):(ve=!0,ee.__version=J.version);let Wn=ee.currentProgram;ve===!0&&(Wn=Fs(J,O,q));let Li=!1,En=!1,cn=!1,en=Wn.getUniforms(),fe=ee.uniforms;if(It.useProgram(Wn.program)&&(Li=!0,En=!0,cn=!0),J.id!==k&&(k=J.id,En=!0),Li||tt!==A){en.setValue(G,"projectionMatrix",A.projectionMatrix),en.setValue(G,"viewMatrix",A.matrixWorldInverse);let hn=en.map.cameraPosition;hn!==void 0&&hn.setValue(G,yt.setFromMatrixPosition(A.matrixWorld)),se.logarithmicDepthBuffer&&en.setValue(G,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(J.isMeshPhongMaterial||J.isMeshToonMaterial||J.isMeshLambertMaterial||J.isMeshBasicMaterial||J.isMeshStandardMaterial||J.isShaderMaterial)&&en.setValue(G,"isOrthographic",A.isOrthographicCamera===!0),tt!==A&&(tt=A,En=!0,cn=!0)}if(q.isSkinnedMesh){en.setOptional(G,q,"bindMatrix"),en.setOptional(G,q,"bindMatrixInverse");let hn=q.skeleton;hn&&(se.floatVertexTextures?(hn.boneTexture===null&&hn.computeBoneTexture(),en.setValue(G,"boneTexture",hn.boneTexture,re)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}q.isBatchedMesh&&(en.setOptional(G,q,"batchingTexture"),en.setValue(G,"batchingTexture",q._matricesTexture,re));let zi=Y.morphAttributes;if((zi.position!==void 0||zi.normal!==void 0||zi.color!==void 0&&se.isWebGL2===!0)&&dt.update(q,Y,Wn),(En||ee.receiveShadow!==q.receiveShadow)&&(ee.receiveShadow=q.receiveShadow,en.setValue(G,"receiveShadow",q.receiveShadow)),J.isMeshGouraudMaterial&&J.envMap!==null&&(fe.envMap.value=kt,fe.flipEnvMap.value=kt.isCubeTexture&&kt.isRenderTargetTexture===!1?-1:1),En&&(en.setValue(G,"toneMappingExposure",b.toneMappingExposure),ee.needsLights&&fa(fe,cn),Et&&J.fog===!0&&lt.refreshFogUniforms(fe,Et),lt.refreshMaterialUniforms(fe,J,N,j,Mt),sr.upload(G,Zr(ee),fe,re)),J.isShaderMaterial&&J.uniformsNeedUpdate===!0&&(sr.upload(G,Zr(ee),fe,re),J.uniformsNeedUpdate=!1),J.isSpriteMaterial&&en.setValue(G,"center",q.center),en.setValue(G,"modelViewMatrix",q.modelViewMatrix),en.setValue(G,"normalMatrix",q.normalMatrix),en.setValue(G,"modelMatrix",q.matrixWorld),J.isShaderMaterial||J.isRawShaderMaterial){let hn=J.uniformsGroups;for(let Ps=0,Jr=hn.length;Ps<Jr;Ps++)if(se.isWebGL2){let un=hn[Ps];bt.update(un,Wn),bt.bind(un,Wn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Wn}function fa(A,O){A.ambientLightColor.needsUpdate=O,A.lightProbe.needsUpdate=O,A.directionalLights.needsUpdate=O,A.directionalLightShadows.needsUpdate=O,A.pointLights.needsUpdate=O,A.pointLightShadows.needsUpdate=O,A.spotLights.needsUpdate=O,A.spotLightShadows.needsUpdate=O,A.rectAreaLights.needsUpdate=O,A.hemisphereLights.needsUpdate=O}function zn(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(A,O,Y){Wt.get(A.texture).__webglTexture=O,Wt.get(A.depthTexture).__webglTexture=Y;let J=Wt.get(A);J.__hasExternalTextures=!0,J.__autoAllocateDepthBuffer=Y===void 0,J.__autoAllocateDepthBuffer||Ut.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),J.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(A,O){let Y=Wt.get(A);Y.__webglFramebuffer=O,Y.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(A,O=0,Y=0){L=A,R=O,F=Y;let J=!0,q=null,Et=!1,wt=!1;if(A){let kt=Wt.get(A);kt.__useDefaultFramebuffer!==void 0?(It.bindFramebuffer(G.FRAMEBUFFER,null),J=!1):kt.__webglFramebuffer===void 0?re.setupRenderTarget(A):kt.__hasExternalTextures&&re.rebindTextures(A,Wt.get(A.texture).__webglTexture,Wt.get(A.depthTexture).__webglTexture);let ie=A.texture;(ie.isData3DTexture||ie.isDataArrayTexture||ie.isCompressedArrayTexture)&&(wt=!0);let qt=Wt.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(qt[O])?q=qt[O][Y]:q=qt[O],Et=!0):se.isWebGL2&&A.samples>0&&re.useMultisampledRTT(A)===!1?q=Wt.get(A).__webglMultisampledFramebuffer:Array.isArray(qt)?q=qt[Y]:q=qt,w.copy(A.viewport),D.copy(A.scissor),et=A.scissorTest}else w.copy(rt).multiplyScalar(N).floor(),D.copy(ct).multiplyScalar(N).floor(),et=gt;if(It.bindFramebuffer(G.FRAMEBUFFER,q)&&se.drawBuffers&&J&&It.drawBuffers(A,q),It.viewport(w),It.scissor(D),It.setScissorTest(et),Et){let kt=Wt.get(A.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+O,kt.__webglTexture,Y)}else if(wt){let kt=Wt.get(A.texture),ie=O||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,kt.__webglTexture,Y||0,ie)}k=-1},this.readRenderTargetPixels=function(A,O,Y,J,q,Et,wt){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=Wt.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&wt!==void 0&&(Rt=Rt[wt]),Rt){It.bindFramebuffer(G.FRAMEBUFFER,Rt);try{let kt=A.texture,ie=kt.format,qt=kt.type;if(ie!==si&&zt.convert(ie)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=qt===Lr&&(Ut.has("EXT_color_buffer_half_float")||se.isWebGL2&&Ut.has("EXT_color_buffer_float"));if(qt!==qi&&zt.convert(qt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(qt===Ci&&(se.isWebGL2||Ut.has("OES_texture_float")||Ut.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=A.width-J&&Y>=0&&Y<=A.height-q&&G.readPixels(O,Y,J,q,zt.convert(ie),zt.convert(qt),Et)}finally{let kt=L!==null?Wt.get(L).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,kt)}}},this.copyFramebufferToTexture=function(A,O,Y=0){let J=Math.pow(2,-Y),q=Math.floor(O.image.width*J),Et=Math.floor(O.image.height*J);re.setTexture2D(O,0),G.copyTexSubImage2D(G.TEXTURE_2D,Y,0,0,A.x,A.y,q,Et),It.unbindTexture()},this.copyTextureToTexture=function(A,O,Y,J=0){let q=O.image.width,Et=O.image.height,wt=zt.convert(Y.format),Rt=zt.convert(Y.type);re.setTexture2D(Y,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,Y.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Y.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,Y.unpackAlignment),O.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,J,A.x,A.y,q,Et,wt,Rt,O.image.data):O.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,J,A.x,A.y,O.mipmaps[0].width,O.mipmaps[0].height,wt,O.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,J,A.x,A.y,wt,Rt,O.image),J===0&&Y.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(A,O,Y,J,q=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let Et=Math.round(A.max.x-A.min.x),wt=Math.round(A.max.y-A.min.y),Rt=A.max.z-A.min.z+1,kt=zt.convert(J.format),ie=zt.convert(J.type),qt;if(J.isData3DTexture)re.setTexture3D(J,0),qt=G.TEXTURE_3D;else if(J.isDataArrayTexture||J.isCompressedArrayTexture)re.setTexture2DArray(J,0),qt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,J.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,J.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,J.unpackAlignment);let Kt=G.getParameter(G.UNPACK_ROW_LENGTH),Ue=G.getParameter(G.UNPACK_IMAGE_HEIGHT),ln=G.getParameter(G.UNPACK_SKIP_PIXELS),Ge=G.getParameter(G.UNPACK_SKIP_ROWS),Mn=G.getParameter(G.UNPACK_SKIP_IMAGES),At=Y.isCompressedTexture?Y.mipmaps[q]:Y.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,At.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,At.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,A.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,A.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,A.min.z),Y.isDataTexture||Y.isData3DTexture?G.texSubImage3D(qt,q,O.x,O.y,O.z,Et,wt,Rt,kt,ie,At.data):J.isCompressedArrayTexture?G.compressedTexSubImage3D(qt,q,O.x,O.y,O.z,Et,wt,Rt,kt,At.data):G.texSubImage3D(qt,q,O.x,O.y,O.z,Et,wt,Rt,kt,ie,At),G.pixelStorei(G.UNPACK_ROW_LENGTH,Kt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,Ue),G.pixelStorei(G.UNPACK_SKIP_PIXELS,ln),G.pixelStorei(G.UNPACK_SKIP_ROWS,Ge),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Mn),q===0&&J.generateMipmaps&&G.generateMipmap(qt),It.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?re.setTextureCube(A,0):A.isData3DTexture?re.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?re.setTexture2DArray(A,0):re.setTexture2D(A,0),It.unbindTexture()},this.resetState=function(){R=0,F=0,L=null,It.reset(),St.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Gl?"display-p3":"srgb",e.unpackColorSpace=Ee.workingColorSpace===sa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Sl=class extends hr{};Sl.prototype.isWebGL1Renderer=!0;var $o=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Vt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Jo=class extends mn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new gi,this.environmentRotation=new gi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ko=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=rl,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Zi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return hu("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Zi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Sn=new H,Br=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyMatrix4(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.applyNormalMatrix(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Sn.fromBufferAttribute(this,e),Sn.transformDirection(t),this.setXYZ(e,Sn.x,Sn.y,Sn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new an(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zn=class extends Ki{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Vt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Js,Rr=new H,Ks=new H,js=new H,Qs=new $t,Pr=new $t,yu=new Oe,Ao=new H,Dr=new H,To=new H,Xh=new $t,Ka=new $t,Yh=new $t,oi=class extends mn{constructor(t=new Zn){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new ri;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ko(e,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new Br(i,3,0,!1)),Js.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=Js,this.material=t,this.center=new $t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),yu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Co(Ao.set(-.5,-.5,0),js,a,Ks,s,r),Co(Dr.set(.5,-.5,0),js,a,Ks,s,r),Co(To.set(.5,.5,0),js,a,Ks,s,r),Xh.set(0,0),Ka.set(1,0),Yh.set(1,1);let o=t.ray.intersectTriangle(Ao,Dr,To,!1,Rr);if(o===null&&(Co(Dr.set(-.5,.5,0),js,a,Ks,s,r),Ka.set(0,1),o=t.ray.intersectTriangle(Ao,To,Dr,!1,Rr),o===null))return;let h=t.ray.origin.distanceTo(Rr);h<t.near||h>t.far||e.push({distance:h,point:Rr.clone(),uv:ps.getInterpolation(Rr,Ao,Dr,To,Xh,Ka,Yh,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Co(n,t,e,i,s,r){Qs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*Qs.x-s*Qs.y,Pr.y=s*Qs.x+r*Qs.y):Pr.copy(Qs),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(yu)}var $n=class extends On{constructor(t,e,i,s,r,a,o,h,c){super(t,e,i,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class n extends ri{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],h=[],c=[],u=[],d=t,f=(e-t)/s,m=new H,y=new $t;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),h.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let C=p+g,b=C,P=C+i+1,R=C+i+2,F=C+1;o.push(b,P,F),o.push(P,R,F)}}this.setIndex(o),this.setAttribute("position",new Bn(h,3)),this.setAttribute("normal",new Bn(c,3)),this.setAttribute("uv",new Bn(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ai=class extends Ki{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Vt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=au,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new gi,this.combine=kl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Fo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Dx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var ur=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends ur{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:th,endingEnd:th}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case eh:r=t,o=2*e-i;break;case nh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case eh:a=t,h=2*i-e;break;case nh:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(i-e)/(s-e),v=y*y,g=v*y,p=-f*g+2*f*v-f*y,C=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*y+1,b=(-1-m)*g+(1.5+m)*v+.5*y,P=m*g-m*v;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+C*a[c+R]+b*a[h+R]+P*a[d+R];return r}},Al=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[h+f]*u;return r}},Tl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},li=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Fo(e,this.TimeBufferType),this.values=Fo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Fo(t.times,Array),values:Fo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Tl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Po:e=this.InterpolantFactoryMethodDiscrete;break;case Do:e=this.InterpolantFactoryMethodLinear;break;case Sa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Po;case this.InterpolantFactoryMethodLinear:return Do;case this.InterpolantFactoryMethodSmooth:return Sa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&Dx(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Sa,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)h=!0;else{let d=o*i,f=d-i,m=d+i;for(let y=0;y!==i;++y){let v=e[d+y];if(v!==e[f+y]||v!==e[m+y]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,c=0;c!==i;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};li.prototype.TimeBufferType=Float32Array;li.prototype.ValueBufferType=Float32Array;li.prototype.DefaultInterpolation=Do;var _s=class extends li{};_s.prototype.ValueTypeName="bool";_s.prototype.ValueBufferType=Array;_s.prototype.DefaultInterpolation=Po;_s.prototype.InterpolantFactoryMethodLinear=void 0;_s.prototype.InterpolantFactoryMethodSmooth=void 0;var Cl=class extends li{};Cl.prototype.ValueTypeName="color";var Fl=class extends li{};Fl.prototype.ValueTypeName="number";var Rl=class extends ur{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)mi.slerpFlat(r,0,a,c-o,a,c,h);return r}},kr=class extends li{InterpolantFactoryMethodLinear(t){return new Rl(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.DefaultInterpolation=Do;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var ys=class extends li{};ys.prototype.ValueTypeName="string";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Po;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Pl=class extends li{};Pl.prototype.ValueTypeName="vector";var Dl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},Ix=new Dl,Il=class{constructor(t){this.manager=t!==void 0?t:Ix,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Il.DEFAULT_MATERIAL_NAME="__DEFAULT";var jo=class extends mn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Vt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Qo=class extends jo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Vt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},ja=new Oe,qh=new H,Zh=new H,Ll=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new Oe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new sn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;qh.setFromMatrixPosition(t.matrixWorld),e.position.copy(qh),Zh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Zh),e.updateMatrixWorld(),ja.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ja),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ja)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var zl=class extends Ll{constructor(){super(new Yo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ta=class extends jo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(mn.DEFAULT_UP),this.updateMatrix(),this.target=new mn,this.shadow=new zl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ea=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=$h(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=$h();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function $h(){return(typeof performance=="undefined"?Date:performance).now()}var Wl="\\[\\]\\.:\\/",Lx=new RegExp("["+Wl+"]","g"),Xl="[^"+Wl+"]",zx="[^"+Wl.replace("\\.","")+"]",Nx=/((?:WC+[\/:])*)/.source.replace("WC",Xl),Ux=/(WCOD+)?/.source.replace("WCOD",zx),Bx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Xl),Ox=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Xl),kx=new RegExp("^"+Nx+Ux+Bx+Ox+"$"),Hx=["material","materials","bones","map"],Nl=class{constructor(t,e,i){let s=i||ze.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ze=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Lx,"")}static parseTrackName(t){let e=kx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Hx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ze.Composite=Nl;ze.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ze.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ze.prototype.GetterByBindingType=[ze.prototype._getValue_direct,ze.prototype._getValue_array,ze.prototype._getValue_arrayElement,ze.prototype._getValue_toArray];ze.prototype.SetterByBindingTypeAndVersioning=[[ze.prototype._setValue_direct,ze.prototype._setValue_direct_setNeedsUpdate,ze.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_array,ze.prototype._setValue_array_setNeedsUpdate,ze.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_arrayElement,ze.prototype._setValue_arrayElement_setNeedsUpdate,ze.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ze.prototype._setValue_fromArray,ze.prototype._setValue_fromArray_setNeedsUpdate,ze.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var D1=new Float32Array(1);var Jh=new Oe,na=class{constructor(t,e,i=0,s=1/0){this.ray=new Ho(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return Jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(Jh),this}intersectObject(t,e=!0,i=[]){return Ul(t,this,i,e),i.sort(Kh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ul(t[s],this,i,e);return i.sort(Kh),i}};function Kh(n,t){return n.distance-t.distance}function Ul(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ul(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bl);function Mu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,h=new ri,c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+u);u+=n[f].attributes.position.count}h.setIndex(d)}for(let u in r){let d=vu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let f=0;f<d;++f){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][f]);let y=vu(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(y)}}return h}function vu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new an(a,e,i),h=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=h/e;for(let f=0,m=u.count;f<m;f++)for(let y=0;y<e;y++){let v=u.getComponent(f,y);o.setComponent(f+d,y,v)}}else a.set(u.array,h);h+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Gx=1/16;function vs(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function fr(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Pi={};function Vx(){return Pi.solid||(Pi.solid=new ai({vertexColors:!0})),Pi.solid}function Wx(){return Pi.glass||(Pi.glass=new ai({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Pi.glass}function Xx(){return Pi.glow||(Pi.glow=new qn({vertexColors:!0})),Pi.glow}var aa=new Vt;function Pn(n,{scale:t=Gx,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=vs(e),a={solid:[],glass:[],glow:[]};for(let h of n){if(!h)continue;let[c,u,d,f,m,y,v,g]=h;if(f<=0||m<=0||y<=0)continue;let p=new Rn(f*t,m*t,y*t);p.translate(c*t,(u+m/2)*t,d*t),aa.set(v);let C=1+(r()*2-1)*i,b=p.attributes.position.count,P=new Float32Array(b*3);for(let R=0;R<b;R++)P[R*3]=Math.min(1,aa.r*C),P[R*3+1]=Math.min(1,aa.g*C),P[R*3+2]=Math.min(1,aa.b*C);p.setAttribute("color",new an(P,3)),a[g&&a[g]?g:"solid"].push(p)}let o=new Fe;for(let[h,c]of Object.entries(a)){if(!c.length)continue;let u=Mu(c);c.forEach(m=>m.dispose());let d=h==="glass"?Wx():h==="glow"?Xx():Vx(),f=new Ne(u,d);f.castShadow=s&&h!=="glass",f.receiveShadow=s,o.add(f)}return o}function Eu(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,h,c,u,d,f]=a;t=Math.min(t,o-u/2),e=Math.max(e,o+u/2),s=Math.min(s,c-f/2),r=Math.max(r,c+f/2),i=Math.max(i,h+d)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var ci="#B9784A",we="#8A5634",bu="#D9A066",Ft="#FFFFFF",kn="#F2EEE8",jt="#2B1E3A";function rn(n,t,e,i,s,r,a=1){let o=[];for(let h=0;h<i;h+=a){let c=Math.round(Math.sqrt(Math.max(.25,i*i-(h+.5)*(h+.5))));o.push([n,t,e+h+a/2,c*2,s,a,r]),o.push([n,t,e-h-a/2,c*2,s,a,r])}return o}function Ms(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let h=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,h*2,1,i,s]),a.push([n,t-o-1,r+i/2,h*2,1,i,s])}return a}var ql={bed:()=>[[0,0,0,22,4,34,ci],[-10,0,-16,2,2,2,we],[10,0,-16,2,2,2,we],[-10,0,16,2,2,2,we],[10,0,16,2,2,2,we],[0,4,0,20,4,32,Ft],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,ci],[0,16,-17.5,18,2,2.4,bu],[0,0,17.5,22,10,2,ci]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,jt],[-2,11,3.6,1,1.2,.4,jt],[2,11,3.6,1,1.2,.4,jt],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,ci],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Ft]],clock:()=>[...Ms(0,0,6,1.5,we),...Ms(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,jt],[1.2,-.5,2.5,3.4,1,.4,jt],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,jt],[4.5,-.5,2.2,1,1,.4,jt],[-4.5,-.5,2.2,1,1,.4,jt]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,kn],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,kn],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,kn],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,we],[0,0,0,12,2,6,we],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,jt],[0,16,1,2.4,13,1.6,we],[0,29,1,3.4,4,1.8,jt],[0,3,2.6,4,1,.5,we],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,jt],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Ft],[3.5,0,-6,2.5,9,2.5,Ft],[-3.5,0,6,2.5,9,2.5,Ft],[3.5,0,6,2.5,9,2.5,Ft],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Ft],[0,13,8.5,6,9,5,Ft],[0,18,11.5,6,6,9,Ft],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,jt],[3.1,21,13,.4,1.5,1.5,jt],[-2,24,10,1.5,2.5,1.5,Ft],[2,24,10,1.5,2.5,1.5,Ft],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,we],[4.5,0,-4.5,1.5,8,1.5,we],[-4.5,0,4.5,1.5,8,1.5,we],[4.5,0,4.5,1.5,8,1.5,we],[0,8,0,11,1.5,11,ci],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,we],[4.5,9.5,-4.8,1.5,10,1.5,we],[0,15,-4.8,9,4,1.2,ci]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Ft],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Ft],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Ft],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...rn(0,0,0,6,1.2,"#E0A458"),...rn(0,1.2,0,5,.5,"#E8473C"),...rn(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Ft],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Ft],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Ft],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Ft]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,jt],[0,6.6,0,.8,.6,.8,jt],[2.5,5.6,-1,.8,1,.8,jt],[1,5,2.8,.8,.8,.8,jt],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Ft],...Ms(0,13.5,4.5,1.4,"#FF5C9A",-.7),...Ms(0,13.5,3.2,1.6,"#FFD43B",-.8),...Ms(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,jt],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,we],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,ci],[-6.5,1.5,4.6,11,4,.4,we],[6.5,1.5,4.6,11,4,.4,we],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Ft,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Ft],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,jt]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,we],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Ft],[-14,-7,1.5,4,3,2,Ft],[12,-8,1.5,6,3,2,Ft],[14,-7,1.5,4,3,2,Ft]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>Yl({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>Yl({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Ft],[0,4,-7.5,32,7,2,Ft],[0,4,7.5,32,7,2,Ft],[-15,4,0,2,7,13,Ft],[15,4,0,2,7,13,Ft],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Ft],[0,6,1.5,10,2,11,kn],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Ft],[0,18,-5,12,1.4,5,kn],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...Ms(0,0,8,1,"#C9A227"),...Ms(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Ft,"glow"],[-1,4,1.5,1,1,.2,Ft,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,jt],[2.6,7,3.5,.4,1.2,1.2,jt],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Ft],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Ft],[5,0,1,2,1,6,Ft],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Ft],[0,8,0,1.6,1.4,1.6,Ft],[0,9.4,0,1,1.6,1,Ft],[1,10.4,0,2.4,.8,1,Ft]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Ft],[3,7,5.6,1.5,1.5,.3,Ft],[0,11,0,2,.3,2,Ft],[5.6,7.5,1,.3,1.5,2,Ft],[-5.6,7.5,-2,.3,1.5,2,Ft]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...rn(0,e,0,i,1,Ft,.5))}return n.push([0,3,3.95,2.4,2,.4,jt],[3.95,3,0,.4,2,2.4,jt],[0,3,-3.95,2.4,2,.4,jt],[-3.95,3,0,.4,2,2.4,jt],[0,7.8,0,2.4,.4,2.4,jt],[2.6,5.6,2.6,1.4,1.2,1.4,jt],[-2.6,5.6,-2.6,1.4,1.2,1.4,jt],[2.6,1.2,-2.6,1.4,1.2,1.4,jt],[-2.6,1.2,2.6,1.4,1.2,1.4,jt]),n},butterfly:()=>[[0,-1,0,1,1,6,jt],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,jt],[.7,0,-3.5,.3,.3,2,jt]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,jt],[0,-2.1,1.8,4.2,4.2,1,jt],[0,-1.5,-3.8,3,3,2,jt],[-.8,-.5,-4.85,.5,.8,.3,Ft],[.8,-.5,-4.85,.5,.8,.3,Ft],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,jt]],bunny:()=>Yl({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Ft],[20,0,6,2,20,2,Ft],[0,18,6,42,2,2,Ft],[-20,0,-7,1.4,19,1.4,kn],[20,0,-7,1.4,19,1.4,kn],[0,18,-7,40,1.4,1.4,kn],[-20,18,0,1.4,1.4,14,kn],[20,18,0,1.4,1.4,14,kn],[0,0,-7,40,.8,1.4,kn],[-20,0,0,1.4,.8,14,kn],[20,0,0,1.4,.8,14,kn],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Ft],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,h=3.6-r*.6;for(let c of[-h,0,h])s.push([c,a,6.5-h,.3,o,.3,t],[c,a,6.5+h,.3,o,.3,t],[-h,a,6.5+c,.3,o,.3,t],[h,a,6.5+c,.3,o,.3,t]);s.push([0,a,6.5-h,2*h,.3,.3,t],[0,a,6.5+h,2*h,.3,.3,t],[-h,a,6.5,.3,.3,2*h,t],[h,a,6.5,.3,.3,2*h,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,jt],[8,0,3,.5,6.1,6.2,jt],[8,0,3,6.2,6.1,.5,jt]),s},fountain:()=>[...rn(0,0,0,16,2,"#A9B1BC"),...rn(0,2,0,16,3,"#C0C7D1"),...rn(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...rn(0,13,0,7,2,"#C0C7D1"),...rn(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,we],[15,0,13,16,2,12,we],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,we],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,we]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...rn(0,0,0,8,3,"#FF8A3D"),...rn(0,3,0,7,3,"#FF8A3D"),...rn(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...rn(0,0,0,20,.6,"#5CC0F7"),...rn(0,.6,0,15,.3,"#BDE7FF"),...rn(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...rn(-7,0,-6,9,.6,"#FF4F7B"),...rn(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...rn(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,ci],[0,4,7.8,13,3.5,.6,we],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,ci],[0,15.4,0,50,.3,28,Ft],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,we])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,we],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,ci])],sink:()=>[[0,0,0,52,15,17,Ft],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]],desk:()=>[[0,11,0,30,1.6,16,"#E8E2D8"],[0,12.6,0,29,.3,15,"#F7F4EE"],[-13.5,0,0,2,11,14,"#B8B2A8"],[13.5,0,0,2,11,14,"#B8B2A8"],[0,4,-6.5,25,7,1,"#CFC8BC"],[9,7,1,8,4,12,"#D8D1C5"],[9,8.6,7.1,3,.8,.4,"#8A8172"]],pc:()=>[[0,0,-3,5,.8,4,"#3A3A44"],[0,.8,-3.5,1.4,4,1.2,"#3A3A44"],[0,3.6,-3.2,15,9.5,1.3,"#26262E"],[0,4.2,-2.5,13.6,8.3,.2,"#5EC8FF","glow"],[-3,9.4,-2.3,6,1.2,.2,Ft,"glow"],[-2,7.4,-2.3,8,.9,.2,"#FFD43B","glow"],[-3.5,5.4,-2.3,4.5,1.2,.2,"#7ED957","glow"],[2.5,5.4,-2.3,4,1.2,.2,"#FF8FB1","glow"],[0,0,3.2,12,.7,3.6,"#E4E4EA"],[0,.7,3.2,11,.2,3,"#B9B9C4"],[8.6,0,3.4,1.8,.7,2.6,"#E4E4EA"]],ochair:()=>[[0,0,0,11,1,1.6,"#30303A"],[0,0,0,1.6,1,11,"#30303A"],[0,1,0,1.6,7,1.6,"#6B6B78"],[0,8,.5,11,2.2,11,"#3F5BD9"],[0,9.2,-5.2,1.6,2.5,1.2,"#6B6B78"],[0,11,-5.4,10,10,1.8,"#3F5BD9"],[0,12,-4.5,8,7,.4,"#5873F0"],[-5.8,10,1,1,3.5,1,"#30303A"],[5.8,10,1,1,3.5,1,"#30303A"],[-5.8,13,0,1.6,.8,7,"#30303A"],[5.8,13,0,1.6,.8,7,"#30303A"]],reception:()=>[[0,0,0,44,15,11,"#8E6CFF"],[0,15,0,46,1.2,13,"#F7F4EE"],[0,4,5.6,40,2,.4,"#FFD43B"],[-14,16.2,0,6,2,4,"#FFD43B"],[12,16.2,-1,4,6,1,"#26262E"],[12,16.6,-.4,3.4,5,.2,"#5EC8FF","glow"]],shelf:()=>[[0,0,0,26,30,8,ci],[0,0,3.9,23,28,.4,we],...[2,10,18].flatMap((n,t)=>[[0,n+6.6,3.5,23,.8,7,bu],...[-9,-5.5,-2,2,5.5,9].map((e,i)=>[e,n,3.2,2.6,6-(i+t)%3,6,["#FF5A5F","#3FA9F5","#FFD43B","#2EC27E","#8E6CFF","#FF9F43"][(i+t*2)%6]])])],cooler:()=>[[0,0,0,9,15,9,"#F2EEE8"],[0,10,4.6,5,3,.4,"#C0C7D1"],[-1.5,8,4.8,1.2,1.2,.8,"#3FA9F5"],[1.5,8,4.8,1.2,1.2,.8,"#FF5A5F"],[0,15,0,7,9,7,"#9FD8F5","glow"],[0,24,0,3,1.5,3,"#3FA9F5"]]};function Yl({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":jt],[-2,8.6,6.55,1,1.4,.4,jt],[2,8.6,6.55,1,1.4,.4,jt]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var gn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},desk:{surface:12.9/16},pc:{small:!0},reception:{surface:16.2/16},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},Su={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},ochair:{y:10.2,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]],kind:"piano"},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var de={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},me="#2B1E3A",be="#FFFFFF",_e="#FFD43B",Hr="#E8B800",Yx="rgba(255,120,160,0.55)",qx={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function la(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,h)=>{qx[o].forEach((c,u)=>{c.split("").forEach((d,f)=>{d==="1"&&r.push([-a/2+(h*4+f+.5)*s,i+(4-u)*s,e,s,s,.3,t])})})}),r}var _i=(n,t,e,i=_e,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Zx(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function $x(n,t,e){let i=(r,a,o=1,h=1)=>n.fillRect(r,a,o,h);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||me;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=be,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=Yx,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=me,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var ne=n=>n,Zl={boni:ne({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:ne({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,_e]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:ne({skin:de.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,be],[-1,5,2.6,1,1,.3,be],[1,5,2.6,1,1,.3,be]),n.head.push(..._i(3.5,8.5,5.5))}}),noam:ne({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(..._i(0,3,2.6))}}),pitzi:ne({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:ne({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:ne({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,_e])}}),lola:ne({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:ne({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:ne({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:ne({skin:de.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(..._i(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:ne({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,_e])}}),astro:ne({skin:de.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>Tu(n,"#FF5A5F")}),astro_g:ne({skin:de.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>Tu(n,"#8E6CFF")}),goli:ne({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:be,shoes:me,extra:n=>{n.body.push(...la("10",be,2.65)),n.root.push(...wu(6,0,4))}}),goli_g:ne({skin:de.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:be,shoes:me,extra:n=>{n.body.push(...la("10",be,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...wu(6,0,4))}}),sali:ne({skin:de.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...la("7",be,2.65)),n.armR.push(...Au(0,-13.5,0))}}),sali_g:ne({skin:de.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...la("7",be,2.65)),n.armR.push(...Au(0,-13.5,0))}}),ginga:ne({skin:de.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:de.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,_e],[2,-2,2.8,1,2.5,.6,_e])}}),ginga_g:ne({skin:de.tan,hair:"#2B1E14",style:"ponytail",shirt:_e,pants:"#F4F4F8",shoes:de.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:ne({skin:de.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:me,fringe:!1,extra:n=>Cu(n,"#FF5A5F")}),turbo_g:ne({skin:de.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:me,extra:n=>Cu(n,"#FF5C9A")}),ninja:ne({skin:de.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:de.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>Fu(n,_e)}),ninja_g:ne({skin:de.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:de.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>Fu(n,be)}),wizard_b:ne({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:me,extra:n=>Ru(n,"#2F7BD6")}),wizard_g:ne({skin:de.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:me,extra:n=>Ru(n,"#8E6CFF")}),dancer_b:ne({skin:de.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:be,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,_e])}}),dancer_g:ne({skin:de.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:ne({skin:de.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Pu(n)}),builder_g:ne({skin:de.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Pu(n)}),teacher_b:ne({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:me,glasses:me,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),teacher_g:ne({skin:de.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:me,glasses:me,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,be]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),police_b:ne({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:me,fringe:!1,extra:n=>Du(n)}),police_g:ne({skin:de.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:me,fringe:!1,extra:n=>Du(n)}),fire_b:ne({skin:de.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:me,fringe:!1,extra:n=>Iu(n)}),fire_g:ne({skin:de.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:me,fringe:!1,extra:n=>Iu(n)}),manager_b:ne({skin:de.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:me,extra:n=>Lu(n)}),manager_g:ne({skin:de.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:me,extra:n=>Lu(n)}),pilot_b:ne({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:me,fringe:!1,extra:n=>zu(n)}),pilot_g:ne({skin:de.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:me,fringe:!1,extra:n=>zu(n)}),soldier_b:ne({skin:de.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Nu(n)}),soldier_g:ne({skin:de.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Nu(n)})};function wu(n,t,e){return[[n,t,e,4.4,4.4,4.4,be],[n,t+1.4,e+2.25,1.6,1.6,.2,me],[n+2.25,t+1.4,e,.2,1.6,1.6,me],[n,t+4.45,e,1.6,.2,1.6,me]]}function Au(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,me],[n,t,e,.4,5.1,5.1,me]]}function Tu(n,t){n.head.push([0,10,0,12.4,1.6,12.4,be],[0,-.6,-6,12.4,10.6,1,be],[6,-.6,0,1,10.6,12.4,be],[-6,-.6,0,1,10.6,12.4,be],[0,-.6,6,12.4,1,1,be],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],..._i(0,3.8,2.8,_e,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function Cu(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,_e],[5.9,3,1,.4,3,1,_e]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function Fu(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function Ru(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],..._i(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],..._i(-2,4,2.6,_e,.6),..._i(2,1,2.6,_e,.6),..._i(-1,-3,3.1,_e,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],..._i(0,-9,1.5,_e,.7))}function Pu(n){n.head.push([0,8.5,0,11.2,3.2,11.2,_e],[0,8.5,.6,12.4,.8,12.4,_e],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,be],[0,5,2.6,9.2,1,.3,be]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function Du(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,me],[0,9.5,5.6,1.6,1.6,.4,_e]),n.body.push([0,0,0,9.4,1.2,5.4,me],[-2.4,5,2.6,1.4,1.4,.3,_e],..._i(2,4.5,2.6,_e,.5))}function Iu(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,_e]),n.body.push([0,1.5,0,9.4,1,5.4,_e],[0,4.5,0,9.4,1,5.4,_e]),n.armL.push([0,-4,0,3.4,1,3.6,_e]),n.armR.push([0,-4,0,3.4,1,3.6,_e]),n.legL.push([0,-3.5,0,4,.8,4.6,_e]),n.legR.push([0,-3.5,0,4,.8,4.6,_e])}function Lu(n){n.body.push([0,4,2.55,3,4,.3,be],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function zu(n){n.head.push([0,8.5,0,11,3,11,be],[0,8.5,6,9,.8,2.6,me],[0,8.4,0,11.1,.8,11.1,me],[0,9.5,5.6,2.4,1.4,.4,Hr]),n.body.push([0,3,2.6,1,4,.3,Hr],[-2.4,5.5,2.6,2,.8,.3,Hr]),n.armL.push([0,-6,0,3.4,.8,3.6,Hr]),n.armR.push([0,-6,0,3.4,.8,3.6,Hr])}function Nu(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,_e]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function Jx(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,be])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,me]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,me],[.8,4.2,4.95,.6,.8,.2,me],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Uu=Object.keys(Zl);function $l(n,{shadows:t=!0}={}){let e=Zl[n]||Zl.boni,i=ge({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Zx(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[L,k]of[[s.armL,1],[s.armR,-1]])L.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let L of[s.legL,s.legR])L.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&Jx(i,s),i.extra&&i.extra(s);let a=fr(n),o=(L,k)=>Pn(L,{seed:a+k,jitter:.035,shadows:t}),h=new Fe,c=1/16,u=(L,k,tt,w,D)=>{let et=new Fe;return et.position.set(k*c,tt*c,w*c),et.add(o(L,D)),h.add(et),et},d=u(s.legL,2.1,7,0,1),f=u(s.legR,-2.1,7,0,2),m=u(s.body,0,7,0,3),y=u(s.head,0,15,0,4),v=u(s.armL,6,14.5,0,5),g=u(s.armR,-6,14.5,0,6);s.root.length&&h.add(o(s.root,7));let p=document.createElement("canvas");p.width=20,p.height=20;let C=p.getContext("2d"),b=new $n(p);b.magFilter=Xe,b.minFilter=Xe,b.colorSpace=Ye;let P=new Ne(new cr(10*c,10*c),new ai({map:b}));P.position.set(0,5*c,5.02*c),y.add(P);let R="",F=L=>{L!==R&&(R=L,$x(C,i,L),b.needsUpdate=!0)};return F("happy"),{id:n,root:h,head:y,body:m,armL:v,armR:g,legL:d,legR:f,setMood:F,height:25*c}}function Jl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,h=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=h,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var Bu={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var Ou=Bu.layouts,Kl=n=>Ou.find(t=>t.id===n)||Ou[0];function jx(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),Kl(n)}var ku=jx();function Qx(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:ku.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||ku.id,n.street=!0,n)}var Hn=Qx(),ca=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),t1=7;function e1(n){let t=ca(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!Hn.street)return n;let s=(u,d)=>({x:i-d,z:u}),r=n.rooms.map(u=>{let d=s(u.x0,u.z0),f=s(u.x1,u.z1);return Ce(ge({},u),{x0:Math.min(d.x,f.x),x1:Math.max(d.x,f.x),z0:Math.min(d.z,f.z),z1:Math.max(d.z,f.z)})}),a=n.doors.map(u=>u.axis==="x"?Ce(ge({},u),{axis:"z",c:u.c,p:i-u.p}):Ce(ge({},u),{axis:"x",c:i-u.c,p:u.p})),o={N:"E",S:"W",W:"N",E:"S"},h={};Object.entries(n.windows||{}).forEach(([u,d])=>{let f=u[0],m=u.slice(1),y=o[m],v=g=>m==="W"||m==="E"?i-g:g;h[f+y]=Array.isArray(d)?d.map(v):v(d)});let c={to:s,back:(u,d)=>({x:d,z:i-u}),rot:3};return Ce(ge({},n),{rooms:r,doors:a,windows:h,turn:c})}var jl=ca(Kl(Hn.houses[0].layout).rooms).z1,Hu=jl,Tt=[],ke=[],_n={},De=[];{let n=0;Hn.houses.forEach((t,e)=>{let i=e1(Kl(e===0?Hn.houses[0].layout:t.layout)),s=ca(i.rooms),r=e===0?0:n+t1-s.x0,a=jl-s.z1,o=e*5;i.rooms.forEach((c,u)=>Tt.push({x0:c.x0+r,x1:c.x1+r,z0:c.z0+a,z1:c.z1+a,garden:!!c.garden,kind:u,house:e})),i.doors.forEach(c=>ke.push({a:c.a+o,b:c.b+o,axis:c.axis,c:c.c+(c.axis==="x"?r:a),p:c.p+(c.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([c,u])=>{let d=Number(c[0]),f=c.slice(1),m=f==="N"||f==="S"?r:a;_n[`${d+o}${f}`]=Array.isArray(u)?u.map(y=>y+m):u+m});let h={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};De.push(Ce(ge(Ce(ge({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),h),{garden:o+i.rooms.findIndex(c=>c.garden)})),n=Math.max(n,h.x1)})}var yn=Hn.street?Tt.length:-1,Ct={roads:[],lines:[],blocks:{},buildings:[],park:-1,goods:[]},n1=[["pasta","\u{1F35D}","pasta",16],["rice","\u{1F35A}","rice",15],["bread","\u{1F35E}","bread",14],["cheese","\u{1F9C0}","cheese",22],["eggs","\u{1F95A}","eggs",20],["milk","\u{1F95B}","milk",12],["apple","\u{1F34E}","apple",5],["banana","\u{1F34C}","banana",4],["orange","\u{1F34A}","orange",5],["pear","\u{1F350}","pear",6],["peach","\u{1F351}","peach",7],["mango","\u{1F96D}","mango",9],["kiwi","\u{1F95D}","kiwi",4],["lemon","\u{1F34B}","lemon",3],["avocado","\u{1F951}","avocado",8],["carrot","\u{1F955}","carrot",3],["tomato","\u{1F345}","tomato",4],["cucumber","\u{1F952}","cucumber",3],["potato","\u{1F954}","potato",4],["pepper","\u{1FAD1}","pepper",6],["onion","\u{1F9C5}","onion",3]].map(([n,t,e,i])=>({id:n,emoji:t,en:e,price:i,tag:i+" \u20AA"})),i1={pasta:"#F2C14E",rice:"#FFFFFF",bread:"#C98A55",cheese:"#FFD43B",eggs:"#F3E2C3",milk:"#EAF4FF",apple:"#E53935",banana:"#FFE135",orange:"#FB8C00",pear:"#C0CA33",peach:"#FFAB91",mango:"#FFB300",kiwi:"#7CB342",lemon:"#FFF176",avocado:"#558B2F",carrot:"#FF7043",tomato:"#E53935",cucumber:"#43A047",potato:"#BCAAA4",pepper:"#66BB6A",onion:"#D7B899"},Vr=-2,Ss=-3,bs=[];if(Hn.street){let n=jl,t=9,e=Math.max(...De.map(V=>V.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,h=n+101,c=(V,Z,rt,ct,gt)=>(Tt.push({x0:Z,x1:ct,z0:rt,z1:gt,garden:!0,street:!0,kind:-1,house:-1,name:V}),Ct.roads.push(Tt.length-1),Tt.length-1),u=c("top",i,n,s,n+t);for(let V of De){let Z=Tt[V.garden];ke.push({a:V.garden,b:u,axis:"z",c:n,p:Math.round((Z.x0+Z.x1)/2),gate:!0})}let d=c("left",i,n+t,i+t,a),f=c("left",i,a+t,i+t,o),m=c("right",s-t,n+t,s,a),y=c("right",s-t,a+t,s,o),v=c("mid",r,n+t,r+t,a),g=c("mid",r,a+t,r+t,o),p=c("cross",i-12,a,s+12,a+t),C=c("bottom",i,o,s,o+t),b=c("mid",r,o+t,r+t,h),P=(V,Z,rt,ct,gt,Ot=t)=>ke.push({a:V,b:Z,axis:rt,c:ct,p:gt,w:Ot});for(let[V,Z,rt]of[[u,d,i],[u,v,r],[u,m,s-t]])P(V,Z,"z",n+t,rt+t/2);for(let[V,Z,rt]of[[d,p,i],[v,p,r],[m,p,s-t]])P(V,Z,"z",a,rt+t/2);for(let[V,Z,rt]of[[p,f,i],[p,g,r],[p,y,s-t]])P(V,Z,"z",a+t,rt+t/2);for(let[V,Z,rt]of[[f,C,i],[g,C,r],[y,C,s-t]])P(V,Z,"z",o,rt+t/2);P(C,b,"z",o+t,r+t/2);let R={x0:i+t,x1:r,z0:n+t,z1:a};Tt.push(Ce(ge({},R),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let F=Tt.length-1;Ct.park=F;let L=Math.round((R.x0+R.x1)/2),k=Math.round((R.z0+R.z1)/2);P(F,u,"z",R.z0,L,2.6),P(F,p,"z",R.z1,L,2.6),P(F,d,"x",R.x0,k,2.6),P(F,v,"x",R.x1,k,2.6);let tt=(R.z0+R.z1)/2-.9-1.2,w={x0:R.x0+4,x1:R.x0+12,z0:tt-8,z1:tt},D={x0:R.x1-11,x1:R.x1-4,z0:tt-6,z1:tt};bs.push(w,D),Ct.pond=w,Ct.play=D,Ct.trees=[[R.x0+2.5,R.z0+2.5],[R.x1-2.5,R.z0+2.5],[R.x0+2.5,R.z1-2.5],[R.x1-2.5,R.z1-2.5],[R.x0+16,R.z0+4],[R.x0+18,R.z1-4]];for(let[V,Z]of Ct.trees)bs.push({x0:V-.3,x1:V+.3,z0:Z-.3,z1:Z+.3});Ct.benches=[[L-3,R.z0+5.5],[L+3,R.z1-5.5]];for(let[V,Z]of Ct.benches)bs.push({x0:V-1,x1:V+1,z0:Z-.35,z1:Z+.35});Ct.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:h},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Ct.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Ct.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:h,F:n,RW:t};let et=(V,Z,rt,ct,gt,Ot,K,st,Mt)=>Ct.buildings.push({x:V,z:Z,w:rt,d:ct,floors:gt,color:Ot,sign:K,kind:st,sub:Mt}),it={x0:r+t,x1:s-t,z0:n+t,z1:a},U={x0:i+t,x1:r,z0:a+t,z1:o},X={x0:r+t,x1:s-t,z0:a+t,z1:o},j=(V,Z)=>{let rt=(V.x1-V.x0-2-(Z-1)*1.5)/Z;return[...Array(Z)].map((ct,gt)=>({x:V.x0+1+rt/2+gt*(rt+1.5),w:rt}))};{let V=Hn.shops&&Hn.shops.length?Hn.shops:o1(),Z=(it.x1-it.x0-2-1.5)/2,rt=12;V.slice(0,4).forEach((ct,gt)=>{let Ot=it.x0+1+gt%2*(Z+1.5),K=gt<2;a1(K?u:p,Ot,K?it.z0:it.z1-rt,Z,rt,K?"N":"S",ct,-4-gt)})}s1(U,p),j(U,2).forEach((V,Z)=>et(V.x,U.z1-5,V.w,6,2,["#FFF3A0","#C8B6FF"][Z],["\u{1F4DA} \u05E1\u05E4\u05E8\u05D9\u05D9\u05D4","\u{1F3E6} \u05D1\u05E0\u05E7"][Z],"civic"));let N=j(X,3);et(N[0].x,X.z0+6,N[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),et(N[1].x,X.z0+6,N[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),et(N[2].x,(X.z0+X.z1)/2,N[2].w,X.z1-X.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),et((N[0].x+N[1].x)/2,X.z1-5.5,N[1].x-N[0].x+N[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),et(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),r1(C,r+t+1,o+t),et(r+t+29,o+t+7,10,8,1,"#FFE0E0","\u{1F4EE} \u05D3\u05D5\u05D0\u05E8","shop"),et(i-8,n+18,7,8,1,"#F7E3C8","","home"),et(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),et(s+8,n+18,8,8,1,"#DDE7F7","","home"),et(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}function s1(n,t){let e=Math.round((n.x0+n.x1)/2),i=n.z0,s=(v,g,p,C,b,P,R)=>(Tt.push({x0:g,x1:C,z0:p,z1:b,garden:!1,kind:P,house:Vr,office:v,wall:R}),Tt.length-1),r=s("lobby",e-4,i,e+4,i+6,11,"#FFF3D6"),a=s("a",e-12,i,e-4,i+6,10,"#DCE9F7"),o=s("b",e+4,i,e+12,i+6,10,"#E2F4DC"),h=s("hall",e-12,i+6,e+12,i+9,12,"#F4F1EA"),c=s("c",e-12,i+9,e-4,i+15,10,"#FBE3EC"),u=s("mine",e-4,i+9,e+4,i+15,13,"#FFE7A8"),d=s("e",e+4,i+9,e+12,i+15,10,"#E8E0FF");ke.push({a:r,b:t,axis:"z",c:i,p:e});for(let[v,g]of[[r,e],[a,e-8],[o,e+8]])ke.push({a:v,b:h,axis:"z",c:i+6,p:g});for(let[v,g]of[[c,e-8],[u,e],[d,e+8]])ke.push({a:v,b:h,axis:"z",c:i+9,p:g});_n[`${a}N`]=[e-10.5,e-6],_n[`${o}N`]=[e+6,e+10.5],_n[`${r}N`]=[e-2.6,e+2.6],_n[`${c}S`]=[e-10,e-6],_n[`${u}S`]=[e-2,e+2],_n[`${d}S`]=[e+6,e+10],_n[`${a}W`]=i+3,_n[`${c}W`]=i+12,_n[`${o}E`]=i+3,_n[`${d}E`]=i+12;let f=[],m=(v,g,p,C,b=0)=>f.push({id:"w:"+v,model:g,gx:p,gz:C,rot:b,inRoom:!0,locked:!0,town:!0}),y=(v,g,p)=>{m("desk_"+v,"desk",g,p),m("pc_"+v,"pc",g,p-.05),m("chair_"+v,"ochair",g,p+1.05,2)};y("a",e-8,i+1.4),m("plant_a","plant",e-11.2,i+5.1),m("shelf_a","shelf",e-4.5,i+3,3),y("b",e+8,i+1.4),m("cooler_b","cooler",e+11.3,i+5.2),m("plant_b","plant",e+4.8,i+5.1),y("c",e-8,i+11.4),m("shelf_c","shelf",e-11.5,i+12,1),m("plant_c","plant",e-4.8,i+14.2),y("e",e+8,i+11.4),m("plant_e","plant",e+11.2,i+14.2),m("books_e","books",e+8.7,i+11.3),y("mine",e+1.4,i+11.5),m("plant_mine","plant",e-3.2,i+14.2),m("shelf_mine","shelf",e-3.5,i+11.6,1),m("books_mine","books",e+2.15,i+11.35),m("pic_mine","picture",e+2.6,i+9.3),m("desk_boss","reception",e+2.3,i+3,3),m("plant_l1","plant",e-3.2,i+.9),m("plant_l2","plant",e+3.2,i+.9),m("cooler_l","cooler",e-3.3,i+4.6),m("clock_l","clock",e-2,i+5.8),Ct.office={lobby:r,hall:h,mine:u,rooms:[r,a,o,h,c,u,d],x0:e-12,x1:e+12,z0:i,z1:i+15,cx:e,items:f,chair:"w:chair_mine",boss:{id:"w:manager_g",model:"manager_g",x:e+3.3,z:i+3,yaw:-Math.PI/2},meet:{x:e+1.1,z:i+3},workers:[["teacher_g","a"],["pilot_b","b"],["builder_b","c"],["dancer_g","e"]].map(([v,g])=>({id:"w:"+v,model:v,chair:"w:chair_"+g}))}}function r1(n,t,e){Tt.push({x0:t,x1:t+18,z0:e,z1:e+12,garden:!1,kind:14,house:Ss,shop:!0,wall:"#FFF8E6"});let r=Tt.length-1,a=t+3;ke.push({a:r,b:n,axis:"z",c:e,p:a}),_n[`${r}N`]=[t+9,t+12.5,t+16],_n[`${r}E`]=e+6;let o=(g,p,C,b)=>bs.push({x0:t+g,x1:t+p,z0:e+C,z1:e+b}),h={x0:6.5,x1:10,z0:1.6,z1:2.4};o(h.x0,h.x1,h.z0,h.z1),o(.3,1.7,.5,2.7);let c=[{z0:4.6,z1:5.4},{z0:8,z1:8.8}],u=4.5,d=15.5;for(let g of c)o(u,d,g.z0,g.z1);o(4.5,15.5,11.1,12);let f=Hn.foods&&Hn.foods.length?Hn.foods:n1,m=[{z:c[0].z0,out:-1},{z:c[0].z1,out:1},{z:c[1].z0,out:-1},{z:c[1].z1,out:1}],y=[],v=0;m.forEach((g,p)=>{let C=Math.floor(f.length/4)+(p<f.length%4?1:0),b=(d-u)/Math.max(1,C);for(let P=0;P<C;P++,v++){let R=t+u+b*(P+.5),F=e+g.z;y.push({food:f[v],x:R,z:F,w:b,out:g.out,stand:{x:R,z:F+g.out*.95},yaw:g.out<0?0:Math.PI})}}),Ct.store={room:r,x0:t,x1:t+18,z0:e,z1:e+12,cx:t+18/2,door:{x:a,z:e},entry:{x:a,z:e+1.7},outside:{x:a,z:e-2},counter:{x0:t+h.x0,x1:t+h.x1,z0:e+h.z0,z1:e+h.z1},cashier:{id:"g:cashier",model:"sali_g",x:t+8.6,z:e+.9,yaw:0},pay:{x:t+8.4,z:e+3.35},shopper:{id:"g:shopper",model:"teacher_b",x:t+12.5,z:e+10,yaw:Math.PI},rows:c.map(g=>({x0:t+u,x1:t+d,z0:e+g.z0,z1:e+g.z1})),slots:y}}function o1(){let n=(t,e,i,s)=>({id:t,emoji:e,en:i,he:i,price:s});return[{key:"furniture",title:"\u{1F6CB}\uFE0F \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",sub:"Furniture",color:"#FFB86B",items:[n("bed","\u{1F6CF}\uFE0F","bed",300),n("sofa","\u{1F6CB}\uFE0F","sofa",350),n("table","\u{1F37D}\uFE0F","table",300),n("chair","\u{1FA91}","chair",120),n("armchair","\u{1F4BA}","armchair",200),n("bathtub","\u{1F6C1}","bathtub",400),n("toilet","\u{1F6BD}","toilet",250),n("nightstand","\u{1F5C4}\uFE0F","nightstand",150)]},{key:"decor",title:"\u{1F5BC}\uFE0F \u05E2\u05D9\u05E6\u05D5\u05D1 \u05DC\u05D1\u05D9\u05EA",sub:"Home decor",color:"#C8B6FF",items:[n("picture","\u{1F5BC}\uFE0F","picture",140),n("clock","\u{1F570}\uFE0F","clock",130),n("lamp","\u{1F4A1}","lamp",120),n("rug_heart","\u2764\uFE0F","heart rug",160),n("plant","\u{1FAB4}","plant",90),n("mirror","\u{1FA9E}","mirror",200)]},{key:"toys",title:"\u{1F9F8} \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD",sub:"Toys",color:"#FF8FB1",items:[n("teddy","\u{1F9F8}","teddy bear",150),n("guitar","\u{1F3B8}","guitar",350),n("ball","\u26BD","ball",110),n("piano","\u{1F3B9}","piano",700),n("tv","\u{1F4FA}","TV",500),n("unicorn","\u{1F984}","unicorn",900)]},{key:"garden",title:"\u{1F33B} \u05D2\u05D9\u05E0\u05D4 \u05D5\u05D7\u05D9\u05D5\u05EA",sub:"Garden & pets",color:"#9BE38F",items:[n("tree","\u{1F333}","tree",400),n("flower","\u{1F33B}","flower",90),n("cat","\u{1F431}","cat",600),n("dog","\u{1F436}","dog",600),n("fountain","\u26F2","fountain",700),n("butterfly","\u{1F98B}","butterfly",120)]}]}var Gu=n=>n<=Ss;function a1(n,t,e,i,s,r,a,o){Tt.push({x0:t,x1:t+i,z0:e,z1:e+s,garden:!1,kind:15,house:o,shop:!0,wall:a.wall||"#FFF6FB"});let h=Tt.length-1,c=r==="N"?1:-1,u=r==="N"?e:e+s,d=D=>t+D,f=D=>u+c*D,m=(D,et)=>({x:d(D),z:f(et)}),y=D=>c>0?D:Math.PI-D,v=(D,et,it,U)=>bs.push({x0:d(D),x1:d(et),z0:Math.min(f(it),f(U)),z1:Math.max(f(it),f(U))}),g=t+3;ke.push({a:h,b:n,axis:"z",c:u,p:g}),_n[`${h}${r}`]=[t+9,t+12.5],_n[`${h}E`]=e+s/2;let p={x0:6.5,x1:10,z0:1.6,z1:2.4};v(p.x0,p.x1,p.z0,p.z1),v(.3,1.7,.5,2.7);let C=a.items||[],b=[4.6,7.6,10.4],P=Math.max(1,Math.ceil(C.length/b.length)),R=3.6,L=(i-1.6-R)/P,k=Math.min(1.5,L-.45),tt=C.map((D,et)=>{let it=Math.floor(et/P),U=et%P,X=R+L*(U+.5),j=b[it];return v(X-k/2,X+k/2,j-k/2,j+k/2),Ce(ge({item:D},m(X,j)),{w:L,size:k,stand:m(X,j-k/2-.75),yaw:y(0),rot:c>0?2:0})}),w={key:a.key,title:a.title,sub:a.sub,color:a.color||"#FFB86B",house:o,room:h,face:r,f:c,x0:t,x1:t+i,z0:e,z1:e+s,cx:t+i/2,door:{x:g,z:u},entry:m(3,1.7),outside:m(3,-2),counter:{x0:d(p.x0),x1:d(p.x1),z0:Math.min(f(p.z0),f(p.z1)),z1:Math.max(f(p.z0),f(p.z1))},cashier:Ce(ge({id:"s:"+a.key,model:a.cashier||"manager_b"},m(8.6,.9)),{yaw:y(0)}),pay:m(8.4,3.35),carts:[0,1,2].map(D=>m(1,1+D*.45)),spots:tt};Ct.goods.push(w)}var In=n=>n>=0&&Tt[n]?Tt[n].house:-1,Nt=ca(Tt),Gn={x0:De[0].x0,x1:De[0].x1,z0:De[0].z0,z1:De[0].z1},Ql={x:(Gn.x0+Gn.x1)/2,z:(Gn.z0+Gn.z1)/2},Dn=3,xn=.16,Jn=1.7,Gr=2.3,pr=.16;function Vu(n,t=0){let e=s=>Tt[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function l1(n){let t=ke.find(e=>e.gate&&e.a===De[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function Qt(n,t){for(let e=0;e<Tt.length;e++){let i=Tt[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Di(n){let t=Tt[n];return new H((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var mr=[];function Wu(n,t){let e=0;for(let i of mr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function c1(){let n=[];return Tt.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,h=ke.filter(u=>(u.a===e||u.b===e)&&u.axis===s&&u.c===r&&u.p>a&&u.p<o).map(u=>u.p).sort((u,d)=>u-d),c=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:h,inward:c,lowered:!1,k:1})}}),n}function Xu(n,t,e){let i=Tt[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let c of["S","W","E"])s[c]<s[r]&&(r=c);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),h=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+xn,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-xn,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+xn,z:h,rotY:Math.PI/2}:{side:r,x:i.x1-xn,z:h,rotY:-Math.PI/2}}function Yu(n){let t={walls:c1(),wallGroups:[]},e=vs(7),i=Ql,s=[],r=Nt;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=d=>d[Math.floor(e()*d.length)];Tt.forEach(d=>{if(!d.street)for(let f=d.x0;f<d.x1;f++)for(let m=d.z0;m<d.z1;m++){let y;d.kind===0?y=a(["#E8B98A","#E2B080","#EDC296"]):d.kind===1?y=(f+m)%2?"#B8C7E0":"#FFFFFF":d.kind===2?y=a(["#D29E6C","#C99463","#D8A673"]):d.kind===3?y=(f+m)%2?"#CDEBFF":"#FFFFFF":d.kind===10?y=a(["#B9C6D8","#B3C0D2","#BECADB"]):d.kind===11?y=(f+m)%2?"#E9E2D6":"#F8F4EC":d.kind===12?y=a(["#D9D3C6","#D3CCBF"]):d.kind===13?y=a(["#F2C48D","#EDBD84","#F5CB97"]):d.kind===14?y=(f+m)%2?"#E6EEF2":"#FFFFFF":d.kind===15?y=a(["#E9D5B5","#E3CDAB","#EEDCBE"]):y=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(f+.5)*16,-3,(m+.5)*16,16,3,16,y])}});let o=[],h=(d,f)=>o.push([d*16,0,f*16,2,11,2,"#FFFFFF"],[d*16,11,f*16,1.4,1.4,1.4,"#F2EEE8"]);for(let d of De){let f=d.garden,m=Tt[f],y=ke.find(P=>(P.a===f||P.b===f)&&!P.gate),v=ke.find(P=>P.gate&&P.a===f),g=[];if(y){let P=y.axis==="x"?{x:y.c,z:y.p}:{x:y.p,z:y.c},R=y.axis==="x"?{x:y.c===m.x0?1:-1,z:0}:{x:0,z:y.c===m.z0?1:-1},F=v?{x:v.p,z:v.c}:{x:P.x+R.x*(m.x1-m.x0),z:P.z+R.z*(m.z1-m.z0)},L=y.axis==="x"?{x:F.x,z:P.z}:{x:P.x,z:F.z};for(let[k,tt]of[[P,L],[L,F]]){let w=Math.ceil(Math.hypot(tt.x-k.x,tt.z-k.z)/.9);for(let D=0;D<=w;D++)g.push({x:k.x+(tt.x-k.x)*D/Math.max(w,1),z:k.z+(tt.z-k.z)*D/Math.max(w,1)})}g.forEach((k,tt)=>{Qt(k.x,k.z)!==f&&!(v&&Math.abs(k.z-v.c)<.6)||s.push([k.x*16,-2.8,k.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let p=(P,R)=>g.some(F=>Math.abs(F.x-P)<.8&&Math.abs(F.z-R)<.8),C=(m.x1-m.x0)*(m.z1-m.z0);for(let P=0;P<Math.round(C/5);P++){let R=m.x0+.3+e()*(m.x1-m.x0-.6),F=m.z0+.3+e()*(m.z1-m.z0-.6);p(R,F)||s.push([R*16,0,F*16,1.2,2+e()*2,1.2,"#5CB83A"])}let b=(P,R)=>{let F=Qt(P,R);return F>=0&&!Tt[F].garden};for(let P of["N","S","W","E"]){let R=P==="N"||P==="S",F=R?m.x0:m.z0,L=R?m.x1:m.z1,k=P==="N"?m.z0:P==="S"?m.z1:P==="W"?m.x0:m.x1,tt=P==="N"?m.z0+.1:P==="S"?m.z1-.1:P==="W"?m.x0+.1:m.x1-.1,w=P==="N"||P==="W"?-.4:.4,D=X=>R?[X,tt]:[tt,X],et=X=>R?b(X,tt+w):b(tt+w,X),it=ke.filter(X=>(X.a===f||X.b===f)&&X.axis===(R?"z":"x")&&X.c===k).map(X=>X.p),U=X=>it.some(j=>Math.abs(X-j)<.9);for(let X=F+.5;X<L;X+=1){if(et(X)||U(X))continue;h(...D(X));let j=X+1;if(j<L&&!et(j)&&!U(j)){let[N,V]=D(X+.5);o.push(R?[N*16,6,V*16,16,1.5,1,"#FFFFFF"]:[N*16,6,V*16,1,1.5,16,"#FFFFFF"])}}}}let c=(d,f)=>Tt.some(m=>d>m.x0-.6&&d<m.x1+.6&&f>m.z0-.6&&f<m.z1+.6);for(let d=0;d<40*De.length;d++){let f=Nt.x0-6+e()*(Nt.x1-Nt.x0+12),m=Nt.z0-6+e()*(Hu-Nt.z0+6);c(f,m)||(e()<.5?s.push([f*16,-4,m*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([f*16,-4,m*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}yn>=0&&u1(s,o,e,a);let u=Pn(s,{seed:3,jitter:.03});if(u.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),n.add(u),n.add(Pn(o,{seed:11,jitter:.03})),yn>=0&&n.add(y1()),t.roofs=[],yn>=0){De.forEach((m,y)=>{let v=[],g=m.roof||(y===0?"#F27BA8":"#4A90D9"),p="#"+new Vt(g).multiplyScalar(.85).getHexString();Tt.forEach(b=>{if(b.house!==y||b.garden)return;let P=b.x1-b.x0,R=b.z1-b.z0,F=(b.x0+b.x1)/2,L=(b.z0+b.z1)/2;for(let k=0;k<5;k++){let tt=k*Math.min(P,R)*.11;if(P-tt*2<=.4||R-tt*2<=.4)break;v.push(ot(F,k*.4,L,P+.4-tt*2,.4,R+.4-tt*2,k%2?g:p))}});let C=Pn(v,{seed:40+y,jitter:.03});C.position.y=Dn,n.add(C),t.roofs.push({house:y,group:C,k:1})});let d=Ct.office;if(d){let m=d.x1-d.x0,y=d.z1-d.z0,v=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,p=[ot(v,0,g,m+.4,.3,y+.4,"#8796B0"),ot(v,.3,g,m-.6,.06,y-.6,"#A9B6CB")];for(let[b,P,R,F]of[[v,d.z0-.1,m+.4,.2],[v,d.z1+.1,m+.4,.2],[d.x0-.1,g,.2,y+.4],[d.x1+.1,g,.2,y+.4]])p.push(ot(b,.3,P,R,.4,F,"#6F7E99"));p.push(ot(v+6,.3,g+2,2,.8,2,"#C0C7D1"),ot(v-7,.3,g-3,1.4,.5,1.4,"#C0C7D1"));let C=Pn(p,{seed:77,jitter:.02});C.position.y=Dn,n.add(C),t.roofs.push({house:Vr,group:C,k:1})}let f=Ct.store;if(f){let m=f.x1-f.x0,y=f.z1-f.z0,v=(f.x0+f.x1)/2,g=(f.z0+f.z1)/2,p=[ot(v,0,g,m+.4,.3,y+.4,"#5CA86A"),ot(v,.3,g,m-.6,.06,y-.6,"#8ACB93")];for(let[R,F,L,k]of[[v,f.z0-.1,m+.4,.2],[v,f.z1+.1,m+.4,.2],[f.x0-.1,g,.2,y+.4],[f.x1+.1,g,.2,y+.4]])p.push(ot(R,.3,F,L,.4,k,"#3F8A4E"));let C=Pn(p,{seed:78,jitter:.02});C.position.y=Dn,n.add(C),t.roofs.push({house:Ss,group:C,k:1});let b=new Fe;t.foodPicks=[];let P=new qn({visible:!1});for(let R of f.slots){if(!R.food)continue;let F=_1(R.food),L=Math.min(1,R.w*.8/F.scale.x);F.scale.multiplyScalar(L),F.position.set(R.x,1.62+F.scale.y/2,R.z+R.out*.3),F.userData={kind:"food",id:R.food.id},b.add(F);let k=new Ne(new Rn(R.w*.96,1.6,.55),P);k.position.set(R.x,.8,R.z+R.out*.22),k.userData={kind:"food",id:R.food.id},b.add(k),t.foodPicks.push(F,k)}n.add(b)}for(let m of Ct.goods){let y=m.x1-m.x0,v=m.z1-m.z0,g=(m.x0+m.x1)/2,p=(m.z0+m.z1)/2,C="#"+new Vt(m.color).multiplyScalar(.75).getHexString(),b=[ot(g,0,p,y+.4,.3,v+.4,C),ot(g,.3,p,y-.6,.06,v-.6,m.color)];for(let[R,F,L,k]of[[g,m.z0-.1,y+.4,.2],[g,m.z1+.1,y+.4,.2],[m.x0-.1,p,.2,v+.4],[m.x1+.1,p,.2,v+.4]])b.push(ot(R,.3,F,L,.4,k,C));let P=Pn(b,{seed:80+m.house,jitter:.02});P.position.y=Dn,n.add(P),t.roofs.push({house:m.house,group:P,k:1})}}return t.wallParent=new Fe,n.add(t.wallParent),t.setWallColors=d=>h1(t,d),t}function h1(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||Tt[e.room].wall||"#FFF1DC",s=[],r=[],a=e.from;for(let f of e.doors)r.push([a,f-Jn/2,0,Dn],[f-Jn/2,f+Jn/2,Gr,Dn]),a=f+Jn/2;r.push([a,e.to,0,Dn]);let o=e.c+e.inward*xn/2,h=(f,m,y,v,g,p=xn,C=0,b)=>{let P=m-f;if(P<=0)return;let R=(f+m)/2,F=o+e.inward*C;e.axis==="z"?s.push([R*16,y*16,F*16,P*16,(v-y)*16,p*16,g,b]):s.push([F*16,y*16,R*16,p*16,(v-y)*16,P*16,g,b])};for(let[f,m,y,v]of r)h(f,m,y,v,i),h(f,m,y,Math.min(v,.18),"#FFFFFF",xn+.04,.02),Tt[e.room].kind===3&&h(f,m,y,Math.min(v,1.3),"#9FD8F5",xn+.04,.02),v>=Dn&&h(f,m,Dn-.12,Dn,"#FFFFFF",xn+.02,0);for(let f of e.doors)h(f-Jn/2-.12,f-Jn/2,0,Gr,"#FFFFFF",xn+.06,.02),h(f+Jn/2,f+Jn/2+.12,0,Gr,"#FFFFFF",xn+.06,.02),h(f-Jn/2-.12,f+Jn/2+.12,Gr,Gr+.12,"#FFFFFF",xn+.06,.02);let c=_n[`${e.room}${e.side}`],u=c==null?[]:Array.isArray(c)?c:[c];for(let f of u)h(f-1.05,f+1.05,1.05,2.55,"#FFFFFF",xn+.06,0),h(f-.9,f+.9,1.2,2.4,"#BDE7FF",xn+.08,0,"glow"),h(f-.04,f+.04,1.2,2.4,"#FFFFFF",xn+.1,0),h(f-.9,f+.9,1.76,1.84,"#FFFFFF",xn+.1,0);let d=Pn(s,{seed:e.room*10+e.c,jitter:.015});d.scale.y=e.k,e.group=d,n.wallGroups.push(d),n.wallParent.add(d)}}function qu(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let h=o.house===r?0:1;o.k+=(h-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Dn+(1-o.k)*4}let a=o=>(n.roofs||[]).some(h=>h.house===Tt[o].house&&h.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let h=o.axis==="z"?t.z:t.x,c=o.axis==="z"?e.z:e.x,u=!s&&(h-o.c)*(c-o.c)<0;o.lowered=u;let d=u?.12:1;o.k+=(d-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function Zu(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var ot=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function u1(n,t,e,i){let{x0:s,x1:r,F:a}=Ct.box;for(let c of Ct.roads){let u=Tt[c];n.push(ot((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(c,u,d)=>Ct.lines.some(f=>f!==d&&(f.axis==="x"?Math.abs(u-f.c)<2.6&&c>f.a-.1&&c<f.b+.1:Math.abs(c-f.c)<2.6&&u>f.a-.1&&u<f.b+.1));for(let c of Ct.lines){let u=c.b-c.a,d=(c.a+c.b)/2;c.axis==="x"?n.push(ot(d,-.1,c.c,u,.1,5,"#5B5F6B")):n.push(ot(c.c,-.1,d,5,.1,u,"#5B5F6B"))}for(let c of Ct.lines)for(let u=c.a+1.5;u<c.b-1;u+=3){let[d,f]=c.axis==="x"?[u,c.c]:[c.c,u];o(d,f,c)||n.push(c.axis==="x"?ot(d,0,f,1.4,.02,.18,"#FFFFFF"):ot(d,0,f,.18,.02,1.4,"#FFFFFF"))}for(let c of Ct.lines.filter(u=>u.axis==="z"))for(let u of Ct.lines.filter(d=>d.axis==="x")){let d=c.c,f=u.c;if(!(d<u.a-2.6||d>u.b+2.6||f<c.a-2.6||f>c.b+2.6))for(let m=-2;m<=2;m++){for(let y of[-4.2,4.2])f+y>c.a&&f+y<c.b&&n.push(ot(d+m*.9,0,f+y,.5,.02,1.6,"#FFFFFF"));for(let y of[-4.2,4.2])d+y>u.a&&d+y<u.b&&n.push(ot(d+y,0,f+m*.9,1.6,.02,.5,"#FFFFFF"))}}for(let c=Math.floor(s)+.5;c<r;c+=1)Qt(c,a-.5)>=0||t.push(ot(c,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let c of Ct.lines)for(let u=c.a+4;u<c.b-2;u+=11)for(let d of[-1,1]){let[f,m]=c.axis==="x"?[u,c.c+d*3.6]:[c.c+d*3.6,u];if(o(f,m,null)||Qt(f,m)<0||!Tt[Qt(f,m)].street)continue;let[y,v]=c.axis==="x"?[0,-d*.35]:[-d*.35,0];t.push(ot(f,0,m,.16,3.2,.16,"#59606E"),ot(f+y,3.2,m+v,c.axis==="x"?.3:.7,.12,c.axis==="x"?.7:.3,"#59606E"),ot(f+y*1.6,3.08,m+v*1.6,.36,.14,.36,"#FFF3B0","glow"))}f1(n,t,e,i);for(let c of Ct.buildings)m1(c,t,e);Ct.store&&g1(n,t);for(let c of Ct.goods)x1(t,c);let h=Nt;for(let c=0;c<160;c++){let u=h.x0-14+e()*(h.x1-h.x0+28),d=h.z0-14+e()*(h.z1-h.z0+28);if(Qt(u,d)>=0||d1(u,d,1.5)||Ct.buildings.some(m=>Math.abs(u-m.x)<m.w/2+1.5&&Math.abs(d-m.z)<m.d/2+1.5)||d>h.z0-2&&d<a&&u>h.x0&&u<h.x1)continue;let f=1.2+e()*1.2;n.push(ot(u,0,d,.3,f,.3,"#8B5A2B"),ot(u,f,d,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var d1=(n,t,e)=>Tt.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function f1(n,t,e,i){let s=Tt[Ct.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(ot(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let y=0;y<120;y++)n.push(ot(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=ke.filter(y=>y.a===Ct.park);n.push(ot(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),ot(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let y of["N","S","W","E"]){let v=y==="N"||y==="S",g=v?s.x0:s.z0,p=v?s.x1:s.z1,C=y==="N"?s.z0:y==="S"?s.z1:y==="W"?s.x0:s.x1,b=C+(y==="N"||y==="W"?.15:-.15),P=o.filter(R=>R.axis===(v?"z":"x")&&R.c===C).map(R=>R.p);for(let R=g+.5;R<p;R+=1){if(P.some(k=>Math.abs(R-k)<1.4))continue;let[F,L]=v?[R,b]:[b,R];t.push(ot(F,0,L,v?1.02:.3,.55,v?.3:1.02,"#3E9B45"))}}let h=Ct.pond;n.push(ot((h.x0+h.x1)/2,-.1,(h.z0+h.z1)/2,h.x1-h.x0,.14,h.z1-h.z0,"#C9B79C")),n.push(ot((h.x0+h.x1)/2,-.06,(h.z0+h.z1)/2,h.x1-h.x0-.6,.14,h.z1-h.z0-.6,"#6EC6FF","glow")),n.push(ot(h.x0+2.5,.05,h.z0+3,.6,.3,.4,"#FFD43B"),ot(h.x0+2.75,.3,h.z0+3,.3,.25,.3,"#FFD43B")),n.push(ot(h.x1-2,.05,h.z1-2.5,1.4,.06,1.4,"#4CB050"));let c=Ct.play;n.push(ot((c.x0+c.x1)/2,-.05,(c.z0+c.z1)/2,c.x1-c.x0,.08,c.z1-c.z0,"#F2D7A0"));let u=c.x0+1.8,d=c.z0+2;t.push(ot(u,0,d,1.2,1.6,1.2,"#FF5C9A"),ot(u,1.6,d,1.4,.15,1.4,"#FFD43B"),ot(u,1.75,d,.1,.8,.1,"#FFFFFF"));for(let y=0;y<6;y++)t.push(ot(u+.9+y*.42,1.45-y*.27,d,.45,.12,.8,"#3FA9F5"));let f=c.x1-2.2,m=c.z1-2;t.push(ot(f-1.6,0,m,.15,2.2,.15,"#8E6CFF"),ot(f+1.6,0,m,.15,2.2,.15,"#8E6CFF"),ot(f,2.2,m,3.4,.15,.15,"#8E6CFF"));for(let y of[-.7,.7])t.push(ot(f+y,.6,m,.6,.08,.35,"#FF8A3D"),ot(f+y-.25,.68,m,.03,1.5,.03,"#59606E"),ot(f+y+.25,.68,m,.03,1.5,.03,"#59606E"));for(let[y,v]of Ct.trees)t.push(ot(y,0,v,.4,1.8,.4,"#8B5A2B"),ot(y,1.6,v,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),ot(y,3.2,v,1.4,.8,1.4,"#5CC23A"));for(let[y,v]of Ct.benches)t.push(ot(y,.35,v,2,.12,.6,"#C88A54"),ot(y,.47,v-.28,2,.5,.1,"#C88A54"),ot(y-.85,0,v,.12,.35,.5,"#59606E"),ot(y+.85,0,v,.12,.35,.5,"#59606E"))}function p1(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,h,c]of i)for(let u=.3;u<16&&u<r;u+=.5){let d=Qt(n.x+o*(c+u),n.z+h*(c+u));if(d>=0&&Tt[d].street){r=u,s=a;break}}return s}function m1(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(ot(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(ot(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Vt(n.color).multiplyScalar(.8).getHexString()));let o=p1(n);n.face=o;let h=(u,d,f)=>{if(u==="S"||u==="N"){let m=n.z+(u==="S"?a+.03:-a-.03);t.push(ot(n.x+d,f,m,.9,.9,.08,"#BDE7FF","glow"))}else{let m=n.x+(u==="E"?r+.03:-r-.03);t.push(ot(m,f,n.z+d,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let d=u*2.2+1;for(let f of["S","N","E","W"]){let m=f==="S"||f==="N"?n.w:n.d,y=Math.max(1,Math.floor((m-1)/2.2));for(let v=0;v<y;v++){let g=-m/2+m/y*(v+.5);u===0&&f===o&&Math.abs(g)<1.6||h(f,g,d)}}}let c=(u,d,f)=>{o==="S"||o==="N"?t.push(ot(n.x,0,n.z+(o==="S"?a+.06:-a-.06),u,d,.12,f)):t.push(ot(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,d,u,f))};if(n.kind==="fire"?c(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?c(1.4,1.8,"#59606E"):c(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let u=n.z+(o==="S"?a+.5:-a-.5);for(let d=0;d<6;d++)t.push(ot(n.x-1.5+d*.6,2.15,u,.6,.12,1,d%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(ot(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(ot(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),ot(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(ot(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),ot(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(o==="S"?a+3:-a-3);t.push(ot(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let d of[-3,3])t.push(ot(n.x+d,0,u,.3,2.6,.3,"#DDDDDD"),ot(n.x+d+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function g1(n,t){let e=Ct.store,i=e.counter,s=(i.x0+i.x1)/2,r=(i.z0+i.z1)/2,a=i.x1-i.x0,o=i.z1-i.z0;t.push(ot(s,0,r,a,.92,o,"#8E6CFF"),ot(s,.92,r,a+.1,.06,o+.1,"#FFFFFF")),t.push(ot(s+.6,.98,r,a-1.6,.03,o-.2,"#3A3A44"));let h=i.x0+.6;t.push(ot(h,.98,r,.55,.22,.45,"#59606E"),ot(h,1.2,r+.05,.42,.3,.06,"#59606E"),ot(h,1.24,r+.09,.34,.22,.02,"#BDE7FF","glow")),t.push(ot(s,2.35,r-.2,1.6,.4,.06,"#FFD43B"),ot(s-.5,2.75,r-.2,.04,.45,.04,"#59606E"),ot(s+.5,2.75,r-.2,.04,.45,.04,"#59606E"));for(let d=0;d<3;d++)$u(t,e.x0+1,e.z0+1+d*.45);for(let d of e.rows){let f=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,y=d.x1-d.x0,v=d.z1-d.z0;t.push(ot(f,0,m,y,.12,v,"#59606E"),ot(f,0,m,y,1.6,.1,"#E8E0D0"));for(let g of[.5,.95])t.push(ot(f,g,m,y,.05,v,"#FFFFFF"));t.push(ot(d.x0+.05,0,m,.1,1.6,v,"#59606E"),ot(d.x1-.05,0,m,.1,1.6,v,"#59606E"))}for(let d of e.slots){if(!d.food)continue;let f=i1[d.food.id]||"#C0C7D1",m="#"+new Vt(f).multiplyScalar(.82).getHexString(),y=Math.max(2,Math.floor((d.w-.3)/.3));for(let v of[.12,.55,1])for(let g=0;g<y;g++){let p=d.x-(y-1)*.3/2+g*.3;t.push(ot(p,v,d.z+d.out*.22,.24,.24,.24,(g+Math.round(v*10))%2?f:m))}t.push(ot(d.x,.47,d.z+d.out*.39,d.w-.1,.08,.03,f))}let c=(e.rows[0].x0+e.rows[0].x1)/2,u=e.rows[0].x1-e.rows[0].x0;t.push(ot(c,0,e.z1-.45,u,.95,.85,"#DDF3FF"),ot(c,.95,e.z1-.45,u-.1,.04,.75,"#BDE7FF","glow"));for(let d=e.rows[0].x0+1;d<e.rows[0].x1;d+=1.4)t.push(ot(d,.99,e.z1-.45,.6,.12,.4,["#FF8FB1","#8EC5FF","#FFE28A"][Math.round(d)%3]));for(let d=0;d<6;d++)t.push(ot(e.door.x-1.5+d*.6,2.4,e.z0-.5,.6,.12,1,d%2?"#FFFFFF":"#5CC26F"))}function x1(n,t){let e=t.counter,i=t.f,s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,a=e.x1-e.x0,o=e.z1-e.z0;n.push(ot(s,0,r,a,.92,o,t.color),ot(s,.92,r,a+.1,.06,o+.1,"#FFFFFF"));let h=e.x0+.6;n.push(ot(h,.98,r,.55,.22,.45,"#59606E"),ot(h,1.2,r+.05*i,.42,.3,.06,"#59606E"),ot(h,1.24,r+.09*i,.34,.22,.02,"#BDE7FF","glow")),n.push(ot(s,2.35,r-.2*i,1.6,.4,.06,"#FFD43B"));for(let c of t.carts)$u(n,c.x,c.z);for(let c of t.spots)n.push(ot(c.x,0,c.z,c.size,.15,c.size,"#FFFFFF"),ot(c.x,0,c.z,c.size+.06,.05,c.size+.06,t.color));for(let c=0;c<6;c++)n.push(ot(t.door.x-1.5+c*.6,2.4,t.door.z-.5*i,.6,.12,1,c%2?"#FFFFFF":t.color))}function $u(n,t,e){n.push(ot(t,.42,e,.55,.38,.75,"#C8D0DA"),ot(t,.46,e,.47,.32,.67,"#E9EDF2")),n.push(ot(t,.8,e-.42,.55,.05,.05,"#E53935"));for(let[i,s]of[[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]])n.push(ot(t+i,0,e+s,.08,.12,.08,"#3A3A44"))}function _1(n){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=220,t.height=150,e.fillStyle="rgba(255,255,255,0.96)";let i=20;e.beginPath(),e.moveTo(i,0),e.arcTo(t.width,0,t.width,t.height,i),e.arcTo(t.width,t.height,0,t.height,i),e.arcTo(0,t.height,0,0,i),e.arcTo(0,0,t.width,0,i),e.closePath(),e.fill(),e.strokeStyle="#FFB300",e.lineWidth=6,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font="50px sans-serif",e.fillText(n.emoji||"",t.width/2,36),e.fillStyle="#3A2A4D",e.font="bold 36px sans-serif",e.fillText(n.en||n.id,t.width/2,86,t.width-16),e.fillStyle="#E8590C",e.font="bold 28px sans-serif",e.fillText(n.tag||n.price+" \u20AA",t.width/2,124,t.width-16);let s=new $n(t);s.colorSpace=Ye;let r=new oi(new Zn({map:s,depthWrite:!1}));return r.scale.set(.7*(t.width/t.height),.7,1),r}function Es(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let h=new $n(e);h.colorSpace=Ye;let c=new oi(new Zn({map:h,depthWrite:!1})),u=t?1.5:1;return c.scale.set(u*e.width/e.height,u,1),c}function y1(){let n=new Fe;for(let r of De){if(!r.name)continue;let a=l1(De.indexOf(r)),o=Es(r.name);o.position.set(a?a.x:(r.x0+r.x1)/2,2.6,Hu+.3),n.add(o)}for(let r of Ct.buildings){if(!r.sign)continue;let a=r.kind==="shop"||r.kind==="school",o=Es(r.sign,r.sub||(a&&!/מכולת|דואר|קפה|גלידריה/.test(r.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));o.position.set(r.x,r.top+1.3,r.z),n.add(o)}let t=Ct.office;if(t){let r=Es("\u{1F4BC} \u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u05E2\u05D5\u05D1\u05D3\u05D9\u05DD = \u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD \u2B50");r.position.set(t.cx,Dn+1.6,(t.z0+t.z1)/2),n.add(r),t.sign=r;let a=Tt[t.mine],o=Es(Hn.office||"\u{1F4BC} \u05D4\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05D9");o.scale.multiplyScalar(.7),o.position.set((a.x0+a.x1)/2,2.55,a.z0+.4),n.add(o),t.mineSign=o}let e=Ct.store;if(e){let r=Es("\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","Grocery store");r.position.set(e.cx,Dn+1.6,(e.z0+e.z1)/2),n.add(r),e.sign=r}for(let r of Ct.goods){let a=Es(r.title,r.sub);a.position.set(r.cx,Dn+1.6,(r.z0+r.z1)/2),n.add(a),r.sign=a}let i=Tt[Ct.park],s=Es("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return s.position.set((i.x0+i.x1)/2,3,i.z0+.5),n.add(s),n}var yr=.3,Qe=.25,Ae=0,yi=0,ws=Nt.x0,As=Nt.z0;function tc(n,t,e,i){ws=Math.max(Nt.x0,Math.floor(n)),As=Math.max(Nt.z0,Math.floor(t)),Ae=Math.round((Math.min(Nt.x1,Math.ceil(e))-ws)/Qe),yi=Math.round((Math.min(Nt.z1,Math.ceil(i))-As)/Qe)}tc(Nt.x0,Nt.z0,Nt.x1,Nt.z1);var Ku=[];Tt.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=ke.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||Jn)/2}));Ku.push(Ce(ge({},i),{doors:s}))}});function ju(n,t,e){if(n<Nt.x0+e+pr||n>Nt.x1-e-pr||t<Nt.z0+e+pr||t>Nt.z1-e-pr||Qt(n,t)<0)return!0;for(let i of Ku){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=pr+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of bs)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var _r=Math.round((Nt.x1-Nt.x0)/Qe),ec=Math.round((Nt.z1-Nt.z0)/Qe),Wr=null;function Qu(){if(Wr)return Wr;Wr=new Uint8Array(_r*ec);for(let n=0;n<ec;n++)for(let t=0;t<_r;t++)Wr[n*_r+t]=ju(Nt.x0+(t+.5)*Qe,Nt.z0+(n+.5)*Qe,yr)?1:0;return Wr}function nc(n,t,e){if(e!==yr)return ju(n,t,e);let i=Math.floor((n-Nt.x0)/Qe),s=Math.floor((t-Nt.z0)/Qe);return i<0||s<0||i>=_r||s>=ec?!0:Qu()[s*_r+i]===1}function ic(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function sc(n,t){let e=n,i=yr;return{blocked:(a,o)=>{if(nc(a,o,i))return!0;for(let h of e)if(ic(a,o,h,i))return!0;for(let h of t)if((h.x-a)**2+(h.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(nc(a,o,i))return!0;for(let h of e)if(ic(a,o,h,i))return!0;return!1},others:t,boxes:e}}var Qi=n=>ws+(n+.5)*Qe,ts=n=>As+(n+.5)*Qe,gr=n=>Math.min(Ae-1,Math.max(0,Math.floor((n-ws)/Qe))),xr=n=>Math.min(yi-1,Math.max(0,Math.floor((n-As)/Qe)));function v1(n){let t=new Uint8Array(Ae*yi),e=Qu(),i=Math.round((ws-Nt.x0)/Qe),s=Math.round((As-Nt.z0)/Qe);for(let o=0;o<yi;o++){let h=(s+o)*_r+i;for(let c=0;c<Ae;c++)t[o*Ae+c]=e[h+c]}let r=yr,a=(o,h,c,u,d)=>{let f=Math.max(0,Math.floor((o-ws)/Qe)),m=Math.min(Ae-1,Math.floor((c-ws)/Qe)),y=Math.max(0,Math.floor((h-As)/Qe)),v=Math.min(yi-1,Math.floor((u-As)/Qe));for(let g=y;g<=v;g++)for(let p=f;p<=m;p++)d(Qi(p),ts(g))&&(t[g*Ae+p]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(h,c)=>ic(h,c,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(h,c)=>(o.x-h)**2+(o.z-c)**2<(2*r)**2);return t}function M1(n,t){let e=new Float64Array(Ae*yi).fill(1/0),i=new Int32Array(Ae*yi).fill(-1),s=[],r=(h,c)=>{s.push([c,h]);let u=s.length-1;for(;u>0;){let d=u-1>>1;if(s[d][0]<=s[u][0])break;[s[d],s[u]]=[s[u],s[d]],u=d}},a=()=>{let h=s[0],c=s.pop();if(s.length){s[0]=c;let u=0;for(;;){let d=2*u+1,f=d+1,m=u;if(d<s.length&&s[d][0]<s[m][0]&&(m=d),f<s.length&&s[f][0]<s[m][0]&&(m=f),m===u)break;[s[m],s[u]]=[s[u],s[m]],u=m}}return h};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[h,c]=a();if(h>e[c])continue;let u=c%Ae,d=c/Ae|0;for(let[f,m,y]of o){let v=u+f,g=d+m;if(v<0||g<0||v>=Ae||g>=yi)continue;let p=g*Ae+v;if(n[p]||f&&m&&(n[d*Ae+v]||n[g*Ae+u]))continue;let C=h+y;C<e[p]&&(e[p]=C,i[p]=c,r(p,C))}}return{dist:e,prev:i}}function E1(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let h=o/a;if(n.blocked(t+(i-t)*h,e+(s-e)*h))return!1}return!0}function td(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,h=Math.min(e,s)-7,c=Math.max(e,s)+7;if(a>Nt.x0||h>Nt.z0||o<Nt.x1||c<Nt.z1){tc(a,h,o,c);let d=Ju(n,t,e,i,s);if(d)return d}return tc(Nt.x0,Nt.z0,Nt.x1,Nt.z1),Ju(n,t,e,i,s)}function Ju(n,t,e,i,s){let r=v1(n),a=xr(e)*Ae+gr(t),o=[];if(r[a]){let p=-1,C=1/0;for(let b=Math.max(0,xr(e)-4);b<=Math.min(yi-1,xr(e)+4);b++)for(let P=Math.max(0,gr(t)-4);P<=Math.min(Ae-1,gr(t)+4);P++){let R=b*Ae+P,F=(Qi(P)-t)**2+(ts(b)-e)**2;!r[R]&&F<C&&!nc((Qi(P)+t)/2,(ts(b)+e)/2,.05)&&(C=F,p=R)}if(p<0)return null;a=p,o.push({x:Qi(a%Ae),z:ts(a/Ae|0)})}let{dist:h,prev:c}=M1(r,a),u=xr(s)*Ae+gr(i),d={x:i,z:s};if(r[u]||n.blocked(i,s)){let p=-1,C=1/0,b=2.6,P=Qt(i,s),R=Math.ceil(b/Qe);for(let F=Math.max(0,xr(s)-R);F<=Math.min(yi-1,xr(s)+R);F++)for(let L=Math.max(0,gr(i)-R);L<=Math.min(Ae-1,gr(i)+R);L++){let k=F*Ae+L,tt=(Qi(L)-i)**2+(ts(F)-s)**2;tt<=b*b&&h[k]<1/0&&tt<C&&Qt(Qi(L),ts(F))===P&&(C=tt,p=k)}if(p<0)return null;u=p,d={x:Qi(u%Ae),z:ts(u/Ae|0)}}else if(h[u]===1/0)return null;let f=[];for(let p=u;p>=0&&p!==a;p=c[p])f.unshift({x:Qi(p%Ae),z:ts(p/Ae|0)});f.length?f[f.length-1]=d:f.push(d);let m=o.length?o[0]:{x:t,z:e},y=[],v=m,g=0;for(;g<f.length;){let p=g;for(let C=f.length-1;C>g;C--)if(E1(n,v.x,v.z,f[C].x,f[C].z)){p=C;break}y.push(f[p]),v=f[p],g=p+1}return o.concat(y)}var hi=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function b1(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(hi(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(hi(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(hi(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(hi(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(hi(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),hi(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(hi(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(hi(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),hi(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(hi(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),hi(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:Pn(s,{seed:n.length*7,jitter:.02}),L:e}}function ha(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function ed(n){if(yn<0||!Ct.ring)return{update(){},cars:[]};let t=Ct.ring,e=1.25,i=(m,y)=>({x:m,z:y}),s=ha([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=ha([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Ct.lines[4],o=Ct.lines[5],h=ha([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),c=ha([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),d=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[h,.1,"#FF9F43"],[c,.3,"#8E6CFF"],[c,.8,"#FFFFFF"]].map(([m,y,v,g])=>{let{g:p,L:C}=b1(v,g);return n.add(p),{loop:m,d:m.total*y,speed:0,max:g?3.2:4.5,g:p,L:C}});function f(m,y){for(let v of d){let g=v.loop.at(v.d),p=!1;for(let F of y){let L=F.x-g.x,k=F.z-g.z,tt=L*g.dx+k*g.dz,w=Math.abs(L*g.dz-k*g.dx);if(tt>0&&tt<v.L/2+2.2&&w<1.3){p=!0;break}}for(let F of d){if(F===v||F.loop!==v.loop)continue;let L=((F.d-v.d)%v.loop.total+v.loop.total)%v.loop.total;if(L>0&&L<(v.L+F.L)/2+2){p=!0;break}}let C=p?0:v.max;v.speed+=(C-v.speed)*Math.min(1,m*(p?6:1.5)),v.d+=v.speed*m;let b=v.loop.at(v.d);v.g.position.set(b.x,0,b.z);let R=Math.atan2(b.dx,b.dz)-v.g.rotation.y;R=Math.atan2(Math.sin(R),Math.cos(R)),v.g.rotation.y+=R*Math.min(1,m*8)}}return{update:f,cars:d}}var Ii=[{id:"twinkle",name:"\u05DB\u05D5\u05DB\u05D1 \u05E7\u05D8\u05DF",emoji:"\u2B50",bpm:110,notes:"C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2"},{id:"yonatan",name:"\u05D9\u05D5\u05E0\u05EA\u05DF \u05D4\u05E7\u05D8\u05DF",emoji:"\u{1F333}",bpm:132,notes:"G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4"},{id:"birthday",name:"\u05D9\u05D5\u05DD \u05D4\u05D5\u05DC\u05D3\u05EA \u05E9\u05DE\u05D7",emoji:"\u{1F382}",bpm:100,notes:"G4:0.75 G4:0.25 A4 G4 C5 B4:2 G4:0.75 G4:0.25 A4 G4 D5 C5:2 G4:0.75 G4:0.25 G5 E5 C5 B4 A4:2 F5:0.75 F5:0.25 E5 C5 D5 C5:3"},{id:"joy",name:"\u05E9\u05D9\u05E8 \u05D4\u05E9\u05DE\u05D7\u05D4",emoji:"\u{1F60A}",bpm:120,notes:"E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2 D4 D4 E4 C4 D4 E4:0.5 F4:0.5 E4 C4 D4 E4:0.5 F4:0.5 E4 D4 C4 D4 G3:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2"},{id:"jacques",name:"\u05D4\u05D0\u05DD \u05D0\u05EA\u05D4 \u05D9\u05E9\u05DF",emoji:"\u{1F514}",bpm:120,notes:"C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2"},{id:"farm",name:"\u05DC\u05D3\u05D5\u05D3 \u05DE\u05E9\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05D7\u05D5\u05D5\u05D4",emoji:"\u{1F42E}",bpm:130,notes:"G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R D4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R"}],S1={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function w1(n){let[t,e]=n.split(":"),i=e?parseFloat(e):1;if(t==="R")return{f:0,b:i};let s=S1[t[0]]+(t[1]==="#"?1:0),a=12*(parseInt(t[t.length-1],10)+1)+s;return{f:440*Math.pow(2,(a-69)/12),b:i}}for(let n of Ii)n.seq=n.notes.trim().split(/\s+/).map(w1);var qe=null,ua=null;function da(){try{if(!qe){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;qe=new n;let t=qe.createDynamicsCompressor();ua=qe.createGain(),ua.gain.value=.5,ua.connect(t),t.connect(qe.destination),document.addEventListener("visibilitychange",()=>{qe&&(document.hidden?qe.suspend():qe.resume())})}qe.state==="suspended"&&!document.hidden&&qe.resume()}catch(n){qe=null}}function A1(n,t,e){let i=Math.min(1.6,e+.5),s=qe.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.5,t+.012),s.gain.exponentialRampToValueAtTime(.18,t+.25),s.gain.exponentialRampToValueAtTime(1e-4,t+i);let r=qe.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(8e3,n*8),t),r.frequency.exponentialRampToValueAtTime(Math.max(400,n*2),t+i),s.connect(r),r.connect(ua);for(let[a,o,h]of[[1,"triangle",.9],[2,"sine",.25],[.5,"sine",.3]]){let c=qe.createOscillator();c.type=o,c.frequency.value=n*a;let u=qe.createGain();u.gain.value=h,c.connect(u),u.connect(s),c.start(t),c.stop(t+i+.05)}}function nd(n){let t={tune:n,i:0,next:0,hits:0,pending:[]};return t.setTune=e=>{t.tune=(e%Ii.length+Ii.length)%Ii.length,t.i=0,t.next=qe?qe.currentTime+.15:0,t.pending=[]},t.step=()=>{if(!qe||qe.state!=="running")return 0;let e=qe.currentTime;t.next<e&&(t.next=e+.05);let i=Ii[t.tune],s=60/i.bpm;for(;t.next<e+.25;){if(t.i>=i.seq.length){t.i=0,t.next+=s*2;continue}let a=i.seq[t.i++];a.f&&(A1(a.f,t.next,a.b*s),t.pending.push(t.next)),t.next+=a.b*s}let r=0;for(;t.pending.length&&t.pending[0]<=e;)t.pending.shift(),r++;return r},t}var Vn=new URLSearchParams(location.search),vr=Vn.get("thumb"),id=window.Android,sd={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),Ts.items=Ts.items.map(t=>t.id===n?Ce(ge({},t),{inRoom:!1}):t),es.setState(JSON.stringify(Ts))},onTapBuddy(n){es.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onShop(n,t){console.log("shop",n,t)},onGoods(n,t,e){console.log("goods",n,t,e)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){es.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")},onWork(n,t){console.log("work",n,t),t==="boss"&&setTimeout(()=>es.bossSays("\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1! \u05D4\u05D9\u05D5\u05DD \u05DE\u05EA\u05DB\u05D5\u05E0\u05E0\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D1\u05DE\u05D3\u05E2\u05D9\u05DD \u{1F52C} \u05DC\u05DA \u05DC\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05DA","desk",n),300),t==="boss-out"&&setTimeout(()=>es.bossSays("\u05DC\u05D4\u05EA\u05E8\u05D0\u05D5\u05EA! \u{1F44B}","",n),300)}},Te={};for(let n of Object.keys(sd))Te[n]=(...t)=>{try{return id?id[n](...t):sd[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var Ln;try{Ln=new hr({antialias:!0,alpha:!!vr,preserveDrawingBuffer:!!vr})}catch(n){Ln=new hr({antialias:!1})}Ln.setPixelRatio(Math.min(window.devicePixelRatio||1,2));Ln.shadowMap.enabled=!0;Ln.shadowMap.type=Ol;document.body.appendChild(Ln.domElement);var He=new Jo,on=new An(42,1,.3,600);He.add(new Qo(16777215,13214586,1.5));var Ve=new ta(16777215,1.9);Ve.castShadow=!0;Ve.shadow.mapSize.set(vr?1024:2048,vr?1024:2048);Ve.shadow.bias=-8e-4;Ve.shadow.normalBias=.02;He.add(Ve,Ve.target);function oc(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;Ln.setSize(n,t,!1),Ln.domElement.style.width=n+"px",Ln.domElement.style.height=t+"px",on.aspect=n/t,on.updateProjectionMatrix()}window.addEventListener("resize",oc);oc();var ns={};function rd(n){if(!ns[n]){let t=ql[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];ns[n]={boxes:e,bounds:Eu(e)}}return ns[n]}var Xr=4/16,Re=n=>n.model||n.id;function rc(n,t=n){let{boxes:e,bounds:i}=rd(n),s=Pn(e,{seed:fr(n)}),r=new Fe;if(n==="ball"){let a=new Fe;a.position.y=Xr,s.position.y=-Xr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(vr){let[n,t]=vr.split(":"),e,i;if(n==="item"){e=rc(t);let c=ns[t].bounds,u=gn[t]||{};if(i={w:c.w/16,h:c.h/16,d:c.d/16,cy:u.wall||u.fly?0:c.h/32},u.wall||u.fly){let d=1/0,f=-1/0;ns[t].boxes.forEach(m=>{d=Math.min(d,m[1]),f=Math.max(f,m[1]+m[4])}),i.cy=(d+f)/32,i.h=(f-d)/16}}else{let c=$l(t),u=Vn.get("mood")||"happy";if(c.setMood(u),Jl(c,.13,{cheer:u==="cheer"?1:0,sleepy:u==="sleepy"?1:0}),c.root.position.y=0,e=new Fe,e.add(c.root),u==="sleepy"){let d=new Zn({map:od(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([f,m,y])=>{let v=new oi(d);v.position.set(f,m,.2),v.scale.setScalar(y),e.add(v)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}He.add(e);let s=n==="item"?(gn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(on.fov*Math.PI/360)*.62,h=new H(0,i.cy,0);on.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),on.lookAt(h),Ve.position.set(3,8,6),Ve.shadow.camera.left=Ve.shadow.camera.bottom=-3,Ve.shadow.camera.right=Ve.shadow.camera.top=3,Ve.shadow.camera.updateProjectionMatrix(),Ln.setClearColor(0,0),Ln.render(He,on),window.__thumbDone=!0}else try{F1();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var T1=0,C1=setInterval(()=>{oc(),++T1>20&&clearInterval(C1)},250),es,Ts;function F1(){He.background=new Vt("#BFE6FF"),He.fog=new $o("#BFE6FF",45,90);let n=Yu(He),t=Ql,e=Math.max(Gn.x1-Gn.x0,Gn.z1-Gn.z0),i=Math.max(18,e*.75+2),s=(l,x)=>{Ve.position.set(l+8,30,x+14),Ve.target.position.set(l,0,x)};s(t.x,t.z),Ve.shadow.camera.left=-i,Ve.shadow.camera.right=i,Ve.shadow.camera.top=i,Ve.shadow.camera.bottom=-i,Ve.shadow.camera.near=5,Ve.shadow.camera.far=80,Ve.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Di(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},h=0,c=null,u=ed(He),d=yn>=0&&Ct.store?Ct.store:null,f=d?{x:d.pay.x,z:d.pay.z,door:{x:d.cashier.x,z:d.cashier.z}}:null,m=l=>d&&In(Qt(l.holder.position.x,l.holder.position.z))===Ss,y=yn>=0?Ct.goods:[],v=l=>y.find(x=>x.house===In(Qt(l.holder.position.x,l.holder.position.z)))||null,g=l=>y.find(x=>x.key===l)||null,p=yn>=0&&Ct.office?Ct.office:null,C=Math.max(34,Math.max(Nt.x1-Nt.x0,Nt.z1-Nt.z0)*1.05),b=!1;function P(){let l=Math.cos(a.pitch);on.position.set(a.target.x+Math.sin(a.yaw)*l*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*l*a.dist),on.lookAt(a.target)}function R(l,x){h=l,b=!1,o.target.copy(Di(l)).setY(.6),o.dist=Tt[l].street?20:Tt[l].garden?17:12.5,x&&(a.target.copy(o.target),a.dist=o.dist)}let F=new Map,L=new Fe;He.add(L);function k(l){let x=Tt[l.room]||Tt[0],_=gn[Re(l)]||{},M=De[In(l.room)]?De[In(l.room)].first:0,E=l.id.replace(/^o:/,"")===Re(l)&&Vu(Re(l),M);if(E&&Qt(E.x,E.z)===l.room)return E;let I=Math.min(1,Math.max(0,(l.x||0)/.85)),T=Math.min(1,Math.max(0,(l.y||0)/.85)),W=vs(fr(l.id));if(_.small&&tt(l.room)){let ue=tt(l.room);return{x:ue.x0+.3+W()*(ue.x1-ue.x0-.6),z:ue.z0+.3+W()*(ue.z1-ue.z0-.6)}}if(_.wall&&!x.garden)return{x:x.x0+1+I*6,z:x.z0+.2};let vt=x.x0+1+I*(x.x1-x.x0-2),Pt=x.z0+1.3+Math.max(0,(T-.4)/.6)*(x.z1-x.z0-2.3);return{x:vt,z:Pt}}let tt=l=>mr.find(x=>x.room===l);function w(l,x){let _=ns[l]?ns[l].bounds:rd(l).bounds,M=_.w/32,E=_.d/32;return x%2?{hx:E,hz:M}:{hx:M,hz:E}}function D(l){let{obj:x,data:_}=l,M=gn[Re(_)]||{},E=_.gx,I=_.gz;if(E==null||I==null||isNaN(E)||isNaN(I)){let at=k(_);E=at.x,I=at.z}let T=Qt(E,I);T<0&&(T=_.room||0),l.room=T;let W=Tt[T];if(M.wall&&!W.garden){let at=Xu(T,E,I);x.position.set(at.x,1.85,at.z),x.rotation.y=at.rotY,l.wall=Zu(n,T,at.side),l.x=at.x,l.z=at.z}else{let{hx:at,hz:vt}=w(Re(_),_.rot||0);E=Math.min(W.x1-at-.17,Math.max(W.x0+at+.17,E)),I=Math.min(W.z1-vt-.17,Math.max(W.z0+vt+.17,I)),W.x1-W.x0<at*2+.34&&(E=(W.x0+W.x1)/2);let Pt=W.garden&&!M.fly?ke.find(Gt=>Gt.gate&&Gt.a===T):null;Pt&&Math.abs(E-Pt.p)<at+1&&I+vt>Pt.c-1.4&&(I=Pt.c-1.4-vt);let ue=M.fly||M.wall?1.7:M.small?Wu(E,I):0;x.position.set(E,ue,I),x.rotation.y=(_.rot||0)*Math.PI/2,l.wall=null,l.x=E,l.z=I,l.baseY=ue}}let et=l=>!!(gn[Re(l)]||{}).surface;function it(){mr.length=0;for(let l of F.values()){let x=gn[Re(l.data)]||{};if(!x.surface||l.wall)continue;let{hx:_,hz:M}=w(Re(l.data),l.data.rot||0);mr.push({id:l.data.id,room:l.room,x0:l.x-_,x1:l.x+_,z0:l.z-M,z1:l.z+M,y:x.surface})}}function U(l){let x=mr.find(M=>M.id===l.data.id);if(!x)return[];let _=[];for(let M of F.values()){let E=gn[Re(M.data)]||{};M===l||!E.small||!(M.baseY>0)||M.x>x.x0&&M.x<x.x1&&M.z>x.z0&&M.z<x.z1&&_.push({rec:M,dx:M.x-l.x,dz:M.z-l.z})}return _}function X(){for(let l of F.values())(gn[Re(l.data)]||{}).small&&!(O&&O.rec===l)&&D(l)}function j(l){let x=new Set,_=l.filter(E=>et(E)).concat(l.filter(E=>!et(E))),M=!1;for(let E of _){if(!E.inRoom)continue;!M&&!et(E)&&(it(),M=!0),x.add(E.id);let I=F.get(E.id);if(!I){let T=rc(Re(E),E.id);L.add(T),I={obj:T,data:E},F.set(E.id,I)}O&&O.rec===I||$e.has(I)||E.locked&&I.data.locked&&I.x!=null||(I.data=E,D(I))}for(let[E,I]of F)x.has(E)||(L.remove(I.obj),F.delete(E));it()}let N=new Map,V=new Fe;He.add(V);let Z=!1,rt="";function ct(l,x=Math.random){let _=Tt[l];return new H(_.x0+1.2+x()*(_.x1-_.x0-2.4),0,_.z0+1.6+x()*(_.z1-_.z0-2.8))}function gt(l,x,_){let M=Qt(l.x,l.z),E=[];if(M>=0&&M!==x){let I={[M]:null},T=[M];for(;T.length;){let vt=T.shift();if(vt===x)break;for(let Pt of ke){let ue=Pt.a===vt?Pt.b:Pt.b===vt?Pt.a:-1;ue>=0&&!(ue in I)&&(I[ue]={room:vt,door:Pt},T.push(ue))}}let W=[],at=x;for(;I[at];)W.unshift({door:I[at].door,from:I[at].room,to:at}),at=I[at].room;for(let{door:vt,from:Pt,to:ue}of W){let Gt=Di(Pt),Zt=Di(ue),dn=vt.axis==="z"?new H(vt.p,0,vt.c):new H(vt.c,0,vt.p),Je=vt.axis==="z"?Math.sign(Gt.z-vt.c):Math.sign(Gt.x-vt.c),bn=-Je,Xn=(Ni,di)=>vt.axis==="z"?new H(dn.x,0,dn.z+di*Ni):new H(dn.x+di*Ni,0,dn.z);E.push(Xn(.8,Je),dn.clone(),Xn(.8,bn))}}return E.push(_),E}function Ot(l){let x=new Set;l.forEach((_,M)=>{x.add(_.id);let E=N.get(_.id);if(E&&_.town&&E.model!==(_.model||_.id)&&(At===E.id&&un(null),V.remove(E.holder),E.bubble&&E.bubble.remove(),N.delete(_.id),E=null),!E){let I=$l(_.model||_.id),T=new Fe;T.add(I.root),T.userData={kind:"char",id:_.id},I.root.traverse(vt=>{vt.userData.charId=_.id}),V.add(T);let W=_.spot?new H(_.spot.x,0,_.spot.z):_.main?Di(_.room).add(new H(.6,0,1.2)):ct(_.room,vs(fr(_.id)));T.position.copy(W),T.rotation.y=_.yaw!=null?_.yaw:.3,E=Ce(ge({id:_.id,model:_.model||_.id},I),{holder:T,room:_.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),N.set(_.id,E);let at=_.spot?null:pe(E,W.x,W.z);at&&T.position.set(at.x,0,at.z),_.still&&(E.stayT=1/0),_.chair&&(E.worker=!0,E.stayT=1/0,Bt(E,_.chair)),_.desk&&p&&Bt(E,p.chair)&&(E.atDesk=!0,E.fromDesk=!0,R(p.mine,!0))}if(E.main=_.main,E.index=M,E.hunger=_.hunger||0,E.guest=!!_.locked,_.town&&(E.town=!0,E.awake=!0),E.room!==_.room){E.room=_.room;let I=Qt(E.holder.position.x,E.holder.position.z),T=!_.main&&(At===E.id||E.stayT>0)||!!E.carrying;if(I!==_.room&&!T){E.task=null,ht(E);let W=_.main?Di(_.room).add(new H(.6,0,1.2)):ct(_.room),at=yt(E,W.x,W.z);E.path=at||gt(E.holder.position,_.room,W),E.goal=null}}});for(let[_,M]of N)!x.has(_)&&!M.town&&(V.remove(M.holder),M.bubble&&M.bubble.remove(),N.delete(_))}let K=new Map;function st(l,x,_=!0){let M=N.get(l)||N.get(K.get(l));M&&(M.awake=!0,M.talk=x,M.talkName=null,M.talkT=3.2,M.cheerT=_?1.6:0)}function Mt(l,x,_,M=!1){let E=N.get(l)||N.get(K.get(l));E&&(E.awake=!0,E.talk=_,E.talkName=x||null,E.talkT=Math.max(4.5,Math.min(9,_.length*.12)),E.cheerT=M?1.6:0)}function Lt(l){let x=[];for(let M of F.values()){let E=gn[Re(M.data)]||{};if(M.wall||E.wall||E.fly||E.flat||E.small&&M.baseY>0)continue;let{hx:I,hz:T}=w(Re(M.data),M.data.rot||0);x.push({x0:M.x-I,x1:M.x+I,z0:M.z-T,z1:M.z+T})}let _=[];for(let M of N.values())M!==l&&_.push({x:M.holder.position.x,z:M.holder.position.z});return sc(x,_)}function Dt(l){return l.map(x=>new H(x.x,0,x.z))}function yt(l,x,_){let M=td(Lt(l),l.holder.position.x,l.holder.position.z,x,_);return M?Dt(M):null}function pe(l,x,_){let M=Lt(l);if(!M.blocked(x,_))return null;for(let E=.25;E<3;E+=.25)for(let I=0;I<16;I++){let T=x+Math.cos(I/16*Math.PI*2)*E,W=_+Math.sin(I/16*Math.PI*2)*E;if(Qt(T,W)===Qt(x,_)&&!M.blocked(T,W))return{x:T,z:W}}return null}let Ht=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function G(l){l.path=[],l.goal=null,l.task=null,st(l.id,Ht[Math.floor(Math.random()*Ht.length)],!1),l.shakeT=.6}function Be(l){l.shakeT=.6,Te.onHungryNo(l.id)}function Ut(l,x){if(!f||!l)return!1;l.awake=!0,l.task=null,l.kick=null,ht(l);let _=x?f:d.entry,M=yt(l,_.x,_.z);return M?(l.path=M,l.goal=M.length?M[M.length-1].clone():null,l.waitT=0,l.stayT=60,x?(l.selfShop=!0,l.task={type:"shop"},At===l.id&&un(null),M.length||te(l)):En(d.entry),!0):(x||G(l),!1)}function se(){let l=new Fe,x=(_,M,E,I,T,W,at)=>{let vt=new Ne(new Rn(_,M,E),new ai({color:I}));vt.position.set(T,W,at),vt.castShadow=!0,l.add(vt)};x(.55,.05,.72,"#B7C0CC",0,.42,0),x(.04,.34,.72,"#C8D0DA",-.27,.6,0),x(.04,.34,.72,"#C8D0DA",.27,.6,0),x(.55,.34,.04,"#C8D0DA",0,.6,.36),x(.55,.34,.04,"#C8D0DA",0,.6,-.36),x(.6,.05,.05,"#E53935",0,.86,-.48),x(.04,.12,.12,"#C8D0DA",-.25,.8,-.42),x(.04,.12,.12,"#C8D0DA",.25,.8,-.42);for(let[_,M]of[[-.22,-.28],[.22,-.28],[-.22,.28],[.22,.28]])x(.04,.36,.04,"#8C95A3",_,.22,M),x(.06,.08,.1,"#3A3A44",_,.04,M);return l.userData.stuff=new Fe,l.add(l.userData.stuff),l}function It(l,x){x&&!l.cart&&(l.cart=se(),l.cart.position.set(0,0,.72),l.holder.add(l.cart)),l.cart&&(l.cart.visible=x),!x&&l.cart&&he(l,[])}function he(l,x){if(!l.cart)return;let _=l.cart.userData.stuff;for(;_.children.length;){let E=_.children.pop();E.material&&E.material.map&&E.material.map.dispose(),E.material&&E.material.dispose()}let M=[];for(let E of x||[])for(let I=0;I<Math.min(E.n||1,8);I++)M.push(E.e);l.cartN=M.length,M.slice(0,16).forEach((E,I)=>{let T=mc(E);T.scale.setScalar(.24);let W=I%2,at=Math.floor(I/2)%4,vt=Math.floor(I/8);T.position.set(-.12+W*.24,.6+vt*.14,-.26+at*.17),_.add(T)})}let Wt=()=>N.get(At)||[...N.values()].find(l=>l.main);function re(l,x){let _=d&&d.slots.find(M=>M.food&&M.food.id===x);return!_||!l||l.carrying||l.selfShop?!1:(l.awake=!0,vi(l,_.stand.x,_.stand.z,{type:"take",food:x,yaw:_.yaw})?(l.stayT=90,En(_.stand),At!==l.id&&(c=l.id),!0):(G(l),!1))}function Ie(l){return!d||!l?!1:(l.awake=!0,vi(l,d.pay.x,d.pay.z,{type:"pay"})?(l.stayT=90,En(d.pay),At!==l.id&&(c=l.id),!0):(G(l),!1))}function z(l,x,_){let M=g(x),E=M&&M.spots.find(I=>I.item.id===_);return!E||!l||l.carrying||l.selfShop?!1:(l.awake=!0,vi(l,E.stand.x,E.stand.z,{type:"buy",shop:x,id:_,yaw:E.yaw})?(l.stayT=90,En(E.stand),At!==l.id&&(c=l.id),!0):(G(l),!1))}function S(l,x){let _=g(x);return!_||!l?!1:(l.awake=!0,vi(l,_.pay.x,_.pay.z,{type:"gpay",shop:x})?(l.stayT=90,En(_.pay),At!==l.id&&(c=l.id),!0):(G(l),!1))}function Q(l,x){if(!x)return;let _=N.get(x.cashier.id),M=_?_.holder.position:x.cashier;l.holder.rotation.y=Math.atan2(M.x-l.holder.position.x,M.z-l.holder.position.z),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z))}function nt(){let l=new qn({visible:!1});for(let x of y){x.picks=[];let _=new Fe;for(let M of x.spots){let E=M.item.id,I=rc(E,"disp:"+E);I.userData.kind="display";let T=ns[E].bounds,W=gn[E]||{},at=Math.max(T.w,T.d)/16,vt=Math.min(1,M.size*1.15/Math.max(.01,at));I.scale.setScalar(vt);let Pt=W.fly?.9:W.wall?.35:.15;I.position.set(M.x,Pt,M.z),I.rotation.y=M.rot*Math.PI/2,_.add(I);let ue=Pt+T.h/16*vt,Gt=ut(M.item);Gt.position.set(M.x,Math.max(1.35,ue+.45),M.z),Gt.userData={kind:"goods",id:E,shop:x.key},_.add(Gt);let Zt=new Ne(new Rn(M.size+.2,Math.max(1.2,ue),M.size+.2),l);Zt.position.set(M.x,Math.max(1.2,ue)/2,M.z),Zt.userData={kind:"goods",id:E,shop:x.key},_.add(Zt),x.picks.push(Gt,Zt)}He.add(_)}}function ut(l){let x=document.createElement("canvas"),_=x.getContext("2d");x.width=240,x.height=150,_.fillStyle="rgba(255,255,255,0.96)";let M=20;_.beginPath(),_.moveTo(M,0),_.arcTo(x.width,0,x.width,x.height,M),_.arcTo(x.width,x.height,0,x.height,M),_.arcTo(0,x.height,0,0,M),_.arcTo(0,0,x.width,0,M),_.closePath(),_.fill(),_.strokeStyle="#8E6CFF",_.lineWidth=6,_.stroke(),_.textAlign="center",_.textBaseline="middle",_.font="48px sans-serif",_.fillText(l.emoji||"",x.width/2,36),_.fillStyle="#3A2A4D",_.font="bold 34px sans-serif",_.fillText(l.en||l.id,x.width/2,86,x.width-16),_.fillStyle="#E8590C",_.font="bold 30px sans-serif",_.fillText(l.price+" \u20AA",x.width/2,124,x.width-16);let E=new $n(x);E.colorSpace=Ye;let I=new oi(new Zn({map:E,depthWrite:!1}));return I.scale.set(.62*(x.width/x.height),.62,1),I}function lt(l){let x=N.get(d.cashier.id),_=x?x.holder.position:d.cashier;l.holder.rotation.y=Math.atan2(_.x-l.holder.position.x,_.z-l.holder.position.z),x&&(x.holder.rotation.y=Math.atan2(l.holder.position.x-x.holder.position.x,l.holder.position.z-x.holder.position.z))}function Xt(l,x,_){l.awake=!0,l.task=null,ht(l);let M=yt(l,x,_);return M?(l.path=M,l.goal=M[M.length-1].clone(),l.waitT=0,l.stayT=25,En(l.goal),!0):(G(l),!1)}function Bt(l,x){let _=F.get(x);return!_||!bt(_)?!1:(l.seat={id:x,i:0,kind:"sit"},l.seatT=1/0,l.path=[],l.goal=null,$(l,_),!0)}let ft=l=>p&&In(Qt(l.holder.position.x,l.holder.position.z))===Vr;function _t(l){return p?l.hunger>=2||l.selfShop?(Be(l),!1):(l.awake=!0,l.atDesk&&l.seat&&l.seat.id===p.chair?(Te.onWork(l.id,"desk"),!0):ft(l)&&Qt(l.holder.position.x,l.holder.position.z)!==p.lobby&&l.assigned?dt(l):vi(l,p.meet.x,p.meet.z,{type:"boss"})?(l.stayT=90,En(p.meet),!0):(G(l),!1)):!1}function Jt(l,x){if(l.bossT>0)return;l.bossT=5;let _=N.get(p.boss.id);x||(l.path=[],l.goal=null,l.task=null,_&&(l.holder.rotation.y=Math.atan2(_.holder.position.x-l.holder.position.x,_.holder.position.z-l.holder.position.z))),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z)),Te.onWork(l.id,x?"boss-out":"boss")}function dt(l){let x=p&&F.get(p.chair);return x?(l.awake=!0,l.stayT=90,At!==l.id&&(c=l.id),B(l,x,null,!1)):!1}let Le=0;function le(l){if(!p)return;for(let _ of N.values())_.bossT>0&&(_.bossT-=l),_.deskT>0&&(_.deskT-=l,_.deskT<=0&&dt(_));if(Le-=l,Le>0)return;Le=.25;let x=fe.id!=null&&Math.hypot(fe.x,fe.y)>=.15;for(let _ of N.values()){if(_.guest||_.town)continue;let M=Qt(_.holder.position.x,_.holder.position.z);M===p.lobby?(!_.inLobby&&!(_.task&&_.task.type==="boss")&&Jt(_,!!_.fromDesk),_.inLobby||(_.fromDesk=!1),_.inLobby=!0):_.inLobby=!1,M===p.mine?!_.inMine&&!_.seat&&!_.task&&!(At===_.id&&x)&&(_.inMine=!0,dt(_)):_.inMine=!1,_.atDesk&&!(_.seat&&_.seat.id===p.chair)&&(_.atDesk=!1,Te.onWork(_.id,"left"))}}let zt={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"],piano:["\u{1F3B9}"]},St=l=>l[Math.floor(Math.random()*l.length)],bt=l=>Su[Re(l.data)];function ce(l,x){let _=bt(l),[M,E,I=0]=_.spots[x],T=(l.data.rot||0)*Math.PI/2,W=M/16,at=E/16;return{x:l.x+W*Math.cos(T)+at*Math.sin(T),z:l.z-W*Math.sin(T)+at*Math.cos(T),yaw:T+I,y:_.y/16,kind:_.kind||"sit"}}function Yt(l,x,_){for(let M of N.values())if(M!==_&&(M.seat&&M.seat.id===l.data.id&&M.seat.i===x||M.task&&M.task.type==="sit"&&M.task.id===l.data.id&&M.task.i===x))return!0;return!1}function Se(l,x,_){let M=Lt(l);for(let E of[0,Math.PI/2,-Math.PI/2,Math.PI]){let I=Math.sin(_.yaw+E),T=Math.cos(_.yaw+E);for(let W=.35;W<2.4;W+=.1){let at=_.x+I*W,vt=_.z+T*W;if(Qt(at,vt)===x.room&&!M.blocked(at,vt))return{x:at,z:vt}}}return null}function B(l,x,_,M){let E=bt(x);if(!E||x.wall)return!1;if(l.seat&&l.seat.id===x.data.id)return!0;let I=E.spots.map((T,W)=>W).filter(T=>!Yt(x,T,l)).map(T=>({i:T,sp:ce(x,T)})).sort((T,W)=>_?Math.hypot(T.sp.x-_.x,T.sp.z-_.z)-Math.hypot(W.sp.x-_.x,W.sp.z-_.z):0);if(!I.length)return M||st(l.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;ht(l);for(let{i:T,sp:W}of I){let at=Se(l,x,W);if(!at)continue;let vt=yt(l,at.x,at.z);if(vt)return l.task={type:"sit",id:x.data.id,i:T,forever:!M},l.path=vt,l.goal=vt.length?vt[vt.length-1].clone():null,l.waitT=0,M||En(new H(W.x,0,W.z)),vt.length||te(l),!0}return M||G(l),!1}function xt(l,x,_,M){let E=ce(x,_);if(l.seat={id:x.data.id,i:_,kind:E.kind},l.seatT=M?1/0:12+Math.random()*14,l.path=[],l.goal=null,$(l,x),l.eatAfter){l.eatAfter=!1,l.seatT=Math.max(l.seatT,to+3),Is(l);return}if(p&&x.data.id===p.chair){l.atDesk=!0,l.fromDesk=!0,l.seatT=1/0,st(l.id,"\u{1F4BB} \u05DC\u05E2\u05D1\u05D5\u05D3\u05D4!",!1),Te.onWork(l.id,"desk");return}if(E.kind==="piano"){ud(l);return}st(l.id,St(zt[E.kind]),!1)}function $(l,x){let _=ce(x,l.seat.i);l.holder.position.set(_.x,0,_.z),l.holder.rotation.y=_.yaw,l.seatY=_.y}function ht(l){if(!l.seat)return;let x=F.get(l.seat.id),{kind:_,i:M}=l.seat;if(l.seat=null,l.player&&dc(l),l.root.rotation.x=0,x&&bt(x)){let I=Se(l,x,ce(x,M));I&&l.holder.position.set(I.x,0,I.z)}let E=pe(l,l.holder.position.x,l.holder.position.z);E&&l.holder.position.set(E.x,0,E.z),_==="toilet"&&st(l.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function mt(l,x,_){ht(l);let M=l.holder.position,E=Math.atan2(x.x-M.x,x.z-M.z),I=Lt(l);for(let T=0;T<12;T++){let W=E+(T%2?1:-1)*Math.ceil(T/2)*(Math.PI/6),at=x.x-Math.sin(W)*.62,vt=x.z-Math.cos(W)*.62;if(Qt(at,vt)<0||I.blocked(at,vt))continue;let Pt=Math.hypot(at-M.x,vt-M.z)<.15?[]:yt(l,at,vt);if(Pt)return l.task={type:"kick",id:x.data.id,tries:0},_||(l.stayT=25),l.path=Pt,l.goal=Pt.length?Pt[Pt.length-1].clone():null,l.waitT=0,Pt.length||te(l),!0}return _||G(l),!1}function te(l){let x=l.task;if(l.task=null,!x)return;if(x.type==="shop"){l.selfShop=!1,l.atShop=!0,d&&lt(l),l.homeT=6,Te.onAtShop(l.id,!0);return}if(x.type==="deliver"){no(l,x.eaters);return}if(x.type==="take"){l.holder.rotation.y=x.yaw,l.stayT=90,Te.onShop(l.id,"take:"+x.food);return}if(x.type==="pay"){lt(l),l.stayT=90,Te.onShop(l.id,"pay");return}if(x.type==="buy"){l.holder.rotation.y=x.yaw,l.stayT=90,Te.onGoods(l.id,x.shop,"take:"+x.id);return}if(x.type==="gpay"){Q(l,g(x.shop)),l.stayT=90,Te.onGoods(l.id,x.shop,"pay");return}if(x.type==="boss"){Jt(l,!1);return}if(x.type==="eat"){Is(l);return}let _=F.get(x.id);if(!_){l.eatAfter&&(l.eatAfter=!1,Is(l));return}if(x.type==="sit")bt(_)&&!Yt(_,x.i,l)?xt(l,_,x.i,x.forever):l.eatAfter&&(l.eatAfter=!1,Is(l));else if(x.type==="kick"){let M=l.holder.position;if(Math.hypot(_.x-M.x,_.z-M.z)>1.1){(x.tries||0)<3&&mt(l,_,!0)&&(l.task.tries=(x.tries||0)+1);return}l.kick={rec:_,t:0,done:!1,forever:x.forever},l.holder.rotation.y=Math.atan2(_.x-M.x,_.z-M.z)}}let ye=.5;function Ze(l,x){let _=l.kick;_.t+=x;let M=_.t/ye;if(l.legR.rotation.x=M<.4?.7*(M/.4):.7-1.9*Math.min(1,(M-.4)/.35),l.legL.rotation.x=0,l.armL.rotation.x=-l.legR.rotation.x*.6,l.armR.rotation.x=l.legR.rotation.x*.6,!_.done&&M>=.6&&(_.done=!0,F.has(_.rec.data.id))){let E=l.holder.position,I=_.rec.x-E.x,T=_.rec.z-E.z,W=Math.hypot(I,T)||1,at=5.5+Math.random()*1.5;xe(_.rec,I/W*at,T/W*at,l),Math.random()<.5&&st(l.id,St(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}M>=1&&(l.kick=null)}let $e=new Set;function xe(l,x,_,M){l.vel={x,z:_},l.kicker=M||null,$e.add(l)}function tn(l){l.vel=null,$e.delete(l),Mn(l)}let vn=1.2,Mr=7/16;function Yr(l,x,_){let M=(l.data.rot||0)*Math.PI/2,E=x-l.x,I=_-l.z;return{lx:E*Math.cos(M)-I*Math.sin(M),lz:E*Math.sin(M)+I*Math.cos(M)}}function Cs(l,x){if(!F.has(l.data.id)||O&&O.rec===l){$e.delete(l),l.vel=null;return}let _=l.vel,M=[],E=[];for(let Pt of F.values()){if(Pt===l)continue;let ue=gn[Re(Pt.data)]||{};if(Pt.wall||ue.wall||ue.fly||ue.flat||ue.small&&Pt.baseY>0)continue;if(Re(Pt.data)==="goal"){E.push(Pt);continue}let{hx:Gt,hz:Zt}=w(Re(Pt.data),Pt.data.rot||0);M.push({x0:Pt.x-Gt,x1:Pt.x+Gt,z0:Pt.z-Zt,z1:Pt.z+Zt})}let I=[];for(let Pt of N.values())Pt.seat||I.push({x:Pt.holder.position.x,z:Pt.holder.position.z});let T=sc(M,I),W=!T.blocked(l.x,l.z),at=Math.ceil(Math.hypot(_.x,_.z)*x/.08)||1;for(let Pt=0;Pt<at;Pt++){let ue=x/at,Gt=l.x+_.x*ue,Zt=l.z+_.z*ue;if(W){let Je=In(l.room),bn=(Xn,Ni)=>T.blocked(Xn,Ni)||In(Qt(Xn,Ni))!==Je;bn(Gt,l.z)&&(_.x=-_.x*.65,Gt=l.x),bn(Gt,Zt)&&(_.z=-_.z*.65,Zt=l.z),bn(Gt,Zt)&&(Gt=l.x,Zt=l.z)}for(let Je of E){let bn=Yr(Je,l.x,l.z),Xn=Yr(Je,Gt,Zt);if(Math.abs(Xn.lx)<vn+Xr&&Math.abs(Xn.lz)<Mr+Xr){if(bn.lz>=Mr&&Math.abs(Xn.lx)<vn-.1){let di=(Je.data.rot||0)*Math.PI/2,jn=Math.max(-vn+.3,Math.min(vn-.3,Xn.lx)),io=-.05;l.x=Je.x+jn*Math.cos(di)+io*Math.sin(di),l.z=Je.z-jn*Math.sin(di)+io*Math.cos(di),l.data=Ce(ge({},l.data),{gx:l.x,gz:l.z}),D(l),qr(l,Je),tn(l);return}_.x=-_.x*.6,_.z=-_.z*.6,Gt=l.x,Zt=l.z}}let dn=Math.hypot(Gt-l.x,Zt-l.z);if(dn>0){let Je=new H((Zt-l.z)/dn,0,-(Gt-l.x)/dn);Je.applyAxisAngle(new H(0,1,0),-l.obj.rotation.y);let bn=l.obj.userData.spin;bn&&bn.quaternion.premultiply(new mi().setFromAxisAngle(Je,dn/Xr))}l.data=Ce(ge({},l.data),{gx:Gt,gz:Zt}),D(l)}let vt=Math.exp(-1.1*x);_.x*=vt,_.z*=vt,Math.hypot(_.x,_.z)<.25&&tn(l)}function qr(l,x){let _=Qt(x.x,x.z),M=l.kicker;M&&N.has(M.id)&&st(M.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let E of N.values())E===M||E.asleep||Qt(E.holder.position.x,E.holder.position.z)===_&&st(E.id,St(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function Fs(l){if(Math.random()>.3||l.hunger>=2)return!1;let x=Qt(l.holder.position.x,l.holder.position.z),_=[...F.values()].filter(I=>I.room===x&&!I.wall),M=_.filter(I=>Re(I.data)==="ball"&&!I.vel),E=_.filter(I=>{let T=bt(I);return T&&!T.kind});return M.length&&Math.random()<.45?mt(l,St(M),!0):E.length?B(l,St(E),null,!0):!1}function Zr(l,x,_){l.bubble||(l.bubble=document.createElement("div"),l.bubble.className="bubble",r.appendChild(l.bubble));let M=(_||"")+"|"+x;if(l.bubble.dataset.key!==M){if(l.bubble.dataset.key=M,l.bubble.textContent="",l.bubble.classList.toggle("en",!!_),_){let at=document.createElement("div");at.className="who",at.textContent=_,l.bubble.appendChild(at)}l.bubble.appendChild(document.createTextNode(x))}let E=l.holder.position.clone();E.y+=1.95,E.project(on);let I=(E.x*.5+.5)*window.innerWidth,T=(-E.y*.5+.5)*window.innerHeight;l.bubble.style.display=E.z<1?"block":"none";let W=_?Math.min(120,window.innerWidth/2-4):90;l.bubble.style.left=Math.round(Math.min(window.innerWidth-W,Math.max(W,I)))+"px",l.bubble.style.top=Math.round(Math.max(30,T))+"px"}let Rs=new na,$r=new $t,fa=new ni(new H(0,1,0),0),zn=new Map,A=null,O=null,Y={id:null,t:0},J=null;function q(l,x){let _=Ln.domElement.getBoundingClientRect();$r.set((l-_.left)/_.width*2-1,-((x-_.top)/_.height)*2+1),Rs.setFromCamera($r,on)}function Et(l,x){q(l,x);let _=[];for(let E of F.values())E.obj.visible&&_.push(E.obj);for(let E of N.values())_.push(E.holder);n.foodPicks&&d&&ma===Ss&&_.push(...n.foodPicks);for(let E of y)E.picks&&ma===E.house&&_.push(...E.picks);let M=Rs.intersectObjects(_,!0);for(let E of M){let I=E.object;for(;I&&!I.userData.kind;)I=I.parent;if(I){if(I.userData.kind==="item")return{kind:"item",id:I.userData.id,point:E.point};if(I.userData.kind==="char")return{kind:"char",id:I.userData.id,point:E.point};if(I.userData.kind==="food")return{kind:"food",id:I.userData.id,point:E.point};if(I.userData.kind==="goods")return{kind:"goods",id:I.userData.id,shop:I.userData.shop,point:E.point}}}return null}function wt(l,x){q(l,x);let _=new H;return Rs.ray.intersectPlane(fa,_)?_:null}let Rt=Ln.domElement;Rt.addEventListener("pointerdown",l=>{if(Rt.setPointerCapture(l.pointerId),zn.set(l.pointerId,{x:l.clientX,y:l.clientY}),zn.size===2){Ge();let[_,M]=[...zn.values()];A={type:"pinch",d:Math.hypot(_.x-M.x,_.y-M.y),mx:(_.x+M.x)/2,my:(_.y+M.y)/2,dist:o.dist};return}if(zn.size>2)return;let x=Et(l.clientX,l.clientY);A={type:"press",x0:l.clientX,y0:l.clientY,x:l.clientX,y:l.clientY,t0:performance.now(),hit:x,moved:!1}}),Rt.addEventListener("pointermove",l=>{if(!zn.has(l.pointerId))return;let x=zn.get(l.pointerId);if(zn.set(l.pointerId,{x:l.clientX,y:l.clientY}),!A)return;if(A.type==="pinch"&&zn.size>=2){let[E,I]=[...zn.values()],T=Math.hypot(E.x-I.x,E.y-I.y);o.dist=Math.min(C,Math.max(4,A.dist*A.d/Math.max(T,1))),a.dist=o.dist;let W=(E.x+I.x)/2,at=(E.y+I.y)/2;ie(W-A.mx,at-A.my),A.mx=W,A.my=at;return}if(A.type!=="press"&&A.type!=="turn"&&A.type!=="drag")return;let _=l.clientX-x.x,M=l.clientY-x.y;if(A.type==="press"){if(Math.hypot(l.clientX-A.x0,l.clientY-A.y0)<10)return;A.moved=!0;let E=A.hit;E&&E.kind==="item"&&!At&&!(F.get(E.id)&&F.get(E.id).data.locked)?Kt(E):A.type="turn"}A.type==="turn"?(o.yaw-=_*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+M*.006)),a.yaw=o.yaw,a.pitch=o.pitch):A.type==="drag"&&Ue(l.clientX,l.clientY)});let kt=l=>{if(zn.delete(l.pointerId),!!A){if(A.type==="pinch"){zn.size===0&&(A=null);return}A.type==="press"&&!A.moved&&qt(A.hit,l.clientX,l.clientY),A.type==="drag"&&Ge(),A=null}};Rt.addEventListener("pointerup",kt),Rt.addEventListener("pointercancel",kt),Rt.addEventListener("wheel",l=>{l.preventDefault(),o.dist=Math.min(C,Math.max(4,o.dist*(l.deltaY>0?1.1:.9)))},{passive:!1});function ie(l,x){c=null;let _=a.dist*.0018,M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(M,-l*_).addScaledVector(E,x*_),o.target.x=Math.min(Nt.x1+2,Math.max(Nt.x0-2,o.target.x)),o.target.z=Math.min(Nt.z1+2,Math.max(Nt.z0-2,o.target.z)),a.target.copy(o.target)}function qt(l,x,_){if(l&&l.kind==="goods"){let I=Wt();I&&!I.guest&&z(I,l.shop,l.id);return}if(l&&l.kind==="food"){let I=Wt();I&&!I.guest&&re(I,l.id);return}if(l&&l.kind==="char"&&N.get(l.id)&&N.get(l.id).guest){let I=Wt();I&&d&&l.id===d.cashier.id&&m(I)&&I.cartN>0&&Ie(I);let T=y.find(vt=>vt.cashier.id===l.id);I&&T&&v(I)===T&&I.cartN>0&&S(I,T.key);let W=N.get(l.id),at=/^[tw]:/.test(l.id)&&!(p&&l.id===p.boss.id)&&W.model&&l.id.slice(2)!==W.model?l.id.slice(0,2)+W.model:l.id;at!==l.id&&K.set(at,l.id),Te.onTapBuddy(at);return}if(l&&l.kind==="char"){if(At===l.id){un(null);return}un(l.id),Te.onTapBuddy(l.id);return}if(At){let I=N.get(At),T=l?l.point.clone().setY(0):wt(x,_);if(!I||!T)return;let W=l&&l.kind==="item"?F.get(l.id):null;if(I.hunger>=2&&!(d&&!W&&(Gu(In(Qt(T.x,T.z)))||Math.hypot(T.x-d.door.x,T.z-d.door.z)<9))){Be(I);return}if(W&&bt(W)&&bt(W).kind==="piano"&&(da(),I.player&&I.seat&&I.seat.id===W.data.id)){pa(I,I.player.tune+1);return}if(W&&bt(W)){I.awake=!0,I.stayT=25,B(I,W,T,!1);return}if(W&&Re(W.data)==="ball"){I.awake=!0,mt(I,W,!1);return}if(Qt(T.x,T.z)<0){un(null);return}Xt(I,T.x,T.z);return}if(!l){let I=wt(x,_),T=performance.now();if(I){let W=Qt(I.x,I.z);if(W>=0&&Y.id==="floor"+W&&T-Y.t<350){In(W)===0&&Te.onFocus(W),R(W),Y={id:null,t:0};return}Y={id:"floor"+W,t:T}}return}let M=F.get(l.id)&&F.get(l.id).data.locked,E=performance.now();if(!M&&Y.id===l.id&&E-Y.t<350){clearTimeout(J),Y={id:null,t:0},Te.onStore(l.id);return}Y={id:l.id,t:E},clearTimeout(J),J=setTimeout(()=>{let I=F.get(l.id);if(!I)return;let T=gn[Re(I.data)]||{};if(Re(I.data)==="ball"){let at=I.x-on.position.x,vt=I.z-on.position.z,Pt=Math.hypot(at,vt)||1;xe(I,at/Pt*4,vt/Pt*4,null);return}if(T.wall&&!Tt[I.room].garden||I.data.locked)return;let W=U(I);if(I.data=Ce(ge({},I.data),{rot:((I.data.rot||0)+1)%4,gx:I.x,gz:I.z}),D(I),Mn(I),T.surface){it();for(let at of W)at.rec.data=Ce(ge({},at.rec.data),{gx:I.x+at.dz,gz:I.z-at.dx,rot:((at.rec.data.rot||0)+1)%4}),D(at.rec),Mn(at.rec);X()}},360)}function Kt(l){A.type="drag";let x=F.get(l.id);if(!x){A.type="turn";return}let _=wt(A.x0,A.y0)||new H(x.x,0,x.z);O={kind:"item",rec:x,dx:x.x-_.x,dz:x.z-_.z,on:U(x)}}function Ue(l,x){if(!O)return;let _=wt(l,x);if(!_)return;let M=Math.min(Gn.x1-.3,Math.max(Gn.x0+.3,_.x+O.dx)),E=Math.min(Gn.z1-.3,Math.max(Gn.z0+.3,_.z+O.dz));if(In(Qt(M,E))!==0)return;let I=O.rec;I.data=Ce(ge({},I.data),{gx:M,gz:E}),D(I),ln(),I.obj.position.y+=.25;for(let T of O.on)T.rec.obj.position.y+=.25}function ln(){if(!O.on.length&&!et(O.rec.data))return;let l=O.rec;it();for(let x of O.on)x.rec.data=Ce(ge({},x.rec.data),{gx:l.x+x.dx,gz:l.z+x.dz}),D(x.rec)}function Ge(){if(!O)return;let l=O.rec;D(l),ln(),Mn(l);for(let _ of O.on)Mn(_.rec);let x=et(l.data);O=null,x&&X()}function Mn(l){if(l.data.locked){l.data=Ce(ge({},l.data),{gx:l.x,gz:l.z});return}l.data=Ce(ge({},l.data),{gx:l.x,gz:l.z,room:l.room});let x=De[0],_=l.x-x.ox,M=l.z-x.oz,E=l.data.rot||0;if(x.turn){let I=x.turn.back(_,M);_=I.x,M=I.z,E=(E+4-x.turn.rot)%4}Te.onMoved(l.data.id,_,M,E,l.room)}let At=null,ee=new qn({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),ui=new Ne(new Or(.42,.56,32),ee);ui.rotation.x=-Math.PI/2,ui.visible=!1,He.add(ui);let ve=new qn({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),Wn=new Ne(new Or(.16,.3,24),ve);Wn.rotation.x=-Math.PI/2,He.add(Wn);let Li=0;function En(l){Wn.position.set(l.x,.04,l.z),Li=1.4}let cn=document.createElement("div");cn.id="joy",cn.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(cn);let en=cn.querySelector(".knob"),fe={id:null,x:0,y:0,cx:0,cy:0},zi=52;function hn(){en.style.transform=`translate(${fe.x*zi}px, ${fe.y*zi}px)`}cn.addEventListener("pointerdown",l=>{if(l.target.classList.contains("close"))return;l.preventDefault(),l.stopPropagation(),cn.setPointerCapture(l.pointerId);let x=cn.getBoundingClientRect();fe.id=l.pointerId,fe.cx=x.left+x.width/2,fe.cy=x.top+x.height/2,Ps(l)});function Ps(l){let x=(l.clientX-fe.cx)/zi,_=(l.clientY-fe.cy)/zi,M=Math.hypot(x,_);M>1&&(x/=M,_/=M),fe.x=x,fe.y=_,hn()}cn.addEventListener("pointermove",l=>{l.pointerId===fe.id&&Ps(l)});let Jr=l=>{l.pointerId===fe.id&&(fe.id=null,fe.x=fe.y=0,hn())};cn.addEventListener("pointerup",Jr),cn.addEventListener("pointercancel",Jr),cn.querySelector(".close").addEventListener("click",l=>{l.stopPropagation(),un(null)});function un(l){let x=l&&N.get(l);x&&x.selfShop&&(Te.onHungryNo(l),l=null),At=l&&N.has(l)?l:null,ui.visible=!!At,cn.style.display=At?"block":"none",fe.id=null,fe.x=fe.y=0,hn()}un(null);function ad(l,x){let _=Math.hypot(fe.x,fe.y);if(_<.15){l.joyWalk=0;return}l.task=null,l.kick=null,ht(l);let M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),I=M.multiplyScalar(fe.x).addScaledVector(E,-fe.y),T=3.4*Math.min(1,_),W=l.holder.position,at=Lt(l),vt=at.blocked(W.x,W.z),Pt=(dn,Je)=>!at.blocked(dn,Je)||vt&&!at.blockedStatic(dn,Je)&&ac(at,dn,Je)>ac(at,W.x,W.z),ue=I.x*T*x/Math.max(_,1e-6)*Math.min(1,_),Gt=I.z*T*x/Math.max(_,1e-6)*Math.min(1,_);Pt(W.x+ue,W.z+Gt)?(W.x+=ue,W.z+=Gt):Pt(W.x+ue,W.z)?W.x+=ue:Pt(W.x,W.z+Gt)&&(W.z+=Gt),l.path=[],l.goal=null,l.stayT=25,l.awake=!0,lc(l,Math.atan2(I.x,I.z),x),l.joyWalk=1,o.target.set(W.x,.6,W.z),b=!1;let Zt=Qt(W.x,W.z);Zt>=0&&(h=Zt)}function ac(l,x,_){let M=1/0;for(let E of l.others)M=Math.min(M,Math.hypot(E.x-x,E.z-_));return M}function lc(l,x,_){let M=x-l.holder.rotation.y;M=Math.atan2(Math.sin(M),Math.cos(M)),l.holder.rotation.y+=M*Math.min(1,_*10)}let Er=(l,x,_)=>{let M=document.createElement("button");M.textContent=l,M.title=x,M.addEventListener("click",E=>{E.stopPropagation(),_()}),document.getElementById("buttons").appendChild(M)},is=!1;try{is=localStorage.getItem("wallsUp")==="1"}catch(l){}Er("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),Er("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(C,e*1.6),o.dist*1.33),o.dist>=C-.5&&yn>=0&&(o.target.set((Nt.x0+Nt.x1)/2,.6,(Nt.z0+Nt.z1)/2),o.pitch=Math.max(o.pitch,1))}),Er("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),Er("\u{1F3E0}","whole house",()=>{if(b){R(h);return}b=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),Er("\u{1F9F1}","walls",()=>{is=!is;try{localStorage.setItem("wallsUp",is?"1":"0")}catch(l){}cc.classList.toggle("on",is)});let cc=document.getElementById("buttons").lastElementChild;cc.classList.toggle("on",is);let ld=new ea,Kn=0,Kr=[],cd=0;function hc(){try{hd()}catch(l){++cd===1&&window.houseError&&window.houseError(l&&l.message?l.message:String(l))}requestAnimationFrame(hc)}function hd(){let l=Math.min(.05,ld.getDelta());Kn+=l;let x=Math.min(1,l*6);a.yaw+=(o.yaw-a.yaw)*x,a.pitch+=(o.pitch-a.pitch)*x,a.dist+=(o.dist-a.dist)*x,a.target.lerp(o.target,x),P(),yn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let _=N.get(At)||[...N.values()].find(T=>T.main),M=_?In(Qt(_.holder.position.x,_.holder.position.z)):0;ma=M,qu(n,on.position,a.target,l,is,M),p&&p.sign&&(p.sign.visible=M!==Vr),d&&d.sign&&(d.sign.visible=M!==Ss);for(let T of y)T.sign&&(T.sign.visible=M!==T.house);let E=[];for(let T of N.values())E.push({x:T.holder.position.x,z:T.holder.position.z});if(u.update(l,E),c){let T=N.get(c);!T||!T.path.length&&!T.task?c=null:o.target.set(T.holder.position.x,.6,T.holder.position.z)}He.fog.near=45+a.dist*1.5,He.fog.far=90+a.dist*3;for(let T of F.values())T.obj.visible=!(T.wall&&T.wall.k<.6),(gn[Re(T.data)]||{}).fly&&!(O&&O.rec===T)&&(T.obj.position.y=T.baseY+Math.sin(Kn*2+T.x)*.15,T.obj.rotation.y=(T.data.rot||0)*Math.PI/2+Math.sin(Kn*.7+T.z)*.6);let I=!1;At&&!N.has(At)&&un(null);for(let T of N.values()){let W=Z&&!T.awake,at=0;if(T.stayT>0&&(T.stayT-=l),T.seat&&!(At===T.id&&fe.id!=null&&Math.hypot(fe.x,fe.y)>=.15)){let Gt=F.get(T.seat.id);!Gt||Gt.wall||!bt(Gt)?ht(T):($(T,Gt),T.seatT-=l,T.seatT<=0&&!W&&(ht(T),T.idle=1+Math.random()*3))}else if(!T.kick){if(At===T.id&&fe.id!=null)ad(T,l),at=T.joyWalk;else if(T.path.length){let Gt=T.path[0],Zt=new H().subVectors(Gt,T.holder.position).setY(0),dn=!T.town&&T.goal&&(Tt[Qt(T.holder.position.x,T.holder.position.z)]||{}).street,bn=(T.main||T.goal?3.2:1.6)*(dn?1.8:1)*l,Xn=T.holder.position.x+(Zt.length()>0?Zt.x/Zt.length()*Math.min(bn,Zt.length()):0),Ni=T.holder.position.z+(Zt.length()>0?Zt.z/Zt.length()*Math.min(bn,Zt.length()):0),di=!1;for(let jn of N.values()){if(jn===T)continue;let io=Math.hypot(jn.holder.position.x-T.holder.position.x,jn.holder.position.z-T.holder.position.z),yc=Math.hypot(jn.holder.position.x-Xn,jn.holder.position.z-Ni);if(yc<yr*2&&yc<io){di=!0;break}}if(di)if(T.goal){if(T.waitT=(T.waitT||0)+l,T.waitT>.8){T.waitT=0;let jn=yt(T,T.goal.x,T.goal.z);jn?T.path=jn:G(T)}}else T.path=[],T.idle=1+Math.random()*2;else Zt.length()<=bn?(T.holder.position.copy(Gt),T.path.shift(),at=1,T.path.length||(T.goal=null,T.task&&te(T))):(Zt.normalize(),T.holder.position.addScaledVector(Zt,bn),lc(T,Math.atan2(Zt.x,Zt.z),l),at=1)}else if(!W){if(T.idle-=l,T.idle<=0&&(T.idle=3+Math.random()*5,!(!T.main&&!(T.stayT>0)&&At!==T.id&&Fs(T))))if(!T.main&&!(T.stayT>0)&&At!==T.id){let Gt=Qt(T.holder.position.x,T.holder.position.z),Zt=ct(T.town&&Gt>=0?Cd(Gt):Gt>=0?Gt:T.room);T.path=yt(T,Zt.x,Zt.z)||[]}else T.lookAtCam=!0;if(T.lookAtCam||T.talkT>0){let Zt=Math.atan2(on.position.x-T.holder.position.x,on.position.z-T.holder.position.z)-T.holder.rotation.y;Zt=Math.atan2(Math.sin(Zt),Math.cos(Zt)),T.holder.rotation.y+=Zt*Math.min(1,l*5),Math.abs(Zt)<.05&&(T.lookAtCam=!1)}}}T.talkT>0&&(T.talkT-=l),T.cheerT>0&&(T.cheerT-=l);let vt=T.cheerT>0?1:0;T.setMood(vt?"cheer":W?"sleepy":"happy");let Pt=T.seat&&T.seat.kind==="bed";if(Jl(T,Kn+T.phase,{walking:at,cheer:T.seat?0:vt,sleepy:W||Pt?1:0}),Pt&&T.setMood("sleepy"),T.seat)if(Pt)T.root.rotation.x=-Math.PI/2,T.root.position.y=T.seatY,T.legL.rotation.x=T.legR.rotation.x=0,T.armL.rotation.x=T.armR.rotation.x=0;else if(T.root.rotation.x=0,T.root.position.y=T.seatY-7/16,T.legL.rotation.x=T.legR.rotation.x=-1.45,T.armL.rotation.x=T.armR.rotation.x=-.35,vt)T.armL.rotation.z=2.5,T.armR.rotation.z=-2.5;else if(T.player){let Gt=T.pressT>0?T.pressT/.16:0;T.armL.rotation.x=-1.2+(T.hand===0?Gt*.25:Math.sin(Kn*3+T.phase)*.04),T.armR.rotation.x=-1.2+(T.hand===1?Gt*.25:Math.sin(Kn*3+T.phase+2)*.04),T.armL.rotation.z=.12,T.armR.rotation.z=-.12,T.head.rotation.z=Math.sin(Kn*2.2+T.phase)*.1}else(T.worker||T.atDesk)&&(T.armL.rotation.x=-1.15+Math.sin(Kn*13+T.phase)*.12,T.armR.rotation.x=-1.15+Math.sin(Kn*11+T.phase+1)*.12);T.kick&&Ze(T,l),T.player&&dd(T,l),T.eatT>0&&yd(T,l),!T.guest&&!T.town&&(gd(T,l),vd(T,l)),T.shakeT>0?(T.shakeT-=l,T.root.rotation.y=Math.sin(T.shakeT*30)*.25*(T.shakeT/.6)):T.root.rotation.y=0,At===T.id&&(ui.position.set(T.holder.position.x,T.seat?T.seatY+.03:.04,T.holder.position.z),ui.scale.setScalar(1+Math.sin(Kn*5)*.08));let ue=T.talkT>0?T.talk:null;!ue&&W&&!I&&rt&&Qt(T.holder.position.x,T.holder.position.z)===h&&(ue=rt,I=!0),ue?Zr(T,ue,T.talkT>0?T.talkName:null):T.bubble&&(T.bubble.style.display="none"),T.asleep=W||T.seat&&T.seat.kind==="bed"}for(let T of[...$e])Cs(T,l);Md(l),le(l),Li>0?(Li-=l,ve.opacity=Math.min(1,Li*1.5),Wn.scale.setScalar(1+(1.4-Li)*.5)):ve.opacity=0,bd(l),pd(l),Ln.render(He,on)}let uc=-1,jr=null,Ds=document.createElement("div");Ds.id="piano",document.body.appendChild(Ds);function ud(l){da(),l.player=nd(0),l.hand=0,l.pressT=0,pa(l,(uc+1)%Ii.length)}function dc(l){l.player=null,l.pressT=0,jr===l&&(jr=[...N.values()].find(x=>x.player)||null,fc())}function pa(l,x){l.player.setTune(x),uc=l.player.tune;let _=Ii[l.player.tune];st(l.id,`\u{1F3B9} ${_.emoji} ${_.name}`,!1),jr=l,fc()}function fc(){let l=jr;if(Ds.textContent="",Ds.style.display=l&&l.player?"flex":"none",!l||!l.player)return;let x=document.createElement("button");x.textContent="\u23F9 \u05D3\u05D9",x.className="stop",x.addEventListener("click",_=>{_.stopPropagation(),ht(l),l.stayT=0,l.idle=1}),Ds.appendChild(x),Ii.forEach((_,M)=>{let E=document.createElement("button");E.textContent=`${_.emoji} ${_.name}`,M===l.player.tune&&(E.className="on"),E.addEventListener("click",I=>{I.stopPropagation(),da(),l.player&&pa(l,M)}),Ds.appendChild(E)})}function dd(l,x){if(!(l.seat&&l.seat.kind==="piano")){dc(l);return}if(l.pressT>0&&(l.pressT-=x),l.player.step()){l.hand=1-l.hand,l.pressT=.16;let M=F.get(l.seat.id);M&&Math.random()<.6&&fd(M)}}let pc=["\u{1F3B5}","\u{1F3B6}","\u266A"].map(l=>{let x=document.createElement("canvas");x.width=x.height=64;let _=x.getContext("2d");_.font="48px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillStyle="#8E6CFF",_.fillText(l,32,36);let M=new $n(x);return M.colorSpace=Ye,new Zn({map:M,transparent:!0,depthWrite:!1})}),Qr=[];function fd(l){let x=new oi(pc[Math.floor(Math.random()*pc.length)].clone());x.scale.setScalar(.3),x.position.set(l.x+(Math.random()-.5)*1.2,1.4,l.z+(Math.random()-.5)*.4),x.userData.life=1.8,x.userData.dx=(Math.random()-.5)*.4,He.add(x),Qr.push(x)}function pd(l){for(let x=Qr.length-1;x>=0;x--){let _=Qr[x];_.userData.life-=l,_.position.y+=l*.6,_.position.x+=_.userData.dx*l,_.material.opacity=Math.max(0,Math.min(1,_.userData.life/.8)),_.userData.life<=0&&(He.remove(_),_.material.dispose(),Qr.splice(x,1))}}let to=7,br=[];function mc(l){let x=document.createElement("canvas");x.width=x.height=96;let _=x.getContext("2d");_.font="76px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(l,48,54);let M=new $n(x);M.colorSpace=Ye;let E=new oi(new Zn({map:M,depthWrite:!1}));return E.scale.set(.42,.42,.42),E}function Sr(){let l=[...F.values()].filter(E=>!E.data.locked&&!E.wall&&In(E.room)===0),x=l.find(E=>Re(E.data)==="table")||l.find(E=>Re(E.data)==="coffee");if(x){let{hx:E,hz:I}=w(Re(x.data),x.data.rot||0);return{x:x.x,z:x.z,y:(gn[Re(x.data)]||{}).surface||.8,hx:E,hz:I,room:x.room,rec:x}}let _=De[0].first+1,M=Di(_);return{x:M.x,z:M.z,y:.05,hx:.3,hz:.3,room:_,rec:null}}function gc(l,x){let _=Lt(l),M=null,E=1/0;for(let I=0;I<24;I++){let T=I/24*Math.PI*2,W=x.x+Math.cos(T)*(x.hx+.5),at=x.z+Math.sin(T)*(x.hz+.5);if(Qt(W,at)!==x.room||_.blocked(W,at))continue;let vt=Math.hypot(W-l.holder.position.x,at-l.holder.position.z);vt<E&&(E=vt,M={x:W,z:at})}return M}function vi(l,x,_,M){ht(l),l.kick=null;let E=yt(l,x,_);return E?(l.path=E,l.goal=E.length?E[E.length-1].clone():null,l.waitT=0,l.stayT=60,l.task=M,E.length||te(l),!0):!1}function xc(l,x){if(!l.bag){l.bag=new Fe;let _=new Ne(new Rn(.32,.34,.2),new ai({color:"#C8A26B"})),M=new Ne(new Rn(.22,.12,.12),new ai({color:"#5CC23A"}));M.position.y=.22,l.bag.add(_,M),l.bag.position.set(.42,.62,.12),l.holder.add(l.bag)}l.bag.visible=x}function md(l,x){let _=N.get(l);return!x||!x.length?!1:_?(_.homeT=0,_.selfShop=!1,At===_.id&&un(null),_.carrying=x,eo(_),At!==_.id&&(c=_.id),!0):(no(null,x),!0)}function eo(l){let x=l.carrying;if(!x)return;l.carryT=0;let _=Sr(),M=gc(l,_)||{x:_.x,z:_.z+_.hz+.5};xc(l,!0),vi(l,M.x,M.z,{type:"deliver",eaters:x})||no(l,x)}function gd(l,x){if(!l.carrying||l.eatT>0||l.task&&(l.task.type==="deliver"||l.task.type==="sit"))return;if(l.path.length||At===l.id&&fe.id!=null){l.carryT=0;return}let _=Sr();if(Qt(l.holder.position.x,l.holder.position.z)===_.room){if(l.seat){no(l,l.carrying);return}eo(l);return}l.carryT=(l.carryT||0)+x,l.carryT>(At===l.id?6:2)&&(At===l.id&&un(null),st(l.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),eo(l))}function xd(l){let x=Sr();if(l===x.room)for(let _ of N.values())_.carrying&&!(_.task&&_.task.type==="deliver")&&!(_.eatT>0)&&eo(_)}function no(l,x){l&&(xc(l,!1),l.carrying=null);let _=Sr(),M=[];for(let E of x)for(let I of E.food||[])M.push({f:I,eater:E.id});M.forEach((E,I)=>{let T=mc(E.f),W=I/Math.max(1,M.length)*Math.PI*2;T.position.set(_.x+Math.cos(W)*Math.min(.5,_.hx*.6),_.y+.2,_.z+Math.sin(W)*Math.min(.4,_.hz*.6)),He.add(T),br.push({sprite:T,eater:E.eater})}),l&&st(l.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let E of x){let I=N.get(E.id);I?_d(I,_):Te.onAte(E.id)}}function _d(l,x){l.awake=!0,At===l.id&&un(null);let _=[...F.values()].filter(E=>E.room===x.room&&!E.wall&&bt(E)&&!bt(E).kind&&Math.hypot(E.x-x.x,E.z-x.z)<x.hx+x.hz+1.6);if(l.seat&&_.some(E=>E.data.id===l.seat.id)){l.seatT=Math.max(l.seatT,to+3),Is(l);return}for(let E of _){if(l.eatAfter=!0,B(l,E,{x:x.x,z:x.z},!0)){l.stayT=40;return}l.eatAfter=!1}let M=gc(l,x);(!M||!vi(l,M.x,M.z,{type:"eat"}))&&Is(l)}function Is(l){l.eatT=to,l.stayT=Math.max(l.stayT||0,to+2);let x=Sr();l.seat||(l.holder.rotation.y=Math.atan2(x.x-l.holder.position.x,x.z-l.holder.position.z)),st(l.id,"Yum yum! \u{1F60B}",!1)}function yd(l,x){if(l.eatT-=x,l.armR.rotation.x=-1.6+Math.sin(Kn*7)*.5,!(l.eatT>0)){l.eatT=0;for(let _=br.length-1;_>=0;_--)br[_].eater===l.id&&(He.remove(br[_].sprite),br.splice(_,1));l.cheerT=1.6,Te.onAte(l.id)}}function vd(l,x){if(l.main||(l.reportT=(l.reportT||0)-x,l.reportT>0))return;l.reportT=1;let _=Qt(l.holder.position.x,l.holder.position.z),M=_>=0&&In(_)===0?_-De[0].first:-1;M===l.told&&(_===l.room||M<0)||(l.told=M,Te.onBuddyRoom(l.id,M))}let R1=0,ma=0;function Md(l){for(let x of N.values())if(x.homeT>0&&(x.homeT-=l,x.homeT<=0&&!x.selfShop&&!x.task)){let _=ct(x.room),M=yt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=0)}if(d)for(let x of N.values()){if(x.guest||x.town)continue;x.payT>0&&(x.payT-=l);let _=m(x);if(_&&!x.inShop?(x.inShop=!0,!x.selfShop&&!x.carrying&&(It(x,!0),Te.onShop(x.id,"in"))):!_&&x.inShop&&x.cartN>0&&x.cart&&x.cart.visible&&!x.carrying?(x.holder.position.set(d.door.x,0,d.door.z+.7),x.holder.rotation.y=0,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Te.onShop(x.id,"unpaid"))):!_&&x.inShop&&(x.inShop=!1,x.cart&&x.cart.visible&&(It(x,!1),Te.onShop(x.id,"out"))),x.carrying&&x.cart&&x.cart.visible&&It(x,!1),!y.length||x.carrying||x.selfShop)continue;let M=v(x);if(M&&x.inGoods!==M.key)x.inGoods=M.key,It(x,!0),Te.onGoods(x.id,M.key,"in");else if(!M&&x.inGoods){let E=g(x.inGoods);E&&x.cartN>0&&x.cart&&x.cart.visible?(x.holder.position.set(E.entry.x,0,E.door.z+.7*E.f),x.holder.rotation.y=E.f>0?0:Math.PI,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Te.onGoods(x.id,E.key,"unpaid"))):(x.inGoods=null,It(x,!1),Te.onGoods(x.id,E?E.key:"","out"))}}}let Ed=new Zn({map:od(),transparent:!0,depthWrite:!1}),ga=0;function bd(l){if(ga-=l,ga<=0){ga=.9;for(let x of N.values()){if(!x.asleep)continue;let _=new oi(Ed);_.scale.set(.35,.35,.35),_.position.copy(x.holder.position).add(new H(.3,1.8,0)),_.userData.life=2.2,He.add(_),Kr.push(_)}}for(let x=Kr.length-1;x>=0;x--){let _=Kr[x];_.userData.life-=l,_.position.y+=l*.35,_.position.x+=Math.sin(_.userData.life*3)*l*.2,_.material.opacity=1;let M=Math.max(0,_.userData.life/2.2);_.scale.setScalar(.2+(1-M)*.25),_.userData.life<=0&&(He.remove(_),Kr.splice(x,1))}}let xa=-1;es={setState(l){try{Fd(typeof l=="string"?JSON.parse(l):l)}catch(x){window.houseError&&window.houseError(x&&x.message?x.message:String(x))}},say:st,sayEn:Mt,bringHome(l,x){return md(l,typeof x=="string"?JSON.parse(x):x)},goShop(l,x){let _=l?N.get(l):N.get(At)||[...N.values()].find(M=>M.main);return!_||_.guest||_.town||_.selfShop&&!x||!Ut(_,!!x)?!1:(x||(c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(l){R(l)},cart(l,x){let _=N.get(l);_&&he(_,typeof x=="string"?JSON.parse(x):x)},goShelf(l,x){return re(N.get(l),x)},goPay(l){return Ie(N.get(l))},goStore(l){let x=g(l),_=Wt();return!x||!_||_.guest?!1:_.hunger>=2||_.selfShop?(Be(_),!1):vi(_,x.entry.x,x.entry.z,null)?(_.stayT=60,En(x.entry),c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):(G(_),!1)},goodsPay(l,x){return S(N.get(l),x)},goodsCashier(l,x,_){let M=g(l);M&&Mt(M.cashier.id,"Cashier",x,!!_)},goOut(l){let x=N.get(l);return!x||!d||!vi(x,d.outside.x,d.outside.z,null)?!1:(x.stayT=20,!0)},cashier(l,x){if(!d)return;Mt(d.cashier.id,"Cashier",l,!!x);let _=N.get(d.cashier.id);_&&(_.talkT=Math.max(_.talkT,5))},goWork(l){let x=l?N.get(l):N.get(At)||[...N.values()].find(_=>_.main);return!x||x.guest||x.town||!_t(x)?!1:(c=x.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0)},bossSays(l,x,_){if(!p)return;st(p.boss.id,l,!1);let M=N.get(p.boss.id);M&&(M.talkT=Math.max(5,Math.min(9,l.length*.09)));let E=N.get(_);E&&(x==="desk"&&(E.assigned=!0,E.deskT=2.6,E.path=[],E.goal=null),x==="wait"&&(E.resume=E.goal?E.goal.clone():null,E.path=[],E.goal=null,E.task=null,M&&(E.holder.rotation.y=Math.atan2(M.holder.position.x-E.holder.position.x,M.holder.position.z-E.holder.position.z))))},resume(l){let x=N.get(l);if(!x||!x.resume)return;let _=x.resume;x.resume=null;let M=yt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=25)},bossCheer(l){p&&st(p.boss.id,l,!0)},pick(l){let x=N.get(l);x&&(un(l),b=!1,o.target.set(x.holder.position.x,.6,x.holder.position.z),o.dist=Math.min(o.dist,13),st(l,"\u{1F44B}",!0))},goTo(l){var T;let x=De[l],_=N.get(At)||[...N.values()].find(W=>W.main);if(!x||!_)return!1;if(_.hunger>=2||_.selfShop)return Be(_),!1;let M=Tt.map((W,at)=>at).filter(W=>Tt[W].house===l&&!Tt[W].garden),E=(T=M.find(W=>Tt[W].kind===2))!=null?T:M[0],I=Di(E);return Xt(_,I.x,I.z)?(c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(l){if(b=!1,/^r\d+$/.test(l)){R(Number(l.slice(1))),xd(Number(l.slice(1))+De[0].first);return}if(l==="street"&&yn>=0){let _=Tt[yn];o.target.set(Math.min(_.x1-8,Math.max(_.x0+8,a.target.x)),.6,_.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let x=De[Number(String(l).slice(1))];x&&(o.target.set((x.x0+x.x1)/2,.6,(x.z0+x.z1)/2),o.dist=Math.max(26,Math.max(x.x1-x.x0,x.z1-x.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let Sd=yn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((l,x)=>({id:"t:"+l,model:l,main:!1,locked:!0,town:!0,room:x%3===0&&Ct.park>=0?Ct.park:Ct.roads[x*3%Ct.roads.length]})):[],wd=p?[{id:p.boss.id,model:p.boss.model,main:!1,locked:!0,town:!0,room:p.lobby,spot:p.boss,yaw:p.boss.yaw,still:!0},...p.workers.map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:p.lobby,chair:l.chair,spot:p.boss}))]:[],Ad=(d?[d.cashier,d.shopper].map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:d.room,spot:l,yaw:l.yaw,still:!0})):[]).concat(y.map(l=>({id:l.cashier.id,model:l.cashier.model,main:!1,locked:!0,town:!0,room:l.room,spot:l.cashier,yaw:l.cashier.yaw,still:!0})));nt();function Td(l,x){let _=new Set(l.map(I=>I.model||String(I.id).replace(/^o:/,""))),M=new Set(x.map(I=>I.model)),E=Uu.filter(I=>!_.has(I)&&!M.has(I));return x.map(I=>{if(!_.has(I.model))return I;let T=I.model.slice(-2),W=[E.findIndex(vt=>vt.endsWith(T)),E.findIndex(vt=>/_[gb]$/.test(vt)),0].find(vt=>vt>=0),at=E.splice(W,1)[0];return at?Ce(ge({},I),{model:at}):I})}function Cd(l){let x=[l];for(let _ of ke){let M=_.a===l?_.b:_.b===l?_.a:-1;M>=0&&(Tt[M].street||Tt[M].park)&&x.push(M)}return x[Math.floor(Math.random()*x.length)]}function _c(l){let x=[];for(let _ of l){if(_.town){x.push(_);continue}let M=De[_.h||0];if(!M)continue;let E=ge({},_);_.h&&(E.room=(_.room||0)+M.first,E.locked=!0);let I="inRoom"in _;if(I&&M.turn&&(E.rot=((E.rot||0)+M.turn.rot)%4),I&&E.gx!=null&&E.gz!=null&&!isNaN(E.gx)&&!isNaN(E.gz)){let T=M.turn?M.turn.to(E.gx,E.gz):{x:E.gx,z:E.gz};E.gx=T.x+M.ox,E.gz=T.z+M.oz}x.push(E)}return x}function Fd(l){{l.walls&&n.setWallColors(l.walls),Z=!!l.asleep,rt=l.sleepLine||"",l.room!=null&&l.room!==xa&&(R(l.room,xa<0),xa=l.room),j(_c(l.items||[]).concat(p?p.items:[])),Ot(_c(l.buddies||[]).concat(Td(l.buddies||[],Sd.concat(wd,Ad))));let x=d&&N.get(d.shopper.id);x&&!x.cart&&(It(x,!0),he(x,[{e:"\u{1F34E}",n:3},{e:"\u{1F95B}",n:1},{e:"\u{1F35E}",n:1}]))}}if(window.house=es,!window.Android){let l=Object.keys(ql).filter(M=>!["desk","pc","ochair","reception","shelf","cooler"].includes(M)),x={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},_=vs(5);Ts={room:Number(Vn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Vn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:l.filter(M=>Vn.get("items")!=="none").map(M=>{var E,I;return{id:M,room:(E=x[M])!=null?E:4,x:_()*.85,y:(I=gn[M])!=null&&I.wall?.2:.6+_()*.25,inRoom:!0}}),buddies:(Vn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((M,E)=>({id:M,room:E===0?Number(Vn.get("room")||0):E%5,main:E===0}))},De.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((M,E)=>Ts.items.push({id:"o:"+M,model:M,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[M],x:_()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((M,E)=>Ts.buddies.push({id:"o:"+M,model:M,h:1,room:[2,4,0][E],main:!1}))),es.setState(Ts),window.__debug={office:()=>p&&{lobby:p.lobby,meet:p.meet,rooms:p.rooms.map(M=>Tt[M]),doors:ke.filter(M=>p.rooms.includes(M.a)||p.rooms.includes(M.b)),tries:[[p.meet.x,p.meet.z],[p.cx,p.z0+1],[p.cx,p.z0-1],[p.cx,p.z0+7.5],[p.cx,p.z0+12]].map(([M,E])=>({x:M,z:E,room:Qt(M,E),blocked:Lt(null).blocked(M,E),bs:Lt(null).blockedStatic(M,E)}))},goods:()=>y.map(M=>({key:M.key,entry:M.entry,pay:M.pay,house:M.house,spots:M.spots.map(E=>ge({id:E.item.id},E.stand))})),store:()=>d&&{entry:d.entry,pay:d.pay,room:d.room,slots:d.slots.map(M=>ge({id:M.food&&M.food.id},M.stand))},cartOf:M=>{let E=N.get(M);return E&&E.cart?{on:E.cart.visible,n:E.cart.userData.stuff.children.length}:null},gates:()=>ke.filter(M=>M.gate),roofs:()=>n.roofs.map(M=>[M.house,M.k,M.group.visible]),probe:(M,E)=>{let I=Lt(null);return[Qt(M,E),I.blockedStatic(M,E),I.blocked(M,E)]},walk:(M,E)=>{let I=N.get("boni");return!!yt(I,M,E)},project(M){let E=F.get(M),I=N.get(M),T=E?E.obj:I?I.holder:null;if(!T)return null;let W=T.position.clone();return W.y+=.3,W.project(on),{x:(W.x*.5+.5)*window.innerWidth,y:(-W.y*.5+.5)*window.innerHeight}},item(M){let E=F.get(M);return E&&{x:E.x,z:E.z,rot:E.data.rot||0,room:E.room}},screen(M,E){let I=new H(M,0,E).project(on);return{x:(I.x*.5+.5)*window.innerWidth,y:(-I.y*.5+.5)*window.innerHeight}},char(M){let E=N.get(M);return E&&{model:E.model,x:E.holder.position.x,z:E.holder.position.z,path:E.path.length,talk:E.talkT>0?E.talk:null,selected:At===M}},chars(){return[...N.keys()]},use(M,E){let I=N.get(M),T=F.get(E);return!I||!T?!1:bt(T)?B(I,T,null,!1):mt(I,T,!1)},state(M){let E=N.get(M);return E&&{seat:E.seat,task:E.task&&E.task.type,kick:!!E.kick,x:E.holder.position.x,z:E.holder.position.z}},rolling(){return $e.size},roll(M,E,I,T){let W=F.get(M);W&&xe(W,E,I,N.get(T))},place(M,E,I,T=0){let W=F.get(M);W&&(W.data=Ce(ge({},W.data),{gx:E,gz:I,rot:T}),D(W),it())},placeChar(M,E,I){let T=N.get(M);T&&(T.holder.position.set(E,0,I),T.path=[],T.stayT=99)},hit(M,E){let I=Et(M,E);return I&&{kind:I.kind,id:I.id}},select(M){un(M)},tapFloor(M,E){let I=N.get(At);return I?Xt(I,M,E):!1},world:()=>({houses:De.map(M=>({x0:M.x0,x1:M.x1,z0:M.z0,z1:M.z1,first:M.first,garden:M.garden})),street:yn>=0?Tt[yn]:null})}}Vn.get("yaw")&&(o.yaw=a.yaw=Number(Vn.get("yaw"))),Vn.get("pitch")&&(o.pitch=a.pitch=Number(Vn.get("pitch"))),Vn.get("dist")&&(o.dist=a.dist=Number(Vn.get("dist"))),P(),hc();try{Te.onReady()}catch(l){window.houseError&&window.houseError("bridge: "+l.message)}}function od(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new $n(n);return e.magFilter=Xe,e.colorSpace=Ye,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
