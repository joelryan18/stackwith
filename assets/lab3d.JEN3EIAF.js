var np=Object.defineProperty;var ip=(s,e,t)=>e in s?np(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var ri=(s,e,t)=>ip(s,typeof e!="symbol"?e+"":e,t);var _c="160";var sp=0,Ou=1,rp=2;var Rd=1,Mc=2,di=3,Cn=0,$t=1,Kt=2;var Jn=0,Bs=1,ss=2,Bu=3,zu=4,op=5,Qi=100,ap=101,lp=102,Hu=103,ku=104,cp=200,up=201,hp=202,dp=203,Ll=204,Dl=205,fp=206,pp=207,mp=208,gp=209,vp=210,xp=211,yp=212,_p=213,Mp=214,bp=0,Sp=1,Ep=2,Io=3,wp=4,Tp=5,Ap=6,Rp=7,Cd=0,Cp=1,Pp=2,Ci=0,bc=1,Sc=2,Ec=3,Xr=4,Ip=5,wc=6,Vu="attached",Lp="detached",Pd=300,ks=301,Vs=302,Rr=303,Nl=304,fa=306,pi=1e3,_n=1001,Cr=1002,kt=1003,Lo=1004;var Mr=1005;var Nt=1006,Tc=1007;var Li=1008;var Pi=1009,Dp=1010,Np=1011,Ac=1012,Id=1013,$n=1014,Vn=1015,ln=1016,Ld=1017,Dd=1018,ts=1020,Up=1021,en=1023,Fp=1024,Op=1025,ns=1026,Gs=1027,Bp=1028,Nd=1029,zp=1030,Ud=1031,Fd=1033,$a=33776,Ja=33777,ja=33778,Qa=33779,Gu=35840,Wu=35841,Xu=35842,qu=35843,Od=36196,Yu=37492,Zu=37496,Ku=37808,$u=37809,Ju=37810,ju=37811,Qu=37812,eh=37813,th=37814,nh=37815,ih=37816,sh=37817,rh=37818,oh=37819,ah=37820,lh=37821,el=36492,ch=36494,uh=36495,Hp=36283,hh=36284,dh=36285,fh=36286;var Ws=2300,rs=2301,tl=2302,ph=2400,mh=2401,gh=2402,kp=2500;var Bd=0,pa=1,qr=2,zd=3e3,is=3001,Vp=3200,Gp=3201,Hd=0,Wp=1,An="",mt="srgb",wt="srgb-linear",Rc="display-p3",ma="display-p3-linear",Do="linear",vt="srgb",No="rec709",Uo="p3";var xs=7680;var vh=519,Xp=512,qp=513,Yp=514,kd=515,Zp=516,Kp=517,$p=518,Jp=519,Ul=35044,ir=35048;var xh="300 es",Fl=1035,fi=2e3,Fo=2001,Di=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},jt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],yh=1234567,br=Math.PI/180,Xs=180/Math.PI;function Rn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(jt[s&255]+jt[s>>8&255]+jt[s>>16&255]+jt[s>>24&255]+"-"+jt[e&255]+jt[e>>8&255]+"-"+jt[e>>16&15|64]+jt[e>>24&255]+"-"+jt[t&63|128]+jt[t>>8&255]+"-"+jt[t>>16&255]+jt[t>>24&255]+jt[n&255]+jt[n>>8&255]+jt[n>>16&255]+jt[n>>24&255]).toLowerCase()}function Vt(s,e,t){return Math.max(e,Math.min(t,s))}function Cc(s,e){return(s%e+e)%e}function jp(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Qp(s,e,t){return s!==e?(t-s)/(e-s):0}function Sr(s,e,t){return(1-t)*s+t*e}function em(s,e,t,n){return Sr(s,e,1-Math.exp(-t*n))}function tm(s,e=1){return e-Math.abs(Cc(s,e*2)-e)}function nm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function sm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function rm(s,e){return s+Math.random()*(e-s)}function om(s){return s*(.5-Math.random())}function am(s){s!==void 0&&(yh=s);let e=yh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function lm(s){return s*br}function cm(s){return s*Xs}function Ol(s){return(s&s-1)===0&&s!==0}function um(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function Oo(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function hm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function Kn(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function gt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var qe={DEG2RAD:br,RAD2DEG:Xs,generateUUID:Rn,clamp:Vt,euclideanModulo:Cc,mapLinear:jp,inverseLerp:Qp,lerp:Sr,damp:em,pingpong:tm,smoothstep:nm,smootherstep:im,randInt:sm,randFloat:rm,randFloatSpread:om,seededRandom:am,degToRad:lm,radToDeg:cm,isPowerOfTwo:Ol,ceilPowerOfTwo:um,floorPowerOfTwo:Oo,setQuaternionFromProperEuler:hm,normalize:gt,denormalize:Kn},re=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},at=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],x=i[0],m=i[3],p=i[6],y=i[1],v=i[4],_=i[7],E=i[2],w=i[5],R=i[8];return r[0]=o*x+a*y+l*E,r[3]=o*m+a*v+l*w,r[6]=o*p+a*_+l*R,r[1]=c*x+u*y+h*E,r[4]=c*m+u*v+h*w,r[7]=c*p+u*_+h*R,r[2]=d*x+f*y+g*E,r[5]=d*m+f*v+g*w,r[8]=d*p+f*_+g*R,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return e[0]=h*x,e[1]=(i*c-u*n)*x,e[2]=(a*n-i*o)*x,e[3]=d*x,e[4]=(u*t-i*l)*x,e[5]=(i*r-a*t)*x,e[6]=f*x,e[7]=(n*l-c*t)*x,e[8]=(o*t-n*r)*x,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(nl.makeScale(e,t)),this}rotate(e){return this.premultiply(nl.makeRotation(-e)),this}translate(e,t){return this.premultiply(nl.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},nl=new at;function Vd(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Pr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function dm(){let s=Pr("canvas");return s.style.display="block",s}var _h={};function Er(s){s in _h||(_h[s]=!0,console.warn(s))}var Mh=new at().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),bh=new at().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),Qr={[wt]:{transfer:Do,primaries:No,toReference:s=>s,fromReference:s=>s},[mt]:{transfer:vt,primaries:No,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[ma]:{transfer:Do,primaries:Uo,toReference:s=>s.applyMatrix3(bh),fromReference:s=>s.applyMatrix3(Mh)},[Rc]:{transfer:vt,primaries:Uo,toReference:s=>s.convertSRGBToLinear().applyMatrix3(bh),fromReference:s=>s.applyMatrix3(Mh).convertLinearToSRGB()}},fm=new Set([wt,ma]),ut={enabled:!0,_workingColorSpace:wt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!fm.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=Qr[e].toReference,i=Qr[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return Qr[s].primaries},getTransfer:function(s){return s===An?Do:Qr[s].transfer}};function zs(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function il(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var ys,Bo=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{ys===void 0&&(ys=Pr("canvas")),ys.width=e.width,ys.height=e.height;let n=ys.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=ys}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Pr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=zs(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(zs(t[n]/255)*255):t[n]=zs(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},pm=0,zo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Rn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(sl(i[o].image)):r.push(sl(i[o]))}else r=sl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function sl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?Bo.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var mm=0,tn=class s extends Di{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=_n,i=_n,r=Nt,o=Li,a=en,l=Pi,c=s.DEFAULT_ANISOTROPY,u=An){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:mm++}),this.uuid=Rn(),this.name="",this.source=new zo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new at,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===is?mt:An),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Pd)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case pi:e.x=e.x-Math.floor(e.x);break;case _n:e.x=e.x<0?0:1;break;case Cr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case pi:e.y=e.y-Math.floor(e.y);break;case _n:e.y=e.y<0?0:1;break;case Cr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===mt?is:zd}set encoding(e){Er("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===is?mt:An}};tn.DEFAULT_IMAGE=null;tn.DEFAULT_MAPPING=Pd;tn.DEFAULT_ANISOTROPY=1;var ot=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],x=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+x)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let v=(c+1)/2,_=(f+1)/2,E=(p+1)/2,w=(u+d)/4,R=(h+x)/4,L=(g+m)/4;return v>_&&v>E?v<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(v),i=w/n,r=R/n):_>E?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=w/i,r=L/i):E<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(E),n=R/r,i=L/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-x)*(h-x)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-x)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Bl=class extends Di{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(Er("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===is?mt:An),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Nt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new tn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new zo(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Gt=class extends Bl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ho=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var zl=class extends tn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=kt,this.minFilter=kt,this.wrapR=_n,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Mn=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],x=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=x;return}if(h!==x||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*x,y=p>=0?1:-1,v=1-p*p;if(v>Number.EPSILON){let E=Math.sqrt(v),w=Math.atan2(E,p*y);m=Math.sin(m*w)/E,a=Math.sin(a*w)/E}let _=a*y;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+x*_,m===1-a){let E=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=E,c*=E,u*=E,h*=E}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Vt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},C=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Sh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Sh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rl.copy(this).projectOnVector(e),this.sub(rl)}reflect(e){return this.sub(rl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Vt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rl=new C,Sh=new Mn,dn=class{constructor(e=new C(1/0,1/0,1/0),t=new C(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Bn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Bn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Bn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Bn):Bn.fromBufferAttribute(r,o),Bn.applyMatrix4(e.matrixWorld),this.expandByPoint(Bn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),eo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),eo.copy(n.boundingBox)),eo.applyMatrix4(e.matrixWorld),this.union(eo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Bn),Bn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(pr),to.subVectors(this.max,pr),_s.subVectors(e.a,pr),Ms.subVectors(e.b,pr),bs.subVectors(e.c,pr),bi.subVectors(Ms,_s),Si.subVectors(bs,Ms),Zi.subVectors(_s,bs);let t=[0,-bi.z,bi.y,0,-Si.z,Si.y,0,-Zi.z,Zi.y,bi.z,0,-bi.x,Si.z,0,-Si.x,Zi.z,0,-Zi.x,-bi.y,bi.x,0,-Si.y,Si.x,0,-Zi.y,Zi.x,0];return!ol(t,_s,Ms,bs,to)||(t=[1,0,0,0,1,0,0,0,1],!ol(t,_s,Ms,bs,to))?!1:(no.crossVectors(bi,Si),t=[no.x,no.y,no.z],ol(t,_s,Ms,bs,to))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Bn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Bn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(oi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),oi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),oi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),oi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),oi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),oi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),oi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),oi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(oi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},oi=[new C,new C,new C,new C,new C,new C,new C,new C],Bn=new C,eo=new dn,_s=new C,Ms=new C,bs=new C,bi=new C,Si=new C,Zi=new C,pr=new C,to=new C,no=new C,Ki=new C;function ol(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){Ki.fromArray(s,r);let a=i.x*Math.abs(Ki.x)+i.y*Math.abs(Ki.y)+i.z*Math.abs(Ki.z),l=e.dot(Ki),c=t.dot(Ki),u=n.dot(Ki);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var gm=new dn,mr=new C,al=new C,nn=class{constructor(e=new C,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):gm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;mr.subVectors(e,this.center);let t=mr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(mr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(al.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(mr.copy(e.center).add(al)),this.expandByPoint(mr.copy(e.center).sub(al))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},ai=new C,ll=new C,io=new C,Ei=new C,cl=new C,so=new C,ul=new C,Gn=class{constructor(e=new C,t=new C(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ai)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ai.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ai.copy(this.origin).addScaledVector(this.direction,t),ai.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){ll.copy(e).add(t).multiplyScalar(.5),io.copy(t).sub(e).normalize(),Ei.copy(this.origin).sub(ll);let r=e.distanceTo(t)*.5,o=-this.direction.dot(io),a=Ei.dot(this.direction),l=-Ei.dot(io),c=Ei.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let x=1/u;h*=x,d*=x,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(ll).addScaledVector(io,d),f}intersectSphere(e,t){ai.subVectors(e.center,this.origin);let n=ai.dot(this.direction),i=ai.dot(ai)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,ai)!==null}intersectTriangle(e,t,n,i,r){cl.subVectors(t,e),so.subVectors(n,e),ul.crossVectors(cl,so);let o=this.direction.dot(ul),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ei.subVectors(this.origin,e);let l=a*this.direction.dot(so.crossVectors(Ei,so));if(l<0)return null;let c=a*this.direction.dot(cl.cross(Ei));if(c<0||l+c>o)return null;let u=-a*Ei.dot(ul);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Je=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,g,x,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,g,x,m)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,g,x,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=x,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Ss.setFromMatrixColumn(e,0).length(),r=1/Ss.setFromMatrixColumn(e,1).length(),o=1/Ss.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-x*c,t[9]=-a*l,t[2]=x-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d+x*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=x+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,x=c*h;t[0]=d-x*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=x-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,x=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+x,t[1]=l*h,t[5]=x*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=x-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-x*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,x=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+x,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=x*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(vm,e,xm)}lookAt(e,t,n){let i=this.elements;return xn.subVectors(e,t),xn.lengthSq()===0&&(xn.z=1),xn.normalize(),wi.crossVectors(n,xn),wi.lengthSq()===0&&(Math.abs(n.z)===1?xn.x+=1e-4:xn.z+=1e-4,xn.normalize(),wi.crossVectors(n,xn)),wi.normalize(),ro.crossVectors(xn,wi),i[0]=wi.x,i[4]=ro.x,i[8]=xn.x,i[1]=wi.y,i[5]=ro.y,i[9]=xn.y,i[2]=wi.z,i[6]=ro.z,i[10]=xn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],x=n[6],m=n[10],p=n[14],y=n[3],v=n[7],_=n[11],E=n[15],w=i[0],R=i[4],L=i[8],S=i[12],T=i[1],U=i[5],G=i[9],ne=i[13],I=i[2],O=i[6],X=i[10],se=i[14],Z=i[3],Q=i[7],j=i[11],pe=i[15];return r[0]=o*w+a*T+l*I+c*Z,r[4]=o*R+a*U+l*O+c*Q,r[8]=o*L+a*G+l*X+c*j,r[12]=o*S+a*ne+l*se+c*pe,r[1]=u*w+h*T+d*I+f*Z,r[5]=u*R+h*U+d*O+f*Q,r[9]=u*L+h*G+d*X+f*j,r[13]=u*S+h*ne+d*se+f*pe,r[2]=g*w+x*T+m*I+p*Z,r[6]=g*R+x*U+m*O+p*Q,r[10]=g*L+x*G+m*X+p*j,r[14]=g*S+x*ne+m*se+p*pe,r[3]=y*w+v*T+_*I+E*Z,r[7]=y*R+v*U+_*O+E*Q,r[11]=y*L+v*G+_*X+E*j,r[15]=y*S+v*ne+_*se+E*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],x=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+x*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],x=e[13],m=e[14],p=e[15],y=h*m*c-x*d*c+x*l*f-a*m*f-h*l*p+a*d*p,v=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,_=u*x*c-g*h*c+g*a*f-o*x*f-u*a*p+o*h*p,E=g*h*l-u*x*l-g*a*d+o*x*d+u*a*m-o*h*m,w=t*y+n*v+i*_+r*E;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let R=1/w;return e[0]=y*R,e[1]=(x*d*r-h*m*r-x*i*f+n*m*f+h*i*p-n*d*p)*R,e[2]=(a*m*r-x*l*r+x*i*c-n*m*c-a*i*p+n*l*p)*R,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*R,e[4]=v*R,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*R,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*R,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*R,e[8]=_*R,e[9]=(g*h*r-u*x*r-g*n*f+t*x*f+u*n*p-t*h*p)*R,e[10]=(o*x*r-g*a*r+g*n*c-t*x*c-o*n*p+t*a*p)*R,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*R,e[12]=E*R,e[13]=(u*x*i-g*h*i+g*n*d-t*x*d-u*n*m+t*h*m)*R,e[14]=(g*a*i-o*x*i-g*n*l+t*x*l+o*n*m-t*a*m)*R,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*R,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,x=o*u,m=o*h,p=a*h,y=l*c,v=l*u,_=l*h,E=n.x,w=n.y,R=n.z;return i[0]=(1-(x+p))*E,i[1]=(f+_)*E,i[2]=(g-v)*E,i[3]=0,i[4]=(f-_)*w,i[5]=(1-(d+p))*w,i[6]=(m+y)*w,i[7]=0,i[8]=(g+v)*R,i[9]=(m-y)*R,i[10]=(1-(d+x))*R,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Ss.set(i[0],i[1],i[2]).length(),o=Ss.set(i[4],i[5],i[6]).length(),a=Ss.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],zn.copy(this);let c=1/r,u=1/o,h=1/a;return zn.elements[0]*=c,zn.elements[1]*=c,zn.elements[2]*=c,zn.elements[4]*=u,zn.elements[5]*=u,zn.elements[6]*=u,zn.elements[8]*=h,zn.elements[9]*=h,zn.elements[10]*=h,t.setFromRotationMatrix(zn),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=fi){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===fi)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===Fo)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=fi){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u,g,x;if(a===fi)g=(o+r)*h,x=-2*h;else if(a===Fo)g=r*h,x=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Ss=new C,zn=new Je,vm=new C(0,0,0),xm=new C(1,1,1),wi=new C,ro=new C,xn=new C,Eh=new Je,wh=new Mn,ko=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Vt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Vt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Vt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Vt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Vt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Vt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Eh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Eh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wh.setFromEuler(this),this.setFromQuaternion(wh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};ko.DEFAULT_ORDER="XYZ";var Ir=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},ym=0,Th=new C,Es=new Mn,li=new Je,oo=new C,gr=new C,_m=new C,Mm=new Mn,Ah=new C(1,0,0),Rh=new C(0,1,0),Ch=new C(0,0,1),bm={type:"added"},Sm={type:"removed"},ft=class s extends Di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:ym++}),this.uuid=Rn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new C,t=new ko,n=new Mn,i=new C(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new Je},normalMatrix:{value:new at}}),this.matrix=new Je,this.matrixWorld=new Je,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ir,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.multiply(Es),this}rotateOnWorldAxis(e,t){return Es.setFromAxisAngle(e,t),this.quaternion.premultiply(Es),this}rotateX(e){return this.rotateOnAxis(Ah,e)}rotateY(e){return this.rotateOnAxis(Rh,e)}rotateZ(e){return this.rotateOnAxis(Ch,e)}translateOnAxis(e,t){return Th.copy(e).applyQuaternion(this.quaternion),this.position.add(Th.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ah,e)}translateY(e){return this.translateOnAxis(Rh,e)}translateZ(e){return this.translateOnAxis(Ch,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(li.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?oo.copy(e):oo.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?li.lookAt(gr,oo,this.up):li.lookAt(oo,gr,this.up),this.quaternion.setFromRotationMatrix(li),i&&(li.extractRotation(i.matrixWorld),Es.setFromRotationMatrix(li),this.quaternion.premultiply(Es.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(bm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Sm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),li.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),li.multiply(e.parent.matrixWorld)),e.applyMatrix4(li),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,e,_m),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(gr,Mm,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};ft.DEFAULT_UP=new C(0,1,0);ft.DEFAULT_MATRIX_AUTO_UPDATE=!0;ft.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Hn=new C,ci=new C,hl=new C,ui=new C,ws=new C,Ts=new C,Ph=new C,dl=new C,fl=new C,pl=new C,ao=!1,Ai=class s{constructor(e=new C,t=new C,n=new C){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),Hn.subVectors(e,t),i.cross(Hn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){Hn.subVectors(i,t),ci.subVectors(n,t),hl.subVectors(e,t);let o=Hn.dot(Hn),a=Hn.dot(ci),l=Hn.dot(hl),c=ci.dot(ci),u=ci.dot(hl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,ui)===null?!1:ui.x>=0&&ui.y>=0&&ui.x+ui.y<=1}static getUV(e,t,n,i,r,o,a,l){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,ui)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,ui.x),l.addScaledVector(o,ui.y),l.addScaledVector(a,ui.z),l)}static isFrontFacing(e,t,n,i){return Hn.subVectors(n,t),ci.subVectors(e,t),Hn.cross(ci).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Hn.subVectors(this.c,this.b),ci.subVectors(this.a,this.b),Hn.cross(ci).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return ao===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),ao=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;ws.subVectors(i,n),Ts.subVectors(r,n),dl.subVectors(e,n);let l=ws.dot(dl),c=Ts.dot(dl);if(l<=0&&c<=0)return t.copy(n);fl.subVectors(e,i);let u=ws.dot(fl),h=Ts.dot(fl);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(ws,o);pl.subVectors(e,r);let f=ws.dot(pl),g=Ts.dot(pl);if(g>=0&&f<=g)return t.copy(r);let x=f*c-l*g;if(x<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(Ts,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return Ph.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector(Ph,a);let p=1/(m+x+d);return o=x*p,a=d*p,t.copy(n).addScaledVector(ws,o).addScaledVector(Ts,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Gd={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ti={h:0,s:0,l:0},lo={h:0,s:0,l:0};function ml(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var He=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=mt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ut.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=ut.workingColorSpace){return this.r=e,this.g=t,this.b=n,ut.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=ut.workingColorSpace){if(e=Cc(e,1),t=Vt(t,0,1),n=Vt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=ml(o,r,e+1/3),this.g=ml(o,r,e),this.b=ml(o,r,e-1/3)}return ut.toWorkingColorSpace(this,i),this}setStyle(e,t=mt){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=mt){let n=Gd[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=zs(e.r),this.g=zs(e.g),this.b=zs(e.b),this}copyLinearToSRGB(e){return this.r=il(e.r),this.g=il(e.g),this.b=il(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=mt){return ut.fromWorkingColorSpace(Qt.copy(this),e),Math.round(Vt(Qt.r*255,0,255))*65536+Math.round(Vt(Qt.g*255,0,255))*256+Math.round(Vt(Qt.b*255,0,255))}getHexString(e=mt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ut.workingColorSpace){ut.fromWorkingColorSpace(Qt.copy(this),t);let n=Qt.r,i=Qt.g,r=Qt.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ut.workingColorSpace){return ut.fromWorkingColorSpace(Qt.copy(this),t),e.r=Qt.r,e.g=Qt.g,e.b=Qt.b,e}getStyle(e=mt){ut.fromWorkingColorSpace(Qt.copy(this),e);let t=Qt.r,n=Qt.g,i=Qt.b;return e!==mt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(Ti),this.setHSL(Ti.h+e,Ti.s+t,Ti.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ti),e.getHSL(lo);let n=Sr(Ti.h,lo.h,t),i=Sr(Ti.s,lo.s,t),r=Sr(Ti.l,lo.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Qt=new He;He.NAMES=Gd;var Em=0,bn=class extends Di{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Em++}),this.uuid=Rn(),this.name="",this.type="Material",this.blending=Bs,this.side=Cn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Ll,this.blendDst=Dl,this.blendEquation=Qi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new He(0,0,0),this.blendAlpha=0,this.depthFunc=Io,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=xs,this.stencilZFail=xs,this.stencilZPass=xs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==Cn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Ll&&(n.blendSrc=this.blendSrc),this.blendDst!==Dl&&(n.blendDst=this.blendDst),this.blendEquation!==Qi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Io&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==xs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==xs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==xs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},Wt=class extends bn{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new He(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Cd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Dt=new C,co=new re,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Vn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)co.fromBufferAttribute(this,t),co.applyMatrix3(e),this.setXY(t,co.x,co.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix3(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyMatrix4(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.applyNormalMatrix(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Dt.fromBufferAttribute(this,t),Dt.transformDirection(e),this.setXYZ(t,Dt.x,Dt.y,Dt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Kn(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=gt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Kn(t,this.array)),t}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Kn(t,this.array)),t}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Kn(t,this.array)),t}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Kn(t,this.array)),t}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ul&&(e.usage=this.usage),e}};var Vo=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Go=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ke=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}};var wm=0,Tn=new Je,gl=new ft,As=new C,yn=new dn,vr=new dn,Zt=new C,rt=class s extends Di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:wm++}),this.uuid=Rn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Vd(e)?Go:Vo)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new at().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return Tn.makeRotationFromQuaternion(e),this.applyMatrix4(Tn),this}rotateX(e){return Tn.makeRotationX(e),this.applyMatrix4(Tn),this}rotateY(e){return Tn.makeRotationY(e),this.applyMatrix4(Tn),this}rotateZ(e){return Tn.makeRotationZ(e),this.applyMatrix4(Tn),this}translate(e,t,n){return Tn.makeTranslation(e,t,n),this.applyMatrix4(Tn),this}scale(e,t,n){return Tn.makeScale(e,t,n),this.applyMatrix4(Tn),this}lookAt(e){return gl.lookAt(e),gl.updateMatrix(),this.applyMatrix4(gl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(As).negate(),this.translate(As.x,As.y,As.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Ke(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new dn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new C(-1/0,-1/0,-1/0),new C(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];yn.setFromBufferAttribute(r),this.morphTargetsRelative?(Zt.addVectors(this.boundingBox.min,yn.min),this.boundingBox.expandByPoint(Zt),Zt.addVectors(this.boundingBox.max,yn.max),this.boundingBox.expandByPoint(Zt)):(this.boundingBox.expandByPoint(yn.min),this.boundingBox.expandByPoint(yn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new nn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new C,1/0);return}if(e){let n=this.boundingSphere.center;if(yn.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];vr.setFromBufferAttribute(a),this.morphTargetsRelative?(Zt.addVectors(yn.min,vr.min),yn.expandByPoint(Zt),Zt.addVectors(yn.max,vr.max),yn.expandByPoint(Zt)):(yn.expandByPoint(vr.min),yn.expandByPoint(vr.max))}yn.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)Zt.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(Zt));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Zt.fromBufferAttribute(a,c),l&&(As.fromBufferAttribute(e,c),Zt.add(As)),i=Math.max(i,n.distanceToSquared(Zt))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let T=0;T<a;T++)c[T]=new C,u[T]=new C;let h=new C,d=new C,f=new C,g=new re,x=new re,m=new re,p=new C,y=new C;function v(T,U,G){h.fromArray(i,T*3),d.fromArray(i,U*3),f.fromArray(i,G*3),g.fromArray(o,T*2),x.fromArray(o,U*2),m.fromArray(o,G*2),d.sub(h),f.sub(h),x.sub(g),m.sub(g);let ne=1/(x.x*m.y-m.x*x.y);isFinite(ne)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-x.y).multiplyScalar(ne),y.copy(f).multiplyScalar(x.x).addScaledVector(d,-m.x).multiplyScalar(ne),c[T].add(p),c[U].add(p),c[G].add(p),u[T].add(y),u[U].add(y),u[G].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let T=0,U=_.length;T<U;++T){let G=_[T],ne=G.start,I=G.count;for(let O=ne,X=ne+I;O<X;O+=3)v(n[O+0],n[O+1],n[O+2])}let E=new C,w=new C,R=new C,L=new C;function S(T){R.fromArray(r,T*3),L.copy(R);let U=c[T];E.copy(U),E.sub(R.multiplyScalar(R.dot(U))).normalize(),w.crossVectors(L,U);let ne=w.dot(u[T])<0?-1:1;l[T*4]=E.x,l[T*4+1]=E.y,l[T*4+2]=E.z,l[T*4+3]=ne}for(let T=0,U=_.length;T<U;++T){let G=_[T],ne=G.start,I=G.count;for(let O=ne,X=ne+I;O<X;O+=3)S(n[O+0]),S(n[O+1]),S(n[O+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new C,r=new C,o=new C,a=new C,l=new C,c=new C,u=new C,h=new C;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),x=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,x),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Zt.fromBufferAttribute(e,t),Zt.normalize(),e.setXYZ(t,Zt.x,Zt.y,Zt.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let x=0,m=l.length;x<m;x++){a.isInterleavedBufferAttribute?f=l[x]*a.data.stride+a.offset:f=l[x]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new tt(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ih=new Je,$i=new Gn,uo=new nn,Lh=new C,Rs=new C,Cs=new C,Ps=new C,vl=new C,ho=new C,fo=new re,po=new re,mo=new re,Dh=new C,Nh=new C,Uh=new C,go=new C,vo=new C,Ge=class extends ft{constructor(e=new rt,t=new Wt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){ho.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(vl.fromBufferAttribute(h,e),o?ho.addScaledVector(vl,u):ho.addScaledVector(vl.sub(t),u))}t.add(ho)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),uo.copy(n.boundingSphere),uo.applyMatrix4(r),$i.copy(e.ray).recast(e.near),!(uo.containsPoint($i.origin)===!1&&($i.intersectSphere(uo,Lh)===null||$i.origin.distanceToSquared(Lh)>(e.far-e.near)**2))&&(Ih.copy(r).invert(),$i.copy(e.ray).applyMatrix4(Ih),!(n.boundingBox!==null&&$i.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,$i)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=v;_<E;_+=3){let w=a.getX(_),R=a.getX(_+1),L=a.getX(_+2);i=xo(this,p,e,n,c,u,h,w,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(a.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=a.getX(m),v=a.getX(m+1),_=a.getX(m+2);i=xo(this,o,e,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,x=d.length;g<x;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),v=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,E=v;_<E;_+=3){let w=_,R=_+1,L=_+2;i=xo(this,p,e,n,c,u,h,w,R,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),x=Math.min(l.count,f.start+f.count);for(let m=g,p=x;m<p;m+=3){let y=m,v=m+1,_=m+2;i=xo(this,o,e,n,c,u,h,y,v,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function Tm(s,e,t,n,i,r,o,a){let l;if(e.side===$t?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Cn,a),l===null)return null;vo.copy(a),vo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(vo);return c<t.near||c>t.far?null:{distance:c,point:vo.clone(),object:s}}function xo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Rs),s.getVertexPosition(l,Cs),s.getVertexPosition(c,Ps);let u=Tm(s,e,t,n,Rs,Cs,Ps,go);if(u){i&&(fo.fromBufferAttribute(i,a),po.fromBufferAttribute(i,l),mo.fromBufferAttribute(i,c),u.uv=Ai.getInterpolation(go,Rs,Cs,Ps,fo,po,mo,new re)),r&&(fo.fromBufferAttribute(r,a),po.fromBufferAttribute(r,l),mo.fromBufferAttribute(r,c),u.uv1=Ai.getInterpolation(go,Rs,Cs,Ps,fo,po,mo,new re),u.uv2=u.uv1),o&&(Dh.fromBufferAttribute(o,a),Nh.fromBufferAttribute(o,l),Uh.fromBufferAttribute(o,c),u.normal=Ai.getInterpolation(go,Rs,Cs,Ps,Dh,Nh,Uh,new C),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new C,materialIndex:0};Ai.getNormal(Rs,Cs,Ps,h.normal),u.face=h}return u}var sn=class s extends rt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Ke(c,3)),this.setAttribute("normal",new Ke(u,3)),this.setAttribute("uv",new Ke(h,2));function g(x,m,p,y,v,_,E,w,R,L,S){let T=_/R,U=E/L,G=_/2,ne=E/2,I=w/2,O=R+1,X=L+1,se=0,Z=0,Q=new C;for(let j=0;j<X;j++){let pe=j*U-ne;for(let me=0;me<O;me++){let ee=me*T-G;Q[x]=ee*y,Q[m]=pe*v,Q[p]=I,c.push(Q.x,Q.y,Q.z),Q[x]=0,Q[m]=0,Q[p]=w>0?1:-1,u.push(Q.x,Q.y,Q.z),h.push(me/R),h.push(1-j/L),se+=1}}for(let j=0;j<L;j++)for(let pe=0;pe<R;pe++){let me=d+pe+O*j,ee=d+pe+O*(j+1),ue=d+(pe+1)+O*(j+1),Re=d+(pe+1)+O*j;l.push(me,ee,Re),l.push(ee,ue,Re),Z+=6}a.addGroup(f,Z,S),f+=Z,d+=se}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function qs(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function an(s){let e={};for(let t=0;t<s.length;t++){let n=qs(s[t]);for(let i in n)e[i]=n[i]}return e}function Am(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function Wd(s){return s.getRenderTarget()===null?s.outputColorSpace:ut.workingColorSpace}var Dn={clone:qs,merge:an},Rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Cm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,it=class extends bn{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Rm,this.fragmentShader=Cm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=qs(e.uniforms),this.uniformsGroups=Am(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Wo=class extends ft{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Je,this.projectionMatrix=new Je,this.projectionMatrixInverse=new Je,this.coordinateSystem=fi}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Pt=class extends Wo{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Xs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(br*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Xs*2*Math.atan(Math.tan(br*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(br*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Is=-90,Ls=1,Hl=class extends ft{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new Pt(Is,Ls,e,t);i.layers=this.layers,this.add(i);let r=new Pt(Is,Ls,e,t);r.layers=this.layers,this.add(r);let o=new Pt(Is,Ls,e,t);o.layers=this.layers,this.add(o);let a=new Pt(Is,Ls,e,t);a.layers=this.layers,this.add(a);let l=new Pt(Is,Ls,e,t);l.layers=this.layers,this.add(l);let c=new Pt(Is,Ls,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===fi)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Fo)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=x,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Xo=class extends tn{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:ks,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},kl=class extends Gt{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(Er("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===is?mt:An),this.texture=new Xo(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Nt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new sn(5,5,5),r=new it({name:"CubemapFromEquirect",uniforms:qs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:$t,blending:Jn});r.uniforms.tEquirect.value=t;let o=new Ge(i,r),a=t.minFilter;return t.minFilter===Li&&(t.minFilter=Nt),new Hl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},xl=new C,Pm=new C,Im=new at,kn=class{constructor(e=new C(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=xl.subVectors(n,t).cross(Pm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(xl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Im.getNormalMatrix(e),i=this.coplanarPoint(xl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ji=new nn,yo=new C,Lr=class{constructor(e=new kn,t=new kn,n=new kn,i=new kn,r=new kn,o=new kn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=fi){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],x=i[10],m=i[11],p=i[12],y=i[13],v=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+u,m+g,_+y).normalize(),n[3].setComponents(l-o,d-u,m-g,_-y).normalize(),n[4].setComponents(l-a,d-h,m-x,_-v).normalize(),t===fi)n[5].setComponents(l+a,d+h,m+x,_+v).normalize();else if(t===Fo)n[5].setComponents(a,h,x,v).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ji.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ji.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ji)}intersectsSprite(e){return Ji.center.set(0,0,0),Ji.radius=.7071067811865476,Ji.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ji)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(yo.x=i.normal.x>0?e.max.x:e.min.x,yo.y=i.normal.y>0?e.max.y:e.min.y,yo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(yo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Xd(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function Lm(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),c.onUploadCallback();let x;if(h instanceof Float32Array)x=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)x=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else x=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)x=s.SHORT;else if(h instanceof Uint32Array)x=s.UNSIGNED_INT;else if(h instanceof Int32Array)x=s.INT;else if(h instanceof Int8Array)x=s.BYTE;else if(h instanceof Uint8Array)x=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)x=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:x,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,c),f.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let x=0,m=g.length;x<m;x++){let p=g[x];t?s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,i(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var Dr=class s extends rt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],x=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let v=0;v<c;v++){let _=v*h-r;g.push(_,-y,0),x.push(0,0,1),m.push(v/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let v=y+c*p,_=y+c*(p+1),E=y+1+c*(p+1),w=y+1+c*p;f.push(v,_,w),f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Nm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,Hm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`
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
}`,hg=`#ifdef USE_ENVMAP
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
		vec4 envColor = textureCube( envMap, vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, worldNormal, 1.0 );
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
			vec4 envMapColor = textureCubeUV( envMap, reflectVec, roughness );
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Lg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Ng=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Og=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,zg=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	uniform float morphTargetBaseInfluence;
	#ifdef MORPHTARGETS_TEXTURE
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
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
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,e0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,t0=`#ifdef USE_NORMALMAP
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
#endif`,n0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,i0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,s0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,r0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,o0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,a0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,l0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,c0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,u0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,h0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,d0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,f0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,p0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,m0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,g0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,v0=`float getShadowMask() {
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
}`,x0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,y0=`#ifdef USE_SKINNING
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
#endif`,_0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,M0=`#ifdef USE_SKINNING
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
#endif`,b0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,S0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,E0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,w0=`#ifndef saturate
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
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color *= toneMappingExposure;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	return color;
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,T0=`#ifdef USE_TRANSMISSION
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
#endif`,A0=`#ifdef USE_TRANSMISSION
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
#endif`,R0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,C0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,P0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,I0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,L0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,D0=`uniform sampler2D t2D;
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
}`,N0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,U0=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,F0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,O0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,B0=`#include <common>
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
}`,z0=`#if DEPTH_PACKING == 3200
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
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
}`,H0=`#define DISTANCE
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
}`,k0=`#define DISTANCE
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( 1.0 );
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,V0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,G0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,W0=`uniform float scale;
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
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,X0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,q0=`#include <common>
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
}`,Y0=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,Z0=`#define LAMBERT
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
}`,K0=`#define LAMBERT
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,$0=`#define MATCAP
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
}`,J0=`#define MATCAP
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,j0=`#define NORMAL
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
}`,Q0=`#define NORMAL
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
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), opacity );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,ev=`#define PHONG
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
}`,tv=`#define PHONG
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,nv=`#define STANDARD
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
}`,iv=`#define STANDARD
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,sv=`#define TOON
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
}`,rv=`#define TOON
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
	#include <clipping_planes_fragment>
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,ov=`uniform float size;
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
}`,av=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,lv=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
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
}`,cv=`uniform vec3 color;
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
}`,uv=`uniform float rotation;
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
}`,hv=`uniform vec3 diffuse;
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
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	vec4 diffuseColor = vec4( diffuse, opacity );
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
}`,st={alphahash_fragment:Dm,alphahash_pars_fragment:Nm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Om,alphatest_pars_fragment:Bm,aomap_fragment:zm,aomap_pars_fragment:Hm,batching_pars_vertex:km,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:Jm,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:sg,displacementmap_pars_vertex:rg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:hg,envmap_common_pars_fragment:dg,envmap_pars_fragment:fg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:vg,fog_fragment:xg,fog_pars_fragment:yg,gradientmap_pars_fragment:_g,lightmap_fragment:Mg,lightmap_pars_fragment:bg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:Eg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Rg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Pg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Lg,lights_fragment_begin:Dg,lights_fragment_maps:Ng,lights_fragment_end:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Og,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:zg,map_fragment:Hg,map_pars_fragment:kg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Kg,normal_fragment_begin:$g,normal_fragment_maps:Jg,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:e0,normalmap_pars_fragment:t0,clearcoat_normal_fragment_begin:n0,clearcoat_normal_fragment_maps:i0,clearcoat_pars_fragment:s0,iridescence_pars_fragment:r0,opaque_fragment:o0,packing:a0,premultiplied_alpha_fragment:l0,project_vertex:c0,dithering_fragment:u0,dithering_pars_fragment:h0,roughnessmap_fragment:d0,roughnessmap_pars_fragment:f0,shadowmap_pars_fragment:p0,shadowmap_pars_vertex:m0,shadowmap_vertex:g0,shadowmask_pars_fragment:v0,skinbase_vertex:x0,skinning_pars_vertex:y0,skinning_vertex:_0,skinnormal_vertex:M0,specularmap_fragment:b0,specularmap_pars_fragment:S0,tonemapping_fragment:E0,tonemapping_pars_fragment:w0,transmission_fragment:T0,transmission_pars_fragment:A0,uv_pars_fragment:R0,uv_pars_vertex:C0,uv_vertex:P0,worldpos_vertex:I0,background_vert:L0,background_frag:D0,backgroundCube_vert:N0,backgroundCube_frag:U0,cube_vert:F0,cube_frag:O0,depth_vert:B0,depth_frag:z0,distanceRGBA_vert:H0,distanceRGBA_frag:k0,equirect_vert:V0,equirect_frag:G0,linedashed_vert:W0,linedashed_frag:X0,meshbasic_vert:q0,meshbasic_frag:Y0,meshlambert_vert:Z0,meshlambert_frag:K0,meshmatcap_vert:$0,meshmatcap_frag:J0,meshnormal_vert:j0,meshnormal_frag:Q0,meshphong_vert:ev,meshphong_frag:tv,meshphysical_vert:nv,meshphysical_frag:iv,meshtoon_vert:sv,meshtoon_frag:rv,points_vert:ov,points_frag:av,shadow_vert:lv,shadow_frag:cv,sprite_vert:uv,sprite_frag:hv},Le={common:{diffuse:{value:new He(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new at}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new at}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new at}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new at},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new at},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new at},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new at}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new at}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new at}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new He(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new He(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0},uvTransform:{value:new at}},sprite:{diffuse:{value:new He(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new at},alphaMap:{value:null},alphaMapTransform:{value:new at},alphaTest:{value:0}}},Zn={basic:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.fog]),vertexShader:st.meshbasic_vert,fragmentShader:st.meshbasic_frag},lambert:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshlambert_vert,fragmentShader:st.meshlambert_frag},phong:{uniforms:an([Le.common,Le.specularmap,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,Le.lights,{emissive:{value:new He(0)},specular:{value:new He(1118481)},shininess:{value:30}}]),vertexShader:st.meshphong_vert,fragmentShader:st.meshphong_frag},standard:{uniforms:an([Le.common,Le.envmap,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.roughnessmap,Le.metalnessmap,Le.fog,Le.lights,{emissive:{value:new He(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag},toon:{uniforms:an([Le.common,Le.aomap,Le.lightmap,Le.emissivemap,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.gradientmap,Le.fog,Le.lights,{emissive:{value:new He(0)}}]),vertexShader:st.meshtoon_vert,fragmentShader:st.meshtoon_frag},matcap:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,Le.fog,{matcap:{value:null}}]),vertexShader:st.meshmatcap_vert,fragmentShader:st.meshmatcap_frag},points:{uniforms:an([Le.points,Le.fog]),vertexShader:st.points_vert,fragmentShader:st.points_frag},dashed:{uniforms:an([Le.common,Le.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:st.linedashed_vert,fragmentShader:st.linedashed_frag},depth:{uniforms:an([Le.common,Le.displacementmap]),vertexShader:st.depth_vert,fragmentShader:st.depth_frag},normal:{uniforms:an([Le.common,Le.bumpmap,Le.normalmap,Le.displacementmap,{opacity:{value:1}}]),vertexShader:st.meshnormal_vert,fragmentShader:st.meshnormal_frag},sprite:{uniforms:an([Le.sprite,Le.fog]),vertexShader:st.sprite_vert,fragmentShader:st.sprite_frag},background:{uniforms:{uvTransform:{value:new at},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:st.background_vert,fragmentShader:st.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:st.backgroundCube_vert,fragmentShader:st.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:st.cube_vert,fragmentShader:st.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:st.equirect_vert,fragmentShader:st.equirect_frag},distanceRGBA:{uniforms:an([Le.common,Le.displacementmap,{referencePosition:{value:new C},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:st.distanceRGBA_vert,fragmentShader:st.distanceRGBA_frag},shadow:{uniforms:an([Le.lights,Le.fog,{color:{value:new He(0)},opacity:{value:1}}]),vertexShader:st.shadow_vert,fragmentShader:st.shadow_frag}};Zn.physical={uniforms:an([Zn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new at},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new at},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new at},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new at},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new at},sheen:{value:0},sheenColor:{value:new He(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new at},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new at},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new at},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new at},attenuationDistance:{value:0},attenuationColor:{value:new He(0)},specularColor:{value:new He(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new at},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new at},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new at}}]),vertexShader:st.meshphysical_vert,fragmentShader:st.meshphysical_frag};var _o={r:0,b:0,g:0};function dv(s,e,t,n,i,r,o){let a=new He(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(m,p){let y=!1,v=p.isScene===!0?p.background:null;v&&v.isTexture&&(v=(p.backgroundBlurriness>0?t:e).get(v)),v===null?x(a,l):v&&v.isColor&&(x(v,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),v&&(v.isCubeTexture||v.mapping===fa)?(u===void 0&&(u=new Ge(new sn(1,1,1),new it({name:"BackgroundCubeMaterial",uniforms:qs(Zn.backgroundCube.uniforms),vertexShader:Zn.backgroundCube.vertexShader,fragmentShader:Zn.backgroundCube.fragmentShader,side:$t,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(E,w,R){this.matrixWorld.copyPosition(R.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=ut.getTransfer(v.colorSpace)!==vt,(h!==v||d!==v.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Ge(new Dr(2,2),new it({name:"BackgroundMaterial",uniforms:qs(Zn.background.uniforms),vertexShader:Zn.background.vertexShader,fragmentShader:Zn.background.fragmentShader,side:Cn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=ut.getTransfer(v.colorSpace)!==vt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(h!==v||d!==v.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=v,d=v.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function x(m,p){m.getRGB(_o,Wd(s)),n.buffers.color.setClear(_o.r,_o.g,_o.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,x(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,x(a,l)},render:g}}function fv(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,u=!1;function h(I,O,X,se,Z){let Q=!1;if(o){let j=x(se,X,O);c!==j&&(c=j,f(c.object)),Q=p(I,se,X,Z),Q&&y(I,se,X,Z)}else{let j=O.wireframe===!0;(c.geometry!==se.id||c.program!==X.id||c.wireframe!==j)&&(c.geometry=se.id,c.program=X.id,c.wireframe=j,Q=!0)}Z!==null&&t.update(Z,s.ELEMENT_ARRAY_BUFFER),(Q||u)&&(u=!1,L(I,O,X,se),Z!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(Z).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function x(I,O,X){let se=X.wireframe===!0,Z=a[I.id];Z===void 0&&(Z={},a[I.id]=Z);let Q=Z[O.id];Q===void 0&&(Q={},Z[O.id]=Q);let j=Q[se];return j===void 0&&(j=m(d()),Q[se]=j),j}function m(I){let O=[],X=[],se=[];for(let Z=0;Z<i;Z++)O[Z]=0,X[Z]=0,se[Z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:O,enabledAttributes:X,attributeDivisors:se,object:I,attributes:{},index:null}}function p(I,O,X,se){let Z=c.attributes,Q=O.attributes,j=0,pe=X.getAttributes();for(let me in pe)if(pe[me].location>=0){let ue=Z[me],Re=Q[me];if(Re===void 0&&(me==="instanceMatrix"&&I.instanceMatrix&&(Re=I.instanceMatrix),me==="instanceColor"&&I.instanceColor&&(Re=I.instanceColor)),ue===void 0||ue.attribute!==Re||Re&&ue.data!==Re.data)return!0;j++}return c.attributesNum!==j||c.index!==se}function y(I,O,X,se){let Z={},Q=O.attributes,j=0,pe=X.getAttributes();for(let me in pe)if(pe[me].location>=0){let ue=Q[me];ue===void 0&&(me==="instanceMatrix"&&I.instanceMatrix&&(ue=I.instanceMatrix),me==="instanceColor"&&I.instanceColor&&(ue=I.instanceColor));let Re={};Re.attribute=ue,ue&&ue.data&&(Re.data=ue.data),Z[me]=Re,j++}c.attributes=Z,c.attributesNum=j,c.index=se}function v(){let I=c.newAttributes;for(let O=0,X=I.length;O<X;O++)I[O]=0}function _(I){E(I,0)}function E(I,O){let X=c.newAttributes,se=c.enabledAttributes,Z=c.attributeDivisors;X[I]=1,se[I]===0&&(s.enableVertexAttribArray(I),se[I]=1),Z[I]!==O&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,O),Z[I]=O)}function w(){let I=c.newAttributes,O=c.enabledAttributes;for(let X=0,se=O.length;X<se;X++)O[X]!==I[X]&&(s.disableVertexAttribArray(X),O[X]=0)}function R(I,O,X,se,Z,Q,j){j===!0?s.vertexAttribIPointer(I,O,X,Z,Q):s.vertexAttribPointer(I,O,X,se,Z,Q)}function L(I,O,X,se){if(n.isWebGL2===!1&&(I.isInstancedMesh||se.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;v();let Z=se.attributes,Q=X.getAttributes(),j=O.defaultAttributeValues;for(let pe in Q){let me=Q[pe];if(me.location>=0){let ee=Z[pe];if(ee===void 0&&(pe==="instanceMatrix"&&I.instanceMatrix&&(ee=I.instanceMatrix),pe==="instanceColor"&&I.instanceColor&&(ee=I.instanceColor)),ee!==void 0){let ue=ee.normalized,Re=ee.itemSize,Ce=t.get(ee);if(Ce===void 0)continue;let be=Ce.buffer,Pe=Ce.type,ie=Ce.bytesPerElement,oe=n.isWebGL2===!0&&(Pe===s.INT||Pe===s.UNSIGNED_INT||ee.gpuType===Id);if(ee.isInterleavedBufferAttribute){let Me=ee.data,P=Me.stride,ae=ee.offset;if(Me.isInstancedInterleavedBuffer){for(let H=0;H<me.locationSize;H++)E(me.location+H,Me.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=Me.meshPerAttribute*Me.count)}else for(let H=0;H<me.locationSize;H++)_(me.location+H);s.bindBuffer(s.ARRAY_BUFFER,be);for(let H=0;H<me.locationSize;H++)R(me.location+H,Re/me.locationSize,Pe,ue,P*ie,(ae+Re/me.locationSize*H)*ie,oe)}else{if(ee.isInstancedBufferAttribute){for(let Me=0;Me<me.locationSize;Me++)E(me.location+Me,ee.meshPerAttribute);I.isInstancedMesh!==!0&&se._maxInstanceCount===void 0&&(se._maxInstanceCount=ee.meshPerAttribute*ee.count)}else for(let Me=0;Me<me.locationSize;Me++)_(me.location+Me);s.bindBuffer(s.ARRAY_BUFFER,be);for(let Me=0;Me<me.locationSize;Me++)R(me.location+Me,Re/me.locationSize,Pe,ue,Re*ie,Re/me.locationSize*Me*ie,oe)}}else if(j!==void 0){let ue=j[pe];if(ue!==void 0)switch(ue.length){case 2:s.vertexAttrib2fv(me.location,ue);break;case 3:s.vertexAttrib3fv(me.location,ue);break;case 4:s.vertexAttrib4fv(me.location,ue);break;default:s.vertexAttrib1fv(me.location,ue)}}}}w()}function S(){G();for(let I in a){let O=a[I];for(let X in O){let se=O[X];for(let Z in se)g(se[Z].object),delete se[Z];delete O[X]}delete a[I]}}function T(I){if(a[I.id]===void 0)return;let O=a[I.id];for(let X in O){let se=O[X];for(let Z in se)g(se[Z].object),delete se[Z];delete O[X]}delete a[I.id]}function U(I){for(let O in a){let X=a[O];if(X[I.id]===void 0)continue;let se=X[I.id];for(let Z in se)g(se[Z].object),delete se[Z];delete X[I.id]}}function G(){ne(),u=!0,c!==l&&(c=l,f(c.object))}function ne(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:G,resetDefaultState:ne,dispose:S,releaseStatesOfGeometry:T,releaseStatesOfProgram:U,initAttributes:v,enableAttribute:_,disableUnusedAttributes:w}}function pv(s,e,t,n){let i=n.isWebGL2,r;function o(u){r=u}function a(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let x=0;x<d;x++)g+=h[x];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function mv(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let R=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(R.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(R){if(R==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";R="mediump"}return R==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),x=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),v=d>0,_=o||e.has("OES_texture_float"),E=v&&_,w=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:x,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:v,floatFragmentTextures:_,floatVertexTextures:E,maxSamples:w}}function gv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new kn,a=new at,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,x=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,v=y*4,_=p.clippingState||null;l.value=_,_=u(g,d,v,f);for(let E=0;E!==v;++E)_[E]=t[E];p.clippingState=_,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let x=h!==null?h.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let p=f+x*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let v=0,_=f;v!==x;++v,_+=4)o.copy(h[v]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=x,e.numIntersection=0,m}}function vv(s){let e=new WeakMap;function t(o,a){return a===Rr?o.mapping=ks:a===Nl&&(o.mapping=Vs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Rr||a===Nl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new kl(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Ni=class extends Wo{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Us=4,Fh=[.125,.215,.35,.446,.526,.582],es=20,yl=new Ni,Oh=new He,_l=null,Ml=0,bl=0,ji=(1+Math.sqrt(5))/2,Ds=1/ji,Bh=[new C(1,1,1),new C(-1,1,1),new C(1,1,-1),new C(-1,1,-1),new C(0,ji,Ds),new C(0,ji,-Ds),new C(Ds,0,ji),new C(-Ds,0,ji),new C(ji,Ds,0),new C(-ji,Ds,0)],Ys=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=kh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Hh(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(_l,Ml,bl),e.scissorTest=!1,Mo(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ks||e.mapping===Vs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),_l=this._renderer.getRenderTarget(),Ml=this._renderer.getActiveCubeFace(),bl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Nt,minFilter:Nt,generateMipmaps:!1,type:ln,format:en,colorSpace:wt,depthBuffer:!1},i=zh(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=zh(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xv(r)),this._blurMaterial=yv(r,e,t)}return i}_compileMaterial(e){let t=new Ge(this._lodPlanes[0],e);this._renderer.compile(t,yl)}_sceneToCubeUV(e,t,n,i){let a=new Pt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(Oh),u.toneMapping=Ci,u.autoClear=!1;let f=new Wt({name:"PMREM.Background",side:$t,depthWrite:!1,depthTest:!1}),g=new Ge(new sn,f),x=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,x=!0):(f.color.copy(Oh),x=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let v=this._cubeSize;Mo(i,y*v,p>2?v:0,v,v),u.setRenderTarget(i),x&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===ks||e.mapping===Vs;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=kh()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Hh());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Ge(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;Mo(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,yl)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=Bh[(i-1)%Bh.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Ge(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*es-1),x=r/g,m=isFinite(r)?1+Math.floor(u*x):es;m>es&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${es}`);let p=[],y=0;for(let R=0;R<es;++R){let L=R/x,S=Math.exp(-L*L/2);p.push(S),R===0?y+=S:R<m&&(y+=2*S)}for(let R=0;R<p.length;R++)p[R]=p[R]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:v}=this;d.dTheta.value=g,d.mipInt.value=v-n;let _=this._sizeLods[i],E=3*_*(i>v-Us?i-v+Us:0),w=4*(this._cubeSize-_);Mo(t,E,w,3*_,2*_),l.setRenderTarget(t),l.render(h,yl)}};function xv(s){let e=[],t=[],n=[],i=s,r=s-Us+1+Fh.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-Us?l=Fh[o-s+Us-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,x=3,m=2,p=1,y=new Float32Array(x*g*f),v=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let w=0;w<f;w++){let R=w%3*2/3-1,L=w>2?0:-1,S=[R,L,0,R+2/3,L,0,R+2/3,L+1,0,R,L,0,R+2/3,L+1,0,R,L+1,0];y.set(S,x*g*w),v.set(d,m*g*w);let T=[w,w,w,w,w,w];_.set(T,p*g*w)}let E=new rt;E.setAttribute("position",new tt(y,x)),E.setAttribute("uv",new tt(v,m)),E.setAttribute("faceIndex",new tt(_,p)),e.push(E),i>Us&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function zh(s,e,t){let n=new Gt(s,e,t);return n.texture.mapping=fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Mo(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function yv(s,e,t){let n=new Float32Array(es),i=new C(0,1,0);return new it({name:"SphericalGaussianBlur",defines:{n:es,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Hh(){return new it({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Pc(),fragmentShader:`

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
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function kh(){return new it({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Pc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Jn,depthTest:!1,depthWrite:!1})}function Pc(){return`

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
	`}function _v(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Rr||l===Nl,u=l===ks||l===Vs;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new Ys(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new Ys(s));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Mv(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function bv(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let x=d.morphAttributes[g];for(let m=0,p=x.length;m<p;m++)e.remove(x[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let x=f[g];for(let m=0,p=x.length;m<p;m++)e.update(x[m],s.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,x=0;if(f!==null){let y=f.array;x=f.version;for(let v=0,_=y.length;v<_;v+=3){let E=y[v+0],w=y[v+1],R=y[v+2];d.push(E,w,w,R,R,E)}}else if(g!==void 0){let y=g.array;x=g.version;for(let v=0,_=y.length/3-1;v<_;v+=3){let E=v+0,w=v+1,R=v+2;d.push(E,w,w,R,R,E)}}else return;let m=new(Vd(d)?Go:Vo)(d,1);m.version=x;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Sv(s,e,t,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){s.drawElements(r,g,a,f*l),t.update(g,r,1)}function h(f,g,x){if(x===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,x),t.update(g,r,x)}function d(f,g,x){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<x;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,x);let p=0;for(let y=0;y<x;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Ev(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function wv(s,e){return s[0]-e[0]}function Tv(s,e){return Math.abs(e[1])-Math.abs(s[1])}function Av(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ot,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,x=r.get(u);if(x===void 0||x.count!==g){let I=function(){G.dispose(),r.delete(u),u.removeEventListener("dispose",I)};x!==void 0&&x.texture.dispose();let y=u.morphAttributes.position!==void 0,v=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,E=u.morphAttributes.position||[],w=u.morphAttributes.normal||[],R=u.morphAttributes.color||[],L=0;y===!0&&(L=1),v===!0&&(L=2),_===!0&&(L=3);let S=u.attributes.position.count*L,T=1;S>e.maxTextureSize&&(T=Math.ceil(S/e.maxTextureSize),S=e.maxTextureSize);let U=new Float32Array(S*T*4*g),G=new Ho(U,S,T,g);G.type=Vn,G.needsUpdate=!0;let ne=L*4;for(let O=0;O<g;O++){let X=E[O],se=w[O],Z=R[O],Q=S*T*4*O;for(let j=0;j<X.count;j++){let pe=j*ne;y===!0&&(o.fromBufferAttribute(X,j),U[Q+pe+0]=o.x,U[Q+pe+1]=o.y,U[Q+pe+2]=o.z,U[Q+pe+3]=0),v===!0&&(o.fromBufferAttribute(se,j),U[Q+pe+4]=o.x,U[Q+pe+5]=o.y,U[Q+pe+6]=o.z,U[Q+pe+7]=0),_===!0&&(o.fromBufferAttribute(Z,j),U[Q+pe+8]=o.x,U[Q+pe+9]=o.y,U[Q+pe+10]=o.z,U[Q+pe+11]=Z.itemSize===4?o.w:1)}}x={count:g,texture:G,size:new re(S,T)},r.set(u,x),u.addEventListener("dispose",I)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",x.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",x.size)}else{let f=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let v=0;v<f;v++)g[v]=[v,0];n[u.id]=g}for(let v=0;v<f;v++){let _=g[v];_[0]=v,_[1]=d[v]}g.sort(Tv);for(let v=0;v<8;v++)v<f&&g[v][1]?(a[v][0]=g[v][0],a[v][1]=g[v][1]):(a[v][0]=Number.MAX_SAFE_INTEGER,a[v][1]=0);a.sort(wv);let x=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let v=0;v<8;v++){let _=a[v],E=_[0],w=_[1];E!==Number.MAX_SAFE_INTEGER&&w?(x&&u.getAttribute("morphTarget"+v)!==x[E]&&u.setAttribute("morphTarget"+v,x[E]),m&&u.getAttribute("morphNormal"+v)!==m[E]&&u.setAttribute("morphNormal"+v,m[E]),i[v]=w,p+=w):(x&&u.hasAttribute("morphTarget"+v)===!0&&u.deleteAttribute("morphTarget"+v),m&&u.hasAttribute("morphNormal"+v)===!0&&u.deleteAttribute("morphNormal"+v),i[v]=0)}let y=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",y),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function Rv(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var Zs=class extends tn{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:ns,u!==ns&&u!==Gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ns&&(n=$n),n===void 0&&u===Gs&&(n=ts),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:kt,this.minFilter=l!==void 0?l:kt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},qd=new tn,Yd=new Zs(1,1);Yd.compareFunction=kd;var Zd=new Ho,Kd=new zl,$d=new Xo,Vh=[],Gh=[],Wh=new Float32Array(16),Xh=new Float32Array(9),qh=new Float32Array(4);function sr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=Vh[i];if(r===void 0&&(r=new Float32Array(i),Vh[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function Xt(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function qt(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function ga(s,e){let t=Gh[e];t===void 0&&(t=new Int32Array(e),Gh[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function Cv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function Pv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2fv(this.addr,e),qt(t,e)}}function Iv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Xt(t,e))return;s.uniform3fv(this.addr,e),qt(t,e)}}function Lv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4fv(this.addr,e),qt(t,e)}}function Dv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;qh.set(n),s.uniformMatrix2fv(this.addr,!1,qh),qt(t,n)}}function Nv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Xh.set(n),s.uniformMatrix3fv(this.addr,!1,Xh),qt(t,n)}}function Uv(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(Xt(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),qt(t,e)}else{if(Xt(t,n))return;Wh.set(n),s.uniformMatrix4fv(this.addr,!1,Wh),qt(t,n)}}function Fv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function Ov(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2iv(this.addr,e),qt(t,e)}}function Bv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3iv(this.addr,e),qt(t,e)}}function zv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4iv(this.addr,e),qt(t,e)}}function Hv(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function kv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Xt(t,e))return;s.uniform2uiv(this.addr,e),qt(t,e)}}function Vv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Xt(t,e))return;s.uniform3uiv(this.addr,e),qt(t,e)}}function Gv(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Xt(t,e))return;s.uniform4uiv(this.addr,e),qt(t,e)}}function Wv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?Yd:qd;t.setTexture2D(e||r,i)}function Xv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||Kd,i)}function qv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||$d,i)}function Yv(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||Zd,i)}function Zv(s){switch(s){case 5126:return Cv;case 35664:return Pv;case 35665:return Iv;case 35666:return Lv;case 35674:return Dv;case 35675:return Nv;case 35676:return Uv;case 5124:case 35670:return Fv;case 35667:case 35671:return Ov;case 35668:case 35672:return Bv;case 35669:case 35673:return zv;case 5125:return Hv;case 36294:return kv;case 36295:return Vv;case 36296:return Gv;case 35678:case 36198:case 36298:case 36306:case 35682:return Wv;case 35679:case 36299:case 36307:return Xv;case 35680:case 36300:case 36308:case 36293:return qv;case 36289:case 36303:case 36311:case 36292:return Yv}}function Kv(s,e){s.uniform1fv(this.addr,e)}function $v(s,e){let t=sr(e,this.size,2);s.uniform2fv(this.addr,t)}function Jv(s,e){let t=sr(e,this.size,3);s.uniform3fv(this.addr,t)}function jv(s,e){let t=sr(e,this.size,4);s.uniform4fv(this.addr,t)}function Qv(s,e){let t=sr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function ex(s,e){let t=sr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function tx(s,e){let t=sr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function nx(s,e){s.uniform1iv(this.addr,e)}function ix(s,e){s.uniform2iv(this.addr,e)}function sx(s,e){s.uniform3iv(this.addr,e)}function rx(s,e){s.uniform4iv(this.addr,e)}function ox(s,e){s.uniform1uiv(this.addr,e)}function ax(s,e){s.uniform2uiv(this.addr,e)}function lx(s,e){s.uniform3uiv(this.addr,e)}function cx(s,e){s.uniform4uiv(this.addr,e)}function ux(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||qd,r[o])}function hx(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||Kd,r[o])}function dx(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||$d,r[o])}function fx(s,e,t){let n=this.cache,i=e.length,r=ga(t,i);Xt(n,r)||(s.uniform1iv(this.addr,r),qt(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||Zd,r[o])}function px(s){switch(s){case 5126:return Kv;case 35664:return $v;case 35665:return Jv;case 35666:return jv;case 35674:return Qv;case 35675:return ex;case 35676:return tx;case 5124:case 35670:return nx;case 35667:case 35671:return ix;case 35668:case 35672:return sx;case 35669:case 35673:return rx;case 5125:return ox;case 36294:return ax;case 36295:return lx;case 36296:return cx;case 35678:case 36198:case 36298:case 36306:case 35682:return ux;case 35679:case 36299:case 36307:return hx;case 35680:case 36300:case 36308:case 36293:return dx;case 36289:case 36303:case 36311:case 36292:return fx}}var Vl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Zv(t.type)}},Gl=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=px(t.type)}},Wl=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},Sl=/(\w+)(\])?(\[|\.)?/g;function Yh(s,e){s.seq.push(e),s.map[e.id]=e}function mx(s,e,t){let n=s.name,i=n.length;for(Sl.lastIndex=0;;){let r=Sl.exec(n),o=Sl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){Yh(t,c===void 0?new Vl(a,s,e):new Gl(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new Wl(a),Yh(t,h)),t=h}}}var Hs=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);mx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function Zh(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var gx=37297,vx=0;function xx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function yx(s){let e=ut.getPrimaries(ut.workingColorSpace),t=ut.getPrimaries(s),n;switch(e===t?n="":e===Uo&&t===No?n="LinearDisplayP3ToLinearSRGB":e===No&&t===Uo&&(n="LinearSRGBToLinearDisplayP3"),s){case wt:case ma:return[n,"LinearTransferOETF"];case mt:case Rc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function Kh(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+xx(s.getShaderSource(e),o)}else return i}function _x(s,e){let t=yx(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function Mx(s,e){let t;switch(e){case bc:t="Linear";break;case Sc:t="Reinhard";break;case Ec:t="OptimizedCineon";break;case Xr:t="ACESFilmic";break;case wc:t="AgX";break;case Ip:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function bx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(Fs).join(`
`)}function Sx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(Fs).join(`
`)}function Ex(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wx(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function Fs(s){return s!==""}function $h(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Jh(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tx=/^[ \t]*#include +<([\w\d./]+)>/gm;function Xl(s){return s.replace(Tx,Rx)}var Ax=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function Rx(s,e){let t=st[e];if(t===void 0){let n=Ax.get(e);if(n!==void 0)t=st[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Xl(t)}var Cx=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function jh(s){return s.replace(Cx,Px)}function Px(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function Qh(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function Ix(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Rd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===Mc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===di&&(e="SHADOWMAP_TYPE_VSM"),e}function Lx(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ks:case Vs:e="ENVMAP_TYPE_CUBE";break;case fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dx(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case Vs:e="ENVMAP_MODE_REFRACTION";break}return e}function Nx(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Cd:e="ENVMAP_BLENDING_MULTIPLY";break;case Cp:e="ENVMAP_BLENDING_MIX";break;case Pp:e="ENVMAP_BLENDING_ADD";break}return e}function Ux(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function Fx(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Ix(t),c=Lx(t),u=Dx(t),h=Nx(t),d=Ux(t),f=t.isWebGL2?"":bx(t),g=Sx(t),x=Ex(r),m=i.createProgram(),p,y,v=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fs).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Fs).join(`
`),y.length>0&&(y+=`
`)):(p=[Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Fs).join(`
`),y=[f,Qh(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Ci?"#define TONE_MAPPING":"",t.toneMapping!==Ci?st.tonemapping_pars_fragment:"",t.toneMapping!==Ci?Mx("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",st.colorspace_pars_fragment,_x("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Fs).join(`
`)),o=Xl(o),o=$h(o,t),o=Jh(o,t),a=Xl(a),a=$h(a,t),a=Jh(a,t),o=jh(o),a=jh(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(v=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===xh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===xh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=v+p+o,E=v+y+a,w=Zh(i,i.VERTEX_SHADER,_),R=Zh(i,i.FRAGMENT_SHADER,E);i.attachShader(m,w),i.attachShader(m,R),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function L(G){if(s.debug.checkShaderErrors){let ne=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(w).trim(),O=i.getShaderInfoLog(R).trim(),X=!0,se=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(X=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,w,R);else{let Z=Kh(i,w,"vertex"),Q=Kh(i,R,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+ne+`
`+Z+`
`+Q)}else ne!==""?console.warn("THREE.WebGLProgram: Program Info Log:",ne):(I===""||O==="")&&(se=!1);se&&(G.diagnostics={runnable:X,programLog:ne,vertexShader:{log:I,prefix:p},fragmentShader:{log:O,prefix:y}})}i.deleteShader(w),i.deleteShader(R),S=new Hs(i,m),T=wx(i,m)}let S;this.getUniforms=function(){return S===void 0&&L(this),S};let T;this.getAttributes=function(){return T===void 0&&L(this),T};let U=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return U===!1&&(U=i.getProgramParameter(m,gx)),U},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=w,this.fragmentShader=R,this}var Ox=0,ql=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Yl(e),t.set(e,n)),n}},Yl=class{constructor(e){this.id=Ox++,this.code=e,this.usedTimes=0}};function Bx(s,e,t,n,i,r,o){let a=new Ir,l=new ql,c=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return S===0?"uv":`uv${S}`}function m(S,T,U,G,ne){let I=G.fog,O=ne.geometry,X=S.isMeshStandardMaterial?G.environment:null,se=(S.isMeshStandardMaterial?t:e).get(S.envMap||X),Z=se&&se.mapping===fa?se.image.height:null,Q=g[S.type];S.precision!==null&&(f=i.getMaxPrecision(S.precision),f!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",f,"instead."));let j=O.morphAttributes.position||O.morphAttributes.normal||O.morphAttributes.color,pe=j!==void 0?j.length:0,me=0;O.morphAttributes.position!==void 0&&(me=1),O.morphAttributes.normal!==void 0&&(me=2),O.morphAttributes.color!==void 0&&(me=3);let ee,ue,Re,Ce;if(Q){let bt=Zn[Q];ee=bt.vertexShader,ue=bt.fragmentShader}else ee=S.vertexShader,ue=S.fragmentShader,l.update(S),Re=l.getVertexShaderID(S),Ce=l.getFragmentShaderID(S);let be=s.getRenderTarget(),Pe=ne.isInstancedMesh===!0,ie=ne.isBatchedMesh===!0,oe=!!S.map,Me=!!S.matcap,P=!!se,ae=!!S.aoMap,H=!!S.lightMap,te=!!S.bumpMap,$=!!S.normalMap,fe=!!S.displacementMap,xe=!!S.emissiveMap,b=!!S.metalnessMap,M=!!S.roughnessMap,N=S.anisotropy>0,q=S.clearcoat>0,Y=S.iridescence>0,J=S.sheen>0,Te=S.transmission>0,ye=N&&!!S.anisotropyMap,Se=q&&!!S.clearcoatMap,Ae=q&&!!S.clearcoatNormalMap,Be=q&&!!S.clearcoatRoughnessMap,he=Y&&!!S.iridescenceMap,je=Y&&!!S.iridescenceThicknessMap,Ze=J&&!!S.sheenColorMap,We=J&&!!S.sheenRoughnessMap,Xe=!!S.specularMap,k=!!S.specularColorMap,_e=!!S.specularIntensityMap,we=Te&&!!S.transmissionMap,De=Te&&!!S.thicknessMap,Ne=!!S.gradientMap,le=!!S.alphaMap,D=S.alphaTest>0,ge=!!S.alphaHash,ce=!!S.extensions,Fe=!!O.attributes.uv1,ke=!!O.attributes.uv2,Qe=!!O.attributes.uv3,ze=Ci;return S.toneMapped&&(be===null||be.isXRRenderTarget===!0)&&(ze=s.toneMapping),{isWebGL2:u,shaderID:Q,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:ue,defines:S.defines,customVertexShaderID:Re,customFragmentShaderID:Ce,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:f,batching:ie,instancing:Pe,instancingColor:Pe&&ne.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:be===null?s.outputColorSpace:be.isXRRenderTarget===!0?be.texture.colorSpace:wt,map:oe,matcap:Me,envMap:P,envMapMode:P&&se.mapping,envMapCubeUVHeight:Z,aoMap:ae,lightMap:H,bumpMap:te,normalMap:$,displacementMap:d&&fe,emissiveMap:xe,normalMapObjectSpace:$&&S.normalMapType===Wp,normalMapTangentSpace:$&&S.normalMapType===Hd,metalnessMap:b,roughnessMap:M,anisotropy:N,anisotropyMap:ye,clearcoat:q,clearcoatMap:Se,clearcoatNormalMap:Ae,clearcoatRoughnessMap:Be,iridescence:Y,iridescenceMap:he,iridescenceThicknessMap:je,sheen:J,sheenColorMap:Ze,sheenRoughnessMap:We,specularMap:Xe,specularColorMap:k,specularIntensityMap:_e,transmission:Te,transmissionMap:we,thicknessMap:De,gradientMap:Ne,opaque:S.transparent===!1&&S.blending===Bs,alphaMap:le,alphaTest:D,alphaHash:ge,combine:S.combine,mapUv:oe&&x(S.map.channel),aoMapUv:ae&&x(S.aoMap.channel),lightMapUv:H&&x(S.lightMap.channel),bumpMapUv:te&&x(S.bumpMap.channel),normalMapUv:$&&x(S.normalMap.channel),displacementMapUv:fe&&x(S.displacementMap.channel),emissiveMapUv:xe&&x(S.emissiveMap.channel),metalnessMapUv:b&&x(S.metalnessMap.channel),roughnessMapUv:M&&x(S.roughnessMap.channel),anisotropyMapUv:ye&&x(S.anisotropyMap.channel),clearcoatMapUv:Se&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Ae&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Be&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:he&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:je&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ze&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:We&&x(S.sheenRoughnessMap.channel),specularMapUv:Xe&&x(S.specularMap.channel),specularColorMapUv:k&&x(S.specularColorMap.channel),specularIntensityMapUv:_e&&x(S.specularIntensityMap.channel),transmissionMapUv:we&&x(S.transmissionMap.channel),thicknessMapUv:De&&x(S.thicknessMap.channel),alphaMapUv:le&&x(S.alphaMap.channel),vertexTangents:!!O.attributes.tangent&&($||N),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!O.attributes.color&&O.attributes.color.itemSize===4,vertexUv1s:Fe,vertexUv2s:ke,vertexUv3s:Qe,pointsUvs:ne.isPoints===!0&&!!O.attributes.uv&&(oe||le),fog:!!I,useFog:S.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:ne.isSkinnedMesh===!0,morphTargets:O.morphAttributes.position!==void 0,morphNormals:O.morphAttributes.normal!==void 0,morphColors:O.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:me,numDirLights:T.directional.length,numPointLights:T.point.length,numSpotLights:T.spot.length,numSpotLightMaps:T.spotLightMap.length,numRectAreaLights:T.rectArea.length,numHemiLights:T.hemi.length,numDirLightShadows:T.directionalShadowMap.length,numPointLightShadows:T.pointShadowMap.length,numSpotLightShadows:T.spotShadowMap.length,numSpotLightShadowsWithMaps:T.numSpotLightShadowsWithMaps,numLightProbes:T.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:s.shadowMap.enabled&&U.length>0,shadowMapType:s.shadowMap.type,toneMapping:ze,useLegacyLights:s._useLegacyLights,decodeVideoTexture:oe&&S.map.isVideoTexture===!0&&ut.getTransfer(S.map.colorSpace)===vt,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===Kt,flipSided:S.side===$t,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionDerivatives:ce&&S.extensions.derivatives===!0,extensionFragDepth:ce&&S.extensions.fragDepth===!0,extensionDrawBuffers:ce&&S.extensions.drawBuffers===!0,extensionShaderTextureLOD:ce&&S.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ce&&S.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()}}function p(S){let T=[];if(S.shaderID?T.push(S.shaderID):(T.push(S.customVertexShaderID),T.push(S.customFragmentShaderID)),S.defines!==void 0)for(let U in S.defines)T.push(U),T.push(S.defines[U]);return S.isRawShaderMaterial===!1&&(y(T,S),v(T,S),T.push(s.outputColorSpace)),T.push(S.customProgramCacheKey),T.join()}function y(S,T){S.push(T.precision),S.push(T.outputColorSpace),S.push(T.envMapMode),S.push(T.envMapCubeUVHeight),S.push(T.mapUv),S.push(T.alphaMapUv),S.push(T.lightMapUv),S.push(T.aoMapUv),S.push(T.bumpMapUv),S.push(T.normalMapUv),S.push(T.displacementMapUv),S.push(T.emissiveMapUv),S.push(T.metalnessMapUv),S.push(T.roughnessMapUv),S.push(T.anisotropyMapUv),S.push(T.clearcoatMapUv),S.push(T.clearcoatNormalMapUv),S.push(T.clearcoatRoughnessMapUv),S.push(T.iridescenceMapUv),S.push(T.iridescenceThicknessMapUv),S.push(T.sheenColorMapUv),S.push(T.sheenRoughnessMapUv),S.push(T.specularMapUv),S.push(T.specularColorMapUv),S.push(T.specularIntensityMapUv),S.push(T.transmissionMapUv),S.push(T.thicknessMapUv),S.push(T.combine),S.push(T.fogExp2),S.push(T.sizeAttenuation),S.push(T.morphTargetsCount),S.push(T.morphAttributeCount),S.push(T.numDirLights),S.push(T.numPointLights),S.push(T.numSpotLights),S.push(T.numSpotLightMaps),S.push(T.numHemiLights),S.push(T.numRectAreaLights),S.push(T.numDirLightShadows),S.push(T.numPointLightShadows),S.push(T.numSpotLightShadows),S.push(T.numSpotLightShadowsWithMaps),S.push(T.numLightProbes),S.push(T.shadowMapType),S.push(T.toneMapping),S.push(T.numClippingPlanes),S.push(T.numClipIntersection),S.push(T.depthPacking)}function v(S,T){a.disableAll(),T.isWebGL2&&a.enable(0),T.supportsVertexTextures&&a.enable(1),T.instancing&&a.enable(2),T.instancingColor&&a.enable(3),T.matcap&&a.enable(4),T.envMap&&a.enable(5),T.normalMapObjectSpace&&a.enable(6),T.normalMapTangentSpace&&a.enable(7),T.clearcoat&&a.enable(8),T.iridescence&&a.enable(9),T.alphaTest&&a.enable(10),T.vertexColors&&a.enable(11),T.vertexAlphas&&a.enable(12),T.vertexUv1s&&a.enable(13),T.vertexUv2s&&a.enable(14),T.vertexUv3s&&a.enable(15),T.vertexTangents&&a.enable(16),T.anisotropy&&a.enable(17),T.alphaHash&&a.enable(18),T.batching&&a.enable(19),S.push(a.mask),a.disableAll(),T.fog&&a.enable(0),T.useFog&&a.enable(1),T.flatShading&&a.enable(2),T.logarithmicDepthBuffer&&a.enable(3),T.skinning&&a.enable(4),T.morphTargets&&a.enable(5),T.morphNormals&&a.enable(6),T.morphColors&&a.enable(7),T.premultipliedAlpha&&a.enable(8),T.shadowMapEnabled&&a.enable(9),T.useLegacyLights&&a.enable(10),T.doubleSided&&a.enable(11),T.flipSided&&a.enable(12),T.useDepthPacking&&a.enable(13),T.dithering&&a.enable(14),T.transmission&&a.enable(15),T.sheen&&a.enable(16),T.opaque&&a.enable(17),T.pointsUvs&&a.enable(18),T.decodeVideoTexture&&a.enable(19),S.push(a.mask)}function _(S){let T=g[S.type],U;if(T){let G=Zn[T];U=Dn.clone(G.uniforms)}else U=S.uniforms;return U}function E(S,T){let U;for(let G=0,ne=c.length;G<ne;G++){let I=c[G];if(I.cacheKey===T){U=I,++U.usedTimes;break}}return U===void 0&&(U=new Fx(s,T,S,r),c.push(U)),U}function w(S){if(--S.usedTimes===0){let T=c.indexOf(S);c[T]=c[c.length-1],c.pop(),S.destroy()}}function R(S){l.remove(S)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:E,releaseProgram:w,releaseShaderCache:R,programs:c,dispose:L}}function zx(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function Hx(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function ed(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function td(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,x,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:x,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=x,p.group=m),e++,p}function a(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,g,x,m){let p=o(h,d,f,g,x,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||Hx),n.length>1&&n.sort(d||ed),i.length>1&&i.sort(d||ed)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function kx(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new td,s.set(n,[o])):i>=r.length?(o=new td,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function Vx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new C,color:new He};break;case"SpotLight":t={position:new C,direction:new C,color:new He,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new C,color:new He,distance:0,decay:0};break;case"HemisphereLight":t={direction:new C,skyColor:new He,groundColor:new He};break;case"RectAreaLight":t={color:new He,position:new C,halfWidth:new C,halfHeight:new C};break}return s[e.id]=t,t}}}function Gx(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var Wx=0;function Xx(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function qx(s,e){let t=new Vx,n=Gx(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new C);let r=new C,o=new Je,a=new Je;function l(u,h){let d=0,f=0,g=0;for(let G=0;G<9;G++)i.probe[G].set(0,0,0);let x=0,m=0,p=0,y=0,v=0,_=0,E=0,w=0,R=0,L=0,S=0;u.sort(Xx);let T=h===!0?Math.PI:1;for(let G=0,ne=u.length;G<ne;G++){let I=u[G],O=I.color,X=I.intensity,se=I.distance,Z=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=O.r*X*T,f+=O.g*X*T,g+=O.b*X*T;else if(I.isLightProbe){for(let Q=0;Q<9;Q++)i.probe[Q].addScaledVector(I.sh.coefficients[Q],X);S++}else if(I.isDirectionalLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity*T),I.castShadow){let j=I.shadow,pe=n.get(I);pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,i.directionalShadow[x]=pe,i.directionalShadowMap[x]=Z,i.directionalShadowMatrix[x]=I.shadow.matrix,_++}i.directional[x]=Q,x++}else if(I.isSpotLight){let Q=t.get(I);Q.position.setFromMatrixPosition(I.matrixWorld),Q.color.copy(O).multiplyScalar(X*T),Q.distance=se,Q.coneCos=Math.cos(I.angle),Q.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),Q.decay=I.decay,i.spot[p]=Q;let j=I.shadow;if(I.map&&(i.spotLightMap[R]=I.map,R++,j.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[p]=j.matrix,I.castShadow){let pe=n.get(I);pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,i.spotShadow[p]=pe,i.spotShadowMap[p]=Z,w++}p++}else if(I.isRectAreaLight){let Q=t.get(I);Q.color.copy(O).multiplyScalar(X),Q.halfWidth.set(I.width*.5,0,0),Q.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=Q,y++}else if(I.isPointLight){let Q=t.get(I);if(Q.color.copy(I.color).multiplyScalar(I.intensity*T),Q.distance=I.distance,Q.decay=I.decay,I.castShadow){let j=I.shadow,pe=n.get(I);pe.shadowBias=j.bias,pe.shadowNormalBias=j.normalBias,pe.shadowRadius=j.radius,pe.shadowMapSize=j.mapSize,pe.shadowCameraNear=j.camera.near,pe.shadowCameraFar=j.camera.far,i.pointShadow[m]=pe,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=I.shadow.matrix,E++}i.point[m]=Q,m++}else if(I.isHemisphereLight){let Q=t.get(I);Q.skyColor.copy(I.color).multiplyScalar(X*T),Q.groundColor.copy(I.groundColor).multiplyScalar(X*T),i.hemi[v]=Q,v++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_FLOAT_1,i.rectAreaLTC2=Le.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Le.LTC_HALF_1,i.rectAreaLTC2=Le.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let U=i.hash;(U.directionalLength!==x||U.pointLength!==m||U.spotLength!==p||U.rectAreaLength!==y||U.hemiLength!==v||U.numDirectionalShadows!==_||U.numPointShadows!==E||U.numSpotShadows!==w||U.numSpotMaps!==R||U.numLightProbes!==S)&&(i.directional.length=x,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=v,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=E,i.pointShadowMap.length=E,i.spotShadow.length=w,i.spotShadowMap.length=w,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=E,i.spotLightMatrix.length=w+R-L,i.spotLightMap.length=R,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=S,U.directionalLength=x,U.pointLength=m,U.spotLength=p,U.rectAreaLength=y,U.hemiLength=v,U.numDirectionalShadows=_,U.numPointShadows=E,U.numSpotShadows=w,U.numSpotMaps=R,U.numLightProbes=S,i.version=Wx++)}function c(u,h){let d=0,f=0,g=0,x=0,m=0,p=h.matrixWorldInverse;for(let y=0,v=u.length;y<v;y++){let _=u[y];if(_.isDirectionalLight){let E=i.directional[d];E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),d++}else if(_.isSpotLight){let E=i.spot[g];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),E.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),E.direction.sub(r),E.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let E=i.rectArea[x];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),a.identity(),o.copy(_.matrixWorld),o.premultiply(p),a.extractRotation(o),E.halfWidth.set(_.width*.5,0,0),E.halfHeight.set(0,_.height*.5,0),E.halfWidth.applyMatrix4(a),E.halfHeight.applyMatrix4(a),x++}else if(_.isPointLight){let E=i.point[f];E.position.setFromMatrixPosition(_.matrixWorld),E.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let E=i.hemi[m];E.direction.setFromMatrixPosition(_.matrixWorld),E.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function nd(s,e){let t=new qx(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function Yx(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new nd(s,e),t.set(r,[l])):o>=a.length?(l=new nd(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var Zl=class extends bn{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Vp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Kl=class extends bn{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Zx=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kx=`uniform sampler2D shadow_pass;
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
}`;function $x(s,e,t){let n=new Lr,i=new re,r=new re,o=new ot,a=new Zl({depthPacking:Gp}),l=new Kl,c={},u=t.maxTextureSize,h={[Cn]:$t,[$t]:Cn,[Kt]:Kt},d=new it({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Zx,fragmentShader:Kx}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new rt;g.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new Ge(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Rd;let p=this.type;this.render=function(w,R,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||w.length===0)return;let S=s.getRenderTarget(),T=s.getActiveCubeFace(),U=s.getActiveMipmapLevel(),G=s.state;G.setBlending(Jn),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);let ne=p!==di&&this.type===di,I=p===di&&this.type!==di;for(let O=0,X=w.length;O<X;O++){let se=w[O],Z=se.shadow;if(Z===void 0){console.warn("THREE.WebGLShadowMap:",se,"has no shadow.");continue}if(Z.autoUpdate===!1&&Z.needsUpdate===!1)continue;i.copy(Z.mapSize);let Q=Z.getFrameExtents();if(i.multiply(Q),r.copy(Z.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/Q.x),i.x=r.x*Q.x,Z.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/Q.y),i.y=r.y*Q.y,Z.mapSize.y=r.y)),Z.map===null||ne===!0||I===!0){let pe=this.type!==di?{minFilter:kt,magFilter:kt}:{};Z.map!==null&&Z.map.dispose(),Z.map=new Gt(i.x,i.y,pe),Z.map.texture.name=se.name+".shadowMap",Z.camera.updateProjectionMatrix()}s.setRenderTarget(Z.map),s.clear();let j=Z.getViewportCount();for(let pe=0;pe<j;pe++){let me=Z.getViewport(pe);o.set(r.x*me.x,r.y*me.y,r.x*me.z,r.y*me.w),G.viewport(o),Z.updateMatrices(se,pe),n=Z.getFrustum(),_(R,L,Z.camera,se,this.type)}Z.isPointLightShadow!==!0&&this.type===di&&y(Z,L),Z.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(S,T,U)};function y(w,R){let L=e.update(x);d.defines.VSM_SAMPLES!==w.blurSamples&&(d.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new Gt(i.x,i.y)),d.uniforms.shadow_pass.value=w.map.texture,d.uniforms.resolution.value=w.mapSize,d.uniforms.radius.value=w.radius,s.setRenderTarget(w.mapPass),s.clear(),s.renderBufferDirect(R,null,L,d,x,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,s.setRenderTarget(w.map),s.clear(),s.renderBufferDirect(R,null,L,f,x,null)}function v(w,R,L,S){let T=null,U=L.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(U!==void 0)T=U;else if(T=L.isPointLight===!0?l:a,s.localClippingEnabled&&R.clipShadows===!0&&Array.isArray(R.clippingPlanes)&&R.clippingPlanes.length!==0||R.displacementMap&&R.displacementScale!==0||R.alphaMap&&R.alphaTest>0||R.map&&R.alphaTest>0){let G=T.uuid,ne=R.uuid,I=c[G];I===void 0&&(I={},c[G]=I);let O=I[ne];O===void 0&&(O=T.clone(),I[ne]=O,R.addEventListener("dispose",E)),T=O}if(T.visible=R.visible,T.wireframe=R.wireframe,S===di?T.side=R.shadowSide!==null?R.shadowSide:R.side:T.side=R.shadowSide!==null?R.shadowSide:h[R.side],T.alphaMap=R.alphaMap,T.alphaTest=R.alphaTest,T.map=R.map,T.clipShadows=R.clipShadows,T.clippingPlanes=R.clippingPlanes,T.clipIntersection=R.clipIntersection,T.displacementMap=R.displacementMap,T.displacementScale=R.displacementScale,T.displacementBias=R.displacementBias,T.wireframeLinewidth=R.wireframeLinewidth,T.linewidth=R.linewidth,L.isPointLight===!0&&T.isMeshDistanceMaterial===!0){let G=s.properties.get(T);G.light=L}return T}function _(w,R,L,S,T){if(w.visible===!1)return;if(w.layers.test(R.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&T===di)&&(!w.frustumCulled||n.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,w.matrixWorld);let ne=e.update(w),I=w.material;if(Array.isArray(I)){let O=ne.groups;for(let X=0,se=O.length;X<se;X++){let Z=O[X],Q=I[Z.materialIndex];if(Q&&Q.visible){let j=v(w,Q,S,T);w.onBeforeShadow(s,w,R,L,ne,j,Z),s.renderBufferDirect(L,null,ne,j,w,Z),w.onAfterShadow(s,w,R,L,ne,j,Z)}}}else if(I.visible){let O=v(w,I,S,T);w.onBeforeShadow(s,w,R,L,ne,O,null),s.renderBufferDirect(L,null,ne,O,w,null),w.onAfterShadow(s,w,R,L,ne,O,null)}}let G=w.children;for(let ne=0,I=G.length;ne<I;ne++)_(G[ne],R,L,S,T)}function E(w){w.target.removeEventListener("dispose",E);for(let L in c){let S=c[L],T=w.target.uuid;T in S&&(S[T].dispose(),delete S[T])}}}function Jx(s,e,t){let n=t.isWebGL2;function i(){let D=!1,ge=new ot,ce=null,Fe=new ot(0,0,0,0);return{setMask:function(ke){ce!==ke&&!D&&(s.colorMask(ke,ke,ke,ke),ce=ke)},setLocked:function(ke){D=ke},setClear:function(ke,Qe,ze,$e,bt){bt===!0&&(ke*=$e,Qe*=$e,ze*=$e),ge.set(ke,Qe,ze,$e),Fe.equals(ge)===!1&&(s.clearColor(ke,Qe,ze,$e),Fe.copy(ge))},reset:function(){D=!1,ce=null,Fe.set(-1,0,0,0)}}}function r(){let D=!1,ge=null,ce=null,Fe=null;return{setTest:function(ke){ke?ie(s.DEPTH_TEST):oe(s.DEPTH_TEST)},setMask:function(ke){ge!==ke&&!D&&(s.depthMask(ke),ge=ke)},setFunc:function(ke){if(ce!==ke){switch(ke){case bp:s.depthFunc(s.NEVER);break;case Sp:s.depthFunc(s.ALWAYS);break;case Ep:s.depthFunc(s.LESS);break;case Io:s.depthFunc(s.LEQUAL);break;case wp:s.depthFunc(s.EQUAL);break;case Tp:s.depthFunc(s.GEQUAL);break;case Ap:s.depthFunc(s.GREATER);break;case Rp:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ce=ke}},setLocked:function(ke){D=ke},setClear:function(ke){Fe!==ke&&(s.clearDepth(ke),Fe=ke)},reset:function(){D=!1,ge=null,ce=null,Fe=null}}}function o(){let D=!1,ge=null,ce=null,Fe=null,ke=null,Qe=null,ze=null,$e=null,bt=null;return{setTest:function(nt){D||(nt?ie(s.STENCIL_TEST):oe(s.STENCIL_TEST))},setMask:function(nt){ge!==nt&&!D&&(s.stencilMask(nt),ge=nt)},setFunc:function(nt,_t,Rt){(ce!==nt||Fe!==_t||ke!==Rt)&&(s.stencilFunc(nt,_t,Rt),ce=nt,Fe=_t,ke=Rt)},setOp:function(nt,_t,Rt){(Qe!==nt||ze!==_t||$e!==Rt)&&(s.stencilOp(nt,_t,Rt),Qe=nt,ze=_t,$e=Rt)},setLocked:function(nt){D=nt},setClear:function(nt){bt!==nt&&(s.clearStencil(nt),bt=nt)},reset:function(){D=!1,ge=null,ce=null,Fe=null,ke=null,Qe=null,ze=null,$e=null,bt=null}}}let a=new i,l=new r,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,_=null,E=null,w=null,R=null,L=null,S=new He(0,0,0),T=0,U=!1,G=null,ne=null,I=null,O=null,X=null,se=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),Z=!1,Q=0,j=s.getParameter(s.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),Z=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),Z=Q>=2);let pe=null,me={},ee=s.getParameter(s.SCISSOR_BOX),ue=s.getParameter(s.VIEWPORT),Re=new ot().fromArray(ee),Ce=new ot().fromArray(ue);function be(D,ge,ce,Fe){let ke=new Uint8Array(4),Qe=s.createTexture();s.bindTexture(D,Qe),s.texParameteri(D,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(D,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ze=0;ze<ce;ze++)n&&(D===s.TEXTURE_3D||D===s.TEXTURE_2D_ARRAY)?s.texImage3D(ge,0,s.RGBA,1,1,Fe,0,s.RGBA,s.UNSIGNED_BYTE,ke):s.texImage2D(ge+ze,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ke);return Qe}let Pe={};Pe[s.TEXTURE_2D]=be(s.TEXTURE_2D,s.TEXTURE_2D,1),Pe[s.TEXTURE_CUBE_MAP]=be(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(Pe[s.TEXTURE_2D_ARRAY]=be(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),Pe[s.TEXTURE_3D]=be(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),ie(s.DEPTH_TEST),l.setFunc(Io),xe(!1),b(Ou),ie(s.CULL_FACE),$(Jn);function ie(D){d[D]!==!0&&(s.enable(D),d[D]=!0)}function oe(D){d[D]!==!1&&(s.disable(D),d[D]=!1)}function Me(D,ge){return f[D]!==ge?(s.bindFramebuffer(D,ge),f[D]=ge,n&&(D===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=ge),D===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=ge)),!0):!1}function P(D,ge){let ce=x,Fe=!1;if(D)if(ce=g.get(ge),ce===void 0&&(ce=[],g.set(ge,ce)),D.isWebGLMultipleRenderTargets){let ke=D.texture;if(ce.length!==ke.length||ce[0]!==s.COLOR_ATTACHMENT0){for(let Qe=0,ze=ke.length;Qe<ze;Qe++)ce[Qe]=s.COLOR_ATTACHMENT0+Qe;ce.length=ke.length,Fe=!0}}else ce[0]!==s.COLOR_ATTACHMENT0&&(ce[0]=s.COLOR_ATTACHMENT0,Fe=!0);else ce[0]!==s.BACK&&(ce[0]=s.BACK,Fe=!0);Fe&&(t.isWebGL2?s.drawBuffers(ce):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ce))}function ae(D){return m!==D?(s.useProgram(D),m=D,!0):!1}let H={[Qi]:s.FUNC_ADD,[ap]:s.FUNC_SUBTRACT,[lp]:s.FUNC_REVERSE_SUBTRACT};if(n)H[Hu]=s.MIN,H[ku]=s.MAX;else{let D=e.get("EXT_blend_minmax");D!==null&&(H[Hu]=D.MIN_EXT,H[ku]=D.MAX_EXT)}let te={[cp]:s.ZERO,[up]:s.ONE,[hp]:s.SRC_COLOR,[Ll]:s.SRC_ALPHA,[vp]:s.SRC_ALPHA_SATURATE,[mp]:s.DST_COLOR,[fp]:s.DST_ALPHA,[dp]:s.ONE_MINUS_SRC_COLOR,[Dl]:s.ONE_MINUS_SRC_ALPHA,[gp]:s.ONE_MINUS_DST_COLOR,[pp]:s.ONE_MINUS_DST_ALPHA,[xp]:s.CONSTANT_COLOR,[yp]:s.ONE_MINUS_CONSTANT_COLOR,[_p]:s.CONSTANT_ALPHA,[Mp]:s.ONE_MINUS_CONSTANT_ALPHA};function $(D,ge,ce,Fe,ke,Qe,ze,$e,bt,nt){if(D===Jn){p===!0&&(oe(s.BLEND),p=!1);return}if(p===!1&&(ie(s.BLEND),p=!0),D!==op){if(D!==y||nt!==U){if((v!==Qi||w!==Qi)&&(s.blendEquation(s.FUNC_ADD),v=Qi,w=Qi),nt)switch(D){case Bs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.ONE,s.ONE);break;case Bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Bs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case ss:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Bu:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case zu:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}_=null,E=null,R=null,L=null,S.set(0,0,0),T=0,y=D,U=nt}return}ke=ke||ge,Qe=Qe||ce,ze=ze||Fe,(ge!==v||ke!==w)&&(s.blendEquationSeparate(H[ge],H[ke]),v=ge,w=ke),(ce!==_||Fe!==E||Qe!==R||ze!==L)&&(s.blendFuncSeparate(te[ce],te[Fe],te[Qe],te[ze]),_=ce,E=Fe,R=Qe,L=ze),($e.equals(S)===!1||bt!==T)&&(s.blendColor($e.r,$e.g,$e.b,bt),S.copy($e),T=bt),y=D,U=!1}function fe(D,ge){D.side===Kt?oe(s.CULL_FACE):ie(s.CULL_FACE);let ce=D.side===$t;ge&&(ce=!ce),xe(ce),D.blending===Bs&&D.transparent===!1?$(Jn):$(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),l.setFunc(D.depthFunc),l.setTest(D.depthTest),l.setMask(D.depthWrite),a.setMask(D.colorWrite);let Fe=D.stencilWrite;c.setTest(Fe),Fe&&(c.setMask(D.stencilWriteMask),c.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),c.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),N(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?ie(s.SAMPLE_ALPHA_TO_COVERAGE):oe(s.SAMPLE_ALPHA_TO_COVERAGE)}function xe(D){G!==D&&(D?s.frontFace(s.CW):s.frontFace(s.CCW),G=D)}function b(D){D!==sp?(ie(s.CULL_FACE),D!==ne&&(D===Ou?s.cullFace(s.BACK):D===rp?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):oe(s.CULL_FACE),ne=D}function M(D){D!==I&&(Z&&s.lineWidth(D),I=D)}function N(D,ge,ce){D?(ie(s.POLYGON_OFFSET_FILL),(O!==ge||X!==ce)&&(s.polygonOffset(ge,ce),O=ge,X=ce)):oe(s.POLYGON_OFFSET_FILL)}function q(D){D?ie(s.SCISSOR_TEST):oe(s.SCISSOR_TEST)}function Y(D){D===void 0&&(D=s.TEXTURE0+se-1),pe!==D&&(s.activeTexture(D),pe=D)}function J(D,ge,ce){ce===void 0&&(pe===null?ce=s.TEXTURE0+se-1:ce=pe);let Fe=me[ce];Fe===void 0&&(Fe={type:void 0,texture:void 0},me[ce]=Fe),(Fe.type!==D||Fe.texture!==ge)&&(pe!==ce&&(s.activeTexture(ce),pe=ce),s.bindTexture(D,ge||Pe[D]),Fe.type=D,Fe.texture=ge)}function Te(){let D=me[pe];D!==void 0&&D.type!==void 0&&(s.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function ye(){try{s.compressedTexImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Se(){try{s.compressedTexImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ae(){try{s.texSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Be(){try{s.texSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function he(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function je(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ze(){try{s.texStorage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function We(){try{s.texStorage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Xe(){try{s.texImage2D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function k(){try{s.texImage3D.apply(s,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _e(D){Re.equals(D)===!1&&(s.scissor(D.x,D.y,D.z,D.w),Re.copy(D))}function we(D){Ce.equals(D)===!1&&(s.viewport(D.x,D.y,D.z,D.w),Ce.copy(D))}function De(D,ge){let ce=h.get(ge);ce===void 0&&(ce=new WeakMap,h.set(ge,ce));let Fe=ce.get(D);Fe===void 0&&(Fe=s.getUniformBlockIndex(ge,D.name),ce.set(D,Fe))}function Ne(D,ge){let Fe=h.get(ge).get(D);u.get(ge)!==Fe&&(s.uniformBlockBinding(ge,Fe,D.__bindingPointIndex),u.set(ge,Fe))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},pe=null,me={},f={},g=new WeakMap,x=[],m=null,p=!1,y=null,v=null,_=null,E=null,w=null,R=null,L=null,S=new He(0,0,0),T=0,U=!1,G=null,ne=null,I=null,O=null,X=null,Re.set(0,0,s.canvas.width,s.canvas.height),Ce.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:ie,disable:oe,bindFramebuffer:Me,drawBuffers:P,useProgram:ae,setBlending:$,setMaterial:fe,setFlipSided:xe,setCullFace:b,setLineWidth:M,setPolygonOffset:N,setScissorTest:q,activeTexture:Y,bindTexture:J,unbindTexture:Te,compressedTexImage2D:ye,compressedTexImage3D:Se,texImage2D:Xe,texImage3D:k,updateUBOMapping:De,uniformBlockBinding:Ne,texStorage2D:Ze,texStorage3D:We,texSubImage2D:Ae,texSubImage3D:Be,compressedTexSubImage2D:he,compressedTexSubImage3D:je,scissor:_e,viewport:we,reset:le}}function jx(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(b,M){return f?new OffscreenCanvas(b,M):Pr("canvas")}function x(b,M,N,q){let Y=1;if((b.width>q||b.height>q)&&(Y=q/Math.max(b.width,b.height)),Y<1||M===!0)if(typeof HTMLImageElement<"u"&&b instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&b instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&b instanceof ImageBitmap){let J=M?Oo:Math.floor,Te=J(Y*b.width),ye=J(Y*b.height);h===void 0&&(h=g(Te,ye));let Se=N?g(Te,ye):h;return Se.width=Te,Se.height=ye,Se.getContext("2d").drawImage(b,0,0,Te,ye),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+b.width+"x"+b.height+") to ("+Te+"x"+ye+")."),Se}else return"data"in b&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+b.width+"x"+b.height+")."),b;return b}function m(b){return Ol(b.width)&&Ol(b.height)}function p(b){return a?!1:b.wrapS!==_n||b.wrapT!==_n||b.minFilter!==kt&&b.minFilter!==Nt}function y(b,M){return b.generateMipmaps&&M&&b.minFilter!==kt&&b.minFilter!==Nt}function v(b){s.generateMipmap(b)}function _(b,M,N,q,Y=!1){if(a===!1)return M;if(b!==null){if(s[b]!==void 0)return s[b];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+b+"'")}let J=M;if(M===s.RED&&(N===s.FLOAT&&(J=s.R32F),N===s.HALF_FLOAT&&(J=s.R16F),N===s.UNSIGNED_BYTE&&(J=s.R8)),M===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(J=s.R8UI),N===s.UNSIGNED_SHORT&&(J=s.R16UI),N===s.UNSIGNED_INT&&(J=s.R32UI),N===s.BYTE&&(J=s.R8I),N===s.SHORT&&(J=s.R16I),N===s.INT&&(J=s.R32I)),M===s.RG&&(N===s.FLOAT&&(J=s.RG32F),N===s.HALF_FLOAT&&(J=s.RG16F),N===s.UNSIGNED_BYTE&&(J=s.RG8)),M===s.RGBA){let Te=Y?Do:ut.getTransfer(q);N===s.FLOAT&&(J=s.RGBA32F),N===s.HALF_FLOAT&&(J=s.RGBA16F),N===s.UNSIGNED_BYTE&&(J=Te===vt?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function E(b,M,N){return y(b,N)===!0||b.isFramebufferTexture&&b.minFilter!==kt&&b.minFilter!==Nt?Math.log2(Math.max(M.width,M.height))+1:b.mipmaps!==void 0&&b.mipmaps.length>0?b.mipmaps.length:b.isCompressedTexture&&Array.isArray(b.image)?M.mipmaps.length:1}function w(b){return b===kt||b===Lo||b===Mr?s.NEAREST:s.LINEAR}function R(b){let M=b.target;M.removeEventListener("dispose",R),S(M),M.isVideoTexture&&u.delete(M)}function L(b){let M=b.target;M.removeEventListener("dispose",L),U(M)}function S(b){let M=n.get(b);if(M.__webglInit===void 0)return;let N=b.source,q=d.get(N);if(q){let Y=q[M.__cacheKey];Y.usedTimes--,Y.usedTimes===0&&T(b),Object.keys(q).length===0&&d.delete(N)}n.remove(b)}function T(b){let M=n.get(b);s.deleteTexture(M.__webglTexture);let N=b.source,q=d.get(N);delete q[M.__cacheKey],o.memory.textures--}function U(b){let M=b.texture,N=n.get(b),q=n.get(M);if(q.__webglTexture!==void 0&&(s.deleteTexture(q.__webglTexture),o.memory.textures--),b.depthTexture&&b.depthTexture.dispose(),b.isWebGLCubeRenderTarget)for(let Y=0;Y<6;Y++){if(Array.isArray(N.__webglFramebuffer[Y]))for(let J=0;J<N.__webglFramebuffer[Y].length;J++)s.deleteFramebuffer(N.__webglFramebuffer[Y][J]);else s.deleteFramebuffer(N.__webglFramebuffer[Y]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[Y])}else{if(Array.isArray(N.__webglFramebuffer))for(let Y=0;Y<N.__webglFramebuffer.length;Y++)s.deleteFramebuffer(N.__webglFramebuffer[Y]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let Y=0;Y<N.__webglColorRenderbuffer.length;Y++)N.__webglColorRenderbuffer[Y]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[Y]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(b.isWebGLMultipleRenderTargets)for(let Y=0,J=M.length;Y<J;Y++){let Te=n.get(M[Y]);Te.__webglTexture&&(s.deleteTexture(Te.__webglTexture),o.memory.textures--),n.remove(M[Y])}n.remove(M),n.remove(b)}let G=0;function ne(){G=0}function I(){let b=G;return b>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+b+" texture units while this GPU supports only "+i.maxTextures),G+=1,b}function O(b){let M=[];return M.push(b.wrapS),M.push(b.wrapT),M.push(b.wrapR||0),M.push(b.magFilter),M.push(b.minFilter),M.push(b.anisotropy),M.push(b.internalFormat),M.push(b.format),M.push(b.type),M.push(b.generateMipmaps),M.push(b.premultiplyAlpha),M.push(b.flipY),M.push(b.unpackAlignment),M.push(b.colorSpace),M.join()}function X(b,M){let N=n.get(b);if(b.isVideoTexture&&fe(b),b.isRenderTargetTexture===!1&&b.version>0&&N.__version!==b.version){let q=b.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Re(N,b,M);return}}t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+M)}function se(b,M){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Re(N,b,M);return}t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+M)}function Z(b,M){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Re(N,b,M);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+M)}function Q(b,M){let N=n.get(b);if(b.version>0&&N.__version!==b.version){Ce(N,b,M);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+M)}let j={[pi]:s.REPEAT,[_n]:s.CLAMP_TO_EDGE,[Cr]:s.MIRRORED_REPEAT},pe={[kt]:s.NEAREST,[Lo]:s.NEAREST_MIPMAP_NEAREST,[Mr]:s.NEAREST_MIPMAP_LINEAR,[Nt]:s.LINEAR,[Tc]:s.LINEAR_MIPMAP_NEAREST,[Li]:s.LINEAR_MIPMAP_LINEAR},me={[Xp]:s.NEVER,[Jp]:s.ALWAYS,[qp]:s.LESS,[kd]:s.LEQUAL,[Yp]:s.EQUAL,[$p]:s.GEQUAL,[Zp]:s.GREATER,[Kp]:s.NOTEQUAL};function ee(b,M,N){if(N?(s.texParameteri(b,s.TEXTURE_WRAP_S,j[M.wrapS]),s.texParameteri(b,s.TEXTURE_WRAP_T,j[M.wrapT]),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,j[M.wrapR]),s.texParameteri(b,s.TEXTURE_MAG_FILTER,pe[M.magFilter]),s.texParameteri(b,s.TEXTURE_MIN_FILTER,pe[M.minFilter])):(s.texParameteri(b,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(b,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(b===s.TEXTURE_3D||b===s.TEXTURE_2D_ARRAY)&&s.texParameteri(b,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(M.wrapS!==_n||M.wrapT!==_n)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(b,s.TEXTURE_MAG_FILTER,w(M.magFilter)),s.texParameteri(b,s.TEXTURE_MIN_FILTER,w(M.minFilter)),M.minFilter!==kt&&M.minFilter!==Nt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),M.compareFunction&&(s.texParameteri(b,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(b,s.TEXTURE_COMPARE_FUNC,me[M.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let q=e.get("EXT_texture_filter_anisotropic");if(M.magFilter===kt||M.minFilter!==Mr&&M.minFilter!==Li||M.type===Vn&&e.has("OES_texture_float_linear")===!1||a===!1&&M.type===ln&&e.has("OES_texture_half_float_linear")===!1)return;(M.anisotropy>1||n.get(M).__currentAnisotropy)&&(s.texParameterf(b,q.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,i.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy)}}function ue(b,M){let N=!1;b.__webglInit===void 0&&(b.__webglInit=!0,M.addEventListener("dispose",R));let q=M.source,Y=d.get(q);Y===void 0&&(Y={},d.set(q,Y));let J=O(M);if(J!==b.__cacheKey){Y[J]===void 0&&(Y[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),Y[J].usedTimes++;let Te=Y[b.__cacheKey];Te!==void 0&&(Y[b.__cacheKey].usedTimes--,Te.usedTimes===0&&T(M)),b.__cacheKey=J,b.__webglTexture=Y[J].texture}return N}function Re(b,M,N){let q=s.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(q=s.TEXTURE_2D_ARRAY),M.isData3DTexture&&(q=s.TEXTURE_3D);let Y=ue(b,M),J=M.source;t.bindTexture(q,b.__webglTexture,s.TEXTURE0+N);let Te=n.get(J);if(J.version!==Te.__version||Y===!0){t.activeTexture(s.TEXTURE0+N);let ye=ut.getPrimaries(ut.workingColorSpace),Se=M.colorSpace===An?null:ut.getPrimaries(M.colorSpace),Ae=M.colorSpace===An||ye===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ae);let Be=p(M)&&m(M.image)===!1,he=x(M.image,Be,!1,i.maxTextureSize);he=xe(M,he);let je=m(he)||a,Ze=r.convert(M.format,M.colorSpace),We=r.convert(M.type),Xe=_(M.internalFormat,Ze,We,M.colorSpace,M.isVideoTexture);ee(q,M,je);let k,_e=M.mipmaps,we=a&&M.isVideoTexture!==!0&&Xe!==Od,De=Te.__version===void 0||Y===!0,Ne=E(M,he,je);if(M.isDepthTexture)Xe=s.DEPTH_COMPONENT,a?M.type===Vn?Xe=s.DEPTH_COMPONENT32F:M.type===$n?Xe=s.DEPTH_COMPONENT24:M.type===ts?Xe=s.DEPTH24_STENCIL8:Xe=s.DEPTH_COMPONENT16:M.type===Vn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),M.format===ns&&Xe===s.DEPTH_COMPONENT&&M.type!==Ac&&M.type!==$n&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),M.type=$n,We=r.convert(M.type)),M.format===Gs&&Xe===s.DEPTH_COMPONENT&&(Xe=s.DEPTH_STENCIL,M.type!==ts&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),M.type=ts,We=r.convert(M.type))),De&&(we?t.texStorage2D(s.TEXTURE_2D,1,Xe,he.width,he.height):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,Ze,We,null));else if(M.isDataTexture)if(_e.length>0&&je){we&&De&&t.texStorage2D(s.TEXTURE_2D,Ne,Xe,_e[0].width,_e[0].height);for(let le=0,D=_e.length;le<D;le++)k=_e[le],we?t.texSubImage2D(s.TEXTURE_2D,le,0,0,k.width,k.height,Ze,We,k.data):t.texImage2D(s.TEXTURE_2D,le,Xe,k.width,k.height,0,Ze,We,k.data);M.generateMipmaps=!1}else we?(De&&t.texStorage2D(s.TEXTURE_2D,Ne,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,he.width,he.height,Ze,We,he.data)):t.texImage2D(s.TEXTURE_2D,0,Xe,he.width,he.height,0,Ze,We,he.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){we&&De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Xe,_e[0].width,_e[0].height,he.depth);for(let le=0,D=_e.length;le<D;le++)k=_e[le],M.format!==en?Ze!==null?we?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,he.depth,Ze,k.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,le,Xe,k.width,k.height,he.depth,0,k.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?t.texSubImage3D(s.TEXTURE_2D_ARRAY,le,0,0,0,k.width,k.height,he.depth,Ze,We,k.data):t.texImage3D(s.TEXTURE_2D_ARRAY,le,Xe,k.width,k.height,he.depth,0,Ze,We,k.data)}else{we&&De&&t.texStorage2D(s.TEXTURE_2D,Ne,Xe,_e[0].width,_e[0].height);for(let le=0,D=_e.length;le<D;le++)k=_e[le],M.format!==en?Ze!==null?we?t.compressedTexSubImage2D(s.TEXTURE_2D,le,0,0,k.width,k.height,Ze,k.data):t.compressedTexImage2D(s.TEXTURE_2D,le,Xe,k.width,k.height,0,k.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):we?t.texSubImage2D(s.TEXTURE_2D,le,0,0,k.width,k.height,Ze,We,k.data):t.texImage2D(s.TEXTURE_2D,le,Xe,k.width,k.height,0,Ze,We,k.data)}else if(M.isDataArrayTexture)we?(De&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Ne,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,he.width,he.height,he.depth,Ze,We,he.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Xe,he.width,he.height,he.depth,0,Ze,We,he.data);else if(M.isData3DTexture)we?(De&&t.texStorage3D(s.TEXTURE_3D,Ne,Xe,he.width,he.height,he.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,he.width,he.height,he.depth,Ze,We,he.data)):t.texImage3D(s.TEXTURE_3D,0,Xe,he.width,he.height,he.depth,0,Ze,We,he.data);else if(M.isFramebufferTexture){if(De)if(we)t.texStorage2D(s.TEXTURE_2D,Ne,Xe,he.width,he.height);else{let le=he.width,D=he.height;for(let ge=0;ge<Ne;ge++)t.texImage2D(s.TEXTURE_2D,ge,Xe,le,D,0,Ze,We,null),le>>=1,D>>=1}}else if(_e.length>0&&je){we&&De&&t.texStorage2D(s.TEXTURE_2D,Ne,Xe,_e[0].width,_e[0].height);for(let le=0,D=_e.length;le<D;le++)k=_e[le],we?t.texSubImage2D(s.TEXTURE_2D,le,0,0,Ze,We,k):t.texImage2D(s.TEXTURE_2D,le,Xe,Ze,We,k);M.generateMipmaps=!1}else we?(De&&t.texStorage2D(s.TEXTURE_2D,Ne,Xe,he.width,he.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,Ze,We,he)):t.texImage2D(s.TEXTURE_2D,0,Xe,Ze,We,he);y(M,je)&&v(q),Te.__version=J.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function Ce(b,M,N){if(M.image.length!==6)return;let q=ue(b,M),Y=M.source;t.bindTexture(s.TEXTURE_CUBE_MAP,b.__webglTexture,s.TEXTURE0+N);let J=n.get(Y);if(Y.version!==J.__version||q===!0){t.activeTexture(s.TEXTURE0+N);let Te=ut.getPrimaries(ut.workingColorSpace),ye=M.colorSpace===An?null:ut.getPrimaries(M.colorSpace),Se=M.colorSpace===An||Te===ye?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,M.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,M.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Se);let Ae=M.isCompressedTexture||M.image[0].isCompressedTexture,Be=M.image[0]&&M.image[0].isDataTexture,he=[];for(let le=0;le<6;le++)!Ae&&!Be?he[le]=x(M.image[le],!1,!0,i.maxCubemapSize):he[le]=Be?M.image[le].image:M.image[le],he[le]=xe(M,he[le]);let je=he[0],Ze=m(je)||a,We=r.convert(M.format,M.colorSpace),Xe=r.convert(M.type),k=_(M.internalFormat,We,Xe,M.colorSpace),_e=a&&M.isVideoTexture!==!0,we=J.__version===void 0||q===!0,De=E(M,je,Ze);ee(s.TEXTURE_CUBE_MAP,M,Ze);let Ne;if(Ae){_e&&we&&t.texStorage2D(s.TEXTURE_CUBE_MAP,De,k,je.width,je.height);for(let le=0;le<6;le++){Ne=he[le].mipmaps;for(let D=0;D<Ne.length;D++){let ge=Ne[D];M.format!==en?We!==null?_e?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,ge.width,ge.height,We,ge.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,k,ge.width,ge.height,0,ge.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):_e?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,0,0,ge.width,ge.height,We,Xe,ge.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D,k,ge.width,ge.height,0,We,Xe,ge.data)}}}else{Ne=M.mipmaps,_e&&we&&(Ne.length>0&&De++,t.texStorage2D(s.TEXTURE_CUBE_MAP,De,k,he[0].width,he[0].height));for(let le=0;le<6;le++)if(Be){_e?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,he[le].width,he[le].height,We,Xe,he[le].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,k,he[le].width,he[le].height,0,We,Xe,he[le].data);for(let D=0;D<Ne.length;D++){let ce=Ne[D].image[le].image;_e?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,ce.width,ce.height,We,Xe,ce.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,k,ce.width,ce.height,0,We,Xe,ce.data)}}else{_e?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,0,0,We,Xe,he[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,0,k,We,Xe,he[le]);for(let D=0;D<Ne.length;D++){let ge=Ne[D];_e?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,0,0,We,Xe,ge.image[le]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+le,D+1,k,We,Xe,ge.image[le])}}}y(M,Ze)&&v(s.TEXTURE_CUBE_MAP),J.__version=Y.version,M.onUpdate&&M.onUpdate(M)}b.__version=M.version}function be(b,M,N,q,Y,J){let Te=r.convert(N.format,N.colorSpace),ye=r.convert(N.type),Se=_(N.internalFormat,Te,ye,N.colorSpace);if(!n.get(M).__hasExternalTextures){let Be=Math.max(1,M.width>>J),he=Math.max(1,M.height>>J);Y===s.TEXTURE_3D||Y===s.TEXTURE_2D_ARRAY?t.texImage3D(Y,J,Se,Be,he,M.depth,0,Te,ye,null):t.texImage2D(Y,J,Se,Be,he,0,Te,ye,null)}t.bindFramebuffer(s.FRAMEBUFFER,b),$(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,q,Y,n.get(N).__webglTexture,0,te(M)):(Y===s.TEXTURE_2D||Y>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&Y<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,q,Y,n.get(N).__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function Pe(b,M,N){if(s.bindRenderbuffer(s.RENDERBUFFER,b),M.depthBuffer&&!M.stencilBuffer){let q=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(N||$(M)){let Y=M.depthTexture;Y&&Y.isDepthTexture&&(Y.type===Vn?q=s.DEPTH_COMPONENT32F:Y.type===$n&&(q=s.DEPTH_COMPONENT24));let J=te(M);$(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,q,M.width,M.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,J,q,M.width,M.height)}else s.renderbufferStorage(s.RENDERBUFFER,q,M.width,M.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,b)}else if(M.depthBuffer&&M.stencilBuffer){let q=te(M);N&&$(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,q,s.DEPTH24_STENCIL8,M.width,M.height):$(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,q,s.DEPTH24_STENCIL8,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,b)}else{let q=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let Y=0;Y<q.length;Y++){let J=q[Y],Te=r.convert(J.format,J.colorSpace),ye=r.convert(J.type),Se=_(J.internalFormat,Te,ye,J.colorSpace),Ae=te(M);N&&$(M)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ae,Se,M.width,M.height):$(M)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ae,Se,M.width,M.height):s.renderbufferStorage(s.RENDERBUFFER,Se,M.width,M.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function ie(b,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,b),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(M.depthTexture).__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),X(M.depthTexture,0);let q=n.get(M.depthTexture).__webglTexture,Y=te(M);if(M.depthTexture.format===ns)$(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,q,0);else if(M.depthTexture.format===Gs)$(M)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0,Y):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,q,0);else throw new Error("Unknown depthTexture format")}function oe(b){let M=n.get(b),N=b.isWebGLCubeRenderTarget===!0;if(b.depthTexture&&!M.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");ie(M.__webglFramebuffer,b)}else if(N){M.__webglDepthbuffer=[];for(let q=0;q<6;q++)t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer[q]),M.__webglDepthbuffer[q]=s.createRenderbuffer(),Pe(M.__webglDepthbuffer[q],b,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer=s.createRenderbuffer(),Pe(M.__webglDepthbuffer,b,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Me(b,M,N){let q=n.get(b);M!==void 0&&be(q.__webglFramebuffer,b,b.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&oe(b)}function P(b){let M=b.texture,N=n.get(b),q=n.get(M);b.addEventListener("dispose",L),b.isWebGLMultipleRenderTargets!==!0&&(q.__webglTexture===void 0&&(q.__webglTexture=s.createTexture()),q.__version=M.version,o.memory.textures++);let Y=b.isWebGLCubeRenderTarget===!0,J=b.isWebGLMultipleRenderTargets===!0,Te=m(b)||a;if(Y){N.__webglFramebuffer=[];for(let ye=0;ye<6;ye++)if(a&&M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer[ye]=[];for(let Se=0;Se<M.mipmaps.length;Se++)N.__webglFramebuffer[ye][Se]=s.createFramebuffer()}else N.__webglFramebuffer[ye]=s.createFramebuffer()}else{if(a&&M.mipmaps&&M.mipmaps.length>0){N.__webglFramebuffer=[];for(let ye=0;ye<M.mipmaps.length;ye++)N.__webglFramebuffer[ye]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(J)if(i.drawBuffers){let ye=b.texture;for(let Se=0,Ae=ye.length;Se<Ae;Se++){let Be=n.get(ye[Se]);Be.__webglTexture===void 0&&(Be.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&b.samples>0&&$(b)===!1){let ye=J?M:[M];N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Se=0;Se<ye.length;Se++){let Ae=ye[Se];N.__webglColorRenderbuffer[Se]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[Se]);let Be=r.convert(Ae.format,Ae.colorSpace),he=r.convert(Ae.type),je=_(Ae.internalFormat,Be,he,Ae.colorSpace,b.isXRRenderTarget===!0),Ze=te(b);s.renderbufferStorageMultisample(s.RENDERBUFFER,Ze,je,b.width,b.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Se,s.RENDERBUFFER,N.__webglColorRenderbuffer[Se])}s.bindRenderbuffer(s.RENDERBUFFER,null),b.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),Pe(N.__webglDepthRenderbuffer,b,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if(Y){t.bindTexture(s.TEXTURE_CUBE_MAP,q.__webglTexture),ee(s.TEXTURE_CUBE_MAP,M,Te);for(let ye=0;ye<6;ye++)if(a&&M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)be(N.__webglFramebuffer[ye][Se],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,Se);else be(N.__webglFramebuffer[ye],b,M,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+ye,0);y(M,Te)&&v(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){let ye=b.texture;for(let Se=0,Ae=ye.length;Se<Ae;Se++){let Be=ye[Se],he=n.get(Be);t.bindTexture(s.TEXTURE_2D,he.__webglTexture),ee(s.TEXTURE_2D,Be,Te),be(N.__webglFramebuffer,b,Be,s.COLOR_ATTACHMENT0+Se,s.TEXTURE_2D,0),y(Be,Te)&&v(s.TEXTURE_2D)}t.unbindTexture()}else{let ye=s.TEXTURE_2D;if((b.isWebGL3DRenderTarget||b.isWebGLArrayRenderTarget)&&(a?ye=b.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(ye,q.__webglTexture),ee(ye,M,Te),a&&M.mipmaps&&M.mipmaps.length>0)for(let Se=0;Se<M.mipmaps.length;Se++)be(N.__webglFramebuffer[Se],b,M,s.COLOR_ATTACHMENT0,ye,Se);else be(N.__webglFramebuffer,b,M,s.COLOR_ATTACHMENT0,ye,0);y(M,Te)&&v(ye),t.unbindTexture()}b.depthBuffer&&oe(b)}function ae(b){let M=m(b)||a,N=b.isWebGLMultipleRenderTargets===!0?b.texture:[b.texture];for(let q=0,Y=N.length;q<Y;q++){let J=N[q];if(y(J,M)){let Te=b.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,ye=n.get(J).__webglTexture;t.bindTexture(Te,ye),v(Te),t.unbindTexture()}}}function H(b){if(a&&b.samples>0&&$(b)===!1){let M=b.isWebGLMultipleRenderTargets?b.texture:[b.texture],N=b.width,q=b.height,Y=s.COLOR_BUFFER_BIT,J=[],Te=b.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,ye=n.get(b),Se=b.isWebGLMultipleRenderTargets===!0;if(Se)for(let Ae=0;Ae<M.length;Ae++)t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,ye.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglFramebuffer);for(let Ae=0;Ae<M.length;Ae++){J.push(s.COLOR_ATTACHMENT0+Ae),b.depthBuffer&&J.push(Te);let Be=ye.__ignoreDepthValues!==void 0?ye.__ignoreDepthValues:!1;if(Be===!1&&(b.depthBuffer&&(Y|=s.DEPTH_BUFFER_BIT),b.stencilBuffer&&(Y|=s.STENCIL_BUFFER_BIT)),Se&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]),Be===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Te]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Te])),Se){let he=n.get(M[Ae]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,he,0)}s.blitFramebuffer(0,0,N,q,0,0,N,q,Y,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Se)for(let Ae=0;Ae<M.length;Ae++){t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.RENDERBUFFER,ye.__webglColorRenderbuffer[Ae]);let Be=n.get(M[Ae]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,ye.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ae,s.TEXTURE_2D,Be,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,ye.__webglMultisampledFramebuffer)}}function te(b){return Math.min(i.maxSamples,b.samples)}function $(b){let M=n.get(b);return a&&b.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function fe(b){let M=o.render.frame;u.get(b)!==M&&(u.set(b,M),b.update())}function xe(b,M){let N=b.colorSpace,q=b.format,Y=b.type;return b.isCompressedTexture===!0||b.isVideoTexture===!0||b.format===Fl||N!==wt&&N!==An&&(ut.getTransfer(N)===vt?a===!1?e.has("EXT_sRGB")===!0&&q===en?(b.format=Fl,b.minFilter=Nt,b.generateMipmaps=!1):M=Bo.sRGBToLinear(M):(q!==en||Y!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),M}this.allocateTextureUnit=I,this.resetTextureUnits=ne,this.setTexture2D=X,this.setTexture2DArray=se,this.setTexture3D=Z,this.setTextureCube=Q,this.rebindTextures=Me,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=H,this.setupDepthRenderbuffer=oe,this.setupFrameBufferTexture=be,this.useMultisampledRTT=$}function Qx(s,e,t){let n=t.isWebGL2;function i(r,o=An){let a,l=ut.getTransfer(o);if(r===Pi)return s.UNSIGNED_BYTE;if(r===Ld)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Dd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===Dp)return s.BYTE;if(r===Np)return s.SHORT;if(r===Ac)return s.UNSIGNED_SHORT;if(r===Id)return s.INT;if(r===$n)return s.UNSIGNED_INT;if(r===Vn)return s.FLOAT;if(r===ln)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===Up)return s.ALPHA;if(r===en)return s.RGBA;if(r===Fp)return s.LUMINANCE;if(r===Op)return s.LUMINANCE_ALPHA;if(r===ns)return s.DEPTH_COMPONENT;if(r===Gs)return s.DEPTH_STENCIL;if(r===Fl)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===Bp)return s.RED;if(r===Nd)return s.RED_INTEGER;if(r===zp)return s.RG;if(r===Ud)return s.RG_INTEGER;if(r===Fd)return s.RGBA_INTEGER;if(r===$a||r===Ja||r===ja||r===Qa)if(l===vt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===$a)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===Qa)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===$a)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===Ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===ja)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===Qa)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===Gu||r===Wu||r===Xu||r===qu)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===Gu)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===Wu)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===Xu)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===qu)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===Od)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===Yu||r===Zu)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===Yu)return l===vt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===Zu)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===Ku||r===$u||r===Ju||r===ju||r===Qu||r===eh||r===th||r===nh||r===ih||r===sh||r===rh||r===oh||r===ah||r===lh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===Ku)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===$u)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===Ju)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===ju)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===Qu)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===eh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===th)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===nh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===ih)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===sh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===rh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===oh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===ah)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===lh)return l===vt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===el||r===ch||r===uh)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===el)return l===vt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===ch)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===uh)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===Hp||r===hh||r===dh||r===fh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===el)return a.COMPRESSED_RED_RGTC1_EXT;if(r===hh)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===dh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===fh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ts?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var $l=class extends Pt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Ut=class extends ft{constructor(){super(),this.isGroup=!0,this.type="Group"}},ey={type:"move"},wr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ut,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ut,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new C,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new C),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ut,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new C,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new C),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let x of e.hand.values()){let m=t.getJointPose(x,n),p=this._getHandJoint(c,x);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ey)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Ut;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Jl=class extends Di{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,x=t.getContextAttributes(),m=null,p=null,y=[],v=[],_=new re,E=null,w=new Pt;w.layers.enable(1),w.viewport=new ot;let R=new Pt;R.layers.enable(2),R.viewport=new ot;let L=[w,R],S=new $l;S.layers.enable(1),S.layers.enable(2);let T=null,U=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(ee){let ue=y[ee];return ue===void 0&&(ue=new wr,y[ee]=ue),ue.getTargetRaySpace()},this.getControllerGrip=function(ee){let ue=y[ee];return ue===void 0&&(ue=new wr,y[ee]=ue),ue.getGripSpace()},this.getHand=function(ee){let ue=y[ee];return ue===void 0&&(ue=new wr,y[ee]=ue),ue.getHandSpace()};function G(ee){let ue=v.indexOf(ee.inputSource);if(ue===-1)return;let Re=y[ue];Re!==void 0&&(Re.update(ee.inputSource,ee.frame,c||o),Re.dispatchEvent({type:ee.type,data:ee.inputSource}))}function ne(){i.removeEventListener("select",G),i.removeEventListener("selectstart",G),i.removeEventListener("selectend",G),i.removeEventListener("squeeze",G),i.removeEventListener("squeezestart",G),i.removeEventListener("squeezeend",G),i.removeEventListener("end",ne),i.removeEventListener("inputsourceschange",I);for(let ee=0;ee<y.length;ee++){let ue=v[ee];ue!==null&&(v[ee]=null,y[ee].disconnect(ue))}T=null,U=null,e.setRenderTarget(m),f=null,d=null,h=null,i=null,p=null,me.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(ee){r=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(ee){a=ee,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(ee){c=ee},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(ee){if(i=ee,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",G),i.addEventListener("selectstart",G),i.addEventListener("selectend",G),i.addEventListener("squeeze",G),i.addEventListener("squeezestart",G),i.addEventListener("squeezeend",G),i.addEventListener("end",ne),i.addEventListener("inputsourceschange",I),x.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(_),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let ue={antialias:i.renderState.layers===void 0?x.antialias:!0,alpha:!0,depth:x.depth,stencil:x.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,ue),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new Gt(f.framebufferWidth,f.framebufferHeight,{format:en,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:x.stencil})}else{let ue=null,Re=null,Ce=null;x.depth&&(Ce=x.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ue=x.stencil?Gs:ns,Re=x.stencil?ts:$n);let be={colorFormat:t.RGBA8,depthFormat:Ce,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(be),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new Gt(d.textureWidth,d.textureHeight,{format:en,type:Pi,depthTexture:new Zs(d.textureWidth,d.textureHeight,Re,void 0,void 0,void 0,void 0,void 0,void 0,ue),stencilBuffer:x.stencil,colorSpace:e.outputColorSpace,samples:x.antialias?4:0});let Pe=e.properties.get(p);Pe.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),me.setContext(i),me.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function I(ee){for(let ue=0;ue<ee.removed.length;ue++){let Re=ee.removed[ue],Ce=v.indexOf(Re);Ce>=0&&(v[Ce]=null,y[Ce].disconnect(Re))}for(let ue=0;ue<ee.added.length;ue++){let Re=ee.added[ue],Ce=v.indexOf(Re);if(Ce===-1){for(let Pe=0;Pe<y.length;Pe++)if(Pe>=v.length){v.push(Re),Ce=Pe;break}else if(v[Pe]===null){v[Pe]=Re,Ce=Pe;break}if(Ce===-1)break}let be=y[Ce];be&&be.connect(Re)}}let O=new C,X=new C;function se(ee,ue,Re){O.setFromMatrixPosition(ue.matrixWorld),X.setFromMatrixPosition(Re.matrixWorld);let Ce=O.distanceTo(X),be=ue.projectionMatrix.elements,Pe=Re.projectionMatrix.elements,ie=be[14]/(be[10]-1),oe=be[14]/(be[10]+1),Me=(be[9]+1)/be[5],P=(be[9]-1)/be[5],ae=(be[8]-1)/be[0],H=(Pe[8]+1)/Pe[0],te=ie*ae,$=ie*H,fe=Ce/(-ae+H),xe=fe*-ae;ue.matrixWorld.decompose(ee.position,ee.quaternion,ee.scale),ee.translateX(xe),ee.translateZ(fe),ee.matrixWorld.compose(ee.position,ee.quaternion,ee.scale),ee.matrixWorldInverse.copy(ee.matrixWorld).invert();let b=ie+fe,M=oe+fe,N=te-xe,q=$+(Ce-xe),Y=Me*oe/M*b,J=P*oe/M*b;ee.projectionMatrix.makePerspective(N,q,Y,J,b,M),ee.projectionMatrixInverse.copy(ee.projectionMatrix).invert()}function Z(ee,ue){ue===null?ee.matrixWorld.copy(ee.matrix):ee.matrixWorld.multiplyMatrices(ue.matrixWorld,ee.matrix),ee.matrixWorldInverse.copy(ee.matrixWorld).invert()}this.updateCamera=function(ee){if(i===null)return;S.near=R.near=w.near=ee.near,S.far=R.far=w.far=ee.far,(T!==S.near||U!==S.far)&&(i.updateRenderState({depthNear:S.near,depthFar:S.far}),T=S.near,U=S.far);let ue=ee.parent,Re=S.cameras;Z(S,ue);for(let Ce=0;Ce<Re.length;Ce++)Z(Re[Ce],ue);Re.length===2?se(S,w,R):S.projectionMatrix.copy(w.projectionMatrix),Q(ee,S,ue)};function Q(ee,ue,Re){Re===null?ee.matrix.copy(ue.matrixWorld):(ee.matrix.copy(Re.matrixWorld),ee.matrix.invert(),ee.matrix.multiply(ue.matrixWorld)),ee.matrix.decompose(ee.position,ee.quaternion,ee.scale),ee.updateMatrixWorld(!0),ee.projectionMatrix.copy(ue.projectionMatrix),ee.projectionMatrixInverse.copy(ue.projectionMatrixInverse),ee.isPerspectiveCamera&&(ee.fov=Xs*2*Math.atan(1/ee.projectionMatrix.elements[5]),ee.zoom=1)}this.getCamera=function(){return S},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(ee){l=ee,d!==null&&(d.fixedFoveation=ee),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=ee)};let j=null;function pe(ee,ue){if(u=ue.getViewerPose(c||o),g=ue,u!==null){let Re=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let Ce=!1;Re.length!==S.cameras.length&&(S.cameras.length=0,Ce=!0);for(let be=0;be<Re.length;be++){let Pe=Re[be],ie=null;if(f!==null)ie=f.getViewport(Pe);else{let Me=h.getViewSubImage(d,Pe);ie=Me.viewport,be===0&&(e.setRenderTargetTextures(p,Me.colorTexture,d.ignoreDepthValues?void 0:Me.depthStencilTexture),e.setRenderTarget(p))}let oe=L[be];oe===void 0&&(oe=new Pt,oe.layers.enable(be),oe.viewport=new ot,L[be]=oe),oe.matrix.fromArray(Pe.transform.matrix),oe.matrix.decompose(oe.position,oe.quaternion,oe.scale),oe.projectionMatrix.fromArray(Pe.projectionMatrix),oe.projectionMatrixInverse.copy(oe.projectionMatrix).invert(),oe.viewport.set(ie.x,ie.y,ie.width,ie.height),be===0&&(S.matrix.copy(oe.matrix),S.matrix.decompose(S.position,S.quaternion,S.scale)),Ce===!0&&S.cameras.push(oe)}}for(let Re=0;Re<y.length;Re++){let Ce=v[Re],be=y[Re];Ce!==null&&be!==void 0&&be.update(Ce,ue,c||o)}j&&j(ee,ue),ue.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:ue}),g=null}let me=new Xd;me.setAnimationLoop(pe),this.setAnimationLoop=function(ee){j=ee},this.dispose=function(){}}};function ty(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Wd(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,v,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),x(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,v):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===$t&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===$t&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let v=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*v,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,v){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=v*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===$t&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function x(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function ny(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,v){let _=v.program;n.uniformBlockBinding(y,_)}function c(y,v){let _=i[y.id];_===void 0&&(g(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",m));let E=v.program;n.updateUBOMapping(y,E);let w=e.render.frame;r[y.id]!==w&&(d(y),r[y.id]=w)}function u(y){let v=h();y.__bindingPointIndex=v;let _=s.createBuffer(),E=y.__size,w=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,E,w),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,v,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let v=i[y.id],_=y.uniforms,E=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,v);for(let w=0,R=_.length;w<R;w++){let L=Array.isArray(_[w])?_[w]:[_[w]];for(let S=0,T=L.length;S<T;S++){let U=L[S];if(f(U,w,S,E)===!0){let G=U.__offset,ne=Array.isArray(U.value)?U.value:[U.value],I=0;for(let O=0;O<ne.length;O++){let X=ne[O],se=x(X);typeof X=="number"||typeof X=="boolean"?(U.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,G+I,U.__data)):X.isMatrix3?(U.__data[0]=X.elements[0],U.__data[1]=X.elements[1],U.__data[2]=X.elements[2],U.__data[3]=0,U.__data[4]=X.elements[3],U.__data[5]=X.elements[4],U.__data[6]=X.elements[5],U.__data[7]=0,U.__data[8]=X.elements[6],U.__data[9]=X.elements[7],U.__data[10]=X.elements[8],U.__data[11]=0):(X.toArray(U.__data,I),I+=se.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,G,U.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,v,_,E){let w=y.value,R=v+"_"+_;if(E[R]===void 0)return typeof w=="number"||typeof w=="boolean"?E[R]=w:E[R]=w.clone(),!0;{let L=E[R];if(typeof w=="number"||typeof w=="boolean"){if(L!==w)return E[R]=w,!0}else if(L.equals(w)===!1)return L.copy(w),!0}return!1}function g(y){let v=y.uniforms,_=0,E=16;for(let R=0,L=v.length;R<L;R++){let S=Array.isArray(v[R])?v[R]:[v[R]];for(let T=0,U=S.length;T<U;T++){let G=S[T],ne=Array.isArray(G.value)?G.value:[G.value];for(let I=0,O=ne.length;I<O;I++){let X=ne[I],se=x(X),Z=_%E;Z!==0&&E-Z<se.boundary&&(_+=E-Z),G.__data=new Float32Array(se.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=_,_+=se.storage}}}let w=_%E;return w>0&&(_+=E-w),y.__size=_,y.__cache={},this}function x(y){let v={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(v.boundary=4,v.storage=4):y.isVector2?(v.boundary=8,v.storage=8):y.isVector3||y.isColor?(v.boundary=16,v.storage=12):y.isVector4?(v.boundary=16,v.storage=16):y.isMatrix3?(v.boundary=48,v.storage=48):y.isMatrix4?(v.boundary=64,v.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),v}function m(y){let v=y.target;v.removeEventListener("dispose",m);let _=o.indexOf(v.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[v.id]),delete i[v.id],delete r[v.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var Nr=class{constructor(e={}){let{canvas:t=dm(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),x=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=mt,this._useLegacyLights=!1,this.toneMapping=Ci,this.toneMappingExposure=1;let v=this,_=!1,E=0,w=0,R=null,L=-1,S=null,T=new ot,U=new ot,G=null,ne=new He(0),I=0,O=t.width,X=t.height,se=1,Z=null,Q=null,j=new ot(0,0,O,X),pe=new ot(0,0,O,X),me=!1,ee=new Lr,ue=!1,Re=!1,Ce=null,be=new Je,Pe=new re,ie=new C,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Me(){return R===null?se:1}let P=n;function ae(A,F){for(let B=0;B<A.length;B++){let V=A[B],W=t.getContext(V,F);if(W!==null)return W}return null}try{let A={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${_c}`),t.addEventListener("webglcontextlost",le,!1),t.addEventListener("webglcontextrestored",D,!1),t.addEventListener("webglcontextcreationerror",ge,!1),P===null){let F=["webgl2","webgl","experimental-webgl"];if(v.isWebGL1Renderer===!0&&F.shift(),P=ae(F,A),P===null)throw ae(F)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(A){throw console.error("THREE.WebGLRenderer: "+A.message),A}let H,te,$,fe,xe,b,M,N,q,Y,J,Te,ye,Se,Ae,Be,he,je,Ze,We,Xe,k,_e,we;function De(){H=new Mv(P),te=new mv(P,H,e),H.init(te),k=new Qx(P,H,te),$=new Jx(P,H,te),fe=new Ev(P),xe=new zx,b=new jx(P,H,$,xe,te,k,fe),M=new vv(v),N=new _v(v),q=new Lm(P,te),_e=new fv(P,H,q,te),Y=new bv(P,q,fe,_e),J=new Rv(P,Y,q,fe),Ze=new Av(P,te,b),Be=new gv(xe),Te=new Bx(v,M,N,H,te,_e,Be),ye=new ty(v,xe),Se=new kx,Ae=new Yx(H,te),je=new dv(v,M,N,$,J,d,l),he=new $x(v,J,te),we=new ny(P,fe,te,$),We=new pv(P,H,fe,te),Xe=new Sv(P,H,fe,te),fe.programs=Te.programs,v.capabilities=te,v.extensions=H,v.properties=xe,v.renderLists=Se,v.shadowMap=he,v.state=$,v.info=fe}De();let Ne=new Jl(v,P);this.xr=Ne,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let A=H.get("WEBGL_lose_context");A&&A.loseContext()},this.forceContextRestore=function(){let A=H.get("WEBGL_lose_context");A&&A.restoreContext()},this.getPixelRatio=function(){return se},this.setPixelRatio=function(A){A!==void 0&&(se=A,this.setSize(O,X,!1))},this.getSize=function(A){return A.set(O,X)},this.setSize=function(A,F,B=!0){if(Ne.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=A,X=F,t.width=Math.floor(A*se),t.height=Math.floor(F*se),B===!0&&(t.style.width=A+"px",t.style.height=F+"px"),this.setViewport(0,0,A,F)},this.getDrawingBufferSize=function(A){return A.set(O*se,X*se).floor()},this.setDrawingBufferSize=function(A,F,B){O=A,X=F,se=B,t.width=Math.floor(A*B),t.height=Math.floor(F*B),this.setViewport(0,0,A,F)},this.getCurrentViewport=function(A){return A.copy(T)},this.getViewport=function(A){return A.copy(j)},this.setViewport=function(A,F,B,V){A.isVector4?j.set(A.x,A.y,A.z,A.w):j.set(A,F,B,V),$.viewport(T.copy(j).multiplyScalar(se).floor())},this.getScissor=function(A){return A.copy(pe)},this.setScissor=function(A,F,B,V){A.isVector4?pe.set(A.x,A.y,A.z,A.w):pe.set(A,F,B,V),$.scissor(U.copy(pe).multiplyScalar(se).floor())},this.getScissorTest=function(){return me},this.setScissorTest=function(A){$.setScissorTest(me=A)},this.setOpaqueSort=function(A){Z=A},this.setTransparentSort=function(A){Q=A},this.getClearColor=function(A){return A.copy(je.getClearColor())},this.setClearColor=function(){je.setClearColor.apply(je,arguments)},this.getClearAlpha=function(){return je.getClearAlpha()},this.setClearAlpha=function(){je.setClearAlpha.apply(je,arguments)},this.clear=function(A=!0,F=!0,B=!0){let V=0;if(A){let W=!1;if(R!==null){let z=R.texture.format;W=z===Fd||z===Ud||z===Nd}if(W){let z=R.texture.type,K=z===Pi||z===$n||z===Ac||z===ts||z===Ld||z===Dd,de=je.getClearColor(),Ie=je.getClearAlpha(),Ve=de.r,Ye=de.g,Ue=de.b;K?(f[0]=Ve,f[1]=Ye,f[2]=Ue,f[3]=Ie,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=Ve,g[1]=Ye,g[2]=Ue,g[3]=Ie,P.clearBufferiv(P.COLOR,0,g))}else V|=P.COLOR_BUFFER_BIT}F&&(V|=P.DEPTH_BUFFER_BIT),B&&(V|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",le,!1),t.removeEventListener("webglcontextrestored",D,!1),t.removeEventListener("webglcontextcreationerror",ge,!1),Se.dispose(),Ae.dispose(),xe.dispose(),M.dispose(),N.dispose(),J.dispose(),_e.dispose(),we.dispose(),Te.dispose(),Ne.dispose(),Ne.removeEventListener("sessionstart",bt),Ne.removeEventListener("sessionend",nt),Ce&&(Ce.dispose(),Ce=null),_t.stop()};function le(A){A.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function D(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let A=fe.autoReset,F=he.enabled,B=he.autoUpdate,V=he.needsUpdate,W=he.type;De(),fe.autoReset=A,he.enabled=F,he.autoUpdate=B,he.needsUpdate=V,he.type=W}function ge(A){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",A.statusMessage)}function ce(A){let F=A.target;F.removeEventListener("dispose",ce),Fe(F)}function Fe(A){ke(A),xe.remove(A)}function ke(A){let F=xe.get(A).programs;F!==void 0&&(F.forEach(function(B){Te.releaseProgram(B)}),A.isShaderMaterial&&Te.releaseShaderCache(A))}this.renderBufferDirect=function(A,F,B,V,W,z){F===null&&(F=oe);let K=W.isMesh&&W.matrixWorld.determinant()<0,de=wn(A,F,B,V,W);$.setMaterial(V,K);let Ie=B.index,Ve=1;if(V.wireframe===!0){if(Ie=Y.getWireframeAttribute(B),Ie===void 0)return;Ve=2}let Ye=B.drawRange,Ue=B.attributes.position,ve=Ye.start*Ve,St=(Ye.start+Ye.count)*Ve;z!==null&&(ve=Math.max(ve,z.start*Ve),St=Math.min(St,(z.start+z.count)*Ve)),Ie!==null?(ve=Math.max(ve,0),St=Math.min(St,Ie.count)):Ue!=null&&(ve=Math.max(ve,0),St=Math.min(St,Ue.count));let pt=St-ve;if(pt<0||pt===1/0)return;_e.setup(W,V,de,B,Ie);let rn,ht=We;if(Ie!==null&&(rn=q.get(Ie),ht=Xe,ht.setIndex(rn)),W.isMesh)V.wireframe===!0?($.setLineWidth(V.wireframeLinewidth*Me()),ht.setMode(P.LINES)):ht.setMode(P.TRIANGLES);else if(W.isLine){let et=V.linewidth;et===void 0&&(et=1),$.setLineWidth(et*Me()),W.isLineSegments?ht.setMode(P.LINES):W.isLineLoop?ht.setMode(P.LINE_LOOP):ht.setMode(P.LINE_STRIP)}else W.isPoints?ht.setMode(P.POINTS):W.isSprite&&ht.setMode(P.TRIANGLES);if(W.isBatchedMesh)ht.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)ht.renderInstances(ve,pt,W.count);else if(B.isInstancedBufferGeometry){let et=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,hn=Math.min(B.instanceCount,et);ht.renderInstances(ve,pt,hn)}else ht.render(ve,pt)};function Qe(A,F,B){A.transparent===!0&&A.side===Kt&&A.forceSinglePass===!1?(A.side=$t,A.needsUpdate=!0,mn(A,F,B),A.side=Cn,A.needsUpdate=!0,mn(A,F,B),A.side=Kt):mn(A,F,B)}this.compile=function(A,F,B=null){B===null&&(B=A),m=Ae.get(B),m.init(),y.push(m),B.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),A!==B&&A.traverseVisible(function(W){W.isLight&&W.layers.test(F.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(v._useLegacyLights);let V=new Set;return A.traverse(function(W){let z=W.material;if(z)if(Array.isArray(z))for(let K=0;K<z.length;K++){let de=z[K];Qe(de,B,W),V.add(de)}else Qe(z,B,W),V.add(z)}),y.pop(),m=null,V},this.compileAsync=function(A,F,B=null){let V=this.compile(A,F,B);return new Promise(W=>{function z(){if(V.forEach(function(K){xe.get(K).currentProgram.isReady()&&V.delete(K)}),V.size===0){W(A);return}setTimeout(z,10)}H.get("KHR_parallel_shader_compile")!==null?z():setTimeout(z,10)})};let ze=null;function $e(A){ze&&ze(A)}function bt(){_t.stop()}function nt(){_t.start()}let _t=new Xd;_t.setAnimationLoop($e),typeof self<"u"&&_t.setContext(self),this.setAnimationLoop=function(A){ze=A,Ne.setAnimationLoop(A),A===null?_t.stop():_t.start()},Ne.addEventListener("sessionstart",bt),Ne.addEventListener("sessionend",nt),this.render=function(A,F){if(F!==void 0&&F.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;A.matrixWorldAutoUpdate===!0&&A.updateMatrixWorld(),F.parent===null&&F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),Ne.enabled===!0&&Ne.isPresenting===!0&&(Ne.cameraAutoUpdate===!0&&Ne.updateCamera(F),F=Ne.getCamera()),A.isScene===!0&&A.onBeforeRender(v,A,F,R),m=Ae.get(A,y.length),m.init(),y.push(m),be.multiplyMatrices(F.projectionMatrix,F.matrixWorldInverse),ee.setFromProjectionMatrix(be),Re=this.localClippingEnabled,ue=Be.init(this.clippingPlanes,Re),x=Se.get(A,p.length),x.init(),p.push(x),Rt(A,F,0,v.sortObjects),x.finish(),v.sortObjects===!0&&x.sort(Z,Q),this.info.render.frame++,ue===!0&&Be.beginShadows();let B=m.state.shadowsArray;if(he.render(B,A,F),ue===!0&&Be.endShadows(),this.info.autoReset===!0&&this.info.reset(),je.render(x,A),m.setupLights(v._useLegacyLights),F.isArrayCamera){let V=F.cameras;for(let W=0,z=V.length;W<z;W++){let K=V[W];En(x,A,K,K.viewport)}}else En(x,A,F);R!==null&&(b.updateMultisampleRenderTarget(R),b.updateRenderTargetMipmap(R)),A.isScene===!0&&A.onAfterRender(v,A,F),_e.resetDefaultState(),L=-1,S=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?x=p[p.length-1]:x=null};function Rt(A,F,B,V){if(A.visible===!1)return;if(A.layers.test(F.layers)){if(A.isGroup)B=A.renderOrder;else if(A.isLOD)A.autoUpdate===!0&&A.update(F);else if(A.isLight)m.pushLight(A),A.castShadow&&m.pushShadow(A);else if(A.isSprite){if(!A.frustumCulled||ee.intersectsSprite(A)){V&&ie.setFromMatrixPosition(A.matrixWorld).applyMatrix4(be);let K=J.update(A),de=A.material;de.visible&&x.push(A,K,de,B,ie.z,null)}}else if((A.isMesh||A.isLine||A.isPoints)&&(!A.frustumCulled||ee.intersectsObject(A))){let K=J.update(A),de=A.material;if(V&&(A.boundingSphere!==void 0?(A.boundingSphere===null&&A.computeBoundingSphere(),ie.copy(A.boundingSphere.center)):(K.boundingSphere===null&&K.computeBoundingSphere(),ie.copy(K.boundingSphere.center)),ie.applyMatrix4(A.matrixWorld).applyMatrix4(be)),Array.isArray(de)){let Ie=K.groups;for(let Ve=0,Ye=Ie.length;Ve<Ye;Ve++){let Ue=Ie[Ve],ve=de[Ue.materialIndex];ve&&ve.visible&&x.push(A,K,ve,B,ie.z,Ue)}}else de.visible&&x.push(A,K,de,B,ie.z,null)}}let z=A.children;for(let K=0,de=z.length;K<de;K++)Rt(z[K],F,B,V)}function En(A,F,B,V){let W=A.opaque,z=A.transmissive,K=A.transparent;m.setupLightsView(B),ue===!0&&Be.setGlobalState(v.clippingPlanes,B),z.length>0&&Fn(W,z,F,B),V&&$.viewport(T.copy(V)),W.length>0&&pn(W,F,B),z.length>0&&pn(z,F,B),K.length>0&&pn(K,F,B),$.buffers.depth.setTest(!0),$.buffers.depth.setMask(!0),$.buffers.color.setMask(!0),$.setPolygonOffset(!1)}function Fn(A,F,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;let z=te.isWebGL2;Ce===null&&(Ce=new Gt(1,1,{generateMipmaps:!0,type:H.has("EXT_color_buffer_half_float")?ln:Pi,minFilter:Li,samples:z?4:0})),v.getDrawingBufferSize(Pe),z?Ce.setSize(Pe.x,Pe.y):Ce.setSize(Oo(Pe.x),Oo(Pe.y));let K=v.getRenderTarget();v.setRenderTarget(Ce),v.getClearColor(ne),I=v.getClearAlpha(),I<1&&v.setClearColor(16777215,.5),v.clear();let de=v.toneMapping;v.toneMapping=Ci,pn(A,B,V),b.updateMultisampleRenderTarget(Ce),b.updateRenderTargetMipmap(Ce);let Ie=!1;for(let Ve=0,Ye=F.length;Ve<Ye;Ve++){let Ue=F[Ve],ve=Ue.object,St=Ue.geometry,pt=Ue.material,rn=Ue.group;if(pt.side===Kt&&ve.layers.test(V.layers)){let ht=pt.side;pt.side=$t,pt.needsUpdate=!0,At(ve,B,V,St,pt,rn),pt.side=ht,pt.needsUpdate=!0,Ie=!0}}Ie===!0&&(b.updateMultisampleRenderTarget(Ce),b.updateRenderTargetMipmap(Ce)),v.setRenderTarget(K),v.setClearColor(ne,I),v.toneMapping=de}function pn(A,F,B){let V=F.isScene===!0?F.overrideMaterial:null;for(let W=0,z=A.length;W<z;W++){let K=A[W],de=K.object,Ie=K.geometry,Ve=V===null?K.material:V,Ye=K.group;de.layers.test(B.layers)&&At(de,F,B,Ie,Ve,Ye)}}function At(A,F,B,V,W,z){A.onBeforeRender(v,F,B,V,W,z),A.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,A.matrixWorld),A.normalMatrix.getNormalMatrix(A.modelViewMatrix),W.onBeforeRender(v,F,B,V,A,z),W.transparent===!0&&W.side===Kt&&W.forceSinglePass===!1?(W.side=$t,W.needsUpdate=!0,v.renderBufferDirect(B,F,V,W,A,z),W.side=Cn,W.needsUpdate=!0,v.renderBufferDirect(B,F,V,W,A,z),W.side=Kt):v.renderBufferDirect(B,F,V,W,A,z),A.onAfterRender(v,F,B,V,W,z)}function mn(A,F,B){F.isScene!==!0&&(F=oe);let V=xe.get(A),W=m.state.lights,z=m.state.shadowsArray,K=W.state.version,de=Te.getParameters(A,W.state,z,F,B),Ie=Te.getProgramCacheKey(de),Ve=V.programs;V.environment=A.isMeshStandardMaterial?F.environment:null,V.fog=F.fog,V.envMap=(A.isMeshStandardMaterial?N:M).get(A.envMap||V.environment),Ve===void 0&&(A.addEventListener("dispose",ce),Ve=new Map,V.programs=Ve);let Ye=Ve.get(Ie);if(Ye!==void 0){if(V.currentProgram===Ye&&V.lightsStateVersion===K)return zt(A,de),Ye}else de.uniforms=Te.getUniforms(A),A.onBuild(B,de,v),A.onBeforeCompile(de,v),Ye=Te.acquireProgram(de,Ie),Ve.set(Ie,Ye),V.uniforms=de.uniforms;let Ue=V.uniforms;return(!A.isShaderMaterial&&!A.isRawShaderMaterial||A.clipping===!0)&&(Ue.clippingPlanes=Be.uniform),zt(A,de),V.needsLights=Oe(A),V.lightsStateVersion=K,V.needsLights&&(Ue.ambientLightColor.value=W.state.ambient,Ue.lightProbe.value=W.state.probe,Ue.directionalLights.value=W.state.directional,Ue.directionalLightShadows.value=W.state.directionalShadow,Ue.spotLights.value=W.state.spot,Ue.spotLightShadows.value=W.state.spotShadow,Ue.rectAreaLights.value=W.state.rectArea,Ue.ltc_1.value=W.state.rectAreaLTC1,Ue.ltc_2.value=W.state.rectAreaLTC2,Ue.pointLights.value=W.state.point,Ue.pointLightShadows.value=W.state.pointShadow,Ue.hemisphereLights.value=W.state.hemi,Ue.directionalShadowMap.value=W.state.directionalShadowMap,Ue.directionalShadowMatrix.value=W.state.directionalShadowMatrix,Ue.spotShadowMap.value=W.state.spotShadowMap,Ue.spotLightMatrix.value=W.state.spotLightMatrix,Ue.spotLightMap.value=W.state.spotLightMap,Ue.pointShadowMap.value=W.state.pointShadowMap,Ue.pointShadowMatrix.value=W.state.pointShadowMatrix),V.currentProgram=Ye,V.uniformsList=null,Ye}function Ct(A){if(A.uniformsList===null){let F=A.currentProgram.getUniforms();A.uniformsList=Hs.seqWithValue(F.seq,A.uniforms)}return A.uniformsList}function zt(A,F){let B=xe.get(A);B.outputColorSpace=F.outputColorSpace,B.batching=F.batching,B.instancing=F.instancing,B.instancingColor=F.instancingColor,B.skinning=F.skinning,B.morphTargets=F.morphTargets,B.morphNormals=F.morphNormals,B.morphColors=F.morphColors,B.morphTargetsCount=F.morphTargetsCount,B.numClippingPlanes=F.numClippingPlanes,B.numIntersection=F.numClipIntersection,B.vertexAlphas=F.vertexAlphas,B.vertexTangents=F.vertexTangents,B.toneMapping=F.toneMapping}function wn(A,F,B,V,W){F.isScene!==!0&&(F=oe),b.resetTextureUnits();let z=F.fog,K=V.isMeshStandardMaterial?F.environment:null,de=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:wt,Ie=(V.isMeshStandardMaterial?N:M).get(V.envMap||K),Ve=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,Ye=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Ue=!!B.morphAttributes.position,ve=!!B.morphAttributes.normal,St=!!B.morphAttributes.color,pt=Ci;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(pt=v.toneMapping);let rn=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,ht=rn!==void 0?rn.length:0,et=xe.get(V),hn=m.state.lights;if(ue===!0&&(Re===!0||A!==S)){let Ht=A===S&&V.id===L;Be.setState(V,A,Ht)}let lt=!1;V.version===et.__version?(et.needsLights&&et.lightsStateVersion!==hn.state.version||et.outputColorSpace!==de||W.isBatchedMesh&&et.batching===!1||!W.isBatchedMesh&&et.batching===!0||W.isInstancedMesh&&et.instancing===!1||!W.isInstancedMesh&&et.instancing===!0||W.isSkinnedMesh&&et.skinning===!1||!W.isSkinnedMesh&&et.skinning===!0||W.isInstancedMesh&&et.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&et.instancingColor===!1&&W.instanceColor!==null||et.envMap!==Ie||V.fog===!0&&et.fog!==z||et.numClippingPlanes!==void 0&&(et.numClippingPlanes!==Be.numPlanes||et.numIntersection!==Be.numIntersection)||et.vertexAlphas!==Ve||et.vertexTangents!==Ye||et.morphTargets!==Ue||et.morphNormals!==ve||et.morphColors!==St||et.toneMapping!==pt||te.isWebGL2===!0&&et.morphTargetsCount!==ht)&&(lt=!0):(lt=!0,et.__version=V.version);let dt=et.currentProgram;lt===!0&&(dt=mn(V,F,W));let Jt=!1,gn=!1,On=!1,Lt=dt.getUniforms(),vn=et.uniforms;if($.useProgram(dt.program)&&(Jt=!0,gn=!0,On=!0),V.id!==L&&(L=V.id,gn=!0),Jt||S!==A){Lt.setValue(P,"projectionMatrix",A.projectionMatrix),Lt.setValue(P,"viewMatrix",A.matrixWorldInverse);let Ht=Lt.map.cameraPosition;Ht!==void 0&&Ht.setValue(P,ie.setFromMatrixPosition(A.matrixWorld)),te.logarithmicDepthBuffer&&Lt.setValue(P,"logDepthBufFC",2/(Math.log(A.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&Lt.setValue(P,"isOrthographic",A.isOrthographicCamera===!0),S!==A&&(S=A,gn=!0,On=!0)}if(W.isSkinnedMesh){Lt.setOptional(P,W,"bindMatrix"),Lt.setOptional(P,W,"bindMatrixInverse");let Ht=W.skeleton;Ht&&(te.floatVertexTextures?(Ht.boneTexture===null&&Ht.computeBoneTexture(),Lt.setValue(P,"boneTexture",Ht.boneTexture,b)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(Lt.setOptional(P,W,"batchingTexture"),Lt.setValue(P,"batchingTexture",W._matricesTexture,b));let Yn=B.morphAttributes;if((Yn.position!==void 0||Yn.normal!==void 0||Yn.color!==void 0&&te.isWebGL2===!0)&&Ze.update(W,B,dt),(gn||et.receiveShadow!==W.receiveShadow)&&(et.receiveShadow=W.receiveShadow,Lt.setValue(P,"receiveShadow",W.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(vn.envMap.value=Ie,vn.flipEnvMap.value=Ie.isCubeTexture&&Ie.isRenderTargetTexture===!1?-1:1),gn&&(Lt.setValue(P,"toneMappingExposure",v.toneMappingExposure),et.needsLights&&Ee(vn,On),z&&V.fog===!0&&ye.refreshFogUniforms(vn,z),ye.refreshMaterialUniforms(vn,V,se,X,Ce),Hs.upload(P,Ct(et),vn,b)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Hs.upload(P,Ct(et),vn,b),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&Lt.setValue(P,"center",W.center),Lt.setValue(P,"modelViewMatrix",W.modelViewMatrix),Lt.setValue(P,"normalMatrix",W.normalMatrix),Lt.setValue(P,"modelMatrix",W.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let Ht=V.uniformsGroups;for(let Mi=0,Yi=Ht.length;Mi<Yi;Mi++)if(te.isWebGL2){let ii=Ht[Mi];we.update(ii,dt),we.bind(ii,dt)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return dt}function Ee(A,F){A.ambientLightColor.needsUpdate=F,A.lightProbe.needsUpdate=F,A.directionalLights.needsUpdate=F,A.directionalLightShadows.needsUpdate=F,A.pointLights.needsUpdate=F,A.pointLightShadows.needsUpdate=F,A.spotLights.needsUpdate=F,A.spotLightShadows.needsUpdate=F,A.rectAreaLights.needsUpdate=F,A.hemisphereLights.needsUpdate=F}function Oe(A){return A.isMeshLambertMaterial||A.isMeshToonMaterial||A.isMeshPhongMaterial||A.isMeshStandardMaterial||A.isShadowMaterial||A.isShaderMaterial&&A.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return w},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(A,F,B){xe.get(A.texture).__webglTexture=F,xe.get(A.depthTexture).__webglTexture=B;let V=xe.get(A);V.__hasExternalTextures=!0,V.__hasExternalTextures&&(V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||H.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(A,F){let B=xe.get(A);B.__webglFramebuffer=F,B.__useDefaultFramebuffer=F===void 0},this.setRenderTarget=function(A,F=0,B=0){R=A,E=F,w=B;let V=!0,W=null,z=!1,K=!1;if(A){let Ie=xe.get(A);Ie.__useDefaultFramebuffer!==void 0?($.bindFramebuffer(P.FRAMEBUFFER,null),V=!1):Ie.__webglFramebuffer===void 0?b.setupRenderTarget(A):Ie.__hasExternalTextures&&b.rebindTextures(A,xe.get(A.texture).__webglTexture,xe.get(A.depthTexture).__webglTexture);let Ve=A.texture;(Ve.isData3DTexture||Ve.isDataArrayTexture||Ve.isCompressedArrayTexture)&&(K=!0);let Ye=xe.get(A).__webglFramebuffer;A.isWebGLCubeRenderTarget?(Array.isArray(Ye[F])?W=Ye[F][B]:W=Ye[F],z=!0):te.isWebGL2&&A.samples>0&&b.useMultisampledRTT(A)===!1?W=xe.get(A).__webglMultisampledFramebuffer:Array.isArray(Ye)?W=Ye[B]:W=Ye,T.copy(A.viewport),U.copy(A.scissor),G=A.scissorTest}else T.copy(j).multiplyScalar(se).floor(),U.copy(pe).multiplyScalar(se).floor(),G=me;if($.bindFramebuffer(P.FRAMEBUFFER,W)&&te.drawBuffers&&V&&$.drawBuffers(A,W),$.viewport(T),$.scissor(U),$.setScissorTest(G),z){let Ie=xe.get(A.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+F,Ie.__webglTexture,B)}else if(K){let Ie=xe.get(A.texture),Ve=F||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.__webglTexture,B||0,Ve)}L=-1},this.readRenderTargetPixels=function(A,F,B,V,W,z,K){if(!(A&&A.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let de=xe.get(A).__webglFramebuffer;if(A.isWebGLCubeRenderTarget&&K!==void 0&&(de=de[K]),de){$.bindFramebuffer(P.FRAMEBUFFER,de);try{let Ie=A.texture,Ve=Ie.format,Ye=Ie.type;if(Ve!==en&&k.convert(Ve)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let Ue=Ye===ln&&(H.has("EXT_color_buffer_half_float")||te.isWebGL2&&H.has("EXT_color_buffer_float"));if(Ye!==Pi&&k.convert(Ye)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(Ye===Vn&&(te.isWebGL2||H.has("OES_texture_float")||H.has("WEBGL_color_buffer_float")))&&!Ue){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}F>=0&&F<=A.width-V&&B>=0&&B<=A.height-W&&P.readPixels(F,B,V,W,k.convert(Ve),k.convert(Ye),z)}finally{let Ie=R!==null?xe.get(R).__webglFramebuffer:null;$.bindFramebuffer(P.FRAMEBUFFER,Ie)}}},this.copyFramebufferToTexture=function(A,F,B=0){let V=Math.pow(2,-B),W=Math.floor(F.image.width*V),z=Math.floor(F.image.height*V);b.setTexture2D(F,0),P.copyTexSubImage2D(P.TEXTURE_2D,B,0,0,A.x,A.y,W,z),$.unbindTexture()},this.copyTextureToTexture=function(A,F,B,V=0){let W=F.image.width,z=F.image.height,K=k.convert(B.format),de=k.convert(B.type);b.setTexture2D(B,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,B.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,B.unpackAlignment),F.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,V,A.x,A.y,W,z,K,de,F.image.data):F.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,V,A.x,A.y,F.mipmaps[0].width,F.mipmaps[0].height,K,F.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,V,A.x,A.y,K,de,F.image),V===0&&B.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),$.unbindTexture()},this.copyTextureToTexture3D=function(A,F,B,V,W=0){if(v.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let z=A.max.x-A.min.x+1,K=A.max.y-A.min.y+1,de=A.max.z-A.min.z+1,Ie=k.convert(V.format),Ve=k.convert(V.type),Ye;if(V.isData3DTexture)b.setTexture3D(V,0),Ye=P.TEXTURE_3D;else if(V.isDataArrayTexture||V.isCompressedArrayTexture)b.setTexture2DArray(V,0),Ye=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment);let Ue=P.getParameter(P.UNPACK_ROW_LENGTH),ve=P.getParameter(P.UNPACK_IMAGE_HEIGHT),St=P.getParameter(P.UNPACK_SKIP_PIXELS),pt=P.getParameter(P.UNPACK_SKIP_ROWS),rn=P.getParameter(P.UNPACK_SKIP_IMAGES),ht=B.isCompressedTexture?B.mipmaps[W]:B.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,ht.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ht.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,A.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,A.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,A.min.z),B.isDataTexture||B.isData3DTexture?P.texSubImage3D(Ye,W,F.x,F.y,F.z,z,K,de,Ie,Ve,ht.data):B.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(Ye,W,F.x,F.y,F.z,z,K,de,Ie,ht.data)):P.texSubImage3D(Ye,W,F.x,F.y,F.z,z,K,de,Ie,Ve,ht),P.pixelStorei(P.UNPACK_ROW_LENGTH,Ue),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ve),P.pixelStorei(P.UNPACK_SKIP_PIXELS,St),P.pixelStorei(P.UNPACK_SKIP_ROWS,pt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,rn),W===0&&V.generateMipmaps&&P.generateMipmap(Ye),$.unbindTexture()},this.initTexture=function(A){A.isCubeTexture?b.setTextureCube(A,0):A.isData3DTexture?b.setTexture3D(A,0):A.isDataArrayTexture||A.isCompressedArrayTexture?b.setTexture2DArray(A,0):b.setTexture2D(A,0),$.unbindTexture()},this.resetState=function(){E=0,w=0,R=null,$.reset(),_e.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===Rc?"display-p3":"srgb",t.unpackColorSpace=ut.workingColorSpace===ma?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===mt?is:zd}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===is?mt:wt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},jl=class extends Nr{};jl.prototype.isWebGL1Renderer=!0;var qo=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new He(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},Ks=class extends ft{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Ur=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ul,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=Rn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Rn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},on=new C,Fr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyMatrix4(e),this.setXYZ(t,on.x,on.y,on.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.applyNormalMatrix(e),this.setXYZ(t,on.x,on.y,on.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)on.fromBufferAttribute(this,t),on.transformDirection(e),this.setXYZ(t,on.x,on.y,on.z);return this}setX(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=gt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Kn(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Kn(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Kn(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Kn(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=gt(t,this.array),n=gt(n,this.array),i=gt(i,this.array),r=gt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var id=new C,sd=new ot,rd=new ot,iy=new C,od=new Je,bo=new C,El=new nn,ad=new Je,wl=new Gn,Yo=class extends Ge{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=Vu,this.bindMatrix=new Je,this.bindMatrixInverse=new Je,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new dn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingBox.expandByPoint(bo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new nn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,bo),this.boundingSphere.expandByPoint(bo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),El.copy(this.boundingSphere),El.applyMatrix4(i),e.ray.intersectsSphere(El)!==!1&&(ad.copy(i).invert(),wl.copy(e.ray).applyMatrix4(ad),!(this.boundingBox!==null&&wl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,wl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ot,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===Vu?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Lp?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;sd.fromBufferAttribute(i.attributes.skinIndex,e),rd.fromBufferAttribute(i.attributes.skinWeight,e),id.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=rd.getComponent(r);if(o!==0){let a=sd.getComponent(r);od.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(iy.copy(id).applyMatrix4(od),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},Or=class extends ft{constructor(){super(),this.isBone=!0,this.type="Bone"}},os=class extends tn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=kt,u=kt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},ld=new Je,sy=new Je,Zo=class s{constructor(e=[],t=[]){this.uuid=Rn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new Je)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new Je;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:sy;ld.multiplyMatrices(a,t[r]),ld.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new os(t,e,e,en,Vn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new Or),this.bones.push(o),this.boneInverses.push(new Je().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Yt=class extends tt{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ns=new Je,cd=new Je,So=[],ud=new dn,ry=new Je,xr=new Ge,yr=new nn,cn=class extends Ge{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Yt(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,ry)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new dn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),ud.copy(e.boundingBox).applyMatrix4(Ns),this.boundingBox.union(ud)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new nn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ns),yr.copy(e.boundingSphere).applyMatrix4(Ns),this.boundingSphere.union(yr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(xr.geometry=this.geometry,xr.material=this.material,xr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),yr.copy(this.boundingSphere),yr.applyMatrix4(n),e.ray.intersectsSphere(yr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ns),cd.multiplyMatrices(n,Ns),xr.matrixWorld=cd,xr.raycast(e,So);for(let o=0,a=So.length;o<a;o++){let l=So[o];l.instanceId=r,l.object=this,t.push(l)}So.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Yt(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Ui=class extends bn{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new He(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},hd=new C,dd=new C,fd=new Je,Tl=new Gn,Eo=new nn,$s=class extends ft{constructor(e=new rt,t=new Ui){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)hd.fromBufferAttribute(t,i-1),dd.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=hd.distanceTo(dd);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Eo.copy(n.boundingSphere),Eo.applyMatrix4(i),Eo.radius+=r,e.ray.intersectsSphere(Eo)===!1)return;fd.copy(i).invert(),Tl.copy(e.ray).applyMatrix4(fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new C,u=new C,h=new C,d=new C,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let v=p,_=y-1;v<_;v+=f){let E=g.getX(v),w=g.getX(v+1);if(c.fromBufferAttribute(m,E),u.fromBufferAttribute(m,w),Tl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(d);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let v=p,_=y-1;v<_;v+=f){if(c.fromBufferAttribute(m,v),u.fromBufferAttribute(m,v+1),Tl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let w=e.ray.origin.distanceTo(d);w<e.near||w>e.far||t.push({distance:w,point:h.clone().applyMatrix4(this.matrixWorld),index:v,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},pd=new C,md=new C,as=class extends $s{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)pd.fromBufferAttribute(t,i),md.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+pd.distanceTo(md);e.setAttribute("lineDistance",new Ke(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},Ko=class extends $s{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},Br=class extends bn{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new He(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},gd=new Je,Ql=new Gn,wo=new nn,To=new C,Pn=class extends ft{constructor(e=new rt,t=new Br){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),wo.copy(n.boundingSphere),wo.applyMatrix4(i),wo.radius+=r,e.ray.intersectsSphere(wo)===!1)return;gd.copy(i).invert(),Ql.copy(e.ray).applyMatrix4(gd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,x=f;g<x;g++){let m=c.getX(g);To.fromBufferAttribute(h,m),vd(To,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,x=f;g<x;g++)To.fromBufferAttribute(h,g),vd(To,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function vd(s,e,t,n,i,r,o){let a=Ql.distanceSqToPoint(s);if(a<t){let l=new C;Ql.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var In=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new re:new C);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new C,i=[],r=[],o=[],a=new C,l=new Je;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new C)}r[0]=new C,o[0]=new C;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Vt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Vt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},zr=class extends In{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new re,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ec=class extends zr{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Ic(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Ao=new C,Al=new Ic,Rl=new Ic,Cl=new Ic,tc=class extends In{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new C){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Ao.subVectors(i[0],i[1]).add(i[0]),c=Ao);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Ao.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Ao),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),x=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);x<1e-4&&(x=1),g<1e-4&&(g=x),m<1e-4&&(m=x),Al.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,x,m),Rl.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,x,m),Cl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,x,m)}else this.curveType==="catmullrom"&&(Al.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),Rl.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Cl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Al.calc(l),Rl.calc(l),Cl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new C().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function xd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function oy(s,e){let t=1-s;return t*t*e}function ay(s,e){return 2*(1-s)*s*e}function ly(s,e){return s*s*e}function Tr(s,e,t,n){return oy(s,e)+ay(s,t)+ly(s,n)}function cy(s,e){let t=1-s;return t*t*t*e}function uy(s,e){let t=1-s;return 3*t*t*s*e}function hy(s,e){return 3*(1-s)*s*s*e}function dy(s,e){return s*s*s*e}function Ar(s,e,t,n,i){return cy(s,e)+uy(s,t)+hy(s,n)+dy(s,i)}var $o=class extends In{constructor(e=new re,t=new re,n=new re,i=new re){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,i.x,r.x,o.x,a.x),Ar(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},nc=class extends In{constructor(e=new C,t=new C,n=new C,i=new C){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Ar(e,i.x,r.x,o.x,a.x),Ar(e,i.y,r.y,o.y,a.y),Ar(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Jo=class extends In{constructor(e=new re,t=new re){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new re){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new re){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ic=class extends In{constructor(e=new C,t=new C){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new C){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new C){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},jo=class extends In{constructor(e=new re,t=new re,n=new re){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new re){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,i.x,r.x,o.x),Tr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},sc=class extends In{constructor(e=new C,t=new C,n=new C){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new C){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Tr(e,i.x,r.x,o.x),Tr(e,i.y,r.y,o.y),Tr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Qo=class extends In{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new re){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(xd(a,l.x,c.x,u.x,h.x),xd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new re().fromArray(i))}return this}},rc=Object.freeze({__proto__:null,ArcCurve:ec,CatmullRomCurve3:tc,CubicBezierCurve:$o,CubicBezierCurve3:nc,EllipseCurve:zr,LineCurve:Jo,LineCurve3:ic,QuadraticBezierCurve:jo,QuadraticBezierCurve3:sc,SplineCurve:Qo}),oc=class extends In{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new rc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new rc[i.type]().fromJSON(i))}return this}},ea=class extends oc{constructor(e){super(),this.type="Path",this.currentPoint=new re,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Jo(this.currentPoint.clone(),new re(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new jo(this.currentPoint.clone(),new re(e,t),new re(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new $o(this.currentPoint.clone(),new re(e,t),new re(n,i),new re(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new Qo(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new zr(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},Js=class s extends rt{constructor(e=[new re(0,-.5),new re(.5,0),new re(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Vt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new C,d=new re,f=new C,g=new C,x=new C,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,x.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(x.x,x.y,x.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=x.x,f.y+=x.y,f.z+=x.z,f.normalize(),l.push(f.x,f.y,f.z),x.copy(g)}for(let y=0;y<=t;y++){let v=n+y*u*i,_=Math.sin(v),E=Math.cos(v);for(let w=0;w<=e.length-1;w++){h.x=e[w].x*_,h.y=e[w].y,h.z=e[w].x*E,o.push(h.x,h.y,h.z),d.x=y/t,d.y=w/(e.length-1),a.push(d.x,d.y);let R=l[3*w+0]*_,L=l[3*w+1],S=l[3*w+0]*E;c.push(R,L,S)}}for(let y=0;y<t;y++)for(let v=0;v<e.length-1;v++){let _=v+y*e.length,E=_,w=_+e.length,R=_+e.length+1,L=_+1;r.push(E,w,L),r.push(R,L,w)}this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("uv",new Ke(a,2)),this.setAttribute("normal",new Ke(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var js=class s extends rt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new C,u=new re;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Ke(o,3)),this.setAttribute("normal",new Ke(a,3)),this.setAttribute("uv",new Ke(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},ls=class s extends rt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,x=[],m=n/2,p=0;y(),o===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(u),this.setAttribute("position",new Ke(h,3)),this.setAttribute("normal",new Ke(d,3)),this.setAttribute("uv",new Ke(f,2));function y(){let _=new C,E=new C,w=0,R=(t-e)/n;for(let L=0;L<=r;L++){let S=[],T=L/r,U=T*(t-e)+e;for(let G=0;G<=i;G++){let ne=G/i,I=ne*l+a,O=Math.sin(I),X=Math.cos(I);E.x=U*O,E.y=-T*n+m,E.z=U*X,h.push(E.x,E.y,E.z),_.set(O,R,X).normalize(),d.push(_.x,_.y,_.z),f.push(ne,1-T),S.push(g++)}x.push(S)}for(let L=0;L<i;L++)for(let S=0;S<r;S++){let T=x[S][L],U=x[S+1][L],G=x[S+1][L+1],ne=x[S][L+1];u.push(T,U,ne),u.push(U,G,ne),w+=6}c.addGroup(p,w,0),p+=w}function v(_){let E=g,w=new re,R=new C,L=0,S=_===!0?e:t,T=_===!0?1:-1;for(let G=1;G<=i;G++)h.push(0,m*T,0),d.push(0,T,0),f.push(.5,.5),g++;let U=g;for(let G=0;G<=i;G++){let I=G/i*l+a,O=Math.cos(I),X=Math.sin(I);R.x=S*X,R.y=m*T,R.z=S*O,h.push(R.x,R.y,R.z),d.push(0,T,0),w.x=O*.5+.5,w.y=X*.5*T+.5,f.push(w.x,w.y),g++}for(let G=0;G<i;G++){let ne=E+G,I=U+G;_===!0?u.push(I,I+1,ne):u.push(I+1,I,ne),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ta=class s extends rt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Ke(r,3)),this.setAttribute("normal",new Ke(r.slice(),3)),this.setAttribute("uv",new Ke(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let v=new C,_=new C,E=new C;for(let w=0;w<t.length;w+=3)f(t[w+0],v),f(t[w+1],_),f(t[w+2],E),l(v,_,E,y)}function l(y,v,_,E){let w=E+1,R=[];for(let L=0;L<=w;L++){R[L]=[];let S=y.clone().lerp(_,L/w),T=v.clone().lerp(_,L/w),U=w-L;for(let G=0;G<=U;G++)G===0&&L===w?R[L][G]=S:R[L][G]=S.clone().lerp(T,G/U)}for(let L=0;L<w;L++)for(let S=0;S<2*(w-L)-1;S++){let T=Math.floor(S/2);S%2===0?(d(R[L][T+1]),d(R[L+1][T]),d(R[L][T])):(d(R[L][T+1]),d(R[L+1][T+1]),d(R[L+1][T]))}}function c(y){let v=new C;for(let _=0;_<r.length;_+=3)v.x=r[_+0],v.y=r[_+1],v.z=r[_+2],v.normalize().multiplyScalar(y),r[_+0]=v.x,r[_+1]=v.y,r[_+2]=v.z}function u(){let y=new C;for(let v=0;v<r.length;v+=3){y.x=r[v+0],y.y=r[v+1],y.z=r[v+2];let _=m(y)/2/Math.PI+.5,E=p(y)/Math.PI+.5;o.push(_,1-E)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let v=o[y+0],_=o[y+2],E=o[y+4],w=Math.max(v,_,E),R=Math.min(v,_,E);w>.9&&R<.1&&(v<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),E<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,v){let _=y*3;v.x=e[_+0],v.y=e[_+1],v.z=e[_+2]}function g(){let y=new C,v=new C,_=new C,E=new C,w=new re,R=new re,L=new re;for(let S=0,T=0;S<r.length;S+=9,T+=6){y.set(r[S+0],r[S+1],r[S+2]),v.set(r[S+3],r[S+4],r[S+5]),_.set(r[S+6],r[S+7],r[S+8]),w.set(o[T+0],o[T+1]),R.set(o[T+2],o[T+3]),L.set(o[T+4],o[T+5]),E.copy(y).add(v).add(_).divideScalar(3);let U=m(E);x(w,T+0,y,U),x(R,T+2,v,U),x(L,T+4,_,U)}}function x(y,v,_,E){E<0&&y.x===1&&(o[v]=y.x-1),_.x===0&&_.z===0&&(o[v]=E/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var cs=class extends ea{constructor(e){super(e),this.uuid=Rn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new ea().fromJSON(i))}return this}},fy={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=Jd(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=xy(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return Hr(r,o,t,a,l,f,0),o}};function Jd(s,e,t,n,i){let r,o;if(i===Cy(s,e,t,n)>0)for(r=e;r<t;r+=n)o=yd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=yd(r,s[r],s[r+1],o);return o&&va(o,o.next)&&(Vr(o),o=o.next),o}function us(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(va(t,t.next)||Et(t.prev,t,t.next)===0)){if(Vr(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function Hr(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Sy(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?my(s,n,i,r):py(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),Vr(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=gy(us(s),e,t),Hr(s,e,t,n,i,r,2)):o===2&&vy(s,e,t,n,i,r):Hr(us(s),e,t,n,i,r,1);break}}}function py(s){let e=s.prev,t=s,n=s.next;if(Et(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Os(i,a,r,l,o,c,g.x,g.y)&&Et(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function my(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Et(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,x=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=ac(f,g,e,t,n),y=ac(x,m,e,t,n),v=s.prevZ,_=s.nextZ;for(;v&&v.z>=p&&_&&_.z<=y;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Os(a,u,l,h,c,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0||(v=v.prevZ,_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Os(a,u,l,h,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;v&&v.z>=p;){if(v.x>=f&&v.x<=x&&v.y>=g&&v.y<=m&&v!==i&&v!==o&&Os(a,u,l,h,c,d,v.x,v.y)&&Et(v.prev,v,v.next)>=0)return!1;v=v.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=x&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Os(a,u,l,h,c,d,_.x,_.y)&&Et(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function gy(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!va(i,r)&&jd(i,n,n.next,r)&&kr(i,r)&&kr(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),Vr(n),Vr(n.next),n=s=r),n=n.next}while(n!==s);return us(n)}function vy(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&Ty(o,a)){let l=Qd(o,a);o=us(o,o.next),l=us(l,l.next),Hr(o,e,t,n,i,r,0),Hr(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function xy(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=Jd(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(wy(c));for(i.sort(yy),r=0;r<i.length;r++)t=_y(i[r],t);return t}function yy(s,e){return s.x-e.x}function _y(s,e){let t=My(s,e);if(!t)return e;let n=Qd(t,s);return us(n,n.next),us(t,t.next)}function My(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Os(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),kr(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&by(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function by(s,e){return Et(s.prev,s,e.prev)<0&&Et(e.next,s,s.next)<0}function Sy(s,e,t,n){let i=s;do i.z===0&&(i.z=ac(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Ey(i)}function Ey(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function ac(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function wy(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Os(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function Ty(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!Ay(s,e)&&(kr(s,e)&&kr(e,s)&&Ry(s,e)&&(Et(s.prev,s,e.prev)||Et(s,e.prev,e))||va(s,e)&&Et(s.prev,s,s.next)>0&&Et(e.prev,e,e.next)>0)}function Et(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function va(s,e){return s.x===e.x&&s.y===e.y}function jd(s,e,t,n){let i=Co(Et(s,e,t)),r=Co(Et(s,e,n)),o=Co(Et(t,n,s)),a=Co(Et(t,n,e));return!!(i!==r&&o!==a||i===0&&Ro(s,t,e)||r===0&&Ro(s,n,e)||o===0&&Ro(t,s,n)||a===0&&Ro(t,e,n))}function Ro(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Co(s){return s>0?1:s<0?-1:0}function Ay(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&jd(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function kr(s,e){return Et(s.prev,s,s.next)<0?Et(s,e,s.next)>=0&&Et(s,s.prev,e)>=0:Et(s,e,s.prev)<0||Et(s,s.next,e)<0}function Ry(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function Qd(s,e){let t=new lc(s.i,s.x,s.y),n=new lc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function yd(s,e,t,n){let i=new lc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function Vr(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function lc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function Cy(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Ii=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];_d(e),Md(n,e);let o=e.length;t.forEach(_d);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,Md(n,t[l]);let a=fy.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function _d(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function Md(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var na=class s extends rt{constructor(e=new cs([new re(.5,.5),new re(-.5,.5),new re(-.5,-.5),new re(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Ke(i,3)),this.setAttribute("uv",new Ke(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,x=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:Py,v,_=!1,E,w,R,L;p&&(v=p.getSpacedPoints(u),_=!0,d=!1,E=p.computeFrenetFrames(u,!1),w=new C,R=new C,L=new C),d||(m=0,f=0,g=0,x=0);let S=a.extractPoints(c),T=S.shape,U=S.holes;if(!Ii.isClockWise(T)){T=T.reverse();for(let P=0,ae=U.length;P<ae;P++){let H=U[P];Ii.isClockWise(H)&&(U[P]=H.reverse())}}let ne=Ii.triangulateShape(T,U),I=T;for(let P=0,ae=U.length;P<ae;P++){let H=U[P];T=T.concat(H)}function O(P,ae,H){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ae,H)}let X=T.length,se=ne.length;function Z(P,ae,H){let te,$,fe,xe=P.x-ae.x,b=P.y-ae.y,M=H.x-P.x,N=H.y-P.y,q=xe*xe+b*b,Y=xe*N-b*M;if(Math.abs(Y)>Number.EPSILON){let J=Math.sqrt(q),Te=Math.sqrt(M*M+N*N),ye=ae.x-b/J,Se=ae.y+xe/J,Ae=H.x-N/Te,Be=H.y+M/Te,he=((Ae-ye)*N-(Be-Se)*M)/(xe*N-b*M);te=ye+xe*he-P.x,$=Se+b*he-P.y;let je=te*te+$*$;if(je<=2)return new re(te,$);fe=Math.sqrt(je/2)}else{let J=!1;xe>Number.EPSILON?M>Number.EPSILON&&(J=!0):xe<-Number.EPSILON?M<-Number.EPSILON&&(J=!0):Math.sign(b)===Math.sign(N)&&(J=!0),J?(te=-b,$=xe,fe=Math.sqrt(q)):(te=xe,$=b,fe=Math.sqrt(q/2))}return new re(te/fe,$/fe)}let Q=[];for(let P=0,ae=I.length,H=ae-1,te=P+1;P<ae;P++,H++,te++)H===ae&&(H=0),te===ae&&(te=0),Q[P]=Z(I[P],I[H],I[te]);let j=[],pe,me=Q.concat();for(let P=0,ae=U.length;P<ae;P++){let H=U[P];pe=[];for(let te=0,$=H.length,fe=$-1,xe=te+1;te<$;te++,fe++,xe++)fe===$&&(fe=0),xe===$&&(xe=0),pe[te]=Z(H[te],H[fe],H[xe]);j.push(pe),me=me.concat(pe)}for(let P=0;P<m;P++){let ae=P/m,H=f*Math.cos(ae*Math.PI/2),te=g*Math.sin(ae*Math.PI/2)+x;for(let $=0,fe=I.length;$<fe;$++){let xe=O(I[$],Q[$],te);be(xe.x,xe.y,-H)}for(let $=0,fe=U.length;$<fe;$++){let xe=U[$];pe=j[$];for(let b=0,M=xe.length;b<M;b++){let N=O(xe[b],pe[b],te);be(N.x,N.y,-H)}}}let ee=g+x;for(let P=0;P<X;P++){let ae=d?O(T[P],me[P],ee):T[P];_?(R.copy(E.normals[0]).multiplyScalar(ae.x),w.copy(E.binormals[0]).multiplyScalar(ae.y),L.copy(v[0]).add(R).add(w),be(L.x,L.y,L.z)):be(ae.x,ae.y,0)}for(let P=1;P<=u;P++)for(let ae=0;ae<X;ae++){let H=d?O(T[ae],me[ae],ee):T[ae];_?(R.copy(E.normals[P]).multiplyScalar(H.x),w.copy(E.binormals[P]).multiplyScalar(H.y),L.copy(v[P]).add(R).add(w),be(L.x,L.y,L.z)):be(H.x,H.y,h/u*P)}for(let P=m-1;P>=0;P--){let ae=P/m,H=f*Math.cos(ae*Math.PI/2),te=g*Math.sin(ae*Math.PI/2)+x;for(let $=0,fe=I.length;$<fe;$++){let xe=O(I[$],Q[$],te);be(xe.x,xe.y,h+H)}for(let $=0,fe=U.length;$<fe;$++){let xe=U[$];pe=j[$];for(let b=0,M=xe.length;b<M;b++){let N=O(xe[b],pe[b],te);_?be(N.x,N.y+v[u-1].y,v[u-1].x+H):be(N.x,N.y,h+H)}}}ue(),Re();function ue(){let P=i.length/3;if(d){let ae=0,H=X*ae;for(let te=0;te<se;te++){let $=ne[te];Pe($[2]+H,$[1]+H,$[0]+H)}ae=u+m*2,H=X*ae;for(let te=0;te<se;te++){let $=ne[te];Pe($[0]+H,$[1]+H,$[2]+H)}}else{for(let ae=0;ae<se;ae++){let H=ne[ae];Pe(H[2],H[1],H[0])}for(let ae=0;ae<se;ae++){let H=ne[ae];Pe(H[0]+X*u,H[1]+X*u,H[2]+X*u)}}n.addGroup(P,i.length/3-P,0)}function Re(){let P=i.length/3,ae=0;Ce(I,ae),ae+=I.length;for(let H=0,te=U.length;H<te;H++){let $=U[H];Ce($,ae),ae+=$.length}n.addGroup(P,i.length/3-P,1)}function Ce(P,ae){let H=P.length;for(;--H>=0;){let te=H,$=H-1;$<0&&($=P.length-1);for(let fe=0,xe=u+m*2;fe<xe;fe++){let b=X*fe,M=X*(fe+1),N=ae+te+b,q=ae+$+b,Y=ae+$+M,J=ae+te+M;ie(N,q,Y,J)}}}function be(P,ae,H){l.push(P),l.push(ae),l.push(H)}function Pe(P,ae,H){oe(P),oe(ae),oe(H);let te=i.length/3,$=y.generateTopUV(n,i,te-3,te-2,te-1);Me($[0]),Me($[1]),Me($[2])}function ie(P,ae,H,te){oe(P),oe(ae),oe(te),oe(ae),oe(H),oe(te);let $=i.length/3,fe=y.generateSideWallUV(n,i,$-6,$-3,$-2,$-1);Me(fe[0]),Me(fe[1]),Me(fe[3]),Me(fe[1]),Me(fe[2]),Me(fe[3])}function oe(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Me(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return Iy(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new rc[i.type]().fromJSON(i)),new s(n,e.options)}},Py={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new re(r,o),new re(a,l),new re(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],x=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new re(o,1-l),new re(c,1-h),new re(d,1-g),new re(x,1-p)]:[new re(a,1-l),new re(u,1-h),new re(f,1-g),new re(m,1-p)]}};function Iy(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var Qs=class s extends ta{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var ia=class s extends rt{constructor(e=new cs([new re(0,.5),new re(-.5,-.5),new re(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Ke(i,3)),this.setAttribute("normal",new Ke(r,3)),this.setAttribute("uv",new Ke(o,2));function c(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Ii.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Ii.isClockWise(y)===!0&&(g[m]=y.reverse())}let x=Ii.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=x.length;m<p;m++){let y=x[m],v=y[0]+h,_=y[1]+h,E=y[2]+h;n.push(v,_,E),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return Ly(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function Ly(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var sa=class s extends rt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new C,d=new C,f=[],g=[],x=[],m=[];for(let p=0;p<=n;p++){let y=[],v=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let E=0;E<=t;E++){let w=E/t;h.x=-e*Math.cos(i+w*r)*Math.sin(o+v*a),h.y=e*Math.cos(o+v*a),h.z=e*Math.sin(i+w*r)*Math.sin(o+v*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),x.push(d.x,d.y,d.z),m.push(w+_,1-v),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let v=u[p][y+1],_=u[p][y],E=u[p+1][y],w=u[p+1][y+1];(p!==0||o>0)&&f.push(v,_,w),(p!==n-1||l<Math.PI)&&f.push(_,E,w)}this.setIndex(f),this.setAttribute("position",new Ke(g,3)),this.setAttribute("normal",new Ke(x,3)),this.setAttribute("uv",new Ke(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},ra=class s extends ta{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},hs=class s extends rt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new C,h=new C,d=new C;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let x=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(x),h.y=(e+t*Math.cos(m))*Math.sin(x),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(x),u.y=e*Math.sin(x),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let x=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(x,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Ke(a,3)),this.setAttribute("normal",new Ke(l,3)),this.setAttribute("uv",new Ke(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var oa=class extends it{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Ft=class extends bn{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new He(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new He(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Hd,this.normalScale=new re(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Ot=class extends Ft{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new re(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Vt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new He(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new He(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new He(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function Po(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function Dy(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Ny(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function bd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function ef(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Fi=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},cc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:ph,endingEnd:ph}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case mh:r=e,a=2*t-n;break;case gh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mh:o=e,l=2*n-t;break;case gh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),x=g*g,m=x*g,p=-d*m+2*d*x-d*g,y=(1+d)*m+(-1.5-2*d)*x+(-.5+d)*g+1,v=(-1-f)*m+(1.5+f)*x+.5*g,_=f*m-f*x;for(let E=0;E!==a;++E)r[E]=p*o[u+E]+y*o[c+E]+v*o[l+E]+_*o[h+E];return r}},uc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},hc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Ln=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Po(t,this.TimeBufferType),this.values=Po(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Po(e.times,Array),values:Po(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new uc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new cc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ws:t=this.InterpolantFactoryMethodDiscrete;break;case rs:t=this.InterpolantFactoryMethodLinear;break;case tl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ws;case this.InterpolantFactoryMethodLinear:return rs;case this.InterpolantFactoryMethodSmooth:return tl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&Dy(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===tl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let x=t[h+g];if(x!==t[d+g]||x!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Ln.prototype.TimeBufferType=Float32Array;Ln.prototype.ValueBufferType=Float32Array;Ln.prototype.DefaultInterpolation=rs;var Oi=class extends Ln{};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Ws;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var aa=class extends Ln{};aa.prototype.ValueTypeName="color";var mi=class extends Ln{};mi.prototype.ValueTypeName="number";var dc=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Mn.slerpFlat(r,0,o,c-a,o,c,l);return r}},jn=class extends Ln{InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}};jn.prototype.ValueTypeName="quaternion";jn.prototype.DefaultInterpolation=rs;jn.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends Ln{};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Ws;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var gi=class extends Ln{};gi.prototype.ValueTypeName="vector";var la=class{constructor(e,t=-1,n,i=kp){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=Rn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(Fy(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Ln.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=Ny(l);l=bd(l,1,u),c=bd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new mi(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,x){if(f.length!==0){let m=[],p=[];ef(f,m,p,g),m.length!==0&&x.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let x=0;x<d[g].morphTargets.length;x++)f[d[g].morphTargets[x]]=-1;for(let x in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let v=d[g];m.push(v.time),p.push(v.morphTarget===x?1:0)}i.push(new mi(".morphTargetInfluence["+x+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(gi,f+".position",d,"pos",i),n(jn,f+".quaternion",d,"rot",i),n(gi,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function Uy(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return mi;case"vector":case"vector2":case"vector3":case"vector4":return gi;case"color":return aa;case"quaternion":return jn;case"bool":case"boolean":return Oi;case"string":return Bi}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Fy(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=Uy(s.type);if(s.times===void 0){let t=[],n=[];ef(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var Ri={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},Gr=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},Oy=new Gr,Wn=class{constructor(e){this.manager=e!==void 0?e:Oy,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Wn.DEFAULT_MATERIAL_NAME="__DEFAULT";var hi={},fc=class extends Error{constructor(e,t){super(e),this.response=t}},zi=class extends Wn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=Ri.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(hi[e]!==void 0){hi[e].push({onLoad:t,onProgress:n,onError:i});return}hi[e]=[],hi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=hi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,x=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:v,value:_})=>{if(v)p.close();else{x+=_.byteLength;let E=new ProgressEvent("progress",{lengthComputable:g,loaded:x,total:f});for(let w=0,R=u.length;w<R;w++){let L=u[w];L.onProgress&&L.onProgress(E)}p.enqueue(_),y()}})}}});return new Response(m)}else throw new fc(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{Ri.add(e,c);let u=hi[e];delete hi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=hi[e];if(u===void 0)throw this.manager.itemError(e),c;delete hi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var pc=class extends Wn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Pr("img");function l(){u(),Ri.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var er=class extends Wn{constructor(e){super(e)}load(e,t,n,i){let r=new tn,o=new pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},tr=class extends ft{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new He(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},ca=class extends tr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.groundColor=new He(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pl=new Je,Sd=new C,Ed=new C,Wr=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new re(512,512),this.map=null,this.mapPass=null,this.matrix=new Je,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Lr,this._frameExtents=new re(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Sd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Sd),Ed.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Ed),t.updateMatrixWorld(),Pl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},mc=class extends Wr{constructor(){super(new Pt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=Xs*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},nr=class extends tr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new mc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},wd=new Je,_r=new C,Il=new C,gc=class extends Wr{constructor(){super(new Pt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new re(4,2),this._viewportCount=6,this._viewports=[new ot(2,1,1,1),new ot(0,1,1,1),new ot(3,1,1,1),new ot(1,1,1,1),new ot(3,0,1,1),new ot(1,0,1,1)],this._cubeDirections=[new C(1,0,0),new C(-1,0,0),new C(0,0,1),new C(0,0,-1),new C(0,1,0),new C(0,-1,0)],this._cubeUps=[new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,1,0),new C(0,0,1),new C(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),_r.setFromMatrixPosition(e.matrixWorld),n.position.copy(_r),Il.copy(n.position),Il.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Il),n.updateMatrixWorld(),i.makeTranslation(-_r.x,-_r.y,-_r.z),wd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(wd)}},vi=class extends tr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new gc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vc=class extends Wr{constructor(){super(new Ni(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ds=class extends tr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(ft.DEFAULT_UP),this.updateMatrix(),this.target=new ft,this.shadow=new vc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Hi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},ua=class extends rt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var ha=class extends Wn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=Ri.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return Ri.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),Ri.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});Ri.add(e,l),r.manager.itemStart(e)}};var da=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Td(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=Td();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function Td(){return(typeof performance>"u"?Date:performance).now()}var Lc="\\[\\]\\.:\\/",By=new RegExp("["+Lc+"]","g"),Dc="[^"+Lc+"]",zy="[^"+Lc.replace("\\.","")+"]",Hy=/((?:WC+[\/:])*)/.source.replace("WC",Dc),ky=/(WCOD+)?/.source.replace("WCOD",zy),Vy=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Dc),Gy=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Dc),Wy=new RegExp("^"+Hy+ky+Vy+Gy+"$"),Xy=["material","materials","bones","map"],xc=class{constructor(e,t,n){let i=n||yt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},yt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(By,"")}static parseTrackName(e){let t=Wy.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);Xy.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};yt.Composite=xc;yt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};yt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};yt.prototype.GetterByBindingType=[yt.prototype._getValue_direct,yt.prototype._getValue_array,yt.prototype._getValue_arrayElement,yt.prototype._getValue_toArray];yt.prototype.SetterByBindingTypeAndVersioning=[[yt.prototype._setValue_direct,yt.prototype._setValue_direct_setNeedsUpdate,yt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_array,yt.prototype._setValue_array_setNeedsUpdate,yt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_arrayElement,yt.prototype._setValue_arrayElement_setNeedsUpdate,yt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[yt.prototype._setValue_fromArray,yt.prototype._setValue_fromArray_setNeedsUpdate,yt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var y_=new Float32Array(1);var ki=class{constructor(e,t,n=0,i=1/0){this.ray=new Gn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Ir,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return yc(e,this,n,t),n.sort(Ad),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)yc(e[i],this,n,t);return n.sort(Ad),n}};function Ad(s,e){return s.distance-e.distance}function yc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)yc(i[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:_c}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=_c);function rr(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,v=a.length;y<v;y++){let _=a[y],E=s.attributes[_];l[_]=new tt(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized);let w=s.morphAttributes[_];w&&(c[_]=new tt(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized))}let f=e*.5,g=Math.log10(1/e),x=Math.pow(10,g),m=f*x;for(let y=0;y<r;y++){let v=n?n.getX(y):y,_="";for(let E=0,w=a.length;E<w;E++){let R=a[E],L=s.getAttribute(R),S=L.itemSize;for(let T=0;T<S;T++)_+=`${~~(L[h[T]](v)*x+m)},`}if(_ in t)u.push(t[_]);else{for(let E=0,w=a.length;E<w;E++){let R=a[E],L=s.getAttribute(R),S=s.morphAttributes[R],T=L.itemSize,U=l[R],G=c[R];for(let ne=0;ne<T;ne++){let I=h[ne],O=d[ne];if(U[O](o,L[I](v)),S)for(let X=0,se=S.length;X<se;X++)G[X][O](o,S[X][I](v))}}t[_]=o,u.push(o),o++}}let p=s.clone();for(let y in s.attributes){let v=l[y];if(p.setAttribute(y,new tt(v.array.slice(0,o*v.itemSize),v.itemSize,v.normalized)),y in c)for(let _=0;_<c[y].length;_++){let E=c[y][_];p.morphAttributes[y][_]=new tt(E.array.slice(0,o*E.itemSize),E.itemSize,E.normalized)}}return p.setIndex(u),p}function Nc(s,e){if(e===Bd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===qr||e===pa){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===qr)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var xa=class extends Wn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new kc(t)}),this.register(function(t){return new $c(t)}),this.register(function(t){return new Jc(t)}),this.register(function(t){return new jc(t)}),this.register(function(t){return new Gc(t)}),this.register(function(t){return new Wc(t)}),this.register(function(t){return new Xc(t)}),this.register(function(t){return new qc(t)}),this.register(function(t){return new Hc(t)}),this.register(function(t){return new Yc(t)}),this.register(function(t){return new Vc(t)}),this.register(function(t){return new Kc(t)}),this.register(function(t){return new Zc(t)}),this.register(function(t){return new Bc(t)}),this.register(function(t){return new Qc(t)}),this.register(function(t){return new eu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Hi.extractUrlBase(e);o=Hi.resolveURL(c,this.path)}else o=Hi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new zi(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===of){try{o[ct.KHR_BINARY_GLTF]=new tu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ct.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new lu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ct.KHR_MATERIALS_UNLIT:o[h]=new zc;break;case ct.KHR_DRACO_MESH_COMPRESSION:o[h]=new nu(r,this.dracoLoader);break;case ct.KHR_TEXTURE_TRANSFORM:o[h]=new iu;break;case ct.KHR_MESH_QUANTIZATION:o[h]=new su;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function qy(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ct={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},Bc=class{constructor(e){this.parser=e,this.name=ct.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new He(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],wt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ds(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new vi(u),c.distance=h;break;case"spot":c=new nr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,Gi(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},zc=class{constructor(){this.name=ct.KHR_MATERIALS_UNLIT}getMaterialType(){return Wt}extendParams(e,t,n){let i=[];e.color=new He(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],wt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,mt))}return Promise.all(i)}},Hc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},kc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new re(a,a)}return Promise.all(r)}},Vc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},Gc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new He(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],wt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,mt)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},Wc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},Xc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new He().setRGB(a[0],a[1],a[2],wt),Promise.all(r)}},qc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},Yc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new He().setRGB(a[0],a[1],a[2],wt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,mt)),Promise.all(r)}},Zc=class{constructor(e){this.parser=e,this.name=ct.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},Kc=class{constructor(e){this.parser=e,this.name=ct.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Ot}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},$c=class{constructor(e){this.parser=e,this.name=ct.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},Jc=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},jc=class{constructor(e){this.parser=e,this.name=ct.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},Qc=class{constructor(e){this.name=ct.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},eu=class{constructor(e){this.name=ct.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Nn.TRIANGLES&&c.mode!==Nn.TRIANGLE_STRIP&&c.mode!==Nn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let x=new Je,m=new C,p=new Mn,y=new C(1,1,1),v=new cn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),v.setMatrixAt(_,x.compose(m,p,y));for(let _ in l)if(_==="_COLOR_0"){let E=l[_];v.instanceColor=new Yt(E.array,E.itemSize,E.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);ft.prototype.copy.call(v,g),this.parser.assignFinalMaterial(v),f.push(v)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},of="glTF",Yr=12,tf={JSON:1313821514,BIN:5130562},tu=class{constructor(e){this.name=ct.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,Yr),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==of)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-Yr,r=new DataView(e,Yr),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===tf.JSON){let c=new Uint8Array(e,Yr+o,a);this.content=n.decode(c)}else if(l===tf.BIN){let c=Yr+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},nu=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ct.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=ou[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=ou[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=or[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let x=f.attributes[g],m=l[g];m!==void 0&&(x.normalized=m)}h(f)},a,c,wt,d)})})}},iu=class{constructor(){this.name=ct.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},su=class{constructor(){this.name=ct.KHR_MESH_QUANTIZATION}},ya=class extends Fi{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,x=g-c,m=-2*f+3*d,p=f-d,y=1-m,v=p-d+h;for(let _=0;_!==a;_++){let E=o[x+_+a],w=o[x+_+l]*u,R=o[g+_+a],L=o[g+_]*u;r[_]=y*E+v*w+m*R+p*L}return r}},Yy=new Mn,ru=class extends ya{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return Yy.fromArray(r).normalize().toArray(r),r}},Nn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},or={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},nf={9728:kt,9729:Nt,9984:Lo,9985:Tc,9986:Mr,9987:Li},sf={33071:_n,33648:Cr,10497:pi},Uc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},ou={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},Vi={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},Zy={CUBICSPLINE:void 0,LINEAR:rs,STEP:Ws},Fc={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function Ky(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Ft({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Cn})),s.DefaultMaterial}function fs(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function Gi(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function $y(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function Jy(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function jy(s){let e,t=s.extensions&&s.extensions[ct.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+Oc(t.attributes):e=s.indices+":"+Oc(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+Oc(s.targets[n]);return e}function Oc(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function au(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function Qy(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var e_=new Je,lu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new qy,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new er(this.options.manager):this.textureLoader=new ha(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new zi(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return fs(r,a,i),Gi(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ct.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Hi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Uc[i.type],a=or[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new tt(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Uc[i.type],c=or[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,x,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,v=t.cache.get(y);v||(x=new c(a,p*f,i.count*f/u),v=new Ur(x,f/u),t.cache.add(y,v)),m=new Fr(v,l,d%f/u,g)}else a===null?x=new c(i.count*l):x=new c(a,d,i.count*l),m=new tt(x,l,g);if(i.sparse!==void 0){let p=Uc.SCALAR,y=or[i.sparse.indices.componentType],v=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,E=new y(o[1],v,i.sparse.count*p),w=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new tt(m.array.slice(),m.itemSize,m.normalized));for(let R=0,L=E.length;R<L;R++){let S=E[R];if(m.setX(S,w[R*l]),l>=2&&m.setY(S,w[R*l+1]),l>=3&&m.setZ(S,w[R*l+2]),l>=4&&m.setW(S,w[R*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=nf[d.magFilter]||Nt,u.minFilter=nf[d.minFilter]||Li,u.wrapS=sf[d.wrapS]||pi,u.wrapT=sf[d.wrapT]||pi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(x){let m=new tn(x);m.needsUpdate=!0,d(m)}),t.load(Hi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||Qy(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ct.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ct.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ct.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Br,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Ui,bn.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Ft}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ct.KHR_MATERIALS_UNLIT]){let h=i[ct.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new He(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],wt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,mt)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=Kt);let u=r.alphaMode||Fc.OPAQUE;if(u===Fc.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===Fc.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==Wt&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new re(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==Wt&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==Wt){let h=r.emissiveFactor;a.emissive=new He().setRGB(h[0],h[1],h[2],wt)}return r.emissiveTexture!==void 0&&o!==Wt&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,mt)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),Gi(h,r),t.associations.set(h,{materials:e}),r.extensions&&fs(i,h,r),h})}createUniqueName(e){let t=yt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ct.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return rf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=jy(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ct.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=rf(new rt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?Ky(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let x=u[f],m=o[f],p,y=c[f];if(m.mode===Nn.TRIANGLES||m.mode===Nn.TRIANGLE_STRIP||m.mode===Nn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new Yo(x,y):new Ge(x,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Nn.TRIANGLE_STRIP?p.geometry=Nc(p.geometry,pa):m.mode===Nn.TRIANGLE_FAN&&(p.geometry=Nc(p.geometry,qr));else if(m.mode===Nn.LINES)p=new as(x,y);else if(m.mode===Nn.LINE_STRIP)p=new $s(x,y);else if(m.mode===Nn.LINE_LOOP)p=new Ko(x,y);else if(m.mode===Nn.POINTS)p=new Pn(x,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&Jy(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),Gi(p,r),m.extensions&&fs(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&fs(i,h[0],r),h[0];let d=new Ut;r.extensions&&fs(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new Pt(qe.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Ni(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),Gi(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new Je;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new Zo(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],x=f.target,m=x.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;x.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(x))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],x=h[3],m=h[4],p=[];for(let y=0,v=d.length;y<v;y++){let _=d[y],E=f[y],w=g[y],R=x[y],L=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let S=n._createAnimationTracks(_,E,w,R,L);if(S)for(let T=0;T<S.length;T++)p.push(S[T])}return new la(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,e_)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new Or:c.length>1?u=new Ut:c.length===1?u=c[0]:u=new ft,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),Gi(u,r),r.extensions&&fs(n,u,r),r.matrix!==void 0){let h=new Je;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Ut;n.name&&(r.name=i.createUniqueName(n.name)),Gi(r,n),n.extensions&&fs(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof bn||d instanceof tn)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];Vi[r.path]===Vi.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(Vi[r.path]){case Vi.weights:c=mi;break;case Vi.rotation:c=jn;break;case Vi.position:case Vi.scale:c=gi;break;default:switch(n.itemSize){case 1:c=mi;break;case 2:case 3:default:c=gi;break}break}let u=i.interpolation!==void 0?Zy[i.interpolation]:rs,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+Vi[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=au(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof jn?ru:ya;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function t_(s,e,t){let n=e.attributes,i=new dn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new C(l[0],l[1],l[2]),new C(c[0],c[1],c[2])),a.normalized){let u=au(or[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new C,l=new C;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let x=au(or[d.componentType]);l.multiplyScalar(x)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new nn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function rf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=ou[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return ut.workingColorSpace!==wt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${ut.workingColorSpace}" not supported.`),Gi(s,e),t_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?$y(s,e.targets,t):s})}var cu=new WeakMap,_a=class extends Wn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new zi(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,mt).catch(n)}decodeDracoFile(e,t,n,i,r=wt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(cu.has(e)){let l=cu.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,u)=>{i._callbacks[r]={resolve:c,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),cu.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new rt;e.index&&t.setIndex(new tt(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let i=e.attributes[n],r=i.name,o=i.array,a=i.itemSize,l=new tt(o,a);r==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),t.setAttribute(r,l)}return t}_assignVertexColorSpace(e,t){if(t!==mt)return;let n=new He;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i).convertSRGBToLinear(),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new zi(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=n_.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function n_(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),g=f.attributes.map(x=>x.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,g=a.GetEncodedGeometryType(l);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let x={index:null,attributes:[]};for(let m in u){let p=self[h[m]],y,v;if(c.useUniqueIDs)v=u[m],y=a.GetAttributeByUniqueId(d,v);else{if(v=a.GetAttributeId(d,o[u[m]]),v===-1)continue;y=a.GetAttribute(d,v)}let _=i(o,a,d,m,p,y);m==="color"&&(_.vertexColorSpace=c.vertexColorSpace),x.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(x.index=n(o,a,d)),o.destroy(d),x}function n(o,a,l){let u=l.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,u,h){let d=h.num_components(),g=l.num_points()*d,x=g*u.BYTES_PER_ELEMENT,m=r(o,u),p=o._malloc(x);a.GetAttributeDataArrayForAllPoints(l,h,m,x,p);let y=new u(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:c,array:y,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var Ma={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var un=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},i_=new Ni(-1,1,1,-1,0,1),uu=class extends rt{constructor(){super(),this.setAttribute("position",new Ke([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ke([0,2,0,0,2,0],2))}},s_=new uu,ei=class{constructor(e){this._mesh=new Ge(s_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,i_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var ar=class extends un{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof it?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=Dn.clone(e.uniforms),this.material=new it({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ei(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Zr=class extends un{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},ba=class extends un{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Sa=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new re);this._width=n.width,this._height=n.height,t=new Gt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:ln}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new ar(Ma),this.copyPass.material.blending=Jn,this.clock=new da}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}Zr!==void 0&&(o instanceof Zr?n=!0:o instanceof ba&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new re);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Ea=class extends un{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new He}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var af={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new He(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			vec3 luma = vec3( 0.299, 0.587, 0.114 );

			float v = dot( texel.xyz, luma );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var lr=class s extends un{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new re(e.x,e.y):new re(256,256),this.clearColor=new He(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new Gt(r,o,{type:ln}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new Gt(r,o,{type:ln});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new Gt(r,o,{type:ln});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=af;this.highPassUniforms=Dn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new it({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new re(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1),new C(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=Ma;this.copyUniforms=Dn.clone(u.uniforms),this.blendMaterial=new it({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:ss,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new He,this.oldClearAlpha=1,this.basic=new Wt,this.fsQuad=new ei(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new re(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new it({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new re(.5,.5)},direction:{value:new re(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}getCompositeMaterial(e){return new it({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}};lr.BlurDirectionX=new re(1,0);lr.BlurDirectionY=new re(0,1);var lf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
	
		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = OptimizedCineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var wa=class extends un{constructor(){super();let e=lf;this.uniforms=Dn.clone(e.uniforms),this.material=new oa({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ei(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},ut.getTransfer(this._outputColorSpace)===vt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===bc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Sc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ec?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Xr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===wc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var cf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new re(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`
		precision highp float;

		uniform sampler2D tDiffuse;

		uniform vec2 resolution;

		varying vec2 vUv;

		// FXAA 3.11 implementation by NVIDIA, ported to WebGL by Agost Biro (biro@archilogic.com)

		//----------------------------------------------------------------------------------
		// File:        es3-keplerFXAAassetsshaders/FXAA_DefaultES.frag
		// SDK Version: v3.00
		// Email:       gameworks@nvidia.com
		// Site:        http://developer.nvidia.com/
		//
		// Copyright (c) 2014-2015, NVIDIA CORPORATION. All rights reserved.
		//
		// Redistribution and use in source and binary forms, with or without
		// modification, are permitted provided that the following conditions
		// are met:
		//  * Redistributions of source code must retain the above copyright
		//    notice, this list of conditions and the following disclaimer.
		//  * Redistributions in binary form must reproduce the above copyright
		//    notice, this list of conditions and the following disclaimer in the
		//    documentation and/or other materials provided with the distribution.
		//  * Neither the name of NVIDIA CORPORATION nor the names of its
		//    contributors may be used to endorse or promote products derived
		//    from this software without specific prior written permission.
		//
		// THIS SOFTWARE IS PROVIDED BY THE COPYRIGHT HOLDERS ''AS IS'' AND ANY
		// EXPRESS OR IMPLIED WARRANTIES, INCLUDING, BUT NOT LIMITED TO, THE
		// IMPLIED WARRANTIES OF MERCHANTABILITY AND FITNESS FOR A PARTICULAR
		// PURPOSE ARE DISCLAIMED.  IN NO EVENT SHALL THE COPYRIGHT OWNER OR
		// CONTRIBUTORS BE LIABLE FOR ANY DIRECT, INDIRECT, INCIDENTAL, SPECIAL,
		// EXEMPLARY, OR CONSEQUENTIAL DAMAGES (INCLUDING, BUT NOT LIMITED TO,
		// PROCUREMENT OF SUBSTITUTE GOODS OR SERVICES; LOSS OF USE, DATA, OR
		// PROFITS; OR BUSINESS INTERRUPTION) HOWEVER CAUSED AND ON ANY THEORY
		// OF LIABILITY, WHETHER IN CONTRACT, STRICT LIABILITY, OR TORT
		// (INCLUDING NEGLIGENCE OR OTHERWISE) ARISING IN ANY WAY OUT OF THE USE
		// OF THIS SOFTWARE, EVEN IF ADVISED OF THE POSSIBILITY OF SUCH DAMAGE.
		//
		//----------------------------------------------------------------------------------

		#ifndef FXAA_DISCARD
			//
			// Only valid for PC OpenGL currently.
			// Probably will not work when FXAA_GREEN_AS_LUMA = 1.
			//
			// 1 = Use discard on pixels which don't need AA.
			//     For APIs which enable concurrent TEX+ROP from same surface.
			// 0 = Return unchanged color on pixels which don't need AA.
			//
			#define FXAA_DISCARD 0
		#endif

		/*--------------------------------------------------------------------------*/
		#define FxaaTexTop(t, p) texture2D(t, p, -100.0)
		#define FxaaTexOff(t, p, o, r) texture2D(t, p + (o * r), -100.0)
		/*--------------------------------------------------------------------------*/

		#define NUM_SAMPLES 5

		// assumes colors have premultipliedAlpha, so that the calculated color contrast is scaled by alpha
		float contrast( vec4 a, vec4 b ) {
			vec4 diff = abs( a - b );
			return max( max( max( diff.r, diff.g ), diff.b ), diff.a );
		}

		/*============================================================================

									FXAA3 QUALITY - PC

		============================================================================*/

		/*--------------------------------------------------------------------------*/
		vec4 FxaaPixelShader(
			vec2 posM,
			sampler2D tex,
			vec2 fxaaQualityRcpFrame,
			float fxaaQualityEdgeThreshold,
			float fxaaQualityinvEdgeThreshold
		) {
			vec4 rgbaM = FxaaTexTop(tex, posM);
			vec4 rgbaS = FxaaTexOff(tex, posM, vec2( 0.0, 1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaE = FxaaTexOff(tex, posM, vec2( 1.0, 0.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaN = FxaaTexOff(tex, posM, vec2( 0.0,-1.0), fxaaQualityRcpFrame.xy);
			vec4 rgbaW = FxaaTexOff(tex, posM, vec2(-1.0, 0.0), fxaaQualityRcpFrame.xy);
			// . S .
			// W M E
			// . N .

			bool earlyExit = max( max( max(
					contrast( rgbaM, rgbaN ),
					contrast( rgbaM, rgbaS ) ),
					contrast( rgbaM, rgbaE ) ),
					contrast( rgbaM, rgbaW ) )
					< fxaaQualityEdgeThreshold;
			// . 0 .
			// 0 0 0
			// . 0 .

			#if (FXAA_DISCARD == 1)
				if(earlyExit) FxaaDiscard;
			#else
				if(earlyExit) return rgbaM;
			#endif

			float contrastN = contrast( rgbaM, rgbaN );
			float contrastS = contrast( rgbaM, rgbaS );
			float contrastE = contrast( rgbaM, rgbaE );
			float contrastW = contrast( rgbaM, rgbaW );

			float relativeVContrast = ( contrastN + contrastS ) - ( contrastE + contrastW );
			relativeVContrast *= fxaaQualityinvEdgeThreshold;

			bool horzSpan = relativeVContrast > 0.;
			// . 1 .
			// 0 0 0
			// . 1 .

			// 45 deg edge detection and corners of objects, aka V/H contrast is too similar
			if( abs( relativeVContrast ) < .3 ) {
				// locate the edge
				vec2 dirToEdge;
				dirToEdge.x = contrastE > contrastW ? 1. : -1.;
				dirToEdge.y = contrastS > contrastN ? 1. : -1.;
				// . 2 .      . 1 .
				// 1 0 2  ~=  0 0 1
				// . 1 .      . 0 .

				// tap 2 pixels and see which ones are "outside" the edge, to
				// determine if the edge is vertical or horizontal

				vec4 rgbaAlongH = FxaaTexOff(tex, posM, vec2( dirToEdge.x, -dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongH = contrast( rgbaM, rgbaAlongH );
				// . 1 .
				// 0 0 1
				// . 0 H

				vec4 rgbaAlongV = FxaaTexOff(tex, posM, vec2( -dirToEdge.x, dirToEdge.y ), fxaaQualityRcpFrame.xy);
				float matchAlongV = contrast( rgbaM, rgbaAlongV );
				// V 1 .
				// 0 0 1
				// . 0 .

				relativeVContrast = matchAlongV - matchAlongH;
				relativeVContrast *= fxaaQualityinvEdgeThreshold;

				if( abs( relativeVContrast ) < .3 ) { // 45 deg edge
					// 1 1 .
					// 0 0 1
					// . 0 1

					// do a simple blur
					return mix(
						rgbaM,
						(rgbaN + rgbaS + rgbaE + rgbaW) * .25,
						.4
					);
				}

				horzSpan = relativeVContrast > 0.;
			}

			if(!horzSpan) rgbaN = rgbaW;
			if(!horzSpan) rgbaS = rgbaE;
			// . 0 .      1
			// 1 0 1  ->  0
			// . 0 .      1

			bool pairN = contrast( rgbaM, rgbaN ) > contrast( rgbaM, rgbaS );
			if(!pairN) rgbaN = rgbaS;

			vec2 offNP;
			offNP.x = (!horzSpan) ? 0.0 : fxaaQualityRcpFrame.x;
			offNP.y = ( horzSpan) ? 0.0 : fxaaQualityRcpFrame.y;

			bool doneN = false;
			bool doneP = false;

			float nDist = 0.;
			float pDist = 0.;

			vec2 posN = posM;
			vec2 posP = posM;

			int iterationsUsed = 0;
			int iterationsUsedN = 0;
			int iterationsUsedP = 0;
			for( int i = 0; i < NUM_SAMPLES; i++ ) {
				iterationsUsed = i;

				float increment = float(i + 1);

				if(!doneN) {
					nDist += increment;
					posN = posM + offNP * nDist;
					vec4 rgbaEndN = FxaaTexTop(tex, posN.xy);
					doneN = contrast( rgbaEndN, rgbaM ) > contrast( rgbaEndN, rgbaN );
					iterationsUsedN = i;
				}

				if(!doneP) {
					pDist += increment;
					posP = posM - offNP * pDist;
					vec4 rgbaEndP = FxaaTexTop(tex, posP.xy);
					doneP = contrast( rgbaEndP, rgbaM ) > contrast( rgbaEndP, rgbaN );
					iterationsUsedP = i;
				}

				if(doneN || doneP) break;
			}


			if ( !doneP && !doneN ) return rgbaM; // failed to find end of edge

			float dist = min(
				doneN ? float( iterationsUsedN ) / float( NUM_SAMPLES - 1 ) : 1.,
				doneP ? float( iterationsUsedP ) / float( NUM_SAMPLES - 1 ) : 1.
			);

			// hacky way of reduces blurriness of mostly diagonal edges
			// but reduces AA quality
			dist = pow(dist, .5);

			dist = 1. - dist;

			return mix(
				rgbaM,
				rgbaN,
				dist * .5
			);
		}

		void main() {
			const float edgeDetectionQuality = .2;
			const float invEdgeDetectionQuality = 1. / edgeDetectionQuality;

			gl_FragColor = FxaaPixelShader(
				vUv,
				tDiffuse,
				resolution,
				edgeDetectionQuality, // [0,1] contrast needed, otherwise early discard
				invEdgeDetectionQuality
			);

		}
	`};function uf({own:s,uniforms:e,environment:t}){let n=s(new Ot({color:7638943,roughness:.68,metalness:0,transmission:0,thickness:.91,ior:1.31,attenuationColor:11123140,attenuationDistance:1.8,clearcoat:0,envMap:t,envMapIntensity:.72,depthWrite:!0,fog:!1}));return n.extensions={...n.extensions,derivatives:!0},n.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
        attribute float aEnergy;attribute vec3 aSurface;attribute vec4 aSeat,aSeatRotation;
        varying vec3 vMasonrySurface,vMasonryPosition,vMasonryChamber,vMasonryFace,vMasonryLocalNormal;
        varying vec3 vBondedIce;varying float vMasonrySeed,vMasonryEnergy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vMasonrySurface=aSurface;vMasonryPosition=position;vMasonryLocalNormal=normal;
        vMasonrySeed=aSeat.w;vMasonryEnergy=aEnergy;
        vec4 masonryPosition=vec4(position,1.);vec3 masonryNormal=normal;
        #ifdef USE_INSTANCING
          masonryPosition=instanceMatrix*masonryPosition;
          mat3 masonryInstance=mat3(instanceMatrix);
          vec3 masonryScale=vec3(length(masonryInstance[0]),length(masonryInstance[1]),length(masonryInstance[2]));
          vMasonryPosition=position*masonryScale;
          vMasonryLocalNormal=normal/masonryScale;
          masonryNormal/=masonryScale*masonryScale;
          masonryNormal=masonryInstance*masonryNormal;
        #endif
        // Rotate a point into its original place in the seated shell. The two
        // sides of a fault can now move separately and retain matching edges.
        vec3 bondTurn=2.*cross(aSeatRotation.xyz,vMasonryPosition);
        vBondedIce=aSeat.xyz+vMasonryPosition+aSeatRotation.w*bondTurn+cross(aSeatRotation.xyz,bondTurn);
        vMasonryChamber=masonryPosition.xyz;vMasonryFace=normalize(masonryNormal);`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
        uniform sampler2D uSnowColor,uSnowNormal,uCutRelief;
        uniform float uTime,uSplit,uFade,uEntranceLight;uniform vec3 uAir,uSunDirection;
        varying vec3 vMasonrySurface,vMasonryPosition,vMasonryChamber,vMasonryFace,vMasonryLocalNormal;
        uniform vec3 uFaultOrigin,uFaultAcross,uFaultUp;uniform vec2 uFaultWave;
        varying vec3 vBondedIce;varying float vMasonrySeed,vMasonryEnergy;
        float masonryCleavage(float y) {
          return y*.27+.32*(abs(y-.38)-.38)-.21*(abs(y+.22)-.22)
            +.34*(abs(y+.77)-.77)-.20*(abs(y-1.16)-1.16);
        }
        float masonryHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float masonryNoise(vec2 p){
          vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(masonryHash(i),masonryHash(i+vec2(1,0)),f.x),
            mix(masonryHash(i+vec2(0,1)),masonryHash(i+vec2(1,1)),f.x),f.y);
        }
        float masonryFilteredNoise(vec2 p){
          float footprint=max(length(dFdx(p)),length(dFdy(p)));
          return mix(masonryNoise(p),.5,smoothstep(.30,1.1,footprint));
        }
        float masonrySnowAt(vec3 p,vec3 weights){
          return dot(vec3(texture2D(uSnowColor,p.yz).r,texture2D(uSnowColor,p.xz).r,
            texture2D(uSnowColor,p.xy).r),weights);
        }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec3 masonryFace=normalize(vMasonryFace);
        // The carved geometry supplies metres, including each block's scale.
        // Keep that texture frame attached to the stone throughout its flight.
        vec3 masonryP=vMasonryPosition+vec3(vMasonrySeed*1.7,vMasonrySeed*.9,vMasonrySeed*1.3);
        vec3 masonryWeights=pow(abs(normalize(vMasonryLocalNormal)),vec3(6.));
        masonryWeights/=max(dot(masonryWeights,vec3(1.)),.001);
        // Triplanar snow follows every carved face without the stretched
        // stripes of one diagonal UV projection. Mipmaps filter the fine pits.
        float masonrySnow=mix(masonrySnowAt(masonryP*.48,masonryWeights),
          masonrySnowAt(masonryP*1.74+vec3(.23,.51,.79),masonryWeights),.32);
        vec3 cutUv=masonryP*.44+vec3(.19,.53,.28);
        float cutFace=dot(vec3(texture2D(uCutRelief,cutUv.yz).r,texture2D(uCutRelief,cutUv.xz).r,
          texture2D(uCutRelief,cutUv.xy).r),masonryWeights);
        vec2 masonryUv=masonryP.xy*.71+masonryP.zy*.43;
        float masonryCloud=masonryFilteredNoise(masonryUv*2.8+masonryNoise(masonryUv*.72)*1.1);
        vec3 masonryEdge=abs(vMasonrySurface)*2.;
        float masonryCorner=max(min(masonryEdge.x,masonryEdge.y),
          max(min(masonryEdge.x,masonryEdge.z),min(masonryEdge.y,masonryEdge.z)));
        float masonryRime=smoothstep(.78,1.03,masonryCorner+masonryFilteredNoise(masonryUv*12.)*.055);
        float masonryPowder=clamp(.12+masonrySnow*.38+max(masonryFace.y,0.)*.35
          +masonryRime*.15+masonryCloud*.12,0.,.95);
        float masonryThin=smoothstep(.85,1.,masonryCorner);
        float masonryGrain=masonryFilteredNoise(masonryUv*42.);
        float compactIce=smoothstep(.29,.61,masonryCloud)*smoothstep(.28,.63,1.-masonrySnow);
        float rime=clamp(masonryPowder*.70+masonryRime*.19-compactIce*.32,0.,1.);
        roughnessFactor=mix(.30,.84,rime)-compactIce*.095+masonryGrain*.04;
        diffuseColor.rgb=mix(vec3(.034,.086,.126),vec3(.59,.72,.77),rime*rime);
        diffuseColor.rgb*=.68+vMasonrySeed*.10+masonrySnow*.34+masonryCloud*.11;
        diffuseColor.rgb*=.57+cutFace*.88+masonryGrain*.08;
        vec2 veinUv=masonryUv*2.6;
        float veinDistance=abs(masonryNoise(veinUv)-.5);
        float veinWidth=max(fwidth(veinDistance)*.8,.0018);
        float masonryVein=(1.-smoothstep(veinWidth,veinWidth*2.8,veinDistance))
          *smoothstep(.62,.84,masonryNoise(veinUv*.71+vMasonrySeed));
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.55,.71,.76),masonryVein*.22);
        float lamina=masonryP.y*9.+masonryNoise(masonryUv*1.5)*2.8+vMasonrySeed*15.;
        float layer=exp(-abs(sin(lamina))*15.)*compactIce;
        diffuseColor.rgb+=vec3(.035,.068,.08)*layer;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 masonryDx=dFdx(-vViewPosition),masonryDy=dFdy(-vViewPosition);
        // Read the photographed surface slopes instead of differentiating
        // the triplanar blend weights, which drew radial bands on the vault.
        vec3 snowX=mix(texture2D(uSnowNormal,masonryP.yz*.48).xyz,
          texture2D(uSnowNormal,masonryP.yz*1.74+vec2(.51,.79)).xyz,.34)*2.-1.;
        vec3 snowY=mix(texture2D(uSnowNormal,masonryP.xz*.48).xyz,
          texture2D(uSnowNormal,masonryP.xz*1.74+vec2(.23,.79)).xyz,.34)*2.-1.;
        vec3 snowZ=mix(texture2D(uSnowNormal,masonryP.xy*.48).xyz,
          texture2D(uSnowNormal,masonryP.xy*1.74+vec2(.23,.51)).xyz,.34)*2.-1.;
        vec3 masonrySlope=(vec3(0.,snowX.xy/max(snowX.z,.35))*masonryWeights.x
          +vec3(snowY.x,0.,snowY.y)/max(snowY.z,.35)*masonryWeights.y
          +vec3(snowZ.xy/max(snowZ.z,.35),0.)*masonryWeights.z)*.24;
        float masonryRelief=cutFace*.118+masonryFilteredNoise(masonryUv*14.)*.0075
          +masonryFilteredNoise(masonryUv*45.)*.0015;
        float reliefX=dot(masonrySlope,dFdx(vMasonryPosition))+dFdx(masonryRelief);
        float reliefY=dot(masonrySlope,dFdy(vMasonryPosition))+dFdy(masonryRelief);
        vec3 masonryRx=cross(masonryDy,normal),masonryRy=cross(normal,masonryDx);
        float masonryDet=dot(masonryDx,masonryRx);
        vec3 masonryGradient=sign(masonryDet)*(reliefX*masonryRx+reliefY*masonryRy);
        normal=normalize(max(abs(masonryDet),.000001)*normal-masonryGradient);`).replace("#include <aomap_fragment>",`#include <aomap_fragment>
        float masonryJoint=(1.-smoothstep(-.50,-.30,vMasonrySurface.y))
          *(1.-smoothstep(.015,.22,uSplit))*(1.-clamp(vMasonryEnergy,0.,1.)*.75);
        reflectedLight.indirectDiffuse*=1.-masonryJoint*.48;
        reflectedLight.indirectSpecular*=1.-masonryJoint*.30;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        vec3 chamberLight=vec3(0.,3.35,.4)-vMasonryChamber;
        float chamberDistance=dot(chamberLight,chamberLight);
        float throughIce=pow(max(dot(-masonryFace,normalize(chamberLight)),0.),1.6);
        float lamp=9./(2.+chamberDistance)*uEntranceLight;
        vec3 eye=inverseTransformDirection(normalize(vViewPosition),viewMatrix);
        float grazing=1.-clamp(dot(masonryFace,eye),0.,1.);
        float cutTransmission=(.08+.92*masonryThin)*(.65+.42*cutFace)*(1.-masonryPowder*.47);
        // Beer absorption in compact ice. Long optical paths retain blue-green
        // light; shallow chipped lips acquire the pale colour of the source.
        float pathLength=mix(1.52,.11,clamp(masonryThin*.80+compactIce*.13+grazing*.12,0.,1.));
        vec3 absorption=exp(-vec3(2.25,.79,.36)*pathLength);
        float backlit=pow(max(dot(-eye,uSunDirection),0.),2.)*smoothstep(-.44,.54,dot(masonryFace,uSunDirection));
        float scatter=throughIce*lamp*(cutTransmission+.045*compactIce)
          +backlit*(.035+.91*masonryThin)*(.16+grazing*grazing*.94);
        totalEmissiveRadiance+=absorption*vec3(.86,1.12,1.28)*scatter;
        // Fresh undersides see the cold light that rises with the first quartz.
        // Its footprint falls off with distance as the separated stones peel.
        float exposure=clamp(vMasonryEnergy*.56+smoothstep(.03,.38,uSplit),0.,1.);
        vec3 toQuartz=vec3(0.,3.5+uSplit*7.1,0.)-vMasonryChamber;
        float bounce=max(dot(masonryFace,normalize(toQuartz)),0.)*6./(3.+dot(toQuartz,toQuartz));
        totalEmissiveRadiance+=vec3(.22,.65,.86)*bounce*exposure*(.65+.35*cutFace);
        // Trapped air catches a travelling pressure front along intersecting
        // cleavage planes. Only material near the contact point transmits it.
        if(uFaultWave.y>.004){
          vec3 delta=vBondedIce-uFaultOrigin;
          float distanceToTouch=length(delta);
          vec2 faultUv=vec2(dot(delta,uFaultAcross),dot(delta,uFaultUp));
          float bedDepth=dot(delta,cross(uFaultAcross,uFaultUp));
          float y=faultUv.y;
          float splinter=(masonryNoise(vec2(y*16.+3.82,y*2.73+8.1))-.5)*.049;
          float x=faultUv.x+bedDepth*.24+(cutFace-.5)*.068+splinter;
          float spine=abs(x-masonryCleavage(y));
          float forkA=abs(x-masonryCleavage(.24)-(y-.24)*1.17)+max(.24-y,0.)+max(y-1.13,0.);
          float forkB=abs(x-masonryCleavage(-.18)+(y+.18)*.91)+max(y+.18,0.)+max(-1.38-y,0.);
          float forkC=abs(x-masonryCleavage(.82)+(y-.82)*.72)+max(.82-y,0.)+max(y-1.51,0.);
          float vein=min(spine,min(forkA,min(forkB,forkC))*1.58);
          float aa=clamp(fwidth(x)+fwidth(y)*.45,.003,.043);
          float filament=1.-smoothstep(.006,.013+aa*.79,vein);
          float scatterHalo=exp2(-vein*21.);
          float front=uFaultWave.x-distanceToTouch;
          float reached=smoothstep(-.015,.21,front)*(1.-smoothstep(1.62,2.8,distanceToTouch));
          float tip=exp2(-abs(front-.13)*6.3);
          vec3 trappedLight=mix(vec3(.23,.69,.94),vec3(1.58,2.20,2.46),tip);
          totalEmissiveRadiance+=trappedLight*(filament*1.10+scatterHalo*.21)
            *reached*uFaultWave.y*(.69+masonryThin*.31);
        }`).replace("#include <transmission_fragment>",st.transmission_fragment.replace("material.transmission = transmission;","material.transmission=transmission*(1.-masonryPowder*.80);").replace("material.thickness = thickness;","material.thickness=thickness*(1.18-masonryThin*.72);")).replace("#include <opaque_fragment>",`
        outgoingLight=mix(outgoingLight,uAir,uFade);
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"lab-glacial-masonry-v9",n}var hf=`
  #include <common>
  #include <shadowmap_pars_vertex>
`,df=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
`,ff=s=>({...Dn.clone(Le.lights),...s}),Wi=qe.clamp,fn=qe.smoothstep,Ta=4.2,Aa=.46;function r_({group:s,own:e,phone:t}){let i=t?14:28,r=4*i,o=Array.from({length:4},()=>new ot(0,0,0,-100)),a=new Float32Array(4),l=new ra(1),c=e(new ua);c.setAttribute("position",l.getAttribute("position")),c.setAttribute("normal",l.getAttribute("normal")),l.dispose();let u=new Float32Array(r*4),h=52881,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296);for(let v=0;v<r;v++)u.set([d(),d(),d(),Math.floor(v/i)],v*4);c.setAttribute("aChip",new Yt(u,4)),c.instanceCount=r;let f={value:0},g=e(new it({uniforms:{uTime:f,uOrigin:{value:o},uAngle:{value:a}},vertexShader:`
      attribute vec4 aChip;
      uniform float uTime,uAngle[4];uniform vec4 uOrigin[4];
      varying float glint,edge;
      void main(){
        int slot=int(aChip.w+.1);
        vec4 start=uOrigin[slot];float t=uTime-start.w;
        float life=.48+aChip.z*.55;
        if(t<0.||t>life){gl_Position=vec4(2.,2.,2.,1.);return;}
        float phi=uAngle[slot]+(aChip.x-.5)*2.9;
        vec3 outward=vec3(sin(phi),0.,cos(phi));
        vec3 velocity=outward*(.26+aChip.y*1.35);
        velocity.y=.40+aChip.z*1.46;
        float turn=aChip.y*13.+t*(3.+aChip.x*10.);
        mat2 spin=mat2(cos(turn),-sin(turn),sin(turn),cos(turn));
        vec3 splinter=position*vec3(.013,.035+aChip.z*.065,.022)*(.65+aChip.x);
        splinter.xz=spin*splinter.xz;splinter.xy=spin*splinter.xy;
        vec3 p=start.xyz+outward*(.08+.13*aChip.z)+velocity*t;
        p.y-=2.35*t*t;p+=splinter*(1.-smoothstep(life*.65,life,t));
        vec3 n=normal;n.xz=spin*n.xz;n.xy=spin*n.xy;
        vec3 toEye=normalize(cameraPosition-(modelMatrix*vec4(p,1.)).xyz);
        glint=pow(abs(dot(n,normalize(toEye+vec3(.27,.39,-.88)))),7.);
        edge=1.-abs(dot(n,toEye));
        gl_Position=projectionMatrix*modelViewMatrix*vec4(p,1.);
      }`,fragmentShader:`varying float glint,edge;void main(){
      gl_FragColor=vec4(mix(vec3(.17,.37,.45),vec3(.68,.88,.93),edge)+glint*vec3(2.6,2.4,2.05),1.);
    }`})),x=new Ge(c,g);x.name="Splinters shed from the ice joint",x.frustumCulled=!1,x.visible=!1,s.add(x);let m=0,p=-100,y=0;return{shed(v,_,E){o[m].set(v.x,v.y,v.z,_),a[m]=E,m=(m+1)%4,p=_,y++},update(v,_){f.value=v,x.visible=_&&v-p<1.04},get count(){return y}}}function o_(s,e,t,n=!1){if(e<=.2)return 0;let i=n?1.15+t*.22:.1+e*.65+t*.16,r=n?2.8:2.35;return 1-qe.smootherstep(s,i,i+r)}function pf({group:s,own:e,uniforms:t,noise:n,random:i,heightAt:r,environment:o,phone:a,mid:l}){let c=a?10:l?16:22,u=Aa,h=.83,d=1.46,f=7,g=(h+d)/2,x=1.07,m=new C(0,3.12,0),p=1.08,y=.77,v=3.9,_=3.74,E=.8,w=(Ee,Oe)=>(v-Oe)*Math.cos(Math.max(0,Ee)),R=(Ee,Oe)=>y+(Ee<0?Ee*_:(_-Oe)*Math.sin(Ee)),L=new C,S=new C,T=new C,U=new re,G=uf({own:e,environment:o,uniforms:{...t,uFaultOrigin:{value:L},uFaultAcross:{value:S},uFaultUp:{value:T},uFaultWave:{value:U}}}),ne=[-y/_,0,.22,.45,.71,1.03,Math.PI/2],I=[14,14,12,10,7,2].map((Ee,Oe)=>{let A=ne[Oe],F=ne[Oe+1],B=(A+F)/2;return{low:A,high:F,count:Ee,r:w(B,E/2),y:R(B,E/2)}}),O=I.length,X=O+1,se=I.length+2,Z=new Map;function Q(Ee,Oe=c,A=null,F=!1,B=null){let V=new sn(1,1,1,Oe,Oe,Oe),W=V.attributes.position,z=new Float32Array(W.count*3),K=new C,de=new C,Ie=new C,Ve=.055+Ee*.0017;for(let Ue=0;Ue<W.count;Ue++){K.fromBufferAttribute(W,Ue),de.copy(K).clampScalar(-.5+Ve,.5-Ve),Ie.copy(K).sub(de).normalize(),K.copy(de).addScaledVector(Ie,Ve);let ve=Ee*7.17,St=Ee*3.91,pt=(n(K.x*4.2+ve,K.y*3.8+K.z*2.9+St)-.5)*.017,rn=Math.pow(n(K.x*13.7+K.y*4.3+ve,K.z*12.1-K.y*6.7+St),3)*.021,ht=(n(K.x*31+K.z*11+ve,K.y*29+K.z*16+St)-.5)*.004,et=fn(Math.max(Math.abs(K.x),Math.abs(K.z)),.26,.5);if(K.addScaledVector(Ie,pt-rn*et+ht),K.x+=Math.sin(K.y*3.4+K.z*2.1+Ee)*.003,K.y+=Math.sin(K.x*5.6+K.z*4.1+Ee*2)*.003,z.set([K.x,K.y,K.z],Ue*3),A){let hn=qe.lerp(A.low,A.high,Wi(.5+K.y*.991,0,1)),lt=(.5-K.z)*E,dt=w(hn,lt),Jt=K.x*Math.PI*2/A.count*.989;if(K.set(Math.sin(Jt)*dt,R(hn,lt)-A.y,Math.cos(Jt)*dt-A.r),B){let gn=B.angle-u,On=K.x*B.scale.x*Math.cos(gn)+K.z*Math.sin(gn)+B.rest.x*Math.cos(u)-B.rest.z*Math.sin(u),Lt=h+.065,vn=1.12+x+Math.sqrt(Math.max(0,Lt**2-On**2)),Yn=p+R(A.low,lt),Ht=p+R(A.high,lt),Mi=Wi((K.y+B.rest.y-Yn)/(Ht-Yn),0,1);K.y+=Math.max(0,vn-Yn)*(1-Mi)}}else if(F){let hn=K.x*Math.PI/f*.975,lt=g+K.y*(d-h);K.set(Math.sin(hn)*lt,Math.cos(hn)*lt-g,K.z*1.94)}W.setXYZ(Ue,K.x,K.y,K.z)}V.deleteAttribute("normal"),V.deleteAttribute("uv"),V.setAttribute("aSurface",new tt(z,3));let Ye=rr(V,1e-5);return V.dispose(),Ye.computeVertexNormals(),Ye.computeBoundingSphere(),e(Ye)}let j=[];I.forEach(({r:Ee,y:Oe,count:A},F)=>{let B=F===I.length-1,V=Math.PI*2/A,W=z=>{let K=(z+A)%A;if(F<2&&K===0)return V/2-.329;if(F<2&&K===1)return .329-V/2;let de=(K-.5)*V,Ie=Math.abs(Math.atan2(Math.sin(de),Math.cos(de))),Ve=F===1?.46*fn(Ie,.36,1.6):0;return B?0:V*(Ve+(n(K*1.63,F*2.37)-.5)*.21)};for(let z=0;z<A;z++){let K=W(z),de=W(z+1),Ie=(z+(F<2?0:F%2?.47:.16))*V+u+(K+de)*.5;if(F<2&&z===0)continue;let Ve=i();j.push({rest:new C(Math.sin(Ie)*Ee,p+Oe,Math.cos(Ie)*Ee),angle:Ie+(i()-.5)*.008,pitch:(i()-.5)*.009,roll:(i()-.5)*.012,scale:new C(1+(de-K)/V,1,1),seed:Ve,row:F,crown:B,family:F,rowWeight:F/(I.length-1),hover:0,velocity:0,struckAt:-100,pickRadius:Math.max(.6,Math.PI*Ee/A),flight:new C(Math.sin(Ie)*(5+i()*3),3+F*.65+i()*2,Math.cos(Ie)*(5+i()*3))})}});for(let Ee of j){let Oe=Math.atan2(Math.sin(Ee.angle-u),Math.cos(Ee.angle-u));Ee.row===2&&Math.abs(Oe)<.61&&(Ee.family=se++,Z.set(Ee.family,Ee))}function pe(Ee,Oe,A,F,B,V=1.94,W=O){let K=i();j.push({rest:new C(Ee*Math.cos(u)+3.97*Math.sin(u),1.12+Oe,-Ee*Math.sin(u)+3.97*Math.cos(u)),angle:u,pitch:0,roll:A,scale:new C(F,B,V),seed:K,row:Oe<.85?0:1,family:W,rowWeight:.18,hover:0,velocity:0,struckAt:-100,pickRadius:.67,flight:new C(Math.sin(u)*6+Ee,2.5+Oe,Math.cos(u)*6)})}for(let Ee of[-g,g])pe(Ee,.26,0,d-h,.515),pe(Ee,.785,0,d-h,.52);for(let Ee=0;Ee<f;Ee++){let Oe=(Ee+.5)/f*Math.PI;pe(Math.cos(Oe)*g,x+Math.sin(Oe)*g,Oe-Math.PI/2,1,1,1,X)}let me=new cs,ee=d-.14;me.moveTo(-ee,0),me.lineTo(-ee,x),me.absarc(0,x,ee,Math.PI,0,!0),me.lineTo(ee,0),me.lineTo(h,0),me.lineTo(h,x),me.absarc(0,x,h,0,Math.PI,!1),me.lineTo(-h,0),me.closePath();let ue={uLamp:t.uEntranceLight,uCut:t.uCutRelief,uOpacity:{value:1}},Re=e(new it({uniforms:ue,transparent:!0,vertexShader:"varying vec3 vPassage;void main(){vPassage=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uCut;uniform float uLamp,uOpacity;varying vec3 vPassage;
      void main(){
        float atMouth=clamp(vPassage.z/2.87,0.,1.);
        float around=vPassage.y<1.07 ? (vPassage.x>0.?vPassage.y-1.07:3.68-vPassage.y)
          : .83*atan(vPassage.y-1.07,vPassage.x);
        vec2 uv=vec2(vPassage.z,around);
        float cut=texture2D(uCut,uv*.76).r;
        float rib=abs(fract(vPassage.z*1.11+cut*.075)-.5);
        float packed=.60+cut*.68;
        vec3 light=mix(vec3(.012,.029,.046),vec3(.068,.119,.15),atMouth*atMouth);
        float scatter=exp(-vPassage.z*.88)*(.45+.55*clamp(1.2-vPassage.y*.44,0.,1.));
        // A strip of the fissure reflects along the barrel. The ridge texture
        // breaks up the image as the far wall falls out of the line of sight.
        vec2 reflected=vec2(vPassage.z,(around-.82)*1.75);
        float ripple=(cut-.5)*.46+.11*sin(reflected.x*2.4);
        float glancing=exp(-abs(reflected.y+ripple-vPassage.z*.23)*4.3);
        light+=vec3(.76,.30,.085)*scatter*(.69+.73*glancing)*uLamp;
        gl_FragColor=vec4(light*packed*mix(.79,1.,smoothstep(.006,.065,rib)),uOpacity);
      }`})),Ce=new Ge(e(new na(me,{depth:2.87,steps:1,curveSegments:a?12:24,bevelEnabled:!0,bevelSegments:2,bevelSize:.025,bevelThickness:.025})),Re);Ce.name="Recessed ice entrance",Ce.rotation.y=u,Ce.position.set(Math.sin(u)*1.99,1.12,Math.cos(u)*1.99),Ce.castShadow=!0,Ce.receiveShadow=!0,s.add(Ce);let be=new cs;be.moveTo(-h,0),be.lineTo(-h,x),be.absarc(0,x,h,Math.PI,0,!0),be.lineTo(h,0),be.closePath();let Pe=e(new it({uniforms:ue,transparent:!0,vertexShader:"varying vec2 vWall;void main(){vWall=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uCut;uniform float uLamp,uOpacity;varying vec2 vWall;
      void main(){
        vec2 d=(vWall-vec2(.26,.62))*vec2(1.28,.9);
        float crystal=texture2D(uCut,vWall*.82).r;
        float crease=d.x+.16*d.y+.045*sin(d.y*10.)+(crystal-.5)*.1;
        float glow=exp(-abs(crease)*5.5-abs(d.y)*2.6)*(.65+crystal*.65);
        float filament=exp(-abs(crease)*67.-abs(d.y)*4.1);
        vec3 light=vec3(.026,.049,.061)*(.50+crystal)+vec3(2.1,.86,.22)*(glow+3.4*filament)*uLamp;
        gl_FragColor=vec4(light,uOpacity);
      }`})),ie=new Ge(e(new ia(be,a?12:24)),Pe);ie.name="Far wall inside the entrance",ie.rotation.y=u,ie.position.set(Math.sin(u)*1.98,1.12,Math.cos(u)*1.98),ie.receiveShadow=!0,s.add(ie);let oe=new vi(14807807,48,13,2);oe.position.set(0,3.35,.4),s.add(oe),e(oe.shadow);let Me=new vi(16764051,8,5,2);Me.position.set(Math.sin(u)*3.02,1.81,Math.cos(u)*3.02),s.add(Me),e(Me.shadow);let P=new ft,ae=[],H=0;for(let Ee=0;Ee<se;Ee++){let Oe=j.filter(de=>de.family===Ee),A=Z.get(Ee),F=A?A.row:Ee,B=Q(F,c,I[F],Ee===X,A);B.computeBoundingBox();let V=new Float32Array(Oe.length*4),W=new Float32Array(Oe.length*4),z=new Float32Array(Oe.length),K=new cn(B,G,Oe.length);K.name=`Sculpted frost course ${Ee+1}`,K.castShadow=!0,K.receiveShadow=!0,K.frustumCulled=!1,K.instanceMatrix.setUsage(ir),Oe.forEach((de,Ie)=>{de.mesh=K,de.instance=Ie,de.pull=new re,de.pullRight=new C,de.grip=0,de.gripVelocity=0,P.rotation.set(de.pitch,de.angle,de.roll,"YXZ"),de.seatedRotation=P.quaternion.clone(),de.rotation=P.quaternion.clone(),de.faultDistance=1/0,de.peelSide=Math.sign(de.rest.x*Math.cos(u)-de.rest.z*Math.sin(u))||1;let Ve=(1-Math.cos(de.angle-u))*.5;de.releaseDelay=.015+.13*(1-de.rowWeight)+Ve*.15+de.seed*.036,de.rest.toArray(V,Ie*4),V[Ie*4+3]=de.seed,de.seatedRotation.toArray(W,Ie*4)}),B.setAttribute("aSeat",new Yt(V,4)),B.setAttribute("aSeatRotation",new Yt(W,4)),B.setAttribute("aEnergy",new Yt(z,1).setUsage(ir)),H+=B.index.count/3*Oe.length,s.add(K),ae.push({mesh:K,members:Oe,energy:z})}let te=a?3:5,$=Q(7,a?8:14),fe=new cn($,G,te),xe=new Float32Array(te*4),b=new Float32Array(te*4);for(let Ee=0;Ee<te;Ee++){let Oe=(Ee%2?1:-1)*(1.55+i()*.55),A=6.8+i()*4.3,F=Math.sin(Oe)*A,B=Math.cos(Oe)*A;P.scale.set(.14+i()*.3,.08+i()*.14,.16+i()*.24),P.position.set(F,r(F,B)-P.scale.y*.12,B),P.rotation.set(i()*.7,i()*6.28,i()*.46,"YXZ"),P.updateMatrix(),fe.setMatrixAt(Ee,P.matrix),P.position.toArray(xe,Ee*4),xe[Ee*4+3]=i(),P.quaternion.toArray(b,Ee*4)}$.setAttribute("aSeat",new Yt(xe,4)),$.setAttribute("aSeatRotation",new Yt(b,4)),$.setAttribute("aEnergy",new Yt(new Float32Array(te),1)),fe.castShadow=!0,fe.receiveShadow=!0,fe.instanceMatrix.needsUpdate=!0,s.add(fe);let M=[new re(0,p)];for(let Ee=0;Ee<=32;Ee++){let Oe=qe.lerp(ne[0],Math.PI/2,Ee/32);M.push(new re(w(Oe,E+.13),p+R(Oe,E+.13)))}let N=new Ge(e(new Js(M,a?48:80)),e(new it({uniforms:t,depthWrite:!0,side:Cn,vertexShader:"varying vec3 vNormal,vView,vLocal;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vLocal=position;vNormal=normalMatrix*normal;vView=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`
      uniform float uSplit,uEntranceLight,uTime;uniform vec2 uDoorDirection;uniform sampler2D uCutRelief;
      varying vec3 vNormal,vView,vLocal;
      void main(){
        float fade=1.-smoothstep(.04,.20,uSplit);
        float grain=fract(sin(dot(gl_FragCoord.xy,vec2(12.9898,78.233)))*43758.5453);
        if(grain>fade)discard;
        float facing=max(dot(normalize(vNormal),normalize(vView)),0.);
        float height=smoothstep(1.2,3.6,vLocal.y);
        float crown=1.-smoothstep(4.3,5.85,vLocal.y);
        // HDR radiance survives the composer until the final tone map. Only
        // exposed seams bloom; the solid masonry still occludes this light.
        float turn=atan(vLocal.z,vLocal.x);
        vec2 iceUv=vec2(turn*.3183,vLocal.y*.32);
        float cut=texture2D(uCutRelief,iceUv).r;
        float seam=turn*2.0+vLocal.y*.98+(cut-.5)*1.65+sin(vLocal.y*1.4)*.32;
        float sheet=exp(-abs(sin(seam))*4.8);
        float reservoir=exp(-abs(vLocal.y-3.95+(cut-.5)*1.1)*1.12);
        float drift=.93+.07*sin(uTime*.71+seam);
        vec3 light=vec3(.18,.48,.71)*(.58+.42*facing)
          +vec3(.84,1.74,2.22)*reservoir
          +vec3(2.27,3.05,3.42)*sheet*drift*(.36+.64*reservoir);
        light*=mix(.53,1.,height)*mix(.65,1.,crown)*uEntranceLight;
        // The mouth is a real opening into the recessed barrel. A dark
        // surface painted over the light would read as a flat door panel.
        vec2 direction=uDoorDirection;
        float across=dot(vLocal.xz,vec2(direction.y,-direction.x));
        float along=dot(vLocal.xz,direction),archY=vLocal.y-2.17;
        if(along>0. && abs(across)<.84 && (archY<0. || across*across+archY*archY<.706))discard;
        gl_FragColor=vec4(light,1.);
      }`})));N.name="Luminous ice chamber with a shaded entrance",s.add(N);let q=new ki,Y=new re,J=new C,Te=new nn(m,3.8),ye=new nn,Se=new C,Ae=new C,Be=new C,he=j.map(()=>new C),je=new Map(j.map((Ee,Oe)=>[Ee,Oe])),Ze=new C,We=new C,Xe=new Mn,k=new C(0,1,0),_e=new C(1,0,0),we=0,De=0,Ne=0,le=0,D=0,ge=0,ce=-100,Fe=0,ke=0,Qe=null,ze=null,$e=new re,bt=new C,nt=new C(1,0,0),_t=new Ge(ae[0].mesh.geometry,G),Rt=new Je,En=[],Fn=r_({group:s,own:e,phone:a}),pn=null,At=NaN,mn=NaN,Ct=null;function zt(Ee,Oe,A){A.mesh.getMatrixAt(A.instance,Rt),bt.copy(Ee).sub(s.position).applyMatrix4(Rt.invert()),Fn.shed(Ae.copy(Ee).sub(s.position),Oe,A.angle)}function wn(Ee,Oe,A){if(Ze.copy(Ee).sub(he[je.get(Oe)]).applyQuaternion(Xe.copy(Oe.rotation).invert()).applyQuaternion(Oe.seatedRotation).add(Oe.rest),!(A-ce<.36&&L.distanceToSquared(Ze)<3.6)){ce=A,L.copy(Ze),We.copy(Ze).sub(m).normalize(),S.crossVectors(Math.abs(We.y)>.91?_e:k,We).normalize(),S.applyAxisAngle(We,(Oe.seed-.5)*1.18),T.crossVectors(We,S);for(let F of j)F.faultDistance=Math.max(0,F.rest.distanceTo(L)-F.pickRadius*.67)}}return{pick(Ee,Oe,A=!1){if(!Ee)return null;if(!A&&Oe===pn&&Ee.x===At&&Ee.y===mn)return Ct;Y.set(Ee.x,Ee.y),q.setFromCamera(Y,Oe);let F=1/0,B=null;for(let V=0;V<j.length;V++){let W=j[V];if(A){if(W.mesh.getMatrixAt(W.instance,Rt),_t.matrixWorld.multiplyMatrices(s.matrixWorld,Rt),_t.geometry=W.mesh.geometry,ye.copy(_t.geometry.boundingSphere).applyMatrix4(_t.matrixWorld),!q.ray.intersectsSphere(ye))continue;En.length=0,_t.raycast(q,En);for(let z of En)z.distance<F&&(F=z.distance,B={index:-1,block:V,point:z.point});continue}if(ye.center.copy(he[V]).add(s.position),ye.radius=W.pickRadius,q.ray.intersectSphere(ye,Se)){let z=Se.distanceToSquared(Oe.position);z<F&&(F=z,B={index:-1,block:V,point:Se.clone()})}}return A||(pn=Oe,At=Ee.x,mn=Ee.y,Ct=B),B},beginGrip(Ee,Oe){let A=j[Ee?.block];return!A||A.row===0||le>.15?!1:(Qe=ze=A,A.pullRight.copy(nt),$e.set(0,0),zt(Ee.point,Oe,A),!0)},moveGrip(Ee,Oe){$e.set(Wi(Ee*6,-2,2),Wi(Oe*5,-1,1.65))},endGrip(Ee){Qe&&(Qe.mesh.getMatrixAt(Qe.instance,Rt),Ae.copy(bt).applyMatrix4(Rt),Qe.grip>.35&&Fn.shed(Ae,Ee,Qe.angle),Qe=null)},strike(Ee,Oe){Ae.copy(Ee).sub(s.position),t.uProbe.value.set(Ae.x,Ae.y,Ae.z,Oe);let A=0,F=1/0;for(let B=0;B<j.length;B++){let V=he[B].distanceToSquared(Ae);V<3.2&&(j[B].struckAt=Oe),V<F&&(A=B,F=V)}le<.62&&wn(Ae,j[A],Oe)},update({cp:Ee,time:Oe,arrivalTime:A=Oe,camera:F,pointer:B,paused:V}){let W=V?0:Wi(Oe-we,0,.05);we=Oe,le=fn(Ee,.14,.9),Ce.visible=Ee<.7,ie.visible=Ce.visible,N.visible=le<.2,ue.uOpacity.value=1-fn(le,.12,.58);let z=Ee<.76,K=!1;Qe&&z&&!V?(J.copy(Qe.rest),K=!0,t.uProbe.value.set(J.x,J.y,J.z,Oe)):B&&z&&!V&&(Y.set(B.x,B.y),q.setFromCamera(Y,F),Te.center.copy(m).add(s.position),K=!!q.ray.intersectSphere(Te,J),K&&(J.sub(s.position),t.uProbe.value.set(J.x,J.y,J.z,Oe))),D=Wi(A/Ta,0,1);let de=1-fn(Ee,.04,.38);De=0,Ne=0,ge=0,ke=0,nt.setFromMatrixColumn(F.matrixWorld,0),Fn.update(Oe,Ee<.75);let Ie=Oe-ce;if(!V){let Ue=K&&ce>=0&&J.distanceToSquared(L)<6.8?.49:0;Fe+=(Ue-Fe)*(1-Math.exp(-W*(Ue?5:2.7)))}U.x=Math.min(2.82,Math.max(0,Ie)*5.6),U.y=Math.max(Fe,1-fn(Ie,.52,1.85))*(1-fn(le,.18,.62));let Ve=0;for(let Ue of ae)Ue.members.forEach((ve,St)=>{let pt=Qe===ve;if(pt||ve.grip!==0||ve.gripVelocity!==0){let Pu=pt?1:0,Ya=ve.grip-Pu,Za=pt?14:6.8,Ka=pt?10:12,Iu=Ka*W,Lu=Math.exp(-Za*W),Du=Math.sin(Iu),Nu=Math.cos(Iu),Uu=(ve.gripVelocity+Za*Ya)/Ka,Fu=Ya*Nu+Uu*Du;ve.grip=Pu+Fu*Lu,ve.gripVelocity=Lu*(Ka*(Uu*Nu-Ya*Du)-Za*Fu),!pt&&Math.abs(ve.grip)+Math.abs(ve.gripVelocity)<.002&&(ve.grip=ve.gripVelocity=0),pt&&ve.pull.lerp($e,1-Math.exp(-W*16))}let rn=K?J.distanceToSquared(ve.rest):1e3,ht=Math.exp(-rn*.22)*(ve.row===0?0:1)*(1-le),et=5.2,hn=Math.exp(-et*W),lt=ve.hover-ht,dt=(ve.velocity+et*lt)*W;ve.hover=ht+(lt+dt)*hn,ve.velocity=(ve.velocity-et*dt)*hn,ve.hover>.045&&De++;let Jt=Wi((le-ve.releaseDelay)/(1-ve.releaseDelay),0,1),gn=fn(Jt,0,1),On=Math.sin(Math.PI*Jt)*(.14+ve.rowWeight*.48),Lt=ve.row<3?0:ve.rowWeight*.005*(.5+.5*Math.sin(Oe*.42+ve.seed*6.28)),vn=Math.exp(-Math.max(0,Oe-ve.struckAt)*3.6),Yn=Ie-ve.faultDistance/5.6,Ht=ve.row===0?0:fn(Yn,0,.12)*(1-fn(Yn,.13,.66))*(1-fn(ve.faultDistance,.35,2.7))*(1-le);Ht>.04&&ke++;let Mi=ve.hover*(.48+ve.rowWeight*1.27)+Lt+(ve.row>0?vn*(.2+ve.rowWeight*.25):0)+Ht*.27,Yi=o_(A,ve.row===0?0:ve.rowWeight,ve.seed,ve.crown)*de,ii=Wi((ve.rowWeight-.2)/.8,0,1),qa=Math.pow(ii,1.15)*(ve.crown?2.1:1.46)*Yi,tp=ii*.26*Yi;ge=Math.max(ge,qa),Be.copy(ve.rest).addScaledVector(ve.flight,gn);let Cu=ve.hover*(.26+ve.rowWeight*.22)+tp+Ht*.2;Be.x+=Math.sin(ve.angle)*Cu+Math.cos(ve.angle)*On*ve.peelSide,Be.z+=Math.cos(ve.angle)*Cu-Math.sin(ve.angle)*On*ve.peelSide,Be.y+=Mi+qa+On*.56;let si=ve.grip*(1-le);Ne=Math.max(Ne,Mi+qa+si*(.8+ve.pull.y)),Be.addScaledVector(ve.pullRight,si*ve.pull.x),Be.x+=Math.sin(ve.angle)*si*.8,Be.z+=Math.cos(ve.angle)*si*.8,Be.y+=si*(.8+ve.pull.y),P.position.copy(Be),P.rotation.set(ve.pitch+ve.hover*((ve.seed-.5)*.68+ii*.18)+gn*(ve.seed-.5)*1.8+Yi*ii*(ve.seed-.5)*.48+On*.56+Ht*.11+si*.21,ve.angle+ve.hover*(ve.seed-.5)*.48+gn*(ve.seed-.5)*2.4+Yi*ii*(ve.seed-.5)*.4+si*ve.pull.x*.18,ve.roll+ve.hover*(ve.seed-.5)*.58+gn*(ve.seed-.5)*1.2+Yi*ii*(ve.seed-.5)*.36-On*ve.peelSide*.35-si*ve.pull.x*.16,"YXZ"),ve.rotation.copy(P.quaternion),P.scale.copy(ve.scale),P.updateMatrix(),Ue.mesh.setMatrixAt(St,P.matrix),Ue.energy[St]=ve.hover+vn+Math.max(0,si)*.55,Ve=Math.max(Ve,ve.hover+vn),he[je.get(ve)].copy(Be)}),Ue.mesh.instanceMatrix.needsUpdate=!0,Ue.mesh.geometry.attributes.aEnergy.needsUpdate=!0;t.uIceEnergy.value=Ve;let Ye=.54+(1-fn(A,.6,Ta))*.46*de;t.uEntranceLight.value=(Ye+Ve*.95+fn(le,0,.18)*.45)*(1-fn(le,.12,.65)),oe.intensity=48*t.uEntranceLight.value,Me.intensity=5.8*t.uEntranceLight.value,pn=null},diagnostics:()=>({iceBlocks:j.length,iceTriangles:H,blockVariants:se,blockDivisions:c,debris:te,courses:I.length,crownStones:2,archStones:f,hovered:De,maxLift:+Ne.toFixed(3),split:+le.toFixed(3),arrival:+D.toFixed(3),arrivalLift:+ge.toFixed(3),faultBrightness:+U.y.toFixed(3),reactingStones:ke,grip:{held:Qe!==null,block:ze?je.get(ze):-1,amount:+(ze?.grip??0).toFixed(3),pull:ze?.pull.toArray()??[0,0],flakes:Fn.count},interiorLight:+t.uEntranceLight.value.toFixed(3)})}}var mf=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,ti=new re(.94,-.34).normalize(),ps=`
  const vec2 windDirection=vec2(${ti.x.toFixed(6)},${ti.y.toFixed(6)});
  float gustAt(vec2 ground,vec2 front){
    float offset=(dot(ground,windDirection)-front.y)*.20;
    return front.x*exp(-offset*offset)*(1.-smoothstep(16.,30.,length(ground)));
  }
`;function a_({parent:s,own:e,uniforms:t,heightAt:n,phone:i,mid:r}){let o=[[-11.6,5.35,8.2,1.04],[2.6,6.1,9.1,.92],[-12.4,-4.4,11.6,.8],[4.3,-3.8,10,1.04],[-8.9,10.3,8.6,.76],[-15.7,-8.3,9.7,.92]],a=i?4:r?5:o.length,l=i?12:18,c=4,u=[],h=[],d=[];for(let m=0;m<a;m++){let[p,y,v,_]=o[m];for(let E=0;E<2;E++){let w=u.length/3,R=m*1.78+E*.83;for(let L=0;L<=l;L++){let S=L/l,U=Math.sin(S*Math.PI*(1.2+E*.5)+R)*.32+(E-.5)*(.2+S*.97),G=p+ti.x*S*v-ti.y*U,ne=y+ti.y*S*v+ti.x*U,I=n(G,ne);for(let O=0;O<=c;O++){let X=O/c;if(u.push(G,I+.018,ne),h.push(S,X,R,_),L<l&&O<c){let se=w+L*(c+1)+O,Z=se+c+1;d.push(se,Z,se+1,se+1,Z,Z+1)}}}}}let f=e(new rt);f.setAttribute("position",new Ke(u,3)),f.setAttribute("aFlow",new Ke(h,4)),f.setIndex(d);let g=e(new it({uniforms:t,transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,vertexShader:`
      ${ps}
      uniform float uTime;uniform vec2 uGust;attribute vec4 aFlow;
      varying vec4 vFlow;varying vec3 vWorld;
      void main(){
        float t=aFlow.x,h=aFlow.y,seed=aFlow.z;
        float gust=gustAt(position.xz,uGust);
        float billow=.5+.5*sin(t*8.-uTime*.78+seed);
        float canopy=sin(3.14159*t)*(.55+.45*billow);
        vec3 p=position;
        p.y+=h*aFlow.w*(.07+canopy*(.36+1.13*gust));
        p.xz+=windDirection*h*canopy*(.29+.58*gust);
        vec4 world=modelMatrix*vec4(p,1.);
        vFlow=vec4(t,h,seed,gust);vWorld=world.xyz;
        gl_Position=projectionMatrix*viewMatrix*world;
      }`,fragmentShader:`
      ${ps}
      uniform float uTime,uFade;uniform vec3 uSunDirection;
      varying vec4 vFlow;varying vec3 vWorld;
      float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
      float noise(vec2 p){
        vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(hash(i),hash(i+vec2(1,0)),f.x),mix(hash(i+vec2(0,1)),hash(i+vec2(1)),f.x),f.y);
      }
      void main(){
        float t=vFlow.x,h=vFlow.y,seed=vFlow.z,gust=vFlow.w;
        vec2 eddy=vec2(dot(vWorld.xz,windDirection)*.72-uTime*.70+seed,h*2.2+seed);
        float curl=noise(eddy*.58);
        float vapor=noise(eddy+vec2(curl*1.2,-curl*.70))*.70+
          noise(eddy*vec2(2.7,2.1)+curl+vec2(-uTime*.16,0.))*.30;
        float edge=smoothstep(0.,.17,t)*(1.-smoothstep(.58,1.,t));
        float skirt=smoothstep(0.,.13,h)*(1.-smoothstep(.16,.92,h+(curl-.5)*.34));
        float breeze=.5+.5*sin(uTime*.35+seed*1.7);
        float opacity=edge*skirt*smoothstep(.25,.75,vapor)*(.07+.19*breeze*breeze+gust*.73)*(1.-uFade);
        vec3 eyes=normalize(cameraPosition-vWorld);
        float scatter=pow(clamp(dot(-eyes,uSunDirection)*.5+.5,0.,1.),2.);
        // The fine upper lip of the rolling powder catches forward light
        // while the thicker snow below it retains the shade of the basin.
        float lipOffset=(h-.48-(curl-.5)*.48)/.19;
        float lip=exp(-lipOffset*lipOffset);
        float rim=lip*scatter*smoothstep(.34,.68,vapor);
        vec3 powder=mix(vec3(.39,.58,.83),vec3(1.28,1.19,.98),scatter);
        powder+=vec3(1.18,1.01,.73)*rim*(.49+gust);
        opacity+=edge*lip*rim*(.11+gust*.23)*(1.-uFade);
        gl_FragColor=vec4(powder*(.9+vapor*.34+gust*.23),opacity);
      }`})),x=new Ge(f,g);return x.name="Blowing snow along the lee of the banks",x.frustumCulled=!1,s.add(x),a}function gf({parent:s,own:e,uniforms:t,heightAt:n,random:i,phone:r,mid:o}){let a=r?420:o?820:1400,l=new Float32Array(a*3),c=new Float32Array(a),u=new Float32Array(a),h=new Float32Array(a*2);for(let m=0;m<a;m++){let p=i()*Math.PI*2,y=4+Math.pow(i(),.75)*12,v=Math.sin(p)*y,_=Math.cos(p)*y;if(m<a*.76){let E=n(v,_);l.set([v,E+.026+i()*.09,_],m*3),h[m*2]=n(v+ti.x*1.6,_+ti.y*1.6)-E,h[m*2+1]=n(v+ti.x*3.2,_+ti.y*3.2)-E}else{let E=.16+i()*1.2,w=3.95*Math.cos(E);l.set([Math.sin(p)*w,1.85+3.74*Math.sin(E),Math.cos(p)*w],m*3),u[m]=1}c[m]=i()}let d=e(new rt);d.setAttribute("position",new tt(l,3)),d.setAttribute("aSeed",new tt(c,1)),d.setAttribute("aRime",new tt(u,1)),d.setAttribute("aPathHeight",new tt(h,2));let f=e(new it({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      ${ps}
      attribute float aSeed,aRime;attribute vec2 aPathHeight;uniform vec2 uGust;
      uniform float uTime,uPx,uFade,uIceEnergy;uniform vec3 uSunDirection;uniform vec4 uProbe;
      varying float vAlpha,vLight;
      void main(){
        float phase=fract(aSeed+uTime*(.19+aSeed*.092)),life=sin(phase*3.14159265);
        vec3 p=position;
        p.xz+=windDirection*phase*3.2;
        float gust=gustAt(p.xz,uGust);
        float ground=phase*aPathHeight.y+4.*phase*(1.-phase)*(aPathHeight.x-aPathHeight.y*.5);
        p.y+=ground+life*(.042+aSeed*.12+gust*(.17+aSeed*.36));
        float shed=.48+gust*2.6;
        if(aRime>.5){
          phase=fract(aSeed+uTime*(.58+aSeed*.21));life=sin(phase*3.14159265);
          vec3 offset=position-uProbe.xyz;
          float nearby=exp(-dot(offset,offset)*.32)*exp(-max(0.,uTime-uProbe.w)*2.8);
          shed=nearby*smoothstep(.04,.38,uIceEnergy)*1.75;
          p=position+normalize(vec3(position.x,.3,position.z))*phase*(.17+aSeed*.32);
          p.x+=phase*phase*.44;p.y+=life*.13-phase*phase*(.55+aSeed*.76);
        }
        vec4 world=modelMatrix*vec4(p,1.),mv=viewMatrix*world;
        float tilt=sin(aSeed*28.);
        vec3 crystal=normalize(vec3(sin(aSeed*47.+uTime*.07),.4+tilt*tilt,cos(aSeed*37.)));
        vec3 view=normalize(cameraPosition-world.xyz);
        float glint=pow(max(dot(reflect(-uSunDirection,crystal),view),0.),32.);
        vLight=.44+glint*2.6;
        vAlpha=life*life*(.18+aSeed*.25)*(1.-uFade)*shed;
        gl_PointSize=clamp((2.+aSeed*3.)*uPx/max(-mv.z*.12,.5),.7,5.5);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      varying float vAlpha,vLight;
      void main(){
        vec2 p=gl_PointCoord-.5;p=vec2(p.x+p.y*.18,p.y*2.7);
        float r=dot(p,p);if(r>.25)discard;
        float edge=1.-smoothstep(.025,.25,r);
        gl_FragColor=vec4(vec3(.74,.85,1.)*vLight,edge*vAlpha);
      }`})),g=new Pn(d,f);g.name="Wind lifting loose frost around the igloo",g.frustumCulled=!1,s.add(g);let x=a_({parent:s,own:e,uniforms:t,heightAt:n,phone:r,mid:o});return{count:a,plumes:x}}var Ra=class extends un{constructor({camera:e,lighting:t,phone:n,mid:i}){super(),this.lighting=t,this.scale=n?.45:i?.4:.5,this.target=new Gt(1,1,{type:ln,minFilter:Nt,magFilter:Nt,depthBuffer:!1,stencilBuffer:!1}),this.uniforms={tDepth:{value:null},tShadow:{value:null},uProjectionInverse:{value:e.projectionMatrixInverse},uCameraWorld:{value:e.matrixWorld},uEye:{value:e.position},uLightMatrix:{value:t.sun.shadow.matrix},uLightTexel:{value:new re(1,1).divide(t.sun.shadow.mapSize)},uLightReady:{value:0},uLightDirection:{value:new C},uTime:t.clock,uEnergy:t.energy,uGust:t.gust||{value:new re},uEntrance:t.entrance,uDoorDirection:t.doorDirection,uOpening:{value:1},uGroundY:{value:0}},this.fog=new it({uniforms:this.uniforms,defines:{AIR_STEPS:n?8:i?12:16},depthTest:!1,depthWrite:!1,vertexShader:mf,fragmentShader:`
        #include <packing>
        ${ps}
        uniform sampler2D tDepth,tShadow;
        uniform mat4 uProjectionInverse,uCameraWorld,uLightMatrix;
        uniform vec3 uEye,uLightDirection;uniform vec2 uLightTexel,uDoorDirection,uGust;
        uniform float uTime,uEnergy,uOpening,uGroundY,uLightReady,uEntrance;
        varying vec2 vUv;
        float airHash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
        float airNoise(vec2 p){
          vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
          return mix(mix(airHash(i),airHash(i+vec2(1,0)),f.x),
            mix(airHash(i+vec2(0,1)),airHash(i+vec2(1,1)),f.x),f.y);
        }
        float airShadow(vec3 p){
          if(uLightReady<.5)return 1.;
          vec4 projected=uLightMatrix*vec4(p,1.);
          vec3 q=projected.xyz/projected.w;
          if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
          float d=q.z-.001;
          float light=step(d,unpackRGBAToDepth(texture2D(tShadow,q.xy+uLightTexel*vec2(-.7,-.7))));
          light+=step(d,unpackRGBAToDepth(texture2D(tShadow,q.xy+uLightTexel*vec2(.7,-.7))));
          light+=step(d,unpackRGBAToDepth(texture2D(tShadow,q.xy+uLightTexel*vec2(-.7,.7))));
          light+=step(d,unpackRGBAToDepth(texture2D(tShadow,q.xy+uLightTexel*vec2(.7,.7))));
          return light*.25;
        }
        void main(){
          float depth=texture2D(tDepth,vUv).x;
          vec4 endpoint=uProjectionInverse*vec4(vUv*2.-1.,depth*2.-1.,1.);
          endpoint/=endpoint.w;
          vec3 world=(uCameraWorld*endpoint).xyz;
          vec3 ray=world-uEye;
          float distanceToSurface=length(ray);ray/=max(distanceToSurface,.001);
          float travel=min(distanceToSurface,64.);
          float stepLength=travel/float(AIR_STEPS);
          float jitter=.25+airHash(gl_FragCoord.xy)*.50;
          float forward=dot(ray,uLightDirection);
          float phase=.10*.6156/pow(max(.05,1.3844-1.24*forward),1.5);
          vec3 scattered=vec3(0.);float transmission=1.;
          vec3 doorDirection=vec3(uDoorDirection.x,0.,uDoorDirection.y);
          vec3 doorOrigin=doorDirection*3.95+vec3(0.,2.10+uGroundY,0.);
          for(int i=0;i<AIR_STEPS;i++){
            vec3 p=uEye+ray*(float(i)+jitter)*stepLength;
            float height=p.y-uGroundY-1.12;
            float ceiling=1.-smoothstep(3.5,6.4,height);
            vec2 blowing=p.xz-windDirection*uTime*.21;
            float vaporDensity=airNoise(blowing*.28);
            vaporDensity=vaporDensity*.66+airNoise(blowing*.73)*.34;
            float gust=gustAt(p.xz,uGust);
            float density=(.006+pow(vaporDensity,1.8)*(.031+gust*.07))*exp(-max(height,0.)*.66)*ceiling;
            density*=uOpening*smoothstep(-.7,.08,height);
            float light=airShadow(p);
            vec3 radiance=vec3(.16,.245,.37)+vec3(.65,.73,.82)*light*(.20+phase);
            radiance+=vec3(1.07,.89,.63)*gust*light*(.40+phase);
            // A narrow opening in the drifting cloud deck. Project a soft
            // aperture along parallel sun rays and resolve their occlusion
            // against the real masonry shadow map.
            vec2 projected=p.xz-uLightDirection.xz*(height/max(uLightDirection.y,.12));
            vec2 aperture=projected-vec2(-4.8,4.5);
            vec2 acrossSun=vec2(-uLightDirection.z,uLightDirection.x);
            float width=dot(aperture,acrossSun)*.46;
            float lengthwise=dot(aperture,uLightDirection.xz)*.115;
            float shaft=exp(-width*width-lengthwise*lengthwise)*
              smoothstep(.020,.91,height)*(1.-smoothstep(2.2,4.6,height));
            radiance+=vec3(2.40,2.04,1.47)*shaft*light*(.5+gust*1.15)*(1.+phase);
            vec3 fromDoor=p-doorOrigin;
            float along=dot(fromDoor,doorDirection);
            vec3 radial=fromDoor-doorDirection*along;
            float coneRadius=.37+max(along,0.)*.15;
            float beam=exp(-dot(radial,radial)/(coneRadius*coneRadius)*1.9)
              *smoothstep(0.,.35,along)*(1.-smoothstep(3.8,6.4,along))*exp(-max(along,0.)*.30);
            radiance+=vec3(1.42,.73,.30)*beam*3.1*uEntrance;
            vec3 fromChamber=p-vec3(0.,3.35+uGroundY,.4);
            float chamberAir=exp(-dot(fromChamber,fromChamber)*.19);
            radiance+=vec3(.60,.80,1.14)*chamberAir*(1.1+uEnergy*2.8)*uEntrance;
            float opacity=1.-exp(-density*stepLength);
            scattered+=transmission*radiance*opacity;
            transmission*=1.-opacity;
          }
          gl_FragColor=vec4(scattered,transmission);
        }`}),this.composite=new it({uniforms:{tDiffuse:{value:null},tFog:{value:this.target.texture},tDepth:{value:null},uFogTexel:{value:new re(1,1)},uNear:{value:e.near},uFar:{value:e.far}},depthTest:!1,depthWrite:!1,vertexShader:mf,fragmentShader:`
        #include <packing>
        uniform sampler2D tDiffuse,tFog,tDepth;uniform vec2 uFogTexel;
        uniform float uNear,uFar;varying vec2 vUv;
        float linearDepth(vec2 uv){return -perspectiveDepthToViewZ(texture2D(tDepth,uv).x,uNear,uFar);}
        void main(){
          float centerDepth=linearDepth(vUv),weight=0.;vec4 fog=vec4(0.);
          for(int y=0;y<2;y++)for(int x=0;x<2;x++){
            vec2 uv=clamp(vUv+(vec2(float(x),float(y))-.5)*uFogTexel,vec2(.00001),vec2(.99999));
            float w=1./(.04+abs(centerDepth-linearDepth(uv)));
            fog+=texture2D(tFog,uv)*w;weight+=w;
          }
          fog/=weight;vec4 scene=texture2D(tDiffuse,vUv);
          gl_FragColor=vec4(scene.rgb*fog.a+fog.rgb,scene.a);
        }`}),this.quad=new ei(this.fog)}update(e){this.uniforms.uOpening.value=1-qe.smoothstep(e,.64,1.02),this.uniforms.uGroundY.value=this.lighting.ground.position.y,this.enabled=this.uniforms.uOpening.value>.001}setSize(e,t){let n=Math.min(this.scale,960/Math.max(e,t)),i=Math.max(1,Math.ceil(e*n)),r=Math.max(1,Math.ceil(t*n));this.target.setSize(i,r),this.composite.uniforms.uFogTexel.value.set(1/i,1/r)}render(e,t,n){let i=this.lighting.sun;this.uniforms.tDepth.value=n.depthTexture,this.uniforms.tShadow.value=i.shadow.map?.texture??null,this.uniforms.uLightReady.value=i.shadow.map?1:0,this.uniforms.uLightDirection.value.copy(i.position).sub(i.target.position).normalize(),this.composite.uniforms.tDepth.value=n.depthTexture,this.composite.uniforms.tDiffuse.value=n.texture,this.quad.material=this.fog,e.setRenderTarget(this.target),this.quad.render(e),this.quad.material=this.composite,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.target.dispose(),this.fog.dispose(),this.composite.dispose(),this.quad.dispose()}};var Ca=5.6,xi=17,hu=`
  uniform sampler2D uSnowWake;uniform float uWakeAge,uWakeActive;
  const float wakeExtent=34.;
  vec3 wakeField(vec2 ground){
    vec2 uv=ground/wakeExtent+.5;
    if(uWakeActive<.5||any(lessThanEqual(uv,vec2(0.)))||any(greaterThanEqual(uv,vec2(1.))))return vec3(0.);
    vec4 sampleWake=texture2D(uSnowWake,uv);
    float elapsed=max(0.,uWakeAge-dot(sampleWake.ba,vec2(510.,1.9921875)));
    float fade=1.-smoothstep(1.4,5.6,elapsed);
    return vec3(sampleWake.rg*fade,1.-smoothstep(0.,1.25,elapsed));
  }
`;function vf({parent:s,own:e,heightAt:t,pickIce:n,phone:i,mid:r}){let o=i?256:r?320:448,a=o/(xi*2),l=new Uint8Array(o*o*4),c=new Float32Array(o*o),u=e(new os(l,o,o,en));u.name="Brushed snow relief",u.minFilter=u.magFilter=Nt,u.needsUpdate=!0;let h={uSnowWake:{value:u},uWakeAge:{value:0},uWakeActive:{value:0}},d=i?80:r?144:224,f=e(new rt),g=new Float32Array(d*3),x=new Float32Array(d*4);for(let Pe=0;Pe<d;Pe++)x[Pe*4+3]=-100;let m=new tt(g,3).setUsage(ir),p=new tt(x,4).setUsage(ir);f.setAttribute("position",m),f.setAttribute("aFlight",p);let y=e(new it({uniforms:{uWakeTime:{value:0},uPixel:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aFlight;uniform float uWakeTime,uPixel;varying float vLife;
      void main(){
        float t=max(0.,uWakeTime-aFlight.w),life=clamp(t/.77,0.,1.);
        vec3 p=position+aFlight.xyz*t;
        p.y-=1.14*t*t;p.x+=.24*t*t;
        vec4 mv=modelViewMatrix*vec4(p,1.);
        gl_PointSize=clamp(uPixel*(10.+aFlight.y*5.)/max(1.,-mv.z),1.05,5.);
        vLife=1.-smoothstep(.12,1.,life);gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`varying float vLife;void main(){
      vec2 d=gl_PointCoord-.5;float a=1.-smoothstep(.035,.25,dot(d,d));
      gl_FragColor=vec4(vec3(1.08,1.15,1.19),a*vLife*.77);
    }`})),v=new Pn(f,y);v.name="Snow displaced by the brush",v.frustumCulled=!1,v.visible=!1,s.add(v);let _=new ki,E=new C,w=new re,R=new re(1/0,1/0),L=new dn(new C(-xi,0,-xi),new C(xi,9,xi)),S=new Gn,T=new C,U=new C,G=new C,ne=!1,I=!1,O=0,X=0,se=-100,Z=0,Q=6239,j=-100,pe=0,me=0,ee=()=>(Q=Math.imul(Q,1664525)+1013904223>>>0,Q/4294967296),ue=()=>{I=!1,ne=!1,R.set(1/0,1/0)};function Re(Pe,ie){if(_.setFromCamera(Pe,ie),S.copy(_.ray),S.origin.sub(s.position),!L.containsPoint(S.origin)&&!S.intersectBox(L,U))return!1;let oe=L.containsPoint(S.origin)?.08:S.origin.distanceTo(U)+.01,Me=oe;for(let P=0;P<64;P++){if(S.at(oe,T),!L.containsPoint(T))return!1;if(P&&T.y<=t(T.x,T.z)){for(let H=0;H<7;H++){let te=(Me+oe)*.5;S.at(te,G),G.y>t(G.x,G.z)?Me=te:oe=te}if(S.at(oe,E),Math.abs(E.x)>xi-.7||Math.abs(E.z)>xi-.7||Math.hypot(E.x,E.z)<3.85)return!1;let ae=n(Pe,ie);return!ae||S.origin.distanceToSquared(E)<_.ray.origin.distanceToSquared(ae.point)}Me=oe,oe+=.58}return!1}function Ce(Pe,ie,oe,Me,P,ae,H){let te=(Pe+xi)*a-.5,$=(ie+xi)*a-.5,fe=Math.ceil(oe*1.5*a),xe=Math.round((Me-me)*128);for(let b=Math.max(0,Math.floor($-fe));b<=Math.min(o-1,Math.ceil($+fe));b++)for(let M=Math.max(0,Math.floor(te-fe));M<=Math.min(o-1,Math.ceil(te+fe));M++){let N=(M-te)/(a*oe),q=(b-$)/(a*oe),Y=N*P+q*ae,J=N*ae-q*P,Te=Math.hypot(Y*.91,J);if(Te>1.42)continue;let ye=M+b*o,Se=ye*4,Ae=.84+.16*Math.sin(M*17.31+b*11.23),Be=Math.exp(-Math.pow(Te/.64,4))*H,he=Math.exp(-Math.pow((Te-.91)/.25,2))*Ae*(.82+.18*J),je=1-qe.smoothstep(Me-c[ye],1.4,Ca);l[Se]=Math.round(Math.max(l[Se]*je,Be*255)),l[Se+1]=Math.round(Math.max(l[Se+1]*je,he*255)*(1-Be*.35)),l[Se+2]=xe>>8,l[Se+3]=xe&255,c[ye]=Me}for(let b=0;b<3;b++){let M=b%2?1:-1,N=oe*(.54+ee()*.55),q=Pe-ae*M*N,Y=ie+P*M*N;g[Z*3]=q,g[Z*3+1]=t(q,Y)+.025,g[Z*3+2]=Y;let J=.23+ee()*.52;x.set([-ae*M*J+P*.2,.32+ee()*.62,P*M*J+ae*.2,Me],Z*4),Z=(Z+1)%d}}function be(Pe,ie,oe,Me){if(!Re(Pe,ie))return ue(),R.copy(Pe),j=oe,!1;ne=!0,R.copy(Pe),j=oe;let P=E.x-w.x,ae=E.z-w.y,H=Math.hypot(P,ae);if(I&&!Me&&H<.034)return!0;let te=H>0?qe.clamp(-(w.x*P+w.y*ae)/(H*H),0,1):0,$=Math.hypot(w.x+te*P,w.y+te*ae)>3.85,fe=I&&$&&H<3&&!Me,xe=fe?Math.ceil(H/.084):1,b=fe?P/H:.89,M=fe?ae/H:.456,N=(i?.27:.215)+Math.min(.075,fe?H*.04:0);fe?X+=H:O++;for(let q=1;q<=xe;q++){let Y=q/xe;Ce(fe?w.x+P*Y:E.x,fe?w.y+ae*Y:E.z,N,oe,b,M,fe?1:.94)}return w.set(E.x,E.z),I=!0,se=oe,u.needsUpdate=!0,m.needsUpdate=!0,p.needsUpdate=!0,!0}return{uniforms:h,get contact(){return ne},tap(Pe,ie,oe){return be(Pe,ie,oe,!0)},update({cp:Pe,time:ie,camera:oe,pointer:Me,paused:P,dpr:ae}){if(ie-me>500){me=ie-Ca;for(let te=0;te<c.length;te++){let $=4*te;if(c[te]<=me){l[$]=l[$+1]=0;continue}let fe=Math.round((c[te]-me)*128);l[$+2]=fe>>8,l[$+3]=fe&255}u.needsUpdate=!0}h.uWakeAge.value=ie-me,y.uniforms.uWakeTime.value=ie,y.uniforms.uPixel.value=ae,ie-se>Ca&&h.uWakeActive.value&&(l.fill(0),u.needsUpdate=!0,I=!1);let H=Me&&R.distanceToSquared(Me)>1e-8;P||!Me||Pe>.27||Math.abs(Pe-pe)>.012?ue():H?be(Me,oe,ie,!1):ie-j>.14&&(ne=Re(Me,oe),j=ie,ne||(I=!1)),pe=Pe,h.uWakeActive.value=ie-se<=Ca?1:0,v.visible=ie-se<.77&&Pe<.55},diagnostics:()=>({strokes:O,length:+X.toFixed(3),active:!!h.uWakeActive.value,contact:ne,point:ne?[+E.x.toFixed(3),+E.y.toFixed(3),+E.z.toFixed(3)]:null})}}var xf=`
  float hash21(vec2 p) {
    p = fract(p * vec2(123.34, 456.21));
    p += dot(p, p + 45.32);
    return fract(p.x * p.y);
  }
  float noise2(vec2 p) {
    vec2 i = floor(p), f = fract(p);
    f = f*f*(3.0-2.0*f);
    return mix(mix(hash21(i),hash21(i+vec2(1,0)),f.x),
               mix(hash21(i+vec2(0,1)),hash21(i+vec2(1,1)),f.x),f.y);
  }
  float fbm(vec2 p) {
    float v = noise2(p)*.5;
    p = mat2(.8,-.6,.6,.8)*p*2.03;
    v += noise2(p)*.25;
    p = mat2(.8,-.6,.6,.8)*p*2.01;
    v += noise2(p)*.125;
    return v;
  }
`,It=(s,e,t)=>qe.smoothstep(s,e,t),ni=new C(12,7.35,-21),ms=8;function l_(s,e,t){let n=[];for(let h of s.children){let d=h.geometry?.getAttribute("aSeat");if(!(!h.isInstancedMesh||!d))for(let f=0;f<h.count;f++){let g=new C(d.getX(f),d.getY(f),d.getZ(f));g.z<-.4||g.y<1.9||g.y>5.2||n.push({mesh:h,i:f,rest:g,seed:d.getW(f)})}}n.sort((h,d)=>Math.atan2(h.rest.x,h.rest.z)-Math.atan2(d.rest.x,d.rest.z));let i=Array.from({length:ms},(h,d)=>n[Math.floor((d+.5)*n.length/ms)]),r=new Je,o=new C,a=new C,l=new C,c=ni.clone().normalize().negate(),u=1/1.31;return function(){for(let d=0;d<i.length;d++){let f=i[d],g=t.uCaustics.value[d],x=t.uCausticAxes.value[d];if(!f){g.set(0,0,1,0);continue}let{mesh:m,i:p,rest:y,seed:v}=f;m.getMatrixAt(p,r),o.setFromMatrixPosition(r),a.set((v-.5)*.21,1.05+It(y.y,2.1,5)*.84,.49).normalize().transformDirection(r);let _=c.dot(a);if(_>-.14&&(a.set((v-.5)*.13,1,-.12).normalize().transformDirection(r),_=c.dot(a)),_>=0){g.set(0,0,1,0);continue}if(l.copy(c).multiplyScalar(u).addScaledVector(a,-u*_-Math.sqrt(1-u*u*(1-_*_))),l.y>-.12){g.set(0,0,1,0);continue}let E=Math.max(.1,o.y-1.12),w=Math.min(15,-E/l.y),R=o.x+l.x*w,L=o.z+l.z*w,S=Math.max(0,Math.min(15,(e(R,L)-o.y)/l.y));R=o.x+l.x*S,L=o.z+l.z*S;let T=Math.abs(o.y-y.y),U=m.geometry.getAttribute("aEnergy").getX(p),G=(.31+Math.min(1.8,T*.95+U*.88))*(.57+.43*Math.abs(_));g.set(R,L,.86+v*.74,G*(1-It(S,8,15)));let ne=Math.hypot(l.x,l.z);x.set(l.x/ne,l.z/ne)}}}function yf({scene:s,snowColor:e,snowNormal:t,cutRelief:n=e,range:i,iceEnvironment:r,phone:o,mid:a}){let l=new Set,c=b=>(l.add(b),b),u=new Ut;u.name="Frozen landscape",s.add(u);let h=73417,d=new re(Math.sin(Aa),Math.cos(Aa)),f=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296),g={uTime:{value:0},uSurface:{value:1},uSplit:{value:0},uCharge:{value:0},uPx:{value:1},uFade:{value:0},uGallery:{value:0},uGust:{value:new re(0,-13)},uIceEnergy:{value:0},uEntranceLight:{value:1},uDoorDirection:{value:d},uSunDirection:{value:ni.clone().normalize()},uCaustics:{value:Array.from({length:ms},()=>new ot)},uCausticAxes:{value:Array.from({length:ms},()=>new re)},uSnowColor:{value:e},uSnowNormal:{value:t},uCutRelief:{value:n},uRange:{value:i||null},uRangeReady:{value:i?1:0},uAir:{value:new He(.3,.43,.57)},uProbe:{value:new ot(0,0,0,-100)}},x=new Ge(c(new sa(78,36,24)),c(new it({uniforms:g,side:$t,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDirection; void main(){vDirection=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
      ${xf}
      uniform float uTime, uSurface, uGallery, uRangeReady;uniform vec3 uSunDirection;
      uniform sampler2D uRange;
      varying vec3 vDirection;
      void main(){
        vec3 d=normalize(vDirection);
        float horizon=exp(-abs(d.y+.04)*3.8);
        float facing=max(0.,dot(d,uSunDirection));
        vec3 day=mix(vec3(.035,.077,.15),vec3(.35,.49,.63),horizon);
        vec2 upperAir=d.xz/max(.22,d.y+.34);
        vec2 wind=upperAir*vec2(2.4,8.5)+vec2(uTime*.0015,0.);
        float cloud=fbm(wind+fbm(wind*.47)*1.7);
        day+=vec3(.12,.14,.16)*smoothstep(.26,.62,cloud)*smoothstep(-.12,.21,d.y);
        float iceHalo=pow(facing,9.);
        day=mix(day,vec3(1.00,.80,.61),iceHalo*.46);
        // A broken 22-degree ice halo. Angular distance is measured against
        // the same world-space source that casts the long ground shadows.
        float separation=acos(clamp(facing,0.,1.));
        float haloOffset=(separation-.384)/.036;
        float arc=exp(-haloOffset*haloOffset);
        float extinction=smoothstep(.24,.57,cloud)*smoothstep(.015,.13,d.y);
        day+=vec3(.48,.40,.30)*arc*extinction;
        day+=vec3(.93,.71,.49)*pow(facing,220.)*(.8+cloud*.45);
        day+=vec3(2.5,2.12,1.70)*smoothstep(.99986,.99996,facing)*(.65+cloud*.35);
        vec2 bearing=degrees(vec2(atan(d.x,-d.z),asin(clamp(d.y,-1.,1.))));
        vec2 rangeUv=vec2((bearing.x+96.)/160.,((bearing.y+2.2)*1.16+6.)/36.);
        vec4 ridge=texture2D(uRange,clamp(rangeUv,0.,1.));
        float coverage=smoothstep(0.,.025,rangeUv.x)*(1.-smoothstep(.975,1.,rangeUv.x));
        float ridgeTone=dot(ridge.rgb,vec3(.2126,.7152,.0722));
        vec3 distant=ridge.rgb*mix(vec3(.70,.83,.99),vec3(1.14,1.015,.89),smoothstep(.17,.52,ridgeTone));
        distant=mix(distant,vec3(.30,.42,.54)+iceHalo*vec3(.41,.25,.10),.115);
        day=mix(day,distant,ridge.a*coverage*uRangeReady);
        vec2 panel=vec2((d.x+.55)*1.8,(d.y-.40)*2.);
        float window=exp(-dot(panel,panel));
        float reflection=exp(-pow(abs(d.y+.24)*10.,2.))*(.60+.40*noise2(d.xz*4.));
        vec3 gallery=vec3(.073,.121,.167)+vec3(.26,.33,.37)*window+vec3(.020,.035,.044)*reflection;
        float vapor=fbm(d.xz*4.6+vec2(uTime*.003,-uTime*.001));
        float bank=exp(-pow(abs(d.y+.15+noise2(d.xz*1.8)*.24)*4.,2.));
        gallery+=vec3(.028,.032,.038)*smoothstep(.28,.64,vapor)*bank;
        day=mix(day,gallery,uGallery);
        vec3 night=mix(vec3(.005,.011,.019),vec3(.025,.037,.052),horizon);
        gl_FragColor=vec4(mix(night,day,uSurface),1.0);
      }`})));x.renderOrder=-20,s.add(x);let m=(b,M)=>{let N=Math.imul(b,374761393)+Math.imul(M,668265263);return N=Math.imul(N^N>>>13,1274126177),((N^N>>>16)>>>0)/4294967295},p=(b,M)=>{let N=Math.floor(b),q=Math.floor(M),Y=b-N,J=M-q;return Y=Y*Y*(3-2*Y),J=J*J*(3-2*J),qe.lerp(qe.lerp(m(N,q),m(N+1,q),Y),qe.lerp(m(N,q+1),m(N+1,q+1),Y),J)},y=(b,M)=>{let N=Math.hypot(b,M),q=(D,ge,ce,Fe,ke)=>{let Qe=(p(b*.046+D*.13,M*.039+ge*.09)-.5)*.2;return ke*Math.exp(-(Math.abs((b-D)/ce+Qe)**1.62)-Math.abs((M-ge)/Fe)**1.88)},Y=p(b*.045,M*.045)*4,J=.34+p(b*.08,M*.08)*1.2,Te=i?0:q(-24,-38,21,15,14)+q(-46,-56,20,19,17)+q(30,-51,26,20,18)+q(56,-70,22,21,18)+q(-68,-86,28,24,21)+q(4,-109,29,22,23)+q(77,-100,30,27,23),ye=1-Math.abs(p(b*.061+Y*.34,M*.084)*2-1),Se=1-Math.abs(p(b*.15+M*.045,M*.1+ye)*2-1),Ae=p(b*.32+Se,M*.29);J+=Te*(.57+ye*ye*.37+Se*Se*.17+Ae*.068),J+=q(-18,-23,14,8,3)+q(22,-29,18,10,3.8),J+=q(-8.8,6,4.8,4.7,1.85)+q(12.6,2,6.8,7.5,1.55),J+=q(-7.6,11.2,4.6,5.2,1.35)+q(11.5,11,5.8,6.4,.72);let Be=p(b*.085+Y*.5,M*.11),he=4*Be*(1-Be);J+=he*he*(.34+It(N,10,35)*.7);let je=1-It(N,16,36),Ze=b*.91-M*.41,We=b*.41+M*.91,Xe=Math.pow(It(p(Ze*1.05+Y,We*.27),.24,.82),3),k=It(N,4.1,7)*je;J+=Xe*.32*k,J-=Math.pow(p(Ze*1.46+11,We*.53+Y),3)*.12*k,J+=(p(b*.7+Y,M*.5)-.5)*.18*je,J+=(p(b*1.8,M*1.4)-.5)*.025*je,J+=(p(b*.24,M*.22)-.5)*(.15+It(N,8,30)*.38);let _e=.27*Math.exp(-(((N-3.95)/.83)**2))*(.34+p(b*1.15,M*1.15)*.86),we=b*d.y-M*d.x,De=b*d.x+M*d.y,Ne=Math.exp(-((we/.86)**2))*It(De,2.3,4),le=Math.exp(-(((Math.abs(we)-1.43)/.46)**2)-((De-4.08)/1.16)**2);return qe.lerp(1.12,J,It(N,4.1,8.4))+_e*(1-Ne*.95)+le*(.08+.16*p(b*1.8,M*1.4))},v=c(new it({uniforms:ff(g),lights:!0,fog:!1,extensions:{derivatives:!0},vertexShader:`
      ${hf}
      ${hu}
      attribute float aExposure;varying float vExposure;varying vec3 vWorld, vNormal;
      void main(){
        vec4 wp=modelMatrix*vec4(position,1.0);
        vec3 wake=wakeField(wp.xz);
        wp.y+=wake.g*.058-wake.r*.049;
        vWorld=wp.xyz; vNormal=normalize(mat3(modelMatrix)*normal);vExposure=aExposure;
        vec4 worldPosition=wp;
        vec3 transformedNormal=mat3(viewMatrix)*vNormal;
        #include <shadowmap_vertex>
        gl_Position=projectionMatrix*viewMatrix*wp;
      }`,fragmentShader:`
      ${df}
      ${xf}
      ${ps}
      ${hu}
      uniform vec3 uAir,uSunDirection;uniform vec2 uDoorDirection;
      uniform vec2 uGust;
      uniform vec4 uCaustics[${ms}];uniform vec2 uCausticAxes[${ms}];
      uniform sampler2D uSnowColor,uSnowNormal;
      uniform float uTime,uFade,uSplit,uIceEnergy,uEntranceLight;
      varying vec3 vWorld, vNormal;varying float vExposure;
      float filteredNoise(vec2 p) {
        float footprint=max(length(dFdx(p)),length(dFdy(p)));
        return mix(noise2(p),.5,smoothstep(.3,1.1,footprint));
      }
      float snowShadow(){
        #if NUM_DIR_LIGHT_SHADOWS > 0
          vec3 q=vDirectionalShadowCoord[0].xyz/vDirectionalShadowCoord[0].w;
          if(any(lessThan(q,vec3(0.)))||any(greaterThan(q,vec3(1.))))return 1.;
          float depth=q.z+directionalLightShadows[0].shadowBias;
          float blockers=0.,separation=0.;
          for(int i=0;i<8;i++){
            float angle=float(i)*2.399963;
            vec2 offset=vec2(cos(angle),sin(angle))*.0038;
            float d=unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy+offset));
            float blocked=step(d,depth-.00008);
            blockers+=blocked;separation+=(depth-d)*blocked;
          }
          if(blockers<.5)return 1.;
          // Widen the penumbra with the distance below the blocker. Contact
          // stays close to the masonry; its shadow softens across the snow.
          float radius=clamp(.0014+separation/blockers*.16,.0014,.017);
          float shade=0.;
          for(int i=0;i<16;i++){
            float angle=float(i)*2.399963;
            vec2 offset=vec2(cos(angle),sin(angle))*sqrt((float(i)+.5)/16.)*radius;
            float d=unpackRGBAToDepth(texture2D(directionalShadowMap[0],q.xy+offset));
            shade+=smoothstep(depth-.00010,depth+.00004,d);
          }
          float boundary=min(min(q.x,1.-q.x),min(q.y,1.-q.y));
          return mix(1.,shade/16.,smoothstep(.002,.045,boundary));
        #else
          return 1.;
        #endif
      }
      void main(){
        vec3 n=normalize(vNormal);
        float coarse=fbm(vWorld.xz*.34);
        vec2 snowUv=vWorld.xz*.70;
        // Two scales of the photographed snow map give the drifts a fine,
        // uneven crust without repeating a conspicuous patch across a hill.
        vec2 snowUv2=mat2(.8,-.6,.6,.8)*snowUv*2.27+vec2(.37,.61);
        vec3 mapNormal=mix(texture2D(uSnowNormal,snowUv).xyz,
          texture2D(uSnowNormal,snowUv2).xyz,.30)*2.-1.;
        vec3 tangent=normalize(vec3(n.y,-n.x,.00001));
        vec3 bitangent=normalize(cross(tangent,n));
        n=normalize(n*max(.85,mapNormal.z)+tangent*mapNormal.x*.76+bitangent*mapNormal.y*.76);
        vec2 windUv=mat2(.94,-.34,.34,.94)*vWorld.xz*vec2(.78,.28);
        float cut=filteredNoise(windUv*4.1+coarse*2.4);
        vec3 brushed=wakeField(vWorld.xz);
        float relief=pow(cut,2.)*.017+filteredNoise(vWorld.xz*22.)*.0018
          +brushed.g*.057-brushed.r*.051;
        vec3 snowDx=dFdx(vWorld),snowDy=dFdy(vWorld);
        vec3 snowRx=cross(snowDy,n),snowRy=cross(n,snowDx);
        float snowDet=dot(snowDx,snowRx);
        n=normalize(max(abs(snowDet),.000001)*n-sign(snowDet)*(dFdx(relief)*snowRx+dFdy(relief)*snowRy));
        float albedo=dot(mix(texture2D(uSnowColor,snowUv).rgb,
          texture2D(uSnowColor,snowUv2).rgb,.30),vec3(.299,.587,.114));
        float grains=filteredNoise(vWorld.xz*64.0);
        float light=max(0.0,dot(n,uSunDirection));
        vec3 slope=normalize(vNormal);
        float mountain=smoothstep(14.,30.,length(vWorld.xz));
        float lee=.11*slope.x-.06*slope.z;
        float snow=smoothstep(.57,.93,slope.y+lee+(coarse-.42)*.29-mountain*.035);
        float strata=sin(vWorld.y*4.8+fbm(vWorld.xz*.35)*3.4);
        vec3 rock=vec3(.075,.108,.142)*(.86+coarse*.30+strata*.14);
        vec3 frost=vec3(.77,.86,.92)*(.51+albedo*.86);
        float shadow=snowShadow()*vExposure;
        float skyView=.61+.38*max(slope.y,0.)+.14*dot(slope.xz,vec2(-.34,.54));
        vec3 lightColor=vec3(.115,.217,.368)*skyView+vec3(2.32,1.93,1.38)*light*mix(.045,1.,shadow);
        // A clearing in the blowing powder crosses the same bank as the gust.
        float windLight=gustAt(vWorld.xz,uGust);
        lightColor+=vec3(.31,.26,.18)*windLight*light*shadow;
        vec3 col=mix(rock,frost,snow)*lightColor;
        col*=.97+cut*.045;
        float wind=filteredNoise(windUv*2.1+coarse*2.4);
        col*=.96+.055*wind;
        // Thin exposed blue ice follows the packed wind channels.
        float glaze=pow(wind,9.)*smoothstep(.55,.90,n.y)*.055;
        col+=vec3(.28,.36,.45)*glaze*pow(1.-clamp(dot(n,normalize(cameraPosition-vWorld)),0.,1.),3.);
        vec3 halfLight=normalize(uSunDirection+normalize(cameraPosition-vWorld));
        float silver=pow(max(0.,dot(n,halfLight)),26.)*smoothstep(.37,.79,cut)*shadow;
        col+=vec3(.48,.51,.53)*silver*.24;
        float r=length(vWorld.xz);
        float underDome=exp(-pow(r/4.04,6.));
        vec2 doorDirection=uDoorDirection,doorSide=vec2(doorDirection.y,-doorDirection.x);
        float archContact=exp(-pow(abs(dot(vWorld.xz,doorSide))/1.50,6.))
          *exp(-pow(abs(dot(vWorld.xz,doorDirection)-3.95)/1.14,4.));
        col*=1.-.62*max(underDome,archContact)*(1.-uSplit);
        col+=vec3(.25,.31,.42)*exp(-pow(abs(r-3.2)*1.7,2.0))*.035;
        vec2 doorDelta=vWorld.xz-doorDirection*3.45;
        float doorAlong=dot(doorDelta,doorDirection),doorAcross=dot(doorDelta,doorSide);
        float doorWidth=.82+max(doorAlong,0.)*.25;
        float doorPool=exp(-pow(abs(doorAcross)/doorWidth,2.)*1.8)
          *smoothstep(-.6,.15,doorAlong)*(1.-smoothstep(3.6,6.,doorAlong))/(1.+max(doorAlong,0.)*.7);
        float caustic=1.-smoothstep(.018,.10,abs(noise2(vWorld.xz*3.5+vec2(uTime*.018,0.))-.48));
        col+=vec3(1.45,.73,.27)*doorPool*(.82+caustic*.13)*max(n.y,0.)*uEntranceLight;
        float seamPool=exp(-pow(abs(r-3.75)/1.05,2.))*(.30+.70*noise2(vWorld.xz*2.8));
        col+=vec3(.32,.45,.64)*seamPool*uIceEnergy*.32*max(n.y,0.);
        // A compressed floor of blue ice, with raised loose snow on its lip.
        // The raking sun picks up newly exposed striations as the brush turns.
        if(brushed.r+brushed.g>.008){
          float bed=smoothstep(.035,.93,brushed.r);
          float streak=filteredNoise(vWorld.xz*vec2(8.,20.)+coarse);
          vec3 packed=vec3(.090,.207,.288)*(.65+.54*albedo)*lightColor;
          vec3 mirror=reflect(-normalize(cameraPosition-vWorld),n);
          float skyReflection=smoothstep(-.12,.78,mirror.y);
          float skim=pow(max(0.,dot(n,halfLight)),25.);
          packed+=vec3(.065,.154,.195)*skyReflection+vec3(.52,.72,.75)*skim*(.65+brushed.b*.55);
          col=mix(col,packed*(.90+.18*streak),bed*.88);
          col+=vec3(.29,.36,.41)*brushed.g*(.57+.84*light*shadow)*(.77+.50*grains);
        }
        // Uneven folds focus two narrow cusps instead of illuminating the
        // whole shadow. Motion and projection originate in the block poses.
        if(r<18.&&uFade<.96){
          float focused=0.;
          for(int i=0;i<${ms};i++){
            vec4 footprint=uCaustics[i];vec2 axis=uCausticAxes[i];
            vec2 offset=vWorld.xz-footprint.xy;
            float along=dot(offset,axis)/footprint.z;
            float across=dot(offset,vec2(-axis.y,axis.x));
            float warp=(cut-.5)*.075;
            float fold=across-.12*along*along+.13*along+warp;
            float taper=exp(-2.*along*along);
            float secondFold=fold-.11+.12*along;
            float convergence=exp(-fold*fold*135.)+.53*exp(-secondFold*secondFold*330.);
            focused+=convergence*taper*footprint.w;
          }
          col+=vec3(.32,.91,1.16)*min(focused,2.)*(.48+.52*snow)*max(0.,n.y)*(.72+.28*(1.-shadow));
        }
        vec3 viewRay=vWorld-cameraPosition;
        float mist=1.0-exp(-pow(length(viewRay)*.011,1.38));
        vec3 air=uAir+vec3(.45,.28,.095)*pow(max(0.,dot(normalize(viewRay),uSunDirection)),10.);
        col=mix(mix(col,air,mist),uAir,uFade);
        gl_FragColor=vec4(col,1.0);
      }`})),_=o?112:a?170:214,E=o?224:a?288:384,w=.001,R=[],L=[],S=[];for(let b=0;b<_;b++){let M=w+Math.pow(b/(_-1),1.65)*(135-w);for(let N=0;N<E;N++){let q=N/E*Math.PI*2,Y=Math.cos(q)*M,J=Math.sin(q)*M;R.push(Y,y(Y,J),J);let Te=.065+It(M,18,80)*.14,ye=y(Y+Te,J)-y(Y-Te,J),Se=y(Y,J+Te)-y(Y,J-Te),Ae=Math.hypot(ye,2*Te,Se);L.push(-ye/Ae,2*Te/Ae,-Se/Ae)}}for(let b=0;b<_-1;b++)for(let M=0;M<E;M++){let N=b*E+M,q=b*E+(M+1)%E,Y=N+E,J=q+E;S.push(N,q,Y,q,J,Y)}let T=c(new rt);T.setAttribute("position",new Ke(R,3)),T.setAttribute("normal",new Ke(L,3));let U=new Float32Array(R.length/3).fill(1),G=(b,M)=>{let N=Math.min(_-1.001,Math.pow(Math.max(0,(Math.hypot(b,M)-w)/(135-w)),.6060606060606061)*(_-1)),q=(Math.atan2(M,b)/(2*Math.PI)+1)*E,Y=Math.floor(N),J=Math.floor(q)%E,Te=(J+1)%E,ye=q-Math.floor(q),Se=N-Y,Ae=qe.lerp(R[(Y*E+J)*3+1],R[(Y*E+Te)*3+1],ye),Be=qe.lerp(R[((Y+1)*E+J)*3+1],R[((Y+1)*E+Te)*3+1],ye);return qe.lerp(Ae,Be,Se)},ne=new re(ni.x,ni.z).normalize(),I=ni.y/Math.hypot(ni.x,ni.z),O=[1.2,2.8,5.8,11.5];for(let b=0;b<U.length;b++){let M=R[b*3],N=R[b*3+1],q=R[b*3+2];if(M*M+q*q>45*45)continue;let Y=0;for(let J of O)Y=Math.max(Y,(G(M+ne.x*J,q+ne.y*J)-N)/J);U[b]=1-.86*It(Y,I-.1,I+.08)}T.setAttribute("aExposure",new tt(U,1)),T.setIndex(S);let X=S.length/3,se=new Ge(T,v);se.name="Continuous glacial basin",se.receiveShadow=!0,u.add(se);let Z=new ds(16770507,3.45);Z.position.set(6.8,9,-23),Z.target.position.set(0,2,0),Z.castShadow=!0,Z.shadow.mapSize.setScalar(o?1024:2048),Object.assign(Z.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),Z.shadow.bias=-32e-5,Z.shadow.normalBias=.058,Z.shadow.radius=2,Z.shadow.camera.updateProjectionMatrix(),c(Z.shadow),s.add(Z,Z.target);let Q=new ds(13232127,.86);c(Q.shadow),Q.position.set(-8,7,12),u.add(Q);let j=pf({group:u,own:c,uniforms:g,noise:p,random:f,heightAt:y,environment:r,phone:o,mid:a}),pe=l_(u,G,g),me=vf({parent:u,own:c,heightAt:G,pickIce:j.pick,phone:o,mid:a});Object.assign(v.uniforms,me.uniforms);let ee=gf({parent:u,own:c,uniforms:g,heightAt:y,random:f,phone:o,mid:a}),ue=new Qs(1,8);ue.deleteAttribute("normal");let Re=c(rr(ue));ue.dispose();let Ce=Re.attributes.position;for(let b=0;b<Ce.count;b++){let M=Ce.getX(b),N=Ce.getY(b),q=Ce.getZ(b),Y=.82+p(M*3.4+17,q*3.1+N*.8)*.32+p(M*9+N*6,q*8)*.05;Ce.setXYZ(b,M*Y,N*(.86+p(M*3+4,q*4)*.22),q*Y)}Re.computeVertexNormals();let be=new Float32Array(Ce.count*3),Pe=new He;for(let b=0;b<Ce.count;b++){let M=Re.attributes.normal.getY(b),N=It(M,.05,.72);Pe.setRGB(.052+N*.26,.068+N*.27,.091+N*.29),Pe.toArray(be,b*3)}Re.setAttribute("color",new tt(be,3));let ie=c(new Ft({vertexColors:!0,roughness:.93,metalness:0,bumpMap:n,bumpScale:.075,envMap:r,envMapIntensity:.38,fog:!1}));ie.onBeforeCompile=b=>{b.uniforms.uFade=g.uFade,b.uniforms.uAir=g.uAir,b.fragmentShader=b.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFade;uniform vec3 uAir;`).replace("#include <opaque_fragment>",`outgoingLight=mix(outgoingLight,uAir,uFade);
#include <opaque_fragment>`)},ie.customProgramCacheKey=()=>"lab-moraine-v1";let oe=o?8:14,Me=new cn(Re,ie,oe),P=new ft;Me.name="Snow-capped glacial moraine";for(let b=0;b<oe;b++){let M=b%2?-1:1,N=M*(7.6+f()*6.5),q=-1.4+f()*8;P.scale.set(.35+f()*.67,.14+f()*.22,.42+f()*.63),P.position.set(N,y(N,q)-P.scale.y*.42,q),P.rotation.set((f()-.5)*.38,f()*Math.PI,(f()-.5)*.28),P.updateMatrix(),Me.setMatrixAt(b,P.matrix)}Me.instanceMatrix.needsUpdate=!0,Me.castShadow=!0,Me.receiveShadow=!0,u.add(Me);let ae=o?130:a?230:430,H=c(new rt),te=new Float32Array(ae*3),$=new Float32Array(ae);for(let b=0;b<ae;b++)te.set([(f()-.5)*55,f()*22,(f()-.5)*55],b*3),$[b]=f();H.setAttribute("position",new tt(te,3)),H.setAttribute("aSeed",new tt($,1));let fe=new Pn(H,c(new it({uniforms:g,transparent:!0,depthWrite:!1,vertexShader:`
      ${ps}
      attribute float aSeed; uniform float uTime,uPx,uGallery; varying float vAlpha;
      void main(){
        vec3 p=position;
        p.y=mod(p.y-uTime*(.12+aSeed*.19)+220.0,22.0);
        float windPhase=fract(uTime*(.25+aSeed*.14)/11.+aSeed);
        vec2 wind=windDirection*(windPhase-.5)*11.;
        p.xz+=wind*(1.-uGallery)+vec2(sin(uTime*.13+aSeed*34.0)*.25,0.);
        vec4 mv=modelViewMatrix*vec4(p,1.0);
        gl_PointSize=clamp((.7+aSeed*3.7)*uPx*13.0/max(2.0,-mv.z),.6,7.0);
        vAlpha=(.09+aSeed*.15)*(1.0-smoothstep(12.0,40.0,-mv.z));
        vAlpha*=mix(smoothstep(0.,.07,windPhase)*(1.-smoothstep(.93,1.,windPhase)),1.,uGallery);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:"varying float vAlpha;void main(){float a=1.0-smoothstep(.05,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(.88,.94,1.0,a*vAlpha);}"})));fe.frustumCulled=!1,s.add(fe);let xe=!1;return{heightAt:y,lighting:{sun:Z,ground:u,clock:g.uTime,energy:g.uIceEnergy,entrance:g.uEntranceLight,doorDirection:g.uDoorDirection,gust:g.uGust},pick(b,M,N=!1){return u.visible?j.pick(b,M,N):null},strike(b,M){return j.strike(b,M)},beginGrip(b,M){return j.beginGrip(b,M)},moveGrip(b,M){return j.moveGrip(b,M)},endGrip(b){return j.endGrip(b)},get snowContact(){return me.contact},tapSnow(b,M,N){return!!(xe&&b&&me.tap(b,M,N))},update({cp:b,time:M,arrivalTime:N=M,charge:q,camera:Y,dpr:J,pointer:Te,paused:ye}){g.uTime.value=M,g.uSurface.value=1,g.uCharge.value=q,g.uPx.value=J,g.uSplit.value=It(b,.14,.9),g.uFade.value=It(b,.42,.96),g.uGallery.value=It(b,.56,1.1);let Se=It(b,.09,.23)*(1-It(b,.46,.7));g.uGust.value.set(Se,qe.lerp(-13,14,It(b,.12,.6))),x.position.copy(Y.position),u.visible=b<.985,u.position.y=-It(b,.28,.98)*7,u.visible&&(j.update({cp:b,time:M,arrivalTime:N,camera:Y,pointer:Te,paused:ye}),pe()),xe=!ye&&b<=.27,me.update({cp:b,time:M,camera:Y,pointer:Te,paused:ye,dpr:J}),fe.position.set(Y.position.x,Math.max(0,Y.position.y-6),Y.position.z-13);let Ae=It(b,.8,1.1);return Q.intensity=.67*(1-It(b,.38,.94)),Z.position.set(qe.lerp(ni.x,Y.position.x+12,Ae),qe.lerp(2+ni.y,22,Ae),qe.lerp(ni.z,-9,Ae)),Z.target.position.set(Y.position.x*Ae,qe.lerp(2,10,Ae),0),Z.color.setRGB(1,.795+Ae*.109,.59+Ae*.408),Z.intensity=qe.lerp(4,2.8,Ae),g.uSunDirection.value.copy(Z.position).sub(Z.target.position).normalize(),1},diagnostics:()=>({...j.diagnostics(),terrainTriangles:X,snow:ae,snowWake:me.diagnostics(),spindrift:ee.count,plumes:ee.plumes,gust:+g.uGust.value.x.toFixed(3),gustPosition:+g.uGust.value.y.toFixed(2),geology:!1,moraine:oe,shadows:Z.castShadow,surface:1,visible:u.visible,fade:+g.uFade.value.toFixed(3)}),dispose(){s.remove(u,x,fe,Z,Z.target);for(let b of l)b.dispose();l.clear()}}}var Tt=new Ai,Pa=new C,_f=new re,Mf=new re,bf=new re,Ia=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,i=e?e.count/3:t.count/3,r=new Float32Array(i);for(let l=0;l<i;l++){let c=1,u=3*l,h=3*l+1,d=3*l+2;e&&(u=e.getX(u),h=e.getX(h),d=e.getX(d)),n&&(c=n.getX(u)+n.getX(h)+n.getX(d)),Tt.a.fromBufferAttribute(t,u),Tt.b.fromBufferAttribute(t,h),Tt.c.fromBufferAttribute(t,d),c*=Tt.getArea(),r[l]=c}let o=new Float32Array(i),a=0;for(let l=0;l<i;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,i){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,i)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,i=t.length-1,r=-1;for(;n<=i;){let o=Math.ceil((n+i)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?i=o-1:n=o+1}return r}sampleFace(e,t,n,i,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,u=e*3+1,h=e*3+2;return l&&(c=l.getX(c),u=l.getX(u),h=l.getX(h)),Tt.a.fromBufferAttribute(this.positionAttribute,c),Tt.b.fromBufferAttribute(this.positionAttribute,u),Tt.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(Tt.a,o).addScaledVector(Tt.b,a).addScaledVector(Tt.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Tt.a.fromBufferAttribute(this.normalAttribute,c),Tt.b.fromBufferAttribute(this.normalAttribute,u),Tt.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(Tt.a,o).addScaledVector(Tt.b,a).addScaledVector(Tt.c,1-(o+a)).normalize()):Tt.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(Tt.a.fromBufferAttribute(this.colorAttribute,c),Tt.b.fromBufferAttribute(this.colorAttribute,u),Tt.c.fromBufferAttribute(this.colorAttribute,h),Pa.set(0,0,0).addScaledVector(Tt.a,o).addScaledVector(Tt.b,a).addScaledVector(Tt.c,1-(o+a)),i.r=Pa.x,i.g=Pa.y,i.b=Pa.z),r!==void 0&&this.uvAttribute!==void 0&&(_f.fromBufferAttribute(this.uvAttribute,c),Mf.fromBufferAttribute(this.uvAttribute,u),bf.fromBufferAttribute(this.uvAttribute,h),r.set(0,0).addScaledVector(_f,o).addScaledVector(Mf,a).addScaledVector(bf,1-(o+a))),this}};var Kr=class s extends Ge{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new Pt;let n=this,i=t.color!==void 0?new He(t.color):new He(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new kn,h=new C,d=new C,f=new C,g=new Je,x=new C(0,0,-1),m=new ot,p=new C,y=new C,v=new ot,_=new Je,E=this.camera,w=new Gt(r,o,{samples:c,type:ln}),R=new it({name:l.name!==void 0?l.name:"unspecified",uniforms:Dn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});R.uniforms.tDiffuse.value=w.texture,R.uniforms.color.value=i,R.uniforms.textureMatrix.value=_,this.material=R,this.onBeforeRender=function(L,S,T){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(T.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0)return;p.reflect(h).negate(),p.add(d),g.extractRotation(T.matrixWorld),x.set(0,0,-1),x.applyMatrix4(g),x.add(f),y.subVectors(d,x),y.reflect(h).negate(),y.add(d),E.position.copy(p),E.up.set(0,1,0),E.up.applyMatrix4(g),E.up.reflect(h),E.lookAt(y),E.far=T.far,E.updateMatrixWorld(),E.projectionMatrix.copy(T.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(E.projectionMatrix),_.multiply(E.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(E.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let U=E.projectionMatrix;v.x=(Math.sign(m.x)+U.elements[8])/U.elements[0],v.y=(Math.sign(m.y)+U.elements[9])/U.elements[5],v.z=-1,v.w=(1+U.elements[10])/U.elements[14],m.multiplyScalar(2/m.dot(v)),U.elements[2]=m.x,U.elements[6]=m.y,U.elements[10]=m.z+1-a,U.elements[14]=m.w,n.visible=!1;let G=L.getRenderTarget(),ne=L.xr.enabled,I=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(w),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(S,E),L.xr.enabled=ne,L.shadowMap.autoUpdate=I,L.setRenderTarget(G);let O=T.viewport;O!==void 0&&L.state.viewport(O),n.visible=!0},this.getRenderTarget=function(){return w},this.dispose=function(){w.dispose(),n.material.dispose()}}};Kr.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
		uniform mat4 textureMatrix;
		varying vec4 vUv;

		#include <common>
		#include <logdepthbuf_pars_vertex>

		void main() {

			vUv = textureMatrix * vec4( position, 1.0 );

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

			#include <logdepthbuf_vertex>

		}`,fragmentShader:`
		uniform vec3 color;
		uniform sampler2D tDiffuse;
		varying vec4 vUv;

		#include <logdepthbuf_pars_fragment>

		float blendOverlay( float base, float blend ) {

			return( base < 0.5 ? ( 2.0 * base * blend ) : ( 1.0 - 2.0 * ( 1.0 - base ) * ( 1.0 - blend ) ) );

		}

		vec3 blendOverlay( vec3 base, vec3 blend ) {

			return vec3( blendOverlay( base.r, blend.r ), blendOverlay( base.g, blend.g ), blendOverlay( base.b, blend.b ) );

		}

		void main() {

			#include <logdepthbuf_fragment>

			vec4 base = texture2DProj( tDiffuse, vUv );
			gl_FragColor = vec4( blendOverlay( base.rgb, color ), 1.0 );

			#include <tonemapping_fragment>
			#include <colorspace_fragment>

		}`};var Mt=new C(2.75,3.05,2.45),yi=qe.smoothstep,La=(s,e,t)=>{let n=Math.sin(s*127.1+e*311.7+t)*43758.5453;return n-Math.floor(n)};function cr(s,e,t,n=!1){let i=Math.floor(s),r=Math.floor(e),o=s-i,a=e-r,l=La(i,r,t),c=La(i+1,r,t),u=La(i,r+1,t),h=La(i+1,r+1,t);return n?o+a<1?l+(c-l)*o+(u-l)*a:h+(u-h)*(1-o)+(c-h)*(1-a):(o=yi(o,0,1),a=yi(a,0,1),qe.lerp(qe.lerp(l,c,o),qe.lerp(u,h,o),a))}function du({own:s,phone:e,mid:t,variant:n}){let i=e?36:t?50:72,r=new sn(Mt.x*2,Mt.y*2,Mt.z*2,i,i,i),o=r.attributes.position,a=17+n*31.7,l=new C,c=new C,u=new C;for(let _=0;_<o.count;_++){let E=o.getX(_),w=o.getY(_),R=o.getZ(_),L=-1.27+(cr(E*.62,R*.68,a)-.5)*.7,S=1-yi(w,-Mt.y,L),T=cr(E*.68+w*.12,R*.71-w*.19,a),U=cr(E*1.42+w*.65,R*1.38-w*.57,a+3,!0),G=cr(E*3.8+w*.71,R*3.5-w*.43,a+9,!0),ne=-3.24+cr(E*1.15+.28,R*1.15,a+5,!0)*.96+cr(E*3.2,R*3.2,a+7,!0)*.2,I=Math.max(Math.min(Math.abs(E/Mt.x),Math.abs(w/Mt.y)),Math.min(Math.abs(E/Mt.x),Math.abs(R/Mt.z)),Math.min(Math.abs(w/Mt.y),Math.abs(R/Mt.z))),O=.034+T*.022;l.set(E,w,R),c.set(qe.clamp(E,-Mt.x+O,Mt.x-O),qe.clamp(w,-Mt.y+O,Mt.y-O),qe.clamp(R,-Mt.z+O,Mt.z-O)),u.copy(l).sub(c).normalize(),l.copy(c).addScaledVector(u,O);let X=yi(I,.84,1)*(U*.065+G*.016);l.addScaledVector(u,(T-.5)*.014-X-S*(U*.52+G*.13)),l.x+=Math.sign(E)*S*(.1-U*.22),l.z+=Math.sign(R)*S*(.14-U*.24),l.y+=S*(ne+Mt.y)+yi(w,1.8,Mt.y)*(E*.014-R*.009),o.setXYZ(_,l.x,l.y,l.z)}r.deleteAttribute("normal"),r.deleteAttribute("uv");let h=rr(r,1e-5);r.dispose(),h.computeVertexNormals();let d=s(h.toNonIndexed());h.dispose();let f=d.attributes.position,g=d.attributes.normal,x=new Float32Array(f.count),m=new C,p=new C,y=new C,v=new C;for(let _=0;_<f.count;_+=3){m.fromBufferAttribute(f,_),p.fromBufferAttribute(f,_+1),y.fromBufferAttribute(f,_+2);let E=1-yi((m.y+p.y+y.y)/3,-2.48,-1.25);v.crossVectors(p.sub(m),y.sub(m)).normalize();for(let w=_;w<_+3;w++)u.fromBufferAttribute(g,w).lerp(v,E*.94).normalize(),g.setXYZ(w,u.x,u.y,u.z),x[w]=E}return d.setAttribute("aIceDamage",new tt(x,1)),d.computeBoundingBox(),d.computeBoundingSphere(),d}function Sf(s){let e=s?256:512,t=e/2,n=new Float32Array(e*t*4),i=new C(12,7.35,-21).normalize();for(let o=0;o<t;o++){let a=((o+.5)/t-.5)*Math.PI,l=Math.sin(a),c=Math.cos(a);for(let u=0;u<e;u++){let h=((u+.5)/e-.5)*Math.PI*2,d=c*Math.cos(h),f=c*Math.sin(h),g=.065+.06*Math.sin(h*3+.64)+.035*Math.sin(h*8),x=yi(l,g,g+.038),m=1-yi(l,-.37,-.055),p=.72+.28*Math.cos(h+1.12),y=Math.max(0,d*i.x+l*i.y+f*i.z),v=Math.pow(y,21),_=Math.pow(y,2700)*25,E=Math.exp(-Math.abs(l-g)*3.8),w=(o*e+u)*4;n[w]=.045+m*p*.4+x*(.12+E*.48)+x*(v*1.8+_),n[w+1]=.085+m*p*.55+x*(.24+E*.51)+x*(v*1.27+_*.8),n[w+2]=.145+m*p*.65+x*(.4+E*.5)+x*(v*.76+_*.55),n[w+3]=1}}let r=new os(n,e,t,en,Vn);return r.mapping=Rr,r.colorSpace=wt,r.needsUpdate=!0,r}function Ef({parent:s,own:e,geometry:t,material:n,random:i}){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.aIceDamage,l=[];for(let[ie,oe,Me,P,ae,H]of[[2,1,0,1,3,3],[2,-1,0,1,3,2],[0,1,2,1,2,3],[0,-1,2,1,2,3],[1,1,0,2,2,2],[1,-1,0,2,2,2]])for(let te=0;te<H;te++)for(let $=0;$<ae;$++){let fe=new C;fe.setComponent(ie,Mt.getComponent(ie)*oe),fe.setComponent(Me,(($+.28+i()*.44)/ae*2-1)*Mt.getComponent(Me)),fe.setComponent(P,((te+.28+i()*.44)/H*2-1)*Mt.getComponent(P)),l.push({point:fe,triangles:[],edges:new Map,pivot:new C,count:0})}let c=ie=>`${Math.round(ie.x*1e5)},${Math.round(ie.y*1e5)},${Math.round(ie.z*1e5)}`,u=[],h=new Map,d=new C;for(let ie=0;ie<r.count;ie++){let oe=c(d.fromBufferAttribute(r,ie));u.push(oe),h.has(oe)||h.set(oe,new C),h.get(oe).add(d.fromBufferAttribute(o,ie))}for(let ie of h.values())ie.normalize();let f=[],g=[],x=[],m=[],p=new Map,y=new C,v=new C,_=new C,E=new C,w=ie=>({p:new C().fromBufferAttribute(r,ie),n:new C().fromBufferAttribute(o,ie),inner:h.get(u[ie]),damage:a.getX(ie)}),R=(ie,oe,Me)=>({p:ie.p.clone().lerp(oe.p,Me),n:ie.n.clone().lerp(oe.n,Me).normalize(),inner:ie.inner.clone().lerp(oe.inner,Me).normalize(),damage:qe.lerp(ie.damage,oe.damage,Me)}),L=(ie,oe,Me,P)=>{if(_.crossVectors(E.copy(Me.p).sub(oe.p),d.copy(P.p).sub(oe.p)).lengthSq()<1e-16)return;let ae=m.length;for(let H of[oe,Me,P]){f.push(...H.p),g.push(...H.n),x.push(H.damage);let te=c(H.p);m.push(te),p.set(te,H.inner)}ie.triangles.push(ae),ie.pivot.add(oe.p).add(Me.p).add(P.p),ie.count+=3;for(let[H,te]of[[ae,ae+1],[ae+1,ae+2],[ae+2,ae]]){let $=m[H]<m[te]?`${m[H]}|${m[te]}`:`${m[te]}|${m[H]}`;ie.edges.has($)?ie.edges.delete($):ie.edges.set($,[H,te])}};for(let ie=0;ie<r.count;ie+=3){let oe=[w(ie),w(ie+1),w(ie+2)];y.copy(oe[0].p).add(oe[1].p).add(oe[2].p).multiplyScalar(1/3);let Me=Math.sqrt(Math.max(...oe.map(te=>te.p.distanceToSquared(y)))),P=Math.min(...l.map(te=>te.point.distanceToSquared(y))),ae=(Math.sqrt(P)+Me*2)**2,H=l.filter(te=>te.point.distanceToSquared(y)<=ae);for(let te of H){let $=oe;for(let fe of H){if(fe===te||$.length<3)continue;v.copy(fe.point).sub(te.point);let xe=(fe.point.lengthSq()-te.point.lengthSq())/2,b=[],M=$[$.length-1],N=v.dot(M.p)-xe;for(let q of $){let Y=v.dot(q.p)-xe;Y<=0!=N<=0&&b.push(R(M,q,N/(N-Y))),Y<=0&&b.push(q),M=q,N=Y}$=b}for(let fe=1;fe<$.length-1;fe++)L(te,$[0],$[fe],$[fe+1])}}let S=new Ke(f,3),T=new Ke(g,3),U=new Ke(x,1),G=l.filter(ie=>ie.count),ne=G.reduce((ie,oe)=>ie+oe.triangles.length*6+oe.edges.size*6,0),I={position:new Float32Array(ne*3),normal:new Float32Array(ne*3),aIceDamage:new Float32Array(ne),aShardPivot:new Float32Array(ne*3),aShardVelocity:new Float32Array(ne*3),aShardAxis:new Float32Array(ne*3),aShardTurn:new Float32Array(ne*2)},O=new C,X=new C,se=new C,Z=new C,Q=new C,j=new C,pe=new C,me=new C,ee=0;for(let ie of G){ie.pivot.multiplyScalar(1/ie.count);let oe=ie.pivot.clone().divide(Mt).normalize().multiplyScalar(2.6+i()*2.5),Me=new C(i()-.5,i()-.5,i()-.5).normalize(),P=(i()>.5?1:-1)*(.34+i()*.7),ae=(ie.pivot.y/Mt.y*.5+.5)*.1+i()*.024,H=.15+i()*.15,te=($,fe,xe)=>{let b=ee*3;$.toArray(I.position,b),fe.toArray(I.normal,b),ie.pivot.toArray(I.aShardPivot,b),oe.toArray(I.aShardVelocity,b),Me.toArray(I.aShardAxis,b),I.aIceDamage[ee]=xe,I.aShardTurn[ee*2]=P,I.aShardTurn[ee*2+1]=ae,ee++};for(let $ of ie.triangles){for(let fe=0;fe<3;fe++){let xe=$+fe;O.fromBufferAttribute(S,xe),X.fromBufferAttribute(T,xe),te(O,X,U.getX(xe))}for(let fe of[2,1,0]){let xe=$+fe;O.fromBufferAttribute(S,xe),X.copy(p.get(m[xe])),O.addScaledVector(X,-H),X.negate(),te(O,X,U.getX(xe)*.7)}}for(let[$,fe]of ie.edges.values()){se.fromBufferAttribute(S,$),Z.fromBufferAttribute(S,fe),Q.copy(se).addScaledVector(p.get(m[$]),-H),j.copy(Z).addScaledVector(p.get(m[fe]),-H),pe.crossVectors(O.copy(Q).sub(se),me.copy(Z).sub(se)).normalize();for(let xe of[se,j,Z,se,Q,j])te(xe,pe,.56)}}let ue=e(new rt);for(let[ie,oe]of Object.entries(I))ue.setAttribute(ie,new tt(oe,ie==="aIceDamage"?1:ie==="aShardTurn"?2:3));ue.computeBoundingSphere();let Re={value:0},Ce=n.onBeforeCompile,be=n.customProgramCacheKey();n.onBeforeCompile=ie=>{Ce(ie),ie.uniforms.uIceBreak=Re,ie.vertexShader=ie.vertexShader.replace("#include <common>",`#include <common>
      attribute vec3 aShardPivot,aShardVelocity,aShardAxis;attribute vec2 aShardTurn;uniform float uIceBreak;
      float shardTravel(){return smoothstep(aShardTurn.y,.94,uIceBreak);}
      mat3 shardRotation(){
        float angle=shardTravel()*aShardTurn.x,s=sin(angle),c=cos(angle),t=1.-c;vec3 a=aShardAxis;
        return mat3(t*a.x*a.x+c,t*a.x*a.y+s*a.z,t*a.x*a.z-s*a.y,
          t*a.x*a.y-s*a.z,t*a.y*a.y+c,t*a.y*a.z+s*a.x,
          t*a.x*a.z+s*a.y,t*a.y*a.z-s*a.x,t*a.z*a.z+c);
      }`).replace("#include <beginnormal_vertex>",`#include <beginnormal_vertex>
objectNormal=shardRotation()*objectNormal;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        float travel=shardTravel();
        transformed=shardRotation()*(position-aShardPivot)+aShardPivot+aShardVelocity*travel;
        transformed.y-=travel*travel*.80;`)},n.customProgramCacheKey=()=>`${be}-fracture-cells`;let Pe=new Ge(ue,n);return Pe.name="The ice shell breaking along its own fractures",Pe.frustumCulled=!1,Pe.visible=!1,Pe.renderOrder=2,s.add(Pe),{count:G.length,update(ie){Re.value=ie,Pe.visible=ie>.001&&ie<.998,n.opacity=1-yi(ie,.46,1)}}}var Xi=12,c_=2.9;function wf(){let s=Array.from({length:Xi},()=>new C),e=Array.from({length:Xi},()=>new ot),t=new Float64Array(Xi).fill(-1/0),n={uTraceStart:{value:s},uTraceEnd:{value:e},uTracePower:{value:0}},i=new C,r=new C,o=-1,a=!1,l=-1/0,c=0;return{uniforms:n,contact(u,h,d){i.copy(u).applyMatrix4(h);let f=a&&d-l<.34&&i.distanceToSquared(r)<5.8;(!f||i.distanceToSquared(s[o])>=.11)&&(o=(o+1)%Xi,s[o].copy(f?r:i)),e[o].set(i.x,i.y,i.z,1),r.copy(i),t[o]=l=d,a=!0},lift(){a=!1},update(u){let h=0;c=0;for(let d=0;d<Xi;d++){let f=1-qe.smoothstep(u-t[d],.15,c_);e[d].w=f,h=Math.max(h,f),f>.001&&c++}n.uTracePower.value=h},get count(){return c}}}var Da=`
  uniform vec3 uTraceStart[${Xi}];uniform vec4 uTraceEnd[${Xi}];uniform float uTracePower;
  float contactTrace(vec3 p,float radius){
    if(uTracePower<.001)return 0.;
    float mask=0.;
    for(int j=0;j<${Xi};j++){
      vec3 origin=uTraceStart[j],stroke=uTraceEnd[j].xyz-origin,delta=p-origin;
      float along=clamp(dot(delta,stroke)/max(.00001,dot(stroke,stroke)),0.,1.);
      vec3 lateral=delta-stroke*along;
      mask=max(mask,(1.-smoothstep(radius*.48,radius,length(lateral)))*uTraceEnd[j].w);
    }
    return mask;
  }`;var Tf=`
  uniform vec3 uContact,uStrike,uInspectionPoint,uResonanceColor;
  uniform float uContactStrength,uStrikeAge,uInspection;
  vec2 lightPath(vec3 p,vec3 origin){
    vec3 face=abs(origin)/vec3(2.75,3.05,2.45);
    vec3 axis=face.x>face.y&&face.x>face.z ? vec3(sign(origin.x),0.,0.)
      : face.y>face.z ? vec3(0.,sign(origin.y),0.) : vec3(0.,0.,sign(origin.z));
    vec3 ray=normalize(axis+vec3(.14,.12,.06));
    vec3 delta=p-origin;
    float depth=dot(delta,ray);
    return vec2(length(delta-depth*ray),abs(depth));
  }
  float specimenLightAt(vec3 p){
    if(uContactStrength<.0005&&uStrikeAge>=2.15)return 0.;
    vec2 h=lightPath(p,uContact),s=lightPath(p,uStrike);
    float beam=exp(-h.x*h.x/(.40+h.y*.26))*exp(-h.y*.18);
    float travel=s.x+.27*s.y;
    float front=(travel-.16-uStrikeAge*3.32)/(.19+uStrikeAge*.19);
    float pulse=exp(-front*front)*exp(-uStrikeAge*1.45);
    return uContactStrength*beam+pulse*(1.-smoothstep(1.65,2.15,uStrikeAge));
  }`,fu=`
  float lithicHash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float lithicNoise(vec2 p){
    vec2 c=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(lithicHash(c),lithicHash(c+vec2(1,0)),f.x),
               mix(lithicHash(c+vec2(0,1)),lithicHash(c+1.),f.x),f.y);
  }`;function pu(s,e,t=!1){s.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      uniform mat4 uWorldToIce; varying vec3 vInIce,vRock;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vInIce=(uWorldToIce*modelMatrix*vec4(position,1.)).xyz;vRock=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vInIce,vRock;
      ${fu}
      ${Tf}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec2 cutUv=vec2(vRock.x+vRock.z*.57,vRock.y);
        float growth=lithicNoise(cutUv*2.7),grit=lithicNoise(cutUv*42.);
        ${t?`
        // Successive growth pauses leave fine transverse ribs. Slow zoning
        // and milky inclusions remain legible across the flat prism faces.
        float growthZone=smoothstep(.36,.85,lithicNoise(cutUv*vec2(4.2,1.8))+.16*sin(vRock.y*9.));
        float layer=vRock.y*19.+growth*.78+vRock.z*.85;
        float rib=1.-smoothstep(.035,.19+min(.2,fwidth(layer)),abs(fract(layer)-.5));
        rib*=1.-smoothstep(.23,.75,fwidth(layer));
        float chip=(1.-smoothstep(.035,.10,abs(growth-.55)))*smoothstep(.56,.81,grit);
        diffuseColor.rgb=mix(diffuseColor.rgb*vec3(.80,.92,.97),vec3(.46,.66,.65),growthZone*.56+rib*.21);
        roughnessFactor=clamp(roughnessFactor+growthZone*.11+chip*.24-rib*.12,.07,.48);
        float mineralRelief=.0019*rib+.0029*chip;
        `:`
        // Tilted bedding crosses the mineral face and wraps around its break.
        float bed=vRock.y*2.3+vRock.x*.34-vRock.z*.46+growth*.7;
        float seam=abs(fract(bed)-.5);
        float vein=(1.-smoothstep(.018,.081+min(.12,fwidth(bed)),seam))*smoothstep(.17,.68,growth);
        float bedColor=.5+.5*sin(bed*3.14+growth*2.);
        diffuseColor.rgb*=.69+.44*growth+.34*grit+.24*bedColor;
        diffuseColor.rgb=mix(diffuseColor.rgb,vec3(.41,.38,.30),vein*.65);
        roughnessFactor=clamp(roughnessFactor-.25*vein+grit*.10,.34,.88);
        float mineralRelief=grit*.022+vein*.011;
        `}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        vec3 materialDx=dFdx(-vViewPosition),materialDy=dFdy(-vViewPosition);
        vec3 rockX=cross(materialDy,normal),rockY=cross(normal,materialDx);
        float detRock=dot(materialDx,rockX);
        normal=normalize(max(.000001,abs(detRock))*normal-sign(detRock)*(dFdx(mineralRelief)*rockX+dFdy(mineralRelief)*rockY));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        float cutLight=specimenLightAt(vInIce);
        float cutFacet=.20+.80*abs(dot(normal,normalize(vec3(-.52,.48,.70))));
        float underLens=exp(-dot(vInIce-uInspectionPoint,vInIce-uInspectionPoint)*.74);
        totalEmissiveRadiance+=uResonanceColor*cutFacet*(cutLight*.84+underLens*uInspection*.17);`)},s.customProgramCacheKey=()=>"lab-cut-mineral-v2-"+t}function Na(s,e={}){let t=e.energy||{value:0},n=e.seed||{value:0},i=e.solid||{value:1};return s.extensions={...s.extensions,derivatives:!0},s.onBeforeCompile=r=>{r.uniforms.uFrostEnergy=t,r.uniforms.uFrostSeed=n,r.uniforms.uIceSolid=i,r.uniforms.uIceHalf={value:Mt},e.optics&&Object.assign(r.uniforms,e.optics),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute float aIceDamage;
      varying vec3 vFrostPosition,vFrostNormal,vFrostView;varying float vFrostDamage;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFrostPosition=position;vFrostNormal=normal;vFrostDamage=aIceDamage;
        vFrostView=inverseTransformDirection(cameraPosition-(modelMatrix*vec4(position,1.)).xyz,modelMatrix);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uFrostEnergy,uFrostSeed,uIceSolid;uniform vec3 uIceHalf;
      ${e.optics?Tf+Da:""}
      varying vec3 vFrostPosition,vFrostNormal,vFrostView;varying float vFrostDamage;
      float frostHash(vec3 p){p=fract(p*.3183099+vec3(.1,.3,.7));p*=17.;return fract(p.x*p.y*p.z*(p.x+p.y+p.z));}
      float frostNoise(vec3 p){
        vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
        return mix(mix(mix(frostHash(i),frostHash(i+vec3(1,0,0)),f.x),mix(frostHash(i+vec3(0,1,0)),frostHash(i+vec3(1,1,0)),f.x),f.y),
          mix(mix(frostHash(i+vec3(0,0,1)),frostHash(i+vec3(1,0,1)),f.x),mix(frostHash(i+vec3(0,1,1)),frostHash(i+vec3(1,1,1)),f.x),f.y),f.z);
      }`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        vec3 iceP=vFrostPosition+vec3(uFrostSeed*2.1,uFrostSeed*.7,-uFrostSeed*.3);
        vec3 frostFace=abs(vFrostPosition/uIceHalf);
        float frostEdge=max(min(frostFace.x,frostFace.y),max(min(frostFace.x,frostFace.z),min(frostFace.y,frostFace.z)));
        vec3 warp=vec3(frostNoise(iceP*.65),frostNoise(iceP*.65+7.3),frostNoise(iceP*.65-4.1));
        float cloud=frostNoise(iceP*.84+warp*.75)*.64+frostNoise(iceP*2.7)*.36;
        float frostCloud=smoothstep(.39,.71,cloud);
        vec3 faceWeight=pow(abs(normalize(vFrostNormal)),vec3(8.));
        faceWeight/=max(dot(faceWeight,vec3(1.)),.001);
        float windowRadius=dot(faceWeight,vec3(length(frostFace.yz),length(frostFace.xz),length(frostFace.xy)));
        float window=1.-smoothstep(.24,.92,windowRadius);
        frostCloud*=1.-window*.68;
        float frostRime=smoothstep(.79,1.035,frostEdge+frostNoise(iceP*7.1)*.105);
        float grainFootprint=max(length(dFdx(iceP)),length(dFdy(iceP)))*64.;
        float grain=mix(frostNoise(iceP*64.),.48,smoothstep(.5,1.7,grainFootprint));
        grain=smoothstep(.22,.80,grain);
        float frostScatter=clamp(frostRime*(.24+grain*.45)+frostCloud*(.25+grain*.14)+vFrostDamage*(.38+grain*.34),0.,.93);
        float clearLens=0.,swipe=0.,iceLip=0.;
        ${e.optics?`
        vec3 towardEye=normalize(vFrostView),offset=vFrostPosition-uInspectionPoint;
        float forward=dot(offset,towardEye);
        float lensRadius=length(offset-forward*towardEye)+(cloud-.5)*.34;
        clearLens=uInspection*(1.-smoothstep(.65,1.8,lensRadius))*smoothstep(.05,.6,forward);
        vec3 brushedP=vFrostPosition+(warp-.5)*.16+normalize(vFrostNormal)*(grain-.5)*.038;
        swipe=contactTrace(brushedP,.50+(cloud-.5)*.36+(grain-.5)*.062);
        // The polished centre conducts the view; a thin wet rime at its two
        // margins refracts the studio light and slowly crystallizes again.
        float fold=(swipe-.31)*4.6;
        float meltCatch=.15+.85*smoothstep(.31,.72,cloud*.70+grain*.30);
        iceLip=exp(-fold*fold)*smoothstep(.014,.14,swipe)*uTracePower*meltCatch;
        clearLens=max(clearLens,swipe);
        frostScatter*=1.-clearLens*.98;`:""}
        roughnessFactor=clamp(roughnessFactor+frostScatter*.47+frostCloud*.055,.115,.72);
        roughnessFactor=mix(roughnessFactor,.036,clearLens);
        diffuseColor.rgb=mix(mix(diffuseColor.rgb,vec3(.84,.87,.91),frostScatter*.43),vec3(.99),clearLens);`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
        float detailFade=1.-smoothstep(.3,1.1,max(length(dFdx(iceP)),length(dFdy(iceP)))*23.);
        float relief=frostNoise(iceP*2.6)*.0036+frostNoise(iceP*23.)*detailFade*(.0004+frostRime*.0014+vFrostDamage*.0032);
        vec3 iceDx=dFdx(-vViewPosition),iceDy=dFdy(-vViewPosition);
        vec3 iceRx=cross(iceDy,normal),iceRy=cross(normal,iceDx);
        float iceDet=dot(iceDx,iceRx);
        relief+=iceLip*.015;
        vec3 iceGradient=sign(iceDet)*(dFdx(relief)*iceRx+dFdy(relief)*iceRy);
        normal=normalize(max(abs(iceDet),.000001)*normal-iceGradient*(1.-.92*clearLens));`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
        totalEmissiveRadiance+=vec3(.13,.22,.31)*uFrostEnergy*(.04+frostRime*.15+vFrostDamage*.12);
        ${e.optics?`
        float scatteredLight=specimenLightAt(vFrostPosition);
        float strata=abs(sin(dot(iceP,vec3(3.9,7.1,5.4))+(cloud-.5)*21.));
        float brightEdge=1.-smoothstep(.04,.32,strata);
        vec3 rimeReflection=mix(vec3(.23,.77,1.2),vec3(1.10,.78,.47),clamp(.5+.5*dot(normal,vec3(-.67,.72,.11))+.22*(grain-.5),0.,1.));
        totalEmissiveRadiance+=rimeReflection*iceLip*(.18+.62*grain)
          +uResonanceColor*scatteredLight*(.15+.41*frostScatter+.16*grain+.28*brightEdge)*(1.-swipe*.73);`:""}`).replace("#include <transmission_fragment>",st.transmission_fragment.replace("material.transmission = transmission;","material.transmission = mix(transmission * (1. - frostScatter * .62), .995, clearLens);").replace("material.thickness = thickness;",`
          vec3 iceRay=refract(-normalize(vFrostView),normalize(vFrostNormal),1./1.31);
          vec3 raySign=mix(vec3(-1.),vec3(1.),step(vec3(0.),iceRay));
          vec3 exitDistance=(raySign*uIceHalf-vFrostPosition)/(raySign*max(abs(iceRay),vec3(.0001)));
          float icePath=clamp(min(exitDistance.x,min(exitDistance.y,exitDistance.z)),.25,9.);
          material.thickness=mix(mix(thickness,icePath,uIceSolid),.26,clearLens);`))},s.customProgramCacheKey=()=>"lab-continuous-frost-volume-v9-"+!!e.optics,s}function Af({parent:s,own:e,phone:t,snowNormal:n}){let i={uReveal:{value:0},uCharge:{value:0},uWallPulse:{value:-1}},r=24,o=38,a=-1.02,l=86,c=Math.PI*2/r,u=o*Math.tan(c*.5),h=[],d=[],f=[],g=new re;for(let y=0;y<r;y++){let v=y*c,_=Math.cos(v),E=-Math.sin(v);for(let[R,L]of[[-u,.44],[-u+.16,0],[u-.2,0],[u-.06,.44],[u,.44]]){g.set((o+L)*Math.sin(v)+_*R,(o+L)*Math.cos(v)+E*R);for(let S of[a,l])h.push(g.x,S,g.y),d.push(R/u,S,y,L)}let w=y*10;for(let R=0;R<4;R++){let L=w+R*2;f.push(L,L+1,L+2,L+1,L+3,L+2)}}let x=e(new rt);x.setAttribute("position",new Ke(h,3)),x.setAttribute("aPanel",new Ke(d,4)),x.setIndex(f);let m=new Ge(x,e(new it({uniforms:i,side:Kt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aPanel;varying vec4 vPanel;varying vec2 vRoom;
      void main(){vPanel=aPanel;vRoom=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform float uReveal,uCharge,uWallPulse;varying vec4 vPanel;varying vec2 vRoom;
      ${fu}
      void main(){
        float face=vPanel.x,h=vPanel.y+1.,bay=floor(vPanel.z+.5),joint=vPanel.w/.44;
        float x=face*5.,y=max(0.,h);
        float rock=lithicNoise(vec2(x*.65+bay*2.,h*.32));
        float bedding=lithicNoise(vec2(x*.80+bay*16.,h*3.7+rock*1.16));
        float fleck=lithicNoise(vec2(x*13.+bay,h*11.));
        float lamp=1.-step(.5,mod(bay+1.,3.));
        float cool=step(.5,mod(bay+1.,6.));
        vec3 tint=mix(vec3(1.06,.60,.29),vec3(.30,.75,.84),cool);
        float grazing=exp(-abs(x+.56)*.58/(1.+y*.13))*exp(-y*.135);
        float beam=exp(-abs(x+.56)*2.4/(1.+y*.17))*exp(-y*.33);
        float slot=exp(-abs(h-.32)*15.)*(1.-smoothstep(.42,.68,abs(x+.56)));
        float blueSky=max(0.,dot(normalize(vRoom),vec2(.78,-.63)));
        vec3 basalt=vec3(.014,.035,.039)*(.51+.51*rock+.25*bedding+.15*fleck);
        basalt+=vec3(.014,.031,.032)*blueSky*(.42+.58*smoothstep(0.,18.,y));
        basalt+=tint*lamp*(grazing*(.155+.18*rock)+beam*.23+slot*.91);
        basalt*=1.-joint*.78;
        // Light scattered by the moving floor wave climbs along the actual
        // panel it hits. The return is delayed behind the nearer floor front.
        if(uWallPulse>=0.){
          float drift=4.8*(uWallPulse-.75)+.55*face+sin(bay*2.4);
          float d=(y-drift-.28*sin(x*1.5))/1.16;
          float bounce=exp(-d*d)*exp(-y*.084)*(.16+.84*grazing);
          float vein=1.-smoothstep(.04,.56,abs(sin(x*4.+h*1.8+bedding*3.4)));
          basalt+=vec3(.12,.52,.61)*bounce*(.22+vein*.77)*(1.-joint)*(1.-smoothstep(2.05,3.35,uWallPulse));
        }
        basalt+=tint*lamp*grazing*uCharge*.13;
        gl_FragColor=vec4(basalt,uReveal);
      }`})));m.name="Basalt wall bays and recessed uplights",m.renderOrder=-10,s.add(m);let p=new Ge(e(new js(39.5,t?96:192)),e(new Ft({color:2636864,roughness:.46,metalness:.37,envMapIntensity:.41,fog:!1,transparent:!0,opacity:0,normalMap:n,normalScale:new re(.12,.12)})));return p.name="Polished basalt chamber floor",p.material.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vStoneFloor;${fu}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
        float layer=lithicNoise(vStoneFloor*vec2(.43,2.4)+lithicNoise(vStoneFloor*.32));
        diffuseColor.rgb*=.72+.42*layer;roughnessFactor+=layer*.085;
        // A narrow broken reflection sits directly beneath each recessed lamp.
        float yaw=atan(vStoneFloor.y,vStoneFloor.x)*3.81971863;
        float floorBay=floor(yaw+.5),dist=max(0.,38.-length(vStoneFloor));
        float floorX=(fract(yaw+.5)-.5)*10.;
        float reflection=exp(-abs(floorX+.56)*1.35/(1.+dist*.045))*exp(-dist*.135);
        float lamps=1.-step(.5,mod(floorBay+1.,3.));
        vec3 reflected=mix(vec3(.47,.23,.095),vec3(.12,.37,.42),step(.5,mod(floorBay+1.,6.)));
        totalEmissiveRadiance+=lamps*reflection*reflected*(.47+.53*layer);`),y.vertexShader=y.vertexShader.replace("#include <common>",`#include <common>
      varying vec2 vStoneFloor;`).replace("#include <begin_vertex>",`#include <begin_vertex>
      vStoneFloor=vec2(-position.y,position.x);`)},p.material.customProgramCacheKey=()=>"lab-polished-basalt-v1",p.rotation.x=-Math.PI/2,p.position.y=-.96,p.receiveShadow=!0,s.add(p),{update(y,v,_){i.uReveal.value=y,i.uCharge.value=v,i.uWallPulse.value=_>=.5&&_<3.35?_:-1,m.visible=p.visible=y>.005,p.material.opacity=y}}}function Rf({own:s,random:e,phone:t,mid:n}){let i=[],r=[],o=[],a=(p,y,v)=>p.push(...y,...v),l=(p,y,v,_,E=0)=>{let w=p.clone(),R=E?6:15;for(let L=0;L<R;L++){let S=w.clone().addScaledVector(y,v/R);if(S.x+=(e()-.5)*.08,S.y+=(e()-.5)*.08,S.z+=(e()-.5)*.04,Math.abs(S.x)>2.48||Math.abs(S.y)>2.74||Math.abs(S.z)>2.04)break;if(a(E?r:i,w,S),!E&&L>1&&L%4===0){let U=new C(y.y*(e()>.5?1:-1),-y.x,.12).normalize();l(S,U,.18+e()*.4,_*.55,1)}let T=w.clone().add(new C(.018,-.008,_));o.push(...w,...S,...T),w=S}};for(let p=0;p<8;p++){let y=new C((e()-.5)*4.6,p<5?-2.3+e()*.9:.8+e()*1.8,(e()-.5)*3.7),v=e()*Math.PI*2;l(y,new C(Math.cos(v),Math.sin(v),(e()-.5)*.2),.55+e()*1.15,.025+e()*.045)}let c=p=>{let y=s(new rt);return y.setAttribute("position",new Ke(p,3)),y},u=c(i),h=c(r),d=c(o);d.computeVertexNormals();let f=s(new Qs(1,1)),g=t?160:n?300:580,x=[],m=new ft;for(let p=0;p<g;p++){let y=p%5;m.position.set((e()-.5)*4.85,(e()-.5)*5.3,(y-2)*.82+(e()-.5)*.32);let v=.003+Math.pow(e(),3)*.01;m.scale.set(v,v*(1.1+e()*1.8),v*.65),m.rotation.set(e()*.3,e()*Math.PI,e()*.4-.2),m.updateMatrix(),x.push(m.matrix.clone())}return{bubbleCount:g,attach(p){let y=new Ut;y.name="Trapped air and internal fractures";let v=s(new Ui({color:13097702,alphaHash:!0,opacity:.1,depthWrite:!1})),_=s(new Ui({color:12637407,alphaHash:!0,opacity:.045,depthWrite:!1})),E=s(new Wt({color:13097444,alphaHash:!0,opacity:.055,depthWrite:!1,side:Kt})),w=s(new Ot({color:13294821,roughness:.21,metalness:.05,clearcoat:.4,envMapIntensity:1.05,alphaHash:!0,opacity:.28,depthWrite:!1})),R=new cn(f,w,g);return x.forEach((L,S)=>R.setMatrixAt(S,L)),y.add(new as(u,v),new as(h,_),new Ge(d,E),R),p.add(y),{update(L,S){y.visible=L>.005,v.opacity=L*(.1+S*.1),_.opacity=L*(.045+S*.055),E.opacity=L*(.055+S*.035),w.opacity=L*.28}}}}}function Cf({parent:s,own:e,random:t,geometry:n,material:i,energy:r,seed:o}){let a=Na(e(i.clone()),{energy:r,seed:o,solid:{value:0}});return a.thickness=.24,a.transparent=!0,Ef({parent:s,own:e,random:t,geometry:n,material:a})}function u_({parent:s,own:e,phone:t,random:n}){let i=[[.001,.253],[1.66,.253],[1.69,.206],[1.94,.206],[1.96,.17],[3.6,.17],[3.64,.151],[3.73,-.181],[3.76,-.196],[4.75,-.196],[4.96,-.203],[5.06,-.543],[5.09,-.564],[6.31,-.564],[6.42,-.925],[6.46,-.946],[18.8,-.946]],r={value:0},o=new Ge(e(new Js(i.map(([g,x])=>new re(g,x)),t?128:224)),e(new it({uniforms:{uAge:r},transparent:!0,depthWrite:!1,side:Kt,forceSinglePass:!0,blending:ss,vertexShader:"varying vec3 vRoom;void main(){vRoom=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
        uniform float uAge; varying vec3 vRoom;
        void main(){
          vec2 p=vRoom.xz;float r=length(p);
          float t=uAge,front=.55+6.1*t-.42*t*t;
          float ridge=.14*sin(p.x*2.6+p.y*.48)+.11*sin(p.y*2.4-p.x*.84);
          float separation=front-r-ridge;
          float leading=exp(-abs(separation)*6.8);
          float tail=max(0.,separation),wake=exp(-tail*.98)*smoothstep(-.24,.20,separation);
          float glass=abs(sin(4.5*p.x+2.7*p.y+3.*sin(.85*p.y-.6*p.x)+2.15*tail));
          float threads=1.-smoothstep(.02,.48,glass);
          float arc=.64+.36*sin(p.x*1.4-p.y*1.13+.8*sin(p.y*1.76));
          float fade=(1.-smoothstep(2.15,3.35,t))*smoothstep(.0,.10,t);
          vec3 light=vec3(.53,1.25,1.70)*leading*(.46+.68*arc)
            +vec3(.20,.57,1.02)*wake*(.21+threads*.88)*arc
            +vec3(1.28,.64,.26)*exp(-abs(separation+.16)*13.)*arc;
          gl_FragColor=vec4(light,fade);
        }`})));o.name="Refracted discharge over the display and floor",o.renderOrder=4,s.add(o);let a=t?520:1400,l=new Float32Array(a*3),c=new Float32Array(a*4);for(let g=0;g<a;g++){let x=n()*Math.PI*2,m=1.34+n()*8.7;l.set([Math.cos(x)*m,m<1.94?.24:m<3.65?.17:m<4.98?-.2:m<6.34?-.56:-.94,Math.sin(x)*m],g*3),c.set([n(),n(),n(),n()],g*4)}let u=e(new rt);u.setAttribute("position",new tt(l,3)),u.setAttribute("aFlight",new tt(c,4));let h=new ot,d={value:900},f=new Pn(u,e(new it({uniforms:{uAge:r,uHeight:d},transparent:!0,depthWrite:!1,blending:ss,vertexShader:`
      uniform float uAge,uHeight;attribute vec4 aFlight;varying float vIntensity,vGlint;
      void main(){
        float r=length(position.xz);
        float launch=(6.1-sqrt(max(0.,37.21-1.68*(r-.55))))/.84+aFlight.x*.11;
        float t=max(0.,uAge-launch);
        float life=.32+aFlight.y*.59;
        float unit=clamp(t/life,0.,1.);
        vec3 p=position;
        p.xz+=position.xz/r*t*(.66+1.8*aFlight.z);
        p.y+=4.*unit*(1.-unit)*(.18+aFlight.y*.99)+.03;
        vec4 view=modelViewMatrix*vec4(p,1.);
        vGlint=aFlight.w;
        vIntensity=smoothstep(0.,.09,unit)*(1.-smoothstep(.39,1.,unit))*(.46+.54*aFlight.z);
        gl_PointSize=clamp((.026+aFlight.w*.036)*uHeight*projectionMatrix[1][1]/max(1.,-view.z),1.,10.);
        gl_Position=projectionMatrix*view;
      }`,fragmentShader:`
      varying float vIntensity,vGlint;
      void main(){
        vec2 p=gl_PointCoord*2.-1.;float r=dot(p,p);
        float bead=(1.-smoothstep(.01,1.,r))*(.47+.53*(1.-smoothstep(.02,.18,r)));
        gl_FragColor=vec4(mix(vec3(.52,.98,1.32),vec3(1.55,1.25,.86),vGlint*vGlint),bead*vIntensity);
      }`})));return f.name="Airborne frost behind the discharge",f.renderOrder=5,f.frustumCulled=!1,f.onBeforeRender=g=>{d.value=g.getCurrentViewport(h).w},s.add(f),g=>{r.value=g,o.visible=g>=0&&g<3.35,f.visible=g>=0&&g<2.9}}function Pf({parent:s,own:e,phone:t,random:n,snowNormal:i}){let r=t?96:192,o=e(new Ft({color:7373199,metalness:.72,roughness:.34,envMapIntensity:1.15})),a=e(new Ft({color:11846606,metalness:.24,roughness:.58,normalMap:i,normalScale:new re(.12,.12)})),l=e(new Wt({color:new He(1.05,1.27,1.48),transparent:!0,opacity:.5,toneMapped:!1})),c=new cn(e(new sn(.024,.017,.19)),o,120),u=new ft;for(let m=0;m<c.count;m++){let p=m/c.count*Math.PI*2;u.position.set(Math.sin(p)*4.64,-.207,Math.cos(p)*4.64),u.rotation.set(0,p,0),u.scale.set(1,1,m%10===0?2:1),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}c.name="Etched radial scale",s.add(c);for(let[m,p]of[[6.23,-.575],[5.02,-.56],[3.7,-.2],[2,.177]]){let y=new Ge(e(new hs(m,.018,6,r)),o);y.rotation.x=Math.PI/2,y.position.y=p,s.add(y)}let h=new Ge(e(new ls(1.65,1.65,.032,r)),a);h.position.y=.213,s.add(h);let d=new cn(e(new sn(.032,.19,.09)),o,t?96:160);for(let m=0;m<d.count;m++){let p=m/d.count*Math.PI*2;u.position.set(Math.sin(p)*6.31,-.77,Math.cos(p)*6.31),u.rotation.set(0,p,0),u.scale.set(1,1,1),u.updateMatrix(),d.setMatrixAt(m,u.matrix)}d.name="Display rim lamellae",s.add(d);let f=new Ut;f.position.y=.21,s.add(f);for(let m=0;m<3;m++){let p=new Ge(e(new hs(3.31,.015,6,r/3,Math.PI*.46)),l);p.rotation.set(Math.PI/2,0,m*Math.PI*2/3),f.add(p)}let g=new Ge(e(new Dr(6.5,6.5)),e(new it({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.10,.15,.19,exp(-r*r*7.)*.18*(1.-smoothstep(.65,1.,r)));}"})));g.rotation.x=-Math.PI/2,g.position.y=.248,s.add(g);let x=u_({parent:s,own:e,phone:t,random:n});return{update(m,p,y){f.rotation.y=m*.035,l.opacity=.46+p*.42,x(y)}}}var Bt=qe.smoothstep,Ua=qe.clamp,qi=11.4,gs=[0,11.6,23.2],Un=[{at:0,p:[3.7,4.4,14.9],l:[-.95,2.95,0]},{at:.24,p:[6.1,6.65,17.5],l:[0,3.7,0]},{at:.51,p:[7.1,6.9,12],l:[0,7.3,0]},{at:.72,p:[5,10,13.2],l:[0,10.1,0]},{at:1,p:[1.15,12.1,15.35],l:[0,qi,0]},{at:1.38,p:[.45,12,15.6],l:[0,qi,0]},{at:2,p:[12.75,12.1,15.35],l:[11.6,qi,0]},{at:2.17,p:[12.05,12,15.6],l:[11.6,qi,0]},{at:2.56,p:[24.35,12.1,15.35],l:[23.2,qi,0]},{at:2.82,p:[23.65,12,15.6],l:[23.2,11.35,0]},{at:3,p:[25,11.9,16.5],l:[23.2,10.25,0]},{at:3.45,p:[26.2,12.1,16.8],l:[23.2,10.1,0]},{at:4,p:[27.2,12,17.8],l:[22.8,9.95,0]}],Lf=s=>Un.map((e,t)=>e[s].map((n,i)=>{let r=Un[Math.max(0,t-1)],o=Un[Math.min(Un.length-1,t+1)],a=e.at-r.at,l=o.at-e.at,c=a?(n-r[s][i])/a:0,u=l?(o[s][i]-n)/l:0;if(!a)return u;if(!l)return c;if(c*u<=0)return 0;let h=2*l+a,d=l+2*a;return(h+d)/(h/c+d/u)})),h_=Lf("p"),d_=Lf("l");function If(s,e,t,n,i){let r=Un[s],o=Un[s+1],a=o.at-r.at,l=e*e,c=l*e;for(let u=0;u<3;u++)i.setComponent(u,(2*c-3*l+1)*r[t][u]+(c-2*l+e)*a*n[s][u]+(-2*c+3*l)*o[t][u]+(c-l)*a*n[s+1][u])}function mu(s,e,t){let n=Ua(s,0,4),i=Un.length-2;for(let c=0;c<Un.length-1;c++)if(n<=Un[c+1].at){i=c;break}let r=(n-Un[i].at)/(Un[i+1].at-Un[i].at);If(i,r,"p",h_,t.position),If(i,r,"l",d_,t.target);let o=1-Bt(e,.58,1.05),a=Bt(n,.38,.95),l=1+o*qe.lerp(.49,.64,a);return t.position.sub(t.target).multiplyScalar(l).add(t.target),t.target.x+=o*.86*(1-a),t.target.y+=o*(a*.24-(1-a)*.54-Bt(n,2.84,3)*1.18),t.fov=42+a*3+o*6,t}function Df({scene:s,crystalScene:e,stoneScene:t,snowNormal:n,iceEnvironment:i,phone:r,mid:o}){let a=new Set,l=k=>(a.add(k),k),c=new Ut;c.name="Frozen exhibits",s.add(c);let u=91327,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),d=new Map;for(let k of[e,t])k.updateMatrixWorld(!0),k.traverse(_e=>{if(!_e.isMesh)return;let we=l(_e.geometry.clone());if(we.applyMatrix4(_e.matrixWorld),we.center(),/^Shard[0-5]$/.test(_e.name)){we.computeBoundingBox();let De=we.boundingBox.getSize(new C);De.z>De.y&&De.z>De.x?we.rotateX(-Math.PI/2):De.x>De.y&&we.rotateZ(Math.PI/2)}if(we.computeVertexNormals(),we.computeBoundingBox(),!we.attributes.uv){let De=we.attributes.position,Ne=we.attributes.normal,le=new Float32Array(De.count*2);for(let D=0;D<De.count;D++){let ge=Math.abs(Ne.getX(D)),ce=Math.abs(Ne.getY(D)),Fe=Math.abs(Ne.getZ(D));le[D*2]=(ge>ce&&ge>Fe?De.getZ(D):De.getX(D))*.24,le[D*2+1]=(ce>ge&&ce>Fe?De.getZ(D):De.getY(D))*.24}we.setAttribute("uv",new tt(le,2))}d.set(_e.name,we)});if(!d.has("Gem")||!d.has("Gate"))throw new Error("The Lab specimen archive is incomplete.");let f=l(new Ft({color:6451834,roughness:.68,metalness:.035,normalMap:n,normalScale:new re(.21,.21),envMap:i,envMapIntensity:1})),g=l(new Ot({color:7187630,roughness:.17,metalness:.07,clearcoat:.42,clearcoatRoughness:.12,envMap:i,envMapIntensity:1.5})),x=l(new Ft({color:5267828,roughness:.36,metalness:.12,envMap:i,envMapIntensity:1.1,emissive:11259357,emissiveIntensity:0})),m=l(new Ot({color:14015713,roughness:.115,metalness:0,transmission:.97,thickness:4.4,ior:1.31,attenuationColor:12766935,attenuationDistance:9.5,clearcoat:.1,clearcoatRoughness:.24,envMap:i,envMapIntensity:1.05,transparent:!1,opacity:1,depthWrite:!0})),p=[],y=[],v=new nr(14808319,0,22,.66,.63,2);v.name="Raking specimen key",c.add(v,v.target),l(v.shadow);let _=Rf({own:l,random:h,phone:r,mid:o});function E(k,_e,we,De,Ne=[0,0,0],le=[0,0,0]){let D=d.get(_e);if(!D)throw new Error(`Missing Lab artifact: ${_e}`);let ge=D.boundingBox.getSize(new C),ce=new Ge(D,we);return ce.name=`Preserved ${_e}`,ce.scale.setScalar(De/Math.max(ge.x,ge.y,ge.z)),ce.position.set(...Ne),ce.rotation.set(...le),ce.castShadow=!0,ce.receiveShadow=!0,k.add(ce),p.push(ce),ce}function w(k,_e){let{boundingBox:we,attributes:{position:De}}=k.geometry,Ne=we.getSize(new C);Ne.multiply(_e===0?new C(.5,0,.45):new C(.54,.92,.24)).add(we.min);let le=new C,D=new C,ge=1/0;for(let ce=0;ce<De.count;ce++){le.fromBufferAttribute(De,ce);let Fe=le.distanceToSquared(Ne);Fe<ge&&(ge=Fe,D.copy(le))}return k.updateMatrix(),D.applyMatrix4(k.matrix)}for(let k=0;k<3;k++){let _e=new Ut;_e.position.set(gs[k],qi,0),_e.name=["Quartz in ice","Stone in ice","The frozen source"][k],c.add(_e);let we=new Ut;_e.add(we);let De=du({own:l,phone:r,mid:o,variant:k}),Ne={value:0},le={value:k*3.17},D=wf(),ge=k<2?{...D.uniforms,uWorldToIce:{value:new Je},uContact:{value:new C(0,.2,2.5)},uStrike:{value:new C(0,.2,2.5)},uContactStrength:{value:0},uStrikeAge:{value:3},uResonanceColor:{value:k===0?new He(.38,1.18,1.36):new He(1.3,.78,.41)},uInspectionPoint:{value:new C},uInspection:{value:0}}:null,ce=Na(l(m.clone()),{energy:Ne,seed:le,optics:ge}),Fe=new Ge(De,ce);if(Fe.name="Continuous ice with a fractured base",Fe.renderOrder=2,_e.add(Fe),k===0){pu(g,ge,!0);let Qe=E(we,"Shard4",g,4.25,[-.46,.05,.05],[0,0,-.2]);ge.uInspectionPoint.value.copy(w(Qe,k)),E(we,"Shard3",g,3.3,[.8,-.45,.2],[0,-.3,.42]),E(we,"Shard1",g,2.55,[-1.1,-.65,-.13],[.12,.35,-.55])}else if(k===1){pu(f,ge);let Qe=E(we,"Gate",f,4.4,[0,.22,0],[.04,-.12,-.1]);ge.uInspectionPoint.value.copy(w(Qe,k)),E(we,"Slab1",f,2.5,[.22,-1.83,.28],[.12,.2,.1])}let ke=_.attach(_e);y.push({pivot:_e,content:we,shell:Fe,detail:ke,energy:Ne,frostSeed:le,optics:ge,trace:D,clear:0,bounds:De.boundingBox.clone().expandByScalar(.06),hover:0,velocity:0,energyAt:-100,index:k})}let R=y[2],L=Cf({parent:R.pivot,own:l,random:h,geometry:R.shell.geometry,material:R.shell.material,energy:R.energy,seed:R.frostSeed}),S=E(R.content,"Gem",x,4.25);S.rotation.set(.1,.18,-.08);let T=l(S.geometry.clone());T.scale(S.scale.x,S.scale.y,S.scale.z),T.rotateX(.1),T.rotateY(.18),T.rotateZ(-.08);let U=T.attributes.position;for(let k=0;k<U.count;k++){let _e=U.getX(k),we=U.getY(k),De=U.getZ(k),Ne=Math.atan2(De,_e),le=we*.24,D=.83+.17*Math.cos(Ne*3+we*.95);U.setXYZ(k,(_e*Math.cos(le)-De*Math.sin(le))*D,we*1.29,(_e*Math.sin(le)+De*Math.cos(le))*D)}T.computeVertexNormals(),T.computeBoundingSphere(),S.geometry=T,S.scale.setScalar(1),S.rotation.set(0,0,0);let G="float fault(vec3 p){return p.x+p.y*.22+sin(p.y*2.3+p.z*.68)*.15;}",ne=new Ia(new Ge(T)).setRandomGenerator(h).build(),I=r?6400:o?14e3:24e3,O=l(new sn(.042,.042,.042)),X=new Float32Array(I),se=new Float32Array(I*3),Z=new Float32Array(I*3),Q=new C,j=new C,pe=new ft,me={uTime:{value:0},uCharge:{value:0},uAssemble:{value:1},uWave:{value:-100},uHand:{value:new C},uGrip:{value:0},...R.trace.uniforms},ee=l(new it({uniforms:me,vertexShader:"varying vec3 vCore;void main(){vCore=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform float uTime,uCharge,uWave;varying vec3 vCore;
      ${G}
      void main(){
        float depth=abs(fault(vCore));
        float hot=exp(-depth*4.3)+2.4*exp(-depth*35.);
        float wave=exp(-max(0.,uTime-uWave)*2.25);
        float light=(.80+uCharge*1.65+wave*2.4)*(.95+.05*sin(vCore.y*4.-uTime));
        gl_FragColor=vec4(vec3(.025,.049,.062)+vec3(1.80,.68,.15)*hot*light,1.);
      }`})),ue=new Ge(T,ee);ue.name="Light within the fractured source",ue.scale.set(.9,.94,.9),R.content.add(ue);let Re=l(new it({uniforms:me,vertexShader:`
      attribute float aSeed;attribute vec3 aOrigin,aSurfaceNormal;uniform float uTime,uCharge,uAssemble,uWave;
      uniform vec3 uHand;uniform float uGrip;
      varying vec3 vNormal,vMacroNormal,vView;varying float vLight,vFault,vGrainTrace;
      ${G}
      ${Da}
      void main(){
        vec3 origin=aOrigin;float age=uTime-uWave;
        float wave=step(0.,age)*exp(-pow(abs(length(origin)-age*7.)*1.3,2.))*exp(-age*1.2);
        float cut=fault(origin);
        vec3 drift=normalize(origin+vec3(.001))*(1.-uAssemble)*(1.2+aSeed*3.);
        drift+=sign(cut)*vec3(1.,.11,.03)*(.085+uCharge*.22+wave*.16);
        drift+=normalize(origin+vec3(.001))*(uCharge*.11+wave*.65);
        drift+=sin(vec3(aSeed*47.,aSeed*71.,aSeed*29.)+uTime*.8)*(.007+uCharge*.016);
        vGrainTrace=0.;
        if(uTracePower>.001||uGrip>.001){
          // The original sampled frost grains leave the touched patch, twist
          // toward the moving hand and settle back onto their own facets.
          vec3 toHand=uHand-origin,axis=normalize(uHand+vec3(.0001));
          vec3 across=normalize(cross(axis,abs(axis.y)<.89 ? vec3(0,1,0) : vec3(1,0,0)));
          vec3 up=cross(axis,across);
          float proximity=1.-smoothstep(.18,1.74,length(toHand));
          float grip=uGrip*proximity,track=contactTrace(origin,.61);
          float phase=aSeed*37.+uTime*3.5+length(toHand)*3.;
          vec3 swirl=across*cos(phase)+up*sin(phase);
          float loose=smoothstep(.35,.90,aSeed);
          drift+=grip*loose*(toHand*.48+axis*(.18+.77*loose)+swirl*(.06+.29*proximity));
          drift+=aSurfaceNormal*track*loose*.19;
          vGrainTrace=clamp(.74*grip+.87*track,0.,1.)*(.40+.60*loose);
        }
        vec4 p=instanceMatrix*vec4(position,1.);p.xyz+=drift;
        vNormal=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
        vMacroNormal=normalize(mat3(modelMatrix)*aSurfaceNormal);
        vView=cameraPosition-(modelMatrix*p).xyz;
        vLight=aSeed*.09+uCharge*.20+wave*.65;
        vFault=exp(-abs(cut)*9.);
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      varying vec3 vNormal,vMacroNormal,vView;varying float vLight,vFault,vGrainTrace;
      void main(){
        vec3 key=normalize(vec3(-.68,.61,.62)),edge=normalize(vec3(.82,.48,-.48));
        vec3 massNormal=normalize(vMacroNormal),crystalNormal=normalize(vNormal),eye=normalize(vView);
        float mass=pow(max(dot(massNormal,key),0.),1.2);
        float facet=.57+.43*max(dot(crystalNormal,key),0.);
        float rim=pow(clamp(1.-dot(massNormal,eye),0.,1.),1.9)*max(dot(massNormal,edge),0.);
        float sparkle=pow(max(dot(crystalNormal,normalize(key+eye)),0.),24.);
        vec3 color=mix(vec3(.013,.036,.044),vec3(.68,.52,.33),mass)*facet;
        color+=vec3(.31,.69,.79)*rim+vec3(.96,.72,.43)*sparkle*(.08+.92*mass);
        color+=vec3(1.18,.53,.16)*vLight;
        color+=vec3(1.03,.44,.13)*vFault*(.35+2.*vLight);
        vec3 glint=mix(vec3(.43,1.25,1.53),vec3(2.24,1.17,.32),smoothstep(.38,.82,vGrainTrace));
        color+=glint*vGrainTrace*(.48+.52*facet);
        gl_FragColor=vec4(color,1.);
      }`})),Ce=new cn(O,Re,I);Ce.name="Source frost grains",Ce.frustumCulled=!1;for(let k=0;k<I;k++)ne.sample(Q,j),Q.addScaledVector(j,(h()-.2)*.1),X[k]=h(),se.set(Q.toArray(),k*3),Z.set(j.toArray(),k*3),pe.position.copy(Q),pe.rotation.set(h()*3,h()*3,h()*3),pe.scale.setScalar(.65+h()*.85),pe.updateMatrix(),Ce.setMatrixAt(k,pe.matrix);O.setAttribute("aSeed",new Yt(X,1)),O.setAttribute("aOrigin",new Yt(se,3)),O.setAttribute("aSurfaceNormal",new Yt(Z,3)),R.content.add(Ce);let be=new Ut;be.name="Circular source display",be.position.set(gs[2],6.8,0),c.add(be);let Pe=l(new Ft({color:6649466,roughness:.35,metalness:.55,normalMap:n,normalScale:new re(.17,.17),envMapIntensity:1.06})),ie=l(new Wt({color:new He(1.1,1.25,1.4),transparent:!0,opacity:.65,toneMapped:!1})),oe=r?80:144;for(let[k,_e,we]of[[6.3,.36,-.76],[4.95,.34,-.39],[3.62,.34,-.02]]){let De=new Ge(l(new ls(k,k+.1,_e,oe,1)),Pe);De.position.y=we,De.receiveShadow=!0,De.castShadow=!0,be.add(De);let Ne=new Ge(l(new hs(k-.04,.038,8,oe)),ie);Ne.rotation.x=Math.PI/2,Ne.position.y=we-_e/2+.055,be.add(Ne)}let Me=new Ge(l(new ls(1.9,1.94,.045,oe)),Pe);Me.position.y=.175,be.add(Me);let P=l(new js(4.73,oe)),ae=new Kr(P,{color:5402226,textureWidth:r?256:o?512:768,textureHeight:r?256:o?512:768,clipBias:.005,multisample:0});l(ae.getRenderTarget()),l(ae.material),ae.name="Polished frost reflection",ae.rotation.x=-Math.PI/2,ae.position.y=-.208,be.add(ae);let H=Pf({parent:be,own:l,random:h,phone:r,snowNormal:n}),te=Af({parent:be,own:l,phone:r,snowNormal:n}),$=l(new Ot({color:11849950,roughness:.23,metalness:.2,emissive:7773100,emissiveIntensity:.4,clearcoat:1})),fe=new Ge(d.get("Gem"),$);fe.name="Remembered fragment",fe.scale.setScalar(.25),fe.position.set(.25,.44,2.05),be.add(fe);let xe=new ki,b=new re,M=new C,N=new Gn,q=new Je,Y=[],J=new Je,Te=new C,ye=-100,Se=0,Ae=0,Be=-1,he=-100,je=-100,Ze=!1;function We(k,_e){if(Se<.64||!k)return null;b.set(k.x,k.y),xe.setFromCamera(b,_e);let we=null,De=1/0;for(let Ne of y){if(!Ne.pivot.visible)continue;let le;if(Ne.index===2&&Se>2.98?(Y.length=0,xe.intersectObject(S,!1,Y),Y.length&&(le=M.copy(Y[0].point))):(q.copy(Ne.pivot.matrixWorld).invert(),le=N.copy(xe.ray).applyMatrix4(q).intersectBox(Ne.bounds,M),le&&M.applyMatrix4(Ne.pivot.matrixWorld)),le){let D=M.distanceToSquared(_e.position);D<De&&(De=D,we={index:Ne.index,point:M.clone()})}}return we}function Xe(k,_e,we){let De=k.optics?.uWorldToIce.value||J.copy(k.pivot.matrixWorld).invert();k.trace.contact(_e,De,we),k===R&&(Te.copy(_e).applyMatrix4(De),me.uGrip.value<.015&&me.uHand.value.copy(Te),ye=we)}return{pick:We,findInspectionPoint(k,_e){let we=y[k];return!we?.optics||!c.visible||!we.pivot.visible?null:_e.copy(we.optics.uInspectionPoint.value).applyMatrix4(we.pivot.matrixWorld)},strike(k,_e,we){let De=y[k];De&&(De.energyAt=_e,De.optics&&we&&De.optics.uStrike.value.copy(we).applyMatrix4(De.optics.uWorldToIce.value),we&&(k<2||Se>2.98)&&Xe(De,we,_e))},release(k){he=k},remember(k,_e=-100){Ze=k,je=_e},update({cp:k,time:_e,dt:we,camera:De,pointer:Ne,charge:le,paused:D,inspection:ge=0}){Se=k,Ae=_e;let ce=D?null:We(Ne,De);if(Be=ce?.index??-1,!D){for(let ze of y)ce?.index===ze.index&&(ze.index<2||k>2.98)?Xe(ze,ce.point,_e):ze.trace.lift(),ze.trace.update(_e);me.uGrip.value=qe.damp(me.uGrip.value,_e-ye<.14?1:0,9.8,we),me.uGrip.value<.001&&(me.uGrip.value=0),me.uHand.value.lerp(Te,1-Math.exp(-we*17))}c.visible=k>.31;for(let ze of y){let $e=ze.index;ze.pivot.visible=$e===2?k>2.2:$e===1?k>1.43&&k<2.76:k>.31&&k<2.02;let bt=Be===$e?1:0;if(!D){let zt=Math.exp(-7*we),wn=ze.hover-bt,Ee=(ze.velocity+7*wn)*we;ze.hover=bt+(wn+Ee)*zt,ze.velocity=(ze.velocity-7*Ee)*zt}let nt=$e===0?1:$e===1?Bt(k,1.43,1.93):Bt(k,2.2,2.56),_t=$e===0?Bt(k,1.48,1.96):$e===1?Bt(k,2.23,2.68):0;ze.pivot.position.x=gs[$e]+(1-nt)*5-_t*5.4;let Rt=$e===0?qe.lerp(4.34,qi,Bt(k,.2,.91)):qi;ze.pivot.position.y=Rt+Math.sin(_e*.23+$e*2)*.035,$e===2&&(ze.pivot.position.y-=Bt(k,2.82,3.2)*.62);let En=Ua(k-($e===2?2.68:$e+1),-.8,1),Fn=$e===1?.3:$e===2?-.38:-.46,pn=$e===1?.14:$e===2?-.18:-.21;ze.pivot.rotation.set(.065+En*.1+Math.sin(_e*.12+$e)*.007-ze.hover*(Ne?.y||0)*.04,Fn+En*.62+Math.sin(_e*.1+$e)*.012+ze.hover*(Ne?.x||0)*.06,pn+En*.07+Math.sin(_e*.11+$e)*.009);let At=Math.exp(-Math.max(0,_e-ze.energyAt)*3.5),mn=$e===0?.018+.982*Bt(k,.31,.9):1;if(ze.pivot.scale.setScalar(mn*(1+ze.hover*.012+At*.018)),ze.energy.value=At+ze.hover*.08,ze.optics&&ze.pivot.visible){let Ct=ze.optics;ce?.index===$e&&Ct.uContact.value.copy(ce.point).applyMatrix4(Ct.uWorldToIce.value),Ct.uStrikeAge.value=Ua(_e-ze.energyAt,0,3),Ct.uContactStrength.value=ze.hover,Ct.uInspection.value=Ua(ge,0,1)*(1-Bt(Math.abs(k-$e-1),.3,.55)),ze.pivot.updateWorldMatrix(!0,!1),Ct.uWorldToIce.value.copy(ze.pivot.matrixWorld).invert()}if(ze.detail.update($e===2?1-Bt(k,2.84,3):1,At),$e===2){let Ct=Bt(k,2.84,3);ze.clear=Ct,L.update(Ct),ze.shell.visible=Ct<=.001,Ce.visible=k>2.88,ue.visible=Ce.visible,S.visible=!Ce.visible,me.uAssemble.value=1}}let Fe=qe.lerp(gs[0],gs[1],Bt(k,1.39,1.99))+(gs[2]-gs[1])*Bt(k,2.17,2.57),ke=y[0].pivot.position.y;v.position.set(Fe-5.5,ke+4.6,6.1),v.target.position.set(Fe,ke,0),v.intensity=185*Bt(k,.44,.93)*(1-Bt(k,2.76,2.98)),be.visible=k>2.855,be.position.y=6.8-(1-Bt(k,2.855,3.02))*7,ae.visible=R.clear>=1,ie.opacity=.6+le*.24,x.emissiveIntensity=le*.23,H.update(_e,le,_e-he),te.update(Bt(k,2.855,3.05),le,_e-he),me.uTime.value=_e,me.uCharge.value=le,me.uWave.value=he,fe.visible=Ze;let Qe=je<0?1:Bt(_e-je,0,1.25);return fe.position.y=.44+(1-Qe)*2.6,fe.rotation.y=_e*.13,c.updateMatrixWorld(!0),Be},diagnostics:()=>({specimens:3,bubbles:_.bubbleCount*3,detail:"continuous-fractured-ice-volumes",visible:y.filter(k=>k.pivot.visible&&c.visible).map(k=>k.index),hovered:Be,particles:I,display:be.visible&&c.visible,touch:{active:Be,strokes:y.map(k=>k.trace.count),strength:y.map(k=>+k.trace.uniforms.uTracePower.value.toFixed(3)),attraction:+me.uGrip.value.toFixed(3)},keystone:fe.visible&&be.visible&&c.visible,shell:+(1-R.clear).toFixed(3),fractureCells:L.count,waveAge:+(Ae-he).toFixed(3)}),dispose(){s.remove(c);for(let k of a)k.dispose();a.clear()}}}function Nf({exhibits:s,listen:e,requestFrame:t,focusChapter:n}){let i=document.getElementById("labInspect"),r=i.querySelector("button"),o=i.querySelector("[data-inspect-label]"),a=i.querySelector("path"),l=i.querySelector("circle"),c=["Inspect crystal tip","Inspect broken lintel"],u=[document.querySelector("#descent .lab-chapter__copy"),document.querySelector("#vein .lab-chapter__copy")],h=new C,d=new C,f=new C,g=-1,x=!1,m=0,p=!0,y=0,v=0,_=0,E=NaN,w=NaN,R=NaN,L=NaN;function S(){r.setAttribute("aria-pressed",String(x)),r.setAttribute("aria-label",x?"Pull back to specimen view":c[g]),o.textContent=x?"Pull back":c[g],p=!0}return e(r,"click",()=>{g<0||(x=!x,S(),t())}),e(window,"keydown",T=>{T.key!=="Escape"||!x||T.defaultPrevented||(x=!1,S(),t())}),e(window,"resize",()=>{p=!0}),document.fonts.ready.then(()=>{p=!0,t()}),{prepare(T,U,G){let ne=T>=.86&&T<=1.42?0:T>=1.86&&T<=2.18?1:-1;ne!==g&&(document.activeElement===r&&ne<0&&n(),g=ne,x=!1,m=0,i.hidden=g<0,g>=0&&S());let I=x?1:0;return m=G?I:qe.damp(m,I,6.4,U),Math.abs(m-I)<.001&&(m=I),m},frameCamera(T,U){if(m===0||!s.findInspectionPoint(g,h))return;let G=1-qe.smoothstep(U,.65,1.2);d.subVectors(T.position,T.target).normalize(),d.multiplyScalar(7.2+G*3.6).add(h),T.position.lerp(d,m),T.target.lerp(h,m),T.fov=qe.lerp(T.fov,34+G*4,m)},drawLeader(T,U,G){if(g<0||!s.findInspectionPoint(g,f))return;f.project(T);let ne=Math.round((f.x*.5+.5)*U),I=Math.round((.5-f.y*.5)*G);p&&(y=r.offsetWidth,v=r.offsetHeight,_=u[g].getBoundingClientRect().top,E=NaN,p=!1);let O=Math.max(20,U*.0365),X=Math.round(qe.clamp(ne+U*.11,O,U-O-y)),se=U<=760&&G>U?Math.min(G*.49,_-v-32):G*.49,Z=Math.round(qe.clamp(I-G*.16,Math.min(72,G*.22),se));if(ne===E&&I===w&&X===R&&Z===L)return;E=ne,w=I,R=X,L=Z;let Q=Math.round(Z+v*.5);r.style.transform=`translate(${X}px,${Z}px)`,a.setAttribute("d",`M${ne} ${I} L${X-Math.min(22,U*.025)} ${Q} H${X}`),l.setAttribute("cx",ne),l.setAttribute("cy",I)},diagnostics:()=>({index:g,open:x,amount:+m.toFixed(3)})}}var Uf={ice:10,snow:7,quartz:12,stone:11,source:12},Ff=s=>Math.max(0,Math.min(1,s));function Of({fine:s}){if(!s){let c=()=>{};return{update:c,hide:c,dispose:c}}let e=document.createElement("div");e.className="lab-pointer-cursor",e.setAttribute("aria-hidden","true"),e.hidden=!0;let t,n,i=0,r=0,o=0,a=!1;function l(){e.hidden||(e.hidden=!0,document.body.classList.remove("lab-with-pointer"))}return{update({x:c,y:u,kind:h,strength:d=0,speed:f=0,down:g=!1,dt:x=0}){if(a||!Object.hasOwn(Uf,h)||!Number.isFinite(c)||!Number.isFinite(u)){l();return}let m=e.hidden;m&&(e.isConnected||(e.innerHTML='<span class="lab-pointer-cursor__tail"></span><span class="lab-pointer-cursor__jaws"></span><span class="lab-pointer-cursor__point"></span>',document.body.append(e)),document.body.classList.add("lab-with-pointer"),e.hidden=!1),h!==e.dataset.kind&&(e.dataset.kind=h);let p=g&&h!=="snow";e.hasAttribute("data-pressed")!==p&&e.toggleAttribute("data-pressed",p);let y=c-t,v=u-n,_=!m&&y*y+v*v>.36;if((m||c!==t||u!==n)&&(e.style.transform=`translate3d(${c.toFixed(2)}px,${u.toFixed(2)}px,0)`,t=c,n=u),_){let G=Math.round(Math.atan2(v,y)*180/Math.PI);G!==o&&(o=G,e.style.setProperty("--pointer-heading",G+"deg"))}let E=Math.min(.1,Math.max(0,x)),w=p?4.5:Uf[h]-Ff(d)*2.5,R=_?16*Ff(f):0,L=m||Math.abs(w-i)<.16?1:1-Math.exp(-E*22),S=Math.abs(R-r)<.16?1:1-Math.exp(-E*(_?22:11)),T=i+(w-i)*L,U=m?0:r+(R-r)*S;(m||T!==i)&&(i=T,e.style.setProperty("--pointer-gap",i.toFixed(2)+"px")),(m||U!==r)&&(r=U,e.style.setProperty("--pointer-tail",r.toFixed(2)+"px"))},hide:l,dispose(){l(),a=!0,e.remove()}}}var Fa=class extends Ks{constructor(e=null){super();let t=new sn;t.deleteAttribute("uv");let n=new Ft({side:$t}),i=new Ft,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new vi(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Ge(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Ge(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Ge(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let u=new Ge(t,i);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let h=new Ge(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let d=new Ge(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Ge(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Ge(t,ur(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let x=new Ge(t,ur(50));x.position.set(-16.109,18.021,-8.207),x.scale.set(.1,2.425,2.751),this.add(x);let m=new Ge(t,ur(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Ge(t,ur(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Ge(t,ur(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let v=new Ge(t,ur(100));v.position.set(0,20,0),v.scale.set(1,.1,1),this.add(v)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function ur(s){let e=new Wt;return e.color.setScalar(s),e}function zf(s,e,t){return Math.max(s,Math.min(e,t))}var gu=class{advance(e){if(!this.isRunning)return;let t=!1;if(this.lerp)this.value=(n=this.value,i=this.to,r=60*this.lerp,o=e,function(a,l,c){return(1-c)*a+c*l}(n,i,1-Math.exp(-r*o))),Math.round(this.value)===this.to&&(this.value=this.to,t=!0);else{this.currentTime+=e;let a=zf(0,this.currentTime/this.duration,1);t=a>=1;let l=t?1:this.easing(a);this.value=this.from+(this.to-this.from)*l}var n,i,r,o;this.onUpdate?.(this.value,t),t&&this.stop()}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n=.1,duration:i=1,easing:r=l=>l,onStart:o,onUpdate:a}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,o?.(),this.onUpdate=a}},vu=class{constructor({wrapper:e,content:t,autoResize:n=!0,debounce:i=250}={}){ri(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});ri(this,"onWrapperResize",()=>{this.wrapper===window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});ri(this,"onContentResize",()=>{this.wrapper===window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=e,this.content=t,n&&(this.debouncedResize=function(r,o){let a;return function(){let l=arguments,c=this;clearTimeout(a),a=setTimeout(function(){r.apply(c,l)},o)}}(this.resize,i),this.wrapper===window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},Oa=class{constructor(){this.events={}}emit(e,...t){let n=this.events[e]||[];for(let i=0,r=n.length;i<r;i++)n[i](...t)}on(e,t){return this.events[e]?.push(t)||(this.events[e]=[t]),()=>{this.events[e]=this.events[e]?.filter(n=>t!==n)}}off(e,t){this.events[e]=this.events[e]?.filter(n=>t!==n)}destroy(){this.events={}}},Bf=100/6,xu=class{constructor(e,{wheelMultiplier:t=1,touchMultiplier:n=1}){ri(this,"onTouchStart",e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:e})});ri(this,"onTouchMove",e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,i=-(t-this.touchStart.x)*this.touchMultiplier,r=-(n-this.touchStart.y)*this.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:i,y:r},this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:e})});ri(this,"onTouchEnd",e=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})});ri(this,"onWheel",e=>{let{deltaX:t,deltaY:n,deltaMode:i}=e;t*=i===1?Bf:i===2?this.windowWidth:1,n*=i===1?Bf:i===2?this.windowHeight:1,t*=this.wheelMultiplier,n*=this.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:e})});ri(this,"onWindowResize",()=>{this.windowWidth=window.innerWidth,this.windowHeight=window.innerHeight});this.element=e,this.wheelMultiplier=t,this.touchMultiplier=n,this.touchStart={x:null,y:null},this.emitter=new Oa,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,{passive:!1}),this.element.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.addEventListener("touchend",this.onTouchEnd,{passive:!1})}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,{passive:!1}),this.element.removeEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.removeEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.removeEventListener("touchend",this.onTouchEnd,{passive:!1})}},Ba=class{constructor({wrapper:e=window,content:t=document.documentElement,wheelEventsTarget:n=e,eventsTarget:i=n,smoothWheel:r=!0,syncTouch:o=!1,syncTouchLerp:a=.075,touchInertiaMultiplier:l=35,duration:c,easing:u=v=>Math.min(1,1.001-Math.pow(2,-10*v)),lerp:h=!c&&.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:g="vertical",touchMultiplier:x=1,wheelMultiplier:m=1,autoResize:p=!0,__experimental__naiveDimensions:y=!1}={}){this.__isSmooth=!1,this.__isScrolling=!1,this.__isStopped=!1,this.__isLocked=!1,this.onVirtualScroll=({deltaX:v,deltaY:_,event:E})=>{if(E.ctrlKey)return;let w=E.type.includes("touch"),R=E.type.includes("wheel");if(this.options.syncTouch&&w&&E.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();let L=v===0&&_===0,S=this.options.gestureOrientation==="vertical"&&_===0||this.options.gestureOrientation==="horizontal"&&v===0;if(L||S)return;let T=E.composedPath();if(T=T.slice(0,T.indexOf(this.rootElement)),T.find(I=>{var O,X,se,Z,Q;return((O=I.hasAttribute)===null||O===void 0?void 0:O.call(I,"data-lenis-prevent"))||w&&((X=I.hasAttribute)===null||X===void 0?void 0:X.call(I,"data-lenis-prevent-touch"))||R&&((se=I.hasAttribute)===null||se===void 0?void 0:se.call(I,"data-lenis-prevent-wheel"))||((Z=I.classList)===null||Z===void 0?void 0:Z.contains("lenis"))&&!(!((Q=I.classList)===null||Q===void 0)&&Q.contains("lenis-stopped"))}))return;if(this.isStopped||this.isLocked)return void E.preventDefault();if(this.isSmooth=this.options.syncTouch&&w||this.options.smoothWheel&&R,!this.isSmooth)return this.isScrolling=!1,void this.animate.stop();E.preventDefault();let U=_;this.options.gestureOrientation==="both"?U=Math.abs(_)>Math.abs(v)?_:v:this.options.gestureOrientation==="horizontal"&&(U=v);let G=w&&this.options.syncTouch,ne=w&&E.type==="touchend"&&Math.abs(U)>5;ne&&(U=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+U,Object.assign({programmatic:!1},G?{lerp:ne?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(!this.__preventNextScrollEvent&&!this.isScrolling){let v=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.direction=Math.sign(this.animatedScroll-v),this.emit()}},window.lenisVersion="1.0.42",e!==document.documentElement&&e!==document.body||(e=window),this.options={wrapper:e,content:t,wheelEventsTarget:n,eventsTarget:i,smoothWheel:r,syncTouch:o,syncTouchLerp:a,touchInertiaMultiplier:l,duration:c,easing:u,lerp:h,infinite:d,gestureOrientation:g,orientation:f,touchMultiplier:x,wheelMultiplier:m,autoResize:p,__experimental__naiveDimensions:y},this.animate=new gu,this.emitter=new Oa,this.dimensions=new vu({wrapper:e,content:t,autoResize:p}),this.toggleClassName("lenis",!0),this.velocity=0,this.isLocked=!1,this.isStopped=!1,this.isSmooth=o||r,this.isScrolling=!1,this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll=new xu(i,{touchMultiplier:x,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.toggleClassName("lenis",!1),this.toggleClassName("lenis-smooth",!1),this.toggleClassName("lenis-scrolling",!1),this.toggleClassName("lenis-stopped",!1),this.toggleClassName("lenis-locked",!1)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}setScroll(e){this.isHorizontal?this.rootElement.scrollLeft=e:this.rootElement.scrollTop=e}resize(){this.dimensions.resize()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(e){let t=e-(this.time||e);this.time=e,this.animate.advance(.001*t)}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,duration:r=this.options.duration,easing:o=this.options.easing,lerp:a=!r&&this.options.lerp,onComplete:l,force:c=!1,programmatic:u=!0}={}){if(!this.isStopped&&!this.isLocked||c){if(["top","left","start"].includes(e))e=0;else if(["bottom","right","end"].includes(e))e=this.limit;else{let h;if(typeof e=="string"?h=document.querySelector(e):e?.nodeType&&(h=e),h){if(this.options.wrapper!==window){let f=this.options.wrapper.getBoundingClientRect();t-=this.isHorizontal?f.left:f.top}let d=h.getBoundingClientRect();e=(this.isHorizontal?d.left:d.top)+this.animatedScroll}}if(typeof e=="number"){if(e+=t,e=Math.round(e),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):e=zf(0,e,this.limit),n)return this.animatedScroll=this.targetScroll=e,this.setScroll(this.scroll),this.reset(),void(l==null||l(this));if(!u){if(e===this.targetScroll)return;this.targetScroll=e}this.animate.fromTo(this.animatedScroll,e,{duration:r,easing:o,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=!0},onUpdate:(h,d)=>{this.isScrolling=!0,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),u&&(this.targetScroll=h),d||this.emit(),d&&(this.reset(),this.emit(),l?.(this),this.__preventNextScrollEvent=!0,requestAnimationFrame(()=>{delete this.__preventNextScrollEvent}))}})}}}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(e=this.animatedScroll,t=this.limit,(e%t+t)%t):this.animatedScroll;var e,t}get progress(){return this.limit===0?1:this.scroll/this.limit}get isSmooth(){return this.__isSmooth}set isSmooth(e){this.__isSmooth!==e&&(this.__isSmooth=e,this.toggleClassName("lenis-smooth",e))}get isScrolling(){return this.__isScrolling}set isScrolling(e){this.__isScrolling!==e&&(this.__isScrolling=e,this.toggleClassName("lenis-scrolling",e))}get isStopped(){return this.__isStopped}set isStopped(e){this.__isStopped!==e&&(this.__isStopped=e,this.toggleClassName("lenis-stopped",e))}get isLocked(){return this.__isLocked}set isLocked(e){this.__isLocked!==e&&(this.__isLocked=e,this.toggleClassName("lenis-locked",e))}get className(){let e="lenis";return this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isSmooth&&(e+=" lenis-smooth"),e}toggleClassName(e,t){this.rootElement.classList.toggle(e,t),this.emitter.emit("className change",this)}};var Au=matchMedia("(prefers-reduced-motion: reduce)"),_u=Au.matches,Va=!!navigator.connection?.saveData,Mu=new URLSearchParams(location.search).get("view")==="reading",xt=!1,Ha=!0,Sn=!1,bu=!1,Su=null,Ga=null,Xn=()=>{Ha=!0},Hf=s=>s.target instanceof Element&&!!s.target.closest("a,button,summary,nav,details,input,select,textarea");window.__labQ=()=>({rendered:!1,fallback:Su,paused:xt});var f_=matchMedia("(hover: hover) and (pointer: fine)").matches,Zf=["Surface","Quartz","Echo","Source","Your trace"],vs=Zf.length-1;document.body.classList.add("fx-dom");var qn=null,p_=0;if(!_u&&!Va&&!Mu){qn=new Ba({lerp:.085,wheelMultiplier:.88}),qn.on("scroll",e=>{p_=e.velocity||0});let s=e=>{qn&&(qn.raf(e),requestAnimationFrame(s))};requestAnimationFrame(s),window.__labLenis=qn}var $r=()=>{let s=Math.max(1,document.documentElement.scrollHeight-innerHeight);return Math.min(vs,Math.max(0,scrollY/s*vs))},m_=document.getElementById("labIntro"),Wa=!1,Kf=0,yu=()=>{Kf+=1},$f=()=>{Wa||(Wa=!0,m_?.remove(),document.body.classList.remove("lab-loading"),document.body.classList.add("lab-in"),dispatchEvent(new CustomEvent("lab:hero")),Xn())},kf=document.getElementById("labReadout"),Vf=document.getElementById("labPct"),Gf=document.getElementById("labCue"),Jr=document.getElementById("labEnd"),ka=-1,Wf=-1,fr=[...document.querySelectorAll("[data-lab-chapter]")],g_=[...document.querySelectorAll(".lab-chapters [data-lab-goto]")],Xf=document.getElementById("labProgress"),Xa=()=>{if(!Sn)return;let s=$r();if(s===Wf)return;Wf=s,Xn();let e=Math.min(vs,Math.round(s));if(document.body.dataset.climate=s>=2.9?"chamber":"surface",e!==ka){let t=ka===-1;ka=e,document.querySelector(".lab-controls a").hash=fr[e].id,kf&&(kf.textContent=`${String(e+1).padStart(2,"0")} / ${Zf[e]}`),g_.forEach((n,i)=>{i===e?n.setAttribute("aria-current","step"):n.removeAttribute("aria-current")}),t||dispatchEvent(new CustomEvent("lab:chapter",{detail:e}))}Vf&&(Vf.textContent=Math.round(s/vs*100)),fr.forEach((t,n)=>{let i=t.querySelector(".lab-chapter__copy"),r=[[0,0,.11,.34],[.66,.96,1.38,1.64],[1.68,1.96,2.2,2.44],[2.48,2.66,3.5,3.76],[3.62,3.88,4,4.1]],[o,a,l,c]=r[n],u=(n===0?1:qe.smoothstep(s,o,a))*(1-qe.smoothstep(s,l,c));i.style.setProperty("--chapter-opacity",u.toFixed(3)),i.style.setProperty("--chapter-shift",`${((1-u)*18).toFixed(1)}px`),i.classList.toggle("is-current",u>.015),i.setAttribute("aria-hidden",String(u<=.015))}),Gf&&Gf.classList.toggle("is-gone",s>.18),Jr&&(Jr.classList.toggle("is-live",s>3.76),Jr.inert=s<=3.76),Xf&&(Xf.style.transform=`scaleX(${s/vs})`)};addEventListener("scroll",Xa,{passive:!0});addEventListener("resize",Xa,{passive:!0});var za=document.getElementById("labPause");za?.addEventListener("click",()=>{Sn&&(xt=!xt,document.body.classList.toggle("lab-is-paused",xt),za.setAttribute("aria-pressed",String(xt)),za.setAttribute("aria-label",xt?"Resume motion":"Pause motion"),za.querySelector("[data-pause-label]").textContent=xt?"Resume":"Pause",Xn(),dispatchEvent(new CustomEvent("lab:motion",{detail:xt})))});var Jf=(s,e=!1,t=!0)=>{let n=fr[s];if(!n||!Sn)return;qn?.resize();let i=(document.documentElement.scrollHeight-innerHeight)*s/vs,r=()=>{Xa(),t&&n.querySelector("h1,h2")?.focus({preventScroll:!0})};qn?qn.scrollTo(i,{immediate:e||xt,duration:1.25,onComplete:r}):(scrollTo({top:i,behavior:"instant"}),r())};document.querySelectorAll("[data-lab-goto]").forEach(s=>s.addEventListener("click",e=>{if(!Sn||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();let t=Number(s.dataset.labGoto);history.pushState(null,"",s.getAttribute("href")),Jf(t)}));var Ru=()=>{let s=fr.findIndex(e=>`#${e.id}`===location.hash);s>=0&&Jf(s,!0,!1)};addEventListener("hashchange",Ru);addEventListener("popstate",Ru);var dr=document.getElementById("labMenu");document.addEventListener("keydown",s=>{s.key==="Escape"&&dr?.open&&(s.preventDefault(),dr.open=!1,dr.querySelector("summary").focus())});document.addEventListener("pointerdown",s=>{dr?.open&&!dr.contains(s.target)&&(dr.open=!1)});var Eu=document.getElementById("labTx"),qf=[f_?"Drag a block. Brush a path through the snow.":"Pull a block sideways, or brush the snow.","Turn the crystal in the light.","Old stone. A different voice.","Hold the source. Release a wave.","The journey leaves a trace."],Yf=s=>{Eu&&(Eu.textContent=s)},_i=document.getElementById("labSound"),wu=null,jf=null,Tu=null,Qf=0,ep=null;if(_i){let s=null,e=null,t=!1,n=()=>{if(s)return!0;try{s=new(window.AudioContext||window.webkitAudioContext),jf=s,e=s.createGain(),e.gain.value=0,e.connect(s.destination);let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=220,u.Q.value=.7,u.connect(e),wu=u,[[48,"sine",.17],[96.5,"sine",.1],[144.8,"triangle",.03]].forEach(([v,_,E])=>{let w=s.createOscillator(),R=s.createGain();w.type=_,w.frequency.value=v,R.gain.value=E,w.connect(R),R.connect(u),w.start()});let h=s.createOscillator(),d=s.createGain();h.frequency.value=.05,d.gain.value=70,h.connect(d),d.connect(u.frequency),h.start();let f=s.sampleRate*2,g=s.createBuffer(1,f,s.sampleRate),x=g.getChannelData(0);for(let v=0;v<f;v++)x[v]=Math.random()*2-1;let m=s.createBufferSource();m.buffer=g,m.loop=!0;let p=s.createBiquadFilter();p.type="bandpass",p.frequency.value=1600,p.Q.value=1.6;let y=s.createGain();return y.gain.value=.011,m.connect(p),p.connect(y),y.connect(e),m.start(),!0}catch{return s=null,!1}},i=0,r=0;Tu=(u,h,d,f=0)=>{if(!s||!t||r>=6)return;let g=s.currentTime;if(g-i<.11)return;i=g;let m=[0,3,5,7,10][Math.abs(Math.floor((Math.atan2(d,u)+Math.PI)/(Math.PI*2)*5))%5],p=Math.max(0,(h>-12?3:h>-30?2:1)-f),y=48*Math.pow(2,p+m/12),v=s.createGain();v.gain.setValueAtTime(0,g),v.gain.linearRampToValueAtTime(.055,g+.012),v.gain.exponentialRampToValueAtTime(4e-4,g+.95);let _=s.createBiquadFilter();_.type="lowpass",_.frequency.value=2600,_.Q.value=.9,v.connect(_);let E=_;if(s.createStereoPanner){let w=s.createStereoPanner();w.pan.value=Math.max(-.8,Math.min(.8,u/9)),_.connect(w),E=w}E.connect(e),[[y,1],[y*2.997,.22]].forEach(([w,R],L)=>{let S=s.createOscillator(),T=s.createGain();S.type="sine",S.frequency.value=w,T.gain.value=R,S.connect(T),T.connect(v),L===0&&(S.onended=()=>{try{E.disconnect()}catch{}}),S.start(g),S.stop(g+1)}),r++,Qf++,setTimeout(()=>{r--},1e3)},ep=u=>{if(!s||!t)return;let h=s.currentTime,d=s.createGain();d.gain.setValueAtTime(.001,h),d.gain.exponentialRampToValueAtTime(Math.max(.002,.16*u),h+.02),d.gain.exponentialRampToValueAtTime(4e-4,h+.7),d.connect(e);let f=s.createOscillator();f.type="sine",f.frequency.setValueAtTime(46,h),f.frequency.exponentialRampToValueAtTime(30,h+.6),f.connect(d),f.onended=()=>{try{d.disconnect()}catch{}},f.start(h),f.stop(h+.75);let g=s.createBuffer(1,Math.floor(s.sampleRate*.1),s.sampleRate),x=g.getChannelData(0);for(let v=0;v<x.length;v++)x[v]=(Math.random()*2-1)*(1-v/x.length);let m=s.createBufferSource();m.buffer=g;let p=s.createBiquadFilter();p.type="bandpass",p.frequency.value=900,p.Q.value=.8;let y=s.createGain();y.gain.value=.05*u,m.connect(p),p.connect(y),y.connect(e),m.onended=()=>{try{y.disconnect()}catch{}},m.start(h)};let o=()=>{if(!s||!t)return;let u=s.sampleRate*.45,h=s.createBuffer(1,u,s.sampleRate),d=h.getChannelData(0);for(let m=0;m<u;m++)d[m]=(Math.random()*2-1)*(1-m/u);let f=s.createBufferSource();f.buffer=h;let g=s.createBiquadFilter();g.type="lowpass",g.Q.value=2.4,g.frequency.setValueAtTime(2100,s.currentTime),g.frequency.exponentialRampToValueAtTime(180,s.currentTime+.42);let x=s.createGain();x.gain.value=.08,f.connect(g),g.connect(x),x.connect(e),f.start()},a=(u,h=!0)=>{if(u&&!n()){_i.querySelector("[data-sound-label]").textContent="Sound unavailable",_i.disabled=!0;return}if(t=u,_i.querySelector("[data-sound-label]").textContent=u?"Sound on":"Sound off",u&&s?.state==="suspended"&&s.resume().catch(()=>{}),_i.setAttribute("aria-pressed",String(!!u)),_i.classList.toggle("is-on",u),h)try{localStorage.setItem("lab-sound",u?"1":"0")}catch{}e&&e.gain.linearRampToValueAtTime(u?.9:0,(s?.currentTime||0)+.7)};_i.addEventListener("click",()=>a(!t));let l=null;try{l=localStorage.getItem("lab-sound")}catch{}l==="1"&&(_i.classList.add("is-armed"),addEventListener("pointerdown",function u(){removeEventListener("pointerdown",u),_i.classList.remove("is-armed"),a(!0,!1)},{once:!0})),addEventListener("lab:chapter",o);let c=()=>{s&&(document.hidden||xt||!Sn?s.suspend().catch(()=>{}):t&&s.resume().catch(()=>{}))};addEventListener("lab:motion",c),document.addEventListener("visibilitychange",c),addEventListener("pagehide",u=>{u.persisted||s?.close().catch(()=>{})})}var hr=document.getElementById("labfx"),jr=(s="The landscape could not load. You can still read all five chapters.")=>{bu=!0,Sn=!1,Su=s,Ga?.(),Ga=null,qn?.destroy(),qn=null,document.body.classList.remove("lab-crystalline","lab-pocket","lab-ruin","lab-transmission","fx-on","lab-type-on","lab-exhibits"),document.body.classList.add("lab-no3d"),document.body.classList.toggle("lab-can-retry",!Au.matches&&!Va),document.body.dataset.climate="surface",fr.forEach(e=>e.querySelector(".lab-chapter__copy").removeAttribute("aria-hidden")),Jr&&(Jr.inert=!0),document.getElementById("labChargePanel").hidden=!0,document.getElementById("labInspect").hidden=!0,document.getElementById("labReadingReason").textContent=s,window.__labQ=()=>({rendered:!1,fallback:Su,paused:!0}),dispatchEvent(new CustomEvent("lab:motion",{detail:!0})),$f()};!hr||_u||Va||Mu?jr(_u?"The still edition. Your reduced-motion preference is on.":Va?"The still edition. Your data-saving preference is on.":Mu?"The still edition. Five chapters, at your own pace.":void 0):v_().catch(s=>{console.warn("[labfx] 3D disabled:",s),jr()});Au.addEventListener("change",s=>{s.matches&&jr("The still edition. Your reduced-motion preference is on.")});async function v_(){let s=innerWidth<680,e=s||innerWidth<1100||matchMedia("(pointer: coarse)").matches,t=innerWidth,n=innerHeight,i=1,r=new Nr({canvas:hr,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),o=r.getContext(),a=Math.min(r.capabilities.maxTextureSize,o.getParameter(o.MAX_RENDERBUFFER_SIZE)),l=s?144e4:e?3686400:3840*2160,c=[1,.8,.62],u=z=>Math.min(devicePixelRatio||1,3,a/Math.max(t,n),Math.sqrt(l/(t*n)))*c[z],h=new AbortController,d=(z,K,de,Ie={})=>z.addEventListener(K,de,{...Ie,signal:h.signal}),f,g,x,m,p,y,v,_=!1,E=[],w=new Gr,R=new _a(w).setDecoderPath("/assets/3d/draco/"),L=()=>{let z=new Set,K=new Set;for(let de of E)de.isTexture?de.dispose():de.scene?.traverse(Ie=>{Ie.geometry&&z.add(Ie.geometry),Ie.material&&(Array.isArray(Ie.material)?Ie.material:[Ie.material]).forEach(Ve=>K.add(Ve))});z.forEach(de=>de.dispose()),K.forEach(de=>de.dispose()),E.length=0};Ga=()=>{_||(_=!0,h.abort(),r.setAnimationLoop(null),v?.dispose(),x?.dispose(),m?.dispose(),f?.passes.forEach(z=>z.dispose?.()),f?.dispose(),p?.dispose(),y?.dispose(),L(),R.dispose(),r.dispose(),delete window.__labPoster)},r.outputColorSpace=mt,r.toneMapping=Xr,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=Mc,r.info.autoReset=!1,yu("GL CONTEXT ACQUIRED");let S=new xa(w).setDRACOLoader(R),T=new er(w),U=await Promise.allSettled([S.loadAsync("/assets/3d/lab-crystals.glb"),S.loadAsync("/assets/3d/lab-setpieces.glb"),T.loadAsync("/assets/3d/lab-snow-color.webp"),T.loadAsync("/assets/3d/lab-snow-normal.webp"),T.loadAsync("/assets/3d/lab-cut-relief.webp"),T.loadAsync(e||a<7680?"/assets/3d/lab-range-small.webp":"/assets/3d/lab-range.webp")]);if(U.forEach(z=>{z.status==="fulfilled"&&E.push(z.value)}),_||bu){L();return}let G=U.slice(0,4).find(z=>z.status==="rejected");if(G)throw G.reason;let[ne,I,O,X,se,Z]=U.map(z=>z.value);O.colorSpace=mt,Z&&(Z.colorSpace=mt);for(let z of[O,X,se].filter(Boolean))z.wrapS=z.wrapT=pi,z.anisotropy=Math.min(s?4:8,r.capabilities.getMaxAnisotropy());yu();let Q=new Ks;Q.fog=new qo(11187389,25,85);let j=new Pt(45,t/n,.1,180),pe=new Fa,me=new Ys(r);p=me.fromScene(pe,.035),pe.dispose();let ee=Sf(s);y=me.fromEquirectangular(ee),ee.dispose(),me.dispose(),Q.environment=p.texture;let ue=new ca(14741503,7506846,.67);Q.add(ue),x=yf({scene:Q,snowColor:O,snowNormal:X,cutRelief:se,range:Z,iceEnvironment:y.texture,phone:s,mid:e}),m=Df({scene:Q,crystalScene:ne.scene,stoneScene:I.scene,snowColor:O,snowNormal:X,iceEnvironment:y.texture,phone:s,mid:e});let Re=Nf({exhibits:m,listen:d,requestFrame:Xn,focusChapter:()=>fr[Math.round($r())].querySelector("h1,h2").focus({preventScroll:!0})});if(f=new Sa(r),r.capabilities.isWebGL2){for(let z of[f.renderTarget1,f.renderTarget2])z.depthTexture=new Zs(z.width,z.height,$n);g=new Ra({camera:j,lighting:x.lighting,phone:s,mid:e})}let Ce=new lr(new re(1,1),.38,.48,1.12),be=new ar(cf);f.addPass(new Ea(Q,j)),g&&f.addPass(g),f.addPass(Ce),f.addPass(new wa),f.addPass(be);let Pe=z=>{let K=u(z);if(i===K&&hr.width===Math.floor(t*K)&&hr.height===Math.floor(n*K))return;i=K,r.setDrawingBufferSize(t,n,K);let de=o.drawingBufferWidth,Ie=o.drawingBufferHeight;f.setSize(de,Ie);let Ve=Math.min(1,1536/Math.max(de,Ie));Ce.setSize(Math.ceil(de*Ve),Math.ceil(Ie*Ve)),be.uniforms.resolution.value.set(1/de,1/Ie)};Pe(0);let ie="lab-memory",oe={v:1,visits:0,charges:0,keystoneAt:0,lastISO:""},Me=!1;try{let z=JSON.parse(localStorage.getItem(ie)||"null");if(z?.v===1){for(let K of["visits","charges","keystoneAt"])Number.isFinite(z[K])&&(oe[K]=Math.max(0,Math.floor(z[K])));typeof z.lastISO=="string"&&(oe.lastISO=z.lastISO)}}catch{}oe.visits+=1;try{localStorage.setItem(ie,JSON.stringify(oe)),Me=!0}catch{}let P=()=>{if(Me)try{localStorage.setItem(ie,JSON.stringify(oe))}catch{Me=!1}},ae=()=>{let z=document.getElementById("labMemory");z&&(z.textContent=oe.charges>0?Me?`Visit ${oe.visits}. Your fragment is kept here.`:"Your fragment stays for this visit.":`Visit ${oe.visits}. Leave a fragment at the source.`)};ae(),m.remember(oe.charges>0);let H=0,te=0,$=0,fe=!1,xe=null,b=0,M=!1,N=!1,q=0,Y=0,J=0,Te=null,ye="",Se=!1,Ae=!1,Be=!1,he=0,je=0,Ze=null,We=new re,Xe=new re,k=new re,_e=[],we=-10,De=new C(1e3,1e3,1e3),Ne=(z,K)=>{if(!Sn||xt||!M||!K)return;let de=K.point;if(!z&&(H-we<.15||de.distanceToSquared(De)<.28))return;let Ie=z||H-we>.65;De.copy(de),we=H;let Ve=K.index===1?1:0;if(K.index===1&&J++,K.index<0?x.strike(de,H):m.strike(K.index,H,de),Tu?.(de.x-j.position.x,de.y,de.z,Ve),q++,document.body.classList.add("lab-resonant"),Xn(),Ie)for(let[Ye,Ue]of[[.12,-.75],[.23,.75]])_e.push({at:H+Ye,index:K.index,point:de.clone().add(new C(Ue,.18,-.12)),octave:Ve})};function le(){M=!1,Se=!1,Ze=null,he=0,v?.hide()}let D=z=>{if(!Sn||xt||Hf(z))return le(),!1;let K=z.clientX-We.x,de=z.clientY-We.y,Ie=Math.max(8,z.timeStamp-je);return he=M?Math.max(he*.65,Math.min(1,Math.hypot(K,de)/Ie*.62)):0,je=z.timeStamp,ye=z.pointerType,We.set(z.clientX,z.clientY),k.set(z.clientX/t*2-1,1-z.clientY/n*2),M=!0,Se=!0,!0};d(window,"pointerdown",z=>{if(!z.isPrimary||z.button!==0||Te!==null||!D(z))return;Te=z.pointerId,N=!0,Xe.copy(We);let K=$<.7,de=K?x.pick(k,j,!0):m.pick(k,j);Ne(!0,de),K&&de?Ae=x.beginGrip(de,H):K?x.tapSnow(k,j,H):de?.index===2&&ke&&!Fe&&(mn(),Be=Fe),Xn()},{passive:!0}),d(window,"pointermove",z=>{if(!z.isPrimary||Te!==null&&Te!==z.pointerId||z.pointerType==="touch"&&!N||!D(z)||!Ae)return;let K=Math.min(t,n);x.moveGrip((We.x-Xe.x)/K,(Xe.y-We.y)/K)},{passive:!0});function ge(z=!1){Ae&&x.endGrip(H),Be&&At(z),Ae=!1,Be=!1,N=!1,Te=null,(z||ye!=="mouse")&&le()}d(window,"pointerup",z=>{z.pointerId===Te&&ge(Hf(z))},{passive:!0}),d(window,"pointercancel",z=>{z.pointerId===Te&&ge(!0)},{passive:!0}),d(document,"pointerout",z=>{!z.relatedTarget&&z.isPrimary&&ge(!0)},{passive:!0}),d(document,"keydown",()=>ge(!0));let ce=0,Fe=!1,ke=!1,Qe=-100,ze=0,$e=0,bt=z=>1-(1-$e)*Math.exp(-Math.max(0,z-ze)*2.8),nt=document.getElementById("labCharge"),_t=document.getElementById("labChargePanel"),Rt=document.getElementById("labChargeMeter"),En=document.getElementById("labChargeValue"),Fn=document.getElementById("labChargeStatus"),pn=-1,At=(z=!1)=>{nt.classList.remove("is-hot"),Fe&&(z||(ce=bt(performance.now()/1e3)),Fe=!1,!(z||ce<.22)&&(Qe=H,m.release(H),ep?.(ce),oe.charges===0&&(oe.keystoneAt=Date.now(),m.remember(!0,H)),oe.charges++,P(),ae(),Fn.textContent=Me?"Signal released. Your fragment is saved.":"Signal released. A fragment for this visit.",Xn()))},mn=()=>{!Sn||xt||!ke||Fe||(ze=performance.now()/1e3,$e=ce,Fe=!0,nt.classList.add("is-hot"),Fn.textContent="",Xn())};d(nt,"pointerdown",z=>{z.button!==0||nt.disabled||(z.preventDefault(),nt.setPointerCapture(z.pointerId),mn())}),d(nt,"pointerup",()=>At()),d(nt,"pointercancel",()=>At(!0)),d(nt,"lostpointercapture",()=>At(!0)),d(nt,"keydown",z=>{(z.code==="Space"||z.code==="Enter")&&(z.preventDefault(),z.repeat||mn())}),d(nt,"keyup",z=>{(z.code==="Space"||z.code==="Enter")&&(z.preventDefault(),At())}),d(nt,"blur",()=>At(!0)),d(window,"blur",()=>{ge(!0),At(!0)}),d(window,"lab:motion",()=>{ge(!0),At(!0),nt.disabled=xt,nt.querySelector("[data-charge-label]").textContent=xt?"Resume to charge":"Hold to charge",Pe(xt?0:zt)}),d(window,"lab:chapter",z=>{ge(!0),Yf(qf[z.detail]),z.detail!==3&&At(!0)});let Ct=document.hidden,zt=0,wn=16.7,Ee=performance.now()/1e3,Oe=1/(s?45:60),A=Ee,F=Ee+2.5,B={position:new C,target:new C,fov:45};mu(0,t/n,B);let V=B.position.clone(),W=B.target.clone();d(document,"visibilitychange",()=>{Ct=document.hidden,Ct&&(ge(!0),At(!0)),Xn()}),d(window,"resize",()=>{ge(!0),t=innerWidth,n=innerHeight,j.aspect=t/n,j.updateProjectionMatrix(),Pe(xt?0:zt),Xn()}),d(hr,"webglcontextlost",z=>{z.preventDefault(),jr("The 3D connection was interrupted. The still edition is ready below.")}),d(window,"pagehide",z=>{ge(!0),At(!0),oe.lastISO=new Date().toISOString(),P(),z.persisted||Ga?.()}),window.__labQ=()=>({rendered:Sn,frames:te,paused:xt,time:+H.toFixed(3),chapter:ka,progress:+$r().toFixed(3),sceneProgress:+$.toFixed(3),cameraSettled:fe,qIdx:zt,dpr:i,buffer:[o.drawingBufferWidth,o.drawingBufferHeight],disp:0,rip:q,echo:Y,stoneRip:J,chime:Qf,charge:+ce.toFixed(3),charges:oe.charges,chargeArmed:ke,pocket:s,ruin:2,keystone:m.diagnostics().keystone,visits:oe.visits,memoryPersists:Me,tx:Eu?.textContent,bootLines:Kf,emaMs:Math.round(wn),camera:j.position.toArray(),drawCalls:r.info.render.calls,triangles:r.info.render.triangles,landscape:x.diagnostics(),exhibits:m.diagnostics(),inspection:Re.diagnostics(),journey:"frozen-exhibits",atmosphere:g?{enabled:g.enabled,steps:g.fog.defines.AIR_STEPS}:null,pointer:{kind:Ze,down:N,gripping:Ae,holdingSource:Be},arrivalTime:+b.toFixed(3),entranceReady:Wa}),r.setAnimationLoop(z=>{let K=z/1e3,de=Math.max(0,K-Ee);if(Ct||_||bu||xt&&!Ha){Ee=A=K;return}if(!Ha&&K+.001<A)return;A=Math.min(K,A)+Oe,A<=K&&(A=K+Oe),Ee=K,Ha=!1;let Ve=xt?0:Math.min(.25,de),Ye=Math.min(.08,Ve),Ue=$r();if((Ae&&Ue>.14||Be&&(Ue<2.98||Ue>3.38))&&ge(!0),!xt){if(H+=Ve,wn+=(Math.min(100,de*1e3)-wn)*.05,Sn&&K>=F){let dt=zt;wn>32?dt=Math.min(c.length-1,zt+1):wn<(s?26:19)&&(dt=Math.max(0,zt-1)),F=K+(dt>zt?2.5:6),dt!==zt&&(zt=dt,Pe(zt))}for(let dt=_e.length-1;dt>=0;dt--){let Jt=_e[dt];Jt.at>H||(Jt.index<0?x.strike(Jt.point,H):m.strike(Jt.index,H),Tu?.(Jt.point.x-j.position.x,Jt.point.y,Jt.point.z,Jt.octave),_e.splice(dt,1),Y++)}}let ve=Ue>2.98&&Ue<3.38;ve!==ke&&(ke=ve,_t.hidden=!ve,ve||At(!0)),Fe&&ke?ce=bt(K):ce*=Math.exp(-Ye*7);let St=Math.round(ce*100);St!==pn&&(En.textContent=`${St}%`,Rt.value=ce,pn=St),xe===null&&Wa&&(xe=H),b=xe===null?0:Math.max(0,H-xe),mu(Ue,t/n,B);let pt=(1-qe.smootherstep(b,0,Ta))*(1-qe.smoothstep(Ue,.04,.38));B.position.sub(B.target).multiplyScalar(1+pt*.09).add(B.target),B.position.x+=pt*.95,B.position.y+=pt*.42,M&&ye==="mouse"&&(B.position.x+=k.x*.42,B.position.y+=k.y*.18);let rn=Re.prepare(Ue,Ye,xt);if(Re.frameCamera(B,t/n),xt||!te)V.copy(B.position),W.copy(B.target);else{let dt=1-Math.exp(-Ye*8);V.lerp(B.position,dt),W.lerp(B.target,dt)}fe=V.distanceToSquared(B.position)<9e-4&&W.distanceToSquared(B.target)<9e-4,j.position.copy(V),j.lookAt(W),j.fov=B.fov-ce*1.3,j.updateProjectionMatrix(),j.updateMatrixWorld(),ue.intensity=qe.lerp(.67,.86,qe.smoothstep(Ue,.8,1.1));let ht=M&&!xt?k:null;x.update({cp:Ue,time:H,arrivalTime:b,charge:ce,camera:j,dpr:i,pointer:Ae?null:ht,paused:xt});let et=m.update({cp:Ue,time:H,dt:Ye,charge:ce,camera:j,pointer:ht,paused:xt,inspection:rn});if(ht){let dt=Ue<.7&&!x.snowContact&&!Ae?x.pick(k,j):null;Ze=Ae||dt?"ice":x.snowContact?"snow":et===0?"quartz":et===1?"stone":et===2?"source":null,Se&&!Ae&&!Be&&Ne(!1,dt||(et>=0?m.pick(k,j):null)),Se=!1,ye==="mouse"&&Ze?v?.update({x:We.x,y:We.y,kind:Ze,strength:Math.min(1,(N?.8:.25)+he*.42),speed:he,down:N,dt:Ye}):v?.hide(),he*=Math.exp(-Ye*9)}Re.drawLeader(j,t,n),g?.update(Ue);let hn=Math.exp(-Math.max(0,H-Qe)*3.5),lt=qe.smoothstep(Ue,.72,1.12);Ce.strength=.38-lt*.2+ce*.13+hn*.32,Ce.threshold=1.12-lt*.08,wu&&jf&&(wu.frequency.value=230-Math.min(Ue,3)*20+ce*260),r.info.reset();try{f.render()}catch(dt){console.warn("[labfx] Rendering stopped:",dt),jr();return}$=Ue,te++,Sn||(v=Of({fine:matchMedia("(any-pointer: fine)").matches}),Sn=!0,document.body.classList.remove("lab-no3d"),document.body.classList.add("fx-on","lab-crystalline","lab-transmission","lab-exhibits"),s&&document.body.classList.add("lab-pocket"),qn?.resize(),Xa(),Ru(),Yf(qf[Math.min(vs,Math.round($r()))]),yu("FROZEN WORLD READY"),$f())}),window.__labPoster=()=>{try{return Pe(0),r.info.reset(),f.render(),hr.toDataURL("image/webp",.96)}finally{Pe(xt?0:zt),Xn()}}}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
