(()=>{var Du=Object.defineProperty,zu=Object.defineProperties;var Nu=Object.getOwnPropertyDescriptors;var kl=Object.getOwnPropertySymbols;var Uu=Object.prototype.hasOwnProperty,Bu=Object.prototype.propertyIsEnumerable;var Hl=(n,t,e)=>t in n?Du(n,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):n[t]=e,Te=(n,t)=>{for(var e in t||(t={}))Uu.call(t,e)&&Hl(n,e,t[e]);if(kl)for(var e of kl(t))Bu.call(t,e)&&Hl(n,e,t[e]);return n},ze=(n,t)=>zu(n,Nu(t));var ml="162";var Ou=0,Vl=1,ku=2;var _h=1,gl=2,_i=3,Wi=0,bn=1,yi=2,ki=0,Xs=1,Gl=2,Wl=3,Xl=4,Hu=5,rs=100,Vu=101,Gu=102,Yl=103,ql=104,Wu=200,Xu=201,Yu=202,qu=203,Fa=204,Pa=205,Zu=206,Ju=207,$u=208,Ku=209,ju=210,Qu=211,tf=212,ef=213,nf=214,sf=0,rf=1,of=2,ao=3,af=4,lf=5,cf=6,hf=7,xl=0,uf=1,ff=2,Hi=0,df=1,pf=2,mf=3,gf=4,xf=5,_f=6,yf=7;var yh=300,Zs=301,Js=302,Ia=303,La=304,zo=306,Da=1e3,Yn=1001,za=1002,Ve=1003,Zl=1004;var pr=1005;var Mn=1006,Jo=1007;var as=1008;var Vi=1009,vf=1010,Mf=1011,_l=1012,vh=1013,Oi=1014,vi=1015,br=1016,Mh=1017,Sh=1018,cs=1020,Sf=1021,qn=1023,bf=1024,Ef=1025,hs=1026,$s=1027,wf=1028,bh=1029,Af=1030,Eh=1031,wh=1033,$o=33776,Ko=33777,jo=33778,Qo=33779,Jl=35840,$l=35841,Kl=35842,jl=35843,Ah=36196,Ql=37492,tc=37496,ec=37808,nc=37809,ic=37810,sc=37811,rc=37812,oc=37813,ac=37814,lc=37815,cc=37816,hc=37817,uc=37818,fc=37819,dc=37820,pc=37821,ta=36492,mc=36494,gc=36495,Tf=36283,xc=36284,_c=36285,yc=36286;var lo=2300,co=2301,ea=2302,vc=2400,Mc=2401,Sc=2402;var Cf=3200,Rf=3201,Th=0,Ff=1,Bi="",sn="srgb",Zi="srgb-linear",yl="display-p3",No="display-p3-linear",ho="linear",Pe="srgb",uo="rec709",fo="p3";var bs=7680;var bc=519,Pf=512,If=513,Lf=514,Ch=515,Df=516,zf=517,Nf=518,Uf=519,Na=35044;var Ec="300 es",Ua=1035,Mi=2e3,po=2001,Xi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let i=this._listeners;return i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let i=this._listeners[t.type];if(i!==void 0){t.target=this;let s=i.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ln=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var na=Math.PI/180,Ba=180/Math.PI;function Gi(){let n=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(ln[n&255]+ln[n>>8&255]+ln[n>>16&255]+ln[n>>24&255]+"-"+ln[t&255]+ln[t>>8&255]+"-"+ln[t>>16&15|64]+ln[t>>24&255]+"-"+ln[e&63|128]+ln[e>>8&255]+"-"+ln[e>>16&255]+ln[e>>24&255]+ln[i&255]+ln[i>>8&255]+ln[i>>16&255]+ln[i>>24&255]).toLowerCase()}function Sn(n,t,e){return Math.max(t,Math.min(e,n))}function Bf(n,t){return(n%t+t)%t}function ia(n,t,e){return(1-e)*n+e*t}function wc(n){return(n&n-1)===0&&n!==0}function Oa(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function ti(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Me(n,t){switch(t.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}var qt=class n{constructor(t=0,e=0){n.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,i=this.y,s=t.elements;return this.x=s[0]*e+s[3]*i+s[6],this.y=s[1]*e+s[4]*i+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let i=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*i-a*s+t.x,this.y=r*s+a*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},se=class n{constructor(t,e,i,s,r,a,o,l,c){n.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c)}set(t,e,i,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=i,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],p=i[5],x=i[8],_=s[0],g=s[3],m=s[6],F=s[1],y=s[4],R=s[7],P=s[2],D=s[5],L=s[8];return r[0]=a*_+o*F+l*P,r[3]=a*g+o*y+l*D,r[6]=a*m+o*R+l*L,r[1]=c*_+h*F+u*P,r[4]=c*g+h*y+u*D,r[7]=c*m+h*R+u*L,r[2]=d*_+p*F+x*P,r[5]=d*g+p*y+x*D,r[8]=d*m+p*R+x*L,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-i*r*h+i*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,d=o*l-h*r,p=c*r-a*l,x=e*u+i*d+s*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/x;return t[0]=u*_,t[1]=(s*c-h*i)*_,t[2]=(o*i-s*a)*_,t[3]=d*_,t[4]=(h*e-s*l)*_,t[5]=(s*r-o*e)*_,t[6]=p*_,t[7]=(i*l-c*e)*_,t[8]=(a*e-i*r)*_,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(i*l,i*c,-i*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(sa.makeScale(t,e)),this}rotate(t){return this.premultiply(sa.makeRotation(-t)),this}translate(t,e){return this.premultiply(sa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<9;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}},sa=new se;function Rh(n){for(let t=n.length-1;t>=0;--t)if(n[t]>=65535)return!0;return!1}function mo(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Of(){let n=mo("canvas");return n.style.display="block",n}var Ac={};function Fh(n){n in Ac||(Ac[n]=!0,console.warn(n))}var Tc=new se().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Cc=new se().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Nr={[Zi]:{transfer:ho,primaries:uo,toReference:n=>n,fromReference:n=>n},[sn]:{transfer:Pe,primaries:uo,toReference:n=>n.convertSRGBToLinear(),fromReference:n=>n.convertLinearToSRGB()},[No]:{transfer:ho,primaries:fo,toReference:n=>n.applyMatrix3(Cc),fromReference:n=>n.applyMatrix3(Tc)},[yl]:{transfer:Pe,primaries:fo,toReference:n=>n.convertSRGBToLinear().applyMatrix3(Cc),fromReference:n=>n.applyMatrix3(Tc).convertLinearToSRGB()}},kf=new Set([Zi,No]),Se={enabled:!0,_workingColorSpace:Zi,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(n){if(!kf.has(n))throw new Error(`Unsupported working color space, "${n}".`);this._workingColorSpace=n},convert:function(n,t,e){if(this.enabled===!1||t===e||!t||!e)return n;let i=Nr[t].toReference,s=Nr[e].fromReference;return s(i(n))},fromWorkingColorSpace:function(n,t){return this.convert(n,this._workingColorSpace,t)},toWorkingColorSpace:function(n,t){return this.convert(n,t,this._workingColorSpace)},getPrimaries:function(n){return Nr[n].primaries},getTransfer:function(n){return n===Bi?ho:Nr[n].transfer}};function Ys(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function ra(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}var Es,go=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement=="undefined")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Es===void 0&&(Es=mo("canvas")),Es.width=t.width,Es.height=t.height;let i=Es.getContext("2d");t instanceof ImageData?i.putImageData(t,0,0):i.drawImage(t,0,0,t.width,t.height),e=Es}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement!="undefined"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&t instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&t instanceof ImageBitmap){let e=mo("canvas");e.width=t.width,e.height=t.height;let i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);let s=i.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Ys(r[a]/255)*255;return i.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Ys(e[i]/255)*255):e[i]=Ys(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Hf=0,xo=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Hf++}),this.uuid=Gi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let i={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(oa(s[a].image)):r.push(oa(s[a]))}else r=oa(s);i.url=r}return e||(t.images[this.uuid]=i),i}};function oa(n){return typeof HTMLImageElement!="undefined"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&n instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&n instanceof ImageBitmap?go.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vf=0,Pn=class n extends Xi{constructor(t=n.DEFAULT_IMAGE,e=n.DEFAULT_MAPPING,i=Yn,s=Yn,r=Mn,a=as,o=qn,l=Vi,c=n.DEFAULT_ANISOTROPY,h=Bi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vf++}),this.uuid=Gi(),this.name="",this.source=new xo(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new qt(0,0),this.repeat=new qt(1,1),this.center=new qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new se,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==yh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Da:t.x=t.x-Math.floor(t.x);break;case Yn:t.x=t.x<0?0:1;break;case za:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Da:t.y=t.y-Math.floor(t.y);break;case Yn:t.y=t.y<0?0:1;break;case za:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}};Pn.DEFAULT_IMAGE=null;Pn.DEFAULT_MAPPING=yh;Pn.DEFAULT_ANISOTROPY=1;var tn=class n{constructor(t=0,e=0,i=0,s=1){n.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,s){return this.x=t,this.y=e,this.z=i,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*i+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*i+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*i+a[11]*s+a[15]*r,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],p=l[5],x=l[9],_=l[2],g=l[6],m=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-_)<.01&&Math.abs(x-g)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+_)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+m-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let y=(c+1)/2,R=(p+1)/2,P=(m+1)/2,D=(h+d)/4,L=(u+_)/4,G=(x+g)/4;return y>R&&y>P?y<.01?(i=0,s=.707106781,r=.707106781):(i=Math.sqrt(y),s=D/i,r=L/i):R>P?R<.01?(i=.707106781,s=0,r=.707106781):(s=Math.sqrt(R),i=D/s,r=G/s):P<.01?(i=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),i=L/r,s=G/r),this.set(i,s,r,e),this}let F=Math.sqrt((g-x)*(g-x)+(u-_)*(u-_)+(d-h)*(d-h));return Math.abs(F)<.001&&(F=1),this.x=(g-x)/F,this.y=(u-_)/F,this.z=(d-h)/F,this.w=Math.acos((c+p+m-1)/2),this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ka=class extends Xi{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new tn(0,0,t,e),this.scissorTest=!1,this.viewport=new tn(0,0,t,e);let s={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Mn,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0,count:1},i);let r=new Pn(s,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);r.flipY=!1,r.generateMipmaps=i.generateMipmaps,r.internalFormat=i.internalFormat,this.textures=[];let a=i.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let i=0,s=t.textures.length;i<s;i++)this.textures[i]=t.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new xo(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Si=class extends ka{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}},_o=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ha=class extends Pn{constructor(t=null,e=1,i=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:s},this.magFilter=Ve,this.minFilter=Ve,this.wrapR=Yn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ei=class{constructor(t=0,e=0,i=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=s}static slerpFlat(t,e,i,s,r,a,o){let l=i[s+0],c=i[s+1],h=i[s+2],u=i[s+3],d=r[a+0],p=r[a+1],x=r[a+2],_=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=p,t[e+2]=x,t[e+3]=_;return}if(u!==_||l!==d||c!==p||h!==x){let g=1-o,m=l*d+c*p+h*x+u*_,F=m>=0?1:-1,y=1-m*m;if(y>Number.EPSILON){let P=Math.sqrt(y),D=Math.atan2(P,m*F);g=Math.sin(g*D)/P,o=Math.sin(o*D)/P}let R=o*F;if(l=l*g+d*R,c=c*g+p*R,h=h*g+x*R,u=u*g+_*R,g===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,s,r,a){let o=i[s],l=i[s+1],c=i[s+2],h=i[s+3],u=r[a],d=r[a+1],p=r[a+2],x=r[a+3];return t[e]=o*x+h*u+l*p-c*d,t[e+1]=l*x+h*d+c*u-o*p,t[e+2]=c*x+h*p+o*d-l*u,t[e+3]=h*x-o*u-l*d-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,s){return this._x=t,this._y=e,this._z=i,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let i=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(s/2),u=o(r/2),d=l(i/2),p=l(s/2),x=l(r/2);switch(a){case"XYZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"YXZ":this._x=d*h*u+c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"ZXY":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u-d*p*x;break;case"ZYX":this._x=d*h*u-c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u+d*p*x;break;case"YZX":this._x=d*h*u+c*p*x,this._y=c*p*u+d*h*x,this._z=c*h*x-d*p*u,this._w=c*h*u-d*p*x;break;case"XZY":this._x=d*h*u-c*p*x,this._y=c*p*u-d*h*x,this._z=c*h*x+d*p*u,this._w=c*h*u+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let i=e/2,s=Math.sin(i);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,i=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(i>o&&i>u){let p=2*Math.sqrt(1+i-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-i-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-i-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Sn(this.dot(t),-1,1)))}rotateTowards(t,e){let i=this.angleTo(t);if(i===0)return this;let s=Math.min(1,e/i);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let i=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-i*c,this._z=r*h+a*c+i*l-s*o,this._w=a*h-i*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let i=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+i*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=i,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*i+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=a*u+this._w*d,this._x=i*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),s=Math.sqrt(1-i),r=Math.sqrt(i);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},B=class n{constructor(t=0,e=0,i=0){n.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Rc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Rc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*i+r[6]*s,this.y=r[1]*e+r[4]*i+r[7]*s,this.z=r[2]*e+r[5]*i+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,i=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*i+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*i+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*i+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*i+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,i=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*i),h=2*(o*e-r*s),u=2*(r*i-a*e);return this.x=e+l*c+a*u-o*h,this.y=i+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,i=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*s,this.y=r[1]*e+r[5]*i+r[9]*s,this.z=r[2]*e+r[6]*i+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(t,Math.min(e,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let i=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-i*l,this.z=i*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return aa.copy(this).projectOnVector(t),this.sub(aa)}reflect(t){return this.sub(aa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let i=this.dot(t)/e;return Math.acos(Sn(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,i=this.y-t.y,s=this.z-t.z;return e*e+i*i+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){let s=Math.sin(e)*t;return this.x=s*Math.sin(i),this.y=Math.cos(e)*t,this.z=s*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},aa=new B,Rc=new ei,us=class{constructor(t=new B(1/0,1/0,1/0),e=new B(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(Vn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(Vn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let i=Vn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let i=t.geometry;if(i!==void 0){let r=i.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,Vn):Vn.fromBufferAttribute(r,a),Vn.applyMatrix4(t.matrixWorld),this.expandByPoint(Vn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Ur.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Ur.copy(i.boundingBox)),Ur.applyMatrix4(t.matrixWorld),this.union(Ur)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return!(t.x<this.min.x||t.x>this.max.x||t.y<this.min.y||t.y>this.max.y||t.z<this.min.z||t.z>this.max.z)}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return!(t.max.x<this.min.x||t.min.x>this.max.x||t.max.y<this.min.y||t.min.y>this.max.y||t.max.z<this.min.z||t.min.z>this.max.z)}intersectsSphere(t){return this.clampPoint(t.center,Vn),Vn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(mr),Br.subVectors(this.max,mr),ws.subVectors(t.a,mr),As.subVectors(t.b,mr),Ts.subVectors(t.c,mr),Ii.subVectors(As,ws),Li.subVectors(Ts,As),ji.subVectors(ws,Ts);let e=[0,-Ii.z,Ii.y,0,-Li.z,Li.y,0,-ji.z,ji.y,Ii.z,0,-Ii.x,Li.z,0,-Li.x,ji.z,0,-ji.x,-Ii.y,Ii.x,0,-Li.y,Li.x,0,-ji.y,ji.x,0];return!la(e,ws,As,Ts,Br)||(e=[1,0,0,0,1,0,0,0,1],!la(e,ws,As,Ts,Br))?!1:(Or.crossVectors(Ii,Li),e=[Or.x,Or.y,Or.z],la(e,ws,As,Ts,Br))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Vn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Vn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(di[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),di[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),di[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),di[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),di[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),di[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),di[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),di[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(di),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},di=[new B,new B,new B,new B,new B,new B,new B,new B],Vn=new B,Ur=new us,ws=new B,As=new B,Ts=new B,Ii=new B,Li=new B,ji=new B,mr=new B,Br=new B,Or=new B,Qi=new B;function la(n,t,e,i,s){for(let r=0,a=n.length-3;r<=a;r+=3){Qi.fromArray(n,r);let o=s.x*Math.abs(Qi.x)+s.y*Math.abs(Qi.y)+s.z*Math.abs(Qi.z),l=t.dot(Qi),c=e.dot(Qi),h=i.dot(Qi);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var Gf=new us,gr=new B,ca=new B,Er=class{constructor(t=new B,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let i=this.center;e!==void 0?i.copy(e):Gf.setFromPoints(t).getCenter(i);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,i.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;gr.subVectors(t,this.center);let e=gr.lengthSq();if(e>this.radius*this.radius){let i=Math.sqrt(e),s=(i-this.radius)*.5;this.center.addScaledVector(gr,s/i),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(ca.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(gr.copy(t.center).add(ca)),this.expandByPoint(gr.copy(t.center).sub(ca))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},pi=new B,ha=new B,kr=new B,Di=new B,ua=new B,Hr=new B,fa=new B,yo=class{constructor(t=new B,e=new B(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,pi)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=pi.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(pi.copy(this.origin).addScaledVector(this.direction,e),pi.distanceToSquared(t))}distanceSqToSegment(t,e,i,s){ha.copy(t).add(e).multiplyScalar(.5),kr.copy(e).sub(t).normalize(),Di.copy(this.origin).sub(ha);let r=t.distanceTo(e)*.5,a=-this.direction.dot(kr),o=Di.dot(this.direction),l=-Di.dot(kr),c=Di.lengthSq(),h=Math.abs(1-a*a),u,d,p,x;if(h>0)if(u=a*l-o,d=a*o-l,x=r*h,u>=0)if(d>=-x)if(d<=x){let _=1/h;u*=_,d*=_,p=u*(u+a*d+2*o)+d*(a*u+d+2*l)+c}else d=r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d=-r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;else d<=-x?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c):d<=x?(u=0,d=Math.min(Math.max(-r,-l),r),p=d*(d+2*l)+c):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+d*(d+2*l)+c);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),p=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ha).addScaledVector(kr,d),p}intersectSphere(t,e){pi.subVectors(t.center,this.origin);let i=pi.dot(this.direction),s=pi.dot(pi)-i*i,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){let i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,s=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,s=(t.min.x-d.x)*c),h>=0?(r=(t.min.y-d.y)*h,a=(t.max.y-d.y)*h):(r=(t.max.y-d.y)*h,a=(t.min.y-d.y)*h),i>a||r>s||((r>i||isNaN(i))&&(i=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>s)||((o>i||i!==i)&&(i=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(i>=0?i:s,e)}intersectsBox(t){return this.intersectBox(t,pi)!==null}intersectTriangle(t,e,i,s,r){ua.subVectors(e,t),Hr.subVectors(i,t),fa.crossVectors(ua,Hr);let a=this.direction.dot(fa),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Di.subVectors(this.origin,t);let l=o*this.direction.dot(Hr.crossVectors(Di,Hr));if(l<0)return null;let c=o*this.direction.dot(ua.cross(Di));if(c<0||l+c>a)return null;let h=-o*Di.dot(fa);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Ue=class n{constructor(t,e,i,s,r,a,o,l,c,h,u,d,p,x,_,g){n.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,s,r,a,o,l,c,h,u,d,p,x,_,g)}set(t,e,i,s,r,a,o,l,c,h,u,d,p,x,_,g){let m=this.elements;return m[0]=t,m[4]=e,m[8]=i,m[12]=s,m[1]=r,m[5]=a,m[9]=o,m[13]=l,m[2]=c,m[6]=h,m[10]=u,m[14]=d,m[3]=p,m[7]=x,m[11]=_,m[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new n().fromArray(this.elements)}copy(t){let e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){let e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,i=t.elements,s=1/Cs.setFromMatrixColumn(t,0).length(),r=1/Cs.setFromMatrixColumn(t,1).length(),a=1/Cs.setFromMatrixColumn(t,2).length();return e[0]=i[0]*s,e[1]=i[1]*s,e[2]=i[2]*s,e[3]=0,e[4]=i[4]*r,e[5]=i[5]*r,e[6]=i[6]*r,e[7]=0,e[8]=i[8]*a,e[9]=i[9]*a,e[10]=i[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,i=t.x,s=t.y,r=t.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*h,p=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+x*c,e[5]=d-_*c,e[9]=-o*l,e[2]=_-d*c,e[6]=x+p*c,e[10]=a*l}else if(t.order==="YXZ"){let d=l*h,p=l*u,x=c*h,_=c*u;e[0]=d+_*o,e[4]=x*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-x,e[6]=_+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*h,p=l*u,x=c*h,_=c*u;e[0]=d-_*o,e[4]=-a*u,e[8]=x+p*o,e[1]=p+x*o,e[5]=a*h,e[9]=_-d*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*h,p=a*u,x=o*h,_=o*u;e[0]=l*h,e[4]=x*c-p,e[8]=d*c+_,e[1]=l*u,e[5]=_*c+d,e[9]=p*c-x,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=_-d*u,e[8]=x*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+x,e[10]=d-_*u}else if(t.order==="XZY"){let d=a*l,p=a*c,x=o*l,_=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+_,e[5]=a*h,e[9]=p*u-x,e[2]=x*u-p,e[6]=o*h,e[10]=_*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Wf,t,Xf)}lookAt(t,e,i){let s=this.elements;return Cn.subVectors(t,e),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),zi.crossVectors(i,Cn),zi.lengthSq()===0&&(Math.abs(i.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),zi.crossVectors(i,Cn)),zi.normalize(),Vr.crossVectors(Cn,zi),s[0]=zi.x,s[4]=Vr.x,s[8]=Cn.x,s[1]=zi.y,s[5]=Vr.y,s[9]=Cn.y,s[2]=zi.z,s[6]=Vr.z,s[10]=Cn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let i=t.elements,s=e.elements,r=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],p=i[13],x=i[2],_=i[6],g=i[10],m=i[14],F=i[3],y=i[7],R=i[11],P=i[15],D=s[0],L=s[4],G=s[8],tt=s[12],b=s[1],T=s[5],nt=s[9],st=s[13],N=s[2],X=s[6],$=s[10],Q=s[14],O=s[3],W=s[7],it=s[11],ht=s[15];return r[0]=a*D+o*b+l*N+c*O,r[4]=a*L+o*T+l*X+c*W,r[8]=a*G+o*nt+l*$+c*it,r[12]=a*tt+o*st+l*Q+c*ht,r[1]=h*D+u*b+d*N+p*O,r[5]=h*L+u*T+d*X+p*W,r[9]=h*G+u*nt+d*$+p*it,r[13]=h*tt+u*st+d*Q+p*ht,r[2]=x*D+_*b+g*N+m*O,r[6]=x*L+_*T+g*X+m*W,r[10]=x*G+_*nt+g*$+m*it,r[14]=x*tt+_*st+g*Q+m*ht,r[3]=F*D+y*b+R*N+P*O,r[7]=F*L+y*T+R*X+P*W,r[11]=F*G+y*nt+R*$+P*it,r[15]=F*tt+y*st+R*Q+P*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],i=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],p=t[14],x=t[3],_=t[7],g=t[11],m=t[15];return x*(+r*l*u-s*c*u-r*o*d+i*c*d+s*o*p-i*l*p)+_*(+e*l*p-e*c*d+r*a*d-s*a*p+s*c*h-r*l*h)+g*(+e*c*u-e*o*p-r*a*u+i*a*p+r*o*h-i*c*h)+m*(-s*o*h-e*l*u+e*o*d+s*a*u-i*a*d+i*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=i),this}invert(){let t=this.elements,e=t[0],i=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],p=t[11],x=t[12],_=t[13],g=t[14],m=t[15],F=u*g*c-_*d*c+_*l*p-o*g*p-u*l*m+o*d*m,y=x*d*c-h*g*c-x*l*p+a*g*p+h*l*m-a*d*m,R=h*_*c-x*u*c+x*o*p-a*_*p-h*o*m+a*u*m,P=x*u*l-h*_*l-x*o*d+a*_*d+h*o*g-a*u*g,D=e*F+i*y+s*R+r*P;if(D===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let L=1/D;return t[0]=F*L,t[1]=(_*d*r-u*g*r-_*s*p+i*g*p+u*s*m-i*d*m)*L,t[2]=(o*g*r-_*l*r+_*s*c-i*g*c-o*s*m+i*l*m)*L,t[3]=(u*l*r-o*d*r-u*s*c+i*d*c+o*s*p-i*l*p)*L,t[4]=y*L,t[5]=(h*g*r-x*d*r+x*s*p-e*g*p-h*s*m+e*d*m)*L,t[6]=(x*l*r-a*g*r-x*s*c+e*g*c+a*s*m-e*l*m)*L,t[7]=(a*d*r-h*l*r+h*s*c-e*d*c-a*s*p+e*l*p)*L,t[8]=R*L,t[9]=(x*u*r-h*_*r-x*i*p+e*_*p+h*i*m-e*u*m)*L,t[10]=(a*_*r-x*o*r+x*i*c-e*_*c-a*i*m+e*o*m)*L,t[11]=(h*o*r-a*u*r-h*i*c+e*u*c+a*i*p-e*o*p)*L,t[12]=P*L,t[13]=(h*_*s-x*u*s+x*i*d-e*_*d-h*i*g+e*u*g)*L,t[14]=(x*o*s-a*_*s-x*i*l+e*_*l+a*i*g-e*o*g)*L,t[15]=(a*u*s-h*o*s+h*i*l-e*u*l-a*i*d+e*o*d)*L,this}scale(t){let e=this.elements,i=t.x,s=t.y,r=t.z;return e[0]*=i,e[4]*=s,e[8]*=r,e[1]*=i,e[5]*=s,e[9]*=r,e[2]*=i,e[6]*=s,e[10]*=r,e[3]*=i,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,s))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let i=Math.cos(e),s=Math.sin(e),r=1-i,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+i,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+i,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,s,r,a){return this.set(1,i,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,i){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,d=r*c,p=r*h,x=r*u,_=a*h,g=a*u,m=o*u,F=l*c,y=l*h,R=l*u,P=i.x,D=i.y,L=i.z;return s[0]=(1-(_+m))*P,s[1]=(p+R)*P,s[2]=(x-y)*P,s[3]=0,s[4]=(p-R)*D,s[5]=(1-(d+m))*D,s[6]=(g+F)*D,s[7]=0,s[8]=(x+y)*L,s[9]=(g-F)*L,s[10]=(1-(d+_))*L,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,i){let s=this.elements,r=Cs.set(s[0],s[1],s[2]).length(),a=Cs.set(s[4],s[5],s[6]).length(),o=Cs.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Gn.copy(this);let c=1/r,h=1/a,u=1/o;return Gn.elements[0]*=c,Gn.elements[1]*=c,Gn.elements[2]*=c,Gn.elements[4]*=h,Gn.elements[5]*=h,Gn.elements[6]*=h,Gn.elements[8]*=u,Gn.elements[9]*=u,Gn.elements[10]*=u,e.setFromRotationMatrix(Gn),i.x=r,i.y=a,i.z=o,this}makePerspective(t,e,i,s,r,a,o=Mi){let l=this.elements,c=2*r/(e-t),h=2*r/(i-s),u=(e+t)/(e-t),d=(i+s)/(i-s),p,x;if(o===Mi)p=-(a+r)/(a-r),x=-2*a*r/(a-r);else if(o===po)p=-a/(a-r),x=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=x,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,s,r,a,o=Mi){let l=this.elements,c=1/(e-t),h=1/(i-s),u=1/(a-r),d=(e+t)*c,p=(i+s)*h,x,_;if(o===Mi)x=(a+r)*u,_=-2*u;else if(o===po)x=r*u,_=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=_,l[14]=-x,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,i=t.elements;for(let s=0;s<16;s++)if(e[s]!==i[s])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){let i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}},Cs=new B,Gn=new Ue,Wf=new B(0,0,0),Xf=new B(1,1,1),zi=new B,Vr=new B,Cn=new B,Fc=new Ue,Pc=new ei,ni=class n{constructor(t=0,e=0,i=0,s=n.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,s=this._order){return this._x=t,this._y=e,this._z=i,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],d=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Sn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Sn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Sn(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Sn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Sn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Sn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return Fc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Fc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Pc.setFromEuler(this),this.setFromQuaternion(Pc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ni.DEFAULT_ORDER="XYZ";var wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Yf=0,Ic=new B,Rs=new ei,mi=new Ue,Gr=new B,xr=new B,qf=new B,Zf=new ei,Lc=new B(1,0,0),Dc=new B(0,1,0),zc=new B(0,0,1),Jf={type:"added"},$f={type:"removed"},da={type:"childadded",child:null},pa={type:"childremoved",child:null},hn=class n extends Xi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Gi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=n.DEFAULT_UP.clone();let t=new B,e=new ni,i=new ei,s=new B(1,1,1);function r(){i.setFromEuler(e,!1)}function a(){e.setFromQuaternion(i,void 0,!1)}e._onChange(r),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new Ue},normalMatrix:{value:new se}}),this.matrix=new Ue,this.matrixWorld=new Ue,this.matrixAutoUpdate=n.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=n.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.multiply(Rs),this}rotateOnWorldAxis(t,e){return Rs.setFromAxisAngle(t,e),this.quaternion.premultiply(Rs),this}rotateX(t){return this.rotateOnAxis(Lc,t)}rotateY(t){return this.rotateOnAxis(Dc,t)}rotateZ(t){return this.rotateOnAxis(zc,t)}translateOnAxis(t,e){return Ic.copy(t).applyQuaternion(this.quaternion),this.position.add(Ic.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Lc,t)}translateY(t){return this.translateOnAxis(Dc,t)}translateZ(t){return this.translateOnAxis(zc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(mi.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?Gr.copy(t):Gr.set(t,e,i);let s=this.parent;this.updateWorldMatrix(!0,!1),xr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?mi.lookAt(xr,Gr,this.up):mi.lookAt(Gr,xr,this.up),this.quaternion.setFromRotationMatrix(mi),s&&(mi.extractRotation(s.matrixWorld),Rs.setFromRotationMatrix(mi),this.quaternion.premultiply(Rs.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.parent!==null&&t.parent.remove(t),t.parent=this,this.children.push(t),t.dispatchEvent(Jf),da.child=t,this.dispatchEvent(da),da.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent($f),pa.child=t,this.dispatchEvent(pa),pa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),mi.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),mi.multiply(t.parent.matrixWorld)),t.applyMatrix4(mi),this.add(t),t.updateWorldMatrix(!1,!0),this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,s=this.children.length;i<s;i++){let a=this.children[i].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,t,qf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(xr,Zf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let i=0,s=e.length;i<s;i++)e[i].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let i=0,s=e.length;i<s;i++){let r=e[i];(r.matrixWorldAutoUpdate===!0||t===!0)&&r.updateMatrixWorld(t)}}updateWorldMatrix(t,e){let i=this.parent;if(t===!0&&i!==null&&i.matrixWorldAutoUpdate===!0&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++){let o=s[r];o.matrixWorldAutoUpdate===!0&&o.updateWorldMatrix(!1,!0)}}}toJSON(t){let e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxGeometryCount=this._maxGeometryCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),d=a(t.skeletons),p=a(t.animations),x=a(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),p.length>0&&(i.animations=p),x.length>0&&(i.nodes=x)}return i.object=s,i;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){let s=t.children[i];this.add(s.clone())}return this}};hn.DEFAULT_UP=new B(0,1,0);hn.DEFAULT_MATRIX_AUTO_UPDATE=!0;hn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Wn=new B,gi=new B,ma=new B,xi=new B,Fs=new B,Ps=new B,Nc=new B,ga=new B,xa=new B,_a=new B,ls=class n{constructor(t=new B,e=new B,i=new B){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,s){s.subVectors(i,e),Wn.subVectors(t,e),s.cross(Wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,i,s,r){Wn.subVectors(s,e),gi.subVectors(i,e),ma.subVectors(t,e);let a=Wn.dot(Wn),o=Wn.dot(gi),l=Wn.dot(ma),c=gi.dot(gi),h=gi.dot(ma),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,p=(c*l-o*h)*d,x=(a*h-o*l)*d;return r.set(1-p-x,x,p)}static containsPoint(t,e,i,s){return this.getBarycoord(t,e,i,s,xi)===null?!1:xi.x>=0&&xi.y>=0&&xi.x+xi.y<=1}static getInterpolation(t,e,i,s,r,a,o,l){return this.getBarycoord(t,e,i,s,xi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,xi.x),l.addScaledVector(a,xi.y),l.addScaledVector(o,xi.z),l)}static isFrontFacing(t,e,i,s){return Wn.subVectors(i,e),gi.subVectors(t,e),Wn.cross(gi).dot(s)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,s){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,i,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Wn.subVectors(this.c,this.b),gi.subVectors(this.a,this.b),Wn.cross(gi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return n.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return n.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,s,r){return n.getInterpolation(t,this.a,this.b,this.c,e,i,s,r)}containsPoint(t){return n.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return n.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let i=this.a,s=this.b,r=this.c,a,o;Fs.subVectors(s,i),Ps.subVectors(r,i),ga.subVectors(t,i);let l=Fs.dot(ga),c=Ps.dot(ga);if(l<=0&&c<=0)return e.copy(i);xa.subVectors(t,s);let h=Fs.dot(xa),u=Ps.dot(xa);if(h>=0&&u<=h)return e.copy(s);let d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(i).addScaledVector(Fs,a);_a.subVectors(t,r);let p=Fs.dot(_a),x=Ps.dot(_a);if(x>=0&&p<=x)return e.copy(r);let _=p*c-l*x;if(_<=0&&c>=0&&x<=0)return o=c/(c-x),e.copy(i).addScaledVector(Ps,o);let g=h*x-p*u;if(g<=0&&u-h>=0&&p-x>=0)return Nc.subVectors(r,s),o=(u-h)/(u-h+(p-x)),e.copy(s).addScaledVector(Nc,o);let m=1/(g+_+d);return a=_*m,o=d*m,e.copy(i).addScaledVector(Fs,a).addScaledVector(Ps,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Ph={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ni={h:0,s:0,l:0},Wr={h:0,s:0,l:0};function ya(n,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?n+(t-n)*6*e:e<1/2?t:e<2/3?n+(t-n)*6*(2/3-e):n}var Kt=class{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=sn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Se.toWorkingColorSpace(this,e),this}setRGB(t,e,i,s=Se.workingColorSpace){return this.r=t,this.g=e,this.b=i,Se.toWorkingColorSpace(this,s),this}setHSL(t,e,i,s=Se.workingColorSpace){if(t=Bf(t,1),e=Sn(e,0,1),i=Sn(i,0,1),e===0)this.r=this.g=this.b=i;else{let r=i<=.5?i*(1+e):i+e-i*e,a=2*i-r;this.r=ya(a,r,t+1/3),this.g=ya(a,r,t),this.b=ya(a,r,t-1/3)}return Se.toWorkingColorSpace(this,s),this}setStyle(t,e=sn){function i(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=sn){let i=Ph[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Ys(t.r),this.g=Ys(t.g),this.b=Ys(t.b),this}copyLinearToSRGB(t){return this.r=ra(t.r),this.g=ra(t.g),this.b=ra(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=sn){return Se.fromWorkingColorSpace(cn.copy(this),t),Math.round(Sn(cn.r*255,0,255))*65536+Math.round(Sn(cn.g*255,0,255))*256+Math.round(Sn(cn.b*255,0,255))}getHexString(t=sn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Se.workingColorSpace){Se.fromWorkingColorSpace(cn.copy(this),e);let i=cn.r,s=cn.g,r=cn.b,a=Math.max(i,s,r),o=Math.min(i,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case i:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-i)/u+2;break;case r:l=(i-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Se.workingColorSpace){return Se.fromWorkingColorSpace(cn.copy(this),e),t.r=cn.r,t.g=cn.g,t.b=cn.b,t}getStyle(t=sn){Se.fromWorkingColorSpace(cn.copy(this),t);let e=cn.r,i=cn.g,s=cn.b;return t!==sn?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(s*255)})`}offsetHSL(t,e,i){return this.getHSL(Ni),this.setHSL(Ni.h+t,Ni.s+e,Ni.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL(Ni),t.getHSL(Wr);let i=ia(Ni.h,Wr.h,e),s=ia(Ni.s,Wr.s,e),r=ia(Ni.l,Wr.l,e);return this.setHSL(i,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,i=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*i+r[6]*s,this.g=r[1]*e+r[4]*i+r[7]*s,this.b=r[2]*e+r[5]*i+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},cn=new Kt;Kt.NAMES=Ph;var Kf=0,Yi=class extends Xi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Gi(),this.name="",this.type="Material",this.blending=Xs,this.side=Wi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Pa,this.blendEquation=rs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Kt(0,0,0),this.blendAlpha=0,this.depthFunc=ao,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=bc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=bs,this.stencilZFail=bs,this.stencilZPass=bs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(i):s&&s.isVector3&&i&&i.isVector3?s.copy(i):this[e]=i}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==Xs&&(i.blending=this.blending),this.side!==Wi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==Fa&&(i.blendSrc=this.blendSrc),this.blendDst!==Pa&&(i.blendDst=this.blendDst),this.blendEquation!==rs&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==ao&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==bc&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==bs&&(i.stencilFail=this.stencilFail),this.stencilZFail!==bs&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==bs&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(i.textures=r),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,i=null;if(e!==null){let s=e.length;i=new Array(s);for(let r=0;r!==s;++r)i[r]=e[r].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},bi=class extends Yi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var He=new B,Xr=new qt,rn=class{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=Na,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=vi,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Fh("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[i+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)Xr.fromBufferAttribute(this,e),Xr.applyMatrix3(t),this.setXY(e,Xr.x,Xr.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix3(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyMatrix4(t),this.setXYZ(e,He.x,He.y,He.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.applyNormalMatrix(t),this.setXYZ(e,He.x,He.y,He.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)He.fromBufferAttribute(this,e),He.transformDirection(t),this.setXYZ(e,He.x,He.y,He.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ti(e,this.array)),e}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ti(e,this.array)),e}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ti(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ti(e,this.array)),e}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,s){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t*=this.itemSize,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Na&&(t.usage=this.usage),t}};var vo=class extends rn{constructor(t,e,i){super(new Uint16Array(t),e,i)}};var Mo=class extends rn{constructor(t,e,i){super(new Uint32Array(t),e,i)}};var Fn=class extends rn{constructor(t,e,i){super(new Float32Array(t),e,i)}},jf=0,Bn=new Ue,va=new hn,Is=new B,Rn=new us,_r=new us,Qe=new B,Zn=class n extends Xi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:jf++}),this.uuid=Gi(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Rh(t)?Mo:vo)(t,1):this.index=t,this}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let i=this.attributes.normal;if(i!==void 0){let r=new se().getNormalMatrix(t);i.applyNormalMatrix(r),i.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Bn.makeRotationFromQuaternion(t),this.applyMatrix4(Bn),this}rotateX(t){return Bn.makeRotationX(t),this.applyMatrix4(Bn),this}rotateY(t){return Bn.makeRotationY(t),this.applyMatrix4(Bn),this}rotateZ(t){return Bn.makeRotationZ(t),this.applyMatrix4(Bn),this}translate(t,e,i){return Bn.makeTranslation(t,e,i),this.applyMatrix4(Bn),this}scale(t,e,i){return Bn.makeScale(t,e,i),this.applyMatrix4(Bn),this}lookAt(t){return va.lookAt(t),va.updateMatrix(),this.applyMatrix4(va.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Is).negate(),this.translate(Is.x,Is.y,Is.z),this}setFromPoints(t){let e=[];for(let i=0,s=t.length;i<s;i++){let r=t[i];e.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Fn(e,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new us);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new B(-1/0,-1/0,-1/0),new B(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,s=e.length;i<s;i++){let r=e[i];Rn.setFromBufferAttribute(r),this.morphTargetsRelative?(Qe.addVectors(this.boundingBox.min,Rn.min),this.boundingBox.expandByPoint(Qe),Qe.addVectors(this.boundingBox.max,Rn.max),this.boundingBox.expandByPoint(Qe)):(this.boundingBox.expandByPoint(Rn.min),this.boundingBox.expandByPoint(Rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Er);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new B,1/0);return}if(t){let i=this.boundingSphere.center;if(Rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];_r.setFromBufferAttribute(o),this.morphTargetsRelative?(Qe.addVectors(Rn.min,_r.min),Rn.expandByPoint(Qe),Qe.addVectors(Rn.max,_r.max),Rn.expandByPoint(Qe)):(Rn.expandByPoint(_r.min),Rn.expandByPoint(_r.max))}Rn.getCenter(i);let s=0;for(let r=0,a=t.count;r<a;r++)Qe.fromBufferAttribute(t,r),s=Math.max(s,i.distanceToSquared(Qe));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Qe.fromBufferAttribute(o,c),l&&(Is.fromBufferAttribute(t,c),Qe.add(Is)),s=Math.max(s,i.distanceToSquared(Qe))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let i=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new rn(new Float32Array(4*i.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let G=0;G<i.count;G++)o[G]=new B,l[G]=new B;let c=new B,h=new B,u=new B,d=new qt,p=new qt,x=new qt,_=new B,g=new B;function m(G,tt,b){c.fromBufferAttribute(i,G),h.fromBufferAttribute(i,tt),u.fromBufferAttribute(i,b),d.fromBufferAttribute(r,G),p.fromBufferAttribute(r,tt),x.fromBufferAttribute(r,b),h.sub(c),u.sub(c),p.sub(d),x.sub(d);let T=1/(p.x*x.y-x.x*p.y);isFinite(T)&&(_.copy(h).multiplyScalar(x.y).addScaledVector(u,-p.y).multiplyScalar(T),g.copy(u).multiplyScalar(p.x).addScaledVector(h,-x.x).multiplyScalar(T),o[G].add(_),o[tt].add(_),o[b].add(_),l[G].add(g),l[tt].add(g),l[b].add(g))}let F=this.groups;F.length===0&&(F=[{start:0,count:t.count}]);for(let G=0,tt=F.length;G<tt;++G){let b=F[G],T=b.start,nt=b.count;for(let st=T,N=T+nt;st<N;st+=3)m(t.getX(st+0),t.getX(st+1),t.getX(st+2))}let y=new B,R=new B,P=new B,D=new B;function L(G){P.fromBufferAttribute(s,G),D.copy(P);let tt=o[G];y.copy(tt),y.sub(P.multiplyScalar(P.dot(tt))).normalize(),R.crossVectors(D,tt);let T=R.dot(l[G])<0?-1:1;a.setXYZW(G,y.x,y.y,y.z,T)}for(let G=0,tt=F.length;G<tt;++G){let b=F[G],T=b.start,nt=b.count;for(let st=T,N=T+nt;st<N;st+=3)L(t.getX(st+0)),L(t.getX(st+1)),L(t.getX(st+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new rn(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,p=i.count;d<p;d++)i.setXYZ(d,0,0,0);let s=new B,r=new B,a=new B,o=new B,l=new B,c=new B,h=new B,u=new B;if(t)for(let d=0,p=t.count;d<p;d+=3){let x=t.getX(d+0),_=t.getX(d+1),g=t.getX(d+2);s.fromBufferAttribute(e,x),r.fromBufferAttribute(e,_),a.fromBufferAttribute(e,g),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(i,x),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(h),l.add(h),c.add(h),i.setXYZ(x,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=e.count;d<p;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Qe.fromBufferAttribute(t,e),Qe.normalize(),t.setXYZ(e,Qe.x,Qe.y,Qe.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h),p=0,x=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?p=l[_]*o.data.stride+o.offset:p=l[_]*h;for(let m=0;m<h;m++)d[x++]=c[p++]}return new rn(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new n,i=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,i);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let d=c[h],p=t(d,i);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let i=this.attributes;for(let l in i){let c=i[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let i=t.index;i!==null&&this.setIndex(i.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let d=0,p=u.length;d<p;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new Ue,ts=new yo,Yr=new Er,Bc=new B,Ls=new B,Ds=new B,zs=new B,Ma=new B,qr=new B,Zr=new qt,Jr=new qt,$r=new qt,Oc=new B,kc=new B,Hc=new B,Kr=new B,jr=new B,Ge=class extends hn{constructor(t=new Zn,e=new bi){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){let s=e[i[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let i=this.geometry,s=i.attributes.position,r=i.morphAttributes.position,a=i.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){qr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(Ma.fromBufferAttribute(u,t),a?qr.addScaledVector(Ma,h):qr.addScaledVector(Ma.sub(e),h))}e.add(qr)}return e}raycast(t,e){let i=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Yr.copy(i.boundingSphere),Yr.applyMatrix4(r),ts.copy(t.ray).recast(t.near),!(Yr.containsPoint(ts.origin)===!1&&(ts.intersectSphere(Yr,Bc)===null||ts.origin.distanceToSquared(Bc)>(t.far-t.near)**2))&&(Uc.copy(r).invert(),ts.copy(t.ray).applyMatrix4(Uc),!(i.boundingBox!==null&&ts.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,ts)))}_computeIntersections(t,e,i){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,d=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],F=Math.max(g.start,p.start),y=Math.min(o.count,Math.min(g.start+g.count,p.start+p.count));for(let R=F,P=y;R<P;R+=3){let D=o.getX(R),L=o.getX(R+1),G=o.getX(R+2);s=Qr(this,m,t,i,c,h,u,D,L,G),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(o.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let F=o.getX(g),y=o.getX(g+1),R=o.getX(g+2);s=Qr(this,a,t,i,c,h,u,F,y,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let x=0,_=d.length;x<_;x++){let g=d[x],m=a[g.materialIndex],F=Math.max(g.start,p.start),y=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let R=F,P=y;R<P;R+=3){let D=R,L=R+1,G=R+2;s=Qr(this,m,t,i,c,h,u,D,L,G),s&&(s.faceIndex=Math.floor(R/3),s.face.materialIndex=g.materialIndex,e.push(s))}}else{let x=Math.max(0,p.start),_=Math.min(l.count,p.start+p.count);for(let g=x,m=_;g<m;g+=3){let F=g,y=g+1,R=g+2;s=Qr(this,a,t,i,c,h,u,F,y,R),s&&(s.faceIndex=Math.floor(g/3),e.push(s))}}}};function Qf(n,t,e,i,s,r,a,o){let l;if(t.side===bn?l=i.intersectTriangle(a,r,s,!0,o):l=i.intersectTriangle(s,r,a,t.side===Wi,o),l===null)return null;jr.copy(o),jr.applyMatrix4(n.matrixWorld);let c=e.ray.origin.distanceTo(jr);return c<e.near||c>e.far?null:{distance:c,point:jr.clone(),object:n}}function Qr(n,t,e,i,s,r,a,o,l,c){n.getVertexPosition(o,Ls),n.getVertexPosition(l,Ds),n.getVertexPosition(c,zs);let h=Qf(n,t,e,i,Ls,Ds,zs,Kr);if(h){s&&(Zr.fromBufferAttribute(s,o),Jr.fromBufferAttribute(s,l),$r.fromBufferAttribute(s,c),h.uv=ls.getInterpolation(Kr,Ls,Ds,zs,Zr,Jr,$r,new qt)),r&&(Zr.fromBufferAttribute(r,o),Jr.fromBufferAttribute(r,l),$r.fromBufferAttribute(r,c),h.uv1=ls.getInterpolation(Kr,Ls,Ds,zs,Zr,Jr,$r,new qt)),a&&(Oc.fromBufferAttribute(a,o),kc.fromBufferAttribute(a,l),Hc.fromBufferAttribute(a,c),h.normal=ls.getInterpolation(Kr,Ls,Ds,zs,Oc,kc,Hc,new B),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));let u={a:o,b:l,c,normal:new B,materialIndex:0};ls.getNormal(Ls,Ds,zs,u.normal),h.face=u}return h}var ii=class n extends Zn{constructor(t=1,e=1,i=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],d=0,p=0;x("z","y","x",-1,-1,i,e,t,a,r,0),x("z","y","x",1,-1,i,e,-t,a,r,1),x("x","z","y",1,1,t,i,e,s,a,2),x("x","z","y",1,-1,t,i,-e,s,a,3),x("x","y","z",1,-1,t,e,i,s,r,4),x("x","y","z",-1,-1,t,e,-i,s,r,5),this.setIndex(l),this.setAttribute("position",new Fn(c,3)),this.setAttribute("normal",new Fn(h,3)),this.setAttribute("uv",new Fn(u,2));function x(_,g,m,F,y,R,P,D,L,G,tt){let b=R/L,T=P/G,nt=R/2,st=P/2,N=D/2,X=L+1,$=G+1,Q=0,O=0,W=new B;for(let it=0;it<$;it++){let ht=it*T-st;for(let pt=0;pt<X;pt++){let Ht=pt*b-nt;W[_]=Ht*F,W[g]=ht*y,W[m]=N,c.push(W.x,W.y,W.z),W[_]=0,W[g]=0,W[m]=D>0?1:-1,h.push(W.x,W.y,W.z),u.push(pt/L),u.push(1-it/G),Q+=1}}for(let it=0;it<G;it++)for(let ht=0;ht<L;ht++){let pt=d+ht+X*it,Ht=d+ht+X*(it+1),J=d+(ht+1)+X*(it+1),ot=d+(ht+1)+X*it;l.push(pt,Ht,ot),l.push(Ht,J,ot),O+=6}o.addGroup(p,O,tt),p+=O,d+=Q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Ks(n){let t={};for(let e in n){t[e]={};for(let i in n[e]){let s=n[e][i];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=s.clone():Array.isArray(s)?t[e][i]=s.slice():t[e][i]=s}}return t}function pn(n){let t={};for(let e=0;e<n.length;e++){let i=Ks(n[e]);for(let s in i)t[s]=i[s]}return t}function td(n){let t=[];for(let e=0;e<n.length;e++)t.push(n[e].clone());return t}function Ih(n){return n.getRenderTarget()===null?n.outputColorSpace:Se.workingColorSpace}var ed={clone:Ks,merge:pn},nd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,id=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,si=class extends Yi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nd,this.fragmentShader=id,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Ks(t.uniforms),this.uniformsGroups=td(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let i={};for(let s in this.extensions)this.extensions[s]===!0&&(i[s]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}},So=class extends hn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Ue,this.projectionMatrix=new Ue,this.projectionMatrixInverse=new Ue,this.coordinateSystem=Mi}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ui=new B,Vc=new qt,Gc=new qt,mn=class extends So{constructor(t=50,e=1,i=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Ba*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(na*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Ba*2*Math.atan(Math.tan(na*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){Ui.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z),Ui.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(Ui.x,Ui.y).multiplyScalar(-t/Ui.z)}getViewSize(t,e){return this.getViewBounds(t,Vc,Gc),e.subVectors(Gc,Vc)}setViewOffset(t,e,i,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(na*.5*this.fov)/this.zoom,i=2*e,s=this.aspect*i,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*i/c,s*=a.width/l,i*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Ns=-90,Us=1,Va=class extends hn{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new mn(Ns,Us,t,e);s.layers=this.layers,this.add(s);let r=new mn(Ns,Us,t,e);r.layers=this.layers,this.add(r);let a=new mn(Ns,Us,t,e);a.layers=this.layers,this.add(a);let o=new mn(Ns,Us,t,e);o.layers=this.layers,this.add(o);let l=new mn(Ns,Us,t,e);l.layers=this.layers,this.add(l);let c=new mn(Ns,Us,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[i,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Mi)i.up.set(0,1,0),i.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===po)i.up.set(0,-1,0),i.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:i,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),x=t.xr.enabled;t.xr.enabled=!1;let _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,s),t.render(e,r),t.setRenderTarget(i,1,s),t.render(e,a),t.setRenderTarget(i,2,s),t.render(e,o),t.setRenderTarget(i,3,s),t.render(e,l),t.setRenderTarget(i,4,s),t.render(e,c),i.texture.generateMipmaps=_,t.setRenderTarget(i,5,s),t.render(e,h),t.setRenderTarget(u,d,p),t.xr.enabled=x,i.texture.needsPMREMUpdate=!0}},bo=class extends Pn{constructor(t,e,i,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:Zs,super(t,e,i,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Ga=class extends Si{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let i={width:t,height:t,depth:1},s=[i,i,i,i,i,i];this.texture=new bo(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Mn}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let i={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new ii(5,5,5),r=new si({name:"CubemapFromEquirect",uniforms:Ks(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:bn,blending:ki});r.uniforms.tEquirect.value=e;let a=new Ge(s,r),o=e.minFilter;return e.minFilter===as&&(e.minFilter=Mn),new Va(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,i,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,i,s);t.setRenderTarget(r)}},Sa=new B,sd=new B,rd=new se,Xn=class{constructor(t=new B(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,s){return this.normal.set(t,e,i),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){let s=Sa.subVectors(i,e).cross(sd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let i=t.delta(Sa),s=this.normal.dot(i);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(i,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let i=e||rd.getNormalMatrix(t),s=this.coplanarPoint(Sa).applyMatrix4(t),r=this.normal.applyMatrix3(i).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Er,to=new B,Ar=class{constructor(t=new Xn,e=new Xn,i=new Xn,s=new Xn,r=new Xn,a=new Xn){this.planes=[t,e,i,s,r,a]}set(t,e,i,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Mi){let i=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],d=s[7],p=s[8],x=s[9],_=s[10],g=s[11],m=s[12],F=s[13],y=s[14],R=s[15];if(i[0].setComponents(l-r,d-c,g-p,R-m).normalize(),i[1].setComponents(l+r,d+c,g+p,R+m).normalize(),i[2].setComponents(l+a,d+h,g+x,R+F).normalize(),i[3].setComponents(l-a,d-h,g-x,R-F).normalize(),i[4].setComponents(l-o,d-u,g-_,R-y).normalize(),e===Mi)i[5].setComponents(l+o,d+u,g+_,R+y).normalize();else if(e===po)i[5].setComponents(o,u,_,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(t){return es.center.set(0,0,0),es.radius=.7071067811865476,es.applyMatrix4(t.matrixWorld),this.intersectsSphere(es)}intersectsSphere(t){let e=this.planes,i=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(i)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let i=0;i<6;i++){let s=e[i];if(to.x=s.normal.x>0?t.max.x:t.min.x,to.y=s.normal.y>0?t.max.y:t.min.y,to.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(to)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Lh(){let n=null,t=!1,e=null,i=null;function s(r,a){e(r,a),i=n.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(i=n.requestAnimationFrame(s),t=!0)},stop:function(){n.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){n=r}}}function od(n,t){let e=t.isWebGL2,i=new WeakMap;function s(c,h){let u=c.array,d=c.usage,p=u.byteLength,x=n.createBuffer();n.bindBuffer(h,x),n.bufferData(h,u,d),c.onUploadCallback();let _;if(u instanceof Float32Array)_=n.FLOAT;else if(u instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(e)_=n.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else _=n.UNSIGNED_SHORT;else if(u instanceof Int16Array)_=n.SHORT;else if(u instanceof Uint32Array)_=n.UNSIGNED_INT;else if(u instanceof Int32Array)_=n.INT;else if(u instanceof Int8Array)_=n.BYTE;else if(u instanceof Uint8Array)_=n.UNSIGNED_BYTE;else if(u instanceof Uint8ClampedArray)_=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+u);return{buffer:x,type:_,bytesPerElement:u.BYTES_PER_ELEMENT,version:c.version,size:p}}function r(c,h,u){let d=h.array,p=h._updateRange,x=h.updateRanges;if(n.bindBuffer(u,c),p.count===-1&&x.length===0&&n.bufferSubData(u,0,d),x.length!==0){for(let _=0,g=x.length;_<g;_++){let m=x[_];e?n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d,m.start,m.count):n.bufferSubData(u,m.start*d.BYTES_PER_ELEMENT,d.subarray(m.start,m.start+m.count))}h.clearUpdateRanges()}p.count!==-1&&(e?n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d,p.offset,p.count):n.bufferSubData(u,p.offset*d.BYTES_PER_ELEMENT,d.subarray(p.offset,p.offset+p.count)),p.count=-1),h.onUploadCallback()}function a(c){return c.isInterleavedBufferAttribute&&(c=c.data),i.get(c)}function o(c){c.isInterleavedBufferAttribute&&(c=c.data);let h=i.get(c);h&&(n.deleteBuffer(h.buffer),i.delete(c))}function l(c,h){if(c.isGLBufferAttribute){let d=i.get(c);(!d||d.version<c.version)&&i.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let u=i.get(c);if(u===void 0)i.set(c,s(c,h));else if(u.version<c.version){if(u.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(u.buffer,c,h),u.version=c.version}}return{get:a,remove:o,update:l}}var js=class n extends Zn{constructor(t=1,e=1,i=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(i),l=Math.floor(s),c=o+1,h=l+1,u=t/o,d=e/l,p=[],x=[],_=[],g=[];for(let m=0;m<h;m++){let F=m*d-a;for(let y=0;y<c;y++){let R=y*u-r;x.push(R,-F,0),_.push(0,0,1),g.push(y/o),g.push(1-m/l)}}for(let m=0;m<l;m++)for(let F=0;F<o;F++){let y=F+c*m,R=F+c*(m+1),P=F+1+c*(m+1),D=F+1+c*m;p.push(y,R,D),p.push(R,P,D)}this.setIndex(p),this.setAttribute("position",new Fn(x,3)),this.setAttribute("normal",new Fn(_,3)),this.setAttribute("uv",new Fn(g,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.width,t.height,t.widthSegments,t.heightSegments)}},ad=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,ld=`#ifdef USE_ALPHAHASH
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
#endif`,cd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,ud=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,fd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,dd=`#ifdef USE_AOMAP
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
#endif`,pd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,md=`#ifdef USE_BATCHING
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
#endif`,gd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,xd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,_d=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yd=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,vd=`#ifdef USE_IRIDESCENCE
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
#endif`,Md=`#ifdef USE_BUMPMAP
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
#endif`,Sd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,bd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ed=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,wd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ad=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Td=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Rd=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,Pd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Id=`vec3 transformedNormal = objectNormal;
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
#endif`,Ld=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Dd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,zd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Nd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Ud="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bd=`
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
}`,Od=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hd=`#ifdef USE_ENVMAP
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
#endif`,Vd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Gd=`#ifdef USE_ENVMAP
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
#endif`,Wd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Xd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Zd=`#ifdef USE_GRADIENTMAP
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
}`,Jd=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,$d=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Kd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qd=`uniform bool receiveShadow;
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
#endif`,tp=`#ifdef USE_ENVMAP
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
#endif`,ep=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,sp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,rp=`PhysicalMaterial material;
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
#endif`,op=`struct PhysicalMaterial {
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
}`,ap=`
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
#endif`,lp=`#if defined( RE_IndirectDiffuse )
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
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,hp=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,up=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,xp=`#if defined( USE_POINTS_UV )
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
#endif`,_p=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,yp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,vp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[MORPHTARGETS_COUNT];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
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
#endif`,bp=`#ifdef USE_MORPHTARGETS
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
#endif`,Ep=`#ifdef USE_MORPHTARGETS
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
#endif`,wp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Fp=`#ifdef USE_NORMALMAP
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
#endif`,Pp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ip=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Lp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Dp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,zp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Up=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Bp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Op=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,kp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Hp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Vp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Gp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Yp=`float getShadowMask() {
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
}`,qp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Zp=`#ifdef USE_SKINNING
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
#endif`,Jp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$p=`#ifdef USE_SKINNING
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
#endif`,Kp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tm=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,em=`#ifdef USE_TRANSMISSION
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
#endif`,nm=`#ifdef USE_TRANSMISSION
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
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,om=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,am=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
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
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,hm=`#ifdef ENVMAP_TYPE_CUBE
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
}`,um=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,fm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,dm=`#include <common>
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
}`,pm=`#if DEPTH_PACKING == 3200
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
}`,mm=`#define DISTANCE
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
}`,gm=`#define DISTANCE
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
}`,xm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,_m=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,ym=`uniform float scale;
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
}`,vm=`uniform vec3 diffuse;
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
}`,Mm=`#include <common>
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
}`,Sm=`uniform vec3 diffuse;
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
}`,bm=`#define LAMBERT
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
}`,Em=`#define LAMBERT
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
}`,wm=`#define MATCAP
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
}`,Am=`#define MATCAP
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
}`,Tm=`#define NORMAL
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
}`,Cm=`#define NORMAL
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
}`,Rm=`#define PHONG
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
}`,Fm=`#define PHONG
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
}`,Pm=`#define STANDARD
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
}`,Im=`#define STANDARD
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
}`,Lm=`#define TOON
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
}`,Dm=`#define TOON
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
}`,zm=`uniform float size;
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
}`,Nm=`uniform vec3 diffuse;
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
}`,Um=`#include <common>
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
}`,Bm=`uniform vec3 color;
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
}`,Om=`uniform float rotation;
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
}`,km=`uniform vec3 diffuse;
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
}`,ie={alphahash_fragment:ad,alphahash_pars_fragment:ld,alphamap_fragment:cd,alphamap_pars_fragment:hd,alphatest_fragment:ud,alphatest_pars_fragment:fd,aomap_fragment:dd,aomap_pars_fragment:pd,batching_pars_vertex:md,batching_vertex:gd,begin_vertex:xd,beginnormal_vertex:_d,bsdfs:yd,iridescence_fragment:vd,bumpmap_pars_fragment:Md,clipping_planes_fragment:Sd,clipping_planes_pars_fragment:bd,clipping_planes_pars_vertex:Ed,clipping_planes_vertex:wd,color_fragment:Ad,color_pars_fragment:Td,color_pars_vertex:Cd,color_vertex:Rd,common:Fd,cube_uv_reflection_fragment:Pd,defaultnormal_vertex:Id,displacementmap_pars_vertex:Ld,displacementmap_vertex:Dd,emissivemap_fragment:zd,emissivemap_pars_fragment:Nd,colorspace_fragment:Ud,colorspace_pars_fragment:Bd,envmap_fragment:Od,envmap_common_pars_fragment:kd,envmap_pars_fragment:Hd,envmap_pars_vertex:Vd,envmap_physical_pars_fragment:tp,envmap_vertex:Gd,fog_vertex:Wd,fog_pars_vertex:Xd,fog_fragment:Yd,fog_pars_fragment:qd,gradientmap_pars_fragment:Zd,lightmap_fragment:Jd,lightmap_pars_fragment:$d,lights_lambert_fragment:Kd,lights_lambert_pars_fragment:jd,lights_pars_begin:Qd,lights_toon_fragment:ep,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:sp,lights_physical_fragment:rp,lights_physical_pars_fragment:op,lights_fragment_begin:ap,lights_fragment_maps:lp,lights_fragment_end:cp,logdepthbuf_fragment:hp,logdepthbuf_pars_fragment:up,logdepthbuf_pars_vertex:fp,logdepthbuf_vertex:dp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:xp,metalnessmap_fragment:_p,metalnessmap_pars_fragment:yp,morphinstance_vertex:vp,morphcolor_vertex:Mp,morphnormal_vertex:Sp,morphtarget_pars_vertex:bp,morphtarget_vertex:Ep,normal_fragment_begin:wp,normal_fragment_maps:Ap,normal_pars_fragment:Tp,normal_pars_vertex:Cp,normal_vertex:Rp,normalmap_pars_fragment:Fp,clearcoat_normal_fragment_begin:Pp,clearcoat_normal_fragment_maps:Ip,clearcoat_pars_fragment:Lp,iridescence_pars_fragment:Dp,opaque_fragment:zp,packing:Np,premultiplied_alpha_fragment:Up,project_vertex:Bp,dithering_fragment:Op,dithering_pars_fragment:kp,roughnessmap_fragment:Hp,roughnessmap_pars_fragment:Vp,shadowmap_pars_fragment:Gp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:Yp,skinbase_vertex:qp,skinning_pars_vertex:Zp,skinning_vertex:Jp,skinnormal_vertex:$p,specularmap_fragment:Kp,specularmap_pars_fragment:jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:tm,transmission_fragment:em,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:sm,uv_vertex:rm,worldpos_vertex:om,background_vert:am,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:hm,cube_vert:um,cube_frag:fm,depth_vert:dm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:xm,equirect_frag:_m,linedashed_vert:ym,linedashed_frag:vm,meshbasic_vert:Mm,meshbasic_frag:Sm,meshlambert_vert:bm,meshlambert_frag:Em,meshmatcap_vert:wm,meshmatcap_frag:Am,meshnormal_vert:Tm,meshnormal_frag:Cm,meshphong_vert:Rm,meshphong_frag:Fm,meshphysical_vert:Pm,meshphysical_frag:Im,meshtoon_vert:Lm,meshtoon_frag:Dm,points_vert:zm,points_frag:Nm,shadow_vert:Um,shadow_frag:Bm,sprite_vert:Om,sprite_frag:km},mt={common:{diffuse:{value:new Kt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new se}},envmap:{envMap:{value:null},envMapRotation:{value:new se},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new se}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new se}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new se},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new se},normalScale:{value:new qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new se},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new se}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new se}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new se}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Kt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Kt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0},uvTransform:{value:new se}},sprite:{diffuse:{value:new Kt(16777215)},opacity:{value:1},center:{value:new qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new se},alphaMap:{value:null},alphaMapTransform:{value:new se},alphaTest:{value:0}}},Qn={basic:{uniforms:pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.fog]),vertexShader:ie.meshbasic_vert,fragmentShader:ie.meshbasic_frag},lambert:{uniforms:pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshlambert_vert,fragmentShader:ie.meshlambert_frag},phong:{uniforms:pn([mt.common,mt.specularmap,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},specular:{value:new Kt(1118481)},shininess:{value:30}}]),vertexShader:ie.meshphong_vert,fragmentShader:ie.meshphong_frag},standard:{uniforms:pn([mt.common,mt.envmap,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.roughnessmap,mt.metalnessmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag},toon:{uniforms:pn([mt.common,mt.aomap,mt.lightmap,mt.emissivemap,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.gradientmap,mt.fog,mt.lights,{emissive:{value:new Kt(0)}}]),vertexShader:ie.meshtoon_vert,fragmentShader:ie.meshtoon_frag},matcap:{uniforms:pn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,mt.fog,{matcap:{value:null}}]),vertexShader:ie.meshmatcap_vert,fragmentShader:ie.meshmatcap_frag},points:{uniforms:pn([mt.points,mt.fog]),vertexShader:ie.points_vert,fragmentShader:ie.points_frag},dashed:{uniforms:pn([mt.common,mt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ie.linedashed_vert,fragmentShader:ie.linedashed_frag},depth:{uniforms:pn([mt.common,mt.displacementmap]),vertexShader:ie.depth_vert,fragmentShader:ie.depth_frag},normal:{uniforms:pn([mt.common,mt.bumpmap,mt.normalmap,mt.displacementmap,{opacity:{value:1}}]),vertexShader:ie.meshnormal_vert,fragmentShader:ie.meshnormal_frag},sprite:{uniforms:pn([mt.sprite,mt.fog]),vertexShader:ie.sprite_vert,fragmentShader:ie.sprite_frag},background:{uniforms:{uvTransform:{value:new se},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ie.background_vert,fragmentShader:ie.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new se}},vertexShader:ie.backgroundCube_vert,fragmentShader:ie.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ie.cube_vert,fragmentShader:ie.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ie.equirect_vert,fragmentShader:ie.equirect_frag},distanceRGBA:{uniforms:pn([mt.common,mt.displacementmap,{referencePosition:{value:new B},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ie.distanceRGBA_vert,fragmentShader:ie.distanceRGBA_frag},shadow:{uniforms:pn([mt.lights,mt.fog,{color:{value:new Kt(0)},opacity:{value:1}}]),vertexShader:ie.shadow_vert,fragmentShader:ie.shadow_frag}};Qn.physical={uniforms:pn([Qn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new se},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new se},clearcoatNormalScale:{value:new qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new se},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new se},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new se},sheen:{value:0},sheenColor:{value:new Kt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new se},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new se},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new se},transmissionSamplerSize:{value:new qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new se},attenuationDistance:{value:0},attenuationColor:{value:new Kt(0)},specularColor:{value:new Kt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new se},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new se},anisotropyVector:{value:new qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new se}}]),vertexShader:ie.meshphysical_vert,fragmentShader:ie.meshphysical_frag};var eo={r:0,b:0,g:0},ns=new ni,Hm=new Ue;function Vm(n,t,e,i,s,r,a){let o=new Kt(0),l=r===!0?0:1,c,h,u=null,d=0,p=null;function x(g,m){let F=!1,y=m.isScene===!0?m.background:null;y&&y.isTexture&&(y=(m.backgroundBlurriness>0?e:t).get(y)),y===null?_(o,l):y&&y.isColor&&(_(y,1),F=!0);let R=n.xr.getEnvironmentBlendMode();R==="additive"?i.buffers.color.setClear(0,0,0,1,a):R==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||F)&&n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil),y&&(y.isCubeTexture||y.mapping===zo)?(h===void 0&&(h=new Ge(new ii(1,1,1),new si({name:"BackgroundCubeMaterial",uniforms:Ks(Qn.backgroundCube.uniforms),vertexShader:Qn.backgroundCube.vertexShader,fragmentShader:Qn.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,D,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),ns.copy(m.backgroundRotation),ns.x*=-1,ns.y*=-1,ns.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ns.y*=-1,ns.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(Hm.makeRotationFromEuler(ns)),h.material.toneMapped=Se.getTransfer(y.colorSpace)!==Pe,(u!==y||d!==y.version||p!==n.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),h.layers.enableAll(),g.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new Ge(new js(2,2),new si({name:"BackgroundMaterial",uniforms:Ks(Qn.background.uniforms),vertexShader:Qn.background.vertexShader,fragmentShader:Qn.background.fragmentShader,side:Wi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=Se.getTransfer(y.colorSpace)!==Pe,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||p!==n.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,p=n.toneMapping),c.layers.enableAll(),g.unshift(c,c.geometry,c.material,0,0,null))}function _(g,m){g.getRGB(eo,Ih(n)),i.buffers.color.setClear(eo.r,eo.g,eo.b,m,a)}return{getClearColor:function(){return o},setClearColor:function(g,m=1){o.set(g),l=m,_(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(g){l=g,_(o,l)},render:x}}function Gm(n,t,e,i){let s=n.getParameter(n.MAX_VERTEX_ATTRIBS),r=i.isWebGL2?null:t.get("OES_vertex_array_object"),a=i.isWebGL2||r!==null,o={},l=g(null),c=l,h=!1;function u(N,X,$,Q,O){let W=!1;if(a){let it=_(Q,$,X);c!==it&&(c=it,p(c.object)),W=m(N,Q,$,O),W&&F(N,Q,$,O)}else{let it=X.wireframe===!0;(c.geometry!==Q.id||c.program!==$.id||c.wireframe!==it)&&(c.geometry=Q.id,c.program=$.id,c.wireframe=it,W=!0)}O!==null&&e.update(O,n.ELEMENT_ARRAY_BUFFER),(W||h)&&(h=!1,G(N,X,$,Q),O!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(O).buffer))}function d(){return i.isWebGL2?n.createVertexArray():r.createVertexArrayOES()}function p(N){return i.isWebGL2?n.bindVertexArray(N):r.bindVertexArrayOES(N)}function x(N){return i.isWebGL2?n.deleteVertexArray(N):r.deleteVertexArrayOES(N)}function _(N,X,$){let Q=$.wireframe===!0,O=o[N.id];O===void 0&&(O={},o[N.id]=O);let W=O[X.id];W===void 0&&(W={},O[X.id]=W);let it=W[Q];return it===void 0&&(it=g(d()),W[Q]=it),it}function g(N){let X=[],$=[],Q=[];for(let O=0;O<s;O++)X[O]=0,$[O]=0,Q[O]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:X,enabledAttributes:$,attributeDivisors:Q,object:N,attributes:{},index:null}}function m(N,X,$,Q){let O=c.attributes,W=X.attributes,it=0,ht=$.getAttributes();for(let pt in ht)if(ht[pt].location>=0){let J=O[pt],ot=W[pt];if(ot===void 0&&(pt==="instanceMatrix"&&N.instanceMatrix&&(ot=N.instanceMatrix),pt==="instanceColor"&&N.instanceColor&&(ot=N.instanceColor)),J===void 0||J.attribute!==ot||ot&&J.data!==ot.data)return!0;it++}return c.attributesNum!==it||c.index!==Q}function F(N,X,$,Q){let O={},W=X.attributes,it=0,ht=$.getAttributes();for(let pt in ht)if(ht[pt].location>=0){let J=W[pt];J===void 0&&(pt==="instanceMatrix"&&N.instanceMatrix&&(J=N.instanceMatrix),pt==="instanceColor"&&N.instanceColor&&(J=N.instanceColor));let ot={};ot.attribute=J,J&&J.data&&(ot.data=J.data),O[pt]=ot,it++}c.attributes=O,c.attributesNum=it,c.index=Q}function y(){let N=c.newAttributes;for(let X=0,$=N.length;X<$;X++)N[X]=0}function R(N){P(N,0)}function P(N,X){let $=c.newAttributes,Q=c.enabledAttributes,O=c.attributeDivisors;$[N]=1,Q[N]===0&&(n.enableVertexAttribArray(N),Q[N]=1),O[N]!==X&&((i.isWebGL2?n:t.get("ANGLE_instanced_arrays"))[i.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](N,X),O[N]=X)}function D(){let N=c.newAttributes,X=c.enabledAttributes;for(let $=0,Q=X.length;$<Q;$++)X[$]!==N[$]&&(n.disableVertexAttribArray($),X[$]=0)}function L(N,X,$,Q,O,W,it){it===!0?n.vertexAttribIPointer(N,X,$,O,W):n.vertexAttribPointer(N,X,$,Q,O,W)}function G(N,X,$,Q){if(i.isWebGL2===!1&&(N.isInstancedMesh||Q.isInstancedBufferGeometry)&&t.get("ANGLE_instanced_arrays")===null)return;y();let O=Q.attributes,W=$.getAttributes(),it=X.defaultAttributeValues;for(let ht in W){let pt=W[ht];if(pt.location>=0){let Ht=O[ht];if(Ht===void 0&&(ht==="instanceMatrix"&&N.instanceMatrix&&(Ht=N.instanceMatrix),ht==="instanceColor"&&N.instanceColor&&(Ht=N.instanceColor)),Ht!==void 0){let J=Ht.normalized,ot=Ht.itemSize,yt=e.get(Ht);if(yt===void 0)continue;let Gt=yt.buffer,At=yt.type,St=yt.bytesPerElement,ue=i.isWebGL2===!0&&(At===n.INT||At===n.UNSIGNED_INT||Ht.gpuType===vh);if(Ht.isInterleavedBufferAttribute){let Ct=Ht.data,H=Ct.stride,Oe=Ht.offset;if(Ct.isInstancedInterleavedBuffer){for(let Ft=0;Ft<pt.locationSize;Ft++)P(pt.location+Ft,Ct.meshPerAttribute);N.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ct.meshPerAttribute*Ct.count)}else for(let Ft=0;Ft<pt.locationSize;Ft++)R(pt.location+Ft);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Ft=0;Ft<pt.locationSize;Ft++)L(pt.location+Ft,ot/pt.locationSize,At,J,H*St,(Oe+ot/pt.locationSize*Ft)*St,ue)}else{if(Ht.isInstancedBufferAttribute){for(let Ct=0;Ct<pt.locationSize;Ct++)P(pt.location+Ct,Ht.meshPerAttribute);N.isInstancedMesh!==!0&&Q._maxInstanceCount===void 0&&(Q._maxInstanceCount=Ht.meshPerAttribute*Ht.count)}else for(let Ct=0;Ct<pt.locationSize;Ct++)R(pt.location+Ct);n.bindBuffer(n.ARRAY_BUFFER,Gt);for(let Ct=0;Ct<pt.locationSize;Ct++)L(pt.location+Ct,ot/pt.locationSize,At,J,ot*St,ot/pt.locationSize*Ct*St,ue)}}else if(it!==void 0){let J=it[ht];if(J!==void 0)switch(J.length){case 2:n.vertexAttrib2fv(pt.location,J);break;case 3:n.vertexAttrib3fv(pt.location,J);break;case 4:n.vertexAttrib4fv(pt.location,J);break;default:n.vertexAttrib1fv(pt.location,J)}}}}D()}function tt(){nt();for(let N in o){let X=o[N];for(let $ in X){let Q=X[$];for(let O in Q)x(Q[O].object),delete Q[O];delete X[$]}delete o[N]}}function b(N){if(o[N.id]===void 0)return;let X=o[N.id];for(let $ in X){let Q=X[$];for(let O in Q)x(Q[O].object),delete Q[O];delete X[$]}delete o[N.id]}function T(N){for(let X in o){let $=o[X];if($[N.id]===void 0)continue;let Q=$[N.id];for(let O in Q)x(Q[O].object),delete Q[O];delete $[N.id]}}function nt(){st(),h=!0,c!==l&&(c=l,p(c.object))}function st(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:u,reset:nt,resetDefaultState:st,dispose:tt,releaseStatesOfGeometry:b,releaseStatesOfProgram:T,initAttributes:y,enableAttribute:R,disableUnusedAttributes:D}}function Wm(n,t,e,i){let s=i.isWebGL2,r;function a(h){r=h}function o(h,u){n.drawArrays(r,h,u),e.update(u,r,1)}function l(h,u,d){if(d===0)return;let p,x;if(s)p=n,x="drawArraysInstanced";else if(p=t.get("ANGLE_instanced_arrays"),x="drawArraysInstancedANGLE",p===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}p[x](r,h,u,d),e.update(u,r,d)}function c(h,u,d){if(d===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<d;x++)this.render(h[x],u[x]);else{p.multiDrawArraysWEBGL(r,h,0,u,0,d);let x=0;for(let _=0;_<d;_++)x+=u[_];e.update(x,r,1)}}this.setMode=a,this.render=o,this.renderInstances=l,this.renderMultiDraw=c}function Xm(n,t,e){let i;function s(){if(i!==void 0)return i;if(t.has("EXT_texture_filter_anisotropic")===!0){let L=t.get("EXT_texture_filter_anisotropic");i=n.getParameter(L.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function r(L){if(L==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";L="mediump"}return L==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let a=typeof WebGL2RenderingContext!="undefined"&&n.constructor.name==="WebGL2RenderingContext",o=e.precision!==void 0?e.precision:"highp",l=r(o);l!==o&&(console.warn("THREE.WebGLRenderer:",o,"not supported, using",l,"instead."),o=l);let c=a||t.has("WEBGL_draw_buffers"),h=e.logarithmicDepthBuffer===!0,u=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),d=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),p=n.getParameter(n.MAX_TEXTURE_SIZE),x=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),_=n.getParameter(n.MAX_VERTEX_ATTRIBS),g=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),m=n.getParameter(n.MAX_VARYING_VECTORS),F=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,R=a||t.has("OES_texture_float"),P=y&&R,D=a?n.getParameter(n.MAX_SAMPLES):0;return{isWebGL2:a,drawBuffers:c,getMaxAnisotropy:s,getMaxPrecision:r,precision:o,logarithmicDepthBuffer:h,maxTextures:u,maxVertexTextures:d,maxTextureSize:p,maxCubemapSize:x,maxAttributes:_,maxVertexUniforms:g,maxVaryings:m,maxFragmentUniforms:F,vertexTextures:y,floatFragmentTextures:R,floatVertexTextures:P,maxSamples:D}}function Ym(n){let t=this,e=null,i=0,s=!1,r=!1,a=new Xn,o=new se,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let p=u.length!==0||d||i!==0||s;return s=d,i=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,p){let x=u.clippingPlanes,_=u.clipIntersection,g=u.clipShadows,m=n.get(u);if(!s||x===null||x.length===0||r&&!g)r?h(null):c();else{let F=r?0:i,y=F*4,R=m.clippingState||null;l.value=R,R=h(x,d,y,p);for(let P=0;P!==y;++P)R[P]=e[P];m.clippingState=R,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=F}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,p,x){let _=u!==null?u.length:0,g=null;if(_!==0){if(g=l.value,x!==!0||g===null){let m=p+_*4,F=d.matrixWorldInverse;o.getNormalMatrix(F),(g===null||g.length<m)&&(g=new Float32Array(m));for(let y=0,R=p;y!==_;++y,R+=4)a.copy(u[y]).applyMatrix4(F,o),a.normal.toArray(g,R),g[R+3]=a.constant}l.value=g,l.needsUpdate=!0}return t.numPlanes=_,t.numIntersection=0,g}}function qm(n){let t=new WeakMap;function e(a,o){return o===Ia?a.mapping=Zs:o===La&&(a.mapping=Js),a}function i(a){if(a&&a.isTexture){let o=a.mapping;if(o===Ia||o===La)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Ga(l.height);return c.fromEquirectangularTexture(n,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:i,dispose:r}}var Eo=class extends So{constructor(t=-1,e=1,i=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=i-t,a=i+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Gs=4,Wc=[.125,.215,.35,.446,.526,.582],os=20,ba=new Eo,Xc=new Kt,Ea=null,wa=0,Aa=0,ss=(1+Math.sqrt(5))/2,Bs=1/ss,Yc=[new B(1,1,1),new B(-1,1,1),new B(1,1,-1),new B(-1,1,-1),new B(0,ss,Bs),new B(0,ss,-Bs),new B(Bs,0,ss),new B(-Bs,0,ss),new B(ss,Bs,0),new B(-ss,Bs,0)],wo=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,s=100){Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,i,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ea,wa,Aa),t.scissorTest=!1,no(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Zs||t.mapping===Js?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ea=this._renderer.getRenderTarget(),wa=this._renderer.getActiveCubeFace(),Aa=this._renderer.getActiveMipmapLevel();let i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:Mn,minFilter:Mn,generateMipmaps:!1,type:br,format:qn,colorSpace:Zi,depthBuffer:!1},s=qc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qc(t,e,i);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Zm(r)),this._blurMaterial=Jm(r,t,e)}return s}_compileMaterial(t){let e=new Ge(this._lodPlanes[0],t);this._renderer.compile(e,ba)}_sceneToCubeUV(t,e,i,s){let o=new mn(90,1,e,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,d=h.toneMapping;h.getClearColor(Xc),h.toneMapping=Hi,h.autoClear=!1;let p=new bi({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),x=new Ge(new ii,p),_=!1,g=t.background;g?g.isColor&&(p.color.copy(g),t.background=null,_=!0):(p.color.copy(Xc),_=!0);for(let m=0;m<6;m++){let F=m%3;F===0?(o.up.set(0,l[m],0),o.lookAt(c[m],0,0)):F===1?(o.up.set(0,0,l[m]),o.lookAt(0,c[m],0)):(o.up.set(0,l[m],0),o.lookAt(0,0,c[m]));let y=this._cubeSize;no(s,F*y,m>2?y:0,y,y),h.setRenderTarget(s),_&&h.render(x,o),h.render(t,o)}x.geometry.dispose(),x.material.dispose(),h.toneMapping=d,h.autoClear=u,t.background=g}_textureToCubeUV(t,e){let i=this._renderer,s=t.mapping===Zs||t.mapping===Js;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Ge(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;no(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(a,ba)}_applyPMREM(t){let e=this._renderer,i=e.autoClear;e.autoClear=!1;for(let s=1;s<this._lodPlanes.length;s++){let r=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yc[(s-1)%Yc.length];this._blur(t,s-1,s,r,a)}e.autoClear=i}_blur(t,e,i,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,i,s,"latitudinal",r),this._halfBlur(a,t,i,i,s,"longitudinal",r)}_halfBlur(t,e,i,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Ge(this._lodPlanes[s],c),d=c.uniforms,p=this._sizeLods[i]-1,x=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*os-1),_=r/x,g=isFinite(r)?1+Math.floor(h*_):os;g>os&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${os}`);let m=[],F=0;for(let L=0;L<os;++L){let G=L/_,tt=Math.exp(-G*G/2);m.push(tt),L===0?F+=tt:L<g&&(F+=2*tt)}for(let L=0;L<m.length;L++)m[L]=m[L]/F;d.envMap.value=t.texture,d.samples.value=g,d.weights.value=m,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:y}=this;d.dTheta.value=x,d.mipInt.value=y-i;let R=this._sizeLods[s],P=3*R*(s>y-Gs?s-y+Gs:0),D=4*(this._cubeSize-R);no(e,P,D,3*R,2*R),l.setRenderTarget(e),l.render(u,ba)}};function Zm(n){let t=[],e=[],i=[],s=n,r=n-Gs+1+Wc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>n-Gs?l=Wc[a-n+Gs-1]:a===0&&(l=0),i.push(l);let c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,x=6,_=3,g=2,m=1,F=new Float32Array(_*x*p),y=new Float32Array(g*x*p),R=new Float32Array(m*x*p);for(let D=0;D<p;D++){let L=D%3*2/3-1,G=D>2?0:-1,tt=[L,G,0,L+2/3,G,0,L+2/3,G+1,0,L,G,0,L+2/3,G+1,0,L,G+1,0];F.set(tt,_*x*D),y.set(d,g*x*D);let b=[D,D,D,D,D,D];R.set(b,m*x*D)}let P=new Zn;P.setAttribute("position",new rn(F,_)),P.setAttribute("uv",new rn(y,g)),P.setAttribute("faceIndex",new rn(R,m)),t.push(P),s>Gs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function qc(n,t,e){let i=new Si(n,t,e);return i.texture.mapping=zo,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function no(n,t,e,i,s){n.viewport.set(t,e,i,s),n.scissor.set(t,e,i,s)}function Jm(n,t,e){let i=new Float32Array(os),s=new B(0,1,0);return new si({name:"SphericalGaussianBlur",defines:{n:os,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Zc(){return new si({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:vl(),fragmentShader:`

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
		`,blending:ki,depthTest:!1,depthWrite:!1})}function Jc(){return new si({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:vl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:ki,depthTest:!1,depthWrite:!1})}function vl(){return`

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
	`}function $m(n){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){let l=o.mapping,c=l===Ia||l===La,h=l===Zs||l===Js;if(c||h)if(o.isRenderTargetTexture&&o.needsPMREMUpdate===!0){o.needsPMREMUpdate=!1;let u=t.get(o);return e===null&&(e=new wo(n)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),t.set(o,u),u.texture}else{if(t.has(o))return t.get(o).texture;{let u=o.image;if(c&&u&&u.height>0||h&&u&&s(u)){e===null&&(e=new wo(n));let d=c?e.fromEquirectangular(o):e.fromCubemap(o);return t.set(o,d),o.addEventListener("dispose",r),d.texture}else return null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:a}}function Km(n){let t={};function e(i){if(t[i]!==void 0)return t[i];let s;switch(i){case"WEBGL_depth_texture":s=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=n.getExtension(i)}return t[i]=s,s}return{has:function(i){return e(i)!==null},init:function(i){i.isWebGL2?(e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance")):(e("WEBGL_depth_texture"),e("OES_texture_float"),e("OES_texture_half_float"),e("OES_texture_half_float_linear"),e("OES_standard_derivatives"),e("OES_element_index_uint"),e("OES_vertex_array_object"),e("ANGLE_instanced_arrays")),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture")},get:function(i){let s=e(i);return s===null&&console.warn("THREE.WebGLRenderer: "+i+" extension not supported."),s}}}function jm(n,t,e,i){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let x in d.attributes)t.remove(d.attributes[x]);for(let x in d.morphAttributes){let _=d.morphAttributes[x];for(let g=0,m=_.length;g<m;g++)t.remove(_[g])}d.removeEventListener("dispose",a),delete s[d.id];let p=r.get(d);p&&(t.remove(p),r.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let x in d)t.update(d[x],n.ARRAY_BUFFER);let p=u.morphAttributes;for(let x in p){let _=p[x];for(let g=0,m=_.length;g<m;g++)t.update(_[g],n.ARRAY_BUFFER)}}function c(u){let d=[],p=u.index,x=u.attributes.position,_=0;if(p!==null){let F=p.array;_=p.version;for(let y=0,R=F.length;y<R;y+=3){let P=F[y+0],D=F[y+1],L=F[y+2];d.push(P,D,D,L,L,P)}}else if(x!==void 0){let F=x.array;_=x.version;for(let y=0,R=F.length/3-1;y<R;y+=3){let P=y+0,D=y+1,L=y+2;d.push(P,D,D,L,L,P)}}else return;let g=new(Rh(d)?Mo:vo)(d,1);g.version=_;let m=r.get(u);m&&t.remove(m),r.set(u,g)}function h(u){let d=r.get(u);if(d){let p=u.index;p!==null&&d.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function Qm(n,t,e,i){let s=i.isWebGL2,r;function a(p){r=p}let o,l;function c(p){o=p.type,l=p.bytesPerElement}function h(p,x){n.drawElements(r,x,o,p*l),e.update(x,r,1)}function u(p,x,_){if(_===0)return;let g,m;if(s)g=n,m="drawElementsInstanced";else if(g=t.get("ANGLE_instanced_arrays"),m="drawElementsInstancedANGLE",g===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}g[m](r,x,o,p*l,_),e.update(x,r,_)}function d(p,x,_){if(_===0)return;let g=t.get("WEBGL_multi_draw");if(g===null)for(let m=0;m<_;m++)this.render(p[m]/l,x[m]);else{g.multiDrawElementsWEBGL(r,x,0,o,p,0,_);let m=0;for(let F=0;F<_;F++)m+=x[F];e.update(m,r,1)}}this.setMode=a,this.setIndex=c,this.render=h,this.renderInstances=u,this.renderMultiDraw=d}function t0(n){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(r,a,o){switch(e.calls++,a){case n.TRIANGLES:e.triangles+=o*(r/3);break;case n.LINES:e.lines+=o*(r/2);break;case n.LINE_STRIP:e.lines+=o*(r-1);break;case n.LINE_LOOP:e.lines+=o*r;break;case n.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:i}}function e0(n,t){return n[0]-t[0]}function n0(n,t){return Math.abs(t[1])-Math.abs(n[1])}function i0(n,t,e){let i={},s=new Float32Array(8),r=new WeakMap,a=new tn,o=[];for(let c=0;c<8;c++)o[c]=[c,0];function l(c,h,u){let d=c.morphTargetInfluences;if(t.isWebGL2===!0){let p=h.morphAttributes.position||h.morphAttributes.normal||h.morphAttributes.color,x=p!==void 0?p.length:0,_=r.get(h);if(_===void 0||_.count!==x){let nt=function(){b.dispose(),r.delete(h),h.removeEventListener("dispose",nt)};_!==void 0&&_.texture.dispose();let g=h.morphAttributes.position!==void 0,m=h.morphAttributes.normal!==void 0,F=h.morphAttributes.color!==void 0,y=h.morphAttributes.position||[],R=h.morphAttributes.normal||[],P=h.morphAttributes.color||[],D=0;g===!0&&(D=1),m===!0&&(D=2),F===!0&&(D=3);let L=h.attributes.position.count*D,G=1;L>t.maxTextureSize&&(G=Math.ceil(L/t.maxTextureSize),L=t.maxTextureSize);let tt=new Float32Array(L*G*4*x),b=new _o(tt,L,G,x);b.type=vi,b.needsUpdate=!0;let T=D*4;for(let st=0;st<x;st++){let N=y[st],X=R[st],$=P[st],Q=L*G*4*st;for(let O=0;O<N.count;O++){let W=O*T;g===!0&&(a.fromBufferAttribute(N,O),tt[Q+W+0]=a.x,tt[Q+W+1]=a.y,tt[Q+W+2]=a.z,tt[Q+W+3]=0),m===!0&&(a.fromBufferAttribute(X,O),tt[Q+W+4]=a.x,tt[Q+W+5]=a.y,tt[Q+W+6]=a.z,tt[Q+W+7]=0),F===!0&&(a.fromBufferAttribute($,O),tt[Q+W+8]=a.x,tt[Q+W+9]=a.y,tt[Q+W+10]=a.z,tt[Q+W+11]=$.itemSize===4?a.w:1)}}_={count:x,texture:b,size:new qt(L,G)},r.set(h,_),h.addEventListener("dispose",nt)}if(c.isInstancedMesh===!0&&c.morphTexture!==null)u.getUniforms().setValue(n,"morphTexture",c.morphTexture,e);else{let g=0;for(let F=0;F<d.length;F++)g+=d[F];let m=h.morphTargetsRelative?1:1-g;u.getUniforms().setValue(n,"morphTargetBaseInfluence",m),u.getUniforms().setValue(n,"morphTargetInfluences",d)}u.getUniforms().setValue(n,"morphTargetsTexture",_.texture,e),u.getUniforms().setValue(n,"morphTargetsTextureSize",_.size)}else{let p=d===void 0?0:d.length,x=i[h.id];if(x===void 0||x.length!==p){x=[];for(let y=0;y<p;y++)x[y]=[y,0];i[h.id]=x}for(let y=0;y<p;y++){let R=x[y];R[0]=y,R[1]=d[y]}x.sort(n0);for(let y=0;y<8;y++)y<p&&x[y][1]?(o[y][0]=x[y][0],o[y][1]=x[y][1]):(o[y][0]=Number.MAX_SAFE_INTEGER,o[y][1]=0);o.sort(e0);let _=h.morphAttributes.position,g=h.morphAttributes.normal,m=0;for(let y=0;y<8;y++){let R=o[y],P=R[0],D=R[1];P!==Number.MAX_SAFE_INTEGER&&D?(_&&h.getAttribute("morphTarget"+y)!==_[P]&&h.setAttribute("morphTarget"+y,_[P]),g&&h.getAttribute("morphNormal"+y)!==g[P]&&h.setAttribute("morphNormal"+y,g[P]),s[y]=D,m+=D):(_&&h.hasAttribute("morphTarget"+y)===!0&&h.deleteAttribute("morphTarget"+y),g&&h.hasAttribute("morphNormal"+y)===!0&&h.deleteAttribute("morphNormal"+y),s[y]=0)}let F=h.morphTargetsRelative?1:1-m;u.getUniforms().setValue(n,"morphTargetBaseInfluence",F),u.getUniforms().setValue(n,"morphTargetInfluences",s)}}return{update:l}}function s0(n,t,e,i){let s=new WeakMap;function r(l){let c=i.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,n.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==c&&(d.update(),s.set(d,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Ao=class extends Pn{constructor(t,e,i,s,r,a,o,l,c,h){if(h=h!==void 0?h:hs,h!==hs&&h!==$s)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&h===hs&&(i=Oi),i===void 0&&h===$s&&(i=cs),super(null,s,r,a,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ve,this.minFilter=l!==void 0?l:Ve,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Dh=new Pn,zh=new Ao(1,1);zh.compareFunction=Ch;var Nh=new _o,Uh=new Ha,Bh=new bo,$c=[],Kc=[],jc=new Float32Array(16),Qc=new Float32Array(9),th=new Float32Array(4);function er(n,t,e){let i=n[0];if(i<=0||i>0)return n;let s=t*e,r=$c[s];if(r===void 0&&(r=new Float32Array(s),$c[s]=r),t!==0){i.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,n[a].toArray(r,o)}return r}function Ye(n,t){if(n.length!==t.length)return!1;for(let e=0,i=n.length;e<i;e++)if(n[e]!==t[e])return!1;return!0}function qe(n,t){for(let e=0,i=t.length;e<i;e++)n[e]=t[e]}function Uo(n,t){let e=Kc[t];e===void 0&&(e=new Int32Array(t),Kc[t]=e);for(let i=0;i!==t;++i)e[i]=n.allocateTextureUnit();return e}function r0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1f(this.addr,t),e[0]=t)}function o0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2fv(this.addr,t),qe(e,t)}}function a0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(n.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ye(e,t))return;n.uniform3fv(this.addr,t),qe(e,t)}}function l0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4fv(this.addr,t),qe(e,t)}}function c0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix2fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;th.set(i),n.uniformMatrix2fv(this.addr,!1,th),qe(e,i)}}function h0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix3fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;Qc.set(i),n.uniformMatrix3fv(this.addr,!1,Qc),qe(e,i)}}function u0(n,t){let e=this.cache,i=t.elements;if(i===void 0){if(Ye(e,t))return;n.uniformMatrix4fv(this.addr,!1,t),qe(e,t)}else{if(Ye(e,i))return;jc.set(i),n.uniformMatrix4fv(this.addr,!1,jc),qe(e,i)}}function f0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1i(this.addr,t),e[0]=t)}function d0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2iv(this.addr,t),qe(e,t)}}function p0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3iv(this.addr,t),qe(e,t)}}function m0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4iv(this.addr,t),qe(e,t)}}function g0(n,t){let e=this.cache;e[0]!==t&&(n.uniform1ui(this.addr,t),e[0]=t)}function x0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(n.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ye(e,t))return;n.uniform2uiv(this.addr,t),qe(e,t)}}function _0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(n.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ye(e,t))return;n.uniform3uiv(this.addr,t),qe(e,t)}}function y0(n,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(n.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ye(e,t))return;n.uniform4uiv(this.addr,t),qe(e,t)}}function v0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s);let r=this.type===n.SAMPLER_2D_SHADOW?zh:Dh;e.setTexture2D(t||r,s)}function M0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture3D(t||Uh,s)}function S0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTextureCube(t||Bh,s)}function b0(n,t,e){let i=this.cache,s=e.allocateTextureUnit();i[0]!==s&&(n.uniform1i(this.addr,s),i[0]=s),e.setTexture2DArray(t||Nh,s)}function E0(n){switch(n){case 5126:return r0;case 35664:return o0;case 35665:return a0;case 35666:return l0;case 35674:return c0;case 35675:return h0;case 35676:return u0;case 5124:case 35670:return f0;case 35667:case 35671:return d0;case 35668:case 35672:return p0;case 35669:case 35673:return m0;case 5125:return g0;case 36294:return x0;case 36295:return _0;case 36296:return y0;case 35678:case 36198:case 36298:case 36306:case 35682:return v0;case 35679:case 36299:case 36307:return M0;case 35680:case 36300:case 36308:case 36293:return S0;case 36289:case 36303:case 36311:case 36292:return b0}}function w0(n,t){n.uniform1fv(this.addr,t)}function A0(n,t){let e=er(t,this.size,2);n.uniform2fv(this.addr,e)}function T0(n,t){let e=er(t,this.size,3);n.uniform3fv(this.addr,e)}function C0(n,t){let e=er(t,this.size,4);n.uniform4fv(this.addr,e)}function R0(n,t){let e=er(t,this.size,4);n.uniformMatrix2fv(this.addr,!1,e)}function F0(n,t){let e=er(t,this.size,9);n.uniformMatrix3fv(this.addr,!1,e)}function P0(n,t){let e=er(t,this.size,16);n.uniformMatrix4fv(this.addr,!1,e)}function I0(n,t){n.uniform1iv(this.addr,t)}function L0(n,t){n.uniform2iv(this.addr,t)}function D0(n,t){n.uniform3iv(this.addr,t)}function z0(n,t){n.uniform4iv(this.addr,t)}function N0(n,t){n.uniform1uiv(this.addr,t)}function U0(n,t){n.uniform2uiv(this.addr,t)}function B0(n,t){n.uniform3uiv(this.addr,t)}function O0(n,t){n.uniform4uiv(this.addr,t)}function k0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Dh,r[a])}function H0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Uh,r[a])}function V0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Bh,r[a])}function G0(n,t,e){let i=this.cache,s=t.length,r=Uo(e,s);Ye(i,r)||(n.uniform1iv(this.addr,r),qe(i,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Nh,r[a])}function W0(n){switch(n){case 5126:return w0;case 35664:return A0;case 35665:return T0;case 35666:return C0;case 35674:return R0;case 35675:return F0;case 35676:return P0;case 5124:case 35670:return I0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return z0;case 5125:return N0;case 36294:return U0;case 36295:return B0;case 36296:return O0;case 35678:case 36198:case 36298:case 36306:case 35682:return k0;case 35679:case 36299:case 36307:return H0;case 35680:case 36300:case 36308:case 36293:return V0;case 36289:case 36303:case 36311:case 36292:return G0}}var Wa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=E0(e.type)}},Xa=class{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=W0(e.type)}},Ya=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],i)}}},Ta=/(\w+)(\])?(\[|\.)?/g;function eh(n,t){n.seq.push(t),n.map[t.id]=t}function X0(n,t,e){let i=n.name,s=i.length;for(Ta.lastIndex=0;;){let r=Ta.exec(i),a=Ta.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){eh(e,c===void 0?new Wa(o,n,t):new Xa(o,n,t));break}else{let u=e.map[o];u===void 0&&(u=new Ya(o),eh(e,u)),e=u}}}var qs=class{constructor(t,e){this.seq=[],this.map={};let i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<i;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);X0(r,a,this)}}setValue(t,e,i,s){let r=this.map[e];r!==void 0&&r.setValue(t,i,s)}setOptional(t,e,i){let s=e[i];s!==void 0&&this.setValue(t,i,s)}static upload(t,e,i,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let i=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&i.push(a)}return i}};function nh(n,t,e){let i=n.createShader(t);return n.shaderSource(i,e),n.compileShader(i),i}var Y0=37297,q0=0;function Z0(n,t){let e=n.split(`
`),i=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;i.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return i.join(`
`)}function J0(n){let t=Se.getPrimaries(Se.workingColorSpace),e=Se.getPrimaries(n),i;switch(t===e?i="":t===fo&&e===uo?i="LinearDisplayP3ToLinearSRGB":t===uo&&e===fo&&(i="LinearSRGBToLinearDisplayP3"),n){case Zi:case No:return[i,"LinearTransferOETF"];case sn:case yl:return[i,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",n),[i,"LinearTransferOETF"]}}function ih(n,t,e){let i=n.getShaderParameter(t,n.COMPILE_STATUS),s=n.getShaderInfoLog(t).trim();if(i&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Z0(n.getShaderSource(t),a)}else return s}function $0(n,t){let e=J0(t);return`vec4 ${n}( vec4 value ) { return ${e[0]}( ${e[1]}( value ) ); }`}function K0(n,t){let e;switch(t){case df:e="Linear";break;case pf:e="Reinhard";break;case mf:e="OptimizedCineon";break;case gf:e="ACESFilmic";break;case _f:e="AgX";break;case yf:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+n+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}function j0(n){return[n.extensionDerivatives||n.envMapCubeUVHeight||n.bumpMap||n.normalMapTangentSpace||n.clearcoatNormalMap||n.flatShading||n.alphaToCoverage||n.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(n.extensionFragDepth||n.logarithmicDepthBuffer)&&n.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",n.extensionDrawBuffers&&n.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(n.extensionShaderTextureLOD||n.envMap||n.transmission)&&n.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Ws).join(`
`)}function Q0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ws).join(`
`)}function tg(n){let t=[];for(let e in n){let i=n[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function eg(n,t){let e={},i=n.getProgramParameter(t,n.ACTIVE_ATTRIBUTES);for(let s=0;s<i;s++){let r=n.getActiveAttrib(t,s),a=r.name,o=1;r.type===n.FLOAT_MAT2&&(o=2),r.type===n.FLOAT_MAT3&&(o=3),r.type===n.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:n.getAttribLocation(t,a),locationSize:o}}return e}function Ws(n){return n!==""}function sh(n,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function rh(n,t){return n.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ng=/^[ \t]*#include +<([\w\d./]+)>/gm;function qa(n){return n.replace(ng,sg)}var ig=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function sg(n,t){let e=ie[t];if(e===void 0){let i=ig.get(t);if(i!==void 0)e=ie[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return qa(e)}var rg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function oh(n){return n.replace(rg,og)}function og(n,t,e,i){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=i.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function ah(n){let t=`precision ${n.precision} float;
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
#define LOW_PRECISION`),t}function ag(n){let t="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":n.shadowMapType===gl?t="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===_i&&(t="SHADOWMAP_TYPE_VSM"),t}function lg(n){let t="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case Zs:case Js:t="ENVMAP_TYPE_CUBE";break;case zo:t="ENVMAP_TYPE_CUBE_UV";break}return t}function cg(n){let t="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case Js:t="ENVMAP_MODE_REFRACTION";break}return t}function hg(n){let t="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case xl:t="ENVMAP_BLENDING_MULTIPLY";break;case uf:t="ENVMAP_BLENDING_MIX";break;case ff:t="ENVMAP_BLENDING_ADD";break}return t}function ug(n){let t=n.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:i,maxMip:e}}function fg(n,t,e,i){let s=n.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=ag(e),c=lg(e),h=cg(e),u=hg(e),d=ug(e),p=e.isWebGL2?"":j0(e),x=Q0(e),_=tg(r),g=s.createProgram(),m,F,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ws).join(`
`),m.length>0&&(m+=`
`),F=[p,"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_].filter(Ws).join(`
`),F.length>0&&(F+=`
`)):(m=[ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors&&e.isWebGL2?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0&&e.isWebGL2?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ws).join(`
`),F=[p,ah(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,_,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.useLegacyLights?"#define LEGACY_LIGHTS":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.logarithmicDepthBuffer&&e.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Hi?"#define TONE_MAPPING":"",e.toneMapping!==Hi?ie.tonemapping_pars_fragment:"",e.toneMapping!==Hi?K0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",ie.colorspace_pars_fragment,$0("linearToOutputTexel",e.outputColorSpace),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Ws).join(`
`)),a=qa(a),a=sh(a,e),a=rh(a,e),o=qa(o),o=sh(o,e),o=rh(o,e),a=oh(a),o=oh(o),e.isWebGL2&&e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[x,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,F=["precision mediump sampler2DArray;","#define varying in",e.glslVersion===Ec?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Ec?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+F);let R=y+m+a,P=y+F+o,D=nh(s,s.VERTEX_SHADER,R),L=nh(s,s.FRAGMENT_SHADER,P);s.attachShader(g,D),s.attachShader(g,L),e.index0AttributeName!==void 0?s.bindAttribLocation(g,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(g,0,"position"),s.linkProgram(g);function G(nt){if(n.debug.checkShaderErrors){let st=s.getProgramInfoLog(g).trim(),N=s.getShaderInfoLog(D).trim(),X=s.getShaderInfoLog(L).trim(),$=!0,Q=!0;if(s.getProgramParameter(g,s.LINK_STATUS)===!1)if($=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(s,g,D,L);else{let O=ih(s,D,"vertex"),W=ih(s,L,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(g,s.VALIDATE_STATUS)+`

Material Name: `+nt.name+`
Material Type: `+nt.type+`

Program Info Log: `+st+`
`+O+`
`+W)}else st!==""?console.warn("THREE.WebGLProgram: Program Info Log:",st):(N===""||X==="")&&(Q=!1);Q&&(nt.diagnostics={runnable:$,programLog:st,vertexShader:{log:N,prefix:m},fragmentShader:{log:X,prefix:F}})}s.deleteShader(D),s.deleteShader(L),tt=new qs(s,g),b=eg(s,g)}let tt;this.getUniforms=function(){return tt===void 0&&G(this),tt};let b;this.getAttributes=function(){return b===void 0&&G(this),b};let T=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=s.getProgramParameter(g,Y0)),T},this.destroy=function(){i.releaseStatesOfProgram(this),s.deleteProgram(g),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=q0++,this.cacheKey=t,this.usedTimes=1,this.program=g,this.vertexShader=D,this.fragmentShader=L,this}var dg=0,Za=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,i=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(i),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){let e=this.shaderCache,i=e.get(t);return i===void 0&&(i=new Ja(t),e.set(t,i)),i}},Ja=class{constructor(t){this.id=dg++,this.code=t,this.usedTimes=0}};function pg(n,t,e,i,s,r,a){let o=new wr,l=new Za,c=new Set,h=[],u=s.isWebGL2,d=s.logarithmicDepthBuffer,p=s.vertexTextures,x=s.precision,_={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function g(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,T,nt,st,N){let X=st.fog,$=N.geometry,Q=b.isMeshStandardMaterial?st.environment:null,O=(b.isMeshStandardMaterial?e:t).get(b.envMap||Q),W=O&&O.mapping===zo?O.image.height:null,it=_[b.type];b.precision!==null&&(x=s.getMaxPrecision(b.precision),x!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",x,"instead."));let ht=$.morphAttributes.position||$.morphAttributes.normal||$.morphAttributes.color,pt=ht!==void 0?ht.length:0,Ht=0;$.morphAttributes.position!==void 0&&(Ht=1),$.morphAttributes.normal!==void 0&&(Ht=2),$.morphAttributes.color!==void 0&&(Ht=3);let J,ot,yt,Gt;if(it){let ye=Qn[it];J=ye.vertexShader,ot=ye.fragmentShader}else J=b.vertexShader,ot=b.fragmentShader,l.update(b),yt=l.getVertexShaderID(b),Gt=l.getFragmentShaderID(b);let At=n.getRenderTarget(),St=N.isInstancedMesh===!0,ue=N.isBatchedMesh===!0,Ct=!!b.map,H=!!b.matcap,Oe=!!O,Ft=!!b.aoMap,Zt=!!b.lightMap,Bt=!!b.bumpMap,ce=!!b.normalMap,Ot=!!b.displacementMap,Qt=!!b.emissiveMap,Ee=!!b.metalnessMap,I=!!b.roughnessMap,v=b.anisotropy>0,K=b.clearcoat>0,et=b.iridescence>0,at=b.sheen>0,rt=b.transmission>0,Jt=v&&!!b.anisotropyMap,kt=K&&!!b.clearcoatMap,dt=K&&!!b.clearcoatNormalMap,xt=K&&!!b.clearcoatRoughnessMap,te=et&&!!b.iridescenceMap,ft=et&&!!b.iridescenceThicknessMap,Le=at&&!!b.sheenColorMap,ne=at&&!!b.sheenRoughnessMap,Pt=!!b.specularMap,Mt=!!b.specularColorMap,lt=!!b.specularIntensityMap,wt=rt&&!!b.transmissionMap,Nt=rt&&!!b.thicknessMap,_e=!!b.gradientMap,U=!!b.alphaMap,gt=b.alphaTest>0,Y=!!b.alphaHash,ct=!!b.extensions,_t=Hi;b.toneMapped&&(At===null||At.isXRRenderTarget===!0)&&(_t=n.toneMapping);let oe={isWebGL2:u,shaderID:it,shaderType:b.type,shaderName:b.name,vertexShader:J,fragmentShader:ot,defines:b.defines,customVertexShaderID:yt,customFragmentShaderID:Gt,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:x,batching:ue,instancing:St,instancingColor:St&&N.instanceColor!==null,instancingMorph:St&&N.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:At===null?n.outputColorSpace:At.isXRRenderTarget===!0?At.texture.colorSpace:Zi,alphaToCoverage:!!b.alphaToCoverage,map:Ct,matcap:H,envMap:Oe,envMapMode:Oe&&O.mapping,envMapCubeUVHeight:W,aoMap:Ft,lightMap:Zt,bumpMap:Bt,normalMap:ce,displacementMap:p&&Ot,emissiveMap:Qt,normalMapObjectSpace:ce&&b.normalMapType===Ff,normalMapTangentSpace:ce&&b.normalMapType===Th,metalnessMap:Ee,roughnessMap:I,anisotropy:v,anisotropyMap:Jt,clearcoat:K,clearcoatMap:kt,clearcoatNormalMap:dt,clearcoatRoughnessMap:xt,iridescence:et,iridescenceMap:te,iridescenceThicknessMap:ft,sheen:at,sheenColorMap:Le,sheenRoughnessMap:ne,specularMap:Pt,specularColorMap:Mt,specularIntensityMap:lt,transmission:rt,transmissionMap:wt,thicknessMap:Nt,gradientMap:_e,opaque:b.transparent===!1&&b.blending===Xs&&b.alphaToCoverage===!1,alphaMap:U,alphaTest:gt,alphaHash:Y,combine:b.combine,mapUv:Ct&&g(b.map.channel),aoMapUv:Ft&&g(b.aoMap.channel),lightMapUv:Zt&&g(b.lightMap.channel),bumpMapUv:Bt&&g(b.bumpMap.channel),normalMapUv:ce&&g(b.normalMap.channel),displacementMapUv:Ot&&g(b.displacementMap.channel),emissiveMapUv:Qt&&g(b.emissiveMap.channel),metalnessMapUv:Ee&&g(b.metalnessMap.channel),roughnessMapUv:I&&g(b.roughnessMap.channel),anisotropyMapUv:Jt&&g(b.anisotropyMap.channel),clearcoatMapUv:kt&&g(b.clearcoatMap.channel),clearcoatNormalMapUv:dt&&g(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xt&&g(b.clearcoatRoughnessMap.channel),iridescenceMapUv:te&&g(b.iridescenceMap.channel),iridescenceThicknessMapUv:ft&&g(b.iridescenceThicknessMap.channel),sheenColorMapUv:Le&&g(b.sheenColorMap.channel),sheenRoughnessMapUv:ne&&g(b.sheenRoughnessMap.channel),specularMapUv:Pt&&g(b.specularMap.channel),specularColorMapUv:Mt&&g(b.specularColorMap.channel),specularIntensityMapUv:lt&&g(b.specularIntensityMap.channel),transmissionMapUv:wt&&g(b.transmissionMap.channel),thicknessMapUv:Nt&&g(b.thicknessMap.channel),alphaMapUv:U&&g(b.alphaMap.channel),vertexTangents:!!$.attributes.tangent&&(ce||v),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!$.attributes.color&&$.attributes.color.itemSize===4,pointsUvs:N.isPoints===!0&&!!$.attributes.uv&&(Ct||U),fog:!!X,useFog:b.fog===!0,fogExp2:!!X&&X.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,skinning:N.isSkinnedMesh===!0,morphTargets:$.morphAttributes.position!==void 0,morphNormals:$.morphAttributes.normal!==void 0,morphColors:$.morphAttributes.color!==void 0,morphTargetsCount:pt,morphTextureStride:Ht,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&nt.length>0,shadowMapType:n.shadowMap.type,toneMapping:_t,useLegacyLights:n._useLegacyLights,decodeVideoTexture:Ct&&b.map.isVideoTexture===!0&&Se.getTransfer(b.map.colorSpace)===Pe,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===yi,flipSided:b.side===bn,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ct&&b.extensions.derivatives===!0,extensionFragDepth:ct&&b.extensions.fragDepth===!0,extensionDrawBuffers:ct&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ct&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ct&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:ct&&b.extensions.multiDraw===!0&&i.has("WEBGL_multi_draw"),rendererExtensionFragDepth:u||i.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||i.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||i.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return oe.vertexUv1s=c.has(1),oe.vertexUv2s=c.has(2),oe.vertexUv3s=c.has(3),c.clear(),oe}function F(b){let T=[];if(b.shaderID?T.push(b.shaderID):(T.push(b.customVertexShaderID),T.push(b.customFragmentShaderID)),b.defines!==void 0)for(let nt in b.defines)T.push(nt),T.push(b.defines[nt]);return b.isRawShaderMaterial===!1&&(y(T,b),R(T,b),T.push(n.outputColorSpace)),T.push(b.customProgramCacheKey),T.join()}function y(b,T){b.push(T.precision),b.push(T.outputColorSpace),b.push(T.envMapMode),b.push(T.envMapCubeUVHeight),b.push(T.mapUv),b.push(T.alphaMapUv),b.push(T.lightMapUv),b.push(T.aoMapUv),b.push(T.bumpMapUv),b.push(T.normalMapUv),b.push(T.displacementMapUv),b.push(T.emissiveMapUv),b.push(T.metalnessMapUv),b.push(T.roughnessMapUv),b.push(T.anisotropyMapUv),b.push(T.clearcoatMapUv),b.push(T.clearcoatNormalMapUv),b.push(T.clearcoatRoughnessMapUv),b.push(T.iridescenceMapUv),b.push(T.iridescenceThicknessMapUv),b.push(T.sheenColorMapUv),b.push(T.sheenRoughnessMapUv),b.push(T.specularMapUv),b.push(T.specularColorMapUv),b.push(T.specularIntensityMapUv),b.push(T.transmissionMapUv),b.push(T.thicknessMapUv),b.push(T.combine),b.push(T.fogExp2),b.push(T.sizeAttenuation),b.push(T.morphTargetsCount),b.push(T.morphAttributeCount),b.push(T.numDirLights),b.push(T.numPointLights),b.push(T.numSpotLights),b.push(T.numSpotLightMaps),b.push(T.numHemiLights),b.push(T.numRectAreaLights),b.push(T.numDirLightShadows),b.push(T.numPointLightShadows),b.push(T.numSpotLightShadows),b.push(T.numSpotLightShadowsWithMaps),b.push(T.numLightProbes),b.push(T.shadowMapType),b.push(T.toneMapping),b.push(T.numClippingPlanes),b.push(T.numClipIntersection),b.push(T.depthPacking)}function R(b,T){o.disableAll(),T.isWebGL2&&o.enable(0),T.supportsVertexTextures&&o.enable(1),T.instancing&&o.enable(2),T.instancingColor&&o.enable(3),T.instancingMorph&&o.enable(4),T.matcap&&o.enable(5),T.envMap&&o.enable(6),T.normalMapObjectSpace&&o.enable(7),T.normalMapTangentSpace&&o.enable(8),T.clearcoat&&o.enable(9),T.iridescence&&o.enable(10),T.alphaTest&&o.enable(11),T.vertexColors&&o.enable(12),T.vertexAlphas&&o.enable(13),T.vertexUv1s&&o.enable(14),T.vertexUv2s&&o.enable(15),T.vertexUv3s&&o.enable(16),T.vertexTangents&&o.enable(17),T.anisotropy&&o.enable(18),T.alphaHash&&o.enable(19),T.batching&&o.enable(20),b.push(o.mask),o.disableAll(),T.fog&&o.enable(0),T.useFog&&o.enable(1),T.flatShading&&o.enable(2),T.logarithmicDepthBuffer&&o.enable(3),T.skinning&&o.enable(4),T.morphTargets&&o.enable(5),T.morphNormals&&o.enable(6),T.morphColors&&o.enable(7),T.premultipliedAlpha&&o.enable(8),T.shadowMapEnabled&&o.enable(9),T.useLegacyLights&&o.enable(10),T.doubleSided&&o.enable(11),T.flipSided&&o.enable(12),T.useDepthPacking&&o.enable(13),T.dithering&&o.enable(14),T.transmission&&o.enable(15),T.sheen&&o.enable(16),T.opaque&&o.enable(17),T.pointsUvs&&o.enable(18),T.decodeVideoTexture&&o.enable(19),T.alphaToCoverage&&o.enable(20),b.push(o.mask)}function P(b){let T=_[b.type],nt;if(T){let st=Qn[T];nt=ed.clone(st.uniforms)}else nt=b.uniforms;return nt}function D(b,T){let nt;for(let st=0,N=h.length;st<N;st++){let X=h[st];if(X.cacheKey===T){nt=X,++nt.usedTimes;break}}return nt===void 0&&(nt=new fg(n,T,b,r),h.push(nt)),nt}function L(b){if(--b.usedTimes===0){let T=h.indexOf(b);h[T]=h[h.length-1],h.pop(),b.destroy()}}function G(b){l.remove(b)}function tt(){l.dispose()}return{getParameters:m,getProgramCacheKey:F,getUniforms:P,acquireProgram:D,releaseProgram:L,releaseShaderCache:G,programs:h,dispose:tt}}function mg(){let n=new WeakMap;function t(r){let a=n.get(r);return a===void 0&&(a={},n.set(r,a)),a}function e(r){n.delete(r)}function i(r,a,o){n.get(r)[a]=o}function s(){n=new WeakMap}return{get:t,remove:e,update:i,dispose:s}}function gg(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.material.id!==t.material.id?n.material.id-t.material.id:n.z!==t.z?n.z-t.z:n.id-t.id}function lh(n,t){return n.groupOrder!==t.groupOrder?n.groupOrder-t.groupOrder:n.renderOrder!==t.renderOrder?n.renderOrder-t.renderOrder:n.z!==t.z?t.z-n.z:n.id-t.id}function ch(){let n=[],t=0,e=[],i=[],s=[];function r(){t=0,e.length=0,i.length=0,s.length=0}function a(u,d,p,x,_,g){let m=n[t];return m===void 0?(m={id:u.id,object:u,geometry:d,material:p,groupOrder:x,renderOrder:u.renderOrder,z:_,group:g},n[t]=m):(m.id=u.id,m.object=u,m.geometry=d,m.material=p,m.groupOrder=x,m.renderOrder=u.renderOrder,m.z=_,m.group=g),t++,m}function o(u,d,p,x,_,g){let m=a(u,d,p,x,_,g);p.transmission>0?i.push(m):p.transparent===!0?s.push(m):e.push(m)}function l(u,d,p,x,_,g){let m=a(u,d,p,x,_,g);p.transmission>0?i.unshift(m):p.transparent===!0?s.unshift(m):e.unshift(m)}function c(u,d){e.length>1&&e.sort(u||gg),i.length>1&&i.sort(d||lh),s.length>1&&s.sort(d||lh)}function h(){for(let u=t,d=n.length;u<d;u++){let p=n[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:i,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function xg(){let n=new WeakMap;function t(i,s){let r=n.get(i),a;return r===void 0?(a=new ch,n.set(i,[a])):s>=r.length?(a=new ch,r.push(a)):a=r[s],a}function e(){n=new WeakMap}return{get:t,dispose:e}}function _g(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new B,color:new Kt};break;case"SpotLight":e={position:new B,direction:new B,color:new Kt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new B,color:new Kt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new B,skyColor:new Kt,groundColor:new Kt};break;case"RectAreaLight":e={color:new Kt,position:new B,halfWidth:new B,halfHeight:new B};break}return n[t.id]=e,e}}}function yg(){let n={};return{get:function(t){if(n[t.id]!==void 0)return n[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"SpotLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt};break;case"PointLight":e={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[t.id]=e,e}}}var vg=0;function Mg(n,t){return(t.castShadow?2:0)-(n.castShadow?2:0)+(t.map?1:0)-(n.map?1:0)}function Sg(n,t){let e=new _g,i=yg(),s={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)s.probe.push(new B);let r=new B,a=new Ue,o=new Ue;function l(h,u){let d=0,p=0,x=0;for(let nt=0;nt<9;nt++)s.probe[nt].set(0,0,0);let _=0,g=0,m=0,F=0,y=0,R=0,P=0,D=0,L=0,G=0,tt=0;h.sort(Mg);let b=u===!0?Math.PI:1;for(let nt=0,st=h.length;nt<st;nt++){let N=h[nt],X=N.color,$=N.intensity,Q=N.distance,O=N.shadow&&N.shadow.map?N.shadow.map.texture:null;if(N.isAmbientLight)d+=X.r*$*b,p+=X.g*$*b,x+=X.b*$*b;else if(N.isLightProbe){for(let W=0;W<9;W++)s.probe[W].addScaledVector(N.sh.coefficients[W],$);tt++}else if(N.isDirectionalLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity*b),N.castShadow){let it=N.shadow,ht=i.get(N);ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,s.directionalShadow[_]=ht,s.directionalShadowMap[_]=O,s.directionalShadowMatrix[_]=N.shadow.matrix,R++}s.directional[_]=W,_++}else if(N.isSpotLight){let W=e.get(N);W.position.setFromMatrixPosition(N.matrixWorld),W.color.copy(X).multiplyScalar($*b),W.distance=Q,W.coneCos=Math.cos(N.angle),W.penumbraCos=Math.cos(N.angle*(1-N.penumbra)),W.decay=N.decay,s.spot[m]=W;let it=N.shadow;if(N.map&&(s.spotLightMap[L]=N.map,L++,it.updateMatrices(N),N.castShadow&&G++),s.spotLightMatrix[m]=it.matrix,N.castShadow){let ht=i.get(N);ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,s.spotShadow[m]=ht,s.spotShadowMap[m]=O,D++}m++}else if(N.isRectAreaLight){let W=e.get(N);W.color.copy(X).multiplyScalar($),W.halfWidth.set(N.width*.5,0,0),W.halfHeight.set(0,N.height*.5,0),s.rectArea[F]=W,F++}else if(N.isPointLight){let W=e.get(N);if(W.color.copy(N.color).multiplyScalar(N.intensity*b),W.distance=N.distance,W.decay=N.decay,N.castShadow){let it=N.shadow,ht=i.get(N);ht.shadowBias=it.bias,ht.shadowNormalBias=it.normalBias,ht.shadowRadius=it.radius,ht.shadowMapSize=it.mapSize,ht.shadowCameraNear=it.camera.near,ht.shadowCameraFar=it.camera.far,s.pointShadow[g]=ht,s.pointShadowMap[g]=O,s.pointShadowMatrix[g]=N.shadow.matrix,P++}s.point[g]=W,g++}else if(N.isHemisphereLight){let W=e.get(N);W.skyColor.copy(N.color).multiplyScalar($*b),W.groundColor.copy(N.groundColor).multiplyScalar($*b),s.hemi[y]=W,y++}}F>0&&(t.isWebGL2?n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):n.has("OES_texture_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_FLOAT_1,s.rectAreaLTC2=mt.LTC_FLOAT_2):n.has("OES_texture_half_float_linear")===!0?(s.rectAreaLTC1=mt.LTC_HALF_1,s.rectAreaLTC2=mt.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),s.ambient[0]=d,s.ambient[1]=p,s.ambient[2]=x;let T=s.hash;(T.directionalLength!==_||T.pointLength!==g||T.spotLength!==m||T.rectAreaLength!==F||T.hemiLength!==y||T.numDirectionalShadows!==R||T.numPointShadows!==P||T.numSpotShadows!==D||T.numSpotMaps!==L||T.numLightProbes!==tt)&&(s.directional.length=_,s.spot.length=m,s.rectArea.length=F,s.point.length=g,s.hemi.length=y,s.directionalShadow.length=R,s.directionalShadowMap.length=R,s.pointShadow.length=P,s.pointShadowMap.length=P,s.spotShadow.length=D,s.spotShadowMap.length=D,s.directionalShadowMatrix.length=R,s.pointShadowMatrix.length=P,s.spotLightMatrix.length=D+L-G,s.spotLightMap.length=L,s.numSpotLightShadowsWithMaps=G,s.numLightProbes=tt,T.directionalLength=_,T.pointLength=g,T.spotLength=m,T.rectAreaLength=F,T.hemiLength=y,T.numDirectionalShadows=R,T.numPointShadows=P,T.numSpotShadows=D,T.numSpotMaps=L,T.numLightProbes=tt,s.version=vg++)}function c(h,u){let d=0,p=0,x=0,_=0,g=0,m=u.matrixWorldInverse;for(let F=0,y=h.length;F<y;F++){let R=h[F];if(R.isDirectionalLight){let P=s.directional[d];P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),d++}else if(R.isSpotLight){let P=s.spot[x];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),P.direction.setFromMatrixPosition(R.matrixWorld),r.setFromMatrixPosition(R.target.matrixWorld),P.direction.sub(r),P.direction.transformDirection(m),x++}else if(R.isRectAreaLight){let P=s.rectArea[_];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),o.identity(),a.copy(R.matrixWorld),a.premultiply(m),o.extractRotation(a),P.halfWidth.set(R.width*.5,0,0),P.halfHeight.set(0,R.height*.5,0),P.halfWidth.applyMatrix4(o),P.halfHeight.applyMatrix4(o),_++}else if(R.isPointLight){let P=s.point[p];P.position.setFromMatrixPosition(R.matrixWorld),P.position.applyMatrix4(m),p++}else if(R.isHemisphereLight){let P=s.hemi[g];P.direction.setFromMatrixPosition(R.matrixWorld),P.direction.transformDirection(m),g++}}}return{setup:l,setupView:c,state:s}}function hh(n,t){let e=new Sg(n,t),i=[],s=[];function r(){i.length=0,s.length=0}function a(u){i.push(u)}function o(u){s.push(u)}function l(u){e.setup(i,u)}function c(u){e.setupView(i,u)}return{init:r,state:{lightsArray:i,shadowsArray:s,lights:e},setupLights:l,setupLightsView:c,pushLight:a,pushShadow:o}}function bg(n,t){let e=new WeakMap;function i(r,a=0){let o=e.get(r),l;return o===void 0?(l=new hh(n,t),e.set(r,[l])):a>=o.length?(l=new hh(n,t),o.push(l)):l=o[a],l}function s(){e=new WeakMap}return{get:i,dispose:s}}var $a=class extends Yi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Ka=class extends Yi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Eg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,wg=`uniform sampler2D shadow_pass;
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
}`;function Ag(n,t,e){let i=new Ar,s=new qt,r=new qt,a=new tn,o=new $a({depthPacking:Rf}),l=new Ka,c={},h=e.maxTextureSize,u={[Wi]:bn,[bn]:Wi,[yi]:yi},d=new si({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new qt},radius:{value:4}},vertexShader:Eg,fragmentShader:wg}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Zn;x.setAttribute("position",new rn(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new Ge(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let m=this.type;this.render=function(D,L,G){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||D.length===0)return;let tt=n.getRenderTarget(),b=n.getActiveCubeFace(),T=n.getActiveMipmapLevel(),nt=n.state;nt.setBlending(ki),nt.buffers.color.setClear(1,1,1,1),nt.buffers.depth.setTest(!0),nt.setScissorTest(!1);let st=m!==_i&&this.type===_i,N=m===_i&&this.type!==_i;for(let X=0,$=D.length;X<$;X++){let Q=D[X],O=Q.shadow;if(O===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(O.autoUpdate===!1&&O.needsUpdate===!1)continue;s.copy(O.mapSize);let W=O.getFrameExtents();if(s.multiply(W),r.copy(O.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/W.x),s.x=r.x*W.x,O.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/W.y),s.y=r.y*W.y,O.mapSize.y=r.y)),O.map===null||st===!0||N===!0){let ht=this.type!==_i?{minFilter:Ve,magFilter:Ve}:{};O.map!==null&&O.map.dispose(),O.map=new Si(s.x,s.y,ht),O.map.texture.name=Q.name+".shadowMap",O.camera.updateProjectionMatrix()}n.setRenderTarget(O.map),n.clear();let it=O.getViewportCount();for(let ht=0;ht<it;ht++){let pt=O.getViewport(ht);a.set(r.x*pt.x,r.y*pt.y,r.x*pt.z,r.y*pt.w),nt.viewport(a),O.updateMatrices(Q,ht),i=O.getFrustum(),R(L,G,O.camera,Q,this.type)}O.isPointLightShadow!==!0&&this.type===_i&&F(O,G),O.needsUpdate=!1}m=this.type,g.needsUpdate=!1,n.setRenderTarget(tt,b,T)};function F(D,L){let G=t.update(_);d.defines.VSM_SAMPLES!==D.blurSamples&&(d.defines.VSM_SAMPLES=D.blurSamples,p.defines.VSM_SAMPLES=D.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),D.mapPass===null&&(D.mapPass=new Si(s.x,s.y)),d.uniforms.shadow_pass.value=D.map.texture,d.uniforms.resolution.value=D.mapSize,d.uniforms.radius.value=D.radius,n.setRenderTarget(D.mapPass),n.clear(),n.renderBufferDirect(L,null,G,d,_,null),p.uniforms.shadow_pass.value=D.mapPass.texture,p.uniforms.resolution.value=D.mapSize,p.uniforms.radius.value=D.radius,n.setRenderTarget(D.map),n.clear(),n.renderBufferDirect(L,null,G,p,_,null)}function y(D,L,G,tt){let b=null,T=G.isPointLight===!0?D.customDistanceMaterial:D.customDepthMaterial;if(T!==void 0)b=T;else if(b=G.isPointLight===!0?l:o,n.localClippingEnabled&&L.clipShadows===!0&&Array.isArray(L.clippingPlanes)&&L.clippingPlanes.length!==0||L.displacementMap&&L.displacementScale!==0||L.alphaMap&&L.alphaTest>0||L.map&&L.alphaTest>0){let nt=b.uuid,st=L.uuid,N=c[nt];N===void 0&&(N={},c[nt]=N);let X=N[st];X===void 0&&(X=b.clone(),N[st]=X,L.addEventListener("dispose",P)),b=X}if(b.visible=L.visible,b.wireframe=L.wireframe,tt===_i?b.side=L.shadowSide!==null?L.shadowSide:L.side:b.side=L.shadowSide!==null?L.shadowSide:u[L.side],b.alphaMap=L.alphaMap,b.alphaTest=L.alphaTest,b.map=L.map,b.clipShadows=L.clipShadows,b.clippingPlanes=L.clippingPlanes,b.clipIntersection=L.clipIntersection,b.displacementMap=L.displacementMap,b.displacementScale=L.displacementScale,b.displacementBias=L.displacementBias,b.wireframeLinewidth=L.wireframeLinewidth,b.linewidth=L.linewidth,G.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let nt=n.properties.get(b);nt.light=G}return b}function R(D,L,G,tt,b){if(D.visible===!1)return;if(D.layers.test(L.layers)&&(D.isMesh||D.isLine||D.isPoints)&&(D.castShadow||D.receiveShadow&&b===_i)&&(!D.frustumCulled||i.intersectsObject(D))){D.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,D.matrixWorld);let st=t.update(D),N=D.material;if(Array.isArray(N)){let X=st.groups;for(let $=0,Q=X.length;$<Q;$++){let O=X[$],W=N[O.materialIndex];if(W&&W.visible){let it=y(D,W,tt,b);D.onBeforeShadow(n,D,L,G,st,it,O),n.renderBufferDirect(G,null,st,it,D,O),D.onAfterShadow(n,D,L,G,st,it,O)}}}else if(N.visible){let X=y(D,N,tt,b);D.onBeforeShadow(n,D,L,G,st,X,null),n.renderBufferDirect(G,null,st,X,D,null),D.onAfterShadow(n,D,L,G,st,X,null)}}let nt=D.children;for(let st=0,N=nt.length;st<N;st++)R(nt[st],L,G,tt,b)}function P(D){D.target.removeEventListener("dispose",P);for(let G in c){let tt=c[G],b=D.target.uuid;b in tt&&(tt[b].dispose(),delete tt[b])}}}function Tg(n,t,e){let i=e.isWebGL2;function s(){let U=!1,gt=new tn,Y=null,ct=new tn(0,0,0,0);return{setMask:function(_t){Y!==_t&&!U&&(n.colorMask(_t,_t,_t,_t),Y=_t)},setLocked:function(_t){U=_t},setClear:function(_t,oe,ye,We,_n){_n===!0&&(_t*=We,oe*=We,ye*=We),gt.set(_t,oe,ye,We),ct.equals(gt)===!1&&(n.clearColor(_t,oe,ye,We),ct.copy(gt))},reset:function(){U=!1,Y=null,ct.set(-1,0,0,0)}}}function r(){let U=!1,gt=null,Y=null,ct=null;return{setTest:function(_t){_t?St(n.DEPTH_TEST):ue(n.DEPTH_TEST)},setMask:function(_t){gt!==_t&&!U&&(n.depthMask(_t),gt=_t)},setFunc:function(_t){if(Y!==_t){switch(_t){case sf:n.depthFunc(n.NEVER);break;case rf:n.depthFunc(n.ALWAYS);break;case of:n.depthFunc(n.LESS);break;case ao:n.depthFunc(n.LEQUAL);break;case af:n.depthFunc(n.EQUAL);break;case lf:n.depthFunc(n.GEQUAL);break;case cf:n.depthFunc(n.GREATER);break;case hf:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}Y=_t}},setLocked:function(_t){U=_t},setClear:function(_t){ct!==_t&&(n.clearDepth(_t),ct=_t)},reset:function(){U=!1,gt=null,Y=null,ct=null}}}function a(){let U=!1,gt=null,Y=null,ct=null,_t=null,oe=null,ye=null,We=null,_n=null;return{setTest:function(me){U||(me?St(n.STENCIL_TEST):ue(n.STENCIL_TEST))},setMask:function(me){gt!==me&&!U&&(n.stencilMask(me),gt=me)},setFunc:function(me,$e,on){(Y!==me||ct!==$e||_t!==on)&&(n.stencilFunc(me,$e,on),Y=me,ct=$e,_t=on)},setOp:function(me,$e,on){(oe!==me||ye!==$e||We!==on)&&(n.stencilOp(me,$e,on),oe=me,ye=$e,We=on)},setLocked:function(me){U=me},setClear:function(me){_n!==me&&(n.clearStencil(me),_n=me)},reset:function(){U=!1,gt=null,Y=null,ct=null,_t=null,oe=null,ye=null,We=null,_n=null}}}let o=new s,l=new r,c=new a,h=new WeakMap,u=new WeakMap,d={},p={},x=new WeakMap,_=[],g=null,m=!1,F=null,y=null,R=null,P=null,D=null,L=null,G=null,tt=new Kt(0,0,0),b=0,T=!1,nt=null,st=null,N=null,X=null,$=null,Q=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,W=0,it=n.getParameter(n.VERSION);it.indexOf("WebGL")!==-1?(W=parseFloat(/^WebGL (\d)/.exec(it)[1]),O=W>=1):it.indexOf("OpenGL ES")!==-1&&(W=parseFloat(/^OpenGL ES (\d)/.exec(it)[1]),O=W>=2);let ht=null,pt={},Ht=n.getParameter(n.SCISSOR_BOX),J=n.getParameter(n.VIEWPORT),ot=new tn().fromArray(Ht),yt=new tn().fromArray(J);function Gt(U,gt,Y,ct){let _t=new Uint8Array(4),oe=n.createTexture();n.bindTexture(U,oe),n.texParameteri(U,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(U,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let ye=0;ye<Y;ye++)i&&(U===n.TEXTURE_3D||U===n.TEXTURE_2D_ARRAY)?n.texImage3D(gt,0,n.RGBA,1,1,ct,0,n.RGBA,n.UNSIGNED_BYTE,_t):n.texImage2D(gt+ye,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,_t);return oe}let At={};At[n.TEXTURE_2D]=Gt(n.TEXTURE_2D,n.TEXTURE_2D,1),At[n.TEXTURE_CUBE_MAP]=Gt(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),i&&(At[n.TEXTURE_2D_ARRAY]=Gt(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),At[n.TEXTURE_3D]=Gt(n.TEXTURE_3D,n.TEXTURE_3D,1,1)),o.setClear(0,0,0,1),l.setClear(1),c.setClear(0),St(n.DEPTH_TEST),l.setFunc(ao),Ot(!1),Qt(Vl),St(n.CULL_FACE),Bt(ki);function St(U){d[U]!==!0&&(n.enable(U),d[U]=!0)}function ue(U){d[U]!==!1&&(n.disable(U),d[U]=!1)}function Ct(U,gt){return p[U]!==gt?(n.bindFramebuffer(U,gt),p[U]=gt,i&&(U===n.DRAW_FRAMEBUFFER&&(p[n.FRAMEBUFFER]=gt),U===n.FRAMEBUFFER&&(p[n.DRAW_FRAMEBUFFER]=gt)),!0):!1}function H(U,gt){let Y=_,ct=!1;if(U){Y=x.get(gt),Y===void 0&&(Y=[],x.set(gt,Y));let _t=U.textures;if(Y.length!==_t.length||Y[0]!==n.COLOR_ATTACHMENT0){for(let oe=0,ye=_t.length;oe<ye;oe++)Y[oe]=n.COLOR_ATTACHMENT0+oe;Y.length=_t.length,ct=!0}}else Y[0]!==n.BACK&&(Y[0]=n.BACK,ct=!0);if(ct)if(e.isWebGL2)n.drawBuffers(Y);else if(t.has("WEBGL_draw_buffers")===!0)t.get("WEBGL_draw_buffers").drawBuffersWEBGL(Y);else throw new Error("THREE.WebGLState: Usage of gl.drawBuffers() require WebGL2 or WEBGL_draw_buffers extension")}function Oe(U){return g!==U?(n.useProgram(U),g=U,!0):!1}let Ft={[rs]:n.FUNC_ADD,[Vu]:n.FUNC_SUBTRACT,[Gu]:n.FUNC_REVERSE_SUBTRACT};if(i)Ft[Yl]=n.MIN,Ft[ql]=n.MAX;else{let U=t.get("EXT_blend_minmax");U!==null&&(Ft[Yl]=U.MIN_EXT,Ft[ql]=U.MAX_EXT)}let Zt={[Wu]:n.ZERO,[Xu]:n.ONE,[Yu]:n.SRC_COLOR,[Fa]:n.SRC_ALPHA,[ju]:n.SRC_ALPHA_SATURATE,[$u]:n.DST_COLOR,[Zu]:n.DST_ALPHA,[qu]:n.ONE_MINUS_SRC_COLOR,[Pa]:n.ONE_MINUS_SRC_ALPHA,[Ku]:n.ONE_MINUS_DST_COLOR,[Ju]:n.ONE_MINUS_DST_ALPHA,[Qu]:n.CONSTANT_COLOR,[tf]:n.ONE_MINUS_CONSTANT_COLOR,[ef]:n.CONSTANT_ALPHA,[nf]:n.ONE_MINUS_CONSTANT_ALPHA};function Bt(U,gt,Y,ct,_t,oe,ye,We,_n,me){if(U===ki){m===!0&&(ue(n.BLEND),m=!1);return}if(m===!1&&(St(n.BLEND),m=!0),U!==Hu){if(U!==F||me!==T){if((y!==rs||D!==rs)&&(n.blendEquation(n.FUNC_ADD),y=rs,D=rs),me)switch(U){case Xs:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFunc(n.ONE,n.ONE);break;case Wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xl:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Xs:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case Gl:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case Wl:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case Xl:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}R=null,P=null,L=null,G=null,tt.set(0,0,0),b=0,F=U,T=me}return}_t=_t||gt,oe=oe||Y,ye=ye||ct,(gt!==y||_t!==D)&&(n.blendEquationSeparate(Ft[gt],Ft[_t]),y=gt,D=_t),(Y!==R||ct!==P||oe!==L||ye!==G)&&(n.blendFuncSeparate(Zt[Y],Zt[ct],Zt[oe],Zt[ye]),R=Y,P=ct,L=oe,G=ye),(We.equals(tt)===!1||_n!==b)&&(n.blendColor(We.r,We.g,We.b,_n),tt.copy(We),b=_n),F=U,T=!1}function ce(U,gt){U.side===yi?ue(n.CULL_FACE):St(n.CULL_FACE);let Y=U.side===bn;gt&&(Y=!Y),Ot(Y),U.blending===Xs&&U.transparent===!1?Bt(ki):Bt(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),o.setMask(U.colorWrite);let ct=U.stencilWrite;c.setTest(ct),ct&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),I(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?St(n.SAMPLE_ALPHA_TO_COVERAGE):ue(n.SAMPLE_ALPHA_TO_COVERAGE)}function Ot(U){nt!==U&&(U?n.frontFace(n.CW):n.frontFace(n.CCW),nt=U)}function Qt(U){U!==Ou?(St(n.CULL_FACE),U!==st&&(U===Vl?n.cullFace(n.BACK):U===ku?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):ue(n.CULL_FACE),st=U}function Ee(U){U!==N&&(O&&n.lineWidth(U),N=U)}function I(U,gt,Y){U?(St(n.POLYGON_OFFSET_FILL),(X!==gt||$!==Y)&&(n.polygonOffset(gt,Y),X=gt,$=Y)):ue(n.POLYGON_OFFSET_FILL)}function v(U){U?St(n.SCISSOR_TEST):ue(n.SCISSOR_TEST)}function K(U){U===void 0&&(U=n.TEXTURE0+Q-1),ht!==U&&(n.activeTexture(U),ht=U)}function et(U,gt,Y){Y===void 0&&(ht===null?Y=n.TEXTURE0+Q-1:Y=ht);let ct=pt[Y];ct===void 0&&(ct={type:void 0,texture:void 0},pt[Y]=ct),(ct.type!==U||ct.texture!==gt)&&(ht!==Y&&(n.activeTexture(Y),ht=Y),n.bindTexture(U,gt||At[U]),ct.type=U,ct.texture=gt)}function at(){let U=pt[ht];U!==void 0&&U.type!==void 0&&(n.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function rt(){try{n.compressedTexImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{n.compressedTexImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{n.texSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function dt(){try{n.texSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function xt(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ft(){try{n.texStorage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Le(){try{n.texStorage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ne(){try{n.texImage2D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Pt(){try{n.texImage3D.apply(n,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Mt(U){ot.equals(U)===!1&&(n.scissor(U.x,U.y,U.z,U.w),ot.copy(U))}function lt(U){yt.equals(U)===!1&&(n.viewport(U.x,U.y,U.z,U.w),yt.copy(U))}function wt(U,gt){let Y=u.get(gt);Y===void 0&&(Y=new WeakMap,u.set(gt,Y));let ct=Y.get(U);ct===void 0&&(ct=n.getUniformBlockIndex(gt,U.name),Y.set(U,ct))}function Nt(U,gt){let ct=u.get(gt).get(U);h.get(gt)!==ct&&(n.uniformBlockBinding(gt,ct,U.__bindingPointIndex),h.set(gt,ct))}function _e(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),i===!0&&(n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null)),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),d={},ht=null,pt={},p={},x=new WeakMap,_=[],g=null,m=!1,F=null,y=null,R=null,P=null,D=null,L=null,G=null,tt=new Kt(0,0,0),b=0,T=!1,nt=null,st=null,N=null,X=null,$=null,ot.set(0,0,n.canvas.width,n.canvas.height),yt.set(0,0,n.canvas.width,n.canvas.height),o.reset(),l.reset(),c.reset()}return{buffers:{color:o,depth:l,stencil:c},enable:St,disable:ue,bindFramebuffer:Ct,drawBuffers:H,useProgram:Oe,setBlending:Bt,setMaterial:ce,setFlipSided:Ot,setCullFace:Qt,setLineWidth:Ee,setPolygonOffset:I,setScissorTest:v,activeTexture:K,bindTexture:et,unbindTexture:at,compressedTexImage2D:rt,compressedTexImage3D:Jt,texImage2D:ne,texImage3D:Pt,updateUBOMapping:wt,uniformBlockBinding:Nt,texStorage2D:ft,texStorage3D:Le,texSubImage2D:kt,texSubImage3D:dt,compressedTexSubImage2D:xt,compressedTexSubImage3D:te,scissor:Mt,viewport:lt,reset:_e}}function Cg(n,t,e,i,s,r,a){let o=s.isWebGL2,l=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator=="undefined"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new qt,u=new WeakMap,d,p=new WeakMap,x=!1;try{x=typeof OffscreenCanvas!="undefined"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch(I){}function _(I,v){return x?new OffscreenCanvas(I,v):mo("canvas")}function g(I,v,K,et){let at=1,rt=Ee(I);if((rt.width>et||rt.height>et)&&(at=et/Math.max(rt.width,rt.height)),at<1||v===!0)if(typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement||typeof HTMLCanvasElement!="undefined"&&I instanceof HTMLCanvasElement||typeof ImageBitmap!="undefined"&&I instanceof ImageBitmap||typeof VideoFrame!="undefined"&&I instanceof VideoFrame){let Jt=v?Oa:Math.floor,kt=Jt(at*rt.width),dt=Jt(at*rt.height);d===void 0&&(d=_(kt,dt));let xt=K?_(kt,dt):d;return xt.width=kt,xt.height=dt,xt.getContext("2d").drawImage(I,0,0,kt,dt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+kt+"x"+dt+")."),xt}else return"data"in I&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),I;return I}function m(I){let v=Ee(I);return wc(v.width)&&wc(v.height)}function F(I){return o?!1:I.wrapS!==Yn||I.wrapT!==Yn||I.minFilter!==Ve&&I.minFilter!==Mn}function y(I,v){return I.generateMipmaps&&v&&I.minFilter!==Ve&&I.minFilter!==Mn}function R(I){n.generateMipmap(I)}function P(I,v,K,et,at=!1){if(o===!1)return v;if(I!==null){if(n[I]!==void 0)return n[I];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+I+"'")}let rt=v;if(v===n.RED&&(K===n.FLOAT&&(rt=n.R32F),K===n.HALF_FLOAT&&(rt=n.R16F),K===n.UNSIGNED_BYTE&&(rt=n.R8)),v===n.RED_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.R8UI),K===n.UNSIGNED_SHORT&&(rt=n.R16UI),K===n.UNSIGNED_INT&&(rt=n.R32UI),K===n.BYTE&&(rt=n.R8I),K===n.SHORT&&(rt=n.R16I),K===n.INT&&(rt=n.R32I)),v===n.RG&&(K===n.FLOAT&&(rt=n.RG32F),K===n.HALF_FLOAT&&(rt=n.RG16F),K===n.UNSIGNED_BYTE&&(rt=n.RG8)),v===n.RG_INTEGER&&(K===n.UNSIGNED_BYTE&&(rt=n.RG8UI),K===n.UNSIGNED_SHORT&&(rt=n.RG16UI),K===n.UNSIGNED_INT&&(rt=n.RG32UI),K===n.BYTE&&(rt=n.RG8I),K===n.SHORT&&(rt=n.RG16I),K===n.INT&&(rt=n.RG32I)),v===n.RGBA){let Jt=at?ho:Se.getTransfer(et);K===n.FLOAT&&(rt=n.RGBA32F),K===n.HALF_FLOAT&&(rt=n.RGBA16F),K===n.UNSIGNED_BYTE&&(rt=Jt===Pe?n.SRGB8_ALPHA8:n.RGBA8),K===n.UNSIGNED_SHORT_4_4_4_4&&(rt=n.RGBA4),K===n.UNSIGNED_SHORT_5_5_5_1&&(rt=n.RGB5_A1)}return(rt===n.R16F||rt===n.R32F||rt===n.RG16F||rt===n.RG32F||rt===n.RGBA16F||rt===n.RGBA32F)&&t.get("EXT_color_buffer_float"),rt}function D(I,v,K){return y(I,K)===!0||I.isFramebufferTexture&&I.minFilter!==Ve&&I.minFilter!==Mn?Math.log2(Math.max(v.width,v.height))+1:I.mipmaps!==void 0&&I.mipmaps.length>0?I.mipmaps.length:I.isCompressedTexture&&Array.isArray(I.image)?v.mipmaps.length:1}function L(I){return I===Ve||I===Zl||I===pr?n.NEAREST:n.LINEAR}function G(I){let v=I.target;v.removeEventListener("dispose",G),b(v),v.isVideoTexture&&u.delete(v)}function tt(I){let v=I.target;v.removeEventListener("dispose",tt),nt(v)}function b(I){let v=i.get(I);if(v.__webglInit===void 0)return;let K=I.source,et=p.get(K);if(et){let at=et[v.__cacheKey];at.usedTimes--,at.usedTimes===0&&T(I),Object.keys(et).length===0&&p.delete(K)}i.remove(I)}function T(I){let v=i.get(I);n.deleteTexture(v.__webglTexture);let K=I.source,et=p.get(K);delete et[v.__cacheKey],a.memory.textures--}function nt(I){let v=i.get(I);if(I.depthTexture&&I.depthTexture.dispose(),I.isWebGLCubeRenderTarget)for(let et=0;et<6;et++){if(Array.isArray(v.__webglFramebuffer[et]))for(let at=0;at<v.__webglFramebuffer[et].length;at++)n.deleteFramebuffer(v.__webglFramebuffer[et][at]);else n.deleteFramebuffer(v.__webglFramebuffer[et]);v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer[et])}else{if(Array.isArray(v.__webglFramebuffer))for(let et=0;et<v.__webglFramebuffer.length;et++)n.deleteFramebuffer(v.__webglFramebuffer[et]);else n.deleteFramebuffer(v.__webglFramebuffer);if(v.__webglDepthbuffer&&n.deleteRenderbuffer(v.__webglDepthbuffer),v.__webglMultisampledFramebuffer&&n.deleteFramebuffer(v.__webglMultisampledFramebuffer),v.__webglColorRenderbuffer)for(let et=0;et<v.__webglColorRenderbuffer.length;et++)v.__webglColorRenderbuffer[et]&&n.deleteRenderbuffer(v.__webglColorRenderbuffer[et]);v.__webglDepthRenderbuffer&&n.deleteRenderbuffer(v.__webglDepthRenderbuffer)}let K=I.textures;for(let et=0,at=K.length;et<at;et++){let rt=i.get(K[et]);rt.__webglTexture&&(n.deleteTexture(rt.__webglTexture),a.memory.textures--),i.remove(K[et])}i.remove(I)}let st=0;function N(){st=0}function X(){let I=st;return I>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+I+" texture units while this GPU supports only "+s.maxTextures),st+=1,I}function $(I){let v=[];return v.push(I.wrapS),v.push(I.wrapT),v.push(I.wrapR||0),v.push(I.magFilter),v.push(I.minFilter),v.push(I.anisotropy),v.push(I.internalFormat),v.push(I.format),v.push(I.type),v.push(I.generateMipmaps),v.push(I.premultiplyAlpha),v.push(I.flipY),v.push(I.unpackAlignment),v.push(I.colorSpace),v.join()}function Q(I,v){let K=i.get(I);if(I.isVideoTexture&&Ot(I),I.isRenderTargetTexture===!1&&I.version>0&&K.__version!==I.version){let et=I.image;if(et===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(et.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{yt(K,I,v);return}}e.bindTexture(n.TEXTURE_2D,K.__webglTexture,n.TEXTURE0+v)}function O(I,v){let K=i.get(I);if(I.version>0&&K.__version!==I.version){yt(K,I,v);return}e.bindTexture(n.TEXTURE_2D_ARRAY,K.__webglTexture,n.TEXTURE0+v)}function W(I,v){let K=i.get(I);if(I.version>0&&K.__version!==I.version){yt(K,I,v);return}e.bindTexture(n.TEXTURE_3D,K.__webglTexture,n.TEXTURE0+v)}function it(I,v){let K=i.get(I);if(I.version>0&&K.__version!==I.version){Gt(K,I,v);return}e.bindTexture(n.TEXTURE_CUBE_MAP,K.__webglTexture,n.TEXTURE0+v)}let ht={[Da]:n.REPEAT,[Yn]:n.CLAMP_TO_EDGE,[za]:n.MIRRORED_REPEAT},pt={[Ve]:n.NEAREST,[Zl]:n.NEAREST_MIPMAP_NEAREST,[pr]:n.NEAREST_MIPMAP_LINEAR,[Mn]:n.LINEAR,[Jo]:n.LINEAR_MIPMAP_NEAREST,[as]:n.LINEAR_MIPMAP_LINEAR},Ht={[Pf]:n.NEVER,[Uf]:n.ALWAYS,[If]:n.LESS,[Ch]:n.LEQUAL,[Lf]:n.EQUAL,[Nf]:n.GEQUAL,[Df]:n.GREATER,[zf]:n.NOTEQUAL};function J(I,v,K){if(v.type===vi&&t.has("OES_texture_float_linear")===!1&&(v.magFilter===Mn||v.magFilter===Jo||v.magFilter===pr||v.magFilter===as||v.minFilter===Mn||v.minFilter===Jo||v.minFilter===pr||v.minFilter===as)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),K?(n.texParameteri(I,n.TEXTURE_WRAP_S,ht[v.wrapS]),n.texParameteri(I,n.TEXTURE_WRAP_T,ht[v.wrapT]),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,ht[v.wrapR]),n.texParameteri(I,n.TEXTURE_MAG_FILTER,pt[v.magFilter]),n.texParameteri(I,n.TEXTURE_MIN_FILTER,pt[v.minFilter])):(n.texParameteri(I,n.TEXTURE_WRAP_S,n.CLAMP_TO_EDGE),n.texParameteri(I,n.TEXTURE_WRAP_T,n.CLAMP_TO_EDGE),(I===n.TEXTURE_3D||I===n.TEXTURE_2D_ARRAY)&&n.texParameteri(I,n.TEXTURE_WRAP_R,n.CLAMP_TO_EDGE),(v.wrapS!==Yn||v.wrapT!==Yn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),n.texParameteri(I,n.TEXTURE_MAG_FILTER,L(v.magFilter)),n.texParameteri(I,n.TEXTURE_MIN_FILTER,L(v.minFilter)),v.minFilter!==Ve&&v.minFilter!==Mn&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),v.compareFunction&&(n.texParameteri(I,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(I,n.TEXTURE_COMPARE_FUNC,Ht[v.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(v.magFilter===Ve||v.minFilter!==pr&&v.minFilter!==as||v.type===vi&&t.has("OES_texture_float_linear")===!1||o===!1&&v.type===br&&t.has("OES_texture_half_float_linear")===!1)return;if(v.anisotropy>1||i.get(v).__currentAnisotropy){let et=t.get("EXT_texture_filter_anisotropic");n.texParameterf(I,et.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(v.anisotropy,s.getMaxAnisotropy())),i.get(v).__currentAnisotropy=v.anisotropy}}}function ot(I,v){let K=!1;I.__webglInit===void 0&&(I.__webglInit=!0,v.addEventListener("dispose",G));let et=v.source,at=p.get(et);at===void 0&&(at={},p.set(et,at));let rt=$(v);if(rt!==I.__cacheKey){at[rt]===void 0&&(at[rt]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,K=!0),at[rt].usedTimes++;let Jt=at[I.__cacheKey];Jt!==void 0&&(at[I.__cacheKey].usedTimes--,Jt.usedTimes===0&&T(v)),I.__cacheKey=rt,I.__webglTexture=at[rt].texture}return K}function yt(I,v,K){let et=n.TEXTURE_2D;(v.isDataArrayTexture||v.isCompressedArrayTexture)&&(et=n.TEXTURE_2D_ARRAY),v.isData3DTexture&&(et=n.TEXTURE_3D);let at=ot(I,v),rt=v.source;e.bindTexture(et,I.__webglTexture,n.TEXTURE0+K);let Jt=i.get(rt);if(rt.version!==Jt.__version||at===!0){e.activeTexture(n.TEXTURE0+K);let kt=Se.getPrimaries(Se.workingColorSpace),dt=v.colorSpace===Bi?null:Se.getPrimaries(v.colorSpace),xt=v.colorSpace===Bi||kt===dt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let te=F(v)&&m(v.image)===!1,ft=g(v.image,te,!1,s.maxTextureSize);ft=Qt(v,ft);let Le=m(ft)||o,ne=r.convert(v.format,v.colorSpace),Pt=r.convert(v.type),Mt=P(v.internalFormat,ne,Pt,v.colorSpace,v.isVideoTexture);J(et,v,Le);let lt,wt=v.mipmaps,Nt=o&&v.isVideoTexture!==!0&&Mt!==Ah,_e=Jt.__version===void 0||at===!0,U=rt.dataReady,gt=D(v,ft,Le);if(v.isDepthTexture)Mt=n.DEPTH_COMPONENT,o?v.type===vi?Mt=n.DEPTH_COMPONENT32F:v.type===Oi?Mt=n.DEPTH_COMPONENT24:v.type===cs?Mt=n.DEPTH24_STENCIL8:Mt=n.DEPTH_COMPONENT16:v.type===vi&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),v.format===hs&&Mt===n.DEPTH_COMPONENT&&v.type!==_l&&v.type!==Oi&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),v.type=Oi,Pt=r.convert(v.type)),v.format===$s&&Mt===n.DEPTH_COMPONENT&&(Mt=n.DEPTH_STENCIL,v.type!==cs&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),v.type=cs,Pt=r.convert(v.type))),_e&&(Nt?e.texStorage2D(n.TEXTURE_2D,1,Mt,ft.width,ft.height):e.texImage2D(n.TEXTURE_2D,0,Mt,ft.width,ft.height,0,ne,Pt,null));else if(v.isDataTexture)if(wt.length>0&&Le){Nt&&_e&&e.texStorage2D(n.TEXTURE_2D,gt,Mt,wt[0].width,wt[0].height);for(let Y=0,ct=wt.length;Y<ct;Y++)lt=wt[Y],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,lt.width,lt.height,ne,Pt,lt.data):e.texImage2D(n.TEXTURE_2D,Y,Mt,lt.width,lt.height,0,ne,Pt,lt.data);v.generateMipmaps=!1}else Nt?(_e&&e.texStorage2D(n.TEXTURE_2D,gt,Mt,ft.width,ft.height),U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ft.width,ft.height,ne,Pt,ft.data)):e.texImage2D(n.TEXTURE_2D,0,Mt,ft.width,ft.height,0,ne,Pt,ft.data);else if(v.isCompressedTexture)if(v.isCompressedArrayTexture){Nt&&_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Mt,wt[0].width,wt[0].height,ft.depth);for(let Y=0,ct=wt.length;Y<ct;Y++)lt=wt[Y],v.format!==qn?ne!==null?Nt?U&&e.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,lt.width,lt.height,ft.depth,ne,lt.data,0,0):e.compressedTexImage3D(n.TEXTURE_2D_ARRAY,Y,Mt,lt.width,lt.height,ft.depth,0,lt.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,Y,0,0,0,lt.width,lt.height,ft.depth,ne,Pt,lt.data):e.texImage3D(n.TEXTURE_2D_ARRAY,Y,Mt,lt.width,lt.height,ft.depth,0,ne,Pt,lt.data)}else{Nt&&_e&&e.texStorage2D(n.TEXTURE_2D,gt,Mt,wt[0].width,wt[0].height);for(let Y=0,ct=wt.length;Y<ct;Y++)lt=wt[Y],v.format!==qn?ne!==null?Nt?U&&e.compressedTexSubImage2D(n.TEXTURE_2D,Y,0,0,lt.width,lt.height,ne,lt.data):e.compressedTexImage2D(n.TEXTURE_2D,Y,Mt,lt.width,lt.height,0,lt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,lt.width,lt.height,ne,Pt,lt.data):e.texImage2D(n.TEXTURE_2D,Y,Mt,lt.width,lt.height,0,ne,Pt,lt.data)}else if(v.isDataArrayTexture)Nt?(_e&&e.texStorage3D(n.TEXTURE_2D_ARRAY,gt,Mt,ft.width,ft.height,ft.depth),U&&e.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,ft.width,ft.height,ft.depth,ne,Pt,ft.data)):e.texImage3D(n.TEXTURE_2D_ARRAY,0,Mt,ft.width,ft.height,ft.depth,0,ne,Pt,ft.data);else if(v.isData3DTexture)Nt?(_e&&e.texStorage3D(n.TEXTURE_3D,gt,Mt,ft.width,ft.height,ft.depth),U&&e.texSubImage3D(n.TEXTURE_3D,0,0,0,0,ft.width,ft.height,ft.depth,ne,Pt,ft.data)):e.texImage3D(n.TEXTURE_3D,0,Mt,ft.width,ft.height,ft.depth,0,ne,Pt,ft.data);else if(v.isFramebufferTexture){if(_e)if(Nt)e.texStorage2D(n.TEXTURE_2D,gt,Mt,ft.width,ft.height);else{let Y=ft.width,ct=ft.height;for(let _t=0;_t<gt;_t++)e.texImage2D(n.TEXTURE_2D,_t,Mt,Y,ct,0,ne,Pt,null),Y>>=1,ct>>=1}}else if(wt.length>0&&Le){if(Nt&&_e){let Y=Ee(wt[0]);e.texStorage2D(n.TEXTURE_2D,gt,Mt,Y.width,Y.height)}for(let Y=0,ct=wt.length;Y<ct;Y++)lt=wt[Y],Nt?U&&e.texSubImage2D(n.TEXTURE_2D,Y,0,0,ne,Pt,lt):e.texImage2D(n.TEXTURE_2D,Y,Mt,ne,Pt,lt);v.generateMipmaps=!1}else if(Nt){if(_e){let Y=Ee(ft);e.texStorage2D(n.TEXTURE_2D,gt,Mt,Y.width,Y.height)}U&&e.texSubImage2D(n.TEXTURE_2D,0,0,0,ne,Pt,ft)}else e.texImage2D(n.TEXTURE_2D,0,Mt,ne,Pt,ft);y(v,Le)&&R(et),Jt.__version=rt.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function Gt(I,v,K){if(v.image.length!==6)return;let et=ot(I,v),at=v.source;e.bindTexture(n.TEXTURE_CUBE_MAP,I.__webglTexture,n.TEXTURE0+K);let rt=i.get(at);if(at.version!==rt.__version||et===!0){e.activeTexture(n.TEXTURE0+K);let Jt=Se.getPrimaries(Se.workingColorSpace),kt=v.colorSpace===Bi?null:Se.getPrimaries(v.colorSpace),dt=v.colorSpace===Bi||Jt===kt?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,v.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,v.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,v.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let xt=v.isCompressedTexture||v.image[0].isCompressedTexture,te=v.image[0]&&v.image[0].isDataTexture,ft=[];for(let Y=0;Y<6;Y++)!xt&&!te?ft[Y]=g(v.image[Y],!1,!0,s.maxCubemapSize):ft[Y]=te?v.image[Y].image:v.image[Y],ft[Y]=Qt(v,ft[Y]);let Le=ft[0],ne=m(Le)||o,Pt=r.convert(v.format,v.colorSpace),Mt=r.convert(v.type),lt=P(v.internalFormat,Pt,Mt,v.colorSpace),wt=o&&v.isVideoTexture!==!0,Nt=rt.__version===void 0||et===!0,_e=at.dataReady,U=D(v,Le,ne);J(n.TEXTURE_CUBE_MAP,v,ne);let gt;if(xt){wt&&Nt&&e.texStorage2D(n.TEXTURE_CUBE_MAP,U,lt,Le.width,Le.height);for(let Y=0;Y<6;Y++){gt=ft[Y].mipmaps;for(let ct=0;ct<gt.length;ct++){let _t=gt[ct];v.format!==qn?Pt!==null?wt?_e&&e.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,0,0,_t.width,_t.height,Pt,_t.data):e.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,lt,_t.width,_t.height,0,_t.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):wt?_e&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,0,0,_t.width,_t.height,Pt,Mt,_t.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct,lt,_t.width,_t.height,0,Pt,Mt,_t.data)}}}else{if(gt=v.mipmaps,wt&&Nt){gt.length>0&&U++;let Y=Ee(ft[0]);e.texStorage2D(n.TEXTURE_CUBE_MAP,U,lt,Y.width,Y.height)}for(let Y=0;Y<6;Y++)if(te){wt?_e&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,ft[Y].width,ft[Y].height,Pt,Mt,ft[Y].data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,lt,ft[Y].width,ft[Y].height,0,Pt,Mt,ft[Y].data);for(let ct=0;ct<gt.length;ct++){let oe=gt[ct].image[Y].image;wt?_e&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,0,0,oe.width,oe.height,Pt,Mt,oe.data):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,lt,oe.width,oe.height,0,Pt,Mt,oe.data)}}else{wt?_e&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,0,0,Pt,Mt,ft[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0,lt,Pt,Mt,ft[Y]);for(let ct=0;ct<gt.length;ct++){let _t=gt[ct];wt?_e&&e.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,0,0,Pt,Mt,_t.image[Y]):e.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+Y,ct+1,lt,Pt,Mt,_t.image[Y])}}}y(v,ne)&&R(n.TEXTURE_CUBE_MAP),rt.__version=at.version,v.onUpdate&&v.onUpdate(v)}I.__version=v.version}function At(I,v,K,et,at,rt){let Jt=r.convert(K.format,K.colorSpace),kt=r.convert(K.type),dt=P(K.internalFormat,Jt,kt,K.colorSpace);if(!i.get(v).__hasExternalTextures){let te=Math.max(1,v.width>>rt),ft=Math.max(1,v.height>>rt);at===n.TEXTURE_3D||at===n.TEXTURE_2D_ARRAY?e.texImage3D(at,rt,dt,te,ft,v.depth,0,Jt,kt,null):e.texImage2D(at,rt,dt,te,ft,0,Jt,kt,null)}e.bindFramebuffer(n.FRAMEBUFFER,I),ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,et,at,i.get(K).__webglTexture,0,Bt(v)):(at===n.TEXTURE_2D||at>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&at<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,et,at,i.get(K).__webglTexture,rt),e.bindFramebuffer(n.FRAMEBUFFER,null)}function St(I,v,K){if(n.bindRenderbuffer(n.RENDERBUFFER,I),v.depthBuffer&&!v.stencilBuffer){let et=o===!0?n.DEPTH_COMPONENT24:n.DEPTH_COMPONENT16;if(K||ce(v)){let at=v.depthTexture;at&&at.isDepthTexture&&(at.type===vi?et=n.DEPTH_COMPONENT32F:at.type===Oi&&(et=n.DEPTH_COMPONENT24));let rt=Bt(v);ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,rt,et,v.width,v.height):n.renderbufferStorageMultisample(n.RENDERBUFFER,rt,et,v.width,v.height)}else n.renderbufferStorage(n.RENDERBUFFER,et,v.width,v.height);n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.RENDERBUFFER,I)}else if(v.depthBuffer&&v.stencilBuffer){let et=Bt(v);K&&ce(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,v.width,v.height):ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,et,n.DEPTH24_STENCIL8,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,n.DEPTH_STENCIL,v.width,v.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.RENDERBUFFER,I)}else{let et=v.textures;for(let at=0;at<et.length;at++){let rt=et[at],Jt=r.convert(rt.format,rt.colorSpace),kt=r.convert(rt.type),dt=P(rt.internalFormat,Jt,kt,rt.colorSpace),xt=Bt(v);K&&ce(v)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,xt,dt,v.width,v.height):ce(v)?l.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,xt,dt,v.width,v.height):n.renderbufferStorage(n.RENDERBUFFER,dt,v.width,v.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function ue(I,v){if(v&&v.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(n.FRAMEBUFFER,I),!(v.depthTexture&&v.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!i.get(v.depthTexture).__webglTexture||v.depthTexture.image.width!==v.width||v.depthTexture.image.height!==v.height)&&(v.depthTexture.image.width=v.width,v.depthTexture.image.height=v.height,v.depthTexture.needsUpdate=!0),Q(v.depthTexture,0);let et=i.get(v.depthTexture).__webglTexture,at=Bt(v);if(v.depthTexture.format===hs)ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,et,0);else if(v.depthTexture.format===$s)ce(v)?l.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0,at):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function Ct(I){let v=i.get(I),K=I.isWebGLCubeRenderTarget===!0;if(I.depthTexture&&!v.__autoAllocateDepthBuffer){if(K)throw new Error("target.depthTexture not supported in Cube render targets");ue(v.__webglFramebuffer,I)}else if(K){v.__webglDepthbuffer=[];for(let et=0;et<6;et++)e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer[et]),v.__webglDepthbuffer[et]=n.createRenderbuffer(),St(v.__webglDepthbuffer[et],I,!1)}else e.bindFramebuffer(n.FRAMEBUFFER,v.__webglFramebuffer),v.__webglDepthbuffer=n.createRenderbuffer(),St(v.__webglDepthbuffer,I,!1);e.bindFramebuffer(n.FRAMEBUFFER,null)}function H(I,v,K){let et=i.get(I);v!==void 0&&At(et.__webglFramebuffer,I,I.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),K!==void 0&&Ct(I)}function Oe(I){let v=I.texture,K=i.get(I),et=i.get(v);I.addEventListener("dispose",tt);let at=I.textures,rt=I.isWebGLCubeRenderTarget===!0,Jt=at.length>1,kt=m(I)||o;if(Jt||(et.__webglTexture===void 0&&(et.__webglTexture=n.createTexture()),et.__version=v.version,a.memory.textures++),rt){K.__webglFramebuffer=[];for(let dt=0;dt<6;dt++)if(o&&v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer[dt]=[];for(let xt=0;xt<v.mipmaps.length;xt++)K.__webglFramebuffer[dt][xt]=n.createFramebuffer()}else K.__webglFramebuffer[dt]=n.createFramebuffer()}else{if(o&&v.mipmaps&&v.mipmaps.length>0){K.__webglFramebuffer=[];for(let dt=0;dt<v.mipmaps.length;dt++)K.__webglFramebuffer[dt]=n.createFramebuffer()}else K.__webglFramebuffer=n.createFramebuffer();if(Jt)if(s.drawBuffers)for(let dt=0,xt=at.length;dt<xt;dt++){let te=i.get(at[dt]);te.__webglTexture===void 0&&(te.__webglTexture=n.createTexture(),a.memory.textures++)}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(o&&I.samples>0&&ce(I)===!1){K.__webglMultisampledFramebuffer=n.createFramebuffer(),K.__webglColorRenderbuffer=[],e.bindFramebuffer(n.FRAMEBUFFER,K.__webglMultisampledFramebuffer);for(let dt=0;dt<at.length;dt++){let xt=at[dt];K.__webglColorRenderbuffer[dt]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,K.__webglColorRenderbuffer[dt]);let te=r.convert(xt.format,xt.colorSpace),ft=r.convert(xt.type),Le=P(xt.internalFormat,te,ft,xt.colorSpace,I.isXRRenderTarget===!0),ne=Bt(I);n.renderbufferStorageMultisample(n.RENDERBUFFER,ne,Le,I.width,I.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+dt,n.RENDERBUFFER,K.__webglColorRenderbuffer[dt])}n.bindRenderbuffer(n.RENDERBUFFER,null),I.depthBuffer&&(K.__webglDepthRenderbuffer=n.createRenderbuffer(),St(K.__webglDepthRenderbuffer,I,!0)),e.bindFramebuffer(n.FRAMEBUFFER,null)}}if(rt){e.bindTexture(n.TEXTURE_CUBE_MAP,et.__webglTexture),J(n.TEXTURE_CUBE_MAP,v,kt);for(let dt=0;dt<6;dt++)if(o&&v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)At(K.__webglFramebuffer[dt][xt],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,xt);else At(K.__webglFramebuffer[dt],I,v,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+dt,0);y(v,kt)&&R(n.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Jt){for(let dt=0,xt=at.length;dt<xt;dt++){let te=at[dt],ft=i.get(te);e.bindTexture(n.TEXTURE_2D,ft.__webglTexture),J(n.TEXTURE_2D,te,kt),At(K.__webglFramebuffer,I,te,n.COLOR_ATTACHMENT0+dt,n.TEXTURE_2D,0),y(te,kt)&&R(n.TEXTURE_2D)}e.unbindTexture()}else{let dt=n.TEXTURE_2D;if((I.isWebGL3DRenderTarget||I.isWebGLArrayRenderTarget)&&(o?dt=I.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),e.bindTexture(dt,et.__webglTexture),J(dt,v,kt),o&&v.mipmaps&&v.mipmaps.length>0)for(let xt=0;xt<v.mipmaps.length;xt++)At(K.__webglFramebuffer[xt],I,v,n.COLOR_ATTACHMENT0,dt,xt);else At(K.__webglFramebuffer,I,v,n.COLOR_ATTACHMENT0,dt,0);y(v,kt)&&R(dt),e.unbindTexture()}I.depthBuffer&&Ct(I)}function Ft(I){let v=m(I)||o,K=I.textures;for(let et=0,at=K.length;et<at;et++){let rt=K[et];if(y(rt,v)){let Jt=I.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:n.TEXTURE_2D,kt=i.get(rt).__webglTexture;e.bindTexture(Jt,kt),R(Jt),e.unbindTexture()}}}function Zt(I){if(o&&I.samples>0&&ce(I)===!1){let v=I.textures,K=I.width,et=I.height,at=n.COLOR_BUFFER_BIT,rt=[],Jt=I.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,kt=i.get(I),dt=v.length>1;if(dt)for(let xt=0;xt<v.length;xt++)e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,null),e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,null,0);e.bindFramebuffer(n.READ_FRAMEBUFFER,kt.__webglMultisampledFramebuffer),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglFramebuffer);for(let xt=0;xt<v.length;xt++){rt.push(n.COLOR_ATTACHMENT0+xt),I.depthBuffer&&rt.push(Jt);let te=kt.__ignoreDepthValues!==void 0?kt.__ignoreDepthValues:!1;if(te===!1&&(I.depthBuffer&&(at|=n.DEPTH_BUFFER_BIT),I.stencilBuffer&&(at|=n.STENCIL_BUFFER_BIT)),dt&&n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,kt.__webglColorRenderbuffer[xt]),te===!0&&(n.invalidateFramebuffer(n.READ_FRAMEBUFFER,[Jt]),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[Jt])),dt){let ft=i.get(v[xt]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,ft,0)}n.blitFramebuffer(0,0,K,et,0,0,K,et,at,n.NEAREST),c&&n.invalidateFramebuffer(n.READ_FRAMEBUFFER,rt)}if(e.bindFramebuffer(n.READ_FRAMEBUFFER,null),e.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),dt)for(let xt=0;xt<v.length;xt++){e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.RENDERBUFFER,kt.__webglColorRenderbuffer[xt]);let te=i.get(v[xt]).__webglTexture;e.bindFramebuffer(n.FRAMEBUFFER,kt.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+xt,n.TEXTURE_2D,te,0)}e.bindFramebuffer(n.DRAW_FRAMEBUFFER,kt.__webglMultisampledFramebuffer)}}function Bt(I){return Math.min(s.maxSamples,I.samples)}function ce(I){let v=i.get(I);return o&&I.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&v.__useRenderToTexture!==!1}function Ot(I){let v=a.render.frame;u.get(I)!==v&&(u.set(I,v),I.update())}function Qt(I,v){let K=I.colorSpace,et=I.format,at=I.type;return I.isCompressedTexture===!0||I.isVideoTexture===!0||I.format===Ua||K!==Zi&&K!==Bi&&(Se.getTransfer(K)===Pe?o===!1?t.has("EXT_sRGB")===!0&&et===qn?(I.format=Ua,I.minFilter=Mn,I.generateMipmaps=!1):v=go.sRGBToLinear(v):(et!==qn||at!==Vi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",K)),v}function Ee(I){return typeof HTMLImageElement!="undefined"&&I instanceof HTMLImageElement?(h.width=I.naturalWidth||I.width,h.height=I.naturalHeight||I.height):typeof VideoFrame!="undefined"&&I instanceof VideoFrame?(h.width=I.displayWidth,h.height=I.displayHeight):(h.width=I.width,h.height=I.height),h}this.allocateTextureUnit=X,this.resetTextureUnits=N,this.setTexture2D=Q,this.setTexture2DArray=O,this.setTexture3D=W,this.setTextureCube=it,this.rebindTextures=H,this.setupRenderTarget=Oe,this.updateRenderTargetMipmap=Ft,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Ct,this.setupFrameBufferTexture=At,this.useMultisampledRTT=ce}function Rg(n,t,e){let i=e.isWebGL2;function s(r,a=Bi){let o,l=Se.getTransfer(a);if(r===Vi)return n.UNSIGNED_BYTE;if(r===Mh)return n.UNSIGNED_SHORT_4_4_4_4;if(r===Sh)return n.UNSIGNED_SHORT_5_5_5_1;if(r===vf)return n.BYTE;if(r===Mf)return n.SHORT;if(r===_l)return n.UNSIGNED_SHORT;if(r===vh)return n.INT;if(r===Oi)return n.UNSIGNED_INT;if(r===vi)return n.FLOAT;if(r===br)return i?n.HALF_FLOAT:(o=t.get("OES_texture_half_float"),o!==null?o.HALF_FLOAT_OES:null);if(r===Sf)return n.ALPHA;if(r===qn)return n.RGBA;if(r===bf)return n.LUMINANCE;if(r===Ef)return n.LUMINANCE_ALPHA;if(r===hs)return n.DEPTH_COMPONENT;if(r===$s)return n.DEPTH_STENCIL;if(r===Ua)return o=t.get("EXT_sRGB"),o!==null?o.SRGB_ALPHA_EXT:null;if(r===wf)return n.RED;if(r===bh)return n.RED_INTEGER;if(r===Af)return n.RG;if(r===Eh)return n.RG_INTEGER;if(r===wh)return n.RGBA_INTEGER;if(r===$o||r===Ko||r===jo||r===Qo)if(l===Pe)if(o=t.get("WEBGL_compressed_texture_s3tc_srgb"),o!==null){if(r===$o)return o.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===jo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qo)return o.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(o=t.get("WEBGL_compressed_texture_s3tc"),o!==null){if(r===$o)return o.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ko)return o.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===jo)return o.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qo)return o.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Jl||r===$l||r===Kl||r===jl)if(o=t.get("WEBGL_compressed_texture_pvrtc"),o!==null){if(r===Jl)return o.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===$l)return o.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Kl)return o.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===jl)return o.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Ah)return o=t.get("WEBGL_compressed_texture_etc1"),o!==null?o.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Ql||r===tc)if(o=t.get("WEBGL_compressed_texture_etc"),o!==null){if(r===Ql)return l===Pe?o.COMPRESSED_SRGB8_ETC2:o.COMPRESSED_RGB8_ETC2;if(r===tc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:o.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===ec||r===nc||r===ic||r===sc||r===rc||r===oc||r===ac||r===lc||r===cc||r===hc||r===uc||r===fc||r===dc||r===pc)if(o=t.get("WEBGL_compressed_texture_astc"),o!==null){if(r===ec)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:o.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===nc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:o.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===ic)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:o.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===sc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:o.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===rc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:o.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===oc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:o.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===ac)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:o.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===lc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:o.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===cc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:o.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===hc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:o.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===uc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:o.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===fc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:o.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===dc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:o.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===pc)return l===Pe?o.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:o.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===ta||r===mc||r===gc)if(o=t.get("EXT_texture_compression_bptc"),o!==null){if(r===ta)return l===Pe?o.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:o.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===mc)return o.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===gc)return o.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Tf||r===xc||r===_c||r===yc)if(o=t.get("EXT_texture_compression_rgtc"),o!==null){if(r===ta)return o.COMPRESSED_RED_RGTC1_EXT;if(r===xc)return o.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===_c)return o.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===yc)return o.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===cs?i?n.UNSIGNED_INT_24_8:(o=t.get("WEBGL_depth_texture"),o!==null?o.UNSIGNED_INT_24_8_WEBGL:null):n[r]!==void 0?n[r]:null}return{convert:s}}var ja=class extends mn{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Ne=class extends hn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Fg={type:"move"},Sr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ne,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ne,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new B,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new B),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ne,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new B,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new B),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let _ of t.hand.values()){let g=e.getJointPose(_,i),m=this._getHandJoint(c,_);g!==null&&(m.matrix.fromArray(g.transform.matrix),m.matrix.decompose(m.position,m.rotation,m.scale),m.matrixWorldNeedsUpdate=!0,m.jointRadius=g.radius),m.visible=g!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,i),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,i),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Fg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let i=new Ne;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}},Pg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ig=`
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

}`,Qa=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){let s=new Pn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=i.depthNear||e.depthFar!=i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}render(t,e){if(this.texture!==null){if(this.mesh===null){let i=e.cameras[0].viewport,s=new si({extensions:{fragDepth:!0},vertexShader:Pg,fragmentShader:Ig,uniforms:{depthColor:{value:this.texture},depthWidth:{value:i.z},depthHeight:{value:i.w}}});this.mesh=new Ge(new js(20,20),s)}t.render(this.mesh,e)}}reset(){this.texture=null,this.mesh=null}},tl=class extends Xi{constructor(t,e){super();let i=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,p=null,x=null,_=new Qa,g=e.getContextAttributes(),m=null,F=null,y=[],R=[],P=new qt,D=null,L=new mn;L.layers.enable(1),L.viewport=new tn;let G=new mn;G.layers.enable(2),G.viewport=new tn;let tt=[L,G],b=new ja;b.layers.enable(1),b.layers.enable(2);let T=null,nt=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let ot=y[J];return ot===void 0&&(ot=new Sr,y[J]=ot),ot.getTargetRaySpace()},this.getControllerGrip=function(J){let ot=y[J];return ot===void 0&&(ot=new Sr,y[J]=ot),ot.getGripSpace()},this.getHand=function(J){let ot=y[J];return ot===void 0&&(ot=new Sr,y[J]=ot),ot.getHandSpace()};function st(J){let ot=R.indexOf(J.inputSource);if(ot===-1)return;let yt=y[ot];yt!==void 0&&(yt.update(J.inputSource,J.frame,c||a),yt.dispatchEvent({type:J.type,data:J.inputSource}))}function N(){s.removeEventListener("select",st),s.removeEventListener("selectstart",st),s.removeEventListener("selectend",st),s.removeEventListener("squeeze",st),s.removeEventListener("squeezestart",st),s.removeEventListener("squeezeend",st),s.removeEventListener("end",N),s.removeEventListener("inputsourceschange",X);for(let J=0;J<y.length;J++){let ot=R[J];ot!==null&&(R[J]=null,y[J].disconnect(ot))}T=null,nt=null,_.reset(),t.setRenderTarget(m),p=null,d=null,u=null,s=null,F=null,Ht.stop(),i.isPresenting=!1,t.setPixelRatio(D),t.setSize(P.width,P.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){r=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){o=J,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return u},this.getFrame=function(){return x},this.getSession=function(){return s},this.setSession=async function(J){if(s=J,s!==null){if(m=t.getRenderTarget(),s.addEventListener("select",st),s.addEventListener("selectstart",st),s.addEventListener("selectend",st),s.addEventListener("squeeze",st),s.addEventListener("squeezestart",st),s.addEventListener("squeezeend",st),s.addEventListener("end",N),s.addEventListener("inputsourceschange",X),g.xrCompatible!==!0&&await e.makeXRCompatible(),D=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0||t.capabilities.isWebGL2===!1){let ot={antialias:s.renderState.layers===void 0?g.antialias:!0,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,ot),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),F=new Si(p.framebufferWidth,p.framebufferHeight,{format:qn,type:Vi,colorSpace:t.outputColorSpace,stencilBuffer:g.stencil})}else{let ot=null,yt=null,Gt=null;g.depth&&(Gt=g.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=g.stencil?$s:hs,yt=g.stencil?cs:Oi);let At={colorFormat:e.RGBA8,depthFormat:Gt,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(At),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),F=new Si(d.textureWidth,d.textureHeight,{format:qn,type:Vi,depthTexture:new Ao(d.textureWidth,d.textureHeight,yt,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:g.stencil,colorSpace:t.outputColorSpace,samples:g.antialias?4:0});let St=t.properties.get(F);St.__ignoreDepthValues=d.ignoreDepthValues}F.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ht.setContext(s),Ht.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode};function X(J){for(let ot=0;ot<J.removed.length;ot++){let yt=J.removed[ot],Gt=R.indexOf(yt);Gt>=0&&(R[Gt]=null,y[Gt].disconnect(yt))}for(let ot=0;ot<J.added.length;ot++){let yt=J.added[ot],Gt=R.indexOf(yt);if(Gt===-1){for(let St=0;St<y.length;St++)if(St>=R.length){R.push(yt),Gt=St;break}else if(R[St]===null){R[St]=yt,Gt=St;break}if(Gt===-1)break}let At=y[Gt];At&&At.connect(yt)}}let $=new B,Q=new B;function O(J,ot,yt){$.setFromMatrixPosition(ot.matrixWorld),Q.setFromMatrixPosition(yt.matrixWorld);let Gt=$.distanceTo(Q),At=ot.projectionMatrix.elements,St=yt.projectionMatrix.elements,ue=At[14]/(At[10]-1),Ct=At[14]/(At[10]+1),H=(At[9]+1)/At[5],Oe=(At[9]-1)/At[5],Ft=(At[8]-1)/At[0],Zt=(St[8]+1)/St[0],Bt=ue*Ft,ce=ue*Zt,Ot=Gt/(-Ft+Zt),Qt=Ot*-Ft;ot.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Qt),J.translateZ(Ot),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert();let Ee=ue+Ot,I=Ct+Ot,v=Bt-Qt,K=ce+(Gt-Qt),et=H*Ct/I*Ee,at=Oe*Ct/I*Ee;J.projectionMatrix.makePerspective(v,K,et,at,Ee,I),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}function W(J,ot){ot===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(ot.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(s===null)return;_.texture!==null&&(J.near=_.depthNear,J.far=_.depthFar),b.near=G.near=L.near=J.near,b.far=G.far=L.far=J.far,(T!==b.near||nt!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),T=b.near,nt=b.far,L.near=T,L.far=nt,G.near=T,G.far=nt,L.updateProjectionMatrix(),G.updateProjectionMatrix(),J.updateProjectionMatrix());let ot=J.parent,yt=b.cameras;W(b,ot);for(let Gt=0;Gt<yt.length;Gt++)W(yt[Gt],ot);yt.length===2?O(b,L,G):b.projectionMatrix.copy(L.projectionMatrix),it(J,b,ot)};function it(J,ot,yt){yt===null?J.matrix.copy(ot.matrixWorld):(J.matrix.copy(yt.matrixWorld),J.matrix.invert(),J.matrix.multiply(ot.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(ot.projectionMatrix),J.projectionMatrixInverse.copy(ot.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Ba*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return _.texture!==null};let ht=null;function pt(J,ot){if(h=ot.getViewerPose(c||a),x=ot,h!==null){let yt=h.views;p!==null&&(t.setRenderTargetFramebuffer(F,p.framebuffer),t.setRenderTarget(F));let Gt=!1;yt.length!==b.cameras.length&&(b.cameras.length=0,Gt=!0);for(let St=0;St<yt.length;St++){let ue=yt[St],Ct=null;if(p!==null)Ct=p.getViewport(ue);else{let Oe=u.getViewSubImage(d,ue);Ct=Oe.viewport,St===0&&(t.setRenderTargetTextures(F,Oe.colorTexture,d.ignoreDepthValues?void 0:Oe.depthStencilTexture),t.setRenderTarget(F))}let H=tt[St];H===void 0&&(H=new mn,H.layers.enable(St),H.viewport=new tn,tt[St]=H),H.matrix.fromArray(ue.transform.matrix),H.matrix.decompose(H.position,H.quaternion,H.scale),H.projectionMatrix.fromArray(ue.projectionMatrix),H.projectionMatrixInverse.copy(H.projectionMatrix).invert(),H.viewport.set(Ct.x,Ct.y,Ct.width,Ct.height),St===0&&(b.matrix.copy(H.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),Gt===!0&&b.cameras.push(H)}let At=s.enabledFeatures;if(At&&At.includes("depth-sensing")){let St=u.getDepthInformation(yt[0]);St&&St.isValid&&St.texture&&_.init(t,St,s.renderState)}}for(let yt=0;yt<y.length;yt++){let Gt=R[yt],At=y[yt];Gt!==null&&At!==void 0&&At.update(Gt,ot,c||a)}_.render(t,b),ht&&ht(J,ot),ot.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ot}),x=null}let Ht=new Lh;Ht.setAnimationLoop(pt),this.setAnimationLoop=function(J){ht=J},this.dispose=function(){}}},is=new ni,Lg=new Ue;function Dg(n,t){function e(g,m){g.matrixAutoUpdate===!0&&g.updateMatrix(),m.value.copy(g.matrix)}function i(g,m){m.color.getRGB(g.fogColor.value,Ih(n)),m.isFog?(g.fogNear.value=m.near,g.fogFar.value=m.far):m.isFogExp2&&(g.fogDensity.value=m.density)}function s(g,m,F,y,R){m.isMeshBasicMaterial||m.isMeshLambertMaterial?r(g,m):m.isMeshToonMaterial?(r(g,m),u(g,m)):m.isMeshPhongMaterial?(r(g,m),h(g,m)):m.isMeshStandardMaterial?(r(g,m),d(g,m),m.isMeshPhysicalMaterial&&p(g,m,R)):m.isMeshMatcapMaterial?(r(g,m),x(g,m)):m.isMeshDepthMaterial?r(g,m):m.isMeshDistanceMaterial?(r(g,m),_(g,m)):m.isMeshNormalMaterial?r(g,m):m.isLineBasicMaterial?(a(g,m),m.isLineDashedMaterial&&o(g,m)):m.isPointsMaterial?l(g,m,F,y):m.isSpriteMaterial?c(g,m):m.isShadowMaterial?(g.color.value.copy(m.color),g.opacity.value=m.opacity):m.isShaderMaterial&&(m.uniformsNeedUpdate=!1)}function r(g,m){g.opacity.value=m.opacity,m.color&&g.diffuse.value.copy(m.color),m.emissive&&g.emissive.value.copy(m.emissive).multiplyScalar(m.emissiveIntensity),m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.bumpMap&&(g.bumpMap.value=m.bumpMap,e(m.bumpMap,g.bumpMapTransform),g.bumpScale.value=m.bumpScale,m.side===bn&&(g.bumpScale.value*=-1)),m.normalMap&&(g.normalMap.value=m.normalMap,e(m.normalMap,g.normalMapTransform),g.normalScale.value.copy(m.normalScale),m.side===bn&&g.normalScale.value.negate()),m.displacementMap&&(g.displacementMap.value=m.displacementMap,e(m.displacementMap,g.displacementMapTransform),g.displacementScale.value=m.displacementScale,g.displacementBias.value=m.displacementBias),m.emissiveMap&&(g.emissiveMap.value=m.emissiveMap,e(m.emissiveMap,g.emissiveMapTransform)),m.specularMap&&(g.specularMap.value=m.specularMap,e(m.specularMap,g.specularMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest);let F=t.get(m),y=F.envMap,R=F.envMapRotation;if(y&&(g.envMap.value=y,is.copy(R),is.x*=-1,is.y*=-1,is.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(is.y*=-1,is.z*=-1),g.envMapRotation.value.setFromMatrix4(Lg.makeRotationFromEuler(is)),g.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=m.reflectivity,g.ior.value=m.ior,g.refractionRatio.value=m.refractionRatio),m.lightMap){g.lightMap.value=m.lightMap;let P=n._useLegacyLights===!0?Math.PI:1;g.lightMapIntensity.value=m.lightMapIntensity*P,e(m.lightMap,g.lightMapTransform)}m.aoMap&&(g.aoMap.value=m.aoMap,g.aoMapIntensity.value=m.aoMapIntensity,e(m.aoMap,g.aoMapTransform))}function a(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform))}function o(g,m){g.dashSize.value=m.dashSize,g.totalSize.value=m.dashSize+m.gapSize,g.scale.value=m.scale}function l(g,m,F,y){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.size.value=m.size*F,g.scale.value=y*.5,m.map&&(g.map.value=m.map,e(m.map,g.uvTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function c(g,m){g.diffuse.value.copy(m.color),g.opacity.value=m.opacity,g.rotation.value=m.rotation,m.map&&(g.map.value=m.map,e(m.map,g.mapTransform)),m.alphaMap&&(g.alphaMap.value=m.alphaMap,e(m.alphaMap,g.alphaMapTransform)),m.alphaTest>0&&(g.alphaTest.value=m.alphaTest)}function h(g,m){g.specular.value.copy(m.specular),g.shininess.value=Math.max(m.shininess,1e-4)}function u(g,m){m.gradientMap&&(g.gradientMap.value=m.gradientMap)}function d(g,m){g.metalness.value=m.metalness,m.metalnessMap&&(g.metalnessMap.value=m.metalnessMap,e(m.metalnessMap,g.metalnessMapTransform)),g.roughness.value=m.roughness,m.roughnessMap&&(g.roughnessMap.value=m.roughnessMap,e(m.roughnessMap,g.roughnessMapTransform)),t.get(m).envMap&&(g.envMapIntensity.value=m.envMapIntensity)}function p(g,m,F){g.ior.value=m.ior,m.sheen>0&&(g.sheenColor.value.copy(m.sheenColor).multiplyScalar(m.sheen),g.sheenRoughness.value=m.sheenRoughness,m.sheenColorMap&&(g.sheenColorMap.value=m.sheenColorMap,e(m.sheenColorMap,g.sheenColorMapTransform)),m.sheenRoughnessMap&&(g.sheenRoughnessMap.value=m.sheenRoughnessMap,e(m.sheenRoughnessMap,g.sheenRoughnessMapTransform))),m.clearcoat>0&&(g.clearcoat.value=m.clearcoat,g.clearcoatRoughness.value=m.clearcoatRoughness,m.clearcoatMap&&(g.clearcoatMap.value=m.clearcoatMap,e(m.clearcoatMap,g.clearcoatMapTransform)),m.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=m.clearcoatRoughnessMap,e(m.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),m.clearcoatNormalMap&&(g.clearcoatNormalMap.value=m.clearcoatNormalMap,e(m.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(m.clearcoatNormalScale),m.side===bn&&g.clearcoatNormalScale.value.negate())),m.iridescence>0&&(g.iridescence.value=m.iridescence,g.iridescenceIOR.value=m.iridescenceIOR,g.iridescenceThicknessMinimum.value=m.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=m.iridescenceThicknessRange[1],m.iridescenceMap&&(g.iridescenceMap.value=m.iridescenceMap,e(m.iridescenceMap,g.iridescenceMapTransform)),m.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=m.iridescenceThicknessMap,e(m.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),m.transmission>0&&(g.transmission.value=m.transmission,g.transmissionSamplerMap.value=F.texture,g.transmissionSamplerSize.value.set(F.width,F.height),m.transmissionMap&&(g.transmissionMap.value=m.transmissionMap,e(m.transmissionMap,g.transmissionMapTransform)),g.thickness.value=m.thickness,m.thicknessMap&&(g.thicknessMap.value=m.thicknessMap,e(m.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=m.attenuationDistance,g.attenuationColor.value.copy(m.attenuationColor)),m.anisotropy>0&&(g.anisotropyVector.value.set(m.anisotropy*Math.cos(m.anisotropyRotation),m.anisotropy*Math.sin(m.anisotropyRotation)),m.anisotropyMap&&(g.anisotropyMap.value=m.anisotropyMap,e(m.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=m.specularIntensity,g.specularColor.value.copy(m.specularColor),m.specularColorMap&&(g.specularColorMap.value=m.specularColorMap,e(m.specularColorMap,g.specularColorMapTransform)),m.specularIntensityMap&&(g.specularIntensityMap.value=m.specularIntensityMap,e(m.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,m){m.matcap&&(g.matcap.value=m.matcap)}function _(g,m){let F=t.get(m).light;g.referencePosition.value.setFromMatrixPosition(F.matrixWorld),g.nearDistance.value=F.shadow.camera.near,g.farDistance.value=F.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:s}}function zg(n,t,e,i){let s={},r={},a=[],o=e.isWebGL2?n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(F,y){let R=y.program;i.uniformBlockBinding(F,R)}function c(F,y){let R=s[F.id];R===void 0&&(x(F),R=h(F),s[F.id]=R,F.addEventListener("dispose",g));let P=y.program;i.updateUBOMapping(F,P);let D=t.render.frame;r[F.id]!==D&&(d(F),r[F.id]=D)}function h(F){let y=u();F.__bindingPointIndex=y;let R=n.createBuffer(),P=F.__size,D=F.usage;return n.bindBuffer(n.UNIFORM_BUFFER,R),n.bufferData(n.UNIFORM_BUFFER,P,D),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,y,R),R}function u(){for(let F=0;F<o;F++)if(a.indexOf(F)===-1)return a.push(F),F;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(F){let y=s[F.id],R=F.uniforms,P=F.__cache;n.bindBuffer(n.UNIFORM_BUFFER,y);for(let D=0,L=R.length;D<L;D++){let G=Array.isArray(R[D])?R[D]:[R[D]];for(let tt=0,b=G.length;tt<b;tt++){let T=G[tt];if(p(T,D,tt,P)===!0){let nt=T.__offset,st=Array.isArray(T.value)?T.value:[T.value],N=0;for(let X=0;X<st.length;X++){let $=st[X],Q=_($);typeof $=="number"||typeof $=="boolean"?(T.__data[0]=$,n.bufferSubData(n.UNIFORM_BUFFER,nt+N,T.__data)):$.isMatrix3?(T.__data[0]=$.elements[0],T.__data[1]=$.elements[1],T.__data[2]=$.elements[2],T.__data[3]=0,T.__data[4]=$.elements[3],T.__data[5]=$.elements[4],T.__data[6]=$.elements[5],T.__data[7]=0,T.__data[8]=$.elements[6],T.__data[9]=$.elements[7],T.__data[10]=$.elements[8],T.__data[11]=0):($.toArray(T.__data,N),N+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,nt,T.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function p(F,y,R,P){let D=F.value,L=y+"_"+R;if(P[L]===void 0)return typeof D=="number"||typeof D=="boolean"?P[L]=D:P[L]=D.clone(),!0;{let G=P[L];if(typeof D=="number"||typeof D=="boolean"){if(G!==D)return P[L]=D,!0}else if(G.equals(D)===!1)return G.copy(D),!0}return!1}function x(F){let y=F.uniforms,R=0,P=16;for(let L=0,G=y.length;L<G;L++){let tt=Array.isArray(y[L])?y[L]:[y[L]];for(let b=0,T=tt.length;b<T;b++){let nt=tt[b],st=Array.isArray(nt.value)?nt.value:[nt.value];for(let N=0,X=st.length;N<X;N++){let $=st[N],Q=_($),O=R%P;O!==0&&P-O<Q.boundary&&(R+=P-O),nt.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),nt.__offset=R,R+=Q.storage}}}let D=R%P;return D>0&&(R+=P-D),F.__size=R,F.__cache={},this}function _(F){let y={boundary:0,storage:0};return typeof F=="number"||typeof F=="boolean"?(y.boundary=4,y.storage=4):F.isVector2?(y.boundary=8,y.storage=8):F.isVector3||F.isColor?(y.boundary=16,y.storage=12):F.isVector4?(y.boundary=16,y.storage=16):F.isMatrix3?(y.boundary=48,y.storage=48):F.isMatrix4?(y.boundary=64,y.storage=64):F.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",F),y}function g(F){let y=F.target;y.removeEventListener("dispose",g);let R=a.indexOf(y.__bindingPointIndex);a.splice(R,1),n.deleteBuffer(s[y.id]),delete s[y.id],delete r[y.id]}function m(){for(let F in s)n.deleteBuffer(s[F]);a=[],s={},r={}}return{bind:l,update:c,dispose:m}}var Qs=class{constructor(t={}){let{canvas:e=Of(),context:i=null,depth:s=!0,stencil:r=!0,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1}=t;this.isWebGLRenderer=!0;let d;i!==null?d=i.getContextAttributes().alpha:d=a;let p=new Uint32Array(4),x=new Int32Array(4),_=null,g=null,m=[],F=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=sn,this._useLegacyLights=!1,this.toneMapping=Hi,this.toneMappingExposure=1;let y=this,R=!1,P=0,D=0,L=null,G=-1,tt=null,b=new tn,T=new tn,nt=null,st=new Kt(0),N=0,X=e.width,$=e.height,Q=1,O=null,W=null,it=new tn(0,0,X,$),ht=new tn(0,0,X,$),pt=!1,Ht=new Ar,J=!1,ot=!1,yt=null,Gt=new Ue,At=new qt,St=new B,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ct(){return L===null?Q:1}let H=i;function Oe(E,k){for(let q=0;q<E.length;q++){let Z=E[q],V=e.getContext(Z,k);if(V!==null)return V}return null}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${ml}`),e.addEventListener("webglcontextlost",_e,!1),e.addEventListener("webglcontextrestored",U,!1),e.addEventListener("webglcontextcreationerror",gt,!1),H===null){let k=["webgl2","webgl","experimental-webgl"];if(y.isWebGL1Renderer===!0&&k.shift(),H=Oe(k,E),H===null)throw Oe(k)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext!="undefined"&&H instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),H.getShaderPrecisionFormat===void 0&&(H.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Ft,Zt,Bt,ce,Ot,Qt,Ee,I,v,K,et,at,rt,Jt,kt,dt,xt,te,ft,Le,ne,Pt,Mt,lt;function wt(){Ft=new Km(H),Zt=new Xm(H,Ft,t),Ft.init(Zt),Pt=new Rg(H,Ft,Zt),Bt=new Tg(H,Ft,Zt),ce=new t0(H),Ot=new mg,Qt=new Cg(H,Ft,Bt,Ot,Zt,Pt,ce),Ee=new qm(y),I=new $m(y),v=new od(H,Zt),Mt=new Gm(H,Ft,v,Zt),K=new jm(H,v,ce,Mt),et=new s0(H,K,v,ce),ft=new i0(H,Zt,Qt),dt=new Ym(Ot),at=new pg(y,Ee,I,Ft,Zt,Mt,dt),rt=new Dg(y,Ot),Jt=new xg,kt=new bg(Ft,Zt),te=new Vm(y,Ee,I,Bt,et,d,l),xt=new Ag(y,et,Zt),lt=new zg(H,ce,Zt,Bt),Le=new Wm(H,Ft,ce,Zt),ne=new Qm(H,Ft,ce,Zt),ce.programs=at.programs,y.capabilities=Zt,y.extensions=Ft,y.properties=Ot,y.renderLists=Jt,y.shadowMap=xt,y.state=Bt,y.info=ce}wt();let Nt=new tl(y,H);this.xr=Nt,this.getContext=function(){return H},this.getContextAttributes=function(){return H.getContextAttributes()},this.forceContextLoss=function(){let E=Ft.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=Ft.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return Q},this.setPixelRatio=function(E){E!==void 0&&(Q=E,this.setSize(X,$,!1))},this.getSize=function(E){return E.set(X,$)},this.setSize=function(E,k,q=!0){if(Nt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=E,$=k,e.width=Math.floor(E*Q),e.height=Math.floor(k*Q),q===!0&&(e.style.width=E+"px",e.style.height=k+"px"),this.setViewport(0,0,E,k)},this.getDrawingBufferSize=function(E){return E.set(X*Q,$*Q).floor()},this.setDrawingBufferSize=function(E,k,q){X=E,$=k,Q=q,e.width=Math.floor(E*q),e.height=Math.floor(k*q),this.setViewport(0,0,E,k)},this.getCurrentViewport=function(E){return E.copy(b)},this.getViewport=function(E){return E.copy(it)},this.setViewport=function(E,k,q,Z){E.isVector4?it.set(E.x,E.y,E.z,E.w):it.set(E,k,q,Z),Bt.viewport(b.copy(it).multiplyScalar(Q).round())},this.getScissor=function(E){return E.copy(ht)},this.setScissor=function(E,k,q,Z){E.isVector4?ht.set(E.x,E.y,E.z,E.w):ht.set(E,k,q,Z),Bt.scissor(T.copy(ht).multiplyScalar(Q).round())},this.getScissorTest=function(){return pt},this.setScissorTest=function(E){Bt.setScissorTest(pt=E)},this.setOpaqueSort=function(E){O=E},this.setTransparentSort=function(E){W=E},this.getClearColor=function(E){return E.copy(te.getClearColor())},this.setClearColor=function(){te.setClearColor.apply(te,arguments)},this.getClearAlpha=function(){return te.getClearAlpha()},this.setClearAlpha=function(){te.setClearAlpha.apply(te,arguments)},this.clear=function(E=!0,k=!0,q=!0){let Z=0;if(E){let V=!1;if(L!==null){let vt=L.texture.format;V=vt===wh||vt===Eh||vt===bh}if(V){let vt=L.texture.type,Et=vt===Vi||vt===Oi||vt===_l||vt===cs||vt===Mh||vt===Sh,Dt=te.getClearColor(),zt=te.getClearAlpha(),Vt=Dt.r,Wt=Dt.g,$t=Dt.b;Et?(p[0]=Vt,p[1]=Wt,p[2]=$t,p[3]=zt,H.clearBufferuiv(H.COLOR,0,p)):(x[0]=Vt,x[1]=Wt,x[2]=$t,x[3]=zt,H.clearBufferiv(H.COLOR,0,x))}else Z|=H.COLOR_BUFFER_BIT}k&&(Z|=H.DEPTH_BUFFER_BIT),q&&(Z|=H.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),H.clear(Z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",_e,!1),e.removeEventListener("webglcontextrestored",U,!1),e.removeEventListener("webglcontextcreationerror",gt,!1),Jt.dispose(),kt.dispose(),Ot.dispose(),Ee.dispose(),I.dispose(),et.dispose(),Mt.dispose(),lt.dispose(),at.dispose(),Nt.dispose(),Nt.removeEventListener("sessionstart",_n),Nt.removeEventListener("sessionend",me),yt&&(yt.dispose(),yt=null),$e.stop()};function _e(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),R=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),R=!1;let E=ce.autoReset,k=xt.enabled,q=xt.autoUpdate,Z=xt.needsUpdate,V=xt.type;wt(),ce.autoReset=E,xt.enabled=k,xt.autoUpdate=q,xt.needsUpdate=Z,xt.type=V}function gt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Y(E){let k=E.target;k.removeEventListener("dispose",Y),ct(k)}function ct(E){_t(E),Ot.remove(E)}function _t(E){let k=Ot.get(E).programs;k!==void 0&&(k.forEach(function(q){at.releaseProgram(q)}),E.isShaderMaterial&&at.releaseShaderCache(E))}this.renderBufferDirect=function(E,k,q,Z,V,vt){k===null&&(k=ue);let Et=V.isMesh&&V.matrixWorld.determinant()<0,Dt=yn(E,k,q,Z,V);Bt.setMaterial(Z,Et);let zt=q.index,Vt=1;if(Z.wireframe===!0){if(zt=K.getWireframeAttribute(q),zt===void 0)return;Vt=2}let Wt=q.drawRange,$t=q.attributes.position,ve=Wt.start*Vt,Ke=(Wt.start+Wt.count)*Vt;vt!==null&&(ve=Math.max(ve,vt.start*Vt),Ke=Math.min(Ke,(vt.start+vt.count)*Vt)),zt!==null?(ve=Math.max(ve,0),Ke=Math.min(Ke,zt.count)):$t!=null&&(ve=Math.max(ve,0),Ke=Math.min(Ke,$t.count));let ke=Ke-ve;if(ke<0||ke===1/0)return;Mt.setup(V,Z,Dt,q,zt);let zn,Fe=Le;if(zt!==null&&(zn=v.get(zt),Fe=ne,Fe.setIndex(zn)),V.isMesh)Z.wireframe===!0?(Bt.setLineWidth(Z.wireframeLinewidth*Ct()),Fe.setMode(H.LINES)):Fe.setMode(H.TRIANGLES);else if(V.isLine){let Xt=Z.linewidth;Xt===void 0&&(Xt=1),Bt.setLineWidth(Xt*Ct()),V.isLineSegments?Fe.setMode(H.LINES):V.isLineLoop?Fe.setMode(H.LINE_LOOP):Fe.setMode(H.LINE_STRIP)}else V.isPoints?Fe.setMode(H.POINTS):V.isSprite&&Fe.setMode(H.TRIANGLES);if(V.isBatchedMesh)Fe.renderMultiDraw(V._multiDrawStarts,V._multiDrawCounts,V._multiDrawCount);else if(V.isInstancedMesh)Fe.renderInstances(ve,ke,V.count);else if(q.isInstancedBufferGeometry){let Xt=q._maxInstanceCount!==void 0?q._maxInstanceCount:1/0,ui=Math.min(q.instanceCount,Xt);Fe.renderInstances(ve,ke,ui)}else Fe.render(ve,ke)};function oe(E,k,q){E.transparent===!0&&E.side===yi&&E.forceSinglePass===!1?(E.side=bn,E.needsUpdate=!0,hi(E,k,q),E.side=Wi,E.needsUpdate=!0,hi(E,k,q),E.side=yi):hi(E,k,q)}this.compile=function(E,k,q=null){q===null&&(q=E),g=kt.get(q),g.init(),F.push(g),q.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),E!==q&&E.traverseVisible(function(V){V.isLight&&V.layers.test(k.layers)&&(g.pushLight(V),V.castShadow&&g.pushShadow(V))}),g.setupLights(y._useLegacyLights);let Z=new Set;return E.traverse(function(V){let vt=V.material;if(vt)if(Array.isArray(vt))for(let Et=0;Et<vt.length;Et++){let Dt=vt[Et];oe(Dt,q,V),Z.add(Dt)}else oe(vt,q,V),Z.add(vt)}),F.pop(),g=null,Z},this.compileAsync=function(E,k,q=null){let Z=this.compile(E,k,q);return new Promise(V=>{function vt(){if(Z.forEach(function(Et){Ot.get(Et).currentProgram.isReady()&&Z.delete(Et)}),Z.size===0){V(E);return}setTimeout(vt,10)}Ft.get("KHR_parallel_shader_compile")!==null?vt():setTimeout(vt,10)})};let ye=null;function We(E){ye&&ye(E)}function _n(){$e.stop()}function me(){$e.start()}let $e=new Lh;$e.setAnimationLoop(We),typeof self!="undefined"&&$e.setContext(self),this.setAnimationLoop=function(E){ye=E,Nt.setAnimationLoop(E),E===null?$e.stop():$e.start()},Nt.addEventListener("sessionstart",_n),Nt.addEventListener("sessionend",me),this.render=function(E,k){if(k!==void 0&&k.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(R===!0)return;E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),k.parent===null&&k.matrixWorldAutoUpdate===!0&&k.updateMatrixWorld(),Nt.enabled===!0&&Nt.isPresenting===!0&&(Nt.cameraAutoUpdate===!0&&Nt.updateCamera(k),k=Nt.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,k,L),g=kt.get(E,F.length),g.init(),F.push(g),Gt.multiplyMatrices(k.projectionMatrix,k.matrixWorldInverse),Ht.setFromProjectionMatrix(Gt),ot=this.localClippingEnabled,J=dt.init(this.clippingPlanes,ot),_=Jt.get(E,m.length),_.init(),m.push(_),on(E,k,0,y.sortObjects),_.finish(),y.sortObjects===!0&&_.sort(O,W),this.info.render.frame++,J===!0&&dt.beginShadows();let q=g.state.shadowsArray;if(xt.render(q,E,k),J===!0&&dt.endShadows(),this.info.autoReset===!0&&this.info.reset(),(Nt.enabled===!1||Nt.isPresenting===!1||Nt.hasDepthSensing()===!1)&&te.render(_,E),g.setupLights(y._useLegacyLights),k.isArrayCamera){let Z=k.cameras;for(let V=0,vt=Z.length;V<vt;V++){let Et=Z[V];pe(_,E,Et,Et.viewport)}}else pe(_,E,k);L!==null&&(Qt.updateMultisampleRenderTarget(L),Qt.updateRenderTargetMipmap(L)),E.isScene===!0&&E.onAfterRender(y,E,k),Mt.resetDefaultState(),G=-1,tt=null,F.pop(),F.length>0?g=F[F.length-1]:g=null,m.pop(),m.length>0?_=m[m.length-1]:_=null};function on(E,k,q,Z){if(E.visible===!1)return;if(E.layers.test(k.layers)){if(E.isGroup)q=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(k);else if(E.isLight)g.pushLight(E),E.castShadow&&g.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||Ht.intersectsSprite(E)){Z&&St.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Gt);let Et=et.update(E),Dt=E.material;Dt.visible&&_.push(E,Et,Dt,q,St.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||Ht.intersectsObject(E))){let Et=et.update(E),Dt=E.material;if(Z&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),St.copy(E.boundingSphere.center)):(Et.boundingSphere===null&&Et.computeBoundingSphere(),St.copy(Et.boundingSphere.center)),St.applyMatrix4(E.matrixWorld).applyMatrix4(Gt)),Array.isArray(Dt)){let zt=Et.groups;for(let Vt=0,Wt=zt.length;Vt<Wt;Vt++){let $t=zt[Vt],ve=Dt[$t.materialIndex];ve&&ve.visible&&_.push(E,Et,ve,q,St.z,$t)}}else Dt.visible&&_.push(E,Et,Dt,q,St.z,null)}}let vt=E.children;for(let Et=0,Dt=vt.length;Et<Dt;Et++)on(vt[Et],k,q,Z)}function pe(E,k,q,Z){let V=E.opaque,vt=E.transmissive,Et=E.transparent;g.setupLightsView(q),J===!0&&dt.setGlobalState(y.clippingPlanes,q),vt.length>0&&Go(V,vt,k,q),Z&&Bt.viewport(b.copy(Z)),V.length>0&&kn(V,k,q),vt.length>0&&kn(vt,k,q),Et.length>0&&kn(Et,k,q),Bt.buffers.depth.setTest(!0),Bt.buffers.depth.setMask(!0),Bt.buffers.color.setMask(!0),Bt.setPolygonOffset(!1)}function Go(E,k,q,Z){if((q.isScene===!0?q.overrideMaterial:null)!==null)return;let vt=Zt.isWebGL2;yt===null&&(yt=new Si(1,1,{generateMipmaps:!0,type:Ft.has("EXT_color_buffer_half_float")?br:Vi,minFilter:as,samples:vt?4:0})),y.getDrawingBufferSize(At),vt?yt.setSize(At.x,At.y):yt.setSize(Oa(At.x),Oa(At.y));let Et=y.getRenderTarget();y.setRenderTarget(yt),y.getClearColor(st),N=y.getClearAlpha(),N<1&&y.setClearColor(16777215,.5),y.clear();let Dt=y.toneMapping;y.toneMapping=Hi,kn(E,q,Z),Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt);let zt=!1;for(let Vt=0,Wt=k.length;Vt<Wt;Vt++){let $t=k[Vt],ve=$t.object,Ke=$t.geometry,ke=$t.material,zn=$t.group;if(ke.side===yi&&ve.layers.test(Z.layers)){let Fe=ke.side;ke.side=bn,ke.needsUpdate=!0,vs(ve,q,Z,Ke,ke,zn),ke.side=Fe,ke.needsUpdate=!0,zt=!0}}zt===!0&&(Qt.updateMultisampleRenderTarget(yt),Qt.updateRenderTargetMipmap(yt)),y.setRenderTarget(Et),y.setClearColor(st,N),y.toneMapping=Dt}function kn(E,k,q){let Z=k.isScene===!0?k.overrideMaterial:null;for(let V=0,vt=E.length;V<vt;V++){let Et=E[V],Dt=Et.object,zt=Et.geometry,Vt=Z===null?Et.material:Z,Wt=Et.group;Dt.layers.test(q.layers)&&vs(Dt,k,q,zt,Vt,Wt)}}function vs(E,k,q,Z,V,vt){E.onBeforeRender(y,k,q,Z,V,vt),E.modelViewMatrix.multiplyMatrices(q.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),V.onBeforeRender(y,k,q,Z,E,vt),V.transparent===!0&&V.side===yi&&V.forceSinglePass===!1?(V.side=bn,V.needsUpdate=!0,y.renderBufferDirect(q,k,Z,V,E,vt),V.side=Wi,V.needsUpdate=!0,y.renderBufferDirect(q,k,Z,V,E,vt),V.side=yi):y.renderBufferDirect(q,k,Z,V,E,vt),E.onAfterRender(y,k,q,Z,V,vt)}function hi(E,k,q){k.isScene!==!0&&(k=ue);let Z=Ot.get(E),V=g.state.lights,vt=g.state.shadowsArray,Et=V.state.version,Dt=at.getParameters(E,V.state,vt,k,q),zt=at.getProgramCacheKey(Dt),Vt=Z.programs;Z.environment=E.isMeshStandardMaterial?k.environment:null,Z.fog=k.fog,Z.envMap=(E.isMeshStandardMaterial?I:Ee).get(E.envMap||Z.environment),Z.envMapRotation=Z.environment!==null&&E.envMap===null?k.environmentRotation:E.envMapRotation,Vt===void 0&&(E.addEventListener("dispose",Y),Vt=new Map,Z.programs=Vt);let Wt=Vt.get(zt);if(Wt!==void 0){if(Z.currentProgram===Wt&&Z.lightsStateVersion===Et)return Ms(E,Dt),Wt}else Dt.uniforms=at.getUniforms(E),E.onBuild(q,Dt,y),E.onBeforeCompile(Dt,y),Wt=at.acquireProgram(Dt,zt),Vt.set(zt,Wt),Z.uniforms=Dt.uniforms;let $t=Z.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&($t.clippingPlanes=dt.uniform),Ms(E,Dt),Z.needsLights=ge(E),Z.lightsStateVersion=Et,Z.needsLights&&($t.ambientLightColor.value=V.state.ambient,$t.lightProbe.value=V.state.probe,$t.directionalLights.value=V.state.directional,$t.directionalLightShadows.value=V.state.directionalShadow,$t.spotLights.value=V.state.spot,$t.spotLightShadows.value=V.state.spotShadow,$t.rectAreaLights.value=V.state.rectArea,$t.ltc_1.value=V.state.rectAreaLTC1,$t.ltc_2.value=V.state.rectAreaLTC2,$t.pointLights.value=V.state.point,$t.pointLightShadows.value=V.state.pointShadow,$t.hemisphereLights.value=V.state.hemi,$t.directionalShadowMap.value=V.state.directionalShadowMap,$t.directionalShadowMatrix.value=V.state.directionalShadowMatrix,$t.spotShadowMap.value=V.state.spotShadowMap,$t.spotLightMatrix.value=V.state.spotLightMatrix,$t.spotLightMap.value=V.state.spotLightMap,$t.pointShadowMap.value=V.state.pointShadowMap,$t.pointShadowMatrix.value=V.state.pointShadowMatrix),Z.currentProgram=Wt,Z.uniformsList=null,Wt}function Ci(E){if(E.uniformsList===null){let k=E.currentProgram.getUniforms();E.uniformsList=qs.seqWithValue(k.seq,E.uniforms)}return E.uniformsList}function Ms(E,k){let q=Ot.get(E);q.outputColorSpace=k.outputColorSpace,q.batching=k.batching,q.instancing=k.instancing,q.instancingColor=k.instancingColor,q.instancingMorph=k.instancingMorph,q.skinning=k.skinning,q.morphTargets=k.morphTargets,q.morphNormals=k.morphNormals,q.morphColors=k.morphColors,q.morphTargetsCount=k.morphTargetsCount,q.numClippingPlanes=k.numClippingPlanes,q.numIntersection=k.numClipIntersection,q.vertexAlphas=k.vertexAlphas,q.vertexTangents=k.vertexTangents,q.toneMapping=k.toneMapping}function yn(E,k,q,Z,V){k.isScene!==!0&&(k=ue),Qt.resetTextureUnits();let vt=k.fog,Et=Z.isMeshStandardMaterial?k.environment:null,Dt=L===null?y.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:Zi,zt=(Z.isMeshStandardMaterial?I:Ee).get(Z.envMap||Et),Vt=Z.vertexColors===!0&&!!q.attributes.color&&q.attributes.color.itemSize===4,Wt=!!q.attributes.tangent&&(!!Z.normalMap||Z.anisotropy>0),$t=!!q.morphAttributes.position,ve=!!q.morphAttributes.normal,Ke=!!q.morphAttributes.color,ke=Hi;Z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(ke=y.toneMapping);let zn=q.morphAttributes.position||q.morphAttributes.normal||q.morphAttributes.color,Fe=zn!==void 0?zn.length:0,Xt=Ot.get(Z),ui=g.state.lights;if(J===!0&&(ot===!0||E!==tt)){let vn=E===tt&&Z.id===G;dt.setState(Z,E,vn)}let Ae=!1;Z.version===Xt.__version?(Xt.needsLights&&Xt.lightsStateVersion!==ui.state.version||Xt.outputColorSpace!==Dt||V.isBatchedMesh&&Xt.batching===!1||!V.isBatchedMesh&&Xt.batching===!0||V.isInstancedMesh&&Xt.instancing===!1||!V.isInstancedMesh&&Xt.instancing===!0||V.isSkinnedMesh&&Xt.skinning===!1||!V.isSkinnedMesh&&Xt.skinning===!0||V.isInstancedMesh&&Xt.instancingColor===!0&&V.instanceColor===null||V.isInstancedMesh&&Xt.instancingColor===!1&&V.instanceColor!==null||V.isInstancedMesh&&Xt.instancingMorph===!0&&V.morphTexture===null||V.isInstancedMesh&&Xt.instancingMorph===!1&&V.morphTexture!==null||Xt.envMap!==zt||Z.fog===!0&&Xt.fog!==vt||Xt.numClippingPlanes!==void 0&&(Xt.numClippingPlanes!==dt.numPlanes||Xt.numIntersection!==dt.numIntersection)||Xt.vertexAlphas!==Vt||Xt.vertexTangents!==Wt||Xt.morphTargets!==$t||Xt.morphNormals!==ve||Xt.morphColors!==Ke||Xt.toneMapping!==ke||Zt.isWebGL2===!0&&Xt.morphTargetsCount!==Fe)&&(Ae=!0):(Ae=!0,Xt.__version=Z.version);let Tn=Xt.currentProgram;Ae===!0&&(Tn=hi(Z,k,V));let fr=!1,Ri=!1,Ss=!1,je=Tn.getUniforms(),Nn=Xt.uniforms;if(Bt.useProgram(Tn.program)&&(fr=!0,Ri=!0,Ss=!0),Z.id!==G&&(G=Z.id,Ri=!0),fr||tt!==E){je.setValue(H,"projectionMatrix",E.projectionMatrix),je.setValue(H,"viewMatrix",E.matrixWorldInverse);let vn=je.map.cameraPosition;vn!==void 0&&vn.setValue(H,St.setFromMatrixPosition(E.matrixWorld)),Zt.logarithmicDepthBuffer&&je.setValue(H,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(Z.isMeshPhongMaterial||Z.isMeshToonMaterial||Z.isMeshLambertMaterial||Z.isMeshBasicMaterial||Z.isMeshStandardMaterial||Z.isShaderMaterial)&&je.setValue(H,"isOrthographic",E.isOrthographicCamera===!0),tt!==E&&(tt=E,Ri=!0,Ss=!0)}if(V.isSkinnedMesh){je.setOptional(H,V,"bindMatrix"),je.setOptional(H,V,"bindMatrixInverse");let vn=V.skeleton;vn&&(Zt.floatVertexTextures?(vn.boneTexture===null&&vn.computeBoneTexture(),je.setValue(H,"boneTexture",vn.boneTexture,Qt)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}V.isBatchedMesh&&(je.setOptional(H,V,"batchingTexture"),je.setValue(H,"batchingTexture",V._matricesTexture,Qt));let dr=q.morphAttributes;if((dr.position!==void 0||dr.normal!==void 0||dr.color!==void 0&&Zt.isWebGL2===!0)&&ft.update(V,q,Tn),(Ri||Xt.receiveShadow!==V.receiveShadow)&&(Xt.receiveShadow=V.receiveShadow,je.setValue(H,"receiveShadow",V.receiveShadow)),Z.isMeshGouraudMaterial&&Z.envMap!==null&&(Nn.envMap.value=zt,Nn.flipEnvMap.value=zt.isCubeTexture&&zt.isRenderTargetTexture===!1?-1:1),Ri&&(je.setValue(H,"toneMappingExposure",y.toneMappingExposure),Xt.needsLights&&Wo(Nn,Ss),vt&&Z.fog===!0&&rt.refreshFogUniforms(Nn,vt),rt.refreshMaterialUniforms(Nn,Z,Q,$,yt),qs.upload(H,Ci(Xt),Nn,Qt)),Z.isShaderMaterial&&Z.uniformsNeedUpdate===!0&&(qs.upload(H,Ci(Xt),Nn,Qt),Z.uniformsNeedUpdate=!1),Z.isSpriteMaterial&&je.setValue(H,"center",V.center),je.setValue(H,"modelViewMatrix",V.modelViewMatrix),je.setValue(H,"normalMatrix",V.normalMatrix),je.setValue(H,"modelMatrix",V.matrixWorld),Z.isShaderMaterial||Z.isRawShaderMaterial){let vn=Z.uniformsGroups;for(let Fi=0,Xo=vn.length;Fi<Xo;Fi++)if(Zt.isWebGL2){let fi=vn[Fi];lt.update(fi,Tn),lt.bind(fi,Tn)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return Tn}function Wo(E,k){E.ambientLightColor.needsUpdate=k,E.lightProbe.needsUpdate=k,E.directionalLights.needsUpdate=k,E.directionalLightShadows.needsUpdate=k,E.pointLights.needsUpdate=k,E.pointLightShadows.needsUpdate=k,E.spotLights.needsUpdate=k,E.spotLightShadows.needsUpdate=k,E.rectAreaLights.needsUpdate=k,E.hemisphereLights.needsUpdate=k}function ge(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return P},this.getActiveMipmapLevel=function(){return D},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(E,k,q){Ot.get(E.texture).__webglTexture=k,Ot.get(E.depthTexture).__webglTexture=q;let Z=Ot.get(E);Z.__hasExternalTextures=!0,Z.__autoAllocateDepthBuffer=q===void 0,Z.__autoAllocateDepthBuffer||Ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),Z.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,k){let q=Ot.get(E);q.__webglFramebuffer=k,q.__useDefaultFramebuffer=k===void 0},this.setRenderTarget=function(E,k=0,q=0){L=E,P=k,D=q;let Z=!0,V=null,vt=!1,Et=!1;if(E){let zt=Ot.get(E);zt.__useDefaultFramebuffer!==void 0?(Bt.bindFramebuffer(H.FRAMEBUFFER,null),Z=!1):zt.__webglFramebuffer===void 0?Qt.setupRenderTarget(E):zt.__hasExternalTextures&&Qt.rebindTextures(E,Ot.get(E.texture).__webglTexture,Ot.get(E.depthTexture).__webglTexture);let Vt=E.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(Et=!0);let Wt=Ot.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Wt[k])?V=Wt[k][q]:V=Wt[k],vt=!0):Zt.isWebGL2&&E.samples>0&&Qt.useMultisampledRTT(E)===!1?V=Ot.get(E).__webglMultisampledFramebuffer:Array.isArray(Wt)?V=Wt[q]:V=Wt,b.copy(E.viewport),T.copy(E.scissor),nt=E.scissorTest}else b.copy(it).multiplyScalar(Q).floor(),T.copy(ht).multiplyScalar(Q).floor(),nt=pt;if(Bt.bindFramebuffer(H.FRAMEBUFFER,V)&&Zt.drawBuffers&&Z&&Bt.drawBuffers(E,V),Bt.viewport(b),Bt.scissor(T),Bt.setScissorTest(nt),vt){let zt=Ot.get(E.texture);H.framebufferTexture2D(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,H.TEXTURE_CUBE_MAP_POSITIVE_X+k,zt.__webglTexture,q)}else if(Et){let zt=Ot.get(E.texture),Vt=k||0;H.framebufferTextureLayer(H.FRAMEBUFFER,H.COLOR_ATTACHMENT0,zt.__webglTexture,q||0,Vt)}G=-1},this.readRenderTargetPixels=function(E,k,q,Z,V,vt,Et){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Dt=Ot.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&Et!==void 0&&(Dt=Dt[Et]),Dt){Bt.bindFramebuffer(H.FRAMEBUFFER,Dt);try{let zt=E.texture,Vt=zt.format,Wt=zt.type;if(Vt!==qn&&Pt.convert(Vt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let $t=Wt===br&&(Ft.has("EXT_color_buffer_half_float")||Zt.isWebGL2&&Ft.has("EXT_color_buffer_float"));if(Wt!==Vi&&Pt.convert(Wt)!==H.getParameter(H.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Wt===vi&&(Zt.isWebGL2||Ft.has("OES_texture_float")||Ft.has("WEBGL_color_buffer_float")))&&!$t){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}k>=0&&k<=E.width-Z&&q>=0&&q<=E.height-V&&H.readPixels(k,q,Z,V,Pt.convert(Vt),Pt.convert(Wt),vt)}finally{let zt=L!==null?Ot.get(L).__webglFramebuffer:null;Bt.bindFramebuffer(H.FRAMEBUFFER,zt)}}},this.copyFramebufferToTexture=function(E,k,q=0){let Z=Math.pow(2,-q),V=Math.floor(k.image.width*Z),vt=Math.floor(k.image.height*Z);Qt.setTexture2D(k,0),H.copyTexSubImage2D(H.TEXTURE_2D,q,0,0,E.x,E.y,V,vt),Bt.unbindTexture()},this.copyTextureToTexture=function(E,k,q,Z=0){let V=k.image.width,vt=k.image.height,Et=Pt.convert(q.format),Dt=Pt.convert(q.type);Qt.setTexture2D(q,0),H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,q.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,q.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,q.unpackAlignment),k.isDataTexture?H.texSubImage2D(H.TEXTURE_2D,Z,E.x,E.y,V,vt,Et,Dt,k.image.data):k.isCompressedTexture?H.compressedTexSubImage2D(H.TEXTURE_2D,Z,E.x,E.y,k.mipmaps[0].width,k.mipmaps[0].height,Et,k.mipmaps[0].data):H.texSubImage2D(H.TEXTURE_2D,Z,E.x,E.y,Et,Dt,k.image),Z===0&&q.generateMipmaps&&H.generateMipmap(H.TEXTURE_2D),Bt.unbindTexture()},this.copyTextureToTexture3D=function(E,k,q,Z,V=0){if(y.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let vt=Math.round(E.max.x-E.min.x),Et=Math.round(E.max.y-E.min.y),Dt=E.max.z-E.min.z+1,zt=Pt.convert(Z.format),Vt=Pt.convert(Z.type),Wt;if(Z.isData3DTexture)Qt.setTexture3D(Z,0),Wt=H.TEXTURE_3D;else if(Z.isDataArrayTexture||Z.isCompressedArrayTexture)Qt.setTexture2DArray(Z,0),Wt=H.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}H.pixelStorei(H.UNPACK_FLIP_Y_WEBGL,Z.flipY),H.pixelStorei(H.UNPACK_PREMULTIPLY_ALPHA_WEBGL,Z.premultiplyAlpha),H.pixelStorei(H.UNPACK_ALIGNMENT,Z.unpackAlignment);let $t=H.getParameter(H.UNPACK_ROW_LENGTH),ve=H.getParameter(H.UNPACK_IMAGE_HEIGHT),Ke=H.getParameter(H.UNPACK_SKIP_PIXELS),ke=H.getParameter(H.UNPACK_SKIP_ROWS),zn=H.getParameter(H.UNPACK_SKIP_IMAGES),Fe=q.isCompressedTexture?q.mipmaps[V]:q.image;H.pixelStorei(H.UNPACK_ROW_LENGTH,Fe.width),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,Fe.height),H.pixelStorei(H.UNPACK_SKIP_PIXELS,E.min.x),H.pixelStorei(H.UNPACK_SKIP_ROWS,E.min.y),H.pixelStorei(H.UNPACK_SKIP_IMAGES,E.min.z),q.isDataTexture||q.isData3DTexture?H.texSubImage3D(Wt,V,k.x,k.y,k.z,vt,Et,Dt,zt,Vt,Fe.data):Z.isCompressedArrayTexture?H.compressedTexSubImage3D(Wt,V,k.x,k.y,k.z,vt,Et,Dt,zt,Fe.data):H.texSubImage3D(Wt,V,k.x,k.y,k.z,vt,Et,Dt,zt,Vt,Fe),H.pixelStorei(H.UNPACK_ROW_LENGTH,$t),H.pixelStorei(H.UNPACK_IMAGE_HEIGHT,ve),H.pixelStorei(H.UNPACK_SKIP_PIXELS,Ke),H.pixelStorei(H.UNPACK_SKIP_ROWS,ke),H.pixelStorei(H.UNPACK_SKIP_IMAGES,zn),V===0&&Z.generateMipmaps&&H.generateMipmap(Wt),Bt.unbindTexture()},this.initTexture=function(E){E.isCubeTexture?Qt.setTextureCube(E,0):E.isData3DTexture?Qt.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?Qt.setTexture2DArray(E,0):Qt.setTexture2D(E,0),Bt.unbindTexture()},this.resetState=function(){P=0,D=0,L=null,Bt.reset(),Mt.reset()},typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Mi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=t===yl?"display-p3":"srgb",e.unpackColorSpace=Se.workingColorSpace===No?"display-p3":"srgb"}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(t){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=t}},el=class extends Qs{};el.prototype.isWebGL1Renderer=!0;var To=class n{constructor(t,e=1,i=1e3){this.isFog=!0,this.name="",this.color=new Kt(t),this.near=e,this.far=i}clone(){return new n(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Co=class extends hn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new ni,this.environmentRotation=new ni,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),e.object.environmentRotation=this.environmentRotation.toArray(),e}},Ro=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=Na,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Gi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}get updateRange(){return Fh("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let s=0,r=this.stride;s<r;s++)this.array[t+s]=e.array[i+s];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Gi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},dn=new B,Tr=class n{constructor(t,e,i,s=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=s}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyMatrix4(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.applyNormalMatrix(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)dn.fromBufferAttribute(this,e),dn.transformDirection(t),this.setXYZ(e,dn.x,dn.y,dn.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=ti(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=Me(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=Me(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=ti(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=ti(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=ti(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=ti(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this}setXYZW(t,e,i,s,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=Me(e,this.array),i=Me(i,this.array),s=Me(s,this.array),r=Me(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=s,this.data.array[t+3]=r,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return new rn(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new n(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let i=0;i<this.count;i++){let s=i*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)e.push(this.data.array[s+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Ei=class extends Yi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Kt(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Os,yr=new B,ks=new B,Hs=new B,Vs=new qt,vr=new qt,Oh=new Ue,io=new B,Mr=new B,so=new B,uh=new qt,Ca=new qt,fh=new qt,qi=class extends hn{constructor(t=new Ei){if(super(),this.isSprite=!0,this.type="Sprite",Os===void 0){Os=new Zn;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new Ro(e,5);Os.setIndex([0,1,2,0,2,3]),Os.setAttribute("position",new Tr(i,3,0,!1)),Os.setAttribute("uv",new Tr(i,2,3,!1))}this.geometry=Os,this.material=t,this.center=new qt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ks.setFromMatrixScale(this.matrixWorld),Oh.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Hs.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ks.multiplyScalar(-Hs.z);let i=this.material.rotation,s,r;i!==0&&(r=Math.cos(i),s=Math.sin(i));let a=this.center;ro(io.set(-.5,-.5,0),Hs,a,ks,s,r),ro(Mr.set(.5,-.5,0),Hs,a,ks,s,r),ro(so.set(.5,.5,0),Hs,a,ks,s,r),uh.set(0,0),Ca.set(1,0),fh.set(1,1);let o=t.ray.intersectTriangle(io,Mr,so,!1,yr);if(o===null&&(ro(Mr.set(-.5,.5,0),Hs,a,ks,s,r),Ca.set(0,1),o=t.ray.intersectTriangle(io,so,Mr,!1,yr),o===null))return;let l=t.ray.origin.distanceTo(yr);l<t.near||l>t.far||e.push({distance:l,point:yr.clone(),uv:ls.getInterpolation(yr,io,Mr,so,uh,Ca,fh,new qt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function ro(n,t,e,i,s,r){Vs.subVectors(n,e).addScalar(.5).multiply(i),s!==void 0?(vr.x=r*Vs.x-s*Vs.y,vr.y=s*Vs.x+r*Vs.y):vr.copy(Vs),n.copy(t),n.x+=vr.x,n.y+=vr.y,n.applyMatrix4(Oh)}var wi=class extends Pn{constructor(t,e,i,s,r,a,o,l,c){super(t,e,i,s,r,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}};var Cr=class n extends Zn{constructor(t=.5,e=1,i=32,s=1,r=0,a=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:s,thetaStart:r,thetaLength:a},i=Math.max(3,i),s=Math.max(1,s);let o=[],l=[],c=[],h=[],u=t,d=(e-t)/s,p=new B,x=new qt;for(let _=0;_<=s;_++){for(let g=0;g<=i;g++){let m=r+g/i*a;p.x=u*Math.cos(m),p.y=u*Math.sin(m),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/e+1)/2,x.y=(p.y/e+1)/2,h.push(x.x,x.y)}u+=d}for(let _=0;_<s;_++){let g=_*(i+1);for(let m=0;m<i;m++){let F=m+g,y=F,R=F+i+1,P=F+i+2,D=F+1;o.push(y,R,D),o.push(R,P,D)}}this.setIndex(o),this.setAttribute("position",new Fn(l,3)),this.setAttribute("normal",new Fn(c,3)),this.setAttribute("uv",new Fn(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new n(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var ri=class extends Yi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Kt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Kt(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Th,this.normalScale=new qt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new ni,this.combine=xl,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};function oo(n,t,e){return!n||!e&&n.constructor===t?n:typeof t.BYTES_PER_ELEMENT=="number"?new t(n):Array.prototype.slice.call(n)}function Ng(n){return ArrayBuffer.isView(n)&&!(n instanceof DataView)}var tr=class{constructor(t,e,i,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,i=this._cachedIndex,s=e[i],r=e[i-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=i+2;;){if(s===void 0){if(t<r)break i;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(r=s,s=e[++i],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(i=2,r=o);for(let l=i-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(s=r,r=e[--i-1],t>=r)break t}a=i,i=0;break e}break n}for(;i<a;){let o=i+a>>>1;t<e[o]?a=o:i=o+1}if(s=e[i],r=e[i-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,r,s)}return this.interpolate_(i,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,i=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=i[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},nl=class extends tr{constructor(t,e,i,s){super(t,e,i,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:vc,endingEnd:vc}}intervalChanged_(t,e,i){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Mc:r=t,o=2*e-i;break;case Sc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Mc:a=t,l=2*i-e;break;case Sc:a=1,l=i+s[1]-s[0];break;default:a=t-1,l=e}let c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(i-e)/(s-e),_=x*x,g=_*x,m=-d*g+2*d*_-d*x,F=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*x+1,y=(-1-p)*g+(1.5+p)*_+.5*x,R=p*g-p*_;for(let P=0;P!==o;++P)r[P]=m*a[h+P]+F*a[c+P]+y*a[l+P]+R*a[u+P];return r}},il=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(s-e),u=1-h;for(let d=0;d!==o;++d)r[d]=a[c+d]*u+a[l+d]*h;return r}},sl=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t){return this.copySampleValue_(t-1)}},Jn=class{constructor(t,e,i,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=oo(e,this.TimeBufferType),this.values=oo(i,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:oo(t.times,Array),values:oo(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(i.interpolation=s)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new il(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new nl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case lo:e=this.InterpolantFactoryMethodDiscrete;break;case co:e=this.InterpolantFactoryMethodLinear;break;case ea:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return lo;case this.InterpolantFactoryMethodLinear:return co;case this.InterpolantFactoryMethodSmooth:return ea}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let i=0,s=e.length;i!==s;++i)e[i]*=t}return this}trim(t,e){let i=this.times,s=i.length,r=0,a=s-1;for(;r!==s&&i[r]<t;)++r;for(;a!==-1&&i[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=i.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let i=this.times,s=this.values,r=i.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ng(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),s=this.getInterpolation()===ea,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*i,d=u-i,p=u+i;for(let x=0;x!==i;++x){let _=e[u+x];if(_!==e[d+x]||_!==e[p+x]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*i,d=a*i;for(let p=0;p!==i;++p)e[d+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*i,l=a*i,c=0;c!==i;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*i)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),i=this.constructor,s=new i(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};Jn.prototype.TimeBufferType=Float32Array;Jn.prototype.ValueBufferType=Float32Array;Jn.prototype.DefaultInterpolation=co;var fs=class extends Jn{};fs.prototype.ValueTypeName="bool";fs.prototype.ValueBufferType=Array;fs.prototype.DefaultInterpolation=lo;fs.prototype.InterpolantFactoryMethodLinear=void 0;fs.prototype.InterpolantFactoryMethodSmooth=void 0;var rl=class extends Jn{};rl.prototype.ValueTypeName="color";var ol=class extends Jn{};ol.prototype.ValueTypeName="number";var al=class extends tr{constructor(t,e,i,s){super(t,e,i,s)}interpolate_(t,e,i,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(i-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)ei.slerpFlat(r,0,a,c-o,a,c,l);return r}},Rr=class extends Jn{InterpolantFactoryMethodLinear(t){return new al(this.times,this.values,this.getValueSize(),t)}};Rr.prototype.ValueTypeName="quaternion";Rr.prototype.DefaultInterpolation=co;Rr.prototype.InterpolantFactoryMethodSmooth=void 0;var ds=class extends Jn{};ds.prototype.ValueTypeName="string";ds.prototype.ValueBufferType=Array;ds.prototype.DefaultInterpolation=lo;ds.prototype.InterpolantFactoryMethodLinear=void 0;ds.prototype.InterpolantFactoryMethodSmooth=void 0;var ll=class extends Jn{};ll.prototype.ValueTypeName="vector";var cl=class{constructor(t,e,i){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){let p=c[u],x=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return x}return null}}},Ug=new cl,hl=class{constructor(t){this.manager=t!==void 0?t:Ug,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let i=this;return new Promise(function(s,r){i.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};hl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Fo=class extends hn{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new Kt(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),e}},Po=class extends Fo{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Kt(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ra=new Ue,dh=new B,ph=new B,ul=class{constructor(t){this.camera=t,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new qt(512,512),this.map=null,this.mapPass=null,this.matrix=new Ue,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Ar,this._frameExtents=new qt(1,1),this._viewportCount=1,this._viewports=[new tn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,i=this.matrix;dh.setFromMatrixPosition(t.matrixWorld),e.position.copy(dh),ph.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(ph),e.updateMatrixWorld(),Ra.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ra),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Ra)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var fl=class extends ul{constructor(){super(new Eo(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Io=class extends Fo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(hn.DEFAULT_UP),this.updateMatrix(),this.target=new hn,this.shadow=new fl}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Lo=class{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=mh(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let e=mh();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}};function mh(){return(typeof performance=="undefined"?Date:performance).now()}var Ml="\\[\\]\\.:\\/",Bg=new RegExp("["+Ml+"]","g"),Sl="[^"+Ml+"]",Og="[^"+Ml.replace("\\.","")+"]",kg=/((?:WC+[\/:])*)/.source.replace("WC",Sl),Hg=/(WCOD+)?/.source.replace("WCOD",Og),Vg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Sl),Gg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Sl),Wg=new RegExp("^"+kg+Hg+Vg+Gg+"$"),Xg=["material","materials","bones","map"],dl=class{constructor(t,e,i){let s=i||De.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let i=this._targetGroup.nCachedObjects_,s=this._bindings[i];s!==void 0&&s.getValue(t,e)}setValue(t,e){let i=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=i.length;s!==r;++s)i[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}},De=class n{constructor(t,e,i){this.path=e,this.parsedPath=i||n.parseTrackName(e),this.node=n.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new n.Composite(t,e,i):new n(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Bg,"")}static parseTrackName(t){let e=Wg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=i.nodeName&&i.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=i.nodeName.substring(s+1);Xg.indexOf(r)!==-1&&(i.nodeName=i.nodeName.substring(0,s),i.objectName=r)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){let i=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=i(o.children);if(l)return l}return null},s=i(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)t[e++]=i[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let i=this.resolvedProperty;for(let s=0,r=i.length;s!==r;++s)i[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,i=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=n.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};De.Composite=dl;De.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};De.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};De.prototype.GetterByBindingType=[De.prototype._getValue_direct,De.prototype._getValue_array,De.prototype._getValue_arrayElement,De.prototype._getValue_toArray];De.prototype.SetterByBindingTypeAndVersioning=[[De.prototype._setValue_direct,De.prototype._setValue_direct_setNeedsUpdate,De.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[De.prototype._setValue_array,De.prototype._setValue_array_setNeedsUpdate,De.prototype._setValue_array_setMatrixWorldNeedsUpdate],[De.prototype._setValue_arrayElement,De.prototype._setValue_arrayElement_setNeedsUpdate,De.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[De.prototype._setValue_fromArray,De.prototype._setValue_fromArray_setNeedsUpdate,De.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ex=new Float32Array(1);var gh=new Ue,Do=class{constructor(t,e,i=0,s=1/0){this.ray=new yo(t,e),this.near=i,this.far=s,this.camera=null,this.layers=new wr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(t,e){this.ray.set(t,e)}setFromCamera(t,e){e.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(t.x,t.y,.5).unproject(e).sub(this.ray.origin).normalize(),this.camera=e):e.isOrthographicCamera?(this.ray.origin.set(t.x,t.y,(e.near+e.far)/(e.near-e.far)).unproject(e),this.ray.direction.set(0,0,-1).transformDirection(e.matrixWorld),this.camera=e):console.error("THREE.Raycaster: Unsupported camera type: "+e.type)}setFromXRController(t){return gh.identity().extractRotation(t.matrixWorld),this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(gh),this}intersectObject(t,e=!0,i=[]){return pl(t,this,i,e),i.sort(xh),i}intersectObjects(t,e=!0,i=[]){for(let s=0,r=t.length;s<r;s++)pl(t[s],this,i,e);return i.sort(xh),i}};function xh(n,t){return n.distance-t.distance}function pl(n,t,e,i){if(n.layers.test(t.layers)&&n.raycast(t,e),i===!0){let s=n.children;for(let r=0,a=s.length;r<a;r++)pl(s[r],t,e,!0)}}typeof __THREE_DEVTOOLS__!="undefined"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:ml}}));typeof window!="undefined"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=ml);function Hh(n,t=!1){let e=n[0].index!==null,i=new Set(Object.keys(n[0].attributes)),s=new Set(Object.keys(n[0].morphAttributes)),r={},a={},o=n[0].morphTargetsRelative,l=new Zn,c=0;for(let h=0;h<n.length;++h){let u=n[h],d=0;if(e!==(u.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in u.attributes){if(!i.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;r[p]===void 0&&(r[p]=[]),r[p].push(u.attributes[p]),d++}if(d!==i.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". Make sure all geometries have the same number of attributes."),null;if(o!==u.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in u.morphAttributes){if(!s.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+".  .morphAttributes must be consistent throughout all geometries."),null;a[p]===void 0&&(a[p]=[]),a[p].push(u.morphAttributes[p])}if(t){let p;if(e)p=u.index.count;else if(u.attributes.position!==void 0)p=u.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+h+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,h),c+=p}}if(e){let h=0,u=[];for(let d=0;d<n.length;++d){let p=n[d].index;for(let x=0;x<p.count;++x)u.push(p.getX(x)+h);h+=n[d].attributes.position.count}l.setIndex(u)}for(let h in r){let u=kh(r[h]);if(!u)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" attribute."),null;l.setAttribute(h,u)}for(let h in a){let u=a[h][0].length;if(u===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[h]=[];for(let d=0;d<u;++d){let p=[];for(let _=0;_<a[h].length;++_)p.push(a[h][_][d]);let x=kh(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+h+" morphAttribute."),null;l.morphAttributes[h].push(x)}}return l}function kh(n){let t,e,i,s=-1,r=0;for(let c=0;c<n.length;++c){let h=n[c];if(t===void 0&&(t=h.array.constructor),t!==h.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=h.itemSize),e!==h.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(i===void 0&&(i=h.normalized),i!==h.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(s===-1&&(s=h.gpuType),s!==h.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;r+=h.count*e}let a=new t(r),o=new rn(a,e,i),l=0;for(let c=0;c<n.length;++c){let h=n[c];if(h.isInterleavedBufferAttribute){let u=l/e;for(let d=0,p=h.count;d<p;d++)for(let x=0;x<e;x++){let _=h.getComponent(d,x);o.setComponent(d+u,x,_)}}else a.set(h.array,l);l+=h.count*e}return s!==void 0&&(o.gpuType=s),o}var Yg=1/16;function ps(n){let t=n>>>0||1;return()=>(t^=t<<13,t>>>=0,t^=t>>17,t^=t<<5,t>>>=0,t%1e5/1e5)}function nr(n){let t=2166136261;for(let e=0;e<n.length;e++)t=Math.imul(t^n.charCodeAt(e),16777619);return t>>>0}var Ai={};function qg(){return Ai.solid||(Ai.solid=new ri({vertexColors:!0})),Ai.solid}function Zg(){return Ai.glass||(Ai.glass=new ri({vertexColors:!0,transparent:!0,opacity:.3,depthWrite:!1})),Ai.glass}function Jg(){return Ai.glow||(Ai.glow=new bi({vertexColors:!0})),Ai.glow}var Oo=new Kt;function $n(n,{scale:t=Yg,seed:e=1,jitter:i=.05,shadows:s=!0}={}){let r=ps(e),a={solid:[],glass:[],glow:[]};for(let l of n){if(!l)continue;let[c,h,u,d,p,x,_,g]=l;if(d<=0||p<=0||x<=0)continue;let m=new ii(d*t,p*t,x*t);m.translate(c*t,(h+p/2)*t,u*t),Oo.set(_);let F=1+(r()*2-1)*i,y=m.attributes.position.count,R=new Float32Array(y*3);for(let P=0;P<y;P++)R[P*3]=Math.min(1,Oo.r*F),R[P*3+1]=Math.min(1,Oo.g*F),R[P*3+2]=Math.min(1,Oo.b*F);m.setAttribute("color",new rn(R,3)),a[g&&a[g]?g:"solid"].push(m)}let o=new Ne;for(let[l,c]of Object.entries(a)){if(!c.length)continue;let h=Hh(c);c.forEach(p=>p.dispose());let u=l==="glass"?Zg():l==="glow"?Jg():qg(),d=new Ge(h,u);d.castShadow=s&&l!=="glass",d.receiveShadow=s,o.add(d)}return o}function Vh(n){let t=1/0,e=-1/0,i=-1/0,s=1/0,r=-1/0;for(let a of n){if(!a)continue;let[o,l,c,h,u,d]=a;t=Math.min(t,o-h/2),e=Math.max(e,o+h/2),s=Math.min(s,c-d/2),r=Math.max(r,c+d/2),i=Math.max(i,l+u)}return{w:e-t,h:i,d:r-s,x0:t,x1:e,z0:s,z1:r}}var oi="#B9784A",Ce="#8A5634",$g="#D9A066",Tt="#FFFFFF",In="#F2EEE8",jt="#2B1E3A";function en(n,t,e,i,s,r,a=1){let o=[];for(let l=0;l<i;l+=a){let c=Math.round(Math.sqrt(Math.max(.25,i*i-(l+.5)*(l+.5))));o.push([n,t,e+l+a/2,c*2,s,a,r]),o.push([n,t,e-l-a/2,c*2,s,a,r])}return o}function ms(n,t,e,i,s,r=0){let a=[];for(let o=0;o<e;o++){let l=Math.round(Math.sqrt(Math.max(.25,e*e-(o+.5)*(o+.5))));a.push([n,t+o,r+i/2,l*2,1,i,s]),a.push([n,t-o-1,r+i/2,l*2,1,i,s])}return a}var El={bed:()=>[[0,0,0,22,4,34,oi],[-10,0,-16,2,2,2,Ce],[10,0,-16,2,2,2,Ce],[-10,0,16,2,2,2,Ce],[10,0,16,2,2,2,Ce],[0,4,0,20,4,32,Tt],[0,8,5,21,2,22,"#FF8FB1"],[0,10,5,21,.6,3,"#FFC2D6"],[0,10,12,21,.6,3,"#FFC2D6"],[0,8,-11,14,3,7,"#FFF7E0"],[0,0,-17.5,22,18,2,oi],[0,16,-17.5,18,2,2.4,$g],[0,0,17.5,22,10,2,oi]],teddy:()=>[[0,0,0,8,7,6,"#B07A4A"],[0,1,3,5,5,1,"#E3C29B"],[-4.5,0,2,3,3,5,"#9C6A3E"],[4.5,0,2,3,3,5,"#9C6A3E"],[-5,4,0,2,4,3,"#9C6A3E"],[5,4,0,2,4,3,"#9C6A3E"],[0,7,0,8,7,7,"#B07A4A"],[-3.5,13,0,3,3,2,"#9C6A3E"],[3.5,13,0,3,3,2,"#9C6A3E"],[0,8,3.5,4,3,2,"#E3C29B"],[0,10,4.6,2,1,.6,jt],[-2,11,3.6,1,1.2,.4,jt],[2,11,3.6,1,1.2,.4,jt],[0,6.5,3.2,8,1.4,1,"#FF5A5F"]],lamp:()=>[[0,0,0,8,1.5,8,"#C9A227"],[0,1.5,0,1.4,22,1.4,"#C9A227"],[0,20,0,3,3,3,"#FFF3B0","glow"],[0,22,0,10,2,10,"#FFB8D4"],[0,24,0,9,3,9,"#FFC9DC"],[0,27,0,7,2,7,"#FFD6E5"]],picture:()=>[[0,-5,.6,18,13,1.2,oi],[0,-3.5,1.2,15,10,.6,"#BDE7FF"],[0,-3.5,1.5,15,3,.6,"#7ED957"],[-3,-.5,1.5,7,2,.6,"#5CC23A"],[4,3,1.6,3,3,.6,"#FFD43B"],[-4,3.5,1.6,4,1,.6,Tt]],clock:()=>[...ms(0,0,6,1.5,Ce),...ms(0,0,5,2,"#FFFDF5"),[0,-.5,2.3,1,4.5,.4,jt],[1.2,-.5,2.5,3.4,1,.4,jt],[0,4,2.2,1,1,.4,"#FF5A5F"],[0,-5,2.2,1,1,.4,jt],[4.5,-.5,2.2,1,1,.4,jt],[-4.5,-.5,2.2,1,1,.4,jt]],books:()=>[[0,0,0,9,2,7,"#3FA9F5"],[4.6,.3,0,.3,1.4,6.6,In],[.5,2,.3,8,2,6,"#FF5A5F"],[4.6,2.3,.3,.3,1.4,5.6,In],[-.3,4,-.2,7,2,6,"#2EC27E"],[3.3,4.3,-.2,.3,1.4,5.6,In],[.4,6,0,6,1.6,5,"#FFD43B"]],guitar:()=>[[0,3,0,4,2,6,Ce],[0,0,0,12,2,6,Ce],[0,2,1,11,9,3,"#F08C3A"],[0,11,1,8,5,3,"#F08C3A"],[0,5,2.6,4,4,.4,jt],[0,16,1,2.4,13,1.6,Ce],[0,29,1,3.4,4,1.8,jt],[0,3,2.6,4,1,.5,Ce],[0,4,2.7,.3,26,.2,"#EEE"]],game:()=>[[0,0,0,12,26,10,"#6C4CF0"],[-6.3,0,0,.8,26,10.2,"#FF5C9A"],[6.3,0,0,.8,26,10.2,"#FF5C9A"],[0,16,5.1,10,7,.4,"#1B1530"],[0,17,5.4,8,5,.3,"#5CE1E6","glow"],[-1,18,5.6,2,2,.2,"#FFD43B","glow"],[2,20,5.6,1,1,.2,"#FF5A5F","glow"],[0,11,6.5,12,2,4,"#3A2A8C"],[-3,13,7,1,2.5,1,jt],[-3,15.5,7,2,1.5,2,"#FF5A5F"],[2,13,7.5,1.6,.8,1.6,"#FFD43B"],[4.2,13,7.5,1.6,.8,1.6,"#2EC27E"],[0,23.5,5.1,10,2,.5,"#FFD43B","glow"]],unicorn:()=>[[-3.5,0,-6,2.5,9,2.5,Tt],[3.5,0,-6,2.5,9,2.5,Tt],[-3.5,0,6,2.5,9,2.5,Tt],[3.5,0,6,2.5,9,2.5,Tt],[-3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,-6,2.7,1.5,2.7,"#C9A0FF"],[-3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[3.5,0,6,2.7,1.5,2.7,"#C9A0FF"],[0,8,0,9,7,16,Tt],[0,13,8.5,6,9,5,Tt],[0,18,11.5,6,6,9,Tt],[0,18,16.5,5,4,2,"#FFE3EE"],[-3.1,21,13,.4,1.5,1.5,jt],[3.1,21,13,.4,1.5,1.5,jt],[-2,24,10,1.5,2.5,1.5,Tt],[2,24,10,1.5,2.5,1.5,Tt],[0,24,13,2,3,2,"#FFD43B"],[0,27,13.3,1.2,3,1.2,"#FFE680"],[0,22,8.5,2,3,3,"#FF5C9A"],[0,19,6.5,2,3,3,"#FFB13B"],[0,16,5,2,3,3,"#FFD43B"],[0,13,3.8,2,3,2.5,"#2EC27E"],[0,23.5,11,2,2,3,"#3FA9F5"],[0,11,-8.5,2,3,2,"#FF5C9A"],[0,7,-9.5,2,4,2,"#8E6CFF"],[0,4,-10,2,3,2,"#3FA9F5"]],chair:()=>[[-4.5,0,-4.5,1.5,8,1.5,Ce],[4.5,0,-4.5,1.5,8,1.5,Ce],[-4.5,0,4.5,1.5,8,1.5,Ce],[4.5,0,4.5,1.5,8,1.5,Ce],[0,8,0,11,1.5,11,oi],[0,9.5,.5,9,1,9,"#FF8FB1"],[-4.5,9.5,-4.8,1.5,10,1.5,Ce],[4.5,9.5,-4.8,1.5,10,1.5,Ce],[0,15,-4.8,9,4,1.2,oi]],plates:()=>[[0,0,0,7,.8,7,"#E8E3DA"],[0,.8,0,9,.6,9,Tt],[0,1.4,0,7,.8,7,"#E8E3DA"],[0,2.2,0,9,.6,9,Tt],[0,2.8,0,7,.8,7,"#E8E3DA"],[0,3.6,0,9,.6,9,Tt],[0,4.2,0,7,.1,7,"#9FD8F5"],[6,0,0,.8,.5,6,"#BFC4CC"],[-6,0,0,.8,.5,6,"#BFC4CC"]],pizza:()=>[...en(0,0,0,6,1.2,"#E0A458"),...en(0,1.2,0,5,.5,"#E8473C"),...en(0,1.5,0,4.5,.4,"#FFE08A"),[-2,1.9,-2,2,.5,2,"#B3261E"],[2.5,1.9,-1,2,.5,2,"#B3261E"],[0,1.9,2.5,2,.5,2,"#B3261E"],[-2.5,1.9,2,1,.4,1,"#2EC27E"],[2,1.9,2.5,1,.4,1,"#2EC27E"]],cake:()=>[[0,0,0,12,1,12,"#E8E3DA"],[0,1,0,10,4,10,"#FFC2D6"],[0,4,0,10.4,1,10.4,Tt],[0,5,0,7,3.5,7,"#FFE3EE"],[0,8,0,7.4,.8,7.4,Tt],[-2,8.8,0,.8,3,.8,"#3FA9F5"],[0,8.8,0,.8,3,.8,"#FFD43B"],[2,8.8,0,.8,3,.8,"#2EC27E"],[-2,11.8,0,.6,1,.6,"#FFB13B","glow"],[0,11.8,0,.6,1,.6,"#FFB13B","glow"],[2,11.8,0,.6,1,.6,"#FFB13B","glow"],[-5,3,5.1,1,1,.4,"#FF5A5F"],[-1.5,3,5.1,1,1,.4,"#FF5A5F"],[2,3,5.1,1,1,.4,"#FF5A5F"],[4.5,3,5.1,1,1,.4,"#FF5A5F"]],teapot:()=>[[0,0,0,6,1,6,"#3FA9F5"],[0,1,0,8,5,8,"#5CC0F7"],[0,6,0,6,1,6,"#3FA9F5"],[0,7,0,2,1.2,2,Tt],[5,2.5,0,3,1.5,1.5,"#5CC0F7"],[6.8,3.5,0,1.5,2.5,1.5,"#5CC0F7"],[-5,2,0,1.5,4,1.5,"#3FA9F5"],[-4.5,5.5,0,2,1,1.5,"#3FA9F5"],[0,3,4.1,2,2,.4,Tt]],watermelon:()=>[[0,0,0,10,3,8,"#2E8B3A"],[0,3,0,10,1,8,"#9BE07A"],[0,3,0,9,2.5,7,"#FF5A6E"],[0,5.5,0,7,1,5,"#FF5A6E"],[-2.5,5.6,1,.8,1,.8,jt],[0,6.6,0,.8,.6,.8,jt],[2.5,5.6,-1,.8,1,.8,jt],[1,5,2.8,.8,.8,.8,jt],[-4,.5,4.05,1,2,.2,"#1E6B2A"],[0,.5,4.05,1,2,.2,"#1E6B2A"],[4,.5,4.05,1,2,.2,"#1E6B2A"]],candy:()=>[[0,0,0,3,1,3,"#E8E3DA"],[0,1,0,.8,8,.8,Tt],...ms(0,13.5,4.5,1.4,"#FF5C9A",-.7),...ms(0,13.5,3.2,1.6,"#FFD43B",-.8),...ms(0,13.5,1.8,1.8,"#3FA9F5",-.9)],cupcake:()=>[[0,0,0,5,3.5,5,"#5CC0F7"],[-2.6,0,0,.2,3.5,5,"#3FA9F5"],[2.6,0,0,.2,3.5,5,"#3FA9F5"],[0,3.5,0,6,2,6,"#FFC2D6"],[0,5.5,0,4.5,1.5,4.5,"#FFC2D6"],[0,7,0,3,1,3,"#FFE3EE"],[0,8,0,1.6,1.6,1.6,"#E8473C"],[.3,9.6,0,.3,1.2,.3,"#2E8B3A"],[-2,5.5,2.3,.6,.4,.6,"#FFD43B"],[1.5,6,2,.6,.4,.6,"#2EC27E"],[2.4,5.6,-1,.6,.4,.6,"#8E6CFF"]],candle:()=>[[0,-3,.5,7,1.5,1,"#C9A227"],[0,-4.5,3,6,1.5,5,"#C9A227"],[0,-3,3,2.5,6,2.5,"#FFF7E0"],[0,3,3,.4,.8,.4,jt],[0,3.6,3,1.4,2.2,1.4,"#FFB13B","glow"],[0,4.2,3,.7,1.2,.7,"#FFF3B0","glow"]],sofa:()=>[[0,0,0,38,2,14,Ce],[0,2,0,36,5,14,"#2BB5A5"],[-8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[8.75,7,1.5,16.5,2.5,10,"#47CDBC"],[0,7,-5.5,36,10,3,"#2BB5A5"],[-8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[8.75,9.5,-3.4,15,6,1.6,"#47CDBC"],[-18.5,2,0,3,10,14,"#239A8C"],[18.5,2,0,3,10,14,"#239A8C"],[-11,9.5,2,5,5,2,"#FFD43B"],[11,9.5,2,5,5,2,"#FF8FB1"]],tv:()=>[[0,0,0,26,7,9,oi],[-6.5,1.5,4.6,11,4,.4,Ce],[6.5,1.5,4.6,11,4,.4,Ce],[0,7,-1,4,2,3,"#333"],[0,9,-1,24,15,2,"#222"],[0,10,.05,22,13,.2,"#3FA9F5","glow"],[0,10,.2,22,4,.2,"#7ED957","glow"],[5,18,.2,4,4,.2,"#FFD43B","glow"],[-5,17,.2,7,2,.2,Tt,"glow"]],piano:()=>[[0,0,0,30,20,9,"#1F1A2B"],[0,20,-1,31,1.5,10,"#2C2540"],[0,10,6,30,2,5,"#1F1A2B"],[0,12,6,28,1,4.5,Tt],...[-12,-9,-4,-1,2,7,10].map(n=>[n,13,5,1,.8,2.5,jt]),[-13,0,6,2,10,2,"#1F1A2B"],[13,0,6,2,10,2,"#1F1A2B"],[0,14,4.6,10,5,.5,"#C9A227"],[0,0,15,12,6,6,Ce],[0,6,15,13,1.5,7,"#E8473C"]],plant:()=>[[0,0,0,7,6,7,"#D9744A"],[0,6,0,8,1.5,8,"#E88A5E"],[0,7,0,7,.4,7,"#6B4426"],[0,7,0,1.5,8,1.5,"#3E8E41"],[-3,10,0,5,3,3,"#4CB050"],[3,12,1,5,3,3,"#5CC23A"],[0,15,-2,4,4,4,"#4CB050"],[-1,17,2,3,3,3,"#7ED957"],[2,9,-2,3,2,3,"#7ED957"]],rainbow:()=>{let n=["#FF5A5F","#FF9F43","#FFD43B","#2EC27E","#3FA9F5","#8E6CFF"],t=[];return n.forEach((e,i)=>{let s=13-i*1.6;for(let r=0;r<12;r++){let a=(r+.5)/12*Math.PI;t.push([Math.cos(a)*s,Math.sin(a)*s-6,.8,3.2,2,1.6,e])}}),t.push([-12,-8,1.5,6,3,2,Tt],[-14,-7,1.5,4,3,2,Tt],[12,-8,1.5,6,3,2,Tt],[14,-7,1.5,4,3,2,Tt]),t},puzzle:()=>[[-3,0,-3,6,1,6,"#FF5A5F"],[3,0,-3,6,1,6,"#3FA9F5"],[-3,0,3,6,1,6,"#FFD43B"],[3,0,3,6,1,6,"#2EC27E"],[0,0,-3,1.6,1,2,"#FF5A5F"],[-3,0,0,2,1,1.6,"#FFD43B"],[3,0,0,2,1,1.6,"#3FA9F5"],[0,0,3,1.6,1,2,"#2EC27E"],[9,0,4,5,1,5,"#8E6CFF"],[8,0,1.2,1.6,1,1.6,"#8E6CFF"]],cat:()=>bl({body:"#FF9F43",light:"#FFE0B8",ears:!0}),dog:()=>bl({body:"#E0B070",light:"#FFF1DC",flop:"#8A5634"}),bathtub:()=>[[-13,0,-6,2,2,2,"#C9A227"],[13,0,-6,2,2,2,"#C9A227"],[-13,0,6,2,2,2,"#C9A227"],[13,0,6,2,2,2,"#C9A227"],[0,2,0,32,2,17,Tt],[0,4,-7.5,32,7,2,Tt],[0,4,7.5,32,7,2,Tt],[-15,4,0,2,7,13,Tt],[15,4,0,2,7,13,Tt],[0,4,0,28,5,13,"#7FD0FF"],[-6,9,-2,4,2,4,"#FFFFFF"],[-3,9,2,3,3,3,"#F4FBFF"],[4,9,-1,5,2,4,"#FFFFFF"],[8,9,3,3,2,3,"#F4FBFF"],[14,11,-7,1.4,6,1.4,"#C0C7D1"],[12.5,16,-7,4,1.4,1.4,"#C0C7D1"]],toilet:()=>[[0,0,1,7,6,7,Tt],[0,6,1.5,10,2,11,In],[0,8,1.5,10,.8,11,"#9FD8F5"],[0,6,-5,11,12,4,Tt],[0,18,-5,12,1.4,5,In],[3.5,15,-2.7,2,1,.8,"#C0C7D1"]],mirror:()=>[...ms(0,0,8,1,"#C9A227"),...ms(0,0,7,1.4,"#CFEFFF"),[-2,2,1.5,1,3,.2,Tt,"glow"],[-1,4,1.5,1,1,.2,Tt,"glow"]],soap:()=>[[0,0,0,7,.8,5,"#9FD8F5"],[0,.8,0,5,2.5,3.5,"#FF8FB1"],[-2,3.3,0,2,2,2,"#F4FBFF","glass"],[1,3.6,1,1.4,1.4,1.4,"#F4FBFF","glass"],[2,5,-1,1,1,1,"#F4FBFF","glass"]],duck:()=>[[0,0,0,7,4,8,"#FFD43B"],[0,3,-3.5,4,3,2,"#FFD43B"],[0,4,2.5,5,5,5,"#FFD43B"],[0,5.5,5.5,3,1.4,2.4,"#FF9F43"],[-2.6,7,3.5,.4,1.2,1.2,jt],[2.6,7,3.5,.4,1.2,1.2,jt],[-3.6,1,0,.5,2.5,4,"#F5C518"],[3.6,1,0,.5,2.5,4,"#F5C518"]],toothbrush:()=>[[0,0,0,4,6,4,"#8E6CFF"],[0,6,0,4.4,.6,4.4,"#A88BFF"],[-.8,4,0,.8,9,.8,"#3FA9F5"],[-.8,13,.5,.9,2,1.6,Tt],[.8,4,.3,.8,8,.8,"#FF5C9A"],[.8,12,.8,.9,2,1.6,Tt],[5,0,1,2,1,6,Tt],[5,1,-1,2,1,2,"#3FA9F5"]],lotion:()=>[[0,0,0,4,8,3,"#FF8FB1"],[0,2,1.55,3,3,.2,Tt],[0,8,0,1.6,1.4,1.6,Tt],[0,9.4,0,1,1.6,1,Tt],[1,10.4,0,2.4,.8,1,Tt]],sponge:()=>[[0,0,0,7,3,5,"#FFD43B"],[0,3,0,7,1.2,5,"#2EC27E"],[-2,1.2,2.55,.8,.8,.2,"#E8B800"],[1.5,.8,2.55,.8,.8,.2,"#E8B800"],[2.5,2,2.55,.6,.6,.2,"#E8B800"]],tree:()=>[[0,0,0,5,20,5,"#8A5634"],[0,0,0,7,2,7,"#6E4228"],[0,16,0,22,8,22,"#3E9B45"],[0,24,0,18,6,18,"#4CB050"],[0,30,0,10,4,10,"#5CC23A"],[-11.3,19,3,1.2,2,2,"#E8473C"],[6,18,11.3,2,2,1.2,"#E8473C"],[11.3,21,-4,1.2,2,2,"#E8473C"],[-3,25,9.3,2,2,1.2,"#E8473C"],[-4,19,-11.3,2,2,1.2,"#E8473C"]],flower:()=>[[0,0,0,1.2,14,1.2,"#3E8E41"],[-2,5,0,3,1,2,"#4CB050"],[2,8,0,3,1,2,"#4CB050"],[0,13,.5,9,9,1.5,"#FFD43B"],[0,15,1.3,4,5,1,"#8A5634"],[0,12,.5,4,1,1.4,"#FFB13B"],[0,22,.5,4,1,1.4,"#FFB13B"],[-5,15,.5,1,4,1.4,"#FFB13B"],[5,15,.5,1,4,1.4,"#FFB13B"]],tulips:()=>[[0,0,0,12,1,8,"#6B4426"],...[[-4,"#FF5C9A",9],[0,"#FF5A5F",12],[4,"#FFD43B",10]].flatMap(([n,t,e])=>[[n,1,0,.8,e,.8,"#3E8E41"],[n-1,2,.5,1,4,2,"#4CB050"],[n,1+e,0,3,3,3,t],[n-1,4+e,0,1,1,3,t],[n+1,4+e,0,1,1,3,t]])],mushroom:()=>[[0,0,0,4,6,4,"#FFF7E0"],[0,6,0,11,3,11,"#E8473C"],[0,9,0,7,2,7,"#E8473C"],[-3,8.5,5.6,2,1.5,.3,Tt],[3,7,5.6,1.5,1.5,.3,Tt],[0,11,0,2,.3,2,Tt],[5.6,7.5,1,.3,1.5,2,Tt],[-5.6,7.5,-2,.3,1.5,2,Tt]],ball:()=>{let n=[];for(let e=0;e<2*4;e++){let i=Math.sqrt(Math.max(.5,16-(e+.5-4)*(e+.5-4)));n.push(...en(0,e,0,i,1,Tt,.5))}return n.push([0,3,3.95,2.4,2,.4,jt],[3.95,3,0,.4,2,2.4,jt],[0,3,-3.95,2.4,2,.4,jt],[-3.95,3,0,.4,2,2.4,jt],[0,7.8,0,2.4,.4,2.4,jt],[2.6,5.6,2.6,1.4,1.2,1.4,jt],[-2.6,5.6,-2.6,1.4,1.2,1.4,jt],[2.6,1.2,-2.6,1.4,1.2,1.4,jt],[-2.6,1.2,2.6,1.4,1.2,1.4,jt]),n},butterfly:()=>[[0,-1,0,1,1,6,jt],[-3,-.5,-1,5,.6,5,"#FF5C9A"],[3,-.5,-1,5,.6,5,"#FF5C9A"],[-2.5,-.5,3,4,.6,3,"#8E6CFF"],[2.5,-.5,3,4,.6,3,"#8E6CFF"],[-3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[3.5,-.4,-1.5,1.5,.6,1.5,"#FFD43B"],[-.7,0,-3.5,.3,.3,2,jt],[.7,0,-3.5,.3,.3,2,jt]],bee:()=>[[0,-2,0,4,4,6,"#FFD43B"],[0,-2.1,-.5,4.2,4.2,1,jt],[0,-2.1,1.8,4.2,4.2,1,jt],[0,-1.5,-3.8,3,3,2,jt],[-.8,-.5,-4.85,.5,.8,.3,Tt],[.8,-.5,-4.85,.5,.8,.3,Tt],[-2.5,2,0,3,.4,3,"#E6F6FF","glass"],[2.5,2,0,3,.4,3,"#E6F6FF","glass"],[0,-1,3.5,1,1,1.5,jt]],bunny:()=>bl({body:"#F2EEE8",light:"#FFFFFF",bunny:!0}),goal:()=>{let n="#E9EEF2",s=[[-20,0,6,2,20,2,Tt],[20,0,6,2,20,2,Tt],[0,18,6,42,2,2,Tt],[-20,0,-7,1.4,19,1.4,In],[20,0,-7,1.4,19,1.4,In],[0,18,-7,40,1.4,1.4,In],[-20,18,0,1.4,1.4,14,In],[20,18,0,1.4,1.4,14,In],[0,0,-7,40,.8,1.4,In],[-20,0,0,1.4,.8,14,In],[20,0,0,1.4,.8,14,In],[0,0,-7.2,40,18,.2,"#FFFFFF","glass"],[0,18.8,0,40,.2,14,"#FFFFFF","glass"],[-20,0,0,.2,18,14,"#FFFFFF","glass"],[20,0,0,.2,18,14,"#FFFFFF","glass"]];for(let r=-16;r<20;r+=4)s.push([r,0,-7,.3,18,.3,n],[r,20-1.5,0,.3,.3,2*7,n]);for(let r=3;r<18;r+=3)s.push([0,r,-7,2*20,.3,.3,n],[-20,r,0,.3,.3,2*7,n],[20,r,0,.3,.3,2*7,n]);for(let r=-7+3.5;r<7;r+=3.5)s.push([-20,0,r,.3,18,.3,n],[20,0,r,.3,18,.3,n],[0,20-1.5,r,2*20,.3,.3,n]);return s},hoop:()=>{let n="#FF7A1A",t="#F4F4F4",s=[[0,0,-5,11,3,9,"#3A3F4B"],[0,3,-5,9,1,7,"#4A5160"],[0,4,-5,2.6,34,2.6,"#7A8494"],[0,35,-3,2,2,5,"#7A8494"],[0,29,-.5,22,15,1.2,Tt],[0,29,.2,22,.8,.4,"#3FA9F5"],[0,43.2,.2,22,.8,.4,"#3FA9F5"],[-10.6,29,.2,.8,15,.4,"#3FA9F5"],[10.6,29,.2,.8,15,.4,"#3FA9F5"],[0,33,.3,8,.8,.4,"#E8473C"],[0,39,.3,8,.8,.4,"#E8473C"],[-3.6,33,.3,.8,6.8,.4,"#E8473C"],[3.6,33,.3,.8,6.8,.4,"#E8473C"],[0,32.5,1.4,2,1.2,1.6,n],[0,33,2.5,8,.8,.8,n],[0,33,10.5,8,.8,.8,n],[-4,33,6.5,.8,.8,8,n],[4,33,6.5,.8,.8,8,n]];for(let r=0;r<3;r++){let a=31-r*2,o=2,l=3.6-r*.6;for(let c of[-l,0,l])s.push([c,a,6.5-l,.3,o,.3,t],[c,a,6.5+l,.3,o,.3,t],[-l,a,6.5+c,.3,o,.3,t],[l,a,6.5+c,.3,o,.3,t]);s.push([0,a,6.5-l,2*l,.3,.3,t],[0,a,6.5+l,2*l,.3,.3,t],[-l,a,6.5,.3,.3,2*l,t],[l,a,6.5,.3,.3,2*l,t])}return s.push([8,0,3,6,6,6,"#F08C3A"],[8,2.75,3,6.2,.5,6.2,jt],[8,0,3,.5,6.1,6.2,jt],[8,0,3,6.2,6.1,.5,jt]),s},fountain:()=>[...en(0,0,0,16,2,"#A9B1BC"),...en(0,2,0,16,3,"#C0C7D1"),...en(0,3,0,14,2.4,"#5CC0F7"),[0,5,0,4,10,4,"#C0C7D1"],...en(0,13,0,7,2,"#C0C7D1"),...en(0,14,0,6,1.4,"#5CC0F7"),[0,15,0,1.6,7,1.6,"#BDE7FF","glass"],[0,21,0,4,1.5,4,"#BDE7FF","glass"],[4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[-4,12,0,1.2,3,1.2,"#BDE7FF","glass"],[0,12,4,1.2,3,1.2,"#BDE7FF","glass"],[0,12,-4,1.2,3,1.2,"#BDE7FF","glass"]],sofa_corner:()=>[[0,0,0,46,2,14,Ce],[15,0,13,16,2,12,Ce],[0,2,0,44,5,14,"#5B6BD6"],[15,2,13,14,5,12,"#5B6BD6"],[-14,7,1.5,14,2.5,10,"#8090F0"],[0,7,1.5,13.5,2.5,10,"#8090F0"],[14.5,7,6,13,2.5,19,"#8090F0"],[0,7,-5.5,44,10,3,"#5B6BD6"],[-14,9.5,-3.4,13,6,1.6,"#8090F0"],[0,9.5,-3.4,13,6,1.6,"#8090F0"],[14.5,9.5,-3.4,13,6,1.6,"#8090F0"],[-22.5,2,0,3,9,14,"#4655B8"],[22.5,2,6.5,3,9,27,"#4655B8"],[-14,9.5,2,5,5,2,"#FFD43B"],[14,9.5,2,5,5,2,"#FF8FB1"]],loveseat:()=>[[0,0,0,26,2,13,Ce],[0,2,0,24,5,13,"#FF7FAE"],[-5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[5.75,7,1.5,10.5,2.5,9,"#FFA6C8"],[0,7,-5,24,9,3,"#FF7FAE"],[-12.5,2,0,3,8,13,"#E85F92"],[12.5,2,0,3,8,13,"#E85F92"],[0,9.5,2,5,5,2,"#FFFFFF"]],armchair:()=>[...[[-6,-5],[6,-5],[-6,5],[6,5]].map(([n,t])=>[n,0,t,1.6,2,1.6,Ce]),[0,2,0,16,5,13,"#FFC23B"],[0,7,1.5,11,2.5,9,"#FFDA7A"],[0,7,-5,16,11,3,"#FFC23B"],[-6.5,7,.5,3,4,12,"#E8A91F"],[6.5,7,.5,3,4,12,"#E8A91F"]],beanbag:()=>[...en(0,0,0,8,3,"#FF8A3D"),...en(0,3,0,7,3,"#FF8A3D"),...en(0,6,-1,5,2,"#FFA866"),[0,6,-4.5,10,6,4,"#FF8A3D"]],rug_round:()=>[...en(0,0,0,20,.6,"#5CC0F7"),...en(0,.6,0,15,.3,"#BDE7FF"),...en(0,.9,0,7,.2,"#FFFFFF")],rug_stripes:()=>[[0,0,0,56,.6,38,"#2BB5A5"],...[-12,-4,4,12].map((n,t)=>[0,.6,n,50,.3,4,["#FFD43B","#FFFFFF","#FF8FB1","#FFFFFF"][t]])],rug_heart:()=>{let n=[...en(-7,0,-6,9,.6,"#FF4F7B"),...en(7,0,-6,9,.6,"#FF4F7B")];for(let t=-6;t<14;t+=2)n.push([0,0,t+1,Math.max(2,32-(t+6)*1.6),.6,2,"#FF4F7B"]);return n.push(...en(-8,.6,-8,3,.3,"#FFB8CB")),n},rug_rainbow:()=>["#FF5A5A","#FF9F43","#FFD43B","#5BD67A","#5CC0F7","#8E6CFF"].map((n,t)=>[0,0,-15+t*6,54,.6,6,n]),bedrug:()=>[[0,0,0,52,.6,36,"#FFB8D4"],[0,.6,0,44,.3,28,"#FFD1E3"]],nightstand:()=>[[0,0,0,17,12.8,15,oi],[0,4,7.8,13,3.5,.6,Ce],[0,5.5,8.4,2,1,.6,"#FFD43B"]],table:()=>[[0,14,0,54,1.4,32,oi],[0,15.4,0,50,.3,28,Tt],...[[-24,-13],[24,-13],[-24,13],[24,13]].map(([n,t])=>[n,0,t,2,14,2,Ce])],livrug:()=>[[0,0,0,64,.6,44,"#8E6CFF"],[0,.6,0,52,.3,34,"#B9A6FF"]],coffee:()=>[[0,6,0,32,2,18,Ce],...[[-14,-7],[14,-7],[-14,7],[14,7]].map(([n,t])=>[n,0,t,2,6,2,oi])],sink:()=>[[0,0,0,52,15,17,Tt],[0,15,0,54,1,18,"#9FD8F5"],[0,15.2,1.6,14,1,10,"#CDEBFF"],[0,16,-5.6,1.6,4,1.6,"#C0C7D1"],[0,19,-3.2,1.6,1.2,4,"#C0C7D1"],[-12,4,8.75,18,8,.5,"#E6F6FF"],[12,4,8.75,18,8,.5,"#E6F6FF"]]};function bl({body:n,light:t,ears:e,flop:i,bunny:s}){let r=[[0,0,-1,7,6,9,n],[0,0,2.5,5,4,2,t],[-2.5,0,4,2,2,2,n],[2.5,0,4,2,2,2,n],[0,5,3.5,7,6,6,n],[0,5.6,6.5,4,2.6,1.4,t],[0,7.2,7.2,1.4,1,.4,s?"#FF8FB1":jt],[-2,8.6,6.55,1,1.4,.4,jt],[2,8.6,6.55,1,1.4,.4,jt]];return e&&r.push([-2.5,11,3.5,2,2,2,n],[2.5,11,3.5,2,2,2,n],[-2.5,11,4.5,1,1,.2,"#FF8FB1"],[2.5,11,4.5,1,1,.2,"#FF8FB1"]),i&&r.push([-4,6.5,3.5,1.4,5,3,i],[4,6.5,3.5,1.4,5,3,i]),s&&r.push([-1.6,11,3,1.6,6,1.4,n],[1.6,11,3,1.6,6,1.4,n],[-1.6,12,3.75,.8,4,.2,"#FF8FB1"],[1.6,12,3.75,.8,4,.2,"#FF8FB1"]),s?r.push([0,2,-6,3,3,2,t]):r.push([0,1,-6,1.6,1.6,3,n],[0,2,-7.5,1.6,5,1.6,n],[0,7,-7.5,1.6,1.6,1.6,t]),r}var gn={picture:{wall:!0},clock:{wall:!0},candle:{wall:!0},rainbow:{wall:!0},mirror:{wall:!0},butterfly:{fly:!0},bee:{fly:!0},teddy:{small:!0},books:{small:!0},plates:{small:!0},pizza:{small:!0},cake:{small:!0},teapot:{small:!0},watermelon:{small:!0},candy:{small:!0},cupcake:{small:!0},soap:{small:!0},duck:{small:!0},toothbrush:{small:!0},lotion:{small:!0},sponge:{small:!0},puzzle:{},ball:{},nightstand:{surface:.8},table:{surface:15.7/16},coffee:{surface:.5},sink:{surface:1},bedrug:{flat:!0},livrug:{flat:!0},rug_round:{flat:!0},rug_stripes:{flat:!0},rug_heart:{flat:!0},rug_rainbow:{flat:!0}},Gh={sofa:{y:9.5,spots:[[-8.75,.5],[8.75,.5]]},sofa_corner:{y:9.5,spots:[[-14,.5],[0,.5],[14.5,.5]]},loveseat:{y:9.5,spots:[[-5.75,.5],[5.75,.5]]},armchair:{y:9.5,spots:[[0,1]]},beanbag:{y:8.5,spots:[[0,1]]},chair:{y:10.5,spots:[[0,1]]},piano:{y:7.5,spots:[[0,16,Math.PI]]},toilet:{y:8.8,spots:[[0,1.8]],kind:"toilet"},bathtub:{y:4,spots:[[-7,0,Math.PI/2]],kind:"bath"},bed:{y:13,spots:[[0,9.5]],kind:"bed"}};var le={fair:"#FCE0C8",light:"#F6D2B0",tan:"#E3B58C",brown:"#C68B59",dark:"#8D5A3B"},de="#2B1E3A",be="#FFFFFF",xe="#FFD43B",Fr="#E8B800",Kg="rgba(255,120,160,0.55)",jg={1:["010","110","010","010","111"],0:["111","101","101","101","111"],7:["111","001","010","010","010"]};function ko(n,t,e,i=1.5,s=.75){let r=[],a=n.length*4*s-s;return n.split("").forEach((o,l)=>{jg[o].forEach((c,h)=>{c.split("").forEach((u,d)=>{u==="1"&&r.push([-a/2+(l*4+d+.5)*s,i+(4-h)*s,e,s,s,.3,t])})})}),r}var ai=(n,t,e,i=xe,s=1)=>[[n,t,e,1*s,3*s,.3,i],[n,t+1*s,e,3*s,1*s,.3,i]];function Qg(n,t){if(n==="none")return[];let e=[[0,8.5,0,10.8,2.6,10.8,t],[0,2.5,-5.2,10.8,7,1,t],[5.2,4.5,-.5,.8,5,9.6,t],[-5.2,4.5,-.5,.8,5,9.6,t]];return(n==="long"||n==="longbow")&&e.push([0,-6,-5.6,11,9,1.8,t],[5.4,-2,-1,1.2,7,8,t],[-5.4,-2,-1,1.2,7,8,t]),n==="buns"&&e.push([4.6,9,-1,4,4,4,t],[-4.6,9,-1,4,4,4,t]),n==="bun"&&e.push([0,10.6,-1.5,4.5,3.5,4.5,t]),n==="ponytail"&&e.push([0,4,-6.5,3.2,5,2.6,t],[0,-1,-6.8,2.6,5,2.2,t]),n==="pigtails"&&e.push([6.4,2.5,-1.5,2.6,5,2.6,t],[-6.4,2.5,-1.5,2.6,5,2.6,t]),e}function tx(n,t,e){let i=(r,a,o=1,l=1)=>n.fillRect(r,a,o,l);n.clearRect(0,0,20,20),n.fillStyle=t.faceColor||t.skin,i(0,0,20,20),t.mask&&(n.fillStyle=t.mask,i(0,0,20,7),i(0,14,20,6)),t.fringe!==!1&&t.hair&&t.style!=="none"&&(n.fillStyle=t.hair,i(0,0,20,3),t.fringe==="side"?(i(0,3,9,2),i(0,5,4,1)):(i(0,3,6,1),i(12,3,8,2)),(t.style==="long"||t.style==="longbow")&&(i(0,0,2,13),i(18,0,2,13)));let s=t.eye||de;n.fillStyle=s,e==="sleepy"?(i(4,11,4,1),i(12,11,4,1)):e==="cheer"?(i(4,11),i(5,10),i(6,10),i(7,11),i(12,11),i(13,10),i(14,10),i(15,11)):(i(5,9,2,3),i(13,9,2,3),n.fillStyle=be,i(5,9),i(13,9)),t.glasses&&(n.fillStyle=t.glasses,i(3,8,6,1),i(3,12,6,1),i(3,8,1,5),i(8,8,1,5),i(11,8,6,1),i(11,12,6,1),i(11,8,1,5),i(16,8,1,5),i(9,9,2,1)),t.mask||(n.fillStyle=Kg,i(2,13,3,2),i(15,13,3,2)),t.animal&&(n.fillStyle=t.nose||"#FF7AA2",i(9,12,2,1)),t.whiskers&&(n.fillStyle=de,i(0,13,4,1),i(16,13,4,1),i(1,15,3,1),i(16,15,3,1)),!t.mask&&(e==="cheer"?(n.fillStyle="#9B2335",i(8,14,4,3),n.fillStyle="#FF8FB1",i(9,16,2,1)):e==="sleepy"?(n.fillStyle="#9B2335",i(9,15,2,1)):(n.fillStyle="#9B2335",i(8,15,4,1),i(7,14),i(12,14)),t.faceExtra&&t.faceExtra(n,i))}var ee=n=>n,wl={boni:ee({animal:"bunny",fur:"#D9CCFF",light:"#F1ECFF",skin:"#E6DCFF",extra:n=>{n.body.push([0,6.5,0,9.8,1.8,5.8,"#2EC27E"],[2.5,2.5,2.9,2.2,4,.8,"#2EC27E"]),n.head.push([3.6,9.5,2.5,3,1.5,.6,"#FF8FB1"])}}),bobi:ee({animal:"bunny",fur:"#A9C4F5",light:"#E2ECFF",skin:"#B9D0F8",extra:n=>{n.head.push([0,8.8,0,10.8,2.4,10.8,"#FF5A5F"],[0,8.8,6.5,9,.8,4,"#FF5A5F"],[0,11.2,0,1.4,1,1.4,xe]),n.body.push([0,7,0,9.6,1.2,5.6,"#2EC27E"])}}),mika:ee({skin:le.light,hair:"#6B3E26",style:"buns",shirt:"#8E6CFF",pants:"#4A3A8C",shoes:"#FF5C9A",extra:n=>{n.body.push([0,6,2.6,3,1,.3,be],[-1,5,2.6,1,1,.3,be],[1,5,2.6,1,1,.3,be]),n.head.push(...ai(3.5,8.5,5.5))}}),noam:ee({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#2EC27E",pants:"#3A3F6B",shoes:"#FF5A5F",fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#3FA9F5"],[0,8.5,6.5,9,.8,4,"#3FA9F5"]),n.body.push(...ai(0,3,2.6))}}),pitzi:ee({animal:"cat",fur:"#FFB0CF",light:"#FFE3EE",whiskers:!0}),shoko:ee({animal:"cat",fur:"#8DB8F0",light:"#E2EEFF",whiskers:!0,extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5A5F"])}}),chip:ee({animal:"dog",fur:"#C98A55",light:"#F3D9B8",ears:"#7A4A2A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#3FA9F5"],[0,5.8,2.9,1.4,1.4,.6,xe])}}),lola:ee({animal:"dog",fur:"#F3E2C3",light:"#FFF6E8",ears:"#D9A86A",extra:n=>{n.body.push([0,7,0,9.6,1.2,5.6,"#FF5C9A"]),n.head.push([0,10,0,2,1.5,1.5,"#FF5C9A"],[-1.8,10,0,1.8,2,1.5,"#FF5C9A"],[1.8,10,0,1.8,2,1.5,"#FF5C9A"])}}),kangi:ee({animal:"kangaroo",fur:"#D4A373",light:"#F1D6B0",gloves:"#FF5A5F"}),roni:ee({animal:"kangaroo",fur:"#C99366",light:"#EED2AE",gloves:"#9B7BFF",baby:!0,extra:n=>{n.head.push([-1.8,10,0,1.8,2,1.5,"#9B7BFF"],[1.8,10,0,1.8,2,1.5,"#9B7BFF"],[0,10,0,1.6,1.6,1.6,"#9B7BFF"])}}),blocky:ee({skin:le.light,hair:"#3A2A4D",style:"long",shirt:"#FF5C9A",pants:"#3A2A4D",shoes:"#8E6CFF",extra:n=>{n.body.push(...ai(0,3,2.6)),n.head.push([4,8.5,4,2.4,2.4,2.4,"#8E6CFF"])}}),kubi:ee({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#2EC27E",pants:"#2F4A9C",shoes:"#2B1E3A",extra:n=>{n.body.push([0,3,2.6,2.5,2.5,.3,xe])}}),astro:ee({skin:le.fair,hair:"#6B3E26",style:"short",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#8E6CFF",helmet:"#FFFFFF",extra:n=>Yh(n,"#FF5A5F")}),astro_g:ee({skin:le.fair,hair:"#C0452B",style:"long",shirt:"#F4F4F8",pants:"#F4F4F8",shoes:"#FF5C9A",helmet:"#FFFFFF",extra:n=>Yh(n,"#8E6CFF")}),goli:ee({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#2EC27E",pants:be,shoes:de,extra:n=>{n.body.push(...ko("10",be,2.65)),n.root.push(...Wh(6,0,4))}}),goli_g:ee({skin:le.light,hair:"#6B3E26",style:"pigtails",shirt:"#8E6CFF",pants:be,shoes:de,extra:n=>{n.body.push(...ko("10",be,2.65)),n.head.push([6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"],[-6.4,7.5,-1.5,3,1.5,3,"#FF5C9A"]),n.root.push(...Wh(6,0,4))}}),sali:ee({skin:le.brown,hair:"#2B1E14",style:"short",shirt:"#FF9F43",pants:"#FF9F43",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF5A5F"]),n.body.push(...ko("7",be,2.65)),n.armR.push(...Xh(0,-13.5,0))}}),sali_g:ee({skin:le.dark,hair:"#1E140E",style:"bun",shirt:"#3FA9F5",pants:"#3FA9F5",shoes:be,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"]),n.body.push(...ko("7",be,2.65)),n.armR.push(...Xh(0,-13.5,0))}}),ginga:ee({skin:le.tan,hair:"#2B1E14",style:"short",shirt:"#3FA9F5",pants:"#F4F4F8",shoes:le.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#2EC27E"],[-4,6,-6,1.5,1.5,2,"#2EC27E"],[-4.6,4,-6.4,1,2.5,1,"#2EC27E"]),n.body.push([0,0,0,9.4,1.2,5.4,xe],[2,-2,2.8,1,2.5,.6,xe])}}),ginga_g:ee({skin:le.tan,hair:"#2B1E14",style:"ponytail",shirt:xe,pants:"#F4F4F8",shoes:le.tan,extra:n=>{n.head.push([0,6.6,0,10.6,1.4,10.6,"#FF9F43"]),n.body.push([0,0,0,9.4,1.2,5.4,"#FF9F43"],[2,-2,2.8,1,2.5,.6,"#FF9F43"])}}),turbo:ee({skin:le.light,hair:"#C0452B",style:"none",shirt:"#2E2440",pants:"#3A3F6B",shoes:de,fringe:!1,extra:n=>qh(n,"#FF5A5F")}),turbo_g:ee({skin:le.light,hair:"#FF5C9A",style:"long",shirt:"#8E6CFF",pants:"#3A2A4D",shoes:de,extra:n=>qh(n,"#FF5C9A")}),ninja:ee({skin:le.light,style:"none",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:"#1E4F8C",faceColor:le.light,mask:"#2F7BD6",headColor:"#2F7BD6",extra:n=>Zh(n,xe)}),ninja_g:ee({skin:le.light,style:"none",shirt:"#D63B3B",pants:"#D63B3B",shoes:"#8C1E1E",faceColor:le.light,mask:"#D63B3B",headColor:"#D63B3B",extra:n=>Zh(n,be)}),wizard_b:ee({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#2F7BD6",pants:"#2F7BD6",shoes:de,extra:n=>Jh(n,"#2F7BD6")}),wizard_g:ee({skin:le.light,hair:"#F2C14E",style:"long",shirt:"#8E6CFF",pants:"#8E6CFF",shoes:de,extra:n=>Jh(n,"#8E6CFF")}),dancer_b:ee({skin:le.brown,hair:"#2B1E14",style:"short",shirt:"#2B2B35",pants:"#3FA9F5",shoes:be,fringe:!1,extra:n=>{n.head.push([0,8.5,0,10.8,2.8,10.8,"#FF5A5F"],[0,8.5,-6.5,9,.8,4,"#FF5A5F"]);for(let t=0;t<5;t++)n.body.push([-3+t*1.5,1.5+t*1.2,2.65,1.6,1.2,.3,xe])}}),dancer_g:ee({skin:le.tan,hair:"#2B1E14",style:"bun",shirt:"#FF9EC4",pants:"#FFD1E3",shoes:"#FF5C9A",extra:n=>{n.body.push([0,-1,0,13,2.4,9,"#FFB8D4"],[0,.5,0,11.5,1.2,8,"#FFD1E3"]),n.head.push([0,14,-1.5,3,1.6,1.6,"#FF5C9A"],[-1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"],[1.8,13.6,-1.5,1.6,2.4,1.6,"#FF5C9A"])}}),builder_b:ee({skin:le.light,hair:"#8B5A2B",style:"short",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>$h(n)}),builder_g:ee({skin:le.light,hair:"#8B5A2B",style:"long",shirt:"#FF9F43",pants:"#2F4A9C",shoes:"#6B4426",fringe:!1,extra:n=>$h(n)}),teacher_b:ee({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#9C9AC0",pants:"#3A3F6B",shoes:de,glasses:de,extra:n=>{n.body.push([0,4,2.6,1.2,4,.3,"#3FA9F5"]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),teacher_g:ee({skin:le.light,hair:"#8B5A2B",style:"long",shirt:"#2EC27E",pants:"#3A3F6B",shoes:de,glasses:de,extra:n=>{n.body.push([0,6,2.6,3,1.2,.3,be]),n.armR.push([0,-12,1.5,4.5,5.5,.8,"#FF5A5F"],[0,-11.5,2,3.5,4.5,.3,be])}}),police_b:ee({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#2F5DA8",pants:"#24325E",shoes:de,fringe:!1,extra:n=>Kh(n)}),police_g:ee({skin:le.brown,hair:"#2B1E14",style:"long",shirt:"#2F5DA8",pants:"#24325E",shoes:de,fringe:!1,extra:n=>Kh(n)}),fire_b:ee({skin:le.light,hair:"#6B3E26",style:"short",shirt:"#2B2B35",pants:"#2B2B35",shoes:de,fringe:!1,extra:n=>jh(n)}),fire_g:ee({skin:le.light,hair:"#C0452B",style:"long",shirt:"#2B2B35",pants:"#2B2B35",shoes:de,fringe:!1,extra:n=>jh(n)}),manager_b:ee({skin:le.tan,hair:"#2B1E14",style:"short",shirt:"#4A4E6B",pants:"#3A3D55",shoes:de,extra:n=>Qh(n)}),manager_g:ee({skin:le.tan,hair:"#2B1E14",style:"long",shirt:"#4A4E6B",pants:"#3A3D55",shoes:de,extra:n=>Qh(n)}),pilot_b:ee({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:de,fringe:!1,extra:n=>tu(n)}),pilot_g:ee({skin:le.light,hair:"#F2C14E",style:"long",shirt:"#1F3A6B",pants:"#1F3A6B",shoes:de,fringe:!1,extra:n=>tu(n)}),soldier_b:ee({skin:le.light,hair:"#2B1E14",style:"short",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>eu(n)}),soldier_g:ee({skin:le.tan,hair:"#2B1E14",style:"long",shirt:"#6B7F3A",pants:"#5C6E32",shoes:"#3B2A1A",fringe:!1,extra:n=>eu(n)})};function Wh(n,t,e){return[[n,t,e,4.4,4.4,4.4,be],[n,t+1.4,e+2.25,1.6,1.6,.2,de],[n+2.25,t+1.4,e,.2,1.6,1.6,de],[n,t+4.45,e,1.6,.2,1.6,de]]}function Xh(n,t,e){return[[n,t,e,5,5,5,"#E8762B"],[n,t,e,5.1,.4,5.1,de],[n,t,e,.4,5.1,5.1,de]]}function Yh(n,t){n.head.push([0,10,0,12.4,1.6,12.4,be],[0,-.6,-6,12.4,10.6,1,be],[6,-.6,0,1,10.6,12.4,be],[-6,-.6,0,1,10.6,12.4,be],[0,-.6,6,12.4,1,1,be],[0,.4,6,10.8,9.6,.6,"#CDEBFF","glass"],[3,11.6,0,.6,3,.6,"#C0C7D1"],[3,14.6,0,1.6,1.6,1.6,"#FF5A5F"]),n.body.push([0,.5,0,9.4,1.2,5.4,t],[0,3.5,2.6,3,2.6,.3,"#3FA9F5"],...ai(0,3.8,2.8,xe,.6)),n.body.push([0,1,-3.3,7,6,2,"#E0E0EA"])}function qh(n,t){n.head.push([0,9,0,11.6,2.6,11.6,t],[0,0,-5.8,11.6,11,1.2,t],[5.8,0,-.5,1.2,11,10.6,t],[-5.8,0,-.5,1.2,11,10.6,t],[0,6.4,5.9,9.6,2,.6,"#BDE7FF"],[5.9,5,2,.4,3,1,xe],[5.9,3,1,.4,3,1,xe]),n.body.push([-2,0,2.6,1,8,.3,t],[2,0,2.6,1,8,.3,t])}function Zh(n,t){n.head.push([0,7,0,10.6,1.4,10.6,t],[0,6.5,-5.8,2,2,1,t],[1,4.5,-6.3,1,3,.6,t],[-1,5,-6.3,1,2.5,.6,t]),n.body.push([0,0,0,9.4,1.2,5.4,t],[0,2,2.6,7,1,.3,"#1B1530"]),n.body.push([3,2,-3,.8,9,.8,"#C0C7D1"])}function Jh(n,t){n.head.push([0,9.5,0,13,1,13,t],[0,10.5,0,9,3,9,t],[0,13.5,-.3,6.5,3,6.5,t],[0,16.5,-.6,4,3,4,t],[0,19.5,-.9,2,2,2,t],...ai(0,11,4.6)),n.body.push([0,-5,0,10,5.2,6,t],...ai(-2,4,2.6,xe,.6),...ai(2,1,2.6,xe,.6),...ai(-1,-3,3.1,xe,.6)),n.armR.push([0,-15,1.5,.8,7,.8,"#8A5634"],...ai(0,-9,1.5,xe,.7))}function $h(n){n.head.push([0,8.5,0,11.2,3.2,11.2,xe],[0,8.5,.6,12.4,.8,12.4,xe],[0,11.7,0,2,.8,9,"#F5C518"]),n.body.push([0,2,2.6,9.2,1,.3,be],[0,5,2.6,9.2,1,.3,be]),n.armR.push([0,-15,1,.9,7,.9,"#8A5634"],[0,-9,1,3.5,1.6,1.6,"#9AA3AE"])}function Kh(n){n.head.push([0,8.5,0,11,3,11,"#24325E"],[0,8.5,6,9,.8,2.6,de],[0,9.5,5.6,1.6,1.6,.4,xe]),n.body.push([0,0,0,9.4,1.2,5.4,de],[-2.4,5,2.6,1.4,1.4,.3,xe],...ai(2,4.5,2.6,xe,.5))}function jh(n){n.head.push([0,8.5,0,11.4,3.2,11.4,"#E8473C"],[0,8.5,-.5,13.4,.9,13.4,"#E8473C"],[0,9,5.8,2.6,2.4,.4,xe]),n.body.push([0,1.5,0,9.4,1,5.4,xe],[0,4.5,0,9.4,1,5.4,xe]),n.armL.push([0,-4,0,3.4,1,3.6,xe]),n.armR.push([0,-4,0,3.4,1,3.6,xe]),n.legL.push([0,-3.5,0,4,.8,4.6,xe]),n.legR.push([0,-3.5,0,4,.8,4.6,xe])}function Qh(n){n.body.push([0,4,2.55,3,4,.3,be],[0,3,2.7,1,4.5,.3,"#E8473C"],[0,7.2,2.7,1.6,.8,.3,"#E8473C"]),n.armR.push([0,-14,0,2,5,6,"#8A5634"],[0,-9,0,1,1.2,2.4,"#5A3A22"])}function tu(n){n.head.push([0,8.5,0,11,3,11,be],[0,8.5,6,9,.8,2.6,de],[0,8.4,0,11.1,.8,11.1,de],[0,9.5,5.6,2.4,1.4,.4,Fr]),n.body.push([0,3,2.6,1,4,.3,Fr],[-2.4,5.5,2.6,2,.8,.3,Fr]),n.armL.push([0,-6,0,3.4,.8,3.6,Fr]),n.armR.push([0,-6,0,3.4,.8,3.6,Fr])}function eu(n){n.head.push([0,8.5,-.5,11,2.2,11,"#3E7B32"],[1.2,10.3,-.3,9,1.4,9,"#3E7B32"],[-3,9.6,5.1,1.4,1.4,.4,xe]),n.body.push([-2.3,4,2.6,2.6,2,.3,"#5C6E32"],[2.3,4,2.6,2.6,2,.3,"#5C6E32"],[0,0,0,9.4,1.2,5.4,"#3B2A1A"])}function ex(n,t){let e=n.fur,i=n.light;n.animal==="bunny"?(t.head.push([2.4,10,0,2.4,8,1.6,e],[-2.4,10,0,2.4,8,1.6,e],[2.4,11,.85,1.2,6,.2,"#FFB0CF"],[-2.4,11,.85,1.2,6,.2,"#FFB0CF"]),t.head.push([0,1,5.3,4,2.6,.8,i]),t.body.push([0,-3,-3,3.4,3,2,be])):n.animal==="cat"?(t.head.push([3.2,10,0,3,2.4,2,e],[-3.2,10,0,3,2.4,2,e],[3.2,12.4,0,1.4,1.2,1.6,e],[-3.2,12.4,0,1.4,1.2,1.6,e]),t.head.push([3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"],[-3.2,10.3,1.05,1.4,1.4,.2,"#FF8FB1"]),t.body.push([0,0,-3.5,1.8,1.8,3,e],[0,0,-5.2,1.8,9,1.8,e],[0,9,-5.2,1.8,1.8,1.8,i])):n.animal==="dog"?(t.head.push([5.6,1.5,.5,1.4,8,4.5,n.ears],[-5.6,1.5,.5,1.4,8,4.5,n.ears]),t.head.push([0,.5,5.9,5,3.4,1.8,i],[0,3.2,6.9,2,1,.4,de]),t.head.push([2.5,7.5,5.1,2.4,2.4,.2,i]),t.body.push([0,2,-3.5,1.8,1.8,3,e],[0,3.5,-5,1.8,3,1.8,e])):n.animal==="kangaroo"&&(t.head.push([2.6,10,-.5,2.2,6.5,1.4,e],[-2.6,10,-.5,2.2,6.5,1.4,e],[2.6,11,.3,1.1,4.5,.2,"#F1B7A0"],[-2.6,11,.3,1.1,4.5,.2,"#F1B7A0"]),t.head.push([0,.5,5.6,5,3.4,1.4,i]),t.body.push([0,.3,2.85,6.5,3.5,.8,i]),t.body.push([0,-7,-4.5,3.4,3.4,4,e],[0,-7,-8.5,2.8,2.4,4.5,e],[0,-7,-11.5,2.2,1.8,2,e]),n.baby&&t.body.push([0,2.5,3.6,3.4,3.2,2.6,e],[-.8,4.2,4.95,.6,.8,.2,de],[.8,4.2,4.95,.6,.8,.2,de],[-1,5.7,3.6,.8,1.4,.8,e],[1,5.7,3.6,.8,1.4,.8,e]),t.armL.push([0,-9,0,3.4,2.6,3.4,n.gloves]),t.armR.push([0,-9,0,3.4,2.6,3.4,n.gloves])),t.body.push([0,.5,2.55,6,6,.3,i])}var nx=Object.keys(wl);function Al(n,{shadows:t=!0}={}){let e=wl[n]||wl.boni,i=Te({},e);i.animal&&(i.skin=i.skin||i.fur,i.shirt=i.fur,i.pants=i.fur,i.shoes=i.light,i.hands=i.fur,i.faceColor=i.faceColor||i.fur,i.style="none");let s={head:[],body:[],armL:[],armR:[],legL:[],legR:[],root:[]},r=i.sleeve||i.shirt;s.head.push([0,0,0,10,10,10,i.headColor||i.faceColor||i.skin]),s.head.push(...Qg(i.style||"short",i.hair)),s.body.push([0,0,0,9,8,5,i.shirt]);for(let[L,G]of[[s.armL,1],[s.armR,-1]])L.push([0,-6,0,3,6,3.2,r],[0,-8.5,0,2.8,2.5,2.8,i.hands||i.skin]);for(let L of[s.legL,s.legR])L.push([0,-7,0,3.8,7,4,i.pants],[0,-7,.4,4,1.6,4.8,i.shoes]);i.animal&&ex(i,s),i.extra&&i.extra(s);let a=nr(n),o=(L,G)=>$n(L,{seed:a+G,jitter:.035,shadows:t}),l=new Ne,c=1/16,h=(L,G,tt,b,T)=>{let nt=new Ne;return nt.position.set(G*c,tt*c,b*c),nt.add(o(L,T)),l.add(nt),nt},u=h(s.legL,2.1,7,0,1),d=h(s.legR,-2.1,7,0,2),p=h(s.body,0,7,0,3),x=h(s.head,0,15,0,4),_=h(s.armL,6,14.5,0,5),g=h(s.armR,-6,14.5,0,6);s.root.length&&l.add(o(s.root,7));let m=document.createElement("canvas");m.width=20,m.height=20;let F=m.getContext("2d"),y=new wi(m);y.magFilter=Ve,y.minFilter=Ve,y.colorSpace=sn;let R=new Ge(new js(10*c,10*c),new ri({map:y}));R.position.set(0,5*c,5.02*c),x.add(R);let P="",D=L=>{L!==P&&(P=L,tx(F,i,L),y.needsUpdate=!0)};return D("happy"),{id:n,root:l,head:x,body:p,armL:_,armR:g,legL:u,legR:d,setMood:D,height:25*c}}function Tl(n,t,{walking:e=0,cheer:i=0,sleepy:s=0}){let r=Math.sin(t*9)*.7*e;n.legL.rotation.x=r,n.legR.rotation.x=-r;let a=i*(2.5+Math.sin(t*12)*.25);n.armL.rotation.x=-r*.9,n.armR.rotation.x=r*.9,n.armL.rotation.z=a,n.armR.rotation.z=-a;let o=e?Math.abs(Math.sin(t*9))*.04:0,l=i?Math.abs(Math.sin(t*7))*.25*i:0;n.body.position.y=7/16+o,n.head.position.y=15/16+o,n.armL.position.y=n.armR.position.y=14.5/16+o,n.root.position.y=l,n.head.rotation.z=s*.14,n.head.rotation.x=s*.1+Math.sin(t*2)*.03}var nu={_about:"House templates, shared by the 3D house (web/house/src/world.js) and the app (Layouts.kt). Floor tiles; rooms keep the app's numbering: 0 bedroom, 1 dining room, 2 living room, 3 bathroom, 4 garden. Doors: on the line x=c (axis x) or z=c (axis z), at position p along it. Windows: room+side (N z=z0, S z=z1, W x=x0, E x=x1) -> position(s) along that wall.",layouts:[{id:"classic",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:8,z1:16},{x0:8,z0:8,x1:16,z1:16},{x0:8,z0:0,x1:16,z1:8},{x0:16,z0:0,x1:24,z1:16,garden:!0}],doors:[{a:0,b:1,axis:"z",c:8,p:4},{a:0,b:3,axis:"x",c:8,p:4},{a:3,b:2,axis:"z",c:8,p:12},{a:1,b:2,axis:"x",c:8,p:12},{a:2,b:4,axis:"x",c:16,p:12}],windows:{"0N":2.5,"1W":12,"2S":[10,14],"3N":10.2}},{id:"long",price:0,rooms:[{x0:17,z0:0,x1:24,z1:8},{x0:0,z0:0,x1:8,z1:8},{x0:8,z0:0,x1:17,z1:8},{x0:24,z0:0,x1:30,z1:8},{x0:0,z0:8,x1:30,z1:15,garden:!0}],doors:[{a:1,b:2,axis:"x",c:8,p:4},{a:2,b:0,axis:"x",c:17,p:4},{a:0,b:3,axis:"x",c:24,p:4.5},{a:2,b:4,axis:"z",c:8,p:12.5}],windows:{"0N":20,"1N":4,"1W":4,"2N":[10.5,14.5],"3N":27,"3E":4.5,"0S":20.5,"1S":4}},{id:"corner",price:0,rooms:[{x0:0,z0:0,x1:8,z1:8},{x0:0,z0:8,x1:9,z1:15},{x0:0,z0:15,x1:9,z1:23},{x0:8,z0:0,x1:14,z1:8},{x0:9,z0:8,x1:19,z1:23,garden:!0}],doors:[{a:0,b:3,axis:"x",c:8,p:4},{a:0,b:1,axis:"z",c:8,p:4},{a:1,b:2,axis:"z",c:15,p:4.5},{a:2,b:4,axis:"x",c:9,p:19},{a:1,b:4,axis:"x",c:9,p:11.5}],windows:{"0N":2.5,"0W":4,"1W":11.5,"2W":[17,21],"2S":4.5,"3N":9.7,"3E":4}},{id:"courtyard",price:1500,rooms:[{x0:0,z0:0,x1:7,z1:8},{x0:17,z0:0,x1:24,z1:16},{x0:7,z0:0,x1:17,z1:8},{x0:0,z0:8,x1:7,z1:14},{x0:7,z0:8,x1:17,z1:16,garden:!0}],doors:[{a:0,b:2,axis:"x",c:7,p:4},{a:0,b:3,axis:"z",c:8,p:1.6},{a:2,b:1,axis:"x",c:17,p:4},{a:2,b:4,axis:"z",c:8,p:12},{a:1,b:4,axis:"x",c:17,p:12}],windows:{"0N":2.5,"0W":4,"2N":[10,14],"1N":20.5,"1E":[4,12],"3W":11,"3S":3.5}},{id:"villa",price:2500,rooms:[{x0:0,z0:0,x1:10,z1:9},{x0:12,z0:9,x1:20,z1:19},{x0:0,z0:9,x1:12,z1:19},{x0:10,z0:0,x1:16,z1:9},{x0:0,z0:19,x1:20,z1:27,garden:!0}],doors:[{a:0,b:3,axis:"x",c:10,p:5},{a:0,b:2,axis:"z",c:9,p:5},{a:3,b:1,axis:"z",c:9,p:14.5},{a:2,b:1,axis:"x",c:12,p:14},{a:2,b:4,axis:"z",c:19,p:6},{a:1,b:4,axis:"z",c:19,p:16}],windows:{"0N":[2.5,6.5],"0W":4.5,"2W":[12,16],"3N":11.7,"3E":4.5,"1E":[12,16],"1N":18}}]};var iu=nu.layouts,Rl=n=>iu.find(t=>t.id===n)||iu[0];function sx(){let n=null;try{window.Android&&window.Android.layout&&(n=window.Android.layout())}catch(t){}return n||(n=new URLSearchParams(location.search).get("layout")),Rl(n)}var su=sx();function rx(){let n=null;try{window.Android&&window.Android.world&&(n=JSON.parse(window.Android.world()))}catch(e){n=null}let t=new URLSearchParams(location.search).get("world");return!n&&t&&(n={houses:t.split(",").map((e,i)=>({layout:e,name:i?"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05EA\u05D5\u05DE\u05E8":"\u05D4\u05D1\u05D9\u05EA \u05E9\u05DC \u05E9\u05D7\u05E8"})),lots:[{title:"\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD",color:"#FFB86B"},{title:"\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA",color:"#8EC5FF"}]}),!n||!n.houses||!n.houses.length?{houses:[{layout:su.id}],street:!1}:(n.houses[0].layout=n.houses[0].layout||su.id,n.street=!0,n)}var ir=rx(),Ho=n=>({x0:Math.min(...n.map(t=>t.x0)),z0:Math.min(...n.map(t=>t.z0)),x1:Math.max(...n.map(t=>t.x1)),z1:Math.max(...n.map(t=>t.z1))}),ox=7;function ax(n){let t=Ho(n.rooms),e=t.x1,i=t.z1;if(!(i-t.z0>e-t.x0)||!ir.street)return n;let s=(h,u)=>({x:i-u,z:h}),r=n.rooms.map(h=>{let u=s(h.x0,h.z0),d=s(h.x1,h.z1);return ze(Te({},h),{x0:Math.min(u.x,d.x),x1:Math.max(u.x,d.x),z0:Math.min(u.z,d.z),z1:Math.max(u.z,d.z)})}),a=n.doors.map(h=>h.axis==="x"?ze(Te({},h),{axis:"z",c:h.c,p:i-h.p}):ze(Te({},h),{axis:"x",c:i-h.c,p:h.p})),o={N:"E",S:"W",W:"N",E:"S"},l={};Object.entries(n.windows||{}).forEach(([h,u])=>{let d=h[0],p=h.slice(1),x=o[p],_=g=>p==="W"||p==="E"?i-g:g;l[d+x]=Array.isArray(u)?u.map(_):_(u)});let c={to:s,back:(h,u)=>({x:u,z:i-h}),rot:3};return ze(Te({},n),{rooms:r,doors:a,windows:l,turn:c})}var Fl=Ho(Rl(ir.houses[0].layout).rooms).z1,ru=Fl,Ut=[],xn=[],ou={},Ie=[];{let n=0;ir.houses.forEach((t,e)=>{let i=ax(Rl(e===0?ir.houses[0].layout:t.layout)),s=Ho(i.rooms),r=e===0?0:n+ox-s.x0,a=Fl-s.z1,o=e*5;i.rooms.forEach((c,h)=>Ut.push({x0:c.x0+r,x1:c.x1+r,z0:c.z0+a,z1:c.z1+a,garden:!!c.garden,kind:h,house:e})),i.doors.forEach(c=>xn.push({a:c.a+o,b:c.b+o,axis:c.axis,c:c.c+(c.axis==="x"?r:a),p:c.p+(c.axis==="x"?a:r)})),Object.entries(i.windows||{}).forEach(([c,h])=>{let u=Number(c[0]),d=c.slice(1),p=d==="N"||d==="S"?r:a;ou[`${u+o}${d}`]=Array.isArray(h)?h.map(x=>x+p):h+p});let l={x0:s.x0+r,x1:s.x1+r,z0:s.z0+a,z1:s.z1+a};Ie.push(ze(Te(ze(Te({},t),{layout:i.id,first:o,ox:r,oz:a,turn:i.turn||null}),l),{garden:o+i.rooms.findIndex(c=>c.garden)})),n=Math.max(n,l.x1)})}var En=ir.street?Ut.length:-1,Yt={roads:[],lines:[],blocks:{},buildings:[],park:-1},Ir=[];if(ir.street){let n=Fl,t=9,e=Math.max(...Ie.map(O=>O.x1)),i=-14,s=Math.max(88,Math.ceil(e+27)),r=Math.round((i+s)/2-t/2),a=n+35,o=n+70,l=n+101,c=(O,W,it,ht,pt)=>(Ut.push({x0:W,x1:ht,z0:it,z1:pt,garden:!0,street:!0,kind:-1,house:-1,name:O}),Yt.roads.push(Ut.length-1),Ut.length-1),h=c("top",i,n,s,n+t);for(let O of Ie){let W=Ut[O.garden];xn.push({a:O.garden,b:h,axis:"z",c:n,p:Math.round((W.x0+W.x1)/2),gate:!0})}let u=c("left",i,n+t,i+t,a),d=c("left",i,a+t,i+t,o),p=c("right",s-t,n+t,s,a),x=c("right",s-t,a+t,s,o),_=c("mid",r,n+t,r+t,a),g=c("mid",r,a+t,r+t,o),m=c("cross",i-12,a,s+12,a+t),F=c("bottom",i,o,s,o+t),y=c("mid",r,o+t,r+t,l),R=(O,W,it,ht,pt,Ht=t)=>xn.push({a:O,b:W,axis:it,c:ht,p:pt,w:Ht});for(let[O,W,it]of[[h,u,i],[h,_,r],[h,p,s-t]])R(O,W,"z",n+t,it+t/2);for(let[O,W,it]of[[u,m,i],[_,m,r],[p,m,s-t]])R(O,W,"z",a,it+t/2);for(let[O,W,it]of[[m,d,i],[m,g,r],[m,x,s-t]])R(O,W,"z",a+t,it+t/2);for(let[O,W,it]of[[d,F,i],[g,F,r],[x,F,s-t]])R(O,W,"z",o,it+t/2);R(F,y,"z",o+t,r+t/2);let P={x0:i+t,x1:r,z0:n+t,z1:a};Ut.push(ze(Te({},P),{garden:!0,park:!0,kind:-2,house:-1,name:"park"}));let D=Ut.length-1;Yt.park=D;let L=Math.round((P.x0+P.x1)/2),G=Math.round((P.z0+P.z1)/2);R(D,h,"z",P.z0,L,2.6),R(D,m,"z",P.z1,L,2.6),R(D,u,"x",P.x0,G,2.6),R(D,_,"x",P.x1,G,2.6);let tt=(P.z0+P.z1)/2-.9-1.2,b={x0:P.x0+4,x1:P.x0+12,z0:tt-8,z1:tt},T={x0:P.x1-11,x1:P.x1-4,z0:tt-6,z1:tt};Ir.push(b,T),Yt.pond=b,Yt.play=T,Yt.trees=[[P.x0+2.5,P.z0+2.5],[P.x1-2.5,P.z0+2.5],[P.x0+2.5,P.z1-2.5],[P.x1-2.5,P.z1-2.5],[P.x0+16,P.z0+4],[P.x0+18,P.z1-4]];for(let[O,W]of Yt.trees)Ir.push({x0:O-.3,x1:O+.3,z0:W-.3,z1:W+.3});Yt.benches=[[L-3,P.z0+5.5],[L+3,P.z1-5.5]];for(let[O,W]of Yt.benches)Ir.push({x0:O-1,x1:O+1,z0:W-.35,z1:W+.35});Yt.lines=[{axis:"x",c:n+t/2,a:i+2,b:s-2,loop:!0},{axis:"x",c:o+t/2,a:i+2,b:s-2,loop:!0},{axis:"z",c:i+t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:s-t/2,a:n+2,b:o+t-2,loop:!0},{axis:"z",c:r+t/2,a:n+2,b:l},{axis:"x",c:a+t/2,a:i-12,b:s+12}],Yt.ring={x0:i+t/2,x1:s-t/2,z0:n+t/2,z1:o+t/2},Yt.box={x0:i,x1:s,vx:r,hz:a,bot:o,south:l,F:n,RW:t};let nt=(O,W,it,ht,pt,Ht,J,ot,yt)=>Yt.buildings.push({x:O,z:W,w:it,d:ht,floors:pt,color:Ht,sign:J,kind:ot,sub:yt}),st={x0:r+t,x1:s-t,z0:n+t,z1:a},N={x0:i+t,x1:r,z0:a+t,z1:o},X={x0:r+t,x1:s-t,z0:a+t,z1:o},$=(O,W)=>{let it=(O.x1-O.x0-2-(W-1)*1.5)/W;return[...Array(W)].map((ht,pt)=>({x:O.x0+1+it/2+pt*(it+1.5),w:it}))};$(st,3).forEach((O,W)=>nt(O.x,st.z0+6,O.w,9,1,["#FFB86B","#FF8FB1","#FFE28A"][W],["\u{1F6CB}\uFE0F \u05D7\u05E0\u05D5\u05EA \u05E8\u05D4\u05D9\u05D8\u05D9\u05DD","\u{1F9F8} \u05D7\u05E0\u05D5\u05EA \u05E6\u05E2\u05E6\u05D5\u05E2\u05D9\u05DD","\u{1F4FA} \u05DE\u05D5\u05E6\u05E8\u05D9 \u05D7\u05E9\u05DE\u05DC"][W],"shop")),$(st,2).forEach((O,W)=>nt(O.x,st.z1-6,O.w,8,1,["#E2D3FF","#FFD1B0"][W],["\u2615 \u05D1\u05D9\u05EA \u05E7\u05E4\u05D4","\u{1F366} \u05D2\u05DC\u05D9\u05D3\u05E8\u05D9\u05D4"][W],"shop")),$(N,2).forEach((O,W)=>nt(O.x,N.z0+6.5,O.w,9,2,["#8EC5FF","#9BE29B"][W],["\u{1F524} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D0\u05E0\u05D2\u05DC\u05D9\u05EA","\u2797 \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05D7\u05E9\u05D1\u05D5\u05DF"][W],"school")),$(N,2).forEach((O,W)=>nt(O.x,N.z1-6,O.w,8,2,["#FFF3A0","#C8B6FF"][W],["\u{1F4D6} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05E2\u05D1\u05E8\u05D9\u05EA","\u{1F52C} \u05D1\u05D9\u05EA \u05E1\u05E4\u05E8 \u05DC\u05DE\u05D3\u05E2\u05D9\u05DD"][W],"school"));let Q=$(X,3);nt(Q[0].x,X.z0+6,Q[0].w,8,4,"#D9D4CB","\u{1F3E2} \u05D1\u05E0\u05D9\u05D9\u05DF","tower"),nt(Q[1].x,X.z0+6,Q[1].w,8,2,"#E8F0F7","\u{1F3E5} \u05DE\u05E8\u05E4\u05D0\u05D4","clinic"),nt(Q[2].x,(X.z0+X.z1)/2,Q[2].w,X.z1-X.z0-4,7,"#E3B5A4","\u{1F3E2} \u05DE\u05D2\u05D3\u05DC","tower"),nt((Q[0].x+Q[1].x)/2,X.z1-5.5,Q[1].x-Q[0].x+Q[1].w,7,1,"#FF7B6B","\u{1F692} \u05EA\u05D7\u05E0\u05EA \u05DB\u05D9\u05D1\u05D5\u05D9","fire"),nt(i+4,o+t+7,12,8,1,"#F2F2F2","\u26FD \u05EA\u05D7\u05E0\u05EA \u05D3\u05DC\u05E7","gas"),nt(r+t+9,o+t+7,14,8,1,"#BFE3C0","\u{1F6D2} \u05DE\u05DB\u05D5\u05DC\u05EA","shop","Grocery store"),Yt.grocery=Yt.buildings[Yt.buildings.length-1],nt(r+t+26,o+t+7,10,8,1,"#FFE0E0","\u{1F4EE} \u05D3\u05D5\u05D0\u05E8","shop"),nt(i-8,n+18,7,8,1,"#F7E3C8","","home"),nt(i-8,a+t+12,7,8,1,"#E3F0D8","","home"),nt(s+8,n+18,8,8,1,"#DDE7F7","","home"),nt(s+8,a+t+12,8,9,2,"#F7DDE7","","home")}var li=n=>n>=0&&Ut[n]?Ut[n].house:-1,It=Ho(Ut),Ln={x0:Ie[0].x0,x1:Ie[0].x1,z0:Ie[0].z0,z1:Ie[0].z1},Pl={x:(Ln.x0+Ln.x1)/2,z:(Ln.z0+Ln.z1)/2},Ji=3,un=.16,On=1.7,Pr=2.3,sr=.16;function au(n,t=0){let e=s=>Ut[t+s],i=s=>({x:(e(s).x0+e(s).x1)/2,z:(e(s).z0+e(s).z1)/2});switch(n){case"nightstand":return{x:e(0).x1-.85,z:e(0).z0+.8};case"bedrug":return{x:i(0).x,z:i(0).z+.6};case"table":return{x:i(1).x,z:i(1).z+.2};case"livrug":return{x:i(2).x,z:i(2).z+.6};case"coffee":return{x:i(2).x,z:i(2).z+1.05};case"sink":return{x:e(3).x1-2.05,z:e(3).z0+.75};default:return null}}function lx(n){let t=xn.find(e=>e.gate&&e.a===Ie[n].garden);return t?{x:t.p,z:t.c,inside:{x:t.p,z:t.c-1},outside:{x:t.p,z:t.c+1.2}}:null}function he(n,t){for(let e=0;e<Ut.length;e++){let i=Ut[e];if(n>=i.x0&&n<i.x1&&t>=i.z0&&t<i.z1)return e}return-1}function Ti(n){let t=Ut[n];return new B((t.x0+t.x1)/2,0,(t.z0+t.z1)/2)}var rr=[];function lu(n,t){let e=0;for(let i of rr)n>i.x0&&n<i.x1&&t>i.z0&&t<i.z1&&(e=Math.max(e,i.y));return e}function cx(){let n=[];return Ut.forEach((t,e)=>{if(!t.garden)for(let i of["N","S","W","E"]){let s=i==="N"||i==="S"?"z":"x",r=i==="N"?t.z0:i==="S"?t.z1:i==="W"?t.x0:t.x1,a=s==="z"?t.x0:t.z0,o=s==="z"?t.x1:t.z1,l=xn.filter(h=>(h.a===e||h.b===e)&&h.axis===s&&h.c===r&&h.p>a&&h.p<o).map(h=>h.p).sort((h,u)=>h-u),c=i==="N"||i==="W"?1:-1;n.push({room:e,side:i,axis:s,c:r,from:a,to:o,doors:l,inward:c,lowered:!1,k:1})}}),n}function cu(n,t,e){let i=Ut[n],s={N:e-i.z0,S:i.z1-e,W:t-i.x0,E:i.x1-t},r="N";for(let c of["S","W","E"])s[c]<s[r]&&(r=c);let a=.7,o=Math.min(i.x1-a,Math.max(i.x0+a,t)),l=Math.min(i.z1-a,Math.max(i.z0+a,e));return r==="N"?{side:r,x:o,z:i.z0+un,rotY:0}:r==="S"?{side:r,x:o,z:i.z1-un,rotY:Math.PI}:r==="W"?{side:r,x:i.x0+un,z:l,rotY:Math.PI/2}:{side:r,x:i.x1-un,z:l,rotY:-Math.PI/2}}function hu(n){let t={walls:cx(),wallGroups:[]},e=ps(7),i=Pl,s=[],r=It;s.push([(r.x0+r.x1)/2*16,-6,(r.z0+r.z1)/2*16,(r.x1-r.x0+70)*16,2,(r.z1-r.z0+64)*16,"#8ED16F"]);let a=u=>u[Math.floor(e()*u.length)];Ut.forEach(u=>{if(!u.street)for(let d=u.x0;d<u.x1;d++)for(let p=u.z0;p<u.z1;p++){let x;u.kind===0?x=a(["#E8B98A","#E2B080","#EDC296"]):u.kind===1?x=(d+p)%2?"#B8C7E0":"#FFFFFF":u.kind===2?x=a(["#D29E6C","#C99463","#D8A673"]):u.kind===3?x=(d+p)%2?"#CDEBFF":"#FFFFFF":x=a(["#7ED957","#74CF4E","#86DE60","#6FC94A"]),s.push([(d+.5)*16,-3,(p+.5)*16,16,3,16,x])}});let o=[],l=(u,d)=>o.push([u*16,0,d*16,2,11,2,"#FFFFFF"],[u*16,11,d*16,1.4,1.4,1.4,"#F2EEE8"]);for(let u of Ie){let d=u.garden,p=Ut[d],x=xn.find(R=>(R.a===d||R.b===d)&&!R.gate),_=xn.find(R=>R.gate&&R.a===d),g=[];if(x){let R=x.axis==="x"?{x:x.c,z:x.p}:{x:x.p,z:x.c},P=x.axis==="x"?{x:x.c===p.x0?1:-1,z:0}:{x:0,z:x.c===p.z0?1:-1},D=_?{x:_.p,z:_.c}:{x:R.x+P.x*(p.x1-p.x0),z:R.z+P.z*(p.z1-p.z0)},L=x.axis==="x"?{x:D.x,z:R.z}:{x:R.x,z:D.z};for(let[G,tt]of[[R,L],[L,D]]){let b=Math.ceil(Math.hypot(tt.x-G.x,tt.z-G.z)/.9);for(let T=0;T<=b;T++)g.push({x:G.x+(tt.x-G.x)*T/Math.max(b,1),z:G.z+(tt.z-G.z)*T/Math.max(b,1)})}g.forEach((G,tt)=>{he(G.x,G.z)!==d&&!(_&&Math.abs(G.z-_.c)<.6)||s.push([G.x*16,-2.8,G.z*16,14,3,14,tt%2?"#D8D2C4":"#CFC8B8"])})}let m=(R,P)=>g.some(D=>Math.abs(D.x-R)<.8&&Math.abs(D.z-P)<.8),F=(p.x1-p.x0)*(p.z1-p.z0);for(let R=0;R<Math.round(F/5);R++){let P=p.x0+.3+e()*(p.x1-p.x0-.6),D=p.z0+.3+e()*(p.z1-p.z0-.6);m(P,D)||s.push([P*16,0,D*16,1.2,2+e()*2,1.2,"#5CB83A"])}let y=(R,P)=>{let D=he(R,P);return D>=0&&!Ut[D].garden};for(let R of["N","S","W","E"]){let P=R==="N"||R==="S",D=P?p.x0:p.z0,L=P?p.x1:p.z1,G=R==="N"?p.z0:R==="S"?p.z1:R==="W"?p.x0:p.x1,tt=R==="N"?p.z0+.1:R==="S"?p.z1-.1:R==="W"?p.x0+.1:p.x1-.1,b=R==="N"||R==="W"?-.4:.4,T=X=>P?[X,tt]:[tt,X],nt=X=>P?y(X,tt+b):y(tt+b,X),st=xn.filter(X=>(X.a===d||X.b===d)&&X.axis===(P?"z":"x")&&X.c===G).map(X=>X.p),N=X=>st.some($=>Math.abs(X-$)<.9);for(let X=D+.5;X<L;X+=1){if(nt(X)||N(X))continue;l(...T(X));let $=X+1;if($<L&&!nt($)&&!N($)){let[Q,O]=T(X+.5);o.push(P?[Q*16,6,O*16,16,1.5,1,"#FFFFFF"]:[Q*16,6,O*16,1,1.5,16,"#FFFFFF"])}}}}let c=(u,d)=>Ut.some(p=>u>p.x0-.6&&u<p.x1+.6&&d>p.z0-.6&&d<p.z1+.6);for(let u=0;u<40*Ie.length;u++){let d=It.x0-6+e()*(It.x1-It.x0+12),p=It.z0-6+e()*(ru-It.z0+6);c(d,p)||(e()<.5?s.push([d*16,-4,p*16,10,8,10,a(["#4CB050","#3E9B45","#5CC23A"])]):s.push([d*16,-4,p*16,3,7,3,a(["#FF8FB1","#FFD43B","#FFFFFF","#C9A0FF"])]))}En>=0&&ux(s,o,e,a);let h=$n(s,{seed:3,jitter:.03});return h.traverse(u=>{u.isMesh&&(u.castShadow=!1)}),n.add(h),n.add($n(o,{seed:11,jitter:.03})),En>=0&&n.add(mx()),t.roofs=[],En>=0&&Ie.forEach((u,d)=>{let p=[],x=u.roof||(d===0?"#F27BA8":"#4A90D9"),_="#"+new Kt(x).multiplyScalar(.85).getHexString();Ut.forEach(m=>{if(m.house!==d||m.garden)return;let F=m.x1-m.x0,y=m.z1-m.z0,R=(m.x0+m.x1)/2,P=(m.z0+m.z1)/2;for(let D=0;D<5;D++){let L=D*Math.min(F,y)*.11;if(F-L*2<=.4||y-L*2<=.4)break;p.push(bt(R,D*.4,P,F+.4-L*2,.4,y+.4-L*2,D%2?x:_))}});let g=$n(p,{seed:40+d,jitter:.03});g.position.y=Ji,n.add(g),t.roofs.push({house:d,group:g,k:1})}),t.wallParent=new Ne,n.add(t.wallParent),t.setWallColors=u=>hx(t,u),t}function hx(n,t){for(let e of n.wallGroups)n.wallParent.remove(e),e.traverse(i=>i.geometry&&i.geometry.dispose());n.wallGroups=[];for(let e of n.walls){let i=t[e.room]||"#FFF1DC",s=[],r=[],a=e.from;for(let d of e.doors)r.push([a,d-On/2,0,Ji],[d-On/2,d+On/2,Pr,Ji]),a=d+On/2;r.push([a,e.to,0,Ji]);let o=e.c+e.inward*un/2,l=(d,p,x,_,g,m=un,F=0,y)=>{let R=p-d;if(R<=0)return;let P=(d+p)/2,D=o+e.inward*F;e.axis==="z"?s.push([P*16,x*16,D*16,R*16,(_-x)*16,m*16,g,y]):s.push([D*16,x*16,P*16,m*16,(_-x)*16,R*16,g,y])};for(let[d,p,x,_]of r)l(d,p,x,_,i),l(d,p,x,Math.min(_,.18),"#FFFFFF",un+.04,.02),Ut[e.room].kind===3&&l(d,p,x,Math.min(_,1.3),"#9FD8F5",un+.04,.02),_>=Ji&&l(d,p,Ji-.12,Ji,"#FFFFFF",un+.02,0);for(let d of e.doors)l(d-On/2-.12,d-On/2,0,Pr,"#FFFFFF",un+.06,.02),l(d+On/2,d+On/2+.12,0,Pr,"#FFFFFF",un+.06,.02),l(d-On/2-.12,d+On/2+.12,Pr,Pr+.12,"#FFFFFF",un+.06,.02);let c=ou[`${e.room}${e.side}`],h=c==null?[]:Array.isArray(c)?c:[c];for(let d of h)l(d-1.05,d+1.05,1.05,2.55,"#FFFFFF",un+.06,0),l(d-.9,d+.9,1.2,2.4,"#BDE7FF",un+.08,0,"glow"),l(d-.04,d+.04,1.2,2.4,"#FFFFFF",un+.1,0),l(d-.9,d+.9,1.76,1.84,"#FFFFFF",un+.1,0);let u=$n(s,{seed:e.room*10+e.c,jitter:.015});u.scale.y=e.k,e.group=u,n.wallGroups.push(u),n.wallParent.add(u)}}function uu(n,t,e,i,s=!1,r=0){for(let o of n.roofs||[]){let l=o.house===r?0:1;o.k+=(l-o.k)*Math.min(1,i*5),o.group.visible=o.k>.03,o.group.position.y=Ji+(1-o.k)*4}let a=o=>(n.roofs||[]).some(l=>l.house===Ut[o].house&&l.k>.5);for(let o of n.walls){if(a(o.room)){o.lowered=!1,o.k+=(1-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k);continue}let l=o.axis==="z"?t.z:t.x,c=o.axis==="z"?e.z:e.x,h=!s&&(l-o.c)*(c-o.c)<0;o.lowered=h;let u=h?.12:1;o.k+=(u-o.k)*Math.min(1,i*8),o.group&&(o.group.scale.y=o.k)}}function fu(n,t,e){return n.walls.find(i=>i.room===t&&i.side===e)}var bt=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function ux(n,t,e,i){let{x0:s,x1:r,F:a}=Yt.box;for(let c of Yt.roads){let h=Ut[c];n.push(bt((h.x0+h.x1)/2,-.24,(h.z0+h.z1)/2,h.x1-h.x0,.16,h.z1-h.z0,"#D9D4CB"))}let o=(c,h,u)=>Yt.lines.some(d=>d!==u&&(d.axis==="x"?Math.abs(h-d.c)<2.6&&c>d.a-.1&&c<d.b+.1:Math.abs(c-d.c)<2.6&&h>d.a-.1&&h<d.b+.1));for(let c of Yt.lines){let h=c.b-c.a,u=(c.a+c.b)/2;c.axis==="x"?n.push(bt(u,-.1,c.c,h,.1,5,"#5B5F6B")):n.push(bt(c.c,-.1,u,5,.1,h,"#5B5F6B"))}for(let c of Yt.lines)for(let h=c.a+1.5;h<c.b-1;h+=3){let[u,d]=c.axis==="x"?[h,c.c]:[c.c,h];o(u,d,c)||n.push(c.axis==="x"?bt(u,0,d,1.4,.02,.18,"#FFFFFF"):bt(u,0,d,.18,.02,1.4,"#FFFFFF"))}for(let c of Yt.lines.filter(h=>h.axis==="z"))for(let h of Yt.lines.filter(u=>u.axis==="x")){let u=c.c,d=h.c;if(!(u<h.a-2.6||u>h.b+2.6||d<c.a-2.6||d>c.b+2.6))for(let p=-2;p<=2;p++){for(let x of[-4.2,4.2])d+x>c.a&&d+x<c.b&&n.push(bt(u+p*.9,0,d+x,.5,.02,1.6,"#FFFFFF"));for(let x of[-4.2,4.2])u+x>h.a&&u+x<h.b&&n.push(bt(u+x,0,d+p*.9,1.6,.02,.5,"#FFFFFF"))}}for(let c=Math.floor(s)+.5;c<r;c+=1)he(c,a-.5)>=0||t.push(bt(c,0,a-.25,1.02,.7,.5,i(["#4CB050","#47A84B","#52B655"])));for(let c of Yt.lines)for(let h=c.a+4;h<c.b-2;h+=11)for(let u of[-1,1]){let[d,p]=c.axis==="x"?[h,c.c+u*3.6]:[c.c+u*3.6,h];if(o(d,p,null)||he(d,p)<0||!Ut[he(d,p)].street)continue;let[x,_]=c.axis==="x"?[0,-u*.35]:[-u*.35,0];t.push(bt(d,0,p,.16,3.2,.16,"#59606E"),bt(d+x,3.2,p+_,c.axis==="x"?.3:.7,.12,c.axis==="x"?.7:.3,"#59606E"),bt(d+x*1.6,3.08,p+_*1.6,.36,.14,.36,"#FFF3B0","glow"))}dx(n,t,e,i);for(let c of Yt.buildings)px(c,t,e);let l=It;for(let c=0;c<160;c++){let h=l.x0-14+e()*(l.x1-l.x0+28),u=l.z0-14+e()*(l.z1-l.z0+28);if(he(h,u)>=0||fx(h,u,1.5)||Yt.buildings.some(p=>Math.abs(h-p.x)<p.w/2+1.5&&Math.abs(u-p.z)<p.d/2+1.5)||u>l.z0-2&&u<a&&h>l.x0&&h<l.x1)continue;let d=1.2+e()*1.2;n.push(bt(h,0,u,.3,d,.3,"#8B5A2B"),bt(h,d,u,1.6,1.4,1.6,i(["#4CB050","#3E9B45","#5CC23A"])))}}var fx=(n,t,e)=>Ut.some(i=>n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e);function dx(n,t,e,i){let s=Ut[Yt.park],r=(s.x0+s.x1)/2,a=(s.z0+s.z1)/2;n.push(bt(r,-.2,a,s.x1-s.x0,.18,s.z1-s.z0,"#6FCF4A"));for(let x=0;x<120;x++)n.push(bt(s.x0+.5+e()*(s.x1-s.x0-1),0,s.z0+.5+e()*(s.z1-s.z0-1),.08,.15+e()*.15,.08,"#5CB83A"));let o=xn.filter(x=>x.a===Yt.park);n.push(bt(r,-.04,a,s.x1-s.x0,.06,1.8,"#E6DFD2"),bt(Math.round(r),-.04,a,1.8,.06,s.z1-s.z0,"#E6DFD2"));for(let x of["N","S","W","E"]){let _=x==="N"||x==="S",g=_?s.x0:s.z0,m=_?s.x1:s.z1,F=x==="N"?s.z0:x==="S"?s.z1:x==="W"?s.x0:s.x1,y=F+(x==="N"||x==="W"?.15:-.15),R=o.filter(P=>P.axis===(_?"z":"x")&&P.c===F).map(P=>P.p);for(let P=g+.5;P<m;P+=1){if(R.some(G=>Math.abs(P-G)<1.4))continue;let[D,L]=_?[P,y]:[y,P];t.push(bt(D,0,L,_?1.02:.3,.55,_?.3:1.02,"#3E9B45"))}}let l=Yt.pond;n.push(bt((l.x0+l.x1)/2,-.1,(l.z0+l.z1)/2,l.x1-l.x0,.14,l.z1-l.z0,"#C9B79C")),n.push(bt((l.x0+l.x1)/2,-.06,(l.z0+l.z1)/2,l.x1-l.x0-.6,.14,l.z1-l.z0-.6,"#6EC6FF","glow")),n.push(bt(l.x0+2.5,.05,l.z0+3,.6,.3,.4,"#FFD43B"),bt(l.x0+2.75,.3,l.z0+3,.3,.25,.3,"#FFD43B")),n.push(bt(l.x1-2,.05,l.z1-2.5,1.4,.06,1.4,"#4CB050"));let c=Yt.play;n.push(bt((c.x0+c.x1)/2,-.05,(c.z0+c.z1)/2,c.x1-c.x0,.08,c.z1-c.z0,"#F2D7A0"));let h=c.x0+1.8,u=c.z0+2;t.push(bt(h,0,u,1.2,1.6,1.2,"#FF5C9A"),bt(h,1.6,u,1.4,.15,1.4,"#FFD43B"),bt(h,1.75,u,.1,.8,.1,"#FFFFFF"));for(let x=0;x<6;x++)t.push(bt(h+.9+x*.42,1.45-x*.27,u,.45,.12,.8,"#3FA9F5"));let d=c.x1-2.2,p=c.z1-2;t.push(bt(d-1.6,0,p,.15,2.2,.15,"#8E6CFF"),bt(d+1.6,0,p,.15,2.2,.15,"#8E6CFF"),bt(d,2.2,p,3.4,.15,.15,"#8E6CFF"));for(let x of[-.7,.7])t.push(bt(d+x,.6,p,.6,.08,.35,"#FF8A3D"),bt(d+x-.25,.68,p,.03,1.5,.03,"#59606E"),bt(d+x+.25,.68,p,.03,1.5,.03,"#59606E"));for(let[x,_]of Yt.trees)t.push(bt(x,0,_,.4,1.8,.4,"#8B5A2B"),bt(x,1.6,_,2.2,1.6,2.2,i(["#4CB050","#3E9B45"])),bt(x,3.2,_,1.4,.8,1.4,"#5CC23A"));for(let[x,_]of Yt.benches)t.push(bt(x,.35,_,2,.12,.6,"#C88A54"),bt(x,.47,_-.28,2,.5,.1,"#C88A54"),bt(x-.85,0,_,.12,.35,.5,"#59606E"),bt(x+.85,0,_,.12,.35,.5,"#59606E"))}function du(n){let t=n.w/2,e=n.d/2,i=[["S",0,1,e],["N",0,-1,e],["E",1,0,t],["W",-1,0,t]],s="S",r=1/0;for(let[a,o,l,c]of i)for(let h=.3;h<16&&h<r;h+=.5){let u=he(n.x+o*(c+h),n.z+l*(c+h));if(u>=0&&Ut[u].street){r=h,s=a;break}}return s}function pu(n){if(!n)return null;let t=du(n),[e,i,s]={S:[0,1,n.d/2],N:[0,-1,n.d/2],E:[1,0,n.w/2],W:[-1,0,n.w/2]}[t];for(let r=.3;r<16;r+=.25){let a=n.x+e*(s+r),o=n.z+i*(s+r),l=he(a,o);if(l>=0&&Ut[l].street)return{x:a+e*1,z:o+i*1,door:{x:n.x+e*s,z:n.z+i*s},face:t}}return null}function px(n,t,e){let s=n.floors*2.2+.6,r=n.w/2,a=n.d/2;t.push(bt(n.x,0,n.z,n.w,s,n.d,n.color)),t.push(bt(n.x,s,n.z,n.w+.3,.3,n.d+.3,"#"+new Kt(n.color).multiplyScalar(.8).getHexString()));let o=du(n);n.face=o;let l=(h,u,d)=>{if(h==="S"||h==="N"){let p=n.z+(h==="S"?a+.03:-a-.03);t.push(bt(n.x+u,d,p,.9,.9,.08,"#BDE7FF","glow"))}else{let p=n.x+(h==="E"?r+.03:-r-.03);t.push(bt(p,d,n.z+u,.08,.9,.9,"#BDE7FF","glow"))}};for(let h=0;h<n.floors;h++){let u=h*2.2+1;for(let d of["S","N","E","W"]){let p=d==="S"||d==="N"?n.w:n.d,x=Math.max(1,Math.floor((p-1)/2.2));for(let _=0;_<x;_++){let g=-p/2+p/x*(_+.5);h===0&&d===o&&Math.abs(g)<1.6||l(d,g,u)}}}let c=(h,u,d)=>{o==="S"||o==="N"?t.push(bt(n.x,0,n.z+(o==="S"?a+.06:-a-.06),h,u,.12,d)):t.push(bt(n.x+(o==="E"?r+.06:-r-.06),0,n.z,.12,u,h,d))};if(n.kind==="fire"?c(Math.min(n.w-2,6),2,"#C0392B"):n.kind==="gas"?c(1.4,1.8,"#59606E"):c(1.4,1.9,n.kind==="home"?"#8B5A2B":"#6B4E3D"),n.kind==="shop"&&(o==="S"||o==="N")){let h=n.z+(o==="S"?a+.5:-a-.5);for(let u=0;u<6;u++)t.push(bt(n.x-1.5+u*.6,2.15,h,.6,.12,1,u%2?"#FFFFFF":n.color))}if(n===Yt.grocery){let h=["#E53935","#FFB300","#7CB342","#FB8C00","#8E24AA","#43A047"];[-2.6,-1.9,1.9,2.6].forEach((u,d)=>{let[x,_]=o==="S"||o==="N"?[n.x+u,n.z+(o==="S"?a+.45:-a-.45)]:[n.x+(o==="E"?r+.45:-r-.45),n.z+u];t.push(bt(x,0,_,.6,.45,.6,"#B07A45")),t.push(bt(x,.45,_,.5,.12,.5,h[d%h.length]))})}if(n.kind==="home")for(let h=0;h<4;h++)t.push(bt(n.x,s+.3+h*.35,n.z,n.w+.4-h*1.2,.35,n.d+.4-h*1.2,h%2?"#E0645A":"#C8544B"));if(n.kind==="school"&&t.push(bt(n.x+r-1,s+.3,n.z,.1,2.2,.1,"#DDDDDD"),bt(n.x+r-.6,s+1.8,n.z,.8,.5,.05,n.color)),n.kind==="clinic"&&t.push(bt(n.x,s-1.2,n.z+a+.06,.9,.3,.06,"#E53935"),bt(n.x,s-1.5,n.z+a+.06,.3,.9,.06,"#E53935")),n.kind==="gas"){let h=n.z+(o==="S"?a+3:-a-3);t.push(bt(n.x,2.6,h,n.w,.3,4,"#E53935"));for(let u of[-3,3])t.push(bt(n.x+u,0,h,.3,2.6,.3,"#DDDDDD"),bt(n.x+u+.8,0,h,.6,1.2,.4,"#3FA9F5"))}n.top=s+(n.kind==="home"?1.6:n.kind==="school"?2.5:.3)}function Cl(n,t){let e=document.createElement("canvas"),i=e.getContext("2d"),s="bold 44px sans-serif",r="bold 30px sans-serif";i.font=s;let a=i.measureText(n).width;t&&(i.font=r,a=Math.max(a,i.measureText(t).width)),e.width=Math.ceil(a+48),e.height=t?116:72,i.fillStyle="rgba(255,255,255,0.94)";let o=22;i.beginPath(),i.moveTo(o,0),i.arcTo(e.width,0,e.width,e.height,o),i.arcTo(e.width,e.height,0,e.height,o),i.arcTo(0,e.height,0,0,o),i.arcTo(0,0,e.width,0,o),i.closePath(),i.fill(),i.direction="rtl",i.textAlign="center",i.textBaseline="middle",i.fillStyle="#3A2A4D",i.font=s,i.fillText(n,e.width/2,t?40:e.height/2+2),t&&(i.font=r,i.fillStyle="#7A6A8D",i.fillText(t,e.width/2,88));let l=new wi(e);l.colorSpace=sn;let c=new qi(new Ei({map:l,depthWrite:!1})),h=t?1.5:1;return c.scale.set(h*e.width/e.height,h,1),c}function mx(){let n=new Ne;for(let i of Ie){if(!i.name)continue;let s=lx(Ie.indexOf(i)),r=Cl(i.name);r.position.set(s?s.x:(i.x0+i.x1)/2,2.6,ru+.3),n.add(r)}for(let i of Yt.buildings){if(!i.sign)continue;let s=i.kind==="shop"||i.kind==="school",r=Cl(i.sign,i.sub||(s&&!/מכולת|דואר|קפה|גלידריה/.test(i.sign)?"\u05D1\u05E7\u05E8\u05D5\u05D1 \u{1F6A7}":null));r.position.set(i.x,i.top+1.3,i.z),n.add(r)}let t=Ut[Yt.park],e=Cl("\u{1F333} \u05D2\u05D9\u05E0\u05D4 \u05E6\u05D9\u05D1\u05D5\u05E8\u05D9\u05EA");return e.position.set((t.x0+t.x1)/2,3,t.z0+.5),n.add(e),n}var cr=.3,Ze=.25,we=0,ci=0,gs=It.x0,xs=It.z0;function Il(n,t,e,i){gs=Math.max(It.x0,Math.floor(n)),xs=Math.max(It.z0,Math.floor(t)),we=Math.round((Math.min(It.x1,Math.ceil(e))-gs)/Ze),ci=Math.round((Math.min(It.z1,Math.ceil(i))-xs)/Ze)}Il(It.x0,It.z0,It.x1,It.z1);var gu=[];Ut.forEach((n,t)=>{let e=[{axis:"z",c:n.z0,from:n.x0,to:n.x1},{axis:"z",c:n.z1,from:n.x0,to:n.x1},{axis:"x",c:n.x0,from:n.z0,to:n.z1},{axis:"x",c:n.x1,from:n.z0,to:n.z1}];for(let i of e){let s=xn.filter(r=>(r.a===t||r.b===t)&&r.axis===i.axis&&r.c===i.c).map(r=>({p:r.p,half:(r.w||On)/2}));gu.push(ze(Te({},i),{doors:s}))}});function xu(n,t,e){if(n<It.x0+e+sr||n>It.x1-e-sr||t<It.z0+e+sr||t>It.z1-e-sr||he(n,t)<0)return!0;for(let i of gu){let s=i.axis==="z"?t:n,r=i.axis==="z"?n:t;if(!(Math.abs(s-i.c)>=sr+e)&&!(r<i.from-e||r>i.to+e)&&!i.doors.some(a=>Math.abs(r-a.p)<a.half-e))return!0}for(let i of Ir)if(n>i.x0-e&&n<i.x1+e&&t>i.z0-e&&t<i.z1+e)return!0;return!1}var lr=Math.round((It.x1-It.x0)/Ze),Ll=Math.round((It.z1-It.z0)/Ze),Lr=null;function _u(){if(Lr)return Lr;Lr=new Uint8Array(lr*Ll);for(let n=0;n<Ll;n++)for(let t=0;t<lr;t++)Lr[n*lr+t]=xu(It.x0+(t+.5)*Ze,It.z0+(n+.5)*Ze,cr)?1:0;return Lr}function Dl(n,t,e){if(e!==cr)return xu(n,t,e);let i=Math.floor((n-It.x0)/Ze),s=Math.floor((t-It.z0)/Ze);return i<0||s<0||i>=lr||s>=Ll?!0:_u()[s*lr+i]===1}function zl(n,t,e,i){return n>e.x0-i&&n<e.x1+i&&t>e.z0-i&&t<e.z1+i}function Nl(n,t){let e=n,i=cr;return{blocked:(a,o)=>{if(Dl(a,o,i))return!0;for(let l of e)if(zl(a,o,l,i))return!0;for(let l of t)if((l.x-a)**2+(l.z-o)**2<(2*i)**2)return!0;return!1},blockedStatic:(a,o)=>{if(Dl(a,o,i))return!0;for(let l of e)if(zl(a,o,l,i))return!0;return!1},others:t,boxes:e}}var $i=n=>gs+(n+.5)*Ze,Ki=n=>xs+(n+.5)*Ze,or=n=>Math.min(we-1,Math.max(0,Math.floor((n-gs)/Ze))),ar=n=>Math.min(ci-1,Math.max(0,Math.floor((n-xs)/Ze)));function gx(n){let t=new Uint8Array(we*ci),e=_u(),i=Math.round((gs-It.x0)/Ze),s=Math.round((xs-It.z0)/Ze);for(let o=0;o<ci;o++){let l=(s+o)*lr+i;for(let c=0;c<we;c++)t[o*we+c]=e[l+c]}let r=cr,a=(o,l,c,h,u)=>{let d=Math.max(0,Math.floor((o-gs)/Ze)),p=Math.min(we-1,Math.floor((c-gs)/Ze)),x=Math.max(0,Math.floor((l-xs)/Ze)),_=Math.min(ci-1,Math.floor((h-xs)/Ze));for(let g=x;g<=_;g++)for(let m=d;m<=p;m++)u($i(m),Ki(g))&&(t[g*we+m]=1)};for(let o of n.boxes||[])a(o.x0-r,o.z0-r,o.x1+r,o.z1+r,(l,c)=>zl(l,c,o,r));for(let o of n.others||[])a(o.x-2*r,o.z-2*r,o.x+2*r,o.z+2*r,(l,c)=>(o.x-l)**2+(o.z-c)**2<(2*r)**2);return t}function xx(n,t){let e=new Float64Array(we*ci).fill(1/0),i=new Int32Array(we*ci).fill(-1),s=[],r=(l,c)=>{s.push([c,l]);let h=s.length-1;for(;h>0;){let u=h-1>>1;if(s[u][0]<=s[h][0])break;[s[u],s[h]]=[s[h],s[u]],h=u}},a=()=>{let l=s[0],c=s.pop();if(s.length){s[0]=c;let h=0;for(;;){let u=2*h+1,d=u+1,p=h;if(u<s.length&&s[u][0]<s[p][0]&&(p=u),d<s.length&&s[d][0]<s[p][0]&&(p=d),p===h)break;[s[p],s[h]]=[s[h],s[p]],h=p}}return l};e[t]=0,r(t,0);let o=[[1,0,1],[-1,0,1],[0,1,1],[0,-1,1],[1,1,1.414],[1,-1,1.414],[-1,1,1.414],[-1,-1,1.414]];for(;s.length;){let[l,c]=a();if(l>e[c])continue;let h=c%we,u=c/we|0;for(let[d,p,x]of o){let _=h+d,g=u+p;if(_<0||g<0||_>=we||g>=ci)continue;let m=g*we+_;if(n[m]||d&&p&&(n[u*we+_]||n[g*we+h]))continue;let F=l+x;F<e[m]&&(e[m]=F,i[m]=c,r(m,F))}}return{dist:e,prev:i}}function _x(n,t,e,i,s){let r=Math.hypot(i-t,s-e),a=Math.max(1,Math.ceil(r/.08));for(let o=1;o<=a;o++){let l=o/a;if(n.blocked(t+(i-t)*l,e+(s-e)*l))return!1}return!0}function yu(n,t,e,i,s){let a=Math.min(t,i)-7,o=Math.max(t,i)+7,l=Math.min(e,s)-7,c=Math.max(e,s)+7;if(a>It.x0||l>It.z0||o<It.x1||c<It.z1){Il(a,l,o,c);let u=mu(n,t,e,i,s);if(u)return u}return Il(It.x0,It.z0,It.x1,It.z1),mu(n,t,e,i,s)}function mu(n,t,e,i,s){let r=gx(n),a=ar(e)*we+or(t),o=[];if(r[a]){let m=-1,F=1/0;for(let y=Math.max(0,ar(e)-4);y<=Math.min(ci-1,ar(e)+4);y++)for(let R=Math.max(0,or(t)-4);R<=Math.min(we-1,or(t)+4);R++){let P=y*we+R,D=($i(R)-t)**2+(Ki(y)-e)**2;!r[P]&&D<F&&!Dl(($i(R)+t)/2,(Ki(y)+e)/2,.05)&&(F=D,m=P)}if(m<0)return null;a=m,o.push({x:$i(a%we),z:Ki(a/we|0)})}let{dist:l,prev:c}=xx(r,a),h=ar(s)*we+or(i),u={x:i,z:s};if(r[h]||n.blocked(i,s)){let m=-1,F=1/0,y=2.6,R=he(i,s),P=Math.ceil(y/Ze);for(let D=Math.max(0,ar(s)-P);D<=Math.min(ci-1,ar(s)+P);D++)for(let L=Math.max(0,or(i)-P);L<=Math.min(we-1,or(i)+P);L++){let G=D*we+L,tt=($i(L)-i)**2+(Ki(D)-s)**2;tt<=y*y&&l[G]<1/0&&tt<F&&he($i(L),Ki(D))===R&&(F=tt,m=G)}if(m<0)return null;h=m,u={x:$i(h%we),z:Ki(h/we|0)}}else if(l[h]===1/0)return null;let d=[];for(let m=h;m>=0&&m!==a;m=c[m])d.unshift({x:$i(m%we),z:Ki(m/we|0)});d.length?d[d.length-1]=u:d.push(u);let p=o.length?o[0]:{x:t,z:e},x=[],_=p,g=0;for(;g<d.length;){let m=g;for(let F=d.length-1;F>g;F--)if(_x(n,_.x,_.z,d[F].x,d[F].z)){m=F;break}x.push(d[m]),_=d[m],g=m+1}return o.concat(x)}var Kn=(n,t,e,i,s,r,a,o)=>[n*16,t*16,e*16,i*16,s*16,r*16,a,o];function yx(n,t){let e=t?5:2.6,i=t?1.6:1.4,s=[];if(s.push(Kn(0,.25,0,i,t?1.6:.6,e,n)),t){for(let a=0;a<5;a++)for(let o of[-1,1])s.push(Kn(o*(i/2+.02),1.05,-e/2+.7+a*.9,.05,.5,.7,"#BDE7FF","glow"));s.push(Kn(0,1.05,e/2+.02,i-.3,.6,.05,"#BDE7FF","glow"))}else s.push(Kn(0,.85,-.15,i-.2,.5,1.4,"#FFFFFF")),s.push(Kn(0,.9,.56,i-.3,.4,.04,"#BDE7FF","glow"),Kn(0,.9,-.86,i-.3,.4,.04,"#BDE7FF","glow"));for(let[a,o]of[[-1,1],[1,1],[-1,-1],[1,-1]])s.push(Kn(a*(i/2-.05),0,o*(e/2-.55),.3,.5,.5,"#2E2E36"));return s.push(Kn(-i/2+.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow"),Kn(i/2-.3,.45,e/2+.01,.3,.18,.04,"#FFF3B0","glow")),s.push(Kn(-i/2+.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow"),Kn(i/2-.3,.45,-e/2-.01,.3,.18,.04,"#FF4D4D","glow")),{g:$n(s,{seed:n.length*7,jitter:.02}),L:e}}function Vo(n){let t=[],e=0;for(let i=0;i<n.length;i++){let s=n[i],r=n[(i+1)%n.length],a=Math.hypot(r.x-s.x,r.z-s.z);t.push({a:s,b:r,len:a,from:e}),e+=a}return{total:e,at(i){i=(i%e+e)%e;let s=t.find(a=>i>=a.from&&i<a.from+a.len)||t[t.length-1],r=(i-s.from)/s.len;return{x:s.a.x+(s.b.x-s.a.x)*r,z:s.a.z+(s.b.z-s.a.z)*r,dx:(s.b.x-s.a.x)/s.len,dz:(s.b.z-s.a.z)/s.len}}}}function vu(n){if(En<0||!Yt.ring)return{update(){},cars:[]};let t=Yt.ring,e=1.25,i=(p,x)=>({x:p,z:x}),s=Vo([i(t.x0+e,t.z0+e),i(t.x1-e,t.z0+e),i(t.x1-e,t.z1-e),i(t.x0+e,t.z1-e)]),r=Vo([i(t.x0-e,t.z0-e),i(t.x0-e,t.z1+e),i(t.x1+e,t.z1+e),i(t.x1+e,t.z0-e)]),a=Yt.lines[4],o=Yt.lines[5],l=Vo([i(a.c-e,a.a+1),i(a.c-e,a.b-1),i(a.c+e,a.b-1),i(a.c+e,a.a+1)]),c=Vo([i(o.a+1,o.c+e),i(o.b-1,o.c+e),i(o.b-1,o.c-e),i(o.a+1,o.c-e)]),u=[[s,0,"#E53935"],[s,.5,"#3FA9F5"],[r,.2,"#FFD43B",!0],[r,.7,"#2EC27E"],[l,.1,"#FF9F43"],[c,.3,"#8E6CFF"],[c,.8,"#FFFFFF"]].map(([p,x,_,g])=>{let{g:m,L:F}=yx(_,g);return n.add(m),{loop:p,d:p.total*x,speed:0,max:g?3.2:4.5,g:m,L:F}});function d(p,x){for(let _ of u){let g=_.loop.at(_.d),m=!1;for(let D of x){let L=D.x-g.x,G=D.z-g.z,tt=L*g.dx+G*g.dz,b=Math.abs(L*g.dz-G*g.dx);if(tt>0&&tt<_.L/2+2.2&&b<1.3){m=!0;break}}for(let D of u){if(D===_||D.loop!==_.loop)continue;let L=((D.d-_.d)%_.loop.total+_.loop.total)%_.loop.total;if(L>0&&L<(_.L+D.L)/2+2){m=!0;break}}let F=m?0:_.max;_.speed+=(F-_.speed)*Math.min(1,p*(m?6:1.5)),_.d+=_.speed*p;let y=_.loop.at(_.d);_.g.position.set(y.x,0,y.z);let P=Math.atan2(y.dx,y.dz)-_.g.rotation.y;P=Math.atan2(Math.sin(P),Math.cos(P)),_.g.rotation.y+=P*Math.min(1,p*8)}}return{update:d,cars:u}}var Dn=new URLSearchParams(location.search),ur=Dn.get("thumb"),Mu=window.Android,Su={onReady(){},onMoved(n,t,e,i,s){console.log("moved",n,t,e,i,s)},onStore(n){console.log("store",n),_s.items=_s.items.map(t=>t.id===n?ze(Te({},t),{inRoom:!1}):t),hr.setState(JSON.stringify(_s))},onTapBuddy(n){hr.say(n,"\u05E9\u05DC\u05D5\u05DD! \u05D0\u05E0\u05D9 "+n)},onFocus(n){console.log("focus",n)},onAtShop(n,t){console.log("at shop",n,t)},onAte(n){console.log("ate",n)},onBuddyRoom(n,t){console.log("buddy room",n,t)},onHungryNo(n){hr.sayEn(n,n,"No! I'm hungry! Take me to the grocery store! \u{1F624}")}},wn={};for(let n of Object.keys(Su))wn[n]=(...t)=>{try{return Mu?Mu[n](...t):Su[n](...t)}catch(e){console.error("bridge "+n+": "+e.message)}};var An;try{An=new Qs({antialias:!0,alpha:!!ur,preserveDrawingBuffer:!!ur})}catch(n){An=new Qs({antialias:!1})}An.setPixelRatio(Math.min(window.devicePixelRatio||1,2));An.shadowMap.enabled=!0;An.shadowMap.type=gl;document.body.appendChild(An.domElement);var Je=new Co,nn=new mn(42,1,.3,600);Je.add(new Po(16777215,13214586,1.5));var Be=new Io(16777215,1.9);Be.castShadow=!0;Be.shadow.mapSize.set(ur?1024:2048,ur?1024:2048);Be.shadow.bias=-8e-4;Be.shadow.normalBias=.02;Je.add(Be,Be.target);function Ul(){let n=window.innerWidth||document.documentElement.clientWidth||1,t=window.innerHeight||document.documentElement.clientHeight||1;An.setSize(n,t,!1),An.domElement.style.width=n+"px",An.domElement.style.height=t+"px",nn.aspect=n/t,nn.updateProjectionMatrix()}window.addEventListener("resize",Ul);Ul();var ys={};function bu(n){if(!ys[n]){let t=El[n],e=t?t():[[0,0,0,8,8,8,"#FF5C9A"]];ys[n]={boxes:e,bounds:Vh(e)}}return ys[n]}var Dr=4/16,Re=n=>n.model||n.id;function Eu(n,t=n){let{boxes:e,bounds:i}=bu(n),s=$n(e,{seed:nr(n)}),r=new Ne;if(n==="ball"){let a=new Ne;a.position.y=Dr,s.position.y=-Dr,a.add(s),r.add(a),r.userData.spin=a}else r.add(s);return Object.assign(r.userData,{kind:"item",id:t,bounds:i}),r}if(ur){let[n,t]=ur.split(":"),e,i;if(n==="item"){e=Eu(t);let c=ys[t].bounds,h=gn[t]||{};if(i={w:c.w/16,h:c.h/16,d:c.d/16,cy:h.wall||h.fly?0:c.h/32},h.wall||h.fly){let u=1/0,d=-1/0;ys[t].boxes.forEach(p=>{u=Math.min(u,p[1]),d=Math.max(d,p[1]+p[4])}),i.cy=(u+d)/32,i.h=(d-u)/16}}else{let c=Al(t),h=Dn.get("mood")||"happy";if(c.setMood(h),Tl(c,.13,{cheer:h==="cheer"?1:0,sleepy:h==="sleepy"?1:0}),c.root.position.y=0,e=new Ne,e.add(c.root),h==="sleepy"){let u=new Ei({map:wu(),transparent:!0,depthWrite:!1});[[.45,1.65,.22],[.62,1.88,.3]].forEach(([d,p,x])=>{let _=new qi(u);_.position.set(d,p,.2),_.scale.setScalar(x),e.add(_)})}i={w:1,h:1.55,d:.7,cy:.82},(t==="wizard_b"||t==="wizard_g")&&(i={w:1,h:1.85,d:.7,cy:.95}),(t==="kangi"||t==="roni"||t==="boni"||t==="bobi")&&(i.h=1.75,i.cy=.9)}Je.add(e);let s=n==="item"?(gn[t]||{}).wall?.35:.55:.38,r=n==="item"?.42:.18,o=(Math.max(i.w,i.h,i.d)*1.25+.2)/Math.tan(nn.fov*Math.PI/360)*.62,l=new B(0,i.cy,0);nn.position.set(Math.sin(s)*Math.cos(r)*o,i.cy+Math.sin(r)*o,Math.cos(s)*Math.cos(r)*o),nn.lookAt(l),Be.position.set(3,8,6),Be.shadow.camera.left=Be.shadow.camera.bottom=-3,Be.shadow.camera.right=Be.shadow.camera.top=3,Be.shadow.camera.updateProjectionMatrix(),An.setClearColor(0,0),An.render(Je,nn),window.__thumbDone=!0}else try{Sx();let n=document.getElementById("msg");n&&(n.style.display="none")}catch(n){throw window.houseError&&window.houseError(n&&n.message?n.message:String(n)),n}var vx=0,Mx=setInterval(()=>{Ul(),++vx>20&&clearInterval(Mx)},250),hr,_s;function Sx(){Je.background=new Kt("#BFE6FF"),Je.fog=new To("#BFE6FF",45,90);let n=hu(Je),t=Pl,e=Math.max(Ln.x1-Ln.x0,Ln.z1-Ln.z0),i=Math.max(18,e*.75+2),s=(f,S)=>{Be.position.set(f+8,30,S+14),Be.target.position.set(f,0,S)};s(t.x,t.z),Be.shadow.camera.left=-i,Be.shadow.camera.right=i,Be.shadow.camera.top=i,Be.shadow.camera.bottom=-i,Be.shadow.camera.near=5,Be.shadow.camera.far=80,Be.shadow.camera.updateProjectionMatrix();let r=document.getElementById("overlay"),a={yaw:.55,pitch:.9,dist:13,target:Ti(0).setY(.6)},o={yaw:a.yaw,pitch:a.pitch,dist:a.dist,target:a.target.clone()},l=0,c=null,h=vu(Je),u=En>=0?pu(Yt.grocery):null,d=Math.max(34,Math.max(It.x1-It.x0,It.z1-It.z0)*1.05),p=!1;function x(){let f=Math.cos(a.pitch);nn.position.set(a.target.x+Math.sin(a.yaw)*f*a.dist,a.target.y+Math.sin(a.pitch)*a.dist,a.target.z+Math.cos(a.yaw)*f*a.dist),nn.lookAt(a.target)}function _(f,S){l=f,p=!1,o.target.copy(Ti(f)).setY(.6),o.dist=Ut[f].street?20:Ut[f].garden?17:12.5,S&&(a.target.copy(o.target),a.dist=o.dist)}let g=new Map,m=new Ne;Je.add(m);function F(f){let S=Ut[f.room]||Ut[0],M=gn[Re(f)]||{},w=Ie[li(f.room)]?Ie[li(f.room)].first:0,C=f.id.replace(/^o:/,"")===Re(f)&&au(Re(f),w);if(C&&he(C.x,C.z)===f.room)return C;let z=Math.min(1,Math.max(0,(f.x||0)/.85)),A=Math.min(1,Math.max(0,(f.y||0)/.85)),j=ps(nr(f.id));if(M.small&&y(f.room)){let fe=y(f.room);return{x:fe.x0+.3+j()*(fe.x1-fe.x0-.6),z:fe.z0+.3+j()*(fe.z1-fe.z0-.6)}}if(M.wall&&!S.garden)return{x:S.x0+1+z*6,z:S.z0+.2};let Rt=S.x0+1+z*(S.x1-S.x0-2),Lt=S.z0+1.3+Math.max(0,(A-.4)/.6)*(S.z1-S.z0-2.3);return{x:Rt,z:Lt}}let y=f=>rr.find(S=>S.room===f);function R(f,S){let M=ys[f]?ys[f].bounds:bu(f).bounds,w=M.w/32,C=M.d/32;return S%2?{hx:C,hz:w}:{hx:w,hz:C}}function P(f){let{obj:S,data:M}=f,w=gn[Re(M)]||{},C=M.gx,z=M.gz;if(C==null||z==null||isNaN(C)||isNaN(z)){let ut=F(M);C=ut.x,z=ut.z}let A=he(C,z);A<0&&(A=M.room||0),f.room=A;let j=Ut[A];if(w.wall&&!j.garden){let ut=cu(A,C,z);S.position.set(ut.x,1.85,ut.z),S.rotation.y=ut.rotY,f.wall=fu(n,A,ut.side),f.x=ut.x,f.z=ut.z}else{let{hx:ut,hz:Rt}=R(Re(M),M.rot||0);C=Math.min(j.x1-ut-.17,Math.max(j.x0+ut+.17,C)),z=Math.min(j.z1-Rt-.17,Math.max(j.z0+Rt+.17,z)),j.x1-j.x0<ut*2+.34&&(C=(j.x0+j.x1)/2);let Lt=j.garden&&!w.fly?xn.find(ae=>ae.gate&&ae.a===A):null;Lt&&Math.abs(C-Lt.p)<ut+1&&z+Rt>Lt.c-1.4&&(z=Lt.c-1.4-Rt);let fe=w.fly||w.wall?1.7:w.small?lu(C,z):0;S.position.set(C,fe,z),S.rotation.y=(M.rot||0)*Math.PI/2,f.wall=null,f.x=C,f.z=z,f.baseY=fe}}let D=f=>!!(gn[Re(f)]||{}).surface;function L(){rr.length=0;for(let f of g.values()){let S=gn[Re(f.data)]||{};if(!S.surface||f.wall)continue;let{hx:M,hz:w}=R(Re(f.data),f.data.rot||0);rr.push({id:f.data.id,room:f.room,x0:f.x-M,x1:f.x+M,z0:f.z-w,z1:f.z+w,y:S.surface})}}function G(f){let S=rr.find(w=>w.id===f.data.id);if(!S)return[];let M=[];for(let w of g.values()){let C=gn[Re(w.data)]||{};w===f||!C.small||!(w.baseY>0)||w.x>S.x0&&w.x<S.x1&&w.z>S.z0&&w.z<S.z1&&M.push({rec:w,dx:w.x-f.x,dz:w.z-f.z})}return M}function tt(){for(let f of g.values())(gn[Re(f.data)]||{}).small&&!(wt&&wt.rec===f)&&P(f)}function b(f){let S=new Set,M=f.filter(C=>D(C)).concat(f.filter(C=>!D(C))),w=!1;for(let C of M){if(!C.inRoom)continue;!w&&!D(C)&&(L(),w=!0),S.add(C.id);let z=g.get(C.id);if(!z){let A=Eu(Re(C),C.id);m.add(A),z={obj:A,data:C},g.set(C.id,z)}wt&&wt.rec===z||K.has(z)||C.locked&&z.data.locked&&z.x!=null||(z.data=C,P(z))}for(let[C,z]of g)S.has(C)||(m.remove(z.obj),g.delete(C));L()}let T=new Map,nt=new Ne;Je.add(nt);let st=!1,N="";function X(f,S=Math.random){let M=Ut[f];return new B(M.x0+1.2+S()*(M.x1-M.x0-2.4),0,M.z0+1.6+S()*(M.z1-M.z0-2.8))}function $(f,S,M){let w=he(f.x,f.z),C=[];if(w>=0&&w!==S){let z={[w]:null},A=[w];for(;A.length;){let Rt=A.shift();if(Rt===S)break;for(let Lt of xn){let fe=Lt.a===Rt?Lt.b:Lt.b===Rt?Lt.a:-1;fe>=0&&!(fe in z)&&(z[fe]={room:Rt,door:Lt},A.push(fe))}}let j=[],ut=S;for(;z[ut];)j.unshift({door:z[ut].door,from:z[ut].room,to:ut}),ut=z[ut].room;for(let{door:Rt,from:Lt,to:fe}of j){let ae=Ti(Lt),re=Ti(fe),an=Rt.axis==="z"?new B(Rt.p,0,Rt.c):new B(Rt.c,0,Rt.p),Xe=Rt.axis==="z"?Math.sign(ae.z-Rt.c):Math.sign(ae.x-Rt.c),fn=-Xe,Un=(Pi,jn)=>Rt.axis==="z"?new B(an.x,0,an.z+jn*Pi):new B(an.x+jn*Pi,0,an.z);C.push(Un(.8,Xe),an.clone(),Un(.8,fn))}}return C.push(M),C}function Q(f){let S=new Set;f.forEach((M,w)=>{S.add(M.id);let C=T.get(M.id);if(!C){let z=Al(M.model||M.id),A=new Ne;A.add(z.root),A.userData={kind:"char",id:M.id},z.root.traverse(Rt=>{Rt.userData.charId=M.id}),nt.add(A);let j=M.main?Ti(M.room).add(new B(.6,0,1.2)):X(M.room,ps(nr(M.id)));A.position.copy(j),A.rotation.y=.3,C=ze(Te({id:M.id},z),{holder:A,room:M.room,path:[],idle:1+Math.random()*3,talk:null,talkT:0,awake:!1,cheerT:0,phase:Math.random()*10}),T.set(M.id,C);let ut=Ht(C,j.x,j.z);ut&&A.position.set(ut.x,0,ut.z)}if(C.main=M.main,C.index=w,C.hunger=M.hunger||0,C.guest=!!M.locked,M.town&&(C.town=!0,C.awake=!0),C.room!==M.room){C.room=M.room;let z=he(C.holder.position.x,C.holder.position.z),A=!M.main&&(pe===C.id||C.stayT>0)||!!C.carrying;if(z!==M.room&&!A){C.task=null,Ot(C);let j=M.main?Ti(M.room).add(new B(.6,0,1.2)):X(M.room),ut=pt(C,j.x,j.z);C.path=ut||$(C.holder.position,M.room,j),C.goal=null}}});for(let[M,w]of T)!S.has(M)&&!w.town&&(nt.remove(w.holder),w.bubble&&w.bubble.remove(),T.delete(M))}function O(f,S,M=!0){let w=T.get(f);w&&(w.awake=!0,w.talk=S,w.talkName=null,w.talkT=3.2,w.cheerT=M?1.6:0)}function W(f,S,M,w=!1){let C=T.get(f);C&&(C.awake=!0,C.talk=M,C.talkName=S||null,C.talkT=Math.max(4.5,Math.min(9,M.length*.12)),C.cheerT=w?1.6:0)}function it(f){let S=[];for(let w of g.values()){let C=gn[Re(w.data)]||{};if(w.wall||C.wall||C.fly||C.flat||C.small&&w.baseY>0)continue;let{hx:z,hz:A}=R(Re(w.data),w.data.rot||0);S.push({x0:w.x-z,x1:w.x+z,z0:w.z-A,z1:w.z+A})}let M=[];for(let w of T.values())w!==f&&M.push({x:w.holder.position.x,z:w.holder.position.z});return Nl(S,M)}function ht(f){return f.map(S=>new B(S.x,0,S.z))}function pt(f,S,M){let w=yu(it(f),f.holder.position.x,f.holder.position.z,S,M);return w?ht(w):null}function Ht(f,S,M){let w=it(f);if(!w.blocked(S,M))return null;for(let C=.25;C<3;C+=.25)for(let z=0;z<16;z++){let A=S+Math.cos(z/16*Math.PI*2)*C,j=M+Math.sin(z/16*Math.PI*2)*C;if(he(A,j)===he(S,M)&&!w.blocked(A,j))return{x:A,z:j}}return null}let J=["\u05D0\u05D5-\u05D0\u05D5! \u{1F62E}","\u05D0\u05D5-\u05D0\u05D5... \u05D0\u05D9\u05DF \u05DC\u05D9 \u05D3\u05E8\u05DA \u05DC\u05E9\u05DD","\u05D0\u05D5-\u05D0\u05D5! \u05DE\u05E9\u05D4\u05D5 \u05D7\u05D5\u05E1\u05DD \u05DC\u05D9 \u05D0\u05EA \u05D4\u05D3\u05E8\u05DA"];function ot(f){f.path=[],f.goal=null,f.task=null,O(f.id,J[Math.floor(Math.random()*J.length)],!1),f.shakeT=.6}function yt(f){f.shakeT=.6,wn.onHungryNo(f.id)}function Gt(f,S){if(!u||!f)return!1;f.awake=!0,f.task=null,f.kick=null,Ot(f);let M=pt(f,u.x,u.z);return M?(f.path=M,f.goal=M.length?M[M.length-1].clone():null,f.waitT=0,f.stayT=60,S?(f.selfShop=!0,f.task={type:"shop"},pe===f.id&&V(null),M.length||Ee(f)):(Ms(u),f.atShop=!1),!0):(S||ot(f),!1)}function At(f,S,M){f.awake=!0,f.task=null,Ot(f);let w=pt(f,S,M);return w?(f.path=w,f.goal=w[w.length-1].clone(),f.waitT=0,f.stayT=25,Ms(f.goal),!0):(ot(f),!1)}let St={sit:["\u05D0\u05D9\u05D6\u05D4 \u05E0\u05D5\u05D7! \u{1F60C}","\u05D0\u05D7\u05DC\u05D4 \u05DE\u05E7\u05D5\u05DD \u05DC\u05E9\u05D1\u05EA \u{1F6CB}\uFE0F","\u05DE\u05E0\u05D5\u05D7\u05D4 \u05E7\u05D8\u05E0\u05D4 \u{1F60A}"],toilet:["\u{1F6BD} \u05E8\u05D2\u05E2, \u05EA\u05E4\u05D5\u05E1!","\u{1F6BD} \u05D0\u05E0\u05D9 \u05DB\u05D1\u05E8 \u05D9\u05D5\u05E6\u05D0/\u05EA...","\u{1F6BD} \u05E9\u05E7\u05D8, \u05D0\u05E0\u05D9 \u05D1\u05E9\u05D9\u05E8\u05D5\u05EA\u05D9\u05DD!"],bath:["\u{1F6C1} \u05D1\u05DC\u05D5\u05D1 \u05D1\u05DC\u05D5\u05D1!","\u{1F6C1} \u05D0\u05D9\u05D6\u05D4 \u05DB\u05D9\u05E3 \u05D1\u05D0\u05DE\u05D1\u05D8\u05D9\u05D4!","\u{1FAE7} \u05D1\u05D5\u05E2\u05D5\u05EA!"],bed:["\u05DC\u05D9\u05DC\u05D4 \u05D8\u05D5\u05D1 \u{1F634}","\u05E8\u05E7 \u05EA\u05E0\u05D5\u05DE\u05D4 \u05E7\u05D8\u05E0\u05D4... \u{1F634}"]},ue=f=>f[Math.floor(Math.random()*f.length)],Ct=f=>Gh[Re(f.data)];function H(f,S){let M=Ct(f),[w,C,z=0]=M.spots[S],A=(f.data.rot||0)*Math.PI/2,j=w/16,ut=C/16;return{x:f.x+j*Math.cos(A)+ut*Math.sin(A),z:f.z-j*Math.sin(A)+ut*Math.cos(A),yaw:A+z,y:M.y/16,kind:M.kind||"sit"}}function Oe(f,S,M){for(let w of T.values())if(w!==M&&(w.seat&&w.seat.id===f.data.id&&w.seat.i===S||w.task&&w.task.type==="sit"&&w.task.id===f.data.id&&w.task.i===S))return!0;return!1}function Ft(f,S,M){let w=it(f);for(let C of[0,Math.PI/2,-Math.PI/2,Math.PI]){let z=Math.sin(M.yaw+C),A=Math.cos(M.yaw+C);for(let j=.35;j<2.4;j+=.1){let ut=M.x+z*j,Rt=M.z+A*j;if(he(ut,Rt)===S.room&&!w.blocked(ut,Rt))return{x:ut,z:Rt}}}return null}function Zt(f,S,M,w){let C=Ct(S);if(!C||S.wall)return!1;if(f.seat&&f.seat.id===S.data.id)return!0;let z=C.spots.map((A,j)=>j).filter(A=>!Oe(S,A,f)).map(A=>({i:A,sp:H(S,A)})).sort((A,j)=>M?Math.hypot(A.sp.x-M.x,A.sp.z-M.z)-Math.hypot(j.sp.x-M.x,j.sp.z-M.z):0);if(!z.length)return w||O(f.id,"\u05D0\u05D9\u05DF \u05DE\u05E7\u05D5\u05DD \u05E4\u05E0\u05D5\u05D9 \u{1F648}",!1),!1;Ot(f);for(let{i:A,sp:j}of z){let ut=Ft(f,S,j);if(!ut)continue;let Rt=pt(f,ut.x,ut.z);if(Rt)return f.task={type:"sit",id:S.data.id,i:A,forever:!w},f.path=Rt,f.goal=Rt.length?Rt[Rt.length-1].clone():null,f.waitT=0,w||Ms(new B(j.x,0,j.z)),Rt.length||Ee(f),!0}return w||ot(f),!1}function Bt(f,S,M,w){let C=H(S,M);if(f.seat={id:S.data.id,i:M,kind:C.kind},f.seatT=w?1/0:12+Math.random()*14,f.path=[],f.goal=null,ce(f,S),f.eatAfter){f.eatAfter=!1,f.seatT=Math.max(f.seatT,Xt+3),fi(f);return}O(f.id,ue(St[C.kind]),!1)}function ce(f,S){let M=H(S,f.seat.i);f.holder.position.set(M.x,0,M.z),f.holder.rotation.y=M.yaw,f.seatY=M.y}function Ot(f){if(!f.seat)return;let S=g.get(f.seat.id),{kind:M,i:w}=f.seat;if(f.seat=null,f.root.rotation.x=0,S&&Ct(S)){let z=Ft(f,S,H(S,w));z&&f.holder.position.set(z.x,0,z.z)}let C=Ht(f,f.holder.position.x,f.holder.position.z);C&&f.holder.position.set(C.x,0,C.z),M==="toilet"&&O(f.id,"\u{1F9FC} \u05DC\u05D0 \u05DC\u05E9\u05DB\u05D5\u05D7 \u05DC\u05E9\u05D8\u05D5\u05E3 \u05D9\u05D3\u05D9\u05D9\u05DD!",!1)}function Qt(f,S,M){Ot(f);let w=f.holder.position,C=Math.atan2(S.x-w.x,S.z-w.z),z=it(f);for(let A=0;A<12;A++){let j=C+(A%2?1:-1)*Math.ceil(A/2)*(Math.PI/6),ut=S.x-Math.sin(j)*.62,Rt=S.z-Math.cos(j)*.62;if(he(ut,Rt)<0||z.blocked(ut,Rt))continue;let Lt=Math.hypot(ut-w.x,Rt-w.z)<.15?[]:pt(f,ut,Rt);if(Lt)return f.task={type:"kick",id:S.data.id,tries:0},M||(f.stayT=25),f.path=Lt,f.goal=Lt.length?Lt[Lt.length-1].clone():null,f.waitT=0,Lt.length||Ee(f),!0}return M||ot(f),!1}function Ee(f){let S=f.task;if(f.task=null,!S)return;if(S.type==="shop"){f.selfShop=!1,f.atShop=!0,f.holder.rotation.y=u?Math.atan2(u.door.x-f.holder.position.x,u.door.z-f.holder.position.z):0,f.homeT=6,wn.onAtShop(f.id,!0);return}if(S.type==="deliver"){Fi(f,S.eaters);return}if(S.type==="eat"){fi(f);return}let M=g.get(S.id);if(!M){f.eatAfter&&(f.eatAfter=!1,fi(f));return}if(S.type==="sit")Ct(M)&&!Oe(M,S.i,f)?Bt(f,M,S.i,S.forever):f.eatAfter&&(f.eatAfter=!1,fi(f));else if(S.type==="kick"){let w=f.holder.position;if(Math.hypot(M.x-w.x,M.z-w.z)>1.1){(S.tries||0)<3&&Qt(f,M,!0)&&(f.task.tries=(S.tries||0)+1);return}f.kick={rec:M,t:0,done:!1,forever:S.forever},f.holder.rotation.y=Math.atan2(M.x-w.x,M.z-w.z)}}let I=.5;function v(f,S){let M=f.kick;M.t+=S;let w=M.t/I;if(f.legR.rotation.x=w<.4?.7*(w/.4):.7-1.9*Math.min(1,(w-.4)/.35),f.legL.rotation.x=0,f.armL.rotation.x=-f.legR.rotation.x*.6,f.armR.rotation.x=f.legR.rotation.x*.6,!M.done&&w>=.6&&(M.done=!0,g.has(M.rec.data.id))){let C=f.holder.position,z=M.rec.x-C.x,A=M.rec.z-C.z,j=Math.hypot(z,A)||1,ut=5.5+Math.random()*1.5;et(M.rec,z/j*ut,A/j*ut,f),Math.random()<.5&&O(f.id,ue(["\u05D1\u05D5\u05DD! \u26BD","\u05E9\u05D5\u05D8! \u26BD","\u05D9\u05D0\u05DC\u05DC\u05D4! \u26BD"]),!1)}w>=1&&(f.kick=null)}let K=new Set;function et(f,S,M,w){f.vel={x:S,z:M},f.kicker=w||null,K.add(f)}function at(f){f.vel=null,K.delete(f),on(f)}let rt=1.2,Jt=7/16;function kt(f,S,M){let w=(f.data.rot||0)*Math.PI/2,C=S-f.x,z=M-f.z;return{lx:C*Math.cos(w)-z*Math.sin(w),lz:C*Math.sin(w)+z*Math.cos(w)}}function dt(f,S){if(!g.has(f.data.id)||wt&&wt.rec===f){K.delete(f),f.vel=null;return}let M=f.vel,w=[],C=[];for(let Lt of g.values()){if(Lt===f)continue;let fe=gn[Re(Lt.data)]||{};if(Lt.wall||fe.wall||fe.fly||fe.flat||fe.small&&Lt.baseY>0)continue;if(Re(Lt.data)==="goal"){C.push(Lt);continue}let{hx:ae,hz:re}=R(Re(Lt.data),Lt.data.rot||0);w.push({x0:Lt.x-ae,x1:Lt.x+ae,z0:Lt.z-re,z1:Lt.z+re})}let z=[];for(let Lt of T.values())Lt.seat||z.push({x:Lt.holder.position.x,z:Lt.holder.position.z});let A=Nl(w,z),j=!A.blocked(f.x,f.z),ut=Math.ceil(Math.hypot(M.x,M.z)*S/.08)||1;for(let Lt=0;Lt<ut;Lt++){let fe=S/ut,ae=f.x+M.x*fe,re=f.z+M.z*fe;if(j){let Xe=li(f.room),fn=(Un,Pi)=>A.blocked(Un,Pi)||li(he(Un,Pi))!==Xe;fn(ae,f.z)&&(M.x=-M.x*.65,ae=f.x),fn(ae,re)&&(M.z=-M.z*.65,re=f.z),fn(ae,re)&&(ae=f.x,re=f.z)}for(let Xe of C){let fn=kt(Xe,f.x,f.z),Un=kt(Xe,ae,re);if(Math.abs(Un.lx)<rt+Dr&&Math.abs(Un.lz)<Jt+Dr){if(fn.lz>=Jt&&Math.abs(Un.lx)<rt-.1){let jn=(Xe.data.rot||0)*Math.PI/2,Hn=Math.max(-rt+.3,Math.min(rt-.3,Un.lx)),zr=-.05;f.x=Xe.x+Hn*Math.cos(jn)+zr*Math.sin(jn),f.z=Xe.z-Hn*Math.sin(jn)+zr*Math.cos(jn),f.data=ze(Te({},f.data),{gx:f.x,gz:f.z}),P(f),xt(f,Xe),at(f);return}M.x=-M.x*.6,M.z=-M.z*.6,ae=f.x,re=f.z}}let an=Math.hypot(ae-f.x,re-f.z);if(an>0){let Xe=new B((re-f.z)/an,0,-(ae-f.x)/an);Xe.applyAxisAngle(new B(0,1,0),-f.obj.rotation.y);let fn=f.obj.userData.spin;fn&&fn.quaternion.premultiply(new ei().setFromAxisAngle(Xe,an/Dr))}f.data=ze(Te({},f.data),{gx:ae,gz:re}),P(f)}let Rt=Math.exp(-1.1*S);M.x*=Rt,M.z*=Rt,Math.hypot(M.x,M.z)<.25&&at(f)}function xt(f,S){let M=he(S.x,S.z),w=f.kicker;w&&T.has(w.id)&&O(w.id,"\u05D2\u05D5\u05D5\u05D5\u05D5\u05DC! \u26BD\u{1F389}");for(let C of T.values())C===w||C.asleep||he(C.holder.position.x,C.holder.position.z)===M&&O(C.id,ue(["\u05D9\u05E9! \u{1F389}","\u05D0\u05D9\u05D6\u05D4 \u05D2\u05D5\u05DC! \u{1F44F}","\u05D5\u05D5\u05D0\u05D5! \u26BD"]))}function te(f){if(Math.random()>.3||f.hunger>=2)return!1;let S=he(f.holder.position.x,f.holder.position.z),M=[...g.values()].filter(z=>z.room===S&&!z.wall),w=M.filter(z=>Re(z.data)==="ball"&&!z.vel),C=M.filter(z=>{let A=Ct(z);return A&&!A.kind});return w.length&&Math.random()<.45?Qt(f,ue(w),!0):C.length?Zt(f,ue(C),null,!0):!1}function ft(f,S,M){f.bubble||(f.bubble=document.createElement("div"),f.bubble.className="bubble",r.appendChild(f.bubble));let w=(M||"")+"|"+S;if(f.bubble.dataset.key!==w){if(f.bubble.dataset.key=w,f.bubble.textContent="",f.bubble.classList.toggle("en",!!M),M){let ut=document.createElement("div");ut.className="who",ut.textContent=M,f.bubble.appendChild(ut)}f.bubble.appendChild(document.createTextNode(S))}let C=f.holder.position.clone();C.y+=1.95,C.project(nn);let z=(C.x*.5+.5)*window.innerWidth,A=(-C.y*.5+.5)*window.innerHeight;f.bubble.style.display=C.z<1?"block":"none";let j=M?Math.min(120,window.innerWidth/2-4):90;f.bubble.style.left=Math.round(Math.min(window.innerWidth-j,Math.max(j,z)))+"px",f.bubble.style.top=Math.round(Math.max(30,A))+"px"}let Le=new Do,ne=new qt,Pt=new Xn(new B(0,1,0),0),Mt=new Map,lt=null,wt=null,Nt={id:null,t:0},_e=null;function U(f,S){let M=An.domElement.getBoundingClientRect();ne.set((f-M.left)/M.width*2-1,-((S-M.top)/M.height)*2+1),Le.setFromCamera(ne,nn)}function gt(f,S){U(f,S);let M=[];for(let C of g.values())C.obj.visible&&M.push(C.obj);for(let C of T.values())M.push(C.holder);let w=Le.intersectObjects(M,!0);for(let C of w){let z=C.object;for(;z&&!z.userData.kind;)z=z.parent;if(z){if(z.userData.kind==="item")return{kind:"item",id:z.userData.id,point:C.point};if(z.userData.kind==="char")return{kind:"char",id:z.userData.id,point:C.point}}}return null}function Y(f,S){U(f,S);let M=new B;return Le.ray.intersectPlane(Pt,M)?M:null}let ct=An.domElement;ct.addEventListener("pointerdown",f=>{if(ct.setPointerCapture(f.pointerId),Mt.set(f.pointerId,{x:f.clientX,y:f.clientY}),Mt.size===2){$e();let[M,w]=[...Mt.values()];lt={type:"pinch",d:Math.hypot(M.x-w.x,M.y-w.y),mx:(M.x+w.x)/2,my:(M.y+w.y)/2,dist:o.dist};return}if(Mt.size>2)return;let S=gt(f.clientX,f.clientY);lt={type:"press",x0:f.clientX,y0:f.clientY,x:f.clientX,y:f.clientY,t0:performance.now(),hit:S,moved:!1}}),ct.addEventListener("pointermove",f=>{if(!Mt.has(f.pointerId))return;let S=Mt.get(f.pointerId);if(Mt.set(f.pointerId,{x:f.clientX,y:f.clientY}),!lt)return;if(lt.type==="pinch"&&Mt.size>=2){let[C,z]=[...Mt.values()],A=Math.hypot(C.x-z.x,C.y-z.y);o.dist=Math.min(d,Math.max(4,lt.dist*lt.d/Math.max(A,1))),a.dist=o.dist;let j=(C.x+z.x)/2,ut=(C.y+z.y)/2;oe(j-lt.mx,ut-lt.my),lt.mx=j,lt.my=ut;return}if(lt.type!=="press"&&lt.type!=="turn"&&lt.type!=="drag")return;let M=f.clientX-S.x,w=f.clientY-S.y;if(lt.type==="press"){if(Math.hypot(f.clientX-lt.x0,f.clientY-lt.y0)<10)return;lt.moved=!0;let C=lt.hit;C&&C.kind==="item"&&!pe&&!(g.get(C.id)&&g.get(C.id).data.locked)?We(C):lt.type="turn"}lt.type==="turn"?(o.yaw-=M*.008,o.pitch=Math.min(1.45,Math.max(.25,o.pitch+w*.006)),a.yaw=o.yaw,a.pitch=o.pitch):lt.type==="drag"&&_n(f.clientX,f.clientY)});let _t=f=>{if(Mt.delete(f.pointerId),!!lt){if(lt.type==="pinch"){Mt.size===0&&(lt=null);return}lt.type==="press"&&!lt.moved&&ye(lt.hit,f.clientX,f.clientY),lt.type==="drag"&&$e(),lt=null}};ct.addEventListener("pointerup",_t),ct.addEventListener("pointercancel",_t),ct.addEventListener("wheel",f=>{f.preventDefault(),o.dist=Math.min(d,Math.max(4,o.dist*(f.deltaY>0?1.1:.9)))},{passive:!1});function oe(f,S){c=null;let M=a.dist*.0018,w=new B(Math.cos(a.yaw),0,-Math.sin(a.yaw)),C=new B(-Math.sin(a.yaw),0,-Math.cos(a.yaw));o.target.addScaledVector(w,-f*M).addScaledVector(C,S*M),o.target.x=Math.min(It.x1+2,Math.max(It.x0-2,o.target.x)),o.target.z=Math.min(It.z1+2,Math.max(It.z0-2,o.target.z)),a.target.copy(o.target)}function ye(f,S,M){if(f&&f.kind==="char"&&T.get(f.id)&&T.get(f.id).guest){wn.onTapBuddy(f.id);return}if(f&&f.kind==="char"){if(pe===f.id){V(null);return}V(f.id),wn.onTapBuddy(f.id);return}if(pe){let z=T.get(pe),A=f?f.point.clone().setY(0):Y(S,M);if(!z||!A)return;let j=f&&f.kind==="item"?g.get(f.id):null;if(z.hunger>=2&&!(u&&!j&&Math.hypot(A.x-u.x,A.z-u.z)<9)){yt(z);return}if(j&&Ct(j)){z.awake=!0,z.stayT=25,Zt(z,j,A,!1);return}if(j&&Re(j.data)==="ball"){z.awake=!0,Qt(z,j,!1);return}if(he(A.x,A.z)<0){V(null);return}At(z,A.x,A.z);return}if(!f){let z=Y(S,M),A=performance.now();if(z){let j=he(z.x,z.z);if(j>=0&&Nt.id==="floor"+j&&A-Nt.t<350){li(j)===0&&wn.onFocus(j),_(j),Nt={id:null,t:0};return}Nt={id:"floor"+j,t:A}}return}let w=g.get(f.id)&&g.get(f.id).data.locked,C=performance.now();if(!w&&Nt.id===f.id&&C-Nt.t<350){clearTimeout(_e),Nt={id:null,t:0},wn.onStore(f.id);return}Nt={id:f.id,t:C},clearTimeout(_e),_e=setTimeout(()=>{let z=g.get(f.id);if(!z)return;let A=gn[Re(z.data)]||{};if(Re(z.data)==="ball"){let ut=z.x-nn.position.x,Rt=z.z-nn.position.z,Lt=Math.hypot(ut,Rt)||1;et(z,ut/Lt*4,Rt/Lt*4,null);return}if(A.wall&&!Ut[z.room].garden||z.data.locked)return;let j=G(z);if(z.data=ze(Te({},z.data),{rot:((z.data.rot||0)+1)%4,gx:z.x,gz:z.z}),P(z),on(z),A.surface){L();for(let ut of j)ut.rec.data=ze(Te({},ut.rec.data),{gx:z.x+ut.dz,gz:z.z-ut.dx,rot:((ut.rec.data.rot||0)+1)%4}),P(ut.rec),on(ut.rec);tt()}},360)}function We(f){lt.type="drag";let S=g.get(f.id);if(!S){lt.type="turn";return}let M=Y(lt.x0,lt.y0)||new B(S.x,0,S.z);wt={kind:"item",rec:S,dx:S.x-M.x,dz:S.z-M.z,on:G(S)}}function _n(f,S){if(!wt)return;let M=Y(f,S);if(!M)return;let w=Math.min(Ln.x1-.3,Math.max(Ln.x0+.3,M.x+wt.dx)),C=Math.min(Ln.z1-.3,Math.max(Ln.z0+.3,M.z+wt.dz));if(li(he(w,C))!==0)return;let z=wt.rec;z.data=ze(Te({},z.data),{gx:w,gz:C}),P(z),me(),z.obj.position.y+=.25;for(let A of wt.on)A.rec.obj.position.y+=.25}function me(){if(!wt.on.length&&!D(wt.rec.data))return;let f=wt.rec;L();for(let S of wt.on)S.rec.data=ze(Te({},S.rec.data),{gx:f.x+S.dx,gz:f.z+S.dz}),P(S.rec)}function $e(){if(!wt)return;let f=wt.rec;P(f),me(),on(f);for(let M of wt.on)on(M.rec);let S=D(f.data);wt=null,S&&tt()}function on(f){if(f.data.locked){f.data=ze(Te({},f.data),{gx:f.x,gz:f.z});return}f.data=ze(Te({},f.data),{gx:f.x,gz:f.z,room:f.room});let S=Ie[0],M=f.x-S.ox,w=f.z-S.oz,C=f.data.rot||0;if(S.turn){let z=S.turn.back(M,w);M=z.x,w=z.z,C=(C+4-S.turn.rot)%4}wn.onMoved(f.data.id,M,w,C,f.room)}let pe=null,Go=new bi({color:"#FFD43B",transparent:!0,opacity:.95,depthWrite:!1}),kn=new Ge(new Cr(.42,.56,32),Go);kn.rotation.x=-Math.PI/2,kn.visible=!1,Je.add(kn);let vs=new bi({color:"#FF5C9A",transparent:!0,opacity:0,depthWrite:!1}),hi=new Ge(new Cr(.16,.3,24),vs);hi.rotation.x=-Math.PI/2,Je.add(hi);let Ci=0;function Ms(f){hi.position.set(f.x,.04,f.z),Ci=1.4}let yn=document.createElement("div");yn.id="joy",yn.innerHTML='<div class="knob"></div><button class="close" title="close">\u2716</button>',document.body.appendChild(yn);let Wo=yn.querySelector(".knob"),ge={id:null,x:0,y:0,cx:0,cy:0},E=52;function k(){Wo.style.transform=`translate(${ge.x*E}px, ${ge.y*E}px)`}yn.addEventListener("pointerdown",f=>{if(f.target.classList.contains("close"))return;f.preventDefault(),f.stopPropagation(),yn.setPointerCapture(f.pointerId);let S=yn.getBoundingClientRect();ge.id=f.pointerId,ge.cx=S.left+S.width/2,ge.cy=S.top+S.height/2,q(f)});function q(f){let S=(f.clientX-ge.cx)/E,M=(f.clientY-ge.cy)/E,w=Math.hypot(S,M);w>1&&(S/=w,M/=w),ge.x=S,ge.y=M,k()}yn.addEventListener("pointermove",f=>{f.pointerId===ge.id&&q(f)});let Z=f=>{f.pointerId===ge.id&&(ge.id=null,ge.x=ge.y=0,k())};yn.addEventListener("pointerup",Z),yn.addEventListener("pointercancel",Z),yn.querySelector(".close").addEventListener("click",f=>{f.stopPropagation(),V(null)});function V(f){let S=f&&T.get(f);S&&S.selfShop&&(wn.onHungryNo(f),f=null),pe=f&&T.has(f)?f:null,kn.visible=!!pe,yn.style.display=pe?"block":"none",ge.id=null,ge.x=ge.y=0,k()}V(null);function vt(f,S){let M=Math.hypot(ge.x,ge.y);if(M<.15){f.joyWalk=0;return}f.task=null,f.kick=null,Ot(f);let w=new B(Math.cos(a.yaw),0,-Math.sin(a.yaw)),C=new B(-Math.sin(a.yaw),0,-Math.cos(a.yaw)),z=w.multiplyScalar(ge.x).addScaledVector(C,-ge.y),A=3.4*Math.min(1,M),j=f.holder.position,ut=it(f),Rt=ut.blocked(j.x,j.z),Lt=(an,Xe)=>!ut.blocked(an,Xe)||Rt&&!ut.blockedStatic(an,Xe)&&Et(ut,an,Xe)>Et(ut,j.x,j.z),fe=z.x*A*S/Math.max(M,1e-6)*Math.min(1,M),ae=z.z*A*S/Math.max(M,1e-6)*Math.min(1,M);Lt(j.x+fe,j.z+ae)?(j.x+=fe,j.z+=ae):Lt(j.x+fe,j.z)?j.x+=fe:Lt(j.x,j.z+ae)&&(j.z+=ae),f.path=[],f.goal=null,f.stayT=25,f.awake=!0,Dt(f,Math.atan2(z.x,z.z),S),f.joyWalk=1,o.target.set(j.x,.6,j.z),p=!1;let re=he(j.x,j.z);re>=0&&(l=re)}function Et(f,S,M){let w=1/0;for(let C of f.others)w=Math.min(w,Math.hypot(C.x-S,C.z-M));return w}function Dt(f,S,M){let w=S-f.holder.rotation.y;w=Math.atan2(Math.sin(w),Math.cos(w)),f.holder.rotation.y+=w*Math.min(1,M*10)}let zt=(f,S,M)=>{let w=document.createElement("button");w.textContent=f,w.title=S,w.addEventListener("click",C=>{C.stopPropagation(),M()}),document.getElementById("buttons").appendChild(w)},Vt=!1;try{Vt=localStorage.getItem("wallsUp")==="1"}catch(f){}zt("\u2795","zoom in",()=>{o.dist=Math.max(4,o.dist*.75)}),zt("\u2796","zoom out",()=>{o.dist=Math.min(Math.max(d,e*1.6),o.dist*1.33),o.dist>=d-.5&&En>=0&&(o.target.set((It.x0+It.x1)/2,.6,(It.z0+It.z1)/2),o.pitch=Math.max(o.pitch,1))}),zt("\u{1F504}","turn",()=>{o.yaw+=Math.PI/2}),zt("\u{1F3E0}","whole house",()=>{if(p){_(l);return}p=!0,o.target.set(t.x,.6,t.z),o.dist=Math.max(27,e*1.15),o.pitch=Math.max(o.pitch,.9)}),zt("\u{1F9F1}","walls",()=>{Vt=!Vt;try{localStorage.setItem("wallsUp",Vt?"1":"0")}catch(f){}Wt.classList.toggle("on",Vt)});let Wt=document.getElementById("buttons").lastElementChild;Wt.classList.toggle("on",Vt);let $t=new Lo,ve=0,Ke=[],ke=0;function zn(){try{Fe()}catch(f){++ke===1&&window.houseError&&window.houseError(f&&f.message?f.message:String(f))}requestAnimationFrame(zn)}function Fe(){let f=Math.min(.05,$t.getDelta());ve+=f;let S=Math.min(1,f*6);a.yaw+=(o.yaw-a.yaw)*S,a.pitch+=(o.pitch-a.pitch)*S,a.dist+=(o.dist-a.dist)*S,a.target.lerp(o.target,S),x(),En>=0&&s(Math.round(a.target.x/4)*4,Math.round(a.target.z/4)*4);let M=T.get(pe)||[...T.values()].find(A=>A.main),w=M?li(he(M.holder.position.x,M.holder.position.z)):0;uu(n,nn.position,a.target,f,Vt,w);let C=[];for(let A of T.values())C.push({x:A.holder.position.x,z:A.holder.position.z});if(h.update(f,C),c){let A=T.get(c);!A||!A.path.length&&!A.task?c=null:o.target.set(A.holder.position.x,.6,A.holder.position.z)}Je.fog.near=45+a.dist*1.5,Je.fog.far=90+a.dist*3;for(let A of g.values())A.obj.visible=!(A.wall&&A.wall.k<.6),(gn[Re(A.data)]||{}).fly&&!(wt&&wt.rec===A)&&(A.obj.position.y=A.baseY+Math.sin(ve*2+A.x)*.15,A.obj.rotation.y=(A.data.rot||0)*Math.PI/2+Math.sin(ve*.7+A.z)*.6);let z=!1;pe&&!T.has(pe)&&V(null);for(let A of T.values()){let j=st&&!A.awake,ut=0;if(A.stayT>0&&(A.stayT-=f),A.seat&&!(pe===A.id&&ge.id!=null&&Math.hypot(ge.x,ge.y)>=.15)){let ae=g.get(A.seat.id);!ae||ae.wall||!Ct(ae)?Ot(A):(ce(A,ae),A.seatT-=f,A.seatT<=0&&!j&&(Ot(A),A.idle=1+Math.random()*3))}else if(!A.kick){if(pe===A.id&&ge.id!=null)vt(A,f),ut=A.joyWalk;else if(A.path.length){let ae=A.path[0],re=new B().subVectors(ae,A.holder.position).setY(0),an=!A.town&&A.goal&&(Ut[he(A.holder.position.x,A.holder.position.z)]||{}).street,fn=(A.main||A.goal?3.2:1.6)*(an?1.8:1)*f,Un=A.holder.position.x+(re.length()>0?re.x/re.length()*Math.min(fn,re.length()):0),Pi=A.holder.position.z+(re.length()>0?re.z/re.length()*Math.min(fn,re.length()):0),jn=!1;for(let Hn of T.values()){if(Hn===A)continue;let zr=Math.hypot(Hn.holder.position.x-A.holder.position.x,Hn.holder.position.z-A.holder.position.z),Ol=Math.hypot(Hn.holder.position.x-Un,Hn.holder.position.z-Pi);if(Ol<cr*2&&Ol<zr){jn=!0;break}}if(jn)if(A.goal){if(A.waitT=(A.waitT||0)+f,A.waitT>.8){A.waitT=0;let Hn=pt(A,A.goal.x,A.goal.z);Hn?A.path=Hn:ot(A)}}else A.path=[],A.idle=1+Math.random()*2;else re.length()<=fn?(A.holder.position.copy(ae),A.path.shift(),ut=1,A.path.length||(A.goal=null,A.task&&Ee(A))):(re.normalize(),A.holder.position.addScaledVector(re,fn),Dt(A,Math.atan2(re.x,re.z),f),ut=1)}else if(!j){if(A.idle-=f,A.idle<=0&&(A.idle=3+Math.random()*5,!(!A.main&&!(A.stayT>0)&&pe!==A.id&&te(A))))if(!A.main&&!(A.stayT>0)&&pe!==A.id){let ae=he(A.holder.position.x,A.holder.position.z),re=X(A.town&&ae>=0?Iu(ae):ae>=0?ae:A.room);A.path=pt(A,re.x,re.z)||[]}else A.lookAtCam=!0;if(A.lookAtCam||A.talkT>0){let re=Math.atan2(nn.position.x-A.holder.position.x,nn.position.z-A.holder.position.z)-A.holder.rotation.y;re=Math.atan2(Math.sin(re),Math.cos(re)),A.holder.rotation.y+=re*Math.min(1,f*5),Math.abs(re)<.05&&(A.lookAtCam=!1)}}}A.talkT>0&&(A.talkT-=f),A.cheerT>0&&(A.cheerT-=f);let Rt=A.cheerT>0?1:0;A.setMood(Rt?"cheer":j?"sleepy":"happy");let Lt=A.seat&&A.seat.kind==="bed";Tl(A,ve+A.phase,{walking:ut,cheer:A.seat?0:Rt,sleepy:j||Lt?1:0}),Lt&&A.setMood("sleepy"),A.seat&&(Lt?(A.root.rotation.x=-Math.PI/2,A.root.position.y=A.seatY,A.legL.rotation.x=A.legR.rotation.x=0,A.armL.rotation.x=A.armR.rotation.x=0):(A.root.rotation.x=0,A.root.position.y=A.seatY-7/16,A.legL.rotation.x=A.legR.rotation.x=-1.45,A.armL.rotation.x=A.armR.rotation.x=-.35,Rt&&(A.armL.rotation.z=2.5,A.armR.rotation.z=-2.5))),A.kick&&v(A,f),A.eatT>0&&Au(A,f),!A.guest&&!A.town&&(dr(A,f),Tu(A,f)),A.shakeT>0?(A.shakeT-=f,A.root.rotation.y=Math.sin(A.shakeT*30)*.25*(A.shakeT/.6)):A.root.rotation.y=0,pe===A.id&&(kn.position.set(A.holder.position.x,A.seat?A.seatY+.03:.04,A.holder.position.z),kn.scale.setScalar(1+Math.sin(ve*5)*.08));let fe=A.talkT>0?A.talk:null;!fe&&j&&!z&&N&&he(A.holder.position.x,A.holder.position.z)===l&&(fe=N,z=!0),fe?ft(A,fe,A.talkT>0?A.talkName:null):A.bubble&&(A.bubble.style.display="none"),A.asleep=j||A.seat&&A.seat.kind==="bed"}for(let A of[...K])dt(A,f);Cu(f),Ci>0?(Ci-=f,vs.opacity=Math.min(1,Ci*1.5),hi.scale.setScalar(1+(1.4-Ci)*.5)):vs.opacity=0,Fu(f),An.render(Je,nn)}let Xt=7,ui=[];function Ae(f){let S=document.createElement("canvas");S.width=S.height=96;let M=S.getContext("2d");M.font="76px sans-serif",M.textAlign="center",M.textBaseline="middle",M.fillText(f,48,54);let w=new wi(S);w.colorSpace=sn;let C=new qi(new Ei({map:w,depthWrite:!1}));return C.scale.set(.42,.42,.42),C}function Tn(){let f=[...g.values()].filter(C=>!C.data.locked&&!C.wall&&li(C.room)===0),S=f.find(C=>Re(C.data)==="table")||f.find(C=>Re(C.data)==="coffee");if(S){let{hx:C,hz:z}=R(Re(S.data),S.data.rot||0);return{x:S.x,z:S.z,y:(gn[Re(S.data)]||{}).surface||.8,hx:C,hz:z,room:S.room,rec:S}}let M=Ie[0].first+1,w=Ti(M);return{x:w.x,z:w.z,y:.05,hx:.3,hz:.3,room:M,rec:null}}function fr(f,S){let M=it(f),w=null,C=1/0;for(let z=0;z<24;z++){let A=z/24*Math.PI*2,j=S.x+Math.cos(A)*(S.hx+.5),ut=S.z+Math.sin(A)*(S.hz+.5);if(he(j,ut)!==S.room||M.blocked(j,ut))continue;let Rt=Math.hypot(j-f.holder.position.x,ut-f.holder.position.z);Rt<C&&(C=Rt,w={x:j,z:ut})}return w}function Ri(f,S,M,w){Ot(f),f.kick=null;let C=pt(f,S,M);return C?(f.path=C,f.goal=C.length?C[C.length-1].clone():null,f.waitT=0,f.stayT=60,f.task=w,C.length||Ee(f),!0):!1}function Ss(f,S){if(!f.bag){f.bag=new Ne;let M=new Ge(new ii(.32,.34,.2),new ri({color:"#C8A26B"})),w=new Ge(new ii(.22,.12,.12),new ri({color:"#5CC23A"}));w.position.y=.22,f.bag.add(M,w),f.bag.position.set(.42,.62,.12),f.holder.add(f.bag)}f.bag.visible=S}function je(f,S){let M=T.get(f);return!S||!S.length?!1:M?(M.homeT=0,M.selfShop=!1,pe===M.id&&V(null),M.carrying=S,Nn(M),pe!==M.id&&(c=M.id),!0):(Fi(null,S),!0)}function Nn(f){let S=f.carrying;if(!S)return;f.carryT=0;let M=Tn(),w=fr(f,M)||{x:M.x,z:M.z+M.hz+.5};Ss(f,!0),Ri(f,w.x,w.z,{type:"deliver",eaters:S})||Fi(f,S)}function dr(f,S){if(!f.carrying||f.eatT>0||f.task&&(f.task.type==="deliver"||f.task.type==="sit"))return;if(f.path.length||pe===f.id&&ge.id!=null){f.carryT=0;return}let M=Tn();if(he(f.holder.position.x,f.holder.position.z)===M.room){if(f.seat){Fi(f,f.carrying);return}Nn(f);return}f.carryT=(f.carryT||0)+S,f.carryT>(pe===f.id?6:2)&&(pe===f.id&&V(null),O(f.id,"I'm hungry! Let's go home and eat! \u{1F3E0}",!1),Nn(f))}function vn(f){let S=Tn();if(f===S.room)for(let M of T.values())M.carrying&&!(M.task&&M.task.type==="deliver")&&!(M.eatT>0)&&Nn(M)}function Fi(f,S){f&&(Ss(f,!1),f.carrying=null);let M=Tn(),w=[];for(let C of S)for(let z of C.food||[])w.push({f:z,eater:C.id});w.forEach((C,z)=>{let A=Ae(C.f),j=z/Math.max(1,w.length)*Math.PI*2;A.position.set(M.x+Math.cos(j)*Math.min(.5,M.hx*.6),M.y+.2,M.z+Math.sin(j)*Math.min(.4,M.hz*.6)),Je.add(A),ui.push({sprite:A,eater:C.eater})}),f&&O(f.id,"Come and eat, everyone! \u{1F37D}\uFE0F",!1);for(let C of S){let z=T.get(C.id);z?Xo(z,M):wn.onAte(C.id)}}function Xo(f,S){f.awake=!0,pe===f.id&&V(null);let M=[...g.values()].filter(C=>C.room===S.room&&!C.wall&&Ct(C)&&!Ct(C).kind&&Math.hypot(C.x-S.x,C.z-S.z)<S.hx+S.hz+1.6);if(f.seat&&M.some(C=>C.data.id===f.seat.id)){f.seatT=Math.max(f.seatT,Xt+3),fi(f);return}for(let C of M){if(f.eatAfter=!0,Zt(f,C,{x:S.x,z:S.z},!0)){f.stayT=40;return}f.eatAfter=!1}let w=fr(f,S);(!w||!Ri(f,w.x,w.z,{type:"eat"}))&&fi(f)}function fi(f){f.eatT=Xt,f.stayT=Math.max(f.stayT||0,Xt+2);let S=Tn();f.seat||(f.holder.rotation.y=Math.atan2(S.x-f.holder.position.x,S.z-f.holder.position.z)),O(f.id,"Yum yum! \u{1F60B}",!1)}function Au(f,S){if(f.eatT-=S,f.armR.rotation.x=-1.6+Math.sin(ve*7)*.5,!(f.eatT>0)){f.eatT=0;for(let M=ui.length-1;M>=0;M--)ui[M].eater===f.id&&(Je.remove(ui[M].sprite),ui.splice(M,1));f.cheerT=1.6,wn.onAte(f.id)}}function Tu(f,S){if(f.main||(f.reportT=(f.reportT||0)-S,f.reportT>0)||(f.reportT=1,f.path.length||pe===f.id&&ge.id!=null))return;let M=he(f.holder.position.x,f.holder.position.z),w=M>=0&&li(M)===0?M-Ie[0].first:-1;w===f.told&&(M===f.room||w<0)||w===f.told&&(f.toldAgainT=(f.toldAgainT||0)-1)>0||(f.toldAgainT=10,f.told=w,wn.onBuddyRoom(f.id,w))}let Yo=0;function Cu(f){for(let S of T.values())if(S.homeT>0&&(S.homeT-=f,S.homeT<=0&&!S.selfShop&&!S.task)){let M=X(S.room),w=pt(S,M.x,M.z);w&&(S.path=w,S.goal=w.length?w[w.length-1].clone():null,S.stayT=0)}if(Yo-=f,!(Yo>0||!u)){Yo=.25;for(let S of T.values()){if(S.guest||S.town||S.selfShop)continue;let M=Math.hypot(S.holder.position.x-u.x,S.holder.position.z-u.z);M<1.7&&!S.atShop&&!(S.homeT>0)?(S.atShop=!0,S.path=[],S.goal=null,S.holder.rotation.y=Math.atan2(u.door.x-S.holder.position.x,u.door.z-S.holder.position.z),wn.onAtShop(S.id,!1)):M>3.5&&(S.atShop=!1)}}}let Ru=new Ei({map:wu(),transparent:!0,depthWrite:!1}),qo=0;function Fu(f){if(qo-=f,qo<=0){qo=.9;for(let S of T.values()){if(!S.asleep)continue;let M=new qi(Ru);M.scale.set(.35,.35,.35),M.position.copy(S.holder.position).add(new B(.3,1.8,0)),M.userData.life=2.2,Je.add(M),Ke.push(M)}}for(let S=Ke.length-1;S>=0;S--){let M=Ke[S];M.userData.life-=f,M.position.y+=f*.35,M.position.x+=Math.sin(M.userData.life*3)*f*.2,M.material.opacity=1;let w=Math.max(0,M.userData.life/2.2);M.scale.setScalar(.2+(1-w)*.25),M.userData.life<=0&&(Je.remove(M),Ke.splice(S,1))}}let Zo=-1;hr={setState(f){try{Lu(typeof f=="string"?JSON.parse(f):f)}catch(S){window.houseError&&window.houseError(S&&S.message?S.message:String(S))}},say:O,sayEn:W,bringHome(f,S){return je(f,typeof S=="string"?JSON.parse(S):S)},goShop(f,S){let M=f?T.get(f):T.get(pe)||[...T.values()].find(w=>w.main);return!M||M.guest||M.town||M.selfShop&&!S||!Gt(M,!!S)?!1:(S||(c=M.id,p=!1,o.dist=Math.min(Math.max(o.dist,14),18)),!0)},focus(f){_(f)},pick(f){let S=T.get(f);S&&(V(f),p=!1,o.target.set(S.holder.position.x,.6,S.holder.position.z),o.dist=Math.min(o.dist,13),O(f,"\u{1F44B}",!0))},goTo(f){var A;let S=Ie[f],M=T.get(pe)||[...T.values()].find(j=>j.main);if(!S||!M)return!1;if(M.hunger>=2||M.selfShop)return yt(M),!1;let w=Ut.map((j,ut)=>ut).filter(j=>Ut[j].house===f&&!Ut[j].garden),C=(A=w.find(j=>Ut[j].kind===2))!=null?A:w[0],z=Ti(C);return At(M,z.x,z.z)?(c=M.id,p=!1,o.dist=Math.min(Math.max(o.dist,14),18),!0):!1},look(f){if(p=!1,/^r\d+$/.test(f)){_(Number(f.slice(1))),vn(Number(f.slice(1))+Ie[0].first);return}if(f==="street"&&En>=0){let M=Ut[En];o.target.set(Math.min(M.x1-8,Math.max(M.x0+8,a.target.x)),.6,M.z0+3),o.dist=22,o.pitch=Math.max(o.pitch,.8);return}let S=Ie[Number(String(f).slice(1))];S&&(o.target.set((S.x0+S.x1)/2,.6,(S.z0+S.z1)/2),o.dist=Math.max(26,Math.max(S.x1-S.x0,S.z1-S.z0)*1.15),o.pitch=Math.max(o.pitch,.9))}};let Pu=En>=0?["police_g","teacher_b","builder_g","manager_b","dancer_g","fire_b","pilot_g","noam"].map((f,S)=>({id:"t:"+f,model:f,main:!1,locked:!0,town:!0,room:S%3===0&&Yt.park>=0?Yt.park:Yt.roads[S*3%Yt.roads.length]})):[];function Iu(f){let S=[f];for(let M of xn){let w=M.a===f?M.b:M.b===f?M.a:-1;w>=0&&(Ut[w].street||Ut[w].park)&&S.push(w)}return S[Math.floor(Math.random()*S.length)]}function Bl(f){let S=[];for(let M of f){if(M.town){S.push(M);continue}let w=Ie[M.h||0];if(!w)continue;let C=Te({},M);M.h&&(C.room=(M.room||0)+w.first,C.locked=!0);let z="inRoom"in M;if(z&&w.turn&&(C.rot=((C.rot||0)+w.turn.rot)%4),z&&C.gx!=null&&C.gz!=null&&!isNaN(C.gx)&&!isNaN(C.gz)){let A=w.turn?w.turn.to(C.gx,C.gz):{x:C.gx,z:C.gz};C.gx=A.x+w.ox,C.gz=A.z+w.oz}S.push(C)}return S}function Lu(f){f.walls&&n.setWallColors(f.walls),st=!!f.asleep,N=f.sleepLine||"",f.room!=null&&f.room!==Zo&&(_(f.room,Zo<0),Zo=f.room),b(Bl(f.items||[])),Q(Bl(f.buddies||[]).concat(Pu))}if(window.house=hr,!window.Android){let f=Object.keys(El),S={bed:0,teddy:0,lamp:0,picture:0,clock:0,books:0,guitar:0,game:0,unicorn:0,chair:1,plates:1,pizza:1,cake:1,teapot:1,watermelon:1,candy:1,cupcake:1,candle:1,sofa:2,tv:2,piano:2,plant:2,rainbow:2,puzzle:2,cat:2,dog:2,bathtub:3,toilet:3,bedrug:0,nightstand:0,table:1,livrug:2,coffee:2,sink:3,mirror:3,soap:3,duck:3,toothbrush:3,lotion:3,sponge:3},M=ps(5);_s={room:Number(Dn.get("room")||0),walls:["#FFD1E3","#FFF1DC","#CFF5E1","#CDEBFF","#FFF1DC"],asleep:Dn.get("asleep")==="1",sleepLine:"\u05D6\u05D6\u05D6... \u05DB\u05D5\u05DC\u05DD \u05D9\u05E9\u05E0\u05D9\u05DD. \u05DC\u05D7\u05E6\u05D9 \u05E2\u05DC \u05DE\u05D9\u05E9\u05D4\u05D5 \u05DB\u05D3\u05D9 \u05DC\u05D4\u05E2\u05D9\u05E8",items:f.filter(w=>Dn.get("items")!=="none").map(w=>{var C,z;return{id:w,room:(C=S[w])!=null?C:4,x:M()*.85,y:(z=gn[w])!=null&&z.wall?.2:.6+M()*.25,inRoom:!0}}),buddies:(Dn.get("buddies")||"boni,mika,pitzi,blocky,astro,wizard_g").split(",").map((w,C)=>({id:w,room:C===0?Number(Dn.get("room")||0):C%5,main:C===0}))},Ie.length>1&&(["sofa","tv","bed","table","ball","goal","chair","bathtub"].forEach((w,C)=>_s.items.push({id:"o:"+w,model:w,h:1,room:{sofa:2,tv:2,bed:0,table:1,ball:4,goal:4,chair:1,bathtub:3}[w],x:M()*.85,y:.6,inRoom:!0})),["astro","goli","kubi"].forEach((w,C)=>_s.buddies.push({id:"o:"+w,model:w,h:1,room:[2,4,0][C],main:!1}))),hr.setState(_s),window.__debug={project(w){let C=g.get(w),z=T.get(w),A=C?C.obj:z?z.holder:null;if(!A)return null;let j=A.position.clone();return j.y+=.3,j.project(nn),{x:(j.x*.5+.5)*window.innerWidth,y:(-j.y*.5+.5)*window.innerHeight}},item(w){let C=g.get(w);return C&&{x:C.x,z:C.z,rot:C.data.rot||0,room:C.room}},screen(w,C){let z=new B(w,0,C).project(nn);return{x:(z.x*.5+.5)*window.innerWidth,y:(-z.y*.5+.5)*window.innerHeight}},char(w){let C=T.get(w);return C&&{x:C.holder.position.x,z:C.holder.position.z,path:C.path.length,talk:C.talkT>0?C.talk:null,selected:pe===w}},chars(){return[...T.keys()]},use(w,C){let z=T.get(w),A=g.get(C);return!z||!A?!1:Ct(A)?Zt(z,A,null,!1):Qt(z,A,!1)},state(w){let C=T.get(w);return C&&{seat:C.seat,task:C.task&&C.task.type,kick:!!C.kick,x:C.holder.position.x,z:C.holder.position.z}},rolling(){return K.size},roll(w,C,z,A){let j=g.get(w);j&&et(j,C,z,T.get(A))},place(w,C,z,A=0){let j=g.get(w);j&&(j.data=ze(Te({},j.data),{gx:C,gz:z,rot:A}),P(j),L())},placeChar(w,C,z){let A=T.get(w);A&&(A.holder.position.set(C,0,z),A.path=[],A.stayT=99)},hit(w,C){let z=gt(w,C);return z&&{kind:z.kind,id:z.id}},select(w){V(w)},tapFloor(w,C){let z=T.get(pe);return z?At(z,w,C):!1},world:()=>({houses:Ie.map(w=>({x0:w.x0,x1:w.x1,z0:w.z0,z1:w.z1,first:w.first,garden:w.garden})),street:En>=0?Ut[En]:null})}}Dn.get("yaw")&&(o.yaw=a.yaw=Number(Dn.get("yaw"))),Dn.get("pitch")&&(o.pitch=a.pitch=Number(Dn.get("pitch"))),Dn.get("dist")&&(o.dist=a.dist=Number(Dn.get("dist"))),x(),zn();try{wn.onReady()}catch(f){window.houseError&&window.houseError("bridge: "+f.message)}}function wu(){let n=document.createElement("canvas");n.width=n.height=16;let t=n.getContext("2d");t.fillStyle="#8E6CFF",[[3,3,10,2],[9,5,2,2],[7,7,2,2],[5,9,2,2],[3,11,10,2]].forEach(([i,s,r,a])=>t.fillRect(i,s,r,a));let e=new wi(n);return e.magFilter=Ve,e.colorSpace=sn,e}})();
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
