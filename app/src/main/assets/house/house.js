(()=>{var Id=Object.defineProperty,Ld=Object.defineProperties;var zd=Object.getOwnPropertyDescriptors;var Ec=Object.getOwnPropertySymbols;var Nd=Object.prototype.hasOwnProperty,Ud=Object.prototype.propertyIsEnumerable;var bc=(n,t,e)=>t in n?Id(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,_e=(n,t)=>{for(var e in t||(t={}))Nd.call(t,e)&&bc(n,e,t[e]);if(Ec)for(var e of Ec(t))Ud.call(t,e)&&bc(n,e,t[e]);return n},De=(n,t)=>Ld(n,zd(t));var kl="162";var Bd=0,Sc=1,Od=2;var tu=1,Hl=2,Ai=3,qi=0,Rn=1,Ti=2,Vi=0,tr=1,wc=2,Ac=3,Tc=4,kd=5,ds=100,Hd=101,Gd=102,Cc=103,Fc=104,Vd=200,Wd=201,Xd=202,Yd=203,el=204,nl=205,qd=206,Zd=207,$d=208,Jd=209,Kd=210,jd=211,Qd=212,tf=213,ef=214,nf=0,sf=1,rf=2,Do=3,of=4,af=5,lf=6,cf=7,Gl=0,hf=1,uf=2,Wi=0,df=1,ff=2,pf=3,mf=4,gf=5,xf=6,_f=7;var eu=300,ir=301,sr=302,il=303,sl=304,ra=306,rl=1e3,si=1001,ol=1002,Je=1003,Rc=1004;var wr=1005;var Cn=1006,va=1007;var ps=1008;var Xi=1009,yf=1010,vf=1011,Vl=1012,nu=1013,Gi=1014,Ci=1015,Lr=1016,iu=1017,su=1018,gs=1020,Mf=1021,ri=1023,Ef=1024,bf=1025,xs=1026,rr=1027,Sf=1028,ru=1029,wf=1030,ou=1031,au=1033,Ma=33776,Ea=33777,ba=33778,Sa=33779,Pc=35840,Dc=35841,Ic=35842,Lc=35843,lu=36196,zc=37492,Nc=37496,Uc=37808,Bc=37809,Oc=37810,kc=37811,Hc=37812,Gc=37813,Vc=37814,Wc=37815,Xc=37816,Yc=37817,qc=37818,Zc=37819,$c=37820,Jc=37821,wa=36492,Kc=36494,jc=36495,Af=36283,Qc=36284,th=36285,eh=36286;var Io=2300,Lo=2301,Aa=2302,nh=2400,ih=2401,sh=2402;var Tf=3200,Cf=3201,cu=0,Ff=1,Hi="",Ke="srgb",Ji="srgb-linear",Wl="display-p3",oa="display-p3-linear",zo="linear",ze="srgb",No="rec709",Uo="p3";var Ds=7680;var rh=519,Rf=512,Pf=513,Df=514,hu=515,If=516,Lf=517,zf=518,Nf=519,al=35044;var oh="300 es",ll=1035,Fi=2e3,Bo=2001,Zi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},dn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ta=Math.PI/180,cl=180/Math.PI;function Yi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(dn[n&255]+dn[n>>8&255]+dn[n>>16&255]+dn[n>>24&255]+"-"+dn[t&255]+dn[t>>8&255]+"-"+dn[t>>16&15|64]+dn[t>>24&255]+"-"+dn[e&63|128]+dn[e>>8&255]+"-"+dn[e>>16&255]+dn[e>>24&255]+dn[i&255]+dn[i>>8&255]+dn[i>>16&255]+dn[i>>24&255]).toLowerCase()}function Fn(n,t,e){return Math.max(t,Math.min(e,n))}function Uf(n,t){return(n%t+t)%t}function Ca(n,t,e){return(1-e)*n+e*t}function ah(n){return(n&n-1)===0&&n!==0}function hl(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function fi(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function be(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var $t=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ce=class n{constructor(t,e,i,s,r,a,o,h,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c)}set(t,e,i,s,r,a,o,h,c){let u=this.elements;return u[0]=t,u[1]=s,u[2]=o,u[3]=e,u[4]=r,u[5]=h,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],h=i[6],c=i[1],u=i[4],d=i[7],f=i[2],m=i[5],y=i[8],v=s[0],g=s[3],p=s[6],C=s[1],b=s[4],P=s[7],R=s[2],F=s[5],L=s[8];return r[0]=a*v+o*C+h*R,r[3]=a*g+o*b+h*F,r[6]=a*p+o*P+h*L,r[1]=c*v+u*C+d*R,r[4]=c*g+u*b+d*F,r[7]=c*p+u*P+d*L,r[2]=f*v+m*C+y*R,r[5]=f*g+m*b+y*F,r[8]=f*p+m*P+y*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8];return e*a*u-e*o*c-i*r*u+i*o*h+s*r*c-s*a*h}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=u*a-o*c,f=o*h-u*r,m=c*r-a*h,y=e*d+i*f+s*m;if(y===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/y;return t[0]=d*v,t[1]=(s*c-u*i)*v,t[2]=(o*i-s*a)*v,t[3]=f*v,t[4]=(u*e-s*h)*v,t[5]=(s*r-o*e)*v,t[6]=m*v,t[7]=(i*h-c*e)*v,t[8]=(a*e-i*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let h=Math.cos(r),c=Math.sin(r);return this.set(i*h,i*c,-i*(h*a+c*o)+a+t,-s*c,s*h,-s*(-c*a+h*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Fa.makeScale(t,e)),this}rotate(t){return this.premultiply(Fa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Fa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Fa=new ce;function uu(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function Oo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Bf(){let n=Oo("canvas");return n.style.display="block",n}var lh={};function du(n){n in lh||(lh[n]=!0,console.warn(n))}var ch=new ce().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),hh=new ce().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),oo={[Ji]:{transfer:zo,primaries:No,toReference:n=>n,fromReference:n=>n},[Ke]:{transfer:ze,primaries:No,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[oa]:{transfer:zo,primaries:Uo,toReference:n=>n.applyMatrix3(hh),fromReference:n=>n.applyMatrix3(ch)},[Wl]:{transfer:ze,primaries:Uo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(hh),fromReference:n=>n.applyMatrix3(ch).convertLinearToSRGB()}},Of=new Set([Ji,oa]),Se={enabled:!0,_workingColorSpace:Ji,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!Of.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=oo[t].toReference,s=oo[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return oo[n].primaries},getTransfer:function(n){return n===Hi?zo:oo[n].transfer}};function er(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function Ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Is,ko=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Is===void 0&&(Is=Oo("canvas")),Is.width=t.width,Is.height=t.height;let i=Is.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Is}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=Oo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=er(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(er(e[i]/255)*255):e[i]=er(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kf=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kf++}),this.uuid=Yi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Pa(s[a].image)):r.push(Pa(s[a]))}else r=Pa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function Pa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?ko.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Hf=0,kn=class n extends Zi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=si,s=si,r=Cn,a=ps,o=ri,h=Xi,c=n.DEFAULT_ANISOTROPY,u=Hi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Yi(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=h,this.offset=new $t(0,0),this.repeat=new $t(1,1),this.center=new $t(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ce,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==eu)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case rl:t.x=t.x-Math.floor(t.x);break;case si:t.x=t.x<0?0:1;break;case ol:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case rl:t.y=t.y-Math.floor(t.y);break;case si:t.y=t.y<0?0:1;break;case ol:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};kn.DEFAULT_IMAGE=null;kn.DEFAULT_MAPPING=eu;kn.DEFAULT_ANISOTROPY=1;var an=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,h=t.elements,c=h[0],u=h[4],d=h[8],f=h[1],m=h[5],y=h[9],v=h[2],g=h[6],p=h[10];if(Math.abs(u-f)<.01&&Math.abs(d-v)<.01&&Math.abs(y-g)<.01){if(Math.abs(u+f)<.1&&Math.abs(d+v)<.1&&Math.abs(y+g)<.1&&Math.abs(c+m+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let b=(c+1)/2,P=(m+1)/2,R=(p+1)/2,F=(u+f)/4,L=(d+v)/4,k=(y+g)/4;return b>P&&b>R?b<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(b),s=F/i,r=L/i):P>R?P<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(P),i=F/s,r=k/s):R<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(R),i=L/r,s=k/r),this.set(i,s,r,e),this}let C=Math.sqrt((g-y)*(g-y)+(d-v)*(d-v)+(f-u)*(f-u));return Math.abs(C)<.001&&(C=1),this.x=(g-y)/C,this.y=(d-v)/C,this.z=(f-u)/C,this.w=Math.acos((c+m+p-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ul=class extends Zi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new an(0,0,t,e),this.scissorTest=!1,this.viewport=new an(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Cn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new kn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Ho(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ri=class extends ul{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},Go=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var dl=class extends kn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Je,this.minFilter=Je,this.wrapR=si,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pi=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let h=i[s+0],c=i[s+1],u=i[s+2],d=i[s+3],f=r[a+0],m=r[a+1],y=r[a+2],v=r[a+3];if(o===0){t[e+0]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d;return}if(o===1){t[e+0]=f,t[e+1]=m,t[e+2]=y,t[e+3]=v;return}if(d!==v||h!==f||c!==m||u!==y){let g=1-o,p=h*f+c*m+u*y+d*v,C=p>=0?1:-1,b=1-p*p;if(b>Number.EPSILON){let R=Math.sqrt(b),F=Math.atan2(R,p*C);g=Math.sin(g*F)/R,o=Math.sin(o*F)/R}let P=o*C;if(h=h*g+f*P,c=c*g+m*P,u=u*g+y*P,d=d*g+v*P,g===1-o){let R=1/Math.sqrt(h*h+c*c+u*u+d*d);h*=R,c*=R,u*=R,d*=R}}t[e]=h,t[e+1]=c,t[e+2]=u,t[e+3]=d}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],h=i[s+1],c=i[s+2],u=i[s+3],d=r[a],f=r[a+1],m=r[a+2],y=r[a+3];return t[e]=o*y+u*d+h*m-c*f,t[e+1]=h*y+u*f+c*d-o*m,t[e+2]=c*y+u*m+o*f-h*d,t[e+3]=u*y-o*d-h*f-c*m,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,h=Math.sin,c=o(i/2),u=o(s/2),d=o(r/2),f=h(i/2),m=h(s/2),y=h(r/2);switch(a){case"XYZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"YXZ":this._x=f*u*d+c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"ZXY":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d-f*m*y;break;case"ZYX":this._x=f*u*d-c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d+f*m*y;break;case"YZX":this._x=f*u*d+c*m*y,this._y=c*m*d+f*u*y,this._z=c*u*y-f*m*d,this._w=c*u*d-f*m*y;break;case"XZY":this._x=f*u*d-c*m*y,this._y=c*m*d-f*u*y,this._z=c*u*y+f*m*d,this._w=c*u*d+f*m*y;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],h=e[9],c=e[2],u=e[6],d=e[10],f=i+o+d;if(f>0){let m=.5/Math.sqrt(f+1);this._w=.25/m,this._x=(u-h)*m,this._y=(r-c)*m,this._z=(a-s)*m}else if(i>o&&i>d){let m=2*Math.sqrt(1+i-o-d);this._w=(u-h)/m,this._x=.25*m,this._y=(s+a)/m,this._z=(r+c)/m}else if(o>d){let m=2*Math.sqrt(1+o-i-d);this._w=(r-c)/m,this._x=(s+a)/m,this._y=.25*m,this._z=(h+u)/m}else{let m=2*Math.sqrt(1+d-i-o);this._w=(a-s)/m,this._x=(r+c)/m,this._y=(h+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Fn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,h=e._y,c=e._z,u=e._w;return this._x=i*u+a*o+s*c-r*h,this._y=s*u+a*h+r*o-i*c,this._z=r*u+a*c+i*h-s*o,this._w=a*u-i*o-s*h-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let h=1-o*o;if(h<=Number.EPSILON){let m=1-e;return this._w=m*a+e*this._w,this._x=m*i+e*this._x,this._y=m*s+e*this._y,this._z=m*r+e*this._z,this.normalize(),this}let c=Math.sqrt(h),u=Math.atan2(c,o),d=Math.sin((1-e)*u)/c,f=Math.sin(e*u)/c;return this._w=a*d+this._w*f,this._x=i*d+this._x*f,this._y=s*d+this._y*f,this._z=r*d+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(uh.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(uh.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,h=t.w,c=2*(a*s-o*i),u=2*(o*e-r*s),d=2*(r*i-a*e);return this.x=e+h*c+a*d-o*u,this.y=i+h*u+o*c-r*d,this.z=s+h*d+r*u-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,h=e.z;return this.x=s*h-r*o,this.y=r*a-i*h,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Da.copy(this).projectOnVector(t),this.sub(Da)}reflect(t){return this.sub(Da.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Fn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Da=new H,uh=new pi,_s=class{constructor(t=new H(1/0,1/0,1/0),e=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(ti.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(ti.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=ti.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,ti):ti.fromBufferAttribute(r,a),ti.applyMatrix4(t.matrixWorld),this.expandByPoint(ti);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),ao.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),ao.copy(i.boundingBox)),ao.applyMatrix4(t.matrixWorld),this.union(ao)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,ti),ti.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ar),lo.subVectors(this.max,Ar),Ls.subVectors(t.a,Ar),zs.subVectors(t.b,Ar),Ns.subVectors(t.c,Ar),zi.subVectors(zs,Ls),Ni.subVectors(Ns,zs),rs.subVectors(Ls,Ns);let e=[0,-zi.z,zi.y,0,-Ni.z,Ni.y,0,-rs.z,rs.y,zi.z,0,-zi.x,Ni.z,0,-Ni.x,rs.z,0,-rs.x,-zi.y,zi.x,0,-Ni.y,Ni.x,0,-rs.y,rs.x,0];return!Ia(e,Ls,zs,Ns,lo)||(e=[1,0,0,0,1,0,0,0,1],!Ia(e,Ls,zs,Ns,lo))?!1:(co.crossVectors(zi,Ni),e=[co.x,co.y,co.z],Ia(e,Ls,zs,Ns,lo))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,ti).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(ti).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mi),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mi=[new H,new H,new H,new H,new H,new H,new H,new H],ti=new H,ao=new _s,Ls=new H,zs=new H,Ns=new H,zi=new H,Ni=new H,rs=new H,Ar=new H,lo=new H,co=new H,os=new H;function Ia(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){os.fromArray(n,r);let o=s.x*Math.abs(os.x)+s.y*Math.abs(os.y)+s.z*Math.abs(os.z),h=t.dot(os),c=e.dot(os),u=i.dot(os);if(Math.max(-Math.max(h,c,u),Math.min(h,c,u))>o)return!1}return!0}var Gf=new _s,Tr=new H,La=new H,zr=class{constructor(t=new H,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Tr.subVectors(t,this.center);let e=Tr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(Tr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(La.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Tr.copy(t.center).add(La)),this.expandByPoint(Tr.copy(t.center).sub(La))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Ei=new H,za=new H,ho=new H,Ui=new H,Na=new H,uo=new H,Ua=new H,Vo=class{constructor(t=new H,e=new H(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ei)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Ei.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ei.copy(this.origin).addScaledVector(this.direction,e),Ei.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){za.copy(t).add(e).multiplyScalar(.5),ho.copy(e).sub(t).normalize(),Ui.copy(this.origin).sub(za);let r=t.distanceTo(e)*.5,a=-this.direction.dot(ho),o=Ui.dot(this.direction),h=-Ui.dot(ho),c=Ui.lengthSq(),u=Math.abs(1-a*a),d,f,m,y;if(u>0)if(d=a*h-o,f=a*o-h,y=r*u,d>=0)if(f>=-y)if(f<=y){let v=1/u;d*=v,f*=v,m=d*(d+a*f+2*o)+f*(a*d+f+2*h)+c}else f=r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f=-r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;else f<=-y?(d=Math.max(0,-(-a*r+o)),f=d>0?-r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c):f<=y?(d=0,f=Math.min(Math.max(-r,-h),r),m=f*(f+2*h)+c):(d=Math.max(0,-(a*r+o)),f=d>0?r:Math.min(Math.max(-r,-h),r),m=-d*d+f*(f+2*h)+c);else f=a>0?-r:r,d=Math.max(0,-(a*f+o)),m=-d*d+f*(f+2*h)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),s&&s.copy(za).addScaledVector(ho,f),m}intersectSphere(t,e){Ei.subVectors(t.center,this.origin);let i=Ei.dot(this.direction),s=Ei.dot(Ei)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,h=i+a;return h<0?null:o<0?this.at(h,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,h,c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,f=this.origin;return c>=0?(i=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(i=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),u>=0?(r=(t.min.y-f.y)*u,a=(t.max.y-f.y)*u):(r=(t.max.y-f.y)*u,a=(t.min.y-f.y)*u),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),d>=0?(o=(t.min.z-f.z)*d,h=(t.max.z-f.z)*d):(o=(t.max.z-f.z)*d,h=(t.min.z-f.z)*d),i>h||o>s)||((o>i||i!==i)&&(i=o),(h<s||s!==s)&&(s=h),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,Ei)!==null}intersectTriangle(t,e,i,s,r){Na.subVectors(e,t),uo.subVectors(i,t),Ua.crossVectors(Na,uo);let a=this.direction.dot(Ua),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Ui.subVectors(this.origin,t);let h=o*this.direction.dot(uo.crossVectors(Ui,uo));if(h<0)return null;let c=o*this.direction.dot(Na.cross(Ui));if(c<0||h+c>a)return null;let u=-o*Ui.dot(Ua);return u<0?null:this.at(u/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},We=class n{constructor(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g)}set(t,e,i,s,r,a,o,h,c,u,d,f,m,y,v,g){let p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=h,p[2]=c,p[6]=u,p[10]=d,p[14]=f,p[3]=m,p[7]=y,p[11]=v,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Us.setFromMatrixColumn(t,0).length(),r=1/Us.setFromMatrixColumn(t,1).length(),a=1/Us.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),h=Math.cos(s),c=Math.sin(s),u=Math.cos(r),d=Math.sin(r);if(t.order==="XYZ"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=-h*d,e[8]=c,e[1]=m+y*c,e[5]=f-v*c,e[9]=-o*h,e[2]=v-f*c,e[6]=y+m*c,e[10]=a*h}else if(t.order==="YXZ"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f+v*o,e[4]=y*o-m,e[8]=a*c,e[1]=a*d,e[5]=a*u,e[9]=-o,e[2]=m*o-y,e[6]=v+f*o,e[10]=a*h}else if(t.order==="ZXY"){let f=h*u,m=h*d,y=c*u,v=c*d;e[0]=f-v*o,e[4]=-a*d,e[8]=y+m*o,e[1]=m+y*o,e[5]=a*u,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*h}else if(t.order==="ZYX"){let f=a*u,m=a*d,y=o*u,v=o*d;e[0]=h*u,e[4]=y*c-m,e[8]=f*c+v,e[1]=h*d,e[5]=v*c+f,e[9]=m*c-y,e[2]=-c,e[6]=o*h,e[10]=a*h}else if(t.order==="YZX"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=v-f*d,e[8]=y*d+m,e[1]=d,e[5]=a*u,e[9]=-o*u,e[2]=-c*u,e[6]=m*d+y,e[10]=f-v*d}else if(t.order==="XZY"){let f=a*h,m=a*c,y=o*h,v=o*c;e[0]=h*u,e[4]=-d,e[8]=c*u,e[1]=f*d+v,e[5]=a*u,e[9]=m*d-y,e[2]=y*d-m,e[6]=o*u,e[10]=v*d+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Vf,t,Wf)}lookAt(t,e,i){let s=this.elements;return Un.subVectors(t,e),Un.lengthSq()===0&&(Un.z=1),Un.normalize(),Bi.crossVectors(i,Un),Bi.lengthSq()===0&&(Math.abs(i.z)===1?Un.x+=1e-4:Un.z+=1e-4,Un.normalize(),Bi.crossVectors(i,Un)),Bi.normalize(),fo.crossVectors(Un,Bi),s[0]=Bi.x,s[4]=fo.x,s[8]=Un.x,s[1]=Bi.y,s[5]=fo.y,s[9]=Un.y,s[2]=Bi.z,s[6]=fo.z,s[10]=Un.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],h=i[8],c=i[12],u=i[1],d=i[5],f=i[9],m=i[13],y=i[2],v=i[6],g=i[10],p=i[14],C=i[3],b=i[7],P=i[11],R=i[15],F=s[0],L=s[4],k=s[8],tt=s[12],w=s[1],I=s[5],et=s[9],it=s[13],B=s[2],q=s[6],j=s[10],U=s[14],W=s[3],Z=s[7],st=s[11],ct=s[15];return r[0]=a*F+o*w+h*B+c*W,r[4]=a*L+o*I+h*q+c*Z,r[8]=a*k+o*et+h*j+c*st,r[12]=a*tt+o*it+h*U+c*ct,r[1]=u*F+d*w+f*B+m*W,r[5]=u*L+d*I+f*q+m*Z,r[9]=u*k+d*et+f*j+m*st,r[13]=u*tt+d*it+f*U+m*ct,r[2]=y*F+v*w+g*B+p*W,r[6]=y*L+v*I+g*q+p*Z,r[10]=y*k+v*et+g*j+p*st,r[14]=y*tt+v*it+g*U+p*ct,r[3]=C*F+b*w+P*B+R*W,r[7]=C*L+b*I+P*q+R*Z,r[11]=C*k+b*et+P*j+R*st,r[15]=C*tt+b*it+P*U+R*ct,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],h=t[9],c=t[13],u=t[2],d=t[6],f=t[10],m=t[14],y=t[3],v=t[7],g=t[11],p=t[15];return y*(+r*h*d-s*c*d-r*o*f+i*c*f+s*o*m-i*h*m)+v*(+e*h*m-e*c*f+r*a*f-s*a*m+s*c*u-r*h*u)+g*(+e*c*d-e*o*m-r*a*d+i*a*m+r*o*u-i*c*u)+p*(-s*o*u-e*h*d+e*o*f+s*a*d-i*a*f+i*h*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],h=t[6],c=t[7],u=t[8],d=t[9],f=t[10],m=t[11],y=t[12],v=t[13],g=t[14],p=t[15],C=d*g*c-v*f*c+v*h*m-o*g*m-d*h*p+o*f*p,b=y*f*c-u*g*c-y*h*m+a*g*m+u*h*p-a*f*p,P=u*v*c-y*d*c+y*o*m-a*v*m-u*o*p+a*d*p,R=y*d*h-u*v*h-y*o*f+a*v*f+u*o*g-a*d*g,F=e*C+i*b+s*P+r*R;if(F===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/F;return t[0]=C*L,t[1]=(v*f*r-d*g*r-v*s*m+i*g*m+d*s*p-i*f*p)*L,t[2]=(o*g*r-v*h*r+v*s*c-i*g*c-o*s*p+i*h*p)*L,t[3]=(d*h*r-o*f*r-d*s*c+i*f*c+o*s*m-i*h*m)*L,t[4]=b*L,t[5]=(u*g*r-y*f*r+y*s*m-e*g*m-u*s*p+e*f*p)*L,t[6]=(y*h*r-a*g*r-y*s*c+e*g*c+a*s*p-e*h*p)*L,t[7]=(a*f*r-u*h*r+u*s*c-e*f*c-a*s*m+e*h*m)*L,t[8]=P*L,t[9]=(y*d*r-u*v*r-y*i*m+e*v*m+u*i*p-e*d*p)*L,t[10]=(a*v*r-y*o*r+y*i*c-e*v*c-a*i*p+e*o*p)*L,t[11]=(u*o*r-a*d*r-u*i*c+e*d*c+a*i*m-e*o*m)*L,t[12]=R*L,t[13]=(u*v*s-y*d*s+y*i*f-e*v*f-u*i*g+e*d*g)*L,t[14]=(y*o*s-a*v*s-y*i*h+e*v*h+a*i*g-e*o*g)*L,t[15]=(a*d*s-u*o*s+u*i*h-e*d*h-a*i*f+e*o*f)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,h=t.z,c=r*a,u=r*o;return this.set(c*a+i,c*o-s*h,c*h+s*o,0,c*o+s*h,u*o+i,u*h-s*a,0,c*h-s*o,u*h+s*a,r*h*h+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,h=e._w,c=r+r,u=a+a,d=o+o,f=r*c,m=r*u,y=r*d,v=a*u,g=a*d,p=o*d,C=h*c,b=h*u,P=h*d,R=i.x,F=i.y,L=i.z;return s[0]=(1-(v+p))*R,s[1]=(m+P)*R,s[2]=(y-b)*R,s[3]=0,s[4]=(m-P)*F,s[5]=(1-(f+p))*F,s[6]=(g+C)*F,s[7]=0,s[8]=(y+b)*L,s[9]=(g-C)*L,s[10]=(1-(f+v))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Us.set(s[0],s[1],s[2]).length(),a=Us.set(s[4],s[5],s[6]).length(),o=Us.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],ei.copy(this);let c=1/r,u=1/a,d=1/o;return ei.elements[0]*=c,ei.elements[1]*=c,ei.elements[2]*=c,ei.elements[4]*=u,ei.elements[5]*=u,ei.elements[6]*=u,ei.elements[8]*=d,ei.elements[9]*=d,ei.elements[10]*=d,e.setFromRotationMatrix(ei),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Fi){let h=this.elements,c=2*r/(e-t),u=2*r/(i-s),d=(e+t)/(e-t),f=(i+s)/(i-s),m,y;if(o===Fi)m=-(a+r)/(a-r),y=-2*a*r/(a-r);else if(o===Bo)m=-a/(a-r),y=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return h[0]=c,h[4]=0,h[8]=d,h[12]=0,h[1]=0,h[5]=u,h[9]=f,h[13]=0,h[2]=0,h[6]=0,h[10]=m,h[14]=y,h[3]=0,h[7]=0,h[11]=-1,h[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Fi){let h=this.elements,c=1/(e-t),u=1/(i-s),d=1/(a-r),f=(e+t)*c,m=(i+s)*u,y,v;if(o===Fi)y=(a+r)*d,v=-2*d;else if(o===Bo)y=r*d,v=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return h[0]=2*c,h[4]=0,h[8]=0,h[12]=-f,h[1]=0,h[5]=2*u,h[9]=0,h[13]=-m,h[2]=0,h[6]=0,h[10]=v,h[14]=-y,h[3]=0,h[7]=0,h[11]=0,h[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Us=new H,ei=new We,Vf=new H(0,0,0),Wf=new H(1,1,1),Bi=new H,fo=new H,Un=new H,dh=new We,fh=new pi,mi=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],h=s[1],c=s[5],u=s[9],d=s[2],f=s[6],m=s[10];switch(e){case"XYZ":this._y=Math.asin(Fn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Fn(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,m),this._z=Math.atan2(h,c)):(this._y=Math.atan2(-d,r),this._z=0);break;case"ZXY":this._x=Math.asin(Fn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-d,m),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(h,r));break;case"ZYX":this._y=Math.asin(-Fn(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(f,m),this._z=Math.atan2(h,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Fn(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,r)):(this._x=0,this._y=Math.atan2(o,m));break;case"XZY":this._z=Math.asin(-Fn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return dh.makeRotationFromQuaternion(t),this.setFromRotationMatrix(dh,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return fh.setFromEuler(this),this.setFromQuaternion(fh,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};mi.DEFAULT_ORDER="XYZ";var Nr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xf=0,ph=new H,Bs=new pi,bi=new We,po=new H,Cr=new H,Yf=new H,qf=new pi,mh=new H(1,0,0),gh=new H(0,1,0),xh=new H(0,0,1),Zf={type:"added"},$f={type:"removed"},Ba={type:"childadded",child:null},Oa={type:"childremoved",child:null},pn=class n extends Zi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xf++}),this.uuid=Yi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new H,e=new mi,i=new pi,s=new H(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new We},normalMatrix:{value:new ce}}),this.matrix=new We,this.matrixWorld=new We,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Nr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.multiply(Bs),this}rotateOnWorldAxis(t,e){return Bs.setFromAxisAngle(t,e),this.quaternion.premultiply(Bs),this}rotateX(t){return this.rotateOnAxis(mh,t)}rotateY(t){return this.rotateOnAxis(gh,t)}rotateZ(t){return this.rotateOnAxis(xh,t)}translateOnAxis(t,e){return ph.copy(t).applyQuaternion(this.quaternion),this.position.add(ph.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(mh,t)}translateY(t){return this.translateOnAxis(gh,t)}translateZ(t){return this.translateOnAxis(xh,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?po.copy(t):po.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),Cr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bi.lookAt(Cr,po,this.up):bi.lookAt(po,Cr,this.up),this.quaternion.setFromRotationMatrix(bi),s&&(bi.extractRotation(s.matrixWorld),Bs.setFromRotationMatrix(bi),this.quaternion.premultiply(Bs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Zf),Ba.child=t,this.dispatchEvent(Ba),Ba.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bi.multiply(t.parent.matrixWorld)),t.applyMatrix4(bi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,t,Yf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Cr,qf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,h){return o[h.uuid]===void 0&&(o[h.uuid]=h.toJSON(t)),h.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let h=o.shapes;if(Array.isArray(h))for(let c=0,u=h.length;c<u;c++){let d=h[c];r(t.shapes,d)}else r(t.shapes,h)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let h=0,c=this.material.length;h<c;h++)o.push(r(t.materials,this.material[h]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let h=this.animations[o];s.animations.push(r(t.animations,h))}}if(e){let o=a(t.geometries),h=a(t.materials),c=a(t.textures),u=a(t.images),d=a(t.shapes),f=a(t.skeletons),m=a(t.animations),y=a(t.nodes);o.length>0&&(i.geometries=o),h.length>0&&(i.materials=h),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),f.length>0&&(i.skeletons=f),m.length>0&&(i.animations=m),y.length>0&&(i.nodes=y)}return i.object=s,i;function a(o){let h=[];for(let c in o){let u=o[c];delete u.metadata,h.push(u)}return h}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};pn.DEFAULT_UP=new H(0,1,0);pn.DEFAULT_MATRIX_AUTO_UPDATE=!0;pn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var ni=new H,Si=new H,ka=new H,wi=new H,Os=new H,ks=new H,_h=new H,Ha=new H,Ga=new H,Va=new H,ms=class n{constructor(t=new H,e=new H,i=new H){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),ni.subVectors(t,e),s.cross(ni);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){ni.subVectors(s,e),Si.subVectors(i,e),ka.subVectors(t,e);let a=ni.dot(ni),o=ni.dot(Si),h=ni.dot(ka),c=Si.dot(Si),u=Si.dot(ka),d=a*c-o*o;if(d===0)return r.set(0,0,0),null;let f=1/d,m=(c*h-o*u)*f,y=(a*u-o*h)*f;return r.set(1-m-y,y,m)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,wi)===null?!1:wi.x>=0&&wi.y>=0&&wi.x+wi.y<=1}static getInterpolation(t,e,i,s,r,a,o,h){return this.getBarycoord(t,e,i,s,wi)===null?(h.x=0,h.y=0,"z"in h&&(h.z=0),"w"in h&&(h.w=0),null):(h.setScalar(0),h.addScaledVector(r,wi.x),h.addScaledVector(a,wi.y),h.addScaledVector(o,wi.z),h)}static isFrontFacing(t,e,i,s){return ni.subVectors(i,e),Si.subVectors(t,e),ni.cross(Si).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return ni.subVectors(this.c,this.b),Si.subVectors(this.a,this.b),ni.cross(Si).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Os.subVectors(s,i),ks.subVectors(r,i),Ha.subVectors(t,i);let h=Os.dot(Ha),c=ks.dot(Ha);if(h<=0&&c<=0)return e.copy(i);Ga.subVectors(t,s);let u=Os.dot(Ga),d=ks.dot(Ga);if(u>=0&&d<=u)return e.copy(s);let f=h*d-u*c;if(f<=0&&h>=0&&u<=0)return a=h/(h-u),e.copy(i).addScaledVector(Os,a);Va.subVectors(t,r);let m=Os.dot(Va),y=ks.dot(Va);if(y>=0&&m<=y)return e.copy(r);let v=m*c-h*y;if(v<=0&&c>=0&&y<=0)return o=c/(c-y),e.copy(i).addScaledVector(ks,o);let g=u*y-m*d;if(g<=0&&d-u>=0&&m-y>=0)return _h.subVectors(r,s),o=(d-u)/(d-u+(m-y)),e.copy(s).addScaledVector(_h,o);let p=1/(g+v+f);return a=v*p,o=f*p,e.copy(i).addScaledVector(Os,a).addScaledVector(ks,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Oi={h:0,s:0,l:0},mo={h:0,s:0,l:0};function Wa(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Yt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Ke){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Uf(t,1),e=Fn(e,0,1),i=Fn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=Wa(a,r,t+1/3),this.g=Wa(a,r,t),this.b=Wa(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=Ke){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Ke){let i=fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=er(t.r),this.g=er(t.g),this.b=er(t.b),this}copyLinearToSRGB(t){return this.r=Ra(t.r),this.g=Ra(t.g),this.b=Ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Ke){return Se.fromWorkingColorSpace(fn.copy(this),t),Math.round(Fn(fn.r*255,0,255))*65536+Math.round(Fn(fn.g*255,0,255))*256+Math.round(Fn(fn.b*255,0,255))}getHexString(t=Ke){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(fn.copy(this),e);let i=fn.r,s=fn.g,r=fn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),h,c,u=(o+a)/2;if(o===a)h=0,c=0;else{let d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:h=(s-r)/d+(s<r?6:0);break;case s:h=(r-i)/d+2;break;case r:h=(i-s)/d+4;break}h/=6}return t.h=h,t.s=c,t.l=u,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(fn.copy(this),e),t.r=fn.r,t.g=fn.g,t.b=fn.b,t}getStyle(t=Ke){Se.fromWorkingColorSpace(fn.copy(this),t);let e=fn.r,i=fn.g,s=fn.b;return t!==Ke?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Oi),this.setHSL(Oi.h+t,Oi.s+e,Oi.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Oi),t.getHSL(mo);let i=Ca(Oi.h,mo.h,e),s=Ca(Oi.s,mo.s,e),r=Ca(Oi.l,mo.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},fn=new Yt;Yt.NAMES=fu;var Jf=0,$i=class extends Zi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jf++}),this.uuid=Yi(),this.name="",this.type="Material",this.blending=tr,this.side=qi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=el,this.blendDst=nl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Yt(0,0,0),this.blendAlpha=0,this.depthFunc=Do,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=rh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==tr&&(i.blending=this.blending),this.side!==qi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==el&&(i.blendSrc=this.blendSrc),this.blendDst!==nl&&(i.blendDst=this.blendDst),this.blendEquation!==ds&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==Do&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==rh&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(i.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let h=r[o];delete h.metadata,a.push(h)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},Yn=class extends $i{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var $e=new H,go=new $t,un=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return du("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)go.fromBufferAttribute(this,e),go.applyMatrix3(t),this.setXY(e,go.x,go.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix3(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyMatrix4(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.applyNormalMatrix(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)$e.fromBufferAttribute(this,e),$e.transformDirection(t),this.setXYZ(e,$e.x,$e.y,$e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=fi(e,this.array)),e}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=fi(e,this.array)),e}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=fi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=fi(e,this.array)),e}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}};var Wo=class extends un{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Xo=class extends un{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var On=class extends un{constructor(t,e,i){super(new Float32Array(t),e,i)}},Kf=0,Xn=new We,Xa=new pn,Hs=new H,Bn=new _s,Fr=new _s,on=new H,oi=class n extends Zi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Yi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(uu(t)?Xo:Wo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new ce().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Xn.makeRotationFromQuaternion(t),this.applyMatrix4(Xn),this}rotateX(t){return Xn.makeRotationX(t),this.applyMatrix4(Xn),this}rotateY(t){return Xn.makeRotationY(t),this.applyMatrix4(Xn),this}rotateZ(t){return Xn.makeRotationZ(t),this.applyMatrix4(Xn),this}translate(t,e,i){return Xn.makeTranslation(t,e,i),this.applyMatrix4(Xn),this}scale(t,e,i){return Xn.makeScale(t,e,i),this.applyMatrix4(Xn),this}lookAt(t){return Xa.lookAt(t),Xa.updateMatrix(),this.applyMatrix4(Xa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Hs).negate(),this.translate(Hs.x,Hs.y,Hs.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new On(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new _s);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Bn.setFromBufferAttribute(r),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Bn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Bn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Bn.min),this.boundingBox.expandByPoint(Bn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new zr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(t){let i=this.boundingSphere.center;if(Bn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Fr.setFromBufferAttribute(o),this.morphTargetsRelative?(on.addVectors(Bn.min,Fr.min),Bn.expandByPoint(on),on.addVectors(Bn.max,Fr.max),Bn.expandByPoint(on)):(Bn.expandByPoint(Fr.min),Bn.expandByPoint(Fr.max))}Bn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)on.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(on));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],h=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)on.fromBufferAttribute(o,c),h&&(Hs.fromBufferAttribute(t,c),on.add(Hs)),s=Math.max(s,i.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new un(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],h=[];for(let k=0;k<i.count;k++)o[k]=new H,h[k]=new H;let c=new H,u=new H,d=new H,f=new $t,m=new $t,y=new $t,v=new H,g=new H;function p(k,tt,w){c.fromBufferAttribute(i,k),u.fromBufferAttribute(i,tt),d.fromBufferAttribute(i,w),f.fromBufferAttribute(r,k),m.fromBufferAttribute(r,tt),y.fromBufferAttribute(r,w),u.sub(c),d.sub(c),m.sub(f),y.sub(f);let I=1/(m.x*y.y-y.x*m.y);isFinite(I)&&(v.copy(u).multiplyScalar(y.y).addScaledVector(d,-m.y).multiplyScalar(I),g.copy(d).multiplyScalar(m.x).addScaledVector(u,-y.x).multiplyScalar(I),o[k].add(v),o[tt].add(v),o[w].add(v),h[k].add(g),h[tt].add(g),h[w].add(g))}let C=this.groups;C.length===0&&(C=[{start:0,count:t.count}]);for(let k=0,tt=C.length;k<tt;++k){let w=C[k],I=w.start,et=w.count;for(let it=I,B=I+et;it<B;it+=3)p(t.getX(it+0),t.getX(it+1),t.getX(it+2))}let b=new H,P=new H,R=new H,F=new H;function L(k){R.fromBufferAttribute(s,k),F.copy(R);let tt=o[k];b.copy(tt),b.sub(R.multiplyScalar(R.dot(tt))).normalize(),P.crossVectors(F,tt);let I=P.dot(h[k])<0?-1:1;a.setXYZW(k,b.x,b.y,b.z,I)}for(let k=0,tt=C.length;k<tt;++k){let w=C[k],I=w.start,et=w.count;for(let it=I,B=I+et;it<B;it+=3)L(t.getX(it+0)),L(t.getX(it+1)),L(t.getX(it+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new un(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let f=0,m=i.count;f<m;f++)i.setXYZ(f,0,0,0);let s=new H,r=new H,a=new H,o=new H,h=new H,c=new H,u=new H,d=new H;if(t)for(let f=0,m=t.count;f<m;f+=3){let y=t.getX(f+0),v=t.getX(f+1),g=t.getX(f+2);s.fromBufferAttribute(e,y),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,g),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),o.fromBufferAttribute(i,y),h.fromBufferAttribute(i,v),c.fromBufferAttribute(i,g),o.add(u),h.add(u),c.add(u),i.setXYZ(y,o.x,o.y,o.z),i.setXYZ(v,h.x,h.y,h.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let f=0,m=e.count;f<m;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),u.subVectors(a,r),d.subVectors(s,r),u.cross(d),i.setXYZ(f+0,u.x,u.y,u.z),i.setXYZ(f+1,u.x,u.y,u.z),i.setXYZ(f+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)on.fromBufferAttribute(t,e),on.normalize(),t.setXYZ(e,on.x,on.y,on.z)}toNonIndexed(){function t(o,h){let c=o.array,u=o.itemSize,d=o.normalized,f=new c.constructor(h.length*u),m=0,y=0;for(let v=0,g=h.length;v<g;v++){o.isInterleavedBufferAttribute?m=h[v]*o.data.stride+o.offset:m=h[v]*u;for(let p=0;p<u;p++)f[y++]=c[m++]}return new un(f,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let h=s[o],c=t(h,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let h=[],c=r[o];for(let u=0,d=c.length;u<d;u++){let f=c[u],m=t(f,i);h.push(m)}e.morphAttributes[o]=h}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,h=a.length;o<h;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let h=this.parameters;for(let c in h)h[c]!==void 0&&(t[c]=h[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let h in i){let c=i[h];t.data.attributes[h]=c.toJSON(t.data)}let s={},r=!1;for(let h in this.morphAttributes){let c=this.morphAttributes[h],u=[];for(let d=0,f=c.length;d<f;d++){let m=c[d];u.push(m.toJSON(t.data))}u.length>0&&(s[h]=u,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let u=s[c];this.setAttribute(c,u.clone(e))}let r=t.morphAttributes;for(let c in r){let u=[],d=r[c];for(let f=0,m=d.length;f<m;f++)u.push(d[f].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,u=a.length;c<u;c++){let d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let h=t.boundingSphere;return h!==null&&(this.boundingSphere=h.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},yh=new We,as=new Vo,xo=new zr,vh=new H,Gs=new H,Vs=new H,Ws=new H,Ya=new H,_o=new H,yo=new $t,vo=new $t,Mo=new $t,Mh=new H,Eh=new H,bh=new H,Eo=new H,bo=new H,Ne=class extends pn{constructor(t=new oi,e=new Yn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){_o.set(0,0,0);for(let h=0,c=r.length;h<c;h++){let u=o[h],d=r[h];u!==0&&(Ya.fromBufferAttribute(d,t),a?_o.addScaledVector(Ya,u):_o.addScaledVector(Ya.sub(e),u))}e.add(_o)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),xo.copy(i.boundingSphere),xo.applyMatrix4(r),as.copy(t.ray).recast(t.near),!(xo.containsPoint(as.origin)===!1&&(as.intersectSphere(xo,vh)===null||as.origin.distanceToSquared(vh)>(t.far-t.near)**2))&&(yh.copy(r).invert(),as.copy(t.ray).applyMatrix4(yh),!(i.boundingBox!==null&&as.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,as)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,h=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,d=r.attributes.normal,f=r.groups,m=r.drawRange;if(o!==null)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(o.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=o.getX(P),L=o.getX(P+1),k=o.getX(P+2);s=So(this,p,t,i,c,u,d,F,L,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(o.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=o.getX(g),b=o.getX(g+1),P=o.getX(g+2);s=So(this,a,t,i,c,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(h!==void 0)if(Array.isArray(a))for(let y=0,v=f.length;y<v;y++){let g=f[y],p=a[g.materialIndex],C=Math.max(g.start,m.start),b=Math.min(h.count,Math.min(g.start+g.count,m.start+m.count));for(let P=C,R=b;P<R;P+=3){let F=P,L=P+1,k=P+2;s=So(this,p,t,i,c,u,d,F,L,k),s&&(s.faceIndex=Math.floor(P/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let y=Math.max(0,m.start),v=Math.min(h.count,m.start+m.count);for(let g=y,p=v;g<p;g+=3){let C=g,b=g+1,P=g+2;s=So(this,a,t,i,c,u,d,C,b,P),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function jf(n,t,e,i,s,r,a,o){let h;if(t.side===Rn?h=i.intersectTriangle(a,r,s,!0,o):h=i.intersectTriangle(s,r,a,t.side===qi,o),h===null)return null;bo.copy(o),bo.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(bo);return c<e.near||c>e.far?null:{distance:c,point:bo.clone(),object:n}}function So(n,t,e,i,s,r,a,o,h,c){n.getVertexPosition(o,Gs),n.getVertexPosition(h,Vs),n.getVertexPosition(c,Ws);let u=jf(n,t,e,i,Gs,Vs,Ws,Eo);if(u){s&&(yo.fromBufferAttribute(s,o),vo.fromBufferAttribute(s,h),Mo.fromBufferAttribute(s,c),u.uv=ms.getInterpolation(Eo,Gs,Vs,Ws,yo,vo,Mo,new $t)),r&&(yo.fromBufferAttribute(r,o),vo.fromBufferAttribute(r,h),Mo.fromBufferAttribute(r,c),u.uv1=ms.getInterpolation(Eo,Gs,Vs,Ws,yo,vo,Mo,new $t)),a&&(Mh.fromBufferAttribute(a,o),Eh.fromBufferAttribute(a,h),bh.fromBufferAttribute(a,c),u.normal=ms.getInterpolation(Eo,Gs,Vs,Ws,Mh,Eh,bh,new H),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));let d={a:o,b:h,c,normal:new H,materialIndex:0};ms.getNormal(Gs,Vs,Ws,d.normal),u.face=d}return u}var An=class n extends oi{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let h=[],c=[],u=[],d=[],f=0,m=0;y("z","y","x",-1,-1,i,e,t,a,r,0),y("z","y","x",1,-1,i,e,-t,a,r,1),y("x","z","y",1,1,t,i,e,s,a,2),y("x","z","y",1,-1,t,i,-e,s,a,3),y("x","y","z",1,-1,t,e,i,s,r,4),y("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(h),this.setAttribute("position",new On(c,3)),this.setAttribute("normal",new On(u,3)),this.setAttribute("uv",new On(d,2));function y(v,g,p,C,b,P,R,F,L,k,tt){let w=P/L,I=R/k,et=P/2,it=R/2,B=F/2,q=L+1,j=k+1,U=0,W=0,Z=new H;for(let st=0;st<j;st++){let ct=st*I-it;for(let _t=0;_t<q;_t++){let Ht=_t*w-et;Z[v]=Ht*C,Z[g]=ct*b,Z[p]=B,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[g]=0,Z[p]=F>0?1:-1,u.push(Z.x,Z.y,Z.z),d.push(_t/L),d.push(1-st/k),U+=1}}for(let st=0;st<k;st++)for(let ct=0;ct<L;ct++){let _t=f+ct+q*st,Ht=f+ct+q*(st+1),K=f+(ct+1)+q*(st+1),rt=f+(ct+1)+q*st;h.push(_t,Ht,rt),h.push(Ht,K,rt),W+=6}o.addGroup(m,W,tt),m+=W,f+=U}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function or(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function Sn(n){let t={};for(let e=0;e<n.length;e++){let i=or(n[e]);for(let s in i)t[s]=i[s]}return t}function Qf(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function pu(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var tp={clone:or,merge:Sn},ep=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,np=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,gi=class extends $i{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ep,this.fragmentShader=np,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=or(t.uniforms),this.uniformsGroups=Qf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},Yo=class extends pn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new We,this.projectionMatrix=new We,this.projectionMatrixInverse=new We,this.coordinateSystem=Fi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ki=new H,Sh=new $t,wh=new $t,wn=class extends Yo{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=cl*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ta*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return cl*2*Math.atan(Math.tan(Ta*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){ki.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ki.x,ki.y).multiplyScalar(-t/ki.z),ki.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(ki.x,ki.y).multiplyScalar(-t/ki.z)}getViewSize(t,e){return this.getViewBounds(t,Sh,wh),e.subVectors(wh,Sh)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ta*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let h=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/h,e-=a.offsetY*i/c,s*=a.width/h,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xs=-90,Ys=1,fl=class extends pn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new wn(Xs,Ys,t,e);s.layers=this.layers,this.add(s);let r=new wn(Xs,Ys,t,e);r.layers=this.layers,this.add(r);let a=new wn(Xs,Ys,t,e);a.layers=this.layers,this.add(a);let o=new wn(Xs,Ys,t,e);o.layers=this.layers,this.add(o);let h=new wn(Xs,Ys,t,e);h.layers=this.layers,this.add(h);let c=new wn(Xs,Ys,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,h]=e;for(let c of e)this.remove(c);if(t===Fi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),h.up.set(0,1,0),h.lookAt(0,0,-1);else if(t===Bo)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),h.up.set(0,-1,0),h.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,h,c,u]=this.children,d=t.getRenderTarget(),f=t.getActiveCubeFace(),m=t.getActiveMipmapLevel(),y=t.xr.enabled;t.xr.enabled=!1;let v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,h),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,s),t.render(e,u),t.setRenderTarget(d,f,m),t.xr.enabled=y,i.texture.needsPMREMUpdate=!0}},qo=class extends kn{constructor(t,e,i,s,r,a,o,h,c,u){t=t!==void 0?t:[],e=e!==void 0?e:ir,super(t,e,i,s,r,a,o,h,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},pl=class extends Ri{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new qo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Cn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new An(5,5,5),r=new gi({name:"CubemapFromEquirect",uniforms:or(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Rn,blending:Vi});r.uniforms.tEquirect.value=e;let a=new Ne(s,r),o=e.minFilter;return e.minFilter===ps&&(e.minFilter=Cn),new fl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},qa=new H,ip=new H,sp=new ce,ii=class{constructor(t=new H(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=qa.subVectors(i,e).cross(ip.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(qa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||sp.getNormalMatrix(t),s=this.coplanarPoint(qa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ls=new zr,wo=new H,Ur=class{constructor(t=new ii,e=new ii,i=new ii,s=new ii,r=new ii,a=new ii){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Fi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],h=s[3],c=s[4],u=s[5],d=s[6],f=s[7],m=s[8],y=s[9],v=s[10],g=s[11],p=s[12],C=s[13],b=s[14],P=s[15];if(i[0].setComponents(h-r,f-c,g-m,P-p).normalize(),i[1].setComponents(h+r,f+c,g+m,P+p).normalize(),i[2].setComponents(h+a,f+u,g+y,P+C).normalize(),i[3].setComponents(h-a,f-u,g-y,P-C).normalize(),i[4].setComponents(h-o,f-d,g-v,P-b).normalize(),e===Fi)i[5].setComponents(h+o,f+d,g+v,P+b).normalize();else if(e===Bo)i[5].setComponents(o,d,v,b).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ls.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ls.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ls)}intersectsSprite(t){return ls.center.set(0,0,0),ls.radius=.7071067811865476,ls.applyMatrix4(t.matrixWorld),this.intersectsSphere(ls)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(wo.x=s.normal.x>0?t.max.x:t.min.x,wo.y=s.normal.y>0?t.max.y:t.min.y,wo.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(wo)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function mu(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function rp(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,u){let d=c.array,f=c.usage,m=d.byteLength,y=n.createBuffer();n.bindBuffer(u,y),n.bufferData(u,d,f),c.onUploadCallback();let v;if(d instanceof Float32Array)v=n.FLOAT;else if(d instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)v=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=n.UNSIGNED_SHORT;else if(d instanceof Int16Array)v=n.SHORT;else if(d instanceof Uint32Array)v=n.UNSIGNED_INT;else if(d instanceof Int32Array)v=n.INT;else if(d instanceof Int8Array)v=n.BYTE;else if(d instanceof Uint8Array)v=n.UNSIGNED_BYTE;else if(d instanceof Uint8ClampedArray)v=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+d);return{buffer:y,type:v,bytesPerElement:d.BYTES_PER_ELEMENT,version:c.version,size:m}}function r(c,u,d){let f=u.array,m=u._updateRange,y=u.updateRanges;if(n.bindBuffer(d,c),m.count===-1&&y.length===0&&n.bufferSubData(d,0,f),y.length!==0){for(let v=0,g=y.length;v<g;v++){let p=y[v];e?n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f,p.start,p.count):n.bufferSubData(d,p.start*f.BYTES_PER_ELEMENT,f.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}m.count!==-1&&(e?n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f,m.offset,m.count):n.bufferSubData(d,m.offset*f.BYTES_PER_ELEMENT,f.subarray(m.offset,m.offset+m.count)),m.count=-1),u.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);u&&(n.deleteBuffer(u.buffer),i.delete(c))}function h(c,u){if(c.isGLBufferAttribute){let f=i.get(c);(!f||f.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let d=i.get(c);if(d===void 0)i.set(c,s(c,u));else if(d.version<c.version){if(d.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(d.buffer,c,u),d.version=c.version}}return{get:a,remove:o,update:h}}var ar=class n extends oi{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),h=Math.floor(s),c=o+1,u=h+1,d=t/o,f=e/h,m=[],y=[],v=[],g=[];for(let p=0;p<u;p++){let C=p*f-a;for(let b=0;b<c;b++){let P=b*d-r;y.push(P,-C,0),v.push(0,0,1),g.push(b/o),g.push(1-p/h)}}for(let p=0;p<h;p++)for(let C=0;C<o;C++){let b=C+c*p,P=C+c*(p+1),R=C+1+c*(p+1),F=C+1+c*p;m.push(b,P,F),m.push(P,R,F)}this.setIndex(m),this.setAttribute("position",new On(y,3)),this.setAttribute("normal",new On(v,3)),this.setAttribute("uv",new On(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},op=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ap=`#ifdef USE_ALPHAHASH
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
#endif`,lp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,cp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,hp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,up=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dp=`#ifdef USE_AOMAP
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
#endif`,fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,pp=`#ifdef USE_BATCHING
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
#endif`,mp=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,gp=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_p=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,yp=`#ifdef USE_IRIDESCENCE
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
#endif`,vp=`#ifdef USE_BUMPMAP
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
#endif`,Mp=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ep=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,bp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Sp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wp=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Ap=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Tp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Cp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fp=`#define PI 3.141592653589793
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
} // validated`,Rp=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Pp=`vec3 transformedNormal = objectNormal;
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
#endif`,Dp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ip=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Lp=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,zp=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Np="gl_FragColor = linearToOutputTexel( gl_FragColor );",Up=`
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
}`,Bp=`#ifdef USE_ENVMAP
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
#endif`,Op=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,kp=`#ifdef USE_ENVMAP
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
#endif`,Hp=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gp=`#ifdef USE_ENVMAP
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
#endif`,Vp=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Wp=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Xp=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Yp=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,qp=`#ifdef USE_GRADIENTMAP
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
}`,Zp=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$p=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jp=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Kp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,jp=`uniform bool receiveShadow;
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
#endif`,Qp=`#ifdef USE_ENVMAP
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
#endif`,tm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,em=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,nm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,im=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sm=`PhysicalMaterial material;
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
#endif`,rm=`struct PhysicalMaterial {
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
}`,om=`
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
#endif`,am=`#if defined( RE_IndirectDiffuse )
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
#endif`,lm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,cm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hm=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,um=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dm=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,fm=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,pm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,mm=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,gm=`#if defined( USE_POINTS_UV )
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
#endif`,xm=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_m=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,ym=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,vm=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Mm=`#ifdef USE_MORPHNORMALS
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
#endif`,Em=`#ifdef USE_MORPHTARGETS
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
#endif`,bm=`#ifdef USE_MORPHTARGETS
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
#endif`,Sm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,wm=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Am=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Tm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cm=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fm=`#ifdef USE_NORMALMAP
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
#endif`,Rm=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Pm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Dm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Im=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Lm=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,zm=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Nm=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Um=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bm=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Om=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,km=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hm=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Vm=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wm=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Xm=`float getShadowMask() {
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
}`,Ym=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,qm=`#ifdef USE_SKINNING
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
#endif`,Zm=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$m=`#ifdef USE_SKINNING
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
#endif`,Jm=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Km=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,jm=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Qm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,t0=`#ifdef USE_TRANSMISSION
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
#endif`,e0=`#ifdef USE_TRANSMISSION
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
#endif`,n0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,i0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,s0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,r0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,o0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,a0=`uniform sampler2D t2D;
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
}`,l0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,c0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,h0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,u0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,d0=`#include <common>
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
}`,f0=`#if DEPTH_PACKING == 3200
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
}`,p0=`#define DISTANCE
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
}`,m0=`#define DISTANCE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,x0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,_0=`uniform float scale;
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
}`,y0=`uniform vec3 diffuse;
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
}`,v0=`#include <common>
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
}`,M0=`uniform vec3 diffuse;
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
}`,E0=`#define LAMBERT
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
}`,b0=`#define LAMBERT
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
}`,S0=`#define MATCAP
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
}`,w0=`#define MATCAP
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
}`,A0=`#define NORMAL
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
}`,T0=`#define NORMAL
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
}`,C0=`#define PHONG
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
}`,F0=`#define PHONG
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
}`,R0=`#define STANDARD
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
}`,P0=`#define STANDARD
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
}`,D0=`#define TOON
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
}`,I0=`#define TOON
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
}`,L0=`uniform float size;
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
}`,z0=`uniform vec3 diffuse;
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
}`,N0=`#include <common>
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
}`,U0=`uniform vec3 color;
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
}`,B0=`uniform float rotation;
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
}`,O0=`uniform vec3 diffuse;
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
}`,le={alphahash_fragment:op,alphahash_pars_fragment:ap,alphamap_fragment:lp,alphamap_pars_fragment:cp,alphatest_fragment:hp,alphatest_pars_fragment:up,aomap_fragment:dp,aomap_pars_fragment:fp,batching_pars_vertex:pp,batching_vertex:mp,begin_vertex:gp,beginnormal_vertex:xp,bsdfs:_p,iridescence_fragment:yp,bumpmap_pars_fragment:vp,clipping_planes_fragment:Mp,clipping_planes_pars_fragment:Ep,clipping_planes_pars_vertex:bp,clipping_planes_vertex:Sp,color_fragment:wp,color_pars_fragment:Ap,color_pars_vertex:Tp,color_vertex:Cp,common:Fp,cube_uv_reflection_fragment:Rp,defaultnormal_vertex:Pp,displacementmap_pars_vertex:Dp,displacementmap_vertex:Ip,emissivemap_fragment:Lp,emissivemap_pars_fragment:zp,colorspace_fragment:Np,colorspace_pars_fragment:Up,envmap_fragment:Bp,envmap_common_pars_fragment:Op,envmap_pars_fragment:kp,envmap_pars_vertex:Hp,envmap_physical_pars_fragment:Qp,envmap_vertex:Gp,fog_vertex:Vp,fog_pars_vertex:Wp,fog_fragment:Xp,fog_pars_fragment:Yp,gradientmap_pars_fragment:qp,lightmap_fragment:Zp,lightmap_pars_fragment:$p,lights_lambert_fragment:Jp,lights_lambert_pars_fragment:Kp,lights_pars_begin:jp,lights_toon_fragment:tm,lights_toon_pars_fragment:em,lights_phong_fragment:nm,lights_phong_pars_fragment:im,lights_physical_fragment:sm,lights_physical_pars_fragment:rm,lights_fragment_begin:om,lights_fragment_maps:am,lights_fragment_end:lm,logdepthbuf_fragment:cm,logdepthbuf_pars_fragment:hm,logdepthbuf_pars_vertex:um,logdepthbuf_vertex:dm,map_fragment:fm,map_pars_fragment:pm,map_particle_fragment:mm,map_particle_pars_fragment:gm,metalnessmap_fragment:xm,metalnessmap_pars_fragment:_m,morphinstance_vertex:ym,morphcolor_vertex:vm,morphnormal_vertex:Mm,morphtarget_pars_vertex:Em,morphtarget_vertex:bm,normal_fragment_begin:Sm,normal_fragment_maps:wm,normal_pars_fragment:Am,normal_pars_vertex:Tm,normal_vertex:Cm,normalmap_pars_fragment:Fm,clearcoat_normal_fragment_begin:Rm,clearcoat_normal_fragment_maps:Pm,clearcoat_pars_fragment:Dm,iridescence_pars_fragment:Im,opaque_fragment:Lm,packing:zm,premultiplied_alpha_fragment:Nm,project_vertex:Um,dithering_fragment:Bm,dithering_pars_fragment:Om,roughnessmap_fragment:km,roughnessmap_pars_fragment:Hm,shadowmap_pars_fragment:Gm,shadowmap_pars_vertex:Vm,shadowmap_vertex:Wm,shadowmask_pars_fragment:Xm,skinbase_vertex:Ym,skinning_pars_vertex:qm,skinning_vertex:Zm,skinnormal_vertex:$m,specularmap_fragment:Jm,specularmap_pars_fragment:Km,tonemapping_fragment:jm,tonemapping_pars_fragment:Qm,transmission_fragment:t0,transmission_pars_fragment:e0,uv_pars_fragment:n0,uv_pars_vertex:i0,uv_vertex:s0,worldpos_vertex:r0,background_vert:o0,background_frag:a0,backgroundCube_vert:l0,backgroundCube_frag:c0,cube_vert:h0,cube_frag:u0,depth_vert:d0,depth_frag:f0,distanceRGBA_vert:p0,distanceRGBA_frag:m0,equirect_vert:g0,equirect_frag:x0,linedashed_vert:_0,linedashed_frag:y0,meshbasic_vert:v0,meshbasic_frag:M0,meshlambert_vert:E0,meshlambert_frag:b0,meshmatcap_vert:S0,meshmatcap_frag:w0,meshnormal_vert:A0,meshnormal_frag:T0,meshphong_vert:C0,meshphong_frag:F0,meshphysical_vert:R0,meshphysical_frag:P0,meshtoon_vert:D0,meshtoon_frag:I0,points_vert:L0,points_frag:z0,shadow_vert:N0,shadow_frag:U0,sprite_vert:B0,sprite_frag:O0},gt={common:{diffuse:{value:new Yt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ce}},envmap:{envMap:{value:null},envMapRotation:{value:new ce},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ce}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ce}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ce},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ce},normalScale:{value:new $t(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ce},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ce}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ce}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ce}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Yt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Yt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0},uvTransform:{value:new ce}},sprite:{diffuse:{value:new Yt(16777215)},opacity:{value:1},center:{value:new $t(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ce},alphaMap:{value:null},alphaMapTransform:{value:new ce},alphaTest:{value:0}}},di={basic:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.fog]),vertexShader:le.meshbasic_vert,fragmentShader:le.meshbasic_frag},lambert:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:le.meshlambert_vert,fragmentShader:le.meshlambert_frag},phong:{uniforms:Sn([gt.common,gt.specularmap,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)},specular:{value:new Yt(1118481)},shininess:{value:30}}]),vertexShader:le.meshphong_vert,fragmentShader:le.meshphong_frag},standard:{uniforms:Sn([gt.common,gt.envmap,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.roughnessmap,gt.metalnessmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag},toon:{uniforms:Sn([gt.common,gt.aomap,gt.lightmap,gt.emissivemap,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.gradientmap,gt.fog,gt.lights,{emissive:{value:new Yt(0)}}]),vertexShader:le.meshtoon_vert,fragmentShader:le.meshtoon_frag},matcap:{uniforms:Sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,gt.fog,{matcap:{value:null}}]),vertexShader:le.meshmatcap_vert,fragmentShader:le.meshmatcap_frag},points:{uniforms:Sn([gt.points,gt.fog]),vertexShader:le.points_vert,fragmentShader:le.points_frag},dashed:{uniforms:Sn([gt.common,gt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:le.linedashed_vert,fragmentShader:le.linedashed_frag},depth:{uniforms:Sn([gt.common,gt.displacementmap]),vertexShader:le.depth_vert,fragmentShader:le.depth_frag},normal:{uniforms:Sn([gt.common,gt.bumpmap,gt.normalmap,gt.displacementmap,{opacity:{value:1}}]),vertexShader:le.meshnormal_vert,fragmentShader:le.meshnormal_frag},sprite:{uniforms:Sn([gt.sprite,gt.fog]),vertexShader:le.sprite_vert,fragmentShader:le.sprite_frag},background:{uniforms:{uvTransform:{value:new ce},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:le.background_vert,fragmentShader:le.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new ce}},vertexShader:le.backgroundCube_vert,fragmentShader:le.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:le.cube_vert,fragmentShader:le.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:le.equirect_vert,fragmentShader:le.equirect_frag},distanceRGBA:{uniforms:Sn([gt.common,gt.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:le.distanceRGBA_vert,fragmentShader:le.distanceRGBA_frag},shadow:{uniforms:Sn([gt.lights,gt.fog,{color:{value:new Yt(0)},opacity:{value:1}}]),vertexShader:le.shadow_vert,fragmentShader:le.shadow_frag}};di.physical={uniforms:Sn([di.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ce},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ce},clearcoatNormalScale:{value:new $t(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ce},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ce},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ce},sheen:{value:0},sheenColor:{value:new Yt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ce},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ce},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ce},transmissionSamplerSize:{value:new $t},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ce},attenuationDistance:{value:0},attenuationColor:{value:new Yt(0)},specularColor:{value:new Yt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ce},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ce},anisotropyVector:{value:new $t},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ce}}]),vertexShader:le.meshphysical_vert,fragmentShader:le.meshphysical_frag};var Ao={r:0,b:0,g:0},cs=new mi,k0=new We;function H0(n,t,e,i,s,r,a){let o=new Yt(0),h=r===!0?0:1,c,u,d=null,f=0,m=null;function y(g,p){let C=!1,b=p.isScene===!0?p.background:null;b&&b.isTexture&&(b=(p.backgroundBlurriness>0?e:t).get(b)),b===null?v(o,h):b&&b.isColor&&(v(b,1),C=!0);let P=n.xr.getEnvironmentBlendMode();P==="additive"?i.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||C)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),b&&(b.isCubeTexture||b.mapping===ra)?(u===void 0&&(u=new Ne(new An(1,1,1),new gi({name:"BackgroundCubeMaterial",uniforms:or(di.backgroundCube.uniforms),vertexShader:di.backgroundCube.vertexShader,fragmentShader:di.backgroundCube.fragmentShader,side:Rn,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(R,F,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(u)),cs.copy(p.backgroundRotation),cs.x*=-1,cs.y*=-1,cs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(cs.y*=-1,cs.z*=-1),u.material.uniforms.envMap.value=b,u.material.uniforms.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(k0.makeRotationFromEuler(cs)),u.material.toneMapped=Se.getTransfer(b.colorSpace)!==ze,(d!==b||f!==b.version||m!==n.toneMapping)&&(u.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),u.layers.enableAll(),g.unshift(u,u.geometry,u.material,0,0,null)):b&&b.isTexture&&(c===void 0&&(c=new Ne(new ar(2,2),new gi({name:"BackgroundMaterial",uniforms:or(di.background.uniforms),vertexShader:di.background.vertexShader,fragmentShader:di.background.fragmentShader,side:qi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=b,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=Se.getTransfer(b.colorSpace)!==ze,b.matrixAutoUpdate===!0&&b.updateMatrix(),c.material.uniforms.uvTransform.value.copy(b.matrix),(d!==b||f!==b.version||m!==n.toneMapping)&&(c.material.needsUpdate=!0,d=b,f=b.version,m=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function v(g,p){g.getRGB(Ao,pu(n)),i.buffers.color.setClear(Ao.r,Ao.g,Ao.b,p,a)}return{getClearColor:function(){return o},setClearColor:function(g,p=1){o.set(g),h=p,v(o,h)},getClearAlpha:function(){return h},setClearAlpha:function(g){h=g,v(o,h)},render:y}}function G0(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},h=g(null),c=h,u=!1;function d(B,q,j,U,W){let Z=!1;if(a){let st=v(U,j,q);c!==st&&(c=st,m(c.object)),Z=p(B,U,j,W),Z&&C(B,U,j,W)}else{let st=q.wireframe===!0;(c.geometry!==U.id||c.program!==j.id||c.wireframe!==st)&&(c.geometry=U.id,c.program=j.id,c.wireframe=st,Z=!0)}W!==null&&e.update(W,n.ELEMENT_ARRAY_BUFFER),(Z||u)&&(u=!1,k(B,q,j,U),W!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(W).buffer))}function f(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function m(B){return i.isWebGL2?n.bindVertexArray(B):r.bindVertexArrayOES(B)}function y(B){return i.isWebGL2?n.deleteVertexArray(B):r.deleteVertexArrayOES(B)}function v(B,q,j){let U=j.wireframe===!0,W=o[B.id];W===void 0&&(W={},o[B.id]=W);let Z=W[q.id];Z===void 0&&(Z={},W[q.id]=Z);let st=Z[U];return st===void 0&&(st=g(f()),Z[U]=st),st}function g(B){let q=[],j=[],U=[];for(let W=0;W<s;W++)q[W]=0,j[W]=0,U[W]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:q,enabledAttributes:j,attributeDivisors:U,object:B,attributes:{},index:null}}function p(B,q,j,U){let W=c.attributes,Z=q.attributes,st=0,ct=j.getAttributes();for(let _t in ct)if(ct[_t].location>=0){let K=W[_t],rt=Z[_t];if(rt===void 0&&(_t==="instanceMatrix"&&B.instanceMatrix&&(rt=B.instanceMatrix),_t==="instanceColor"&&B.instanceColor&&(rt=B.instanceColor)),K===void 0||K.attribute!==rt||rt&&K.data!==rt.data)return!0;st++}return c.attributesNum!==st||c.index!==U}function C(B,q,j,U){let W={},Z=q.attributes,st=0,ct=j.getAttributes();for(let _t in ct)if(ct[_t].location>=0){let K=Z[_t];K===void 0&&(_t==="instanceMatrix"&&B.instanceMatrix&&(K=B.instanceMatrix),_t==="instanceColor"&&B.instanceColor&&(K=B.instanceColor));let rt={};rt.attribute=K,K&&K.data&&(rt.data=K.data),W[_t]=rt,st++}c.attributes=W,c.attributesNum=st,c.index=U}function b(){let B=c.newAttributes;for(let q=0,j=B.length;q<j;q++)B[q]=0}function P(B){R(B,0)}function R(B,q){let j=c.newAttributes,U=c.enabledAttributes,W=c.attributeDivisors;j[B]=1,U[B]===0&&(n.enableVertexAttribArray(B),U[B]=1),W[B]!==q&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](B,q),W[B]=q)}function F(){let B=c.newAttributes,q=c.enabledAttributes;for(let j=0,U=q.length;j<U;j++)q[j]!==B[j]&&(n.disableVertexAttribArray(j),q[j]=0)}function L(B,q,j,U,W,Z,st){st===!0?n.vertexAttribIPointer(B,q,j,W,Z):n.vertexAttribPointer(B,q,j,U,W,Z)}function k(B,q,j,U){if(i.isWebGL2===!1&&(B.isInstancedMesh||U.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;b();let W=U.attributes,Z=j.getAttributes(),st=q.defaultAttributeValues;for(let ct in Z){let _t=Z[ct];if(_t.location>=0){let Ht=W[ct];if(Ht===void 0&&(ct==="instanceMatrix"&&B.instanceMatrix&&(Ht=B.instanceMatrix),ct==="instanceColor"&&B.instanceColor&&(Ht=B.instanceColor)),Ht!==void 0){let K=Ht.normalized,rt=Ht.itemSize,Et=e.get(Ht);if(Et===void 0)continue;let Lt=Et.buffer,Dt=Et.type,Mt=Et.bytesPerElement,pe=i.isWebGL2===!0&&(Dt===n.INT||Dt===n.UNSIGNED_INT||Ht.gpuType===nu);if(Ht.isInterleavedBufferAttribute){let Wt=Ht.data,G=Wt.stride,Ve=Ht.offset;if(Wt.isInstancedInterleavedBuffer){for(let Bt=0;Bt<_t.locationSize;Bt++)R(_t.location+Bt,Wt.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Wt.meshPerAttribute*Wt.count)}else for(let Bt=0;Bt<_t.locationSize;Bt++)P(_t.location+Bt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Bt=0;Bt<_t.locationSize;Bt++)L(_t.location+Bt,rt/_t.locationSize,Dt,K,G*Mt,(Ve+rt/_t.locationSize*Bt)*Mt,pe)}else{if(Ht.isInstancedBufferAttribute){for(let Wt=0;Wt<_t.locationSize;Wt++)R(_t.location+Wt,Ht.meshPerAttribute);B.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Wt=0;Wt<_t.locationSize;Wt++)P(_t.location+Wt);n.bindBuffer(n.ARRAY_BUFFER,Lt);for(let Wt=0;Wt<_t.locationSize;Wt++)L(_t.location+Wt,rt/_t.locationSize,Dt,K,rt*Mt,rt/_t.locationSize*Wt*Mt,pe)}}else if(st!==void 0){let K=st[ct];if(K!==void 0)switch(K.length){case 2:n.vertexAttrib2fv(_t.location,K);break;case 3:n.vertexAttrib3fv(_t.location,K);break;case 4:n.vertexAttrib4fv(_t.location,K);break;default:n.vertexAttrib1fv(_t.location,K)}}}}F()}function tt(){et();for(let B in o){let q=o[B];for(let j in q){let U=q[j];for(let W in U)y(U[W].object),delete U[W];delete q[j]}delete o[B]}}function w(B){if(o[B.id]===void 0)return;let q=o[B.id];for(let j in q){let U=q[j];for(let W in U)y(U[W].object),delete U[W];delete q[j]}delete o[B.id]}function I(B){for(let q in o){let j=o[q];if(j[B.id]===void 0)continue;let U=j[B.id];for(let W in U)y(U[W].object),delete U[W];delete j[B.id]}}function et(){it(),u=!0,c!==h&&(c=h,m(c.object))}function it(){h.geometry=null,h.program=null,h.wireframe=!1}return{setup:d,reset:et,resetDefaultState:it,dispose:tt,releaseStatesOfGeometry:w,releaseStatesOfProgram:I,initAttributes:b,enableAttribute:P,disableUnusedAttributes:F}}function V0(n,t,e,i){let s=i.isWebGL2,r;function a(u){r=u}function o(u,d){n.drawArrays(r,u,d),e.update(d,r,1)}function h(u,d,f){if(f===0)return;let m,y;if(s)m=n,y="drawArraysInstanced";else if(m=t.get("ANGLE_instanced_arrays"),y="drawArraysInstancedANGLE",m===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[y](r,u,d,f),e.update(d,r,f)}function c(u,d,f){if(f===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let y=0;y<f;y++)this.render(u[y],d[y]);else{m.multiDrawArraysWEBGL(r,u,0,d,0,f);let y=0;for(let v=0;v<f;v++)y+=d[v];e.update(y,r,1)}}this.setMode=a,this.render=o,this.renderInstances=h,this.renderMultiDraw=c}function W0(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",h=r(o);h!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",h,"instead."),o=h);let c=a||t.has("WEBGL_draw_buffers"),u=e.logarithmicDepthBuffer===!0,d=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),f=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_TEXTURE_SIZE),y=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),v=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),p=n.getParameter(n.MAX_VARYING_VECTORS),C=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),b=f>0,P=a||t.has("OES_texture_float"),R=b&&P,F=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:u,maxTextures:d,maxVertexTextures:f,maxTextureSize:m,maxCubemapSize:y,maxAttributes:v,maxVertexUniforms:g,maxVaryings:p,maxFragmentUniforms:C,vertexTextures:b,floatFragmentTextures:P,floatVertexTextures:R,maxSamples:F}}function X0(n){let t=this,e=null,i=0,s=!1,r=!1,a=new ii,o=new ce,h={value:null,needsUpdate:!1};this.uniform=h,this.numPlanes=0,this.numIntersection=0,this.init=function(d,f){let m=d.length!==0||f||i!==0||s;return s=f,i=d.length,m},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(d,f){e=u(d,f,0)},this.setState=function(d,f,m){let y=d.clippingPlanes,v=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!s||y===null||y.length===0||r&&!g)r?u(null):c();else{let C=r?0:i,b=C*4,P=p.clippingState||null;h.value=P,P=u(y,f,b,m);for(let R=0;R!==b;++R)P[R]=e[R];p.clippingState=P,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=C}};function c(){h.value!==e&&(h.value=e,h.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function u(d,f,m,y){let v=d!==null?d.length:0,g=null;if(v!==0){if(g=h.value,y!==!0||g===null){let p=m+v*4,C=f.matrixWorldInverse;o.getNormalMatrix(C),(g===null||g.length<p)&&(g=new Float32Array(p));for(let b=0,P=m;b!==v;++b,P+=4)a.copy(d[b]).applyMatrix4(C,o),a.normal.toArray(g,P),g[P+3]=a.constant}h.value=g,h.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,g}}function Y0(n){let t=new WeakMap;function e(a,o){return o===il?a.mapping=ir:o===sl&&(a.mapping=sr),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===il||o===sl)if(t.has(a)){let h=t.get(a).texture;return e(h,a.mapping)}else{let h=a.image;if(h&&h.height>0){let c=new pl(h.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let h=t.get(o);h!==void 0&&(t.delete(o),h.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Zo=class extends Yo{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,h=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=u*this.view.offsetY,h=o-u*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,h,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},js=4,Ah=[.125,.215,.35,.446,.526,.582],fs=20,Za=new Zo,Th=new Yt,$a=null,Ja=0,Ka=0,us=(1+Math.sqrt(5))/2,qs=1/us,Ch=[new H(1,1,1),new H(-1,1,1),new H(1,1,-1),new H(-1,1,-1),new H(0,us,qs),new H(0,us,-qs),new H(qs,0,us),new H(-qs,0,us),new H(us,qs,0),new H(-us,qs,0)],$o=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){$a=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Ph(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Rh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget($a,Ja,Ka),t.scissorTest=!1,To(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ir||t.mapping===sr?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),$a=this._renderer.getRenderTarget(),Ja=this._renderer.getActiveCubeFace(),Ka=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Cn,minFilter:Cn,generateMipmaps:!1,type:Lr,format:ri,colorSpace:Ji,depthBuffer:!1},s=Fh(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Fh(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=q0(r)),this._blurMaterial=Z0(r,t,e)}return s}_compileMaterial(t){let e=new Ne(this._lodPlanes[0],t);this._renderer.compile(e,Za)}_sceneToCubeUV(t,e,i,s){let o=new wn(90,1,e,i),h=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Th),u.toneMapping=Wi,u.autoClear=!1;let m=new Yn({name:"PMREM.Background",side:Rn,depthWrite:!1,depthTest:!1}),y=new Ne(new An,m),v=!1,g=t.background;g?g.isColor&&(m.color.copy(g),t.background=null,v=!0):(m.color.copy(Th),v=!0);for(let p=0;p<6;p++){let C=p%3;C===0?(o.up.set(0,h[p],0),o.lookAt(c[p],0,0)):C===1?(o.up.set(0,0,h[p]),o.lookAt(0,c[p],0)):(o.up.set(0,h[p],0),o.lookAt(0,0,c[p]));let b=this._cubeSize;To(s,C*b,p>2?b:0,b,b),u.setRenderTarget(s),v&&u.render(y,o),u.render(t,o)}y.geometry.dispose(),y.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===ir||t.mapping===sr;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Ph()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Rh());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ne(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let h=this._cubeSize;To(e,0,0,3*h,2*h),i.setRenderTarget(e),i.render(a,Za)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Ch[(s-1)%Ch.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let h=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,d=new Ne(this._lodPlanes[s],c),f=c.uniforms,m=this._sizeLods[i]-1,y=isFinite(r)?Math.PI/(2*m):2*Math.PI/(2*fs-1),v=r/y,g=isFinite(r)?1+Math.floor(u*v):fs;g>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${fs}`);let p=[],C=0;for(let L=0;L<fs;++L){let k=L/v,tt=Math.exp(-k*k/2);p.push(tt),L===0?C+=tt:L<g&&(C+=2*tt)}for(let L=0;L<p.length;L++)p[L]=p[L]/C;f.envMap.value=t.texture,f.samples.value=g,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:b}=this;f.dTheta.value=y,f.mipInt.value=b-i;let P=this._sizeLods[s],R=3*P*(s>b-js?s-b+js:0),F=4*(this._cubeSize-P);To(e,R,F,3*P,2*P),h.setRenderTarget(e),h.render(d,Za)}};function q0(n){let t=[],e=[],i=[],s=n,r=n-js+1+Ah.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let h=1/o;a>n-js?h=Ah[a-n+js-1]:a===0&&(h=0),i.push(h);let c=1/(o-2),u=-c,d=1+c,f=[u,u,d,u,d,d,u,u,d,d,u,d],m=6,y=6,v=3,g=2,p=1,C=new Float32Array(v*y*m),b=new Float32Array(g*y*m),P=new Float32Array(p*y*m);for(let F=0;F<m;F++){let L=F%3*2/3-1,k=F>2?0:-1,tt=[L,k,0,L+2/3,k,0,L+2/3,k+1,0,L,k,0,L+2/3,k+1,0,L,k+1,0];C.set(tt,v*y*F),b.set(f,g*y*F);let w=[F,F,F,F,F,F];P.set(w,p*y*F)}let R=new oi;R.setAttribute("position",new un(C,v)),R.setAttribute("uv",new un(b,g)),R.setAttribute("faceIndex",new un(P,p)),t.push(R),s>js&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Fh(n,t,e){let i=new Ri(n,t,e);return i.texture.mapping=ra,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function To(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Z0(n,t,e){let i=new Float32Array(fs),s=new H(0,1,0);return new gi({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Rh(){return new gi({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Xl(),fragmentShader:`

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
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Ph(){return new gi({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Xl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Vi,depthTest:!1,depthWrite:!1})}function Xl(){return`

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
	`}function $0(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let h=o.mapping,c=h===il||h===sl,u=h===ir||h===sr;if(c||u)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let d=t.get(o);return e===null&&(e=new $o(n)),d=c?e.fromEquirectangular(o,d):e.fromCubemap(o,d),t.set(o,d),d.texture}else{if(t.has(o))return t.get(o).texture;{let d=o.image;if(c&&d&&d.height>0||u&&d&&s(d)){e===null&&(e=new $o(n));let f=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,f),o.addEventListener("dispose",r),f.texture}else return null}}}return o}function s(o){let h=0,c=6;for(let u=0;u<c;u++)o[u]!==void 0&&h++;return h===c}function r(o){let h=o.target;h.removeEventListener("dispose",r);let c=t.get(h);c!==void 0&&(t.delete(h),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function J0(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function K0(n,t,e,i){let s={},r=new WeakMap;function a(d){let f=d.target;f.index!==null&&t.remove(f.index);for(let y in f.attributes)t.remove(f.attributes[y]);for(let y in f.morphAttributes){let v=f.morphAttributes[y];for(let g=0,p=v.length;g<p;g++)t.remove(v[g])}f.removeEventListener("dispose",a),delete s[f.id];let m=r.get(f);m&&(t.remove(m),r.delete(f)),i.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(d,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function h(d){let f=d.attributes;for(let y in f)t.update(f[y],n.ARRAY_BUFFER);let m=d.morphAttributes;for(let y in m){let v=m[y];for(let g=0,p=v.length;g<p;g++)t.update(v[g],n.ARRAY_BUFFER)}}function c(d){let f=[],m=d.index,y=d.attributes.position,v=0;if(m!==null){let C=m.array;v=m.version;for(let b=0,P=C.length;b<P;b+=3){let R=C[b+0],F=C[b+1],L=C[b+2];f.push(R,F,F,L,L,R)}}else if(y!==void 0){let C=y.array;v=y.version;for(let b=0,P=C.length/3-1;b<P;b+=3){let R=b+0,F=b+1,L=b+2;f.push(R,F,F,L,L,R)}}else return;let g=new(uu(f)?Xo:Wo)(f,1);g.version=v;let p=r.get(d);p&&t.remove(p),r.set(d,g)}function u(d){let f=r.get(d);if(f){let m=d.index;m!==null&&f.version<m.version&&c(d)}else c(d);return r.get(d)}return{get:o,update:h,getWireframeAttribute:u}}function j0(n,t,e,i){let s=i.isWebGL2,r;function a(m){r=m}let o,h;function c(m){o=m.type,h=m.bytesPerElement}function u(m,y){n.drawElements(r,y,o,m*h),e.update(y,r,1)}function d(m,y,v){if(v===0)return;let g,p;if(s)g=n,p="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[p](r,y,o,m*h,v),e.update(y,r,v)}function f(m,y,v){if(v===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<v;p++)this.render(m[p]/h,y[p]);else{g.multiDrawElementsWEBGL(r,y,0,o,m,0,v);let p=0;for(let C=0;C<v;C++)p+=y[C];e.update(p,r,1)}}this.setMode=a,this.setIndex=c,this.render=u,this.renderInstances=d,this.renderMultiDraw=f}function Q0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function tg(n,t){return n[0]-t[0]}function eg(n,t){return Math.abs(t[1])-Math.abs(n[1])}function ng(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new an,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function h(c,u,d){let f=c.morphTargetInfluences;if(t.isWebGL2===!0){let m=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,y=m!==void 0?m.length:0,v=r.get(u);if(v===void 0||v.count!==y){let et=function(){w.dispose(),r.delete(u),u.removeEventListener("dispose",et)};v!==void 0&&v.texture.dispose();let g=u.morphAttributes.position!==void 0,p=u.morphAttributes.normal!==void 0,C=u.morphAttributes.color!==void 0,b=u.morphAttributes.position||[],P=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],F=0;g===!0&&(F=1),p===!0&&(F=2),C===!0&&(F=3);let L=u.attributes.position.count*F,k=1;L>t.maxTextureSize&&(k=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let tt=new Float32Array(L*k*4*y),w=new Go(tt,L,k,y);w.type=Ci,w.needsUpdate=!0;let I=F*4;for(let it=0;it<y;it++){let B=b[it],q=P[it],j=R[it],U=L*k*4*it;for(let W=0;W<B.count;W++){let Z=W*I;g===!0&&(a.fromBufferAttribute(B,W),tt[U+Z+0]=a.x,tt[U+Z+1]=a.y,tt[U+Z+2]=a.z,tt[U+Z+3]=0),p===!0&&(a.fromBufferAttribute(q,W),tt[U+Z+4]=a.x,tt[U+Z+5]=a.y,tt[U+Z+6]=a.z,tt[U+Z+7]=0),C===!0&&(a.fromBufferAttribute(j,W),tt[U+Z+8]=a.x,tt[U+Z+9]=a.y,tt[U+Z+10]=a.z,tt[U+Z+11]=j.itemSize===4?a.w:1)}}v={count:y,texture:w,size:new $t(L,k)},r.set(u,v),u.addEventListener("dispose",et)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)d.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let C=0;C<f.length;C++)g+=f[C];let p=u.morphTargetsRelative?1:1-g;d.getUniforms().setValue(n,"morphTargetBaseInfluence",p),d.getUniforms().setValue(n,"morphTargetInfluences",f)}d.getUniforms().setValue(n,"morphTargetsTexture",v.texture,e),d.getUniforms().setValue(n,"morphTargetsTextureSize",v.size)}else{let m=f===void 0?0:f.length,y=i[u.id];if(y===void 0||y.length!==m){y=[];for(let b=0;b<m;b++)y[b]=[b,0];i[u.id]=y}for(let b=0;b<m;b++){let P=y[b];P[0]=b,P[1]=f[b]}y.sort(eg);for(let b=0;b<8;b++)b<m&&y[b][1]?(o[b][0]=y[b][0],o[b][1]=y[b][1]):(o[b][0]=Number.MAX_SAFE_INTEGER,o[b][1]=0);o.sort(tg);let v=u.morphAttributes.position,g=u.morphAttributes.normal,p=0;for(let b=0;b<8;b++){let P=o[b],R=P[0],F=P[1];R!==Number.MAX_SAFE_INTEGER&&F?(v&&u.getAttribute("morphTarget"+b)!==v[R]&&u.setAttribute("morphTarget"+b,v[R]),g&&u.getAttribute("morphNormal"+b)!==g[R]&&u.setAttribute("morphNormal"+b,g[R]),s[b]=F,p+=F):(v&&u.hasAttribute("morphTarget"+b)===!0&&u.deleteAttribute("morphTarget"+b),g&&u.hasAttribute("morphNormal"+b)===!0&&u.deleteAttribute("morphNormal"+b),s[b]=0)}let C=u.morphTargetsRelative?1:1-p;d.getUniforms().setValue(n,"morphTargetBaseInfluence",C),d.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:h}}function ig(n,t,e,i){let s=new WeakMap;function r(h){let c=i.render.frame,u=h.geometry,d=t.get(h,u);if(s.get(d)!==c&&(t.update(d),s.set(d,c)),h.isInstancedMesh&&(h.hasEventListener("dispose",o)===!1&&h.addEventListener("dispose",o),s.get(h)!==c&&(e.update(h.instanceMatrix,n.ARRAY_BUFFER),h.instanceColor!==null&&e.update(h.instanceColor,n.ARRAY_BUFFER),s.set(h,c))),h.isSkinnedMesh){let f=h.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return d}function a(){s=new WeakMap}function o(h){let c=h.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Jo=class extends kn{constructor(t,e,i,s,r,a,o,h,c,u){if(u=u!==void 0?u:xs,u!==xs&&u!==rr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===xs&&(i=Gi),i===void 0&&u===rr&&(i=gs),super(null,s,r,a,o,h,u,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Je,this.minFilter=h!==void 0?h:Je,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gu=new kn,xu=new Jo(1,1);xu.compareFunction=hu;var _u=new Go,yu=new dl,vu=new qo,Dh=[],Ih=[],Lh=new Float32Array(16),zh=new Float32Array(9),Nh=new Float32Array(4);function hr(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=Dh[s];if(r===void 0&&(r=new Float32Array(s),Dh[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function nn(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function sn(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function aa(n,t){let e=Ih[t];e===void 0&&(e=new Int32Array(t),Ih[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function sg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function rg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2fv(this.addr,t),sn(e,t)}}function og(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(nn(e,t))return;n.uniform3fv(this.addr,t),sn(e,t)}}function ag(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4fv(this.addr,t),sn(e,t)}}function lg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Nh.set(i),n.uniformMatrix2fv(this.addr,!1,Nh),sn(e,i)}}function cg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;zh.set(i),n.uniformMatrix3fv(this.addr,!1,zh),sn(e,i)}}function hg(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(nn(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),sn(e,t)}else{if(nn(e,i))return;Lh.set(i),n.uniformMatrix4fv(this.addr,!1,Lh),sn(e,i)}}function ug(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function dg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2iv(this.addr,t),sn(e,t)}}function fg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3iv(this.addr,t),sn(e,t)}}function pg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4iv(this.addr,t),sn(e,t)}}function mg(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function gg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(nn(e,t))return;n.uniform2uiv(this.addr,t),sn(e,t)}}function xg(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(nn(e,t))return;n.uniform3uiv(this.addr,t),sn(e,t)}}function _g(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(nn(e,t))return;n.uniform4uiv(this.addr,t),sn(e,t)}}function yg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?xu:gu;e.setTexture2D(t||r,s)}function vg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||yu,s)}function Mg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||vu,s)}function Eg(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||_u,s)}function bg(n){switch(n){case 5126:return sg;case 35664:return rg;case 35665:return og;case 35666:return ag;case 35674:return lg;case 35675:return cg;case 35676:return hg;case 5124:case 35670:return ug;case 35667:case 35671:return dg;case 35668:case 35672:return fg;case 35669:case 35673:return pg;case 5125:return mg;case 36294:return gg;case 36295:return xg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return yg;case 35679:case 36299:case 36307:return vg;case 35680:case 36300:case 36308:case 36293:return Mg;case 36289:case 36303:case 36311:case 36292:return Eg}}function Sg(n,t){n.uniform1fv(this.addr,t)}function wg(n,t){let e=hr(t,this.size,2);n.uniform2fv(this.addr,e)}function Ag(n,t){let e=hr(t,this.size,3);n.uniform3fv(this.addr,e)}function Tg(n,t){let e=hr(t,this.size,4);n.uniform4fv(this.addr,e)}function Cg(n,t){let e=hr(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function Fg(n,t){let e=hr(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function Rg(n,t){let e=hr(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function Pg(n,t){n.uniform1iv(this.addr,t)}function Dg(n,t){n.uniform2iv(this.addr,t)}function Ig(n,t){n.uniform3iv(this.addr,t)}function Lg(n,t){n.uniform4iv(this.addr,t)}function zg(n,t){n.uniform1uiv(this.addr,t)}function Ng(n,t){n.uniform2uiv(this.addr,t)}function Ug(n,t){n.uniform3uiv(this.addr,t)}function Bg(n,t){n.uniform4uiv(this.addr,t)}function Og(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||gu,r[a])}function kg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||yu,r[a])}function Hg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||vu,r[a])}function Gg(n,t,e){let i=this.cache,s=t.length,r=aa(e,s);nn(i,r)||(n.uniform1iv(this.addr,r),sn(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||_u,r[a])}function Vg(n){switch(n){case 5126:return Sg;case 35664:return wg;case 35665:return Ag;case 35666:return Tg;case 35674:return Cg;case 35675:return Fg;case 35676:return Rg;case 5124:case 35670:return Pg;case 35667:case 35671:return Dg;case 35668:case 35672:return Ig;case 35669:case 35673:return Lg;case 5125:return zg;case 36294:return Ng;case 36295:return Ug;case 36296:return Bg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return kg;case 35680:case 36300:case 36308:case 36293:return Hg;case 36289:case 36303:case 36311:case 36292:return Gg}}var ml=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=bg(e.type)}},gl=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Vg(e.type)}},xl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},ja=/(\w+)(\])?(\[|\.)?/g;function Uh(n,t){n.seq.push(t),n.map[t.id]=t}function Wg(n,t,e){let i=n.name,s=i.length;for(ja.lastIndex=0;;){let r=ja.exec(i),a=ja.lastIndex,o=r[1],h=r[2]==="]",c=r[3];if(h&&(o=o|0),c===void 0||c==="["&&a+2===s){Uh(e,c===void 0?new ml(o,n,t):new gl(o,n,t));break}else{let d=e.map[o];d===void 0&&(d=new xl(o),Uh(e,d)),e=d}}}var nr=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Wg(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],h=i[o.id];h.needsUpdate!==!1&&o.setValue(t,h.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function Bh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Xg=37297,Yg=0;function qg(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function Zg(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===Uo&&e===No?i="LinearDisplayP3ToLinearSRGB":t===No&&e===Uo&&(i="LinearSRGBToLinearDisplayP3"),n){case Ji:case oa:return[i,"LinearTransferOETF"];case Ke:case Wl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function Oh(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+qg(n.getShaderSource(t),a)}else return s}function $g(n,t){let e=Zg(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function Jg(n,t){let e;switch(t){case df:e="Linear";break;case ff:e="Reinhard";break;case pf:e="OptimizedCineon";break;case mf:e="ACESFilmic";break;case xf:e="AgX";break;case _f:e="Neutral";break;case gf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function Kg(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Qs).join(`
`)}function jg(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qs).join(`
`)}function Qg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function tx(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Qs(n){return n!==""}function kh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Hh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ex=/^[ \t]*#include +<([\w\d./]+)>/gm;function _l(n){return n.replace(ex,ix)}var nx=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function ix(n,t){let e=le[t];if(e===void 0){let i=nx.get(t);if(i!==void 0)e=le[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return _l(e)}var sx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Gh(n){return n.replace(sx,rx)}function rx(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Vh(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ox(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===tu?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===Hl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===Ai&&(t="SHADOWMAP_TYPE_VSM"),t}function ax(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case ir:case sr:t="ENVMAP_TYPE_CUBE";break;case ra:t="ENVMAP_TYPE_CUBE_UV";break}return t}function lx(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case sr:t="ENVMAP_MODE_REFRACTION";break}return t}function cx(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case Gl:t="ENVMAP_BLENDING_MULTIPLY";break;case hf:t="ENVMAP_BLENDING_MIX";break;case uf:t="ENVMAP_BLENDING_ADD";break}return t}function hx(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function ux(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,h=ox(e),c=ax(e),u=lx(e),d=cx(e),f=hx(e),m=e.isWebGL2?"":Kg(e),y=jg(e),v=Qg(r),g=s.createProgram(),p,C,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),p.length>0&&(p+=`
`),C=[m,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v].filter(Qs).join(`
`),C.length>0&&(C+=`
`)):(p=[Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qs).join(`
`),C=[m,Vh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,v,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+d:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+h:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Wi?"#define TONE_MAPPING":"",e.toneMapping!==Wi?le.tonemapping_pars_fragment:"",e.toneMapping!==Wi?Jg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",le.colorspace_pars_fragment,$g("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Qs).join(`
`)),a=_l(a),a=kh(a,e),a=Hh(a,e),o=_l(o),o=kh(o,e),o=Hh(o,e),a=Gh(a),o=Gh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,p=[y,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,C=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===oh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===oh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+C);let P=b+p+a,R=b+C+o,F=Bh(s,s.VERTEX_SHADER,P),L=Bh(s,s.FRAGMENT_SHADER,R);s.attachShader(g,F),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function k(et){if(n.debug.checkShaderErrors){let it=s.getProgramInfoLog(g).trim(),B=s.getShaderInfoLog(F).trim(),q=s.getShaderInfoLog(L).trim(),j=!0,U=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if(j=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,F,L);else{let W=Oh(s,F,"vertex"),Z=Oh(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+et.name+`
Material Type: `+et.type+`

Program Info Log: `+it+`
`+W+`
`+Z)}else it!==""?console.warn("THREE.WebGLProgram: Program Info Log:",it):(B===""||q==="")&&(U=!1);U&&(et.diagnostics={runnable:j,programLog:it,vertexShader:{log:B,prefix:p},fragmentShader:{log:q,prefix:C}})}s.deleteShader(F),s.deleteShader(L),tt=new nr(s,g),w=tx(s,g)}let tt;this.getUniforms=function(){return tt===void 0&&k(this),tt};let w;this.getAttributes=function(){return w===void 0&&k(this),w};let I=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return I===!1&&(I=s.getProgramParameter(g,Xg)),I},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Yg++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=F,this.fragmentShader=L,this}var dx=0,yl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new vl(t),e.set(t,i)),i}},vl=class{constructor(t){this.id=dx++,this.code=t,this.usedTimes=0}};function fx(n,t,e,i,s,r,a){let o=new Nr,h=new yl,c=new Set,u=[],d=s.isWebGL2,f=s.logarithmicDepthBuffer,m=s.vertexTextures,y=s.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(w){return c.add(w),w===0?"uv":`uv${w}`}function p(w,I,et,it,B){let q=it.fog,j=B.geometry,U=w.isMeshStandardMaterial?it.environment:null,W=(w.isMeshStandardMaterial?e:t).get(w.envMap||U),Z=W&&W.mapping===ra?W.image.height:null,st=v[w.type];w.precision!==null&&(y=s.getMaxPrecision(w.precision),y!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",y,"instead."));let ct=j.morphAttributes.position||j.morphAttributes.normal||j.morphAttributes.color,_t=ct!==void 0?ct.length:0,Ht=0;j.morphAttributes.position!==void 0&&(Ht=1),j.morphAttributes.normal!==void 0&&(Ht=2),j.morphAttributes.color!==void 0&&(Ht=3);let K,rt,Et,Lt;if(st){let me=di[st];K=me.vertexShader,rt=me.fragmentShader}else K=w.vertexShader,rt=w.fragmentShader,h.update(w),Et=h.getVertexShaderID(w),Lt=h.getFragmentShaderID(w);let Dt=n.getRenderTarget(),Mt=B.isInstancedMesh===!0,pe=B.isBatchedMesh===!0,Wt=!!w.map,G=!!w.matcap,Ve=!!W,Bt=!!w.aoMap,oe=!!w.lightMap,It=!!w.bumpMap,he=!!w.normalMap,qt=!!w.displacementMap,ae=!!w.emissiveMap,Be=!!w.metalnessMap,z=!!w.roughnessMap,S=w.anisotropy>0,Q=w.clearcoat>0,nt=w.iridescence>0,ht=w.sheen>0,lt=w.transmission>0,Jt=S&&!!w.anisotropyMap,kt=Q&&!!w.clearcoatMap,pt=Q&&!!w.clearcoatNormalMap,yt=Q&&!!w.clearcoatRoughnessMap,ee=nt&&!!w.iridescenceMap,ut=nt&&!!w.iridescenceThicknessMap,Oe=ht&&!!w.sheenColorMap,se=ht&&!!w.sheenRoughnessMap,zt=!!w.specularMap,At=!!w.specularColorMap,wt=!!w.specularIntensityMap,Gt=lt&&!!w.transmissionMap,Xt=lt&&!!w.thicknessMap,Ae=!!w.gradientMap,O=!!w.alphaMap,mt=w.alphaTest>0,J=!!w.alphaHash,dt=!!w.extensions,ft=Wi;w.toneMapped&&(Dt===null||Dt.isXRRenderTarget===!0)&&(ft=n.toneMapping);let re={isWebGL2:d,shaderID:st,shaderType:w.type,shaderName:w.name,vertexShader:K,fragmentShader:rt,defines:w.defines,customVertexShaderID:Et,customFragmentShaderID:Lt,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:y,batching:pe,instancing:Mt,instancingColor:Mt&&B.instanceColor!==null,instancingMorph:Mt&&B.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:Dt===null?n.outputColorSpace:Dt.isXRRenderTarget===!0?Dt.texture.colorSpace:Ji,alphaToCoverage:!!w.alphaToCoverage,map:Wt,matcap:G,envMap:Ve,envMapMode:Ve&&W.mapping,envMapCubeUVHeight:Z,aoMap:Bt,lightMap:oe,bumpMap:It,normalMap:he,displacementMap:m&&qt,emissiveMap:ae,normalMapObjectSpace:he&&w.normalMapType===Ff,normalMapTangentSpace:he&&w.normalMapType===cu,metalnessMap:Be,roughnessMap:z,anisotropy:S,anisotropyMap:Jt,clearcoat:Q,clearcoatMap:kt,clearcoatNormalMap:pt,clearcoatRoughnessMap:yt,iridescence:nt,iridescenceMap:ee,iridescenceThicknessMap:ut,sheen:ht,sheenColorMap:Oe,sheenRoughnessMap:se,specularMap:zt,specularColorMap:At,specularIntensityMap:wt,transmission:lt,transmissionMap:Gt,thicknessMap:Xt,gradientMap:Ae,opaque:w.transparent===!1&&w.blending===tr&&w.alphaToCoverage===!1,alphaMap:O,alphaTest:mt,alphaHash:J,combine:w.combine,mapUv:Wt&&g(w.map.channel),aoMapUv:Bt&&g(w.aoMap.channel),lightMapUv:oe&&g(w.lightMap.channel),bumpMapUv:It&&g(w.bumpMap.channel),normalMapUv:he&&g(w.normalMap.channel),displacementMapUv:qt&&g(w.displacementMap.channel),emissiveMapUv:ae&&g(w.emissiveMap.channel),metalnessMapUv:Be&&g(w.metalnessMap.channel),roughnessMapUv:z&&g(w.roughnessMap.channel),anisotropyMapUv:Jt&&g(w.anisotropyMap.channel),clearcoatMapUv:kt&&g(w.clearcoatMap.channel),clearcoatNormalMapUv:pt&&g(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:yt&&g(w.clearcoatRoughnessMap.channel),iridescenceMapUv:ee&&g(w.iridescenceMap.channel),iridescenceThicknessMapUv:ut&&g(w.iridescenceThicknessMap.channel),sheenColorMapUv:Oe&&g(w.sheenColorMap.channel),sheenRoughnessMapUv:se&&g(w.sheenRoughnessMap.channel),specularMapUv:zt&&g(w.specularMap.channel),specularColorMapUv:At&&g(w.specularColorMap.channel),specularIntensityMapUv:wt&&g(w.specularIntensityMap.channel),transmissionMapUv:Gt&&g(w.transmissionMap.channel),thicknessMapUv:Xt&&g(w.thicknessMap.channel),alphaMapUv:O&&g(w.alphaMap.channel),vertexTangents:!!j.attributes.tangent&&(he||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!j.attributes.color&&j.attributes.color.itemSize===4,pointsUvs:B.isPoints===!0&&!!j.attributes.uv&&(Wt||O),fog:!!q,useFog:w.fog===!0,fogExp2:!!q&&q.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,skinning:B.isSkinnedMesh===!0,morphTargets:j.morphAttributes.position!==void 0,morphNormals:j.morphAttributes.normal!==void 0,morphColors:j.morphAttributes.color!==void 0,morphTargetsCount:_t,morphTextureStride:Ht,numDirLights:I.directional.length,numPointLights:I.point.length,numSpotLights:I.spot.length,numSpotLightMaps:I.spotLightMap.length,numRectAreaLights:I.rectArea.length,numHemiLights:I.hemi.length,numDirLightShadows:I.directionalShadowMap.length,numPointLightShadows:I.pointShadowMap.length,numSpotLightShadows:I.spotShadowMap.length,numSpotLightShadowsWithMaps:I.numSpotLightShadowsWithMaps,numLightProbes:I.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:w.dithering,shadowMapEnabled:n.shadowMap.enabled&&et.length>0,shadowMapType:n.shadowMap.type,toneMapping:ft,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Wt&&w.map.isVideoTexture===!0&&Se.getTransfer(w.map.colorSpace)===ze,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ti,flipSided:w.side===Rn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionDerivatives:dt&&w.extensions.derivatives===!0,extensionFragDepth:dt&&w.extensions.fragDepth===!0,extensionDrawBuffers:dt&&w.extensions.drawBuffers===!0,extensionShaderTextureLOD:dt&&w.extensions.shaderTextureLOD===!0,extensionClipCullDistance:dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:dt&&w.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:d||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:d||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:d||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return re.vertexUv1s=c.has(1),re.vertexUv2s=c.has(2),re.vertexUv3s=c.has(3),c.clear(),re}function C(w){let I=[];if(w.shaderID?I.push(w.shaderID):(I.push(w.customVertexShaderID),I.push(w.customFragmentShaderID)),w.defines!==void 0)for(let et in w.defines)I.push(et),I.push(w.defines[et]);return w.isRawShaderMaterial===!1&&(b(I,w),P(I,w),I.push(n.outputColorSpace)),I.push(w.customProgramCacheKey),I.join()}function b(w,I){w.push(I.precision),w.push(I.outputColorSpace),w.push(I.envMapMode),w.push(I.envMapCubeUVHeight),w.push(I.mapUv),w.push(I.alphaMapUv),w.push(I.lightMapUv),w.push(I.aoMapUv),w.push(I.bumpMapUv),w.push(I.normalMapUv),w.push(I.displacementMapUv),w.push(I.emissiveMapUv),w.push(I.metalnessMapUv),w.push(I.roughnessMapUv),w.push(I.anisotropyMapUv),w.push(I.clearcoatMapUv),w.push(I.clearcoatNormalMapUv),w.push(I.clearcoatRoughnessMapUv),w.push(I.iridescenceMapUv),w.push(I.iridescenceThicknessMapUv),w.push(I.sheenColorMapUv),w.push(I.sheenRoughnessMapUv),w.push(I.specularMapUv),w.push(I.specularColorMapUv),w.push(I.specularIntensityMapUv),w.push(I.transmissionMapUv),w.push(I.thicknessMapUv),w.push(I.combine),w.push(I.fogExp2),w.push(I.sizeAttenuation),w.push(I.morphTargetsCount),w.push(I.morphAttributeCount),w.push(I.numDirLights),w.push(I.numPointLights),w.push(I.numSpotLights),w.push(I.numSpotLightMaps),w.push(I.numHemiLights),w.push(I.numRectAreaLights),w.push(I.numDirLightShadows),w.push(I.numPointLightShadows),w.push(I.numSpotLightShadows),w.push(I.numSpotLightShadowsWithMaps),w.push(I.numLightProbes),w.push(I.shadowMapType),w.push(I.toneMapping),w.push(I.numClippingPlanes),w.push(I.numClipIntersection),w.push(I.depthPacking)}function P(w,I){o.disableAll(),I.isWebGL2&&o.enable(0),I.supportsVertexTextures&&o.enable(1),I.instancing&&o.enable(2),I.instancingColor&&o.enable(3),I.instancingMorph&&o.enable(4),I.matcap&&o.enable(5),I.envMap&&o.enable(6),I.normalMapObjectSpace&&o.enable(7),I.normalMapTangentSpace&&o.enable(8),I.clearcoat&&o.enable(9),I.iridescence&&o.enable(10),I.alphaTest&&o.enable(11),I.vertexColors&&o.enable(12),I.vertexAlphas&&o.enable(13),I.vertexUv1s&&o.enable(14),I.vertexUv2s&&o.enable(15),I.vertexUv3s&&o.enable(16),I.vertexTangents&&o.enable(17),I.anisotropy&&o.enable(18),I.alphaHash&&o.enable(19),I.batching&&o.enable(20),w.push(o.mask),o.disableAll(),I.fog&&o.enable(0),I.useFog&&o.enable(1),I.flatShading&&o.enable(2),I.logarithmicDepthBuffer&&o.enable(3),I.skinning&&o.enable(4),I.morphTargets&&o.enable(5),I.morphNormals&&o.enable(6),I.morphColors&&o.enable(7),I.premultipliedAlpha&&o.enable(8),I.shadowMapEnabled&&o.enable(9),I.useLegacyLights&&o.enable(10),I.doubleSided&&o.enable(11),I.flipSided&&o.enable(12),I.useDepthPacking&&o.enable(13),I.dithering&&o.enable(14),I.transmission&&o.enable(15),I.sheen&&o.enable(16),I.opaque&&o.enable(17),I.pointsUvs&&o.enable(18),I.decodeVideoTexture&&o.enable(19),I.alphaToCoverage&&o.enable(20),w.push(o.mask)}function R(w){let I=v[w.type],et;if(I){let it=di[I];et=tp.clone(it.uniforms)}else et=w.uniforms;return et}function F(w,I){let et;for(let it=0,B=u.length;it<B;it++){let q=u[it];if(q.cacheKey===I){et=q,++et.usedTimes;break}}return et===void 0&&(et=new ux(n,I,w,r),u.push(et)),et}function L(w){if(--w.usedTimes===0){let I=u.indexOf(w);u[I]=u[u.length-1],u.pop(),w.destroy()}}function k(w){h.remove(w)}function tt(){h.dispose()}return{getParameters:p,getProgramCacheKey:C,getUniforms:R,acquireProgram:F,releaseProgram:L,releaseShaderCache:k,programs:u,dispose:tt}}function px(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function mx(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function Wh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function Xh(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(d,f,m,y,v,g){let p=n[t];return p===void 0?(p={id:d.id,object:d,geometry:f,material:m,groupOrder:y,renderOrder:d.renderOrder,z:v,group:g},n[t]=p):(p.id=d.id,p.object=d,p.geometry=f,p.material=m,p.groupOrder=y,p.renderOrder=d.renderOrder,p.z=v,p.group=g),t++,p}function o(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.push(p):m.transparent===!0?s.push(p):e.push(p)}function h(d,f,m,y,v,g){let p=a(d,f,m,y,v,g);m.transmission>0?i.unshift(p):m.transparent===!0?s.unshift(p):e.unshift(p)}function c(d,f){e.length>1&&e.sort(d||mx),i.length>1&&i.sort(f||Wh),s.length>1&&s.sort(f||Wh)}function u(){for(let d=t,f=n.length;d<f;d++){let m=n[d];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:h,finish:u,sort:c}}function gx(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new Xh,n.set(i,[a])):s>=r.length?(a=new Xh,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function xx(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new H,color:new Yt};break;case"SpotLight":e={position:new H,direction:new H,color:new Yt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new H,color:new Yt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new H,skyColor:new Yt,groundColor:new Yt};break;case"RectAreaLight":e={color:new Yt,position:new H,halfWidth:new H,halfHeight:new H};break}return n[t.id]=e,e}}}function _x(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new $t,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var yx=0;function vx(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Mx(n,t){let e=new xx,i=_x(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)s.probe.push(new H);let r=new H,a=new We,o=new We;function h(u,d){let f=0,m=0,y=0;for(let et=0;et<9;et++)s.probe[et].set(0,0,0);let v=0,g=0,p=0,C=0,b=0,P=0,R=0,F=0,L=0,k=0,tt=0;u.sort(vx);let w=d===!0?Math.PI:1;for(let et=0,it=u.length;et<it;et++){let B=u[et],q=B.color,j=B.intensity,U=B.distance,W=B.shadow&&B.shadow.map?B.shadow.map.texture:null;if(B.isAmbientLight)f+=q.r*j*w,m+=q.g*j*w,y+=q.b*j*w;else if(B.isLightProbe){for(let Z=0;Z<9;Z++)s.probe[Z].addScaledVector(B.sh.coefficients[Z],j);tt++}else if(B.isDirectionalLight){let Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity*w),B.castShadow){let st=B.shadow,ct=i.get(B);ct.shadowBias=st.bias,ct.shadowNormalBias=st.normalBias,ct.shadowRadius=st.radius,ct.shadowMapSize=st.mapSize,s.directionalShadow[v]=ct,s.directionalShadowMap[v]=W,s.directionalShadowMatrix[v]=B.shadow.matrix,P++}s.directional[v]=Z,v++}else if(B.isSpotLight){let Z=e.get(B);Z.position.setFromMatrixPosition(B.matrixWorld),Z.color.copy(q).multiplyScalar(j*w),Z.distance=U,Z.coneCos=Math.cos(B.angle),Z.penumbraCos=Math.cos(B.angle*(1-B.penumbra)),Z.decay=B.decay,s.spot[p]=Z;let st=B.shadow;if(B.map&&(s.spotLightMap[L]=B.map,L++,st.updateMatrices(B),B.castShadow&&k++),s.spotLightMatrix[p]=st.matrix,B.castShadow){let ct=i.get(B);ct.shadowBias=st.bias,ct.shadowNormalBias=st.normalBias,ct.shadowRadius=st.radius,ct.shadowMapSize=st.mapSize,s.spotShadow[p]=ct,s.spotShadowMap[p]=W,F++}p++}else if(B.isRectAreaLight){let Z=e.get(B);Z.color.copy(q).multiplyScalar(j),Z.halfWidth.set(B.width*.5,0,0),Z.halfHeight.set(0,B.height*.5,0),s.rectArea[C]=Z,C++}else if(B.isPointLight){let Z=e.get(B);if(Z.color.copy(B.color).multiplyScalar(B.intensity*w),Z.distance=B.distance,Z.decay=B.decay,B.castShadow){let st=B.shadow,ct=i.get(B);ct.shadowBias=st.bias,ct.shadowNormalBias=st.normalBias,ct.shadowRadius=st.radius,ct.shadowMapSize=st.mapSize,ct.shadowCameraNear=st.camera.near,ct.shadowCameraFar=st.camera.far,s.pointShadow[g]=ct,s.pointShadowMap[g]=W,s.pointShadowMatrix[g]=B.shadow.matrix,R++}s.point[g]=Z,g++}else if(B.isHemisphereLight){let Z=e.get(B);Z.skyColor.copy(B.color).multiplyScalar(j*w),Z.groundColor.copy(B.groundColor).multiplyScalar(j*w),s.hemi[b]=Z,b++}}C>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_FLOAT_1,s.rectAreaLTC2=gt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=gt.LTC_HALF_1,s.rectAreaLTC2=gt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=f,s.ambient[1]=m,s.ambient[2]=y;let I=s.hash;(I.directionalLength!==v||I.pointLength!==g||I.spotLength!==p||I.rectAreaLength!==C||I.hemiLength!==b||I.numDirectionalShadows!==P||I.numPointShadows!==R||I.numSpotShadows!==F||I.numSpotMaps!==L||I.numLightProbes!==tt)&&(s.directional.length=v,s.spot.length=p,s.rectArea.length=C,s.point.length=g,s.hemi.length=b,s.directionalShadow.length=P,s.directionalShadowMap.length=P,s.pointShadow.length=R,s.pointShadowMap.length=R,s.spotShadow.length=F,s.spotShadowMap.length=F,s.directionalShadowMatrix.length=P,s.pointShadowMatrix.length=R,s.spotLightMatrix.length=F+L-k,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=k,s.numLightProbes=tt,I.directionalLength=v,I.pointLength=g,I.spotLength=p,I.rectAreaLength=C,I.hemiLength=b,I.numDirectionalShadows=P,I.numPointShadows=R,I.numSpotShadows=F,I.numSpotMaps=L,I.numLightProbes=tt,s.version=yx++)}function c(u,d){let f=0,m=0,y=0,v=0,g=0,p=d.matrixWorldInverse;for(let C=0,b=u.length;C<b;C++){let P=u[C];if(P.isDirectionalLight){let R=s.directional[f];R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),f++}else if(P.isSpotLight){let R=s.spot[y];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),R.direction.setFromMatrixPosition(P.matrixWorld),r.setFromMatrixPosition(P.target.matrixWorld),R.direction.sub(r),R.direction.transformDirection(p),y++}else if(P.isRectAreaLight){let R=s.rectArea[v];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),o.identity(),a.copy(P.matrixWorld),a.premultiply(p),o.extractRotation(a),R.halfWidth.set(P.width*.5,0,0),R.halfHeight.set(0,P.height*.5,0),R.halfWidth.applyMatrix4(o),R.halfHeight.applyMatrix4(o),v++}else if(P.isPointLight){let R=s.point[m];R.position.setFromMatrixPosition(P.matrixWorld),R.position.applyMatrix4(p),m++}else if(P.isHemisphereLight){let R=s.hemi[g];R.direction.setFromMatrixPosition(P.matrixWorld),R.direction.transformDirection(p),g++}}}return{setup:h,setupView:c,state:s}}function Yh(n,t){let e=new Mx(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(d){i.push(d)}function o(d){s.push(d)}function h(d){e.setup(i,d)}function c(d){e.setupView(i,d)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:h,setupLightsView:c,pushLight:a,pushShadow:o}}function Ex(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),h;return o===void 0?(h=new Yh(n,t),e.set(r,[h])):a>=o.length?(h=new Yh(n,t),o.push(h)):h=o[a],h}function s(){e=new WeakMap}return{get:i,dispose:s}}var Ml=class extends $i{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Tf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},El=class extends $i{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},bx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Sx=`uniform sampler2D shadow_pass;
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
}`;function wx(n,t,e){let i=new Ur,s=new $t,r=new $t,a=new an,o=new Ml({depthPacking:Cf}),h=new El,c={},u=e.maxTextureSize,d={[qi]:Rn,[Rn]:qi,[Ti]:Ti},f=new gi({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new $t},radius:{value:4}},vertexShader:bx,fragmentShader:Sx}),m=f.clone();m.defines.HORIZONTAL_PASS=1;let y=new oi;y.setAttribute("position",new un(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Ne(y,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=tu;let p=this.type;this.render=function(F,L,k){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||F.length===0)return;let tt=n.getRenderTarget(),w=n.getActiveCubeFace(),I=n.getActiveMipmapLevel(),et=n.state;et.setBlending(Vi),et.buffers.color.setClear(1,1,1,1),et.buffers.depth.setTest(!0),et.setScissorTest(!1);let it=p!==Ai&&this.type===Ai,B=p===Ai&&this.type!==Ai;for(let q=0,j=F.length;q<j;q++){let U=F[q],W=U.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",U,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;s.copy(W.mapSize);let Z=W.getFrameExtents();if(s.multiply(Z),r.copy(W.mapSize),(s.x>u||s.y>u)&&(s.x>u&&(r.x=Math.floor(u/Z.x),s.x=r.x*Z.x,W.mapSize.x=r.x),s.y>u&&(r.y=Math.floor(u/Z.y),s.y=r.y*Z.y,W.mapSize.y=r.y)),W.map===null||it===!0||B===!0){let ct=this.type!==Ai?{minFilter:Je,magFilter:Je}:{};W.map!==null&&W.map.dispose(),W.map=new Ri(s.x,s.y,ct),W.map.texture.name=U.name+".shadowMap",W.camera.updateProjectionMatrix()}n.setRenderTarget(W.map),n.clear();let st=W.getViewportCount();for(let ct=0;ct<st;ct++){let _t=W.getViewport(ct);a.set(r.x*_t.x,r.y*_t.y,r.x*_t.z,r.y*_t.w),et.viewport(a),W.updateMatrices(U,ct),i=W.getFrustum(),P(L,k,W.camera,U,this.type)}W.isPointLightShadow!==!0&&this.type===Ai&&C(W,k),W.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(tt,w,I)};function C(F,L){let k=t.update(v);f.defines.VSM_SAMPLES!==F.blurSamples&&(f.defines.VSM_SAMPLES=F.blurSamples,m.defines.VSM_SAMPLES=F.blurSamples,f.needsUpdate=!0,m.needsUpdate=!0),F.mapPass===null&&(F.mapPass=new Ri(s.x,s.y)),f.uniforms.shadow_pass.value=F.map.texture,f.uniforms.resolution.value=F.mapSize,f.uniforms.radius.value=F.radius,n.setRenderTarget(F.mapPass),n.clear(),n.renderBufferDirect(L,null,k,f,v,null),m.uniforms.shadow_pass.value=F.mapPass.texture,m.uniforms.resolution.value=F.mapSize,m.uniforms.radius.value=F.radius,n.setRenderTarget(F.map),n.clear(),n.renderBufferDirect(L,null,k,m,v,null)}function b(F,L,k,tt){let w=null,I=k.isPointLight===!0?F.customDistanceMaterial:F.customDepthMaterial;if(I!==void 0)w=I;else if(w=k.isPointLight===!0?h:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let et=w.uuid,it=L.uuid,B=c[et];B===void 0&&(B={},c[et]=B);let q=B[it];q===void 0&&(q=w.clone(),B[it]=q,L.addEventListener("dispose",R)),w=q}if(w.visible=L.visible,w.wireframe=L.wireframe,tt===Ai?w.side=L.shadowSide!==null?L.shadowSide:L.side:w.side=L.shadowSide!==null?L.shadowSide:d[L.side],w.alphaMap=L.alphaMap,w.alphaTest=L.alphaTest,w.map=L.map,w.clipShadows=L.clipShadows,w.clippingPlanes=L.clippingPlanes,w.clipIntersection=L.clipIntersection,w.displacementMap=L.displacementMap,w.displacementScale=L.displacementScale,w.displacementBias=L.displacementBias,w.wireframeLinewidth=L.wireframeLinewidth,w.linewidth=L.linewidth,k.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let et=n.properties.get(w);et.light=k}return w}function P(F,L,k,tt,w){if(F.visible===!1)return;if(F.layers.test(L.layers)&&(F.isMesh||F.isLine||F.isPoints)&&(F.castShadow||F.receiveShadow&&w===Ai)&&(!F.frustumCulled||i.intersectsObject(F))){F.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,F.matrixWorld);let it=t.update(F),B=F.material;if(Array.isArray(B)){let q=it.groups;for(let j=0,U=q.length;j<U;j++){let W=q[j],Z=B[W.materialIndex];if(Z&&Z.visible){let st=b(F,Z,tt,w);F.onBeforeShadow(n,F,L,k,it,st,W),n.renderBufferDirect(k,null,it,st,F,W),F.onAfterShadow(n,F,L,k,it,st,W)}}}else if(B.visible){let q=b(F,B,tt,w);F.onBeforeShadow(n,F,L,k,it,q,null),n.renderBufferDirect(k,null,it,q,F,null),F.onAfterShadow(n,F,L,k,it,q,null)}}let et=F.children;for(let it=0,B=et.length;it<B;it++)P(et[it],L,k,tt,w)}function R(F){F.target.removeEventListener("dispose",R);for(let k in c){let tt=c[k],w=F.target.uuid;w in tt&&(tt[w].dispose(),delete tt[w])}}}function Ax(n,t,e){let i=e.isWebGL2;function s(){let O=!1,mt=new an,J=null,dt=new an(0,0,0,0);return{setMask:function(ft){J!==ft&&!O&&(n.colorMask(ft,ft,ft,ft),J=ft)},setLocked:function(ft){O=ft},setClear:function(ft,re,me,Qe,Tn){Tn===!0&&(ft*=Qe,re*=Qe,me*=Qe),mt.set(ft,re,me,Qe),dt.equals(mt)===!1&&(n.clearColor(ft,re,me,Qe),dt.copy(mt))},reset:function(){O=!1,J=null,dt.set(-1,0,0,0)}}}function r(){let O=!1,mt=null,J=null,dt=null;return{setTest:function(ft){ft?Mt(n.DEPTH_TEST):pe(n.DEPTH_TEST)},setMask:function(ft){mt!==ft&&!O&&(n.depthMask(ft),mt=ft)},setFunc:function(ft){if(J!==ft){switch(ft){case nf:n.depthFunc(n.NEVER);break;case sf:n.depthFunc(n.ALWAYS);break;case rf:n.depthFunc(n.LESS);break;case Do:n.depthFunc(n.LEQUAL);break;case of:n.depthFunc(n.EQUAL);break;case af:n.depthFunc(n.GEQUAL);break;case lf:n.depthFunc(n.GREATER);break;case cf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}J=ft}},setLocked:function(ft){O=ft},setClear:function(ft){dt!==ft&&(n.clearDepth(ft),dt=ft)},reset:function(){O=!1,mt=null,J=null,dt=null}}}function a(){let O=!1,mt=null,J=null,dt=null,ft=null,re=null,me=null,Qe=null,Tn=null;return{setTest:function(de){O||(de?Mt(n.STENCIL_TEST):pe(n.STENCIL_TEST))},setMask:function(de){mt!==de&&!O&&(n.stencilMask(de),mt=de)},setFunc:function(de,tn,Ln){(J!==de||dt!==tn||ft!==Ln)&&(n.stencilFunc(de,tn,Ln),J=de,dt=tn,ft=Ln)},setOp:function(de,tn,Ln){(re!==de||me!==tn||Qe!==Ln)&&(n.stencilOp(de,tn,Ln),re=de,me=tn,Qe=Ln)},setLocked:function(de){O=de},setClear:function(de){Tn!==de&&(n.clearStencil(de),Tn=de)},reset:function(){O=!1,mt=null,J=null,dt=null,ft=null,re=null,me=null,Qe=null,Tn=null}}}let o=new s,h=new r,c=new a,u=new WeakMap,d=new WeakMap,f={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,L=null,k=null,tt=new Yt(0,0,0),w=0,I=!1,et=null,it=null,B=null,q=null,j=null,U=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),W=!1,Z=0,st=n.getParameter(n.VERSION);st.indexOf("WebGL")!==-1?(Z=parseFloat(/^WebGL (\d)/.exec(st)[1]),W=Z>=1):st.indexOf("OpenGL ES")!==-1&&(Z=parseFloat(/^OpenGL ES (\d)/.exec(st)[1]),W=Z>=2);let ct=null,_t={},Ht=n.getParameter(n.SCISSOR_BOX),K=n.getParameter(n.VIEWPORT),rt=new an().fromArray(Ht),Et=new an().fromArray(K);function Lt(O,mt,J,dt){let ft=new Uint8Array(4),re=n.createTexture();n.bindTexture(O,re),n.texParameteri(O,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(O,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let me=0;me<J;me++)i&&(O===n.TEXTURE_3D||O===n.TEXTURE_2D_ARRAY)?n.texImage3D(mt,0,n.RGBA,1,1,dt,0,n.RGBA,n.UNSIGNED_BYTE,ft):n.texImage2D(mt+me,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,ft);return re}let Dt={};Dt[n.TEXTURE_2D]=Lt(n.TEXTURE_2D,n.TEXTURE_2D,1),Dt[n.TEXTURE_CUBE_MAP]=Lt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(Dt[n.TEXTURE_2D_ARRAY]=Lt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),Dt[n.TEXTURE_3D]=Lt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),h.setClear(1),c.setClear(0),Mt(n.DEPTH_TEST),h.setFunc(Do),qt(!1),ae(Sc),Mt(n.CULL_FACE),It(Vi);function Mt(O){f[O]!==!0&&(n.enable(O),f[O]=!0)}function pe(O){f[O]!==!1&&(n.disable(O),f[O]=!1)}function Wt(O,mt){return m[O]!==mt?(n.bindFramebuffer(O,mt),m[O]=mt,i&&(O===n.DRAW_FRAMEBUFFER&&(m[n.FRAMEBUFFER]=mt),O===n.FRAMEBUFFER&&(m[n.DRAW_FRAMEBUFFER]=mt)),!0):!1}function G(O,mt){let J=v,dt=!1;if(O){J=y.get(mt),J===void 0&&(J=[],y.set(mt,J));let ft=O.textures;if(J.length!==ft.length||J[0]!==n.COLOR_ATTACHMENT0){for(let re=0,me=ft.length;re<me;re++)J[re]=n.COLOR_ATTACHMENT0+re;J.length=ft.length,dt=!0}}else J[0]!==n.BACK&&(J[0]=n.BACK,dt=!0);if(dt)if(e.isWebGL2)n.drawBuffers(J);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(J);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Ve(O){return g!==O?(n.useProgram(O),g=O,!0):!1}let Bt={[ds]:n.FUNC_ADD,[Hd]:n.FUNC_SUBTRACT,[Gd]:n.FUNC_REVERSE_SUBTRACT};if(i)Bt[Cc]=n.MIN,Bt[Fc]=n.MAX;else{let O=t.get("EXT_blend_minmax");O!==null&&(Bt[Cc]=O.MIN_EXT,Bt[Fc]=O.MAX_EXT)}let oe={[Vd]:n.ZERO,[Wd]:n.ONE,[Xd]:n.SRC_COLOR,[el]:n.SRC_ALPHA,[Kd]:n.SRC_ALPHA_SATURATE,[$d]:n.DST_COLOR,[qd]:n.DST_ALPHA,[Yd]:n.ONE_MINUS_SRC_COLOR,[nl]:n.ONE_MINUS_SRC_ALPHA,[Jd]:n.ONE_MINUS_DST_COLOR,[Zd]:n.ONE_MINUS_DST_ALPHA,[jd]:n.CONSTANT_COLOR,[Qd]:n.ONE_MINUS_CONSTANT_COLOR,[tf]:n.CONSTANT_ALPHA,[ef]:n.ONE_MINUS_CONSTANT_ALPHA};function It(O,mt,J,dt,ft,re,me,Qe,Tn,de){if(O===Vi){p===!0&&(pe(n.BLEND),p=!1);return}if(p===!1&&(Mt(n.BLEND),p=!0),O!==kd){if(O!==C||de!==I){if((b!==ds||F!==ds)&&(n.blendEquation(n.FUNC_ADD),b=ds,F=ds),de)switch(O){case tr:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.ONE,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}else switch(O){case tr:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case wc:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Ac:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Tc:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",O);break}P=null,R=null,L=null,k=null,tt.set(0,0,0),w=0,C=O,I=de}return}ft=ft||mt,re=re||J,me=me||dt,(mt!==b||ft!==F)&&(n.blendEquationSeparate(Bt[mt],Bt[ft]),b=mt,F=ft),(J!==P||dt!==R||re!==L||me!==k)&&(n.blendFuncSeparate(oe[J],oe[dt],oe[re],oe[me]),P=J,R=dt,L=re,k=me),(Qe.equals(tt)===!1||Tn!==w)&&(n.blendColor(Qe.r,Qe.g,Qe.b,Tn),tt.copy(Qe),w=Tn),C=O,I=!1}function he(O,mt){O.side===Ti?pe(n.CULL_FACE):Mt(n.CULL_FACE);let J=O.side===Rn;mt&&(J=!J),qt(J),O.blending===tr&&O.transparent===!1?It(Vi):It(O.blending,O.blendEquation,O.blendSrc,O.blendDst,O.blendEquationAlpha,O.blendSrcAlpha,O.blendDstAlpha,O.blendColor,O.blendAlpha,O.premultipliedAlpha),h.setFunc(O.depthFunc),h.setTest(O.depthTest),h.setMask(O.depthWrite),o.setMask(O.colorWrite);let dt=O.stencilWrite;c.setTest(dt),dt&&(c.setMask(O.stencilWriteMask),c.setFunc(O.stencilFunc,O.stencilRef,O.stencilFuncMask),c.setOp(O.stencilFail,O.stencilZFail,O.stencilZPass)),z(O.polygonOffset,O.polygonOffsetFactor,O.polygonOffsetUnits),O.alphaToCoverage===!0?Mt(n.SAMPLE_ALPHA_TO_COVERAGE):pe(n.SAMPLE_ALPHA_TO_COVERAGE)}function qt(O){et!==O&&(O?n.frontFace(n.CW):n.frontFace(n.CCW),et=O)}function ae(O){O!==Bd?(Mt(n.CULL_FACE),O!==it&&(O===Sc?n.cullFace(n.BACK):O===Od?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):pe(n.CULL_FACE),it=O}function Be(O){O!==B&&(W&&n.lineWidth(O),B=O)}function z(O,mt,J){O?(Mt(n.POLYGON_OFFSET_FILL),(q!==mt||j!==J)&&(n.polygonOffset(mt,J),q=mt,j=J)):pe(n.POLYGON_OFFSET_FILL)}function S(O){O?Mt(n.SCISSOR_TEST):pe(n.SCISSOR_TEST)}function Q(O){O===void 0&&(O=n.TEXTURE0+U-1),ct!==O&&(n.activeTexture(O),ct=O)}function nt(O,mt,J){J===void 0&&(ct===null?J=n.TEXTURE0+U-1:J=ct);let dt=_t[J];dt===void 0&&(dt={type:void 0,texture:void 0},_t[J]=dt),(dt.type!==O||dt.texture!==mt)&&(ct!==J&&(n.activeTexture(J),ct=J),n.bindTexture(O,mt||Dt[O]),dt.type=O,dt.texture=mt)}function ht(){let O=_t[ct];O!==void 0&&O.type!==void 0&&(n.bindTexture(O.type,null),O.type=void 0,O.texture=void 0)}function lt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Jt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function kt(){try{n.texSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function pt(){try{n.texSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function yt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ee(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function ut(){try{n.texStorage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function Oe(){try{n.texStorage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function se(){try{n.texImage2D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function zt(){try{n.texImage3D.apply(n,arguments)}catch(O){console.error("THREE.WebGLState:",O)}}function At(O){rt.equals(O)===!1&&(n.scissor(O.x,O.y,O.z,O.w),rt.copy(O))}function wt(O){Et.equals(O)===!1&&(n.viewport(O.x,O.y,O.z,O.w),Et.copy(O))}function Gt(O,mt){let J=d.get(mt);J===void 0&&(J=new WeakMap,d.set(mt,J));let dt=J.get(O);dt===void 0&&(dt=n.getUniformBlockIndex(mt,O.name),J.set(O,dt))}function Xt(O,mt){let dt=d.get(mt).get(O);u.get(mt)!==dt&&(n.uniformBlockBinding(mt,dt,O.__bindingPointIndex),u.set(mt,dt))}function Ae(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),f={},ct=null,_t={},m={},y=new WeakMap,v=[],g=null,p=!1,C=null,b=null,P=null,R=null,F=null,L=null,k=null,tt=new Yt(0,0,0),w=0,I=!1,et=null,it=null,B=null,q=null,j=null,rt.set(0,0,n.canvas.width,n.canvas.height),Et.set(0,0,n.canvas.width,n.canvas.height),o.reset(),h.reset(),c.reset()}return{buffers:{color:o,depth:h,stencil:c},enable:Mt,disable:pe,bindFramebuffer:Wt,drawBuffers:G,useProgram:Ve,setBlending:It,setMaterial:he,setFlipSided:qt,setCullFace:ae,setLineWidth:Be,setPolygonOffset:z,setScissorTest:S,activeTexture:Q,bindTexture:nt,unbindTexture:ht,compressedTexImage2D:lt,compressedTexImage3D:Jt,texImage2D:se,texImage3D:zt,updateUBOMapping:Gt,uniformBlockBinding:Xt,texStorage2D:ut,texStorage3D:Oe,texSubImage2D:kt,texSubImage3D:pt,compressedTexSubImage2D:yt,compressedTexSubImage3D:ee,scissor:At,viewport:wt,reset:Ae}}function Tx(n,t,e,i,s,r,a){let o=s.isWebGL2,h=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new $t,d=new WeakMap,f,m=new WeakMap,y=!1;try{y=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(z){}function v(z,S){return y?new OffscreenCanvas(z,S):Oo("canvas")}function g(z,S,Q,nt){let ht=1,lt=Be(z);if((lt.width>nt||lt.height>nt)&&(ht=nt/Math.max(lt.width,lt.height)),ht<1||S===!0)if(typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&z instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&z instanceof ImageBitmap||typeof VideoFrame!="undefined"&&z instanceof VideoFrame){let Jt=S?hl:Math.floor,kt=Jt(ht*lt.width),pt=Jt(ht*lt.height);f===void 0&&(f=v(kt,pt));let yt=Q?v(kt,pt):f;return yt.width=kt,yt.height=pt,yt.getContext("2d").drawImage(z,0,0,kt,pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+lt.width+"x"+lt.height+") to ("+kt+"x"+pt+")."),yt}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+lt.width+"x"+lt.height+")."),z;return z}function p(z){let S=Be(z);return ah(S.width)&&ah(S.height)}function C(z){return o?!1:z.wrapS!==si||z.wrapT!==si||z.minFilter!==Je&&z.minFilter!==Cn}function b(z,S){return z.generateMipmaps&&S&&z.minFilter!==Je&&z.minFilter!==Cn}function P(z){n.generateMipmap(z)}function R(z,S,Q,nt,ht=!1){if(o===!1)return S;if(z!==null){if(n[z]!==void 0)return n[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let lt=S;if(S===n.RED&&(Q===n.FLOAT&&(lt=n.R32F),Q===n.HALF_FLOAT&&(lt=n.R16F),Q===n.UNSIGNED_BYTE&&(lt=n.R8)),S===n.RED_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.R8UI),Q===n.UNSIGNED_SHORT&&(lt=n.R16UI),Q===n.UNSIGNED_INT&&(lt=n.R32UI),Q===n.BYTE&&(lt=n.R8I),Q===n.SHORT&&(lt=n.R16I),Q===n.INT&&(lt=n.R32I)),S===n.RG&&(Q===n.FLOAT&&(lt=n.RG32F),Q===n.HALF_FLOAT&&(lt=n.RG16F),Q===n.UNSIGNED_BYTE&&(lt=n.RG8)),S===n.RG_INTEGER&&(Q===n.UNSIGNED_BYTE&&(lt=n.RG8UI),Q===n.UNSIGNED_SHORT&&(lt=n.RG16UI),Q===n.UNSIGNED_INT&&(lt=n.RG32UI),Q===n.BYTE&&(lt=n.RG8I),Q===n.SHORT&&(lt=n.RG16I),Q===n.INT&&(lt=n.RG32I)),S===n.RGBA){let Jt=ht?zo:Se.getTransfer(nt);Q===n.FLOAT&&(lt=n.RGBA32F),Q===n.HALF_FLOAT&&(lt=n.RGBA16F),Q===n.UNSIGNED_BYTE&&(lt=Jt===ze?n.SRGB8_ALPHA8:n.RGBA8),Q===n.UNSIGNED_SHORT_4_4_4_4&&(lt=n.RGBA4),Q===n.UNSIGNED_SHORT_5_5_5_1&&(lt=n.RGB5_A1)}return(lt===n.R16F||lt===n.R32F||lt===n.RG16F||lt===n.RG32F||lt===n.RGBA16F||lt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),lt}function F(z,S,Q){return b(z,Q)===!0||z.isFramebufferTexture&&z.minFilter!==Je&&z.minFilter!==Cn?Math.log2(Math.max(S.width,S.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?S.mipmaps.length:1}function L(z){return z===Je||z===Rc||z===wr?n.NEAREST:n.LINEAR}function k(z){let S=z.target;S.removeEventListener("dispose",k),w(S),S.isVideoTexture&&d.delete(S)}function tt(z){let S=z.target;S.removeEventListener("dispose",tt),et(S)}function w(z){let S=i.get(z);if(S.__webglInit===void 0)return;let Q=z.source,nt=m.get(Q);if(nt){let ht=nt[S.__cacheKey];ht.usedTimes--,ht.usedTimes===0&&I(z),Object.keys(nt).length===0&&m.delete(Q)}i.remove(z)}function I(z){let S=i.get(z);n.deleteTexture(S.__webglTexture);let Q=z.source,nt=m.get(Q);delete nt[S.__cacheKey],a.memory.textures--}function et(z){let S=i.get(z);if(z.depthTexture&&z.depthTexture.dispose(),z.isWebGLCubeRenderTarget)for(let nt=0;nt<6;nt++){if(Array.isArray(S.__webglFramebuffer[nt]))for(let ht=0;ht<S.__webglFramebuffer[nt].length;ht++)n.deleteFramebuffer(S.__webglFramebuffer[nt][ht]);else n.deleteFramebuffer(S.__webglFramebuffer[nt]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[nt])}else{if(Array.isArray(S.__webglFramebuffer))for(let nt=0;nt<S.__webglFramebuffer.length;nt++)n.deleteFramebuffer(S.__webglFramebuffer[nt]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let nt=0;nt<S.__webglColorRenderbuffer.length;nt++)S.__webglColorRenderbuffer[nt]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[nt]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}let Q=z.textures;for(let nt=0,ht=Q.length;nt<ht;nt++){let lt=i.get(Q[nt]);lt.__webglTexture&&(n.deleteTexture(lt.__webglTexture),a.memory.textures--),i.remove(Q[nt])}i.remove(z)}let it=0;function B(){it=0}function q(){let z=it;return z>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+s.maxTextures),it+=1,z}function j(z){let S=[];return S.push(z.wrapS),S.push(z.wrapT),S.push(z.wrapR||0),S.push(z.magFilter),S.push(z.minFilter),S.push(z.anisotropy),S.push(z.internalFormat),S.push(z.format),S.push(z.type),S.push(z.generateMipmaps),S.push(z.premultiplyAlpha),S.push(z.flipY),S.push(z.unpackAlignment),S.push(z.colorSpace),S.join()}function U(z,S){let Q=i.get(z);if(z.isVideoTexture&&qt(z),z.isRenderTargetTexture===!1&&z.version>0&&Q.__version!==z.version){let nt=z.image;if(nt===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(nt.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Et(Q,z,S);return}}e.bindTexture(n.TEXTURE_2D,Q.__webglTexture,n.TEXTURE0+S)}function W(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Et(Q,z,S);return}e.bindTexture(n.TEXTURE_2D_ARRAY,Q.__webglTexture,n.TEXTURE0+S)}function Z(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Et(Q,z,S);return}e.bindTexture(n.TEXTURE_3D,Q.__webglTexture,n.TEXTURE0+S)}function st(z,S){let Q=i.get(z);if(z.version>0&&Q.__version!==z.version){Lt(Q,z,S);return}e.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture,n.TEXTURE0+S)}let ct={[rl]:n.REPEAT,[si]:n.CLAMP_TO_EDGE,[ol]:n.MIRRORED_REPEAT},_t={[Je]:n.NEAREST,[Rc]:n.NEAREST_MIPMAP_NEAREST,[wr]:n.NEAREST_MIPMAP_LINEAR,[Cn]:n.LINEAR,[va]:n.LINEAR_MIPMAP_NEAREST,[ps]:n.LINEAR_MIPMAP_LINEAR},Ht={[Rf]:n.NEVER,[Nf]:n.ALWAYS,[Pf]:n.LESS,[hu]:n.LEQUAL,[Df]:n.EQUAL,[zf]:n.GEQUAL,[If]:n.GREATER,[Lf]:n.NOTEQUAL};function K(z,S,Q){if(S.type===Ci&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===Cn||S.magFilter===va||S.magFilter===wr||S.magFilter===ps||S.minFilter===Cn||S.minFilter===va||S.minFilter===wr||S.minFilter===ps)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),Q?(n.texParameteri(z,n.TEXTURE_WRAP_S,ct[S.wrapS]),n.texParameteri(z,n.TEXTURE_WRAP_T,ct[S.wrapT]),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,ct[S.wrapR]),n.texParameteri(z,n.TEXTURE_MAG_FILTER,_t[S.magFilter]),n.texParameteri(z,n.TEXTURE_MIN_FILTER,_t[S.minFilter])):(n.texParameteri(z,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(z,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(z===n.TEXTURE_3D||z===n.TEXTURE_2D_ARRAY)&&n.texParameteri(z,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(S.wrapS!==si||S.wrapT!==si)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(z,n.TEXTURE_MAG_FILTER,L(S.magFilter)),n.texParameteri(z,n.TEXTURE_MIN_FILTER,L(S.minFilter)),S.minFilter!==Je&&S.minFilter!==Cn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(n.texParameteri(z,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(z,n.TEXTURE_COMPARE_FUNC,Ht[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Je||S.minFilter!==wr&&S.minFilter!==ps||S.type===Ci&&t.has("OES_texture_float_linear")===!1||o===!1&&S.type===Lr&&t.has("OES_texture_half_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");n.texParameterf(z,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,s.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function rt(z,S){let Q=!1;z.__webglInit===void 0&&(z.__webglInit=!0,S.addEventListener("dispose",k));let nt=S.source,ht=m.get(nt);ht===void 0&&(ht={},m.set(nt,ht));let lt=j(S);if(lt!==z.__cacheKey){ht[lt]===void 0&&(ht[lt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,Q=!0),ht[lt].usedTimes++;let Jt=ht[z.__cacheKey];Jt!==void 0&&(ht[z.__cacheKey].usedTimes--,Jt.usedTimes===0&&I(S)),z.__cacheKey=lt,z.__webglTexture=ht[lt].texture}return Q}function Et(z,S,Q){let nt=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(nt=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(nt=n.TEXTURE_3D);let ht=rt(z,S),lt=S.source;e.bindTexture(nt,z.__webglTexture,n.TEXTURE0+Q);let Jt=i.get(lt);if(lt.version!==Jt.__version||ht===!0){e.activeTexture(n.TEXTURE0+Q);let kt=Se.getPrimaries(Se.workingColorSpace),pt=S.colorSpace===Hi?null:Se.getPrimaries(S.colorSpace),yt=S.colorSpace===Hi||kt===pt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,yt);let ee=C(S)&&p(S.image)===!1,ut=g(S.image,ee,!1,s.maxTextureSize);ut=ae(S,ut);let Oe=p(ut)||o,se=r.convert(S.format,S.colorSpace),zt=r.convert(S.type),At=R(S.internalFormat,se,zt,S.colorSpace,S.isVideoTexture);K(nt,S,Oe);let wt,Gt=S.mipmaps,Xt=o&&S.isVideoTexture!==!0&&At!==lu,Ae=Jt.__version===void 0||ht===!0,O=lt.dataReady,mt=F(S,ut,Oe);if(S.isDepthTexture)At=n.DEPTH_COMPONENT,o?S.type===Ci?At=n.DEPTH_COMPONENT32F:S.type===Gi?At=n.DEPTH_COMPONENT24:S.type===gs?At=n.DEPTH24_STENCIL8:At=n.DEPTH_COMPONENT16:S.type===Ci&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===xs&&At===n.DEPTH_COMPONENT&&S.type!==Vl&&S.type!==Gi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=Gi,zt=r.convert(S.type)),S.format===rr&&At===n.DEPTH_COMPONENT&&(At=n.DEPTH_STENCIL,S.type!==gs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=gs,zt=r.convert(S.type))),Ae&&(Xt?e.texStorage2D(n.TEXTURE_2D,1,At,ut.width,ut.height):e.texImage2D(n.TEXTURE_2D,0,At,ut.width,ut.height,0,se,zt,null));else if(S.isDataTexture)if(Gt.length>0&&Oe){Xt&&Ae&&e.texStorage2D(n.TEXTURE_2D,mt,At,Gt[0].width,Gt[0].height);for(let J=0,dt=Gt.length;J<dt;J++)wt=Gt[J],Xt?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,wt.width,wt.height,se,zt,wt.data):e.texImage2D(n.TEXTURE_2D,J,At,wt.width,wt.height,0,se,zt,wt.data);S.generateMipmaps=!1}else Xt?(Ae&&e.texStorage2D(n.TEXTURE_2D,mt,At,ut.width,ut.height),O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ut.width,ut.height,se,zt,ut.data)):e.texImage2D(n.TEXTURE_2D,0,At,ut.width,ut.height,0,se,zt,ut.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Xt&&Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,At,Gt[0].width,Gt[0].height,ut.depth);for(let J=0,dt=Gt.length;J<dt;J++)wt=Gt[J],S.format!==ri?se!==null?Xt?O&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,wt.width,wt.height,ut.depth,se,wt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,J,At,wt.width,wt.height,ut.depth,0,wt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,J,0,0,0,wt.width,wt.height,ut.depth,se,zt,wt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,J,At,wt.width,wt.height,ut.depth,0,se,zt,wt.data)}else{Xt&&Ae&&e.texStorage2D(n.TEXTURE_2D,mt,At,Gt[0].width,Gt[0].height);for(let J=0,dt=Gt.length;J<dt;J++)wt=Gt[J],S.format!==ri?se!==null?Xt?O&&e.compressedTexSubImage2D(n.TEXTURE_2D,J,0,0,wt.width,wt.height,se,wt.data):e.compressedTexImage2D(n.TEXTURE_2D,J,At,wt.width,wt.height,0,wt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Xt?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,wt.width,wt.height,se,zt,wt.data):e.texImage2D(n.TEXTURE_2D,J,At,wt.width,wt.height,0,se,zt,wt.data)}else if(S.isDataArrayTexture)Xt?(Ae&&e.texStorage3D(n.TEXTURE_2D_ARRAY,mt,At,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ut.width,ut.height,ut.depth,se,zt,ut.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,At,ut.width,ut.height,ut.depth,0,se,zt,ut.data);else if(S.isData3DTexture)Xt?(Ae&&e.texStorage3D(n.TEXTURE_3D,mt,At,ut.width,ut.height,ut.depth),O&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ut.width,ut.height,ut.depth,se,zt,ut.data)):e.texImage3D(n.TEXTURE_3D,0,At,ut.width,ut.height,ut.depth,0,se,zt,ut.data);else if(S.isFramebufferTexture){if(Ae)if(Xt)e.texStorage2D(n.TEXTURE_2D,mt,At,ut.width,ut.height);else{let J=ut.width,dt=ut.height;for(let ft=0;ft<mt;ft++)e.texImage2D(n.TEXTURE_2D,ft,At,J,dt,0,se,zt,null),J>>=1,dt>>=1}}else if(Gt.length>0&&Oe){if(Xt&&Ae){let J=Be(Gt[0]);e.texStorage2D(n.TEXTURE_2D,mt,At,J.width,J.height)}for(let J=0,dt=Gt.length;J<dt;J++)wt=Gt[J],Xt?O&&e.texSubImage2D(n.TEXTURE_2D,J,0,0,se,zt,wt):e.texImage2D(n.TEXTURE_2D,J,At,se,zt,wt);S.generateMipmaps=!1}else if(Xt){if(Ae){let J=Be(ut);e.texStorage2D(n.TEXTURE_2D,mt,At,J.width,J.height)}O&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,se,zt,ut)}else e.texImage2D(n.TEXTURE_2D,0,At,se,zt,ut);b(S,Oe)&&P(nt),Jt.__version=lt.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Lt(z,S,Q){if(S.image.length!==6)return;let nt=rt(z,S),ht=S.source;e.bindTexture(n.TEXTURE_CUBE_MAP,z.__webglTexture,n.TEXTURE0+Q);let lt=i.get(ht);if(ht.version!==lt.__version||nt===!0){e.activeTexture(n.TEXTURE0+Q);let Jt=Se.getPrimaries(Se.workingColorSpace),kt=S.colorSpace===Hi?null:Se.getPrimaries(S.colorSpace),pt=S.colorSpace===Hi||Jt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);let yt=S.isCompressedTexture||S.image[0].isCompressedTexture,ee=S.image[0]&&S.image[0].isDataTexture,ut=[];for(let J=0;J<6;J++)!yt&&!ee?ut[J]=g(S.image[J],!1,!0,s.maxCubemapSize):ut[J]=ee?S.image[J].image:S.image[J],ut[J]=ae(S,ut[J]);let Oe=ut[0],se=p(Oe)||o,zt=r.convert(S.format,S.colorSpace),At=r.convert(S.type),wt=R(S.internalFormat,zt,At,S.colorSpace),Gt=o&&S.isVideoTexture!==!0,Xt=lt.__version===void 0||nt===!0,Ae=ht.dataReady,O=F(S,Oe,se);K(n.TEXTURE_CUBE_MAP,S,se);let mt;if(yt){Gt&&Xt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,O,wt,Oe.width,Oe.height);for(let J=0;J<6;J++){mt=ut[J].mipmaps;for(let dt=0;dt<mt.length;dt++){let ft=mt[dt];S.format!==ri?zt!==null?Gt?Ae&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ft.width,ft.height,zt,ft.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,wt,ft.width,ft.height,0,ft.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Gt?Ae&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,0,0,ft.width,ft.height,zt,At,ft.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt,wt,ft.width,ft.height,0,zt,At,ft.data)}}}else{if(mt=S.mipmaps,Gt&&Xt){mt.length>0&&O++;let J=Be(ut[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,O,wt,J.width,J.height)}for(let J=0;J<6;J++)if(ee){Gt?Ae&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,ut[J].width,ut[J].height,zt,At,ut[J].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,wt,ut[J].width,ut[J].height,0,zt,At,ut[J].data);for(let dt=0;dt<mt.length;dt++){let re=mt[dt].image[J].image;Gt?Ae&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,re.width,re.height,zt,At,re.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,wt,re.width,re.height,0,zt,At,re.data)}}else{Gt?Ae&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,0,0,zt,At,ut[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,0,wt,zt,At,ut[J]);for(let dt=0;dt<mt.length;dt++){let ft=mt[dt];Gt?Ae&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,0,0,zt,At,ft.image[J]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+J,dt+1,wt,zt,At,ft.image[J])}}}b(S,se)&&P(n.TEXTURE_CUBE_MAP),lt.__version=ht.version,S.onUpdate&&S.onUpdate(S)}z.__version=S.version}function Dt(z,S,Q,nt,ht,lt){let Jt=r.convert(Q.format,Q.colorSpace),kt=r.convert(Q.type),pt=R(Q.internalFormat,Jt,kt,Q.colorSpace);if(!i.get(S).__hasExternalTextures){let ee=Math.max(1,S.width>>lt),ut=Math.max(1,S.height>>lt);ht===n.TEXTURE_3D||ht===n.TEXTURE_2D_ARRAY?e.texImage3D(ht,lt,pt,ee,ut,S.depth,0,Jt,kt,null):e.texImage2D(ht,lt,pt,ee,ut,0,Jt,kt,null)}e.bindFramebuffer(n.FRAMEBUFFER,z),he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,nt,ht,i.get(Q).__webglTexture,0,It(S)):(ht===n.TEXTURE_2D||ht>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&ht<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,nt,ht,i.get(Q).__webglTexture,lt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function Mt(z,S,Q){if(n.bindRenderbuffer(n.RENDERBUFFER,z),S.depthBuffer&&!S.stencilBuffer){let nt=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(Q||he(S)){let ht=S.depthTexture;ht&&ht.isDepthTexture&&(ht.type===Ci?nt=n.DEPTH_COMPONENT32F:ht.type===Gi&&(nt=n.DEPTH_COMPONENT24));let lt=It(S);he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,lt,nt,S.width,S.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,lt,nt,S.width,S.height)}else n.renderbufferStorage(n.RENDERBUFFER,nt,S.width,S.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,z)}else if(S.depthBuffer&&S.stencilBuffer){let nt=It(S);Q&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,nt,n.DEPTH24_STENCIL8,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,z)}else{let nt=S.textures;for(let ht=0;ht<nt.length;ht++){let lt=nt[ht],Jt=r.convert(lt.format,lt.colorSpace),kt=r.convert(lt.type),pt=R(lt.internalFormat,Jt,kt,lt.colorSpace),yt=It(S);Q&&he(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,yt,pt,S.width,S.height):he(S)?h.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,yt,pt,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,pt,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function pe(z,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,z),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),U(S.depthTexture,0);let nt=i.get(S.depthTexture).__webglTexture,ht=It(S);if(S.depthTexture.format===xs)he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,nt,0);else if(S.depthTexture.format===rr)he(S)?h.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0,ht):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,nt,0);else throw new Error("Unknown depthTexture format")}function Wt(z){let S=i.get(z),Q=z.isWebGLCubeRenderTarget===!0;if(z.depthTexture&&!S.__autoAllocateDepthBuffer){if(Q)throw new Error("target.depthTexture not supported in Cube render targets");pe(S.__webglFramebuffer,z)}else if(Q){S.__webglDepthbuffer=[];for(let nt=0;nt<6;nt++)e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[nt]),S.__webglDepthbuffer[nt]=n.createRenderbuffer(),Mt(S.__webglDepthbuffer[nt],z,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=n.createRenderbuffer(),Mt(S.__webglDepthbuffer,z,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function G(z,S,Q){let nt=i.get(z);S!==void 0&&Dt(nt.__webglFramebuffer,z,z.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),Q!==void 0&&Wt(z)}function Ve(z){let S=z.texture,Q=i.get(z),nt=i.get(S);z.addEventListener("dispose",tt);let ht=z.textures,lt=z.isWebGLCubeRenderTarget===!0,Jt=ht.length>1,kt=p(z)||o;if(Jt||(nt.__webglTexture===void 0&&(nt.__webglTexture=n.createTexture()),nt.__version=S.version,a.memory.textures++),lt){Q.__webglFramebuffer=[];for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer[pt]=[];for(let yt=0;yt<S.mipmaps.length;yt++)Q.__webglFramebuffer[pt][yt]=n.createFramebuffer()}else Q.__webglFramebuffer[pt]=n.createFramebuffer()}else{if(o&&S.mipmaps&&S.mipmaps.length>0){Q.__webglFramebuffer=[];for(let pt=0;pt<S.mipmaps.length;pt++)Q.__webglFramebuffer[pt]=n.createFramebuffer()}else Q.__webglFramebuffer=n.createFramebuffer();if(Jt)if(s.drawBuffers)for(let pt=0,yt=ht.length;pt<yt;pt++){let ee=i.get(ht[pt]);ee.__webglTexture===void 0&&(ee.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&z.samples>0&&he(z)===!1){Q.__webglMultisampledFramebuffer=n.createFramebuffer(),Q.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,Q.__webglMultisampledFramebuffer);for(let pt=0;pt<ht.length;pt++){let yt=ht[pt];Q.__webglColorRenderbuffer[pt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt]);let ee=r.convert(yt.format,yt.colorSpace),ut=r.convert(yt.type),Oe=R(yt.internalFormat,ee,ut,yt.colorSpace,z.isXRRenderTarget===!0),se=It(z);n.renderbufferStorageMultisample(n.RENDERBUFFER,se,Oe,z.width,z.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+pt,n.RENDERBUFFER,Q.__webglColorRenderbuffer[pt])}n.bindRenderbuffer(n.RENDERBUFFER,null),z.depthBuffer&&(Q.__webglDepthRenderbuffer=n.createRenderbuffer(),Mt(Q.__webglDepthRenderbuffer,z,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(lt){e.bindTexture(n.TEXTURE_CUBE_MAP,nt.__webglTexture),K(n.TEXTURE_CUBE_MAP,S,kt);for(let pt=0;pt<6;pt++)if(o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)Dt(Q.__webglFramebuffer[pt][yt],z,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,yt);else Dt(Q.__webglFramebuffer[pt],z,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+pt,0);b(S,kt)&&P(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let pt=0,yt=ht.length;pt<yt;pt++){let ee=ht[pt],ut=i.get(ee);e.bindTexture(n.TEXTURE_2D,ut.__webglTexture),K(n.TEXTURE_2D,ee,kt),Dt(Q.__webglFramebuffer,z,ee,n.COLOR_ATTACHMENT0+pt,n.TEXTURE_2D,0),b(ee,kt)&&P(n.TEXTURE_2D)}e.unbindTexture()}else{let pt=n.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(o?pt=z.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(pt,nt.__webglTexture),K(pt,S,kt),o&&S.mipmaps&&S.mipmaps.length>0)for(let yt=0;yt<S.mipmaps.length;yt++)Dt(Q.__webglFramebuffer[yt],z,S,n.COLOR_ATTACHMENT0,pt,yt);else Dt(Q.__webglFramebuffer,z,S,n.COLOR_ATTACHMENT0,pt,0);b(S,kt)&&P(pt),e.unbindTexture()}z.depthBuffer&&Wt(z)}function Bt(z){let S=p(z)||o,Q=z.textures;for(let nt=0,ht=Q.length;nt<ht;nt++){let lt=Q[nt];if(b(lt,S)){let Jt=z.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,kt=i.get(lt).__webglTexture;e.bindTexture(Jt,kt),P(Jt),e.unbindTexture()}}}function oe(z){if(o&&z.samples>0&&he(z)===!1){let S=z.textures,Q=z.width,nt=z.height,ht=n.COLOR_BUFFER_BIT,lt=[],Jt=z.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(z),pt=S.length>1;if(pt)for(let yt=0;yt<S.length;yt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let yt=0;yt<S.length;yt++){lt.push(n.COLOR_ATTACHMENT0+yt),z.depthBuffer&&lt.push(Jt);let ee=kt.__ignoreDepthValues!==void 0?kt.__ignoreDepthValues:!1;if(ee===!1&&(z.depthBuffer&&(ht|=n.DEPTH_BUFFER_BIT),z.stencilBuffer&&(ht|=n.STENCIL_BUFFER_BIT)),pt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[yt]),ee===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Jt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Jt])),pt){let ut=i.get(S[yt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ut,0)}n.blitFramebuffer(0,0,Q,nt,0,0,Q,nt,ht,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,lt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),pt)for(let yt=0;yt<S.length;yt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[yt]);let ee=i.get(S[yt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+yt,n.TEXTURE_2D,ee,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}}function It(z){return Math.min(s.maxSamples,z.samples)}function he(z){let S=i.get(z);return o&&z.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function qt(z){let S=a.render.frame;d.get(z)!==S&&(d.set(z,S),z.update())}function ae(z,S){let Q=z.colorSpace,nt=z.format,ht=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||z.format===ll||Q!==Ji&&Q!==Hi&&(Se.getTransfer(Q)===ze?o===!1?t.has("EXT_sRGB")===!0&&nt===ri?(z.format=ll,z.minFilter=Cn,z.generateMipmaps=!1):S=ko.sRGBToLinear(S):(nt!==ri||ht!==Xi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",Q)),S}function Be(z){return typeof HTMLImageElement!="undefined"&&z instanceof HTMLImageElement?(u.width=z.naturalWidth||z.width,u.height=z.naturalHeight||z.height):typeof VideoFrame!="undefined"&&z instanceof VideoFrame?(u.width=z.displayWidth,u.height=z.displayHeight):(u.width=z.width,u.height=z.height),u}this.allocateTextureUnit=q,this.resetTextureUnits=B,this.setTexture2D=U,this.setTexture2DArray=W,this.setTexture3D=Z,this.setTextureCube=st,this.rebindTextures=G,this.setupRenderTarget=Ve,this.updateRenderTargetMipmap=Bt,this.updateMultisampleRenderTarget=oe,this.setupDepthRenderbuffer=Wt,this.setupFrameBufferTexture=Dt,this.useMultisampledRTT=he}function Cx(n,t,e){let i=e.isWebGL2;function s(r,a=Hi){let o,h=Se.getTransfer(a);if(r===Xi)return n.UNSIGNED_BYTE;if(r===iu)return n.UNSIGNED_SHORT_4_4_4_4;if(r===su)return n.UNSIGNED_SHORT_5_5_5_1;if(r===yf)return n.BYTE;if(r===vf)return n.SHORT;if(r===Vl)return n.UNSIGNED_SHORT;if(r===nu)return n.INT;if(r===Gi)return n.UNSIGNED_INT;if(r===Ci)return n.FLOAT;if(r===Lr)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Mf)return n.ALPHA;if(r===ri)return n.RGBA;if(r===Ef)return n.LUMINANCE;if(r===bf)return n.LUMINANCE_ALPHA;if(r===xs)return n.DEPTH_COMPONENT;if(r===rr)return n.DEPTH_STENCIL;if(r===ll)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===Sf)return n.RED;if(r===ru)return n.RED_INTEGER;if(r===wf)return n.RG;if(r===ou)return n.RG_INTEGER;if(r===au)return n.RGBA_INTEGER;if(r===Ma||r===Ea||r===ba||r===Sa)if(h===ze)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===Ma)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Sa)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===Ma)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ea)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ba)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Sa)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Pc||r===Dc||r===Ic||r===Lc)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Pc)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Dc)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Ic)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===Lc)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===lu)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===zc||r===Nc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===zc)return h===ze?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===Nc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Uc||r===Bc||r===Oc||r===kc||r===Hc||r===Gc||r===Vc||r===Wc||r===Xc||r===Yc||r===qc||r===Zc||r===$c||r===Jc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===Uc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===Bc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Oc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===kc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Hc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===Gc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Vc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===Wc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Xc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Yc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===qc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Zc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===$c)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Jc)return h===ze?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===wa||r===Kc||r===jc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===wa)return h===ze?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Kc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===jc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Af||r===Qc||r===th||r===eh)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===wa)return o.COMPRESSED_RED_RGTC1_EXT;if(r===Qc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===th)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===eh)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===gs?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var bl=class extends wn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Te=class extends pn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fx={type:"move"},Ir=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Te,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Te,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Te,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,h=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let g=e.getJointPose(v,i),p=this._getHandJoint(c,v);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}let u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],f=u.position.distanceTo(d.position),m=.02,y=.005;c.inputState.pinching&&f>m+y?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=m-y&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else h!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(h.matrix.fromArray(r.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,r.linearVelocity?(h.hasLinearVelocity=!0,h.linearVelocity.copy(r.linearVelocity)):h.hasLinearVelocity=!1,r.angularVelocity?(h.hasAngularVelocity=!0,h.angularVelocity.copy(r.angularVelocity)):h.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fx)))}return o!==null&&(o.visible=s!==null),h!==null&&(h.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Te;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Rx=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Px=`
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

}`,Sl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new kn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new gi({extensions:{fragDepth:!0},vertexShader:Rx,fragmentShader:Px,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ne(new ar(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},wl=class extends Zi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",h=1,c=null,u=null,d=null,f=null,m=null,y=null,v=new Sl,g=e.getContextAttributes(),p=null,C=null,b=[],P=[],R=new $t,F=null,L=new wn;L.layers.enable(1),L.viewport=new an;let k=new wn;k.layers.enable(2),k.viewport=new an;let tt=[L,k],w=new bl;w.layers.enable(1),w.layers.enable(2);let I=null,et=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let rt=b[K];return rt===void 0&&(rt=new Ir,b[K]=rt),rt.getTargetRaySpace()},this.getControllerGrip=function(K){let rt=b[K];return rt===void 0&&(rt=new Ir,b[K]=rt),rt.getGripSpace()},this.getHand=function(K){let rt=b[K];return rt===void 0&&(rt=new Ir,b[K]=rt),rt.getHandSpace()};function it(K){let rt=P.indexOf(K.inputSource);if(rt===-1)return;let Et=b[rt];Et!==void 0&&(Et.update(K.inputSource,K.frame,c||a),Et.dispatchEvent({type:K.type,data:K.inputSource}))}function B(){s.removeEventListener("select",it),s.removeEventListener("selectstart",it),s.removeEventListener("selectend",it),s.removeEventListener("squeeze",it),s.removeEventListener("squeezestart",it),s.removeEventListener("squeezeend",it),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",q);for(let K=0;K<b.length;K++){let rt=P[K];rt!==null&&(P[K]=null,b[K].disconnect(rt))}I=null,et=null,v.reset(),t.setRenderTarget(p),m=null,f=null,d=null,s=null,C=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(F),t.setSize(R.width,R.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){r=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){o=K,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return f!==null?f:m},this.getBinding=function(){return d},this.getFrame=function(){return y},this.getSession=function(){return s},this.setSession=async function(K){if(s=K,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",it),s.addEventListener("selectstart",it),s.addEventListener("selectend",it),s.addEventListener("squeeze",it),s.addEventListener("squeezestart",it),s.addEventListener("squeezeend",it),s.addEventListener("end",B),s.addEventListener("inputsourceschange",q),g.xrCompatible!==!0&&await e.makeXRCompatible(),F=t.getPixelRatio(),t.getSize(R),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let rt={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};m=new XRWebGLLayer(s,e,rt),s.updateRenderState({baseLayer:m}),t.setPixelRatio(1),t.setSize(m.framebufferWidth,m.framebufferHeight,!1),C=new Ri(m.framebufferWidth,m.framebufferHeight,{format:ri,type:Xi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let rt=null,Et=null,Lt=null;g.depth&&(Lt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,rt=g.stencil?rr:xs,Et=g.stencil?gs:Gi);let Dt={colorFormat:e.RGBA8,depthFormat:Lt,scaleFactor:r};d=new XRWebGLBinding(s,e),f=d.createProjectionLayer(Dt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),C=new Ri(f.textureWidth,f.textureHeight,{format:ri,type:Xi,depthTexture:new Jo(f.textureWidth,f.textureHeight,Et,void 0,void 0,void 0,void 0,void 0,void 0,rt),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let Mt=t.properties.get(C);Mt.__ignoreDepthValues=f.ignoreDepthValues}C.isXRRenderTarget=!0,this.setFoveation(h),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function q(K){for(let rt=0;rt<K.removed.length;rt++){let Et=K.removed[rt],Lt=P.indexOf(Et);Lt>=0&&(P[Lt]=null,b[Lt].disconnect(Et))}for(let rt=0;rt<K.added.length;rt++){let Et=K.added[rt],Lt=P.indexOf(Et);if(Lt===-1){for(let Mt=0;Mt<b.length;Mt++)if(Mt>=P.length){P.push(Et),Lt=Mt;break}else if(P[Mt]===null){P[Mt]=Et,Lt=Mt;break}if(Lt===-1)break}let Dt=b[Lt];Dt&&Dt.connect(Et)}}let j=new H,U=new H;function W(K,rt,Et){j.setFromMatrixPosition(rt.matrixWorld),U.setFromMatrixPosition(Et.matrixWorld);let Lt=j.distanceTo(U),Dt=rt.projectionMatrix.elements,Mt=Et.projectionMatrix.elements,pe=Dt[14]/(Dt[10]-1),Wt=Dt[14]/(Dt[10]+1),G=(Dt[9]+1)/Dt[5],Ve=(Dt[9]-1)/Dt[5],Bt=(Dt[8]-1)/Dt[0],oe=(Mt[8]+1)/Mt[0],It=pe*Bt,he=pe*oe,qt=Lt/(-Bt+oe),ae=qt*-Bt;rt.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(ae),K.translateZ(qt),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert();let Be=pe+qt,z=Wt+qt,S=It-ae,Q=he+(Lt-ae),nt=G*Wt/z*Be,ht=Ve*Wt/z*Be;K.projectionMatrix.makePerspective(S,Q,nt,ht,Be,z),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}function Z(K,rt){rt===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(rt.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(s===null)return;v.texture!==null&&(K.near=v.depthNear,K.far=v.depthFar),w.near=k.near=L.near=K.near,w.far=k.far=L.far=K.far,(I!==w.near||et!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),I=w.near,et=w.far,L.near=I,L.far=et,k.near=I,k.far=et,L.updateProjectionMatrix(),k.updateProjectionMatrix(),K.updateProjectionMatrix());let rt=K.parent,Et=w.cameras;Z(w,rt);for(let Lt=0;Lt<Et.length;Lt++)Z(Et[Lt],rt);Et.length===2?W(w,L,k):w.projectionMatrix.copy(L.projectionMatrix),st(K,w,rt)};function st(K,rt,Et){Et===null?K.matrix.copy(rt.matrixWorld):(K.matrix.copy(Et.matrixWorld),K.matrix.invert(),K.matrix.multiply(rt.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(rt.projectionMatrix),K.projectionMatrixInverse.copy(rt.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=cl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&m===null))return h},this.setFoveation=function(K){h=K,f!==null&&(f.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return v.texture!==null};let ct=null;function _t(K,rt){if(u=rt.getViewerPose(c||a),y=rt,u!==null){let Et=u.views;m!==null&&(t.setRenderTargetFramebuffer(C,m.framebuffer),t.setRenderTarget(C));let Lt=!1;Et.length!==w.cameras.length&&(w.cameras.length=0,Lt=!0);for(let Mt=0;Mt<Et.length;Mt++){let pe=Et[Mt],Wt=null;if(m!==null)Wt=m.getViewport(pe);else{let Ve=d.getViewSubImage(f,pe);Wt=Ve.viewport,Mt===0&&(t.setRenderTargetTextures(C,Ve.colorTexture,f.ignoreDepthValues?void 0:Ve.depthStencilTexture),t.setRenderTarget(C))}let G=tt[Mt];G===void 0&&(G=new wn,G.layers.enable(Mt),G.viewport=new an,tt[Mt]=G),G.matrix.fromArray(pe.transform.matrix),G.matrix.decompose(G.position,G.quaternion,G.scale),G.projectionMatrix.fromArray(pe.projectionMatrix),G.projectionMatrixInverse.copy(G.projectionMatrix).invert(),G.viewport.set(Wt.x,Wt.y,Wt.width,Wt.height),Mt===0&&(w.matrix.copy(G.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),Lt===!0&&w.cameras.push(G)}let Dt=s.enabledFeatures;if(Dt&&Dt.includes("depth-sensing")){let Mt=d.getDepthInformation(Et[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,s.renderState)}}for(let Et=0;Et<b.length;Et++){let Lt=P[Et],Dt=b[Et];Lt!==null&&Dt!==void 0&&Dt.update(Lt,rt,c||a)}v.render(t,w),ct&&ct(K,rt),rt.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:rt}),y=null}let Ht=new mu;Ht.setAnimationLoop(_t),this.setAnimationLoop=function(K){ct=K},this.dispose=function(){}}},hs=new mi,Dx=new We;function Ix(n,t){function e(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,pu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function s(g,p,C,b,P){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(g,p):p.isMeshToonMaterial?(r(g,p),d(g,p)):p.isMeshPhongMaterial?(r(g,p),u(g,p)):p.isMeshStandardMaterial?(r(g,p),f(g,p),p.isMeshPhysicalMaterial&&m(g,p,P)):p.isMeshMatcapMaterial?(r(g,p),y(g,p)):p.isMeshDepthMaterial?r(g,p):p.isMeshDistanceMaterial?(r(g,p),v(g,p)):p.isMeshNormalMaterial?r(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?h(g,p,C,b):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,e(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===Rn&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,e(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===Rn&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,e(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,e(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);let C=t.get(p),b=C.envMap,P=C.envMapRotation;if(b&&(g.envMap.value=b,hs.copy(P),hs.x*=-1,hs.y*=-1,hs.z*=-1,b.isCubeTexture&&b.isRenderTargetTexture===!1&&(hs.y*=-1,hs.z*=-1),g.envMapRotation.value.setFromMatrix4(Dx.makeRotationFromEuler(hs)),g.flipEnvMap.value=b.isCubeTexture&&b.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap){g.lightMap.value=p.lightMap;let R=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=p.lightMapIntensity*R,e(p.lightMap,g.lightMapTransform)}p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function h(g,p,C,b){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*C,g.scale.value=b*.5,p.map&&(g.map.value=p.map,e(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,e(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,e(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function f(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,g.roughnessMapTransform)),t.get(p).envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function m(g,p,C){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Rn&&g.clearcoatNormalScale.value.negate())),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=C.texture,g.transmissionSamplerSize.value.set(C.width,C.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,g.specularIntensityMapTransform))}function y(g,p){p.matcap&&(g.matcap.value=p.matcap)}function v(g,p){let C=t.get(p).light;g.referencePosition.value.setFromMatrixPosition(C.matrixWorld),g.nearDistance.value=C.shadow.camera.near,g.farDistance.value=C.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function Lx(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function h(C,b){let P=b.program;i.uniformBlockBinding(C,P)}function c(C,b){let P=s[C.id];P===void 0&&(y(C),P=u(C),s[C.id]=P,C.addEventListener("dispose",g));let R=b.program;i.updateUBOMapping(C,R);let F=t.render.frame;r[C.id]!==F&&(f(C),r[C.id]=F)}function u(C){let b=d();C.__bindingPointIndex=b;let P=n.createBuffer(),R=C.__size,F=C.usage;return n.bindBuffer(n.UNIFORM_BUFFER,P),n.bufferData(n.UNIFORM_BUFFER,R,F),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,b,P),P}function d(){for(let C=0;C<o;C++)if(a.indexOf(C)===-1)return a.push(C),C;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(C){let b=s[C.id],P=C.uniforms,R=C.__cache;n.bindBuffer(n.UNIFORM_BUFFER,b);for(let F=0,L=P.length;F<L;F++){let k=Array.isArray(P[F])?P[F]:[P[F]];for(let tt=0,w=k.length;tt<w;tt++){let I=k[tt];if(m(I,F,tt,R)===!0){let et=I.__offset,it=Array.isArray(I.value)?I.value:[I.value],B=0;for(let q=0;q<it.length;q++){let j=it[q],U=v(j);typeof j=="number"||typeof j=="boolean"?(I.__data[0]=j,n.bufferSubData(n.UNIFORM_BUFFER,et+B,I.__data)):j.isMatrix3?(I.__data[0]=j.elements[0],I.__data[1]=j.elements[1],I.__data[2]=j.elements[2],I.__data[3]=0,I.__data[4]=j.elements[3],I.__data[5]=j.elements[4],I.__data[6]=j.elements[5],I.__data[7]=0,I.__data[8]=j.elements[6],I.__data[9]=j.elements[7],I.__data[10]=j.elements[8],I.__data[11]=0):(j.toArray(I.__data,B),B+=U.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,et,I.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function m(C,b,P,R){let F=C.value,L=b+"_"+P;if(R[L]===void 0)return typeof F=="number"||typeof F=="boolean"?R[L]=F:R[L]=F.clone(),!0;{let k=R[L];if(typeof F=="number"||typeof F=="boolean"){if(k!==F)return R[L]=F,!0}else if(k.equals(F)===!1)return k.copy(F),!0}return!1}function y(C){let b=C.uniforms,P=0,R=16;for(let L=0,k=b.length;L<k;L++){let tt=Array.isArray(b[L])?b[L]:[b[L]];for(let w=0,I=tt.length;w<I;w++){let et=tt[w],it=Array.isArray(et.value)?et.value:[et.value];for(let B=0,q=it.length;B<q;B++){let j=it[B],U=v(j),W=P%R;W!==0&&R-W<U.boundary&&(P+=R-W),et.__data=new Float32Array(U.storage/Float32Array.BYTES_PER_ELEMENT),et.__offset=P,P+=U.storage}}}let F=P%R;return F>0&&(P+=R-F),C.__size=P,C.__cache={},this}function v(C){let b={boundary:0,storage:0};return typeof C=="number"||typeof C=="boolean"?(b.boundary=4,b.storage=4):C.isVector2?(b.boundary=8,b.storage=8):C.isVector3||C.isColor?(b.boundary=16,b.storage=12):C.isVector4?(b.boundary=16,b.storage=16):C.isMatrix3?(b.boundary=48,b.storage=48):C.isMatrix4?(b.boundary=64,b.storage=64):C.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",C),b}function g(C){let b=C.target;b.removeEventListener("dispose",g);let P=a.indexOf(b.__bindingPointIndex);a.splice(P,1),n.deleteBuffer(s[b.id]),delete s[b.id],delete r[b.id]}function p(){for(let C in s)n.deleteBuffer(s[C]);a=[],s={},r={}}return{bind:h,update:c,dispose:p}}var lr=class{constructor(t={}){let{canvas:e=Bf(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:h=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1}=t;this.isWebGLRenderer=!0;let f;i!==null?f=i.getContextAttributes().alpha:f=a;let m=new Uint32Array(4),y=new Int32Array(4),v=null,g=null,p=[],C=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=Ke,this._useLegacyLights=!1,this.toneMapping=Wi,this.toneMappingExposure=1;let b=this,P=!1,R=0,F=0,L=null,k=-1,tt=null,w=new an,I=new an,et=null,it=new Yt(0),B=0,q=e.width,j=e.height,U=1,W=null,Z=null,st=new an(0,0,q,j),ct=new an(0,0,q,j),_t=!1,Ht=new Ur,K=!1,rt=!1,Et=null,Lt=new We,Dt=new $t,Mt=new H,pe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Wt(){return L===null?U:1}let G=i;function Ve(T,N){for(let V=0;V<T.length;V++){let $=T[V],Y=e.getContext($,N);if(Y!==null)return Y}return null}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:h,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${kl}`),e.addEventListener("webglcontextlost",Ae,!1),e.addEventListener("webglcontextrestored",O,!1),e.addEventListener("webglcontextcreationerror",mt,!1),G===null){let N=["webgl2","webgl","experimental-webgl"];if(b.isWebGL1Renderer===!0&&N.shift(),G=Ve(N,T),G===null)throw Ve(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&G instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),G.getShaderPrecisionFormat===void 0&&(G.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Bt,oe,It,he,qt,ae,Be,z,S,Q,nt,ht,lt,Jt,kt,pt,yt,ee,ut,Oe,se,zt,At,wt;function Gt(){Bt=new J0(G),oe=new W0(G,Bt,t),Bt.init(oe),zt=new Cx(G,Bt,oe),It=new Ax(G,Bt,oe),he=new Q0(G),qt=new px,ae=new Tx(G,Bt,It,qt,oe,zt,he),Be=new Y0(b),z=new $0(b),S=new rp(G,oe),At=new G0(G,Bt,S,oe),Q=new K0(G,S,he,At),nt=new ig(G,Q,S,he),ut=new ng(G,oe,ae),pt=new X0(qt),ht=new fx(b,Be,z,Bt,oe,At,pt),lt=new Ix(b,qt),Jt=new gx,kt=new Ex(Bt,oe),ee=new H0(b,Be,z,It,nt,f,h),yt=new wx(b,nt,oe),wt=new Lx(G,he,oe,It),Oe=new V0(G,Bt,he,oe),se=new j0(G,Bt,he,oe),he.programs=ht.programs,b.capabilities=oe,b.extensions=Bt,b.properties=qt,b.renderLists=Jt,b.shadowMap=yt,b.state=It,b.info=he}Gt();let Xt=new wl(b,G);this.xr=Xt,this.getContext=function(){return G},this.getContextAttributes=function(){return G.getContextAttributes()},this.forceContextLoss=function(){let T=Bt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=Bt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return U},this.setPixelRatio=function(T){T!==void 0&&(U=T,this.setSize(q,j,!1))},this.getSize=function(T){return T.set(q,j)},this.setSize=function(T,N,V=!0){if(Xt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}q=T,j=N,e.width=Math.floor(T*U),e.height=Math.floor(N*U),V===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(q*U,j*U).floor()},this.setDrawingBufferSize=function(T,N,V){q=T,j=N,U=V,e.width=Math.floor(T*V),e.height=Math.floor(N*V),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(w)},this.getViewport=function(T){return T.copy(st)},this.setViewport=function(T,N,V,$){T.isVector4?st.set(T.x,T.y,T.z,T.w):st.set(T,N,V,$),It.viewport(w.copy(st).multiplyScalar(U).round())},this.getScissor=function(T){return T.copy(ct)},this.setScissor=function(T,N,V,$){T.isVector4?ct.set(T.x,T.y,T.z,T.w):ct.set(T,N,V,$),It.scissor(I.copy(ct).multiplyScalar(U).round())},this.getScissorTest=function(){return _t},this.setScissorTest=function(T){It.setScissorTest(_t=T)},this.setOpaqueSort=function(T){W=T},this.setTransparentSort=function(T){Z=T},this.getClearColor=function(T){return T.copy(ee.getClearColor())},this.setClearColor=function(){ee.setClearColor.apply(ee,arguments)},this.getClearAlpha=function(){return ee.getClearAlpha()},this.setClearAlpha=function(){ee.setClearAlpha.apply(ee,arguments)},this.clear=function(T=!0,N=!0,V=!0){let $=0;if(T){let Y=!1;if(L!==null){let bt=L.texture.format;Y=bt===au||bt===ou||bt===ru}if(Y){let bt=L.texture.type,Tt=bt===Xi||bt===Gi||bt===Vl||bt===gs||bt===iu||bt===su,Nt=ee.getClearColor(),Ot=ee.getClearAlpha(),ne=Nt.r,Zt=Nt.g,Kt=Nt.b;Tt?(m[0]=ne,m[1]=Zt,m[2]=Kt,m[3]=Ot,G.clearBufferuiv(G.COLOR,0,m)):(y[0]=ne,y[1]=Zt,y[2]=Kt,y[3]=Ot,G.clearBufferiv(G.COLOR,0,y))}else $|=G.COLOR_BUFFER_BIT}N&&($|=G.DEPTH_BUFFER_BIT),V&&($|=G.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),G.clear($)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Ae,!1),e.removeEventListener("webglcontextrestored",O,!1),e.removeEventListener("webglcontextcreationerror",mt,!1),Jt.dispose(),kt.dispose(),qt.dispose(),Be.dispose(),z.dispose(),nt.dispose(),At.dispose(),wt.dispose(),ht.dispose(),Xt.dispose(),Xt.removeEventListener("sessionstart",Tn),Xt.removeEventListener("sessionend",de),Et&&(Et.dispose(),Et=null),tn.stop()};function Ae(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function O(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=he.autoReset,N=yt.enabled,V=yt.autoUpdate,$=yt.needsUpdate,Y=yt.type;Gt(),he.autoReset=T,yt.enabled=N,yt.autoUpdate=V,yt.needsUpdate=$,yt.type=Y}function mt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function J(T){let N=T.target;N.removeEventListener("dispose",J),dt(N)}function dt(T){ft(T),qt.remove(T)}function ft(T){let N=qt.get(T).programs;N!==void 0&&(N.forEach(function(V){ht.releaseProgram(V)}),T.isShaderMaterial&&ht.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,V,$,Y,bt){N===null&&(N=pe);let Tt=Y.isMesh&&Y.matrixWorld.determinant()<0,Nt=yr(T,N,V,$,Y);It.setMaterial($,Tt);let Ot=V.index,ne=1;if($.wireframe===!0){if(Ot=Q.getWireframeAttribute(V),Ot===void 0)return;ne=2}let Zt=V.drawRange,Kt=V.attributes.position,He=Zt.start*ne,Mn=(Zt.start+Zt.count)*ne;bt!==null&&(He=Math.max(He,bt.start*ne),Mn=Math.min(Mn,(bt.start+bt.count)*ne)),Ot!==null?(He=Math.max(He,0),Mn=Math.min(Mn,Ot.count)):Kt!=null&&(He=Math.max(He,0),Mn=Math.min(Mn,Kt.count));let qe=Mn-He;if(qe<0||qe===1/0)return;At.setup(Y,$,Nt,V,Ot);let Wn,ye=Oe;if(Ot!==null&&(Wn=S.get(Ot),ye=se,ye.setIndex(Wn)),Y.isMesh)$.wireframe===!0?(It.setLineWidth($.wireframeLinewidth*Wt()),ye.setMode(G.LINES)):ye.setMode(G.TRIANGLES);else if(Y.isLine){let xt=$.linewidth;xt===void 0&&(xt=1),It.setLineWidth(xt*Wt()),Y.isLineSegments?ye.setMode(G.LINES):Y.isLineLoop?ye.setMode(G.LINE_LOOP):ye.setMode(G.LINE_STRIP)}else Y.isPoints?ye.setMode(G.POINTS):Y.isSprite&&ye.setMode(G.TRIANGLES);if(Y.isBatchedMesh)ye.renderMultiDraw(Y._multiDrawStarts,Y._multiDrawCounts,Y._multiDrawCount);else if(Y.isInstancedMesh)ye.renderInstances(He,qe,Y.count);else if(V.isInstancedBufferGeometry){let xt=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,vr=Math.min(V.instanceCount,xt);ye.renderInstances(He,qe,vr)}else ye.render(He,qe)};function re(T,N,V){T.transparent===!0&&T.side===Ti&&T.forceSinglePass===!1?(T.side=Rn,T.needsUpdate=!0,Fs(T,N,V),T.side=qi,T.needsUpdate=!0,Fs(T,N,V),T.side=Ti):Fs(T,N,V)}this.compile=function(T,N,V=null){V===null&&(V=T),g=kt.get(V),g.init(),C.push(g),V.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),T!==V&&T.traverseVisible(function(Y){Y.isLight&&Y.layers.test(N.layers)&&(g.pushLight(Y),Y.castShadow&&g.pushShadow(Y))}),g.setupLights(b._useLegacyLights);let $=new Set;return T.traverse(function(Y){let bt=Y.material;if(bt)if(Array.isArray(bt))for(let Tt=0;Tt<bt.length;Tt++){let Nt=bt[Tt];re(Nt,V,Y),$.add(Nt)}else re(bt,V,Y),$.add(bt)}),C.pop(),g=null,$},this.compileAsync=function(T,N,V=null){let $=this.compile(T,N,V);return new Promise(Y=>{function bt(){if($.forEach(function(Tt){qt.get(Tt).currentProgram.isReady()&&$.delete(Tt)}),$.size===0){Y(T);return}setTimeout(bt,10)}Bt.get("KHR_parallel_shader_compile")!==null?bt():setTimeout(bt,10)})};let me=null;function Qe(T){me&&me(T)}function Tn(){tn.stop()}function de(){tn.start()}let tn=new mu;tn.setAnimationLoop(Qe),typeof self!="undefined"&&tn.setContext(self),this.setAnimationLoop=function(T){me=T,Xt.setAnimationLoop(T),T===null?tn.stop():tn.start()},Xt.addEventListener("sessionstart",Tn),Xt.addEventListener("sessionend",de),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),Xt.enabled===!0&&Xt.isPresenting===!0&&(Xt.cameraAutoUpdate===!0&&Xt.updateCamera(N),N=Xt.getCamera()),T.isScene===!0&&T.onBeforeRender(b,T,N,L),g=kt.get(T,C.length),g.init(),C.push(g),Lt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Ht.setFromProjectionMatrix(Lt),rt=this.localClippingEnabled,K=pt.init(this.clippingPlanes,rt),v=Jt.get(T,p.length),v.init(),p.push(v),Ln(T,N,0,b.sortObjects),v.finish(),b.sortObjects===!0&&v.sort(W,Z),this.info.render.frame++,K===!0&&pt.beginShadows();let V=g.state.shadowsArray;if(yt.render(V,T,N),K===!0&&pt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Xt.enabled===!1||Xt.isPresenting===!1||Xt.hasDepthSensing()===!1)&&ee.render(v,T),g.setupLights(b._useLegacyLights),N.isArrayCamera){let $=N.cameras;for(let Y=0,bt=$.length;Y<bt;Y++){let Tt=$[Y];ts(v,T,Tt,Tt.viewport)}}else ts(v,T,N);L!==null&&(ae.updateMultisampleRenderTarget(L),ae.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(b,T,N),At.resetDefaultState(),k=-1,tt=null,C.pop(),C.length>0?g=C[C.length-1]:g=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Ln(T,N,V,$){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)V=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)g.pushLight(T),T.castShadow&&g.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Ht.intersectsSprite(T)){$&&Mt.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Lt);let Tt=nt.update(T),Nt=T.material;Nt.visible&&v.push(T,Tt,Nt,V,Mt.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Ht.intersectsObject(T))){let Tt=nt.update(T),Nt=T.material;if($&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Mt.copy(T.boundingSphere.center)):(Tt.boundingSphere===null&&Tt.computeBoundingSphere(),Mt.copy(Tt.boundingSphere.center)),Mt.applyMatrix4(T.matrixWorld).applyMatrix4(Lt)),Array.isArray(Nt)){let Ot=Tt.groups;for(let ne=0,Zt=Ot.length;ne<Zt;ne++){let Kt=Ot[ne],He=Nt[Kt.materialIndex];He&&He.visible&&v.push(T,Tt,He,V,Mt.z,Kt)}}else Nt.visible&&v.push(T,Tt,Nt,V,Mt.z,null)}}let bt=T.children;for(let Tt=0,Nt=bt.length;Tt<Nt;Tt++)Ln(bt[Tt],N,V,$)}function ts(T,N,V,$){let Y=T.opaque,bt=T.transmissive,Tt=T.transparent;g.setupLightsView(V),K===!0&&pt.setGlobalState(b.clippingPlanes,V),bt.length>0&&qr(Y,bt,N,V),$&&It.viewport(w.copy($)),Y.length>0&&es(Y,N,V),bt.length>0&&es(bt,N,V),Tt.length>0&&es(Tt,N,V),It.buffers.depth.setTest(!0),It.buffers.depth.setMask(!0),It.buffers.color.setMask(!0),It.setPolygonOffset(!1)}function qr(T,N,V,$){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let bt=oe.isWebGL2;Et===null&&(Et=new Ri(1,1,{generateMipmaps:!0,type:Bt.has("EXT_color_buffer_half_float")?Lr:Xi,minFilter:ps,samples:bt?4:0})),b.getDrawingBufferSize(Dt),bt?Et.setSize(Dt.x,Dt.y):Et.setSize(hl(Dt.x),hl(Dt.y));let Tt=b.getRenderTarget();b.setRenderTarget(Et),b.getClearColor(it),B=b.getClearAlpha(),B<1&&b.setClearColor(16777215,.5),b.clear();let Nt=b.toneMapping;b.toneMapping=Wi,es(T,V,$),ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et);let Ot=!1;for(let ne=0,Zt=N.length;ne<Zt;ne++){let Kt=N[ne],He=Kt.object,Mn=Kt.geometry,qe=Kt.material,Wn=Kt.group;if(qe.side===Ti&&He.layers.test($.layers)){let ye=qe.side;qe.side=Rn,qe.needsUpdate=!0,Zr(He,V,$,Mn,qe,Wn),qe.side=ye,qe.needsUpdate=!0,Ot=!0}}Ot===!0&&(ae.updateMultisampleRenderTarget(Et),ae.updateRenderTargetMipmap(Et)),b.setRenderTarget(Tt),b.setClearColor(it,B),b.toneMapping=Nt}function es(T,N,V){let $=N.isScene===!0?N.overrideMaterial:null;for(let Y=0,bt=T.length;Y<bt;Y++){let Tt=T[Y],Nt=Tt.object,Ot=Tt.geometry,ne=$===null?Tt.material:$,Zt=Tt.group;Nt.layers.test(V.layers)&&Zr(Nt,N,V,Ot,ne,Zt)}}function Zr(T,N,V,$,Y,bt){T.onBeforeRender(b,N,V,$,Y,bt),T.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),Y.onBeforeRender(b,N,V,$,T,bt),Y.transparent===!0&&Y.side===Ti&&Y.forceSinglePass===!1?(Y.side=Rn,Y.needsUpdate=!0,b.renderBufferDirect(V,N,$,Y,T,bt),Y.side=qi,Y.needsUpdate=!0,b.renderBufferDirect(V,N,$,Y,T,bt),Y.side=Ti):b.renderBufferDirect(V,N,$,Y,T,bt),T.onAfterRender(b,N,V,$,Y,bt)}function Fs(T,N,V){N.isScene!==!0&&(N=pe);let $=qt.get(T),Y=g.state.lights,bt=g.state.shadowsArray,Tt=Y.state.version,Nt=ht.getParameters(T,Y.state,bt,N,V),Ot=ht.getProgramCacheKey(Nt),ne=$.programs;$.environment=T.isMeshStandardMaterial?N.environment:null,$.fog=N.fog,$.envMap=(T.isMeshStandardMaterial?z:Be).get(T.envMap||$.environment),$.envMapRotation=$.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,ne===void 0&&(T.addEventListener("dispose",J),ne=new Map,$.programs=ne);let Zt=ne.get(Ot);if(Zt!==void 0){if($.currentProgram===Zt&&$.lightsStateVersion===Tt)return Jr(T,Nt),Zt}else Nt.uniforms=ht.getUniforms(T),T.onBuild(V,Nt,b),T.onBeforeCompile(Nt,b),Zt=ht.acquireProgram(Nt,Ot),ne.set(Ot,Zt),$.uniforms=Nt.uniforms;let Kt=$.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Kt.clippingPlanes=pt.uniform),Jr(T,Nt),$.needsLights=ma(T),$.lightsStateVersion=Tt,$.needsLights&&(Kt.ambientLightColor.value=Y.state.ambient,Kt.lightProbe.value=Y.state.probe,Kt.directionalLights.value=Y.state.directional,Kt.directionalLightShadows.value=Y.state.directionalShadow,Kt.spotLights.value=Y.state.spot,Kt.spotLightShadows.value=Y.state.spotShadow,Kt.rectAreaLights.value=Y.state.rectArea,Kt.ltc_1.value=Y.state.rectAreaLTC1,Kt.ltc_2.value=Y.state.rectAreaLTC2,Kt.pointLights.value=Y.state.point,Kt.pointLightShadows.value=Y.state.pointShadow,Kt.hemisphereLights.value=Y.state.hemi,Kt.directionalShadowMap.value=Y.state.directionalShadowMap,Kt.directionalShadowMatrix.value=Y.state.directionalShadowMatrix,Kt.spotShadowMap.value=Y.state.spotShadowMap,Kt.spotLightMatrix.value=Y.state.spotLightMatrix,Kt.spotLightMap.value=Y.state.spotLightMap,Kt.pointShadowMap.value=Y.state.pointShadowMap,Kt.pointShadowMatrix.value=Y.state.pointShadowMatrix),$.currentProgram=Zt,$.uniformsList=null,Zt}function $r(T){if(T.uniformsList===null){let N=T.currentProgram.getUniforms();T.uniformsList=nr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Jr(T,N){let V=qt.get(T);V.outputColorSpace=N.outputColorSpace,V.batching=N.batching,V.instancing=N.instancing,V.instancingColor=N.instancingColor,V.instancingMorph=N.instancingMorph,V.skinning=N.skinning,V.morphTargets=N.morphTargets,V.morphNormals=N.morphNormals,V.morphColors=N.morphColors,V.morphTargetsCount=N.morphTargetsCount,V.numClippingPlanes=N.numClippingPlanes,V.numIntersection=N.numClipIntersection,V.vertexAlphas=N.vertexAlphas,V.vertexTangents=N.vertexTangents,V.toneMapping=N.toneMapping}function yr(T,N,V,$,Y){N.isScene!==!0&&(N=pe),ae.resetTextureUnits();let bt=N.fog,Tt=$.isMeshStandardMaterial?N.environment:null,Nt=L===null?b.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Ji,Ot=($.isMeshStandardMaterial?z:Be).get($.envMap||Tt),ne=$.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,Zt=!!V.attributes.tangent&&(!!$.normalMap||$.anisotropy>0),Kt=!!V.morphAttributes.position,He=!!V.morphAttributes.normal,Mn=!!V.morphAttributes.color,qe=Wi;$.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(qe=b.toneMapping);let Wn=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,ye=Wn!==void 0?Wn.length:0,xt=qt.get($),vr=g.state.lights;if(K===!0&&(rt===!0||T!==tt)){let hn=T===tt&&$.id===k;pt.setState($,T,hn)}let xe=!1;$.version===xt.__version?(xt.needsLights&&xt.lightsStateVersion!==vr.state.version||xt.outputColorSpace!==Nt||Y.isBatchedMesh&&xt.batching===!1||!Y.isBatchedMesh&&xt.batching===!0||Y.isInstancedMesh&&xt.instancing===!1||!Y.isInstancedMesh&&xt.instancing===!0||Y.isSkinnedMesh&&xt.skinning===!1||!Y.isSkinnedMesh&&xt.skinning===!0||Y.isInstancedMesh&&xt.instancingColor===!0&&Y.instanceColor===null||Y.isInstancedMesh&&xt.instancingColor===!1&&Y.instanceColor!==null||Y.isInstancedMesh&&xt.instancingMorph===!0&&Y.morphTexture===null||Y.isInstancedMesh&&xt.instancingMorph===!1&&Y.morphTexture!==null||xt.envMap!==Ot||$.fog===!0&&xt.fog!==bt||xt.numClippingPlanes!==void 0&&(xt.numClippingPlanes!==pt.numPlanes||xt.numIntersection!==pt.numIntersection)||xt.vertexAlphas!==ne||xt.vertexTangents!==Zt||xt.morphTargets!==Kt||xt.morphNormals!==He||xt.morphColors!==Mn||xt.toneMapping!==qe||oe.isWebGL2===!0&&xt.morphTargetsCount!==ye)&&(xe=!0):(xe=!0,xt.__version=$.version);let Jn=xt.currentProgram;xe===!0&&(Jn=Fs($,N,Y));let ns=!1,Kn=!1,zn=!1,ve=Jn.getUniforms(),yi=xt.uniforms;if(It.useProgram(Jn.program)&&(ns=!0,Kn=!0,zn=!0),$.id!==k&&(k=$.id,Kn=!0),ns||tt!==T){ve.setValue(G,"projectionMatrix",T.projectionMatrix),ve.setValue(G,"viewMatrix",T.matrixWorldInverse);let hn=ve.map.cameraPosition;hn!==void 0&&hn.setValue(G,Mt.setFromMatrixPosition(T.matrixWorld)),oe.logarithmicDepthBuffer&&ve.setValue(G,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),($.isMeshPhongMaterial||$.isMeshToonMaterial||$.isMeshLambertMaterial||$.isMeshBasicMaterial||$.isMeshStandardMaterial||$.isShaderMaterial)&&ve.setValue(G,"isOrthographic",T.isOrthographicCamera===!0),tt!==T&&(tt=T,Kn=!0,zn=!0)}if(Y.isSkinnedMesh){ve.setOptional(G,Y,"bindMatrix"),ve.setOptional(G,Y,"bindMatrixInverse");let hn=Y.skeleton;hn&&(oe.floatVertexTextures?(hn.boneTexture===null&&hn.computeBoneTexture(),ve.setValue(G,"boneTexture",hn.boneTexture,ae)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}Y.isBatchedMesh&&(ve.setOptional(G,Y,"batchingTexture"),ve.setValue(G,"batchingTexture",Y._matricesTexture,ae));let fe=V.morphAttributes;if((fe.position!==void 0||fe.normal!==void 0||fe.color!==void 0&&oe.isWebGL2===!0)&&ut.update(Y,V,Jn),(Kn||xt.receiveShadow!==Y.receiveShadow)&&(xt.receiveShadow=Y.receiveShadow,ve.setValue(G,"receiveShadow",Y.receiveShadow)),$.isMeshGouraudMaterial&&$.envMap!==null&&(yi.envMap.value=Ot,yi.flipEnvMap.value=Ot.isCubeTexture&&Ot.isRenderTargetTexture===!1?-1:1),Kn&&(ve.setValue(G,"toneMappingExposure",b.toneMappingExposure),xt.needsLights&&Kr(yi,zn),bt&&$.fog===!0&&lt.refreshFogUniforms(yi,bt),lt.refreshMaterialUniforms(yi,$,U,j,Et),nr.upload(G,$r(xt),yi,ae)),$.isShaderMaterial&&$.uniformsNeedUpdate===!0&&(nr.upload(G,$r(xt),yi,ae),$.uniformsNeedUpdate=!1),$.isSpriteMaterial&&ve.setValue(G,"center",Y.center),ve.setValue(G,"modelViewMatrix",Y.modelViewMatrix),ve.setValue(G,"normalMatrix",Y.normalMatrix),ve.setValue(G,"modelMatrix",Y.matrixWorld),$.isShaderMaterial||$.isRawShaderMaterial){let hn=$.uniformsGroups;for(let is=0,jr=hn.length;is<jr;is++)if(oe.isWebGL2){let Mr=hn[is];wt.update(Mr,Jn),wt.bind(Mr,Jn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Jn}function Kr(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function ma(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return R},this.getActiveMipmapLevel=function(){return F},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,N,V){qt.get(T.texture).__webglTexture=N,qt.get(T.depthTexture).__webglTexture=V;let $=qt.get(T);$.__hasExternalTextures=!0,$.__autoAllocateDepthBuffer=V===void 0,$.__autoAllocateDepthBuffer||Bt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),$.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,N){let V=qt.get(T);V.__webglFramebuffer=N,V.__useDefaultFramebuffer=N===void 0},this.setRenderTarget=function(T,N=0,V=0){L=T,R=N,F=V;let $=!0,Y=null,bt=!1,Tt=!1;if(T){let Ot=qt.get(T);Ot.__useDefaultFramebuffer!==void 0?(It.bindFramebuffer(G.FRAMEBUFFER,null),$=!1):Ot.__webglFramebuffer===void 0?ae.setupRenderTarget(T):Ot.__hasExternalTextures&&ae.rebindTextures(T,qt.get(T.texture).__webglTexture,qt.get(T.depthTexture).__webglTexture);let ne=T.texture;(ne.isData3DTexture||ne.isDataArrayTexture||ne.isCompressedArrayTexture)&&(Tt=!0);let Zt=qt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Zt[N])?Y=Zt[N][V]:Y=Zt[N],bt=!0):oe.isWebGL2&&T.samples>0&&ae.useMultisampledRTT(T)===!1?Y=qt.get(T).__webglMultisampledFramebuffer:Array.isArray(Zt)?Y=Zt[V]:Y=Zt,w.copy(T.viewport),I.copy(T.scissor),et=T.scissorTest}else w.copy(st).multiplyScalar(U).floor(),I.copy(ct).multiplyScalar(U).floor(),et=_t;if(It.bindFramebuffer(G.FRAMEBUFFER,Y)&&oe.drawBuffers&&$&&It.drawBuffers(T,Y),It.viewport(w),It.scissor(I),It.setScissorTest(et),bt){let Ot=qt.get(T.texture);G.framebufferTexture2D(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,G.TEXTURE_CUBE_MAP_POSITIVE_X+N,Ot.__webglTexture,V)}else if(Tt){let Ot=qt.get(T.texture),ne=N||0;G.framebufferTextureLayer(G.FRAMEBUFFER,G.COLOR_ATTACHMENT0,Ot.__webglTexture,V||0,ne)}k=-1},this.readRenderTargetPixels=function(T,N,V,$,Y,bt,Tt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Nt=qt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&Tt!==void 0&&(Nt=Nt[Tt]),Nt){It.bindFramebuffer(G.FRAMEBUFFER,Nt);try{let Ot=T.texture,ne=Ot.format,Zt=Ot.type;if(ne!==ri&&zt.convert(ne)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Kt=Zt===Lr&&(Bt.has("EXT_color_buffer_half_float")||oe.isWebGL2&&Bt.has("EXT_color_buffer_float"));if(Zt!==Xi&&zt.convert(Zt)!==G.getParameter(G.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Zt===Ci&&(oe.isWebGL2||Bt.has("OES_texture_float")||Bt.has("WEBGL_color_buffer_float")))&&!Kt){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-$&&V>=0&&V<=T.height-Y&&G.readPixels(N,V,$,Y,zt.convert(ne),zt.convert(Zt),bt)}finally{let Ot=L!==null?qt.get(L).__webglFramebuffer:null;It.bindFramebuffer(G.FRAMEBUFFER,Ot)}}},this.copyFramebufferToTexture=function(T,N,V=0){let $=Math.pow(2,-V),Y=Math.floor(N.image.width*$),bt=Math.floor(N.image.height*$);ae.setTexture2D(N,0),G.copyTexSubImage2D(G.TEXTURE_2D,V,0,0,T.x,T.y,Y,bt),It.unbindTexture()},this.copyTextureToTexture=function(T,N,V,$=0){let Y=N.image.width,bt=N.image.height,Tt=zt.convert(V.format),Nt=zt.convert(V.type);ae.setTexture2D(V,0),G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,V.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,V.unpackAlignment),N.isDataTexture?G.texSubImage2D(G.TEXTURE_2D,$,T.x,T.y,Y,bt,Tt,Nt,N.image.data):N.isCompressedTexture?G.compressedTexSubImage2D(G.TEXTURE_2D,$,T.x,T.y,N.mipmaps[0].width,N.mipmaps[0].height,Tt,N.mipmaps[0].data):G.texSubImage2D(G.TEXTURE_2D,$,T.x,T.y,Tt,Nt,N.image),$===0&&V.generateMipmaps&&G.generateMipmap(G.TEXTURE_2D),It.unbindTexture()},this.copyTextureToTexture3D=function(T,N,V,$,Y=0){if(b.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let bt=Math.round(T.max.x-T.min.x),Tt=Math.round(T.max.y-T.min.y),Nt=T.max.z-T.min.z+1,Ot=zt.convert($.format),ne=zt.convert($.type),Zt;if($.isData3DTexture)ae.setTexture3D($,0),Zt=G.TEXTURE_3D;else if($.isDataArrayTexture||$.isCompressedArrayTexture)ae.setTexture2DArray($,0),Zt=G.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}G.pixelStorei(G.UNPACK_FLIP_Y_WEBGL,$.flipY),G.pixelStorei(G.UNPACK_PREMULTIPLY_ALPHA_WEBGL,$.premultiplyAlpha),G.pixelStorei(G.UNPACK_ALIGNMENT,$.unpackAlignment);let Kt=G.getParameter(G.UNPACK_ROW_LENGTH),He=G.getParameter(G.UNPACK_IMAGE_HEIGHT),Mn=G.getParameter(G.UNPACK_SKIP_PIXELS),qe=G.getParameter(G.UNPACK_SKIP_ROWS),Wn=G.getParameter(G.UNPACK_SKIP_IMAGES),ye=V.isCompressedTexture?V.mipmaps[Y]:V.image;G.pixelStorei(G.UNPACK_ROW_LENGTH,ye.width),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,ye.height),G.pixelStorei(G.UNPACK_SKIP_PIXELS,T.min.x),G.pixelStorei(G.UNPACK_SKIP_ROWS,T.min.y),G.pixelStorei(G.UNPACK_SKIP_IMAGES,T.min.z),V.isDataTexture||V.isData3DTexture?G.texSubImage3D(Zt,Y,N.x,N.y,N.z,bt,Tt,Nt,Ot,ne,ye.data):$.isCompressedArrayTexture?G.compressedTexSubImage3D(Zt,Y,N.x,N.y,N.z,bt,Tt,Nt,Ot,ye.data):G.texSubImage3D(Zt,Y,N.x,N.y,N.z,bt,Tt,Nt,Ot,ne,ye),G.pixelStorei(G.UNPACK_ROW_LENGTH,Kt),G.pixelStorei(G.UNPACK_IMAGE_HEIGHT,He),G.pixelStorei(G.UNPACK_SKIP_PIXELS,Mn),G.pixelStorei(G.UNPACK_SKIP_ROWS,qe),G.pixelStorei(G.UNPACK_SKIP_IMAGES,Wn),Y===0&&$.generateMipmaps&&G.generateMipmap(Zt),It.unbindTexture()},this.initTexture=function(T){T.isCubeTexture?ae.setTextureCube(T,0):T.isData3DTexture?ae.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?ae.setTexture2DArray(T,0):ae.setTexture2D(T,0),It.unbindTexture()},this.resetState=function(){R=0,F=0,L=null,It.reset(),At.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===Wl?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===oa?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},Al=class extends lr{};Al.prototype.isWebGL1Renderer=!0;var Ko=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Yt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},jo=class extends pn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new mi,this.environmentRotation=new mi,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Qo=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=al,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Yi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return du("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Yi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},bn=new H,Br=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyMatrix4(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.applyNormalMatrix(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)bn.fromBufferAttribute(this,e),bn.transformDirection(t),this.setXYZ(e,bn.x,bn.y,bn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=fi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=be(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=be(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=fi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=fi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=fi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=fi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=be(e,this.array),i=be(i,this.array),s=be(s,this.array),r=be(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new un(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},qn=class extends $i{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Yt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Zs,Rr=new H,$s=new H,Js=new H,Ks=new $t,Pr=new $t,Mu=new We,Co=new H,Dr=new H,Fo=new H,qh=new $t,Qa=new $t,Zh=new $t,ai=class extends pn{constructor(t=new qn){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new oi;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Qo(e,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new Br(i,3,0,!1)),Zs.setAttribute("uv",new Br(i,2,3,!1))}this.geometry=Zs,this.material=t,this.center=new $t(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),$s.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&$s.multiplyScalar(-Js.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;Ro(Co.set(-.5,-.5,0),Js,a,$s,s,r),Ro(Dr.set(.5,-.5,0),Js,a,$s,s,r),Ro(Fo.set(.5,.5,0),Js,a,$s,s,r),qh.set(0,0),Qa.set(1,0),Zh.set(1,1);let o=t.ray.intersectTriangle(Co,Dr,Fo,!1,Rr);if(o===null&&(Ro(Dr.set(-.5,.5,0),Js,a,$s,s,r),Qa.set(0,1),o=t.ray.intersectTriangle(Co,Fo,Dr,!1,Rr),o===null))return;let h=t.ray.origin.distanceTo(Rr);h<t.near||h>t.far||e.push({distance:h,point:Rr.clone(),uv:ms.getInterpolation(Rr,Co,Dr,Fo,qh,Qa,Zh,new $t),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ro(n,t,e,i,s,r){Ks.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(Pr.x=r*Ks.x-s*Ks.y,Pr.y=s*Ks.x+r*Ks.y):Pr.copy(Ks),n.copy(t),n.x+=Pr.x,n.y+=Pr.y,n.applyMatrix4(Mu)}var Zn=class extends kn{constructor(t,e,i,s,r,a,o,h,c){super(t,e,i,s,r,a,o,h,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Or=class n extends oi{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],h=[],c=[],u=[],d=t,f=(e-t)/s,m=new H,y=new $t;for(let v=0;v<=s;v++){for(let g=0;g<=i;g++){let p=r+g/i*a;m.x=d*Math.cos(p),m.y=d*Math.sin(p),h.push(m.x,m.y,m.z),c.push(0,0,1),y.x=(m.x/e+1)/2,y.y=(m.y/e+1)/2,u.push(y.x,y.y)}d+=f}for(let v=0;v<s;v++){let g=v*(i+1);for(let p=0;p<i;p++){let C=p+g,b=C,P=C+i+1,R=C+i+2,F=C+1;o.push(b,P,F),o.push(P,R,F)}}this.setIndex(o),this.setAttribute("position",new On(h,3)),this.setAttribute("normal",new On(c,3)),this.setAttribute("uv",new On(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var li=class extends $i{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Yt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Yt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=cu,this.normalScale=new $t(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new mi,this.combine=Gl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function Po(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function zx(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var cr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let h=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===h)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Tl=class extends cr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:nh,endingEnd:nh}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],h=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case ih:r=t,o=2*e-i;break;case sh:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(h===void 0)switch(this.getSettings_().endingEnd){case ih:a=t,h=2*i-e;break;case sh:a=1,h=i+s[1]-s[0];break;default:a=t-1,h=e}let c=(i-e)*.5,u=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(h-i),this._offsetPrev=r*u,this._offsetNext=a*u}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=this._offsetPrev,d=this._offsetNext,f=this._weightPrev,m=this._weightNext,y=(i-e)/(s-e),v=y*y,g=v*y,p=-f*g+2*f*v-f*y,C=(1+f)*g+(-1.5-2*f)*v+(-.5+f)*y+1,b=(-1-m)*g+(1.5+m)*v+.5*y,P=m*g-m*v;for(let R=0;R!==o;++R)r[R]=p*a[u+R]+C*a[c+R]+b*a[h+R]+P*a[d+R];return r}},Cl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=t*o,c=h-o,u=(i-e)/(s-e),d=1-u;for(let f=0;f!==o;++f)r[f]=a[c+f]*d+a[h+f]*u;return r}},Fl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},ci=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Po(e,this.TimeBufferType),this.values=Po(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Po(t.times,Array),values:Po(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new Fl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Tl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Io:e=this.InterpolantFactoryMethodDiscrete;break;case Lo:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Io;case this.InterpolantFactoryMethodLinear:return Lo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let h=i[o];if(typeof h=="number"&&isNaN(h)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,h),t=!1;break}if(a!==null&&a>h){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,h,a),t=!1;break}a=h}if(s!==void 0&&zx(s))for(let o=0,h=s.length;o!==h;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let h=!1,c=t[o],u=t[o+1];if(c!==u&&(o!==1||c!==t[0]))if(s)h=!0;else{let d=o*i,f=d-i,m=d+i;for(let y=0;y!==i;++y){let v=e[d+y];if(v!==e[f+y]||v!==e[m+y]){h=!0;break}}}if(h){if(o!==a){t[a]=t[o];let d=o*i,f=a*i;for(let m=0;m!==i;++m)e[f+m]=e[d+m]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,h=a*i,c=0;c!==i;++c)e[h+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=Lo;var ys=class extends ci{};ys.prototype.ValueTypeName="bool";ys.prototype.ValueBufferType=Array;ys.prototype.DefaultInterpolation=Io;ys.prototype.InterpolantFactoryMethodLinear=void 0;ys.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends ci{};Rl.prototype.ValueTypeName="color";var Pl=class extends ci{};Pl.prototype.ValueTypeName="number";var Dl=class extends cr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,h=(i-e)/(s-e),c=t*o;for(let u=c+o;c!==u;c+=4)pi.slerpFlat(r,0,a,c-o,a,c,h);return r}},kr=class extends ci{InterpolantFactoryMethodLinear(t){return new Dl(this.times,this.values,this.getValueSize(),t)}};kr.prototype.ValueTypeName="quaternion";kr.prototype.DefaultInterpolation=Lo;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var vs=class extends ci{};vs.prototype.ValueTypeName="string";vs.prototype.ValueBufferType=Array;vs.prototype.DefaultInterpolation=Io;vs.prototype.InterpolantFactoryMethodLinear=void 0;vs.prototype.InterpolantFactoryMethodSmooth=void 0;var Il=class extends ci{};Il.prototype.ValueTypeName="vector";var Ll=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,h,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(u){o++,r===!1&&s.onStart!==void 0&&s.onStart(u,a,o),r=!0},this.itemEnd=function(u){a++,s.onProgress!==void 0&&s.onProgress(u,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(u){s.onError!==void 0&&s.onError(u)},this.resolveURL=function(u){return h?h(u):u},this.setURLModifier=function(u){return h=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){let d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,f=c.length;d<f;d+=2){let m=c[d],y=c[d+1];if(m.global&&(m.lastIndex=0),m.test(u))return y}return null}}},Nx=new Ll,zl=class{constructor(t){this.manager=t!==void 0?t:Nx,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};zl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ta=class extends pn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Yt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},ea=class extends ta{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Yt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},tl=new We,$h=new H,Jh=new H,Nl=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new $t(512,512),this.map=null,this.mapPass=null,this.matrix=new We,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ur,this._frameExtents=new $t(1,1),this._viewportCount=1,this._viewports=[new an(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;$h.setFromMatrixPosition(t.matrixWorld),e.position.copy($h),Jh.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Jh),e.updateMatrixWorld(),tl.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tl),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(tl)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var Ul=class extends Nl{constructor(){super(new Zo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},na=class extends ta{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(pn.DEFAULT_UP),this.updateMatrix(),this.target=new pn,this.shadow=new Ul}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var ia=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Kh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=Kh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function Kh(){return(typeof performance=="undefined"?Date:performance).now()}var Yl="\\[\\]\\.:\\/",Ux=new RegExp("["+Yl+"]","g"),ql="[^"+Yl+"]",Bx="[^"+Yl.replace("\\.","")+"]",Ox=/((?:WC+[\/:])*)/.source.replace("WC",ql),kx=/(WCOD+)?/.source.replace("WCOD",Bx),Hx=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ql),Gx=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ql),Vx=new RegExp("^"+Ox+kx+Hx+Gx+"$"),Wx=["material","materials","bones","map"],Bl=class{constructor(t,e,i){let s=i||ke.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},ke=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Ux,"")}static parseTrackName(t){let e=Vx.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Wx.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let h=i(o.children);if(h)return h}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let h=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}h=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(h=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(h=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[h],this.setValue=this.SetterByBindingTypeAndVersioning[h][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ke.Composite=Bl;ke.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ke.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ke.prototype.GetterByBindingType=[ke.prototype._getValue_direct,ke.prototype._getValue_array,ke.prototype._getValue_arrayElement,ke.prototype._getValue_toArray];ke.prototype.SetterByBindingTypeAndVersioning=[[ke.prototype._setValue_direct,ke.prototype._setValue_direct_setNeedsUpdate,ke.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_array,ke.prototype._setValue_array_setNeedsUpdate,ke.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_arrayElement,ke.prototype._setValue_arrayElement_setNeedsUpdate,ke.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ke.prototype._setValue_fromArray,ke.prototype._setValue_fromArray_setNeedsUpdate,ke.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var I1=new Float32Array(1);var jh=new We,sa=class{constructor(t,e,i=0,s=1/0){this.ray=new Vo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new Nr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return jh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(jh),this}intersectObject(t,e=!0,i=[]){return Ol(t,this,i,e),i.sort(Qh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)Ol(t[s],this,i,e);return i.sort(Qh),i}};function Qh(n,t){return n.distance-t.distance}function Ol(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)Ol(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:kl}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=kl);function bu(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,h=new oi,c=0;for(let u=0;u<n.length;++u){let d=n[u],f=0;if(e!==(d.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in d.attributes){if(!i.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;r[m]===void 0&&(r[m]=[]),r[m].push(d.attributes[m]),f++}if(f!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(o!==d.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in d.morphAttributes){if(!s.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;a[m]===void 0&&(a[m]=[]),a[m].push(d.morphAttributes[m])}if(t){let m;if(e)m=d.index.count;else if(d.attributes.position!==void 0)m=d.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;h.addGroup(c,m,u),c+=m}}if(e){let u=0,d=[];for(let f=0;f<n.length;++f){let m=n[f].index;for(let y=0;y<m.count;++y)d.push(m.getX(y)+u);u+=n[f].attributes.position.count}h.setIndex(d)}for(let u in r){let d=Eu(r[u]);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;h.setAttribute(u,d)}for(let u in a){let d=a[u][0].length;if(d===0)break;h.morphAttributes=h.morphAttributes||{},h.morphAttributes[u]=[];for(let f=0;f<d;++f){let m=[];for(let v=0;v<a[u].length;++v)m.push(a[u][v][f]);let y=Eu(m);if(!y)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;h.morphAttributes[u].push(y)}}return h}function Eu(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let u=n[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=u.normalized),i!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=u.gpuType),s!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=u.count*e}let a=new t(r),o=new un(a,e,i),h=0;for(let c=0;c<n.length;++c){let u=n[c];if(u.isInterleavedBufferAttribute){let d=h/e;for(let f=0,m=u.count;f<m;f++)for(let y=0;y<e;y++){let v=u.getComponent(f,y);o.setComponent(f+d,y,v)}}else a.set(u.array,h);h+=u.count*e}return s!==void 0&&(o.gpuType=s),o}var Xx=1/16;function Ms(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function ur(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Pi={};function Yx(){return Pi.solid||(Pi.solid=new li({vertexColors:!0})),Pi.solid}function qx(){return Pi.glass||(Pi.glass=new li({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Pi.glass}function Zx(){return Pi.glow||(Pi.glow=new Yn({vertexColors:!0})),Pi.glow}var ca=new Yt;function mn(n,{scale:t=Xx,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=Ms(e),a={solid:[],glass:[],glow:[]};for(let h of n){if(!h)continue;let[c,u,d,f,m,y,v,g]=h;if(f<=0||m<=0||y<=0)continue;let p=new An(f*t,m*t,y*t);p.translate(c*t,(u+m/2)*t,d*t),ca.set(v);let C=1+(r()*2-1)*i,b=p.attributes.position.count,P=new Float32Array(b*3);for(let R=0;R<b;R++)P[R*3]=Math.min(1,ca.r*C),P[R*3+1]=Math.min(1,ca.g*C),P[R*3+2]=Math.min(1,ca.b*C);p.setAttribute("color",new un(P,3)),a[g&&a[g]?g:"solid"].push(p)}let o=new Te;for(let[h,c]of Object.entries(a)){if(!c.length)continue;let u=bu(c);c.forEach(m=>m.dispose());let d=h==="glass"?qx():h==="glow"?Zx():Yx(),f=new Ne(u,d);f.castShadow=s&&h!=="glass",f.receiveShadow=s,o.add(f)}return o}function Su(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,h,c,u,d,f]=a;t=Math.min(t,o-u/2),e=Math.max(e,o+u/2),s=Math.min(s,c-f/2),r=Math.max(r,c+f/2),i=Math.max(i,h+d)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var hi="#B9784A",Ce="#8A5634",wu="#D9A066",Pt="#FFFFFF",Hn="#F2EEE8",Qt="#2B1E3A";function ln(n,t,e,i,s,r,a=1){let o=[];for(let h=0;h<i;h+=a){let c=Math.round(Math.sqrt(Math.max(.25,i*i-(h+.5)*(h+.5))));o.push([n,t,e+h+a/2,c*2,s,a,r]),o.push([n,t,e-h-a/2,c*2,s,a,r])}return o}function Es(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let h=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,h*2,1,i,s]),a.push([n,t-o-1,r+i/2,h*2,1,i,s])}return a}var $l={bed:()=>[[0,0,0,22,4,34,hi],[-10,0,-16,2,2,2,Ce],[10,0,-16,2,2,2,Ce],[-10,0,16,2,2,2,Ce],[10,0,16,2,2,2,Ce],[0,4,0,20,4,32,Pt],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,hi],[0,16,-17.5,18,2,2.4,wu],[0,0,17.5,22,10,2,hi]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,Qt],[-2,11,3.6,1,1.2,.4,Qt],[2,11,3.6,1,1.2,.4,Qt],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,hi],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Pt]],clock:()=>[...Es(0,0,6,1.5,Ce),...Es(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,Qt],[1.2,-.5,2.5,3.4,1,.4,Qt],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,Qt],[4.5,-.5,2.2,1,1,.4,Qt],[-4.5,-.5,2.2,1,1,.4,Qt]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,Hn],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,Hn],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,Hn],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Ce],[0,0,0,12,2,6,Ce],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,Qt],[0,16,1,2.4,13,1.6,Ce],[0,29,1,3.4,4,1.8,Qt],[0,3,2.6,4,1,.5,Ce],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,Qt],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Pt],[3.5,0,-6,2.5,9,2.5,Pt],[-3.5,0,6,2.5,9,2.5,Pt],[3.5,0,6,2.5,9,2.5,Pt],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Pt],[0,13,8.5,6,9,5,Pt],[0,18,11.5,6,6,9,Pt],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,Qt],[3.1,21,13,.4,1.5,1.5,Qt],[-2,24,10,1.5,2.5,1.5,Pt],[2,24,10,1.5,2.5,1.5,Pt],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Ce],[4.5,0,-4.5,1.5,8,1.5,Ce],[-4.5,0,4.5,1.5,8,1.5,Ce],[4.5,0,4.5,1.5,8,1.5,Ce],[0,8,0,11,1.5,11,hi],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Ce],[4.5,9.5,-4.8,1.5,10,1.5,Ce],[0,15,-4.8,9,4,1.2,hi]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Pt],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Pt],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Pt],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...ln(0,0,0,6,1.2,"#E0A458"),...ln(0,1.2,0,5,.5,"#E8473C"),...ln(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Pt],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Pt],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Pt],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Pt]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,Qt],[0,6.6,0,.8,.6,.8,Qt],[2.5,5.6,-1,.8,1,.8,Qt],[1,5,2.8,.8,.8,.8,Qt],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Pt],...Es(0,13.5,4.5,1.4,"#FF5C9A",-.7),...Es(0,13.5,3.2,1.6,"#FFD43B",-.8),...Es(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,Qt],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Ce],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,hi],[-6.5,1.5,4.6,11,4,.4,Ce],[6.5,1.5,4.6,11,4,.4,Ce],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Pt,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Pt],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,Qt]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Ce],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Pt],[-14,-7,1.5,4,3,2,Pt],[12,-8,1.5,6,3,2,Pt],[14,-7,1.5,4,3,2,Pt]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>Zl({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>Zl({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Pt],[0,4,-7.5,32,7,2,Pt],[0,4,7.5,32,7,2,Pt],[-15,4,0,2,7,13,Pt],[15,4,0,2,7,13,Pt],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Pt],[0,6,1.5,10,2,11,Hn],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Pt],[0,18,-5,12,1.4,5,Hn],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...Es(0,0,8,1,"#C9A227"),...Es(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Pt,"glow"],[-1,4,1.5,1,1,.2,Pt,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,Qt],[2.6,7,3.5,.4,1.2,1.2,Qt],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Pt],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Pt],[5,0,1,2,1,6,Pt],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Pt],[0,8,0,1.6,1.4,1.6,Pt],[0,9.4,0,1,1.6,1,Pt],[1,10.4,0,2.4,.8,1,Pt]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Pt],[3,7,5.6,1.5,1.5,.3,Pt],[0,11,0,2,.3,2,Pt],[5.6,7.5,1,.3,1.5,2,Pt],[-5.6,7.5,-2,.3,1.5,2,Pt]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...ln(0,e,0,i,1,Pt,.5))}return n.push([0,3,3.95,2.4,2,.4,Qt],[3.95,3,0,.4,2,2.4,Qt],[0,3,-3.95,2.4,2,.4,Qt],[-3.95,3,0,.4,2,2.4,Qt],[0,7.8,0,2.4,.4,2.4,Qt],[2.6,5.6,2.6,1.4,1.2,1.4,Qt],[-2.6,5.6,-2.6,1.4,1.2,1.4,Qt],[2.6,1.2,-2.6,1.4,1.2,1.4,Qt],[-2.6,1.2,2.6,1.4,1.2,1.4,Qt]),n},butterfly:()=>[[0,-1,0,1,1,6,Qt],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,Qt],[.7,0,-3.5,.3,.3,2,Qt]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,Qt],[0,-2.1,1.8,4.2,4.2,1,Qt],[0,-1.5,-3.8,3,3,2,Qt],[-.8,-.5,-4.85,.5,.8,.3,Pt],[.8,-.5,-4.85,.5,.8,.3,Pt],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,Qt]],bunny:()=>Zl({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Pt],[20,0,6,2,20,2,Pt],[0,18,6,42,2,2,Pt],[-20,0,-7,1.4,19,1.4,Hn],[20,0,-7,1.4,19,1.4,Hn],[0,18,-7,40,1.4,1.4,Hn],[-20,18,0,1.4,1.4,14,Hn],[20,18,0,1.4,1.4,14,Hn],[0,0,-7,40,.8,1.4,Hn],[-20,0,0,1.4,.8,14,Hn],[20,0,0,1.4,.8,14,Hn],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Pt],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,h=3.6-r*.6;for(let c of[-h,0,h])s.push([c,a,6.5-h,.3,o,.3,t],[c,a,6.5+h,.3,o,.3,t],[-h,a,6.5+c,.3,o,.3,t],[h,a,6.5+c,.3,o,.3,t]);s.push([0,a,6.5-h,2*h,.3,.3,t],[0,a,6.5+h,2*h,.3,.3,t],[-h,a,6.5,.3,.3,2*h,t],[h,a,6.5,.3,.3,2*h,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,Qt],[8,0,3,.5,6.1,6.2,Qt],[8,0,3,6.2,6.1,.5,Qt]),s},fountain:()=>[...ln(0,0,0,16,2,"#A9B1BC"),...ln(0,2,0,16,3,"#C0C7D1"),...ln(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...ln(0,13,0,7,2,"#C0C7D1"),...ln(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Ce],[15,0,13,16,2,12,Ce],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Ce],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Ce]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...ln(0,0,0,8,3,"#FF8A3D"),...ln(0,3,0,7,3,"#FF8A3D"),...ln(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...ln(0,0,0,20,.6,"#5CC0F7"),...ln(0,.6,0,15,.3,"#BDE7FF"),...ln(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...ln(-7,0,-6,9,.6,"#FF4F7B"),...ln(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...ln(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,hi],[0,4,7.8,13,3.5,.6,Ce],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,hi],[0,15.4,0,50,.3,28,Pt],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Ce])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Ce],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,hi])],sink:()=>[[0,0,0,52,15,17,Pt],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]],desk:()=>[[0,11,0,30,1.6,16,"#E8E2D8"],[0,12.6,0,29,.3,15,"#F7F4EE"],[-13.5,0,0,2,11,14,"#B8B2A8"],[13.5,0,0,2,11,14,"#B8B2A8"],[0,4,-6.5,25,7,1,"#CFC8BC"],[9,7,1,8,4,12,"#D8D1C5"],[9,8.6,7.1,3,.8,.4,"#8A8172"]],pc:()=>[[0,0,-3,5,.8,4,"#3A3A44"],[0,.8,-3.5,1.4,4,1.2,"#3A3A44"],[0,3.6,-3.2,15,9.5,1.3,"#26262E"],[0,4.2,-2.5,13.6,8.3,.2,"#5EC8FF","glow"],[-3,9.4,-2.3,6,1.2,.2,Pt,"glow"],[-2,7.4,-2.3,8,.9,.2,"#FFD43B","glow"],[-3.5,5.4,-2.3,4.5,1.2,.2,"#7ED957","glow"],[2.5,5.4,-2.3,4,1.2,.2,"#FF8FB1","glow"],[0,0,3.2,12,.7,3.6,"#E4E4EA"],[0,.7,3.2,11,.2,3,"#B9B9C4"],[8.6,0,3.4,1.8,.7,2.6,"#E4E4EA"]],ochair:()=>[[0,0,0,11,1,1.6,"#30303A"],[0,0,0,1.6,1,11,"#30303A"],[0,1,0,1.6,7,1.6,"#6B6B78"],[0,8,.5,11,2.2,11,"#3F5BD9"],[0,9.2,-5.2,1.6,2.5,1.2,"#6B6B78"],[0,11,-5.4,10,10,1.8,"#3F5BD9"],[0,12,-4.5,8,7,.4,"#5873F0"],[-5.8,10,1,1,3.5,1,"#30303A"],[5.8,10,1,1,3.5,1,"#30303A"],[-5.8,13,0,1.6,.8,7,"#30303A"],[5.8,13,0,1.6,.8,7,"#30303A"]],reception:()=>[[0,0,0,44,15,11,"#8E6CFF"],[0,15,0,46,1.2,13,"#F7F4EE"],[0,4,5.6,40,2,.4,"#FFD43B"],[-14,16.2,0,6,2,4,"#FFD43B"],[12,16.2,-1,4,6,1,"#26262E"],[12,16.6,-.4,3.4,5,.2,"#5EC8FF","glow"]],shelf:()=>[[0,0,0,26,30,8,hi],[0,0,3.9,23,28,.4,Ce],...[2,10,18].flatMap((n,t)=>[[0,n+6.6,3.5,23,.8,7,wu],...[-9,-5.5,-2,2,5.5,9].map((e,i)=>[e,n,3.2,2.6,6-(i+t)%3,6,["#FF5A5F","#3FA9F5","#FFD43B","#2EC27E","#8E6CFF","#FF9F43"][(i+t*2)%6]])])],cooler:()=>[[0,0,0,9,15,9,"#F2EEE8"],[0,10,4.6,5,3,.4,"#C0C7D1"],[-1.5,8,4.8,1.2,1.2,.8,"#3FA9F5"],[1.5,8,4.8,1.2,1.2,.8,"#FF5A5F"],[0,15,0,7,9,7,"#9FD8F5","glow"],[0,24,0,3,1.5,3,"#3FA9F5"]]};function Zl({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":Qt],[-2,8.6,6.55,1,1.4,.4,Qt],[2,8.6,6.55,1,1.4,.4,Qt]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var gn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},desk:{surface:12.9/16},pc:{small:!0},reception:{surface:16.2/16},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},Au={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},ochair:{y:10.2,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]],kind:"piano"},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var ue={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},ge="#2B1E3A",we="#FFFFFF",Ee="#FFD43B",Hr="#E8B800",$x="rgba(255,120,160,0.55)",Jx={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function ha(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,h)=>{Jx[o].forEach((c,u)=>{c.split("").forEach((d,f)=>{d==="1"&&r.push([-a/2+(h*4+f+.5)*s,i+(4-u)*s,e,s,s,.3,t])})})}),r}var xi=(n,t,e,i=Ee,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Kx(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function jx(n,t,e){let i=(r,a,o=1,h=1)=>n.fillRect(r,a,o,h);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||ge;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=we,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=$x,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=ge,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var ie=n=>n,Jl={boni:ie({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:ie({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,Ee]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:ie({skin:ue.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,we],[-1,5,2.6,1,1,.3,we],[1,5,2.6,1,1,.3,we]),n.head.push(...xi(3.5,8.5,5.5))}}),noam:ie({skin:ue.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...xi(0,3,2.6))}}),pitzi:ie({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:ie({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:ie({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,Ee])}}),lola:ie({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:ie({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:ie({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:ie({skin:ue.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...xi(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:ie({skin:ue.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,Ee])}}),astro:ie({skin:ue.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>Fu(n,"#FF5A5F")}),astro_g:ie({skin:ue.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>Fu(n,"#8E6CFF")}),goli:ie({skin:ue.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:we,shoes:ge,extra:n=>{n.body.push(...ha("10",we,2.65)),n.root.push(...Tu(6,0,4))}}),goli_g:ie({skin:ue.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:we,shoes:ge,extra:n=>{n.body.push(...ha("10",we,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...Tu(6,0,4))}}),sali:ie({skin:ue.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:we,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...ha("7",we,2.65)),n.armR.push(...Cu(0,-13.5,0))}}),sali_g:ie({skin:ue.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:we,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...ha("7",we,2.65)),n.armR.push(...Cu(0,-13.5,0))}}),ginga:ie({skin:ue.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:ue.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,Ee],[2,-2,2.8,1,2.5,.6,Ee])}}),ginga_g:ie({skin:ue.tan,hair:"#2B1E14",style:"ponytail",shirt:Ee,pants:"#F4F4F8",shoes:ue.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:ie({skin:ue.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:ge,fringe:!1,extra:n=>Ru(n,"#FF5A5F")}),turbo_g:ie({skin:ue.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:ge,extra:n=>Ru(n,"#FF5C9A")}),ninja:ie({skin:ue.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:ue.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>Pu(n,Ee)}),ninja_g:ie({skin:ue.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:ue.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>Pu(n,we)}),wizard_b:ie({skin:ue.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:ge,extra:n=>Du(n,"#2F7BD6")}),wizard_g:ie({skin:ue.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:ge,extra:n=>Du(n,"#8E6CFF")}),dancer_b:ie({skin:ue.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:we,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,Ee])}}),dancer_g:ie({skin:ue.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:ie({skin:ue.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Iu(n)}),builder_g:ie({skin:ue.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>Iu(n)}),teacher_b:ie({skin:ue.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:ge,glasses:ge,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,we])}}),teacher_g:ie({skin:ue.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:ge,glasses:ge,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,we]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,we])}}),police_b:ie({skin:ue.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:ge,fringe:!1,extra:n=>Lu(n)}),police_g:ie({skin:ue.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:ge,fringe:!1,extra:n=>Lu(n)}),fire_b:ie({skin:ue.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:ge,fringe:!1,extra:n=>zu(n)}),fire_g:ie({skin:ue.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:ge,fringe:!1,extra:n=>zu(n)}),manager_b:ie({skin:ue.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:ge,extra:n=>Nu(n)}),manager_g:ie({skin:ue.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:ge,extra:n=>Nu(n)}),pilot_b:ie({skin:ue.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:ge,fringe:!1,extra:n=>Uu(n)}),pilot_g:ie({skin:ue.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:ge,fringe:!1,extra:n=>Uu(n)}),soldier_b:ie({skin:ue.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Bu(n)}),soldier_g:ie({skin:ue.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>Bu(n)})};function Tu(n,t,e){return[[n,t,e,4.4,4.4,4.4,we],[n,t+1.4,e+2.25,1.6,1.6,.2,ge],[n+2.25,t+1.4,e,.2,1.6,1.6,ge],[n,t+4.45,e,1.6,.2,1.6,ge]]}function Cu(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,ge],[n,t,e,.4,5.1,5.1,ge]]}function Fu(n,t){n.head.push([0,10,0,12.4,1.6,12.4,we],[0,-.6,-6,12.4,10.6,1,we],[6,-.6,0,1,10.6,12.4,we],[-6,-.6,0,1,10.6,12.4,we],[0,-.6,6,12.4,1,1,we],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...xi(0,3.8,2.8,Ee,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function Ru(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,Ee],[5.9,3,1,.4,3,1,Ee]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function Pu(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function Du(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...xi(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...xi(-2,4,2.6,Ee,.6),...xi(2,1,2.6,Ee,.6),...xi(-1,-3,3.1,Ee,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...xi(0,-9,1.5,Ee,.7))}function Iu(n){n.head.push([0,8.5,0,11.2,3.2,11.2,Ee],[0,8.5,.6,12.4,.8,12.4,Ee],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,we],[0,5,2.6,9.2,1,.3,we]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function Lu(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,ge],[0,9.5,5.6,1.6,1.6,.4,Ee]),n.body.push([0,0,0,9.4,1.2,5.4,ge],[-2.4,5,2.6,1.4,1.4,.3,Ee],...xi(2,4.5,2.6,Ee,.5))}function zu(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,Ee]),n.body.push([0,1.5,0,9.4,1,5.4,Ee],[0,4.5,0,9.4,1,5.4,Ee]),n.armL.push([0,-4,0,3.4,1,3.6,Ee]),n.armR.push([0,-4,0,3.4,1,3.6,Ee]),n.legL.push([0,-3.5,0,4,.8,4.6,Ee]),n.legR.push([0,-3.5,0,4,.8,4.6,Ee])}function Nu(n){n.body.push([0,4,2.55,3,4,.3,we],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function Uu(n){n.head.push([0,8.5,0,11,3,11,we],[0,8.5,6,9,.8,2.6,ge],[0,8.4,0,11.1,.8,11.1,ge],[0,9.5,5.6,2.4,1.4,.4,Hr]),n.body.push([0,3,2.6,1,4,.3,Hr],[-2.4,5.5,2.6,2,.8,.3,Hr]),n.armL.push([0,-6,0,3.4,.8,3.6,Hr]),n.armR.push([0,-6,0,3.4,.8,3.6,Hr])}function Bu(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,Ee]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function Qx(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,we])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,ge]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,ge],[.8,4.2,4.95,.6,.8,.2,ge],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var Ou=Object.keys(Jl);function Kl(n,{shadows:t=!0}={}){let e=Jl[n]||Jl.boni,i=_e({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Kx(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[L,k]of[[s.armL,1],[s.armR,-1]])L.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let L of[s.legL,s.legR])L.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&Qx(i,s),i.extra&&i.extra(s);let a=ur(n),o=(L,k)=>mn(L,{seed:a+k,jitter:.035,shadows:t}),h=new Te,c=1/16,u=(L,k,tt,w,I)=>{let et=new Te;return et.position.set(k*c,tt*c,w*c),et.add(o(L,I)),h.add(et),et},d=u(s.legL,2.1,7,0,1),f=u(s.legR,-2.1,7,0,2),m=u(s.body,0,7,0,3),y=u(s.head,0,15,0,4),v=u(s.armL,6,14.5,0,5),g=u(s.armR,-6,14.5,0,6);s.root.length&&h.add(o(s.root,7));let p=document.createElement("canvas");p.width=20,p.height=20;let C=p.getContext("2d"),b=new Zn(p);b.magFilter=Je,b.minFilter=Je,b.colorSpace=Ke;let P=new Ne(new ar(10*c,10*c),new li({map:b}));P.position.set(0,5*c,5.02*c),y.add(P);let R="",F=L=>{L!==R&&(R=L,jx(C,i,L),b.needsUpdate=!0)};return F("happy"),{id:n,root:h,head:y,body:m,armL:v,armR:g,legL:d,legR:f,setMood:F,height:25*c}}function jl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,h=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=h,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var ku={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var Vr=ku.layouts,Ql=n=>Vr.find(t=>t.id===n)||Vr[0];function e1(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),Ql(n)}var Hu=e1();function n1(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:Hu.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||Hu.id,n.street=!0,n)}var yn=n1(),ua=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),i1=7;function s1(n){let t=ua(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!yn.street)return n;let s=(u,d)=>({x:i-d,z:u}),r=n.rooms.map(u=>{let d=s(u.x0,u.z0),f=s(u.x1,u.z1);return De(_e({},u),{x0:Math.min(d.x,f.x),x1:Math.max(d.x,f.x),z0:Math.min(d.z,f.z),z1:Math.max(d.z,f.z)})}),a=n.doors.map(u=>u.axis==="x"?De(_e({},u),{axis:"z",c:u.c,p:i-u.p}):De(_e({},u),{axis:"x",c:i-u.c,p:u.p})),o={N:"E",S:"W",W:"N",E:"S"},h={};Object.entries(n.windows||{}).forEach(([u,d])=>{let f=u[0],m=u.slice(1),y=o[m],v=g=>m==="W"||m==="E"?i-g:g;h[f+y]=Array.isArray(d)?d.map(v):v(d)});let c={to:s,back:(u,d)=>({x:d,z:i-u}),rot:3};return De(_e({},n),{rooms:r,doors:a,windows:h,turn:c})}var tc=ua(Ql(yn.houses[0].layout).rooms).z1,Wu=tc,Ct=[],Xe=[],_n={},Ue=[];{let n=0;yn.houses.forEach((t,e)=>{let i=s1(Ql(e===0?yn.houses[0].layout:t.layout)),s=ua(i.rooms),r=e===0?0:n+i1-s.x0,a=tc-s.z1,o=e*5;i.rooms.forEach((c,u)=>Ct.push({x0:c.x0+r,x1:c.x1+r,z0:c.z0+a,z1:c.z1+a,garden:!!c.garden,kind:u,house:e})),i.doors.forEach(c=>Xe.push({a:c.a+o,b:c.b+o,axis:c.axis,c:c.c+(c.axis==="x"?r:a),p:c.p+(c.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([c,u])=>{let d=Number(c[0]),f=c.slice(1),m=f==="N"||f==="S"?r:a;_n[`${d+o}${f}`]=Array.isArray(u)?u.map(y=>y+m):u+m});let h={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Ue.push(De(_e(De(_e({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),h),{garden:o+i.rooms.findIndex(c=>c.garden)})),n=Math.max(n,h.x1)})}var vn=yn.street?Ct.length:-1,Rt={roads:[],lines:[],blocks:{},buildings:[],park:-1,goods:[]},r1=[["pasta","\u{1F35D}","pasta",16],["rice","\u{1F35A}","rice",15],["bread","\u{1F35E}","bread",14],["cheese","\u{1F9C0}","cheese",22],["eggs","\u{1F95A}","eggs",20],["milk","\u{1F95B}","milk",12],["apple","\u{1F34E}","apple",5],["banana","\u{1F34C}","banana",4],["orange","\u{1F34A}","orange",5],["pear","\u{1F350}","pear",6],["peach","\u{1F351}","peach",7],["mango","\u{1F96D}","mango",9],["kiwi","\u{1F95D}","kiwi",4],["lemon","\u{1F34B}","lemon",3],["avocado","\u{1F951}","avocado",8],["carrot","\u{1F955}","carrot",3],["tomato","\u{1F345}","tomato",4],["cucumber","\u{1F952}","cucumber",3],["potato","\u{1F954}","potato",4],["pepper","\u{1FAD1}","pepper",6],["onion","\u{1F9C5}","onion",3]].map(([n,t,e,i])=>({id:n,emoji:t,en:e,price:i,tag:i+" \u20AA"})),o1={pasta:"#F2C14E",rice:"#FFFFFF",bread:"#C98A55",cheese:"#FFD43B",eggs:"#F3E2C3",milk:"#EAF4FF",apple:"#E53935",banana:"#FFE135",orange:"#FB8C00",pear:"#C0CA33",peach:"#FFAB91",mango:"#FFB300",kiwi:"#7CB342",lemon:"#FFF176",avocado:"#558B2F",carrot:"#FF7043",tomato:"#E53935",cucumber:"#43A047",potato:"#BCAAA4",pepper:"#66BB6A",onion:"#D7B899"},Wr=-2,ws=-3,Ss=[];if(yn.street){let n=tc,t=9,e=Math.max(...Ue.map(W=>W.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,h=n+101,c=(W,Z,st,ct,_t)=>(Ct.push({x0:Z,x1:ct,z0:st,z1:_t,garden:!0,street:!0,kind:-1,house:-1,name:W}),Rt.roads.push(Ct.length-1),Ct.length-1),u=c("top",i,n,s,n+t);for(let W of Ue){let Z=Ct[W.garden];Xe.push({a:W.garden,b:u,axis:"z",c:n,p:Math.round((Z.x0+Z.x1)/2),gate:!0})}let d=c("left",i,n+t,i+t,a),f=c("left",i,a+t,i+t,o),m=c("right",s-t,n+t,s,a),y=c("right",s-t,a+t,s,o),v=c("mid",r,n+t,r+t,a),g=c("mid",r,a+t,r+t,o),p=c("cross",i-12,a,s+12,a+t),C=c("bottom",i,o,s,o+t),b=c("mid",r,o+t,r+t,h),P=(W,Z,st,ct,_t,Ht=t)=>Xe.push({a:W,b:Z,axis:st,c:ct,p:_t,w:Ht});for(let[W,Z,st]of[[u,d,i],[u,v,r],[u,m,s-t]])P(W,Z,"z",n+t,st+t/2);for(let[W,Z,st]of[[d,p,i],[v,p,r],[m,p,s-t]])P(W,Z,"z",a,st+t/2);for(let[W,Z,st]of[[p,f,i],[p,g,r],[p,y,s-t]])P(W,Z,"z",a+t,st+t/2);for(let[W,Z,st]of[[f,C,i],[g,C,r],[y,C,s-t]])P(W,Z,"z",o,st+t/2);P(C,b,"z",o+t,r+t/2);let R={x0:i+t,x1:r,z0:n+t,z1:a};Ct.push(De(_e({},R),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let F=Ct.length-1;Rt.park=F;let L=Math.round((R.x0+R.x1)/2),k=Math.round((R.z0+R.z1)/2);P(F,u,"z",R.z0,L,2.6),P(F,p,"z",R.z1,L,2.6),P(F,d,"x",R.x0,k,2.6),P(F,v,"x",R.x1,k,2.6);let tt=(R.z0+R.z1)/2-.9-1.2,w={x0:R.x0+4,x1:R.x0+12,z0:tt-8,z1:tt},I={x0:R.x1-11,x1:R.x1-4,z0:tt-6,z1:tt};Ss.push(w,I),Rt.pond=w,Rt.play=I,Rt.trees=[[R.x0+2.5,R.z0+2.5],[R.x1-2.5,R.z0+2.5],[R.x0+2.5,R.z1-2.5],[R.x1-2.5,R.z1-2.5],[R.x0+16,R.z0+4],[R.x0+18,R.z1-4]];for(let[W,Z]of Rt.trees)Ss.push({x0:W-.3,x1:W+.3,z0:Z-.3,z1:Z+.3});Rt.benches=[[L-3,R.z0+5.5],[L+3,R.z1-5.5]];for(let[W,Z]of Rt.benches)Ss.push({x0:W-1,x1:W+1,z0:Z-.35,z1:Z+.35});Rt.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:h},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Rt.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Rt.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:h,F:n,RW:t};let et=(W,Z,st,ct,_t,Ht,K,rt,Et)=>Rt.buildings.push({x:W,z:Z,w:st,d:ct,floors:_t,color:Ht,sign:K,kind:rt,sub:Et}),it={x0:r+t,x1:s-t,z0:n+t,z1:a},B={x0:i+t,x1:r,z0:a+t,z1:o},q={x0:r+t,x1:s-t,z0:a+t,z1:o},j=(W,Z)=>{let st=(W.x1-W.x0-2-(Z-1)*1.5)/Z;return[...Array(Z)].map((ct,_t)=>({x:W.x0+1+st/2+_t*(st+1.5),w:st}))};{let W=yn.shops&&yn.shops.length?yn.shops:Gu(),Z=(it.x1-it.x0-2-1.5)/2,st=12;W.filter(ct=>ct.key!=="homes").slice(0,4).forEach((ct,_t)=>{let Ht=it.x0+1+_t%2*(Z+1.5),K=_t<2;Vu(K?u:p,Ht,K?it.z0:it.z1-st,Z,st,K?"N":"S",ct,-4-_t)})}a1(B,p),j(B,2).forEach((W,Z)=>et(W.x,B.z1-5,W.w,6,2,["#FFF3A0","#C8B6FF"][Z],["\u{1F4DA} \u05E1\u05E4\u05E8\u05D9\u05D9\u05D4","\u{1F3E6} \u05D1\u05E0\u05E7"][Z],"civic"));let U=j(q,3);et(U[0].x,q.z0+6,U[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),et(U[1].x,q.z0+6,U[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),et(U[2].x,(q.z0+q.z1)/2,U[2].w,q.z1-q.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),et((U[0].x+U[1].x)/2,q.z1-5.5,U[1].x-U[0].x+U[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),et(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),l1(C,r+t+1,o+t);{let Z=(yn.shops&&yn.shops.length?yn.shops:Gu()).find(ct=>ct.key==="homes"),st=r+t+21;Z&&Vu(C,st,o+t,s-t-1-st,12,"N",Z,-8)}et(i-8,n+18,7,8,1,"#F7E3C8","","home"),et(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),et(s+8,n+18,8,8,1,"#DDE7F7","","home"),et(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}function a1(n,t){let e=Math.round((n.x0+n.x1)/2),i=n.z0,s=(v,g,p,C,b,P,R)=>(Ct.push({x0:g,x1:C,z0:p,z1:b,garden:!1,kind:P,house:Wr,office:v,wall:R}),Ct.length-1),r=s("lobby",e-4,i,e+4,i+6,11,"#FFF3D6"),a=s("a",e-12,i,e-4,i+6,10,"#DCE9F7"),o=s("b",e+4,i,e+12,i+6,10,"#E2F4DC"),h=s("hall",e-12,i+6,e+12,i+9,12,"#F4F1EA"),c=s("c",e-12,i+9,e-4,i+15,10,"#FBE3EC"),u=s("mine",e-4,i+9,e+4,i+15,13,"#FFE7A8"),d=s("e",e+4,i+9,e+12,i+15,10,"#E8E0FF");Xe.push({a:r,b:t,axis:"z",c:i,p:e});for(let[v,g]of[[r,e],[a,e-8],[o,e+8]])Xe.push({a:v,b:h,axis:"z",c:i+6,p:g});for(let[v,g]of[[c,e-8],[u,e],[d,e+8]])Xe.push({a:v,b:h,axis:"z",c:i+9,p:g});_n[`${a}N`]=[e-10.5,e-6],_n[`${o}N`]=[e+6,e+10.5],_n[`${r}N`]=[e-2.6,e+2.6],_n[`${c}S`]=[e-10,e-6],_n[`${u}S`]=[e-2,e+2],_n[`${d}S`]=[e+6,e+10],_n[`${a}W`]=i+3,_n[`${c}W`]=i+12,_n[`${o}E`]=i+3,_n[`${d}E`]=i+12;let f=[],m=(v,g,p,C,b=0)=>f.push({id:"w:"+v,model:g,gx:p,gz:C,rot:b,inRoom:!0,locked:!0,town:!0}),y=(v,g,p)=>{m("desk_"+v,"desk",g,p),m("pc_"+v,"pc",g,p-.05),m("chair_"+v,"ochair",g,p+1.05,2)};y("a",e-8,i+1.4),m("plant_a","plant",e-11.2,i+5.1),m("shelf_a","shelf",e-4.5,i+3,3),y("b",e+8,i+1.4),m("cooler_b","cooler",e+11.3,i+5.2),m("plant_b","plant",e+4.8,i+5.1),y("c",e-8,i+11.4),m("shelf_c","shelf",e-11.5,i+12,1),m("plant_c","plant",e-4.8,i+14.2),y("e",e+8,i+11.4),m("plant_e","plant",e+11.2,i+14.2),m("books_e","books",e+8.7,i+11.3),y("mine",e+1.4,i+11.5),m("plant_mine","plant",e-3.2,i+14.2),m("shelf_mine","shelf",e-3.5,i+11.6,1),m("books_mine","books",e+2.15,i+11.35),m("pic_mine","picture",e+2.6,i+9.3),m("desk_boss","reception",e+2.3,i+3,3),m("plant_l1","plant",e-3.2,i+.9),m("plant_l2","plant",e+3.2,i+.9),m("cooler_l","cooler",e-3.3,i+4.6),m("clock_l","clock",e-2,i+5.8),Rt.office={lobby:r,hall:h,mine:u,rooms:[r,a,o,h,c,u,d],x0:e-12,x1:e+12,z0:i,z1:i+15,cx:e,items:f,chair:"w:chair_mine",boss:{id:"w:manager_g",model:"manager_g",x:e+3.3,z:i+3,yaw:-Math.PI/2},meet:{x:e+1.1,z:i+3},workers:[["teacher_g","a"],["pilot_b","b"],["builder_b","c"],["dancer_g","e"]].map(([v,g])=>({id:"w:"+v,model:v,chair:"w:chair_"+g}))}}function l1(n,t,e){Ct.push({x0:t,x1:t+18,z0:e,z1:e+12,garden:!1,kind:14,house:ws,shop:!0,wall:"#FFF8E6"});let r=Ct.length-1,a=t+3;Xe.push({a:r,b:n,axis:"z",c:e,p:a}),_n[`${r}N`]=[t+9,t+12.5,t+16],_n[`${r}E`]=e+6;let o=(g,p,C,b)=>Ss.push({x0:t+g,x1:t+p,z0:e+C,z1:e+b}),h={x0:6.5,x1:10,z0:1.6,z1:2.4};o(h.x0,h.x1,h.z0,h.z1),o(.3,1.7,.5,2.7);let c=[{z0:4.6,z1:5.4},{z0:8,z1:8.8}],u=4.5,d=15.5;for(let g of c)o(u,d,g.z0,g.z1);o(4.5,15.5,11.1,12);let f=yn.foods&&yn.foods.length?yn.foods:r1,m=[{z:c[0].z0,out:-1},{z:c[0].z1,out:1},{z:c[1].z0,out:-1},{z:c[1].z1,out:1}],y=[],v=0;m.forEach((g,p)=>{let C=Math.floor(f.length/4)+(p<f.length%4?1:0),b=(d-u)/Math.max(1,C);for(let P=0;P<C;P++,v++){let R=t+u+b*(P+.5),F=e+g.z;y.push({food:f[v],x:R,z:F,w:b,out:g.out,stand:{x:R,z:F+g.out*.95},yaw:g.out<0?0:Math.PI})}}),Rt.store={room:r,x0:t,x1:t+18,z0:e,z1:e+12,cx:t+18/2,door:{x:a,z:e},entry:{x:a,z:e+1.7},outside:{x:a,z:e-2},counter:{x0:t+h.x0,x1:t+h.x1,z0:e+h.z0,z1:e+h.z1},cashier:{id:"g:cashier",model:"sali_g",x:t+8.6,z:e+.9,yaw:0},pay:{x:t+8.4,z:e+3.35},shopper:{id:"g:shopper",model:"teacher_b",x:t+12.5,z:e+10,yaw:Math.PI},rows:c.map(g=>({x0:t+u,x1:t+d,z0:e+g.z0,z1:e+g.z1})),slots:y}}function Gu(){let n=(t,e,i,s)=>({id:t,emoji:e,en:i,he:i,price:s});return[{key:"furniture",title:"\u{1F6CB}\uFE0F \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",sub:"Furniture",color:"#FFB86B",items:[n("bed","\u{1F6CF}\uFE0F","bed",300),n("sofa","\u{1F6CB}\uFE0F","sofa",350),n("table","\u{1F37D}\uFE0F","table",300),n("chair","\u{1FA91}","chair",120),n("armchair","\u{1F4BA}","armchair",200),n("bathtub","\u{1F6C1}","bathtub",400),n("toilet","\u{1F6BD}","toilet",250),n("nightstand","\u{1F5C4}\uFE0F","nightstand",150)]},{key:"decor",title:"\u{1F5BC}\uFE0F \u05E2\u05D9\u05E6\u05D5\u05D1 \u05DC\u05D1\u05D9\u05EA",sub:"Home decor",color:"#C8B6FF",items:[n("picture","\u{1F5BC}\uFE0F","picture",140),n("clock","\u{1F570}\uFE0F","clock",130),n("lamp","\u{1F4A1}","lamp",120),n("rug_heart","\u2764\uFE0F","heart rug",160),n("plant","\u{1FAB4}","plant",90),n("mirror","\u{1FA9E}","mirror",200)]},{key:"toys",title:"\u{1F9F8} \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD",sub:"Toys",color:"#FF8FB1",items:[n("teddy","\u{1F9F8}","teddy bear",150),n("guitar","\u{1F3B8}","guitar",350),n("ball","\u26BD","ball",110),n("piano","\u{1F3B9}","piano",700),n("tv","\u{1F4FA}","TV",500),n("unicorn","\u{1F984}","unicorn",900)]},{key:"homes",title:"\u{1F3E1} \u05D7\u05E0\u05D5\u05EA \u05D1\u05EA\u05D9\u05DD",sub:"Houses for sale",color:"#8EC5FF",items:Vr.map(t=>({id:"layout:"+t.id,layout:t.id,emoji:"\u{1F3E0}",en:t.id,price:t.price||0,tag:t.price?t.price+" \u20AA":"\u2713 free"}))},{key:"garden",title:"\u{1F33B} \u05D2\u05D9\u05E0\u05D4 \u05D5\u05D7\u05D9\u05D5\u05EA",sub:"Garden & pets",color:"#9BE38F",items:[n("tree","\u{1F333}","tree",400),n("flower","\u{1F33B}","flower",90),n("cat","\u{1F431}","cat",600),n("dog","\u{1F436}","dog",600),n("fountain","\u26F2","fountain",700),n("butterfly","\u{1F98B}","butterfly",120)]}]}var Xu=n=>n<=ws;function Vu(n,t,e,i,s,r,a,o){Ct.push({x0:t,x1:t+i,z0:e,z1:e+s,garden:!1,kind:15,house:o,shop:!0,wall:a.wall||"#FFF6FB"});let h=Ct.length-1,c=r==="N"?1:-1,u=r==="N"?e:e+s,d=I=>t+I,f=I=>u+c*I,m=(I,et)=>({x:d(I),z:f(et)}),y=I=>c>0?I:Math.PI-I,v=(I,et,it,B)=>Ss.push({x0:d(I),x1:d(et),z0:Math.min(f(it),f(B)),z1:Math.max(f(it),f(B))}),g=t+3;Xe.push({a:h,b:n,axis:"z",c:u,p:g}),_n[`${h}${r}`]=[t+9,t+12.5],_n[`${h}E`]=e+s/2;let p={x0:6.5,x1:10,z0:1.6,z1:2.4};v(p.x0,p.x1,p.z0,p.z1),v(.3,1.7,.5,2.7);let C=a.items||[],b=[4.6,7.6,10.4],P=Math.max(1,Math.ceil(C.length/b.length)),R=3.6,L=(i-1.6-R)/P,k=Math.min(1.5,L-.45),tt=C.map((I,et)=>{let it=Math.floor(et/P),B=et%P,q=R+L*(B+.5),j=b[it];return v(q-k/2,q+k/2,j-k/2,j+k/2),De(_e({item:I},m(q,j)),{w:L,size:k,stand:m(q,j-k/2-.75),yaw:y(0),rot:c>0?2:0})}),w={key:a.key,title:a.title,sub:a.sub,color:a.color||"#FFB86B",house:o,room:h,face:r,f:c,x0:t,x1:t+i,z0:e,z1:e+s,cx:t+i/2,door:{x:g,z:u},entry:m(3,1.7),outside:m(3,-2),counter:{x0:d(p.x0),x1:d(p.x1),z0:Math.min(f(p.z0),f(p.z1)),z1:Math.max(f(p.z0),f(p.z1))},cashier:De(_e({id:"s:"+a.key,model:a.cashier||"manager_b"},m(8.6,.9)),{yaw:y(0)}),pay:m(8.4,3.35),carts:[0,1,2].map(I=>m(1,1+I*.45)),spots:tt};Rt.goods.push(w)}var Dn=n=>n>=0&&Ct[n]?Ct[n].house:-1,Ut=ua(Ct),Gn={x0:Ue[0].x0,x1:Ue[0].x1,z0:Ue[0].z0,z1:Ue[0].z1},ec={x:(Gn.x0+Gn.x1)/2,z:(Gn.z0+Gn.z1)/2},Pn=3,xn=.16,$n=1.7,Gr=2.3,dr=.16;function Yu(n,t=0){let e=s=>Ct[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function c1(n){let t=Xe.find(e=>e.gate&&e.a===Ue[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function te(n,t){for(let e=0;e<Ct.length;e++){let i=Ct[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Di(n){let t=Ct[n];return new H((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var fr=[];function qu(n,t){let e=0;for(let i of fr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function h1(){let n=[];return Ct.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,h=Xe.filter(u=>(u.a===e||u.b===e)&&u.axis===s&&u.c===r&&u.p>a&&u.p<o).map(u=>u.p).sort((u,d)=>u-d),c=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:h,inward:c,lowered:!1,k:1})}}),n}function Zu(n,t,e){let i=Ct[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let c of["S","W","E"])s[c]<s[r]&&(r=c);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),h=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+xn,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-xn,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+xn,z:h,rotY:Math.PI/2}:{side:r,x:i.x1-xn,z:h,rotY:-Math.PI/2}}function $u(n){let t={walls:h1(),wallGroups:[]},e=Ms(7),i=ec,s=[],r=Ut;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=d=>d[Math.floor(e()*d.length)];Ct.forEach(d=>{if(!d.street)for(let f=d.x0;f<d.x1;f++)for(let m=d.z0;m<d.z1;m++){let y;d.kind===0?y=a(["#E8B98A","#E2B080","#EDC296"]):d.kind===1?y=(f+m)%2?"#B8C7E0":"#FFFFFF":d.kind===2?y=a(["#D29E6C","#C99463","#D8A673"]):d.kind===3?y=(f+m)%2?"#CDEBFF":"#FFFFFF":d.kind===10?y=a(["#B9C6D8","#B3C0D2","#BECADB"]):d.kind===11?y=(f+m)%2?"#E9E2D6":"#F8F4EC":d.kind===12?y=a(["#D9D3C6","#D3CCBF"]):d.kind===13?y=a(["#F2C48D","#EDBD84","#F5CB97"]):d.kind===14?y=(f+m)%2?"#E6EEF2":"#FFFFFF":d.kind===15?y=a(["#E9D5B5","#E3CDAB","#EEDCBE"]):y=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(f+.5)*16,-3,(m+.5)*16,16,3,16,y])}});let o=[],h=(d,f)=>o.push([d*16,0,f*16,2,11,2,"#FFFFFF"],[d*16,11,f*16,1.4,1.4,1.4,"#F2EEE8"]);for(let d of Ue){let f=d.garden,m=Ct[f],y=Xe.find(P=>(P.a===f||P.b===f)&&!P.gate),v=Xe.find(P=>P.gate&&P.a===f),g=[];if(y){let P=y.axis==="x"?{x:y.c,z:y.p}:{x:y.p,z:y.c},R=y.axis==="x"?{x:y.c===m.x0?1:-1,z:0}:{x:0,z:y.c===m.z0?1:-1},F=v?{x:v.p,z:v.c}:{x:P.x+R.x*(m.x1-m.x0),z:P.z+R.z*(m.z1-m.z0)},L=y.axis==="x"?{x:F.x,z:P.z}:{x:P.x,z:F.z};for(let[k,tt]of[[P,L],[L,F]]){let w=Math.ceil(Math.hypot(tt.x-k.x,tt.z-k.z)/.9);for(let I=0;I<=w;I++)g.push({x:k.x+(tt.x-k.x)*I/Math.max(w,1),z:k.z+(tt.z-k.z)*I/Math.max(w,1)})}g.forEach((k,tt)=>{te(k.x,k.z)!==f&&!(v&&Math.abs(k.z-v.c)<.6)||s.push([k.x*16,-2.8,k.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let p=(P,R)=>g.some(F=>Math.abs(F.x-P)<.8&&Math.abs(F.z-R)<.8),C=(m.x1-m.x0)*(m.z1-m.z0);for(let P=0;P<Math.round(C/5);P++){let R=m.x0+.3+e()*(m.x1-m.x0-.6),F=m.z0+.3+e()*(m.z1-m.z0-.6);p(R,F)||s.push([R*16,0,F*16,1.2,2+e()*2,1.2,"#5CB83A"])}let b=(P,R)=>{let F=te(P,R);return F>=0&&!Ct[F].garden};for(let P of["N","S","W","E"]){let R=P==="N"||P==="S",F=R?m.x0:m.z0,L=R?m.x1:m.z1,k=P==="N"?m.z0:P==="S"?m.z1:P==="W"?m.x0:m.x1,tt=P==="N"?m.z0+.1:P==="S"?m.z1-.1:P==="W"?m.x0+.1:m.x1-.1,w=P==="N"||P==="W"?-.4:.4,I=q=>R?[q,tt]:[tt,q],et=q=>R?b(q,tt+w):b(tt+w,q),it=Xe.filter(q=>(q.a===f||q.b===f)&&q.axis===(R?"z":"x")&&q.c===k).map(q=>q.p),B=q=>it.some(j=>Math.abs(q-j)<.9);for(let q=F+.5;q<L;q+=1){if(et(q)||B(q))continue;h(...I(q));let j=q+1;if(j<L&&!et(j)&&!B(j)){let[U,W]=I(q+.5);o.push(R?[U*16,6,W*16,16,1.5,1,"#FFFFFF"]:[U*16,6,W*16,1,1.5,16,"#FFFFFF"])}}}}let c=(d,f)=>Ct.some(m=>d>m.x0-.6&&d<m.x1+.6&&f>m.z0-.6&&f<m.z1+.6);for(let d=0;d<40*Ue.length;d++){let f=Ut.x0-6+e()*(Ut.x1-Ut.x0+12),m=Ut.z0-6+e()*(Wu-Ut.z0+6);c(f,m)||(e()<.5?s.push([f*16,-4,m*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([f*16,-4,m*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}vn>=0&&d1(s,o,e,a);let u=mn(s,{seed:3,jitter:.03});if(u.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),n.add(u),n.add(mn(o,{seed:11,jitter:.03})),vn>=0&&n.add(v1()),t.roofs=[],vn>=0){Ue.forEach((m,y)=>{let v=[],g=m.roof||(y===0?"#F27BA8":"#4A90D9"),p="#"+new Yt(g).multiplyScalar(.85).getHexString();Ct.forEach(b=>{if(b.house!==y||b.garden)return;let P=b.x1-b.x0,R=b.z1-b.z0,F=(b.x0+b.x1)/2,L=(b.z0+b.z1)/2;for(let k=0;k<5;k++){let tt=k*Math.min(P,R)*.11;if(P-tt*2<=.4||R-tt*2<=.4)break;v.push(at(F,k*.4,L,P+.4-tt*2,.4,R+.4-tt*2,k%2?g:p))}});let C=mn(v,{seed:40+y,jitter:.03});C.position.y=Pn,n.add(C),t.roofs.push({house:y,group:C,k:1})});let d=Rt.office;if(d){let m=d.x1-d.x0,y=d.z1-d.z0,v=(d.x0+d.x1)/2,g=(d.z0+d.z1)/2,p=[at(v,0,g,m+.4,.3,y+.4,"#8796B0"),at(v,.3,g,m-.6,.06,y-.6,"#A9B6CB")];for(let[b,P,R,F]of[[v,d.z0-.1,m+.4,.2],[v,d.z1+.1,m+.4,.2],[d.x0-.1,g,.2,y+.4],[d.x1+.1,g,.2,y+.4]])p.push(at(b,.3,P,R,.4,F,"#6F7E99"));p.push(at(v+6,.3,g+2,2,.8,2,"#C0C7D1"),at(v-7,.3,g-3,1.4,.5,1.4,"#C0C7D1"));let C=mn(p,{seed:77,jitter:.02});C.position.y=Pn,n.add(C),t.roofs.push({house:Wr,group:C,k:1})}let f=Rt.store;if(f){let m=f.x1-f.x0,y=f.z1-f.z0,v=(f.x0+f.x1)/2,g=(f.z0+f.z1)/2,p=[at(v,0,g,m+.4,.3,y+.4,"#5CA86A"),at(v,.3,g,m-.6,.06,y-.6,"#8ACB93")];for(let[R,F,L,k]of[[v,f.z0-.1,m+.4,.2],[v,f.z1+.1,m+.4,.2],[f.x0-.1,g,.2,y+.4],[f.x1+.1,g,.2,y+.4]])p.push(at(R,.3,F,L,.4,k,"#3F8A4E"));let C=mn(p,{seed:78,jitter:.02});C.position.y=Pn,n.add(C),t.roofs.push({house:ws,group:C,k:1});let b=new Te;t.foodPicks=[];let P=new Yn({visible:!1});for(let R of f.slots){if(!R.food)continue;let F=y1(R.food),L=Math.min(1,R.w*.8/F.scale.x);F.scale.multiplyScalar(L),F.position.set(R.x,1.62+F.scale.y/2,R.z+R.out*.3),F.userData={kind:"food",id:R.food.id},b.add(F);let k=new Ne(new An(R.w*.96,1.6,.55),P);k.position.set(R.x,.8,R.z+R.out*.22),k.userData={kind:"food",id:R.food.id},b.add(k),t.foodPicks.push(F,k)}n.add(b)}for(let m of Rt.goods){let y=m.x1-m.x0,v=m.z1-m.z0,g=(m.x0+m.x1)/2,p=(m.z0+m.z1)/2,C="#"+new Yt(m.color).multiplyScalar(.75).getHexString(),b=[at(g,0,p,y+.4,.3,v+.4,C),at(g,.3,p,y-.6,.06,v-.6,m.color)];for(let[R,F,L,k]of[[g,m.z0-.1,y+.4,.2],[g,m.z1+.1,y+.4,.2],[m.x0-.1,p,.2,v+.4],[m.x1+.1,p,.2,v+.4]])b.push(at(R,.3,F,L,.4,k,C));let P=mn(b,{seed:80+m.house,jitter:.02});P.position.y=Pn,n.add(P),t.roofs.push({house:m.house,group:P,k:1})}}return t.wallParent=new Te,n.add(t.wallParent),t.setWallColors=d=>u1(t,d),t}function u1(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||Ct[e.room].wall||"#FFF1DC",s=[],r=[],a=e.from;for(let f of e.doors)r.push([a,f-$n/2,0,Pn],[f-$n/2,f+$n/2,Gr,Pn]),a=f+$n/2;r.push([a,e.to,0,Pn]);let o=e.c+e.inward*xn/2,h=(f,m,y,v,g,p=xn,C=0,b)=>{let P=m-f;if(P<=0)return;let R=(f+m)/2,F=o+e.inward*C;e.axis==="z"?s.push([R*16,y*16,F*16,P*16,(v-y)*16,p*16,g,b]):s.push([F*16,y*16,R*16,p*16,(v-y)*16,P*16,g,b])};for(let[f,m,y,v]of r)h(f,m,y,v,i),h(f,m,y,Math.min(v,.18),"#FFFFFF",xn+.04,.02),Ct[e.room].kind===3&&h(f,m,y,Math.min(v,1.3),"#9FD8F5",xn+.04,.02),v>=Pn&&h(f,m,Pn-.12,Pn,"#FFFFFF",xn+.02,0);for(let f of e.doors)h(f-$n/2-.12,f-$n/2,0,Gr,"#FFFFFF",xn+.06,.02),h(f+$n/2,f+$n/2+.12,0,Gr,"#FFFFFF",xn+.06,.02),h(f-$n/2-.12,f+$n/2+.12,Gr,Gr+.12,"#FFFFFF",xn+.06,.02);let c=_n[`${e.room}${e.side}`],u=c==null?[]:Array.isArray(c)?c:[c];for(let f of u)h(f-1.05,f+1.05,1.05,2.55,"#FFFFFF",xn+.06,0),h(f-.9,f+.9,1.2,2.4,"#BDE7FF",xn+.08,0,"glow"),h(f-.04,f+.04,1.2,2.4,"#FFFFFF",xn+.1,0),h(f-.9,f+.9,1.76,1.84,"#FFFFFF",xn+.1,0);let d=mn(s,{seed:e.room*10+e.c,jitter:.015});d.scale.y=e.k,e.group=d,n.wallGroups.push(d),n.wallParent.add(d)}}function Ju(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let h=o.house===r?0:1;o.k+=(h-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Pn+(1-o.k)*4}let a=o=>(n.roofs||[]).some(h=>h.house===Ct[o].house&&h.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let h=o.axis==="z"?t.z:t.x,c=o.axis==="z"?e.z:e.x,u=!s&&(h-o.c)*(c-o.c)<0;o.lowered=u;let d=u?.12:1;o.k+=(d-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function Ku(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var at=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function d1(n,t,e,i){let{x0:s,x1:r,F:a}=Rt.box;for(let c of Rt.roads){let u=Ct[c];n.push(at((u.x0+u.x1)/2,-.24,(u.z0+u.z1)/2,u.x1-u.x0,.16,u.z1-u.z0,"#D9D4CB"))}let o=(c,u,d)=>Rt.lines.some(f=>f!==d&&(f.axis==="x"?Math.abs(u-f.c)<2.6&&c>f.a-.1&&c<f.b+.1:Math.abs(c-f.c)<2.6&&u>f.a-.1&&u<f.b+.1));for(let c of Rt.lines){let u=c.b-c.a,d=(c.a+c.b)/2;c.axis==="x"?n.push(at(d,-.1,c.c,u,.1,5,"#5B5F6B")):n.push(at(c.c,-.1,d,5,.1,u,"#5B5F6B"))}for(let c of Rt.lines)for(let u=c.a+1.5;u<c.b-1;u+=3){let[d,f]=c.axis==="x"?[u,c.c]:[c.c,u];o(d,f,c)||n.push(c.axis==="x"?at(d,0,f,1.4,.02,.18,"#FFFFFF"):at(d,0,f,.18,.02,1.4,"#FFFFFF"))}for(let c of Rt.lines.filter(u=>u.axis==="z"))for(let u of Rt.lines.filter(d=>d.axis==="x")){let d=c.c,f=u.c;if(!(d<u.a-2.6||d>u.b+2.6||f<c.a-2.6||f>c.b+2.6))for(let m=-2;m<=2;m++){for(let y of[-4.2,4.2])f+y>c.a&&f+y<c.b&&n.push(at(d+m*.9,0,f+y,.5,.02,1.6,"#FFFFFF"));for(let y of[-4.2,4.2])d+y>u.a&&d+y<u.b&&n.push(at(d+y,0,f+m*.9,1.6,.02,.5,"#FFFFFF"))}}for(let c=Math.floor(s)+.5;c<r;c+=1)te(c,a-.5)>=0||t.push(at(c,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let c of Rt.lines)for(let u=c.a+4;u<c.b-2;u+=11)for(let d of[-1,1]){let[f,m]=c.axis==="x"?[u,c.c+d*3.6]:[c.c+d*3.6,u];if(o(f,m,null)||te(f,m)<0||!Ct[te(f,m)].street)continue;let[y,v]=c.axis==="x"?[0,-d*.35]:[-d*.35,0];t.push(at(f,0,m,.16,3.2,.16,"#59606E"),at(f+y,3.2,m+v,c.axis==="x"?.3:.7,.12,c.axis==="x"?.7:.3,"#59606E"),at(f+y*1.6,3.08,m+v*1.6,.36,.14,.36,"#FFF3B0","glow"))}p1(n,t,e,i);for(let c of Rt.buildings)g1(c,t,e);Rt.store&&x1(n,t);for(let c of Rt.goods)_1(t,c);let h=Ut;for(let c=0;c<160;c++){let u=h.x0-14+e()*(h.x1-h.x0+28),d=h.z0-14+e()*(h.z1-h.z0+28);if(te(u,d)>=0||f1(u,d,1.5)||Rt.buildings.some(m=>Math.abs(u-m.x)<m.w/2+1.5&&Math.abs(d-m.z)<m.d/2+1.5)||d>h.z0-2&&d<a&&u>h.x0&&u<h.x1)continue;let f=1.2+e()*1.2;n.push(at(u,0,d,.3,f,.3,"#8B5A2B"),at(u,f,d,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var f1=(n,t,e)=>Ct.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function p1(n,t,e,i){let s=Ct[Rt.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(at(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let y=0;y<120;y++)n.push(at(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=Xe.filter(y=>y.a===Rt.park);n.push(at(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),at(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let y of["N","S","W","E"]){let v=y==="N"||y==="S",g=v?s.x0:s.z0,p=v?s.x1:s.z1,C=y==="N"?s.z0:y==="S"?s.z1:y==="W"?s.x0:s.x1,b=C+(y==="N"||y==="W"?.15:-.15),P=o.filter(R=>R.axis===(v?"z":"x")&&R.c===C).map(R=>R.p);for(let R=g+.5;R<p;R+=1){if(P.some(k=>Math.abs(R-k)<1.4))continue;let[F,L]=v?[R,b]:[b,R];t.push(at(F,0,L,v?1.02:.3,.55,v?.3:1.02,"#3E9B45"))}}let h=Rt.pond;n.push(at((h.x0+h.x1)/2,-.1,(h.z0+h.z1)/2,h.x1-h.x0,.14,h.z1-h.z0,"#C9B79C")),n.push(at((h.x0+h.x1)/2,-.06,(h.z0+h.z1)/2,h.x1-h.x0-.6,.14,h.z1-h.z0-.6,"#6EC6FF","glow")),n.push(at(h.x0+2.5,.05,h.z0+3,.6,.3,.4,"#FFD43B"),at(h.x0+2.75,.3,h.z0+3,.3,.25,.3,"#FFD43B")),n.push(at(h.x1-2,.05,h.z1-2.5,1.4,.06,1.4,"#4CB050"));let c=Rt.play;n.push(at((c.x0+c.x1)/2,-.05,(c.z0+c.z1)/2,c.x1-c.x0,.08,c.z1-c.z0,"#F2D7A0"));let u=c.x0+1.8,d=c.z0+2;t.push(at(u,0,d,1.2,1.6,1.2,"#FF5C9A"),at(u,1.6,d,1.4,.15,1.4,"#FFD43B"),at(u,1.75,d,.1,.8,.1,"#FFFFFF"));for(let y=0;y<6;y++)t.push(at(u+.9+y*.42,1.45-y*.27,d,.45,.12,.8,"#3FA9F5"));let f=c.x1-2.2,m=c.z1-2;t.push(at(f-1.6,0,m,.15,2.2,.15,"#8E6CFF"),at(f+1.6,0,m,.15,2.2,.15,"#8E6CFF"),at(f,2.2,m,3.4,.15,.15,"#8E6CFF"));for(let y of[-.7,.7])t.push(at(f+y,.6,m,.6,.08,.35,"#FF8A3D"),at(f+y-.25,.68,m,.03,1.5,.03,"#59606E"),at(f+y+.25,.68,m,.03,1.5,.03,"#59606E"));for(let[y,v]of Rt.trees)t.push(at(y,0,v,.4,1.8,.4,"#8B5A2B"),at(y,1.6,v,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),at(y,3.2,v,1.4,.8,1.4,"#5CC23A"));for(let[y,v]of Rt.benches)t.push(at(y,.35,v,2,.12,.6,"#C88A54"),at(y,.47,v-.28,2,.5,.1,"#C88A54"),at(y-.85,0,v,.12,.35,.5,"#59606E"),at(y+.85,0,v,.12,.35,.5,"#59606E"))}function m1(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,h,c]of i)for(let u=.3;u<16&&u<r;u+=.5){let d=te(n.x+o*(c+u),n.z+h*(c+u));if(d>=0&&Ct[d].street){r=u,s=a;break}}return s}function g1(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(at(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(at(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Yt(n.color).multiplyScalar(.8).getHexString()));let o=m1(n);n.face=o;let h=(u,d,f)=>{if(u==="S"||u==="N"){let m=n.z+(u==="S"?a+.03:-a-.03);t.push(at(n.x+d,f,m,.9,.9,.08,"#BDE7FF","glow"))}else{let m=n.x+(u==="E"?r+.03:-r-.03);t.push(at(m,f,n.z+d,.08,.9,.9,"#BDE7FF","glow"))}};for(let u=0;u<n.floors;u++){let d=u*2.2+1;for(let f of["S","N","E","W"]){let m=f==="S"||f==="N"?n.w:n.d,y=Math.max(1,Math.floor((m-1)/2.2));for(let v=0;v<y;v++){let g=-m/2+m/y*(v+.5);u===0&&f===o&&Math.abs(g)<1.6||h(f,g,d)}}}let c=(u,d,f)=>{o==="S"||o==="N"?t.push(at(n.x,0,n.z+(o==="S"?a+.06:-a-.06),u,d,.12,f)):t.push(at(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,d,u,f))};if(n.kind==="fire"?c(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?c(1.4,1.8,"#59606E"):c(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let u=n.z+(o==="S"?a+.5:-a-.5);for(let d=0;d<6;d++)t.push(at(n.x-1.5+d*.6,2.15,u,.6,.12,1,d%2?"#FFFFFF":n.color))}if(n.kind==="home")for(let u=0;u<4;u++)t.push(at(n.x,s+.3+u*.35,n.z,n.w+.4-u*1.2,.35,n.d+.4-u*1.2,u%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(at(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),at(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(at(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),at(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let u=n.z+(o==="S"?a+3:-a-3);t.push(at(n.x,2.6,u,n.w,.3,4,"#E53935"));for(let d of[-3,3])t.push(at(n.x+d,0,u,.3,2.6,.3,"#DDDDDD"),at(n.x+d+.8,0,u,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function x1(n,t){let e=Rt.store,i=e.counter,s=(i.x0+i.x1)/2,r=(i.z0+i.z1)/2,a=i.x1-i.x0,o=i.z1-i.z0;t.push(at(s,0,r,a,.92,o,"#8E6CFF"),at(s,.92,r,a+.1,.06,o+.1,"#FFFFFF")),t.push(at(s+.6,.98,r,a-1.6,.03,o-.2,"#3A3A44"));let h=i.x0+.6;t.push(at(h,.98,r,.55,.22,.45,"#59606E"),at(h,1.2,r+.05,.42,.3,.06,"#59606E"),at(h,1.24,r+.09,.34,.22,.02,"#BDE7FF","glow")),t.push(at(s,2.35,r-.2,1.6,.4,.06,"#FFD43B"),at(s-.5,2.75,r-.2,.04,.45,.04,"#59606E"),at(s+.5,2.75,r-.2,.04,.45,.04,"#59606E"));for(let d=0;d<3;d++)ju(t,e.x0+1,e.z0+1+d*.45);for(let d of e.rows){let f=(d.x0+d.x1)/2,m=(d.z0+d.z1)/2,y=d.x1-d.x0,v=d.z1-d.z0;t.push(at(f,0,m,y,.12,v,"#59606E"),at(f,0,m,y,1.6,.1,"#E8E0D0"));for(let g of[.5,.95])t.push(at(f,g,m,y,.05,v,"#FFFFFF"));t.push(at(d.x0+.05,0,m,.1,1.6,v,"#59606E"),at(d.x1-.05,0,m,.1,1.6,v,"#59606E"))}for(let d of e.slots){if(!d.food)continue;let f=o1[d.food.id]||"#C0C7D1",m="#"+new Yt(f).multiplyScalar(.82).getHexString(),y=Math.max(2,Math.floor((d.w-.3)/.3));for(let v of[.12,.55,1])for(let g=0;g<y;g++){let p=d.x-(y-1)*.3/2+g*.3;t.push(at(p,v,d.z+d.out*.22,.24,.24,.24,(g+Math.round(v*10))%2?f:m))}t.push(at(d.x,.47,d.z+d.out*.39,d.w-.1,.08,.03,f))}let c=(e.rows[0].x0+e.rows[0].x1)/2,u=e.rows[0].x1-e.rows[0].x0;t.push(at(c,0,e.z1-.45,u,.95,.85,"#DDF3FF"),at(c,.95,e.z1-.45,u-.1,.04,.75,"#BDE7FF","glow"));for(let d=e.rows[0].x0+1;d<e.rows[0].x1;d+=1.4)t.push(at(d,.99,e.z1-.45,.6,.12,.4,["#FF8FB1","#8EC5FF","#FFE28A"][Math.round(d)%3]));for(let d=0;d<6;d++)t.push(at(e.door.x-1.5+d*.6,2.4,e.z0-.5,.6,.12,1,d%2?"#FFFFFF":"#5CC26F"))}function _1(n,t){let e=t.counter,i=t.f,s=(e.x0+e.x1)/2,r=(e.z0+e.z1)/2,a=e.x1-e.x0,o=e.z1-e.z0;n.push(at(s,0,r,a,.92,o,t.color),at(s,.92,r,a+.1,.06,o+.1,"#FFFFFF"));let h=e.x0+.6;n.push(at(h,.98,r,.55,.22,.45,"#59606E"),at(h,1.2,r+.05*i,.42,.3,.06,"#59606E"),at(h,1.24,r+.09*i,.34,.22,.02,"#BDE7FF","glow")),n.push(at(s,2.35,r-.2*i,1.6,.4,.06,"#FFD43B"));for(let c of t.carts)ju(n,c.x,c.z);for(let c of t.spots)n.push(at(c.x,0,c.z,c.size,.15,c.size,"#FFFFFF"),at(c.x,0,c.z,c.size+.06,.05,c.size+.06,t.color));for(let c=0;c<6;c++)n.push(at(t.door.x-1.5+c*.6,2.4,t.door.z-.5*i,.6,.12,1,c%2?"#FFFFFF":t.color))}function ju(n,t,e){n.push(at(t,.42,e,.55,.38,.75,"#C8D0DA"),at(t,.46,e,.47,.32,.67,"#E9EDF2")),n.push(at(t,.8,e-.42,.55,.05,.05,"#E53935"));for(let[i,s]of[[-.22,-.3],[.22,-.3],[-.22,.3],[.22,.3]])n.push(at(t+i,0,e+s,.08,.12,.08,"#3A3A44"))}function y1(n){let t=document.createElement("canvas"),e=t.getContext("2d");t.width=220,t.height=150,e.fillStyle="rgba(255,255,255,0.96)";let i=20;e.beginPath(),e.moveTo(i,0),e.arcTo(t.width,0,t.width,t.height,i),e.arcTo(t.width,t.height,0,t.height,i),e.arcTo(0,t.height,0,0,i),e.arcTo(0,0,t.width,0,i),e.closePath(),e.fill(),e.strokeStyle="#FFB300",e.lineWidth=6,e.stroke(),e.textAlign="center",e.textBaseline="middle",e.font="50px sans-serif",e.fillText(n.emoji||"",t.width/2,36),e.fillStyle="#3A2A4D",e.font="bold 36px sans-serif",e.fillText(n.en||n.id,t.width/2,86,t.width-16),e.fillStyle="#E8590C",e.font="bold 28px sans-serif",e.fillText(n.tag||n.price+" \u20AA",t.width/2,124,t.width-16);let s=new Zn(t);s.colorSpace=Ke;let r=new ai(new qn({map:s,depthWrite:!1}));return r.scale.set(.7*(t.width/t.height),.7,1),r}function bs(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let h=new Zn(e);h.colorSpace=Ke;let c=new ai(new qn({map:h,depthWrite:!1})),u=t?1.5:1;return c.scale.set(u*e.width/e.height,u,1),c}function v1(){let n=new Te;for(let r of Ue){if(!r.name)continue;let a=c1(Ue.indexOf(r)),o=bs(r.name);o.position.set(a?a.x:(r.x0+r.x1)/2,2.6,Wu+.3),n.add(o)}for(let r of Rt.buildings){if(!r.sign)continue;let a=r.kind==="shop"||r.kind==="school",o=bs(r.sign,r.sub||(a&&!/מכולת|דואר|קפה|גלידריה/.test(r.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));o.position.set(r.x,r.top+1.3,r.z),n.add(o)}let t=Rt.office;if(t){let r=bs("\u{1F4BC} \u05D1\u05E0\u05D9\u05D9\u05DF \u05D4\u05DE\u05E9\u05E8\u05D3\u05D9\u05DD","\u05E2\u05D5\u05D1\u05D3\u05D9\u05DD = \u05DE\u05EA\u05D0\u05DE\u05E0\u05D9\u05DD \u2B50");r.position.set(t.cx,Pn+1.6,(t.z0+t.z1)/2),n.add(r),t.sign=r;let a=Ct[t.mine],o=bs(yn.office||"\u{1F4BC} \u05D4\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05D9");o.scale.multiplyScalar(.7),o.position.set((a.x0+a.x1)/2,2.55,a.z0+.4),n.add(o),t.mineSign=o}let e=Rt.store;if(e){let r=bs("\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","Grocery store");r.position.set(e.cx,Pn+1.6,(e.z0+e.z1)/2),n.add(r),e.sign=r}for(let r of Rt.goods){let a=bs(r.title,r.sub);a.position.set(r.cx,Pn+1.6,(r.z0+r.z1)/2),n.add(a),r.sign=a}let i=Ct[Rt.park],s=bs("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return s.position.set((i.x0+i.x1)/2,3,i.z0+.5),n.add(s),n}var xr=.3,rn=.25,Fe=0,_i=0,As=Ut.x0,Ts=Ut.z0;function nc(n,t,e,i){As=Math.max(Ut.x0,Math.floor(n)),Ts=Math.max(Ut.z0,Math.floor(t)),Fe=Math.round((Math.min(Ut.x1,Math.ceil(e))-As)/rn),_i=Math.round((Math.min(Ut.z1,Math.ceil(i))-Ts)/rn)}nc(Ut.x0,Ut.z0,Ut.x1,Ut.z1);var td=[];Ct.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=Xe.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||$n)/2}));td.push(De(_e({},i),{doors:s}))}});function ed(n,t,e){if(n<Ut.x0+e+dr||n>Ut.x1-e-dr||t<Ut.z0+e+dr||t>Ut.z1-e-dr||te(n,t)<0)return!0;for(let i of td){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=dr+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of Ss)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var gr=Math.round((Ut.x1-Ut.x0)/rn),ic=Math.round((Ut.z1-Ut.z0)/rn),Xr=null;function nd(){if(Xr)return Xr;Xr=new Uint8Array(gr*ic);for(let n=0;n<ic;n++)for(let t=0;t<gr;t++)Xr[n*gr+t]=ed(Ut.x0+(t+.5)*rn,Ut.z0+(n+.5)*rn,xr)?1:0;return Xr}function sc(n,t,e){if(e!==xr)return ed(n,t,e);let i=Math.floor((n-Ut.x0)/rn),s=Math.floor((t-Ut.z0)/rn);return i<0||s<0||i>=gr||s>=ic?!0:nd()[s*gr+i]===1}function rc(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function oc(n,t){let e=n,i=xr;return{blocked:(a,o)=>{if(sc(a,o,i))return!0;for(let h of e)if(rc(a,o,h,i))return!0;for(let h of t)if((h.x-a)**2+(h.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(sc(a,o,i))return!0;for(let h of e)if(rc(a,o,h,i))return!0;return!1},others:t,boxes:e}}var Ki=n=>As+(n+.5)*rn,ji=n=>Ts+(n+.5)*rn,pr=n=>Math.min(Fe-1,Math.max(0,Math.floor((n-As)/rn))),mr=n=>Math.min(_i-1,Math.max(0,Math.floor((n-Ts)/rn)));function M1(n){let t=new Uint8Array(Fe*_i),e=nd(),i=Math.round((As-Ut.x0)/rn),s=Math.round((Ts-Ut.z0)/rn);for(let o=0;o<_i;o++){let h=(s+o)*gr+i;for(let c=0;c<Fe;c++)t[o*Fe+c]=e[h+c]}let r=xr,a=(o,h,c,u,d)=>{let f=Math.max(0,Math.floor((o-As)/rn)),m=Math.min(Fe-1,Math.floor((c-As)/rn)),y=Math.max(0,Math.floor((h-Ts)/rn)),v=Math.min(_i-1,Math.floor((u-Ts)/rn));for(let g=y;g<=v;g++)for(let p=f;p<=m;p++)d(Ki(p),ji(g))&&(t[g*Fe+p]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(h,c)=>rc(h,c,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(h,c)=>(o.x-h)**2+(o.z-c)**2<(2*r)**2);return t}function E1(n,t){let e=new Float64Array(Fe*_i).fill(1/0),i=new Int32Array(Fe*_i).fill(-1),s=[],r=(h,c)=>{s.push([c,h]);let u=s.length-1;for(;u>0;){let d=u-1>>1;if(s[d][0]<=s[u][0])break;[s[d],s[u]]=[s[u],s[d]],u=d}},a=()=>{let h=s[0],c=s.pop();if(s.length){s[0]=c;let u=0;for(;;){let d=2*u+1,f=d+1,m=u;if(d<s.length&&s[d][0]<s[m][0]&&(m=d),f<s.length&&s[f][0]<s[m][0]&&(m=f),m===u)break;[s[m],s[u]]=[s[u],s[m]],u=m}}return h};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[h,c]=a();if(h>e[c])continue;let u=c%Fe,d=c/Fe|0;for(let[f,m,y]of o){let v=u+f,g=d+m;if(v<0||g<0||v>=Fe||g>=_i)continue;let p=g*Fe+v;if(n[p]||f&&m&&(n[d*Fe+v]||n[g*Fe+u]))continue;let C=h+y;C<e[p]&&(e[p]=C,i[p]=c,r(p,C))}}return{dist:e,prev:i}}function b1(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let h=o/a;if(n.blocked(t+(i-t)*h,e+(s-e)*h))return!1}return!0}function id(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,h=Math.min(e,s)-7,c=Math.max(e,s)+7;if(a>Ut.x0||h>Ut.z0||o<Ut.x1||c<Ut.z1){nc(a,h,o,c);let d=Qu(n,t,e,i,s);if(d)return d}return nc(Ut.x0,Ut.z0,Ut.x1,Ut.z1),Qu(n,t,e,i,s)}function Qu(n,t,e,i,s){let r=M1(n),a=mr(e)*Fe+pr(t),o=[];if(r[a]){let p=-1,C=1/0;for(let b=Math.max(0,mr(e)-4);b<=Math.min(_i-1,mr(e)+4);b++)for(let P=Math.max(0,pr(t)-4);P<=Math.min(Fe-1,pr(t)+4);P++){let R=b*Fe+P,F=(Ki(P)-t)**2+(ji(b)-e)**2;!r[R]&&F<C&&!sc((Ki(P)+t)/2,(ji(b)+e)/2,.05)&&(C=F,p=R)}if(p<0)return null;a=p,o.push({x:Ki(a%Fe),z:ji(a/Fe|0)})}let{dist:h,prev:c}=E1(r,a),u=mr(s)*Fe+pr(i),d={x:i,z:s};if(r[u]||n.blocked(i,s)){let p=-1,C=1/0,b=2.6,P=te(i,s),R=Math.ceil(b/rn);for(let F=Math.max(0,mr(s)-R);F<=Math.min(_i-1,mr(s)+R);F++)for(let L=Math.max(0,pr(i)-R);L<=Math.min(Fe-1,pr(i)+R);L++){let k=F*Fe+L,tt=(Ki(L)-i)**2+(ji(F)-s)**2;tt<=b*b&&h[k]<1/0&&tt<C&&te(Ki(L),ji(F))===P&&(C=tt,p=k)}if(p<0)return null;u=p,d={x:Ki(u%Fe),z:ji(u/Fe|0)}}else if(h[u]===1/0)return null;let f=[];for(let p=u;p>=0&&p!==a;p=c[p])f.unshift({x:Ki(p%Fe),z:ji(p/Fe|0)});f.length?f[f.length-1]=d:f.push(d);let m=o.length?o[0]:{x:t,z:e},y=[],v=m,g=0;for(;g<f.length;){let p=g;for(let C=f.length-1;C>g;C--)if(b1(n,v.x,v.z,f[C].x,f[C].z)){p=C;break}y.push(f[p]),v=f[p],g=p+1}return o.concat(y)}var ui=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function S1(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(ui(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(ui(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(ui(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(ui(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(ui(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),ui(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(ui(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(ui(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),ui(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(ui(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),ui(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:mn(s,{seed:n.length*7,jitter:.02}),L:e}}function da(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function sd(n){if(vn<0||!Rt.ring)return{update(){},cars:[]};let t=Rt.ring,e=1.25,i=(m,y)=>({x:m,z:y}),s=da([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=da([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Rt.lines[4],o=Rt.lines[5],h=da([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),c=da([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),d=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[h,.1,"#FF9F43"],[c,.3,"#8E6CFF"],[c,.8,"#FFFFFF"]].map(([m,y,v,g])=>{let{g:p,L:C}=S1(v,g);return n.add(p),{loop:m,d:m.total*y,speed:0,max:g?3.2:4.5,g:p,L:C}});function f(m,y){for(let v of d){let g=v.loop.at(v.d),p=!1;for(let F of y){let L=F.x-g.x,k=F.z-g.z,tt=L*g.dx+k*g.dz,w=Math.abs(L*g.dz-k*g.dx);if(tt>0&&tt<v.L/2+2.2&&w<1.3){p=!0;break}}for(let F of d){if(F===v||F.loop!==v.loop)continue;let L=((F.d-v.d)%v.loop.total+v.loop.total)%v.loop.total;if(L>0&&L<(v.L+F.L)/2+2){p=!0;break}}let C=p?0:v.max;v.speed+=(C-v.speed)*Math.min(1,m*(p?6:1.5)),v.d+=v.speed*m;let b=v.loop.at(v.d);v.g.position.set(b.x,0,b.z);let R=Math.atan2(b.dx,b.dz)-v.g.rotation.y;R=Math.atan2(Math.sin(R),Math.cos(R)),v.g.rotation.y+=R*Math.min(1,m*8)}}return{update:f,cars:d}}var Ii=[{id:"twinkle",name:"\u05DB\u05D5\u05DB\u05D1 \u05E7\u05D8\u05DF",emoji:"\u2B50",bpm:110,notes:"C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2 G4 G4 F4 F4 E4 E4 D4:2 G4 G4 F4 F4 E4 E4 D4:2 C4 C4 G4 G4 A4 A4 G4:2 F4 F4 E4 E4 D4 D4 C4:2"},{id:"yonatan",name:"\u05D9\u05D5\u05E0\u05EA\u05DF \u05D4\u05E7\u05D8\u05DF",emoji:"\u{1F333}",bpm:132,notes:"G4 E4 E4:2 F4 D4 D4:2 C4 D4 E4 F4 G4 G4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4 D4 D4 D4 D4 D4 E4 F4:2 E4 E4 E4 E4 E4 F4 G4:2 G4 E4 E4:2 F4 D4 D4:2 C4 E4 G4 G4 C4:4"},{id:"birthday",name:"\u05D9\u05D5\u05DD \u05D4\u05D5\u05DC\u05D3\u05EA \u05E9\u05DE\u05D7",emoji:"\u{1F382}",bpm:100,notes:"G4:0.75 G4:0.25 A4 G4 C5 B4:2 G4:0.75 G4:0.25 A4 G4 D5 C5:2 G4:0.75 G4:0.25 G5 E5 C5 B4 A4:2 F5:0.75 F5:0.25 E5 C5 D5 C5:3"},{id:"joy",name:"\u05E9\u05D9\u05E8 \u05D4\u05E9\u05DE\u05D7\u05D4",emoji:"\u{1F60A}",bpm:120,notes:"E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 E4:1.5 D4:0.5 D4:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2 D4 D4 E4 C4 D4 E4:0.5 F4:0.5 E4 C4 D4 E4:0.5 F4:0.5 E4 D4 C4 D4 G3:2 E4 E4 F4 G4 G4 F4 E4 D4 C4 C4 D4 E4 D4:1.5 C4:0.5 C4:2"},{id:"jacques",name:"\u05D4\u05D0\u05DD \u05D0\u05EA\u05D4 \u05D9\u05E9\u05DF",emoji:"\u{1F514}",bpm:120,notes:"C4 D4 E4 C4 C4 D4 E4 C4 E4 F4 G4:2 E4 F4 G4:2 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 G4:0.5 A4:0.5 G4:0.5 F4:0.5 E4 C4 C4 G3 C4:2 C4 G3 C4:2"},{id:"farm",name:"\u05DC\u05D3\u05D5\u05D3 \u05DE\u05E9\u05D4 \u05D4\u05D9\u05D9\u05EA\u05D4 \u05D7\u05D5\u05D5\u05D4",emoji:"\u{1F42E}",bpm:130,notes:"G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R D4 G4 G4 G4 D4 E4 E4 D4:2 B4 B4 A4 A4 G4:3 R"}],w1={C:0,D:2,E:4,F:5,G:7,A:9,B:11};function A1(n){let[t,e]=n.split(":"),i=e?parseFloat(e):1;if(t==="R")return{f:0,b:i};let s=w1[t[0]]+(t[1]==="#"?1:0),a=12*(parseInt(t[t.length-1],10)+1)+s;return{f:440*Math.pow(2,(a-69)/12),b:i}}for(let n of Ii)n.seq=n.notes.trim().split(/\s+/).map(A1);var je=null,fa=null;function pa(){try{if(!je){let n=window.AudioContext||window.webkitAudioContext;if(!n)return;je=new n;let t=je.createDynamicsCompressor();fa=je.createGain(),fa.gain.value=.5,fa.connect(t),t.connect(je.destination),document.addEventListener("visibilitychange",()=>{je&&(document.hidden?je.suspend():je.resume())})}je.state==="suspended"&&!document.hidden&&je.resume()}catch(n){je=null}}function T1(n,t,e){let i=Math.min(1.6,e+.5),s=je.createGain();s.gain.setValueAtTime(1e-4,t),s.gain.exponentialRampToValueAtTime(.5,t+.012),s.gain.exponentialRampToValueAtTime(.18,t+.25),s.gain.exponentialRampToValueAtTime(1e-4,t+i);let r=je.createBiquadFilter();r.type="lowpass",r.frequency.setValueAtTime(Math.min(8e3,n*8),t),r.frequency.exponentialRampToValueAtTime(Math.max(400,n*2),t+i),s.connect(r),r.connect(fa);for(let[a,o,h]of[[1,"triangle",.9],[2,"sine",.25],[.5,"sine",.3]]){let c=je.createOscillator();c.type=o,c.frequency.value=n*a;let u=je.createGain();u.gain.value=h,c.connect(u),u.connect(s),c.start(t),c.stop(t+i+.05)}}function rd(n){let t={tune:n,i:0,next:0,hits:0,pending:[]};return t.setTune=e=>{t.tune=(e%Ii.length+Ii.length)%Ii.length,t.i=0,t.next=je?je.currentTime+.15:0,t.pending=[]},t.step=()=>{if(!je||je.state!=="running")return 0;let e=je.currentTime;t.next<e&&(t.next=e+.05);let i=Ii[t.tune],s=60/i.bpm;for(;t.next<e+.25;){if(t.i>=i.seq.length){t.i=0,t.next+=s*2;continue}let a=i.seq[t.i++];a.f&&(T1(a.f,t.next,a.b*s),t.pending.push(t.next)),t.next+=a.b*s}let r=0;for(;t.pending.length&&t.pending[0]<=e;)t.pending.shift(),r++;return r},t}var Vn=new URLSearchParams(location.search),_r=Vn.get("thumb"),od=window.Android,ad={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),Cs.items=Cs.items.map(t=>t.id===n?De(_e({},t),{inRoom:!1}):t),Qi.setState(JSON.stringify(Cs))},onTapBuddy(n){Qi.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onShop(n,t){console.log("shop",n,t)},onGoods(n,t,e){console.log("goods",n,t,e)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){Qi.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")},onWork(n,t){console.log("work",n,t),t==="boss"&&setTimeout(()=>Qi.bossSays("\u05D1\u05D5\u05E7\u05E8 \u05D8\u05D5\u05D1! \u05D4\u05D9\u05D5\u05DD \u05DE\u05EA\u05DB\u05D5\u05E0\u05E0\u05D9\u05DD \u05DC\u05DE\u05D1\u05D7\u05DF \u05D1\u05DE\u05D3\u05E2\u05D9\u05DD \u{1F52C} \u05DC\u05DA \u05DC\u05DE\u05E9\u05E8\u05D3 \u05E9\u05DC\u05DA","desk",n),300),t==="boss-out"&&setTimeout(()=>Qi.bossSays("\u05DC\u05D4\u05EA\u05E8\u05D0\u05D5\u05EA! \u{1F44B}","",n),300)}},Re={};for(let n of Object.keys(ad))Re[n]=(...t)=>{try{return od?od[n](...t):ad[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var In;try{In=new lr({antialias:!0,alpha:!!_r,preserveDrawingBuffer:!!_r})}catch(n){In=new lr({antialias:!1})}In.setPixelRatio(Math.min(window.devicePixelRatio||1,2));In.shadowMap.enabled=!0;In.shadowMap.type=Hl;document.body.appendChild(In.domElement);var Ye=new jo,cn=new wn(42,1,.3,600);Ye.add(new ea(16777215,13214586,1.5));var Ze=new na(16777215,1.9);Ze.castShadow=!0;Ze.shadow.mapSize.set(_r?1024:2048,_r?1024:2048);Ze.shadow.bias=-8e-4;Ze.shadow.normalBias=.02;Ye.add(Ze,Ze.target);function lc(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;In.setSize(n,t,!1),In.domElement.style.width=n+"px",In.domElement.style.height=t+"px",cn.aspect=n/t,cn.updateProjectionMatrix()}window.addEventListener("resize",lc);lc();var Li={};function ld(n){if(!Li[n]){let t=$l[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];Li[n]={boxes:e,bounds:Su(e)}}return Li[n]}var Yr=4/16,Ie=n=>n.model||n.id;function ac(n,t=n){let{boxes:e,bounds:i}=ld(n),s=mn(e,{seed:ur(n)}),r=new Te;if(n==="ball"){let a=new Te;a.position.y=Yr,s.position.y=-Yr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(_r){let[n,t]=_r.split(":"),e,i;if(n==="item"){e=ac(t);let c=Li[t].bounds,u=gn[t]||{};if(i={w:c.w/16,h:c.h/16,d:c.d/16,cy:u.wall||u.fly?0:c.h/32},u.wall||u.fly){let d=1/0,f=-1/0;Li[t].boxes.forEach(m=>{d=Math.min(d,m[1]),f=Math.max(f,m[1]+m[4])}),i.cy=(d+f)/32,i.h=(f-d)/16}}else{let c=Kl(t),u=Vn.get("mood")||"happy";if(c.setMood(u),jl(c,.13,{cheer:u==="cheer"?1:0,sleepy:u==="sleepy"?1:0}),c.root.position.y=0,e=new Te,e.add(c.root),u==="sleepy"){let d=new qn({map:cd(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([f,m,y])=>{let v=new ai(d);v.position.set(f,m,.2),v.scale.setScalar(y),e.add(v)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}Ye.add(e);let s=n==="item"?(gn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(cn.fov*Math.PI/360)*.62,h=new H(0,i.cy,0);cn.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),cn.lookAt(h),Ze.position.set(3,8,6),Ze.shadow.camera.left=Ze.shadow.camera.bottom=-3,Ze.shadow.camera.right=Ze.shadow.camera.top=3,Ze.shadow.camera.updateProjectionMatrix(),In.setClearColor(0,0),In.render(Ye,cn),window.__thumbDone=!0}else try{R1();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var C1=0,F1=setInterval(()=>{lc(),++C1>20&&clearInterval(F1)},250),Qi,Cs;function R1(){Ye.background=new Yt("#BFE6FF"),Ye.fog=new Ko("#BFE6FF",45,90);let n=$u(Ye),t=ec,e=Math.max(Gn.x1-Gn.x0,Gn.z1-Gn.z0),i=Math.max(18,e*.75+2),s=(l,x)=>{Ze.position.set(l+8,30,x+14),Ze.target.position.set(l,0,x)};s(t.x,t.z),Ze.shadow.camera.left=-i,Ze.shadow.camera.right=i,Ze.shadow.camera.top=i,Ze.shadow.camera.bottom=-i,Ze.shadow.camera.near=5,Ze.shadow.camera.far=80,Ze.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Di(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},h=0,c=null,u=sd(Ye),d=vn>=0&&Rt.store?Rt.store:null,f=d?{x:d.pay.x,z:d.pay.z,door:{x:d.cashier.x,z:d.cashier.z}}:null,m=l=>d&&Dn(te(l.holder.position.x,l.holder.position.z))===ws,y=vn>=0?Rt.goods:[],v=l=>y.find(x=>x.house===Dn(te(l.holder.position.x,l.holder.position.z)))||null,g=l=>y.find(x=>x.key===l)||null,p=vn>=0&&Rt.office?Rt.office:null,C=Math.max(34,Math.max(Ut.x1-Ut.x0,Ut.z1-Ut.z0)*1.05),b=!1;function P(){let l=Math.cos(a.pitch);cn.position.set(a.target.x+Math.sin(a.yaw)*l*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*l*a.dist),cn.lookAt(a.target)}function R(l,x){h=l,b=!1,o.target.copy(Di(l)).setY(.6),o.dist=Ct[l].street?20:Ct[l].garden?17:12.5,x&&(a.target.copy(o.target),a.dist=o.dist)}let F=new Map,L=new Te;Ye.add(L);function k(l){let x=Ct[l.room]||Ct[0],_=gn[Ie(l)]||{},M=Ue[Dn(l.room)]?Ue[Dn(l.room)].first:0,E=l.id.replace(/^o:/,"")===Ie(l)&&Yu(Ie(l),M);if(E&&te(E.x,E.z)===l.room)return E;let D=Math.min(1,Math.max(0,(l.x||0)/.85)),A=Math.min(1,Math.max(0,(l.y||0)/.85)),X=Ms(ur(l.id));if(_.small&&tt(l.room)){let jt=tt(l.room);return{x:jt.x0+.3+X()*(jt.x1-jt.x0-.6),z:jt.z0+.3+X()*(jt.z1-jt.z0-.6)}}if(_.wall&&!x.garden)return{x:x.x0+1+D*6,z:x.z0+.2};let vt=x.x0+1+D*(x.x1-x.x0-2),Ft=x.z0+1.3+Math.max(0,(A-.4)/.6)*(x.z1-x.z0-2.3);return{x:vt,z:Ft}}let tt=l=>fr.find(x=>x.room===l);function w(l,x){let _=Li[l]?Li[l].bounds:ld(l).bounds,M=_.w/32,E=_.d/32;return x%2?{hx:E,hz:M}:{hx:M,hz:E}}function I(l){let{obj:x,data:_}=l,M=gn[Ie(_)]||{},E=_.gx,D=_.gz;if(E==null||D==null||isNaN(E)||isNaN(D)){let ot=k(_);E=ot.x,D=ot.z}let A=te(E,D);A<0&&(A=_.room||0),l.room=A;let X=Ct[A];if(M.wall&&!X.garden){let ot=Zu(A,E,D);x.position.set(ot.x,1.85,ot.z),x.rotation.y=ot.rotY,l.wall=Ku(n,A,ot.side),l.x=ot.x,l.z=ot.z}else{let{hx:ot,hz:vt}=w(Ie(_),_.rot||0);E=Math.min(X.x1-ot-.17,Math.max(X.x0+ot+.17,E)),D=Math.min(X.z1-vt-.17,Math.max(X.z0+vt+.17,D)),X.x1-X.x0<ot*2+.34&&(E=(X.x0+X.x1)/2);let Ft=X.garden&&!M.fly?Xe.find(St=>St.gate&&St.a===A):null;Ft&&Math.abs(E-Ft.p)<ot+1&&D+vt>Ft.c-1.4&&(D=Ft.c-1.4-vt);let jt=M.fly||M.wall?1.7:M.small?qu(E,D):0;x.position.set(E,jt,D),x.rotation.y=(_.rot||0)*Math.PI/2,l.wall=null,l.x=E,l.z=D,l.baseY=jt}}let et=l=>!!(gn[Ie(l)]||{}).surface;function it(){fr.length=0;for(let l of F.values()){let x=gn[Ie(l.data)]||{};if(!x.surface||l.wall)continue;let{hx:_,hz:M}=w(Ie(l.data),l.data.rot||0);fr.push({id:l.data.id,room:l.room,x0:l.x-_,x1:l.x+_,z0:l.z-M,z1:l.z+M,y:x.surface})}}function B(l){let x=fr.find(M=>M.id===l.data.id);if(!x)return[];let _=[];for(let M of F.values()){let E=gn[Ie(M.data)]||{};M===l||!E.small||!(M.baseY>0)||M.x>x.x0&&M.x<x.x1&&M.z>x.z0&&M.z<x.z1&&_.push({rec:M,dx:M.x-l.x,dz:M.z-l.z})}return _}function q(){for(let l of F.values())(gn[Ie(l.data)]||{}).small&&!(V&&V.rec===l)&&I(l)}function j(l){let x=new Set,_=l.filter(E=>et(E)).concat(l.filter(E=>!et(E))),M=!1;for(let E of _){if(!E.inRoom)continue;!M&&!et(E)&&(it(),M=!0),x.add(E.id);let D=F.get(E.id);if(!D){let A=ac(Ie(E),E.id);L.add(A),D={obj:A,data:E},F.set(E.id,D)}V&&V.rec===D||de.has(D)||E.locked&&D.data.locked&&D.x!=null||(D.data=E,I(D))}for(let[E,D]of F)x.has(E)||(L.remove(D.obj),F.delete(E));it()}let U=new Map,W=new Te;Ye.add(W);let Z=!1,st="";function ct(l,x=Math.random){let _=Ct[l];return new H(_.x0+1.2+x()*(_.x1-_.x0-2.4),0,_.z0+1.6+x()*(_.z1-_.z0-2.8))}function _t(l,x,_){let M=te(l.x,l.z),E=[];if(M>=0&&M!==x){let D={[M]:null},A=[M];for(;A.length;){let vt=A.shift();if(vt===x)break;for(let Ft of Xe){let jt=Ft.a===vt?Ft.b:Ft.b===vt?Ft.a:-1;jt>=0&&!(jt in D)&&(D[jt]={room:vt,door:Ft},A.push(jt))}}let X=[],ot=x;for(;D[ot];)X.unshift({door:D[ot].door,from:D[ot].room,to:ot}),ot=D[ot].room;for(let{door:vt,from:Ft,to:jt}of X){let St=Di(Ft),Vt=Di(jt),Le=vt.axis==="z"?new H(vt.p,0,vt.c):new H(vt.c,0,vt.p),Me=vt.axis==="z"?Math.sign(St.z-vt.c):Math.sign(St.x-vt.c),Pe=-Me,Ge=(en,En)=>vt.axis==="z"?new H(Le.x,0,Le.z+En*en):new H(Le.x+En*en,0,Le.z);E.push(Ge(.8,Me),Le.clone(),Ge(.8,Pe))}}return E.push(_),E}function Ht(l){let x=new Set;l.forEach((_,M)=>{x.add(_.id);let E=U.get(_.id);if(E&&_.town&&E.model!==(_.model||_.id)&&(xt===E.id&&Nn(null),W.remove(E.holder),E.bubble&&E.bubble.remove(),U.delete(_.id),E=null),!E){let D=Kl(_.model||_.id),A=new Te;A.add(D.root),A.userData={kind:"char",id:_.id},D.root.traverse(vt=>{vt.userData.charId=_.id}),W.add(A);let X=_.spot?new H(_.spot.x,0,_.spot.z):_.main?Di(_.room).add(new H(.6,0,1.2)):ct(_.room,Ms(ur(_.id)));A.position.copy(X),A.rotation.y=_.yaw!=null?_.yaw:.3,E=De(_e({id:_.id,model:_.model||_.id},D),{holder:A,room:_.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),U.set(_.id,E);let ot=_.spot?null:pe(E,X.x,X.z);ot&&A.position.set(ot.x,0,ot.z),_.still&&(E.stayT=1/0),_.chair&&(E.worker=!0,E.stayT=1/0,pt(E,_.chair)),_.desk&&p&&pt(E,p.chair)&&(E.atDesk=!0,E.fromDesk=!0,R(p.mine,!0))}if(E.main=_.main,E.index=M,E.hunger=_.hunger||0,E.guest=!!_.locked,_.town&&(E.town=!0,E.awake=!0),E.room!==_.room){E.room=_.room;let D=te(E.holder.position.x,E.holder.position.z),A=!_.main&&(xt===E.id||E.stayT>0)||!!E.carrying;if(D!==_.room&&!A){E.task=null,ft(E);let X=_.main?Di(_.room).add(new H(.6,0,1.2)):ct(_.room),ot=Mt(E,X.x,X.z);E.path=ot||_t(E.holder.position,_.room,X),E.goal=null}}});for(let[_,M]of U)!x.has(_)&&!M.town&&(W.remove(M.holder),M.bubble&&M.bubble.remove(),U.delete(_))}let K=new Map;function rt(l,x,_=!0){let M=U.get(l)||U.get(K.get(l));M&&(M.awake=!0,M.talk=x,M.talkName=null,M.talkT=3.2,M.cheerT=_?1.6:0)}function Et(l,x,_,M=!1){let E=U.get(l)||U.get(K.get(l));E&&(E.awake=!0,E.talk=_,E.talkName=x||null,E.talkT=Math.max(4.5,Math.min(9,_.length*.12)),E.cheerT=M?1.6:0)}function Lt(l){let x=[];for(let M of F.values()){let E=gn[Ie(M.data)]||{};if(M.wall||E.wall||E.fly||E.flat||E.small&&M.baseY>0)continue;let{hx:D,hz:A}=w(Ie(M.data),M.data.rot||0);x.push({x0:M.x-D,x1:M.x+D,z0:M.z-A,z1:M.z+A})}let _=[];for(let M of U.values())M!==l&&_.push({x:M.holder.position.x,z:M.holder.position.z});return oc(x,_)}function Dt(l){return l.map(x=>new H(x.x,0,x.z))}function Mt(l,x,_){let M=id(Lt(l),l.holder.position.x,l.holder.position.z,x,_);return M?Dt(M):null}function pe(l,x,_){let M=Lt(l);if(!M.blocked(x,_))return null;for(let E=.25;E<3;E+=.25)for(let D=0;D<16;D++){let A=x+Math.cos(D/16*Math.PI*2)*E,X=_+Math.sin(D/16*Math.PI*2)*E;if(te(A,X)===te(x,_)&&!M.blocked(A,X))return{x:A,z:X}}return null}let Wt=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function G(l){l.path=[],l.goal=null,l.task=null,rt(l.id,Wt[Math.floor(Math.random()*Wt.length)],!1),l.shakeT=.6}function Ve(l){l.shakeT=.6,Re.onHungryNo(l.id)}function Bt(l,x){if(!f||!l)return!1;l.awake=!0,l.task=null,l.kick=null,ft(l);let _=x?f:d.entry,M=Mt(l,_.x,_.z);return M?(l.path=M,l.goal=M.length?M[M.length-1].clone():null,l.waitT=0,l.stayT=60,x?(l.selfShop=!0,l.task={type:"shop"},xt===l.id&&Nn(null),M.length||me(l)):zn(d.entry),!0):(x||G(l),!1)}function oe(){let l=new Te,x=(_,M,E,D,A,X,ot)=>{let vt=new Ne(new An(_,M,E),new li({color:D}));vt.position.set(A,X,ot),vt.castShadow=!0,l.add(vt)};x(.55,.05,.72,"#B7C0CC",0,.42,0),x(.04,.34,.72,"#C8D0DA",-.27,.6,0),x(.04,.34,.72,"#C8D0DA",.27,.6,0),x(.55,.34,.04,"#C8D0DA",0,.6,.36),x(.55,.34,.04,"#C8D0DA",0,.6,-.36),x(.6,.05,.05,"#E53935",0,.86,-.48),x(.04,.12,.12,"#C8D0DA",-.25,.8,-.42),x(.04,.12,.12,"#C8D0DA",.25,.8,-.42);for(let[_,M]of[[-.22,-.28],[.22,-.28],[-.22,.28],[.22,.28]])x(.04,.36,.04,"#8C95A3",_,.22,M),x(.06,.08,.1,"#3A3A44",_,.04,M);return l.userData.stuff=new Te,l.add(l.userData.stuff),l}function It(l,x){x&&!l.cart&&(l.cart=oe(),l.cart.position.set(0,0,.72),l.holder.add(l.cart)),l.cart&&(l.cart.visible=x),!x&&l.cart&&he(l,[])}function he(l,x){if(!l.cart)return;let _=l.cart.userData.stuff;for(;_.children.length;){let E=_.children.pop();E.material&&E.material.map&&E.material.map.dispose(),E.material&&E.material.dispose()}let M=[];for(let E of x||[])for(let D=0;D<Math.min(E.n||1,8);D++)M.push(E.e);l.cartN=M.length,M.slice(0,16).forEach((E,D)=>{let A=xc(E);A.scale.setScalar(.24);let X=D%2,ot=Math.floor(D/2)%4,vt=Math.floor(D/8);A.position.set(-.12+X*.24,.6+vt*.14,-.26+ot*.17),_.add(A)})}let qt=()=>U.get(xt)||[...U.values()].find(l=>l.main);function ae(l,x){let _=d&&d.slots.find(M=>M.food&&M.food.id===x);return!_||!l||l.carrying||l.selfShop?!1:(l.awake=!0,vi(l,_.stand.x,_.stand.z,{type:"take",food:x,yaw:_.yaw})?(l.stayT=90,zn(_.stand),xt!==l.id&&(c=l.id),!0):(G(l),!1))}function Be(l){return!d||!l?!1:(l.awake=!0,vi(l,d.pay.x,d.pay.z,{type:"pay"})?(l.stayT=90,zn(d.pay),xt!==l.id&&(c=l.id),!0):(G(l),!1))}function z(l,x,_){let M=g(x),E=M&&M.spots.find(D=>D.item.id===_);return!E||!l||l.carrying||l.selfShop?!1:(l.awake=!0,vi(l,E.stand.x,E.stand.z,{type:"buy",shop:x,id:_,yaw:E.yaw})?(l.stayT=90,zn(E.stand),xt!==l.id&&(c=l.id),!0):(G(l),!1))}function S(l,x){let _=g(x);return!_||!l?!1:(l.awake=!0,vi(l,_.pay.x,_.pay.z,{type:"gpay",shop:x})?(l.stayT=90,zn(_.pay),xt!==l.id&&(c=l.id),!0):(G(l),!1))}function Q(l,x){if(!x)return;let _=U.get(x.cashier.id),M=_?_.holder.position:x.cashier;l.holder.rotation.y=Math.atan2(M.x-l.holder.position.x,M.z-l.holder.position.z),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z))}function nt(){let l=new Yn({visible:!1});for(let x of y){x.picks=[];let _=new Te;for(let M of x.spots){let E=M.item.id;if(M.item.layout){let Le=Vr.find(en=>en.id===M.item.layout),Me=Le?ht(Le,M.size*1.25):new Te;Me.position.set(M.x,.15,M.z),Me.rotation.y=M.rot*Math.PI/2,_.add(Me);let Pe=lt(M.item);Pe.position.set(M.x,1.3,M.z),Pe.userData={kind:"goods",id:E,shop:x.key},_.add(Pe);let Ge=new Ne(new An(M.size+.3,1.2,M.size+.3),l);Ge.position.set(M.x,.6,M.z),Ge.userData={kind:"goods",id:E,shop:x.key},_.add(Ge),x.picks.push(Pe,Ge);continue}let D=M.item.paint?mn([[0,0,0,7,8,7,"#C0C7D1"],[0,1,0,7.2,5,7.2,M.item.paint],[0,8,0,6,.6,6,"#8C95A3"],[1,8.6,1,3,.4,2,M.item.paint],[0,9,0,.6,3,6.5,"#59606E"]],{seed:9}):ac(E,"disp:"+E);M.item.paint&&(Li[E]={boxes:[],bounds:{w:7.2,d:7.2,h:12}},D.scale.setScalar(2.2)),D.userData.kind="display";let A=Li[E].bounds,X=gn[E]||{},ot=Math.max(A.w,A.d)/16,vt=M.item.paint?2.2:Math.min(1,M.size*1.15/Math.max(.01,ot));D.scale.setScalar(vt);let Ft=X.fly?.9:X.wall?.35:.15;D.position.set(M.x,Ft,M.z),D.rotation.y=M.rot*Math.PI/2,_.add(D);let jt=Ft+A.h/16*vt,St=lt(M.item);St.position.set(M.x,Math.max(1.35,jt+.45),M.z),St.userData={kind:"goods",id:E,shop:x.key},_.add(St);let Vt=new Ne(new An(M.size+.2,Math.max(1.2,jt),M.size+.2),l);Vt.position.set(M.x,Math.max(1.2,jt)/2,M.z),Vt.userData={kind:"goods",id:E,shop:x.key},_.add(Vt),x.picks.push(St,Vt)}Ye.add(_)}}function ht(l,x){let _=l.rooms,M=Math.min(..._.map(St=>St.x0)),E=Math.max(..._.map(St=>St.x1)),D=Math.min(..._.map(St=>St.z0)),A=Math.max(..._.map(St=>St.z1)),X=x/Math.max(E-M,A-D),ot=(M+E)/2,vt=(D+A)/2,Ft=["#E8B98A","#B8C7E0","#D29E6C","#CDEBFF","#7ED957"],jt=[];return _.forEach((St,Vt)=>{let Le=(St.x1-St.x0)*X,Me=(St.z1-St.z0)*X,Pe=((St.x0+St.x1)/2-ot)*X,Ge=((St.z0+St.z1)/2-vt)*X;if(jt.push([Pe*16,0,Ge*16,Le*16,.6,Me*16,Ft[Vt]||"#FFFFFF"]),Vt===4)return;let en=.5,En=3.5;jt.push([Pe*16,0,(Ge-Me/2)*16+en/2,Le*16,En,en,"#FFF1DC"],[Pe*16,0,(Ge+Me/2)*16-en/2,Le*16,En,en,"#FFF1DC"]),jt.push([(Pe-Le/2)*16+en/2,0,Ge*16,en,En,Me*16,"#FFF1DC"],[(Pe+Le/2)*16-en/2,0,Ge*16,en,En,Me*16,"#FFF1DC"])}),mn(jt,{seed:5,jitter:.01})}function lt(l){let x=document.createElement("canvas"),_=x.getContext("2d");x.width=240,x.height=150,_.fillStyle="rgba(255,255,255,0.96)";let M=20;_.beginPath(),_.moveTo(M,0),_.arcTo(x.width,0,x.width,x.height,M),_.arcTo(x.width,x.height,0,x.height,M),_.arcTo(0,x.height,0,0,M),_.arcTo(0,0,x.width,0,M),_.closePath(),_.fill(),_.strokeStyle="#8E6CFF",_.lineWidth=6,_.stroke(),_.textAlign="center",_.textBaseline="middle",_.font="48px sans-serif",_.fillText(l.emoji||"",x.width/2,36),_.fillStyle="#3A2A4D",_.font="bold 34px sans-serif",_.fillText(l.en||l.id,x.width/2,86,x.width-16),_.fillStyle="#E8590C",_.font="bold 30px sans-serif",_.fillText(l.tag||l.price+" \u20AA",x.width/2,124,x.width-16);let E=new Zn(x);E.colorSpace=Ke;let D=new ai(new qn({map:E,depthWrite:!1}));return D.scale.set(.62*(x.width/x.height),.62,1),D}function Jt(l){let x=U.get(d.cashier.id),_=x?x.holder.position:d.cashier;l.holder.rotation.y=Math.atan2(_.x-l.holder.position.x,_.z-l.holder.position.z),x&&(x.holder.rotation.y=Math.atan2(l.holder.position.x-x.holder.position.x,l.holder.position.z-x.holder.position.z))}function kt(l,x,_){l.awake=!0,l.task=null,ft(l);let M=Mt(l,x,_);return M?(l.path=M,l.goal=M[M.length-1].clone(),l.waitT=0,l.stayT=25,zn(l.goal),!0):(G(l),!1)}function pt(l,x){let _=F.get(x);return!_||!Gt(_)?!1:(l.seat={id:x,i:0,kind:"sit"},l.seatT=1/0,l.path=[],l.goal=null,dt(l,_),!0)}let yt=l=>p&&Dn(te(l.holder.position.x,l.holder.position.z))===Wr;function ee(l){return p?l.hunger>=2||l.selfShop?(Ve(l),!1):(l.awake=!0,l.atDesk&&l.seat&&l.seat.id===p.chair?(Re.onWork(l.id,"desk"),!0):yt(l)&&te(l.holder.position.x,l.holder.position.z)!==p.lobby&&l.assigned?Oe(l):vi(l,p.meet.x,p.meet.z,{type:"boss"})?(l.stayT=90,zn(p.meet),!0):(G(l),!1)):!1}function ut(l,x){if(l.bossT>0)return;l.bossT=5;let _=U.get(p.boss.id);x||(l.path=[],l.goal=null,l.task=null,_&&(l.holder.rotation.y=Math.atan2(_.holder.position.x-l.holder.position.x,_.holder.position.z-l.holder.position.z))),_&&(_.holder.rotation.y=Math.atan2(l.holder.position.x-_.holder.position.x,l.holder.position.z-_.holder.position.z)),Re.onWork(l.id,x?"boss-out":"boss")}function Oe(l){let x=p&&F.get(p.chair);return x?(l.awake=!0,l.stayT=90,xt!==l.id&&(c=l.id),mt(l,x,null,!1)):!1}let se=0;function zt(l){if(!p)return;for(let _ of U.values())_.bossT>0&&(_.bossT-=l),_.deskT>0&&(_.deskT-=l,_.deskT<=0&&Oe(_));if(se-=l,se>0)return;se=.25;let x=fe.id!=null&&Math.hypot(fe.x,fe.y)>=.15;for(let _ of U.values()){if(_.guest||_.town)continue;let M=te(_.holder.position.x,_.holder.position.z);M===p.lobby?(!_.inLobby&&!(_.task&&_.task.type==="boss")&&ut(_,!!_.fromDesk),_.inLobby||(_.fromDesk=!1),_.inLobby=!0):_.inLobby=!1,M===p.mine?!_.inMine&&!_.seat&&!_.task&&!(xt===_.id&&x)&&(_.inMine=!0,Oe(_)):_.inMine=!1,_.atDesk&&!(_.seat&&_.seat.id===p.chair)&&(_.atDesk=!1,Re.onWork(_.id,"left"))}}let At={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"],piano:["\u{1F3B9}"]},wt=l=>l[Math.floor(Math.random()*l.length)],Gt=l=>Au[Ie(l.data)];function Xt(l,x){let _=Gt(l),[M,E,D=0]=_.spots[x],A=(l.data.rot||0)*Math.PI/2,X=M/16,ot=E/16;return{x:l.x+X*Math.cos(A)+ot*Math.sin(A),z:l.z-X*Math.sin(A)+ot*Math.cos(A),yaw:A+D,y:_.y/16,kind:_.kind||"sit"}}function Ae(l,x,_){for(let M of U.values())if(M!==_&&(M.seat&&M.seat.id===l.data.id&&M.seat.i===x||M.task&&M.task.type==="sit"&&M.task.id===l.data.id&&M.task.i===x))return!0;return!1}function O(l,x,_){let M=Lt(l);for(let E of[0,Math.PI/2,-Math.PI/2,Math.PI]){let D=Math.sin(_.yaw+E),A=Math.cos(_.yaw+E);for(let X=.35;X<2.4;X+=.1){let ot=_.x+D*X,vt=_.z+A*X;if(te(ot,vt)===x.room&&!M.blocked(ot,vt))return{x:ot,z:vt}}}return null}function mt(l,x,_,M){let E=Gt(x);if(!E||x.wall)return!1;if(l.seat&&l.seat.id===x.data.id)return!0;let D=E.spots.map((A,X)=>X).filter(A=>!Ae(x,A,l)).map(A=>({i:A,sp:Xt(x,A)})).sort((A,X)=>_?Math.hypot(A.sp.x-_.x,A.sp.z-_.z)-Math.hypot(X.sp.x-_.x,X.sp.z-_.z):0);if(!D.length)return M||rt(l.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;ft(l);for(let{i:A,sp:X}of D){let ot=O(l,x,X);if(!ot)continue;let vt=Mt(l,ot.x,ot.z);if(vt)return l.task={type:"sit",id:x.data.id,i:A,forever:!M},l.path=vt,l.goal=vt.length?vt[vt.length-1].clone():null,l.waitT=0,M||zn(new H(X.x,0,X.z)),vt.length||me(l),!0}return M||G(l),!1}function J(l,x,_,M){let E=Xt(x,_);if(l.seat={id:x.data.id,i:_,kind:E.kind},l.seatT=M?1/0:12+Math.random()*14,l.path=[],l.goal=null,dt(l,x),l.eatAfter){l.eatAfter=!1,l.seatT=Math.max(l.seatT,no+3),Ps(l);return}if(p&&x.data.id===p.chair){l.atDesk=!0,l.fromDesk=!0,l.seatT=1/0,rt(l.id,"\u{1F4BB} \u05DC\u05E2\u05D1\u05D5\u05D3\u05D4!",!1),Re.onWork(l.id,"desk");return}if(E.kind==="piano"){pd(l);return}rt(l.id,wt(At[E.kind]),!1)}function dt(l,x){let _=Xt(x,l.seat.i);l.holder.position.set(_.x,0,_.z),l.holder.rotation.y=_.yaw,l.seatY=_.y}function ft(l){if(!l.seat)return;let x=F.get(l.seat.id),{kind:_,i:M}=l.seat;if(l.seat=null,l.player&&pc(l),l.root.rotation.x=0,x&&Gt(x)){let D=O(l,x,Xt(x,M));D&&l.holder.position.set(D.x,0,D.z)}let E=pe(l,l.holder.position.x,l.holder.position.z);E&&l.holder.position.set(E.x,0,E.z),_==="toilet"&&rt(l.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function re(l,x,_){ft(l);let M=l.holder.position,E=Math.atan2(x.x-M.x,x.z-M.z),D=Lt(l);for(let A=0;A<12;A++){let X=E+(A%2?1:-1)*Math.ceil(A/2)*(Math.PI/6),ot=x.x-Math.sin(X)*.62,vt=x.z-Math.cos(X)*.62;if(te(ot,vt)<0||D.blocked(ot,vt))continue;let Ft=Math.hypot(ot-M.x,vt-M.z)<.15?[]:Mt(l,ot,vt);if(Ft)return l.task={type:"kick",id:x.data.id,tries:0},_||(l.stayT=25),l.path=Ft,l.goal=Ft.length?Ft[Ft.length-1].clone():null,l.waitT=0,Ft.length||me(l),!0}return _||G(l),!1}function me(l){let x=l.task;if(l.task=null,!x)return;if(x.type==="shop"){l.selfShop=!1,l.atShop=!0,d&&Jt(l),l.homeT=6,Re.onAtShop(l.id,!0);return}if(x.type==="deliver"){so(l,x.eaters);return}if(x.type==="take"){l.holder.rotation.y=x.yaw,l.stayT=90,Re.onShop(l.id,"take:"+x.food);return}if(x.type==="pay"){Jt(l),l.stayT=90,Re.onShop(l.id,"pay");return}if(x.type==="buy"){l.holder.rotation.y=x.yaw,l.stayT=90,Re.onGoods(l.id,x.shop,"take:"+x.id);return}if(x.type==="gpay"){Q(l,g(x.shop)),l.stayT=90,Re.onGoods(l.id,x.shop,"pay");return}if(x.type==="boss"){ut(l,!1);return}if(x.type==="eat"){Ps(l);return}let _=F.get(x.id);if(!_){l.eatAfter&&(l.eatAfter=!1,Ps(l));return}if(x.type==="sit")Gt(_)&&!Ae(_,x.i,l)?J(l,_,x.i,x.forever):l.eatAfter&&(l.eatAfter=!1,Ps(l));else if(x.type==="kick"){let M=l.holder.position;if(Math.hypot(_.x-M.x,_.z-M.z)>1.1){(x.tries||0)<3&&re(l,_,!0)&&(l.task.tries=(x.tries||0)+1);return}l.kick={rec:_,t:0,done:!1,forever:x.forever},l.holder.rotation.y=Math.atan2(_.x-M.x,_.z-M.z)}}let Qe=.5;function Tn(l,x){let _=l.kick;_.t+=x;let M=_.t/Qe;if(l.legR.rotation.x=M<.4?.7*(M/.4):.7-1.9*Math.min(1,(M-.4)/.35),l.legL.rotation.x=0,l.armL.rotation.x=-l.legR.rotation.x*.6,l.armR.rotation.x=l.legR.rotation.x*.6,!_.done&&M>=.6&&(_.done=!0,F.has(_.rec.data.id))){let E=l.holder.position,D=_.rec.x-E.x,A=_.rec.z-E.z,X=Math.hypot(D,A)||1,ot=5.5+Math.random()*1.5;tn(_.rec,D/X*ot,A/X*ot,l),Math.random()<.5&&rt(l.id,wt(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}M>=1&&(l.kick=null)}let de=new Set;function tn(l,x,_,M){l.vel={x,z:_},l.kicker=M||null,de.add(l)}function Ln(l){l.vel=null,de.delete(l),ye(l)}let ts=1.2,qr=7/16;function es(l,x,_){let M=(l.data.rot||0)*Math.PI/2,E=x-l.x,D=_-l.z;return{lx:E*Math.cos(M)-D*Math.sin(M),lz:E*Math.sin(M)+D*Math.cos(M)}}function Zr(l,x){if(!F.has(l.data.id)||V&&V.rec===l){de.delete(l),l.vel=null;return}let _=l.vel,M=[],E=[];for(let Ft of F.values()){if(Ft===l)continue;let jt=gn[Ie(Ft.data)]||{};if(Ft.wall||jt.wall||jt.fly||jt.flat||jt.small&&Ft.baseY>0)continue;if(Ie(Ft.data)==="goal"){E.push(Ft);continue}let{hx:St,hz:Vt}=w(Ie(Ft.data),Ft.data.rot||0);M.push({x0:Ft.x-St,x1:Ft.x+St,z0:Ft.z-Vt,z1:Ft.z+Vt})}let D=[];for(let Ft of U.values())Ft.seat||D.push({x:Ft.holder.position.x,z:Ft.holder.position.z});let A=oc(M,D),X=!A.blocked(l.x,l.z),ot=Math.ceil(Math.hypot(_.x,_.z)*x/.08)||1;for(let Ft=0;Ft<ot;Ft++){let jt=x/ot,St=l.x+_.x*jt,Vt=l.z+_.z*jt;if(X){let Me=Dn(l.room),Pe=(Ge,en)=>A.blocked(Ge,en)||Dn(te(Ge,en))!==Me;Pe(St,l.z)&&(_.x=-_.x*.65,St=l.x),Pe(St,Vt)&&(_.z=-_.z*.65,Vt=l.z),Pe(St,Vt)&&(St=l.x,Vt=l.z)}for(let Me of E){let Pe=es(Me,l.x,l.z),Ge=es(Me,St,Vt);if(Math.abs(Ge.lx)<ts+Yr&&Math.abs(Ge.lz)<qr+Yr){if(Pe.lz>=qr&&Math.abs(Ge.lx)<ts-.1){let En=(Me.data.rot||0)*Math.PI/2,Qn=Math.max(-ts+.3,Math.min(ts-.3,Ge.lx)),ro=-.05;l.x=Me.x+Qn*Math.cos(En)+ro*Math.sin(En),l.z=Me.z-Qn*Math.sin(En)+ro*Math.cos(En),l.data=De(_e({},l.data),{gx:l.x,gz:l.z}),I(l),Fs(l,Me),Ln(l);return}_.x=-_.x*.6,_.z=-_.z*.6,St=l.x,Vt=l.z}}let Le=Math.hypot(St-l.x,Vt-l.z);if(Le>0){let Me=new H((Vt-l.z)/Le,0,-(St-l.x)/Le);Me.applyAxisAngle(new H(0,1,0),-l.obj.rotation.y);let Pe=l.obj.userData.spin;Pe&&Pe.quaternion.premultiply(new pi().setFromAxisAngle(Me,Le/Yr))}l.data=De(_e({},l.data),{gx:St,gz:Vt}),I(l)}let vt=Math.exp(-1.1*x);_.x*=vt,_.z*=vt,Math.hypot(_.x,_.z)<.25&&Ln(l)}function Fs(l,x){let _=te(x.x,x.z),M=l.kicker;M&&U.has(M.id)&&rt(M.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let E of U.values())E===M||E.asleep||te(E.holder.position.x,E.holder.position.z)===_&&rt(E.id,wt(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function $r(l){if(Math.random()>.3||l.hunger>=2)return!1;let x=te(l.holder.position.x,l.holder.position.z),_=[...F.values()].filter(D=>D.room===x&&!D.wall),M=_.filter(D=>Ie(D.data)==="ball"&&!D.vel),E=_.filter(D=>{let A=Gt(D);return A&&!A.kind});return M.length&&Math.random()<.45?re(l,wt(M),!0):E.length?mt(l,wt(E),null,!0):!1}function Jr(l,x,_){l.bubble||(l.bubble=document.createElement("div"),l.bubble.className="bubble",r.appendChild(l.bubble));let M=(_||"")+"|"+x;if(l.bubble.dataset.key!==M){if(l.bubble.dataset.key=M,l.bubble.textContent="",l.bubble.classList.toggle("en",!!_),_){let ot=document.createElement("div");ot.className="who",ot.textContent=_,l.bubble.appendChild(ot)}l.bubble.appendChild(document.createTextNode(x))}let E=l.holder.position.clone();E.y+=1.95,E.project(cn);let D=(E.x*.5+.5)*window.innerWidth,A=(-E.y*.5+.5)*window.innerHeight;l.bubble.style.display=E.z<1?"block":"none";let X=_?Math.min(120,window.innerWidth/2-4):90;l.bubble.style.left=Math.round(Math.min(window.innerWidth-X,Math.max(X,D)))+"px",l.bubble.style.top=Math.round(Math.max(30,A))+"px"}let yr=new sa,Kr=new $t,ma=new ii(new H(0,1,0),0),T=new Map,N=null,V=null,$={id:null,t:0},Y=null;function bt(l,x){let _=In.domElement.getBoundingClientRect();Kr.set((l-_.left)/_.width*2-1,-((x-_.top)/_.height)*2+1),yr.setFromCamera(Kr,cn)}function Tt(l,x){bt(l,x);let _=[];for(let E of F.values())E.obj.visible&&_.push(E.obj);for(let E of U.values())_.push(E.holder);n.foodPicks&&d&&xa===ws&&_.push(...n.foodPicks);for(let E of y)E.picks&&xa===E.house&&_.push(...E.picks);let M=yr.intersectObjects(_,!0);for(let E of M){let D=E.object;for(;D&&!D.userData.kind;)D=D.parent;if(D){if(D.userData.kind==="item")return{kind:"item",id:D.userData.id,point:E.point};if(D.userData.kind==="char")return{kind:"char",id:D.userData.id,point:E.point};if(D.userData.kind==="food")return{kind:"food",id:D.userData.id,point:E.point};if(D.userData.kind==="goods")return{kind:"goods",id:D.userData.id,shop:D.userData.shop,point:E.point}}}return null}function Nt(l,x){bt(l,x);let _=new H;return yr.ray.intersectPlane(ma,_)?_:null}let Ot=In.domElement;Ot.addEventListener("pointerdown",l=>{if(Ot.setPointerCapture(l.pointerId),T.set(l.pointerId,{x:l.clientX,y:l.clientY}),T.size===2){Wn();let[_,M]=[...T.values()];N={type:"pinch",d:Math.hypot(_.x-M.x,_.y-M.y),mx:(_.x+M.x)/2,my:(_.y+M.y)/2,dist:o.dist};return}if(T.size>2)return;let x=Tt(l.clientX,l.clientY);N={type:"press",x0:l.clientX,y0:l.clientY,x:l.clientX,y:l.clientY,t0:performance.now(),hit:x,moved:!1}}),Ot.addEventListener("pointermove",l=>{if(!T.has(l.pointerId))return;let x=T.get(l.pointerId);if(T.set(l.pointerId,{x:l.clientX,y:l.clientY}),!N)return;if(N.type==="pinch"&&T.size>=2){let[E,D]=[...T.values()],A=Math.hypot(E.x-D.x,E.y-D.y);o.dist=Math.min(C,Math.max(4,N.dist*N.d/Math.max(A,1))),a.dist=o.dist;let X=(E.x+D.x)/2,ot=(E.y+D.y)/2;Zt(X-N.mx,ot-N.my),N.mx=X,N.my=ot;return}if(N.type!=="press"&&N.type!=="turn"&&N.type!=="drag")return;let _=l.clientX-x.x,M=l.clientY-x.y;if(N.type==="press"){if(Math.hypot(l.clientX-N.x0,l.clientY-N.y0)<10)return;N.moved=!0;let E=N.hit;E&&E.kind==="item"&&!xt&&!(F.get(E.id)&&F.get(E.id).data.locked)?He(E):N.type="turn"}N.type==="turn"?(o.yaw-=_*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+M*.006)),a.yaw=o.yaw,a.pitch=o.pitch):N.type==="drag"&&Mn(l.clientX,l.clientY)});let ne=l=>{if(T.delete(l.pointerId),!!N){if(N.type==="pinch"){T.size===0&&(N=null);return}N.type==="press"&&!N.moved&&Kt(N.hit,l.clientX,l.clientY),N.type==="drag"&&Wn(),N=null}};Ot.addEventListener("pointerup",ne),Ot.addEventListener("pointercancel",ne),Ot.addEventListener("wheel",l=>{l.preventDefault(),o.dist=Math.min(C,Math.max(4,o.dist*(l.deltaY>0?1.1:.9)))},{passive:!1});function Zt(l,x){c=null;let _=a.dist*.0018,M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(M,-l*_).addScaledVector(E,x*_),o.target.x=Math.min(Ut.x1+2,Math.max(Ut.x0-2,o.target.x)),o.target.z=Math.min(Ut.z1+2,Math.max(Ut.z0-2,o.target.z)),a.target.copy(o.target)}function Kt(l,x,_){if(l&&l.kind==="goods"){let D=qt();D&&!D.guest&&z(D,l.shop,l.id);return}if(l&&l.kind==="food"){let D=qt();D&&!D.guest&&ae(D,l.id);return}if(l&&l.kind==="char"&&U.get(l.id)&&U.get(l.id).guest){let D=qt();D&&d&&l.id===d.cashier.id&&m(D)&&D.cartN>0&&Be(D);let A=y.find(vt=>vt.cashier.id===l.id);D&&A&&v(D)===A&&D.cartN>0&&S(D,A.key);let X=U.get(l.id),ot=/^[tw]:/.test(l.id)&&!(p&&l.id===p.boss.id)&&X.model&&l.id.slice(2)!==X.model?l.id.slice(0,2)+X.model:l.id;ot!==l.id&&K.set(ot,l.id),Re.onTapBuddy(ot);return}if(l&&l.kind==="char"){if(xt===l.id){Nn(null);return}Nn(l.id),Re.onTapBuddy(l.id);return}if(xt){let D=U.get(xt),A=l?l.point.clone().setY(0):Nt(x,_);if(!D||!A)return;let X=l&&l.kind==="item"?F.get(l.id):null;if(D.hunger>=2&&!(d&&!X&&(Xu(Dn(te(A.x,A.z)))||Math.hypot(A.x-d.door.x,A.z-d.door.z)<9))){Ve(D);return}if(X&&Gt(X)&&Gt(X).kind==="piano"&&(pa(),D.player&&D.seat&&D.seat.id===X.data.id)){ga(D,D.player.tune+1);return}if(X&&Gt(X)){D.awake=!0,D.stayT=25,mt(D,X,A,!1);return}if(X&&Ie(X.data)==="ball"){D.awake=!0,re(D,X,!1);return}if(te(A.x,A.z)<0){Nn(null);return}kt(D,A.x,A.z);return}if(!l){let D=Nt(x,_),A=performance.now();if(D){let X=te(D.x,D.z);if(X>=0&&$.id==="floor"+X&&A-$.t<350){Dn(X)===0&&Re.onFocus(X),R(X),$={id:null,t:0};return}$={id:"floor"+X,t:A}}return}let M=F.get(l.id)&&F.get(l.id).data.locked,E=performance.now();if(!M&&$.id===l.id&&E-$.t<350){clearTimeout(Y),$={id:null,t:0},Re.onStore(l.id);return}$={id:l.id,t:E},clearTimeout(Y),Y=setTimeout(()=>{let D=F.get(l.id);if(!D)return;let A=gn[Ie(D.data)]||{};if(Ie(D.data)==="ball"){let ot=D.x-cn.position.x,vt=D.z-cn.position.z,Ft=Math.hypot(ot,vt)||1;tn(D,ot/Ft*4,vt/Ft*4,null);return}if(A.wall&&!Ct[D.room].garden||D.data.locked)return;let X=B(D);if(D.data=De(_e({},D.data),{rot:((D.data.rot||0)+1)%4,gx:D.x,gz:D.z}),I(D),ye(D),A.surface){it();for(let ot of X)ot.rec.data=De(_e({},ot.rec.data),{gx:D.x+ot.dz,gz:D.z-ot.dx,rot:((ot.rec.data.rot||0)+1)%4}),I(ot.rec),ye(ot.rec);q()}},360)}function He(l){N.type="drag";let x=F.get(l.id);if(!x){N.type="turn";return}let _=Nt(N.x0,N.y0)||new H(x.x,0,x.z);V={kind:"item",rec:x,dx:x.x-_.x,dz:x.z-_.z,on:B(x)}}function Mn(l,x){if(!V)return;let _=Nt(l,x);if(!_)return;let M=Math.min(Gn.x1-.3,Math.max(Gn.x0+.3,_.x+V.dx)),E=Math.min(Gn.z1-.3,Math.max(Gn.z0+.3,_.z+V.dz));if(Dn(te(M,E))!==0)return;let D=V.rec;D.data=De(_e({},D.data),{gx:M,gz:E}),I(D),qe(),D.obj.position.y+=.25;for(let A of V.on)A.rec.obj.position.y+=.25}function qe(){if(!V.on.length&&!et(V.rec.data))return;let l=V.rec;it();for(let x of V.on)x.rec.data=De(_e({},x.rec.data),{gx:l.x+x.dx,gz:l.z+x.dz}),I(x.rec)}function Wn(){if(!V)return;let l=V.rec;I(l),qe(),ye(l);for(let _ of V.on)ye(_.rec);let x=et(l.data);V=null,x&&q()}function ye(l){if(l.data.locked){l.data=De(_e({},l.data),{gx:l.x,gz:l.z});return}l.data=De(_e({},l.data),{gx:l.x,gz:l.z,room:l.room});let x=Ue[0],_=l.x-x.ox,M=l.z-x.oz,E=l.data.rot||0;if(x.turn){let D=x.turn.back(_,M);_=D.x,M=D.z,E=(E+4-x.turn.rot)%4}Re.onMoved(l.data.id,_,M,E,l.room)}let xt=null,vr=new Yn({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),xe=new Ne(new Or(.42,.56,32),vr);xe.rotation.x=-Math.PI/2,xe.visible=!1,Ye.add(xe);let Jn=new Yn({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),ns=new Ne(new Or(.16,.3,24),Jn);ns.rotation.x=-Math.PI/2,Ye.add(ns);let Kn=0;function zn(l){ns.position.set(l.x,.04,l.z),Kn=1.4}let ve=document.createElement("div");ve.id="joy",ve.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(ve);let yi=ve.querySelector(".knob"),fe={id:null,x:0,y:0,cx:0,cy:0},hn=52;function is(){yi.style.transform=`translate(${fe.x*hn}px, ${fe.y*hn}px)`}ve.addEventListener("pointerdown",l=>{if(l.target.classList.contains("close"))return;l.preventDefault(),l.stopPropagation(),ve.setPointerCapture(l.pointerId);let x=ve.getBoundingClientRect();fe.id=l.pointerId,fe.cx=x.left+x.width/2,fe.cy=x.top+x.height/2,jr(l)});function jr(l){let x=(l.clientX-fe.cx)/hn,_=(l.clientY-fe.cy)/hn,M=Math.hypot(x,_);M>1&&(x/=M,_/=M),fe.x=x,fe.y=_,is()}ve.addEventListener("pointermove",l=>{l.pointerId===fe.id&&jr(l)});let Mr=l=>{l.pointerId===fe.id&&(fe.id=null,fe.x=fe.y=0,is())};ve.addEventListener("pointerup",Mr),ve.addEventListener("pointercancel",Mr),ve.querySelector(".close").addEventListener("click",l=>{l.stopPropagation(),Nn(null)});function Nn(l){let x=l&&U.get(l);x&&x.selfShop&&(Re.onHungryNo(l),l=null),xt=l&&U.has(l)?l:null,xe.visible=!!xt,ve.style.display=xt?"block":"none",fe.id=null,fe.x=fe.y=0,is()}Nn(null);function hd(l,x){let _=Math.hypot(fe.x,fe.y);if(_<.15){l.joyWalk=0;return}l.task=null,l.kick=null,ft(l);let M=new H(Math.cos(a.yaw),0,-Math.sin(a.yaw)),E=new H(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),D=M.multiplyScalar(fe.x).addScaledVector(E,-fe.y),A=3.4*Math.min(1,_),X=l.holder.position,ot=Lt(l),vt=ot.blocked(X.x,X.z),Ft=(Le,Me)=>!ot.blocked(Le,Me)||vt&&!ot.blockedStatic(Le,Me)&&cc(ot,Le,Me)>cc(ot,X.x,X.z),jt=D.x*A*x/Math.max(_,1e-6)*Math.min(1,_),St=D.z*A*x/Math.max(_,1e-6)*Math.min(1,_);Ft(X.x+jt,X.z+St)?(X.x+=jt,X.z+=St):Ft(X.x+jt,X.z)?X.x+=jt:Ft(X.x,X.z+St)&&(X.z+=St),l.path=[],l.goal=null,l.stayT=25,l.awake=!0,hc(l,Math.atan2(D.x,D.z),x),l.joyWalk=1,o.target.set(X.x,.6,X.z),b=!1;let Vt=te(X.x,X.z);Vt>=0&&(h=Vt)}function cc(l,x,_){let M=1/0;for(let E of l.others)M=Math.min(M,Math.hypot(E.x-x,E.z-_));return M}function hc(l,x,_){let M=x-l.holder.rotation.y;M=Math.atan2(Math.sin(M),Math.cos(M)),l.holder.rotation.y+=M*Math.min(1,_*10)}let Er=(l,x,_)=>{let M=document.createElement("button");M.textContent=l,M.title=x,M.addEventListener("click",E=>{E.stopPropagation(),_()}),document.getElementById("buttons").appendChild(M)},ss=!1;try{ss=localStorage.getItem("wallsUp")==="1"}catch(l){}Er("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),Er("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(C,e*1.6),o.dist*1.33),o.dist>=C-.5&&vn>=0&&(o.target.set((Ut.x0+Ut.x1)/2,.6,(Ut.z0+Ut.z1)/2),o.pitch=Math.max(o.pitch,1))}),Er("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),Er("\u{1F3E0}","whole house",()=>{if(b){R(h);return}b=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),Er("\u{1F9F1}","walls",()=>{ss=!ss;try{localStorage.setItem("wallsUp",ss?"1":"0")}catch(l){}uc.classList.toggle("on",ss)});let uc=document.getElementById("buttons").lastElementChild;uc.classList.toggle("on",ss);let ud=new ia,jn=0,Qr=[],dd=0;function dc(){try{fd()}catch(l){++dd===1&&window.houseError&&window.houseError(l&&l.message?l.message:String(l))}requestAnimationFrame(dc)}function fd(){let l=Math.min(.05,ud.getDelta());jn+=l;let x=Math.min(1,l*6);a.yaw+=(o.yaw-a.yaw)*x,a.pitch+=(o.pitch-a.pitch)*x,a.dist+=(o.dist-a.dist)*x,a.target.lerp(o.target,x),P(),vn>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let _=U.get(xt)||[...U.values()].find(A=>A.main),M=_?Dn(te(_.holder.position.x,_.holder.position.z)):0;xa=M,Ju(n,cn.position,a.target,l,ss,M),p&&p.sign&&(p.sign.visible=M!==Wr),d&&d.sign&&(d.sign.visible=M!==ws);for(let A of y)A.sign&&(A.sign.visible=M!==A.house);let E=[];for(let A of U.values())E.push({x:A.holder.position.x,z:A.holder.position.z});if(u.update(l,E),c){let A=U.get(c);!A||!A.path.length&&!A.task?c=null:o.target.set(A.holder.position.x,.6,A.holder.position.z)}Ye.fog.near=45+a.dist*1.5,Ye.fog.far=90+a.dist*3;for(let A of F.values())A.obj.visible=!(A.wall&&A.wall.k<.6),(gn[Ie(A.data)]||{}).fly&&!(V&&V.rec===A)&&(A.obj.position.y=A.baseY+Math.sin(jn*2+A.x)*.15,A.obj.rotation.y=(A.data.rot||0)*Math.PI/2+Math.sin(jn*.7+A.z)*.6);let D=!1;xt&&!U.has(xt)&&Nn(null);for(let A of U.values()){let X=Z&&!A.awake,ot=0;if(A.stayT>0&&(A.stayT-=l),A.seat&&!(xt===A.id&&fe.id!=null&&Math.hypot(fe.x,fe.y)>=.15)){let St=F.get(A.seat.id);!St||St.wall||!Gt(St)?ft(A):(dt(A,St),A.seatT-=l,A.seatT<=0&&!X&&(ft(A),A.idle=1+Math.random()*3))}else if(!A.kick){if(xt===A.id&&fe.id!=null)hd(A,l),ot=A.joyWalk;else if(A.path.length){let St=A.path[0],Vt=new H().subVectors(St,A.holder.position).setY(0),Le=!A.town&&A.goal&&(Ct[te(A.holder.position.x,A.holder.position.z)]||{}).street,Pe=(A.main||A.goal?3.2:1.6)*(Le?1.8:1)*l,Ge=A.holder.position.x+(Vt.length()>0?Vt.x/Vt.length()*Math.min(Pe,Vt.length()):0),en=A.holder.position.z+(Vt.length()>0?Vt.z/Vt.length()*Math.min(Pe,Vt.length()):0),En=!1;for(let Qn of U.values()){if(Qn===A)continue;let ro=Math.hypot(Qn.holder.position.x-A.holder.position.x,Qn.holder.position.z-A.holder.position.z),Mc=Math.hypot(Qn.holder.position.x-Ge,Qn.holder.position.z-en);if(Mc<xr*2&&Mc<ro){En=!0;break}}if(En)if(A.goal){if(A.waitT=(A.waitT||0)+l,A.waitT>.8){A.waitT=0;let Qn=Mt(A,A.goal.x,A.goal.z);Qn?A.path=Qn:G(A)}}else A.path=[],A.idle=1+Math.random()*2;else Vt.length()<=Pe?(A.holder.position.copy(St),A.path.shift(),ot=1,A.path.length||(A.goal=null,A.task&&me(A))):(Vt.normalize(),A.holder.position.addScaledVector(Vt,Pe),hc(A,Math.atan2(Vt.x,Vt.z),l),ot=1)}else if(!X){if(A.idle-=l,A.idle<=0&&(A.idle=3+Math.random()*5,!(!A.main&&!(A.stayT>0)&&xt!==A.id&&$r(A))))if(!A.main&&!(A.stayT>0)&&xt!==A.id){let St=te(A.holder.position.x,A.holder.position.z),Vt=ct(A.town&&St>=0?Pd(St):St>=0?St:A.room);A.path=Mt(A,Vt.x,Vt.z)||[]}else A.lookAtCam=!0;if(A.lookAtCam||A.talkT>0){let Vt=Math.atan2(cn.position.x-A.holder.position.x,cn.position.z-A.holder.position.z)-A.holder.rotation.y;Vt=Math.atan2(Math.sin(Vt),Math.cos(Vt)),A.holder.rotation.y+=Vt*Math.min(1,l*5),Math.abs(Vt)<.05&&(A.lookAtCam=!1)}}}A.talkT>0&&(A.talkT-=l),A.cheerT>0&&(A.cheerT-=l);let vt=A.cheerT>0?1:0;A.setMood(vt?"cheer":X?"sleepy":"happy");let Ft=A.seat&&A.seat.kind==="bed";if(jl(A,jn+A.phase,{walking:ot,cheer:A.seat?0:vt,sleepy:X||Ft?1:0}),Ft&&A.setMood("sleepy"),A.seat)if(Ft)A.root.rotation.x=-Math.PI/2,A.root.position.y=A.seatY,A.legL.rotation.x=A.legR.rotation.x=0,A.armL.rotation.x=A.armR.rotation.x=0;else if(A.root.rotation.x=0,A.root.position.y=A.seatY-7/16,A.legL.rotation.x=A.legR.rotation.x=-1.45,A.armL.rotation.x=A.armR.rotation.x=-.35,vt)A.armL.rotation.z=2.5,A.armR.rotation.z=-2.5;else if(A.player){let St=A.pressT>0?A.pressT/.16:0;A.armL.rotation.x=-1.2+(A.hand===0?St*.25:Math.sin(jn*3+A.phase)*.04),A.armR.rotation.x=-1.2+(A.hand===1?St*.25:Math.sin(jn*3+A.phase+2)*.04),A.armL.rotation.z=.12,A.armR.rotation.z=-.12,A.head.rotation.z=Math.sin(jn*2.2+A.phase)*.1}else(A.worker||A.atDesk)&&(A.armL.rotation.x=-1.15+Math.sin(jn*13+A.phase)*.12,A.armR.rotation.x=-1.15+Math.sin(jn*11+A.phase+1)*.12);A.kick&&Tn(A,l),A.player&&md(A,l),A.eatT>0&&Ed(A,l),!A.guest&&!A.town&&(yd(A,l),bd(A,l)),A.shakeT>0?(A.shakeT-=l,A.root.rotation.y=Math.sin(A.shakeT*30)*.25*(A.shakeT/.6)):A.root.rotation.y=0,xt===A.id&&(xe.position.set(A.holder.position.x,A.seat?A.seatY+.03:.04,A.holder.position.z),xe.scale.setScalar(1+Math.sin(jn*5)*.08));let jt=A.talkT>0?A.talk:null;!jt&&X&&!D&&st&&te(A.holder.position.x,A.holder.position.z)===h&&(jt=st,D=!0),jt?Jr(A,jt,A.talkT>0?A.talkName:null):A.bubble&&(A.bubble.style.display="none"),A.asleep=X||A.seat&&A.seat.kind==="bed"}for(let A of[...de])Zr(A,l);Sd(l),zt(l),Kn>0?(Kn-=l,Jn.opacity=Math.min(1,Kn*1.5),ns.scale.setScalar(1+(1.4-Kn)*.5)):Jn.opacity=0,Ad(l),xd(l),In.render(Ye,cn)}let fc=-1,to=null,Rs=document.createElement("div");Rs.id="piano",document.body.appendChild(Rs);function pd(l){pa(),l.player=rd(0),l.hand=0,l.pressT=0,ga(l,(fc+1)%Ii.length)}function pc(l){l.player=null,l.pressT=0,to===l&&(to=[...U.values()].find(x=>x.player)||null,mc())}function ga(l,x){l.player.setTune(x),fc=l.player.tune;let _=Ii[l.player.tune];rt(l.id,`\u{1F3B9} ${_.emoji} ${_.name}`,!1),to=l,mc()}function mc(){let l=to;if(Rs.textContent="",Rs.style.display=l&&l.player?"flex":"none",!l||!l.player)return;let x=document.createElement("button");x.textContent="\u23F9 \u05D3\u05D9",x.className="stop",x.addEventListener("click",_=>{_.stopPropagation(),ft(l),l.stayT=0,l.idle=1}),Rs.appendChild(x),Ii.forEach((_,M)=>{let E=document.createElement("button");E.textContent=`${_.emoji} ${_.name}`,M===l.player.tune&&(E.className="on"),E.addEventListener("click",D=>{D.stopPropagation(),pa(),l.player&&ga(l,M)}),Rs.appendChild(E)})}function md(l,x){if(!(l.seat&&l.seat.kind==="piano")){pc(l);return}if(l.pressT>0&&(l.pressT-=x),l.player.step()){l.hand=1-l.hand,l.pressT=.16;let M=F.get(l.seat.id);M&&Math.random()<.6&&gd(M)}}let gc=["\u{1F3B5}","\u{1F3B6}","\u266A"].map(l=>{let x=document.createElement("canvas");x.width=x.height=64;let _=x.getContext("2d");_.font="48px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillStyle="#8E6CFF",_.fillText(l,32,36);let M=new Zn(x);return M.colorSpace=Ke,new qn({map:M,transparent:!0,depthWrite:!1})}),eo=[];function gd(l){let x=new ai(gc[Math.floor(Math.random()*gc.length)].clone());x.scale.setScalar(.3),x.position.set(l.x+(Math.random()-.5)*1.2,1.4,l.z+(Math.random()-.5)*.4),x.userData.life=1.8,x.userData.dx=(Math.random()-.5)*.4,Ye.add(x),eo.push(x)}function xd(l){for(let x=eo.length-1;x>=0;x--){let _=eo[x];_.userData.life-=l,_.position.y+=l*.6,_.position.x+=_.userData.dx*l,_.material.opacity=Math.max(0,Math.min(1,_.userData.life/.8)),_.userData.life<=0&&(Ye.remove(_),_.material.dispose(),eo.splice(x,1))}}let no=7,br=[];function xc(l){let x=document.createElement("canvas");x.width=x.height=96;let _=x.getContext("2d");_.font="76px sans-serif",_.textAlign="center",_.textBaseline="middle",_.fillText(l,48,54);let M=new Zn(x);M.colorSpace=Ke;let E=new ai(new qn({map:M,depthWrite:!1}));return E.scale.set(.42,.42,.42),E}function Sr(){let l=[...F.values()].filter(E=>!E.data.locked&&!E.wall&&Dn(E.room)===0),x=l.find(E=>Ie(E.data)==="table")||l.find(E=>Ie(E.data)==="coffee");if(x){let{hx:E,hz:D}=w(Ie(x.data),x.data.rot||0);return{x:x.x,z:x.z,y:(gn[Ie(x.data)]||{}).surface||.8,hx:E,hz:D,room:x.room,rec:x}}let _=Ue[0].first+1,M=Di(_);return{x:M.x,z:M.z,y:.05,hx:.3,hz:.3,room:_,rec:null}}function _c(l,x){let _=Lt(l),M=null,E=1/0;for(let D=0;D<24;D++){let A=D/24*Math.PI*2,X=x.x+Math.cos(A)*(x.hx+.5),ot=x.z+Math.sin(A)*(x.hz+.5);if(te(X,ot)!==x.room||_.blocked(X,ot))continue;let vt=Math.hypot(X-l.holder.position.x,ot-l.holder.position.z);vt<E&&(E=vt,M={x:X,z:ot})}return M}function vi(l,x,_,M){ft(l),l.kick=null;let E=Mt(l,x,_);return E?(l.path=E,l.goal=E.length?E[E.length-1].clone():null,l.waitT=0,l.stayT=60,l.task=M,E.length||me(l),!0):!1}function yc(l,x){if(!l.bag){l.bag=new Te;let _=new Ne(new An(.32,.34,.2),new li({color:"#C8A26B"})),M=new Ne(new An(.22,.12,.12),new li({color:"#5CC23A"}));M.position.y=.22,l.bag.add(_,M),l.bag.position.set(.42,.62,.12),l.holder.add(l.bag)}l.bag.visible=x}function _d(l,x){let _=U.get(l);return!x||!x.length?!1:_?(_.homeT=0,_.selfShop=!1,xt===_.id&&Nn(null),_.carrying=x,io(_),xt!==_.id&&(c=_.id),!0):(so(null,x),!0)}function io(l){let x=l.carrying;if(!x)return;l.carryT=0;let _=Sr(),M=_c(l,_)||{x:_.x,z:_.z+_.hz+.5};yc(l,!0),vi(l,M.x,M.z,{type:"deliver",eaters:x})||so(l,x)}function yd(l,x){if(!l.carrying||l.eatT>0||l.task&&(l.task.type==="deliver"||l.task.type==="sit"))return;if(l.path.length||xt===l.id&&fe.id!=null){l.carryT=0;return}let _=Sr();if(te(l.holder.position.x,l.holder.position.z)===_.room){if(l.seat){so(l,l.carrying);return}io(l);return}l.carryT=(l.carryT||0)+x,l.carryT>(xt===l.id?6:2)&&(xt===l.id&&Nn(null),rt(l.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),io(l))}function vd(l){let x=Sr();if(l===x.room)for(let _ of U.values())_.carrying&&!(_.task&&_.task.type==="deliver")&&!(_.eatT>0)&&io(_)}function so(l,x){l&&(yc(l,!1),l.carrying=null);let _=Sr(),M=[];for(let E of x)for(let D of E.food||[])M.push({f:D,eater:E.id});M.forEach((E,D)=>{let A=xc(E.f),X=D/Math.max(1,M.length)*Math.PI*2;A.position.set(_.x+Math.cos(X)*Math.min(.5,_.hx*.6),_.y+.2,_.z+Math.sin(X)*Math.min(.4,_.hz*.6)),Ye.add(A),br.push({sprite:A,eater:E.eater})}),l&&rt(l.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let E of x){let D=U.get(E.id);D?Md(D,_):Re.onAte(E.id)}}function Md(l,x){l.awake=!0,xt===l.id&&Nn(null);let _=[...F.values()].filter(E=>E.room===x.room&&!E.wall&&Gt(E)&&!Gt(E).kind&&Math.hypot(E.x-x.x,E.z-x.z)<x.hx+x.hz+1.6);if(l.seat&&_.some(E=>E.data.id===l.seat.id)){l.seatT=Math.max(l.seatT,no+3),Ps(l);return}for(let E of _){if(l.eatAfter=!0,mt(l,E,{x:x.x,z:x.z},!0)){l.stayT=40;return}l.eatAfter=!1}let M=_c(l,x);(!M||!vi(l,M.x,M.z,{type:"eat"}))&&Ps(l)}function Ps(l){l.eatT=no,l.stayT=Math.max(l.stayT||0,no+2);let x=Sr();l.seat||(l.holder.rotation.y=Math.atan2(x.x-l.holder.position.x,x.z-l.holder.position.z)),rt(l.id,"Yum yum! \u{1F60B}",!1)}function Ed(l,x){if(l.eatT-=x,l.armR.rotation.x=-1.6+Math.sin(jn*7)*.5,!(l.eatT>0)){l.eatT=0;for(let _=br.length-1;_>=0;_--)br[_].eater===l.id&&(Ye.remove(br[_].sprite),br.splice(_,1));l.cheerT=1.6,Re.onAte(l.id)}}function bd(l,x){if(l.main||(l.reportT=(l.reportT||0)-x,l.reportT>0))return;l.reportT=1;let _=te(l.holder.position.x,l.holder.position.z),M=_>=0&&Dn(_)===0?_-Ue[0].first:-1;M===l.told&&(_===l.room||M<0)||(l.told=M,Re.onBuddyRoom(l.id,M))}let P1=0,xa=0;function Sd(l){for(let x of U.values())if(x.homeT>0&&(x.homeT-=l,x.homeT<=0&&!x.selfShop&&!x.task)){let _=ct(x.room),M=Mt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=0)}if(d)for(let x of U.values()){if(x.guest||x.town)continue;x.payT>0&&(x.payT-=l);let _=m(x);if(_&&!x.inShop?(x.inShop=!0,!x.selfShop&&!x.carrying&&(It(x,!0),Re.onShop(x.id,"in"))):!_&&x.inShop&&x.cartN>0&&x.cart&&x.cart.visible&&!x.carrying?(x.holder.position.set(d.door.x,0,d.door.z+.7),x.holder.rotation.y=0,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Re.onShop(x.id,"unpaid"))):!_&&x.inShop&&(x.inShop=!1,x.cart&&x.cart.visible&&(It(x,!1),Re.onShop(x.id,"out"))),x.carrying&&x.cart&&x.cart.visible&&It(x,!1),!y.length||x.carrying||x.selfShop)continue;let M=v(x);if(M&&x.inGoods!==M.key)x.inGoods=M.key,It(x,!0),Re.onGoods(x.id,M.key,"in");else if(!M&&x.inGoods){let E=g(x.inGoods);E&&x.cartN>0&&x.cart&&x.cart.visible?(x.holder.position.set(E.entry.x,0,E.door.z+.7*E.f),x.holder.rotation.y=E.f>0?0:Math.PI,x.path=[],x.goal=null,x.task=null,x.payT>0||(x.payT=4,x.shakeT=.6,Re.onGoods(x.id,E.key,"unpaid"))):(x.inGoods=null,It(x,!1),Re.onGoods(x.id,E?E.key:"","out"))}}}let wd=new qn({map:cd(),transparent:!0,depthWrite:!1}),_a=0;function Ad(l){if(_a-=l,_a<=0){_a=.9;for(let x of U.values()){if(!x.asleep)continue;let _=new ai(wd);_.scale.set(.35,.35,.35),_.position.copy(x.holder.position).add(new H(.3,1.8,0)),_.userData.life=2.2,Ye.add(_),Qr.push(_)}}for(let x=Qr.length-1;x>=0;x--){let _=Qr[x];_.userData.life-=l,_.position.y+=l*.35,_.position.x+=Math.sin(_.userData.life*3)*l*.2,_.material.opacity=1;let M=Math.max(0,_.userData.life/2.2);_.scale.setScalar(.2+(1-M)*.25),_.userData.life<=0&&(Ye.remove(_),Qr.splice(x,1))}}let ya=-1;Qi={setState(l){try{Dd(typeof l=="string"?JSON.parse(l):l)}catch(x){window.houseError&&window.houseError(x&&x.message?x.message:String(x))}},say:rt,sayEn:Et,bringHome(l,x){return _d(l,typeof x=="string"?JSON.parse(x):x)},goShop(l,x){let _=l?U.get(l):U.get(xt)||[...U.values()].find(M=>M.main);return!_||_.guest||_.town||_.selfShop&&!x||!Bt(_,!!x)?!1:(x||(c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(l){R(l)},cart(l,x){let _=U.get(l);_&&he(_,typeof x=="string"?JSON.parse(x):x)},goShelf(l,x){return ae(U.get(l),x)},goPay(l){return Be(U.get(l))},goStore(l){let x=g(l),_=qt();return!x||!_||_.guest?!1:_.hunger>=2||_.selfShop?(Ve(_),!1):vi(_,x.entry.x,x.entry.z,null)?(_.stayT=60,zn(x.entry),c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):(G(_),!1)},goodsPay(l,x){return S(U.get(l),x)},goodsCashier(l,x,_){let M=g(l);M&&Et(M.cashier.id,"Cashier",x,!!_)},goOut(l){let x=U.get(l);return!x||!d||!vi(x,d.outside.x,d.outside.z,null)?!1:(x.stayT=20,!0)},cashier(l,x){if(!d)return;Et(d.cashier.id,"Cashier",l,!!x);let _=U.get(d.cashier.id);_&&(_.talkT=Math.max(_.talkT,5))},goWork(l){let x=l?U.get(l):U.get(xt)||[...U.values()].find(_=>_.main);return!x||x.guest||x.town||!ee(x)?!1:(c=x.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0)},bossSays(l,x,_){if(!p)return;rt(p.boss.id,l,!1);let M=U.get(p.boss.id);M&&(M.talkT=Math.max(5,Math.min(9,l.length*.09)));let E=U.get(_);E&&(x==="desk"&&(E.assigned=!0,E.deskT=2.6,E.path=[],E.goal=null),x==="wait"&&(E.resume=E.goal?E.goal.clone():null,E.path=[],E.goal=null,E.task=null,M&&(E.holder.rotation.y=Math.atan2(M.holder.position.x-E.holder.position.x,M.holder.position.z-E.holder.position.z))))},resume(l){let x=U.get(l);if(!x||!x.resume)return;let _=x.resume;x.resume=null;let M=Mt(x,_.x,_.z);M&&(x.path=M,x.goal=M.length?M[M.length-1].clone():null,x.stayT=25)},bossCheer(l){p&&rt(p.boss.id,l,!0)},pick(l){let x=U.get(l);x&&(Nn(l),b=!1,o.target.set(x.holder.position.x,.6,x.holder.position.z),o.dist=Math.min(o.dist,13),rt(l,"\u{1F44B}",!0))},goTo(l){var A;let x=Ue[l],_=U.get(xt)||[...U.values()].find(X=>X.main);if(!x||!_)return!1;if(_.hunger>=2||_.selfShop)return Ve(_),!1;let M=Ct.map((X,ot)=>ot).filter(X=>Ct[X].house===l&&!Ct[X].garden),E=(A=M.find(X=>Ct[X].kind===2))!=null?A:M[0],D=Di(E);return kt(_,D.x,D.z)?(c=_.id,b=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(l){if(b=!1,/^r\d+$/.test(l)){R(Number(l.slice(1))),vd(Number(l.slice(1))+Ue[0].first);return}if(l==="street"&&vn>=0){let _=Ct[vn];o.target.set(Math.min(_.x1-8,Math.max(_.x0+8,a.target.x)),.6,_.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let x=Ue[Number(String(l).slice(1))];x&&(o.target.set((x.x0+x.x1)/2,.6,(x.z0+x.z1)/2),o.dist=Math.max(26,Math.max(x.x1-x.x0,x.z1-x.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let Td=vn>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((l,x)=>({id:"t:"+l,model:l,main:!1,locked:!0,town:!0,room:x%3===0&&Rt.park>=0?Rt.park:Rt.roads[x*3%Rt.roads.length]})):[],Cd=p?[{id:p.boss.id,model:p.boss.model,main:!1,locked:!0,town:!0,room:p.lobby,spot:p.boss,yaw:p.boss.yaw,still:!0},...p.workers.map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:p.lobby,chair:l.chair,spot:p.boss}))]:[],Fd=(d?[d.cashier,d.shopper].map(l=>({id:l.id,model:l.model,main:!1,locked:!0,town:!0,room:d.room,spot:l,yaw:l.yaw,still:!0})):[]).concat(y.map(l=>({id:l.cashier.id,model:l.cashier.model,main:!1,locked:!0,town:!0,room:l.room,spot:l.cashier,yaw:l.cashier.yaw,still:!0})));nt();function Rd(l,x){let _=new Set(l.map(D=>D.model||String(D.id).replace(/^o:/,""))),M=new Set(x.map(D=>D.model)),E=Ou.filter(D=>!_.has(D)&&!M.has(D));return x.map(D=>{if(!_.has(D.model))return D;let A=D.model.slice(-2),X=[E.findIndex(vt=>vt.endsWith(A)),E.findIndex(vt=>/_[gb]$/.test(vt)),0].find(vt=>vt>=0),ot=E.splice(X,1)[0];return ot?De(_e({},D),{model:ot}):D})}function Pd(l){let x=[l];for(let _ of Xe){let M=_.a===l?_.b:_.b===l?_.a:-1;M>=0&&(Ct[M].street||Ct[M].park)&&x.push(M)}return x[Math.floor(Math.random()*x.length)]}function vc(l){let x=[];for(let _ of l){if(_.town){x.push(_);continue}let M=Ue[_.h||0];if(!M)continue;let E=_e({},_);_.h&&(E.room=(_.room||0)+M.first,E.locked=!0);let D="inRoom"in _;if(D&&M.turn&&(E.rot=((E.rot||0)+M.turn.rot)%4),D&&E.gx!=null&&E.gz!=null&&!isNaN(E.gx)&&!isNaN(E.gz)){let A=M.turn?M.turn.to(E.gx,E.gz):{x:E.gx,z:E.gz};E.gx=A.x+M.ox,E.gz=A.z+M.oz}x.push(E)}return x}function Dd(l){{l.walls&&n.setWallColors(l.walls),Z=!!l.asleep,st=l.sleepLine||"",l.room!=null&&l.room!==ya&&(R(l.room,ya<0),ya=l.room),j(vc(l.items||[]).concat(p?p.items:[])),Ht(vc(l.buddies||[]).concat(Rd(l.buddies||[],Td.concat(Cd,Fd))));let x=d&&U.get(d.shopper.id);x&&!x.cart&&(It(x,!0),he(x,[{e:"\u{1F34E}",n:3},{e:"\u{1F95B}",n:1},{e:"\u{1F35E}",n:1}]))}}if(window.house=Qi,!window.Android){let l=Object.keys($l).filter(M=>!["desk","pc","ochair","reception","shelf","cooler"].includes(M)),x={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},_=Ms(5);Cs={room:Number(Vn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Vn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:l.filter(M=>Vn.get("items")!=="none").map(M=>{var E,D;return{id:M,room:(E=x[M])!=null?E:4,x:_()*.85,y:(D=gn[M])!=null&&D.wall?.2:.6+_()*.25,inRoom:!0}}),buddies:(Vn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((M,E)=>({id:M,room:E===0?Number(Vn.get("room")||0):E%5,main:E===0}))},Ue.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((M,E)=>Cs.items.push({id:"o:"+M,model:M,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[M],x:_()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((M,E)=>Cs.buddies.push({id:"o:"+M,model:M,h:1,room:[2,4,0][E],main:!1}))),Qi.setState(Cs),window.__debug={office:()=>p&&{lobby:p.lobby,meet:p.meet,rooms:p.rooms.map(M=>Ct[M]),doors:Xe.filter(M=>p.rooms.includes(M.a)||p.rooms.includes(M.b)),tries:[[p.meet.x,p.meet.z],[p.cx,p.z0+1],[p.cx,p.z0-1],[p.cx,p.z0+7.5],[p.cx,p.z0+12]].map(([M,E])=>({x:M,z:E,room:te(M,E),blocked:Lt(null).blocked(M,E),bs:Lt(null).blockedStatic(M,E)}))},goods:()=>y.map(M=>({key:M.key,entry:M.entry,pay:M.pay,house:M.house,spots:M.spots.map(E=>_e({id:E.item.id},E.stand))})),store:()=>d&&{entry:d.entry,pay:d.pay,room:d.room,slots:d.slots.map(M=>_e({id:M.food&&M.food.id},M.stand))},cartOf:M=>{let E=U.get(M);return E&&E.cart?{on:E.cart.visible,n:E.cart.userData.stuff.children.length}:null},gates:()=>Xe.filter(M=>M.gate),roofs:()=>n.roofs.map(M=>[M.house,M.k,M.group.visible]),probe:(M,E)=>{let D=Lt(null);return[te(M,E),D.blockedStatic(M,E),D.blocked(M,E)]},walk:(M,E)=>{let D=U.get("boni");return!!Mt(D,M,E)},project(M){let E=F.get(M),D=U.get(M),A=E?E.obj:D?D.holder:null;if(!A)return null;let X=A.position.clone();return X.y+=.3,X.project(cn),{x:(X.x*.5+.5)*window.innerWidth,y:(-X.y*.5+.5)*window.innerHeight}},item(M){let E=F.get(M);return E&&{x:E.x,z:E.z,rot:E.data.rot||0,room:E.room}},screen(M,E){let D=new H(M,0,E).project(cn);return{x:(D.x*.5+.5)*window.innerWidth,y:(-D.y*.5+.5)*window.innerHeight}},char(M){let E=U.get(M);return E&&{model:E.model,x:E.holder.position.x,z:E.holder.position.z,path:E.path.length,talk:E.talkT>0?E.talk:null,selected:xt===M}},chars(){return[...U.keys()]},use(M,E){let D=U.get(M),A=F.get(E);return!D||!A?!1:Gt(A)?mt(D,A,null,!1):re(D,A,!1)},state(M){let E=U.get(M);return E&&{seat:E.seat,task:E.task&&E.task.type,kick:!!E.kick,x:E.holder.position.x,z:E.holder.position.z}},rolling(){return de.size},roll(M,E,D,A){let X=F.get(M);X&&tn(X,E,D,U.get(A))},place(M,E,D,A=0){let X=F.get(M);X&&(X.data=De(_e({},X.data),{gx:E,gz:D,rot:A}),I(X),it())},placeChar(M,E,D){let A=U.get(M);A&&(A.holder.position.set(E,0,D),A.path=[],A.stayT=99)},hit(M,E){let D=Tt(M,E);return D&&{kind:D.kind,id:D.id}},select(M){Nn(M)},tapFloor(M,E){let D=U.get(xt);return D?kt(D,M,E):!1},world:()=>({houses:Ue.map(M=>({x0:M.x0,x1:M.x1,z0:M.z0,z1:M.z1,first:M.first,garden:M.garden})),street:vn>=0?Ct[vn]:null})}}Vn.get("yaw")&&(o.yaw=a.yaw=Number(Vn.get("yaw"))),Vn.get("pitch")&&(o.pitch=a.pitch=Number(Vn.get("pitch"))),Vn.get("dist")&&(o.dist=a.dist=Number(Vn.get("dist"))),P(),dc();try{Re.onReady()}catch(l){window.houseError&&window.houseError("bridge: "+l.message)}}function cd(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new Zn(n);return e.magFilter=Je,e.colorSpace=Ke,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
