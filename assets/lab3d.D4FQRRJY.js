var Ip=Object.defineProperty;var Lp=(s,e,t)=>e in s?Ip(s,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):s[e]=t;var gi=(s,e,t)=>Lp(s,typeof e!="symbol"?e+"":e,t);var Bc="160";var Dp=0,ih=1,Np=2;var Zd=1,zc=2,Si=3,Vn=0,on=1,qt=2;var li=0,Qs=1,vs=2,sh=3,rh=4,Up=5,ds=100,Fp=101,Op=102,oh=103,ah=104,Bp=200,zp=201,Hp=202,kp=203,$l=204,jl=205,Vp=206,Gp=207,Wp=208,Xp=209,qp=210,Yp=211,Zp=212,Kp=213,$p=214,jp=0,Jp=1,Qp=2,jo=3,em=4,tm=5,nm=6,im=7,Kd=0,sm=1,rm=2,Vi=0,Hc=1,kc=2,Vc=3,lo=4,om=5,Gc=6,lh="attached",am="detached",$d=300,nr=301,ir=302,Xr=303,Jl=304,Da=306,wi=1e3,Nn=1001,qr=1002,Jt=1003,Jo=1004;var Br=1005;var Xt=1006,Wc=1007;var Xi=1008;var Gi=1009,lm=1010,cm=1011,Xc=1012,jd=1013,ai=1014,Jn=1015,_n=1016,Jd=1017,Qd=1018,ps=1020,um=1021,dn=1023,hm=1024,dm=1025,ms=1026,sr=1027,fm=1028,ef=1029,pm=1030,tf=1031,nf=1033,pl=33776,ml=33777,gl=33778,vl=33779,ch=35840,uh=35841,hh=35842,dh=35843,sf=36196,fh=37492,ph=37496,mh=37808,gh=37809,vh=37810,xh=37811,yh=37812,_h=37813,Mh=37814,bh=37815,Sh=37816,Eh=37817,wh=37818,Th=37819,Ah=37820,Rh=37821,xl=36492,Ch=36494,Ph=36495,mm=36283,Ih=36284,Lh=36285,Dh=36286;var rr=2300,xs=2301,yl=2302,Nh=2400,Uh=2401,Fh=2402,gm=2500;var rf=0,Na=1,co=2,of=3e3,gs=3001,vm=3200,xm=3201,af=0,ym=1,Hn="",_t="srgb",Nt="srgb-linear",qc="display-p3",Ua="display-p3-linear",Qo="linear",wt="srgb",ea="rec709",ta="p3";var Ds=7680;var Oh=519,_m=512,Mm=513,bm=514,lf=515,Sm=516,Em=517,wm=518,Tm=519,Ql=35044,xr=35048;var Bh="300 es",ec=1035,Ei=2e3,na=2001,qi=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;let n=this._listeners;return n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;let i=this._listeners[e];if(i!==void 0){let r=i.indexOf(t);r!==-1&&i.splice(r,1)}}dispatchEvent(e){if(this._listeners===void 0)return;let n=this._listeners[e.type];if(n!==void 0){e.target=this;let i=n.slice(0);for(let r=0,o=i.length;r<o;r++)i[r].call(this,e);e.target=null}}},un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],zh=1234567,zr=Math.PI/180,or=180/Math.PI;function kn(){let s=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(un[s&255]+un[s>>8&255]+un[s>>16&255]+un[s>>24&255]+"-"+un[e&255]+un[e>>8&255]+"-"+un[e>>16&15|64]+un[e>>24&255]+"-"+un[t&63|128]+un[t>>8&255]+"-"+un[t>>16&255]+un[t>>24&255]+un[n&255]+un[n>>8&255]+un[n>>16&255]+un[n>>24&255]).toLowerCase()}function Qt(s,e,t){return Math.max(e,Math.min(t,s))}function Yc(s,e){return(s%e+e)%e}function Am(s,e,t,n,i){return n+(s-e)*(i-n)/(t-e)}function Rm(s,e,t){return s!==e?(t-s)/(e-s):0}function Hr(s,e,t){return(1-t)*s+t*e}function Cm(s,e,t,n){return Hr(s,e,1-Math.exp(-t*n))}function Pm(s,e=1){return e-Math.abs(Yc(s,e*2)-e)}function Im(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*(3-2*s))}function Lm(s,e,t){return s<=e?0:s>=t?1:(s=(s-e)/(t-e),s*s*s*(s*(s*6-15)+10))}function Dm(s,e){return s+Math.floor(Math.random()*(e-s+1))}function Nm(s,e){return s+Math.random()*(e-s)}function Um(s){return s*(.5-Math.random())}function Fm(s){s!==void 0&&(zh=s);let e=zh+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Om(s){return s*zr}function Bm(s){return s*or}function tc(s){return(s&s-1)===0&&s!==0}function zm(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ia(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function Hm(s,e,t,n,i){let r=Math.cos,o=Math.sin,a=r(t/2),l=o(t/2),c=r((e+n)/2),u=o((e+n)/2),h=r((e-n)/2),d=o((e-n)/2),f=r((n-e)/2),g=o((n-e)/2);switch(i){case"XYX":s.set(a*u,l*h,l*d,a*c);break;case"YZY":s.set(l*d,a*u,l*h,a*c);break;case"ZXZ":s.set(l*h,l*d,a*u,a*c);break;case"XZX":s.set(a*u,l*g,l*f,a*c);break;case"YXY":s.set(l*f,a*u,l*g,a*c);break;case"ZYZ":s.set(l*g,l*f,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+i)}}function oi(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function bt(s,e){switch(e.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}var Ve={DEG2RAD:zr,RAD2DEG:or,generateUUID:kn,clamp:Qt,euclideanModulo:Yc,mapLinear:Am,inverseLerp:Rm,lerp:Hr,damp:Cm,pingpong:Pm,smoothstep:Im,smootherstep:Lm,randInt:Dm,randFloat:Nm,randFloatSpread:Um,seededRandom:Fm,degToRad:Om,radToDeg:Bm,isPowerOfTwo:tc,ceilPowerOfTwo:zm,floorPowerOfTwo:ia,setQuaternionFromProperEuler:Hm,normalize:bt,denormalize:oi},se=class s{constructor(e=0,t=0){s.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6],this.y=i[1]*t+i[4]*n+i[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),i=Math.sin(t),r=this.x-e.x,o=this.y-e.y;return this.x=r*n-o*i+e.x,this.y=r*i+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},ht=class s{constructor(e,t,n,i,r,o,a,l,c){s.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c)}set(e,t,n,i,r,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=i,u[2]=a,u[3]=t,u[4]=r,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],h=n[7],d=n[2],f=n[5],g=n[8],v=i[0],m=i[3],p=i[6],y=i[1],x=i[4],_=i[7],w=i[2],E=i[5],T=i[8];return r[0]=o*v+a*y+l*w,r[3]=o*m+a*x+l*E,r[6]=o*p+a*_+l*T,r[1]=c*v+u*y+h*w,r[4]=c*m+u*x+h*E,r[7]=c*p+u*_+h*T,r[2]=d*v+f*y+g*w,r[5]=d*m+f*x+g*E,r[8]=d*p+f*_+g*T,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*r*u+n*a*l+i*r*c-i*o*l}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=u*o-a*c,d=a*l-u*r,f=c*r-o*l,g=t*h+n*d+i*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return e[0]=h*v,e[1]=(i*c-u*n)*v,e[2]=(a*n-i*o)*v,e[3]=d*v,e[4]=(u*t-i*l)*v,e[5]=(i*r-a*t)*v,e[6]=f*v,e[7]=(n*l-c*t)*v,e[8]=(o*t-n*r)*v,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,i,r,o,a){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-i*c,i*l,-i*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(_l.makeScale(e,t)),this}rotate(e){return this.premultiply(_l.makeRotation(-e)),this}translate(e,t){return this.premultiply(_l.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<9;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},_l=new ht;function cf(s){for(let e=s.length-1;e>=0;--e)if(s[e]>=65535)return!0;return!1}function Yr(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function km(){let s=Yr("canvas");return s.style.display="block",s}var Hh={};function kr(s){s in Hh||(Hh[s]=!0,console.warn(s))}var kh=new ht().set(.8224621,.177538,0,.0331941,.9668058,0,.0170827,.0723974,.9105199),Vh=new ht().set(1.2249401,-.2249404,0,-.0420569,1.0420571,0,-.0196376,-.0786361,1.0982735),_o={[Nt]:{transfer:Qo,primaries:ea,toReference:s=>s,fromReference:s=>s},[_t]:{transfer:wt,primaries:ea,toReference:s=>s.convertSRGBToLinear(),fromReference:s=>s.convertLinearToSRGB()},[Ua]:{transfer:Qo,primaries:ta,toReference:s=>s.applyMatrix3(Vh),fromReference:s=>s.applyMatrix3(kh)},[qc]:{transfer:wt,primaries:ta,toReference:s=>s.convertSRGBToLinear().applyMatrix3(Vh),fromReference:s=>s.applyMatrix3(kh).convertLinearToSRGB()}},Vm=new Set([Nt,Ua]),pt={enabled:!0,_workingColorSpace:Nt,get workingColorSpace(){return this._workingColorSpace},set workingColorSpace(s){if(!Vm.has(s))throw new Error(`Unsupported working color space, "${s}".`);this._workingColorSpace=s},convert:function(s,e,t){if(this.enabled===!1||e===t||!e||!t)return s;let n=_o[e].toReference,i=_o[t].fromReference;return i(n(s))},fromWorkingColorSpace:function(s,e){return this.convert(s,this._workingColorSpace,e)},toWorkingColorSpace:function(s,e){return this.convert(s,e,this._workingColorSpace)},getPrimaries:function(s){return _o[s].primaries},getTransfer:function(s){return s===Hn?Qo:_o[s].transfer}};function er(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function Ml(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}var Ns,sa=class{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Ns===void 0&&(Ns=Yr("canvas")),Ns.width=e.width,Ns.height=e.height;let n=Ns.getContext("2d");e instanceof ImageData?n.putImageData(e,0,0):n.drawImage(e,0,0,e.width,e.height),t=Ns}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=Yr("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let i=n.getImageData(0,0,e.width,e.height),r=i.data;for(let o=0;o<r.length;o++)r[o]=er(r[o]/255)*255;return n.putImageData(i,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(er(t[n]/255)*255):t[n]=er(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Gm=0,ra=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Gm++}),this.uuid=kn(),this.data=e,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},i=this.data;if(i!==null){let r;if(Array.isArray(i)){r=[];for(let o=0,a=i.length;o<a;o++)i[o].isDataTexture?r.push(bl(i[o].image)):r.push(bl(i[o]))}else r=bl(i);n.url=r}return t||(e.images[this.uuid]=n),n}};function bl(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?sa.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Wm=0,fn=class s extends qi{constructor(e=s.DEFAULT_IMAGE,t=s.DEFAULT_MAPPING,n=Nn,i=Nn,r=Xt,o=Xi,a=dn,l=Gi,c=s.DEFAULT_ANISOTROPY,u=Hn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Wm++}),this.uuid=kn(),this.name="",this.source=new ra(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=i,this.magFilter=r,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new se(0,0),this.repeat=new se(1,1),this.center=new se(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,typeof u=="string"?this.colorSpace=u:(kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=u===gs?_t:Hn),this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.needsPMREMUpdate=!1}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==$d)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case wi:e.x=e.x-Math.floor(e.x);break;case Nn:e.x=e.x<0?0:1;break;case qr:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case wi:e.y=e.y-Math.floor(e.y);break;case Nn:e.y=e.y<0?0:1;break;case qr:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}get encoding(){return kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace===_t?gs:of}set encoding(e){kr("THREE.Texture: Property .encoding has been replaced by .colorSpace."),this.colorSpace=e===gs?_t:Hn}};fn.DEFAULT_IMAGE=null;fn.DEFAULT_MAPPING=$d;fn.DEFAULT_ANISOTROPY=1;var ut=class s{constructor(e=0,t=0,n=0,i=1){s.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=i}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,i){return this.x=e,this.y=t,this.z=n,this.w=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*i+o[12]*r,this.y=o[1]*t+o[5]*n+o[9]*i+o[13]*r,this.z=o[2]*t+o[6]*n+o[10]*i+o[14]*r,this.w=o[3]*t+o[7]*n+o[11]*i+o[15]*r,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,i,r,l=e.elements,c=l[0],u=l[4],h=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(u-d)<.01&&Math.abs(h-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(h+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let x=(c+1)/2,_=(f+1)/2,w=(p+1)/2,E=(u+d)/4,T=(h+v)/4,L=(g+m)/4;return x>_&&x>w?x<.01?(n=0,i=.707106781,r=.707106781):(n=Math.sqrt(x),i=E/n,r=T/n):_>w?_<.01?(n=.707106781,i=0,r=.707106781):(i=Math.sqrt(_),n=E/i,r=L/i):w<.01?(n=.707106781,i=.707106781,r=0):(r=Math.sqrt(w),n=T/r,i=L/r),this.set(n,i,r,t),this}let y=Math.sqrt((m-g)*(m-g)+(h-v)*(h-v)+(d-u)*(d-u));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(h-v)/y,this.z=(d-u)/y,this.w=Math.acos((c+f+p-1)/2),this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},nc=class extends qi{constructor(e=1,t=1,n={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ut(0,0,e,t),this.scissorTest=!1,this.viewport=new ut(0,0,e,t);let i={width:e,height:t,depth:1};n.encoding!==void 0&&(kr("THREE.WebGLRenderTarget: option.encoding has been replaced by option.colorSpace."),n.colorSpace=n.encoding===gs?_t:Hn),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,depthTexture:null,samples:0},n),this.texture=new fn(i,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.flipY=!1,this.texture.generateMipmaps=n.generateMipmaps,this.texture.internalFormat=n.internalFormat,this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}setSize(e,t,n=1){(this.width!==e||this.height!==t||this.depth!==n)&&(this.width=e,this.height=t,this.depth=n,this.texture.image.width=e,this.texture.image.height=t,this.texture.image.depth=n,this.dispose()),this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.texture=e.texture.clone(),this.texture.isRenderTargetTexture=!0;let t=Object.assign({},e.texture.image);return this.texture.source=new ra(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},en=class extends nc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},oa=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ic=class extends fn{constructor(e=null,t=1,n=1,i=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:i},this.magFilter=Jt,this.minFilter=Jt,this.wrapR=Nn,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Un=class{constructor(e=0,t=0,n=0,i=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=i}static slerpFlat(e,t,n,i,r,o,a){let l=n[i+0],c=n[i+1],u=n[i+2],h=n[i+3],d=r[o+0],f=r[o+1],g=r[o+2],v=r[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h;return}if(a===1){e[t+0]=d,e[t+1]=f,e[t+2]=g,e[t+3]=v;return}if(h!==v||l!==d||c!==f||u!==g){let m=1-a,p=l*d+c*f+u*g+h*v,y=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){let w=Math.sqrt(x),E=Math.atan2(w,p*y);m=Math.sin(m*E)/w,a=Math.sin(a*E)/w}let _=a*y;if(l=l*m+d*_,c=c*m+f*_,u=u*m+g*_,h=h*m+v*_,m===1-a){let w=1/Math.sqrt(l*l+c*c+u*u+h*h);l*=w,c*=w,u*=w,h*=w}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=h}static multiplyQuaternionsFlat(e,t,n,i,r,o){let a=n[i],l=n[i+1],c=n[i+2],u=n[i+3],h=r[o],d=r[o+1],f=r[o+2],g=r[o+3];return e[t]=a*g+u*h+l*f-c*d,e[t+1]=l*g+u*d+c*h-a*f,e[t+2]=c*g+u*f+a*d-l*h,e[t+3]=u*g-a*h-l*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,i){return this._x=e,this._y=t,this._z=n,this._w=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,i=e._y,r=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(i/2),h=a(r/2),d=l(n/2),f=l(i/2),g=l(r/2);switch(o){case"XYZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"YXZ":this._x=d*u*h+c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"ZXY":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h-d*f*g;break;case"ZYX":this._x=d*u*h-c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h+d*f*g;break;case"YZX":this._x=d*u*h+c*f*g,this._y=c*f*h+d*u*g,this._z=c*u*g-d*f*h,this._w=c*u*h-d*f*g;break;case"XZY":this._x=d*u*h-c*f*g,this._y=c*f*h-d*u*g,this._z=c*u*g+d*f*h,this._w=c*u*h+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,i=Math.sin(n);return this._x=e.x*i,this._y=e.y*i,this._z=e.z*i,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],i=t[4],r=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],h=t[10],d=n+a+h;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(u-l)*f,this._y=(r-c)*f,this._z=(o-i)*f}else if(n>a&&n>h){let f=2*Math.sqrt(1+n-a-h);this._w=(u-l)/f,this._x=.25*f,this._y=(i+o)/f,this._z=(r+c)/f}else if(a>h){let f=2*Math.sqrt(1+a-n-h);this._w=(r-c)/f,this._x=(i+o)/f,this._y=.25*f,this._z=(l+u)/f}else{let f=2*Math.sqrt(1+h-n-a);this._w=(o-i)/f,this._x=(r+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<Number.EPSILON?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(Qt(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let i=Math.min(1,t/n);return this.slerp(e,i),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,i=e._y,r=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+i*c-r*l,this._y=i*u+o*l+r*a-n*c,this._z=r*u+o*c+n*l-i*a,this._w=o*u-n*a-i*l-r*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,i=this._y,r=this._z,o=this._w,a=o*e._w+n*e._x+i*e._y+r*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=i,this._z=r,this;let l=1-a*a;if(l<=Number.EPSILON){let f=1-t;return this._w=f*o+t*this._w,this._x=f*n+t*this._x,this._y=f*i+t*this._y,this._z=f*r+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),h=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*h+this._w*d,this._x=n*h+this._x*d,this._y=i*h+this._y*d,this._z=r*h+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=Math.random(),t=Math.sqrt(1-e),n=Math.sqrt(e),i=2*Math.PI*Math.random(),r=2*Math.PI*Math.random();return this.set(t*Math.cos(i),n*Math.sin(r),n*Math.cos(r),t*Math.sin(i))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},R=class s{constructor(e=0,t=0,n=0){s.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Gh.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Gh.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6]*i,this.y=r[1]*t+r[4]*n+r[7]*i,this.z=r[2]*t+r[5]*n+r[8]*i,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,i=this.z,r=e.elements,o=1/(r[3]*t+r[7]*n+r[11]*i+r[15]);return this.x=(r[0]*t+r[4]*n+r[8]*i+r[12])*o,this.y=(r[1]*t+r[5]*n+r[9]*i+r[13])*o,this.z=(r[2]*t+r[6]*n+r[10]*i+r[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,i=this.z,r=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*i-a*n),u=2*(a*t-r*i),h=2*(r*n-o*t);return this.x=t+l*c+o*h-a*u,this.y=n+l*u+a*c-r*h,this.z=i+l*h+r*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,i=this.z,r=e.elements;return this.x=r[0]*t+r[4]*n+r[8]*i,this.y=r[1]*t+r[5]*n+r[9]*i,this.z=r[2]*t+r[6]*n+r[10]*i,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(e,Math.min(t,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,i=e.y,r=e.z,o=t.x,a=t.y,l=t.z;return this.x=i*l-r*a,this.y=r*o-n*l,this.z=n*a-i*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Sl.copy(this).projectOnVector(e),this.sub(Sl)}reflect(e){return this.sub(Sl.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(Qt(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,i=this.z-e.z;return t*t+n*n+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let i=Math.sin(t)*e;return this.x=i*Math.sin(n),this.y=Math.cos(t)*e,this.z=i*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),i=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=i,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=(Math.random()-.5)*2,t=Math.random()*Math.PI*2,n=Math.sqrt(1-e**2);return this.x=n*Math.cos(t),this.y=n*Math.sin(t),this.z=e,this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Sl=new R,Gh=new Un,Tn=class{constructor(e=new R(1/0,1/0,1/0),t=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Kn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Kn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Kn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute("position");if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=r.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Kn):Kn.fromBufferAttribute(r,o),Kn.applyMatrix4(e.matrixWorld),this.expandByPoint(Kn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Mo.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Mo.copy(n.boundingBox)),Mo.applyMatrix4(e.matrixWorld),this.union(Mo)}let i=e.children;for(let r=0,o=i.length;r<o;r++)this.expandByObject(i[r],t);return this}containsPoint(e){return!(e.x<this.min.x||e.x>this.max.x||e.y<this.min.y||e.y>this.max.y||e.z<this.min.z||e.z>this.max.z)}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return!(e.max.x<this.min.x||e.min.x>this.max.x||e.max.y<this.min.y||e.min.y>this.max.y||e.max.z<this.min.z||e.min.z>this.max.z)}intersectsSphere(e){return this.clampPoint(e.center,Kn),Kn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Ir),bo.subVectors(this.max,Ir),Us.subVectors(e.a,Ir),Fs.subVectors(e.b,Ir),Os.subVectors(e.c,Ir),Ui.subVectors(Fs,Us),Fi.subVectors(Os,Fs),as.subVectors(Us,Os);let t=[0,-Ui.z,Ui.y,0,-Fi.z,Fi.y,0,-as.z,as.y,Ui.z,0,-Ui.x,Fi.z,0,-Fi.x,as.z,0,-as.x,-Ui.y,Ui.x,0,-Fi.y,Fi.x,0,-as.y,as.x,0];return!El(t,Us,Fs,Os,bo)||(t=[1,0,0,0,1,0,0,0,1],!El(t,Us,Fs,Os,bo))?!1:(So.crossVectors(Ui,Fi),t=[So.x,So.y,So.z],El(t,Us,Fs,Os,bo))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Kn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Kn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(vi[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),vi[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),vi[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),vi[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),vi[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),vi[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),vi[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),vi[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(vi),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}},vi=[new R,new R,new R,new R,new R,new R,new R,new R],Kn=new R,Mo=new Tn,Us=new R,Fs=new R,Os=new R,Ui=new R,Fi=new R,as=new R,Ir=new R,bo=new R,So=new R,ls=new R;function El(s,e,t,n,i){for(let r=0,o=s.length-3;r<=o;r+=3){ls.fromArray(s,r);let a=i.x*Math.abs(ls.x)+i.y*Math.abs(ls.y)+i.z*Math.abs(ls.z),l=e.dot(ls),c=t.dot(ls),u=n.dot(ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Xm=new Tn,Lr=new R,wl=new R,pn=class{constructor(e=new R,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):Xm.setFromPoints(e).getCenter(n);let i=0;for(let r=0,o=e.length;r<o;r++)i=Math.max(i,n.distanceToSquared(e[r]));return this.radius=Math.sqrt(i),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;Lr.subVectors(e,this.center);let t=Lr.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),i=(n-this.radius)*.5;this.center.addScaledVector(Lr,i/n),this.radius+=i}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(wl.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(Lr.copy(e.center).add(wl)),this.expandByPoint(Lr.copy(e.center).sub(wl))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}},xi=new R,Tl=new R,Eo=new R,Oi=new R,Al=new R,wo=new R,Rl=new R,Fn=class{constructor(e=new R,t=new R(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,xi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=xi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(xi.copy(this.origin).addScaledVector(this.direction,t),xi.distanceToSquared(e))}distanceSqToSegment(e,t,n,i){Tl.copy(e).add(t).multiplyScalar(.5),Eo.copy(t).sub(e).normalize(),Oi.copy(this.origin).sub(Tl);let r=e.distanceTo(t)*.5,o=-this.direction.dot(Eo),a=Oi.dot(this.direction),l=-Oi.dot(Eo),c=Oi.lengthSq(),u=Math.abs(1-o*o),h,d,f,g;if(u>0)if(h=o*l-a,d=o*a-l,g=r*u,h>=0)if(d>=-g)if(d<=g){let v=1/u;h*=v,d*=v,f=h*(h+o*d+2*a)+d*(o*h+d+2*l)+c}else d=r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d=-r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;else d<=-g?(h=Math.max(0,-(-o*r+a)),d=h>0?-r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c):d<=g?(h=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+c):(h=Math.max(0,-(o*r+a)),d=h>0?r:Math.min(Math.max(-r,-l),r),f=-h*h+d*(d+2*l)+c);else d=o>0?-r:r,h=Math.max(0,-(o*d+a)),f=-h*h+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,h),i&&i.copy(Tl).addScaledVector(Eo,d),f}intersectSphere(e,t){xi.subVectors(e.center,this.origin);let n=xi.dot(this.direction),i=xi.dot(xi)-n*n,r=e.radius*e.radius;if(i>r)return null;let o=Math.sqrt(r-i),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,i,r,o,a,l,c=1/this.direction.x,u=1/this.direction.y,h=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,i=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,i=(e.min.x-d.x)*c),u>=0?(r=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(r=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||r>i||((r>n||isNaN(n))&&(n=r),(o<i||isNaN(i))&&(i=o),h>=0?(a=(e.min.z-d.z)*h,l=(e.max.z-d.z)*h):(a=(e.max.z-d.z)*h,l=(e.min.z-d.z)*h),n>l||a>i)||((a>n||n!==n)&&(n=a),(l<i||i!==i)&&(i=l),i<0)?null:this.at(n>=0?n:i,t)}intersectsBox(e){return this.intersectBox(e,xi)!==null}intersectTriangle(e,t,n,i,r){Al.subVectors(t,e),wo.subVectors(n,e),Rl.crossVectors(Al,wo);let o=this.direction.dot(Rl),a;if(o>0){if(i)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Oi.subVectors(this.origin,e);let l=a*this.direction.dot(wo.crossVectors(Oi,wo));if(l<0)return null;let c=a*this.direction.dot(Al.cross(Oi));if(c<0||l+c>o)return null;let u=-a*Oi.dot(Rl);return u<0?null:this.at(u/o,r)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},tt=class s{constructor(e,t,n,i,r,o,a,l,c,u,h,d,f,g,v,m){s.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,i,r,o,a,l,c,u,h,d,f,g,v,m)}set(e,t,n,i,r,o,a,l,c,u,h,d,f,g,v,m){let p=this.elements;return p[0]=e,p[4]=t,p[8]=n,p[12]=i,p[1]=r,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=h,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new s().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,i=1/Bs.setFromMatrixColumn(e,0).length(),r=1/Bs.setFromMatrixColumn(e,1).length(),o=1/Bs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*i,t[1]=n[1]*i,t[2]=n[2]*i,t[3]=0,t[4]=n[4]*r,t[5]=n[5]*r,t[6]=n[6]*r,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,i=e.y,r=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(i),c=Math.sin(i),u=Math.cos(r),h=Math.sin(r);if(e.order==="XYZ"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=-l*h,t[8]=c,t[1]=f+g*c,t[5]=d-v*c,t[9]=-a*l,t[2]=v-d*c,t[6]=g+f*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d+v*a,t[4]=g*a-f,t[8]=o*c,t[1]=o*h,t[5]=o*u,t[9]=-a,t[2]=f*a-g,t[6]=v+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,f=l*h,g=c*u,v=c*h;t[0]=d-v*a,t[4]=-o*h,t[8]=g+f*a,t[1]=f+g*a,t[5]=o*u,t[9]=v-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,f=o*h,g=a*u,v=a*h;t[0]=l*u,t[4]=g*c-f,t[8]=d*c+v,t[1]=l*h,t[5]=v*c+d,t[9]=f*c-g,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=v-d*h,t[8]=g*h+f,t[1]=h,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=f*h+g,t[10]=d-v*h}else if(e.order==="XZY"){let d=o*l,f=o*c,g=a*l,v=a*c;t[0]=l*u,t[4]=-h,t[8]=c*u,t[1]=d*h+v,t[5]=o*u,t[9]=f*h-g,t[2]=g*h-f,t[6]=a*u,t[10]=v*h+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(qm,e,Ym)}lookAt(e,t,n){let i=this.elements;return In.subVectors(e,t),In.lengthSq()===0&&(In.z=1),In.normalize(),Bi.crossVectors(n,In),Bi.lengthSq()===0&&(Math.abs(n.z)===1?In.x+=1e-4:In.z+=1e-4,In.normalize(),Bi.crossVectors(n,In)),Bi.normalize(),To.crossVectors(In,Bi),i[0]=Bi.x,i[4]=To.x,i[8]=In.x,i[1]=Bi.y,i[5]=To.y,i[9]=In.y,i[2]=Bi.z,i[6]=To.z,i[10]=In.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,i=t.elements,r=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],h=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],y=n[3],x=n[7],_=n[11],w=n[15],E=i[0],T=i[4],L=i[8],b=i[12],A=i[1],D=i[5],O=i[9],q=i[13],I=i[2],F=i[6],H=i[10],ee=i[14],k=i[3],z=i[7],Q=i[11],j=i[15];return r[0]=o*E+a*A+l*I+c*k,r[4]=o*T+a*D+l*F+c*z,r[8]=o*L+a*O+l*H+c*Q,r[12]=o*b+a*q+l*ee+c*j,r[1]=u*E+h*A+d*I+f*k,r[5]=u*T+h*D+d*F+f*z,r[9]=u*L+h*O+d*H+f*Q,r[13]=u*b+h*q+d*ee+f*j,r[2]=g*E+v*A+m*I+p*k,r[6]=g*T+v*D+m*F+p*z,r[10]=g*L+v*O+m*H+p*Q,r[14]=g*b+v*q+m*ee+p*j,r[3]=y*E+x*A+_*I+w*k,r[7]=y*T+x*D+_*F+w*z,r[11]=y*L+x*O+_*H+w*Q,r[15]=y*b+x*q+_*ee+w*j,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],i=e[8],r=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],h=e[6],d=e[10],f=e[14],g=e[3],v=e[7],m=e[11],p=e[15];return g*(+r*l*h-i*c*h-r*a*d+n*c*d+i*a*f-n*l*f)+v*(+t*l*f-t*c*d+r*o*d-i*o*f+i*c*u-r*l*u)+m*(+t*c*h-t*a*f-r*o*h+n*o*f+r*a*u-n*c*u)+p*(-i*a*u-t*l*h+t*a*d+i*o*h-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let i=this.elements;return e.isVector3?(i[12]=e.x,i[13]=e.y,i[14]=e.z):(i[12]=e,i[13]=t,i[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],i=e[2],r=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],h=e[9],d=e[10],f=e[11],g=e[12],v=e[13],m=e[14],p=e[15],y=h*m*c-v*d*c+v*l*f-a*m*f-h*l*p+a*d*p,x=g*d*c-u*m*c-g*l*f+o*m*f+u*l*p-o*d*p,_=u*v*c-g*h*c+g*a*f-o*v*f-u*a*p+o*h*p,w=g*h*l-u*v*l-g*a*d+o*v*d+u*a*m-o*h*m,E=t*y+n*x+i*_+r*w;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/E;return e[0]=y*T,e[1]=(v*d*r-h*m*r-v*i*f+n*m*f+h*i*p-n*d*p)*T,e[2]=(a*m*r-v*l*r+v*i*c-n*m*c-a*i*p+n*l*p)*T,e[3]=(h*l*r-a*d*r-h*i*c+n*d*c+a*i*f-n*l*f)*T,e[4]=x*T,e[5]=(u*m*r-g*d*r+g*i*f-t*m*f-u*i*p+t*d*p)*T,e[6]=(g*l*r-o*m*r-g*i*c+t*m*c+o*i*p-t*l*p)*T,e[7]=(o*d*r-u*l*r+u*i*c-t*d*c-o*i*f+t*l*f)*T,e[8]=_*T,e[9]=(g*h*r-u*v*r-g*n*f+t*v*f+u*n*p-t*h*p)*T,e[10]=(o*v*r-g*a*r+g*n*c-t*v*c-o*n*p+t*a*p)*T,e[11]=(u*a*r-o*h*r-u*n*c+t*h*c+o*n*f-t*a*f)*T,e[12]=w*T,e[13]=(u*v*i-g*h*i+g*n*d-t*v*d-u*n*m+t*h*m)*T,e[14]=(g*a*i-o*v*i-g*n*l+t*v*l+o*n*m-t*a*m)*T,e[15]=(o*h*i-u*a*i+u*n*l-t*h*l-o*n*d+t*a*d)*T,this}scale(e){let t=this.elements,n=e.x,i=e.y,r=e.z;return t[0]*=n,t[4]*=i,t[8]*=r,t[1]*=n,t[5]*=i,t[9]*=r,t[2]*=n,t[6]*=i,t[10]*=r,t[3]*=n,t[7]*=i,t[11]*=r,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],i=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,i))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),i=Math.sin(t),r=1-n,o=e.x,a=e.y,l=e.z,c=r*o,u=r*a;return this.set(c*o+n,c*a-i*l,c*l+i*a,0,c*a+i*l,u*a+n,u*l-i*o,0,c*l-i*a,u*l+i*o,r*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,i,r,o){return this.set(1,n,r,0,e,1,o,0,t,i,1,0,0,0,0,1),this}compose(e,t,n){let i=this.elements,r=t._x,o=t._y,a=t._z,l=t._w,c=r+r,u=o+o,h=a+a,d=r*c,f=r*u,g=r*h,v=o*u,m=o*h,p=a*h,y=l*c,x=l*u,_=l*h,w=n.x,E=n.y,T=n.z;return i[0]=(1-(v+p))*w,i[1]=(f+_)*w,i[2]=(g-x)*w,i[3]=0,i[4]=(f-_)*E,i[5]=(1-(d+p))*E,i[6]=(m+y)*E,i[7]=0,i[8]=(g+x)*T,i[9]=(m-y)*T,i[10]=(1-(d+v))*T,i[11]=0,i[12]=e.x,i[13]=e.y,i[14]=e.z,i[15]=1,this}decompose(e,t,n){let i=this.elements,r=Bs.set(i[0],i[1],i[2]).length(),o=Bs.set(i[4],i[5],i[6]).length(),a=Bs.set(i[8],i[9],i[10]).length();this.determinant()<0&&(r=-r),e.x=i[12],e.y=i[13],e.z=i[14],$n.copy(this);let c=1/r,u=1/o,h=1/a;return $n.elements[0]*=c,$n.elements[1]*=c,$n.elements[2]*=c,$n.elements[4]*=u,$n.elements[5]*=u,$n.elements[6]*=u,$n.elements[8]*=h,$n.elements[9]*=h,$n.elements[10]*=h,t.setFromRotationMatrix($n),n.x=r,n.y=o,n.z=a,this}makePerspective(e,t,n,i,r,o,a=Ei){let l=this.elements,c=2*r/(t-e),u=2*r/(n-i),h=(t+e)/(t-e),d=(n+i)/(n-i),f,g;if(a===Ei)f=-(o+r)/(o-r),g=-2*o*r/(o-r);else if(a===na)f=-o/(o-r),g=-o*r/(o-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return l[0]=c,l[4]=0,l[8]=h,l[12]=0,l[1]=0,l[5]=u,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,n,i,r,o,a=Ei){let l=this.elements,c=1/(t-e),u=1/(n-i),h=1/(o-r),d=(t+e)*c,f=(n+i)*u,g,v;if(a===Ei)g=(o+r)*h,v=-2*h;else if(a===na)g=r*h,v=-1*h;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let i=0;i<16;i++)if(t[i]!==n[i])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Bs=new R,$n=new tt,qm=new R(0,0,0),Ym=new R(1,1,1),Bi=new R,To=new R,In=new R,Wh=new tt,Xh=new Un,aa=class s{constructor(e=0,t=0,n=0,i=s.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,i=this._order){return this._x=e,this._y=t,this._z=n,this._order=i,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let i=e.elements,r=i[0],o=i[4],a=i[8],l=i[1],c=i[5],u=i[9],h=i[2],d=i[6],f=i[10];switch(t){case"XYZ":this._y=Math.asin(Qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-o,r)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-h,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-h,f),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qt(h,-1,1)),Math.abs(h)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-h,r)):(this._x=0,this._y=Math.atan2(a,f));break;case"XZY":this._z=Math.asin(-Qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,r)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Wh.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wh,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xh.setFromEuler(this),this.setFromQuaternion(Xh,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};aa.DEFAULT_ORDER="XYZ";var Zr=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Zm=0,qh=new R,zs=new Un,yi=new tt,Ao=new R,Dr=new R,Km=new R,$m=new Un,Yh=new R(1,0,0),Zh=new R(0,1,0),Kh=new R(0,0,1),jm={type:"added"},Jm={type:"removed"},gt=class s extends qi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Zm++}),this.uuid=kn(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=s.DEFAULT_UP.clone();let e=new R,t=new aa,n=new Un,i=new R(1,1,1);function r(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(r),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new tt},normalMatrix:{value:new ht}}),this.matrix=new tt,this.matrixWorld=new tt,this.matrixAutoUpdate=s.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=s.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Zr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.multiply(zs),this}rotateOnWorldAxis(e,t){return zs.setFromAxisAngle(e,t),this.quaternion.premultiply(zs),this}rotateX(e){return this.rotateOnAxis(Yh,e)}rotateY(e){return this.rotateOnAxis(Zh,e)}rotateZ(e){return this.rotateOnAxis(Kh,e)}translateOnAxis(e,t){return qh.copy(e).applyQuaternion(this.quaternion),this.position.add(qh.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Yh,e)}translateY(e){return this.translateOnAxis(Zh,e)}translateZ(e){return this.translateOnAxis(Kh,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(yi.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ao.copy(e):Ao.set(e,t,n);let i=this.parent;this.updateWorldMatrix(!0,!1),Dr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?yi.lookAt(Dr,Ao,this.up):yi.lookAt(Ao,Dr,this.up),this.quaternion.setFromRotationMatrix(yi),i&&(yi.extractRotation(i.matrixWorld),zs.setFromRotationMatrix(yi),this.quaternion.premultiply(zs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.parent!==null&&e.parent.remove(e),e.parent=this,this.children.push(e),e.dispatchEvent(jm)):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Jm)),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),yi.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),yi.multiply(e.parent.matrixWorld)),e.applyMatrix4(yi),this.add(e),e.updateWorldMatrix(!1,!0),this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,i=this.children.length;n<i;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let i=this.children;for(let r=0,o=i.length;r<o;r++)i[r].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,e,Km),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Dr,$m,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,i=t.length;n<i;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,i=t.length;n<i;n++){let r=t[n];(r.matrixWorldAutoUpdate===!0||e===!0)&&r.updateMatrixWorld(e)}}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.matrixWorldAutoUpdate===!0&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix),t===!0){let i=this.children;for(let r=0,o=i.length;r<o;r++){let a=i[r];a.matrixWorldAutoUpdate===!0&&a.updateWorldMatrix(!1,!0)}}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let i={};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.castShadow===!0&&(i.castShadow=!0),this.receiveShadow===!0&&(i.receiveShadow=!0),this.visible===!1&&(i.visible=!1),this.frustumCulled===!1&&(i.frustumCulled=!1),this.renderOrder!==0&&(i.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(i.userData=this.userData),i.layers=this.layers.mask,i.matrix=this.matrix.toArray(),i.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(i.matrixAutoUpdate=!1),this.isInstancedMesh&&(i.type="InstancedMesh",i.count=this.count,i.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(i.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(i.type="BatchedMesh",i.perObjectFrustumCulled=this.perObjectFrustumCulled,i.sortObjects=this.sortObjects,i.drawRanges=this._drawRanges,i.reservedRanges=this._reservedRanges,i.visibility=this._visibility,i.active=this._active,i.bounds=this._bounds.map(a=>({boxInitialized:a.boxInitialized,boxMin:a.box.min.toArray(),boxMax:a.box.max.toArray(),sphereInitialized:a.sphereInitialized,sphereRadius:a.sphere.radius,sphereCenter:a.sphere.center.toArray()})),i.maxGeometryCount=this._maxGeometryCount,i.maxVertexCount=this._maxVertexCount,i.maxIndexCount=this._maxIndexCount,i.geometryInitialized=this._geometryInitialized,i.geometryCount=this._geometryCount,i.matricesTexture=this._matricesTexture.toJSON(e),this.boundingSphere!==null&&(i.boundingSphere={center:i.boundingSphere.center.toArray(),radius:i.boundingSphere.radius}),this.boundingBox!==null&&(i.boundingBox={min:i.boundingBox.min.toArray(),max:i.boundingBox.max.toArray()}));function r(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?i.background=this.background.toJSON():this.background.isTexture&&(i.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(i.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){i.geometry=r(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let h=l[c];r(e.shapes,h)}else r(e.shapes,l)}}if(this.isSkinnedMesh&&(i.bindMode=this.bindMode,i.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(e.skeletons,this.skeleton),i.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(r(e.materials,this.material[l]));i.material=a}else i.material=r(e.materials,this.material);if(this.children.length>0){i.children=[];for(let a=0;a<this.children.length;a++)i.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){i.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];i.animations.push(r(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),h=o(e.shapes),d=o(e.skeletons),f=o(e.animations),g=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),h.length>0&&(n.shapes=h),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=i,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let i=e.children[n];this.add(i.clone())}return this}};gt.DEFAULT_UP=new R(0,1,0);gt.DEFAULT_MATRIX_AUTO_UPDATE=!0;gt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var jn=new R,_i=new R,Cl=new R,Mi=new R,Hs=new R,ks=new R,$h=new R,Pl=new R,Il=new R,Ll=new R,Ro=!1,Hi=class s{constructor(e=new R,t=new R,n=new R){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,i){i.subVectors(n,t),jn.subVectors(e,t),i.cross(jn);let r=i.lengthSq();return r>0?i.multiplyScalar(1/Math.sqrt(r)):i.set(0,0,0)}static getBarycoord(e,t,n,i,r){jn.subVectors(i,t),_i.subVectors(n,t),Cl.subVectors(e,t);let o=jn.dot(jn),a=jn.dot(_i),l=jn.dot(Cl),c=_i.dot(_i),u=_i.dot(Cl),h=o*c-a*a;if(h===0)return r.set(0,0,0),null;let d=1/h,f=(c*l-a*u)*d,g=(o*u-a*l)*d;return r.set(1-f-g,g,f)}static containsPoint(e,t,n,i){return this.getBarycoord(e,t,n,i,Mi)===null?!1:Mi.x>=0&&Mi.y>=0&&Mi.x+Mi.y<=1}static getUV(e,t,n,i,r,o,a,l){return Ro===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ro=!0),this.getInterpolation(e,t,n,i,r,o,a,l)}static getInterpolation(e,t,n,i,r,o,a,l){return this.getBarycoord(e,t,n,i,Mi)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mi.x),l.addScaledVector(o,Mi.y),l.addScaledVector(a,Mi.z),l)}static isFrontFacing(e,t,n,i){return jn.subVectors(n,t),_i.subVectors(e,t),jn.cross(_i).dot(i)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,i){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[i]),this}setFromAttributeAndIndices(e,t,n,i){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,i),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return jn.subVectors(this.c,this.b),_i.subVectors(this.a,this.b),jn.cross(_i).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return s.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return s.getBarycoord(e,this.a,this.b,this.c,t)}getUV(e,t,n,i,r){return Ro===!1&&(console.warn("THREE.Triangle.getUV() has been renamed to THREE.Triangle.getInterpolation()."),Ro=!0),s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}getInterpolation(e,t,n,i,r){return s.getInterpolation(e,this.a,this.b,this.c,t,n,i,r)}containsPoint(e){return s.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return s.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,i=this.b,r=this.c,o,a;Hs.subVectors(i,n),ks.subVectors(r,n),Pl.subVectors(e,n);let l=Hs.dot(Pl),c=ks.dot(Pl);if(l<=0&&c<=0)return t.copy(n);Il.subVectors(e,i);let u=Hs.dot(Il),h=ks.dot(Il);if(u>=0&&h<=u)return t.copy(i);let d=l*h-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Hs,o);Ll.subVectors(e,r);let f=Hs.dot(Ll),g=ks.dot(Ll);if(g>=0&&f<=g)return t.copy(r);let v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return a=c/(c-g),t.copy(n).addScaledVector(ks,a);let m=u*g-f*h;if(m<=0&&h-u>=0&&f-g>=0)return $h.subVectors(r,i),a=(h-u)/(h-u+(f-g)),t.copy(i).addScaledVector($h,a);let p=1/(m+v+d);return o=v*p,a=d*p,t.copy(n).addScaledVector(Hs,o).addScaledVector(ks,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},uf={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},zi={h:0,s:0,l:0},Co={h:0,s:0,l:0};function Dl(s,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?s+(e-s)*6*t:t<1/2?e:t<2/3?s+(e-s)*6*(2/3-t):s}var We=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let i=e;i&&i.isColor?this.copy(i):typeof i=="number"?this.setHex(i):typeof i=="string"&&this.setStyle(i)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=_t){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.toWorkingColorSpace(this,t),this}setRGB(e,t,n,i=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.toWorkingColorSpace(this,i),this}setHSL(e,t,n,i=pt.workingColorSpace){if(e=Yc(e,1),t=Qt(t,0,1),n=Qt(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,o=2*n-r;this.r=Dl(o,r,e+1/3),this.g=Dl(o,r,e),this.b=Dl(o,r,e-1/3)}return pt.toWorkingColorSpace(this,i),this}setStyle(e,t=_t){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let i;if(i=/^(\w+)\(([^\)]*)\)/.exec(e)){let r,o=i[1],a=i[2];switch(o){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,t);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,t);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(i=/^\#([A-Fa-f\d]+)$/.exec(e)){let r=i[1],o=r.length;if(o===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(r,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=_t){let n=uf[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=er(e.r),this.g=er(e.g),this.b=er(e.b),this}copyLinearToSRGB(e){return this.r=Ml(e.r),this.g=Ml(e.g),this.b=Ml(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=_t){return pt.fromWorkingColorSpace(hn.copy(this),e),Math.round(Qt(hn.r*255,0,255))*65536+Math.round(Qt(hn.g*255,0,255))*256+Math.round(Qt(hn.b*255,0,255))}getHexString(e=_t){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.fromWorkingColorSpace(hn.copy(this),t);let n=hn.r,i=hn.g,r=hn.b,o=Math.max(n,i,r),a=Math.min(n,i,r),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let h=o-a;switch(c=u<=.5?h/(o+a):h/(2-o-a),o){case n:l=(i-r)/h+(i<r?6:0);break;case i:l=(r-n)/h+2;break;case r:l=(n-i)/h+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.fromWorkingColorSpace(hn.copy(this),t),e.r=hn.r,e.g=hn.g,e.b=hn.b,e}getStyle(e=_t){pt.fromWorkingColorSpace(hn.copy(this),e);let t=hn.r,n=hn.g,i=hn.b;return e!==_t?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${i.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(i*255)})`}offsetHSL(e,t,n){return this.getHSL(zi),this.setHSL(zi.h+e,zi.s+t,zi.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(zi),e.getHSL(Co);let n=Hr(zi.h,Co.h,t),i=Hr(zi.s,Co.s,t),r=Hr(zi.l,Co.l,t);return this.setHSL(n,i,r),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,i=this.b,r=e.elements;return this.r=r[0]*t+r[3]*n+r[6]*i,this.g=r[1]*t+r[4]*n+r[7]*i,this.b=r[2]*t+r[5]*n+r[8]*i,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},hn=new We;We.NAMES=uf;var Qm=0,On=class extends qi{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Qm++}),this.uuid=kn(),this.name="",this.type="Material",this.blending=Qs,this.side=Vn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=$l,this.blendDst=jl,this.blendEquation=ds,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new We(0,0,0),this.blendAlpha=0,this.depthFunc=jo,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Oh,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ds,this.stencilZFail=Ds,this.stencilZPass=Ds,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBuild(){}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let i=this[t];if(i===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}i&&i.isColor?i.set(n):i&&i.isVector3&&n&&n.isVector3?i.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Qs&&(n.blending=this.blending),this.side!==Vn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==$l&&(n.blendSrc=this.blendSrc),this.blendDst!==jl&&(n.blendDst=this.blendDst),this.blendEquation!==ds&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==jo&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Oh&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ds&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ds&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ds&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function i(r){let o=[];for(let a in r){let l=r[a];delete l.metadata,o.push(l)}return o}if(t){let r=i(e.textures),o=i(e.images);r.length>0&&(n.textures=r),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let i=t.length;n=new Array(i);for(let r=0;r!==i;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},tn=class extends On{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new We(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.combine=Kd,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Wt=new R,Po=new se,it=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.gpuType=Jn,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.BufferAttribute: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let i=0,r=this.itemSize;i<r;i++)this.array[e+i]=t.array[n+i];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Po.fromBufferAttribute(this,t),Po.applyMatrix3(e),this.setXY(t,Po.x,Po.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix3(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyMatrix4(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.applyNormalMatrix(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Wt.fromBufferAttribute(this,t),Wt.transformDirection(e),this.setXYZ(t,Wt.x,Wt.y,Wt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=oi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=bt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=oi(t,this.array)),t}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=oi(t,this.array)),t}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=oi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=oi(t,this.array)),t}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,i){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e*=this.itemSize,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=i,this.array[e+3]=r,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Ql&&(e.usage=this.usage),e}};var la=class extends it{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ca=class extends it{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Qe=class extends it{constructor(e,t,n){super(new Float32Array(e),t,n)}};var eg=0,zn=new tt,Nl=new gt,Vs=new R,Ln=new Tn,Nr=new Tn,rn=new R,lt=class s extends qi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:eg++}),this.uuid=kn(),this.name="",this.type="BufferGeometry",this.index=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(cf(e)?ca:la)(e,1):this.index=e,this}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new ht().getNormalMatrix(e);n.applyNormalMatrix(r),n.needsUpdate=!0}let i=this.attributes.tangent;return i!==void 0&&(i.transformDirection(e),i.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return zn.makeRotationFromQuaternion(e),this.applyMatrix4(zn),this}rotateX(e){return zn.makeRotationX(e),this.applyMatrix4(zn),this}rotateY(e){return zn.makeRotationY(e),this.applyMatrix4(zn),this}rotateZ(e){return zn.makeRotationZ(e),this.applyMatrix4(zn),this}translate(e,t,n){return zn.makeTranslation(e,t,n),this.applyMatrix4(zn),this}scale(e,t,n){return zn.makeScale(e,t,n),this.applyMatrix4(zn),this}lookAt(e){return Nl.lookAt(e),Nl.updateMatrix(),this.applyMatrix4(Nl.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Vs).negate(),this.translate(Vs.x,Vs.y,Vs.z),this}setFromPoints(e){let t=[];for(let n=0,i=e.length;n<i;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}return this.setAttribute("position",new Qe(t,3)),this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Tn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,i=t.length;n<i;n++){let r=t[n];Ln.setFromBufferAttribute(r),this.morphTargetsRelative?(rn.addVectors(this.boundingBox.min,Ln.min),this.boundingBox.expandByPoint(rn),rn.addVectors(this.boundingBox.max,Ln.max),this.boundingBox.expandByPoint(rn)):(this.boundingBox.expandByPoint(Ln.min),this.boundingBox.expandByPoint(Ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new pn);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error('THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere. Alternatively set "mesh.frustumCulled" to "false".',this),this.boundingSphere.set(new R,1/0);return}if(e){let n=this.boundingSphere.center;if(Ln.setFromBufferAttribute(e),t)for(let r=0,o=t.length;r<o;r++){let a=t[r];Nr.setFromBufferAttribute(a),this.morphTargetsRelative?(rn.addVectors(Ln.min,Nr.min),Ln.expandByPoint(rn),rn.addVectors(Ln.max,Nr.max),Ln.expandByPoint(rn)):(Ln.expandByPoint(Nr.min),Ln.expandByPoint(Nr.max))}Ln.getCenter(n);let i=0;for(let r=0,o=e.count;r<o;r++)rn.fromBufferAttribute(e,r),i=Math.max(i,n.distanceToSquared(rn));if(t)for(let r=0,o=t.length;r<o;r++){let a=t[r],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)rn.fromBufferAttribute(a,c),l&&(Vs.fromBufferAttribute(e,c),rn.add(Vs)),i=Math.max(i,n.distanceToSquared(rn))}this.boundingSphere.radius=Math.sqrt(i),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.array,i=t.position.array,r=t.normal.array,o=t.uv.array,a=i.length/3;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new it(new Float32Array(4*a),4));let l=this.getAttribute("tangent").array,c=[],u=[];for(let A=0;A<a;A++)c[A]=new R,u[A]=new R;let h=new R,d=new R,f=new R,g=new se,v=new se,m=new se,p=new R,y=new R;function x(A,D,O){h.fromArray(i,A*3),d.fromArray(i,D*3),f.fromArray(i,O*3),g.fromArray(o,A*2),v.fromArray(o,D*2),m.fromArray(o,O*2),d.sub(h),f.sub(h),v.sub(g),m.sub(g);let q=1/(v.x*m.y-m.x*v.y);isFinite(q)&&(p.copy(d).multiplyScalar(m.y).addScaledVector(f,-v.y).multiplyScalar(q),y.copy(f).multiplyScalar(v.x).addScaledVector(d,-m.x).multiplyScalar(q),c[A].add(p),c[D].add(p),c[O].add(p),u[A].add(y),u[D].add(y),u[O].add(y))}let _=this.groups;_.length===0&&(_=[{start:0,count:n.length}]);for(let A=0,D=_.length;A<D;++A){let O=_[A],q=O.start,I=O.count;for(let F=q,H=q+I;F<H;F+=3)x(n[F+0],n[F+1],n[F+2])}let w=new R,E=new R,T=new R,L=new R;function b(A){T.fromArray(r,A*3),L.copy(T);let D=c[A];w.copy(D),w.sub(T.multiplyScalar(T.dot(D))).normalize(),E.crossVectors(L,D);let q=E.dot(u[A])<0?-1:1;l[A*4]=w.x,l[A*4+1]=w.y,l[A*4+2]=w.z,l[A*4+3]=q}for(let A=0,D=_.length;A<D;++A){let O=_[A],q=O.start,I=O.count;for(let F=q,H=q+I;F<H;F+=3)b(n[F+0]),b(n[F+1]),b(n[F+2])}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new it(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let i=new R,r=new R,o=new R,a=new R,l=new R,c=new R,u=new R,h=new R;if(e)for(let d=0,f=e.count;d<f;d+=3){let g=e.getX(d+0),v=e.getX(d+1),m=e.getX(d+2);i.fromBufferAttribute(t,g),r.fromBufferAttribute(t,v),o.fromBufferAttribute(t,m),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),a.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(g,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=t.count;d<f;d+=3)i.fromBufferAttribute(t,d+0),r.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,r),h.subVectors(i,r),u.cross(h),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)rn.fromBufferAttribute(e,t),rn.normalize(),e.setXYZ(t,rn.x,rn.y,rn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,h=a.normalized,d=new c.constructor(l.length*u),f=0,g=0;for(let v=0,m=l.length;v<m;v++){a.isInterleavedBufferAttribute?f=l[v]*a.data.stride+a.offset:f=l[v]*u;for(let p=0;p<u;p++)d[g++]=c[f++]}return new it(d,u,h)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new s,n=this.index.array,i=this.attributes;for(let a in i){let l=i[a],c=e(l,n);t.setAttribute(a,c)}let r=this.morphAttributes;for(let a in r){let l=[],c=r[a];for(let u=0,h=c.length;u<h;u++){let d=c[u],f=e(d,n);l.push(f)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let i={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let h=0,d=c.length;h<d;h++){let f=c[h];u.push(f.toJSON(e.data))}u.length>0&&(i[l]=u,r=!0)}r&&(e.data.morphAttributes=i,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere={center:a.center.toArray(),radius:a.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone(t));let i=e.attributes;for(let c in i){let u=i[c];this.setAttribute(c,u.clone(t))}let r=e.morphAttributes;for(let c in r){let u=[],h=r[c];for(let d=0,f=h.length;d<f;d++)u.push(h[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let h=o[c];this.addGroup(h.start,h.count,h.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},jh=new tt,cs=new Fn,Io=new pn,Jh=new R,Gs=new R,Ws=new R,Xs=new R,Ul=new R,Lo=new R,Do=new se,No=new se,Uo=new se,Qh=new R,ed=new R,td=new R,Fo=new R,Oo=new R,Xe=class extends gt{constructor(e=new lt,t=new tn){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}getVertexPosition(e,t){let n=this.geometry,i=n.attributes.position,r=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(i,e);let a=this.morphTargetInfluences;if(r&&a){Lo.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let u=a[l],h=r[l];u!==0&&(Ul.fromBufferAttribute(h,e),o?Lo.addScaledVector(Ul,u):Lo.addScaledVector(Ul.sub(t),u))}t.add(Lo)}return t}raycast(e,t){let n=this.geometry,i=this.material,r=this.matrixWorld;i!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Io.copy(n.boundingSphere),Io.applyMatrix4(r),cs.copy(e.ray).recast(e.near),!(Io.containsPoint(cs.origin)===!1&&(cs.intersectSphere(Io,Jh)===null||cs.origin.distanceToSquared(Jh)>(e.far-e.near)**2))&&(jh.copy(r).invert(),cs.copy(e.ray).applyMatrix4(jh),!(n.boundingBox!==null&&cs.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,cs)))}_computeIntersections(e,t,n){let i,r=this.geometry,o=this.material,a=r.index,l=r.attributes.position,c=r.attributes.uv,u=r.attributes.uv1,h=r.attributes.normal,d=r.groups,f=r.drawRange;if(a!==null)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(a.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=x;_<w;_+=3){let E=a.getX(_),T=a.getX(_+1),L=a.getX(_+2);i=Bo(this,p,e,n,c,u,h,E,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(a.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=a.getX(m),x=a.getX(m+1),_=a.getX(m+2);i=Bo(this,o,e,n,c,u,h,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}else if(l!==void 0)if(Array.isArray(o))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=o[m.materialIndex],y=Math.max(m.start,f.start),x=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let _=y,w=x;_<w;_+=3){let E=_,T=_+1,L=_+2;i=Bo(this,p,e,n,c,u,h,E,T,L),i&&(i.faceIndex=Math.floor(_/3),i.face.materialIndex=m.materialIndex,t.push(i))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let y=m,x=m+1,_=m+2;i=Bo(this,o,e,n,c,u,h,y,x,_),i&&(i.faceIndex=Math.floor(m/3),t.push(i))}}}};function tg(s,e,t,n,i,r,o,a){let l;if(e.side===on?l=n.intersectTriangle(o,r,i,!0,a):l=n.intersectTriangle(i,r,o,e.side===Vn,a),l===null)return null;Oo.copy(a),Oo.applyMatrix4(s.matrixWorld);let c=t.ray.origin.distanceTo(Oo);return c<t.near||c>t.far?null:{distance:c,point:Oo.clone(),object:s}}function Bo(s,e,t,n,i,r,o,a,l,c){s.getVertexPosition(a,Gs),s.getVertexPosition(l,Ws),s.getVertexPosition(c,Xs);let u=tg(s,e,t,n,Gs,Ws,Xs,Fo);if(u){i&&(Do.fromBufferAttribute(i,a),No.fromBufferAttribute(i,l),Uo.fromBufferAttribute(i,c),u.uv=Hi.getInterpolation(Fo,Gs,Ws,Xs,Do,No,Uo,new se)),r&&(Do.fromBufferAttribute(r,a),No.fromBufferAttribute(r,l),Uo.fromBufferAttribute(r,c),u.uv1=Hi.getInterpolation(Fo,Gs,Ws,Xs,Do,No,Uo,new se),u.uv2=u.uv1),o&&(Qh.fromBufferAttribute(o,a),ed.fromBufferAttribute(o,l),td.fromBufferAttribute(o,c),u.normal=Hi.getInterpolation(Fo,Gs,Ws,Xs,Qh,ed,td,new R),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let h={a,b:l,c,normal:new R,materialIndex:0};Hi.getNormal(Gs,Ws,Xs,h.normal),u.face=h}return u}var mn=class s extends lt{constructor(e=1,t=1,n=1,i=1,r=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:i,heightSegments:r,depthSegments:o};let a=this;i=Math.floor(i),r=Math.floor(r),o=Math.floor(o);let l=[],c=[],u=[],h=[],d=0,f=0;g("z","y","x",-1,-1,n,t,e,o,r,0),g("z","y","x",1,-1,n,t,-e,o,r,1),g("x","z","y",1,1,e,n,t,i,o,2),g("x","z","y",1,-1,e,n,-t,i,o,3),g("x","y","z",1,-1,e,t,n,i,r,4),g("x","y","z",-1,-1,e,t,-n,i,r,5),this.setIndex(l),this.setAttribute("position",new Qe(c,3)),this.setAttribute("normal",new Qe(u,3)),this.setAttribute("uv",new Qe(h,2));function g(v,m,p,y,x,_,w,E,T,L,b){let A=_/T,D=w/L,O=_/2,q=w/2,I=E/2,F=T+1,H=L+1,ee=0,k=0,z=new R;for(let Q=0;Q<H;Q++){let j=Q*D-q;for(let re=0;re<F;re++){let X=re*A-O;z[v]=X*y,z[m]=j*x,z[p]=I,c.push(z.x,z.y,z.z),z[v]=0,z[m]=0,z[p]=E>0?1:-1,u.push(z.x,z.y,z.z),h.push(re/T),h.push(1-Q/L),ee+=1}}for(let Q=0;Q<L;Q++)for(let j=0;j<T;j++){let re=d+j+F*Q,X=d+j+F*(Q+1),oe=d+(j+1)+F*(Q+1),ve=d+(j+1)+F*Q;l.push(re,X,ve),l.push(X,oe,ve),k+=6}a.addGroup(f,k,b),f+=k,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ar(s){let e={};for(let t in s){e[t]={};for(let n in s[t]){let i=s[t][n];i&&(i.isColor||i.isMatrix3||i.isMatrix4||i.isVector2||i.isVector3||i.isVector4||i.isTexture||i.isQuaternion)?i.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=i.clone():Array.isArray(i)?e[t][n]=i.slice():e[t][n]=i}}return e}function yn(s){let e={};for(let t=0;t<s.length;t++){let n=ar(s[t]);for(let i in n)e[i]=n[i]}return e}function ng(s){let e=[];for(let t=0;t<s.length;t++)e.push(s[t].clone());return e}function hf(s){return s.getRenderTarget()===null?s.outputColorSpace:pt.workingColorSpace}var qn={clone:ar,merge:yn},ig=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sg=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,rt=class extends On{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ig,this.fragmentShader=sg,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={derivatives:!1,fragDepth:!1,drawBuffers:!1,shaderTextureLOD:!1,clipCullDistance:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ar(e.uniforms),this.uniformsGroups=ng(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let i in this.uniforms){let o=this.uniforms[i].value;o&&o.isTexture?t.uniforms[i]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[i]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[i]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[i]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[i]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[i]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[i]={type:"m4",value:o.toArray()}:t.uniforms[i]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let i in this.extensions)this.extensions[i]===!0&&(n[i]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ua=class extends gt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new tt,this.projectionMatrix=new tt,this.projectionMatrixInverse=new tt,this.coordinateSystem=Ei}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},zt=class extends ua{constructor(e=50,t=1,n=.1,i=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=i,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=or*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(zr*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return or*2*Math.atan(Math.tan(zr*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}setViewOffset(e,t,n,i,r,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(zr*.5*this.fov)/this.zoom,n=2*t,i=this.aspect*n,r=-.5*i,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;r+=o.offsetX*i/l,t-=o.offsetY*n/c,i*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(r+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+i,t,t-n,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,sc=class extends gt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let i=new zt(qs,Ys,e,t);i.layers=this.layers,this.add(i);let r=new zt(qs,Ys,e,t);r.layers=this.layers,this.add(r);let o=new zt(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new zt(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new zt(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new zt(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,i,r,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ei)n.up.set(0,1,0),n.lookAt(1,0,0),i.up.set(0,1,0),i.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===na)n.up.set(0,-1,0),n.lookAt(-1,0,0),i.up.set(0,-1,0),i.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:i}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[r,o,a,l,c,u]=this.children,h=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),g=e.xr.enabled;e.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,i),e.render(t,r),e.setRenderTarget(n,1,i),e.render(t,o),e.setRenderTarget(n,2,i),e.render(t,a),e.setRenderTarget(n,3,i),e.render(t,l),e.setRenderTarget(n,4,i),e.render(t,c),n.texture.generateMipmaps=v,e.setRenderTarget(n,5,i),e.render(t,u),e.setRenderTarget(h,d,f),e.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},ha=class extends fn{constructor(e,t,n,i,r,o,a,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:nr,super(e,t,n,i,r,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},rc=class extends en{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},i=[n,n,n,n,n,n];t.encoding!==void 0&&(kr("THREE.WebGLCubeRenderTarget: option.encoding has been replaced by option.colorSpace."),t.colorSpace=t.encoding===gs?_t:Hn),this.texture=new ha(i,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:Xt}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},i=new mn(5,5,5),r=new rt({name:"CubemapFromEquirect",uniforms:ar(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:on,blending:li});r.uniforms.tEquirect.value=t;let o=new Xe(i,r),a=t.minFilter;return t.minFilter===Xi&&(t.minFilter=Xt),new sc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t,n,i){let r=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,i);e.setRenderTarget(r)}},Fl=new R,rg=new R,og=new ht,Dn=class{constructor(e=new R(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,i){return this.normal.set(e,t,n),this.constant=i,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let i=Fl.subVectors(n,t).cross(rg.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(i,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Fl),i=this.normal.dot(n);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let r=-(e.start.dot(this.normal)+this.constant)/i;return r<0||r>1?null:t.copy(e.start).addScaledVector(n,r)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||og.getNormalMatrix(e),i=this.coplanarPoint(Fl).applyMatrix4(e),r=this.normal.applyMatrix3(n).normalize();return this.constant=-i.dot(r),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},us=new pn,zo=new R,Kr=class{constructor(e=new Dn,t=new Dn,n=new Dn,i=new Dn,r=new Dn,o=new Dn){this.planes=[e,t,n,i,r,o]}set(e,t,n,i,r,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(i),a[4].copy(r),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ei){let n=this.planes,i=e.elements,r=i[0],o=i[1],a=i[2],l=i[3],c=i[4],u=i[5],h=i[6],d=i[7],f=i[8],g=i[9],v=i[10],m=i[11],p=i[12],y=i[13],x=i[14],_=i[15];if(n[0].setComponents(l-r,d-c,m-f,_-p).normalize(),n[1].setComponents(l+r,d+c,m+f,_+p).normalize(),n[2].setComponents(l+o,d+u,m+g,_+y).normalize(),n[3].setComponents(l-o,d-u,m-g,_-y).normalize(),n[4].setComponents(l-a,d-h,m-v,_-x).normalize(),t===Ei)n[5].setComponents(l+a,d+h,m+v,_+x).normalize();else if(t===na)n[5].setComponents(a,h,v,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),us.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),us.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(us)}intersectsSprite(e){return us.center.set(0,0,0),us.radius=.7071067811865476,us.applyMatrix4(e.matrixWorld),this.intersectsSphere(us)}intersectsSphere(e){let t=this.planes,n=e.center,i=-e.radius;for(let r=0;r<6;r++)if(t[r].distanceToPoint(n)<i)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let i=t[n];if(zo.x=i.normal.x>0?e.max.x:e.min.x,zo.y=i.normal.y>0?e.max.y:e.min.y,zo.z=i.normal.z>0?e.max.z:e.min.z,i.distanceToPoint(zo)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function df(){let s=null,e=!1,t=null,n=null;function i(r,o){t(r,o),n=s.requestAnimationFrame(i)}return{start:function(){e!==!0&&t!==null&&(n=s.requestAnimationFrame(i),e=!0)},stop:function(){s.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(r){t=r},setContext:function(r){s=r}}}function ag(s,e){let t=e.isWebGL2,n=new WeakMap;function i(c,u){let h=c.array,d=c.usage,f=h.byteLength,g=s.createBuffer();s.bindBuffer(u,g),s.bufferData(u,h,d),c.onUploadCallback();let v;if(h instanceof Float32Array)v=s.FLOAT;else if(h instanceof Uint16Array)if(c.isFloat16BufferAttribute)if(t)v=s.HALF_FLOAT;else throw new Error("THREE.WebGLAttributes: Usage of Float16BufferAttribute requires WebGL2.");else v=s.UNSIGNED_SHORT;else if(h instanceof Int16Array)v=s.SHORT;else if(h instanceof Uint32Array)v=s.UNSIGNED_INT;else if(h instanceof Int32Array)v=s.INT;else if(h instanceof Int8Array)v=s.BYTE;else if(h instanceof Uint8Array)v=s.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)v=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:g,type:v,bytesPerElement:h.BYTES_PER_ELEMENT,version:c.version,size:f}}function r(c,u,h){let d=u.array,f=u._updateRange,g=u.updateRanges;if(s.bindBuffer(h,c),f.count===-1&&g.length===0&&s.bufferSubData(h,0,d),g.length!==0){for(let v=0,m=g.length;v<m;v++){let p=g[v];t?s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d,p.start,p.count):s.bufferSubData(h,p.start*d.BYTES_PER_ELEMENT,d.subarray(p.start,p.start+p.count))}u.clearUpdateRanges()}f.count!==-1&&(t?s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d,f.offset,f.count):s.bufferSubData(h,f.offset*d.BYTES_PER_ELEMENT,d.subarray(f.offset,f.offset+f.count)),f.count=-1),u.onUploadCallback()}function o(c){return c.isInterleavedBufferAttribute&&(c=c.data),n.get(c)}function a(c){c.isInterleavedBufferAttribute&&(c=c.data);let u=n.get(c);u&&(s.deleteBuffer(u.buffer),n.delete(c))}function l(c,u){if(c.isGLBufferAttribute){let d=n.get(c);(!d||d.version<c.version)&&n.set(c,{buffer:c.buffer,type:c.type,bytesPerElement:c.elementSize,version:c.version});return}c.isInterleavedBufferAttribute&&(c=c.data);let h=n.get(c);if(h===void 0)n.set(c,i(c,u));else if(h.version<c.version){if(h.size!==c.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");r(h.buffer,c,u),h.version=c.version}}return{get:o,remove:a,update:l}}var $r=class s extends lt{constructor(e=1,t=1,n=1,i=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:i};let r=e/2,o=t/2,a=Math.floor(n),l=Math.floor(i),c=a+1,u=l+1,h=e/a,d=t/l,f=[],g=[],v=[],m=[];for(let p=0;p<u;p++){let y=p*d-o;for(let x=0;x<c;x++){let _=x*h-r;g.push(_,-y,0),v.push(0,0,1),m.push(x/a),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let y=0;y<a;y++){let x=y+c*p,_=y+c*(p+1),w=y+1+c*(p+1),E=y+1+c*p;f.push(x,_,E),f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.width,e.height,e.widthSegments,e.heightSegments)}},lg=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cg=`#ifdef USE_ALPHAHASH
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
#endif`,ug=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hg=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,dg=`#ifdef USE_ALPHATEST
	if ( diffuseColor.a < alphaTest ) discard;
#endif`,fg=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pg=`#ifdef USE_AOMAP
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
#endif`,mg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gg=`#ifdef USE_BATCHING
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
#endif`,vg=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( batchId );
#endif`,xg=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,yg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,_g=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Mg=`#ifdef USE_IRIDESCENCE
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
#endif`,bg=`#ifdef USE_BUMPMAP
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
#endif`,Sg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,wg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ag=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	varying vec3 vColor;
#endif`,Pg=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif`,Ig=`#define PI 3.141592653589793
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
} // validated`,Lg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Dg=`vec3 transformedNormal = objectNormal;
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
#endif`,Ng=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Og=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Bg="gl_FragColor = linearToOutputTexel( gl_FragColor );",zg=`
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
}`,Hg=`#ifdef USE_ENVMAP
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
#endif`,kg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Vg=`#ifdef USE_ENVMAP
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
#endif`,Gg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wg=`#ifdef USE_ENVMAP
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
#endif`,Xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Zg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Kg=`#ifdef USE_GRADIENTMAP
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
}`,$g=`#ifdef USE_LIGHTMAP
	vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
	vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
	reflectedLight.indirectDiffuse += lightMapIrradiance;
#endif`,jg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Jg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Qg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,e0=`uniform bool receiveShadow;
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
#endif`,t0=`#ifdef USE_ENVMAP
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
#endif`,n0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,i0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,s0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,r0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,o0=`PhysicalMaterial material;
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
#endif`,a0=`struct PhysicalMaterial {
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
}`,l0=`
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
#endif`,c0=`#if defined( RE_IndirectDiffuse )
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
#endif`,u0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,h0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	gl_FragDepthEXT = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,d0=`#if defined( USE_LOGDEPTHBUF ) && defined( USE_LOGDEPTHBUF_EXT )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,f0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		varying float vFragDepth;
		varying float vIsPerspective;
	#else
		uniform float logDepthBufFC;
	#endif
#endif`,p0=`#ifdef USE_LOGDEPTHBUF
	#ifdef USE_LOGDEPTHBUF_EXT
		vFragDepth = 1.0 + gl_Position.w;
		vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
	#else
		if ( isPerspectiveMatrix( projectionMatrix ) ) {
			gl_Position.z = log2( max( EPSILON, gl_Position.w + 1.0 ) ) * logDepthBufFC - 1.0;
			gl_Position.z *= gl_Position.w;
		}
	#endif
#endif`,m0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = vec4( mix( pow( sampledDiffuseColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), sampledDiffuseColor.rgb * 0.0773993808, vec3( lessThanEqual( sampledDiffuseColor.rgb, vec3( 0.04045 ) ) ) ), sampledDiffuseColor.w );
	
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,g0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,v0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,x0=`#if defined( USE_POINTS_UV )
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
#endif`,y0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,_0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,M0=`#if defined( USE_MORPHCOLORS ) && defined( MORPHTARGETS_TEXTURE )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,b0=`#ifdef USE_MORPHNORMALS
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
#endif`,S0=`#ifdef USE_MORPHTARGETS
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
#endif`,E0=`#ifdef USE_MORPHTARGETS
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
#endif`,w0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,T0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,A0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,R0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,C0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,P0=`#ifdef USE_NORMALMAP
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
#endif`,I0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,L0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,D0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,N0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,U0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,F0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,O0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,B0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,H0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,k0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,V0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,G0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,W0=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,X0=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,q0=`float getShadowMask() {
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
}`,Y0=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Z0=`#ifdef USE_SKINNING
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
#endif`,K0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,$0=`#ifdef USE_SKINNING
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
#endif`,j0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,J0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Q0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,ev=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,tv=`#ifdef USE_TRANSMISSION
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
#endif`,nv=`#ifdef USE_TRANSMISSION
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
#endif`,iv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,sv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,rv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,ov=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,av=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lv=`uniform sampler2D t2D;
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
}`,cv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,uv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,hv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fv=`#include <common>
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
}`,pv=`#if DEPTH_PACKING == 3200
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
}`,mv=`#define DISTANCE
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
}`,gv=`#define DISTANCE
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
}`,vv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,xv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,yv=`uniform float scale;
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
}`,_v=`uniform vec3 diffuse;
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
}`,Mv=`#include <common>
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
}`,bv=`uniform vec3 diffuse;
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
}`,Sv=`#define LAMBERT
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
}`,Ev=`#define LAMBERT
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
}`,wv=`#define MATCAP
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
}`,Tv=`#define MATCAP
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
}`,Av=`#define NORMAL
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
}`,Rv=`#define NORMAL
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
}`,Cv=`#define PHONG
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
}`,Pv=`#define PHONG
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
}`,Iv=`#define STANDARD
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
}`,Lv=`#define STANDARD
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
}`,Dv=`#define TOON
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
}`,Nv=`#define TOON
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
}`,Uv=`uniform float size;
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
}`,Fv=`uniform vec3 diffuse;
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
}`,Ov=`#include <common>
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
}`,Bv=`uniform vec3 color;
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
}`,zv=`uniform float rotation;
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
}`,Hv=`uniform vec3 diffuse;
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
}`,at={alphahash_fragment:lg,alphahash_pars_fragment:cg,alphamap_fragment:ug,alphamap_pars_fragment:hg,alphatest_fragment:dg,alphatest_pars_fragment:fg,aomap_fragment:pg,aomap_pars_fragment:mg,batching_pars_vertex:gg,batching_vertex:vg,begin_vertex:xg,beginnormal_vertex:yg,bsdfs:_g,iridescence_fragment:Mg,bumpmap_pars_fragment:bg,clipping_planes_fragment:Sg,clipping_planes_pars_fragment:Eg,clipping_planes_pars_vertex:wg,clipping_planes_vertex:Tg,color_fragment:Ag,color_pars_fragment:Rg,color_pars_vertex:Cg,color_vertex:Pg,common:Ig,cube_uv_reflection_fragment:Lg,defaultnormal_vertex:Dg,displacementmap_pars_vertex:Ng,displacementmap_vertex:Ug,emissivemap_fragment:Fg,emissivemap_pars_fragment:Og,colorspace_fragment:Bg,colorspace_pars_fragment:zg,envmap_fragment:Hg,envmap_common_pars_fragment:kg,envmap_pars_fragment:Vg,envmap_pars_vertex:Gg,envmap_physical_pars_fragment:t0,envmap_vertex:Wg,fog_vertex:Xg,fog_pars_vertex:qg,fog_fragment:Yg,fog_pars_fragment:Zg,gradientmap_pars_fragment:Kg,lightmap_fragment:$g,lightmap_pars_fragment:jg,lights_lambert_fragment:Jg,lights_lambert_pars_fragment:Qg,lights_pars_begin:e0,lights_toon_fragment:n0,lights_toon_pars_fragment:i0,lights_phong_fragment:s0,lights_phong_pars_fragment:r0,lights_physical_fragment:o0,lights_physical_pars_fragment:a0,lights_fragment_begin:l0,lights_fragment_maps:c0,lights_fragment_end:u0,logdepthbuf_fragment:h0,logdepthbuf_pars_fragment:d0,logdepthbuf_pars_vertex:f0,logdepthbuf_vertex:p0,map_fragment:m0,map_pars_fragment:g0,map_particle_fragment:v0,map_particle_pars_fragment:x0,metalnessmap_fragment:y0,metalnessmap_pars_fragment:_0,morphcolor_vertex:M0,morphnormal_vertex:b0,morphtarget_pars_vertex:S0,morphtarget_vertex:E0,normal_fragment_begin:w0,normal_fragment_maps:T0,normal_pars_fragment:A0,normal_pars_vertex:R0,normal_vertex:C0,normalmap_pars_fragment:P0,clearcoat_normal_fragment_begin:I0,clearcoat_normal_fragment_maps:L0,clearcoat_pars_fragment:D0,iridescence_pars_fragment:N0,opaque_fragment:U0,packing:F0,premultiplied_alpha_fragment:O0,project_vertex:B0,dithering_fragment:z0,dithering_pars_fragment:H0,roughnessmap_fragment:k0,roughnessmap_pars_fragment:V0,shadowmap_pars_fragment:G0,shadowmap_pars_vertex:W0,shadowmap_vertex:X0,shadowmask_pars_fragment:q0,skinbase_vertex:Y0,skinning_pars_vertex:Z0,skinning_vertex:K0,skinnormal_vertex:$0,specularmap_fragment:j0,specularmap_pars_fragment:J0,tonemapping_fragment:Q0,tonemapping_pars_fragment:ev,transmission_fragment:tv,transmission_pars_fragment:nv,uv_pars_fragment:iv,uv_pars_vertex:sv,uv_vertex:rv,worldpos_vertex:ov,background_vert:av,background_frag:lv,backgroundCube_vert:cv,backgroundCube_frag:uv,cube_vert:hv,cube_frag:dv,depth_vert:fv,depth_frag:pv,distanceRGBA_vert:mv,distanceRGBA_frag:gv,equirect_vert:vv,equirect_frag:xv,linedashed_vert:yv,linedashed_frag:_v,meshbasic_vert:Mv,meshbasic_frag:bv,meshlambert_vert:Sv,meshlambert_frag:Ev,meshmatcap_vert:wv,meshmatcap_frag:Tv,meshnormal_vert:Av,meshnormal_frag:Rv,meshphong_vert:Cv,meshphong_frag:Pv,meshphysical_vert:Iv,meshphysical_frag:Lv,meshtoon_vert:Dv,meshtoon_frag:Nv,points_vert:Uv,points_frag:Fv,shadow_vert:Ov,shadow_frag:Bv,sprite_vert:zv,sprite_frag:Hv},Ne={common:{diffuse:{value:new We(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new ht}},envmap:{envMap:{value:null},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new ht},normalScale:{value:new se(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new We(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new We(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0},uvTransform:{value:new ht}},sprite:{diffuse:{value:new We(16777215)},opacity:{value:1},center:{value:new se(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new ht},alphaMap:{value:null},alphaMapTransform:{value:new ht},alphaTest:{value:0}}},ri={basic:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:at.meshbasic_vert,fragmentShader:at.meshbasic_frag},lambert:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)}}]),vertexShader:at.meshlambert_vert,fragmentShader:at.meshlambert_frag},phong:{uniforms:yn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)},specular:{value:new We(1118481)},shininess:{value:30}}]),vertexShader:at.meshphong_vert,fragmentShader:at.meshphong_frag},standard:{uniforms:yn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag},toon:{uniforms:yn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new We(0)}}]),vertexShader:at.meshtoon_vert,fragmentShader:at.meshtoon_frag},matcap:{uniforms:yn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:at.meshmatcap_vert,fragmentShader:at.meshmatcap_frag},points:{uniforms:yn([Ne.points,Ne.fog]),vertexShader:at.points_vert,fragmentShader:at.points_frag},dashed:{uniforms:yn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:at.linedashed_vert,fragmentShader:at.linedashed_frag},depth:{uniforms:yn([Ne.common,Ne.displacementmap]),vertexShader:at.depth_vert,fragmentShader:at.depth_frag},normal:{uniforms:yn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:at.meshnormal_vert,fragmentShader:at.meshnormal_frag},sprite:{uniforms:yn([Ne.sprite,Ne.fog]),vertexShader:at.sprite_vert,fragmentShader:at.sprite_frag},background:{uniforms:{uvTransform:{value:new ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:at.background_vert,fragmentShader:at.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1}},vertexShader:at.backgroundCube_vert,fragmentShader:at.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:at.cube_vert,fragmentShader:at.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:at.equirect_vert,fragmentShader:at.equirect_frag},distanceRGBA:{uniforms:yn([Ne.common,Ne.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:at.distanceRGBA_vert,fragmentShader:at.distanceRGBA_frag},shadow:{uniforms:yn([Ne.lights,Ne.fog,{color:{value:new We(0)},opacity:{value:1}}]),vertexShader:at.shadow_vert,fragmentShader:at.shadow_frag}};ri.physical={uniforms:yn([ri.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new ht},clearcoatNormalScale:{value:new se(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new ht},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new ht},sheen:{value:0},sheenColor:{value:new We(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new ht},transmissionSamplerSize:{value:new se},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new ht},attenuationDistance:{value:0},attenuationColor:{value:new We(0)},specularColor:{value:new We(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new ht},anisotropyVector:{value:new se},anisotropyMap:{value:null},anisotropyMapTransform:{value:new ht}}]),vertexShader:at.meshphysical_vert,fragmentShader:at.meshphysical_frag};var Ho={r:0,b:0,g:0};function kv(s,e,t,n,i,r,o){let a=new We(0),l=r===!0?0:1,c,u,h=null,d=0,f=null;function g(m,p){let y=!1,x=p.isScene===!0?p.background:null;x&&x.isTexture&&(x=(p.backgroundBlurriness>0?t:e).get(x)),x===null?v(a,l):x&&x.isColor&&(v(x,1),y=!0);let _=s.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(s.autoClear||y)&&s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil),x&&(x.isCubeTexture||x.mapping===Da)?(u===void 0&&(u=new Xe(new mn(1,1,1),new rt({name:"BackgroundCubeMaterial",uniforms:ar(ri.backgroundCube.uniforms),vertexShader:ri.backgroundCube.vertexShader,fragmentShader:ri.backgroundCube.fragmentShader,side:on,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(w,E,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),i.update(u)),u.material.uniforms.envMap.value=x,u.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=p.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,u.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,(h!==x||d!==x.version||f!==s.toneMapping)&&(u.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),u.layers.enableAll(),m.unshift(u,u.geometry,u.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Xe(new $r(2,2),new rt({name:"BackgroundMaterial",uniforms:ar(ri.background.uniforms),vertexShader:ri.background.vertexShader,fragmentShader:ri.background.fragmentShader,side:Vn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),i.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=p.backgroundIntensity,c.material.toneMapped=pt.getTransfer(x.colorSpace)!==wt,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(h!==x||d!==x.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,h=x,d=x.version,f=s.toneMapping),c.layers.enableAll(),m.unshift(c,c.geometry,c.material,0,0,null))}function v(m,p){m.getRGB(Ho,hf(s)),n.buffers.color.setClear(Ho.r,Ho.g,Ho.b,p,o)}return{getClearColor:function(){return a},setClearColor:function(m,p=1){a.set(m),l=p,v(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(m){l=m,v(a,l)},render:g}}function Vv(s,e,t,n){let i=s.getParameter(s.MAX_VERTEX_ATTRIBS),r=n.isWebGL2?null:e.get("OES_vertex_array_object"),o=n.isWebGL2||r!==null,a={},l=m(null),c=l,u=!1;function h(I,F,H,ee,k){let z=!1;if(o){let Q=v(ee,H,F);c!==Q&&(c=Q,f(c.object)),z=p(I,ee,H,k),z&&y(I,ee,H,k)}else{let Q=F.wireframe===!0;(c.geometry!==ee.id||c.program!==H.id||c.wireframe!==Q)&&(c.geometry=ee.id,c.program=H.id,c.wireframe=Q,z=!0)}k!==null&&t.update(k,s.ELEMENT_ARRAY_BUFFER),(z||u)&&(u=!1,L(I,F,H,ee),k!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function d(){return n.isWebGL2?s.createVertexArray():r.createVertexArrayOES()}function f(I){return n.isWebGL2?s.bindVertexArray(I):r.bindVertexArrayOES(I)}function g(I){return n.isWebGL2?s.deleteVertexArray(I):r.deleteVertexArrayOES(I)}function v(I,F,H){let ee=H.wireframe===!0,k=a[I.id];k===void 0&&(k={},a[I.id]=k);let z=k[F.id];z===void 0&&(z={},k[F.id]=z);let Q=z[ee];return Q===void 0&&(Q=m(d()),z[ee]=Q),Q}function m(I){let F=[],H=[],ee=[];for(let k=0;k<i;k++)F[k]=0,H[k]=0,ee[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:F,enabledAttributes:H,attributeDivisors:ee,object:I,attributes:{},index:null}}function p(I,F,H,ee){let k=c.attributes,z=F.attributes,Q=0,j=H.getAttributes();for(let re in j)if(j[re].location>=0){let oe=k[re],ve=z[re];if(ve===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(ve=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(ve=I.instanceColor)),oe===void 0||oe.attribute!==ve||ve&&oe.data!==ve.data)return!0;Q++}return c.attributesNum!==Q||c.index!==ee}function y(I,F,H,ee){let k={},z=F.attributes,Q=0,j=H.getAttributes();for(let re in j)if(j[re].location>=0){let oe=z[re];oe===void 0&&(re==="instanceMatrix"&&I.instanceMatrix&&(oe=I.instanceMatrix),re==="instanceColor"&&I.instanceColor&&(oe=I.instanceColor));let ve={};ve.attribute=oe,oe&&oe.data&&(ve.data=oe.data),k[re]=ve,Q++}c.attributes=k,c.attributesNum=Q,c.index=ee}function x(){let I=c.newAttributes;for(let F=0,H=I.length;F<H;F++)I[F]=0}function _(I){w(I,0)}function w(I,F){let H=c.newAttributes,ee=c.enabledAttributes,k=c.attributeDivisors;H[I]=1,ee[I]===0&&(s.enableVertexAttribArray(I),ee[I]=1),k[I]!==F&&((n.isWebGL2?s:e.get("ANGLE_instanced_arrays"))[n.isWebGL2?"vertexAttribDivisor":"vertexAttribDivisorANGLE"](I,F),k[I]=F)}function E(){let I=c.newAttributes,F=c.enabledAttributes;for(let H=0,ee=F.length;H<ee;H++)F[H]!==I[H]&&(s.disableVertexAttribArray(H),F[H]=0)}function T(I,F,H,ee,k,z,Q){Q===!0?s.vertexAttribIPointer(I,F,H,k,z):s.vertexAttribPointer(I,F,H,ee,k,z)}function L(I,F,H,ee){if(n.isWebGL2===!1&&(I.isInstancedMesh||ee.isInstancedBufferGeometry)&&e.get("ANGLE_instanced_arrays")===null)return;x();let k=ee.attributes,z=H.getAttributes(),Q=F.defaultAttributeValues;for(let j in z){let re=z[j];if(re.location>=0){let X=k[j];if(X===void 0&&(j==="instanceMatrix"&&I.instanceMatrix&&(X=I.instanceMatrix),j==="instanceColor"&&I.instanceColor&&(X=I.instanceColor)),X!==void 0){let oe=X.normalized,ve=X.itemSize,ge=t.get(X);if(ge===void 0)continue;let Me=ge.buffer,be=ge.type,te=ge.bytesPerElement,ce=n.isWebGL2===!0&&(be===s.INT||be===s.UNSIGNED_INT||X.gpuType===jd);if(X.isInterleavedBufferAttribute){let Ee=X.data,P=Ee.stride,ae=X.offset;if(Ee.isInstancedInterleavedBuffer){for(let Z=0;Z<re.locationSize;Z++)w(re.location+Z,Ee.meshPerAttribute);I.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=Ee.meshPerAttribute*Ee.count)}else for(let Z=0;Z<re.locationSize;Z++)_(re.location+Z);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let Z=0;Z<re.locationSize;Z++)T(re.location+Z,ve/re.locationSize,be,oe,P*te,(ae+ve/re.locationSize*Z)*te,ce)}else{if(X.isInstancedBufferAttribute){for(let Ee=0;Ee<re.locationSize;Ee++)w(re.location+Ee,X.meshPerAttribute);I.isInstancedMesh!==!0&&ee._maxInstanceCount===void 0&&(ee._maxInstanceCount=X.meshPerAttribute*X.count)}else for(let Ee=0;Ee<re.locationSize;Ee++)_(re.location+Ee);s.bindBuffer(s.ARRAY_BUFFER,Me);for(let Ee=0;Ee<re.locationSize;Ee++)T(re.location+Ee,ve/re.locationSize,be,oe,ve*te,ve/re.locationSize*Ee*te,ce)}}else if(Q!==void 0){let oe=Q[j];if(oe!==void 0)switch(oe.length){case 2:s.vertexAttrib2fv(re.location,oe);break;case 3:s.vertexAttrib3fv(re.location,oe);break;case 4:s.vertexAttrib4fv(re.location,oe);break;default:s.vertexAttrib1fv(re.location,oe)}}}}E()}function b(){O();for(let I in a){let F=a[I];for(let H in F){let ee=F[H];for(let k in ee)g(ee[k].object),delete ee[k];delete F[H]}delete a[I]}}function A(I){if(a[I.id]===void 0)return;let F=a[I.id];for(let H in F){let ee=F[H];for(let k in ee)g(ee[k].object),delete ee[k];delete F[H]}delete a[I.id]}function D(I){for(let F in a){let H=a[F];if(H[I.id]===void 0)continue;let ee=H[I.id];for(let k in ee)g(ee[k].object),delete ee[k];delete H[I.id]}}function O(){q(),u=!0,c!==l&&(c=l,f(c.object))}function q(){l.geometry=null,l.program=null,l.wireframe=!1}return{setup:h,reset:O,resetDefaultState:q,dispose:b,releaseStatesOfGeometry:A,releaseStatesOfProgram:D,initAttributes:x,enableAttribute:_,disableUnusedAttributes:E}}function Gv(s,e,t,n){let i=n.isWebGL2,r;function o(u){r=u}function a(u,h){s.drawArrays(r,u,h),t.update(h,r,1)}function l(u,h,d){if(d===0)return;let f,g;if(i)f=s,g="drawArraysInstanced";else if(f=e.get("ANGLE_instanced_arrays"),g="drawArraysInstancedANGLE",f===null){console.error("THREE.WebGLBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}f[g](r,u,h,d),t.update(h,r,d)}function c(u,h,d){if(d===0)return;let f=e.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<d;g++)this.render(u[g],h[g]);else{f.multiDrawArraysWEBGL(r,u,0,h,0,d);let g=0;for(let v=0;v<d;v++)g+=h[v];t.update(g,r,1)}}this.setMode=o,this.render=a,this.renderInstances=l,this.renderMultiDraw=c}function Wv(s,e,t){let n;function i(){if(n!==void 0)return n;if(e.has("EXT_texture_filter_anisotropic")===!0){let T=e.get("EXT_texture_filter_anisotropic");n=s.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(T){if(T==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let o=typeof WebGL2RenderingContext<"u"&&s.constructor.name==="WebGL2RenderingContext",a=t.precision!==void 0?t.precision:"highp",l=r(a);l!==a&&(console.warn("THREE.WebGLRenderer:",a,"not supported, using",l,"instead."),a=l);let c=o||e.has("WEBGL_draw_buffers"),u=t.logarithmicDepthBuffer===!0,h=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),d=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),f=s.getParameter(s.MAX_TEXTURE_SIZE),g=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),v=s.getParameter(s.MAX_VERTEX_ATTRIBS),m=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),p=s.getParameter(s.MAX_VARYING_VECTORS),y=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),x=d>0,_=o||e.has("OES_texture_float"),w=x&&_,E=o?s.getParameter(s.MAX_SAMPLES):0;return{isWebGL2:o,drawBuffers:c,getMaxAnisotropy:i,getMaxPrecision:r,precision:a,logarithmicDepthBuffer:u,maxTextures:h,maxVertexTextures:d,maxTextureSize:f,maxCubemapSize:g,maxAttributes:v,maxVertexUniforms:m,maxVaryings:p,maxFragmentUniforms:y,vertexTextures:x,floatFragmentTextures:_,floatVertexTextures:w,maxSamples:E}}function Xv(s){let e=this,t=null,n=0,i=!1,r=!1,o=new Dn,a=new ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(h,d){let f=h.length!==0||d||n!==0||i;return i=d,n=h.length,f},this.beginShadows=function(){r=!0,u(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(h,d){t=u(h,d,0)},this.setState=function(h,d,f){let g=h.clippingPlanes,v=h.clipIntersection,m=h.clipShadows,p=s.get(h);if(!i||g===null||g.length===0||r&&!m)r?u(null):c();else{let y=r?0:n,x=y*4,_=p.clippingState||null;l.value=_,_=u(g,d,x,f);for(let w=0;w!==x;++w)_[w]=t[w];p.clippingState=_,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(h,d,f,g){let v=h!==null?h.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,y=d.matrixWorldInverse;a.getNormalMatrix(y),(m===null||m.length<p)&&(m=new Float32Array(p));for(let x=0,_=f;x!==v;++x,_+=4)o.copy(h[x]).applyMatrix4(y,a),o.normal.toArray(m,_),m[_+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=v,e.numIntersection=0,m}}function qv(s){let e=new WeakMap;function t(o,a){return a===Xr?o.mapping=nr:a===Jl&&(o.mapping=ir),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Xr||a===Jl)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new rc(l.height/2);return c.fromEquirectangularTexture(s,o),e.set(o,c),o.addEventListener("dispose",i),t(c.texture,o.mapping)}else return null}}return o}function i(o){let a=o.target;a.removeEventListener("dispose",i);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function r(){e=new WeakMap}return{get:n,dispose:r}}var Yi=class extends ua{constructor(e=-1,t=1,n=1,i=-1,r=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=i,this.near=r,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,i,r,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=i,this.view.width=r,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,i=(this.top+this.bottom)/2,r=n-e,o=n+e,a=i+t,l=i-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,o=r+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(r,o,a,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},$s=4,nd=[.125,.215,.35,.446,.526,.582],fs=20,Ol=new Yi,id=new We,Bl=null,zl=0,Hl=0,hs=(1+Math.sqrt(5))/2,Zs=1/hs,sd=[new R(1,1,1),new R(-1,1,1),new R(1,1,-1),new R(-1,1,-1),new R(0,hs,Zs),new R(0,hs,-Zs),new R(Zs,0,hs),new R(-Zs,0,hs),new R(hs,Zs,0),new R(-hs,Zs,0)],lr=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,i=100){Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel(),this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(e,n,i,r),t>0&&this._blur(r,0,0,t),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=ad(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=od(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(Bl,zl,Hl),e.scissorTest=!1,ko(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===nr||e.mapping===ir?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),Bl=this._renderer.getRenderTarget(),zl=this._renderer.getActiveCubeFace(),Hl=this._renderer.getActiveMipmapLevel();let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:_n,format:dn,colorSpace:Nt,depthBuffer:!1},i=rd(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=rd(e,t,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Yv(r)),this._blurMaterial=Zv(r,e,t)}return i}_compileMaterial(e){let t=new Xe(this._lodPlanes[0],e);this._renderer.compile(t,Ol)}_sceneToCubeUV(e,t,n,i){let a=new zt(90,1,t,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,h=u.autoClear,d=u.toneMapping;u.getClearColor(id),u.toneMapping=Vi,u.autoClear=!1;let f=new tn({name:"PMREM.Background",side:on,depthWrite:!1,depthTest:!1}),g=new Xe(new mn,f),v=!1,m=e.background;m?m.isColor&&(f.color.copy(m),e.background=null,v=!0):(f.color.copy(id),v=!0);for(let p=0;p<6;p++){let y=p%3;y===0?(a.up.set(0,l[p],0),a.lookAt(c[p],0,0)):y===1?(a.up.set(0,0,l[p]),a.lookAt(0,c[p],0)):(a.up.set(0,l[p],0),a.lookAt(0,0,c[p]));let x=this._cubeSize;ko(i,y*x,p>2?x:0,x,x),u.setRenderTarget(i),v&&u.render(g,a),u.render(e,a)}g.geometry.dispose(),g.material.dispose(),u.toneMapping=d,u.autoClear=h,e.background=m}_textureToCubeUV(e,t){let n=this._renderer,i=e.mapping===nr||e.mapping===ir;i?(this._cubemapMaterial===null&&(this._cubemapMaterial=ad()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=od());let r=i?this._cubemapMaterial:this._equirectMaterial,o=new Xe(this._lodPlanes[0],r),a=r.uniforms;a.envMap.value=e;let l=this._cubeSize;ko(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Ol)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;for(let i=1;i<this._lodPlanes.length;i++){let r=Math.sqrt(this._sigmas[i]*this._sigmas[i]-this._sigmas[i-1]*this._sigmas[i-1]),o=sd[(i-1)%sd.length];this._blur(e,i-1,i,r,o)}t.autoClear=n}_blur(e,t,n,i,r){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,i,"latitudinal",r),this._halfBlur(o,e,n,n,i,"longitudinal",r)}_halfBlur(e,t,n,i,r,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,h=new Xe(this._lodPlanes[i],c),d=c.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*fs-1),v=r/g,m=isFinite(r)?1+Math.floor(u*v):fs;m>fs&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${fs}`);let p=[],y=0;for(let T=0;T<fs;++T){let L=T/v,b=Math.exp(-L*L/2);p.push(b),T===0?y+=b:T<m&&(y+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/y;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:x}=this;d.dTheta.value=g,d.mipInt.value=x-n;let _=this._sizeLods[i],w=3*_*(i>x-$s?i-x+$s:0),E=4*(this._cubeSize-_);ko(t,w,E,3*_,2*_),l.setRenderTarget(t),l.render(h,Ol)}};function Yv(s){let e=[],t=[],n=[],i=s,r=s-$s+1+nd.length;for(let o=0;o<r;o++){let a=Math.pow(2,i);t.push(a);let l=1/a;o>s-$s?l=nd[o-s+$s-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,h=1+c,d=[u,u,h,u,h,h,u,u,h,h,u,h],f=6,g=6,v=3,m=2,p=1,y=new Float32Array(v*g*f),x=new Float32Array(m*g*f),_=new Float32Array(p*g*f);for(let E=0;E<f;E++){let T=E%3*2/3-1,L=E>2?0:-1,b=[T,L,0,T+2/3,L,0,T+2/3,L+1,0,T,L,0,T+2/3,L+1,0,T,L+1,0];y.set(b,v*g*E),x.set(d,m*g*E);let A=[E,E,E,E,E,E];_.set(A,p*g*E)}let w=new lt;w.setAttribute("position",new it(y,v)),w.setAttribute("uv",new it(x,m)),w.setAttribute("faceIndex",new it(_,p)),e.push(w),i>$s&&i--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function rd(s,e,t){let n=new en(s,e,t);return n.texture.mapping=Da,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function ko(s,e,t,n,i){s.viewport.set(e,t,n,i),s.scissor.set(e,t,n,i)}function Zv(s,e,t){let n=new Float32Array(fs),i=new R(0,1,0);return new rt({name:"SphericalGaussianBlur",defines:{n:fs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:i}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function od(){return new rt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Zc(),fragmentShader:`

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
		`,blending:li,depthTest:!1,depthWrite:!1})}function ad(){return new rt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Zc(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:li,depthTest:!1,depthWrite:!1})}function Zc(){return`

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
	`}function Kv(s){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Xr||l===Jl,u=l===nr||l===ir;if(c||u)if(a.isRenderTargetTexture&&a.needsPMREMUpdate===!0){a.needsPMREMUpdate=!1;let h=e.get(a);return t===null&&(t=new lr(s)),h=c?t.fromEquirectangular(a,h):t.fromCubemap(a,h),e.set(a,h),h.texture}else{if(e.has(a))return e.get(a).texture;{let h=a.image;if(c&&h&&h.height>0||u&&h&&i(h)){t===null&&(t=new lr(s));let d=c?t.fromEquirectangular(a):t.fromCubemap(a);return e.set(a,d),a.addEventListener("dispose",r),d.texture}else return null}}}return a}function i(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function r(a){let l=a.target;l.removeEventListener("dispose",r);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function $v(s){let e={};function t(n){if(e[n]!==void 0)return e[n];let i;switch(n){case"WEBGL_depth_texture":i=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":i=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":i=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":i=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:i=s.getExtension(n)}return e[n]=i,i}return{has:function(n){return t(n)!==null},init:function(n){n.isWebGL2?(t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance")):(t("WEBGL_depth_texture"),t("OES_texture_float"),t("OES_texture_half_float"),t("OES_texture_half_float_linear"),t("OES_standard_derivatives"),t("OES_element_index_uint"),t("OES_vertex_array_object"),t("ANGLE_instanced_arrays")),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture")},get:function(n){let i=t(n);return i===null&&console.warn("THREE.WebGLRenderer: "+n+" extension not supported."),i}}}function jv(s,e,t,n){let i={},r=new WeakMap;function o(h){let d=h.target;d.index!==null&&e.remove(d.index);for(let g in d.attributes)e.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)e.remove(v[m])}d.removeEventListener("dispose",o),delete i[d.id];let f=r.get(d);f&&(e.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(h,d){return i[d.id]===!0||(d.addEventListener("dispose",o),i[d.id]=!0,t.memory.geometries++),d}function l(h){let d=h.attributes;for(let g in d)e.update(d[g],s.ARRAY_BUFFER);let f=h.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)e.update(v[m],s.ARRAY_BUFFER)}}function c(h){let d=[],f=h.index,g=h.attributes.position,v=0;if(f!==null){let y=f.array;v=f.version;for(let x=0,_=y.length;x<_;x+=3){let w=y[x+0],E=y[x+1],T=y[x+2];d.push(w,E,E,T,T,w)}}else if(g!==void 0){let y=g.array;v=g.version;for(let x=0,_=y.length/3-1;x<_;x+=3){let w=x+0,E=x+1,T=x+2;d.push(w,E,E,T,T,w)}}else return;let m=new(cf(d)?ca:la)(d,1);m.version=v;let p=r.get(h);p&&e.remove(p),r.set(h,m)}function u(h){let d=r.get(h);if(d){let f=h.index;f!==null&&d.version<f.version&&c(h)}else c(h);return r.get(h)}return{get:a,update:l,getWireframeAttribute:u}}function Jv(s,e,t,n){let i=n.isWebGL2,r;function o(f){r=f}let a,l;function c(f){a=f.type,l=f.bytesPerElement}function u(f,g){s.drawElements(r,g,a,f*l),t.update(g,r,1)}function h(f,g,v){if(v===0)return;let m,p;if(i)m=s,p="drawElementsInstanced";else if(m=e.get("ANGLE_instanced_arrays"),p="drawElementsInstancedANGLE",m===null){console.error("THREE.WebGLIndexedBufferRenderer: using THREE.InstancedBufferGeometry but hardware does not support extension ANGLE_instanced_arrays.");return}m[p](r,g,a,f*l,v),t.update(g,r,v)}function d(f,g,v){if(v===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<v;p++)this.render(f[p]/l,g[p]);else{m.multiDrawElementsWEBGL(r,g,0,a,f,0,v);let p=0;for(let y=0;y<v;y++)p+=g[y];t.update(p,r,1)}}this.setMode=o,this.setIndex=c,this.render=u,this.renderInstances=h,this.renderMultiDraw=d}function Qv(s){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,o,a){switch(t.calls++,o){case s.TRIANGLES:t.triangles+=a*(r/3);break;case s.LINES:t.lines+=a*(r/2);break;case s.LINE_STRIP:t.lines+=a*(r-1);break;case s.LINE_LOOP:t.lines+=a*r;break;case s.POINTS:t.points+=a*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function i(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:i,update:n}}function ex(s,e){return s[0]-e[0]}function tx(s,e){return Math.abs(e[1])-Math.abs(s[1])}function nx(s,e,t){let n={},i=new Float32Array(8),r=new WeakMap,o=new ut,a=[];for(let c=0;c<8;c++)a[c]=[c,0];function l(c,u,h){let d=c.morphTargetInfluences;if(e.isWebGL2===!0){let f=u.morphAttributes.position||u.morphAttributes.normal||u.morphAttributes.color,g=f!==void 0?f.length:0,v=r.get(u);if(v===void 0||v.count!==g){let I=function(){O.dispose(),r.delete(u),u.removeEventListener("dispose",I)};v!==void 0&&v.texture.dispose();let y=u.morphAttributes.position!==void 0,x=u.morphAttributes.normal!==void 0,_=u.morphAttributes.color!==void 0,w=u.morphAttributes.position||[],E=u.morphAttributes.normal||[],T=u.morphAttributes.color||[],L=0;y===!0&&(L=1),x===!0&&(L=2),_===!0&&(L=3);let b=u.attributes.position.count*L,A=1;b>e.maxTextureSize&&(A=Math.ceil(b/e.maxTextureSize),b=e.maxTextureSize);let D=new Float32Array(b*A*4*g),O=new oa(D,b,A,g);O.type=Jn,O.needsUpdate=!0;let q=L*4;for(let F=0;F<g;F++){let H=w[F],ee=E[F],k=T[F],z=b*A*4*F;for(let Q=0;Q<H.count;Q++){let j=Q*q;y===!0&&(o.fromBufferAttribute(H,Q),D[z+j+0]=o.x,D[z+j+1]=o.y,D[z+j+2]=o.z,D[z+j+3]=0),x===!0&&(o.fromBufferAttribute(ee,Q),D[z+j+4]=o.x,D[z+j+5]=o.y,D[z+j+6]=o.z,D[z+j+7]=0),_===!0&&(o.fromBufferAttribute(k,Q),D[z+j+8]=o.x,D[z+j+9]=o.y,D[z+j+10]=o.z,D[z+j+11]=k.itemSize===4?o.w:1)}}v={count:g,texture:O,size:new se(b,A)},r.set(u,v),u.addEventListener("dispose",I)}let m=0;for(let y=0;y<d.length;y++)m+=d[y];let p=u.morphTargetsRelative?1:1-m;h.getUniforms().setValue(s,"morphTargetBaseInfluence",p),h.getUniforms().setValue(s,"morphTargetInfluences",d),h.getUniforms().setValue(s,"morphTargetsTexture",v.texture,t),h.getUniforms().setValue(s,"morphTargetsTextureSize",v.size)}else{let f=d===void 0?0:d.length,g=n[u.id];if(g===void 0||g.length!==f){g=[];for(let x=0;x<f;x++)g[x]=[x,0];n[u.id]=g}for(let x=0;x<f;x++){let _=g[x];_[0]=x,_[1]=d[x]}g.sort(tx);for(let x=0;x<8;x++)x<f&&g[x][1]?(a[x][0]=g[x][0],a[x][1]=g[x][1]):(a[x][0]=Number.MAX_SAFE_INTEGER,a[x][1]=0);a.sort(ex);let v=u.morphAttributes.position,m=u.morphAttributes.normal,p=0;for(let x=0;x<8;x++){let _=a[x],w=_[0],E=_[1];w!==Number.MAX_SAFE_INTEGER&&E?(v&&u.getAttribute("morphTarget"+x)!==v[w]&&u.setAttribute("morphTarget"+x,v[w]),m&&u.getAttribute("morphNormal"+x)!==m[w]&&u.setAttribute("morphNormal"+x,m[w]),i[x]=E,p+=E):(v&&u.hasAttribute("morphTarget"+x)===!0&&u.deleteAttribute("morphTarget"+x),m&&u.hasAttribute("morphNormal"+x)===!0&&u.deleteAttribute("morphNormal"+x),i[x]=0)}let y=u.morphTargetsRelative?1:1-p;h.getUniforms().setValue(s,"morphTargetBaseInfluence",y),h.getUniforms().setValue(s,"morphTargetInfluences",i)}}return{update:l}}function ix(s,e,t,n){let i=new WeakMap;function r(l){let c=n.render.frame,u=l.geometry,h=e.get(l,u);if(i.get(h)!==c&&(e.update(h),i.set(h,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),i.get(l)!==c&&(t.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,s.ARRAY_BUFFER),i.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;i.get(d)!==c&&(d.update(),i.set(d,c))}return h}function o(){i=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:r,dispose:o}}var cr=class extends fn{constructor(e,t,n,i,r,o,a,l,c,u){if(u=u!==void 0?u:ms,u!==ms&&u!==sr)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&u===ms&&(n=ai),n===void 0&&u===sr&&(n=ps),super(null,i,r,o,a,l,u,n,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=a!==void 0?a:Jt,this.minFilter=l!==void 0?l:Jt,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},ff=new fn,pf=new cr(1,1);pf.compareFunction=lf;var mf=new oa,gf=new ic,vf=new ha,ld=[],cd=[],ud=new Float32Array(16),hd=new Float32Array(9),dd=new Float32Array(4);function yr(s,e,t){let n=s[0];if(n<=0||n>0)return s;let i=e*t,r=ld[i];if(r===void 0&&(r=new Float32Array(i),ld[i]=r),e!==0){n.toArray(r,0);for(let o=1,a=0;o!==e;++o)a+=t,s[o].toArray(r,a)}return r}function nn(s,e){if(s.length!==e.length)return!1;for(let t=0,n=s.length;t<n;t++)if(s[t]!==e[t])return!1;return!0}function sn(s,e){for(let t=0,n=e.length;t<n;t++)s[t]=e[t]}function Fa(s,e){let t=cd[e];t===void 0&&(t=new Int32Array(e),cd[e]=t);for(let n=0;n!==e;++n)t[n]=s.allocateTextureUnit();return t}function sx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1f(this.addr,e),t[0]=e)}function rx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2fv(this.addr,e),sn(t,e)}}function ox(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(s.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(nn(t,e))return;s.uniform3fv(this.addr,e),sn(t,e)}}function ax(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4fv(this.addr,e),sn(t,e)}}function lx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix2fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;dd.set(n),s.uniformMatrix2fv(this.addr,!1,dd),sn(t,n)}}function cx(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix3fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;hd.set(n),s.uniformMatrix3fv(this.addr,!1,hd),sn(t,n)}}function ux(s,e){let t=this.cache,n=e.elements;if(n===void 0){if(nn(t,e))return;s.uniformMatrix4fv(this.addr,!1,e),sn(t,e)}else{if(nn(t,n))return;ud.set(n),s.uniformMatrix4fv(this.addr,!1,ud),sn(t,n)}}function hx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1i(this.addr,e),t[0]=e)}function dx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2iv(this.addr,e),sn(t,e)}}function fx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3iv(this.addr,e),sn(t,e)}}function px(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4iv(this.addr,e),sn(t,e)}}function mx(s,e){let t=this.cache;t[0]!==e&&(s.uniform1ui(this.addr,e),t[0]=e)}function gx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(s.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(nn(t,e))return;s.uniform2uiv(this.addr,e),sn(t,e)}}function vx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(s.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(nn(t,e))return;s.uniform3uiv(this.addr,e),sn(t,e)}}function xx(s,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(s.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(nn(t,e))return;s.uniform4uiv(this.addr,e),sn(t,e)}}function yx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i);let r=this.type===s.SAMPLER_2D_SHADOW?pf:ff;t.setTexture2D(e||r,i)}function _x(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture3D(e||gf,i)}function Mx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTextureCube(e||vf,i)}function bx(s,e,t){let n=this.cache,i=t.allocateTextureUnit();n[0]!==i&&(s.uniform1i(this.addr,i),n[0]=i),t.setTexture2DArray(e||mf,i)}function Sx(s){switch(s){case 5126:return sx;case 35664:return rx;case 35665:return ox;case 35666:return ax;case 35674:return lx;case 35675:return cx;case 35676:return ux;case 5124:case 35670:return hx;case 35667:case 35671:return dx;case 35668:case 35672:return fx;case 35669:case 35673:return px;case 5125:return mx;case 36294:return gx;case 36295:return vx;case 36296:return xx;case 35678:case 36198:case 36298:case 36306:case 35682:return yx;case 35679:case 36299:case 36307:return _x;case 35680:case 36300:case 36308:case 36293:return Mx;case 36289:case 36303:case 36311:case 36292:return bx}}function Ex(s,e){s.uniform1fv(this.addr,e)}function wx(s,e){let t=yr(e,this.size,2);s.uniform2fv(this.addr,t)}function Tx(s,e){let t=yr(e,this.size,3);s.uniform3fv(this.addr,t)}function Ax(s,e){let t=yr(e,this.size,4);s.uniform4fv(this.addr,t)}function Rx(s,e){let t=yr(e,this.size,4);s.uniformMatrix2fv(this.addr,!1,t)}function Cx(s,e){let t=yr(e,this.size,9);s.uniformMatrix3fv(this.addr,!1,t)}function Px(s,e){let t=yr(e,this.size,16);s.uniformMatrix4fv(this.addr,!1,t)}function Ix(s,e){s.uniform1iv(this.addr,e)}function Lx(s,e){s.uniform2iv(this.addr,e)}function Dx(s,e){s.uniform3iv(this.addr,e)}function Nx(s,e){s.uniform4iv(this.addr,e)}function Ux(s,e){s.uniform1uiv(this.addr,e)}function Fx(s,e){s.uniform2uiv(this.addr,e)}function Ox(s,e){s.uniform3uiv(this.addr,e)}function Bx(s,e){s.uniform4uiv(this.addr,e)}function zx(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture2D(e[o]||ff,r[o])}function Hx(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture3D(e[o]||gf,r[o])}function kx(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTextureCube(e[o]||vf,r[o])}function Vx(s,e,t){let n=this.cache,i=e.length,r=Fa(t,i);nn(n,r)||(s.uniform1iv(this.addr,r),sn(n,r));for(let o=0;o!==i;++o)t.setTexture2DArray(e[o]||mf,r[o])}function Gx(s){switch(s){case 5126:return Ex;case 35664:return wx;case 35665:return Tx;case 35666:return Ax;case 35674:return Rx;case 35675:return Cx;case 35676:return Px;case 5124:case 35670:return Ix;case 35667:case 35671:return Lx;case 35668:case 35672:return Dx;case 35669:case 35673:return Nx;case 5125:return Ux;case 36294:return Fx;case 36295:return Ox;case 36296:return Bx;case 35678:case 36198:case 36298:case 36306:case 35682:return zx;case 35679:case 36299:case 36307:return Hx;case 35680:case 36300:case 36308:case 36293:return kx;case 36289:case 36303:case 36311:case 36292:return Vx}}var oc=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Sx(t.type)}},ac=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Gx(t.type)}},lc=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let i=this.seq;for(let r=0,o=i.length;r!==o;++r){let a=i[r];a.setValue(e,t[a.id],n)}}},kl=/(\w+)(\])?(\[|\.)?/g;function fd(s,e){s.seq.push(e),s.map[e.id]=e}function Wx(s,e,t){let n=s.name,i=n.length;for(kl.lastIndex=0;;){let r=kl.exec(n),o=kl.lastIndex,a=r[1],l=r[2]==="]",c=r[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===i){fd(t,c===void 0?new oc(a,s,e):new ac(a,s,e));break}else{let h=t.map[a];h===void 0&&(h=new lc(a),fd(t,h)),t=h}}}var tr=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let i=0;i<n;++i){let r=e.getActiveUniform(t,i),o=e.getUniformLocation(t,r.name);Wx(r,o,this)}}setValue(e,t,n,i){let r=this.map[t];r!==void 0&&r.setValue(e,n,i)}setOptional(e,t,n){let i=t[n];i!==void 0&&this.setValue(e,n,i)}static upload(e,t,n,i){for(let r=0,o=t.length;r!==o;++r){let a=t[r],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,i)}}static seqWithValue(e,t){let n=[];for(let i=0,r=e.length;i!==r;++i){let o=e[i];o.id in t&&n.push(o)}return n}};function pd(s,e,t){let n=s.createShader(e);return s.shaderSource(n,t),s.compileShader(n),n}var Xx=37297,qx=0;function Yx(s,e){let t=s.split(`
`),n=[],i=Math.max(e-6,0),r=Math.min(e+6,t.length);for(let o=i;o<r;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}function Zx(s){let e=pt.getPrimaries(pt.workingColorSpace),t=pt.getPrimaries(s),n;switch(e===t?n="":e===ta&&t===ea?n="LinearDisplayP3ToLinearSRGB":e===ea&&t===ta&&(n="LinearSRGBToLinearDisplayP3"),s){case Nt:case Ua:return[n,"LinearTransferOETF"];case _t:case qc:return[n,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space:",s),[n,"LinearTransferOETF"]}}function md(s,e,t){let n=s.getShaderParameter(e,s.COMPILE_STATUS),i=s.getShaderInfoLog(e).trim();if(n&&i==="")return"";let r=/ERROR: 0:(\d+)/.exec(i);if(r){let o=parseInt(r[1]);return t.toUpperCase()+`

`+i+`

`+Yx(s.getShaderSource(e),o)}else return i}function Kx(s,e){let t=Zx(e);return`vec4 ${s}( vec4 value ) { return ${t[0]}( ${t[1]}( value ) ); }`}function $x(s,e){let t;switch(e){case Hc:t="Linear";break;case kc:t="Reinhard";break;case Vc:t="OptimizedCineon";break;case lo:t="ACESFilmic";break;case Gc:t="AgX";break;case om:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+s+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}function jx(s){return[s.extensionDerivatives||s.envMapCubeUVHeight||s.bumpMap||s.normalMapTangentSpace||s.clearcoatNormalMap||s.flatShading||s.shaderID==="physical"?"#extension GL_OES_standard_derivatives : enable":"",(s.extensionFragDepth||s.logarithmicDepthBuffer)&&s.rendererExtensionFragDepth?"#extension GL_EXT_frag_depth : enable":"",s.extensionDrawBuffers&&s.rendererExtensionDrawBuffers?"#extension GL_EXT_draw_buffers : require":"",(s.extensionShaderTextureLOD||s.envMap||s.transmission)&&s.rendererExtensionShaderTextureLod?"#extension GL_EXT_shader_texture_lod : enable":""].filter(js).join(`
`)}function Jx(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":""].filter(js).join(`
`)}function Qx(s){let e=[];for(let t in s){let n=s[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function ey(s,e){let t={},n=s.getProgramParameter(e,s.ACTIVE_ATTRIBUTES);for(let i=0;i<n;i++){let r=s.getActiveAttrib(e,i),o=r.name,a=1;r.type===s.FLOAT_MAT2&&(a=2),r.type===s.FLOAT_MAT3&&(a=3),r.type===s.FLOAT_MAT4&&(a=4),t[o]={type:r.type,location:s.getAttribLocation(e,o),locationSize:a}}return t}function js(s){return s!==""}function gd(s,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function vd(s,e){return s.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var ty=/^[ \t]*#include +<([\w\d./]+)>/gm;function cc(s){return s.replace(ty,iy)}var ny=new Map([["encodings_fragment","colorspace_fragment"],["encodings_pars_fragment","colorspace_pars_fragment"],["output_fragment","opaque_fragment"]]);function iy(s,e){let t=at[e];if(t===void 0){let n=ny.get(e);if(n!==void 0)t=at[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return cc(t)}var sy=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function xd(s){return s.replace(sy,ry)}function ry(s,e,t,n){let i="";for(let r=parseInt(e);r<parseInt(t);r++)i+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return i}function yd(s){let e="precision "+s.precision+` float;
precision `+s.precision+" int;";return s.precision==="highp"?e+=`
#define HIGH_PRECISION`:s.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function oy(s){let e="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Zd?e="SHADOWMAP_TYPE_PCF":s.shadowMapType===zc?e="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Si&&(e="SHADOWMAP_TYPE_VSM"),e}function ay(s){let e="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case nr:case ir:e="ENVMAP_TYPE_CUBE";break;case Da:e="ENVMAP_TYPE_CUBE_UV";break}return e}function ly(s){let e="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case ir:e="ENVMAP_MODE_REFRACTION";break}return e}function cy(s){let e="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Kd:e="ENVMAP_BLENDING_MULTIPLY";break;case sm:e="ENVMAP_BLENDING_MIX";break;case rm:e="ENVMAP_BLENDING_ADD";break}return e}function uy(s){let e=s.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:n,maxMip:t}}function hy(s,e,t,n){let i=s.getContext(),r=t.defines,o=t.vertexShader,a=t.fragmentShader,l=oy(t),c=ay(t),u=ly(t),h=cy(t),d=uy(t),f=t.isWebGL2?"":jx(t),g=Jx(t),v=Qx(r),m=i.createProgram(),p,y,x=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),p.length>0&&(p+=`
`),y=[f,"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(js).join(`
`),y.length>0&&(y+=`
`)):(p=[yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors&&t.isWebGL2?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE":"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0&&t.isWebGL2?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#if ( defined( USE_MORPHTARGETS ) && ! defined( MORPHTARGETS_TEXTURE ) )","	attribute vec3 morphTarget0;","	attribute vec3 morphTarget1;","	attribute vec3 morphTarget2;","	attribute vec3 morphTarget3;","	#ifdef USE_MORPHNORMALS","		attribute vec3 morphNormal0;","		attribute vec3 morphNormal1;","		attribute vec3 morphNormal2;","		attribute vec3 morphNormal3;","	#else","		attribute vec3 morphTarget4;","		attribute vec3 morphTarget5;","		attribute vec3 morphTarget6;","		attribute vec3 morphTarget7;","	#endif","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(js).join(`
`),y=[f,yd(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+h:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.useLegacyLights?"#define LEGACY_LIGHTS":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.logarithmicDepthBuffer&&t.rendererExtensionFragDepth?"#define USE_LOGDEPTHBUF_EXT":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Vi?"#define TONE_MAPPING":"",t.toneMapping!==Vi?at.tonemapping_pars_fragment:"",t.toneMapping!==Vi?$x("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",at.colorspace_pars_fragment,Kx("linearToOutputTexel",t.outputColorSpace),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(js).join(`
`)),o=cc(o),o=gd(o,t),o=vd(o,t),a=cc(a),a=gd(a,t),a=vd(a,t),o=xd(o),a=xd(a),t.isWebGL2&&t.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,p=[g,"precision mediump sampler2DArray;","#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+p,y=["precision mediump sampler2DArray;","#define varying in",t.glslVersion===Bh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Bh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+y);let _=x+p+o,w=x+y+a,E=pd(i,i.VERTEX_SHADER,_),T=pd(i,i.FRAGMENT_SHADER,w);i.attachShader(m,E),i.attachShader(m,T),t.index0AttributeName!==void 0?i.bindAttribLocation(m,0,t.index0AttributeName):t.morphTargets===!0&&i.bindAttribLocation(m,0,"position"),i.linkProgram(m);function L(O){if(s.debug.checkShaderErrors){let q=i.getProgramInfoLog(m).trim(),I=i.getShaderInfoLog(E).trim(),F=i.getShaderInfoLog(T).trim(),H=!0,ee=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1)if(H=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(i,m,E,T);else{let k=md(i,E,"vertex"),z=md(i,T,"fragment");console.error("THREE.WebGLProgram: Shader Error "+i.getError()+" - VALIDATE_STATUS "+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Program Info Log: `+q+`
`+k+`
`+z)}else q!==""?console.warn("THREE.WebGLProgram: Program Info Log:",q):(I===""||F==="")&&(ee=!1);ee&&(O.diagnostics={runnable:H,programLog:q,vertexShader:{log:I,prefix:p},fragmentShader:{log:F,prefix:y}})}i.deleteShader(E),i.deleteShader(T),b=new tr(i,m),A=ey(i,m)}let b;this.getUniforms=function(){return b===void 0&&L(this),b};let A;this.getAttributes=function(){return A===void 0&&L(this),A};let D=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return D===!1&&(D=i.getProgramParameter(m,Xx)),D},this.destroy=function(){n.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=qx++,this.cacheKey=e,this.usedTimes=1,this.program=m,this.vertexShader=E,this.fragmentShader=T,this}var dy=0,uc=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,i=this._getShaderStage(t),r=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(i)===!1&&(o.add(i),i.usedTimes++),o.has(r)===!1&&(o.add(r),r.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new hc(e),t.set(e,n)),n}},hc=class{constructor(e){this.id=dy++,this.code=e,this.usedTimes=0}};function fy(s,e,t,n,i,r,o){let a=new Zr,l=new uc,c=[],u=i.isWebGL2,h=i.logarithmicDepthBuffer,d=i.vertexTextures,f=i.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return b===0?"uv":`uv${b}`}function m(b,A,D,O,q){let I=O.fog,F=q.geometry,H=b.isMeshStandardMaterial?O.environment:null,ee=(b.isMeshStandardMaterial?t:e).get(b.envMap||H),k=ee&&ee.mapping===Da?ee.image.height:null,z=g[b.type];b.precision!==null&&(f=i.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let Q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,j=Q!==void 0?Q.length:0,re=0;F.morphAttributes.position!==void 0&&(re=1),F.morphAttributes.normal!==void 0&&(re=2),F.morphAttributes.color!==void 0&&(re=3);let X,oe,ve,ge;if(z){let st=ri[z];X=st.vertexShader,oe=st.fragmentShader}else X=b.vertexShader,oe=b.fragmentShader,l.update(b),ve=l.getVertexShaderID(b),ge=l.getFragmentShaderID(b);let Me=s.getRenderTarget(),be=q.isInstancedMesh===!0,te=q.isBatchedMesh===!0,ce=!!b.map,Ee=!!b.matcap,P=!!ee,ae=!!b.aoMap,Z=!!b.lightMap,ne=!!b.bumpMap,Y=!!b.normalMap,he=!!b.displacementMap,pe=!!b.emissiveMap,M=!!b.metalnessMap,S=!!b.roughnessMap,N=b.anisotropy>0,K=b.clearcoat>0,$=b.iridescence>0,J=b.sheen>0,Ie=b.transmission>0,Se=N&&!!b.anisotropyMap,Re=K&&!!b.clearcoatMap,Ue=K&&!!b.clearcoatNormalMap,Fe=K&&!!b.clearcoatRoughnessMap,de=$&&!!b.iridescenceMap,Ze=$&&!!b.iridescenceThicknessMap,De=J&&!!b.sheenColorMap,Ke=J&&!!b.sheenRoughnessMap,Ye=!!b.specularMap,He=!!b.specularColorMap,ie=!!b.specularIntensityMap,xe=Ie&&!!b.transmissionMap,Ce=Ie&&!!b.thicknessMap,Te=!!b.gradientMap,ue=!!b.alphaMap,U=b.alphaTest>0,fe=!!b.alphaHash,ye=!!b.extensions,Le=!!F.attributes.uv1,ze=!!F.attributes.uv2,Je=!!F.attributes.uv3,ot=Vi;return b.toneMapped&&(Me===null||Me.isXRRenderTarget===!0)&&(ot=s.toneMapping),{isWebGL2:u,shaderID:z,shaderType:b.type,shaderName:b.name,vertexShader:X,fragmentShader:oe,defines:b.defines,customVertexShaderID:ve,customFragmentShaderID:ge,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:te,instancing:be,instancingColor:be&&q.instanceColor!==null,supportsVertexTextures:d,outputColorSpace:Me===null?s.outputColorSpace:Me.isXRRenderTarget===!0?Me.texture.colorSpace:Nt,map:ce,matcap:Ee,envMap:P,envMapMode:P&&ee.mapping,envMapCubeUVHeight:k,aoMap:ae,lightMap:Z,bumpMap:ne,normalMap:Y,displacementMap:d&&he,emissiveMap:pe,normalMapObjectSpace:Y&&b.normalMapType===ym,normalMapTangentSpace:Y&&b.normalMapType===af,metalnessMap:M,roughnessMap:S,anisotropy:N,anisotropyMap:Se,clearcoat:K,clearcoatMap:Re,clearcoatNormalMap:Ue,clearcoatRoughnessMap:Fe,iridescence:$,iridescenceMap:de,iridescenceThicknessMap:Ze,sheen:J,sheenColorMap:De,sheenRoughnessMap:Ke,specularMap:Ye,specularColorMap:He,specularIntensityMap:ie,transmission:Ie,transmissionMap:xe,thicknessMap:Ce,gradientMap:Te,opaque:b.transparent===!1&&b.blending===Qs,alphaMap:ue,alphaTest:U,alphaHash:fe,combine:b.combine,mapUv:ce&&v(b.map.channel),aoMapUv:ae&&v(b.aoMap.channel),lightMapUv:Z&&v(b.lightMap.channel),bumpMapUv:ne&&v(b.bumpMap.channel),normalMapUv:Y&&v(b.normalMap.channel),displacementMapUv:he&&v(b.displacementMap.channel),emissiveMapUv:pe&&v(b.emissiveMap.channel),metalnessMapUv:M&&v(b.metalnessMap.channel),roughnessMapUv:S&&v(b.roughnessMap.channel),anisotropyMapUv:Se&&v(b.anisotropyMap.channel),clearcoatMapUv:Re&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Ue&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Fe&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:de&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ze&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:De&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Ke&&v(b.sheenRoughnessMap.channel),specularMapUv:Ye&&v(b.specularMap.channel),specularColorMapUv:He&&v(b.specularColorMap.channel),specularIntensityMapUv:ie&&v(b.specularIntensityMap.channel),transmissionMapUv:xe&&v(b.transmissionMap.channel),thicknessMapUv:Ce&&v(b.thicknessMap.channel),alphaMapUv:ue&&v(b.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(Y||N),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,vertexUv1s:Le,vertexUv2s:ze,vertexUv3s:Je,pointsUvs:q.isPoints===!0&&!!F.attributes.uv&&(ce||ue),fog:!!I,useFog:b.fog===!0,fogExp2:I&&I.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:h,skinning:q.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:j,morphTextureStride:re,numDirLights:A.directional.length,numPointLights:A.point.length,numSpotLights:A.spot.length,numSpotLightMaps:A.spotLightMap.length,numRectAreaLights:A.rectArea.length,numHemiLights:A.hemi.length,numDirLightShadows:A.directionalShadowMap.length,numPointLightShadows:A.pointShadowMap.length,numSpotLightShadows:A.spotShadowMap.length,numSpotLightShadowsWithMaps:A.numSpotLightShadowsWithMaps,numLightProbes:A.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:b.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:ot,useLegacyLights:s._useLegacyLights,decodeVideoTexture:ce&&b.map.isVideoTexture===!0&&pt.getTransfer(b.map.colorSpace)===wt,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===qt,flipSided:b.side===on,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionDerivatives:ye&&b.extensions.derivatives===!0,extensionFragDepth:ye&&b.extensions.fragDepth===!0,extensionDrawBuffers:ye&&b.extensions.drawBuffers===!0,extensionShaderTextureLOD:ye&&b.extensions.shaderTextureLOD===!0,extensionClipCullDistance:ye&&b.extensions.clipCullDistance&&n.has("WEBGL_clip_cull_distance"),rendererExtensionFragDepth:u||n.has("EXT_frag_depth"),rendererExtensionDrawBuffers:u||n.has("WEBGL_draw_buffers"),rendererExtensionShaderTextureLod:u||n.has("EXT_shader_texture_lod"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()}}function p(b){let A=[];if(b.shaderID?A.push(b.shaderID):(A.push(b.customVertexShaderID),A.push(b.customFragmentShaderID)),b.defines!==void 0)for(let D in b.defines)A.push(D),A.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(y(A,b),x(A,b),A.push(s.outputColorSpace)),A.push(b.customProgramCacheKey),A.join()}function y(b,A){b.push(A.precision),b.push(A.outputColorSpace),b.push(A.envMapMode),b.push(A.envMapCubeUVHeight),b.push(A.mapUv),b.push(A.alphaMapUv),b.push(A.lightMapUv),b.push(A.aoMapUv),b.push(A.bumpMapUv),b.push(A.normalMapUv),b.push(A.displacementMapUv),b.push(A.emissiveMapUv),b.push(A.metalnessMapUv),b.push(A.roughnessMapUv),b.push(A.anisotropyMapUv),b.push(A.clearcoatMapUv),b.push(A.clearcoatNormalMapUv),b.push(A.clearcoatRoughnessMapUv),b.push(A.iridescenceMapUv),b.push(A.iridescenceThicknessMapUv),b.push(A.sheenColorMapUv),b.push(A.sheenRoughnessMapUv),b.push(A.specularMapUv),b.push(A.specularColorMapUv),b.push(A.specularIntensityMapUv),b.push(A.transmissionMapUv),b.push(A.thicknessMapUv),b.push(A.combine),b.push(A.fogExp2),b.push(A.sizeAttenuation),b.push(A.morphTargetsCount),b.push(A.morphAttributeCount),b.push(A.numDirLights),b.push(A.numPointLights),b.push(A.numSpotLights),b.push(A.numSpotLightMaps),b.push(A.numHemiLights),b.push(A.numRectAreaLights),b.push(A.numDirLightShadows),b.push(A.numPointLightShadows),b.push(A.numSpotLightShadows),b.push(A.numSpotLightShadowsWithMaps),b.push(A.numLightProbes),b.push(A.shadowMapType),b.push(A.toneMapping),b.push(A.numClippingPlanes),b.push(A.numClipIntersection),b.push(A.depthPacking)}function x(b,A){a.disableAll(),A.isWebGL2&&a.enable(0),A.supportsVertexTextures&&a.enable(1),A.instancing&&a.enable(2),A.instancingColor&&a.enable(3),A.matcap&&a.enable(4),A.envMap&&a.enable(5),A.normalMapObjectSpace&&a.enable(6),A.normalMapTangentSpace&&a.enable(7),A.clearcoat&&a.enable(8),A.iridescence&&a.enable(9),A.alphaTest&&a.enable(10),A.vertexColors&&a.enable(11),A.vertexAlphas&&a.enable(12),A.vertexUv1s&&a.enable(13),A.vertexUv2s&&a.enable(14),A.vertexUv3s&&a.enable(15),A.vertexTangents&&a.enable(16),A.anisotropy&&a.enable(17),A.alphaHash&&a.enable(18),A.batching&&a.enable(19),b.push(a.mask),a.disableAll(),A.fog&&a.enable(0),A.useFog&&a.enable(1),A.flatShading&&a.enable(2),A.logarithmicDepthBuffer&&a.enable(3),A.skinning&&a.enable(4),A.morphTargets&&a.enable(5),A.morphNormals&&a.enable(6),A.morphColors&&a.enable(7),A.premultipliedAlpha&&a.enable(8),A.shadowMapEnabled&&a.enable(9),A.useLegacyLights&&a.enable(10),A.doubleSided&&a.enable(11),A.flipSided&&a.enable(12),A.useDepthPacking&&a.enable(13),A.dithering&&a.enable(14),A.transmission&&a.enable(15),A.sheen&&a.enable(16),A.opaque&&a.enable(17),A.pointsUvs&&a.enable(18),A.decodeVideoTexture&&a.enable(19),b.push(a.mask)}function _(b){let A=g[b.type],D;if(A){let O=ri[A];D=qn.clone(O.uniforms)}else D=b.uniforms;return D}function w(b,A){let D;for(let O=0,q=c.length;O<q;O++){let I=c[O];if(I.cacheKey===A){D=I,++D.usedTimes;break}}return D===void 0&&(D=new hy(s,A,b,r),c.push(D)),D}function E(b){if(--b.usedTimes===0){let A=c.indexOf(b);c[A]=c[c.length-1],c.pop(),b.destroy()}}function T(b){l.remove(b)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:_,acquireProgram:w,releaseProgram:E,releaseShaderCache:T,programs:c,dispose:L}}function py(){let s=new WeakMap;function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function t(r){s.delete(r)}function n(r,o,a){s.get(r)[o]=a}function i(){s=new WeakMap}return{get:e,remove:t,update:n,dispose:i}}function my(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.material.id!==e.material.id?s.material.id-e.material.id:s.z!==e.z?s.z-e.z:s.id-e.id}function _d(s,e){return s.groupOrder!==e.groupOrder?s.groupOrder-e.groupOrder:s.renderOrder!==e.renderOrder?s.renderOrder-e.renderOrder:s.z!==e.z?e.z-s.z:s.id-e.id}function Md(){let s=[],e=0,t=[],n=[],i=[];function r(){e=0,t.length=0,n.length=0,i.length=0}function o(h,d,f,g,v,m){let p=s[e];return p===void 0?(p={id:h.id,object:h,geometry:d,material:f,groupOrder:g,renderOrder:h.renderOrder,z:v,group:m},s[e]=p):(p.id=h.id,p.object=h,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=h.renderOrder,p.z=v,p.group=m),e++,p}function a(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?i.push(p):t.push(p)}function l(h,d,f,g,v,m){let p=o(h,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?i.unshift(p):t.unshift(p)}function c(h,d){t.length>1&&t.sort(h||my),n.length>1&&n.sort(d||_d),i.length>1&&i.sort(d||_d)}function u(){for(let h=e,d=s.length;h<d;h++){let f=s[h];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:n,transparent:i,init:r,push:a,unshift:l,finish:u,sort:c}}function gy(){let s=new WeakMap;function e(n,i){let r=s.get(n),o;return r===void 0?(o=new Md,s.set(n,[o])):i>=r.length?(o=new Md,r.push(o)):o=r[i],o}function t(){s=new WeakMap}return{get:e,dispose:t}}function vy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new R,color:new We};break;case"SpotLight":t={position:new R,direction:new R,color:new We,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new R,color:new We,distance:0,decay:0};break;case"HemisphereLight":t={direction:new R,skyColor:new We,groundColor:new We};break;case"RectAreaLight":t={color:new We,position:new R,halfWidth:new R,halfHeight:new R};break}return s[e.id]=t,t}}}function xy(){let s={};return{get:function(e){if(s[e.id]!==void 0)return s[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"SpotLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se};break;case"PointLight":t={shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new se,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[e.id]=t,t}}}var yy=0;function _y(s,e){return(e.castShadow?2:0)-(s.castShadow?2:0)+(e.map?1:0)-(s.map?1:0)}function My(s,e){let t=new vy,n=xy(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let u=0;u<9;u++)i.probe.push(new R);let r=new R,o=new tt,a=new tt;function l(u,h){let d=0,f=0,g=0;for(let O=0;O<9;O++)i.probe[O].set(0,0,0);let v=0,m=0,p=0,y=0,x=0,_=0,w=0,E=0,T=0,L=0,b=0;u.sort(_y);let A=h===!0?Math.PI:1;for(let O=0,q=u.length;O<q;O++){let I=u[O],F=I.color,H=I.intensity,ee=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)d+=F.r*H*A,f+=F.g*H*A,g+=F.b*H*A;else if(I.isLightProbe){for(let z=0;z<9;z++)i.probe[z].addScaledVector(I.sh.coefficients[z],H);b++}else if(I.isDirectionalLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity*A),I.castShadow){let Q=I.shadow,j=n.get(I);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.directionalShadow[v]=j,i.directionalShadowMap[v]=k,i.directionalShadowMatrix[v]=I.shadow.matrix,_++}i.directional[v]=z,v++}else if(I.isSpotLight){let z=t.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(F).multiplyScalar(H*A),z.distance=ee,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,i.spot[p]=z;let Q=I.shadow;if(I.map&&(i.spotLightMap[T]=I.map,T++,Q.updateMatrices(I),I.castShadow&&L++),i.spotLightMatrix[p]=Q.matrix,I.castShadow){let j=n.get(I);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,i.spotShadow[p]=j,i.spotShadowMap[p]=k,E++}p++}else if(I.isRectAreaLight){let z=t.get(I);z.color.copy(F).multiplyScalar(H),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),i.rectArea[y]=z,y++}else if(I.isPointLight){let z=t.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity*A),z.distance=I.distance,z.decay=I.decay,I.castShadow){let Q=I.shadow,j=n.get(I);j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,i.pointShadow[m]=j,i.pointShadowMap[m]=k,i.pointShadowMatrix[m]=I.shadow.matrix,w++}i.point[m]=z,m++}else if(I.isHemisphereLight){let z=t.get(I);z.skyColor.copy(I.color).multiplyScalar(H*A),z.groundColor.copy(I.groundColor).multiplyScalar(H*A),i.hemi[x]=z,x++}}y>0&&(e.isWebGL2?s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2):s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_FLOAT_1,i.rectAreaLTC2=Ne.LTC_FLOAT_2):s.has("OES_texture_half_float_linear")===!0?(i.rectAreaLTC1=Ne.LTC_HALF_1,i.rectAreaLTC2=Ne.LTC_HALF_2):console.error("THREE.WebGLRenderer: Unable to use RectAreaLight. Missing WebGL extensions.")),i.ambient[0]=d,i.ambient[1]=f,i.ambient[2]=g;let D=i.hash;(D.directionalLength!==v||D.pointLength!==m||D.spotLength!==p||D.rectAreaLength!==y||D.hemiLength!==x||D.numDirectionalShadows!==_||D.numPointShadows!==w||D.numSpotShadows!==E||D.numSpotMaps!==T||D.numLightProbes!==b)&&(i.directional.length=v,i.spot.length=p,i.rectArea.length=y,i.point.length=m,i.hemi.length=x,i.directionalShadow.length=_,i.directionalShadowMap.length=_,i.pointShadow.length=w,i.pointShadowMap.length=w,i.spotShadow.length=E,i.spotShadowMap.length=E,i.directionalShadowMatrix.length=_,i.pointShadowMatrix.length=w,i.spotLightMatrix.length=E+T-L,i.spotLightMap.length=T,i.numSpotLightShadowsWithMaps=L,i.numLightProbes=b,D.directionalLength=v,D.pointLength=m,D.spotLength=p,D.rectAreaLength=y,D.hemiLength=x,D.numDirectionalShadows=_,D.numPointShadows=w,D.numSpotShadows=E,D.numSpotMaps=T,D.numLightProbes=b,i.version=yy++)}function c(u,h){let d=0,f=0,g=0,v=0,m=0,p=h.matrixWorldInverse;for(let y=0,x=u.length;y<x;y++){let _=u[y];if(_.isDirectionalLight){let w=i.directional[d];w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),d++}else if(_.isSpotLight){let w=i.spot[g];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),w.direction.setFromMatrixPosition(_.matrixWorld),r.setFromMatrixPosition(_.target.matrixWorld),w.direction.sub(r),w.direction.transformDirection(p),g++}else if(_.isRectAreaLight){let w=i.rectArea[v];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),a.identity(),o.copy(_.matrixWorld),o.premultiply(p),a.extractRotation(o),w.halfWidth.set(_.width*.5,0,0),w.halfHeight.set(0,_.height*.5,0),w.halfWidth.applyMatrix4(a),w.halfHeight.applyMatrix4(a),v++}else if(_.isPointLight){let w=i.point[f];w.position.setFromMatrixPosition(_.matrixWorld),w.position.applyMatrix4(p),f++}else if(_.isHemisphereLight){let w=i.hemi[m];w.direction.setFromMatrixPosition(_.matrixWorld),w.direction.transformDirection(p),m++}}}return{setup:l,setupView:c,state:i}}function bd(s,e){let t=new My(s,e),n=[],i=[];function r(){n.length=0,i.length=0}function o(h){n.push(h)}function a(h){i.push(h)}function l(h){t.setup(n,h)}function c(h){t.setupView(n,h)}return{init:r,state:{lightsArray:n,shadowsArray:i,lights:t},setupLights:l,setupLightsView:c,pushLight:o,pushShadow:a}}function by(s,e){let t=new WeakMap;function n(r,o=0){let a=t.get(r),l;return a===void 0?(l=new bd(s,e),t.set(r,[l])):o>=a.length?(l=new bd(s,e),a.push(l)):l=a[o],l}function i(){t=new WeakMap}return{get:n,dispose:i}}var dc=class extends On{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=vm,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends On{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}},Sy=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ey=`uniform sampler2D shadow_pass;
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
}`;function wy(s,e,t){let n=new Kr,i=new se,r=new se,o=new ut,a=new dc({depthPacking:xm}),l=new fc,c={},u=t.maxTextureSize,h={[Vn]:on,[on]:Vn,[qt]:qt},d=new rt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new se},radius:{value:4}},vertexShader:Sy,fragmentShader:Ey}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new lt;g.setAttribute("position",new it(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Xe(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Zd;let p=this.type;this.render=function(E,T,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=s.getRenderTarget(),A=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),O=s.state;O.setBlending(li),O.buffers.color.setClear(1,1,1,1),O.buffers.depth.setTest(!0),O.setScissorTest(!1);let q=p!==Si&&this.type===Si,I=p===Si&&this.type!==Si;for(let F=0,H=E.length;F<H;F++){let ee=E[F],k=ee.shadow;if(k===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(k.autoUpdate===!1&&k.needsUpdate===!1)continue;i.copy(k.mapSize);let z=k.getFrameExtents();if(i.multiply(z),r.copy(k.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(r.x=Math.floor(u/z.x),i.x=r.x*z.x,k.mapSize.x=r.x),i.y>u&&(r.y=Math.floor(u/z.y),i.y=r.y*z.y,k.mapSize.y=r.y)),k.map===null||q===!0||I===!0){let j=this.type!==Si?{minFilter:Jt,magFilter:Jt}:{};k.map!==null&&k.map.dispose(),k.map=new en(i.x,i.y,j),k.map.texture.name=ee.name+".shadowMap",k.camera.updateProjectionMatrix()}s.setRenderTarget(k.map),s.clear();let Q=k.getViewportCount();for(let j=0;j<Q;j++){let re=k.getViewport(j);o.set(r.x*re.x,r.y*re.y,r.x*re.z,r.y*re.w),O.viewport(o),k.updateMatrices(ee,j),n=k.getFrustum(),_(T,L,k.camera,ee,this.type)}k.isPointLightShadow!==!0&&this.type===Si&&y(k,L),k.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(b,A,D)};function y(E,T){let L=e.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new en(i.x,i.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(T,null,L,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(T,null,L,f,v,null)}function x(E,T,L,b){let A=null,D=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)A=D;else if(A=L.isPointLight===!0?l:a,s.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let O=A.uuid,q=T.uuid,I=c[O];I===void 0&&(I={},c[O]=I);let F=I[q];F===void 0&&(F=A.clone(),I[q]=F,T.addEventListener("dispose",w)),A=F}if(A.visible=T.visible,A.wireframe=T.wireframe,b===Si?A.side=T.shadowSide!==null?T.shadowSide:T.side:A.side=T.shadowSide!==null?T.shadowSide:h[T.side],A.alphaMap=T.alphaMap,A.alphaTest=T.alphaTest,A.map=T.map,A.clipShadows=T.clipShadows,A.clippingPlanes=T.clippingPlanes,A.clipIntersection=T.clipIntersection,A.displacementMap=T.displacementMap,A.displacementScale=T.displacementScale,A.displacementBias=T.displacementBias,A.wireframeLinewidth=T.wireframeLinewidth,A.linewidth=T.linewidth,L.isPointLight===!0&&A.isMeshDistanceMaterial===!0){let O=s.properties.get(A);O.light=L}return A}function _(E,T,L,b,A){if(E.visible===!1)return;if(E.layers.test(T.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&A===Si)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);let q=e.update(E),I=E.material;if(Array.isArray(I)){let F=q.groups;for(let H=0,ee=F.length;H<ee;H++){let k=F[H],z=I[k.materialIndex];if(z&&z.visible){let Q=x(E,z,b,A);E.onBeforeShadow(s,E,T,L,q,Q,k),s.renderBufferDirect(L,null,q,Q,E,k),E.onAfterShadow(s,E,T,L,q,Q,k)}}}else if(I.visible){let F=x(E,I,b,A);E.onBeforeShadow(s,E,T,L,q,F,null),s.renderBufferDirect(L,null,q,F,E,null),E.onAfterShadow(s,E,T,L,q,F,null)}}let O=E.children;for(let q=0,I=O.length;q<I;q++)_(O[q],T,L,b,A)}function w(E){E.target.removeEventListener("dispose",w);for(let L in c){let b=c[L],A=E.target.uuid;A in b&&(b[A].dispose(),delete b[A])}}}function Ty(s,e,t){let n=t.isWebGL2;function i(){let U=!1,fe=new ut,ye=null,Le=new ut(0,0,0,0);return{setMask:function(ze){ye!==ze&&!U&&(s.colorMask(ze,ze,ze,ze),ye=ze)},setLocked:function(ze){U=ze},setClear:function(ze,Je,ot,qe,st){st===!0&&(ze*=qe,Je*=qe,ot*=qe),fe.set(ze,Je,ot,qe),Le.equals(fe)===!1&&(s.clearColor(ze,Je,ot,qe),Le.copy(fe))},reset:function(){U=!1,ye=null,Le.set(-1,0,0,0)}}}function r(){let U=!1,fe=null,ye=null,Le=null;return{setTest:function(ze){ze?te(s.DEPTH_TEST):ce(s.DEPTH_TEST)},setMask:function(ze){fe!==ze&&!U&&(s.depthMask(ze),fe=ze)},setFunc:function(ze){if(ye!==ze){switch(ze){case jp:s.depthFunc(s.NEVER);break;case Jp:s.depthFunc(s.ALWAYS);break;case Qp:s.depthFunc(s.LESS);break;case jo:s.depthFunc(s.LEQUAL);break;case em:s.depthFunc(s.EQUAL);break;case tm:s.depthFunc(s.GEQUAL);break;case nm:s.depthFunc(s.GREATER);break;case im:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}ye=ze}},setLocked:function(ze){U=ze},setClear:function(ze){Le!==ze&&(s.clearDepth(ze),Le=ze)},reset:function(){U=!1,fe=null,ye=null,Le=null}}}function o(){let U=!1,fe=null,ye=null,Le=null,ze=null,Je=null,ot=null,qe=null,st=null;return{setTest:function(ct){U||(ct?te(s.STENCIL_TEST):ce(s.STENCIL_TEST))},setMask:function(ct){fe!==ct&&!U&&(s.stencilMask(ct),fe=ct)},setFunc:function(ct,mt,Pt){(ye!==ct||Le!==mt||ze!==Pt)&&(s.stencilFunc(ct,mt,Pt),ye=ct,Le=mt,ze=Pt)},setOp:function(ct,mt,Pt){(Je!==ct||ot!==mt||qe!==Pt)&&(s.stencilOp(ct,mt,Pt),Je=ct,ot=mt,qe=Pt)},setLocked:function(ct){U=ct},setClear:function(ct){st!==ct&&(s.clearStencil(ct),st=ct)},reset:function(){U=!1,fe=null,ye=null,Le=null,ze=null,Je=null,ot=null,qe=null,st=null}}}let a=new i,l=new r,c=new o,u=new WeakMap,h=new WeakMap,d={},f={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,_=null,w=null,E=null,T=null,L=null,b=new We(0,0,0),A=0,D=!1,O=null,q=null,I=null,F=null,H=null,ee=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,z=0,Q=s.getParameter(s.VERSION);Q.indexOf("WebGL")!==-1?(z=parseFloat(/^WebGL (\d)/.exec(Q)[1]),k=z>=1):Q.indexOf("OpenGL ES")!==-1&&(z=parseFloat(/^OpenGL ES (\d)/.exec(Q)[1]),k=z>=2);let j=null,re={},X=s.getParameter(s.SCISSOR_BOX),oe=s.getParameter(s.VIEWPORT),ve=new ut().fromArray(X),ge=new ut().fromArray(oe);function Me(U,fe,ye,Le){let ze=new Uint8Array(4),Je=s.createTexture();s.bindTexture(U,Je),s.texParameteri(U,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(U,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let ot=0;ot<ye;ot++)n&&(U===s.TEXTURE_3D||U===s.TEXTURE_2D_ARRAY)?s.texImage3D(fe,0,s.RGBA,1,1,Le,0,s.RGBA,s.UNSIGNED_BYTE,ze):s.texImage2D(fe+ot,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ze);return Je}let be={};be[s.TEXTURE_2D]=Me(s.TEXTURE_2D,s.TEXTURE_2D,1),be[s.TEXTURE_CUBE_MAP]=Me(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),n&&(be[s.TEXTURE_2D_ARRAY]=Me(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),be[s.TEXTURE_3D]=Me(s.TEXTURE_3D,s.TEXTURE_3D,1,1)),a.setClear(0,0,0,1),l.setClear(1),c.setClear(0),te(s.DEPTH_TEST),l.setFunc(jo),pe(!1),M(ih),te(s.CULL_FACE),Y(li);function te(U){d[U]!==!0&&(s.enable(U),d[U]=!0)}function ce(U){d[U]!==!1&&(s.disable(U),d[U]=!1)}function Ee(U,fe){return f[U]!==fe?(s.bindFramebuffer(U,fe),f[U]=fe,n&&(U===s.DRAW_FRAMEBUFFER&&(f[s.FRAMEBUFFER]=fe),U===s.FRAMEBUFFER&&(f[s.DRAW_FRAMEBUFFER]=fe)),!0):!1}function P(U,fe){let ye=v,Le=!1;if(U)if(ye=g.get(fe),ye===void 0&&(ye=[],g.set(fe,ye)),U.isWebGLMultipleRenderTargets){let ze=U.texture;if(ye.length!==ze.length||ye[0]!==s.COLOR_ATTACHMENT0){for(let Je=0,ot=ze.length;Je<ot;Je++)ye[Je]=s.COLOR_ATTACHMENT0+Je;ye.length=ze.length,Le=!0}}else ye[0]!==s.COLOR_ATTACHMENT0&&(ye[0]=s.COLOR_ATTACHMENT0,Le=!0);else ye[0]!==s.BACK&&(ye[0]=s.BACK,Le=!0);Le&&(t.isWebGL2?s.drawBuffers(ye):e.get("WEBGL_draw_buffers").drawBuffersWEBGL(ye))}function ae(U){return m!==U?(s.useProgram(U),m=U,!0):!1}let Z={[ds]:s.FUNC_ADD,[Fp]:s.FUNC_SUBTRACT,[Op]:s.FUNC_REVERSE_SUBTRACT};if(n)Z[oh]=s.MIN,Z[ah]=s.MAX;else{let U=e.get("EXT_blend_minmax");U!==null&&(Z[oh]=U.MIN_EXT,Z[ah]=U.MAX_EXT)}let ne={[Bp]:s.ZERO,[zp]:s.ONE,[Hp]:s.SRC_COLOR,[$l]:s.SRC_ALPHA,[qp]:s.SRC_ALPHA_SATURATE,[Wp]:s.DST_COLOR,[Vp]:s.DST_ALPHA,[kp]:s.ONE_MINUS_SRC_COLOR,[jl]:s.ONE_MINUS_SRC_ALPHA,[Xp]:s.ONE_MINUS_DST_COLOR,[Gp]:s.ONE_MINUS_DST_ALPHA,[Yp]:s.CONSTANT_COLOR,[Zp]:s.ONE_MINUS_CONSTANT_COLOR,[Kp]:s.CONSTANT_ALPHA,[$p]:s.ONE_MINUS_CONSTANT_ALPHA};function Y(U,fe,ye,Le,ze,Je,ot,qe,st,ct){if(U===li){p===!0&&(ce(s.BLEND),p=!1);return}if(p===!1&&(te(s.BLEND),p=!0),U!==Up){if(U!==y||ct!==D){if((x!==ds||E!==ds)&&(s.blendEquation(s.FUNC_ADD),x=ds,E=ds),ct)switch(U){case Qs:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vs:s.blendFunc(s.ONE,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rh:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case Qs:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case vs:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case sh:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case rh:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}_=null,w=null,T=null,L=null,b.set(0,0,0),A=0,y=U,D=ct}return}ze=ze||fe,Je=Je||ye,ot=ot||Le,(fe!==x||ze!==E)&&(s.blendEquationSeparate(Z[fe],Z[ze]),x=fe,E=ze),(ye!==_||Le!==w||Je!==T||ot!==L)&&(s.blendFuncSeparate(ne[ye],ne[Le],ne[Je],ne[ot]),_=ye,w=Le,T=Je,L=ot),(qe.equals(b)===!1||st!==A)&&(s.blendColor(qe.r,qe.g,qe.b,st),b.copy(qe),A=st),y=U,D=!1}function he(U,fe){U.side===qt?ce(s.CULL_FACE):te(s.CULL_FACE);let ye=U.side===on;fe&&(ye=!ye),pe(ye),U.blending===Qs&&U.transparent===!1?Y(li):Y(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),l.setFunc(U.depthFunc),l.setTest(U.depthTest),l.setMask(U.depthWrite),a.setMask(U.colorWrite);let Le=U.stencilWrite;c.setTest(Le),Le&&(c.setMask(U.stencilWriteMask),c.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),c.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),N(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?te(s.SAMPLE_ALPHA_TO_COVERAGE):ce(s.SAMPLE_ALPHA_TO_COVERAGE)}function pe(U){O!==U&&(U?s.frontFace(s.CW):s.frontFace(s.CCW),O=U)}function M(U){U!==Dp?(te(s.CULL_FACE),U!==q&&(U===ih?s.cullFace(s.BACK):U===Np?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):ce(s.CULL_FACE),q=U}function S(U){U!==I&&(k&&s.lineWidth(U),I=U)}function N(U,fe,ye){U?(te(s.POLYGON_OFFSET_FILL),(F!==fe||H!==ye)&&(s.polygonOffset(fe,ye),F=fe,H=ye)):ce(s.POLYGON_OFFSET_FILL)}function K(U){U?te(s.SCISSOR_TEST):ce(s.SCISSOR_TEST)}function $(U){U===void 0&&(U=s.TEXTURE0+ee-1),j!==U&&(s.activeTexture(U),j=U)}function J(U,fe,ye){ye===void 0&&(j===null?ye=s.TEXTURE0+ee-1:ye=j);let Le=re[ye];Le===void 0&&(Le={type:void 0,texture:void 0},re[ye]=Le),(Le.type!==U||Le.texture!==fe)&&(j!==ye&&(s.activeTexture(ye),j=ye),s.bindTexture(U,fe||be[U]),Le.type=U,Le.texture=fe)}function Ie(){let U=re[j];U!==void 0&&U.type!==void 0&&(s.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function Se(){try{s.compressedTexImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Re(){try{s.compressedTexImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ue(){try{s.texSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Fe(){try{s.texSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function de(){try{s.compressedTexSubImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ze(){try{s.compressedTexSubImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function De(){try{s.texStorage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ke(){try{s.texStorage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ye(){try{s.texImage2D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function He(){try{s.texImage3D.apply(s,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(U){ve.equals(U)===!1&&(s.scissor(U.x,U.y,U.z,U.w),ve.copy(U))}function xe(U){ge.equals(U)===!1&&(s.viewport(U.x,U.y,U.z,U.w),ge.copy(U))}function Ce(U,fe){let ye=h.get(fe);ye===void 0&&(ye=new WeakMap,h.set(fe,ye));let Le=ye.get(U);Le===void 0&&(Le=s.getUniformBlockIndex(fe,U.name),ye.set(U,Le))}function Te(U,fe){let Le=h.get(fe).get(U);u.get(fe)!==Le&&(s.uniformBlockBinding(fe,Le,U.__bindingPointIndex),u.set(fe,Le))}function ue(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),n===!0&&(s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null)),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),d={},j=null,re={},f={},g=new WeakMap,v=[],m=null,p=!1,y=null,x=null,_=null,w=null,E=null,T=null,L=null,b=new We(0,0,0),A=0,D=!1,O=null,q=null,I=null,F=null,H=null,ve.set(0,0,s.canvas.width,s.canvas.height),ge.set(0,0,s.canvas.width,s.canvas.height),a.reset(),l.reset(),c.reset()}return{buffers:{color:a,depth:l,stencil:c},enable:te,disable:ce,bindFramebuffer:Ee,drawBuffers:P,useProgram:ae,setBlending:Y,setMaterial:he,setFlipSided:pe,setCullFace:M,setLineWidth:S,setPolygonOffset:N,setScissorTest:K,activeTexture:$,bindTexture:J,unbindTexture:Ie,compressedTexImage2D:Se,compressedTexImage3D:Re,texImage2D:Ye,texImage3D:He,updateUBOMapping:Ce,uniformBlockBinding:Te,texStorage2D:De,texStorage3D:Ke,texSubImage2D:Ue,texSubImage3D:Fe,compressedTexSubImage2D:de,compressedTexSubImage3D:Ze,scissor:ie,viewport:xe,reset:ue}}function Ay(s,e,t,n,i,r,o){let a=i.isWebGL2,l=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,c=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),u=new WeakMap,h,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(M,S){return f?new OffscreenCanvas(M,S):Yr("canvas")}function v(M,S,N,K){let $=1;if((M.width>K||M.height>K)&&($=K/Math.max(M.width,M.height)),$<1||S===!0)if(typeof HTMLImageElement<"u"&&M instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&M instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&M instanceof ImageBitmap){let J=S?ia:Math.floor,Ie=J($*M.width),Se=J($*M.height);h===void 0&&(h=g(Ie,Se));let Re=N?g(Ie,Se):h;return Re.width=Ie,Re.height=Se,Re.getContext("2d").drawImage(M,0,0,Ie,Se),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+M.width+"x"+M.height+") to ("+Ie+"x"+Se+")."),Re}else return"data"in M&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+M.width+"x"+M.height+")."),M;return M}function m(M){return tc(M.width)&&tc(M.height)}function p(M){return a?!1:M.wrapS!==Nn||M.wrapT!==Nn||M.minFilter!==Jt&&M.minFilter!==Xt}function y(M,S){return M.generateMipmaps&&S&&M.minFilter!==Jt&&M.minFilter!==Xt}function x(M){s.generateMipmap(M)}function _(M,S,N,K,$=!1){if(a===!1)return S;if(M!==null){if(s[M]!==void 0)return s[M];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+M+"'")}let J=S;if(S===s.RED&&(N===s.FLOAT&&(J=s.R32F),N===s.HALF_FLOAT&&(J=s.R16F),N===s.UNSIGNED_BYTE&&(J=s.R8)),S===s.RED_INTEGER&&(N===s.UNSIGNED_BYTE&&(J=s.R8UI),N===s.UNSIGNED_SHORT&&(J=s.R16UI),N===s.UNSIGNED_INT&&(J=s.R32UI),N===s.BYTE&&(J=s.R8I),N===s.SHORT&&(J=s.R16I),N===s.INT&&(J=s.R32I)),S===s.RG&&(N===s.FLOAT&&(J=s.RG32F),N===s.HALF_FLOAT&&(J=s.RG16F),N===s.UNSIGNED_BYTE&&(J=s.RG8)),S===s.RGBA){let Ie=$?Qo:pt.getTransfer(K);N===s.FLOAT&&(J=s.RGBA32F),N===s.HALF_FLOAT&&(J=s.RGBA16F),N===s.UNSIGNED_BYTE&&(J=Ie===wt?s.SRGB8_ALPHA8:s.RGBA8),N===s.UNSIGNED_SHORT_4_4_4_4&&(J=s.RGBA4),N===s.UNSIGNED_SHORT_5_5_5_1&&(J=s.RGB5_A1)}return(J===s.R16F||J===s.R32F||J===s.RG16F||J===s.RG32F||J===s.RGBA16F||J===s.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function w(M,S,N){return y(M,N)===!0||M.isFramebufferTexture&&M.minFilter!==Jt&&M.minFilter!==Xt?Math.log2(Math.max(S.width,S.height))+1:M.mipmaps!==void 0&&M.mipmaps.length>0?M.mipmaps.length:M.isCompressedTexture&&Array.isArray(M.image)?S.mipmaps.length:1}function E(M){return M===Jt||M===Jo||M===Br?s.NEAREST:s.LINEAR}function T(M){let S=M.target;S.removeEventListener("dispose",T),b(S),S.isVideoTexture&&u.delete(S)}function L(M){let S=M.target;S.removeEventListener("dispose",L),D(S)}function b(M){let S=n.get(M);if(S.__webglInit===void 0)return;let N=M.source,K=d.get(N);if(K){let $=K[S.__cacheKey];$.usedTimes--,$.usedTimes===0&&A(M),Object.keys(K).length===0&&d.delete(N)}n.remove(M)}function A(M){let S=n.get(M);s.deleteTexture(S.__webglTexture);let N=M.source,K=d.get(N);delete K[S.__cacheKey],o.memory.textures--}function D(M){let S=M.texture,N=n.get(M),K=n.get(S);if(K.__webglTexture!==void 0&&(s.deleteTexture(K.__webglTexture),o.memory.textures--),M.depthTexture&&M.depthTexture.dispose(),M.isWebGLCubeRenderTarget)for(let $=0;$<6;$++){if(Array.isArray(N.__webglFramebuffer[$]))for(let J=0;J<N.__webglFramebuffer[$].length;J++)s.deleteFramebuffer(N.__webglFramebuffer[$][J]);else s.deleteFramebuffer(N.__webglFramebuffer[$]);N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer[$])}else{if(Array.isArray(N.__webglFramebuffer))for(let $=0;$<N.__webglFramebuffer.length;$++)s.deleteFramebuffer(N.__webglFramebuffer[$]);else s.deleteFramebuffer(N.__webglFramebuffer);if(N.__webglDepthbuffer&&s.deleteRenderbuffer(N.__webglDepthbuffer),N.__webglMultisampledFramebuffer&&s.deleteFramebuffer(N.__webglMultisampledFramebuffer),N.__webglColorRenderbuffer)for(let $=0;$<N.__webglColorRenderbuffer.length;$++)N.__webglColorRenderbuffer[$]&&s.deleteRenderbuffer(N.__webglColorRenderbuffer[$]);N.__webglDepthRenderbuffer&&s.deleteRenderbuffer(N.__webglDepthRenderbuffer)}if(M.isWebGLMultipleRenderTargets)for(let $=0,J=S.length;$<J;$++){let Ie=n.get(S[$]);Ie.__webglTexture&&(s.deleteTexture(Ie.__webglTexture),o.memory.textures--),n.remove(S[$])}n.remove(S),n.remove(M)}let O=0;function q(){O=0}function I(){let M=O;return M>=i.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+M+" texture units while this GPU supports only "+i.maxTextures),O+=1,M}function F(M){let S=[];return S.push(M.wrapS),S.push(M.wrapT),S.push(M.wrapR||0),S.push(M.magFilter),S.push(M.minFilter),S.push(M.anisotropy),S.push(M.internalFormat),S.push(M.format),S.push(M.type),S.push(M.generateMipmaps),S.push(M.premultiplyAlpha),S.push(M.flipY),S.push(M.unpackAlignment),S.push(M.colorSpace),S.join()}function H(M,S){let N=n.get(M);if(M.isVideoTexture&&he(M),M.isRenderTargetTexture===!1&&M.version>0&&N.__version!==M.version){let K=M.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{ve(N,M,S);return}}t.bindTexture(s.TEXTURE_2D,N.__webglTexture,s.TEXTURE0+S)}function ee(M,S){let N=n.get(M);if(M.version>0&&N.__version!==M.version){ve(N,M,S);return}t.bindTexture(s.TEXTURE_2D_ARRAY,N.__webglTexture,s.TEXTURE0+S)}function k(M,S){let N=n.get(M);if(M.version>0&&N.__version!==M.version){ve(N,M,S);return}t.bindTexture(s.TEXTURE_3D,N.__webglTexture,s.TEXTURE0+S)}function z(M,S){let N=n.get(M);if(M.version>0&&N.__version!==M.version){ge(N,M,S);return}t.bindTexture(s.TEXTURE_CUBE_MAP,N.__webglTexture,s.TEXTURE0+S)}let Q={[wi]:s.REPEAT,[Nn]:s.CLAMP_TO_EDGE,[qr]:s.MIRRORED_REPEAT},j={[Jt]:s.NEAREST,[Jo]:s.NEAREST_MIPMAP_NEAREST,[Br]:s.NEAREST_MIPMAP_LINEAR,[Xt]:s.LINEAR,[Wc]:s.LINEAR_MIPMAP_NEAREST,[Xi]:s.LINEAR_MIPMAP_LINEAR},re={[_m]:s.NEVER,[Tm]:s.ALWAYS,[Mm]:s.LESS,[lf]:s.LEQUAL,[bm]:s.EQUAL,[wm]:s.GEQUAL,[Sm]:s.GREATER,[Em]:s.NOTEQUAL};function X(M,S,N){if(N?(s.texParameteri(M,s.TEXTURE_WRAP_S,Q[S.wrapS]),s.texParameteri(M,s.TEXTURE_WRAP_T,Q[S.wrapT]),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,Q[S.wrapR]),s.texParameteri(M,s.TEXTURE_MAG_FILTER,j[S.magFilter]),s.texParameteri(M,s.TEXTURE_MIN_FILTER,j[S.minFilter])):(s.texParameteri(M,s.TEXTURE_WRAP_S,s.CLAMP_TO_EDGE),s.texParameteri(M,s.TEXTURE_WRAP_T,s.CLAMP_TO_EDGE),(M===s.TEXTURE_3D||M===s.TEXTURE_2D_ARRAY)&&s.texParameteri(M,s.TEXTURE_WRAP_R,s.CLAMP_TO_EDGE),(S.wrapS!==Nn||S.wrapT!==Nn)&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.wrapS and Texture.wrapT should be set to THREE.ClampToEdgeWrapping."),s.texParameteri(M,s.TEXTURE_MAG_FILTER,E(S.magFilter)),s.texParameteri(M,s.TEXTURE_MIN_FILTER,E(S.minFilter)),S.minFilter!==Jt&&S.minFilter!==Xt&&console.warn("THREE.WebGLRenderer: Texture is not power of two. Texture.minFilter should be set to THREE.NearestFilter or THREE.LinearFilter.")),S.compareFunction&&(s.texParameteri(M,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(M,s.TEXTURE_COMPARE_FUNC,re[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){let K=e.get("EXT_texture_filter_anisotropic");if(S.magFilter===Jt||S.minFilter!==Br&&S.minFilter!==Xi||S.type===Jn&&e.has("OES_texture_float_linear")===!1||a===!1&&S.type===_n&&e.has("OES_texture_half_float_linear")===!1)return;(S.anisotropy>1||n.get(S).__currentAnisotropy)&&(s.texParameterf(M,K.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,i.getMaxAnisotropy())),n.get(S).__currentAnisotropy=S.anisotropy)}}function oe(M,S){let N=!1;M.__webglInit===void 0&&(M.__webglInit=!0,S.addEventListener("dispose",T));let K=S.source,$=d.get(K);$===void 0&&($={},d.set(K,$));let J=F(S);if(J!==M.__cacheKey){$[J]===void 0&&($[J]={texture:s.createTexture(),usedTimes:0},o.memory.textures++,N=!0),$[J].usedTimes++;let Ie=$[M.__cacheKey];Ie!==void 0&&($[M.__cacheKey].usedTimes--,Ie.usedTimes===0&&A(S)),M.__cacheKey=J,M.__webglTexture=$[J].texture}return N}function ve(M,S,N){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);let $=oe(M,S),J=S.source;t.bindTexture(K,M.__webglTexture,s.TEXTURE0+N);let Ie=n.get(J);if(J.version!==Ie.__version||$===!0){t.activeTexture(s.TEXTURE0+N);let Se=pt.getPrimaries(pt.workingColorSpace),Re=S.colorSpace===Hn?null:pt.getPrimaries(S.colorSpace),Ue=S.colorSpace===Hn||Se===Re?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ue);let Fe=p(S)&&m(S.image)===!1,de=v(S.image,Fe,!1,i.maxTextureSize);de=pe(S,de);let Ze=m(de)||a,De=r.convert(S.format,S.colorSpace),Ke=r.convert(S.type),Ye=_(S.internalFormat,De,Ke,S.colorSpace,S.isVideoTexture);X(K,S,Ze);let He,ie=S.mipmaps,xe=a&&S.isVideoTexture!==!0&&Ye!==sf,Ce=Ie.__version===void 0||$===!0,Te=w(S,de,Ze);if(S.isDepthTexture)Ye=s.DEPTH_COMPONENT,a?S.type===Jn?Ye=s.DEPTH_COMPONENT32F:S.type===ai?Ye=s.DEPTH_COMPONENT24:S.type===ps?Ye=s.DEPTH24_STENCIL8:Ye=s.DEPTH_COMPONENT16:S.type===Jn&&console.error("WebGLRenderer: Floating point depth texture requires WebGL2."),S.format===ms&&Ye===s.DEPTH_COMPONENT&&S.type!==Xc&&S.type!==ai&&(console.warn("THREE.WebGLRenderer: Use UnsignedShortType or UnsignedIntType for DepthFormat DepthTexture."),S.type=ai,Ke=r.convert(S.type)),S.format===sr&&Ye===s.DEPTH_COMPONENT&&(Ye=s.DEPTH_STENCIL,S.type!==ps&&(console.warn("THREE.WebGLRenderer: Use UnsignedInt248Type for DepthStencilFormat DepthTexture."),S.type=ps,Ke=r.convert(S.type))),Ce&&(xe?t.texStorage2D(s.TEXTURE_2D,1,Ye,de.width,de.height):t.texImage2D(s.TEXTURE_2D,0,Ye,de.width,de.height,0,De,Ke,null));else if(S.isDataTexture)if(ie.length>0&&Ze){xe&&Ce&&t.texStorage2D(s.TEXTURE_2D,Te,Ye,ie[0].width,ie[0].height);for(let ue=0,U=ie.length;ue<U;ue++)He=ie[ue],xe?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,De,Ke,He.data):t.texImage2D(s.TEXTURE_2D,ue,Ye,He.width,He.height,0,De,Ke,He.data);S.generateMipmaps=!1}else xe?(Ce&&t.texStorage2D(s.TEXTURE_2D,Te,Ye,de.width,de.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,de.width,de.height,De,Ke,de.data)):t.texImage2D(s.TEXTURE_2D,0,Ye,de.width,de.height,0,De,Ke,de.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){xe&&Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Ye,ie[0].width,ie[0].height,de.depth);for(let ue=0,U=ie.length;ue<U;ue++)He=ie[ue],S.format!==dn?De!==null?xe?t.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,de.depth,De,He.data,0,0):t.compressedTexImage3D(s.TEXTURE_2D_ARRAY,ue,Ye,He.width,He.height,de.depth,0,He.data,0,0):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?t.texSubImage3D(s.TEXTURE_2D_ARRAY,ue,0,0,0,He.width,He.height,de.depth,De,Ke,He.data):t.texImage3D(s.TEXTURE_2D_ARRAY,ue,Ye,He.width,He.height,de.depth,0,De,Ke,He.data)}else{xe&&Ce&&t.texStorage2D(s.TEXTURE_2D,Te,Ye,ie[0].width,ie[0].height);for(let ue=0,U=ie.length;ue<U;ue++)He=ie[ue],S.format!==dn?De!==null?xe?t.compressedTexSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,De,He.data):t.compressedTexImage2D(s.TEXTURE_2D,ue,Ye,He.width,He.height,0,He.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):xe?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,He.width,He.height,De,Ke,He.data):t.texImage2D(s.TEXTURE_2D,ue,Ye,He.width,He.height,0,De,Ke,He.data)}else if(S.isDataArrayTexture)xe?(Ce&&t.texStorage3D(s.TEXTURE_2D_ARRAY,Te,Ye,de.width,de.height,de.depth),t.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,de.width,de.height,de.depth,De,Ke,de.data)):t.texImage3D(s.TEXTURE_2D_ARRAY,0,Ye,de.width,de.height,de.depth,0,De,Ke,de.data);else if(S.isData3DTexture)xe?(Ce&&t.texStorage3D(s.TEXTURE_3D,Te,Ye,de.width,de.height,de.depth),t.texSubImage3D(s.TEXTURE_3D,0,0,0,0,de.width,de.height,de.depth,De,Ke,de.data)):t.texImage3D(s.TEXTURE_3D,0,Ye,de.width,de.height,de.depth,0,De,Ke,de.data);else if(S.isFramebufferTexture){if(Ce)if(xe)t.texStorage2D(s.TEXTURE_2D,Te,Ye,de.width,de.height);else{let ue=de.width,U=de.height;for(let fe=0;fe<Te;fe++)t.texImage2D(s.TEXTURE_2D,fe,Ye,ue,U,0,De,Ke,null),ue>>=1,U>>=1}}else if(ie.length>0&&Ze){xe&&Ce&&t.texStorage2D(s.TEXTURE_2D,Te,Ye,ie[0].width,ie[0].height);for(let ue=0,U=ie.length;ue<U;ue++)He=ie[ue],xe?t.texSubImage2D(s.TEXTURE_2D,ue,0,0,De,Ke,He):t.texImage2D(s.TEXTURE_2D,ue,Ye,De,Ke,He);S.generateMipmaps=!1}else xe?(Ce&&t.texStorage2D(s.TEXTURE_2D,Te,Ye,de.width,de.height),t.texSubImage2D(s.TEXTURE_2D,0,0,0,De,Ke,de)):t.texImage2D(s.TEXTURE_2D,0,Ye,De,Ke,de);y(S,Ze)&&x(K),Ie.__version=J.version,S.onUpdate&&S.onUpdate(S)}M.__version=S.version}function ge(M,S,N){if(S.image.length!==6)return;let K=oe(M,S),$=S.source;t.bindTexture(s.TEXTURE_CUBE_MAP,M.__webglTexture,s.TEXTURE0+N);let J=n.get($);if($.version!==J.__version||K===!0){t.activeTexture(s.TEXTURE0+N);let Ie=pt.getPrimaries(pt.workingColorSpace),Se=S.colorSpace===Hn?null:pt.getPrimaries(S.colorSpace),Re=S.colorSpace===Hn||Ie===Se?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,Re);let Ue=S.isCompressedTexture||S.image[0].isCompressedTexture,Fe=S.image[0]&&S.image[0].isDataTexture,de=[];for(let ue=0;ue<6;ue++)!Ue&&!Fe?de[ue]=v(S.image[ue],!1,!0,i.maxCubemapSize):de[ue]=Fe?S.image[ue].image:S.image[ue],de[ue]=pe(S,de[ue]);let Ze=de[0],De=m(Ze)||a,Ke=r.convert(S.format,S.colorSpace),Ye=r.convert(S.type),He=_(S.internalFormat,Ke,Ye,S.colorSpace),ie=a&&S.isVideoTexture!==!0,xe=J.__version===void 0||K===!0,Ce=w(S,Ze,De);X(s.TEXTURE_CUBE_MAP,S,De);let Te;if(Ue){ie&&xe&&t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,He,Ze.width,Ze.height);for(let ue=0;ue<6;ue++){Te=de[ue].mipmaps;for(let U=0;U<Te.length;U++){let fe=Te[U];S.format!==dn?Ke!==null?ie?t.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,fe.width,fe.height,Ke,fe.data):t.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,He,fe.width,fe.height,0,fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):ie?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,0,0,fe.width,fe.height,Ke,Ye,fe.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U,He,fe.width,fe.height,0,Ke,Ye,fe.data)}}}else{Te=S.mipmaps,ie&&xe&&(Te.length>0&&Ce++,t.texStorage2D(s.TEXTURE_CUBE_MAP,Ce,He,de[0].width,de[0].height));for(let ue=0;ue<6;ue++)if(Fe){ie?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,de[ue].width,de[ue].height,Ke,Ye,de[ue].data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,de[ue].width,de[ue].height,0,Ke,Ye,de[ue].data);for(let U=0;U<Te.length;U++){let ye=Te[U].image[ue].image;ie?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,ye.width,ye.height,Ke,Ye,ye.data):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,He,ye.width,ye.height,0,Ke,Ye,ye.data)}}else{ie?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,0,0,Ke,Ye,de[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,0,He,Ke,Ye,de[ue]);for(let U=0;U<Te.length;U++){let fe=Te[U];ie?t.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,0,0,Ke,Ye,fe.image[ue]):t.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+ue,U+1,He,Ke,Ye,fe.image[ue])}}}y(S,De)&&x(s.TEXTURE_CUBE_MAP),J.__version=$.version,S.onUpdate&&S.onUpdate(S)}M.__version=S.version}function Me(M,S,N,K,$,J){let Ie=r.convert(N.format,N.colorSpace),Se=r.convert(N.type),Re=_(N.internalFormat,Ie,Se,N.colorSpace);if(!n.get(S).__hasExternalTextures){let Fe=Math.max(1,S.width>>J),de=Math.max(1,S.height>>J);$===s.TEXTURE_3D||$===s.TEXTURE_2D_ARRAY?t.texImage3D($,J,Re,Fe,de,S.depth,0,Ie,Se,null):t.texImage2D($,J,Re,Fe,de,0,Ie,Se,null)}t.bindFramebuffer(s.FRAMEBUFFER,M),Y(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,$,n.get(N).__webglTexture,0,ne(S)):($===s.TEXTURE_2D||$>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&$<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,$,n.get(N).__webglTexture,J),t.bindFramebuffer(s.FRAMEBUFFER,null)}function be(M,S,N){if(s.bindRenderbuffer(s.RENDERBUFFER,M),S.depthBuffer&&!S.stencilBuffer){let K=a===!0?s.DEPTH_COMPONENT24:s.DEPTH_COMPONENT16;if(N||Y(S)){let $=S.depthTexture;$&&$.isDepthTexture&&($.type===Jn?K=s.DEPTH_COMPONENT32F:$.type===ai&&(K=s.DEPTH_COMPONENT24));let J=ne(S);Y(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,J,K,S.width,S.height):s.renderbufferStorageMultisample(s.RENDERBUFFER,J,K,S.width,S.height)}else s.renderbufferStorage(s.RENDERBUFFER,K,S.width,S.height);s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.RENDERBUFFER,M)}else if(S.depthBuffer&&S.stencilBuffer){let K=ne(S);N&&Y(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,S.width,S.height):Y(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,K,s.DEPTH24_STENCIL8,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,s.DEPTH_STENCIL,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.RENDERBUFFER,M)}else{let K=S.isWebGLMultipleRenderTargets===!0?S.texture:[S.texture];for(let $=0;$<K.length;$++){let J=K[$],Ie=r.convert(J.format,J.colorSpace),Se=r.convert(J.type),Re=_(J.internalFormat,Ie,Se,J.colorSpace),Ue=ne(S);N&&Y(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,Ue,Re,S.width,S.height):Y(S)?l.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,Ue,Re,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,Re,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function te(M,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(s.FRAMEBUFFER,M),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");(!n.get(S.depthTexture).__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),H(S.depthTexture,0);let K=n.get(S.depthTexture).__webglTexture,$=ne(S);if(S.depthTexture.format===ms)Y(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,K,0);else if(S.depthTexture.format===sr)Y(S)?l.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0,$):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,K,0);else throw new Error("Unknown depthTexture format")}function ce(M){let S=n.get(M),N=M.isWebGLCubeRenderTarget===!0;if(M.depthTexture&&!S.__autoAllocateDepthBuffer){if(N)throw new Error("target.depthTexture not supported in Cube render targets");te(S.__webglFramebuffer,M)}else if(N){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]=s.createRenderbuffer(),be(S.__webglDepthbuffer[K],M,!1)}else t.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer=s.createRenderbuffer(),be(S.__webglDepthbuffer,M,!1);t.bindFramebuffer(s.FRAMEBUFFER,null)}function Ee(M,S,N){let K=n.get(M);S!==void 0&&Me(K.__webglFramebuffer,M,M.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),N!==void 0&&ce(M)}function P(M){let S=M.texture,N=n.get(M),K=n.get(S);M.addEventListener("dispose",L),M.isWebGLMultipleRenderTargets!==!0&&(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,o.memory.textures++);let $=M.isWebGLCubeRenderTarget===!0,J=M.isWebGLMultipleRenderTargets===!0,Ie=m(M)||a;if($){N.__webglFramebuffer=[];for(let Se=0;Se<6;Se++)if(a&&S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer[Se]=[];for(let Re=0;Re<S.mipmaps.length;Re++)N.__webglFramebuffer[Se][Re]=s.createFramebuffer()}else N.__webglFramebuffer[Se]=s.createFramebuffer()}else{if(a&&S.mipmaps&&S.mipmaps.length>0){N.__webglFramebuffer=[];for(let Se=0;Se<S.mipmaps.length;Se++)N.__webglFramebuffer[Se]=s.createFramebuffer()}else N.__webglFramebuffer=s.createFramebuffer();if(J)if(i.drawBuffers){let Se=M.texture;for(let Re=0,Ue=Se.length;Re<Ue;Re++){let Fe=n.get(Se[Re]);Fe.__webglTexture===void 0&&(Fe.__webglTexture=s.createTexture(),o.memory.textures++)}}else console.warn("THREE.WebGLRenderer: WebGLMultipleRenderTargets can only be used with WebGL2 or WEBGL_draw_buffers extension.");if(a&&M.samples>0&&Y(M)===!1){let Se=J?S:[S];N.__webglMultisampledFramebuffer=s.createFramebuffer(),N.__webglColorRenderbuffer=[],t.bindFramebuffer(s.FRAMEBUFFER,N.__webglMultisampledFramebuffer);for(let Re=0;Re<Se.length;Re++){let Ue=Se[Re];N.__webglColorRenderbuffer[Re]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,N.__webglColorRenderbuffer[Re]);let Fe=r.convert(Ue.format,Ue.colorSpace),de=r.convert(Ue.type),Ze=_(Ue.internalFormat,Fe,de,Ue.colorSpace,M.isXRRenderTarget===!0),De=ne(M);s.renderbufferStorageMultisample(s.RENDERBUFFER,De,Ze,M.width,M.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Re,s.RENDERBUFFER,N.__webglColorRenderbuffer[Re])}s.bindRenderbuffer(s.RENDERBUFFER,null),M.depthBuffer&&(N.__webglDepthRenderbuffer=s.createRenderbuffer(),be(N.__webglDepthRenderbuffer,M,!0)),t.bindFramebuffer(s.FRAMEBUFFER,null)}}if($){t.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),X(s.TEXTURE_CUBE_MAP,S,Ie);for(let Se=0;Se<6;Se++)if(a&&S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Me(N.__webglFramebuffer[Se][Re],M,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,Re);else Me(N.__webglFramebuffer[Se],M,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+Se,0);y(S,Ie)&&x(s.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(J){let Se=M.texture;for(let Re=0,Ue=Se.length;Re<Ue;Re++){let Fe=Se[Re],de=n.get(Fe);t.bindTexture(s.TEXTURE_2D,de.__webglTexture),X(s.TEXTURE_2D,Fe,Ie),Me(N.__webglFramebuffer,M,Fe,s.COLOR_ATTACHMENT0+Re,s.TEXTURE_2D,0),y(Fe,Ie)&&x(s.TEXTURE_2D)}t.unbindTexture()}else{let Se=s.TEXTURE_2D;if((M.isWebGL3DRenderTarget||M.isWebGLArrayRenderTarget)&&(a?Se=M.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY:console.error("THREE.WebGLTextures: THREE.Data3DTexture and THREE.DataArrayTexture only supported with WebGL2.")),t.bindTexture(Se,K.__webglTexture),X(Se,S,Ie),a&&S.mipmaps&&S.mipmaps.length>0)for(let Re=0;Re<S.mipmaps.length;Re++)Me(N.__webglFramebuffer[Re],M,S,s.COLOR_ATTACHMENT0,Se,Re);else Me(N.__webglFramebuffer,M,S,s.COLOR_ATTACHMENT0,Se,0);y(S,Ie)&&x(Se),t.unbindTexture()}M.depthBuffer&&ce(M)}function ae(M){let S=m(M)||a,N=M.isWebGLMultipleRenderTargets===!0?M.texture:[M.texture];for(let K=0,$=N.length;K<$;K++){let J=N[K];if(y(J,S)){let Ie=M.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:s.TEXTURE_2D,Se=n.get(J).__webglTexture;t.bindTexture(Ie,Se),x(Ie),t.unbindTexture()}}}function Z(M){if(a&&M.samples>0&&Y(M)===!1){let S=M.isWebGLMultipleRenderTargets?M.texture:[M.texture],N=M.width,K=M.height,$=s.COLOR_BUFFER_BIT,J=[],Ie=M.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,Se=n.get(M),Re=M.isWebGLMultipleRenderTargets===!0;if(Re)for(let Ue=0;Ue<S.length;Ue++)t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,null),t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,null,0);t.bindFramebuffer(s.READ_FRAMEBUFFER,Se.__webglMultisampledFramebuffer),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglFramebuffer);for(let Ue=0;Ue<S.length;Ue++){J.push(s.COLOR_ATTACHMENT0+Ue),M.depthBuffer&&J.push(Ie);let Fe=Se.__ignoreDepthValues!==void 0?Se.__ignoreDepthValues:!1;if(Fe===!1&&(M.depthBuffer&&($|=s.DEPTH_BUFFER_BIT),M.stencilBuffer&&($|=s.STENCIL_BUFFER_BIT)),Re&&s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Ue]),Fe===!0&&(s.invalidateFramebuffer(s.READ_FRAMEBUFFER,[Ie]),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[Ie])),Re){let de=n.get(S[Ue]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,de,0)}s.blitFramebuffer(0,0,N,K,0,0,N,K,$,s.NEAREST),c&&s.invalidateFramebuffer(s.READ_FRAMEBUFFER,J)}if(t.bindFramebuffer(s.READ_FRAMEBUFFER,null),t.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),Re)for(let Ue=0;Ue<S.length;Ue++){t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.RENDERBUFFER,Se.__webglColorRenderbuffer[Ue]);let Fe=n.get(S[Ue]).__webglTexture;t.bindFramebuffer(s.FRAMEBUFFER,Se.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+Ue,s.TEXTURE_2D,Fe,0)}t.bindFramebuffer(s.DRAW_FRAMEBUFFER,Se.__webglMultisampledFramebuffer)}}function ne(M){return Math.min(i.maxSamples,M.samples)}function Y(M){let S=n.get(M);return a&&M.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function he(M){let S=o.render.frame;u.get(M)!==S&&(u.set(M,S),M.update())}function pe(M,S){let N=M.colorSpace,K=M.format,$=M.type;return M.isCompressedTexture===!0||M.isVideoTexture===!0||M.format===ec||N!==Nt&&N!==Hn&&(pt.getTransfer(N)===wt?a===!1?e.has("EXT_sRGB")===!0&&K===dn?(M.format=ec,M.minFilter=Xt,M.generateMipmaps=!1):S=sa.sRGBToLinear(S):(K!==dn||$!==Gi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",N)),S}this.allocateTextureUnit=I,this.resetTextureUnits=q,this.setTexture2D=H,this.setTexture2DArray=ee,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=Ee,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ae,this.updateMultisampleRenderTarget=Z,this.setupDepthRenderbuffer=ce,this.setupFrameBufferTexture=Me,this.useMultisampledRTT=Y}function Ry(s,e,t){let n=t.isWebGL2;function i(r,o=Hn){let a,l=pt.getTransfer(o);if(r===Gi)return s.UNSIGNED_BYTE;if(r===Jd)return s.UNSIGNED_SHORT_4_4_4_4;if(r===Qd)return s.UNSIGNED_SHORT_5_5_5_1;if(r===lm)return s.BYTE;if(r===cm)return s.SHORT;if(r===Xc)return s.UNSIGNED_SHORT;if(r===jd)return s.INT;if(r===ai)return s.UNSIGNED_INT;if(r===Jn)return s.FLOAT;if(r===_n)return n?s.HALF_FLOAT:(a=e.get("OES_texture_half_float"),a!==null?a.HALF_FLOAT_OES:null);if(r===um)return s.ALPHA;if(r===dn)return s.RGBA;if(r===hm)return s.LUMINANCE;if(r===dm)return s.LUMINANCE_ALPHA;if(r===ms)return s.DEPTH_COMPONENT;if(r===sr)return s.DEPTH_STENCIL;if(r===ec)return a=e.get("EXT_sRGB"),a!==null?a.SRGB_ALPHA_EXT:null;if(r===fm)return s.RED;if(r===ef)return s.RED_INTEGER;if(r===pm)return s.RG;if(r===tf)return s.RG_INTEGER;if(r===nf)return s.RGBA_INTEGER;if(r===pl||r===ml||r===gl||r===vl)if(l===wt)if(a=e.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(r===pl)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(r===ml)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(r===gl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=e.get("WEBGL_compressed_texture_s3tc"),a!==null){if(r===pl)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(r===ml)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(r===gl)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(r===vl)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(r===ch||r===uh||r===hh||r===dh)if(a=e.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(r===ch)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(r===uh)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(r===hh)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(r===dh)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(r===sf)return a=e.get("WEBGL_compressed_texture_etc1"),a!==null?a.COMPRESSED_RGB_ETC1_WEBGL:null;if(r===fh||r===ph)if(a=e.get("WEBGL_compressed_texture_etc"),a!==null){if(r===fh)return l===wt?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(r===ph)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(r===mh||r===gh||r===vh||r===xh||r===yh||r===_h||r===Mh||r===bh||r===Sh||r===Eh||r===wh||r===Th||r===Ah||r===Rh)if(a=e.get("WEBGL_compressed_texture_astc"),a!==null){if(r===mh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(r===gh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(r===vh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(r===xh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(r===yh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(r===_h)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(r===Mh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(r===bh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(r===Sh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(r===Eh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(r===wh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(r===Th)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(r===Ah)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(r===Rh)return l===wt?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(r===xl||r===Ch||r===Ph)if(a=e.get("EXT_texture_compression_bptc"),a!==null){if(r===xl)return l===wt?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(r===Ch)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(r===Ph)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(r===mm||r===Ih||r===Lh||r===Dh)if(a=e.get("EXT_texture_compression_rgtc"),a!==null){if(r===xl)return a.COMPRESSED_RED_RGTC1_EXT;if(r===Ih)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(r===Lh)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(r===Dh)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return r===ps?n?s.UNSIGNED_INT_24_8:(a=e.get("WEBGL_depth_texture"),a!==null?a.UNSIGNED_INT_24_8_WEBGL:null):s[r]!==void 0?s[r]:null}return{convert:i}}var pc=class extends zt{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}},Yt=class extends gt{constructor(){super(),this.isGroup=!0,this.type="Group"}},Cy={type:"move"},Vr=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Yt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Yt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Yt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let i=null,r=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let v of e.hand.values()){let m=t.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let u=c.joints["index-finger-tip"],h=c.joints["thumb-tip"],d=u.position.distanceTo(h.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(r=t.getPose(e.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(i=t.getPose(e.targetRaySpace,n),i===null&&r!==null&&(i=r),i!==null&&(a.matrix.fromArray(i.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,i.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(i.linearVelocity)):a.hasLinearVelocity=!1,i.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(i.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(Cy)))}return a!==null&&(a.visible=i!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Yt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},mc=class extends qi{constructor(e,t){super();let n=this,i=null,r=1,o=null,a="local-floor",l=1,c=null,u=null,h=null,d=null,f=null,g=null,v=t.getContextAttributes(),m=null,p=null,y=[],x=[],_=new se,w=null,E=new zt;E.layers.enable(1),E.viewport=new ut;let T=new zt;T.layers.enable(2),T.viewport=new ut;let L=[E,T],b=new pc;b.layers.enable(1),b.layers.enable(2);let A=null,D=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let oe=y[X];return oe===void 0&&(oe=new Vr,y[X]=oe),oe.getTargetRaySpace()},this.getControllerGrip=function(X){let oe=y[X];return oe===void 0&&(oe=new Vr,y[X]=oe),oe.getGripSpace()},this.getHand=function(X){let oe=y[X];return oe===void 0&&(oe=new Vr,y[X]=oe),oe.getHandSpace()};function O(X){let oe=x.indexOf(X.inputSource);if(oe===-1)return;let ve=y[oe];ve!==void 0&&(ve.update(X.inputSource,X.frame,c||o),ve.dispatchEvent({type:X.type,data:X.inputSource}))}function q(){i.removeEventListener("select",O),i.removeEventListener("selectstart",O),i.removeEventListener("selectend",O),i.removeEventListener("squeeze",O),i.removeEventListener("squeezestart",O),i.removeEventListener("squeezeend",O),i.removeEventListener("end",q),i.removeEventListener("inputsourceschange",I);for(let X=0;X<y.length;X++){let oe=x[X];oe!==null&&(x[X]=null,y[X].disconnect(oe))}A=null,D=null,e.setRenderTarget(m),f=null,d=null,h=null,i=null,p=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(w),e.setSize(_.width,_.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return h},this.getFrame=function(){return g},this.getSession=function(){return i},this.setSession=async function(X){if(i=X,i!==null){if(m=e.getRenderTarget(),i.addEventListener("select",O),i.addEventListener("selectstart",O),i.addEventListener("selectend",O),i.addEventListener("squeeze",O),i.addEventListener("squeezestart",O),i.addEventListener("squeezeend",O),i.addEventListener("end",q),i.addEventListener("inputsourceschange",I),v.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(_),i.renderState.layers===void 0||e.capabilities.isWebGL2===!1){let oe={antialias:i.renderState.layers===void 0?v.antialias:!0,alpha:!0,depth:v.depth,stencil:v.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(i,t,oe),i.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),p=new en(f.framebufferWidth,f.framebufferHeight,{format:dn,type:Gi,colorSpace:e.outputColorSpace,stencilBuffer:v.stencil})}else{let oe=null,ve=null,ge=null;v.depth&&(ge=v.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,oe=v.stencil?sr:ms,ve=v.stencil?ps:ai);let Me={colorFormat:t.RGBA8,depthFormat:ge,scaleFactor:r};h=new XRWebGLBinding(i,t),d=h.createProjectionLayer(Me),i.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),p=new en(d.textureWidth,d.textureHeight,{format:dn,type:Gi,depthTexture:new cr(d.textureWidth,d.textureHeight,ve,void 0,void 0,void 0,void 0,void 0,void 0,oe),stencilBuffer:v.stencil,colorSpace:e.outputColorSpace,samples:v.antialias?4:0});let be=e.properties.get(p);be.__ignoreDepthValues=d.ignoreDepthValues}p.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await i.requestReferenceSpace(a),re.setContext(i),re.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(i!==null)return i.environmentBlendMode};function I(X){for(let oe=0;oe<X.removed.length;oe++){let ve=X.removed[oe],ge=x.indexOf(ve);ge>=0&&(x[ge]=null,y[ge].disconnect(ve))}for(let oe=0;oe<X.added.length;oe++){let ve=X.added[oe],ge=x.indexOf(ve);if(ge===-1){for(let be=0;be<y.length;be++)if(be>=x.length){x.push(ve),ge=be;break}else if(x[be]===null){x[be]=ve,ge=be;break}if(ge===-1)break}let Me=y[ge];Me&&Me.connect(ve)}}let F=new R,H=new R;function ee(X,oe,ve){F.setFromMatrixPosition(oe.matrixWorld),H.setFromMatrixPosition(ve.matrixWorld);let ge=F.distanceTo(H),Me=oe.projectionMatrix.elements,be=ve.projectionMatrix.elements,te=Me[14]/(Me[10]-1),ce=Me[14]/(Me[10]+1),Ee=(Me[9]+1)/Me[5],P=(Me[9]-1)/Me[5],ae=(Me[8]-1)/Me[0],Z=(be[8]+1)/be[0],ne=te*ae,Y=te*Z,he=ge/(-ae+Z),pe=he*-ae;oe.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(pe),X.translateZ(he),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert();let M=te+he,S=ce+he,N=ne-pe,K=Y+(ge-pe),$=Ee*ce/S*M,J=P*ce/S*M;X.projectionMatrix.makePerspective(N,K,$,J,M,S),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}function k(X,oe){oe===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(oe.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(i===null)return;b.near=T.near=E.near=X.near,b.far=T.far=E.far=X.far,(A!==b.near||D!==b.far)&&(i.updateRenderState({depthNear:b.near,depthFar:b.far}),A=b.near,D=b.far);let oe=X.parent,ve=b.cameras;k(b,oe);for(let ge=0;ge<ve.length;ge++)k(ve[ge],oe);ve.length===2?ee(b,E,T):b.projectionMatrix.copy(E.projectionMatrix),z(X,b,oe)};function z(X,oe,ve){ve===null?X.matrix.copy(oe.matrixWorld):(X.matrix.copy(ve.matrixWorld),X.matrix.invert(),X.matrix.multiply(oe.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(oe.projectionMatrix),X.projectionMatrixInverse.copy(oe.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=or*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(X){l=X,d!==null&&(d.fixedFoveation=X),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=X)};let Q=null;function j(X,oe){if(u=oe.getViewerPose(c||o),g=oe,u!==null){let ve=u.views;f!==null&&(e.setRenderTargetFramebuffer(p,f.framebuffer),e.setRenderTarget(p));let ge=!1;ve.length!==b.cameras.length&&(b.cameras.length=0,ge=!0);for(let Me=0;Me<ve.length;Me++){let be=ve[Me],te=null;if(f!==null)te=f.getViewport(be);else{let Ee=h.getViewSubImage(d,be);te=Ee.viewport,Me===0&&(e.setRenderTargetTextures(p,Ee.colorTexture,d.ignoreDepthValues?void 0:Ee.depthStencilTexture),e.setRenderTarget(p))}let ce=L[Me];ce===void 0&&(ce=new zt,ce.layers.enable(Me),ce.viewport=new ut,L[Me]=ce),ce.matrix.fromArray(be.transform.matrix),ce.matrix.decompose(ce.position,ce.quaternion,ce.scale),ce.projectionMatrix.fromArray(be.projectionMatrix),ce.projectionMatrixInverse.copy(ce.projectionMatrix).invert(),ce.viewport.set(te.x,te.y,te.width,te.height),Me===0&&(b.matrix.copy(ce.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),ge===!0&&b.cameras.push(ce)}}for(let ve=0;ve<y.length;ve++){let ge=x[ve],Me=y[ve];ge!==null&&Me!==void 0&&Me.update(ge,oe,c||o)}Q&&Q(X,oe),oe.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:oe}),g=null}let re=new df;re.setAnimationLoop(j),this.setAnimationLoop=function(X){Q=X},this.dispose=function(){}}};function Py(s,e){function t(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,hf(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function i(m,p,y,x,_){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),h(m,p)):p.isMeshPhongMaterial?(r(m,p),u(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,_)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(o(m,p),p.isLineDashedMaterial&&a(m,p)):p.isPointsMaterial?l(m,p,y,x):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,t(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===on&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,t(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===on&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,t(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,t(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let y=e.get(p).envMap;if(y&&(m.envMap.value=y,m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap){m.lightMap.value=p.lightMap;let x=s._useLegacyLights===!0?Math.PI:1;m.lightMapIntensity.value=p.lightMapIntensity*x,t(p.lightMap,m.lightMapTransform)}p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,m.aoMapTransform))}function o(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform))}function a(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,y,x){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*y,m.scale.value=x*.5,p.map&&(m.map.value=p.map,t(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,t(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,t(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function u(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function h(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,m.roughnessMapTransform)),e.get(p).envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,y){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===on&&m.clearcoatNormalScale.value.negate())),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let y=e.get(p).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:i}}function Iy(s,e,t,n){let i={},r={},o=[],a=t.isWebGL2?s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS):0;function l(y,x){let _=x.program;n.uniformBlockBinding(y,_)}function c(y,x){let _=i[y.id];_===void 0&&(g(y),_=u(y),i[y.id]=_,y.addEventListener("dispose",m));let w=x.program;n.updateUBOMapping(y,w);let E=e.render.frame;r[y.id]!==E&&(d(y),r[y.id]=E)}function u(y){let x=h();y.__bindingPointIndex=x;let _=s.createBuffer(),w=y.__size,E=y.usage;return s.bindBuffer(s.UNIFORM_BUFFER,_),s.bufferData(s.UNIFORM_BUFFER,w,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,x,_),_}function h(){for(let y=0;y<a;y++)if(o.indexOf(y)===-1)return o.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(y){let x=i[y.id],_=y.uniforms,w=y.__cache;s.bindBuffer(s.UNIFORM_BUFFER,x);for(let E=0,T=_.length;E<T;E++){let L=Array.isArray(_[E])?_[E]:[_[E]];for(let b=0,A=L.length;b<A;b++){let D=L[b];if(f(D,E,b,w)===!0){let O=D.__offset,q=Array.isArray(D.value)?D.value:[D.value],I=0;for(let F=0;F<q.length;F++){let H=q[F],ee=v(H);typeof H=="number"||typeof H=="boolean"?(D.__data[0]=H,s.bufferSubData(s.UNIFORM_BUFFER,O+I,D.__data)):H.isMatrix3?(D.__data[0]=H.elements[0],D.__data[1]=H.elements[1],D.__data[2]=H.elements[2],D.__data[3]=0,D.__data[4]=H.elements[3],D.__data[5]=H.elements[4],D.__data[6]=H.elements[5],D.__data[7]=0,D.__data[8]=H.elements[6],D.__data[9]=H.elements[7],D.__data[10]=H.elements[8],D.__data[11]=0):(H.toArray(D.__data,I),I+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,O,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(y,x,_,w){let E=y.value,T=x+"_"+_;if(w[T]===void 0)return typeof E=="number"||typeof E=="boolean"?w[T]=E:w[T]=E.clone(),!0;{let L=w[T];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return w[T]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(y){let x=y.uniforms,_=0,w=16;for(let T=0,L=x.length;T<L;T++){let b=Array.isArray(x[T])?x[T]:[x[T]];for(let A=0,D=b.length;A<D;A++){let O=b[A],q=Array.isArray(O.value)?O.value:[O.value];for(let I=0,F=q.length;I<F;I++){let H=q[I],ee=v(H),k=_%w;k!==0&&w-k<ee.boundary&&(_+=w-k),O.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),O.__offset=_,_+=ee.storage}}}let E=_%w;return E>0&&(_+=w-E),y.__size=_,y.__cache={},this}function v(y){let x={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(x.boundary=4,x.storage=4):y.isVector2?(x.boundary=8,x.storage=8):y.isVector3||y.isColor?(x.boundary=16,x.storage=12):y.isVector4?(x.boundary=16,x.storage=16):y.isMatrix3?(x.boundary=48,x.storage=48):y.isMatrix4?(x.boundary=64,x.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),x}function m(y){let x=y.target;x.removeEventListener("dispose",m);let _=o.indexOf(x.__bindingPointIndex);o.splice(_,1),s.deleteBuffer(i[x.id]),delete i[x.id],delete r[x.id]}function p(){for(let y in i)s.deleteBuffer(i[y]);o=[],i={},r={}}return{bind:l,update:c,dispose:p}}var jr=class{constructor(e={}){let{canvas:t=km(),context:n=null,depth:i=!0,stencil:r=!0,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:h=!1}=e;this.isWebGLRenderer=!0;let d;n!==null?d=n.getContextAttributes().alpha:d=o;let f=new Uint32Array(4),g=new Int32Array(4),v=null,m=null,p=[],y=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=_t,this._useLegacyLights=!1,this.toneMapping=Vi,this.toneMappingExposure=1;let x=this,_=!1,w=0,E=0,T=null,L=-1,b=null,A=new ut,D=new ut,O=null,q=new We(0),I=0,F=t.width,H=t.height,ee=1,k=null,z=null,Q=new ut(0,0,F,H),j=new ut(0,0,F,H),re=!1,X=new Kr,oe=!1,ve=!1,ge=null,Me=new tt,be=new se,te=new R,ce={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};function Ee(){return T===null?ee:1}let P=n;function ae(C,B){for(let V=0;V<C.length;V++){let G=C[V],W=t.getContext(G,B);if(W!==null)return W}return null}try{let C={alpha:!0,depth:i,stencil:r,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:h};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Bc}`),t.addEventListener("webglcontextlost",ue,!1),t.addEventListener("webglcontextrestored",U,!1),t.addEventListener("webglcontextcreationerror",fe,!1),P===null){let B=["webgl2","webgl","experimental-webgl"];if(x.isWebGL1Renderer===!0&&B.shift(),P=ae(B,C),P===null)throw ae(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}typeof WebGLRenderingContext<"u"&&P instanceof WebGLRenderingContext&&console.warn("THREE.WebGLRenderer: WebGL 1 support was deprecated in r153 and will be removed in r163."),P.getShaderPrecisionFormat===void 0&&(P.getShaderPrecisionFormat=function(){return{rangeMin:1,rangeMax:1,precision:1}})}catch(C){throw console.error("THREE.WebGLRenderer: "+C.message),C}let Z,ne,Y,he,pe,M,S,N,K,$,J,Ie,Se,Re,Ue,Fe,de,Ze,De,Ke,Ye,He,ie,xe;function Ce(){Z=new $v(P),ne=new Wv(P,Z,e),Z.init(ne),He=new Ry(P,Z,ne),Y=new Ty(P,Z,ne),he=new Qv(P),pe=new py,M=new Ay(P,Z,Y,pe,ne,He,he),S=new qv(x),N=new Kv(x),K=new ag(P,ne),ie=new Vv(P,Z,K,ne),$=new jv(P,K,he,ie),J=new ix(P,$,K,he),De=new nx(P,ne,M),Fe=new Xv(pe),Ie=new fy(x,S,N,Z,ne,ie,Fe),Se=new Py(x,pe),Re=new gy,Ue=new by(Z,ne),Ze=new kv(x,S,N,Y,J,d,l),de=new wy(x,J,ne),xe=new Iy(P,he,ne,Y),Ke=new Gv(P,Z,he,ne),Ye=new Jv(P,Z,he,ne),he.programs=Ie.programs,x.capabilities=ne,x.extensions=Z,x.properties=pe,x.renderLists=Re,x.shadowMap=de,x.state=Y,x.info=he}Ce();let Te=new mc(x,P);this.xr=Te,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let C=Z.get("WEBGL_lose_context");C&&C.loseContext()},this.forceContextRestore=function(){let C=Z.get("WEBGL_lose_context");C&&C.restoreContext()},this.getPixelRatio=function(){return ee},this.setPixelRatio=function(C){C!==void 0&&(ee=C,this.setSize(F,H,!1))},this.getSize=function(C){return C.set(F,H)},this.setSize=function(C,B,V=!0){if(Te.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}F=C,H=B,t.width=Math.floor(C*ee),t.height=Math.floor(B*ee),V===!0&&(t.style.width=C+"px",t.style.height=B+"px"),this.setViewport(0,0,C,B)},this.getDrawingBufferSize=function(C){return C.set(F*ee,H*ee).floor()},this.setDrawingBufferSize=function(C,B,V){F=C,H=B,ee=V,t.width=Math.floor(C*V),t.height=Math.floor(B*V),this.setViewport(0,0,C,B)},this.getCurrentViewport=function(C){return C.copy(A)},this.getViewport=function(C){return C.copy(Q)},this.setViewport=function(C,B,V,G){C.isVector4?Q.set(C.x,C.y,C.z,C.w):Q.set(C,B,V,G),Y.viewport(A.copy(Q).multiplyScalar(ee).floor())},this.getScissor=function(C){return C.copy(j)},this.setScissor=function(C,B,V,G){C.isVector4?j.set(C.x,C.y,C.z,C.w):j.set(C,B,V,G),Y.scissor(D.copy(j).multiplyScalar(ee).floor())},this.getScissorTest=function(){return re},this.setScissorTest=function(C){Y.setScissorTest(re=C)},this.setOpaqueSort=function(C){k=C},this.setTransparentSort=function(C){z=C},this.getClearColor=function(C){return C.copy(Ze.getClearColor())},this.setClearColor=function(){Ze.setClearColor.apply(Ze,arguments)},this.getClearAlpha=function(){return Ze.getClearAlpha()},this.setClearAlpha=function(){Ze.setClearAlpha.apply(Ze,arguments)},this.clear=function(C=!0,B=!0,V=!0){let G=0;if(C){let W=!1;if(T!==null){let we=T.texture.format;W=we===nf||we===tf||we===ef}if(W){let we=T.texture.type,le=we===Gi||we===ai||we===Xc||we===ps||we===Jd||we===Qd,Pe=Ze.getClearColor(),Ge=Ze.getClearAlpha(),$e=Pe.r,nt=Pe.g,ke=Pe.b;le?(f[0]=$e,f[1]=nt,f[2]=ke,f[3]=Ge,P.clearBufferuiv(P.COLOR,0,f)):(g[0]=$e,g[1]=nt,g[2]=ke,g[3]=Ge,P.clearBufferiv(P.COLOR,0,g))}else G|=P.COLOR_BUFFER_BIT}B&&(G|=P.DEPTH_BUFFER_BIT),V&&(G|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(G)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ue,!1),t.removeEventListener("webglcontextrestored",U,!1),t.removeEventListener("webglcontextcreationerror",fe,!1),Re.dispose(),Ue.dispose(),pe.dispose(),S.dispose(),N.dispose(),J.dispose(),ie.dispose(),xe.dispose(),Ie.dispose(),Te.dispose(),Te.removeEventListener("sessionstart",st),Te.removeEventListener("sessionend",ct),ge&&(ge.dispose(),ge=null),mt.stop()};function ue(C){C.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),_=!0}function U(){console.log("THREE.WebGLRenderer: Context Restored."),_=!1;let C=he.autoReset,B=de.enabled,V=de.autoUpdate,G=de.needsUpdate,W=de.type;Ce(),he.autoReset=C,de.enabled=B,de.autoUpdate=V,de.needsUpdate=G,de.type=W}function fe(C){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",C.statusMessage)}function ye(C){let B=C.target;B.removeEventListener("dispose",ye),Le(B)}function Le(C){ze(C),pe.remove(C)}function ze(C){let B=pe.get(C).programs;B!==void 0&&(B.forEach(function(V){Ie.releaseProgram(V)}),C.isShaderMaterial&&Ie.releaseShaderCache(C))}this.renderBufferDirect=function(C,B,V,G,W,we){B===null&&(B=ce);let le=W.isMesh&&W.matrixWorld.determinant()<0,Pe=si(C,B,V,G,W);Y.setMaterial(G,le);let Ge=V.index,$e=1;if(G.wireframe===!0){if(Ge=$.getWireframeAttribute(V),Ge===void 0)return;$e=2}let nt=V.drawRange,ke=V.attributes.position,_e=nt.start*$e,Ft=(nt.start+nt.count)*$e;we!==null&&(_e=Math.max(_e,we.start*$e),Ft=Math.min(Ft,(we.start+we.count)*$e)),Ge!==null?(_e=Math.max(_e,0),Ft=Math.min(Ft,Ge.count)):ke!=null&&(_e=Math.max(_e,0),Ft=Math.min(Ft,ke.count));let Mt=Ft-_e;if(Mt<0||Mt===1/0)return;ie.setup(W,G,Pe,V,Ge);let an,xt=Ke;if(Ge!==null&&(an=K.get(Ge),xt=Ye,xt.setIndex(an)),W.isMesh)G.wireframe===!0?(Y.setLineWidth(G.wireframeLinewidth*Ee()),xt.setMode(P.LINES)):xt.setMode(P.TRIANGLES);else if(W.isLine){let je=G.linewidth;je===void 0&&(je=1),Y.setLineWidth(je*Ee()),W.isLineSegments?xt.setMode(P.LINES):W.isLineLoop?xt.setMode(P.LINE_LOOP):xt.setMode(P.LINE_STRIP)}else W.isPoints?xt.setMode(P.POINTS):W.isSprite&&xt.setMode(P.TRIANGLES);if(W.isBatchedMesh)xt.renderMultiDraw(W._multiDrawStarts,W._multiDrawCounts,W._multiDrawCount);else if(W.isInstancedMesh)xt.renderInstances(_e,Mt,W.count);else if(V.isInstancedBufferGeometry){let je=V._maxInstanceCount!==void 0?V._maxInstanceCount:1/0,ln=Math.min(V.instanceCount,je);xt.renderInstances(_e,Mt,ln)}else xt.render(_e,Mt)};function Je(C,B,V){C.transparent===!0&&C.side===qt&&C.forceSinglePass===!1?(C.side=on,C.needsUpdate=!0,Cn(C,B,V),C.side=Vn,C.needsUpdate=!0,Cn(C,B,V),C.side=qt):Cn(C,B,V)}this.compile=function(C,B,V=null){V===null&&(V=C),m=Ue.get(V),m.init(),y.push(m),V.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),C!==V&&C.traverseVisible(function(W){W.isLight&&W.layers.test(B.layers)&&(m.pushLight(W),W.castShadow&&m.pushShadow(W))}),m.setupLights(x._useLegacyLights);let G=new Set;return C.traverse(function(W){let we=W.material;if(we)if(Array.isArray(we))for(let le=0;le<we.length;le++){let Pe=we[le];Je(Pe,V,W),G.add(Pe)}else Je(we,V,W),G.add(we)}),y.pop(),m=null,G},this.compileAsync=function(C,B,V=null){let G=this.compile(C,B,V);return new Promise(W=>{function we(){if(G.forEach(function(le){pe.get(le).currentProgram.isReady()&&G.delete(le)}),G.size===0){W(C);return}setTimeout(we,10)}Z.get("KHR_parallel_shader_compile")!==null?we():setTimeout(we,10)})};let ot=null;function qe(C){ot&&ot(C)}function st(){mt.stop()}function ct(){mt.start()}let mt=new df;mt.setAnimationLoop(qe),typeof self<"u"&&mt.setContext(self),this.setAnimationLoop=function(C){ot=C,Te.setAnimationLoop(C),C===null?mt.stop():mt.start()},Te.addEventListener("sessionstart",st),Te.addEventListener("sessionend",ct),this.render=function(C,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(_===!0)return;C.matrixWorldAutoUpdate===!0&&C.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),Te.enabled===!0&&Te.isPresenting===!0&&(Te.cameraAutoUpdate===!0&&Te.updateCamera(B),B=Te.getCamera()),C.isScene===!0&&C.onBeforeRender(x,C,B,T),m=Ue.get(C,y.length),m.init(),y.push(m),Me.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),X.setFromProjectionMatrix(Me),ve=this.localClippingEnabled,oe=Fe.init(this.clippingPlanes,ve),v=Re.get(C,p.length),v.init(),p.push(v),Pt(C,B,0,x.sortObjects),v.finish(),x.sortObjects===!0&&v.sort(k,z),this.info.render.frame++,oe===!0&&Fe.beginShadows();let V=m.state.shadowsArray;if(de.render(V,C,B),oe===!0&&Fe.endShadows(),this.info.autoReset===!0&&this.info.reset(),Ze.render(v,C),m.setupLights(x._useLegacyLights),B.isArrayCamera){let G=B.cameras;for(let W=0,we=G.length;W<we;W++){let le=G[W];It(v,C,le,le.viewport)}}else It(v,C,B);T!==null&&(M.updateMultisampleRenderTarget(T),M.updateRenderTargetMipmap(T)),C.isScene===!0&&C.onAfterRender(x,C,B),ie.resetDefaultState(),L=-1,b=null,y.pop(),y.length>0?m=y[y.length-1]:m=null,p.pop(),p.length>0?v=p[p.length-1]:v=null};function Pt(C,B,V,G){if(C.visible===!1)return;if(C.layers.test(B.layers)){if(C.isGroup)V=C.renderOrder;else if(C.isLOD)C.autoUpdate===!0&&C.update(B);else if(C.isLight)m.pushLight(C),C.castShadow&&m.pushShadow(C);else if(C.isSprite){if(!C.frustumCulled||X.intersectsSprite(C)){G&&te.setFromMatrixPosition(C.matrixWorld).applyMatrix4(Me);let le=J.update(C),Pe=C.material;Pe.visible&&v.push(C,le,Pe,V,te.z,null)}}else if((C.isMesh||C.isLine||C.isPoints)&&(!C.frustumCulled||X.intersectsObject(C))){let le=J.update(C),Pe=C.material;if(G&&(C.boundingSphere!==void 0?(C.boundingSphere===null&&C.computeBoundingSphere(),te.copy(C.boundingSphere.center)):(le.boundingSphere===null&&le.computeBoundingSphere(),te.copy(le.boundingSphere.center)),te.applyMatrix4(C.matrixWorld).applyMatrix4(Me)),Array.isArray(Pe)){let Ge=le.groups;for(let $e=0,nt=Ge.length;$e<nt;$e++){let ke=Ge[$e],_e=Pe[ke.materialIndex];_e&&_e.visible&&v.push(C,le,_e,V,te.z,ke)}}else Pe.visible&&v.push(C,le,Pe,V,te.z,null)}}let we=C.children;for(let le=0,Pe=we.length;le<Pe;le++)Pt(we[le],B,V,G)}function It(C,B,V,G){let W=C.opaque,we=C.transmissive,le=C.transparent;m.setupLightsView(V),oe===!0&&Fe.setGlobalState(x.clippingPlanes,V),we.length>0&&vn(W,we,B,V),G&&Y.viewport(A.copy(G)),W.length>0&&Sn(W,B,V),we.length>0&&Sn(we,B,V),le.length>0&&Sn(le,B,V),Y.buffers.depth.setTest(!0),Y.buffers.depth.setMask(!0),Y.buffers.color.setMask(!0),Y.setPolygonOffset(!1)}function vn(C,B,V,G){if((V.isScene===!0?V.overrideMaterial:null)!==null)return;let we=ne.isWebGL2;ge===null&&(ge=new en(1,1,{generateMipmaps:!0,type:Z.has("EXT_color_buffer_half_float")?_n:Gi,minFilter:Xi,samples:we?4:0})),x.getDrawingBufferSize(be),we?ge.setSize(be.x,be.y):ge.setSize(ia(be.x),ia(be.y));let le=x.getRenderTarget();x.setRenderTarget(ge),x.getClearColor(q),I=x.getClearAlpha(),I<1&&x.setClearColor(16777215,.5),x.clear();let Pe=x.toneMapping;x.toneMapping=Vi,Sn(C,V,G),M.updateMultisampleRenderTarget(ge),M.updateRenderTargetMipmap(ge);let Ge=!1;for(let $e=0,nt=B.length;$e<nt;$e++){let ke=B[$e],_e=ke.object,Ft=ke.geometry,Mt=ke.material,an=ke.group;if(Mt.side===qt&&_e.layers.test(G.layers)){let xt=Mt.side;Mt.side=on,Mt.needsUpdate=!0,ii(_e,V,G,Ft,Mt,an),Mt.side=xt,Mt.needsUpdate=!0,Ge=!0}}Ge===!0&&(M.updateMultisampleRenderTarget(ge),M.updateRenderTargetMipmap(ge)),x.setRenderTarget(le),x.setClearColor(q,I),x.toneMapping=Pe}function Sn(C,B,V){let G=B.isScene===!0?B.overrideMaterial:null;for(let W=0,we=C.length;W<we;W++){let le=C[W],Pe=le.object,Ge=le.geometry,$e=G===null?le.material:G,nt=le.group;Pe.layers.test(V.layers)&&ii(Pe,B,V,Ge,$e,nt)}}function ii(C,B,V,G,W,we){C.onBeforeRender(x,B,V,G,W,we),C.modelViewMatrix.multiplyMatrices(V.matrixWorldInverse,C.matrixWorld),C.normalMatrix.getNormalMatrix(C.modelViewMatrix),W.onBeforeRender(x,B,V,G,C,we),W.transparent===!0&&W.side===qt&&W.forceSinglePass===!1?(W.side=on,W.needsUpdate=!0,x.renderBufferDirect(V,B,G,W,C,we),W.side=Vn,W.needsUpdate=!0,x.renderBufferDirect(V,B,G,W,C,we),W.side=qt):x.renderBufferDirect(V,B,G,W,C,we),C.onAfterRender(x,B,V,G,W,we)}function Cn(C,B,V){B.isScene!==!0&&(B=ce);let G=pe.get(C),W=m.state.lights,we=m.state.shadowsArray,le=W.state.version,Pe=Ie.getParameters(C,W.state,we,B,V),Ge=Ie.getProgramCacheKey(Pe),$e=G.programs;G.environment=C.isMeshStandardMaterial?B.environment:null,G.fog=B.fog,G.envMap=(C.isMeshStandardMaterial?N:S).get(C.envMap||G.environment),$e===void 0&&(C.addEventListener("dispose",ye),$e=new Map,G.programs=$e);let nt=$e.get(Ge);if(nt!==void 0){if(G.currentProgram===nt&&G.lightsStateVersion===le)return Ht(C,Pe),nt}else Pe.uniforms=Ie.getUniforms(C),C.onBuild(V,Pe,x),C.onBeforeCompile(Pe,x),nt=Ie.acquireProgram(Pe,Ge),$e.set(Ge,nt),G.uniforms=Pe.uniforms;let ke=G.uniforms;return(!C.isShaderMaterial&&!C.isRawShaderMaterial||C.clipping===!0)&&(ke.clippingPlanes=Fe.uniform),Ht(C,Pe),G.needsLights=Oe(C),G.lightsStateVersion=le,G.needsLights&&(ke.ambientLightColor.value=W.state.ambient,ke.lightProbe.value=W.state.probe,ke.directionalLights.value=W.state.directional,ke.directionalLightShadows.value=W.state.directionalShadow,ke.spotLights.value=W.state.spot,ke.spotLightShadows.value=W.state.spotShadow,ke.rectAreaLights.value=W.state.rectArea,ke.ltc_1.value=W.state.rectAreaLTC1,ke.ltc_2.value=W.state.rectAreaLTC2,ke.pointLights.value=W.state.point,ke.pointLightShadows.value=W.state.pointShadow,ke.hemisphereLights.value=W.state.hemi,ke.directionalShadowMap.value=W.state.directionalShadowMap,ke.directionalShadowMatrix.value=W.state.directionalShadowMatrix,ke.spotShadowMap.value=W.state.spotShadowMap,ke.spotLightMatrix.value=W.state.spotLightMatrix,ke.spotLightMap.value=W.state.spotLightMap,ke.pointShadowMap.value=W.state.pointShadowMap,ke.pointShadowMatrix.value=W.state.pointShadowMatrix),G.currentProgram=nt,G.uniformsList=null,nt}function Bn(C){if(C.uniformsList===null){let B=C.currentProgram.getUniforms();C.uniformsList=tr.seqWithValue(B.seq,C.uniforms)}return C.uniformsList}function Ht(C,B){let V=pe.get(C);V.outputColorSpace=B.outputColorSpace,V.batching=B.batching,V.instancing=B.instancing,V.instancingColor=B.instancingColor,V.skinning=B.skinning,V.morphTargets=B.morphTargets,V.morphNormals=B.morphNormals,V.morphColors=B.morphColors,V.morphTargetsCount=B.morphTargetsCount,V.numClippingPlanes=B.numClippingPlanes,V.numIntersection=B.numClipIntersection,V.vertexAlphas=B.vertexAlphas,V.vertexTangents=B.vertexTangents,V.toneMapping=B.toneMapping}function si(C,B,V,G,W){B.isScene!==!0&&(B=ce),M.resetTextureUnits();let we=B.fog,le=G.isMeshStandardMaterial?B.environment:null,Pe=T===null?x.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:Nt,Ge=(G.isMeshStandardMaterial?N:S).get(G.envMap||le),$e=G.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,nt=!!V.attributes.tangent&&(!!G.normalMap||G.anisotropy>0),ke=!!V.morphAttributes.position,_e=!!V.morphAttributes.normal,Ft=!!V.morphAttributes.color,Mt=Vi;G.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Mt=x.toneMapping);let an=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,xt=an!==void 0?an.length:0,je=pe.get(G),ln=m.state.lights;if(oe===!0&&(ve===!0||C!==b)){let Ct=C===b&&G.id===L;Fe.setState(G,C,Ct)}let dt=!1;G.version===je.__version?(je.needsLights&&je.lightsStateVersion!==ln.state.version||je.outputColorSpace!==Pe||W.isBatchedMesh&&je.batching===!1||!W.isBatchedMesh&&je.batching===!0||W.isInstancedMesh&&je.instancing===!1||!W.isInstancedMesh&&je.instancing===!0||W.isSkinnedMesh&&je.skinning===!1||!W.isSkinnedMesh&&je.skinning===!0||W.isInstancedMesh&&je.instancingColor===!0&&W.instanceColor===null||W.isInstancedMesh&&je.instancingColor===!1&&W.instanceColor!==null||je.envMap!==Ge||G.fog===!0&&je.fog!==we||je.numClippingPlanes!==void 0&&(je.numClippingPlanes!==Fe.numPlanes||je.numIntersection!==Fe.numIntersection)||je.vertexAlphas!==$e||je.vertexTangents!==nt||je.morphTargets!==ke||je.morphNormals!==_e||je.morphColors!==Ft||je.toneMapping!==Mt||ne.isWebGL2===!0&&je.morphTargetsCount!==xt)&&(dt=!0):(dt=!0,je.__version=G.version);let At=je.currentProgram;dt===!0&&(At=Cn(G,B,W));let En=!1,jt=!1,wn=!1,St=At.getUniforms(),cn=je.uniforms;if(Y.useProgram(At.program)&&(En=!0,jt=!0,wn=!0),G.id!==L&&(L=G.id,jt=!0),En||b!==C){St.setValue(P,"projectionMatrix",C.projectionMatrix),St.setValue(P,"viewMatrix",C.matrixWorldInverse);let Ct=St.map.cameraPosition;Ct!==void 0&&Ct.setValue(P,te.setFromMatrixPosition(C.matrixWorld)),ne.logarithmicDepthBuffer&&St.setValue(P,"logDepthBufFC",2/(Math.log(C.far+1)/Math.LN2)),(G.isMeshPhongMaterial||G.isMeshToonMaterial||G.isMeshLambertMaterial||G.isMeshBasicMaterial||G.isMeshStandardMaterial||G.isShaderMaterial)&&St.setValue(P,"isOrthographic",C.isOrthographicCamera===!0),b!==C&&(b=C,jt=!0,wn=!0)}if(W.isSkinnedMesh){St.setOptional(P,W,"bindMatrix"),St.setOptional(P,W,"bindMatrixInverse");let Ct=W.skeleton;Ct&&(ne.floatVertexTextures?(Ct.boneTexture===null&&Ct.computeBoneTexture(),St.setValue(P,"boneTexture",Ct.boneTexture,M)):console.warn("THREE.WebGLRenderer: SkinnedMesh can only be used with WebGL 2. With WebGL 1 OES_texture_float and vertex textures support is required."))}W.isBatchedMesh&&(St.setOptional(P,W,"batchingTexture"),St.setValue(P,"batchingTexture",W._matricesTexture,M));let yt=V.morphAttributes;if((yt.position!==void 0||yt.normal!==void 0||yt.color!==void 0&&ne.isWebGL2===!0)&&De.update(W,V,At),(jt||je.receiveShadow!==W.receiveShadow)&&(je.receiveShadow=W.receiveShadow,St.setValue(P,"receiveShadow",W.receiveShadow)),G.isMeshGouraudMaterial&&G.envMap!==null&&(cn.envMap.value=Ge,cn.flipEnvMap.value=Ge.isCubeTexture&&Ge.isRenderTargetTexture===!1?-1:1),jt&&(St.setValue(P,"toneMappingExposure",x.toneMappingExposure),je.needsLights&&Ae(cn,wn),we&&G.fog===!0&&Se.refreshFogUniforms(cn,we),Se.refreshMaterialUniforms(cn,G,ee,H,ge),tr.upload(P,Bn(je),cn,M)),G.isShaderMaterial&&G.uniformsNeedUpdate===!0&&(tr.upload(P,Bn(je),cn,M),G.uniformsNeedUpdate=!1),G.isSpriteMaterial&&St.setValue(P,"center",W.center),St.setValue(P,"modelViewMatrix",W.modelViewMatrix),St.setValue(P,"normalMatrix",W.normalMatrix),St.setValue(P,"modelMatrix",W.matrixWorld),G.isShaderMaterial||G.isRawShaderMaterial){let Ct=G.uniformsGroups;for(let Pn=0,me=Ct.length;Pn<me;Pn++)if(ne.isWebGL2){let Be=Ct[Pn];xe.update(Be,At),xe.bind(Be,At)}else console.warn("THREE.WebGLRenderer: Uniform Buffer Objects can only be used with WebGL 2.")}return At}function Ae(C,B){C.ambientLightColor.needsUpdate=B,C.lightProbe.needsUpdate=B,C.directionalLights.needsUpdate=B,C.directionalLightShadows.needsUpdate=B,C.pointLights.needsUpdate=B,C.pointLightShadows.needsUpdate=B,C.spotLights.needsUpdate=B,C.spotLightShadows.needsUpdate=B,C.rectAreaLights.needsUpdate=B,C.hemisphereLights.needsUpdate=B}function Oe(C){return C.isMeshLambertMaterial||C.isMeshToonMaterial||C.isMeshPhongMaterial||C.isMeshStandardMaterial||C.isShadowMaterial||C.isShaderMaterial&&C.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(C,B,V){pe.get(C.texture).__webglTexture=B,pe.get(C.depthTexture).__webglTexture=V;let G=pe.get(C);G.__hasExternalTextures=!0,G.__hasExternalTextures&&(G.__autoAllocateDepthBuffer=V===void 0,G.__autoAllocateDepthBuffer||Z.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),G.__useRenderToTexture=!1))},this.setRenderTargetFramebuffer=function(C,B){let V=pe.get(C);V.__webglFramebuffer=B,V.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(C,B=0,V=0){T=C,w=B,E=V;let G=!0,W=null,we=!1,le=!1;if(C){let Ge=pe.get(C);Ge.__useDefaultFramebuffer!==void 0?(Y.bindFramebuffer(P.FRAMEBUFFER,null),G=!1):Ge.__webglFramebuffer===void 0?M.setupRenderTarget(C):Ge.__hasExternalTextures&&M.rebindTextures(C,pe.get(C.texture).__webglTexture,pe.get(C.depthTexture).__webglTexture);let $e=C.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(le=!0);let nt=pe.get(C).__webglFramebuffer;C.isWebGLCubeRenderTarget?(Array.isArray(nt[B])?W=nt[B][V]:W=nt[B],we=!0):ne.isWebGL2&&C.samples>0&&M.useMultisampledRTT(C)===!1?W=pe.get(C).__webglMultisampledFramebuffer:Array.isArray(nt)?W=nt[V]:W=nt,A.copy(C.viewport),D.copy(C.scissor),O=C.scissorTest}else A.copy(Q).multiplyScalar(ee).floor(),D.copy(j).multiplyScalar(ee).floor(),O=re;if(Y.bindFramebuffer(P.FRAMEBUFFER,W)&&ne.drawBuffers&&G&&Y.drawBuffers(C,W),Y.viewport(A),Y.scissor(D),Y.setScissorTest(O),we){let Ge=pe.get(C.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+B,Ge.__webglTexture,V)}else if(le){let Ge=pe.get(C.texture),$e=B||0;P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ge.__webglTexture,V||0,$e)}L=-1},this.readRenderTargetPixels=function(C,B,V,G,W,we,le){if(!(C&&C.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Pe=pe.get(C).__webglFramebuffer;if(C.isWebGLCubeRenderTarget&&le!==void 0&&(Pe=Pe[le]),Pe){Y.bindFramebuffer(P.FRAMEBUFFER,Pe);try{let Ge=C.texture,$e=Ge.format,nt=Ge.type;if($e!==dn&&He.convert($e)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_FORMAT)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}let ke=nt===_n&&(Z.has("EXT_color_buffer_half_float")||ne.isWebGL2&&Z.has("EXT_color_buffer_float"));if(nt!==Gi&&He.convert(nt)!==P.getParameter(P.IMPLEMENTATION_COLOR_READ_TYPE)&&!(nt===Jn&&(ne.isWebGL2||Z.has("OES_texture_float")||Z.has("WEBGL_color_buffer_float")))&&!ke){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=C.width-G&&V>=0&&V<=C.height-W&&P.readPixels(B,V,G,W,He.convert($e),He.convert(nt),we)}finally{let Ge=T!==null?pe.get(T).__webglFramebuffer:null;Y.bindFramebuffer(P.FRAMEBUFFER,Ge)}}},this.copyFramebufferToTexture=function(C,B,V=0){let G=Math.pow(2,-V),W=Math.floor(B.image.width*G),we=Math.floor(B.image.height*G);M.setTexture2D(B,0),P.copyTexSubImage2D(P.TEXTURE_2D,V,0,0,C.x,C.y,W,we),Y.unbindTexture()},this.copyTextureToTexture=function(C,B,V,G=0){let W=B.image.width,we=B.image.height,le=He.convert(V.format),Pe=He.convert(V.type);M.setTexture2D(V,0),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,V.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,V.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,V.unpackAlignment),B.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,G,C.x,C.y,W,we,le,Pe,B.image.data):B.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,G,C.x,C.y,B.mipmaps[0].width,B.mipmaps[0].height,le,B.mipmaps[0].data):P.texSubImage2D(P.TEXTURE_2D,G,C.x,C.y,le,Pe,B.image),G===0&&V.generateMipmaps&&P.generateMipmap(P.TEXTURE_2D),Y.unbindTexture()},this.copyTextureToTexture3D=function(C,B,V,G,W=0){if(x.isWebGL1Renderer){console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: can only be used with WebGL2.");return}let we=C.max.x-C.min.x+1,le=C.max.y-C.min.y+1,Pe=C.max.z-C.min.z+1,Ge=He.convert(G.format),$e=He.convert(G.type),nt;if(G.isData3DTexture)M.setTexture3D(G,0),nt=P.TEXTURE_3D;else if(G.isDataArrayTexture||G.isCompressedArrayTexture)M.setTexture2DArray(G,0),nt=P.TEXTURE_2D_ARRAY;else{console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: only supports THREE.DataTexture3D and THREE.DataTexture2DArray.");return}P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,G.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,G.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,G.unpackAlignment);let ke=P.getParameter(P.UNPACK_ROW_LENGTH),_e=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ft=P.getParameter(P.UNPACK_SKIP_PIXELS),Mt=P.getParameter(P.UNPACK_SKIP_ROWS),an=P.getParameter(P.UNPACK_SKIP_IMAGES),xt=V.isCompressedTexture?V.mipmaps[W]:V.image;P.pixelStorei(P.UNPACK_ROW_LENGTH,xt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,xt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,C.min.x),P.pixelStorei(P.UNPACK_SKIP_ROWS,C.min.y),P.pixelStorei(P.UNPACK_SKIP_IMAGES,C.min.z),V.isDataTexture||V.isData3DTexture?P.texSubImage3D(nt,W,B.x,B.y,B.z,we,le,Pe,Ge,$e,xt.data):V.isCompressedArrayTexture?(console.warn("THREE.WebGLRenderer.copyTextureToTexture3D: untested support for compressed srcTexture."),P.compressedTexSubImage3D(nt,W,B.x,B.y,B.z,we,le,Pe,Ge,xt.data)):P.texSubImage3D(nt,W,B.x,B.y,B.z,we,le,Pe,Ge,$e,xt),P.pixelStorei(P.UNPACK_ROW_LENGTH,ke),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,_e),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ft),P.pixelStorei(P.UNPACK_SKIP_ROWS,Mt),P.pixelStorei(P.UNPACK_SKIP_IMAGES,an),W===0&&G.generateMipmaps&&P.generateMipmap(nt),Y.unbindTexture()},this.initTexture=function(C){C.isCubeTexture?M.setTextureCube(C,0):C.isData3DTexture?M.setTexture3D(C,0):C.isDataArrayTexture||C.isCompressedArrayTexture?M.setTexture2DArray(C,0):M.setTexture2D(C,0),Y.unbindTexture()},this.resetState=function(){w=0,E=0,T=null,Y.reset(),ie.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ei}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=e===qc?"display-p3":"srgb",t.unpackColorSpace=pt.workingColorSpace===Ua?"display-p3":"srgb"}get outputEncoding(){return console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace===_t?gs:of}set outputEncoding(e){console.warn("THREE.WebGLRenderer: Property .outputEncoding has been removed. Use .outputColorSpace instead."),this.outputColorSpace=e===gs?_t:Nt}get useLegacyLights(){return console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights}set useLegacyLights(e){console.warn("THREE.WebGLRenderer: The property .useLegacyLights has been deprecated. Migrate your lighting according to the following guide: https://discourse.threejs.org/t/updates-to-lighting-in-three-js-r155/53733."),this._useLegacyLights=e}},gc=class extends jr{};gc.prototype.isWebGL1Renderer=!0;var da=class s{constructor(e,t=1,n=1e3){this.isFog=!0,this.name="",this.color=new We(e),this.near=t,this.far=n}clone(){return new s(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},ur=class extends gt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t}},Jr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Ql,this._updateRange={offset:0,count:-1},this.updateRanges=[],this.version=0,this.uuid=kn()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}get updateRange(){return console.warn("THREE.InterleavedBuffer: updateRange() is deprecated and will be removed in r169. Use addUpdateRange() instead."),this._updateRange}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let i=0,r=this.stride;i<r;i++)this.array[e+i]=t.array[n+i];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=kn()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},xn=new R,Qr=class s{constructor(e,t,n,i=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=i}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyMatrix4(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.applyNormalMatrix(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)xn.fromBufferAttribute(this,t),xn.transformDirection(e),this.setXYZ(t,xn.x,xn.y,xn.z);return this}setX(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=bt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=oi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=oi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=oi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=oi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this}setXYZW(e,t,n,i,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=bt(t,this.array),n=bt(n,this.array),i=bt(i,this.array),r=bt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=i,this.data.array[e+3]=r,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return new it(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new s(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let i=n*this.data.stride+this.offset;for(let r=0;r<this.itemSize;r++)t.push(this.data.array[i+r])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}};var Sd=new R,Ed=new ut,wd=new ut,Ly=new R,Td=new tt,Vo=new R,Vl=new pn,Ad=new tt,Gl=new Fn,fa=class extends Xe{constructor(e,t){super(e,t),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=lh,this.bindMatrix=new tt,this.bindMatrixInverse=new tt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){let e=this.geometry;this.boundingBox===null&&(this.boundingBox=new Tn),this.boundingBox.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingBox.expandByPoint(Vo)}computeBoundingSphere(){let e=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new pn),this.boundingSphere.makeEmpty();let t=e.getAttribute("position");for(let n=0;n<t.count;n++)this.getVertexPosition(n,Vo),this.boundingSphere.expandByPoint(Vo)}copy(e,t){return super.copy(e,t),this.bindMode=e.bindMode,this.bindMatrix.copy(e.bindMatrix),this.bindMatrixInverse.copy(e.bindMatrixInverse),this.skeleton=e.skeleton,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}raycast(e,t){let n=this.material,i=this.matrixWorld;n!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Vl.copy(this.boundingSphere),Vl.applyMatrix4(i),e.ray.intersectsSphere(Vl)!==!1&&(Ad.copy(i).invert(),Gl.copy(e.ray).applyMatrix4(Ad),!(this.boundingBox!==null&&Gl.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(e,t,Gl)))}getVertexPosition(e,t){return super.getVertexPosition(e,t),this.applyBoneTransform(e,t),t}bind(e,t){this.skeleton=e,t===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),t=this.matrixWorld),this.bindMatrix.copy(t),this.bindMatrixInverse.copy(t).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){let e=new ut,t=this.geometry.attributes.skinWeight;for(let n=0,i=t.count;n<i;n++){e.fromBufferAttribute(t,n);let r=1/e.manhattanLength();r!==1/0?e.multiplyScalar(r):e.set(1,0,0,0),t.setXYZW(n,e.x,e.y,e.z,e.w)}}updateMatrixWorld(e){super.updateMatrixWorld(e),this.bindMode===lh?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===am?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(e,t){let n=this.skeleton,i=this.geometry;Ed.fromBufferAttribute(i.attributes.skinIndex,e),wd.fromBufferAttribute(i.attributes.skinWeight,e),Sd.copy(t).applyMatrix4(this.bindMatrix),t.set(0,0,0);for(let r=0;r<4;r++){let o=wd.getComponent(r);if(o!==0){let a=Ed.getComponent(r);Td.multiplyMatrices(n.bones[a].matrixWorld,n.boneInverses[a]),t.addScaledVector(Ly.copy(Sd).applyMatrix4(Td),o)}}return t.applyMatrix4(this.bindMatrixInverse)}boneTransform(e,t){return console.warn("THREE.SkinnedMesh: .boneTransform() was renamed to .applyBoneTransform() in r151."),this.applyBoneTransform(e,t)}},eo=class extends gt{constructor(){super(),this.isBone=!0,this.type="Bone"}},ys=class extends fn{constructor(e=null,t=1,n=1,i,r,o,a,l,c=Jt,u=Jt,h,d){super(null,o,a,l,c,u,i,r,h,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Rd=new tt,Dy=new tt,pa=class s{constructor(e=[],t=[]){this.uuid=kn(),this.bones=e.slice(0),this.boneInverses=t,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){let e=this.bones,t=this.boneInverses;if(this.boneMatrices=new Float32Array(e.length*16),t.length===0)this.calculateInverses();else if(e.length!==t.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let n=0,i=this.bones.length;n<i;n++)this.boneInverses.push(new tt)}}calculateInverses(){this.boneInverses.length=0;for(let e=0,t=this.bones.length;e<t;e++){let n=new tt;this.bones[e]&&n.copy(this.bones[e].matrixWorld).invert(),this.boneInverses.push(n)}}pose(){for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&n.matrixWorld.copy(this.boneInverses[e]).invert()}for(let e=0,t=this.bones.length;e<t;e++){let n=this.bones[e];n&&(n.parent&&n.parent.isBone?(n.matrix.copy(n.parent.matrixWorld).invert(),n.matrix.multiply(n.matrixWorld)):n.matrix.copy(n.matrixWorld),n.matrix.decompose(n.position,n.quaternion,n.scale))}}update(){let e=this.bones,t=this.boneInverses,n=this.boneMatrices,i=this.boneTexture;for(let r=0,o=e.length;r<o;r++){let a=e[r]?e[r].matrixWorld:Dy;Rd.multiplyMatrices(a,t[r]),Rd.toArray(n,r*16)}i!==null&&(i.needsUpdate=!0)}clone(){return new s(this.bones,this.boneInverses)}computeBoneTexture(){let e=Math.sqrt(this.bones.length*4);e=Math.ceil(e/4)*4,e=Math.max(e,4);let t=new Float32Array(e*e*4);t.set(this.boneMatrices);let n=new ys(t,e,e,dn,Jn);return n.needsUpdate=!0,this.boneMatrices=t,this.boneTexture=n,this}getBoneByName(e){for(let t=0,n=this.bones.length;t<n;t++){let i=this.bones[t];if(i.name===e)return i}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(e,t){this.uuid=e.uuid;for(let n=0,i=e.bones.length;n<i;n++){let r=e.bones[n],o=t[r];o===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",r),o=new eo),this.bones.push(o),this.boneInverses.push(new tt().fromArray(e.boneInverses[n]))}return this.init(),this}toJSON(){let e={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};e.uuid=this.uuid;let t=this.bones,n=this.boneInverses;for(let i=0,r=t.length;i<r;i++){let o=t[i];e.bones.push(o.uuid);let a=n[i];e.boneInverses.push(a.toArray())}return e}},Ot=class extends it{constructor(e,t,n,i=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=i}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Ks=new tt,Cd=new tt,Go=[],Pd=new Tn,Ny=new tt,Ur=new Xe,Fr=new pn,Mn=class extends Xe{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Ot(new Float32Array(n*16),16),this.instanceColor=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let i=0;i<n;i++)this.setMatrixAt(i,Ny)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Tn),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Pd.copy(e.boundingBox).applyMatrix4(Ks),this.boundingBox.union(Pd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new pn),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Ks),Fr.copy(e.boundingSphere).applyMatrix4(Ks),this.boundingSphere.union(Fr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}raycast(e,t){let n=this.matrixWorld,i=this.count;if(Ur.geometry=this.geometry,Ur.material=this.material,Ur.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Fr.copy(this.boundingSphere),Fr.applyMatrix4(n),e.ray.intersectsSphere(Fr)!==!1))for(let r=0;r<i;r++){this.getMatrixAt(r,Ks),Cd.multiplyMatrices(n,Ks),Ur.matrixWorld=Cd,Ur.raycast(e,Go);for(let o=0,a=Go.length;o<a;o++){let l=Go[o];l.instanceId=r,l.object=this,t.push(l)}Go.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Ot(new Float32Array(this.instanceMatrix.count*3),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"})}};var Zi=class extends On{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new We(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Id=new R,Ld=new R,Dd=new tt,Wl=new Fn,Wo=new pn,hr=class extends gt{constructor(e=new lt,t=new Zi){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let i=1,r=t.count;i<r;i++)Id.fromBufferAttribute(t,i-1),Ld.fromBufferAttribute(t,i),n[i]=n[i-1],n[i]+=Id.distanceTo(Ld);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Wo.copy(n.boundingSphere),Wo.applyMatrix4(i),Wo.radius+=r,e.ray.intersectsSphere(Wo)===!1)return;Dd.copy(i).invert(),Wl.copy(e.ray).applyMatrix4(Dd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=new R,u=new R,h=new R,d=new R,f=this.isLineSegments?2:1,g=n.index,m=n.attributes.position;if(g!==null){let p=Math.max(0,o.start),y=Math.min(g.count,o.start+o.count);for(let x=p,_=y-1;x<_;x+=f){let w=g.getX(x),E=g.getX(x+1);if(c.fromBufferAttribute(m,w),u.fromBufferAttribute(m,E),Wl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let L=e.ray.origin.distanceTo(d);L<e.near||L>e.far||t.push({distance:L,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}else{let p=Math.max(0,o.start),y=Math.min(m.count,o.start+o.count);for(let x=p,_=y-1;x<_;x+=f){if(c.fromBufferAttribute(m,x),u.fromBufferAttribute(m,x+1),Wl.distanceSqToSegment(c,u,d,h)>l)continue;d.applyMatrix4(this.matrixWorld);let E=e.ray.origin.distanceTo(d);E<e.near||E>e.far||t.push({distance:E,point:h.clone().applyMatrix4(this.matrixWorld),index:x,face:null,faceIndex:null,object:this})}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}},Nd=new R,Ud=new R,_s=class extends hr{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let i=0,r=t.count;i<r;i+=2)Nd.fromBufferAttribute(t,i),Ud.fromBufferAttribute(t,i+1),n[i]=i===0?0:n[i-1],n[i+1]=n[i]+Nd.distanceTo(Ud);e.setAttribute("lineDistance",new Qe(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}},ma=class extends hr{constructor(e,t){super(e,t),this.isLineLoop=!0,this.type="LineLoop"}},to=class extends On{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new We(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Fd=new tt,vc=new Fn,Xo=new pn,qo=new R,Gn=class extends gt{constructor(e=new lt,t=new to){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,i=this.matrixWorld,r=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Xo.copy(n.boundingSphere),Xo.applyMatrix4(i),Xo.radius+=r,e.ray.intersectsSphere(Xo)===!1)return;Fd.copy(i).invert(),vc.copy(e.ray).applyMatrix4(Fd);let a=r/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,h=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),f=Math.min(c.count,o.start+o.count);for(let g=d,v=f;g<v;g++){let m=c.getX(g);qo.fromBufferAttribute(h,m),Od(qo,m,l,i,e,t,this)}}else{let d=Math.max(0,o.start),f=Math.min(h.count,o.start+o.count);for(let g=d,v=f;g<v;g++)qo.fromBufferAttribute(h,g),Od(qo,g,l,i,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let i=t[n[0]];if(i!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,o=i.length;r<o;r++){let a=i[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=r}}}}};function Od(s,e,t,n,i,r,o){let a=vc.distanceSqToPoint(s);if(a<t){let l=new R;vc.closestPointToPoint(s,l),l.applyMatrix4(n);let c=i.ray.origin.distanceTo(l);if(c<i.near||c>i.far)return;r.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,object:o})}}var Wn=class{constructor(){this.type="Curve",this.arcLengthDivisions=200}getPoint(){return console.warn("THREE.Curve: .getPoint() not implemented."),null}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,i=this.getPoint(0),r=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),r+=n.distanceTo(i),t.push(r),i=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t){let n=this.getLengths(),i=0,r=n.length,o;t?o=t:o=e*n[r-1];let a=0,l=r-1,c;for(;a<=l;)if(i=Math.floor(a+(l-a)/2),c=n[i]-o,c<0)a=i+1;else if(c>0)l=i-1;else{l=i;break}if(i=l,n[i]===o)return i/(r-1);let u=n[i],d=n[i+1]-u,f=(o-u)/d;return(i+f)/(r-1)}getTangent(e,t){let i=e-1e-4,r=e+1e-4;i<0&&(i=0),r>1&&(r=1);let o=this.getPoint(i),a=this.getPoint(r),l=t||(o.isVector2?new se:new R);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t){let n=new R,i=[],r=[],o=[],a=new R,l=new tt;for(let f=0;f<=e;f++){let g=f/e;i[f]=this.getTangentAt(g,new R)}r[0]=new R,o[0]=new R;let c=Number.MAX_VALUE,u=Math.abs(i[0].x),h=Math.abs(i[0].y),d=Math.abs(i[0].z);u<=c&&(c=u,n.set(1,0,0)),h<=c&&(c=h,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(i[0],n).normalize(),r[0].crossVectors(i[0],a),o[0].crossVectors(i[0],r[0]);for(let f=1;f<=e;f++){if(r[f]=r[f-1].clone(),o[f]=o[f-1].clone(),a.crossVectors(i[f-1],i[f]),a.length()>Number.EPSILON){a.normalize();let g=Math.acos(Qt(i[f-1].dot(i[f]),-1,1));r[f].applyMatrix4(l.makeRotationAxis(a,g))}o[f].crossVectors(i[f],r[f])}if(t===!0){let f=Math.acos(Qt(r[0].dot(r[e]),-1,1));f/=e,i[0].dot(a.crossVectors(r[0],r[e]))>0&&(f=-f);for(let g=1;g<=e;g++)r[g].applyMatrix4(l.makeRotationAxis(i[g],f*g)),o[g].crossVectors(i[g],r[g])}return{tangents:i,normals:r,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.6,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},no=class extends Wn{constructor(e=0,t=0,n=1,i=1,r=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=i,this.aStartAngle=r,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t){let n=t||new se,i=Math.PI*2,r=this.aEndAngle-this.aStartAngle,o=Math.abs(r)<Number.EPSILON;for(;r<0;)r+=i;for(;r>i;)r-=i;r<Number.EPSILON&&(o?r=0:r=i),this.aClockwise===!0&&!o&&(r===i?r=-i:r=r-i);let a=this.aStartAngle+e*r,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),h=Math.sin(this.aRotation),d=l-this.aX,f=c-this.aY;l=d*u-f*h+this.aX,c=d*h+f*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},xc=class extends no{constructor(e,t,n,i,r,o){super(e,t,n,n,i,r,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Kc(){let s=0,e=0,t=0,n=0;function i(r,o,a,l){s=r,e=a,t=-3*r+3*o-2*a-l,n=2*r-2*o+a+l}return{initCatmullRom:function(r,o,a,l,c){i(o,a,c*(a-r),c*(l-o))},initNonuniformCatmullRom:function(r,o,a,l,c,u,h){let d=(o-r)/c-(a-r)/(c+u)+(a-o)/u,f=(a-o)/u-(l-o)/(u+h)+(l-a)/h;d*=u,f*=u,i(o,a,d,f)},calc:function(r){let o=r*r,a=o*r;return s+e*r+t*o+n*a}}}var Yo=new R,Xl=new Kc,ql=new Kc,Yl=new Kc,yc=class extends Wn{constructor(e=[],t=!1,n="centripetal",i=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=i}getPoint(e,t=new R){let n=t,i=this.points,r=i.length,o=(r-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/r)+1)*r:l===0&&a===r-1&&(a=r-2,l=1);let c,u;this.closed||a>0?c=i[(a-1)%r]:(Yo.subVectors(i[0],i[1]).add(i[0]),c=Yo);let h=i[a%r],d=i[(a+1)%r];if(this.closed||a+2<r?u=i[(a+2)%r]:(Yo.subVectors(i[r-1],i[r-2]).add(i[r-1]),u=Yo),this.curveType==="centripetal"||this.curveType==="chordal"){let f=this.curveType==="chordal"?.5:.25,g=Math.pow(c.distanceToSquared(h),f),v=Math.pow(h.distanceToSquared(d),f),m=Math.pow(d.distanceToSquared(u),f);v<1e-4&&(v=1),g<1e-4&&(g=v),m<1e-4&&(m=v),Xl.initNonuniformCatmullRom(c.x,h.x,d.x,u.x,g,v,m),ql.initNonuniformCatmullRom(c.y,h.y,d.y,u.y,g,v,m),Yl.initNonuniformCatmullRom(c.z,h.z,d.z,u.z,g,v,m)}else this.curveType==="catmullrom"&&(Xl.initCatmullRom(c.x,h.x,d.x,u.x,this.tension),ql.initCatmullRom(c.y,h.y,d.y,u.y,this.tension),Yl.initCatmullRom(c.z,h.z,d.z,u.z,this.tension));return n.set(Xl.calc(l),ql.calc(l),Yl.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new R().fromArray(i))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Bd(s,e,t,n,i){let r=(n-e)*.5,o=(i-t)*.5,a=s*s,l=s*a;return(2*t-2*n+r+o)*l+(-3*t+3*n-2*r-o)*a+r*s+t}function Uy(s,e){let t=1-s;return t*t*e}function Fy(s,e){return 2*(1-s)*s*e}function Oy(s,e){return s*s*e}function Gr(s,e,t,n){return Uy(s,e)+Fy(s,t)+Oy(s,n)}function By(s,e){let t=1-s;return t*t*t*e}function zy(s,e){let t=1-s;return 3*t*t*s*e}function Hy(s,e){return 3*(1-s)*s*s*e}function ky(s,e){return s*s*s*e}function Wr(s,e,t,n,i){return By(s,e)+zy(s,t)+Hy(s,n)+ky(s,i)}var ga=class extends Wn{constructor(e=new se,t=new se,n=new se,i=new se){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,i.x,r.x,o.x,a.x),Wr(e,i.y,r.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Wn{constructor(e=new R,t=new R,n=new R,i=new R){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=i}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2,a=this.v3;return n.set(Wr(e,i.x,r.x,o.x,a.x),Wr(e,i.y,r.y,o.y,a.y),Wr(e,i.z,r.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},va=class extends Wn{constructor(e=new se,t=new se){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new se){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new se){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Wn{constructor(e=new R,t=new R){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new R){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new R){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},xa=class extends Wn{constructor(e=new se,t=new se,n=new se){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new se){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,i.x,r.x,o.x),Gr(e,i.y,r.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},bc=class extends Wn{constructor(e=new R,t=new R,n=new R){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new R){let n=t,i=this.v0,r=this.v1,o=this.v2;return n.set(Gr(e,i.x,r.x,o.x),Gr(e,i.y,r.y,o.y),Gr(e,i.z,r.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ya=class extends Wn{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new se){let n=t,i=this.points,r=(i.length-1)*e,o=Math.floor(r),a=r-o,l=i[o===0?o:o-1],c=i[o],u=i[o>i.length-2?i.length-1:o+1],h=i[o>i.length-3?i.length-1:o+2];return n.set(Bd(a,l.x,c.x,u.x,h.x),Bd(a,l.y,c.y,u.y,h.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let i=this.points[t];e.points.push(i.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let i=e.points[t];this.points.push(new se().fromArray(i))}return this}},Sc=Object.freeze({__proto__:null,ArcCurve:xc,CatmullRomCurve3:yc,CubicBezierCurve:ga,CubicBezierCurve3:_c,EllipseCurve:no,LineCurve:va,LineCurve3:Mc,QuadraticBezierCurve:xa,QuadraticBezierCurve3:bc,SplineCurve:ya}),Ec=class extends Wn{constructor(){super(),this.type="CurvePath",this.curves=[],this.autoClose=!1}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?"LineCurve":"LineCurve3";this.curves.push(new Sc[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),i=this.getCurveLengths(),r=0;for(;r<i.length;){if(i[r]>=n){let o=i[r]-n,a=this.curves[r],l=a.getLength(),c=l===0?0:1-o/l;return a.getPointAt(c,t)}r++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,i=this.curves.length;n<i;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let i=0,r=this.curves;i<r.length;i++){let o=r[i],a=o.isEllipseCurve?e*2:o.isLineCurve||o.isLineCurve3?1:o.isSplineCurve?e*o.points.length:e,l=o.getPoints(a);for(let c=0;c<l.length;c++){let u=l[c];n&&n.equals(u)||(t.push(u),n=u)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(i.clone())}return this.autoClose=e.autoClose,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let i=this.curves[t];e.curves.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let i=e.curves[t];this.curves.push(new Sc[i.type]().fromJSON(i))}return this}},_a=class extends Ec{constructor(e){super(),this.type="Path",this.currentPoint=new se,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new va(this.currentPoint.clone(),new se(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,i){let r=new xa(this.currentPoint.clone(),new se(e,t),new se(n,i));return this.curves.push(r),this.currentPoint.set(n,i),this}bezierCurveTo(e,t,n,i,r,o){let a=new ga(this.currentPoint.clone(),new se(e,t),new se(n,i),new se(r,o));return this.curves.push(a),this.currentPoint.set(r,o),this}splineThru(e){let t=[this.currentPoint.clone()].concat(e),n=new ya(t);return this.curves.push(n),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,i,r,o){let a=this.currentPoint.x,l=this.currentPoint.y;return this.absarc(e+a,t+l,n,i,r,o),this}absarc(e,t,n,i,r,o){return this.absellipse(e,t,n,n,i,r,o),this}ellipse(e,t,n,i,r,o,a,l){let c=this.currentPoint.x,u=this.currentPoint.y;return this.absellipse(e+c,t+u,n,i,r,o,a,l),this}absellipse(e,t,n,i,r,o,a,l){let c=new no(e,t,n,i,r,o,a,l);if(this.curves.length>0){let h=c.getPoint(0);h.equals(this.currentPoint)||this.lineTo(h.x,h.y)}this.curves.push(c);let u=c.getPoint(1);return this.currentPoint.copy(u),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},dr=class s extends lt{constructor(e=[new se(0,-.5),new se(.5,0),new se(0,.5)],t=12,n=0,i=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:i},t=Math.floor(t),i=Qt(i,0,Math.PI*2);let r=[],o=[],a=[],l=[],c=[],u=1/t,h=new R,d=new se,f=new R,g=new R,v=new R,m=0,p=0;for(let y=0;y<=e.length-1;y++)switch(y){case 0:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,v.copy(f),f.normalize(),l.push(f.x,f.y,f.z);break;case e.length-1:l.push(v.x,v.y,v.z);break;default:m=e[y+1].x-e[y].x,p=e[y+1].y-e[y].y,f.x=p*1,f.y=-m,f.z=p*0,g.copy(f),f.x+=v.x,f.y+=v.y,f.z+=v.z,f.normalize(),l.push(f.x,f.y,f.z),v.copy(g)}for(let y=0;y<=t;y++){let x=n+y*u*i,_=Math.sin(x),w=Math.cos(x);for(let E=0;E<=e.length-1;E++){h.x=e[E].x*_,h.y=e[E].y,h.z=e[E].x*w,o.push(h.x,h.y,h.z),d.x=y/t,d.y=E/(e.length-1),a.push(d.x,d.y);let T=l[3*E+0]*_,L=l[3*E+1],b=l[3*E+0]*w;c.push(T,L,b)}}for(let y=0;y<t;y++)for(let x=0;x<e.length-1;x++){let _=x+y*e.length,w=_,E=_+e.length,T=_+e.length+1,L=_+1;r.push(w,E,L),r.push(T,L,E)}this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("uv",new Qe(a,2)),this.setAttribute("normal",new Qe(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.points,e.segments,e.phiStart,e.phiLength)}};var fr=class s extends lt{constructor(e=1,t=32,n=0,i=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:i},t=Math.max(3,t);let r=[],o=[],a=[],l=[],c=new R,u=new se;o.push(0,0,0),a.push(0,0,1),l.push(.5,.5);for(let h=0,d=3;h<=t;h++,d+=3){let f=n+h/t*i;c.x=e*Math.cos(f),c.y=e*Math.sin(f),o.push(c.x,c.y,c.z),a.push(0,0,1),u.x=(o[d]/e+1)/2,u.y=(o[d+1]/e+1)/2,l.push(u.x,u.y)}for(let h=1;h<=t;h++)r.push(h,h+1,0);this.setIndex(r),this.setAttribute("position",new Qe(o,3)),this.setAttribute("normal",new Qe(a,3)),this.setAttribute("uv",new Qe(l,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.segments,e.thetaStart,e.thetaLength)}},Ms=class s extends lt{constructor(e=1,t=1,n=1,i=32,r=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:i,heightSegments:r,openEnded:o,thetaStart:a,thetaLength:l};let c=this;i=Math.floor(i),r=Math.floor(r);let u=[],h=[],d=[],f=[],g=0,v=[],m=n/2,p=0;y(),o===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new Qe(h,3)),this.setAttribute("normal",new Qe(d,3)),this.setAttribute("uv",new Qe(f,2));function y(){let _=new R,w=new R,E=0,T=(t-e)/n;for(let L=0;L<=r;L++){let b=[],A=L/r,D=A*(t-e)+e;for(let O=0;O<=i;O++){let q=O/i,I=q*l+a,F=Math.sin(I),H=Math.cos(I);w.x=D*F,w.y=-A*n+m,w.z=D*H,h.push(w.x,w.y,w.z),_.set(F,T,H).normalize(),d.push(_.x,_.y,_.z),f.push(q,1-A),b.push(g++)}v.push(b)}for(let L=0;L<i;L++)for(let b=0;b<r;b++){let A=v[b][L],D=v[b+1][L],O=v[b+1][L+1],q=v[b][L+1];u.push(A,D,q),u.push(D,O,q),E+=6}c.addGroup(p,E,0),p+=E}function x(_){let w=g,E=new se,T=new R,L=0,b=_===!0?e:t,A=_===!0?1:-1;for(let O=1;O<=i;O++)h.push(0,m*A,0),d.push(0,A,0),f.push(.5,.5),g++;let D=g;for(let O=0;O<=i;O++){let I=O/i*l+a,F=Math.cos(I),H=Math.sin(I);T.x=b*H,T.y=m*A,T.z=b*F,h.push(T.x,T.y,T.z),d.push(0,A,0),E.x=F*.5+.5,E.y=H*.5*A+.5,f.push(E.x,E.y),g++}for(let O=0;O<i;O++){let q=w+O,I=D+O;_===!0?u.push(I,I+1,q):u.push(I+1,I,q),L+=3}c.addGroup(p,L,_===!0?1:2),p+=L}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Ma=class s extends lt{constructor(e=[],t=[],n=1,i=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:n,detail:i};let r=[],o=[];a(i),c(n),u(),this.setAttribute("position",new Qe(r,3)),this.setAttribute("normal",new Qe(r.slice(),3)),this.setAttribute("uv",new Qe(o,2)),i===0?this.computeVertexNormals():this.normalizeNormals();function a(y){let x=new R,_=new R,w=new R;for(let E=0;E<t.length;E+=3)f(t[E+0],x),f(t[E+1],_),f(t[E+2],w),l(x,_,w,y)}function l(y,x,_,w){let E=w+1,T=[];for(let L=0;L<=E;L++){T[L]=[];let b=y.clone().lerp(_,L/E),A=x.clone().lerp(_,L/E),D=E-L;for(let O=0;O<=D;O++)O===0&&L===E?T[L][O]=b:T[L][O]=b.clone().lerp(A,O/D)}for(let L=0;L<E;L++)for(let b=0;b<2*(E-L)-1;b++){let A=Math.floor(b/2);b%2===0?(d(T[L][A+1]),d(T[L+1][A]),d(T[L][A])):(d(T[L][A+1]),d(T[L+1][A+1]),d(T[L+1][A]))}}function c(y){let x=new R;for(let _=0;_<r.length;_+=3)x.x=r[_+0],x.y=r[_+1],x.z=r[_+2],x.normalize().multiplyScalar(y),r[_+0]=x.x,r[_+1]=x.y,r[_+2]=x.z}function u(){let y=new R;for(let x=0;x<r.length;x+=3){y.x=r[x+0],y.y=r[x+1],y.z=r[x+2];let _=m(y)/2/Math.PI+.5,w=p(y)/Math.PI+.5;o.push(_,1-w)}g(),h()}function h(){for(let y=0;y<o.length;y+=6){let x=o[y+0],_=o[y+2],w=o[y+4],E=Math.max(x,_,w),T=Math.min(x,_,w);E>.9&&T<.1&&(x<.2&&(o[y+0]+=1),_<.2&&(o[y+2]+=1),w<.2&&(o[y+4]+=1))}}function d(y){r.push(y.x,y.y,y.z)}function f(y,x){let _=y*3;x.x=e[_+0],x.y=e[_+1],x.z=e[_+2]}function g(){let y=new R,x=new R,_=new R,w=new R,E=new se,T=new se,L=new se;for(let b=0,A=0;b<r.length;b+=9,A+=6){y.set(r[b+0],r[b+1],r[b+2]),x.set(r[b+3],r[b+4],r[b+5]),_.set(r[b+6],r[b+7],r[b+8]),E.set(o[A+0],o[A+1]),T.set(o[A+2],o[A+3]),L.set(o[A+4],o[A+5]),w.copy(y).add(x).add(_).divideScalar(3);let D=m(w);v(E,A+0,y,D),v(T,A+2,x,D),v(L,A+4,_,D)}}function v(y,x,_,w){w<0&&y.x===1&&(o[x]=y.x-1),_.x===0&&_.z===0&&(o[x]=w/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function p(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.vertices,e.indices,e.radius,e.details)}};var bs=class extends _a{constructor(e){super(e),this.uuid=kn(),this.type="Shape",this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,i=this.holes.length;n<i;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(i.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let i=this.holes[t];e.holes.push(i.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let i=e.holes[t];this.holes.push(new _a().fromJSON(i))}return this}},Vy={triangulate:function(s,e,t=2){let n=e&&e.length,i=n?e[0]*t:s.length,r=xf(s,0,i,t,!0),o=[];if(!r||r.next===r.prev)return o;let a,l,c,u,h,d,f;if(n&&(r=Yy(s,e,r,t)),s.length>80*t){a=c=s[0],l=u=s[1];for(let g=t;g<i;g+=t)h=s[g],d=s[g+1],h<a&&(a=h),d<l&&(l=d),h>c&&(c=h),d>u&&(u=d);f=Math.max(c-a,u-l),f=f!==0?32767/f:0}return io(r,o,t,a,l,f,0),o}};function xf(s,e,t,n,i){let r,o;if(i===s_(s,e,t,n)>0)for(r=e;r<t;r+=n)o=zd(r,s[r],s[r+1],o);else for(r=t-n;r>=e;r-=n)o=zd(r,s[r],s[r+1],o);return o&&Oa(o,o.next)&&(ro(o),o=o.next),o}function Ss(s,e){if(!s)return s;e||(e=s);let t=s,n;do if(n=!1,!t.steiner&&(Oa(t,t.next)||Dt(t.prev,t,t.next)===0)){if(ro(t),t=e=t.prev,t===t.next)break;n=!0}else t=t.next;while(n||t!==e);return e}function io(s,e,t,n,i,r,o){if(!s)return;!o&&r&&Jy(s,n,i,r);let a=s,l,c;for(;s.prev!==s.next;){if(l=s.prev,c=s.next,r?Wy(s,n,i,r):Gy(s)){e.push(l.i/t|0),e.push(s.i/t|0),e.push(c.i/t|0),ro(s),s=c.next,a=c.next;continue}if(s=c,s===a){o?o===1?(s=Xy(Ss(s),e,t),io(s,e,t,n,i,r,2)):o===2&&qy(s,e,t,n,i,r):io(Ss(s),e,t,n,i,r,1);break}}}function Gy(s){let e=s.prev,t=s,n=s.next;if(Dt(e,t,n)>=0)return!1;let i=e.x,r=t.x,o=n.x,a=e.y,l=t.y,c=n.y,u=i<r?i<o?i:o:r<o?r:o,h=a<l?a<c?a:c:l<c?l:c,d=i>r?i>o?i:o:r>o?r:o,f=a>l?a>c?a:c:l>c?l:c,g=n.next;for(;g!==e;){if(g.x>=u&&g.x<=d&&g.y>=h&&g.y<=f&&Js(i,a,r,l,o,c,g.x,g.y)&&Dt(g.prev,g,g.next)>=0)return!1;g=g.next}return!0}function Wy(s,e,t,n){let i=s.prev,r=s,o=s.next;if(Dt(i,r,o)>=0)return!1;let a=i.x,l=r.x,c=o.x,u=i.y,h=r.y,d=o.y,f=a<l?a<c?a:c:l<c?l:c,g=u<h?u<d?u:d:h<d?h:d,v=a>l?a>c?a:c:l>c?l:c,m=u>h?u>d?u:d:h>d?h:d,p=wc(f,g,e,t,n),y=wc(v,m,e,t,n),x=s.prevZ,_=s.nextZ;for(;x&&x.z>=p&&_&&_.z<=y;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Js(a,u,l,h,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0||(x=x.prevZ,_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Js(a,u,l,h,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0))return!1;_=_.nextZ}for(;x&&x.z>=p;){if(x.x>=f&&x.x<=v&&x.y>=g&&x.y<=m&&x!==i&&x!==o&&Js(a,u,l,h,c,d,x.x,x.y)&&Dt(x.prev,x,x.next)>=0)return!1;x=x.prevZ}for(;_&&_.z<=y;){if(_.x>=f&&_.x<=v&&_.y>=g&&_.y<=m&&_!==i&&_!==o&&Js(a,u,l,h,c,d,_.x,_.y)&&Dt(_.prev,_,_.next)>=0)return!1;_=_.nextZ}return!0}function Xy(s,e,t){let n=s;do{let i=n.prev,r=n.next.next;!Oa(i,r)&&yf(i,n,n.next,r)&&so(i,r)&&so(r,i)&&(e.push(i.i/t|0),e.push(n.i/t|0),e.push(r.i/t|0),ro(n),ro(n.next),n=s=r),n=n.next}while(n!==s);return Ss(n)}function qy(s,e,t,n,i,r){let o=s;do{let a=o.next.next;for(;a!==o.prev;){if(o.i!==a.i&&t_(o,a)){let l=_f(o,a);o=Ss(o,o.next),l=Ss(l,l.next),io(o,e,t,n,i,r,0),io(l,e,t,n,i,r,0);return}a=a.next}o=o.next}while(o!==s)}function Yy(s,e,t,n){let i=[],r,o,a,l,c;for(r=0,o=e.length;r<o;r++)a=e[r]*n,l=r<o-1?e[r+1]*n:s.length,c=xf(s,a,l,n,!1),c===c.next&&(c.steiner=!0),i.push(e_(c));for(i.sort(Zy),r=0;r<i.length;r++)t=Ky(i[r],t);return t}function Zy(s,e){return s.x-e.x}function Ky(s,e){let t=$y(s,e);if(!t)return e;let n=_f(t,s);return Ss(n,n.next),Ss(t,t.next)}function $y(s,e){let t=e,n=-1/0,i,r=s.x,o=s.y;do{if(o<=t.y&&o>=t.next.y&&t.next.y!==t.y){let d=t.x+(o-t.y)*(t.next.x-t.x)/(t.next.y-t.y);if(d<=r&&d>n&&(n=d,i=t.x<t.next.x?t:t.next,d===r))return i}t=t.next}while(t!==e);if(!i)return null;let a=i,l=i.x,c=i.y,u=1/0,h;t=i;do r>=t.x&&t.x>=l&&r!==t.x&&Js(o<c?r:n,o,l,c,o<c?n:r,o,t.x,t.y)&&(h=Math.abs(o-t.y)/(r-t.x),so(t,s)&&(h<u||h===u&&(t.x>i.x||t.x===i.x&&jy(i,t)))&&(i=t,u=h)),t=t.next;while(t!==a);return i}function jy(s,e){return Dt(s.prev,s,e.prev)<0&&Dt(e.next,s,s.next)<0}function Jy(s,e,t,n){let i=s;do i.z===0&&(i.z=wc(i.x,i.y,e,t,n)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==s);i.prevZ.nextZ=null,i.prevZ=null,Qy(i)}function Qy(s){let e,t,n,i,r,o,a,l,c=1;do{for(t=s,s=null,r=null,o=0;t;){for(o++,n=t,a=0,e=0;e<c&&(a++,n=n.nextZ,!!n);e++);for(l=c;a>0||l>0&&n;)a!==0&&(l===0||!n||t.z<=n.z)?(i=t,t=t.nextZ,a--):(i=n,n=n.nextZ,l--),r?r.nextZ=i:s=i,i.prevZ=r,r=i;t=n}r.nextZ=null,c*=2}while(o>1);return s}function wc(s,e,t,n,i){return s=(s-t)*i|0,e=(e-n)*i|0,s=(s|s<<8)&16711935,s=(s|s<<4)&252645135,s=(s|s<<2)&858993459,s=(s|s<<1)&1431655765,e=(e|e<<8)&16711935,e=(e|e<<4)&252645135,e=(e|e<<2)&858993459,e=(e|e<<1)&1431655765,s|e<<1}function e_(s){let e=s,t=s;do(e.x<t.x||e.x===t.x&&e.y<t.y)&&(t=e),e=e.next;while(e!==s);return t}function Js(s,e,t,n,i,r,o,a){return(i-o)*(e-a)>=(s-o)*(r-a)&&(s-o)*(n-a)>=(t-o)*(e-a)&&(t-o)*(r-a)>=(i-o)*(n-a)}function t_(s,e){return s.next.i!==e.i&&s.prev.i!==e.i&&!n_(s,e)&&(so(s,e)&&so(e,s)&&i_(s,e)&&(Dt(s.prev,s,e.prev)||Dt(s,e.prev,e))||Oa(s,e)&&Dt(s.prev,s,s.next)>0&&Dt(e.prev,e,e.next)>0)}function Dt(s,e,t){return(e.y-s.y)*(t.x-e.x)-(e.x-s.x)*(t.y-e.y)}function Oa(s,e){return s.x===e.x&&s.y===e.y}function yf(s,e,t,n){let i=Ko(Dt(s,e,t)),r=Ko(Dt(s,e,n)),o=Ko(Dt(t,n,s)),a=Ko(Dt(t,n,e));return!!(i!==r&&o!==a||i===0&&Zo(s,t,e)||r===0&&Zo(s,n,e)||o===0&&Zo(t,s,n)||a===0&&Zo(t,e,n))}function Zo(s,e,t){return e.x<=Math.max(s.x,t.x)&&e.x>=Math.min(s.x,t.x)&&e.y<=Math.max(s.y,t.y)&&e.y>=Math.min(s.y,t.y)}function Ko(s){return s>0?1:s<0?-1:0}function n_(s,e){let t=s;do{if(t.i!==s.i&&t.next.i!==s.i&&t.i!==e.i&&t.next.i!==e.i&&yf(t,t.next,s,e))return!0;t=t.next}while(t!==s);return!1}function so(s,e){return Dt(s.prev,s,s.next)<0?Dt(s,e,s.next)>=0&&Dt(s,s.prev,e)>=0:Dt(s,e,s.prev)<0||Dt(s,s.next,e)<0}function i_(s,e){let t=s,n=!1,i=(s.x+e.x)/2,r=(s.y+e.y)/2;do t.y>r!=t.next.y>r&&t.next.y!==t.y&&i<(t.next.x-t.x)*(r-t.y)/(t.next.y-t.y)+t.x&&(n=!n),t=t.next;while(t!==s);return n}function _f(s,e){let t=new Tc(s.i,s.x,s.y),n=new Tc(e.i,e.x,e.y),i=s.next,r=e.prev;return s.next=e,e.prev=s,t.next=i,i.prev=t,n.next=t,t.prev=n,r.next=n,n.prev=r,n}function zd(s,e,t,n){let i=new Tc(s,e,t);return n?(i.next=n.next,i.prev=n,n.next.prev=i,n.next=i):(i.prev=i,i.next=i),i}function ro(s){s.next.prev=s.prev,s.prev.next=s.next,s.prevZ&&(s.prevZ.nextZ=s.nextZ),s.nextZ&&(s.nextZ.prevZ=s.prevZ)}function Tc(s,e,t){this.i=s,this.x=e,this.y=t,this.prev=null,this.next=null,this.z=0,this.prevZ=null,this.nextZ=null,this.steiner=!1}function s_(s,e,t,n){let i=0;for(let r=e,o=t-n;r<t;r+=n)i+=(s[o]-s[r])*(s[r+1]+s[o+1]),o=r;return i}var Wi=class s{static area(e){let t=e.length,n=0;for(let i=t-1,r=0;r<t;i=r++)n+=e[i].x*e[r].y-e[r].x*e[i].y;return n*.5}static isClockWise(e){return s.area(e)<0}static triangulateShape(e,t){let n=[],i=[],r=[];Hd(e),kd(n,e);let o=e.length;t.forEach(Hd);for(let l=0;l<t.length;l++)i.push(o),o+=t[l].length,kd(n,t[l]);let a=Vy.triangulate(n,i);for(let l=0;l<a.length;l+=3)r.push(a.slice(l,l+3));return r}};function Hd(s){let e=s.length;e>2&&s[e-1].equals(s[0])&&s.pop()}function kd(s,e){for(let t=0;t<e.length;t++)s.push(e[t].x),s.push(e[t].y)}var ba=class s extends lt{constructor(e=new bs([new se(.5,.5),new se(-.5,.5),new se(-.5,-.5),new se(.5,-.5)]),t={}){super(),this.type="ExtrudeGeometry",this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,i=[],r=[];for(let a=0,l=e.length;a<l;a++){let c=e[a];o(c)}this.setAttribute("position",new Qe(i,3)),this.setAttribute("uv",new Qe(r,2)),this.computeVertexNormals();function o(a){let l=[],c=t.curveSegments!==void 0?t.curveSegments:12,u=t.steps!==void 0?t.steps:1,h=t.depth!==void 0?t.depth:1,d=t.bevelEnabled!==void 0?t.bevelEnabled:!0,f=t.bevelThickness!==void 0?t.bevelThickness:.2,g=t.bevelSize!==void 0?t.bevelSize:f-.1,v=t.bevelOffset!==void 0?t.bevelOffset:0,m=t.bevelSegments!==void 0?t.bevelSegments:3,p=t.extrudePath,y=t.UVGenerator!==void 0?t.UVGenerator:r_,x,_=!1,w,E,T,L;p&&(x=p.getSpacedPoints(u),_=!0,d=!1,w=p.computeFrenetFrames(u,!1),E=new R,T=new R,L=new R),d||(m=0,f=0,g=0,v=0);let b=a.extractPoints(c),A=b.shape,D=b.holes;if(!Wi.isClockWise(A)){A=A.reverse();for(let P=0,ae=D.length;P<ae;P++){let Z=D[P];Wi.isClockWise(Z)&&(D[P]=Z.reverse())}}let q=Wi.triangulateShape(A,D),I=A;for(let P=0,ae=D.length;P<ae;P++){let Z=D[P];A=A.concat(Z)}function F(P,ae,Z){return ae||console.error("THREE.ExtrudeGeometry: vec does not exist"),P.clone().addScaledVector(ae,Z)}let H=A.length,ee=q.length;function k(P,ae,Z){let ne,Y,he,pe=P.x-ae.x,M=P.y-ae.y,S=Z.x-P.x,N=Z.y-P.y,K=pe*pe+M*M,$=pe*N-M*S;if(Math.abs($)>Number.EPSILON){let J=Math.sqrt(K),Ie=Math.sqrt(S*S+N*N),Se=ae.x-M/J,Re=ae.y+pe/J,Ue=Z.x-N/Ie,Fe=Z.y+S/Ie,de=((Ue-Se)*N-(Fe-Re)*S)/(pe*N-M*S);ne=Se+pe*de-P.x,Y=Re+M*de-P.y;let Ze=ne*ne+Y*Y;if(Ze<=2)return new se(ne,Y);he=Math.sqrt(Ze/2)}else{let J=!1;pe>Number.EPSILON?S>Number.EPSILON&&(J=!0):pe<-Number.EPSILON?S<-Number.EPSILON&&(J=!0):Math.sign(M)===Math.sign(N)&&(J=!0),J?(ne=-M,Y=pe,he=Math.sqrt(K)):(ne=pe,Y=M,he=Math.sqrt(K/2))}return new se(ne/he,Y/he)}let z=[];for(let P=0,ae=I.length,Z=ae-1,ne=P+1;P<ae;P++,Z++,ne++)Z===ae&&(Z=0),ne===ae&&(ne=0),z[P]=k(I[P],I[Z],I[ne]);let Q=[],j,re=z.concat();for(let P=0,ae=D.length;P<ae;P++){let Z=D[P];j=[];for(let ne=0,Y=Z.length,he=Y-1,pe=ne+1;ne<Y;ne++,he++,pe++)he===Y&&(he=0),pe===Y&&(pe=0),j[ne]=k(Z[ne],Z[he],Z[pe]);Q.push(j),re=re.concat(j)}for(let P=0;P<m;P++){let ae=P/m,Z=f*Math.cos(ae*Math.PI/2),ne=g*Math.sin(ae*Math.PI/2)+v;for(let Y=0,he=I.length;Y<he;Y++){let pe=F(I[Y],z[Y],ne);Me(pe.x,pe.y,-Z)}for(let Y=0,he=D.length;Y<he;Y++){let pe=D[Y];j=Q[Y];for(let M=0,S=pe.length;M<S;M++){let N=F(pe[M],j[M],ne);Me(N.x,N.y,-Z)}}}let X=g+v;for(let P=0;P<H;P++){let ae=d?F(A[P],re[P],X):A[P];_?(T.copy(w.normals[0]).multiplyScalar(ae.x),E.copy(w.binormals[0]).multiplyScalar(ae.y),L.copy(x[0]).add(T).add(E),Me(L.x,L.y,L.z)):Me(ae.x,ae.y,0)}for(let P=1;P<=u;P++)for(let ae=0;ae<H;ae++){let Z=d?F(A[ae],re[ae],X):A[ae];_?(T.copy(w.normals[P]).multiplyScalar(Z.x),E.copy(w.binormals[P]).multiplyScalar(Z.y),L.copy(x[P]).add(T).add(E),Me(L.x,L.y,L.z)):Me(Z.x,Z.y,h/u*P)}for(let P=m-1;P>=0;P--){let ae=P/m,Z=f*Math.cos(ae*Math.PI/2),ne=g*Math.sin(ae*Math.PI/2)+v;for(let Y=0,he=I.length;Y<he;Y++){let pe=F(I[Y],z[Y],ne);Me(pe.x,pe.y,h+Z)}for(let Y=0,he=D.length;Y<he;Y++){let pe=D[Y];j=Q[Y];for(let M=0,S=pe.length;M<S;M++){let N=F(pe[M],j[M],ne);_?Me(N.x,N.y+x[u-1].y,x[u-1].x+Z):Me(N.x,N.y,h+Z)}}}oe(),ve();function oe(){let P=i.length/3;if(d){let ae=0,Z=H*ae;for(let ne=0;ne<ee;ne++){let Y=q[ne];be(Y[2]+Z,Y[1]+Z,Y[0]+Z)}ae=u+m*2,Z=H*ae;for(let ne=0;ne<ee;ne++){let Y=q[ne];be(Y[0]+Z,Y[1]+Z,Y[2]+Z)}}else{for(let ae=0;ae<ee;ae++){let Z=q[ae];be(Z[2],Z[1],Z[0])}for(let ae=0;ae<ee;ae++){let Z=q[ae];be(Z[0]+H*u,Z[1]+H*u,Z[2]+H*u)}}n.addGroup(P,i.length/3-P,0)}function ve(){let P=i.length/3,ae=0;ge(I,ae),ae+=I.length;for(let Z=0,ne=D.length;Z<ne;Z++){let Y=D[Z];ge(Y,ae),ae+=Y.length}n.addGroup(P,i.length/3-P,1)}function ge(P,ae){let Z=P.length;for(;--Z>=0;){let ne=Z,Y=Z-1;Y<0&&(Y=P.length-1);for(let he=0,pe=u+m*2;he<pe;he++){let M=H*he,S=H*(he+1),N=ae+ne+M,K=ae+Y+M,$=ae+Y+S,J=ae+ne+S;te(N,K,$,J)}}}function Me(P,ae,Z){l.push(P),l.push(ae),l.push(Z)}function be(P,ae,Z){ce(P),ce(ae),ce(Z);let ne=i.length/3,Y=y.generateTopUV(n,i,ne-3,ne-2,ne-1);Ee(Y[0]),Ee(Y[1]),Ee(Y[2])}function te(P,ae,Z,ne){ce(P),ce(ae),ce(ne),ce(ae),ce(Z),ce(ne);let Y=i.length/3,he=y.generateSideWallUV(n,i,Y-6,Y-3,Y-2,Y-1);Ee(he[0]),Ee(he[1]),Ee(he[3]),Ee(he[1]),Ee(he[2]),Ee(he[3])}function ce(P){i.push(l[P*3+0]),i.push(l[P*3+1]),i.push(l[P*3+2])}function Ee(P){r.push(P.x),r.push(P.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes,n=this.parameters.options;return o_(t,n,e)}static fromJSON(e,t){let n=[];for(let r=0,o=e.shapes.length;r<o;r++){let a=t[e.shapes[r]];n.push(a)}let i=e.options.extrudePath;return i!==void 0&&(e.options.extrudePath=new Sc[i.type]().fromJSON(i)),new s(n,e.options)}},r_={generateTopUV:function(s,e,t,n,i){let r=e[t*3],o=e[t*3+1],a=e[n*3],l=e[n*3+1],c=e[i*3],u=e[i*3+1];return[new se(r,o),new se(a,l),new se(c,u)]},generateSideWallUV:function(s,e,t,n,i,r){let o=e[t*3],a=e[t*3+1],l=e[t*3+2],c=e[n*3],u=e[n*3+1],h=e[n*3+2],d=e[i*3],f=e[i*3+1],g=e[i*3+2],v=e[r*3],m=e[r*3+1],p=e[r*3+2];return Math.abs(a-u)<Math.abs(o-c)?[new se(o,1-l),new se(c,1-h),new se(d,1-g),new se(v,1-p)]:[new se(a,1-l),new se(u,1-h),new se(f,1-g),new se(m,1-p)]}};function o_(s,e,t){if(t.shapes=[],Array.isArray(s))for(let n=0,i=s.length;n<i;n++){let r=s[n];t.shapes.push(r.uuid)}else t.shapes.push(s.uuid);return t.options=Object.assign({},e),e.extrudePath!==void 0&&(t.options.extrudePath=e.extrudePath.toJSON()),t}var pr=class s extends Ma{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,i=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(i,r,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}};var Sa=class s extends lt{constructor(e=new bs([new se(0,.5),new se(-.5,-.5),new se(.5,-.5)]),t=12){super(),this.type="ShapeGeometry",this.parameters={shapes:e,curveSegments:t};let n=[],i=[],r=[],o=[],a=0,l=0;if(Array.isArray(e)===!1)c(e);else for(let u=0;u<e.length;u++)c(e[u]),this.addGroup(a,l,u),a+=l,l=0;this.setIndex(n),this.setAttribute("position",new Qe(i,3)),this.setAttribute("normal",new Qe(r,3)),this.setAttribute("uv",new Qe(o,2));function c(u){let h=i.length/3,d=u.extractPoints(t),f=d.shape,g=d.holes;Wi.isClockWise(f)===!1&&(f=f.reverse());for(let m=0,p=g.length;m<p;m++){let y=g[m];Wi.isClockWise(y)===!0&&(g[m]=y.reverse())}let v=Wi.triangulateShape(f,g);for(let m=0,p=g.length;m<p;m++){let y=g[m];f=f.concat(y)}for(let m=0,p=f.length;m<p;m++){let y=f[m];i.push(y.x,y.y,0),r.push(0,0,1),o.push(y.x,y.y)}for(let m=0,p=v.length;m<p;m++){let y=v[m],x=y[0]+h,_=y[1]+h,w=y[2]+h;n.push(x,_,w),l+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON(),t=this.parameters.shapes;return a_(t,e)}static fromJSON(e,t){let n=[];for(let i=0,r=e.shapes.length;i<r;i++){let o=t[e.shapes[i]];n.push(o)}return new s(n,e.curveSegments)}};function a_(s,e){if(e.shapes=[],Array.isArray(s))for(let t=0,n=s.length;t<n;t++){let i=s[t];e.shapes.push(i.uuid)}else e.shapes.push(s.uuid);return e}var Ea=class s extends lt{constructor(e=1,t=32,n=16,i=0,r=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:i,phiLength:r,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],h=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let y=[],x=p/n,_=0;p===0&&o===0?_=.5/t:p===n&&l===Math.PI&&(_=-.5/t);for(let w=0;w<=t;w++){let E=w/t;h.x=-e*Math.cos(i+E*r)*Math.sin(o+x*a),h.y=e*Math.cos(o+x*a),h.z=e*Math.sin(i+E*r)*Math.sin(o+x*a),g.push(h.x,h.y,h.z),d.copy(h).normalize(),v.push(d.x,d.y,d.z),m.push(E+_,1-x),y.push(c++)}u.push(y)}for(let p=0;p<n;p++)for(let y=0;y<t;y++){let x=u[p][y+1],_=u[p][y],w=u[p+1][y],E=u[p+1][y+1];(p!==0||o>0)&&f.push(x,_,E),(p!==n-1||l<Math.PI)&&f.push(_,w,E)}this.setIndex(f),this.setAttribute("position",new Qe(g,3)),this.setAttribute("normal",new Qe(v,3)),this.setAttribute("uv",new Qe(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}},wa=class s extends Ma{constructor(e=1,t=0){let n=[1,1,1,-1,-1,1,-1,1,-1,1,-1,-1],i=[2,1,0,0,3,2,1,3,0,2,3,1];super(n,i,e,t),this.type="TetrahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new s(e.radius,e.detail)}},Es=class s extends lt{constructor(e=1,t=.4,n=12,i=48,r=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:i,arc:r},n=Math.floor(n),i=Math.floor(i);let o=[],a=[],l=[],c=[],u=new R,h=new R,d=new R;for(let f=0;f<=n;f++)for(let g=0;g<=i;g++){let v=g/i*r,m=f/n*Math.PI*2;h.x=(e+t*Math.cos(m))*Math.cos(v),h.y=(e+t*Math.cos(m))*Math.sin(v),h.z=t*Math.sin(m),a.push(h.x,h.y,h.z),u.x=e*Math.cos(v),u.y=e*Math.sin(v),d.subVectors(h,u).normalize(),l.push(d.x,d.y,d.z),c.push(g/i),c.push(f/n)}for(let f=1;f<=n;f++)for(let g=1;g<=i;g++){let v=(i+1)*f+g-1,m=(i+1)*(f-1)+g-1,p=(i+1)*(f-1)+g,y=(i+1)*f+g;o.push(v,m,y),o.push(m,p,y)}this.setIndex(o),this.setAttribute("position",new Qe(a,3)),this.setAttribute("normal",new Qe(l,3)),this.setAttribute("uv",new Qe(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new s(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ta=class extends rt{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}},Zt=class extends On{constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.type="MeshStandardMaterial",this.color=new We(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new We(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=af,this.normalScale=new se(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Kt=class extends Zt{constructor(e){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new se(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Qt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(t){this.ior=(1+.4*t)/(1-.4*t)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new We(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new We(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new We(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(e)}get anisotropy(){return this._anisotropy}set anisotropy(e){this._anisotropy>0!=e>0&&this.version++,this._anisotropy=e}get clearcoat(){return this._clearcoat}set clearcoat(e){this._clearcoat>0!=e>0&&this.version++,this._clearcoat=e}get iridescence(){return this._iridescence}set iridescence(e){this._iridescence>0!=e>0&&this.version++,this._iridescence=e}get sheen(){return this._sheen}set sheen(e){this._sheen>0!=e>0&&this.version++,this._sheen=e}get transmission(){return this._transmission}set transmission(e){this._transmission>0!=e>0&&this.version++,this._transmission=e}copy(e){return super.copy(e),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=e.anisotropy,this.anisotropyRotation=e.anisotropyRotation,this.anisotropyMap=e.anisotropyMap,this.clearcoat=e.clearcoat,this.clearcoatMap=e.clearcoatMap,this.clearcoatRoughness=e.clearcoatRoughness,this.clearcoatRoughnessMap=e.clearcoatRoughnessMap,this.clearcoatNormalMap=e.clearcoatNormalMap,this.clearcoatNormalScale.copy(e.clearcoatNormalScale),this.ior=e.ior,this.iridescence=e.iridescence,this.iridescenceMap=e.iridescenceMap,this.iridescenceIOR=e.iridescenceIOR,this.iridescenceThicknessRange=[...e.iridescenceThicknessRange],this.iridescenceThicknessMap=e.iridescenceThicknessMap,this.sheen=e.sheen,this.sheenColor.copy(e.sheenColor),this.sheenColorMap=e.sheenColorMap,this.sheenRoughness=e.sheenRoughness,this.sheenRoughnessMap=e.sheenRoughnessMap,this.transmission=e.transmission,this.transmissionMap=e.transmissionMap,this.thickness=e.thickness,this.thicknessMap=e.thicknessMap,this.attenuationDistance=e.attenuationDistance,this.attenuationColor.copy(e.attenuationColor),this.specularIntensity=e.specularIntensity,this.specularIntensityMap=e.specularIntensityMap,this.specularColor.copy(e.specularColor),this.specularColorMap=e.specularColorMap,this}};function $o(s,e,t){return!s||!t&&s.constructor===e?s:typeof e.BYTES_PER_ELEMENT=="number"?new e(s):Array.prototype.slice.call(s)}function l_(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function c_(s){function e(i,r){return s[i]-s[r]}let t=s.length,n=new Array(t);for(let i=0;i!==t;++i)n[i]=i;return n.sort(e),n}function Vd(s,e,t){let n=s.length,i=new s.constructor(n);for(let r=0,o=0;o!==n;++r){let a=t[r]*e;for(let l=0;l!==e;++l)i[o++]=s[a+l]}return i}function Mf(s,e,t,n){let i=1,r=s[0];for(;r!==void 0&&r[n]===void 0;)r=s[i++];if(r===void 0)return;let o=r[n];if(o!==void 0)if(Array.isArray(o))do o=r[n],o!==void 0&&(e.push(r.time),t.push.apply(t,o)),r=s[i++];while(r!==void 0);else if(o.toArray!==void 0)do o=r[n],o!==void 0&&(e.push(r.time),o.toArray(t,t.length)),r=s[i++];while(r!==void 0);else do o=r[n],o!==void 0&&(e.push(r.time),t.push(o)),r=s[i++];while(r!==void 0)}var Ki=class{constructor(e,t,n,i){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=i!==void 0?i:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,i=t[n],r=t[n-1];n:{e:{let o;t:{i:if(!(e<i)){for(let a=n+2;;){if(i===void 0){if(e<r)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(r=i,i=t[++n],e<i)break e}o=t.length;break t}if(!(e>=r)){let a=t[1];e<a&&(n=2,r=a);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(i=r,r=t[--n-1],e>=r)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(i=t[n],r=t[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,i)}return this.interpolate_(n,r,e,i)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i;for(let o=0;o!==i;++o)t[o]=n[r+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ac=class extends Ki{constructor(e,t,n,i){super(e,t,n,i),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Nh,endingEnd:Nh}}intervalChanged_(e,t,n){let i=this.parameterPositions,r=e-2,o=e+1,a=i[r],l=i[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uh:r=e,a=2*t-n;break;case Fh:r=i.length-2,a=t+i[r]-i[r+1];break;default:r=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uh:o=e,l=2*n-t;break;case Fh:o=1,l=n+i[1]-i[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=r*u,this._offsetNext=o*u}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,h=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-t)/(i-t),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,y=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,x=(-1-f)*m+(1.5+f)*v+.5*g,_=f*m-f*v;for(let w=0;w!==a;++w)r[w]=p*o[u+w]+y*o[c+w]+x*o[l+w]+_*o[h+w];return r}},Rc=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(i-t),h=1-u;for(let d=0;d!==a;++d)r[d]=o[c+d]*h+o[l+d]*u;return r}},Cc=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e){return this.copySampleValue_(e-1)}},Xn=class{constructor(e,t,n,i){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=$o(t,this.TimeBufferType),this.values=$o(n,this.ValueBufferType),this.setInterpolation(i||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:$o(e.times,Array),values:$o(e.values,Array)};let i=e.getInterpolation();i!==e.DefaultInterpolation&&(n.interpolation=i)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ac(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case rr:t=this.InterpolantFactoryMethodDiscrete;break;case xs:t=this.InterpolantFactoryMethodLinear;break;case yl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return rr;case this.InterpolantFactoryMethodLinear:return xs;case this.InterpolantFactoryMethodSmooth:return yl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,i=t.length;n!==i;++n)t[n]*=e}return this}trim(e,t){let n=this.times,i=n.length,r=0,o=i-1;for(;r!==i&&n[r]<e;)++r;for(;o!==-1&&n[o]>t;)--o;if(++o,r!==0||o!==i){r>=o&&(o=Math.max(o,1),r=o-1);let a=this.getValueSize();this.times=n.slice(r,o),this.values=this.values.slice(r*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,i=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==r;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(i!==void 0&&l_(i))for(let a=0,l=i.length;a!==l;++a){let c=i[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),i=this.getInterpolation()===yl,r=e.length-1,o=1;for(let a=1;a<r;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(i)l=!0;else{let h=a*n,d=h-n,f=h+n;for(let g=0;g!==n;++g){let v=t[h+g];if(v!==t[d+g]||v!==t[f+g]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let h=a*n,d=o*n;for(let f=0;f!==n;++f)t[d+f]=t[h+f]}++o}}if(r>0){e[o]=e[r];for(let a=r*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,i=new n(this.name,e,t);return i.createInterpolant=this.createInterpolant,i}};Xn.prototype.TimeBufferType=Float32Array;Xn.prototype.ValueBufferType=Float32Array;Xn.prototype.DefaultInterpolation=xs;var $i=class extends Xn{};$i.prototype.ValueTypeName="bool";$i.prototype.ValueBufferType=Array;$i.prototype.DefaultInterpolation=rr;$i.prototype.InterpolantFactoryMethodLinear=void 0;$i.prototype.InterpolantFactoryMethodSmooth=void 0;var Aa=class extends Xn{};Aa.prototype.ValueTypeName="color";var Ti=class extends Xn{};Ti.prototype.ValueTypeName="number";var Pc=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(i-t),c=e*a;for(let u=c+a;c!==u;c+=4)Un.slerpFlat(r,0,o,c-a,o,c,l);return r}},ci=class extends Xn{InterpolantFactoryMethodLinear(e){return new Pc(this.times,this.values,this.getValueSize(),e)}};ci.prototype.ValueTypeName="quaternion";ci.prototype.DefaultInterpolation=xs;ci.prototype.InterpolantFactoryMethodSmooth=void 0;var ji=class extends Xn{};ji.prototype.ValueTypeName="string";ji.prototype.ValueBufferType=Array;ji.prototype.DefaultInterpolation=rr;ji.prototype.InterpolantFactoryMethodLinear=void 0;ji.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends Xn{};Ai.prototype.ValueTypeName="vector";var Ra=class{constructor(e,t=-1,n,i=gm){this.name=e,this.tracks=n,this.duration=t,this.blendMode=i,this.uuid=kn(),this.duration<0&&this.resetDuration()}static parse(e){let t=[],n=e.tracks,i=1/(e.fps||1);for(let o=0,a=n.length;o!==a;++o)t.push(h_(n[o]).scale(i));let r=new this(e.name,e.duration,t,e.blendMode);return r.uuid=e.uuid,r}static toJSON(e){let t=[],n=e.tracks,i={name:e.name,duration:e.duration,tracks:t,uuid:e.uuid,blendMode:e.blendMode};for(let r=0,o=n.length;r!==o;++r)t.push(Xn.toJSON(n[r]));return i}static CreateFromMorphTargetSequence(e,t,n,i){let r=t.length,o=[];for(let a=0;a<r;a++){let l=[],c=[];l.push((a+r-1)%r,a,(a+1)%r),c.push(0,1,0);let u=c_(l);l=Vd(l,1,u),c=Vd(c,1,u),!i&&l[0]===0&&(l.push(r),c.push(c[0])),o.push(new Ti(".morphTargetInfluences["+t[a].name+"]",l,c).scale(1/n))}return new this(e,-1,o)}static findByName(e,t){let n=e;if(!Array.isArray(e)){let i=e;n=i.geometry&&i.geometry.animations||i.animations}for(let i=0;i<n.length;i++)if(n[i].name===t)return n[i];return null}static CreateClipsFromMorphTargetSequences(e,t,n){let i={},r=/^([\w-]*?)([\d]+)$/;for(let a=0,l=e.length;a<l;a++){let c=e[a],u=c.name.match(r);if(u&&u.length>1){let h=u[1],d=i[h];d||(i[h]=d=[]),d.push(c)}}let o=[];for(let a in i)o.push(this.CreateFromMorphTargetSequence(a,i[a],t,n));return o}static parseAnimation(e,t){if(!e)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;let n=function(h,d,f,g,v){if(f.length!==0){let m=[],p=[];Mf(f,m,p,g),m.length!==0&&v.push(new h(d,m,p))}},i=[],r=e.name||"default",o=e.fps||30,a=e.blendMode,l=e.length||-1,c=e.hierarchy||[];for(let h=0;h<c.length;h++){let d=c[h].keys;if(!(!d||d.length===0))if(d[0].morphTargets){let f={},g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(let v in f){let m=[],p=[];for(let y=0;y!==d[g].morphTargets.length;++y){let x=d[g];m.push(x.time),p.push(x.morphTarget===v?1:0)}i.push(new Ti(".morphTargetInfluence["+v+"]",m,p))}l=f.length*o}else{let f=".bones["+t[h].name+"]";n(Ai,f+".position",d,"pos",i),n(ci,f+".quaternion",d,"rot",i),n(Ai,f+".scale",d,"scl",i)}}return i.length===0?null:new this(r,l,i,a)}resetDuration(){let e=this.tracks,t=0;for(let n=0,i=e.length;n!==i;++n){let r=this.tracks[n];t=Math.max(t,r.times[r.times.length-1])}return this.duration=t,this}trim(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].trim(0,this.duration);return this}validate(){let e=!0;for(let t=0;t<this.tracks.length;t++)e=e&&this.tracks[t].validate();return e}optimize(){for(let e=0;e<this.tracks.length;e++)this.tracks[e].optimize();return this}clone(){let e=[];for(let t=0;t<this.tracks.length;t++)e.push(this.tracks[t].clone());return new this.constructor(this.name,this.duration,e,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}};function u_(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return Ti;case"vector":case"vector2":case"vector3":case"vector4":return Ai;case"color":return Aa;case"quaternion":return ci;case"bool":case"boolean":return $i;case"string":return ji}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function h_(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");let e=u_(s.type);if(s.times===void 0){let t=[],n=[];Mf(s.keys,t,n,"value"),s.times=t,s.values=n}return e.parse!==void 0?e.parse(s):new e(s.name,s.times,s.values,s.interpolation)}var ki={enabled:!1,files:{},add:function(s,e){this.enabled!==!1&&(this.files[s]=e)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}},oo=class{constructor(e,t,n){let i=this,r=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.itemStart=function(u){a++,r===!1&&i.onStart!==void 0&&i.onStart(u,o,a),r=!0},this.itemEnd=function(u){o++,i.onProgress!==void 0&&i.onProgress(u,o,a),o===a&&(r=!1,i.onLoad!==void 0&&i.onLoad())},this.itemError=function(u){i.onError!==void 0&&i.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,h){return c.push(u,h),this},this.removeHandler=function(u){let h=c.indexOf(u);return h!==-1&&c.splice(h,2),this},this.getHandler=function(u){for(let h=0,d=c.length;h<d;h+=2){let f=c[h],g=c[h+1];if(f.global&&(f.lastIndex=0),f.test(u))return g}return null}}},d_=new oo,Qn=class{constructor(e){this.manager=e!==void 0?e:d_,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(i,r){n.load(e,i,t,r)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}};Qn.DEFAULT_MATERIAL_NAME="__DEFAULT";var bi={},Ic=class extends Error{constructor(e,t){super(e),this.response=t}},Ji=class extends Qn{constructor(e){super(e)}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=ki.get(e);if(r!==void 0)return this.manager.itemStart(e),setTimeout(()=>{t&&t(r),this.manager.itemEnd(e)},0),r;if(bi[e]!==void 0){bi[e].push({onLoad:t,onProgress:n,onError:i});return}bi[e]=[],bi[e].push({onLoad:t,onProgress:n,onError:i});let o=new Request(e,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),a=this.mimeType,l=this.responseType;fetch(o).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;let u=bi[e],h=c.body.getReader(),d=c.headers.get("Content-Length")||c.headers.get("X-File-Size"),f=d?parseInt(d):0,g=f!==0,v=0,m=new ReadableStream({start(p){y();function y(){h.read().then(({done:x,value:_})=>{if(x)p.close();else{v+=_.byteLength;let w=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,T=u.length;E<T;E++){let L=u[E];L.onProgress&&L.onProgress(w)}p.enqueue(_),y()}})}}});return new Response(m)}else throw new Ic(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(u=>new DOMParser().parseFromString(u,a));case"json":return c.json();default:if(a===void 0)return c.text();{let h=/charset="?([^;"\s]*)"?/i.exec(a),d=h&&h[1]?h[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{ki.add(e,c);let u=bi[e];delete bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onLoad&&f.onLoad(c)}}).catch(c=>{let u=bi[e];if(u===void 0)throw this.manager.itemError(e),c;delete bi[e];for(let h=0,d=u.length;h<d;h++){let f=u[h];f.onError&&f.onError(c)}this.manager.itemError(e)}).finally(()=>{this.manager.itemEnd(e)}),this.manager.itemStart(e)}setResponseType(e){return this.responseType=e,this}setMimeType(e){return this.mimeType=e,this}};var Lc=class extends Qn{constructor(e){super(e)}load(e,t,n,i){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(e);if(o!==void 0)return r.manager.itemStart(e),setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o;let a=Yr("img");function l(){u(),ki.add(e,this),t&&t(this),r.manager.itemEnd(e)}function c(h){u(),i&&i(h),r.manager.itemError(e),r.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),r.manager.itemStart(e),a.src=e,a}};var mr=class extends Qn{constructor(e){super(e)}load(e,t,n,i){let r=new fn,o=new Lc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){r.image=a,r.needsUpdate=!0,t!==void 0&&t(r)},n,i),r}},gr=class extends gt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new We(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),t}},Ca=class extends gr{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new We(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Zl=new tt,Gd=new R,Wd=new R,ao=class{constructor(e){this.camera=e,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new se(512,512),this.map=null,this.mapPass=null,this.matrix=new tt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Kr,this._frameExtents=new se(1,1),this._viewportCount=1,this._viewports=[new ut(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Gd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Gd),Wd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Wd),t.updateMatrixWorld(),Zl.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Zl),n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Zl)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Dc=class extends ao{constructor(){super(new zt(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(e){let t=this.camera,n=or*2*e.angle*this.focus,i=this.mapSize.width/this.mapSize.height,r=e.distance||t.far;(n!==t.fov||i!==t.aspect||r!==t.far)&&(t.fov=n,t.aspect=i,t.far=r,t.updateProjectionMatrix()),super.updateMatrices(e)}copy(e){return super.copy(e),this.focus=e.focus,this}},vr=class extends gr{constructor(e,t,n=0,i=Math.PI/3,r=0,o=2){super(e,t),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.distance=n,this.angle=i,this.penumbra=r,this.decay=o,this.map=null,this.shadow=new Dc}get power(){return this.intensity*Math.PI}set power(e){this.intensity=e/Math.PI}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.angle=e.angle,this.penumbra=e.penumbra,this.decay=e.decay,this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}},Xd=new tt,Or=new R,Kl=new R,Nc=class extends ao{constructor(){super(new zt(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new se(4,2),this._viewportCount=6,this._viewports=[new ut(2,1,1,1),new ut(0,1,1,1),new ut(3,1,1,1),new ut(1,1,1,1),new ut(3,0,1,1),new ut(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,i=this.matrix,r=e.distance||n.far;r!==n.far&&(n.far=r,n.updateProjectionMatrix()),Or.setFromMatrixPosition(e.matrixWorld),n.position.copy(Or),Kl.copy(n.position),Kl.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Kl),n.updateMatrixWorld(),i.makeTranslation(-Or.x,-Or.y,-Or.z),Xd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Xd)}},Ri=class extends gr{constructor(e,t,n=0,i=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=i,this.shadow=new Nc}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},Uc=class extends ao{constructor(){super(new Yi(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},ws=class extends gr{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(gt.DEFAULT_UP),this.updateMatrix(),this.target=new gt,this.shadow=new Uc}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qi=class{static decodeText(e){if(typeof TextDecoder<"u")return new TextDecoder().decode(e);let t="";for(let n=0,i=e.length;n<i;n++)t+=String.fromCharCode(e[n]);try{return decodeURIComponent(escape(t))}catch{return t}}static extractUrlBase(e){let t=e.lastIndexOf("/");return t===-1?"./":e.slice(0,t+1)}static resolveURL(e,t){return typeof e!="string"||e===""?"":(/^https?:\/\//i.test(t)&&/^\//.test(e)&&(t=t.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(e)||/^data:.*,.*$/i.test(e)||/^blob:.*$/i.test(e)?e:t+e)}},Pa=class extends lt{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Ia=class extends Qn{constructor(e){super(e),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(e){return this.options=e,this}load(e,t,n,i){e===void 0&&(e=""),this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let r=this,o=ki.get(e);if(o!==void 0){if(r.manager.itemStart(e),o.then){o.then(c=>{t&&t(c),r.manager.itemEnd(e)}).catch(c=>{i&&i(c)});return}return setTimeout(function(){t&&t(o),r.manager.itemEnd(e)},0),o}let a={};a.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",a.headers=this.requestHeader;let l=fetch(e,a).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(r.options,{colorSpaceConversion:"none"}))}).then(function(c){return ki.add(e,c),t&&t(c),r.manager.itemEnd(e),c}).catch(function(c){i&&i(c),ki.remove(e),r.manager.itemError(e),r.manager.itemEnd(e)});ki.add(e,l),r.manager.itemStart(e)}};var La=class{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=qd(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){let t=qd();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}};function qd(){return(typeof performance>"u"?Date:performance).now()}var $c="\\[\\]\\.:\\/",f_=new RegExp("["+$c+"]","g"),jc="[^"+$c+"]",p_="[^"+$c.replace("\\.","")+"]",m_=/((?:WC+[\/:])*)/.source.replace("WC",jc),g_=/(WCOD+)?/.source.replace("WCOD",p_),v_=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",jc),x_=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",jc),y_=new RegExp("^"+m_+g_+v_+x_+"$"),__=["material","materials","bones","map"],Fc=class{constructor(e,t,n){let i=n||Tt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,i)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,i=this._bindings[n];i!==void 0&&i.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let i=this._targetGroup.nCachedObjects_,r=n.length;i!==r;++i)n[i].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Tt=class s{constructor(e,t,n){this.path=t,this.parsedPath=n||s.parseTrackName(t),this.node=s.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new s.Composite(e,t,n):new s(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(f_,"")}static parseTrackName(e){let t=y_.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},i=n.nodeName&&n.nodeName.lastIndexOf(".");if(i!==void 0&&i!==-1){let r=n.nodeName.substring(i+1);__.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,i),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(r){for(let o=0;o<r.length;o++){let a=r[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},i=n(e.children);if(i)return i}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)e[t++]=n[i]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let i=0,r=n.length;i!==r;++i)n[i]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,i=t.propertyName,r=t.propertyIndex;if(e||(e=s.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[i];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+i+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.needsUpdate!==void 0?a=this.Versioning.NeedsUpdate:e.matrixWorldNeedsUpdate!==void 0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(i==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[r]!==void 0&&(r=e.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=r}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Tt.Composite=Fc;Tt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Tt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Tt.prototype.GetterByBindingType=[Tt.prototype._getValue_direct,Tt.prototype._getValue_array,Tt.prototype._getValue_arrayElement,Tt.prototype._getValue_toArray];Tt.prototype.SetterByBindingTypeAndVersioning=[[Tt.prototype._setValue_direct,Tt.prototype._setValue_direct_setNeedsUpdate,Tt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_array,Tt.prototype._setValue_array_setNeedsUpdate,Tt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_arrayElement,Tt.prototype._setValue_arrayElement_setNeedsUpdate,Tt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Tt.prototype._setValue_fromArray,Tt.prototype._setValue_fromArray_setNeedsUpdate,Tt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e1=new Float32Array(1);var es=class{constructor(e,t,n=0,i=1/0){this.ray=new Fn(e,t),this.near=n,this.far=i,this.camera=null,this.layers=new Zr,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}intersectObject(e,t=!0,n=[]){return Oc(e,this,n,t),n.sort(Yd),n}intersectObjects(e,t=!0,n=[]){for(let i=0,r=e.length;i<r;i++)Oc(e[i],this,n,t);return n.sort(Yd),n}};function Yd(s,e){return s.distance-e.distance}function Oc(s,e,t,n){if(s.layers.test(e.layers)&&s.raycast(e,t),n===!0){let i=s.children;for(let r=0,o=i.length;r<o;r++)Oc(i[r],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Bc}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Bc);function _r(s,e=1e-4){e=Math.max(e,Number.EPSILON);let t={},n=s.getIndex(),i=s.getAttribute("position"),r=n?n.count:i.count,o=0,a=Object.keys(s.attributes),l={},c={},u=[],h=["getX","getY","getZ","getW"],d=["setX","setY","setZ","setW"];for(let y=0,x=a.length;y<x;y++){let _=a[y],w=s.attributes[_];l[_]=new it(new w.array.constructor(w.count*w.itemSize),w.itemSize,w.normalized);let E=s.morphAttributes[_];E&&(c[_]=new it(new E.array.constructor(E.count*E.itemSize),E.itemSize,E.normalized))}let f=e*.5,g=Math.log10(1/e),v=Math.pow(10,g),m=f*v;for(let y=0;y<r;y++){let x=n?n.getX(y):y,_="";for(let w=0,E=a.length;w<E;w++){let T=a[w],L=s.getAttribute(T),b=L.itemSize;for(let A=0;A<b;A++)_+=`${~~(L[h[A]](x)*v+m)},`}if(_ in t)u.push(t[_]);else{for(let w=0,E=a.length;w<E;w++){let T=a[w],L=s.getAttribute(T),b=s.morphAttributes[T],A=L.itemSize,D=l[T],O=c[T];for(let q=0;q<A;q++){let I=h[q],F=d[q];if(D[F](o,L[I](x)),b)for(let H=0,ee=b.length;H<ee;H++)O[H][F](o,b[H][I](x))}}t[_]=o,u.push(o),o++}}let p=s.clone();for(let y in s.attributes){let x=l[y];if(p.setAttribute(y,new it(x.array.slice(0,o*x.itemSize),x.itemSize,x.normalized)),y in c)for(let _=0;_<c[y].length;_++){let w=c[y][_];p.morphAttributes[y][_]=new it(w.array.slice(0,o*w.itemSize),w.itemSize,w.normalized)}}return p.setIndex(u),p}function Jc(s,e){if(e===rf)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(e===co||e===Na){let t=s.getIndex();if(t===null){let o=[],a=s.getAttribute("position");if(a!==void 0){for(let l=0;l<a.count;l++)o.push(l);s.setIndex(o),t=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}let n=t.count-2,i=[];if(e===co)for(let o=1;o<=n;o++)i.push(t.getX(0)),i.push(t.getX(o)),i.push(t.getX(o+1));else for(let o=0;o<n;o++)o%2===0?(i.push(t.getX(o)),i.push(t.getX(o+1)),i.push(t.getX(o+2))):(i.push(t.getX(o+2)),i.push(t.getX(o+1)),i.push(t.getX(o)));i.length/3!==n&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");let r=s.clone();return r.setIndex(i),r.clearGroups(),r}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",e),s}var Ba=class extends Qn{constructor(e){super(e),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(t){return new ru(t)}),this.register(function(t){return new pu(t)}),this.register(function(t){return new mu(t)}),this.register(function(t){return new gu(t)}),this.register(function(t){return new au(t)}),this.register(function(t){return new lu(t)}),this.register(function(t){return new cu(t)}),this.register(function(t){return new uu(t)}),this.register(function(t){return new su(t)}),this.register(function(t){return new hu(t)}),this.register(function(t){return new ou(t)}),this.register(function(t){return new fu(t)}),this.register(function(t){return new du(t)}),this.register(function(t){return new nu(t)}),this.register(function(t){return new vu(t)}),this.register(function(t){return new xu(t)})}load(e,t,n,i){let r=this,o;if(this.resourcePath!=="")o=this.resourcePath;else if(this.path!==""){let c=Qi.extractUrlBase(e);o=Qi.resolveURL(c,this.path)}else o=Qi.extractUrlBase(e);this.manager.itemStart(e);let a=function(c){i?i(c):console.error(c),r.manager.itemError(e),r.manager.itemEnd(e)},l=new Ji(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(e,function(c){try{r.parse(c,o,function(u){t(u),r.manager.itemEnd(e)},a)}catch(u){a(u)}},n,a)}setDRACOLoader(e){return this.dracoLoader=e,this}setDDSLoader(){throw new Error('THREE.GLTFLoader: "MSFT_texture_dds" no longer supported. Please update to "KHR_texture_basisu".')}setKTX2Loader(e){return this.ktx2Loader=e,this}setMeshoptDecoder(e){return this.meshoptDecoder=e,this}register(e){return this.pluginCallbacks.indexOf(e)===-1&&this.pluginCallbacks.push(e),this}unregister(e){return this.pluginCallbacks.indexOf(e)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(e),1),this}parse(e,t,n,i){let r,o={},a={},l=new TextDecoder;if(typeof e=="string")r=JSON.parse(e);else if(e instanceof ArrayBuffer)if(l.decode(new Uint8Array(e,0,4))===Tf){try{o[ft.KHR_BINARY_GLTF]=new yu(e)}catch(h){i&&i(h);return}r=JSON.parse(o[ft.KHR_BINARY_GLTF].content)}else r=JSON.parse(l.decode(e));else r=e;if(r.asset===void 0||r.asset.version[0]<2){i&&i(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}let c=new Tu(r,{path:t||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let u=0;u<this.pluginCallbacks.length;u++){let h=this.pluginCallbacks[u](c);h.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),a[h.name]=h,o[h.name]=!0}if(r.extensionsUsed)for(let u=0;u<r.extensionsUsed.length;++u){let h=r.extensionsUsed[u],d=r.extensionsRequired||[];switch(h){case ft.KHR_MATERIALS_UNLIT:o[h]=new iu;break;case ft.KHR_DRACO_MESH_COMPRESSION:o[h]=new _u(r,this.dracoLoader);break;case ft.KHR_TEXTURE_TRANSFORM:o[h]=new Mu;break;case ft.KHR_MESH_QUANTIZATION:o[h]=new bu;break;default:d.indexOf(h)>=0&&a[h]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+h+'".')}}c.setExtensions(o),c.setPlugins(a),c.parse(n,i)}parseAsync(e,t){let n=this;return new Promise(function(i,r){n.parse(e,t,i,r)})}};function M_(){let s={};return{get:function(e){return s[e]},add:function(e,t){s[e]=t},remove:function(e){delete s[e]},removeAll:function(){s={}}}}var ft={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"},nu=class{constructor(e){this.parser=e,this.name=ft.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){let e=this.parser,t=this.parser.json.nodes||[];for(let n=0,i=t.length;n<i;n++){let r=t[n];r.extensions&&r.extensions[this.name]&&r.extensions[this.name].light!==void 0&&e._addNodeRef(this.cache,r.extensions[this.name].light)}}_loadLight(e){let t=this.parser,n="light:"+e,i=t.cache.get(n);if(i)return i;let r=t.json,l=((r.extensions&&r.extensions[this.name]||{}).lights||[])[e],c,u=new We(16777215);l.color!==void 0&&u.setRGB(l.color[0],l.color[1],l.color[2],Nt);let h=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new ws(u),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new Ri(u),c.distance=h;break;case"spot":c=new vr(u),c.distance=h,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),c.decay=2,ns(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=t.createUniqueName(l.name||"light_"+e),i=Promise.resolve(c),t.cache.add(n,i),i}getDependency(e,t){if(e==="light")return this._loadLight(t)}createNodeAttachment(e){let t=this,n=this.parser,r=n.json.nodes[e],a=(r.extensions&&r.extensions[this.name]||{}).light;return a===void 0?null:this._loadLight(a).then(function(l){return n._getNodeRef(t.cache,a,l)})}},iu=class{constructor(){this.name=ft.KHR_MATERIALS_UNLIT}getMaterialType(){return tn}extendParams(e,t,n){let i=[];e.color=new We(1,1,1),e.opacity=1;let r=t.pbrMetallicRoughness;if(r){if(Array.isArray(r.baseColorFactor)){let o=r.baseColorFactor;e.color.setRGB(o[0],o[1],o[2],Nt),e.opacity=o[3]}r.baseColorTexture!==void 0&&i.push(n.assignTexture(e,"map",r.baseColorTexture,_t))}return Promise.all(i)}},su=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name].emissiveStrength;return r!==void 0&&(t.emissiveIntensity=r),Promise.resolve()}},ru=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_CLEARCOAT}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];if(o.clearcoatFactor!==void 0&&(t.clearcoat=o.clearcoatFactor),o.clearcoatTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatMap",o.clearcoatTexture)),o.clearcoatRoughnessFactor!==void 0&&(t.clearcoatRoughness=o.clearcoatRoughnessFactor),o.clearcoatRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"clearcoatRoughnessMap",o.clearcoatRoughnessTexture)),o.clearcoatNormalTexture!==void 0&&(r.push(n.assignTexture(t,"clearcoatNormalMap",o.clearcoatNormalTexture)),o.clearcoatNormalTexture.scale!==void 0)){let a=o.clearcoatNormalTexture.scale;t.clearcoatNormalScale=new se(a,a)}return Promise.all(r)}},ou=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IRIDESCENCE}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.iridescenceFactor!==void 0&&(t.iridescence=o.iridescenceFactor),o.iridescenceTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceMap",o.iridescenceTexture)),o.iridescenceIor!==void 0&&(t.iridescenceIOR=o.iridescenceIor),t.iridescenceThicknessRange===void 0&&(t.iridescenceThicknessRange=[100,400]),o.iridescenceThicknessMinimum!==void 0&&(t.iridescenceThicknessRange[0]=o.iridescenceThicknessMinimum),o.iridescenceThicknessMaximum!==void 0&&(t.iridescenceThicknessRange[1]=o.iridescenceThicknessMaximum),o.iridescenceThicknessTexture!==void 0&&r.push(n.assignTexture(t,"iridescenceThicknessMap",o.iridescenceThicknessTexture)),Promise.all(r)}},au=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SHEEN}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[];t.sheenColor=new We(0,0,0),t.sheenRoughness=0,t.sheen=1;let o=i.extensions[this.name];if(o.sheenColorFactor!==void 0){let a=o.sheenColorFactor;t.sheenColor.setRGB(a[0],a[1],a[2],Nt)}return o.sheenRoughnessFactor!==void 0&&(t.sheenRoughness=o.sheenRoughnessFactor),o.sheenColorTexture!==void 0&&r.push(n.assignTexture(t,"sheenColorMap",o.sheenColorTexture,_t)),o.sheenRoughnessTexture!==void 0&&r.push(n.assignTexture(t,"sheenRoughnessMap",o.sheenRoughnessTexture)),Promise.all(r)}},lu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_TRANSMISSION}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.transmissionFactor!==void 0&&(t.transmission=o.transmissionFactor),o.transmissionTexture!==void 0&&r.push(n.assignTexture(t,"transmissionMap",o.transmissionTexture)),Promise.all(r)}},cu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_VOLUME}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.thickness=o.thicknessFactor!==void 0?o.thicknessFactor:0,o.thicknessTexture!==void 0&&r.push(n.assignTexture(t,"thicknessMap",o.thicknessTexture)),t.attenuationDistance=o.attenuationDistance||1/0;let a=o.attenuationColor||[1,1,1];return t.attenuationColor=new We().setRGB(a[0],a[1],a[2],Nt),Promise.all(r)}},uu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_IOR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let i=this.parser.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=i.extensions[this.name];return t.ior=r.ior!==void 0?r.ior:1.5,Promise.resolve()}},hu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_SPECULAR}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];t.specularIntensity=o.specularFactor!==void 0?o.specularFactor:1,o.specularTexture!==void 0&&r.push(n.assignTexture(t,"specularIntensityMap",o.specularTexture));let a=o.specularColorFactor||[1,1,1];return t.specularColor=new We().setRGB(a[0],a[1],a[2],Nt),o.specularColorTexture!==void 0&&r.push(n.assignTexture(t,"specularColorMap",o.specularColorTexture,_t)),Promise.all(r)}},du=class{constructor(e){this.parser=e,this.name=ft.EXT_MATERIALS_BUMP}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return t.bumpScale=o.bumpFactor!==void 0?o.bumpFactor:1,o.bumpTexture!==void 0&&r.push(n.assignTexture(t,"bumpMap",o.bumpTexture)),Promise.all(r)}},fu=class{constructor(e){this.parser=e,this.name=ft.KHR_MATERIALS_ANISOTROPY}getMaterialType(e){let n=this.parser.json.materials[e];return!n.extensions||!n.extensions[this.name]?null:Kt}extendMaterialParams(e,t){let n=this.parser,i=n.json.materials[e];if(!i.extensions||!i.extensions[this.name])return Promise.resolve();let r=[],o=i.extensions[this.name];return o.anisotropyStrength!==void 0&&(t.anisotropy=o.anisotropyStrength),o.anisotropyRotation!==void 0&&(t.anisotropyRotation=o.anisotropyRotation),o.anisotropyTexture!==void 0&&r.push(n.assignTexture(t,"anisotropyMap",o.anisotropyTexture)),Promise.all(r)}},pu=class{constructor(e){this.parser=e,this.name=ft.KHR_TEXTURE_BASISU}loadTexture(e){let t=this.parser,n=t.json,i=n.textures[e];if(!i.extensions||!i.extensions[this.name])return null;let r=i.extensions[this.name],o=t.options.ktx2Loader;if(!o){if(n.extensionsRequired&&n.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return t.loadTextureImage(e,r.source,o)}},mu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},gu=class{constructor(e){this.parser=e,this.name=ft.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(e){let t=this.name,n=this.parser,i=n.json,r=i.textures[e];if(!r.extensions||!r.extensions[t])return null;let o=r.extensions[t],a=i.images[o.source],l=n.textureLoader;if(a.uri){let c=n.options.manager.getHandler(a.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return n.loadTextureImage(e,o.source,l);if(i.extensionsRequired&&i.extensionsRequired.indexOf(t)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return n.loadTexture(e)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(e){let t=new Image;t.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",t.onload=t.onerror=function(){e(t.height===1)}})),this.isSupported}},vu=class{constructor(e){this.name=ft.EXT_MESHOPT_COMPRESSION,this.parser=e}loadBufferView(e){let t=this.parser.json,n=t.bufferViews[e];if(n.extensions&&n.extensions[this.name]){let i=n.extensions[this.name],r=this.parser.getDependency("buffer",i.buffer),o=this.parser.options.meshoptDecoder;if(!o||!o.supported){if(t.extensionsRequired&&t.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return r.then(function(a){let l=i.byteOffset||0,c=i.byteLength||0,u=i.count,h=i.byteStride,d=new Uint8Array(a,l,c);return o.decodeGltfBufferAsync?o.decodeGltfBufferAsync(u,h,d,i.mode,i.filter).then(function(f){return f.buffer}):o.ready.then(function(){let f=new ArrayBuffer(u*h);return o.decodeGltfBuffer(new Uint8Array(f),u,h,d,i.mode,i.filter),f})})}else return null}},xu=class{constructor(e){this.name=ft.EXT_MESH_GPU_INSTANCING,this.parser=e}createNodeMesh(e){let t=this.parser.json,n=t.nodes[e];if(!n.extensions||!n.extensions[this.name]||n.mesh===void 0)return null;let i=t.meshes[n.mesh];for(let c of i.primitives)if(c.mode!==Yn.TRIANGLES&&c.mode!==Yn.TRIANGLE_STRIP&&c.mode!==Yn.TRIANGLE_FAN&&c.mode!==void 0)return null;let o=n.extensions[this.name].attributes,a=[],l={};for(let c in o)a.push(this.parser.getDependency("accessor",o[c]).then(u=>(l[c]=u,l[c])));return a.length<1?null:(a.push(this.parser.createNodeMesh(e)),Promise.all(a).then(c=>{let u=c.pop(),h=u.isGroup?u.children:[u],d=c[0].count,f=[];for(let g of h){let v=new tt,m=new R,p=new Un,y=new R(1,1,1),x=new Mn(g.geometry,g.material,d);for(let _=0;_<d;_++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,_),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,_),l.SCALE&&y.fromBufferAttribute(l.SCALE,_),x.setMatrixAt(_,v.compose(m,p,y));for(let _ in l)if(_==="_COLOR_0"){let w=l[_];x.instanceColor=new Ot(w.array,w.itemSize,w.normalized)}else _!=="TRANSLATION"&&_!=="ROTATION"&&_!=="SCALE"&&g.geometry.setAttribute(_,l[_]);gt.prototype.copy.call(x,g),this.parser.assignFinalMaterial(x),f.push(x)}return u.isGroup?(u.clear(),u.add(...f),u):f[0]}))}},Tf="glTF",uo=12,bf={JSON:1313821514,BIN:5130562},yu=class{constructor(e){this.name=ft.KHR_BINARY_GLTF,this.content=null,this.body=null;let t=new DataView(e,0,uo),n=new TextDecoder;if(this.header={magic:n.decode(new Uint8Array(e.slice(0,4))),version:t.getUint32(4,!0),length:t.getUint32(8,!0)},this.header.magic!==Tf)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");let i=this.header.length-uo,r=new DataView(e,uo),o=0;for(;o<i;){let a=r.getUint32(o,!0);o+=4;let l=r.getUint32(o,!0);if(o+=4,l===bf.JSON){let c=new Uint8Array(e,uo+o,a);this.content=n.decode(c)}else if(l===bf.BIN){let c=uo+o;this.body=e.slice(c,c+a)}o+=a}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}},_u=class{constructor(e,t){if(!t)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=ft.KHR_DRACO_MESH_COMPRESSION,this.json=e,this.dracoLoader=t,this.dracoLoader.preload()}decodePrimitive(e,t){let n=this.json,i=this.dracoLoader,r=e.extensions[this.name].bufferView,o=e.extensions[this.name].attributes,a={},l={},c={};for(let u in o){let h=Eu[u]||u.toLowerCase();a[h]=o[u]}for(let u in e.attributes){let h=Eu[u]||u.toLowerCase();if(o[u]!==void 0){let d=n.accessors[e.attributes[u]],f=Mr[d.componentType];c[h]=f.name,l[h]=d.normalized===!0}}return t.getDependency("bufferView",r).then(function(u){return new Promise(function(h,d){i.decodeDracoFile(u,function(f){for(let g in f.attributes){let v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}h(f)},a,c,Nt,d)})})}},Mu=class{constructor(){this.name=ft.KHR_TEXTURE_TRANSFORM}extendTexture(e,t){return(t.texCoord===void 0||t.texCoord===e.channel)&&t.offset===void 0&&t.rotation===void 0&&t.scale===void 0||(e=e.clone(),t.texCoord!==void 0&&(e.channel=t.texCoord),t.offset!==void 0&&e.offset.fromArray(t.offset),t.rotation!==void 0&&(e.rotation=t.rotation),t.scale!==void 0&&e.repeat.fromArray(t.scale),e.needsUpdate=!0),e}},bu=class{constructor(){this.name=ft.KHR_MESH_QUANTIZATION}},za=class extends Ki{constructor(e,t,n,i){super(e,t,n,i)}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,i=this.valueSize,r=e*i*3+i;for(let o=0;o!==i;o++)t[o]=n[r+o];return t}interpolate_(e,t,n,i){let r=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=a*2,c=a*3,u=i-t,h=(n-t)/u,d=h*h,f=d*h,g=e*c,v=g-c,m=-2*f+3*d,p=f-d,y=1-m,x=p-d+h;for(let _=0;_!==a;_++){let w=o[v+_+a],E=o[v+_+l]*u,T=o[g+_+a],L=o[g+_]*u;r[_]=y*w+x*E+m*T+p*L}return r}},b_=new Un,Su=class extends za{interpolate_(e,t,n,i){let r=super.interpolate_(e,t,n,i);return b_.fromArray(r).normalize().toArray(r),r}},Yn={FLOAT:5126,FLOAT_MAT3:35675,FLOAT_MAT4:35676,FLOAT_VEC2:35664,FLOAT_VEC3:35665,FLOAT_VEC4:35666,LINEAR:9729,REPEAT:10497,SAMPLER_2D:35678,POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6,UNSIGNED_BYTE:5121,UNSIGNED_SHORT:5123},Mr={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},Sf={9728:Jt,9729:Xt,9984:Jo,9985:Wc,9986:Br,9987:Xi},Ef={33071:Nn,33648:qr,10497:wi},Qc={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},Eu={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ts={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},S_={CUBICSPLINE:void 0,LINEAR:xs,STEP:rr},eu={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function E_(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Zt({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Vn})),s.DefaultMaterial}function Ts(s,e,t){for(let n in t.extensions)s[n]===void 0&&(e.userData.gltfExtensions=e.userData.gltfExtensions||{},e.userData.gltfExtensions[n]=t.extensions[n])}function ns(s,e){e.extras!==void 0&&(typeof e.extras=="object"?Object.assign(s.userData,e.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+e.extras))}function w_(s,e,t){let n=!1,i=!1,r=!1;for(let c=0,u=e.length;c<u;c++){let h=e[c];if(h.POSITION!==void 0&&(n=!0),h.NORMAL!==void 0&&(i=!0),h.COLOR_0!==void 0&&(r=!0),n&&i&&r)break}if(!n&&!i&&!r)return Promise.resolve(s);let o=[],a=[],l=[];for(let c=0,u=e.length;c<u;c++){let h=e[c];if(n){let d=h.POSITION!==void 0?t.getDependency("accessor",h.POSITION):s.attributes.position;o.push(d)}if(i){let d=h.NORMAL!==void 0?t.getDependency("accessor",h.NORMAL):s.attributes.normal;a.push(d)}if(r){let d=h.COLOR_0!==void 0?t.getDependency("accessor",h.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l)]).then(function(c){let u=c[0],h=c[1],d=c[2];return n&&(s.morphAttributes.position=u),i&&(s.morphAttributes.normal=h),r&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function T_(s,e){if(s.updateMorphTargets(),e.weights!==void 0)for(let t=0,n=e.weights.length;t<n;t++)s.morphTargetInfluences[t]=e.weights[t];if(e.extras&&Array.isArray(e.extras.targetNames)){let t=e.extras.targetNames;if(s.morphTargetInfluences.length===t.length){s.morphTargetDictionary={};for(let n=0,i=t.length;n<i;n++)s.morphTargetDictionary[t[n]]=n}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function A_(s){let e,t=s.extensions&&s.extensions[ft.KHR_DRACO_MESH_COMPRESSION];if(t?e="draco:"+t.bufferView+":"+t.indices+":"+tu(t.attributes):e=s.indices+":"+tu(s.attributes)+":"+s.mode,s.targets!==void 0)for(let n=0,i=s.targets.length;n<i;n++)e+=":"+tu(s.targets[n]);return e}function tu(s){let e="",t=Object.keys(s).sort();for(let n=0,i=t.length;n<i;n++)e+=t[n]+":"+s[t[n]]+";";return e}function wu(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function R_(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":"image/png"}var C_=new tt,Tu=class{constructor(e={},t={}){this.json=e,this.extensions={},this.plugins={},this.options=t,this.cache=new M_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let n=!1,i=!1,r=-1;typeof navigator<"u"&&(n=/^((?!chrome|android).)*safari/i.test(navigator.userAgent)===!0,i=navigator.userAgent.indexOf("Firefox")>-1,r=i?navigator.userAgent.match(/Firefox\/([0-9]+)\./)[1]:-1),typeof createImageBitmap>"u"||n||i&&r<98?this.textureLoader=new mr(this.options.manager):this.textureLoader=new Ia(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ji(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(e){this.extensions=e}setPlugins(e){this.plugins=e}parse(e,t){let n=this,i=this.json,r=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(o){return o._markDefs&&o._markDefs()}),Promise.all(this._invokeAll(function(o){return o.beforeRoot&&o.beforeRoot()})).then(function(){return Promise.all([n.getDependencies("scene"),n.getDependencies("animation"),n.getDependencies("camera")])}).then(function(o){let a={scene:o[0][i.scene||0],scenes:o[0],animations:o[1],cameras:o[2],asset:i.asset,parser:n,userData:{}};return Ts(r,a,i),ns(a,i),Promise.all(n._invokeAll(function(l){return l.afterRoot&&l.afterRoot(a)})).then(function(){e(a)})}).catch(t)}_markDefs(){let e=this.json.nodes||[],t=this.json.skins||[],n=this.json.meshes||[];for(let i=0,r=t.length;i<r;i++){let o=t[i].joints;for(let a=0,l=o.length;a<l;a++)e[o[a]].isBone=!0}for(let i=0,r=e.length;i<r;i++){let o=e[i];o.mesh!==void 0&&(this._addNodeRef(this.meshCache,o.mesh),o.skin!==void 0&&(n[o.mesh].isSkinnedMesh=!0)),o.camera!==void 0&&this._addNodeRef(this.cameraCache,o.camera)}}_addNodeRef(e,t){t!==void 0&&(e.refs[t]===void 0&&(e.refs[t]=e.uses[t]=0),e.refs[t]++)}_getNodeRef(e,t,n){if(e.refs[t]<=1)return n;let i=n.clone(),r=(o,a)=>{let l=this.associations.get(o);l!=null&&this.associations.set(a,l);for(let[c,u]of o.children.entries())r(u,a.children[c])};return r(n,i),i.name+="_instance_"+e.uses[t]++,i}_invokeOne(e){let t=Object.values(this.plugins);t.push(this);for(let n=0;n<t.length;n++){let i=e(t[n]);if(i)return i}return null}_invokeAll(e){let t=Object.values(this.plugins);t.unshift(this);let n=[];for(let i=0;i<t.length;i++){let r=e(t[i]);r&&n.push(r)}return n}getDependency(e,t){let n=e+":"+t,i=this.cache.get(n);if(!i){switch(e){case"scene":i=this.loadScene(t);break;case"node":i=this._invokeOne(function(r){return r.loadNode&&r.loadNode(t)});break;case"mesh":i=this._invokeOne(function(r){return r.loadMesh&&r.loadMesh(t)});break;case"accessor":i=this.loadAccessor(t);break;case"bufferView":i=this._invokeOne(function(r){return r.loadBufferView&&r.loadBufferView(t)});break;case"buffer":i=this.loadBuffer(t);break;case"material":i=this._invokeOne(function(r){return r.loadMaterial&&r.loadMaterial(t)});break;case"texture":i=this._invokeOne(function(r){return r.loadTexture&&r.loadTexture(t)});break;case"skin":i=this.loadSkin(t);break;case"animation":i=this._invokeOne(function(r){return r.loadAnimation&&r.loadAnimation(t)});break;case"camera":i=this.loadCamera(t);break;default:if(i=this._invokeOne(function(r){return r!=this&&r.getDependency&&r.getDependency(e,t)}),!i)throw new Error("Unknown type: "+e);break}this.cache.add(n,i)}return i}getDependencies(e){let t=this.cache.get(e);if(!t){let n=this,i=this.json[e+(e==="mesh"?"es":"s")]||[];t=Promise.all(i.map(function(r,o){return n.getDependency(e,o)})),this.cache.add(e,t)}return t}loadBuffer(e){let t=this.json.buffers[e],n=this.fileLoader;if(t.type&&t.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+t.type+" buffer type is not supported.");if(t.uri===void 0&&e===0)return Promise.resolve(this.extensions[ft.KHR_BINARY_GLTF].body);let i=this.options;return new Promise(function(r,o){n.load(Qi.resolveURL(t.uri,i.path),r,void 0,function(){o(new Error('THREE.GLTFLoader: Failed to load buffer "'+t.uri+'".'))})})}loadBufferView(e){let t=this.json.bufferViews[e];return this.getDependency("buffer",t.buffer).then(function(n){let i=t.byteLength||0,r=t.byteOffset||0;return n.slice(r,r+i)})}loadAccessor(e){let t=this,n=this.json,i=this.json.accessors[e];if(i.bufferView===void 0&&i.sparse===void 0){let o=Qc[i.type],a=Mr[i.componentType],l=i.normalized===!0,c=new a(i.count*o);return Promise.resolve(new it(c,o,l))}let r=[];return i.bufferView!==void 0?r.push(this.getDependency("bufferView",i.bufferView)):r.push(null),i.sparse!==void 0&&(r.push(this.getDependency("bufferView",i.sparse.indices.bufferView)),r.push(this.getDependency("bufferView",i.sparse.values.bufferView))),Promise.all(r).then(function(o){let a=o[0],l=Qc[i.type],c=Mr[i.componentType],u=c.BYTES_PER_ELEMENT,h=u*l,d=i.byteOffset||0,f=i.bufferView!==void 0?n.bufferViews[i.bufferView].byteStride:void 0,g=i.normalized===!0,v,m;if(f&&f!==h){let p=Math.floor(d/f),y="InterleavedBuffer:"+i.bufferView+":"+i.componentType+":"+p+":"+i.count,x=t.cache.get(y);x||(v=new c(a,p*f,i.count*f/u),x=new Jr(v,f/u),t.cache.add(y,x)),m=new Qr(x,l,d%f/u,g)}else a===null?v=new c(i.count*l):v=new c(a,d,i.count*l),m=new it(v,l,g);if(i.sparse!==void 0){let p=Qc.SCALAR,y=Mr[i.sparse.indices.componentType],x=i.sparse.indices.byteOffset||0,_=i.sparse.values.byteOffset||0,w=new y(o[1],x,i.sparse.count*p),E=new c(o[2],_,i.sparse.count*l);a!==null&&(m=new it(m.array.slice(),m.itemSize,m.normalized));for(let T=0,L=w.length;T<L;T++){let b=w[T];if(m.setX(b,E[T*l]),l>=2&&m.setY(b,E[T*l+1]),l>=3&&m.setZ(b,E[T*l+2]),l>=4&&m.setW(b,E[T*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}}return m})}loadTexture(e){let t=this.json,n=this.options,r=t.textures[e].source,o=t.images[r],a=this.textureLoader;if(o.uri){let l=n.manager.getHandler(o.uri);l!==null&&(a=l)}return this.loadTextureImage(e,r,a)}loadTextureImage(e,t,n){let i=this,r=this.json,o=r.textures[e],a=r.images[t],l=(a.uri||a.bufferView)+":"+o.sampler;if(this.textureCache[l])return this.textureCache[l];let c=this.loadImageSource(t,n).then(function(u){u.flipY=!1,u.name=o.name||a.name||"",u.name===""&&typeof a.uri=="string"&&a.uri.startsWith("data:image/")===!1&&(u.name=a.uri);let d=(r.samplers||{})[o.sampler]||{};return u.magFilter=Sf[d.magFilter]||Xt,u.minFilter=Sf[d.minFilter]||Xi,u.wrapS=Ef[d.wrapS]||wi,u.wrapT=Ef[d.wrapT]||wi,i.associations.set(u,{textures:e}),u}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(e,t){let n=this,i=this.json,r=this.options;if(this.sourceCache[e]!==void 0)return this.sourceCache[e].then(h=>h.clone());let o=i.images[e],a=self.URL||self.webkitURL,l=o.uri||"",c=!1;if(o.bufferView!==void 0)l=n.getDependency("bufferView",o.bufferView).then(function(h){c=!0;let d=new Blob([h],{type:o.mimeType});return l=a.createObjectURL(d),l});else if(o.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+e+" is missing URI and bufferView");let u=Promise.resolve(l).then(function(h){return new Promise(function(d,f){let g=d;t.isImageBitmapLoader===!0&&(g=function(v){let m=new fn(v);m.needsUpdate=!0,d(m)}),t.load(Qi.resolveURL(h,r.path),g,void 0,f)})}).then(function(h){return c===!0&&a.revokeObjectURL(l),h.userData.mimeType=o.mimeType||R_(o.uri),h}).catch(function(h){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),h});return this.sourceCache[e]=u,u}assignTexture(e,t,n,i){let r=this;return this.getDependency("texture",n.index).then(function(o){if(!o)return null;if(n.texCoord!==void 0&&n.texCoord>0&&(o=o.clone(),o.channel=n.texCoord),r.extensions[ft.KHR_TEXTURE_TRANSFORM]){let a=n.extensions!==void 0?n.extensions[ft.KHR_TEXTURE_TRANSFORM]:void 0;if(a){let l=r.associations.get(o);o=r.extensions[ft.KHR_TEXTURE_TRANSFORM].extendTexture(o,a),r.associations.set(o,l)}}return i!==void 0&&(o.colorSpace=i),e[t]=o,o})}assignFinalMaterial(e){let t=e.geometry,n=e.material,i=t.attributes.tangent===void 0,r=t.attributes.color!==void 0,o=t.attributes.normal===void 0;if(e.isPoints){let a="PointsMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new to,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,l.sizeAttenuation=!1,this.cache.add(a,l)),n=l}else if(e.isLine){let a="LineBasicMaterial:"+n.uuid,l=this.cache.get(a);l||(l=new Zi,On.prototype.copy.call(l,n),l.color.copy(n.color),l.map=n.map,this.cache.add(a,l)),n=l}if(i||r||o){let a="ClonedMaterial:"+n.uuid+":";i&&(a+="derivative-tangents:"),r&&(a+="vertex-colors:"),o&&(a+="flat-shading:");let l=this.cache.get(a);l||(l=n.clone(),r&&(l.vertexColors=!0),o&&(l.flatShading=!0),i&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(a,l),this.associations.set(l,this.associations.get(n))),n=l}e.material=n}getMaterialType(){return Zt}loadMaterial(e){let t=this,n=this.json,i=this.extensions,r=n.materials[e],o,a={},l=r.extensions||{},c=[];if(l[ft.KHR_MATERIALS_UNLIT]){let h=i[ft.KHR_MATERIALS_UNLIT];o=h.getMaterialType(),c.push(h.extendParams(a,r,t))}else{let h=r.pbrMetallicRoughness||{};if(a.color=new We(1,1,1),a.opacity=1,Array.isArray(h.baseColorFactor)){let d=h.baseColorFactor;a.color.setRGB(d[0],d[1],d[2],Nt),a.opacity=d[3]}h.baseColorTexture!==void 0&&c.push(t.assignTexture(a,"map",h.baseColorTexture,_t)),a.metalness=h.metallicFactor!==void 0?h.metallicFactor:1,a.roughness=h.roughnessFactor!==void 0?h.roughnessFactor:1,h.metallicRoughnessTexture!==void 0&&(c.push(t.assignTexture(a,"metalnessMap",h.metallicRoughnessTexture)),c.push(t.assignTexture(a,"roughnessMap",h.metallicRoughnessTexture))),o=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(e)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(e,a)})))}r.doubleSided===!0&&(a.side=qt);let u=r.alphaMode||eu.OPAQUE;if(u===eu.BLEND?(a.transparent=!0,a.depthWrite=!1):(a.transparent=!1,u===eu.MASK&&(a.alphaTest=r.alphaCutoff!==void 0?r.alphaCutoff:.5)),r.normalTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"normalMap",r.normalTexture)),a.normalScale=new se(1,1),r.normalTexture.scale!==void 0)){let h=r.normalTexture.scale;a.normalScale.set(h,h)}if(r.occlusionTexture!==void 0&&o!==tn&&(c.push(t.assignTexture(a,"aoMap",r.occlusionTexture)),r.occlusionTexture.strength!==void 0&&(a.aoMapIntensity=r.occlusionTexture.strength)),r.emissiveFactor!==void 0&&o!==tn){let h=r.emissiveFactor;a.emissive=new We().setRGB(h[0],h[1],h[2],Nt)}return r.emissiveTexture!==void 0&&o!==tn&&c.push(t.assignTexture(a,"emissiveMap",r.emissiveTexture,_t)),Promise.all(c).then(function(){let h=new o(a);return r.name&&(h.name=r.name),ns(h,r),t.associations.set(h,{materials:e}),r.extensions&&Ts(i,h,r),h})}createUniqueName(e){let t=Tt.sanitizeNodeName(e||"");return t in this.nodeNamesUsed?t+"_"+ ++this.nodeNamesUsed[t]:(this.nodeNamesUsed[t]=0,t)}loadGeometries(e){let t=this,n=this.extensions,i=this.primitiveCache;function r(a){return n[ft.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(a,t).then(function(l){return wf(l,a,t)})}let o=[];for(let a=0,l=e.length;a<l;a++){let c=e[a],u=A_(c),h=i[u];if(h)o.push(h.promise);else{let d;c.extensions&&c.extensions[ft.KHR_DRACO_MESH_COMPRESSION]?d=r(c):d=wf(new lt,c,t),i[u]={primitive:c,promise:d},o.push(d)}}return Promise.all(o)}loadMesh(e){let t=this,n=this.json,i=this.extensions,r=n.meshes[e],o=r.primitives,a=[];for(let l=0,c=o.length;l<c;l++){let u=o[l].material===void 0?E_(this.cache):this.getDependency("material",o[l].material);a.push(u)}return a.push(t.loadGeometries(o)),Promise.all(a).then(function(l){let c=l.slice(0,l.length-1),u=l[l.length-1],h=[];for(let f=0,g=u.length;f<g;f++){let v=u[f],m=o[f],p,y=c[f];if(m.mode===Yn.TRIANGLES||m.mode===Yn.TRIANGLE_STRIP||m.mode===Yn.TRIANGLE_FAN||m.mode===void 0)p=r.isSkinnedMesh===!0?new fa(v,y):new Xe(v,y),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===Yn.TRIANGLE_STRIP?p.geometry=Jc(p.geometry,Na):m.mode===Yn.TRIANGLE_FAN&&(p.geometry=Jc(p.geometry,co));else if(m.mode===Yn.LINES)p=new _s(v,y);else if(m.mode===Yn.LINE_STRIP)p=new hr(v,y);else if(m.mode===Yn.LINE_LOOP)p=new ma(v,y);else if(m.mode===Yn.POINTS)p=new Gn(v,y);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&T_(p,r),p.name=t.createUniqueName(r.name||"mesh_"+e),ns(p,r),m.extensions&&Ts(i,p,m),t.assignFinalMaterial(p),h.push(p)}for(let f=0,g=h.length;f<g;f++)t.associations.set(h[f],{meshes:e,primitives:f});if(h.length===1)return r.extensions&&Ts(i,h[0],r),h[0];let d=new Yt;r.extensions&&Ts(i,d,r),t.associations.set(d,{meshes:e});for(let f=0,g=h.length;f<g;f++)d.add(h[f]);return d})}loadCamera(e){let t,n=this.json.cameras[e],i=n[n.type];if(!i){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return n.type==="perspective"?t=new zt(Ve.radToDeg(i.yfov),i.aspectRatio||1,i.znear||1,i.zfar||2e6):n.type==="orthographic"&&(t=new Yi(-i.xmag,i.xmag,i.ymag,-i.ymag,i.znear,i.zfar)),n.name&&(t.name=this.createUniqueName(n.name)),ns(t,n),Promise.resolve(t)}loadSkin(e){let t=this.json.skins[e],n=[];for(let i=0,r=t.joints.length;i<r;i++)n.push(this._loadNodeShallow(t.joints[i]));return t.inverseBindMatrices!==void 0?n.push(this.getDependency("accessor",t.inverseBindMatrices)):n.push(null),Promise.all(n).then(function(i){let r=i.pop(),o=i,a=[],l=[];for(let c=0,u=o.length;c<u;c++){let h=o[c];if(h){a.push(h);let d=new tt;r!==null&&d.fromArray(r.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',t.joints[c])}return new pa(a,l)})}loadAnimation(e){let t=this.json,n=this,i=t.animations[e],r=i.name?i.name:"animation_"+e,o=[],a=[],l=[],c=[],u=[];for(let h=0,d=i.channels.length;h<d;h++){let f=i.channels[h],g=i.samplers[f.sampler],v=f.target,m=v.node,p=i.parameters!==void 0?i.parameters[g.input]:g.input,y=i.parameters!==void 0?i.parameters[g.output]:g.output;v.node!==void 0&&(o.push(this.getDependency("node",m)),a.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",y)),c.push(g),u.push(v))}return Promise.all([Promise.all(o),Promise.all(a),Promise.all(l),Promise.all(c),Promise.all(u)]).then(function(h){let d=h[0],f=h[1],g=h[2],v=h[3],m=h[4],p=[];for(let y=0,x=d.length;y<x;y++){let _=d[y],w=f[y],E=g[y],T=v[y],L=m[y];if(_===void 0)continue;_.updateMatrix&&_.updateMatrix();let b=n._createAnimationTracks(_,w,E,T,L);if(b)for(let A=0;A<b.length;A++)p.push(b[A])}return new Ra(r,void 0,p)})}createNodeMesh(e){let t=this.json,n=this,i=t.nodes[e];return i.mesh===void 0?null:n.getDependency("mesh",i.mesh).then(function(r){let o=n._getNodeRef(n.meshCache,i.mesh,r);return i.weights!==void 0&&o.traverse(function(a){if(a.isMesh)for(let l=0,c=i.weights.length;l<c;l++)a.morphTargetInfluences[l]=i.weights[l]}),o})}loadNode(e){let t=this.json,n=this,i=t.nodes[e],r=n._loadNodeShallow(e),o=[],a=i.children||[];for(let c=0,u=a.length;c<u;c++)o.push(n.getDependency("node",a[c]));let l=i.skin===void 0?Promise.resolve(null):n.getDependency("skin",i.skin);return Promise.all([r,Promise.all(o),l]).then(function(c){let u=c[0],h=c[1],d=c[2];d!==null&&u.traverse(function(f){f.isSkinnedMesh&&f.bind(d,C_)});for(let f=0,g=h.length;f<g;f++)u.add(h[f]);return u})}_loadNodeShallow(e){let t=this.json,n=this.extensions,i=this;if(this.nodeCache[e]!==void 0)return this.nodeCache[e];let r=t.nodes[e],o=r.name?i.createUniqueName(r.name):"",a=[],l=i._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(e)});return l&&a.push(l),r.camera!==void 0&&a.push(i.getDependency("camera",r.camera).then(function(c){return i._getNodeRef(i.cameraCache,r.camera,c)})),i._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(e)}).forEach(function(c){a.push(c)}),this.nodeCache[e]=Promise.all(a).then(function(c){let u;if(r.isBone===!0?u=new eo:c.length>1?u=new Yt:c.length===1?u=c[0]:u=new gt,u!==c[0])for(let h=0,d=c.length;h<d;h++)u.add(c[h]);if(r.name&&(u.userData.name=r.name,u.name=o),ns(u,r),r.extensions&&Ts(n,u,r),r.matrix!==void 0){let h=new tt;h.fromArray(r.matrix),u.applyMatrix4(h)}else r.translation!==void 0&&u.position.fromArray(r.translation),r.rotation!==void 0&&u.quaternion.fromArray(r.rotation),r.scale!==void 0&&u.scale.fromArray(r.scale);return i.associations.has(u)||i.associations.set(u,{}),i.associations.get(u).nodes=e,u}),this.nodeCache[e]}loadScene(e){let t=this.extensions,n=this.json.scenes[e],i=this,r=new Yt;n.name&&(r.name=i.createUniqueName(n.name)),ns(r,n),n.extensions&&Ts(t,r,n);let o=n.nodes||[],a=[];for(let l=0,c=o.length;l<c;l++)a.push(i.getDependency("node",o[l]));return Promise.all(a).then(function(l){for(let u=0,h=l.length;u<h;u++)r.add(l[u]);let c=u=>{let h=new Map;for(let[d,f]of i.associations)(d instanceof On||d instanceof fn)&&h.set(d,f);return u.traverse(d=>{let f=i.associations.get(d);f!=null&&h.set(d,f)}),h};return i.associations=c(r),r})}_createAnimationTracks(e,t,n,i,r){let o=[],a=e.name?e.name:e.uuid,l=[];ts[r.path]===ts.weights?e.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(a);let c;switch(ts[r.path]){case ts.weights:c=Ti;break;case ts.rotation:c=ci;break;case ts.position:case ts.scale:c=Ai;break;default:switch(n.itemSize){case 1:c=Ti;break;case 2:case 3:default:c=Ai;break}break}let u=i.interpolation!==void 0?S_[i.interpolation]:xs,h=this._getArrayFromAccessor(n);for(let d=0,f=l.length;d<f;d++){let g=new c(l[d]+"."+ts[r.path],t.array,h,u);i.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),o.push(g)}return o}_getArrayFromAccessor(e){let t=e.array;if(e.normalized){let n=wu(t.constructor),i=new Float32Array(t.length);for(let r=0,o=t.length;r<o;r++)i[r]=t[r]*n;t=i}return t}_createCubicSplineTrackInterpolant(e){e.createInterpolant=function(n){let i=this instanceof ci?Su:za;return new i(this.times,this.values,this.getValueSize()/3,n)},e.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}};function P_(s,e,t){let n=e.attributes,i=new Tn;if(n.POSITION!==void 0){let a=t.json.accessors[n.POSITION],l=a.min,c=a.max;if(l!==void 0&&c!==void 0){if(i.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),a.normalized){let u=wu(Mr[a.componentType]);i.min.multiplyScalar(u),i.max.multiplyScalar(u)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;let r=e.targets;if(r!==void 0){let a=new R,l=new R;for(let c=0,u=r.length;c<u;c++){let h=r[c];if(h.POSITION!==void 0){let d=t.json.accessors[h.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){let v=wu(Mr[d.componentType]);l.multiplyScalar(v)}a.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}i.expandByVector(a)}s.boundingBox=i;let o=new pn;i.getCenter(o.center),o.radius=i.min.distanceTo(i.max)/2,s.boundingSphere=o}function wf(s,e,t){let n=e.attributes,i=[];function r(o,a){return t.getDependency("accessor",o).then(function(l){s.setAttribute(a,l)})}for(let o in n){let a=Eu[o]||o.toLowerCase();a in s.attributes||i.push(r(n[o],a))}if(e.indices!==void 0&&!s.index){let o=t.getDependency("accessor",e.indices).then(function(a){s.setIndex(a)});i.push(o)}return pt.workingColorSpace!==Nt&&"COLOR_0"in n&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${pt.workingColorSpace}" not supported.`),ns(s,e),P_(s,e,t),Promise.all(i).then(function(){return e.targets!==void 0?w_(s,e.targets,t):s})}var Au=new WeakMap,Ha=class extends Qn{constructor(e){super(e),this.decoderPath="",this.decoderConfig={},this.decoderBinary=null,this.decoderPending=null,this.workerLimit=4,this.workerPool=[],this.workerNextTaskID=1,this.workerSourceURL="",this.defaultAttributeIDs={position:"POSITION",normal:"NORMAL",color:"COLOR",uv:"TEX_COORD"},this.defaultAttributeTypes={position:"Float32Array",normal:"Float32Array",color:"Float32Array",uv:"Float32Array"}}setDecoderPath(e){return this.decoderPath=e,this}setDecoderConfig(e){return this.decoderConfig=e,this}setWorkerLimit(e){return this.workerLimit=e,this}load(e,t,n,i){let r=new Ji(this.manager);r.setPath(this.path),r.setResponseType("arraybuffer"),r.setRequestHeader(this.requestHeader),r.setWithCredentials(this.withCredentials),r.load(e,o=>{this.parse(o,t,i)},n,i)}parse(e,t,n=()=>{}){this.decodeDracoFile(e,t,null,null,_t).catch(n)}decodeDracoFile(e,t,n,i,r=Nt,o=()=>{}){let a={attributeIDs:n||this.defaultAttributeIDs,attributeTypes:i||this.defaultAttributeTypes,useUniqueIDs:!!n,vertexColorSpace:r};return this.decodeGeometry(e,a).then(t).catch(o)}decodeGeometry(e,t){let n=JSON.stringify(t);if(Au.has(e)){let l=Au.get(e);if(l.key===n)return l.promise;if(e.byteLength===0)throw new Error("THREE.DRACOLoader: Unable to re-decode a buffer with different settings. Buffer has already been transferred.")}let i,r=this.workerNextTaskID++,o=e.byteLength,a=this._getWorker(r,o).then(l=>(i=l,new Promise((c,u)=>{i._callbacks[r]={resolve:c,reject:u},i.postMessage({type:"decode",id:r,taskConfig:t,buffer:e},[e])}))).then(l=>this._createGeometry(l.geometry));return a.catch(()=>!0).then(()=>{i&&r&&this._releaseTask(i,r)}),Au.set(e,{key:n,promise:a}),a}_createGeometry(e){let t=new lt;e.index&&t.setIndex(new it(e.index.array,1));for(let n=0;n<e.attributes.length;n++){let i=e.attributes[n],r=i.name,o=i.array,a=i.itemSize,l=new it(o,a);r==="color"&&(this._assignVertexColorSpace(l,i.vertexColorSpace),l.normalized=!(o instanceof Float32Array)),t.setAttribute(r,l)}return t}_assignVertexColorSpace(e,t){if(t!==_t)return;let n=new We;for(let i=0,r=e.count;i<r;i++)n.fromBufferAttribute(e,i).convertSRGBToLinear(),e.setXYZ(i,n.r,n.g,n.b)}_loadLibrary(e,t){let n=new Ji(this.manager);return n.setPath(this.decoderPath),n.setResponseType(t),n.setWithCredentials(this.withCredentials),new Promise((i,r)=>{n.load(e,i,void 0,r)})}preload(){return this._initDecoder(),this}_initDecoder(){if(this.decoderPending)return this.decoderPending;let e=typeof WebAssembly!="object"||this.decoderConfig.type==="js",t=[];return e?t.push(this._loadLibrary("draco_decoder.js","text")):(t.push(this._loadLibrary("draco_wasm_wrapper.js","text")),t.push(this._loadLibrary("draco_decoder.wasm","arraybuffer"))),this.decoderPending=Promise.all(t).then(n=>{let i=n[0];e||(this.decoderConfig.wasmBinary=n[1]);let r=I_.toString(),o=["/* draco decoder */",i,"","/* worker */",r.substring(r.indexOf("{")+1,r.lastIndexOf("}"))].join(`
`);this.workerSourceURL=URL.createObjectURL(new Blob([o]))}),this.decoderPending}_getWorker(e,t){return this._initDecoder().then(()=>{if(this.workerPool.length<this.workerLimit){let i=new Worker(this.workerSourceURL);i._callbacks={},i._taskCosts={},i._taskLoad=0,i.postMessage({type:"init",decoderConfig:this.decoderConfig}),i.onmessage=function(r){let o=r.data;switch(o.type){case"decode":i._callbacks[o.id].resolve(o);break;case"error":i._callbacks[o.id].reject(o);break;default:console.error('THREE.DRACOLoader: Unexpected message, "'+o.type+'"')}},this.workerPool.push(i)}else this.workerPool.sort(function(i,r){return i._taskLoad>r._taskLoad?-1:1});let n=this.workerPool[this.workerPool.length-1];return n._taskCosts[e]=t,n._taskLoad+=t,n})}_releaseTask(e,t){e._taskLoad-=e._taskCosts[t],delete e._callbacks[t],delete e._taskCosts[t]}debug(){console.log("Task load: ",this.workerPool.map(e=>e._taskLoad))}dispose(){for(let e=0;e<this.workerPool.length;++e)this.workerPool[e].terminate();return this.workerPool.length=0,this.workerSourceURL!==""&&URL.revokeObjectURL(this.workerSourceURL),this}};function I_(){let s,e;onmessage=function(o){let a=o.data;switch(a.type){case"init":s=a.decoderConfig,e=new Promise(function(u){s.onModuleLoaded=function(h){u({draco:h})},DracoDecoderModule(s)});break;case"decode":let l=a.buffer,c=a.taskConfig;e.then(u=>{let h=u.draco,d=new h.Decoder;try{let f=t(h,d,new Int8Array(l),c),g=f.attributes.map(v=>v.array.buffer);f.index&&g.push(f.index.array.buffer),self.postMessage({type:"decode",id:a.id,geometry:f},g)}catch(f){console.error(f),self.postMessage({type:"error",id:a.id,error:f.message})}finally{h.destroy(d)}});break}};function t(o,a,l,c){let u=c.attributeIDs,h=c.attributeTypes,d,f,g=a.GetEncodedGeometryType(l);if(g===o.TRIANGULAR_MESH)d=new o.Mesh,f=a.DecodeArrayToMesh(l,l.byteLength,d);else if(g===o.POINT_CLOUD)d=new o.PointCloud,f=a.DecodeArrayToPointCloud(l,l.byteLength,d);else throw new Error("THREE.DRACOLoader: Unexpected geometry type.");if(!f.ok()||d.ptr===0)throw new Error("THREE.DRACOLoader: Decoding failed: "+f.error_msg());let v={index:null,attributes:[]};for(let m in u){let p=self[h[m]],y,x;if(c.useUniqueIDs)x=u[m],y=a.GetAttributeByUniqueId(d,x);else{if(x=a.GetAttributeId(d,o[u[m]]),x===-1)continue;y=a.GetAttribute(d,x)}let _=i(o,a,d,m,p,y);m==="color"&&(_.vertexColorSpace=c.vertexColorSpace),v.attributes.push(_)}return g===o.TRIANGULAR_MESH&&(v.index=n(o,a,d)),o.destroy(d),v}function n(o,a,l){let u=l.num_faces()*3,h=u*4,d=o._malloc(h);a.GetTrianglesUInt32Array(l,h,d);let f=new Uint32Array(o.HEAPF32.buffer,d,u).slice();return o._free(d),{array:f,itemSize:1}}function i(o,a,l,c,u,h){let d=h.num_components(),g=l.num_points()*d,v=g*u.BYTES_PER_ELEMENT,m=r(o,u),p=o._malloc(v);a.GetAttributeDataArrayForAllPoints(l,h,m,v,p);let y=new u(o.HEAPF32.buffer,p,g).slice();return o._free(p),{name:c,array:y,itemSize:d}}function r(o,a){switch(a){case Float32Array:return o.DT_FLOAT32;case Int8Array:return o.DT_INT8;case Int16Array:return o.DT_INT16;case Int32Array:return o.DT_INT32;case Uint8Array:return o.DT_UINT8;case Uint16Array:return o.DT_UINT16;case Uint32Array:return o.DT_UINT32}}}var ka={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var bn=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},L_=new Yi(-1,1,1,-1,0,1),Ru=class extends lt{constructor(){super(),this.setAttribute("position",new Qe([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Qe([0,2,0,0,2,0],2))}},D_=new Ru,ui=class{constructor(e){this._mesh=new Xe(D_,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,L_)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var br=class extends bn{constructor(e,t){super(),this.textureID=t!==void 0?t:"tDiffuse",e instanceof rt?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=qn.clone(e.uniforms),this.material=new rt({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this.fsQuad=new ui(this.material)}render(e,t,n){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=n.texture),this.fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var ho=class extends bn{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,n){let i=e.getContext(),r=e.state;r.buffers.color.setMask(!1),r.buffers.depth.setMask(!1),r.buffers.color.setLocked(!0),r.buffers.depth.setLocked(!0);let o,a;this.inverse?(o=0,a=1):(o=1,a=0),r.buffers.stencil.setTest(!0),r.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),r.buffers.stencil.setFunc(i.ALWAYS,o,4294967295),r.buffers.stencil.setClear(a),r.buffers.stencil.setLocked(!0),e.setRenderTarget(n),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),r.buffers.color.setLocked(!1),r.buffers.depth.setLocked(!1),r.buffers.color.setMask(!0),r.buffers.depth.setMask(!0),r.buffers.stencil.setLocked(!1),r.buffers.stencil.setFunc(i.EQUAL,1,4294967295),r.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),r.buffers.stencil.setLocked(!0)}},Va=class extends bn{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var Ga=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let n=e.getSize(new se);this._width=n.width,this._height=n.height,t=new en(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:_n}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new br(ka),this.copyPass.material.blending=li,this.clock=new La}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){e===void 0&&(e=this.clock.getDelta());let t=this.renderer.getRenderTarget(),n=!1;for(let i=0,r=this.passes.length;i<r;i++){let o=this.passes[i];if(o.enabled!==!1){if(o.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),o.render(this.renderer,this.writeBuffer,this.readBuffer,e,n),o.needsSwap){if(n){let a=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(a.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(a.EQUAL,1,4294967295)}this.swapBuffers()}ho!==void 0&&(o instanceof ho?n=!0:o instanceof Va&&(n=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new se);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let n=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(n,i),this.renderTarget2.setSize(n,i);for(let r=0;r<this.passes.length;r++)this.passes[r].setSize(n,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var Wa=class extends bn{constructor(e,t,n=null,i=null,r=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=n,this.clearColor=i,this.clearAlpha=r,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new We}render(e,t,n){let i=e.autoClear;e.autoClear=!1;let r,o;this.overrideMaterial!==null&&(o=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor)),this.clearAlpha!==null&&(r=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:n),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(r),this.overrideMaterial!==null&&(this.scene.overrideMaterial=o),e.autoClear=i}};var Af={name:"LuminosityHighPassShader",shaderID:"luminosityHighPass",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new We(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Sr=class s extends bn{constructor(e,t,n,i){super(),this.strength=t!==void 0?t:1,this.radius=n,this.threshold=i,this.resolution=e!==void 0?new se(e.x,e.y):new se(256,256),this.clearColor=new We(0,0,0),this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);this.renderTargetBright=new en(r,o,{type:_n}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){let d=new en(r,o,{type:_n});d.texture.name="UnrealBloomPass.h"+h,d.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(d);let f=new en(r,o,{type:_n});f.texture.name="UnrealBloomPass.v"+h,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),r=Math.round(r/2),o=Math.round(o/2)}let a=Af;this.highPassUniforms=qn.clone(a.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new rt({uniforms:this.highPassUniforms,vertexShader:a.vertexShader,fragmentShader:a.fragmentShader}),this.separableBlurMaterials=[];let l=[3,5,7,9,11];r=Math.round(this.resolution.x/2),o=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this.getSeperableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new se(1/r,1/o),r=Math.round(r/2),o=Math.round(o/2);this.compositeMaterial=this.getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors;let u=ka;this.copyUniforms=qn.clone(u.uniforms),this.blendMaterial=new rt({uniforms:this.copyUniforms,vertexShader:u.vertexShader,fragmentShader:u.fragmentShader,blending:vs,depthTest:!1,depthWrite:!1,transparent:!0}),this.enabled=!0,this.needsSwap=!1,this._oldClearColor=new We,this.oldClearAlpha=1,this.basic=new tn,this.fsQuad=new ui(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this.basic.dispose(),this.fsQuad.dispose()}setSize(e,t){let n=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(n,i);for(let r=0;r<this.nMips;r++)this.renderTargetsHorizontal[r].setSize(n,i),this.renderTargetsVertical[r].setSize(n,i),this.separableBlurMaterials[r].uniforms.invSize.value=new se(1/n,1/i),n=Math.round(n/2),i=Math.round(i/2)}render(e,t,n,i,r){e.getClearColor(this._oldClearColor),this.oldClearAlpha=e.getClearAlpha();let o=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),r&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this.fsQuad.material=this.basic,this.basic.map=n.texture,e.setRenderTarget(null),e.clear(),this.fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=n.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this.fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this.fsQuad.render(e);let a=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this.fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=a.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this.fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this.fsQuad.render(e),a=this.renderTargetsVertical[l];this.fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this.fsQuad.render(e),this.fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,r&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(n),this.fsQuad.render(e)),e.setClearColor(this._oldClearColor,this.oldClearAlpha),e.autoClear=o}getSeperableBlurMaterial(e){let t=[];for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(e*e))/e);return new rt({defines:{KERNEL_RADIUS:e},uniforms:{colorTexture:{value:null},invSize:{value:new se(.5,.5)},direction:{value:new se(.5,.5)},gaussianCoefficients:{value:t}},vertexShader:`varying vec2 vUv;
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
				}`})}getCompositeMaterial(e){return new rt({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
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
				}`})}};Sr.BlurDirectionX=new se(1,0);Sr.BlurDirectionY=new se(0,1);var Rf={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var Xa=class extends bn{constructor(){super();let e=Rf;this.uniforms=qn.clone(e.uniforms),this.material=new Ta({name:e.name,uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader}),this.fsQuad=new ui(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,n){this.uniforms.tDiffuse.value=n.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},pt.getTransfer(this._outputColorSpace)===wt&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hc?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===kc?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Vc?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===lo?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gc&&(this.material.defines.AGX_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this.fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this.fsQuad.render(e))}dispose(){this.material.dispose(),this.fsQuad.dispose()}};var Cf={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new se(1/1024,1/512)}},vertexShader:`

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
	`};var fo=`
  float auroralLatitude(float bearing,float t,float seed){
    float a=bearing+.24+seed*.15;
    return .16+.071*sin(a*2.75+.72+t*.027)+
      .056*sin(a*6.4-.52+t*.061+sin(a*2.0)*1.5)+.019*sin(a*13.1+t*.049);
  }
  vec3 iceSkyReflection(vec3 ray,float t,float seed){
    float a=atan(ray.x,-ray.z),h=asin(clamp(ray.y,-1.,1.));
    float distance=(h-auroralLatitude(a,t,seed)-.065)*4.0;
    float veil=exp(-distance*distance)*(.6+.4*sin(a*5.1+.9+t*.041));
    return vec3(.039,.18,.13)*veil+vec3(.032,.052,.105)*smoothstep(-.04,.38,h);
  }
`,Pf=`
  ${fo}
  vec3 northernCurtain(float bearing,float altitude,float depth,float t,float seed){
    // A fold leans with altitude. The fine streaks continue vertically
    // along the fold, with meter-like spacing preserved as the eye turns.
    float lean=(altitude-.18)*(.26+.17*sin(bearing*3.0+.8+depth));
    float a=bearing+lean+depth*.093;
    float foot=auroralLatitude(a,t,seed)+depth*(.051+.031*sin(a*8.3+depth+t*.035));
    foot+=.012*sin(a*22.3+t*.11+depth);
    float up=altitude-foot;
    float fold=.5+.5*sin(a*9.8+depth*2.8+sin(a*4.1+t*.055)*2.75+t*.064);
    float layer=(1.-.23*depth)*(.22+.78*fold*fold);
    float fineX=a*153.+sin(a*11.9+depth+t*.06)*3.1+t*.14;
    float coarse=noise2(vec2(a*39.+t*.08,2.7+depth*4.9));
    float fiber=noise2(vec2(fineX,11.7+depth*7.3));
    float needles=noise2(vec2(fineX*2.23,4.6+depth));
    float height=.05+.12*coarse+.075*fold;
    float altitudeFall=exp(-max(0.,up)/(height*.66+.01));
    float rays=smoothstep(-.006,.027,up)*altitudeFall*
      (.16+.71*fiber*fiber+.33*needles*needles);
    float lip=up/(.009+.008*coarse);
    float hem=exp(-lip*lip)*(.47+.53*fiber);
    float purple=smoothstep(.027,.14,up)*(.42+.38*seed);
    vec3 oxygen=mix(vec3(.076,.74,.31),vec3(.105,.64,.46),seed);
    vec3 spectrum=mix(oxygen,vec3(.46,.16,.64),purple);
    float high=exp(-max(0.,up)/(.11+coarse*.046))*smoothstep(.025,.089,up);
    vec3 violet=vec3(.145,.028,.20)*high*(.25+.75*fiber)*(.30+.70*fold);
    return layer*(spectrum*rays*1.54+oxygen*hem*.56+violet);
  }
  float starField(vec2 sky,float cells,float rarity){
    vec2 grid=sky*cells,cell=floor(grid);
    vec2 star=.21+.58*vec2(hash21(cell+4.8),hash21(cell+43.7));
    float seed=hash21(cell+180.3);
    vec2 offset=fract(grid)-star;
    float aa=clamp(max(fwidth(grid.x),fwidth(grid.y))*.43,.014,.34);
    float r=.028+.048*hash21(cell+7.1);
    float disk=1.-smoothstep(max(.0,r-aa),r+aa,length(offset));
    return step(rarity,seed)*disk*(r/(r+aa))*(.6+.72*seed);
  }
  vec3 polarSky(vec3 d,float cloud,float t,float seed){
    float a=atan(d.x,-d.z),h=asin(clamp(d.y,-1.,1.));
    float horizon=exp(-max(0.,h)*5.8);
    vec3 color=mix(vec3(.002,.005,.016),vec3(.021,.042,.068),horizon);
    // Azimuth wraps outside the camera's arc. Stars are fixed to the
    // celestial sphere and are occulted by the measured range in the caller.
    vec2 sky=vec2(a,h);
    float stars=starField(sky+1.76,75.,.916)+starField(sky+6.08,31.,.974)*1.31;
    vec3 curtains=northernCurtain(a,h,2.,t,seed)+northernCurtain(a,h,1.,t,seed)+northernCurtain(a,h,0.,t,seed);
    color+=vec3(.61,.70,.91)*stars*smoothstep(.027,.16,h)*(1.-.52*clamp(curtains.g,0.,1.));
    float thinCloud=smoothstep(.38,.68,cloud);
    color+=curtains*smoothstep(-.025,.067,h)*(.98-.19*thinCloud);
    // Faint, forward-scattered moonlight at the upper right.
    float moon=max(0.,dot(d,normalize(vec3(.49,.39,-.77))));
    return color+vec3(.11,.16,.23)*pow(moon,33.);
  }
`;function If({own:s,uniforms:e,environment:t}){let n=s(new Kt({color:7638943,roughness:.68,metalness:0,transmission:0,thickness:.91,ior:1.31,attenuationColor:11123140,attenuationDistance:1.8,clearcoat:0,envMap:t,envMapIntensity:.72,depthWrite:!0,fog:!1}));return n.extensions={...n.extensions,derivatives:!0},n.onBeforeCompile=i=>{Object.assign(i.uniforms,e),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
        ${fo}
        uniform float uTime,uSplit,uFade,uEntranceLight,uNight,uSignal;uniform vec3 uAir,uSunDirection;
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
        totalEmissiveRadiance+=absorption*vec3(.86,1.12,1.28)*scatter*(1.-uNight*.60);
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
        }`).replace("#include <transmission_fragment>",at.transmission_fragment.replace("material.transmission = transmission;","material.transmission=transmission*(1.-masonryPowder*.80);").replace("material.thickness = thickness;","material.thickness=thickness*(1.18-masonryThin*.72);")).replace("#include <opaque_fragment>",`
        if(uNight>.0001){
          // Daytime studio HDRI is fixed. Remove its white highlight floor
          // and reflect the moving emission band on the polished cut faces.
          vec3 bumped=inverseTransformDirection(normal,viewMatrix);
          vec3 broadFace=normalize(mix(masonryFace,bumped,.17));
          vec3 reflected=reflect(-eye,broadFace);
          vec3 sky=iceSkyReflection(reflected,uTime,uSignal);
          float facingMoon=max(0.,dot(broadFace,uSunDirection));
          vec3 moonBody=vec3(.007,.024,.042)*(.47+.53*cutFace)*(1.-masonryJoint*.70);
          moonBody+=vec3(.030,.063,.104)*facingMoon*(.62+.38*cutFace);
          vec3 polarIce=outgoingLight*vec3(.135,.235,.35)+moonBody+
            sky*(.28+.67*compactIce+.37*grazing)*(1.-.49*masonryPowder);
          // Keep chamber transmission and the touch fracture above the ice.
          polarIce+=totalEmissiveRadiance*vec3(.36,.44,.50);
          outgoingLight=mix(outgoingLight,polarIce,uNight);
        }
        outgoingLight=mix(outgoingLight,uAir,uFade);
        #include <opaque_fragment>`)},n.customProgramCacheKey=()=>"lab-glacial-masonry-v9",n}var Lf=`
  #include <common>
  #include <shadowmap_pars_vertex>
`,Df=`
  #include <common>
  #include <packing>
  #include <lights_pars_begin>
  #include <shadowmap_pars_fragment>
  #include <shadowmask_pars_fragment>
`,Nf=s=>({...qn.clone(Ne.lights),...s}),is=Ve.clamp,An=Ve.smoothstep,qa=4.2,Ya=.46;function N_({group:s,own:e,phone:t}){let i=t?14:28,r=4*i,o=Array.from({length:4},()=>new ut(0,0,0,-100)),a=new Float32Array(4),l=new wa(1),c=e(new Pa);c.setAttribute("position",l.getAttribute("position")),c.setAttribute("normal",l.getAttribute("normal")),l.dispose();let u=new Float32Array(r*4),h=52881,d=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296);for(let x=0;x<r;x++)u.set([d(),d(),d(),Math.floor(x/i)],x*4);c.setAttribute("aChip",new Ot(u,4)),c.instanceCount=r;let f={value:0},g=e(new rt({uniforms:{uTime:f,uOrigin:{value:o},uAngle:{value:a}},vertexShader:`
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
    }`})),v=new Xe(c,g);v.name="Splinters shed from the ice joint",v.frustumCulled=!1,v.visible=!1,s.add(v);let m=0,p=-100,y=0;return{shed(x,_,w){o[m].set(x.x,x.y,x.z,_),a[m]=w,m=(m+1)%4,p=_,y++},update(x,_){f.value=x,v.visible=_&&x-p<1.04},get count(){return y}}}function U_(s,e,t,n=!1){if(e<=.2)return 0;let i=n?1.15+t*.22:.1+e*.65+t*.16,r=n?2.8:2.35;return 1-Ve.smootherstep(s,i,i+r)}function Uf({group:s,own:e,uniforms:t,noise:n,random:i,heightAt:r,environment:o,phone:a,mid:l}){let c=a?10:l?16:22,u=Ya,h=.83,d=1.46,f=7,g=(h+d)/2,v=1.07,m=new R(0,3.12,0),p=1.08,y=.77,x=3.9,_=3.74,w=.8,E=(Ae,Oe)=>(x-Oe)*Math.cos(Math.max(0,Ae)),T=(Ae,Oe)=>y+(Ae<0?Ae*_:(_-Oe)*Math.sin(Ae)),L=new R,b=new R,A=new R,D=new se,O=If({own:e,environment:o,uniforms:{...t,uFaultOrigin:{value:L},uFaultAcross:{value:b},uFaultUp:{value:A},uFaultWave:{value:D}}}),q=[-y/_,0,.22,.45,.71,1.03,Math.PI/2],I=[14,14,12,10,7,2].map((Ae,Oe)=>{let C=q[Oe],B=q[Oe+1],V=(C+B)/2;return{low:C,high:B,count:Ae,r:E(V,w/2),y:T(V,w/2)}}),F=I.length,H=F+1,ee=I.length+2,k=new Map;function z(Ae,Oe=c,C=null,B=!1,V=null){let G=new mn(1,1,1,Oe,Oe,Oe),W=G.attributes.position,we=new Float32Array(W.count*3),le=new R,Pe=new R,Ge=new R,$e=.055+Ae*.0017;for(let ke=0;ke<W.count;ke++){le.fromBufferAttribute(W,ke),Pe.copy(le).clampScalar(-.5+$e,.5-$e),Ge.copy(le).sub(Pe).normalize(),le.copy(Pe).addScaledVector(Ge,$e);let _e=Ae*7.17,Ft=Ae*3.91,Mt=(n(le.x*4.2+_e,le.y*3.8+le.z*2.9+Ft)-.5)*.017,an=Math.pow(n(le.x*13.7+le.y*4.3+_e,le.z*12.1-le.y*6.7+Ft),3)*.021,xt=(n(le.x*31+le.z*11+_e,le.y*29+le.z*16+Ft)-.5)*.004,je=An(Math.max(Math.abs(le.x),Math.abs(le.z)),.26,.5);if(le.addScaledVector(Ge,Mt-an*je+xt),le.x+=Math.sin(le.y*3.4+le.z*2.1+Ae)*.003,le.y+=Math.sin(le.x*5.6+le.z*4.1+Ae*2)*.003,we.set([le.x,le.y,le.z],ke*3),C){let ln=Ve.lerp(C.low,C.high,is(.5+le.y*.991,0,1)),dt=(.5-le.z)*w,At=E(ln,dt),En=le.x*Math.PI*2/C.count*.989;if(le.set(Math.sin(En)*At,T(ln,dt)-C.y,Math.cos(En)*At-C.r),V){let jt=V.angle-u,wn=le.x*V.scale.x*Math.cos(jt)+le.z*Math.sin(jt)+V.rest.x*Math.cos(u)-V.rest.z*Math.sin(u),St=h+.065,cn=1.12+v+Math.sqrt(Math.max(0,St**2-wn**2)),yt=p+T(C.low,dt),Ct=p+T(C.high,dt),Pn=is((le.y+V.rest.y-yt)/(Ct-yt),0,1);le.y+=Math.max(0,cn-yt)*(1-Pn)}}else if(B){let ln=le.x*Math.PI/f*.975,dt=g+le.y*(d-h);le.set(Math.sin(ln)*dt,Math.cos(ln)*dt-g,le.z*1.94)}W.setXYZ(ke,le.x,le.y,le.z)}G.deleteAttribute("normal"),G.deleteAttribute("uv"),G.setAttribute("aSurface",new it(we,3));let nt=_r(G,1e-5);return G.dispose(),nt.computeVertexNormals(),nt.computeBoundingSphere(),e(nt)}let Q=[];I.forEach(({r:Ae,y:Oe,count:C},B)=>{let V=B===I.length-1,G=Math.PI*2/C,W=we=>{let le=(we+C)%C;if(B<2&&le===0)return G/2-.329;if(B<2&&le===1)return .329-G/2;let Pe=(le-.5)*G,Ge=Math.abs(Math.atan2(Math.sin(Pe),Math.cos(Pe))),$e=B===1?.46*An(Ge,.36,1.6):0;return V?0:G*($e+(n(le*1.63,B*2.37)-.5)*.21)};for(let we=0;we<C;we++){let le=W(we),Pe=W(we+1),Ge=(we+(B<2?0:B%2?.47:.16))*G+u+(le+Pe)*.5;if(B<2&&we===0)continue;let $e=i();Q.push({rest:new R(Math.sin(Ge)*Ae,p+Oe,Math.cos(Ge)*Ae),angle:Ge+(i()-.5)*.008,pitch:(i()-.5)*.009,roll:(i()-.5)*.012,scale:new R(1+(Pe-le)/G,1,1),seed:$e,row:B,crown:V,family:B,rowWeight:B/(I.length-1),hover:0,velocity:0,struckAt:-100,pickRadius:Math.max(.6,Math.PI*Ae/C),flight:new R(Math.sin(Ge)*(5+i()*3),3+B*.65+i()*2,Math.cos(Ge)*(5+i()*3))})}});for(let Ae of Q){let Oe=Math.atan2(Math.sin(Ae.angle-u),Math.cos(Ae.angle-u));Ae.row===2&&Math.abs(Oe)<.61&&(Ae.family=ee++,k.set(Ae.family,Ae))}function j(Ae,Oe,C,B,V,G=1.94,W=F){let le=i();Q.push({rest:new R(Ae*Math.cos(u)+3.97*Math.sin(u),1.12+Oe,-Ae*Math.sin(u)+3.97*Math.cos(u)),angle:u,pitch:0,roll:C,scale:new R(B,V,G),seed:le,row:Oe<.85?0:1,family:W,rowWeight:.18,hover:0,velocity:0,struckAt:-100,pickRadius:.67,flight:new R(Math.sin(u)*6+Ae,2.5+Oe,Math.cos(u)*6)})}for(let Ae of[-g,g])j(Ae,.26,0,d-h,.515),j(Ae,.785,0,d-h,.52);for(let Ae=0;Ae<f;Ae++){let Oe=(Ae+.5)/f*Math.PI;j(Math.cos(Oe)*g,v+Math.sin(Oe)*g,Oe-Math.PI/2,1,1,1,H)}let re=new bs,X=d-.14;re.moveTo(-X,0),re.lineTo(-X,v),re.absarc(0,v,X,Math.PI,0,!0),re.lineTo(X,0),re.lineTo(h,0),re.lineTo(h,v),re.absarc(0,v,h,0,Math.PI,!1),re.lineTo(-h,0),re.closePath();let oe={uLamp:t.uEntranceLight,uCut:t.uCutRelief,uOpacity:{value:1}},ve=e(new rt({uniforms:oe,transparent:!0,vertexShader:"varying vec3 vPassage;void main(){vPassage=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uCut;uniform float uLamp,uOpacity;varying vec3 vPassage;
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
      }`})),ge=new Xe(e(new ba(re,{depth:2.87,steps:1,curveSegments:a?12:24,bevelEnabled:!0,bevelSegments:2,bevelSize:.025,bevelThickness:.025})),ve);ge.name="Recessed ice entrance",ge.rotation.y=u,ge.position.set(Math.sin(u)*1.99,1.12,Math.cos(u)*1.99),ge.castShadow=!0,ge.receiveShadow=!0,s.add(ge);let Me=new bs;Me.moveTo(-h,0),Me.lineTo(-h,v),Me.absarc(0,v,h,Math.PI,0,!0),Me.lineTo(h,0),Me.closePath();let be=e(new rt({uniforms:oe,transparent:!0,vertexShader:"varying vec2 vWall;void main(){vWall=position.xy;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`uniform sampler2D uCut;uniform float uLamp,uOpacity;varying vec2 vWall;
      void main(){
        vec2 d=(vWall-vec2(.26,.62))*vec2(1.28,.9);
        float crystal=texture2D(uCut,vWall*.82).r;
        float crease=d.x+.16*d.y+.045*sin(d.y*10.)+(crystal-.5)*.1;
        float glow=exp(-abs(crease)*5.5-abs(d.y)*2.6)*(.65+crystal*.65);
        float filament=exp(-abs(crease)*67.-abs(d.y)*4.1);
        vec3 light=vec3(.026,.049,.061)*(.50+crystal)+vec3(2.1,.86,.22)*(glow+3.4*filament)*uLamp;
        gl_FragColor=vec4(light,uOpacity);
      }`})),te=new Xe(e(new Sa(Me,a?12:24)),be);te.name="Far wall inside the entrance",te.rotation.y=u,te.position.set(Math.sin(u)*1.98,1.12,Math.cos(u)*1.98),te.receiveShadow=!0,s.add(te);let ce=new Ri(14807807,48,13,2);ce.position.set(0,3.35,.4),s.add(ce),e(ce.shadow);let Ee=new Ri(16764051,8,5,2);Ee.position.set(Math.sin(u)*3.02,1.81,Math.cos(u)*3.02),s.add(Ee),e(Ee.shadow);let P=new gt,ae=[],Z=0;for(let Ae=0;Ae<ee;Ae++){let Oe=Q.filter(Pe=>Pe.family===Ae),C=k.get(Ae),B=C?C.row:Ae,V=z(B,c,I[B],Ae===H,C);V.computeBoundingBox();let G=new Float32Array(Oe.length*4),W=new Float32Array(Oe.length*4),we=new Float32Array(Oe.length),le=new Mn(V,O,Oe.length);le.name=`Sculpted frost course ${Ae+1}`,le.castShadow=!0,le.receiveShadow=!0,le.frustumCulled=!1,le.instanceMatrix.setUsage(xr),Oe.forEach((Pe,Ge)=>{Pe.mesh=le,Pe.instance=Ge,Pe.pull=new se,Pe.pullRight=new R,Pe.grip=0,Pe.gripVelocity=0,P.rotation.set(Pe.pitch,Pe.angle,Pe.roll,"YXZ"),Pe.seatedRotation=P.quaternion.clone(),Pe.rotation=P.quaternion.clone(),Pe.faultDistance=1/0,Pe.peelSide=Math.sign(Pe.rest.x*Math.cos(u)-Pe.rest.z*Math.sin(u))||1;let $e=(1-Math.cos(Pe.angle-u))*.5;Pe.releaseDelay=.015+.13*(1-Pe.rowWeight)+$e*.15+Pe.seed*.036,Pe.rest.toArray(G,Ge*4),G[Ge*4+3]=Pe.seed,Pe.seatedRotation.toArray(W,Ge*4)}),V.setAttribute("aSeat",new Ot(G,4)),V.setAttribute("aSeatRotation",new Ot(W,4)),V.setAttribute("aEnergy",new Ot(we,1).setUsage(xr)),Z+=V.index.count/3*Oe.length,s.add(le),ae.push({mesh:le,members:Oe,energy:we})}let ne=a?3:5,Y=z(7,a?8:14),he=new Mn(Y,O,ne),pe=new Float32Array(ne*4),M=new Float32Array(ne*4);for(let Ae=0;Ae<ne;Ae++){let Oe=(Ae%2?1:-1)*(1.55+i()*.55),C=6.8+i()*4.3,B=Math.sin(Oe)*C,V=Math.cos(Oe)*C;P.scale.set(.14+i()*.3,.08+i()*.14,.16+i()*.24),P.position.set(B,r(B,V)-P.scale.y*.12,V),P.rotation.set(i()*.7,i()*6.28,i()*.46,"YXZ"),P.updateMatrix(),he.setMatrixAt(Ae,P.matrix),P.position.toArray(pe,Ae*4),pe[Ae*4+3]=i(),P.quaternion.toArray(M,Ae*4)}Y.setAttribute("aSeat",new Ot(pe,4)),Y.setAttribute("aSeatRotation",new Ot(M,4)),Y.setAttribute("aEnergy",new Ot(new Float32Array(ne),1)),he.castShadow=!0,he.receiveShadow=!0,he.instanceMatrix.needsUpdate=!0,s.add(he);let S=[new se(0,p)];for(let Ae=0;Ae<=32;Ae++){let Oe=Ve.lerp(q[0],Math.PI/2,Ae/32);S.push(new se(E(Oe,w+.13),p+T(Oe,w+.13)))}let N=new Xe(e(new dr(S,a?48:80)),e(new rt({uniforms:t,depthWrite:!0,side:Vn,vertexShader:"varying vec3 vNormal,vView,vLocal;void main(){vec4 mv=modelViewMatrix*vec4(position,1.);vLocal=position;vNormal=normalMatrix*normal;vView=-mv.xyz;gl_Position=projectionMatrix*mv;}",fragmentShader:`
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
      }`})));N.name="Luminous ice chamber with a shaded entrance",s.add(N);let K=new es,$=new se,J=new R,Ie=new pn(m,3.8),Se=new pn,Re=new R,Ue=new R,Fe=new R,de=Q.map(()=>new R),Ze=new Map(Q.map((Ae,Oe)=>[Ae,Oe])),De=new R,Ke=new R,Ye=new Un,He=new R(0,1,0),ie=new R(1,0,0),xe=0,Ce=0,Te=0,ue=0,U=0,fe=0,ye=-100,Le=0,ze=0,Je=null,ot=null,qe=new se,st=new R,ct=new R(1,0,0),mt=new Xe(ae[0].mesh.geometry,O),Pt=new tt,It=[],vn=N_({group:s,own:e,phone:a}),Sn=null,ii=NaN,Cn=NaN,Bn=null;function Ht(Ae,Oe,C){C.mesh.getMatrixAt(C.instance,Pt),st.copy(Ae).sub(s.position).applyMatrix4(Pt.invert()),vn.shed(Ue.copy(Ae).sub(s.position),Oe,C.angle)}function si(Ae,Oe,C){if(De.copy(Ae).sub(de[Ze.get(Oe)]).applyQuaternion(Ye.copy(Oe.rotation).invert()).applyQuaternion(Oe.seatedRotation).add(Oe.rest),!(C-ye<.36&&L.distanceToSquared(De)<3.6)){ye=C,L.copy(De),Ke.copy(De).sub(m).normalize(),b.crossVectors(Math.abs(Ke.y)>.91?ie:He,Ke).normalize(),b.applyAxisAngle(Ke,(Oe.seed-.5)*1.18),A.crossVectors(Ke,b);for(let B of Q)B.faultDistance=Math.max(0,B.rest.distanceTo(L)-B.pickRadius*.67)}}return{pick(Ae,Oe,C=!1){if(!Ae)return null;if(!C&&Oe===Sn&&Ae.x===ii&&Ae.y===Cn)return Bn;$.set(Ae.x,Ae.y),K.setFromCamera($,Oe);let B=1/0,V=null;for(let G=0;G<Q.length;G++){let W=Q[G];if(C){if(W.mesh.getMatrixAt(W.instance,Pt),mt.matrixWorld.multiplyMatrices(s.matrixWorld,Pt),mt.geometry=W.mesh.geometry,Se.copy(mt.geometry.boundingSphere).applyMatrix4(mt.matrixWorld),!K.ray.intersectsSphere(Se))continue;It.length=0,mt.raycast(K,It);for(let we of It)we.distance<B&&(B=we.distance,V={index:-1,block:G,point:we.point});continue}if(Se.center.copy(de[G]).add(s.position),Se.radius=W.pickRadius,K.ray.intersectSphere(Se,Re)){let we=Re.distanceToSquared(Oe.position);we<B&&(B=we,V={index:-1,block:G,point:Re.clone()})}}return C||(Sn=Oe,ii=Ae.x,Cn=Ae.y,Bn=V),V},beginGrip(Ae,Oe){let C=Q[Ae?.block];return!C||C.row===0||ue>.15?!1:(Je=ot=C,C.pullRight.copy(ct),qe.set(0,0),Ht(Ae.point,Oe,C),!0)},moveGrip(Ae,Oe){qe.set(is(Ae*6,-2,2),is(Oe*5,-1,1.65))},endGrip(Ae){Je&&(Je.mesh.getMatrixAt(Je.instance,Pt),Ue.copy(st).applyMatrix4(Pt),Je.grip>.35&&vn.shed(Ue,Ae,Je.angle),Je=null)},strike(Ae,Oe){Ue.copy(Ae).sub(s.position),t.uProbe.value.set(Ue.x,Ue.y,Ue.z,Oe);let C=0,B=1/0;for(let V=0;V<Q.length;V++){let G=de[V].distanceToSquared(Ue);G<3.2&&(Q[V].struckAt=Oe),G<B&&(C=V,B=G)}ue<.62&&si(Ue,Q[C],Oe)},update({cp:Ae,time:Oe,arrivalTime:C=Oe,camera:B,pointer:V,paused:G}){let W=G?0:is(Oe-xe,0,.05);xe=Oe,ue=An(Ae,.14,.9),ge.visible=Ae<.7,te.visible=ge.visible,N.visible=ue<.2,oe.uOpacity.value=1-An(ue,.12,.58);let we=Ae<.76,le=!1;Je&&we&&!G?(J.copy(Je.rest),le=!0,t.uProbe.value.set(J.x,J.y,J.z,Oe)):V&&we&&!G&&($.set(V.x,V.y),K.setFromCamera($,B),Ie.center.copy(m).add(s.position),le=!!K.ray.intersectSphere(Ie,J),le&&(J.sub(s.position),t.uProbe.value.set(J.x,J.y,J.z,Oe))),U=is(C/qa,0,1);let Pe=1-An(Ae,.04,.38);Ce=0,Te=0,fe=0,ze=0,ct.setFromMatrixColumn(B.matrixWorld,0),vn.update(Oe,Ae<.75);let Ge=Oe-ye;if(!G){let ke=le&&ye>=0&&J.distanceToSquared(L)<6.8?.49:0;Le+=(ke-Le)*(1-Math.exp(-W*(ke?5:2.7)))}D.x=Math.min(2.82,Math.max(0,Ge)*5.6),D.y=Math.max(Le,1-An(Ge,.52,1.85))*(1-An(ue,.18,.62));let $e=0;for(let ke of ae)ke.members.forEach((_e,Ft)=>{let Mt=Je===_e;if(Mt||_e.grip!==0||_e.gripVelocity!==0){let Lt=Mt?1:0,Li=_e.grip-Lt,Di=Mt?14:6.8,os=Mt?10:12,Is=os*W,vo=Math.exp(-Di*W),xo=Math.sin(Is),Ls=Math.cos(Is),mi=(_e.gripVelocity+Di*Li)/os,yo=Li*Ls+mi*xo;_e.grip=Lt+yo*vo,_e.gripVelocity=vo*(os*(mi*Ls-Li*xo)-Di*yo),!Mt&&Math.abs(_e.grip)+Math.abs(_e.gripVelocity)<.002&&(_e.grip=_e.gripVelocity=0),Mt&&_e.pull.lerp(qe,1-Math.exp(-W*16))}let an=le?J.distanceToSquared(_e.rest):1e3,xt=Math.exp(-an*.22)*(_e.row===0?0:1)*(1-ue),je=5.2,ln=Math.exp(-je*W),dt=_e.hover-xt,At=(_e.velocity+je*dt)*W;_e.hover=xt+(dt+At)*ln,_e.velocity=(_e.velocity-je*At)*ln,_e.hover>.045&&Ce++;let En=is((ue-_e.releaseDelay)/(1-_e.releaseDelay),0,1),jt=An(En,0,1),wn=Math.sin(Math.PI*En)*(.14+_e.rowWeight*.48),St=_e.row<3?0:_e.rowWeight*.005*(.5+.5*Math.sin(Oe*.42+_e.seed*6.28)),cn=Math.exp(-Math.max(0,Oe-_e.struckAt)*3.6),yt=Ge-_e.faultDistance/5.6,Ct=_e.row===0?0:An(yt,0,.12)*(1-An(yt,.13,.66))*(1-An(_e.faultDistance,.35,2.7))*(1-ue);Ct>.04&&ze++;let Pn=_e.hover*(.48+_e.rowWeight*1.27)+St+(_e.row>0?cn*(.2+_e.rowWeight*.25):0)+Ct*.27,me=U_(C,_e.row===0?0:_e.rowWeight,_e.seed,_e.crown)*Pe,Be=is((_e.rowWeight-.2)/.8,0,1),et=Math.pow(Be,1.15)*(_e.crown?2.1:1.46)*me,Et=Be*.26*me;fe=Math.max(fe,et),Fe.copy(_e.rest).addScaledVector(_e.flight,jt);let kt=_e.hover*(.26+_e.rowWeight*.22)+Et+Ct*.2;Fe.x+=Math.sin(_e.angle)*kt+Math.cos(_e.angle)*wn*_e.peelSide,Fe.z+=Math.cos(_e.angle)*kt-Math.sin(_e.angle)*wn*_e.peelSide,Fe.y+=Pn+et+wn*.56;let Vt=_e.grip*(1-ue);Te=Math.max(Te,Pn+et+Vt*(.8+_e.pull.y)),Fe.addScaledVector(_e.pullRight,Vt*_e.pull.x),Fe.x+=Math.sin(_e.angle)*Vt*.8,Fe.z+=Math.cos(_e.angle)*Vt*.8,Fe.y+=Vt*(.8+_e.pull.y),P.position.copy(Fe),P.rotation.set(_e.pitch+_e.hover*((_e.seed-.5)*.68+Be*.18)+jt*(_e.seed-.5)*1.8+me*Be*(_e.seed-.5)*.48+wn*.56+Ct*.11+Vt*.21,_e.angle+_e.hover*(_e.seed-.5)*.48+jt*(_e.seed-.5)*2.4+me*Be*(_e.seed-.5)*.4+Vt*_e.pull.x*.18,_e.roll+_e.hover*(_e.seed-.5)*.58+jt*(_e.seed-.5)*1.2+me*Be*(_e.seed-.5)*.36-wn*_e.peelSide*.35-Vt*_e.pull.x*.16,"YXZ"),_e.rotation.copy(P.quaternion),P.scale.copy(_e.scale),P.updateMatrix(),ke.mesh.setMatrixAt(Ft,P.matrix),ke.energy[Ft]=_e.hover+cn+Math.max(0,Vt)*.55,$e=Math.max($e,_e.hover+cn),de[Ze.get(_e)].copy(Fe)}),ke.mesh.instanceMatrix.needsUpdate=!0,ke.mesh.geometry.attributes.aEnergy.needsUpdate=!0;t.uIceEnergy.value=$e;let nt=.54+(1-An(C,.6,qa))*.46*Pe;t.uEntranceLight.value=(nt+$e*.95+An(ue,0,.18)*.45)*(1-An(ue,.12,.65)),ce.intensity=48*t.uEntranceLight.value,Ee.intensity=5.8*t.uEntranceLight.value,Sn=null},diagnostics:()=>({iceBlocks:Q.length,iceTriangles:Z,blockVariants:ee,blockDivisions:c,debris:ne,courses:I.length,crownStones:2,archStones:f,hovered:Ce,maxLift:+Te.toFixed(3),split:+ue.toFixed(3),arrival:+U.toFixed(3),arrivalLift:+fe.toFixed(3),faultBrightness:+D.y.toFixed(3),reactingStones:ze,grip:{held:Je!==null,block:ot?Ze.get(ot):-1,amount:+(ot?.grip??0).toFixed(3),pull:ot?.pull.toArray()??[0,0],flakes:vn.count},interiorLight:+t.uEntranceLight.value.toFixed(3)})}}var Ff=`
  varying vec2 vUv;
  void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
`,hi=new se(.94,-.34).normalize(),As=`
  const vec2 windDirection=vec2(${hi.x.toFixed(6)},${hi.y.toFixed(6)});
  float gustAt(vec2 ground,vec2 front){
    float offset=(dot(ground,windDirection)-front.y)*.20;
    return front.x*exp(-offset*offset)*(1.-smoothstep(16.,30.,length(ground)));
  }
`;function F_({parent:s,own:e,uniforms:t,heightAt:n,phone:i,mid:r}){let o=[[-11.6,5.35,8.2,1.04],[2.6,6.1,9.1,.92],[-12.4,-4.4,11.6,.8],[4.3,-3.8,10,1.04],[-8.9,10.3,8.6,.76],[-15.7,-8.3,9.7,.92]],a=i?4:r?5:o.length,l=i?12:18,c=4,u=[],h=[],d=[];for(let m=0;m<a;m++){let[p,y,x,_]=o[m];for(let w=0;w<2;w++){let E=u.length/3,T=m*1.78+w*.83;for(let L=0;L<=l;L++){let b=L/l,D=Math.sin(b*Math.PI*(1.2+w*.5)+T)*.32+(w-.5)*(.2+b*.97),O=p+hi.x*b*x-hi.y*D,q=y+hi.y*b*x+hi.x*D,I=n(O,q);for(let F=0;F<=c;F++){let H=F/c;if(u.push(O,I+.018,q),h.push(b,H,T,_),L<l&&F<c){let ee=E+L*(c+1)+F,k=ee+c+1;d.push(ee,k,ee+1,ee+1,k,k+1)}}}}}let f=e(new lt);f.setAttribute("position",new Qe(u,3)),f.setAttribute("aFlow",new Qe(h,4)),f.setIndex(d);let g=e(new rt({uniforms:t,transparent:!0,depthWrite:!1,side:qt,forceSinglePass:!0,vertexShader:`
      ${As}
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
      ${As}
      uniform float uTime,uFade,uNight;uniform vec3 uSunDirection;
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
        powder*=mix(vec3(1.),vec3(.096,.212,.31),uNight);
        opacity+=edge*lip*rim*(.11+gust*.23)*(1.-uFade);
        gl_FragColor=vec4(powder*(.9+vapor*.34+gust*.23),opacity);
      }`})),v=new Xe(f,g);return v.name="Blowing snow along the lee of the banks",v.frustumCulled=!1,s.add(v),a}function Of({parent:s,own:e,uniforms:t,heightAt:n,random:i,phone:r,mid:o}){let a=r?420:o?820:1400,l=new Float32Array(a*3),c=new Float32Array(a),u=new Float32Array(a),h=new Float32Array(a*2);for(let m=0;m<a;m++){let p=i()*Math.PI*2,y=4+Math.pow(i(),.75)*12,x=Math.sin(p)*y,_=Math.cos(p)*y;if(m<a*.76){let w=n(x,_);l.set([x,w+.026+i()*.09,_],m*3),h[m*2]=n(x+hi.x*1.6,_+hi.y*1.6)-w,h[m*2+1]=n(x+hi.x*3.2,_+hi.y*3.2)-w}else{let w=.16+i()*1.2,E=3.95*Math.cos(w);l.set([Math.sin(p)*E,1.85+3.74*Math.sin(w),Math.cos(p)*E],m*3),u[m]=1}c[m]=i()}let d=e(new lt);d.setAttribute("position",new it(l,3)),d.setAttribute("aSeed",new it(c,1)),d.setAttribute("aRime",new it(u,1)),d.setAttribute("aPathHeight",new it(h,2));let f=e(new rt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      ${As}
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
      uniform float uNight;varying float vAlpha,vLight;
      void main(){
        vec2 p=gl_PointCoord-.5;p=vec2(p.x+p.y*.18,p.y*2.7);
        float r=dot(p,p);if(r>.25)discard;
        float edge=1.-smoothstep(.025,.25,r);
        gl_FragColor=vec4(mix(vec3(.74,.85,1.),vec3(.12,.29,.43),uNight)*vLight,edge*vAlpha);
      }`})),g=new Gn(d,f);g.name="Wind lifting loose frost around the igloo",g.frustumCulled=!1,s.add(g);let v=F_({parent:s,own:e,uniforms:t,heightAt:n,phone:r,mid:o});return{count:a,plumes:v}}var Za=class extends bn{constructor({camera:e,lighting:t,phone:n,mid:i}){super(),this.lighting=t,this.scale=n?.45:i?.4:.5,this.target=new en(1,1,{type:_n,minFilter:Xt,magFilter:Xt,depthBuffer:!1,stencilBuffer:!1}),this.uniforms={tDepth:{value:null},tShadow:{value:null},uProjectionInverse:{value:e.projectionMatrixInverse},uCameraWorld:{value:e.matrixWorld},uEye:{value:e.position},uLightMatrix:{value:t.sun.shadow.matrix},uLightTexel:{value:new se(1,1).divide(t.sun.shadow.mapSize)},uLightReady:{value:0},uLightDirection:{value:new R},uTime:t.clock,uEnergy:t.energy,uGust:t.gust||{value:new se},uNight:t.night||{value:0},uEntrance:t.entrance,uDoorDirection:t.doorDirection,uOpening:{value:1},uGroundY:{value:0}},this.fog=new rt({uniforms:this.uniforms,defines:{AIR_STEPS:n?8:i?12:16},depthTest:!1,depthWrite:!1,vertexShader:Ff,fragmentShader:`
        #include <packing>
        ${As}
        uniform sampler2D tDepth,tShadow;
        uniform mat4 uProjectionInverse,uCameraWorld,uLightMatrix;
        uniform vec3 uEye,uLightDirection;uniform vec2 uLightTexel,uDoorDirection,uGust;
        uniform float uTime,uEnergy,uOpening,uGroundY,uLightReady,uEntrance,uNight;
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
            radiance*=mix(vec3(1.),vec3(.052,.122,.20),uNight);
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
        }`}),this.composite=new rt({uniforms:{tDiffuse:{value:null},tFog:{value:this.target.texture},tDepth:{value:null},uFogTexel:{value:new se(1,1)},uNear:{value:e.near},uFar:{value:e.far}},depthTest:!1,depthWrite:!1,vertexShader:Ff,fragmentShader:`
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
        }`}),this.quad=new ui(this.fog)}update(e){this.uniforms.uOpening.value=1-Ve.smoothstep(e,.64,1.02),this.uniforms.uGroundY.value=this.lighting.ground.position.y,this.enabled=this.uniforms.uOpening.value>.001}setSize(e,t){let n=Math.min(this.scale,960/Math.max(e,t)),i=Math.max(1,Math.ceil(e*n)),r=Math.max(1,Math.ceil(t*n));this.target.setSize(i,r),this.composite.uniforms.uFogTexel.value.set(1/i,1/r)}render(e,t,n){let i=this.lighting.sun;this.uniforms.tDepth.value=n.depthTexture,this.uniforms.tShadow.value=i.shadow.map?.texture??null,this.uniforms.uLightReady.value=i.shadow.map?1:0,this.uniforms.uLightDirection.value.copy(i.position).sub(i.target.position).normalize(),this.composite.uniforms.tDepth.value=n.depthTexture,this.composite.uniforms.tDiffuse.value=n.texture,this.quad.material=this.fog,e.setRenderTarget(this.target),this.quad.render(e),this.quad.material=this.composite,e.setRenderTarget(this.renderToScreen?null:t),this.quad.render(e)}dispose(){this.target.dispose(),this.fog.dispose(),this.composite.dispose(),this.quad.dispose()}};var Ka=5.6,Ci=17,Cu=`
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
`;function Bf({parent:s,own:e,heightAt:t,pickIce:n,phone:i,mid:r}){let o=i?256:r?320:448,a=o/(Ci*2),l=new Uint8Array(o*o*4),c=new Float32Array(o*o),u=e(new ys(l,o,o,dn));u.name="Brushed snow relief",u.minFilter=u.magFilter=Xt,u.needsUpdate=!0;let h={uSnowWake:{value:u},uWakeAge:{value:0},uWakeActive:{value:0}},d=i?80:r?144:224,f=e(new lt),g=new Float32Array(d*3),v=new Float32Array(d*4);for(let be=0;be<d;be++)v[be*4+3]=-100;let m=new it(g,3).setUsage(xr),p=new it(v,4).setUsage(xr);f.setAttribute("position",m),f.setAttribute("aFlight",p);let y=e(new rt({uniforms:{uWakeTime:{value:0},uPixel:{value:1}},transparent:!0,depthWrite:!1,vertexShader:`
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
    }`})),x=new Gn(f,y);x.name="Snow displaced by the brush",x.frustumCulled=!1,x.visible=!1,s.add(x);let _=new es,w=new R,E=new se,T=new se(1/0,1/0),L=new Tn(new R(-Ci,0,-Ci),new R(Ci,9,Ci)),b=new Fn,A=new R,D=new R,O=new R,q=!1,I=!1,F=0,H=0,ee=-100,k=0,z=6239,Q=-100,j=0,re=0,X=()=>(z=Math.imul(z,1664525)+1013904223>>>0,z/4294967296),oe=()=>{I=!1,q=!1,T.set(1/0,1/0)};function ve(be,te){if(_.setFromCamera(be,te),b.copy(_.ray),b.origin.sub(s.position),!L.containsPoint(b.origin)&&!b.intersectBox(L,D))return!1;let ce=L.containsPoint(b.origin)?.08:b.origin.distanceTo(D)+.01,Ee=ce;for(let P=0;P<64;P++){if(b.at(ce,A),!L.containsPoint(A))return!1;if(P&&A.y<=t(A.x,A.z)){for(let Z=0;Z<7;Z++){let ne=(Ee+ce)*.5;b.at(ne,O),O.y>t(O.x,O.z)?Ee=ne:ce=ne}if(b.at(ce,w),Math.abs(w.x)>Ci-.7||Math.abs(w.z)>Ci-.7||Math.hypot(w.x,w.z)<3.85)return!1;let ae=n(be,te);return!ae||b.origin.distanceToSquared(w)<_.ray.origin.distanceToSquared(ae.point)}Ee=ce,ce+=.58}return!1}function ge(be,te,ce,Ee,P,ae,Z){let ne=(be+Ci)*a-.5,Y=(te+Ci)*a-.5,he=Math.ceil(ce*1.5*a),pe=Math.round((Ee-re)*128);for(let M=Math.max(0,Math.floor(Y-he));M<=Math.min(o-1,Math.ceil(Y+he));M++)for(let S=Math.max(0,Math.floor(ne-he));S<=Math.min(o-1,Math.ceil(ne+he));S++){let N=(S-ne)/(a*ce),K=(M-Y)/(a*ce),$=N*P+K*ae,J=N*ae-K*P,Ie=Math.hypot($*.91,J);if(Ie>1.42)continue;let Se=S+M*o,Re=Se*4,Ue=.84+.16*Math.sin(S*17.31+M*11.23),Fe=Math.exp(-Math.pow(Ie/.64,4))*Z,de=Math.exp(-Math.pow((Ie-.91)/.25,2))*Ue*(.82+.18*J),Ze=1-Ve.smoothstep(Ee-c[Se],1.4,Ka);l[Re]=Math.round(Math.max(l[Re]*Ze,Fe*255)),l[Re+1]=Math.round(Math.max(l[Re+1]*Ze,de*255)*(1-Fe*.35)),l[Re+2]=pe>>8,l[Re+3]=pe&255,c[Se]=Ee}for(let M=0;M<3;M++){let S=M%2?1:-1,N=ce*(.54+X()*.55),K=be-ae*S*N,$=te+P*S*N;g[k*3]=K,g[k*3+1]=t(K,$)+.025,g[k*3+2]=$;let J=.23+X()*.52;v.set([-ae*S*J+P*.2,.32+X()*.62,P*S*J+ae*.2,Ee],k*4),k=(k+1)%d}}function Me(be,te,ce,Ee){if(!ve(be,te))return oe(),T.copy(be),Q=ce,!1;q=!0,T.copy(be),Q=ce;let P=w.x-E.x,ae=w.z-E.y,Z=Math.hypot(P,ae);if(I&&!Ee&&Z<.034)return!0;let ne=Z>0?Ve.clamp(-(E.x*P+E.y*ae)/(Z*Z),0,1):0,Y=Math.hypot(E.x+ne*P,E.y+ne*ae)>3.85,he=I&&Y&&Z<3&&!Ee,pe=he?Math.ceil(Z/.084):1,M=he?P/Z:.89,S=he?ae/Z:.456,N=(i?.27:.215)+Math.min(.075,he?Z*.04:0);he?H+=Z:F++;for(let K=1;K<=pe;K++){let $=K/pe;ge(he?E.x+P*$:w.x,he?E.y+ae*$:w.z,N,ce,M,S,he?1:.94)}return E.set(w.x,w.z),I=!0,ee=ce,u.needsUpdate=!0,m.needsUpdate=!0,p.needsUpdate=!0,!0}return{uniforms:h,get contact(){return q},tap(be,te,ce){return Me(be,te,ce,!0)},update({cp:be,time:te,camera:ce,pointer:Ee,paused:P,dpr:ae}){if(te-re>500){re=te-Ka;for(let ne=0;ne<c.length;ne++){let Y=4*ne;if(c[ne]<=re){l[Y]=l[Y+1]=0;continue}let he=Math.round((c[ne]-re)*128);l[Y+2]=he>>8,l[Y+3]=he&255}u.needsUpdate=!0}h.uWakeAge.value=te-re,y.uniforms.uWakeTime.value=te,y.uniforms.uPixel.value=ae,te-ee>Ka&&h.uWakeActive.value&&(l.fill(0),u.needsUpdate=!0,I=!1);let Z=Ee&&T.distanceToSquared(Ee)>1e-8;P||!Ee||be>.27||Math.abs(be-j)>.012?oe():Z?Me(Ee,ce,te,!1):te-Q>.14&&(q=ve(Ee,ce),Q=te,q||(I=!1)),j=be,h.uWakeActive.value=te-ee<=Ka?1:0,x.visible=te-ee<.77&&be<.55},diagnostics:()=>({strokes:F,length:+H.toFixed(3),active:!!h.uWakeActive.value,contact:q,point:q?[+w.x.toFixed(3),+w.y.toFixed(3),+w.z.toFixed(3)]:null})}}var zf=`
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
`,Bt=(s,e,t)=>Ve.smoothstep(s,e,t),di=new R(12,7.35,-21),Rs=8;function O_(s,e,t){let n=[];for(let h of s.children){let d=h.geometry?.getAttribute("aSeat");if(!(!h.isInstancedMesh||!d))for(let f=0;f<h.count;f++){let g=new R(d.getX(f),d.getY(f),d.getZ(f));g.z<-.4||g.y<1.9||g.y>5.2||n.push({mesh:h,i:f,rest:g,seed:d.getW(f)})}}n.sort((h,d)=>Math.atan2(h.rest.x,h.rest.z)-Math.atan2(d.rest.x,d.rest.z));let i=Array.from({length:Rs},(h,d)=>n[Math.floor((d+.5)*n.length/Rs)]),r=new tt,o=new R,a=new R,l=new R,c=di.clone().normalize().negate(),u=1/1.31;return function(){for(let d=0;d<i.length;d++){let f=i[d],g=t.uCaustics.value[d],v=t.uCausticAxes.value[d];if(!f){g.set(0,0,1,0);continue}let{mesh:m,i:p,rest:y,seed:x}=f;m.getMatrixAt(p,r),o.setFromMatrixPosition(r),a.set((x-.5)*.21,1.05+Bt(y.y,2.1,5)*.84,.49).normalize().transformDirection(r);let _=c.dot(a);if(_>-.14&&(a.set((x-.5)*.13,1,-.12).normalize().transformDirection(r),_=c.dot(a)),_>=0){g.set(0,0,1,0);continue}if(l.copy(c).multiplyScalar(u).addScaledVector(a,-u*_-Math.sqrt(1-u*u*(1-_*_))),l.y>-.12){g.set(0,0,1,0);continue}let w=Math.max(.1,o.y-1.12),E=Math.min(15,-w/l.y),T=o.x+l.x*E,L=o.z+l.z*E,b=Math.max(0,Math.min(15,(e(T,L)-o.y)/l.y));T=o.x+l.x*b,L=o.z+l.z*b;let A=Math.abs(o.y-y.y),D=m.geometry.getAttribute("aEnergy").getX(p),O=(.31+Math.min(1.8,A*.95+D*.88))*(.57+.43*Math.abs(_));g.set(T,L,.86+x*.74,O*(1-Bt(b,8,15)));let q=Math.hypot(l.x,l.z);v.set(l.x/q,l.z/q)}}}function Hf({scene:s,snowColor:e,snowNormal:t,cutRelief:n=e,range:i,iceEnvironment:r,phone:o,mid:a}){let l=new Set,c=M=>(l.add(M),M),u=new Yt;u.name="Frozen landscape",s.add(u);let h=73417,d=new se(Math.sin(Ya),Math.cos(Ya)),f=()=>(h=Math.imul(h,1664525)+1013904223>>>0,h/4294967296),g={uTime:{value:0},uNight:{value:0},uSignal:{value:0},uSurface:{value:1},uSplit:{value:0},uCharge:{value:0},uPx:{value:1},uFade:{value:0},uGallery:{value:0},uGust:{value:new se(0,-13)},uIceEnergy:{value:0},uEntranceLight:{value:1},uDoorDirection:{value:d},uSunDirection:{value:di.clone().normalize()},uCaustics:{value:Array.from({length:Rs},()=>new ut)},uCausticAxes:{value:Array.from({length:Rs},()=>new se)},uSnowColor:{value:e},uSnowNormal:{value:t},uCutRelief:{value:n},uRange:{value:i||null},uRangeReady:{value:i?1:0},uAir:{value:new We(.3,.43,.57)},uProbe:{value:new ut(0,0,0,-100)}},v=new Xe(c(new Ea(78,36,24)),c(new rt({uniforms:g,side:on,depthWrite:!1,fog:!1,vertexShader:"varying vec3 vDirection; void main(){vDirection=position; gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.0);}",fragmentShader:`
      ${zf}
      ${Pf}
      uniform float uTime, uSurface, uGallery, uRangeReady,uNight,uSignal;uniform vec3 uSunDirection;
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
        if(uNight>.0001){
          vec3 polar=polarSky(d,cloud,uTime,uSignal);
          vec3 moonRidge=vec3(.008,.018,.036)+ridge.rgb*vec3(.055,.095,.16);
          float crest=smoothstep(.24,.57,ridgeTone);
          moonRidge+=vec3(.018,.043,.047)*crest*(.63+.37*sin(bearing.x*.082+uTime*.036));
          polar=mix(polar,moonRidge,ridge.a*coverage*uRangeReady);
          day=mix(day,polar,uNight);
        }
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
      }`})));v.renderOrder=-20,s.add(v);let m=(M,S)=>{let N=Math.imul(M,374761393)+Math.imul(S,668265263);return N=Math.imul(N^N>>>13,1274126177),((N^N>>>16)>>>0)/4294967295},p=(M,S)=>{let N=Math.floor(M),K=Math.floor(S),$=M-N,J=S-K;return $=$*$*(3-2*$),J=J*J*(3-2*J),Ve.lerp(Ve.lerp(m(N,K),m(N+1,K),$),Ve.lerp(m(N,K+1),m(N+1,K+1),$),J)},y=(M,S)=>{let N=Math.hypot(M,S),K=(U,fe,ye,Le,ze)=>{let Je=(p(M*.046+U*.13,S*.039+fe*.09)-.5)*.2;return ze*Math.exp(-(Math.abs((M-U)/ye+Je)**1.62)-Math.abs((S-fe)/Le)**1.88)},$=p(M*.045,S*.045)*4,J=.34+p(M*.08,S*.08)*1.2,Ie=i?0:K(-24,-38,21,15,14)+K(-46,-56,20,19,17)+K(30,-51,26,20,18)+K(56,-70,22,21,18)+K(-68,-86,28,24,21)+K(4,-109,29,22,23)+K(77,-100,30,27,23),Se=1-Math.abs(p(M*.061+$*.34,S*.084)*2-1),Re=1-Math.abs(p(M*.15+S*.045,S*.1+Se)*2-1),Ue=p(M*.32+Re,S*.29);J+=Ie*(.57+Se*Se*.37+Re*Re*.17+Ue*.068),J+=K(-18,-23,14,8,3)+K(22,-29,18,10,3.8),J+=K(-8.8,6,4.8,4.7,1.85)+K(12.6,2,6.8,7.5,1.55),J+=K(-7.6,11.2,4.6,5.2,1.35)+K(11.5,11,5.8,6.4,.72);let Fe=p(M*.085+$*.5,S*.11),de=4*Fe*(1-Fe);J+=de*de*(.34+Bt(N,10,35)*.7);let Ze=1-Bt(N,16,36),De=M*.91-S*.41,Ke=M*.41+S*.91,Ye=Math.pow(Bt(p(De*1.05+$,Ke*.27),.24,.82),3),He=Bt(N,4.1,7)*Ze;J+=Ye*.32*He,J-=Math.pow(p(De*1.46+11,Ke*.53+$),3)*.12*He,J+=(p(M*.7+$,S*.5)-.5)*.18*Ze,J+=(p(M*1.8,S*1.4)-.5)*.025*Ze,J+=(p(M*.24,S*.22)-.5)*(.15+Bt(N,8,30)*.38);let ie=.27*Math.exp(-(((N-3.95)/.83)**2))*(.34+p(M*1.15,S*1.15)*.86),xe=M*d.y-S*d.x,Ce=M*d.x+S*d.y,Te=Math.exp(-((xe/.86)**2))*Bt(Ce,2.3,4),ue=Math.exp(-(((Math.abs(xe)-1.43)/.46)**2)-((Ce-4.08)/1.16)**2);return Ve.lerp(1.12,J,Bt(N,4.1,8.4))+ie*(1-Te*.95)+ue*(.08+.16*p(M*1.8,S*1.4))},x=c(new rt({uniforms:Nf(g),lights:!0,fog:!1,extensions:{derivatives:!0},vertexShader:`
      ${Lf}
      ${Cu}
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
      ${Df}
      ${zf}
      ${As}
      ${Cu}
      ${fo}
      uniform vec3 uAir,uSunDirection;uniform vec2 uDoorDirection;
      uniform vec2 uGust;
      uniform vec4 uCaustics[${Rs}];uniform vec2 uCausticAxes[${Rs}];
      uniform sampler2D uSnowColor,uSnowNormal;
      uniform float uTime,uFade,uSplit,uIceEnergy,uEntranceLight,uNight,uSignal;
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
        if(uNight>.0001){
          vec3 moonFill=vec3(.023,.049,.091)*skyView+
             vec3(.19,.29,.46)*light*mix(.09,1.,shadow);
          float north=.5+.5*dot(n,normalize(vec3(-.31,.23,-.92)));
          float wash=.58+.42*sin(vWorld.x*.13+vWorld.z*.071+uTime*.031+uSignal*.63);
          moonFill+=vec3(.006,.045,.030)*north*wash+vec3(.025,.079,.095)*windLight*light*shadow;
          lightColor=mix(lightColor,moonFill,uNight);
        }
        vec3 col=mix(rock,frost,snow)*lightColor;
        col*=.97+cut*.045;
        float wind=filteredNoise(windUv*2.1+coarse*2.4);
        col*=.96+.055*wind;
        // Thin exposed blue ice follows the packed wind channels.
        float glaze=pow(wind,9.)*smoothstep(.55,.90,n.y)*.055;
        col+=vec3(.28,.36,.45)*glaze*pow(1.-clamp(dot(n,normalize(cameraPosition-vWorld)),0.,1.),3.);
        vec3 halfLight=normalize(uSunDirection+normalize(cameraPosition-vWorld));
        float silver=pow(max(0.,dot(n,halfLight)),26.)*smoothstep(.37,.79,cut)*shadow;
        col+=mix(vec3(.48,.51,.53),vec3(.19,.28,.42),uNight)*silver*.24;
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
          packed+=(vec3(.065,.154,.195)*skyReflection+vec3(.52,.72,.75)*skim*(.65+brushed.b*.55))*(1.-uNight*.78);
          col=mix(col,packed*(.90+.18*streak),bed*.88);
          col+=mix(vec3(.29,.36,.41),vec3(.043,.092,.133),uNight)*brushed.g*(.57+.84*light*shadow)*(.77+.50*grains);
        }
        // Uneven folds focus two narrow cusps instead of illuminating the
        // whole shadow. Motion and projection originate in the block poses.
        if(r<18.&&uFade<.96){
          float focused=0.;
          for(int i=0;i<${Rs};i++){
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
          col+=mix(vec3(.32,.91,1.16),vec3(.065,.26,.41),uNight)*min(focused,2.)*(.48+.52*snow)*max(0.,n.y)*(.72+.28*(1.-shadow));
        }
        vec3 viewRay=vWorld-cameraPosition;
        if(uNight>.0001){
          vec3 reflected=reflect(normalize(viewRay),n);
          float crust=(.028+.080*wind+.27*brushed.r)*max(0.,n.y);
          col+=iceSkyReflection(reflected,uTime,uSignal)*crust*uNight;
        }
        float mist=1.0-exp(-pow(length(viewRay)*.011,1.38));
        vec3 air=uAir+mix(vec3(.45,.28,.095),vec3(.043,.068,.12),uNight)*pow(max(0.,dot(normalize(viewRay),uSunDirection)),10.);
        col=mix(mix(col,air,mist),uAir,uFade);
        gl_FragColor=vec4(col,1.0);
      }`})),_=o?112:a?170:214,w=o?224:a?288:384,E=.001,T=[],L=[],b=[];for(let M=0;M<_;M++){let S=E+Math.pow(M/(_-1),1.65)*(135-E);for(let N=0;N<w;N++){let K=N/w*Math.PI*2,$=Math.cos(K)*S,J=Math.sin(K)*S;T.push($,y($,J),J);let Ie=.065+Bt(S,18,80)*.14,Se=y($+Ie,J)-y($-Ie,J),Re=y($,J+Ie)-y($,J-Ie),Ue=Math.hypot(Se,2*Ie,Re);L.push(-Se/Ue,2*Ie/Ue,-Re/Ue)}}for(let M=0;M<_-1;M++)for(let S=0;S<w;S++){let N=M*w+S,K=M*w+(S+1)%w,$=N+w,J=K+w;b.push(N,K,$,K,J,$)}let A=c(new lt);A.setAttribute("position",new Qe(T,3)),A.setAttribute("normal",new Qe(L,3));let D=new Float32Array(T.length/3).fill(1),O=(M,S)=>{let N=Math.min(_-1.001,Math.pow(Math.max(0,(Math.hypot(M,S)-E)/(135-E)),.6060606060606061)*(_-1)),K=(Math.atan2(S,M)/(2*Math.PI)+1)*w,$=Math.floor(N),J=Math.floor(K)%w,Ie=(J+1)%w,Se=K-Math.floor(K),Re=N-$,Ue=Ve.lerp(T[($*w+J)*3+1],T[($*w+Ie)*3+1],Se),Fe=Ve.lerp(T[(($+1)*w+J)*3+1],T[(($+1)*w+Ie)*3+1],Se);return Ve.lerp(Ue,Fe,Re)},q=new se(di.x,di.z).normalize(),I=di.y/Math.hypot(di.x,di.z),F=[1.2,2.8,5.8,11.5];for(let M=0;M<D.length;M++){let S=T[M*3],N=T[M*3+1],K=T[M*3+2];if(S*S+K*K>45*45)continue;let $=0;for(let J of F)$=Math.max($,(O(S+q.x*J,K+q.y*J)-N)/J);D[M]=1-.86*Bt($,I-.1,I+.08)}A.setAttribute("aExposure",new it(D,1)),A.setIndex(b);let H=b.length/3,ee=new Xe(A,x);ee.name="Continuous glacial basin",ee.receiveShadow=!0,u.add(ee);let k=new ws(16770507,3.45);k.position.set(6.8,9,-23),k.target.position.set(0,2,0),k.castShadow=!0,k.shadow.mapSize.setScalar(o?1024:2048),Object.assign(k.shadow.camera,{left:-11,right:11,top:11,bottom:-11,near:1,far:60}),k.shadow.bias=-32e-5,k.shadow.normalBias=.058,k.shadow.radius=2,k.shadow.camera.updateProjectionMatrix(),c(k.shadow),s.add(k,k.target);let z=new ws(13232127,.86);c(z.shadow),z.position.set(-8,7,12),u.add(z);let Q=Uf({group:u,own:c,uniforms:g,noise:p,random:f,heightAt:y,environment:r,phone:o,mid:a}),j=O_(u,O,g),re=Bf({parent:u,own:c,heightAt:O,pickIce:Q.pick,phone:o,mid:a});Object.assign(x.uniforms,re.uniforms);let X=Of({parent:u,own:c,uniforms:g,heightAt:y,random:f,phone:o,mid:a}),oe=new pr(1,8);oe.deleteAttribute("normal");let ve=c(_r(oe));oe.dispose();let ge=ve.attributes.position;for(let M=0;M<ge.count;M++){let S=ge.getX(M),N=ge.getY(M),K=ge.getZ(M),$=.82+p(S*3.4+17,K*3.1+N*.8)*.32+p(S*9+N*6,K*8)*.05;ge.setXYZ(M,S*$,N*(.86+p(S*3+4,K*4)*.22),K*$)}ve.computeVertexNormals();let Me=new Float32Array(ge.count*3),be=new We;for(let M=0;M<ge.count;M++){let S=ve.attributes.normal.getY(M),N=Bt(S,.05,.72);be.setRGB(.052+N*.26,.068+N*.27,.091+N*.29),be.toArray(Me,M*3)}ve.setAttribute("color",new it(Me,3));let te=c(new Zt({vertexColors:!0,roughness:.93,metalness:0,bumpMap:n,bumpScale:.075,envMap:r,envMapIntensity:.38,fog:!1}));te.onBeforeCompile=M=>{M.uniforms.uFade=g.uFade,M.uniforms.uAir=g.uAir,M.uniforms.uNight=g.uNight,M.fragmentShader=M.fragmentShader.replace("#include <common>",`#include <common>
uniform float uFade,uNight;uniform vec3 uAir;`).replace("#include <opaque_fragment>",`outgoingLight*=mix(vec3(1.),vec3(.19,.31,.42),uNight);outgoingLight=mix(outgoingLight,uAir,uFade);
#include <opaque_fragment>`)},te.customProgramCacheKey=()=>"lab-moraine-v1";let ce=o?8:14,Ee=new Mn(ve,te,ce),P=new gt;Ee.name="Snow-capped glacial moraine";for(let M=0;M<ce;M++){let S=M%2?-1:1,N=S*(7.6+f()*6.5),K=-1.4+f()*8;P.scale.set(.35+f()*.67,.14+f()*.22,.42+f()*.63),P.position.set(N,y(N,K)-P.scale.y*.42,K),P.rotation.set((f()-.5)*.38,f()*Math.PI,(f()-.5)*.28),P.updateMatrix(),Ee.setMatrixAt(M,P.matrix)}Ee.instanceMatrix.needsUpdate=!0,Ee.castShadow=!0,Ee.receiveShadow=!0,u.add(Ee);let ae=o?130:a?230:430,Z=c(new lt),ne=new Float32Array(ae*3),Y=new Float32Array(ae);for(let M=0;M<ae;M++)ne.set([(f()-.5)*55,f()*22,(f()-.5)*55],M*3),Y[M]=f();Z.setAttribute("position",new it(ne,3)),Z.setAttribute("aSeed",new it(Y,1));let he=new Gn(Z,c(new rt({uniforms:g,transparent:!0,depthWrite:!1,vertexShader:`
      ${As}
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
      }`,fragmentShader:"uniform float uNight,uGallery;varying float vAlpha;void main(){float a=1.0-smoothstep(.05,.5,length(gl_PointCoord-.5));gl_FragColor=vec4(mix(vec3(.88,.94,1.),vec3(.26,.44,.58),uNight*(1.-uGallery)),a*vAlpha);}"})));he.frustumCulled=!1,s.add(he);let pe=!1;return{heightAt:y,lighting:{sun:k,ground:u,clock:g.uTime,energy:g.uIceEnergy,entrance:g.uEntranceLight,doorDirection:g.uDoorDirection,gust:g.uGust,night:g.uNight,signal:g.uSignal},pick(M,S,N=!1){return u.visible?Q.pick(M,S,N):null},strike(M,S){return Q.strike(M,S)},beginGrip(M,S){return Q.beginGrip(M,S)},moveGrip(M,S){return Q.moveGrip(M,S)},endGrip(M){return Q.endGrip(M)},get snowContact(){return re.contact},tapSnow(M,S,N){return!!(pe&&M&&re.tap(M,S,N))},update({cp:M,time:S,arrivalTime:N=S,charge:K,camera:$,dpr:J,pointer:Ie,paused:Se,night:Re=0,signal:Ue=0}){g.uTime.value=S,g.uSurface.value=1,g.uCharge.value=K,g.uPx.value=J,g.uNight.value=Ve.clamp(Re,0,1),g.uSignal.value=Ve.clamp(Ue,0,1);let Fe=g.uNight.value*(1-Bt(M,.54,1.05));g.uAir.value.setRGB(.3-.277*Fe,.43-.387*Fe,.57-.492*Fe),g.uSplit.value=Bt(M,.14,.9),g.uFade.value=Bt(M,.42,.96),g.uGallery.value=Bt(M,.56,1.1);let de=Bt(M,.09,.23)*(1-Bt(M,.46,.7));g.uGust.value.set(de,Ve.lerp(-13,14,Bt(M,.12,.6))),v.position.copy($.position),u.visible=M<.985,u.position.y=-Bt(M,.28,.98)*7,u.visible&&(Q.update({cp:M,time:S,arrivalTime:N,camera:$,pointer:Ie,paused:Se}),j()),pe=!Se&&M<=.27,re.update({cp:M,time:S,camera:$,pointer:Ie,paused:Se,dpr:J}),he.position.set($.position.x,Math.max(0,$.position.y-6),$.position.z-13);let Ze=Bt(M,.8,1.1);if(z.intensity=.67*(1-Bt(M,.38,.94)),k.position.set(Ve.lerp(di.x,$.position.x+12,Ze),Ve.lerp(2+di.y,22,Ze),Ve.lerp(di.z,-9,Ze)),k.target.position.set($.position.x*Ze,Ve.lerp(2,10,Ze),0),k.color.setRGB(1,.795+Ze*.109,.59+Ze*.408),k.intensity=Ve.lerp(4,2.8,Ze),Fe){let De=k.color;De.setRGB(Ve.lerp(De.r,.46,Fe),Ve.lerp(De.g,.68,Fe),Ve.lerp(De.b,1,Fe)),k.intensity*=1-Fe*.74,z.intensity*=1-Fe*.66}return g.uSunDirection.value.copy(k.position).sub(k.target.position).normalize(),1},diagnostics:()=>({...Q.diagnostics(),terrainTriangles:H,snow:ae,snowWake:re.diagnostics(),spindrift:X.count,plumes:X.plumes,gust:+g.uGust.value.x.toFixed(3),gustPosition:+g.uGust.value.y.toFixed(2),night:+g.uNight.value.toFixed(3),signal:+g.uSignal.value.toFixed(3),geology:!1,moraine:ce,shadows:k.castShadow,surface:1,visible:u.visible,fade:+g.uFade.value.toFixed(3)}),dispose(){s.remove(u,v,he,k,k.target);for(let M of l)M.dispose();l.clear()}}}var Ut=new Hi,$a=new R,kf=new se,Vf=new se,Gf=new se,ja=class{constructor(e){this.geometry=e.geometry,this.randomFunction=Math.random,this.indexAttribute=this.geometry.index,this.positionAttribute=this.geometry.getAttribute("position"),this.normalAttribute=this.geometry.getAttribute("normal"),this.colorAttribute=this.geometry.getAttribute("color"),this.uvAttribute=this.geometry.getAttribute("uv"),this.weightAttribute=null,this.distribution=null}setWeightAttribute(e){return this.weightAttribute=e?this.geometry.getAttribute(e):null,this}build(){let e=this.indexAttribute,t=this.positionAttribute,n=this.weightAttribute,i=e?e.count/3:t.count/3,r=new Float32Array(i);for(let l=0;l<i;l++){let c=1,u=3*l,h=3*l+1,d=3*l+2;e&&(u=e.getX(u),h=e.getX(h),d=e.getX(d)),n&&(c=n.getX(u)+n.getX(h)+n.getX(d)),Ut.a.fromBufferAttribute(t,u),Ut.b.fromBufferAttribute(t,h),Ut.c.fromBufferAttribute(t,d),c*=Ut.getArea(),r[l]=c}let o=new Float32Array(i),a=0;for(let l=0;l<i;l++)a+=r[l],o[l]=a;return this.distribution=o,this}setRandomGenerator(e){return this.randomFunction=e,this}sample(e,t,n,i){let r=this.sampleFaceIndex();return this.sampleFace(r,e,t,n,i)}sampleFaceIndex(){let e=this.distribution[this.distribution.length-1];return this.binarySearch(this.randomFunction()*e)}binarySearch(e){let t=this.distribution,n=0,i=t.length-1,r=-1;for(;n<=i;){let o=Math.ceil((n+i)/2);if(o===0||t[o-1]<=e&&t[o]>e){r=o;break}else e<t[o]?i=o-1:n=o+1}return r}sampleFace(e,t,n,i,r){let o=this.randomFunction(),a=this.randomFunction();o+a>1&&(o=1-o,a=1-a);let l=this.indexAttribute,c=e*3,u=e*3+1,h=e*3+2;return l&&(c=l.getX(c),u=l.getX(u),h=l.getX(h)),Ut.a.fromBufferAttribute(this.positionAttribute,c),Ut.b.fromBufferAttribute(this.positionAttribute,u),Ut.c.fromBufferAttribute(this.positionAttribute,h),t.set(0,0,0).addScaledVector(Ut.a,o).addScaledVector(Ut.b,a).addScaledVector(Ut.c,1-(o+a)),n!==void 0&&(this.normalAttribute!==void 0?(Ut.a.fromBufferAttribute(this.normalAttribute,c),Ut.b.fromBufferAttribute(this.normalAttribute,u),Ut.c.fromBufferAttribute(this.normalAttribute,h),n.set(0,0,0).addScaledVector(Ut.a,o).addScaledVector(Ut.b,a).addScaledVector(Ut.c,1-(o+a)).normalize()):Ut.getNormal(n)),i!==void 0&&this.colorAttribute!==void 0&&(Ut.a.fromBufferAttribute(this.colorAttribute,c),Ut.b.fromBufferAttribute(this.colorAttribute,u),Ut.c.fromBufferAttribute(this.colorAttribute,h),$a.set(0,0,0).addScaledVector(Ut.a,o).addScaledVector(Ut.b,a).addScaledVector(Ut.c,1-(o+a)),i.r=$a.x,i.g=$a.y,i.b=$a.z),r!==void 0&&this.uvAttribute!==void 0&&(kf.fromBufferAttribute(this.uvAttribute,c),Vf.fromBufferAttribute(this.uvAttribute,u),Gf.fromBufferAttribute(this.uvAttribute,h),r.set(0,0).addScaledVector(kf,o).addScaledVector(Vf,a).addScaledVector(Gf,1-(o+a))),this}};var po=class s extends Xe{constructor(e,t={}){super(e),this.isReflector=!0,this.type="Reflector",this.camera=new zt;let n=this,i=t.color!==void 0?new We(t.color):new We(8355711),r=t.textureWidth||512,o=t.textureHeight||512,a=t.clipBias||0,l=t.shader||s.ReflectorShader,c=t.multisample!==void 0?t.multisample:4,u=new Dn,h=new R,d=new R,f=new R,g=new tt,v=new R(0,0,-1),m=new ut,p=new R,y=new R,x=new ut,_=new tt,w=this.camera,E=new en(r,o,{samples:c,type:_n}),T=new rt({name:l.name!==void 0?l.name:"unspecified",uniforms:qn.clone(l.uniforms),fragmentShader:l.fragmentShader,vertexShader:l.vertexShader});T.uniforms.tDiffuse.value=E.texture,T.uniforms.color.value=i,T.uniforms.textureMatrix.value=_,this.material=T,this.onBeforeRender=function(L,b,A){if(d.setFromMatrixPosition(n.matrixWorld),f.setFromMatrixPosition(A.matrixWorld),g.extractRotation(n.matrixWorld),h.set(0,0,1),h.applyMatrix4(g),p.subVectors(d,f),p.dot(h)>0)return;p.reflect(h).negate(),p.add(d),g.extractRotation(A.matrixWorld),v.set(0,0,-1),v.applyMatrix4(g),v.add(f),y.subVectors(d,v),y.reflect(h).negate(),y.add(d),w.position.copy(p),w.up.set(0,1,0),w.up.applyMatrix4(g),w.up.reflect(h),w.lookAt(y),w.far=A.far,w.updateMatrixWorld(),w.projectionMatrix.copy(A.projectionMatrix),_.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),_.multiply(w.projectionMatrix),_.multiply(w.matrixWorldInverse),_.multiply(n.matrixWorld),u.setFromNormalAndCoplanarPoint(h,d),u.applyMatrix4(w.matrixWorldInverse),m.set(u.normal.x,u.normal.y,u.normal.z,u.constant);let D=w.projectionMatrix;x.x=(Math.sign(m.x)+D.elements[8])/D.elements[0],x.y=(Math.sign(m.y)+D.elements[9])/D.elements[5],x.z=-1,x.w=(1+D.elements[10])/D.elements[14],m.multiplyScalar(2/m.dot(x)),D.elements[2]=m.x,D.elements[6]=m.y,D.elements[10]=m.z+1-a,D.elements[14]=m.w,n.visible=!1;let O=L.getRenderTarget(),q=L.xr.enabled,I=L.shadowMap.autoUpdate;L.xr.enabled=!1,L.shadowMap.autoUpdate=!1,L.setRenderTarget(E),L.state.buffers.depth.setMask(!0),L.autoClear===!1&&L.clear(),L.render(b,w),L.xr.enabled=q,L.shadowMap.autoUpdate=I,L.setRenderTarget(O);let F=A.viewport;F!==void 0&&L.state.viewport(F),n.visible=!0},this.getRenderTarget=function(){return E},this.dispose=function(){E.dispose(),n.material.dispose()}}};po.ReflectorShader={name:"ReflectorShader",uniforms:{color:{value:null},tDiffuse:{value:null},textureMatrix:{value:null}},vertexShader:`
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

		}`};var Rt=new R(2.75,3.05,2.45),Pi=Ve.smoothstep,Ja=(s,e,t)=>{let n=Math.sin(s*127.1+e*311.7+t)*43758.5453;return n-Math.floor(n)};function Er(s,e,t,n=!1){let i=Math.floor(s),r=Math.floor(e),o=s-i,a=e-r,l=Ja(i,r,t),c=Ja(i+1,r,t),u=Ja(i,r+1,t),h=Ja(i+1,r+1,t);return n?o+a<1?l+(c-l)*o+(u-l)*a:h+(u-h)*(1-o)+(c-h)*(1-a):(o=Pi(o,0,1),a=Pi(a,0,1),Ve.lerp(Ve.lerp(l,c,o),Ve.lerp(u,h,o),a))}function Pu({own:s,phone:e,mid:t,variant:n}){let i=e?36:t?50:72,r=new mn(Rt.x*2,Rt.y*2,Rt.z*2,i,i,i),o=r.attributes.position,a=17+n*31.7,l=new R,c=new R,u=new R;for(let _=0;_<o.count;_++){let w=o.getX(_),E=o.getY(_),T=o.getZ(_),L=-1.27+(Er(w*.62,T*.68,a)-.5)*.7,b=1-Pi(E,-Rt.y,L),A=Er(w*.68+E*.12,T*.71-E*.19,a),D=Er(w*1.42+E*.65,T*1.38-E*.57,a+3,!0),O=Er(w*3.8+E*.71,T*3.5-E*.43,a+9,!0),q=-3.24+Er(w*1.15+.28,T*1.15,a+5,!0)*.96+Er(w*3.2,T*3.2,a+7,!0)*.2,I=Math.max(Math.min(Math.abs(w/Rt.x),Math.abs(E/Rt.y)),Math.min(Math.abs(w/Rt.x),Math.abs(T/Rt.z)),Math.min(Math.abs(E/Rt.y),Math.abs(T/Rt.z))),F=.034+A*.022;l.set(w,E,T),c.set(Ve.clamp(w,-Rt.x+F,Rt.x-F),Ve.clamp(E,-Rt.y+F,Rt.y-F),Ve.clamp(T,-Rt.z+F,Rt.z-F)),u.copy(l).sub(c).normalize(),l.copy(c).addScaledVector(u,F);let H=Pi(I,.84,1)*(D*.065+O*.016);l.addScaledVector(u,(A-.5)*.014-H-b*(D*.52+O*.13)),l.x+=Math.sign(w)*b*(.1-D*.22),l.z+=Math.sign(T)*b*(.14-D*.24),l.y+=b*(q+Rt.y)+Pi(E,1.8,Rt.y)*(w*.014-T*.009),o.setXYZ(_,l.x,l.y,l.z)}r.deleteAttribute("normal"),r.deleteAttribute("uv");let h=_r(r,1e-5);r.dispose(),h.computeVertexNormals();let d=s(h.toNonIndexed());h.dispose();let f=d.attributes.position,g=d.attributes.normal,v=new Float32Array(f.count),m=new R,p=new R,y=new R,x=new R;for(let _=0;_<f.count;_+=3){m.fromBufferAttribute(f,_),p.fromBufferAttribute(f,_+1),y.fromBufferAttribute(f,_+2);let w=1-Pi((m.y+p.y+y.y)/3,-2.48,-1.25);x.crossVectors(p.sub(m),y.sub(m)).normalize();for(let E=_;E<_+3;E++)u.fromBufferAttribute(g,E).lerp(x,w*.94).normalize(),g.setXYZ(E,u.x,u.y,u.z),v[E]=w}return d.setAttribute("aIceDamage",new it(v,1)),d.computeBoundingBox(),d.computeBoundingSphere(),d}function Wf(s){let e=s?256:512,t=e/2,n=new Float32Array(e*t*4),i=new R(12,7.35,-21).normalize();for(let o=0;o<t;o++){let a=((o+.5)/t-.5)*Math.PI,l=Math.sin(a),c=Math.cos(a);for(let u=0;u<e;u++){let h=((u+.5)/e-.5)*Math.PI*2,d=c*Math.cos(h),f=c*Math.sin(h),g=.065+.06*Math.sin(h*3+.64)+.035*Math.sin(h*8),v=Pi(l,g,g+.038),m=1-Pi(l,-.37,-.055),p=.72+.28*Math.cos(h+1.12),y=Math.max(0,d*i.x+l*i.y+f*i.z),x=Math.pow(y,21),_=Math.pow(y,2700)*25,w=Math.exp(-Math.abs(l-g)*3.8),E=(o*e+u)*4;n[E]=.045+m*p*.4+v*(.12+w*.48)+v*(x*1.8+_),n[E+1]=.085+m*p*.55+v*(.24+w*.51)+v*(x*1.27+_*.8),n[E+2]=.145+m*p*.65+v*(.4+w*.5)+v*(x*.76+_*.55),n[E+3]=1}}let r=new ys(n,e,t,dn,Jn);return r.mapping=Xr,r.colorSpace=Nt,r.needsUpdate=!0,r}function Xf({parent:s,own:e,geometry:t,material:n,random:i}){let r=t.attributes.position,o=t.attributes.normal,a=t.attributes.aIceDamage,l=[];for(let[te,ce,Ee,P,ae,Z]of[[2,1,0,1,3,3],[2,-1,0,1,3,2],[0,1,2,1,2,3],[0,-1,2,1,2,3],[1,1,0,2,2,2],[1,-1,0,2,2,2]])for(let ne=0;ne<Z;ne++)for(let Y=0;Y<ae;Y++){let he=new R;he.setComponent(te,Rt.getComponent(te)*ce),he.setComponent(Ee,((Y+.28+i()*.44)/ae*2-1)*Rt.getComponent(Ee)),he.setComponent(P,((ne+.28+i()*.44)/Z*2-1)*Rt.getComponent(P)),l.push({point:he,triangles:[],edges:new Map,pivot:new R,count:0})}let c=te=>`${Math.round(te.x*1e5)},${Math.round(te.y*1e5)},${Math.round(te.z*1e5)}`,u=[],h=new Map,d=new R;for(let te=0;te<r.count;te++){let ce=c(d.fromBufferAttribute(r,te));u.push(ce),h.has(ce)||h.set(ce,new R),h.get(ce).add(d.fromBufferAttribute(o,te))}for(let te of h.values())te.normalize();let f=[],g=[],v=[],m=[],p=new Map,y=new R,x=new R,_=new R,w=new R,E=te=>({p:new R().fromBufferAttribute(r,te),n:new R().fromBufferAttribute(o,te),inner:h.get(u[te]),damage:a.getX(te)}),T=(te,ce,Ee)=>({p:te.p.clone().lerp(ce.p,Ee),n:te.n.clone().lerp(ce.n,Ee).normalize(),inner:te.inner.clone().lerp(ce.inner,Ee).normalize(),damage:Ve.lerp(te.damage,ce.damage,Ee)}),L=(te,ce,Ee,P)=>{if(_.crossVectors(w.copy(Ee.p).sub(ce.p),d.copy(P.p).sub(ce.p)).lengthSq()<1e-16)return;let ae=m.length;for(let Z of[ce,Ee,P]){f.push(...Z.p),g.push(...Z.n),v.push(Z.damage);let ne=c(Z.p);m.push(ne),p.set(ne,Z.inner)}te.triangles.push(ae),te.pivot.add(ce.p).add(Ee.p).add(P.p),te.count+=3;for(let[Z,ne]of[[ae,ae+1],[ae+1,ae+2],[ae+2,ae]]){let Y=m[Z]<m[ne]?`${m[Z]}|${m[ne]}`:`${m[ne]}|${m[Z]}`;te.edges.has(Y)?te.edges.delete(Y):te.edges.set(Y,[Z,ne])}};for(let te=0;te<r.count;te+=3){let ce=[E(te),E(te+1),E(te+2)];y.copy(ce[0].p).add(ce[1].p).add(ce[2].p).multiplyScalar(1/3);let Ee=Math.sqrt(Math.max(...ce.map(ne=>ne.p.distanceToSquared(y)))),P=Math.min(...l.map(ne=>ne.point.distanceToSquared(y))),ae=(Math.sqrt(P)+Ee*2)**2,Z=l.filter(ne=>ne.point.distanceToSquared(y)<=ae);for(let ne of Z){let Y=ce;for(let he of Z){if(he===ne||Y.length<3)continue;x.copy(he.point).sub(ne.point);let pe=(he.point.lengthSq()-ne.point.lengthSq())/2,M=[],S=Y[Y.length-1],N=x.dot(S.p)-pe;for(let K of Y){let $=x.dot(K.p)-pe;$<=0!=N<=0&&M.push(T(S,K,N/(N-$))),$<=0&&M.push(K),S=K,N=$}Y=M}for(let he=1;he<Y.length-1;he++)L(ne,Y[0],Y[he],Y[he+1])}}let b=new Qe(f,3),A=new Qe(g,3),D=new Qe(v,1),O=l.filter(te=>te.count),q=O.reduce((te,ce)=>te+ce.triangles.length*6+ce.edges.size*6,0),I={position:new Float32Array(q*3),normal:new Float32Array(q*3),aIceDamage:new Float32Array(q),aShardPivot:new Float32Array(q*3),aShardVelocity:new Float32Array(q*3),aShardAxis:new Float32Array(q*3),aShardTurn:new Float32Array(q*2)},F=new R,H=new R,ee=new R,k=new R,z=new R,Q=new R,j=new R,re=new R,X=0;for(let te of O){te.pivot.multiplyScalar(1/te.count);let ce=te.pivot.clone().divide(Rt).normalize().multiplyScalar(2.6+i()*2.5),Ee=new R(i()-.5,i()-.5,i()-.5).normalize(),P=(i()>.5?1:-1)*(.34+i()*.7),ae=(te.pivot.y/Rt.y*.5+.5)*.1+i()*.024,Z=.15+i()*.15,ne=(Y,he,pe)=>{let M=X*3;Y.toArray(I.position,M),he.toArray(I.normal,M),te.pivot.toArray(I.aShardPivot,M),ce.toArray(I.aShardVelocity,M),Ee.toArray(I.aShardAxis,M),I.aIceDamage[X]=pe,I.aShardTurn[X*2]=P,I.aShardTurn[X*2+1]=ae,X++};for(let Y of te.triangles){for(let he=0;he<3;he++){let pe=Y+he;F.fromBufferAttribute(b,pe),H.fromBufferAttribute(A,pe),ne(F,H,D.getX(pe))}for(let he of[2,1,0]){let pe=Y+he;F.fromBufferAttribute(b,pe),H.copy(p.get(m[pe])),F.addScaledVector(H,-Z),H.negate(),ne(F,H,D.getX(pe)*.7)}}for(let[Y,he]of te.edges.values()){ee.fromBufferAttribute(b,Y),k.fromBufferAttribute(b,he),z.copy(ee).addScaledVector(p.get(m[Y]),-Z),Q.copy(k).addScaledVector(p.get(m[he]),-Z),j.crossVectors(F.copy(z).sub(ee),re.copy(k).sub(ee)).normalize();for(let pe of[ee,Q,k,ee,z,Q])ne(pe,j,.56)}}let oe=e(new lt);for(let[te,ce]of Object.entries(I))oe.setAttribute(te,new it(ce,te==="aIceDamage"?1:te==="aShardTurn"?2:3));oe.computeBoundingSphere();let ve={value:0},ge=n.onBeforeCompile,Me=n.customProgramCacheKey();n.onBeforeCompile=te=>{ge(te),te.uniforms.uIceBreak=ve,te.vertexShader=te.vertexShader.replace("#include <common>",`#include <common>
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
        transformed.y-=travel*travel*.80;`)},n.customProgramCacheKey=()=>`${Me}-fracture-cells`;let be=new Xe(oe,n);return be.name="The ice shell breaking along its own fractures",be.frustumCulled=!1,be.visible=!1,be.renderOrder=2,s.add(be),{count:O.length,update(te){ve.value=te,be.visible=te>.001&&te<.998,n.opacity=1-Pi(te,.46,1)}}}var ss=12,B_=2.9;function qf(){let s=Array.from({length:ss},()=>new R),e=Array.from({length:ss},()=>new ut),t=new Float64Array(ss).fill(-1/0),n={uTraceStart:{value:s},uTraceEnd:{value:e},uTracePower:{value:0}},i=new R,r=new R,o=-1,a=!1,l=-1/0,c=0;return{uniforms:n,contact(u,h,d){i.copy(u).applyMatrix4(h);let f=a&&d-l<.34&&i.distanceToSquared(r)<5.8;(!f||i.distanceToSquared(s[o])>=.11)&&(o=(o+1)%ss,s[o].copy(f?r:i)),e[o].set(i.x,i.y,i.z,1),r.copy(i),t[o]=l=d,a=!0},lift(){a=!1},update(u){let h=0;c=0;for(let d=0;d<ss;d++){let f=1-Ve.smoothstep(u-t[d],.15,B_);e[d].w=f,h=Math.max(h,f),f>.001&&c++}n.uTracePower.value=h},get count(){return c}}}var Qa=`
  uniform vec3 uTraceStart[${ss}];uniform vec4 uTraceEnd[${ss}];uniform float uTracePower;
  float contactTrace(vec3 p,float radius){
    if(uTracePower<.001)return 0.;
    float mask=0.;
    for(int j=0;j<${ss};j++){
      vec3 origin=uTraceStart[j],stroke=uTraceEnd[j].xyz-origin,delta=p-origin;
      float along=clamp(dot(delta,stroke)/max(.00001,dot(stroke,stroke)),0.,1.);
      vec3 lateral=delta-stroke*along;
      mask=max(mask,(1.-smoothstep(radius*.48,radius,length(lateral)))*uTraceEnd[j].w);
    }
    return mask;
  }`;var Yf=`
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
  }`,Iu=`
  float lithicHash(vec2 p){
    vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
    q+=dot(q,q.yzx+33.33);
    return fract((q.x+q.y)*q.z);
  }
  float lithicNoise(vec2 p){
    vec2 c=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(lithicHash(c),lithicHash(c+vec2(1,0)),f.x),
               mix(lithicHash(c+vec2(0,1)),lithicHash(c+1.),f.x),f.y);
  }`;function Lu(s,e,t=!1){s.onBeforeCompile=n=>{Object.assign(n.uniforms,e),n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
      uniform mat4 uWorldToIce; varying vec3 vInIce,vRock;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vInIce=(uWorldToIce*modelMatrix*vec4(position,1.)).xyz;vRock=position;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
      varying vec3 vInIce,vRock;
      ${Iu}
      ${Yf}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
        totalEmissiveRadiance+=uResonanceColor*cutFacet*(cutLight*.84+underLens*uInspection*.17);`)},s.customProgramCacheKey=()=>"lab-cut-mineral-v2-"+t}function el(s,e={}){let t=e.energy||{value:0},n=e.seed||{value:0},i=e.solid||{value:1};return s.extensions={...s.extensions,derivatives:!0},s.onBeforeCompile=r=>{r.uniforms.uFrostEnergy=t,r.uniforms.uFrostSeed=n,r.uniforms.uIceSolid=i,r.uniforms.uIceHalf={value:Rt},e.optics&&Object.assign(r.uniforms,e.optics),r.vertexShader=r.vertexShader.replace("#include <common>",`#include <common>
      attribute float aIceDamage;
      varying vec3 vFrostPosition,vFrostNormal,vFrostView;varying float vFrostDamage;`).replace("#include <begin_vertex>",`#include <begin_vertex>
        vFrostPosition=position;vFrostNormal=normal;vFrostDamage=aIceDamage;
        vFrostView=inverseTransformDirection(cameraPosition-(modelMatrix*vec4(position,1.)).xyz,modelMatrix);`),r.fragmentShader=r.fragmentShader.replace("#include <common>",`#include <common>
      uniform float uFrostEnergy,uFrostSeed,uIceSolid;uniform vec3 uIceHalf;
      ${e.optics?Yf+Qa:""}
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
          +uResonanceColor*scatteredLight*(.15+.41*frostScatter+.16*grain+.28*brightEdge)*(1.-swipe*.73);`:""}`).replace("#include <transmission_fragment>",at.transmission_fragment.replace("material.transmission = transmission;","material.transmission = mix(transmission * (1. - frostScatter * .62), .995, clearLens);").replace("material.thickness = thickness;",`
          vec3 iceRay=refract(-normalize(vFrostView),normalize(vFrostNormal),1./1.31);
          vec3 raySign=mix(vec3(-1.),vec3(1.),step(vec3(0.),iceRay));
          vec3 exitDistance=(raySign*uIceHalf-vFrostPosition)/(raySign*max(abs(iceRay),vec3(.0001)));
          float icePath=clamp(min(exitDistance.x,min(exitDistance.y,exitDistance.z)),.25,9.);
          material.thickness=mix(mix(thickness,icePath,uIceSolid),.26,clearLens);`))},s.customProgramCacheKey=()=>"lab-continuous-frost-volume-v9-"+!!e.optics,s}function Zf({parent:s,own:e,phone:t,snowNormal:n}){let i={uReveal:{value:0},uCharge:{value:0},uWallPulse:{value:-1}},r=24,o=38,a=-1.02,l=86,c=Math.PI*2/r,u=o*Math.tan(c*.5),h=[],d=[],f=[],g=new se;for(let y=0;y<r;y++){let x=y*c,_=Math.cos(x),w=-Math.sin(x);for(let[T,L]of[[-u,.44],[-u+.16,0],[u-.2,0],[u-.06,.44],[u,.44]]){g.set((o+L)*Math.sin(x)+_*T,(o+L)*Math.cos(x)+w*T);for(let b of[a,l])h.push(g.x,b,g.y),d.push(T/u,b,y,L)}let E=y*10;for(let T=0;T<4;T++){let L=E+T*2;f.push(L,L+1,L+2,L+1,L+3,L+2)}}let v=e(new lt);v.setAttribute("position",new Qe(h,3)),v.setAttribute("aPanel",new Qe(d,4)),v.setIndex(f);let m=new Xe(v,e(new rt({uniforms:i,side:qt,transparent:!0,depthWrite:!1,vertexShader:`attribute vec4 aPanel;varying vec4 vPanel;varying vec2 vRoom;
      void main(){vPanel=aPanel;vRoom=position.xz;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}`,fragmentShader:`
      uniform float uReveal,uCharge,uWallPulse;varying vec4 vPanel;varying vec2 vRoom;
      ${Iu}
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
      }`})));m.name="Basalt wall bays and recessed uplights",m.renderOrder=-10,s.add(m);let p=new Xe(e(new fr(39.5,t?96:192)),e(new Zt({color:2636864,roughness:.46,metalness:.37,envMapIntensity:.41,fog:!1,transparent:!0,opacity:0,normalMap:n,normalScale:new se(.12,.12)})));return p.name="Polished basalt chamber floor",p.material.onBeforeCompile=y=>{y.fragmentShader=y.fragmentShader.replace("#include <common>",`#include <common>
      varying vec2 vStoneFloor;${Iu}`).replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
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
      vStoneFloor=vec2(-position.y,position.x);`)},p.material.customProgramCacheKey=()=>"lab-polished-basalt-v1",p.rotation.x=-Math.PI/2,p.position.y=-.96,p.receiveShadow=!0,s.add(p),{update(y,x,_){i.uReveal.value=y,i.uCharge.value=x,i.uWallPulse.value=_>=.5&&_<3.35?_:-1,m.visible=p.visible=y>.005,p.material.opacity=y}}}function Kf({own:s,random:e,phone:t,mid:n}){let i=[],r=[],o=[],a=(p,y,x)=>p.push(...y,...x),l=(p,y,x,_,w=0)=>{let E=p.clone(),T=w?6:15;for(let L=0;L<T;L++){let b=E.clone().addScaledVector(y,x/T);if(b.x+=(e()-.5)*.08,b.y+=(e()-.5)*.08,b.z+=(e()-.5)*.04,Math.abs(b.x)>2.48||Math.abs(b.y)>2.74||Math.abs(b.z)>2.04)break;if(a(w?r:i,E,b),!w&&L>1&&L%4===0){let D=new R(y.y*(e()>.5?1:-1),-y.x,.12).normalize();l(b,D,.18+e()*.4,_*.55,1)}let A=E.clone().add(new R(.018,-.008,_));o.push(...E,...b,...A),E=b}};for(let p=0;p<8;p++){let y=new R((e()-.5)*4.6,p<5?-2.3+e()*.9:.8+e()*1.8,(e()-.5)*3.7),x=e()*Math.PI*2;l(y,new R(Math.cos(x),Math.sin(x),(e()-.5)*.2),.55+e()*1.15,.025+e()*.045)}let c=p=>{let y=s(new lt);return y.setAttribute("position",new Qe(p,3)),y},u=c(i),h=c(r),d=c(o);d.computeVertexNormals();let f=s(new pr(1,1)),g=t?160:n?300:580,v=[],m=new gt;for(let p=0;p<g;p++){let y=p%5;m.position.set((e()-.5)*4.85,(e()-.5)*5.3,(y-2)*.82+(e()-.5)*.32);let x=.003+Math.pow(e(),3)*.01;m.scale.set(x,x*(1.1+e()*1.8),x*.65),m.rotation.set(e()*.3,e()*Math.PI,e()*.4-.2),m.updateMatrix(),v.push(m.matrix.clone())}return{bubbleCount:g,attach(p){let y=new Yt;y.name="Trapped air and internal fractures";let x=s(new Zi({color:13097702,alphaHash:!0,opacity:.1,depthWrite:!1})),_=s(new Zi({color:12637407,alphaHash:!0,opacity:.045,depthWrite:!1})),w=s(new tn({color:13097444,alphaHash:!0,opacity:.055,depthWrite:!1,side:qt})),E=s(new Kt({color:13294821,roughness:.21,metalness:.05,clearcoat:.4,envMapIntensity:1.05,alphaHash:!0,opacity:.28,depthWrite:!1})),T=new Mn(f,E,g);return v.forEach((L,b)=>T.setMatrixAt(b,L)),y.add(new _s(u,x),new _s(h,_),new Xe(d,w),T),p.add(y),{update(L,b){y.visible=L>.005,x.opacity=L*(.1+b*.1),_.opacity=L*(.045+b*.055),w.opacity=L*(.055+b*.035),E.opacity=L*.28}}}}}function $f({parent:s,own:e,random:t,geometry:n,material:i,energy:r,seed:o}){let a=el(e(i.clone()),{energy:r,seed:o,solid:{value:0}});return a.thickness=.24,a.transparent=!0,Xf({parent:s,own:e,random:t,geometry:n,material:a})}function z_({parent:s,own:e,phone:t,random:n}){let i=[[.001,.253],[1.66,.253],[1.69,.206],[1.94,.206],[1.96,.17],[3.6,.17],[3.64,.151],[3.73,-.181],[3.76,-.196],[4.75,-.196],[4.96,-.203],[5.06,-.543],[5.09,-.564],[6.31,-.564],[6.42,-.925],[6.46,-.946],[18.8,-.946]],r={value:0},o=new Xe(e(new dr(i.map(([g,v])=>new se(g,v)),t?128:224)),e(new rt({uniforms:{uAge:r},transparent:!0,depthWrite:!1,side:qt,forceSinglePass:!0,blending:vs,vertexShader:"varying vec3 vRoom;void main(){vRoom=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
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
        }`})));o.name="Refracted discharge over the display and floor",o.renderOrder=4,s.add(o);let a=t?520:1400,l=new Float32Array(a*3),c=new Float32Array(a*4);for(let g=0;g<a;g++){let v=n()*Math.PI*2,m=1.34+n()*8.7;l.set([Math.cos(v)*m,m<1.94?.24:m<3.65?.17:m<4.98?-.2:m<6.34?-.56:-.94,Math.sin(v)*m],g*3),c.set([n(),n(),n(),n()],g*4)}let u=e(new lt);u.setAttribute("position",new it(l,3)),u.setAttribute("aFlight",new it(c,4));let h=new ut,d={value:900},f=new Gn(u,e(new rt({uniforms:{uAge:r,uHeight:d},transparent:!0,depthWrite:!1,blending:vs,vertexShader:`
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
      }`})));return f.name="Airborne frost behind the discharge",f.renderOrder=5,f.frustumCulled=!1,f.onBeforeRender=g=>{d.value=g.getCurrentViewport(h).w},s.add(f),g=>{r.value=g,o.visible=g>=0&&g<3.35,f.visible=g>=0&&g<2.9}}function jf({parent:s,own:e,phone:t,random:n,snowNormal:i}){let r=t?96:192,o=e(new Zt({color:7373199,metalness:.72,roughness:.34,envMapIntensity:1.15})),a=e(new Zt({color:11846606,metalness:.24,roughness:.58,normalMap:i,normalScale:new se(.12,.12)})),l=e(new tn({color:new We(1.05,1.27,1.48),transparent:!0,opacity:.5,toneMapped:!1})),c=new Mn(e(new mn(.024,.017,.19)),o,120),u=new gt;for(let m=0;m<c.count;m++){let p=m/c.count*Math.PI*2;u.position.set(Math.sin(p)*4.64,-.207,Math.cos(p)*4.64),u.rotation.set(0,p,0),u.scale.set(1,1,m%10===0?2:1),u.updateMatrix(),c.setMatrixAt(m,u.matrix)}c.name="Etched radial scale",s.add(c);for(let[m,p]of[[6.23,-.575],[5.02,-.56],[3.7,-.2],[2,.177]]){let y=new Xe(e(new Es(m,.018,6,r)),o);y.rotation.x=Math.PI/2,y.position.y=p,s.add(y)}let h=new Xe(e(new Ms(1.65,1.65,.032,r)),a);h.position.y=.213,s.add(h);let d=new Mn(e(new mn(.032,.19,.09)),o,t?96:160);for(let m=0;m<d.count;m++){let p=m/d.count*Math.PI*2;u.position.set(Math.sin(p)*6.31,-.77,Math.cos(p)*6.31),u.rotation.set(0,p,0),u.scale.set(1,1,1),u.updateMatrix(),d.setMatrixAt(m,u.matrix)}d.name="Display rim lamellae",s.add(d);let f=new Yt;f.position.y=.21,s.add(f);for(let m=0;m<3;m++){let p=new Xe(e(new Es(3.31,.015,6,r/3,Math.PI*.46)),l);p.rotation.set(Math.PI/2,0,m*Math.PI*2/3),f.add(p)}let g=new Xe(e(new $r(6.5,6.5)),e(new rt({transparent:!0,depthWrite:!1,vertexShader:"varying vec2 vUv;void main(){vUv=uv;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:"varying vec2 vUv;void main(){float r=length(vUv-.5)*2.;gl_FragColor=vec4(.10,.15,.19,exp(-r*r*7.)*.18*(1.-smoothstep(.65,1.,r)));}"})));g.rotation.x=-Math.PI/2,g.position.y=.248,s.add(g);let v=z_({parent:s,own:e,phone:t,random:n});return{update(m,p,y){f.rotation.y=m*.035,l.opacity=.46+p*.42,v(y)}}}var H_=Math.PI*2,k_=2654435769,Ii=s=>Math.min(1,Math.max(0,Number.isFinite(s)?s:0)),Fu=s=>.092+Ii(s.echo)*.054+Ii(s.quartz)*.011;function Ou(s){let e=s>>>0;return()=>{e=e+1831565813>>>0;let t=Math.imul(e^e>>>15,e|1);return t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}}function Bu(s={}){let e=Ii(s.ice),t=Ii(s.quartz),n=Ii(s.echo),i=Ii(s.energy),r=Ou(s.seed),o=(r()-.5)*.94+Math.PI/2,a=9+Math.round(e*8+r()*4),l=.095+n*.075,c=.045+t*.046+n*.017,u=.55+i*.18+r()*.12,h=.14+e*.18+r()*.12,d=[];for(let v=0;v<a;v++){let m=(v+.6+r()*.38)/a,p=l+(.95-l)*m,y=1-Math.min(1,Math.abs((p-u)/(p<u?.69:.35))),x=.57+.43*Math.abs(Math.cos(v*.53+n*3.2)),_=Math.min(p*.9,(1-p)*1.15,h*(.29+y*.98))*x;d.push({radius:p,span:_,width:c*(.29+y*.16)*(.75+.4*r()),tipped:r()>.72,sideAngle:Math.PI/3+(r()-.5)*.11})}let f=[];for(let v=0;v<6;v++){let m=o+v*Math.PI/3,p=Math.cos(m),y=Math.sin(m),x=.95+.08*r(),_=(r()-.5)*.027,w=L=>p*L*x-y*L*L*_,E=L=>y*L*x+p*L*L*_,T=(L,b,A,D,O,q)=>f.push({x0:L,y0:b,x1:A,y1:D,width:O,order:q,arm:v});T(0,0,w(.56),E(.56),c,0),T(w(.48),E(.48),w(1),E(1),c*(.62+.12*t),0);for(let L of d)for(let b of[-1,1]){let A=L.radius+(r()-.5)*.009,D=m+b*(L.sideAngle+(r()-.5)*.037),O=Math.cos(D),q=Math.sin(D),I=L.span*(.92+r()*.15),F=w(A),H=E(A),ee=F+O*I,k=H+q*I,z=L.width*(L.tipped?1.24:.87);T(F,H,ee,k,z,1);let Q=Math.max(0,Math.floor(I*(13+i*14+t*8)-.2));for(let j=0;j<Q;j++){let re=(j+.67)/(Q+.68),X=I*re,oe=I*(.22+.25*e)*(1-re)*(.65+.7*r()),ve=F+O*X,ge=H+q*X;if(T(ve,ge,ve+p*oe,ge+y*oe,z*.31,2),n>.25&&j%2===0){let Me=D+b*Math.PI/3,be=oe*(.26+n*.43);T(ve,ge,ve+Math.cos(Me)*be,ge+Math.sin(Me)*be,z*.24,2)}}}}let g=0;for(let v of f)g=Math.max(g,Math.hypot(v.x1,v.y1));for(let v of f)v.x0/=g,v.y0/=g,v.x1/=g,v.y1/=g,v.width/=g;return f}function tl(s,e,t){s.fillStyle=t,s.beginPath(),s.moveTo(e[0],e[1]);for(let n=2;n<e.length;n+=2)s.lineTo(e[n],e[n+1]);s.closePath(),s.fill()}function V_(s,e,t,n,i,r){let o=e.x0*n,a=-e.y0*n,l=(e.x1-e.x0)*n,c=(e.y0-e.y1)*n,u=Math.hypot(l,c),h=l/u,d=c/u,f=e.width*n*.5,g=-d*f,v=h*f,m=Math.min(f*1.23,u*.27),p=o+h*m,y=a+d*m,x=o+l,_=a+c,w=e.order===0?.81:.68+.13*t(),E=o+l*w,T=a+c*w,L=.27+.1*t(),b=.85+t()*.13,A=p+g*L,D=y+v*L,O=p-g*L,q=y-v*L,I=E+g*b,F=T+v*b,H=E-g*b,ee=T-v*b,k=.5+.5*(d*-.68+h*.72),z=s.createLinearGradient(o,a,x,_);if(z.addColorStop(0,"rgba(23,63,78,.75)"),z.addColorStop(.62,`rgba(91,153,170,${.36+.24*k})`),z.addColorStop(1,`rgba(200,232,228,${.64+.21*k})`),tl(s,[o,a,A,D,I,F,x,_,H,ee,O,q],z),tl(s,[o,a,A,D,I,F,x,_,E,T],`rgba(198,242,240,${.12+.36*k})`),tl(s,[o,a,E,T,x,_,H,ee,O,q],`rgba(7,28,55,${.23+.26*k})`),s.lineWidth=Math.max(.45,f*.063),s.strokeStyle=`rgba(218,249,245,${.37+.36*k})`,s.beginPath(),s.moveTo(A,D),s.lineTo(I,F),s.lineTo(x,_),s.stroke(),s.strokeStyle=i+k>1.15?"rgba(234,184,127,.64)":"rgba(118,170,214,.63)",s.beginPath(),s.moveTo(O,q),s.lineTo(H,ee),s.lineTo(x,_),s.stroke(),e.order<2){s.lineWidth=Math.max(.52,f*.037),s.strokeStyle=`rgba(211,236,232,${.2+r*.19})`,s.beginPath(),s.moveTo(p,y),s.lineTo(E,T),s.lineTo(x,_),s.stroke();let Q=e.order===0?23:Math.min(12,Math.floor(u/7));s.strokeStyle=`rgba(205,236,229,${.18+k*.19})`,s.beginPath();for(let j=1;j<=Q;j++){if(t()<.18)continue;let re=(j+t()*.4)/(Q+1),X=re<w?L+(b-L)*re/w:b*(1-re)/(1-w),oe=o+l*re,ve=a+c*re,ge=Math.min(f*X,u*re*.4);s.moveTo(oe+g*X-h*ge,ve+v*X-d*ge),s.lineTo(oe,ve),s.lineTo(oe-g*X-h*ge,ve-v*X-d*ge)}s.stroke()}}function Du(s,e,t){s.beginPath();for(let n=0;n<=6;n++){let i=t+n*Math.PI/3,r=e*Math.cos(i),o=-e*Math.sin(i);n?s.lineTo(r,o):s.moveTo(r,o)}s.closePath()}function G_(s,e,t){let i=Ou(e.seed>>>0^k_),r=Ii(e.energy),o=Ii(e.quartz),a=Math.atan2(t[0].y1,t[0].x1);s.save(),s.translate(1547,768);for(let c=2;c>=0;c--)for(let u of t)u.order===c&&V_(s,u,i,710,r,o);let l=Fu(e)*710;Du(s,l,a),s.fillStyle="#315565",s.fill();for(let c=0;c<6;c++){let u=a+c*Math.PI/3,h=u+Math.PI/3,d=l*Math.cos(u),f=-l*Math.sin(u),g=l*Math.cos(h),v=-l*Math.sin(h),m=.39+.28*Math.cos(u-.48);tl(s,[0,0,d,f,g,v],`rgba(190,231,226,${m})`)}s.lineWidth=1.35;for(let c of[1,.89,.67,.59,.45,.38])Du(s,l*c,a),s.strokeStyle=`rgba(183,229,233,${c*.62})`,s.stroke();Du(s,l*.34,a),s.fillStyle="rgba(32,60,75,.61)",s.fill(),s.restore()}var Nu='"Clash Display", "Inter", Arial, sans-serif',Uu='"JetBrains Mono", ui-monospace, monospace';function wr(s,e,t,n,i,r,o,a=400,l=0){if(s.font=`${a} ${i}px ${r}`,s.fillStyle=o,!l){s.fillText(e,t,n);return}let c=t;for(let u of e)s.fillText(u,c,n),c+=s.measureText(u).width+l}function W_(s,e,t){s.fillStyle="#10222d",s.fillRect(0,0,2400,1600);let n=s.createRadialGradient(1404,656,22,1475,775,1220);n.addColorStop(0,"#334c58"),n.addColorStop(.44,"#243e4a"),n.addColorStop(.77,"#142c38"),n.addColorStop(1,"#0c1b25"),s.fillStyle=n,s.fillRect(0,0,2400,1600);let i=s.canvas.ownerDocument.createElement("canvas");i.width=i.height=128;let r=i.getContext("2d",{willReadFrequently:!0}),o=r.createImageData(128,128);for(let a=0;a<o.data.length;a+=4){let l=e()>.48?230:26;o.data[a]=l,o.data[a+1]=l,o.data[a+2]=l,o.data[a+3]=Math.round(e()*14)}r.putImageData(o,0,0),s.fillStyle=s.createPattern(i,"repeat"),s.fillRect(0,0,2400,1600);for(let a=0;a<295;a++){let l=e()*H_,c=Math.sqrt(e())*870,u=1547+Math.cos(l)*c,h=768+Math.sin(l)*c;if(u<760||h<68||h>1470)continue;let d=.43+e()*1.02;s.fillStyle=`rgba(183,220,225,${.08+e()*(.15+t*.06)})`,s.fillRect(u,h,d*1.65,d)}}function X_(s,e={},{width:t=2400}={}){let n=Math.min(2400,Math.max(1,Number.isFinite(t)?Math.round(t):2400));s.width=n,s.height=Math.max(1,Math.round(n*2/3));let i=s.getContext("2d",{willReadFrequently:!0});if(!i)throw new Error("The ice print needs a 2D drawing surface.");i.setTransform(n/2400,0,0,s.height/1600,0,0);let r=e?.seed>>>0,o=e||{},a=Ou(r^2694735487);W_(i,a,Ii(o.energy)),G_(i,o,Bu(o));let l=r.toString(16).toUpperCase().padStart(8,"0"),c=`${l.slice(0,4)}\u2013${l.slice(4)}`;return s.setAttribute("aria-label",`Deep Signal ice print, specimen ${c}. Six branched crystal arms spread from a hexagonal centre on a dark blue field.`),wr(i,"THE LAB",100,124,25,Uu,"#e0e6df",500,2.9),wr(i,"ICE PRINT",100,884,28,Uu,"#9ec0c6",400,3.8),wr(i,"Deep",89,1061,202,Nu,"#e0e8e3",500,-8.7),wr(i,"Signal",89,1236,202,Nu,"#e0e8e3",500,-8.7),i.strokeStyle="#59717b",i.lineWidth=1,i.beginPath(),i.moveTo(100,1458),i.lineTo(2300,1458),i.stroke(),wr(i,`SPECIMEN   ${c}`,100,1518,25,Uu,"#c6d6d6",400,1.45),i.textAlign="right",wr(i,"Ice  /  Quartz  /  Stone",2300,1518,27,Nu,"#abc0c2",500),s}function Jf(s,e){return X_(document.createElement("canvas"),s,e)}var zu=`
  float crystalRing(float radius, float age) {
    if (age < 0. || age > 1.5) return 0.;
    float wave = radius - age * 5.8;
    float reflection = radius - (7.85 - age * 5.8);
    return exp(-wave * wave * 3.6) * exp(-age * .9)
         + .32 * exp(-reflection * reflection * 4.) * smoothstep(.64,.8,age);
  }
`;function Qf(s,e,t){let n=e.count,i=new Ot(new Float32Array(n*3),3);e.geometry.setAttribute("aCrystal",i);let r=new Ot(new Float32Array(n),1);e.geometry.setAttribute("aArm",r);let o={value:0},a={value:0},l={value:new Float32Array(6).fill(-100)},c=new rt({side:qt,uniforms:{uGrowth:o,uTime:a,uStrikes:l},vertexShader:`
      attribute float aArm; uniform float uStrikes[6];
      varying vec3 vFacet,vEye,vCrystal; varying float vStrike;
      void main(){
        vStrike=uStrikes[int(aArm)];
        vCrystal=position;
        vec4 mv=modelViewMatrix*vec4(position,1.);
        vFacet=normalize(normalMatrix*normal);
        vEye=normalize(-mv.xyz);
        gl_Position=projectionMatrix*mv;
      }`,fragmentShader:`
      uniform float uGrowth,uTime; varying vec3 vFacet,vEye,vCrystal; varying float vStrike;
      ${zu}
      void main(){
        float radius=length(vCrystal.xy);
        float front=uGrowth*4.65-radius;
        if(front<0.||uGrowth<.01) discard;
        vec3 n=normalize(vFacet), light=normalize(vec3(-.6,.62,.50));
        float cut=dot(n,light)*.5+.5;
        float rim=pow(1.-abs(dot(n,normalize(vEye))),1.6);
        float spec=pow(abs(dot(n,normalize(light+normalize(vEye)))),21.);
        float layers=.65+.35*cos(radius*73.+sin(dot(vCrystal.xy,vec2(2.2,3.3)))*5.);
        vec3 color=mix(vec3(.012,.10,.15),vec3(.34,.92,1.10),cut*cut);
        color+=vec3(.35,.68,.88)*rim+vec3(.86,.95,1.10)*spec*1.42;
        color+=vec3(.12,.14,.07)*layers*cut;
        color+=vec3(.45,.93,.84)*exp(-abs(front)*5.)*(1.-smoothstep(.92,1.,uGrowth));
        float reflection=.5+.5*sin(vCrystal.y*2.4+vCrystal.x*1.2+uTime*.36);
        color*=.73+.27*reflection;
        color+=vec3(2.10,.94,.31)*crystalRing(radius,uTime-vStrike)*(.82+rim*.38);
        gl_FragColor=vec4(color,1.);
      }`}),u=new Xe(new lt,c);u.name="Developed ice specimen",u.visible=!1,s.add(u);let h=t?4.05:3.72,d=!1,f=0,g=[],v=[],m=new tt,p=new Fn,y=new R,x=new Dn(new R(0,0,1),-.28),_=(E,T)=>.13*(E*E+T*T)+.035*Math.sin(T*5)*Math.cos(E*4);function w(E){if(!E){d=!1,f=0,g=[],v=[],l.value.fill(-100),o.value=0,u.visible=!1,u.geometry.dispose(),u.geometry=new lt;return}let T=Bu(E);f=T.length,g=T.filter(z=>z.order<2),v=g.filter(z=>z.order===0&&z.x0===0&&z.y0===0).map(z=>{let Q=z.x1*.87,j=z.y1*.87;return new R(Q*h,j*h,_(Q,j)*h)}),l.value.fill(-100);let L=[],b=[],A=[],D=0;for(let z of T){let Q=z.x1-z.x0,j=z.y1-z.y0,re=Math.hypot(Q,j),X=z.width*.52,oe=-j/re*X,ve=Q/re*X;D+=re*X,L.push(D);let ge=(P,ae,Z)=>{let ne=z.x0+P*Q+oe*ae,Y=z.y0+P*j+ve*ae;return[ne*h,Y*h,(_(ne,Y)+X*Z)*h]},Me=ge(0,0,0),be=ge(1,0,.06),te=ge(.57,1,0),ce=ge(.57,-1,0),Ee=ge(.65,0,.84);b.push(...Me,...ce,...Ee,...Me,...Ee,...te,...ce,...be,...Ee,...Ee,...be,...te);for(let P=0;P<12;P++)A.push(z.arm)}let O=Fu(E)*h,q=Math.atan2(T[0].y1,T[0].x1),I=[[1,.07],[.9,.36],[.67,.4],[.59,.52],[.38,.55],[0,.73]];for(let z=0;z<6;z++){let Q=q+z*Math.PI/3,j=Q+Math.PI/3,re=(X,[oe,ve])=>[Math.cos(X)*oe*O,Math.sin(X)*oe*O,ve*O];for(let X=1;X<I.length;X++){let oe=re(Q,I[X-1]),ve=re(j,I[X-1]),ge=re(Q,I[X]);b.push(...oe,...ve,...ge),A.push(z,z,z),I[X][0]>0&&(b.push(...ve,...re(j,I[X]),...ge),A.push(z,z,z))}}let F=new lt;F.setAttribute("position",new Qe(b,3)),F.setAttribute("aArm",new Qe(A,1)),F.computeVertexNormals(),F.computeBoundingSphere(),u.geometry.dispose(),u.geometry=F;let H=E.seed>>>0,ee=()=>(H=Math.imul(1664525,H)+1013904223>>>0,H/4294967296),k=0;for(let z=0;z<n;z++){let Q=(z+ee())/n*D;for(;k<T.length-1&&L[k]<Q;)k++;let j=T[k],re=ee(),X=j.x1-j.x0,oe=j.y1-j.y0,ve=j.width*(ee()-.5)*Math.sin(Math.PI*re),ge=Math.hypot(X,oe),Me=j.x0+X*re-oe/ge*ve,be=j.y0+oe*re+X/ge*ve;i.setXYZ(z,Me*h,be*h,(_(Me,be)+j.width*(.38+ee()*.56))*h),r.setX(z,j.arm)}i.needsUpdate=!0,r.needsUpdate=!0,d=!0}return{setRecord:w,progress:o,strikes:l,ring(E,T){l.value[E]=T},projectedArms(E){return o.value<.96||!E?[]:v.map(T=>{let L=T.clone().applyMatrix4(u.matrixWorld).project(E);return[L.x,L.y]})},pickArm(E,T){if(o.value<.96||(m.copy(u.matrixWorld).invert(),!p.copy(E).applyMatrix4(m).intersectPlane(x,y)))return-1;let L=y.x/h,b=y.y/h,A=Math.hypot(L,b);if(A>1.15||A<.065)return-1;let D=-1,O=(t?.13:.07)**2;for(let q of g){let I=q.x1-q.x0,F=q.y1-q.y0,H=Ve.clamp(((L-q.x0)*I+(b-q.y0)*F)/(I*I+F*F),0,1),ee=(L-q.x0-H*I)**2+(b-q.y0-H*F)**2;ee<O&&(O=ee,D=q.arm)}return D>=0&&T.copy(y).applyMatrix4(u.matrixWorld),D},update(E,T){o.value=d?Ve.smootherstep(E,3.39,3.97):0,a.value=T,u.visible=o.value>.002},get branches(){return f},dispose(){u.geometry.dispose(),c.dispose()}}}var $t=Ve.smoothstep,nl=Ve.clamp,rs=11.4,Cs=[0,11.6,23.2],Zn=[{at:0,p:[3.7,4.4,14.9],l:[-.95,2.95,0]},{at:.24,p:[6.1,6.65,17.5],l:[0,3.7,0]},{at:.51,p:[7.1,6.9,12],l:[0,7.3,0]},{at:.72,p:[5,10,13.2],l:[0,10.1,0]},{at:1,p:[1.15,12.1,15.35],l:[0,rs,0]},{at:1.38,p:[.45,12,15.6],l:[0,rs,0]},{at:2,p:[12.75,12.1,15.35],l:[11.6,rs,0]},{at:2.17,p:[12.05,12,15.6],l:[11.6,rs,0]},{at:2.56,p:[24.35,12.1,15.35],l:[23.2,rs,0]},{at:2.82,p:[23.65,12,15.6],l:[23.2,11.35,0]},{at:3,p:[25,11.9,16.5],l:[23.2,10.25,0]},{at:3.45,p:[26.2,12.1,16.8],l:[23.2,10.1,0]},{at:4,p:[27.2,12,17.8],l:[22.8,9.95,0]}],tp=s=>Zn.map((e,t)=>e[s].map((n,i)=>{let r=Zn[Math.max(0,t-1)],o=Zn[Math.min(Zn.length-1,t+1)],a=e.at-r.at,l=o.at-e.at,c=a?(n-r[s][i])/a:0,u=l?(o[s][i]-n)/l:0;if(!a)return u;if(!l)return c;if(c*u<=0)return 0;let h=2*l+a,d=l+2*a;return(h+d)/(h/c+d/u)})),q_=tp("p"),Y_=tp("l");function ep(s,e,t,n,i){let r=Zn[s],o=Zn[s+1],a=o.at-r.at,l=e*e,c=l*e;for(let u=0;u<3;u++)i.setComponent(u,(2*c-3*l+1)*r[t][u]+(c-2*l+e)*a*n[s][u]+(-2*c+3*l)*o[t][u]+(c-l)*a*n[s+1][u])}function Hu(s,e,t){let n=nl(s,0,4),i=Zn.length-2;for(let c=0;c<Zn.length-1;c++)if(n<=Zn[c+1].at){i=c;break}let r=(n-Zn[i].at)/(Zn[i+1].at-Zn[i].at);ep(i,r,"p",q_,t.position),ep(i,r,"l",Y_,t.target);let o=1-$t(e,.58,1.05),a=$t(n,.38,.95),l=1+o*Ve.lerp(.49,.64,a);return t.position.sub(t.target).multiplyScalar(l).add(t.target),t.target.x+=o*.86*(1-a),t.target.y+=o*(a*.24-(1-a)*.54-$t(n,2.84,3)*1.18),t.fov=42+a*3+o*6,t}function np({scene:s,crystalScene:e,stoneScene:t,snowNormal:n,iceEnvironment:i,phone:r,mid:o}){let a=new Set,l=ie=>(a.add(ie),ie),c=new Yt;c.name="Frozen exhibits",s.add(c);let u=91327,h=()=>(u=Math.imul(u,1664525)+1013904223>>>0,u/4294967296),d=new Map;for(let ie of[e,t])ie.updateMatrixWorld(!0),ie.traverse(xe=>{if(!xe.isMesh)return;let Ce=l(xe.geometry.clone());if(Ce.applyMatrix4(xe.matrixWorld),Ce.center(),/^Shard[0-5]$/.test(xe.name)){Ce.computeBoundingBox();let Te=Ce.boundingBox.getSize(new R);Te.z>Te.y&&Te.z>Te.x?Ce.rotateX(-Math.PI/2):Te.x>Te.y&&Ce.rotateZ(Math.PI/2)}if(Ce.computeVertexNormals(),Ce.computeBoundingBox(),!Ce.attributes.uv){let Te=Ce.attributes.position,ue=Ce.attributes.normal,U=new Float32Array(Te.count*2);for(let fe=0;fe<Te.count;fe++){let ye=Math.abs(ue.getX(fe)),Le=Math.abs(ue.getY(fe)),ze=Math.abs(ue.getZ(fe));U[fe*2]=(ye>Le&&ye>ze?Te.getZ(fe):Te.getX(fe))*.24,U[fe*2+1]=(Le>ye&&Le>ze?Te.getZ(fe):Te.getY(fe))*.24}Ce.setAttribute("uv",new it(U,2))}d.set(xe.name,Ce)});if(!d.has("Gem")||!d.has("Gate"))throw new Error("The Lab specimen archive is incomplete.");let f=l(new Zt({color:6451834,roughness:.68,metalness:.035,normalMap:n,normalScale:new se(.21,.21),envMap:i,envMapIntensity:1})),g=l(new Kt({color:7187630,roughness:.17,metalness:.07,clearcoat:.42,clearcoatRoughness:.12,envMap:i,envMapIntensity:1.5})),v=l(new Zt({color:5267828,roughness:.36,metalness:.12,envMap:i,envMapIntensity:1.1,emissive:11259357,emissiveIntensity:0})),m=l(new Kt({color:14015713,roughness:.115,metalness:0,transmission:.97,thickness:4.4,ior:1.31,attenuationColor:12766935,attenuationDistance:9.5,clearcoat:.1,clearcoatRoughness:.24,envMap:i,envMapIntensity:1.05,transparent:!1,opacity:1,depthWrite:!0})),p=[],y=[],x=new vr(14808319,0,22,.66,.63,2);x.name="Raking specimen key",c.add(x,x.target),l(x.shadow);let _=Kf({own:l,random:h,phone:r,mid:o});function w(ie,xe,Ce,Te,ue=[0,0,0],U=[0,0,0]){let fe=d.get(xe);if(!fe)throw new Error(`Missing Lab artifact: ${xe}`);let ye=fe.boundingBox.getSize(new R),Le=new Xe(fe,Ce);return Le.name=`Preserved ${xe}`,Le.scale.setScalar(Te/Math.max(ye.x,ye.y,ye.z)),Le.position.set(...ue),Le.rotation.set(...U),Le.castShadow=!0,Le.receiveShadow=!0,ie.add(Le),p.push(Le),Le}function E(ie,xe){let{boundingBox:Ce,attributes:{position:Te}}=ie.geometry,ue=Ce.getSize(new R);ue.multiply(xe===0?new R(.5,0,.45):new R(.54,.92,.24)).add(Ce.min);let U=new R,fe=new R,ye=1/0;for(let Le=0;Le<Te.count;Le++){U.fromBufferAttribute(Te,Le);let ze=U.distanceToSquared(ue);ze<ye&&(ye=ze,fe.copy(U))}return ie.updateMatrix(),fe.applyMatrix4(ie.matrix)}for(let ie=0;ie<3;ie++){let xe=new Yt;xe.position.set(Cs[ie],rs,0),xe.name=["Quartz in ice","Stone in ice","The frozen source"][ie],c.add(xe);let Ce=new Yt;xe.add(Ce);let Te=Pu({own:l,phone:r,mid:o,variant:ie}),ue={value:0},U={value:ie*3.17},fe=qf(),ye=ie<2?{...fe.uniforms,uWorldToIce:{value:new tt},uContact:{value:new R(0,.2,2.5)},uStrike:{value:new R(0,.2,2.5)},uContactStrength:{value:0},uStrikeAge:{value:3},uResonanceColor:{value:ie===0?new We(.38,1.18,1.36):new We(1.3,.78,.41)},uInspectionPoint:{value:new R},uInspection:{value:0}}:null,Le=el(l(m.clone()),{energy:ue,seed:U,optics:ye}),ze=new Xe(Te,Le);if(ze.name="Continuous ice with a fractured base",ze.renderOrder=2,xe.add(ze),ie===0){Lu(g,ye,!0);let ot=w(Ce,"Shard4",g,4.25,[-.46,.05,.05],[0,0,-.2]);ye.uInspectionPoint.value.copy(E(ot,ie)),w(Ce,"Shard3",g,3.3,[.8,-.45,.2],[0,-.3,.42]),w(Ce,"Shard1",g,2.55,[-1.1,-.65,-.13],[.12,.35,-.55])}else if(ie===1){Lu(f,ye);let ot=w(Ce,"Gate",f,4.4,[0,.22,0],[.04,-.12,-.1]);ye.uInspectionPoint.value.copy(E(ot,ie)),w(Ce,"Slab1",f,2.5,[.22,-1.83,.28],[.12,.2,.1])}let Je=_.attach(xe);y.push({pivot:xe,content:Ce,shell:ze,detail:Je,energy:ue,frostSeed:U,optics:ye,trace:fe,clear:0,bounds:Te.boundingBox.clone().expandByScalar(.06),hover:0,velocity:0,energyAt:-100,index:ie})}let T=y[2],L=$f({parent:T.pivot,own:l,random:h,geometry:T.shell.geometry,material:T.shell.material,energy:T.energy,seed:T.frostSeed}),b=w(T.content,"Gem",v,4.25);b.rotation.set(.1,.18,-.08);let A=l(b.geometry.clone());A.scale(b.scale.x,b.scale.y,b.scale.z),A.rotateX(.1),A.rotateY(.18),A.rotateZ(-.08);let D=A.attributes.position;for(let ie=0;ie<D.count;ie++){let xe=D.getX(ie),Ce=D.getY(ie),Te=D.getZ(ie),ue=Math.atan2(Te,xe),U=Ce*.24,fe=.83+.17*Math.cos(ue*3+Ce*.95);D.setXYZ(ie,(xe*Math.cos(U)-Te*Math.sin(U))*fe,Ce*1.29,(xe*Math.sin(U)+Te*Math.cos(U))*fe)}A.computeVertexNormals(),A.computeBoundingSphere(),b.geometry=A,b.scale.setScalar(1),b.rotation.set(0,0,0);let O="float fault(vec3 p){return p.x+p.y*.22+sin(p.y*2.3+p.z*.68)*.15;}",q=new ja(new Xe(A)).setRandomGenerator(h).build(),I=r?6400:o?14e3:24e3,F=l(new mn(.042,.042,.042)),H=new Float32Array(I),ee=new Float32Array(I*3),k=new Float32Array(I*3),z=new R,Q=new R,j=new gt,re={uTime:{value:0},uCharge:{value:0},uAssemble:{value:1},uWave:{value:-100},uHand:{value:new R},uGrip:{value:0},...T.trace.uniforms},X=l(new rt({uniforms:re,vertexShader:"varying vec3 vCore;void main(){vCore=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`
      uniform float uTime,uCharge,uWave;varying vec3 vCore;
      ${O}
      void main(){
        float depth=abs(fault(vCore));
        float hot=exp(-depth*4.3)+2.4*exp(-depth*35.);
        float wave=exp(-max(0.,uTime-uWave)*2.25);
        float light=(.80+uCharge*1.65+wave*2.4)*(.95+.05*sin(vCore.y*4.-uTime));
        gl_FragColor=vec4(vec3(.025,.049,.062)+vec3(1.80,.68,.15)*hot*light,1.);
      }`})),oe=new Xe(A,X);oe.name="Light within the fractured source",oe.scale.set(.9,.94,.9),T.content.add(oe);let ve=l(new rt({uniforms:re,vertexShader:`
      attribute float aSeed,aArm;attribute vec3 aOrigin,aSurfaceNormal,aCrystal;uniform float uTime,uCharge,uAssemble,uWave,uGrowth,uStrikes[6];
      uniform vec3 uHand;uniform float uGrip;
      varying vec3 vNormal,vMacroNormal,vView;varying float vLight,vFault,vGrainTrace,vRing;
      ${O}
      ${Qa}
      ${zu}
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
        vRing=0.;
        if(uGrowth>0.){
          float t=smoothstep(aSeed*.16,.80+aSeed*.20,uGrowth);
          vec3 grain=p.xyz-origin-drift;
          vec3 travel=mix(origin+drift,aCrystal,t);
          float curl=sin(3.14159*t);
          travel.xy+=vec2(-origin.y,origin.x)*curl*(.24+.17*aSeed);
          travel.z+=curl*(.45+.94*aSeed);
          p.xyz=travel+grain*(1.-t*.66);
          vRing=crystalRing(length(aCrystal.xy),uTime-uStrikes[int(aArm)]);
        }
        vNormal=normalize(mat3(modelMatrix)*mat3(instanceMatrix)*normal);
        vMacroNormal=normalize(mat3(modelMatrix)*aSurfaceNormal);
        vView=cameraPosition-(modelMatrix*p).xyz;
        vLight=aSeed*.09+uCharge*.20+wave*.65;
        vFault=exp(-abs(cut)*9.)*(1.-uGrowth);
        gl_Position=projectionMatrix*modelViewMatrix*p;
      }`,fragmentShader:`
      uniform float uGrowth;varying vec3 vNormal,vMacroNormal,vView;varying float vLight,vFault,vGrainTrace,vRing;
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
        color=mix(color,vec3(.32,.68,.76)*(.65+facet)+vec3(1.25,1.36,1.46)*sparkle,uGrowth);
        color+=vec3(2.25,.97,.28)*vRing*(.80+.45*facet);
        gl_FragColor=vec4(color,1.);
      }`})),ge=new Mn(F,ve,I);ge.name="Source frost grains",ge.frustumCulled=!1;for(let ie=0;ie<I;ie++)q.sample(z,Q),z.addScaledVector(Q,(h()-.2)*.1),H[ie]=h(),ee.set(z.toArray(),ie*3),k.set(Q.toArray(),ie*3),j.position.copy(z),j.rotation.set(h()*3,h()*3,h()*3),j.scale.setScalar(.65+h()*.85),j.updateMatrix(),ge.setMatrixAt(ie,j.matrix);F.setAttribute("aSeed",new Ot(H,1)),F.setAttribute("aOrigin",new Ot(ee,3)),F.setAttribute("aSurfaceNormal",new Ot(k,3)),T.content.add(ge);let Me=Qf(T.content,ge,r);re.uGrowth=Me.progress,re.uStrikes=Me.strikes;let be=new Yt;be.name="Circular source display",be.position.set(Cs[2],6.8,0),c.add(be);let te=l(new Zt({color:6649466,roughness:.35,metalness:.55,normalMap:n,normalScale:new se(.17,.17),envMapIntensity:1.06})),ce=l(new tn({color:new We(1.1,1.25,1.4),transparent:!0,opacity:.65,toneMapped:!1})),Ee=r?80:144;for(let[ie,xe,Ce]of[[6.3,.36,-.76],[4.95,.34,-.39],[3.62,.34,-.02]]){let Te=new Xe(l(new Ms(ie,ie+.1,xe,Ee,1)),te);Te.position.y=Ce,Te.receiveShadow=!0,Te.castShadow=!0,be.add(Te);let ue=new Xe(l(new Es(ie-.04,.038,8,Ee)),ce);ue.rotation.x=Math.PI/2,ue.position.y=Ce-xe/2+.055,be.add(ue)}let P=new Xe(l(new Ms(1.9,1.94,.045,Ee)),te);P.position.y=.175,be.add(P);let ae=l(new fr(4.73,Ee)),Z=new po(ae,{color:5402226,textureWidth:r?256:o?512:768,textureHeight:r?256:o?512:768,clipBias:.005,multisample:0});l(Z.getRenderTarget()),l(Z.material),Z.name="Polished frost reflection",Z.rotation.x=-Math.PI/2,Z.position.y=-.208,be.add(Z);let ne=jf({parent:be,own:l,random:h,phone:r,snowNormal:n}),Y=Zf({parent:be,own:l,phone:r,snowNormal:n}),he=l(new Kt({color:11849950,roughness:.23,metalness:.2,emissive:7773100,emissiveIntensity:.4,clearcoat:1})),pe=new Xe(d.get("Gem"),he);pe.name="Remembered fragment",pe.scale.setScalar(.25),pe.position.set(.25,.44,2.05),be.add(pe);let M=new es,S=new se,N=new R,K=new Fn,$=new tt,J=[],Ie=new tt,Se=new R,Re=-100,Ue=0,Fe=0,de=-1,Ze=-100,De=-100,Ke=!1;function Ye(ie,xe){if(Ue<.64||!ie)return null;S.set(ie.x,ie.y),M.setFromCamera(S,xe);let Ce=null,Te=1/0;for(let ue of y){if(!ue.pivot.visible)continue;let U;if(ue.index===2&&Ue>2.98){if(Me.progress.value>.24){let fe=Me.pickArm(M.ray,N);return fe<0?null:{index:3,arm:fe,point:N.clone()}}J.length=0,M.intersectObject(b,!1,J),J.length&&(U=N.copy(J[0].point))}else $.copy(ue.pivot.matrixWorld).invert(),U=K.copy(M.ray).applyMatrix4($).intersectBox(ue.bounds,N),U&&N.applyMatrix4(ue.pivot.matrixWorld);if(U){let fe=N.distanceToSquared(xe.position);fe<Te&&(Te=fe,Ce={index:ue.index,point:N.clone()})}}return Ce}function He(ie,xe,Ce){let Te=ie.optics?.uWorldToIce.value||Ie.copy(ie.pivot.matrixWorld).invert();ie.trace.contact(xe,Te,Ce),ie===T&&(Se.copy(xe).applyMatrix4(Te),re.uGrip.value<.015&&re.uHand.value.copy(Se),Re=Ce)}return{pick:Ye,develop:ie=>Me.setRecord(ie),ring:(ie,xe)=>Me.ring(ie,xe),findInspectionPoint(ie,xe){let Ce=y[ie];return!Ce?.optics||!c.visible||!Ce.pivot.visible?null:xe.copy(Ce.optics.uInspectionPoint.value).applyMatrix4(Ce.pivot.matrixWorld)},strike(ie,xe,Ce){let Te=y[ie];Te&&(Te.energyAt=xe,Te.optics&&Ce&&Te.optics.uStrike.value.copy(Ce).applyMatrix4(Te.optics.uWorldToIce.value),Ce&&(ie<2||Ue>2.98)&&He(Te,Ce,xe))},release(ie){Ze=ie},remember(ie,xe=-100){Ke=ie,De=xe},update({cp:ie,time:xe,dt:Ce,camera:Te,pointer:ue,charge:U,paused:fe,inspection:ye=0}){Ue=ie,Fe=xe,Me.update(ie,xe);let Le=fe?null:Ye(ue,Te);if(de=Le?.index??-1,!fe){for(let qe of y)Le?.index===qe.index&&(qe.index<2||ie>2.98)?He(qe,Le.point,xe):qe.trace.lift(),qe.trace.update(xe);re.uGrip.value=Ve.damp(re.uGrip.value,xe-Re<.14?1:0,9.8,Ce),re.uGrip.value<.001&&(re.uGrip.value=0),re.uHand.value.lerp(Se,1-Math.exp(-Ce*17))}c.visible=ie>.31;for(let qe of y){let st=qe.index;qe.pivot.visible=st===2?ie>2.2:st===1?ie>1.43&&ie<2.76:ie>.31&&ie<2.02;let ct=de===st?1:0;if(!fe){let si=Math.exp(-7*Ce),Ae=qe.hover-ct,Oe=(qe.velocity+7*Ae)*Ce;qe.hover=ct+(Ae+Oe)*si,qe.velocity=(qe.velocity-7*Oe)*si}let mt=st===0?1:st===1?$t(ie,1.43,1.93):$t(ie,2.2,2.56),Pt=st===0?$t(ie,1.48,1.96):st===1?$t(ie,2.23,2.68):0;qe.pivot.position.x=Cs[st]+(1-mt)*5-Pt*5.4;let It=st===0?Ve.lerp(4.34,rs,$t(ie,.2,.91)):rs;qe.pivot.position.y=It+Math.sin(xe*.23+st*2)*.035,st===2&&(qe.pivot.position.y-=$t(ie,2.82,3.2)*.62);let vn=nl(ie-(st===2?2.68:st+1),-.8,1),Sn=st===1?.3:st===2?-.38:-.46,ii=st===1?.14:st===2?-.18:-.21;qe.pivot.rotation.set(.065+vn*.1+Math.sin(xe*.12+st)*.007-qe.hover*(ue?.y||0)*.04,Sn+vn*.62+Math.sin(xe*.1+st)*.012+qe.hover*(ue?.x||0)*.06,ii+vn*.07+Math.sin(xe*.11+st)*.009);let Cn=Math.exp(-Math.max(0,xe-qe.energyAt)*3.5),Bn=st===0?.018+.982*$t(ie,.31,.9):1;if(qe.pivot.scale.setScalar(Bn*(1+qe.hover*.012+Cn*.018)),qe.energy.value=Cn+qe.hover*.08,qe.optics&&qe.pivot.visible){let Ht=qe.optics;Le?.index===st&&Ht.uContact.value.copy(Le.point).applyMatrix4(Ht.uWorldToIce.value),Ht.uStrikeAge.value=nl(xe-qe.energyAt,0,3),Ht.uContactStrength.value=qe.hover,Ht.uInspection.value=nl(ye,0,1)*(1-$t(Math.abs(ie-st-1),.3,.55)),qe.pivot.updateWorldMatrix(!0,!1),Ht.uWorldToIce.value.copy(qe.pivot.matrixWorld).invert()}if(qe.detail.update(st===2?1-$t(ie,2.84,3):1,Cn),st===2){let Ht=$t(ie,2.84,3);qe.clear=Ht,L.update(Ht),qe.shell.visible=Ht<=.001,ge.visible=ie>2.88,oe.visible=ge.visible&&Me.progress.value<.985,oe.scale.set(.9,.94,.9).multiplyScalar(1-Me.progress.value),b.visible=!ge.visible,re.uAssemble.value=1}}let ze=Ve.lerp(Cs[0],Cs[1],$t(ie,1.39,1.99))+(Cs[2]-Cs[1])*$t(ie,2.17,2.57),Je=y[0].pivot.position.y;x.position.set(ze-5.5,Je+4.6,6.1),x.target.position.set(ze,Je,0),x.intensity=185*$t(ie,.44,.93)*(1-$t(ie,2.76,2.98)),be.visible=ie>2.855,be.position.y=6.8-(1-$t(ie,2.855,3.02))*7,Z.visible=T.clear>=1,ce.opacity=.6+U*.24,v.emissiveIntensity=U*.23,ne.update(xe,U,xe-Ze),Y.update($t(ie,2.855,3.05),U,xe-Ze),re.uTime.value=xe,re.uCharge.value=U,re.uWave.value=Ze,pe.visible=Ke;let ot=De<0?1:$t(xe-De,0,1.25);return pe.position.y=.44+(1-ot)*2.6,pe.rotation.y=xe*.13,c.updateMatrixWorld(!0),de},diagnostics:ie=>({specimens:3,bubbles:_.bubbleCount*3,detail:"continuous-fractured-ice-volumes",visible:y.filter(xe=>xe.pivot.visible&&c.visible).map(xe=>xe.index),hovered:de,particles:I,display:be.visible&&c.visible,touch:{active:de,strokes:y.map(xe=>xe.trace.count),strength:y.map(xe=>+xe.trace.uniforms.uTracePower.value.toFixed(3)),attraction:+re.uGrip.value.toFixed(3)},keystone:pe.visible&&be.visible&&c.visible,crystal:{growth:+Me.progress.value.toFixed(3),branches:Me.branches,arms:Me.projectedArms(ie)},shell:+(1-T.clear).toFixed(3),fractureCells:L.count,waveAge:+(Fe-Ze).toFixed(3)}),dispose(){Me.dispose(),s.remove(c);for(let ie of a)ie.dispose();a.clear()}}}function ip({exhibits:s,listen:e,requestFrame:t,focusChapter:n}){let i=document.getElementById("labInspect"),r=i.querySelector("button"),o=i.querySelector("[data-inspect-label]"),a=i.querySelector("path"),l=i.querySelector("circle"),c=["Inspect crystal tip","Inspect broken lintel"],u=[document.querySelector("#descent .lab-chapter__copy"),document.querySelector("#vein .lab-chapter__copy")],h=new R,d=new R,f=new R,g=-1,v=!1,m=0,p=!0,y=0,x=0,_=0,w=NaN,E=NaN,T=NaN,L=NaN;function b(){r.setAttribute("aria-pressed",String(v)),r.setAttribute("aria-label",v?"Pull back to specimen view":c[g]),o.textContent=v?"Pull back":c[g],p=!0}return e(r,"click",()=>{g<0||(v=!v,b(),t())}),e(window,"keydown",A=>{A.key!=="Escape"||!v||A.defaultPrevented||(v=!1,b(),t())}),e(window,"resize",()=>{p=!0}),document.fonts.ready.then(()=>{p=!0,t()}),{prepare(A,D,O){let q=A>=.86&&A<=1.42?0:A>=1.86&&A<=2.18?1:-1;q!==g&&(document.activeElement===r&&q<0&&n(),g=q,v=!1,m=0,i.hidden=g<0,g>=0&&b());let I=v?1:0;return m=O?I:Ve.damp(m,I,6.4,D),Math.abs(m-I)<.001&&(m=I),m},frameCamera(A,D){if(m===0||!s.findInspectionPoint(g,h))return;let O=1-Ve.smoothstep(D,.65,1.2);d.subVectors(A.position,A.target).normalize(),d.multiplyScalar(7.2+O*3.6).add(h),A.position.lerp(d,m),A.target.lerp(h,m),A.fov=Ve.lerp(A.fov,34+O*4,m)},drawLeader(A,D,O){if(g<0||!s.findInspectionPoint(g,f))return;f.project(A);let q=Math.round((f.x*.5+.5)*D),I=Math.round((.5-f.y*.5)*O);p&&(y=r.offsetWidth,x=r.offsetHeight,_=u[g].getBoundingClientRect().top,w=NaN,p=!1);let F=Math.max(20,D*.0365),H=Math.round(Ve.clamp(q+D*.11,F,D-F-y)),ee=D<=760&&O>D?Math.min(O*.49,_-x-32):O*.49,k=Math.round(Ve.clamp(I-O*.16,Math.min(72,O*.22),ee));if(q===w&&I===E&&H===T&&k===L)return;w=q,E=I,T=H,L=k;let z=Math.round(k+x*.5);r.style.transform=`translate(${H}px,${k}px)`,a.setAttribute("d",`M${q} ${I} L${H-Math.min(22,D*.025)} ${z} H${H}`),l.setAttribute("cx",q),l.setAttribute("cy",I)},diagnostics:()=>({index:g,open:v,amount:+m.toFixed(3)})}}var sp={ice:10,snow:7,quartz:12,stone:11,source:12,crystal:8},rp=s=>Math.max(0,Math.min(1,s));function op({fine:s}){if(!s){let c=()=>{};return{update:c,hide:c,dispose:c}}let e=document.createElement("div");e.className="lab-pointer-cursor",e.setAttribute("aria-hidden","true"),e.hidden=!0;let t,n,i=0,r=0,o=0,a=!1;function l(){e.hidden||(e.hidden=!0,document.body.classList.remove("lab-with-pointer"))}return{update({x:c,y:u,kind:h,strength:d=0,speed:f=0,down:g=!1,dt:v=0}){if(a||!Object.hasOwn(sp,h)||!Number.isFinite(c)||!Number.isFinite(u)){l();return}let m=e.hidden;m&&(e.isConnected||(e.innerHTML='<span class="lab-pointer-cursor__tail"></span><span class="lab-pointer-cursor__jaws"></span><span class="lab-pointer-cursor__point"></span>',document.body.append(e)),document.body.classList.add("lab-with-pointer"),e.hidden=!1),h!==e.dataset.kind&&(e.dataset.kind=h);let p=g&&h!=="snow";e.hasAttribute("data-pressed")!==p&&e.toggleAttribute("data-pressed",p);let y=c-t,x=u-n,_=!m&&y*y+x*x>.36;if((m||c!==t||u!==n)&&(e.style.transform=`translate3d(${c.toFixed(2)}px,${u.toFixed(2)}px,0)`,t=c,n=u),_){let O=Math.round(Math.atan2(x,y)*180/Math.PI);O!==o&&(o=O,e.style.setProperty("--pointer-heading",O+"deg"))}let w=Math.min(.1,Math.max(0,v)),E=p?4.5:sp[h]-rp(d)*2.5,T=_?16*rp(f):0,L=m||Math.abs(E-i)<.16?1:1-Math.exp(-w*22),b=Math.abs(T-r)<.16?1:1-Math.exp(-w*(_?22:11)),A=i+(E-i)*L,D=m?0:r+(T-r)*b;(m||A!==i)&&(i=A,e.style.setProperty("--pointer-gap",i.toFixed(2)+"px")),(m||D!==r)&&(r=D,e.style.setProperty("--pointer-tail",r.toFixed(2)+"px"))},hide:l,dispose(){l(),a=!0,e.remove()}}}function ap({listen:s,onNightChange:e,onOpenPrint:t,onSavePrint:n,onCopyPrint:i}){let r=O=>document.getElementById(O),o=r("labNightSwitch"),a=o.querySelector("[data-sky-label]"),l=r("labOpenPrint"),c=r("labReadPrint"),u=r("labPrintDialog"),h=r("labPrintImage"),d=r("labPrintStatus"),f=r("labPrintClose"),g=r("labPrintSave"),v=r("labPrintCopy"),m=r("labPrintManual"),p=r("labPrintURL"),y=!1,x=!1,_=!1,w=!1,E=null,T=0;function L({surface:O=!1,night:q=!1,hasPrint:I=!1,reading:F=!1}){_=F,x=I,y=q,o.hidden=_||!O,o.dataset.night=String(y);let H=y?"Daylight":"Polar night";a.textContent!==H&&(a.textContent=H),l.hidden=_||!x,c.hidden=!_||!x}async function b(){if(w||!x||u.open)return;let O=++T,q=document.activeElement;E=[c,l].includes(q)?q:_?c:l,h.replaceChildren(),h.setAttribute("aria-busy","true"),d.textContent="Preparing print\u2026",m.hidden=!0,p.value="",g.disabled=!0,v.disabled=!0,u.showModal(),f.focus({preventScroll:!0});try{let I=Math.ceil(h.getBoundingClientRect().width*devicePixelRatio),F=await t(I);if(O!==T||!u.open)return;if(!(F instanceof HTMLCanvasElement)||!F.width||!F.height)throw new Error("No print");F.setAttribute("role","img"),F.hasAttribute("aria-label")||F.setAttribute("aria-label","Personal Deep Signal print featuring the ice crystal formed by your journey."),h.replaceChildren(F),g.disabled=!1,v.disabled=!1,d.textContent=""}catch{O===T&&(d.textContent="The print could not be opened. Close it and try again.")}finally{O===T&&h.setAttribute("aria-busy","false")}}function A(){u.open&&u.close()}async function D(O){let q=O==="save"?g:v,I=T;if(!q.disabled){q.disabled=!0,m.hidden=!0,d.textContent="";try{if(q===g)await n(),I===T&&(d.textContent="PNG ready to download.");else{let F=await i();if(I!==T)return;if(typeof F=="string"&&F)p.value=F,m.hidden=!1,p.focus(),p.select(),d.textContent="Select and copy the link below.";else if(F===!0)d.textContent="Link copied.";else throw new Error("Copy unavailable")}}catch{I===T&&(d.textContent=q===g?"Download failed. Try Save PNG again.":"Link unavailable. Try Copy link again.")}finally{I===T&&(q.disabled=!1)}}}return s(o,"click",()=>e(!y)),s(l,"click",b),s(c,"click",b),s(g,"click",()=>D("save")),s(v,"click",()=>D("copy")),s(f,"click",A),s(u,"click",O=>{O.target===u&&A()}),s(u,"close",()=>{u.open||(T++,h.replaceChildren(),p.value="",m.hidden=!0,w||(E&&E.offsetWidth&&!E.closest("[inert]")?E:r("lab-title-resurface"))?.focus({preventScroll:!0}))}),{sync:L,openPrint:b,closePrint:A,dispose(){w=!0,T++,A(),h.replaceChildren(),c.hidden=!0,l.hidden=!0,o.hidden=!0}}}var cp=["ice","quartz","echo","energy"],lp=(s,e)=>s.toString(16).padStart(e,"0"),up=s=>Math.round(Math.min(1,Math.max(0,s))*255);function ti(s){return"1-"+lp(s.seed>>>0,8)+cp.map(e=>lp(up(s[e]),2)).join("")}function Tr(s){if(typeof s!="string"||!/^1-[0-9a-f]{16}$/i.test(s))return null;let e={seed:parseInt(s.slice(2,10),16)};return cp.forEach((t,n)=>{e[t]=parseInt(s.slice(10+n*2,12+n*2),16)/255}),e}function ku(s,e){let t=Math.imul((s^e)>>>0,2246822507);return(t^t>>>13)>>>0}function Vu(s){let e=Tr(s?.specimen);return e||!(s?.charges>0)?e:Tr(ti({seed:ku(1919511909,Number(s.keystoneAt)||1),ice:0,quartz:0,echo:0,energy:.55}))}function hp(){let s=[0,0,0],e=new Uint32Array(1);crypto.getRandomValues(e);let t=e[0];return{touch(n,i,r){if(n<0||n>2)return;s[n]++;let o=Math.round((i+1)*64),a=Math.round((r+1)*64);t=ku(t,n+1<<16|o<<8|a)},develop(n){t=ku(t,up(n));let i=s.map(r=>1-Math.exp(-r*.24));return Tr(ti({seed:t,ice:i[0],quartz:i[1],echo:i[2],energy:n}))}}}async function dp(s,e){return await Promise.allSettled([document.fonts.load('500 24px "Clash Display"'),document.fonts.load('400 16px "JetBrains Mono"'),document.fonts.load('500 16px "JetBrains Mono"')]),Jf(s,{width:e})}function fp(s){let e;return{onOpenPrint(t){return e=s(),dp(e,Math.min(2400,Math.max(720,t)))},async onSavePrint(){let t=e,n=await dp(t,2400),i=await new Promise(a=>n.toBlob(a,"image/png"));if(!i)throw new Error("The print could not be saved.");let r=document.createElement("a");r.href=URL.createObjectURL(i),r.download="deep-signal-"+t.seed.toString(16).padStart(8,"0")+".png",document.body.append(r),r.click(),r.remove();let o=r.href;setTimeout(()=>URL.revokeObjectURL(o),3e4)},async onCopyPrint(){let t=new URL(location.pathname,location.origin);t.searchParams.set("print",ti(e)),t.hash="resurface";try{return await navigator.clipboard.writeText(t.href),!0}catch{return t.href}}}}var il=class extends ur{constructor(e=null){super();let t=new mn;t.deleteAttribute("uv");let n=new Zt({side:on}),i=new Zt,r=5;e!==null&&e._useLegacyLights===!1&&(r=900);let o=new Ri(16777215,r,28,2);o.position.set(.418,16.199,.3),this.add(o);let a=new Xe(t,n);a.position.set(-.757,13.219,.717),a.scale.set(31.713,28.305,28.591),this.add(a);let l=new Xe(t,i);l.position.set(-10.906,2.009,1.846),l.rotation.set(0,-.195,0),l.scale.set(2.328,7.905,4.651),this.add(l);let c=new Xe(t,i);c.position.set(-5.607,-.754,-.758),c.rotation.set(0,.994,0),c.scale.set(1.97,1.534,3.955),this.add(c);let u=new Xe(t,i);u.position.set(6.167,.857,7.803),u.rotation.set(0,.561,0),u.scale.set(3.927,6.285,3.687),this.add(u);let h=new Xe(t,i);h.position.set(-2.017,.018,6.124),h.rotation.set(0,.333,0),h.scale.set(2.002,4.566,2.064),this.add(h);let d=new Xe(t,i);d.position.set(2.291,-.756,-2.621),d.rotation.set(0,-.286,0),d.scale.set(1.546,1.552,1.496),this.add(d);let f=new Xe(t,i);f.position.set(-2.193,-.369,-5.547),f.rotation.set(0,.516,0),f.scale.set(3.875,3.487,2.986),this.add(f);let g=new Xe(t,Ar(50));g.position.set(-16.116,14.37,8.208),g.scale.set(.1,2.428,2.739),this.add(g);let v=new Xe(t,Ar(50));v.position.set(-16.109,18.021,-8.207),v.scale.set(.1,2.425,2.751),this.add(v);let m=new Xe(t,Ar(17));m.position.set(14.904,12.198,-1.832),m.scale.set(.15,4.265,6.331),this.add(m);let p=new Xe(t,Ar(43));p.position.set(-.462,8.89,14.52),p.scale.set(4.38,5.441,.088),this.add(p);let y=new Xe(t,Ar(20));y.position.set(3.235,11.486,-12.541),y.scale.set(2.5,2,.1),this.add(y);let x=new Xe(t,Ar(100));x.position.set(0,20,0),x.scale.set(1,.1,1),this.add(x)}dispose(){let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Ar(s){let e=new tn;return e.color.setScalar(s),e}function mp(s,e,t){return Math.max(s,Math.min(e,t))}var Gu=class{advance(e){if(!this.isRunning)return;let t=!1;if(this.lerp)this.value=(n=this.value,i=this.to,r=60*this.lerp,o=e,function(a,l,c){return(1-c)*a+c*l}(n,i,1-Math.exp(-r*o))),Math.round(this.value)===this.to&&(this.value=this.to,t=!0);else{this.currentTime+=e;let a=mp(0,this.currentTime/this.duration,1);t=a>=1;let l=t?1:this.easing(a);this.value=this.from+(this.to-this.from)*l}var n,i,r,o;this.onUpdate?.(this.value,t),t&&this.stop()}stop(){this.isRunning=!1}fromTo(e,t,{lerp:n=.1,duration:i=1,easing:r=l=>l,onStart:o,onUpdate:a}){this.from=this.value=e,this.to=t,this.lerp=n,this.duration=i,this.easing=r,this.currentTime=0,this.isRunning=!0,o?.(),this.onUpdate=a}},Wu=class{constructor({wrapper:e,content:t,autoResize:n=!0,debounce:i=250}={}){gi(this,"resize",()=>{this.onWrapperResize(),this.onContentResize()});gi(this,"onWrapperResize",()=>{this.wrapper===window?(this.width=window.innerWidth,this.height=window.innerHeight):(this.width=this.wrapper.clientWidth,this.height=this.wrapper.clientHeight)});gi(this,"onContentResize",()=>{this.wrapper===window?(this.scrollHeight=this.content.scrollHeight,this.scrollWidth=this.content.scrollWidth):(this.scrollHeight=this.wrapper.scrollHeight,this.scrollWidth=this.wrapper.scrollWidth)});this.wrapper=e,this.content=t,n&&(this.debouncedResize=function(r,o){let a;return function(){let l=arguments,c=this;clearTimeout(a),a=setTimeout(function(){r.apply(c,l)},o)}}(this.resize,i),this.wrapper===window?window.addEventListener("resize",this.debouncedResize,!1):(this.wrapperResizeObserver=new ResizeObserver(this.debouncedResize),this.wrapperResizeObserver.observe(this.wrapper)),this.contentResizeObserver=new ResizeObserver(this.debouncedResize),this.contentResizeObserver.observe(this.content)),this.resize()}destroy(){this.wrapperResizeObserver?.disconnect(),this.contentResizeObserver?.disconnect(),window.removeEventListener("resize",this.debouncedResize,!1)}get limit(){return{x:this.scrollWidth-this.width,y:this.scrollHeight-this.height}}},sl=class{constructor(){this.events={}}emit(e,...t){let n=this.events[e]||[];for(let i=0,r=n.length;i<r;i++)n[i](...t)}on(e,t){return this.events[e]?.push(t)||(this.events[e]=[t]),()=>{this.events[e]=this.events[e]?.filter(n=>t!==n)}}off(e,t){this.events[e]=this.events[e]?.filter(n=>t!==n)}destroy(){this.events={}}},pp=100/6,Xu=class{constructor(e,{wheelMultiplier:t=1,touchMultiplier:n=1}){gi(this,"onTouchStart",e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:0,y:0},this.emitter.emit("scroll",{deltaX:0,deltaY:0,event:e})});gi(this,"onTouchMove",e=>{let{clientX:t,clientY:n}=e.targetTouches?e.targetTouches[0]:e,i=-(t-this.touchStart.x)*this.touchMultiplier,r=-(n-this.touchStart.y)*this.touchMultiplier;this.touchStart.x=t,this.touchStart.y=n,this.lastDelta={x:i,y:r},this.emitter.emit("scroll",{deltaX:i,deltaY:r,event:e})});gi(this,"onTouchEnd",e=>{this.emitter.emit("scroll",{deltaX:this.lastDelta.x,deltaY:this.lastDelta.y,event:e})});gi(this,"onWheel",e=>{let{deltaX:t,deltaY:n,deltaMode:i}=e;t*=i===1?pp:i===2?this.windowWidth:1,n*=i===1?pp:i===2?this.windowHeight:1,t*=this.wheelMultiplier,n*=this.wheelMultiplier,this.emitter.emit("scroll",{deltaX:t,deltaY:n,event:e})});gi(this,"onWindowResize",()=>{this.windowWidth=window.innerWidth,this.windowHeight=window.innerHeight});this.element=e,this.wheelMultiplier=t,this.touchMultiplier=n,this.touchStart={x:null,y:null},this.emitter=new sl,window.addEventListener("resize",this.onWindowResize,!1),this.onWindowResize(),this.element.addEventListener("wheel",this.onWheel,{passive:!1}),this.element.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.addEventListener("touchend",this.onTouchEnd,{passive:!1})}on(e,t){return this.emitter.on(e,t)}destroy(){this.emitter.destroy(),window.removeEventListener("resize",this.onWindowResize,!1),this.element.removeEventListener("wheel",this.onWheel,{passive:!1}),this.element.removeEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.removeEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.removeEventListener("touchend",this.onTouchEnd,{passive:!1})}},rl=class{constructor({wrapper:e=window,content:t=document.documentElement,wheelEventsTarget:n=e,eventsTarget:i=n,smoothWheel:r=!0,syncTouch:o=!1,syncTouchLerp:a=.075,touchInertiaMultiplier:l=35,duration:c,easing:u=x=>Math.min(1,1.001-Math.pow(2,-10*x)),lerp:h=!c&&.1,infinite:d=!1,orientation:f="vertical",gestureOrientation:g="vertical",touchMultiplier:v=1,wheelMultiplier:m=1,autoResize:p=!0,__experimental__naiveDimensions:y=!1}={}){this.__isSmooth=!1,this.__isScrolling=!1,this.__isStopped=!1,this.__isLocked=!1,this.onVirtualScroll=({deltaX:x,deltaY:_,event:w})=>{if(w.ctrlKey)return;let E=w.type.includes("touch"),T=w.type.includes("wheel");if(this.options.syncTouch&&E&&w.type==="touchstart"&&!this.isStopped&&!this.isLocked)return void this.reset();let L=x===0&&_===0,b=this.options.gestureOrientation==="vertical"&&_===0||this.options.gestureOrientation==="horizontal"&&x===0;if(L||b)return;let A=w.composedPath();if(A=A.slice(0,A.indexOf(this.rootElement)),A.find(I=>{var F,H,ee,k,z;return((F=I.hasAttribute)===null||F===void 0?void 0:F.call(I,"data-lenis-prevent"))||E&&((H=I.hasAttribute)===null||H===void 0?void 0:H.call(I,"data-lenis-prevent-touch"))||T&&((ee=I.hasAttribute)===null||ee===void 0?void 0:ee.call(I,"data-lenis-prevent-wheel"))||((k=I.classList)===null||k===void 0?void 0:k.contains("lenis"))&&!(!((z=I.classList)===null||z===void 0)&&z.contains("lenis-stopped"))}))return;if(this.isStopped||this.isLocked)return void w.preventDefault();if(this.isSmooth=this.options.syncTouch&&E||this.options.smoothWheel&&T,!this.isSmooth)return this.isScrolling=!1,void this.animate.stop();w.preventDefault();let D=_;this.options.gestureOrientation==="both"?D=Math.abs(_)>Math.abs(x)?_:x:this.options.gestureOrientation==="horizontal"&&(D=x);let O=E&&this.options.syncTouch,q=E&&w.type==="touchend"&&Math.abs(D)>5;q&&(D=this.velocity*this.options.touchInertiaMultiplier),this.scrollTo(this.targetScroll+D,Object.assign({programmatic:!1},O?{lerp:q?this.options.syncTouchLerp:1}:{lerp:this.options.lerp,duration:this.options.duration,easing:this.options.easing}))},this.onNativeScroll=()=>{if(!this.__preventNextScrollEvent&&!this.isScrolling){let x=this.animatedScroll;this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.direction=Math.sign(this.animatedScroll-x),this.emit()}},window.lenisVersion="1.0.42",e!==document.documentElement&&e!==document.body||(e=window),this.options={wrapper:e,content:t,wheelEventsTarget:n,eventsTarget:i,smoothWheel:r,syncTouch:o,syncTouchLerp:a,touchInertiaMultiplier:l,duration:c,easing:u,lerp:h,infinite:d,gestureOrientation:g,orientation:f,touchMultiplier:v,wheelMultiplier:m,autoResize:p,__experimental__naiveDimensions:y},this.animate=new Gu,this.emitter=new sl,this.dimensions=new Wu({wrapper:e,content:t,autoResize:p}),this.toggleClassName("lenis",!0),this.velocity=0,this.isLocked=!1,this.isStopped=!1,this.isSmooth=o||r,this.isScrolling=!1,this.targetScroll=this.animatedScroll=this.actualScroll,this.options.wrapper.addEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll=new Xu(i,{touchMultiplier:v,wheelMultiplier:m}),this.virtualScroll.on("scroll",this.onVirtualScroll)}destroy(){this.emitter.destroy(),this.options.wrapper.removeEventListener("scroll",this.onNativeScroll,!1),this.virtualScroll.destroy(),this.dimensions.destroy(),this.toggleClassName("lenis",!1),this.toggleClassName("lenis-smooth",!1),this.toggleClassName("lenis-scrolling",!1),this.toggleClassName("lenis-stopped",!1),this.toggleClassName("lenis-locked",!1)}on(e,t){return this.emitter.on(e,t)}off(e,t){return this.emitter.off(e,t)}setScroll(e){this.isHorizontal?this.rootElement.scrollLeft=e:this.rootElement.scrollTop=e}resize(){this.dimensions.resize()}emit(){this.emitter.emit("scroll",this)}reset(){this.isLocked=!1,this.isScrolling=!1,this.animatedScroll=this.targetScroll=this.actualScroll,this.velocity=0,this.animate.stop()}start(){this.isStopped&&(this.isStopped=!1,this.reset())}stop(){this.isStopped||(this.isStopped=!0,this.animate.stop(),this.reset())}raf(e){let t=e-(this.time||e);this.time=e,this.animate.advance(.001*t)}scrollTo(e,{offset:t=0,immediate:n=!1,lock:i=!1,duration:r=this.options.duration,easing:o=this.options.easing,lerp:a=!r&&this.options.lerp,onComplete:l,force:c=!1,programmatic:u=!0}={}){if(!this.isStopped&&!this.isLocked||c){if(["top","left","start"].includes(e))e=0;else if(["bottom","right","end"].includes(e))e=this.limit;else{let h;if(typeof e=="string"?h=document.querySelector(e):e?.nodeType&&(h=e),h){if(this.options.wrapper!==window){let f=this.options.wrapper.getBoundingClientRect();t-=this.isHorizontal?f.left:f.top}let d=h.getBoundingClientRect();e=(this.isHorizontal?d.left:d.top)+this.animatedScroll}}if(typeof e=="number"){if(e+=t,e=Math.round(e),this.options.infinite?u&&(this.targetScroll=this.animatedScroll=this.scroll):e=mp(0,e,this.limit),n)return this.animatedScroll=this.targetScroll=e,this.setScroll(this.scroll),this.reset(),void(l==null||l(this));if(!u){if(e===this.targetScroll)return;this.targetScroll=e}this.animate.fromTo(this.animatedScroll,e,{duration:r,easing:o,lerp:a,onStart:()=>{i&&(this.isLocked=!0),this.isScrolling=!0},onUpdate:(h,d)=>{this.isScrolling=!0,this.velocity=h-this.animatedScroll,this.direction=Math.sign(this.velocity),this.animatedScroll=h,this.setScroll(this.scroll),u&&(this.targetScroll=h),d||this.emit(),d&&(this.reset(),this.emit(),l?.(this),this.__preventNextScrollEvent=!0,requestAnimationFrame(()=>{delete this.__preventNextScrollEvent}))}})}}}get rootElement(){return this.options.wrapper===window?document.documentElement:this.options.wrapper}get limit(){return this.options.__experimental__naiveDimensions?this.isHorizontal?this.rootElement.scrollWidth-this.rootElement.clientWidth:this.rootElement.scrollHeight-this.rootElement.clientHeight:this.dimensions.limit[this.isHorizontal?"x":"y"]}get isHorizontal(){return this.options.orientation==="horizontal"}get actualScroll(){return this.isHorizontal?this.rootElement.scrollLeft:this.rootElement.scrollTop}get scroll(){return this.options.infinite?(e=this.animatedScroll,t=this.limit,(e%t+t)%t):this.animatedScroll;var e,t}get progress(){return this.limit===0?1:this.scroll/this.limit}get isSmooth(){return this.__isSmooth}set isSmooth(e){this.__isSmooth!==e&&(this.__isSmooth=e,this.toggleClassName("lenis-smooth",e))}get isScrolling(){return this.__isScrolling}set isScrolling(e){this.__isScrolling!==e&&(this.__isScrolling=e,this.toggleClassName("lenis-scrolling",e))}get isStopped(){return this.__isStopped}set isStopped(e){this.__isStopped!==e&&(this.__isStopped=e,this.toggleClassName("lenis-stopped",e))}get isLocked(){return this.__isLocked}set isLocked(e){this.__isLocked!==e&&(this.__isLocked=e,this.toggleClassName("lenis-locked",e))}get className(){let e="lenis";return this.isStopped&&(e+=" lenis-stopped"),this.isLocked&&(e+=" lenis-locked"),this.isScrolling&&(e+=" lenis-scrolling"),this.isSmooth&&(e+=" lenis-smooth"),e}toggleClassName(e,t){this.rootElement.classList.toggle(e,t),this.emitter.emit("className change",this)}};var eh=matchMedia("(prefers-reduced-motion: reduce)"),Yu=eh.matches,ul=!!navigator.connection?.saveData,Zu=new URLSearchParams(location.search).get("view")==="reading",vt=!1,al=!0,gn=!1,Ku=!1,$u=null,hl=null,ju=null,Rn=()=>{al=!0},gp=s=>s.target instanceof Element&&!!s.target.closest("a,button,summary,nav,details,input,select,textarea,dialog");window.__labQ=()=>({rendered:!1,fallback:$u,paused:vt});var Z_=matchMedia("(hover: hover) and (pointer: fine)").matches,Ep=["Surface","Quartz","Echo","Source","Your trace"],Ps=Ep.length-1;document.body.classList.add("fx-dom");var ni=null,K_=0;if(!Yu&&!ul&&!Zu){ni=new rl({lerp:.085,wheelMultiplier:.88}),ni.on("scroll",e=>{K_=e.velocity||0});let s=e=>{ni&&(ni.raf(e),requestAnimationFrame(s))};requestAnimationFrame(s),window.__labLenis=ni}var pi=()=>{let s=Math.max(1,document.documentElement.scrollHeight-innerHeight);return Math.min(Ps,Math.max(0,scrollY/s*Ps))},$_=document.getElementById("labIntro"),dl=!1,wp=0,qu=()=>{wp+=1},Tp=()=>{dl||(dl=!0,$_?.remove(),document.body.classList.remove("lab-loading"),document.body.classList.add("lab-in"),dispatchEvent(new CustomEvent("lab:hero")),Rn())},vp=document.getElementById("labReadout"),xp=document.getElementById("labPct"),yp=document.getElementById("labCue"),mo=document.getElementById("labEnd"),ll=-1,_p=-1,Pr=[...document.querySelectorAll("[data-lab-chapter]")],j_=[...document.querySelectorAll(".lab-chapters [data-lab-goto]")],Mp=document.getElementById("labProgress"),fl=()=>{if(!gn)return;let s=pi();if(s===_p)return;_p=s,Rn();let e=Math.min(Ps,Math.round(s));if(document.body.dataset.climate=s>=2.9?"chamber":"surface",e!==ll){let t=ll===-1;ll=e,document.querySelector(".lab-controls a").hash=Pr[e].id,vp&&(vp.textContent=`${String(e+1).padStart(2,"0")} / ${Ep[e]}`),j_.forEach((n,i)=>{i===e?n.setAttribute("aria-current","step"):n.removeAttribute("aria-current")}),t||dispatchEvent(new CustomEvent("lab:chapter",{detail:e}))}xp&&(xp.textContent=Math.round(s/Ps*100)),Pr.forEach((t,n)=>{let i=t.querySelector(".lab-chapter__copy"),r=[[0,0,.11,.34],[.66,.96,1.38,1.64],[1.68,1.96,2.2,2.44],[2.48,2.66,3.46,3.66],[3.71,3.91,4,4.1]],[o,a,l,c]=r[n],u=(n===0?1:Ve.smoothstep(s,o,a))*(1-Ve.smoothstep(s,l,c));i.style.setProperty("--chapter-opacity",u.toFixed(3)),i.style.setProperty("--chapter-shift",`${((1-u)*18).toFixed(1)}px`),i.classList.toggle("is-current",u>.015),i.setAttribute("aria-hidden",String(u<=.015))}),yp&&yp.classList.toggle("is-gone",s>.18),mo&&(mo.classList.toggle("is-live",s>3.76),mo.inert=s<=3.76),Mp&&(Mp.style.transform=`scaleX(${s/Ps})`)};addEventListener("scroll",fl,{passive:!0});addEventListener("resize",fl,{passive:!0});var ol=document.getElementById("labPause");ol?.addEventListener("click",()=>{gn&&(vt=!vt,document.body.classList.toggle("lab-is-paused",vt),ol.setAttribute("aria-pressed",String(vt)),ol.setAttribute("aria-label",vt?"Resume motion":"Pause motion"),ol.querySelector("[data-pause-label]").textContent=vt?"Resume":"Pause",Rn(),dispatchEvent(new CustomEvent("lab:motion",{detail:vt})))});var Ap=(s,e=!1,t=!0)=>{let n=Pr[s];if(!n||!gn)return;ni?.resize();let i=(document.documentElement.scrollHeight-innerHeight)*s/Ps,r=()=>{fl(),t&&n.querySelector("h1,h2")?.focus({preventScroll:!0})};ni?ni.scrollTo(i,{immediate:e||vt,duration:1.25,onComplete:r}):(scrollTo({top:i,behavior:"instant"}),r())};document.querySelectorAll("[data-lab-goto]").forEach(s=>s.addEventListener("click",e=>{if(!gn||e.defaultPrevented||e.button!==0||e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;e.preventDefault();let t=Number(s.dataset.labGoto);history.pushState(null,"",s.getAttribute("href")),Ap(t)}));var th=()=>{let s=Pr.findIndex(e=>`#${e.id}`===location.hash);s>=0&&Ap(s,!0,!1)};addEventListener("hashchange",th);addEventListener("popstate",th);var Cr=document.getElementById("labMenu");document.addEventListener("keydown",s=>{s.key==="Escape"&&Cr?.open&&(s.preventDefault(),Cr.open=!1,Cr.querySelector("summary").focus())});document.addEventListener("pointerdown",s=>{Cr?.open&&!Cr.contains(s.target)&&(Cr.open=!1)});var Ju=document.getElementById("labTx"),bp=[Z_?"Drag a block. Brush a path through the snow.":"Pull a block sideways, or brush the snow.","Turn the crystal in the light.","Old stone. A different voice.","Hold the source. Release a wave.","The journey leaves a trace."],Sp=s=>{Ju&&(Ju.textContent=s)},fi=document.getElementById("labSound"),Qu=null,Rp=null,cl=null,Cp=0,Pp=null;if(fi){let s=null,e=null,t=!1,n=()=>{if(s)return!0;try{s=new(window.AudioContext||window.webkitAudioContext),Rp=s,e=s.createGain(),e.gain.value=0,e.connect(s.destination);let u=s.createBiquadFilter();u.type="lowpass",u.frequency.value=220,u.Q.value=.7,u.connect(e),Qu=u,[[48,"sine",.17],[96.5,"sine",.1],[144.8,"triangle",.03]].forEach(([x,_,w])=>{let E=s.createOscillator(),T=s.createGain();E.type=_,E.frequency.value=x,T.gain.value=w,E.connect(T),T.connect(u),E.start()});let h=s.createOscillator(),d=s.createGain();h.frequency.value=.05,d.gain.value=70,h.connect(d),d.connect(u.frequency),h.start();let f=s.sampleRate*2,g=s.createBuffer(1,f,s.sampleRate),v=g.getChannelData(0);for(let x=0;x<f;x++)v[x]=Math.random()*2-1;let m=s.createBufferSource();m.buffer=g,m.loop=!0;let p=s.createBiquadFilter();p.type="bandpass",p.frequency.value=1600,p.Q.value=1.6;let y=s.createGain();return y.gain.value=.011,m.connect(p),p.connect(y),y.connect(e),m.start(),!0}catch{return s=null,!1}},i=0,r=0;cl=(u,h,d,f=0,g=null)=>{if(!s||!t||r>=(g?12:6))return;let v=s.currentTime;if(!g&&v-i<.11)return;i=v;let p=[0,3,5,7,10][Math.abs(Math.floor((Math.atan2(d,u)+Math.PI)/(Math.PI*2)*5))%5],y=Math.max(0,(h>-12?3:h>-30?2:1)-f),x=g?.frequency??48*Math.pow(2,y+p/12),_=g?1.05+g.echo*.67:1,w=s.createGain();w.gain.setValueAtTime(0,v),w.gain.linearRampToValueAtTime(.055,v+.012),w.gain.exponentialRampToValueAtTime(4e-4,v+_-.05);let E=s.createBiquadFilter();E.type="lowpass",E.frequency.value=2600,E.Q.value=.9,w.connect(E);let T=E;if(s.createStereoPanner){let L=s.createStereoPanner();L.pan.value=Math.max(-.8,Math.min(.8,u/9)),E.connect(L),T=L}T.connect(e),[[x,1],[x*2.997,g?.12+.24*g.quartz:.22]].forEach(([L,b],A)=>{let D=s.createOscillator(),O=s.createGain();D.type="sine",D.frequency.value=L,O.gain.value=b,D.connect(O),O.connect(w),A===0&&(D.onended=()=>{try{T.disconnect()}catch{}}),D.start(v),D.stop(v+_)}),r++,Cp++,setTimeout(()=>{r--},_*1e3)},Pp=u=>{if(!s||!t)return;let h=s.currentTime,d=s.createGain();d.gain.setValueAtTime(.001,h),d.gain.exponentialRampToValueAtTime(Math.max(.002,.16*u),h+.02),d.gain.exponentialRampToValueAtTime(4e-4,h+.7),d.connect(e);let f=s.createOscillator();f.type="sine",f.frequency.setValueAtTime(46,h),f.frequency.exponentialRampToValueAtTime(30,h+.6),f.connect(d),f.onended=()=>{try{d.disconnect()}catch{}},f.start(h),f.stop(h+.75);let g=s.createBuffer(1,Math.floor(s.sampleRate*.1),s.sampleRate),v=g.getChannelData(0);for(let x=0;x<v.length;x++)v[x]=(Math.random()*2-1)*(1-x/v.length);let m=s.createBufferSource();m.buffer=g;let p=s.createBiquadFilter();p.type="bandpass",p.frequency.value=900,p.Q.value=.8;let y=s.createGain();y.gain.value=.05*u,m.connect(p),p.connect(y),y.connect(e),m.onended=()=>{try{y.disconnect()}catch{}},m.start(h)};let o=()=>{if(!s||!t||vt)return;let u=s.sampleRate*.45,h=s.createBuffer(1,u,s.sampleRate),d=h.getChannelData(0);for(let m=0;m<u;m++)d[m]=(Math.random()*2-1)*(1-m/u);let f=s.createBufferSource();f.buffer=h;let g=s.createBiquadFilter();g.type="lowpass",g.Q.value=2.4,g.frequency.setValueAtTime(2100,s.currentTime),g.frequency.exponentialRampToValueAtTime(180,s.currentTime+.42);let v=s.createGain();v.gain.value=.08,f.connect(g),g.connect(v),v.connect(e),f.start()},a=(u,h=!0)=>{if(u&&!n()){fi.querySelector("[data-sound-label]").textContent="Sound unavailable",fi.disabled=!0;return}if(t=u,fi.querySelector("[data-sound-label]").textContent=u?"Sound on":"Sound off",u&&s&&(vt||document.hidden||!gn?s.suspend().catch(()=>{}):s.state==="suspended"&&s.resume().catch(()=>{})),fi.setAttribute("aria-pressed",String(!!u)),fi.classList.toggle("is-on",u),h)try{localStorage.setItem("lab-sound",u?"1":"0")}catch{}e&&e.gain.linearRampToValueAtTime(u?.9:0,(s?.currentTime||0)+.7)};fi.addEventListener("click",()=>a(!t));let l=null;try{l=localStorage.getItem("lab-sound")}catch{}if(l==="1"){fi.classList.add("is-armed");let u=h=>{!gn||h.isTrusted===!1||h.ctrlKey||h.altKey||h.metaKey||h.type==="keydown"&&!["Enter"," "].includes(h.key)||(removeEventListener("pointerdown",u),removeEventListener("keydown",u),fi.classList.remove("is-armed"),fi.contains(h.target)||a(!0,!1))};addEventListener("pointerdown",u),addEventListener("keydown",u)}addEventListener("lab:chapter",o);let c=()=>{s&&(document.hidden||vt||!gn?s.suspend().catch(()=>{}):t&&s.resume().catch(()=>{}))};addEventListener("lab:motion",c),document.addEventListener("visibilitychange",c),addEventListener("pagehide",u=>{u.persisted||s?.close().catch(()=>{})})}var Rr=document.getElementById("labfx"),go=(s="The landscape could not load. You can still read all five chapters.")=>{Ku=!0,gn=!1,$u=s,hl?.(),hl=null,ni?.destroy(),ni=null,document.body.classList.remove("lab-crystalline","lab-pocket","lab-ruin","lab-transmission","fx-on","lab-type-on","lab-exhibits"),document.body.classList.add("lab-no3d"),document.body.classList.toggle("lab-can-retry",!eh.matches&&!ul),document.body.dataset.climate="surface",Pr.forEach(e=>e.querySelector(".lab-chapter__copy").removeAttribute("aria-hidden")),mo&&(mo.inert=!0),document.getElementById("labChargePanel").hidden=!0,document.getElementById("labInspect").hidden=!0,document.getElementById("labReadingReason").textContent=s,window.__labQ=()=>({rendered:!1,fallback:$u,paused:!0}),dispatchEvent(new CustomEvent("lab:motion",{detail:!0})),document.getElementById("labStrikeCrystal").hidden=!0,dispatchEvent(new CustomEvent("lab:reading",{detail:ju})),Tp()};!Rr||Yu||ul||Zu?go(Yu?"The still edition. Your reduced-motion preference is on.":ul?"The still edition. Your data-saving preference is on.":Zu?"The still edition. Five chapters, at your own pace.":void 0):J_().catch(s=>{console.warn("[labfx] 3D disabled:",s),go()});eh.addEventListener("change",s=>{s.matches&&go("The still edition. Your reduced-motion preference is on.")});async function J_(){let s=innerWidth<680,e=s||innerWidth<1100||matchMedia("(pointer: coarse)").matches,t=innerWidth,n=innerHeight,i=1,r=new jr({canvas:Rr,antialias:!1,alpha:!1,stencil:!1,powerPreference:"high-performance"}),o=r.getContext(),a=Math.min(r.capabilities.maxTextureSize,o.getParameter(o.MAX_RENDERBUFFER_SIZE)),l=s?144e4:e?3686400:3840*2160,c=[1,.8,.62],u=me=>Math.min(devicePixelRatio||1,3,a/Math.max(t,n),Math.sqrt(l/(t*n)))*c[me],h=new AbortController,d=(me,Be,et,Et={})=>me.addEventListener(Be,et,{...Et,signal:h.signal}),f,g,v,m,p,y,x,_,w=!1,E=[],T=new oo,L=new Ha(T).setDecoderPath("/assets/3d/draco/"),b=()=>{let me=new Set,Be=new Set;for(let et of E)et.isTexture?et.dispose():et.scene?.traverse(Et=>{Et.geometry&&me.add(Et.geometry),Et.material&&(Array.isArray(Et.material)?Et.material:[Et.material]).forEach(kt=>Be.add(kt))});me.forEach(et=>et.dispose()),Be.forEach(et=>et.dispose()),E.length=0};hl=()=>{w||(w=!0,h.abort(),r.setAnimationLoop(null),x?.dispose(),_?.dispose(),v?.dispose(),m?.dispose(),f?.passes.forEach(me=>me.dispose?.()),f?.dispose(),p?.dispose(),y?.dispose(),b(),L.dispose(),r.dispose(),delete window.__labPoster)},r.outputColorSpace=_t,r.toneMapping=lo,r.toneMappingExposure=1,r.shadowMap.enabled=!0,r.shadowMap.type=zc,r.info.autoReset=!1,qu("GL CONTEXT ACQUIRED");let A=new Ba(T).setDRACOLoader(L),D=new mr(T),O=await Promise.allSettled([A.loadAsync("/assets/3d/lab-crystals.glb"),A.loadAsync("/assets/3d/lab-setpieces.glb"),D.loadAsync("/assets/3d/lab-snow-color.webp"),D.loadAsync("/assets/3d/lab-snow-normal.webp"),D.loadAsync("/assets/3d/lab-cut-relief.webp"),D.loadAsync(e||a<7680?"/assets/3d/lab-range-small.webp":"/assets/3d/lab-range.webp")]);if(O.forEach(me=>{me.status==="fulfilled"&&E.push(me.value)}),w||Ku){b();return}let q=O.slice(0,4).find(me=>me.status==="rejected");if(q)throw q.reason;let[I,F,H,ee,k,z]=O.map(me=>me.value);H.colorSpace=_t,z&&(z.colorSpace=_t);for(let me of[H,ee,k].filter(Boolean))me.wrapS=me.wrapT=wi,me.anisotropy=Math.min(s?4:8,r.capabilities.getMaxAnisotropy());qu();let Q=new ur;Q.fog=new da(11187389,25,85);let j=new zt(45,t/n,.1,180),re=new il,X=new lr(r);p=X.fromScene(re,.035),re.dispose();let oe=Wf(s);y=X.fromEquirectangular(oe),oe.dispose(),X.dispose(),Q.environment=p.texture;let ve=new Ca(14741503,7506846,.67);Q.add(ve),v=Hf({scene:Q,snowColor:H,snowNormal:ee,cutRelief:k,range:z,iceEnvironment:y.texture,phone:s,mid:e}),m=np({scene:Q,crystalScene:I.scene,stoneScene:F.scene,snowColor:H,snowNormal:ee,iceEnvironment:y.texture,phone:s,mid:e});let ge=ip({exhibits:m,listen:d,requestFrame:Rn,focusChapter:()=>Pr[Math.round(pi())].querySelector("h1,h2").focus({preventScroll:!0})});if(f=new Ga(r),r.capabilities.isWebGL2){for(let me of[f.renderTarget1,f.renderTarget2])me.depthTexture=new cr(me.width,me.height,ai);g=new Za({camera:j,lighting:v.lighting,phone:s,mid:e})}let Me=new Sr(new se(1,1),.38,.48,1.12),be=new br(Cf);f.addPass(new Wa(Q,j)),g&&f.addPass(g),f.addPass(Me),f.addPass(new Xa),f.addPass(be);let te=me=>{let Be=u(me);if(i===Be&&Rr.width===Math.floor(t*Be)&&Rr.height===Math.floor(n*Be))return;i=Be,r.setDrawingBufferSize(t,n,Be);let et=o.drawingBufferWidth,Et=o.drawingBufferHeight;f.setSize(et,Et);let kt=Math.min(1,1536/Math.max(et,Et));Me.setSize(Math.ceil(et*kt),Math.ceil(Et*kt)),be.uniforms.resolution.value.set(1/et,1/Et)};te(0);let ce="lab-memory";function Ee(){let me={v:1,visits:0,charges:0,keystoneAt:0,lastISO:"",specimen:null};try{let Be=JSON.parse(localStorage.getItem(ce));if(Be?.v===1){for(let et of["visits","charges","keystoneAt"])Number.isFinite(Be[et])&&(me[et]=Math.max(0,Math.floor(Be[et])));typeof Be.lastISO=="string"&&(me.lastISO=Be.lastISO),Tr(Be.specimen)&&(me.specimen=Be.specimen)}}catch{}return me}let P=Ee(),ae=!1,Z=Tr(new URLSearchParams(location.search).get("print")),ne=hp(),Y=Vu(P),he=!0;Y&&(P.specimen=ti(Y));try{he=localStorage.getItem("lab-exterior")!=="day"}catch{}let pe=he?1:0,M=()=>Z||Y,S=document.querySelector(".lab-controls a"),N=document.getElementById("labStrikeCrystal"),K=document.getElementById("labTraceInstruction"),$=()=>M()?M().seed/4294967295:.46;P.visits++;function J(){try{localStorage.setItem(ce,JSON.stringify(P)),ae=!0}catch{ae=!1}}J();let Ie,Se,Re,Ue,Fe=me=>{let Be=me<.22,et=M(),Et=me>3.89&&!!et;if(!_||Be===Ie&&Se===he&&et===Re&&Et===Ue)return;_.sync({surface:Be,night:he,hasPrint:!!et,reading:!1}),N.hidden=!Et,ju=et&&ti(et);let kt=new URL(S.href);et&&(Z||!ae)?kt.searchParams.set("print",ju):kt.searchParams.delete("print"),S.href=kt.href,Ie=Be,Se=he,Re=et,Ue=Et},de=()=>{let me=document.getElementById("labMemory");K.textContent=M()?"Touch a branch to send light along the ice.":"Hold and release the Source to grow a six-armed crystal.",document.querySelector("#resurface .lab-chapter__copy > p").textContent=M()?"Brush a branch to light it. Turn sound on to hear its note.":"Release the Source to leave a fragment and make an ice print.",me&&(me.textContent=Z?"You\u2019re viewing a shared specimen.":P.charges>0?ae?`Visit ${P.visits}. Your ice print is saved.`:"Your ice print is ready for this visit.":`Visit ${P.visits}. Leave a fragment at the source.`)};de(),m.remember(!!M()),M()&&m.develop(M());let Ze=document.getElementById("labPrintDialog"),De=0,Ke=0,Ye=0,He=!1,ie=null,xe=0,Ce=!1,Te=!1,ue=0,U=0,fe=0,ye=null,Le="",ze=!1,Je=!1,ot=!1,qe=0,st=0,ct=null,mt=new se,Pt=new se,It=new se,vn=[],Sn=-10,ii=new R(1e3,1e3,1e3),Cn=[0,3,5,7,10],Bn=-1,Ht=0,si=-10,Ae=0;function Oe(me,Be){let et=M();if(!gn||vt||Ze.open||!et||pi()<3.89)return;let Et=(et.seed>>>7)%5+me,kt=Cn[Et%5]+12*Math.floor(Et/5),Vt=(et.energy>.75?216:192)*Math.pow(2,kt/12);m.ring(me,De),cl?.(Be,0,0,0,{frequency:Vt,echo:et.echo,quartz:et.quartz}),Ht++,si=De,Ae=(me+1)%6,N.setAttribute("aria-label",`Strike the crystal, arm ${Ae+1} of 6`),Rn()}d(N,"click",()=>Oe(Ae,Math.sin(Ae*Math.PI/3)*6));let C=(me,Be)=>{if(!gn||vt||!Ce||!Be)return;if(Be.index===3){(me||Be.arm!==Bn&&De-si>.12)&&(Oe(Be.arm,It.x*9),Bn=Be.arm);return}let et=Be.point;if(!me&&(De-Sn<.15||et.distanceToSquared(ii)<.28))return;let Et=me||De-Sn>.65;ii.copy(et),Sn=De,Be.index<2&&ne.touch(Be.index+1,It.x,It.y);let kt=Be.index===1?1:0;if(Be.index===1&&fe++,Be.index<0?v.strike(et,De):m.strike(Be.index,De,et),cl?.(et.x-j.position.x,et.y,et.z,kt),ue++,document.body.classList.add("lab-resonant"),Rn(),Et)for(let[Vt,Lt]of[[.12,-.75],[.23,.75]])vn.push({at:De+Vt,index:Be.index,point:et.clone().add(new R(Lt,.18,-.12)),octave:kt})};function B(){Ce=!1,ze=!1,ct=null,qe=0,Bn=-1,x?.hide()}let V=me=>{if(!gn||vt||Ze?.open||gp(me))return B(),!1;let Be=me.clientX-mt.x,et=me.clientY-mt.y,Et=Math.max(8,me.timeStamp-st);return qe=Ce?Math.max(qe*.65,Math.min(1,Math.hypot(Be,et)/Et*.62)):0,st=me.timeStamp,Le=me.pointerType,mt.set(me.clientX,me.clientY),It.set(me.clientX/t*2-1,1-me.clientY/n*2),Ce=!0,ze=!0,!0};d(window,"pointerdown",me=>{if(!me.isPrimary||me.button!==0||ye!==null||!V(me))return;ye=me.pointerId,Te=!0,Pt.copy(mt);let Be=Ye<.7,et=Be?v.pick(It,j,!0):m.pick(It,j);C(!0,et),Be&&et?Je=v.beginGrip(et,De):Be?v.tapSnow(It,j,De):et?.index===2&&le&&!we&&(ln(),ot=we),Rn()},{passive:!0}),d(window,"pointermove",me=>{if(!me.isPrimary||ye!==null&&ye!==me.pointerId||me.pointerType==="touch"&&!Te||!V(me)||!Je)return;let Be=Math.min(t,n);v.moveGrip((mt.x-Pt.x)/Be,(Pt.y-mt.y)/Be)},{passive:!0});function G(me=!1){Je&&v.endGrip(De),ot&&je(me),Je=!1,ot=!1,Te=!1,ye=null,(me||Le!=="mouse")&&B()}d(window,"pointerup",me=>{me.pointerId===ye&&G(gp(me))},{passive:!0}),d(window,"pointercancel",me=>{me.pointerId===ye&&G(!0)},{passive:!0}),d(document,"pointerout",me=>{!me.relatedTarget&&me.isPrimary&&G(!0)},{passive:!0}),d(document,"keydown",()=>G(!0));let W=0,we=!1,le=!1,Pe=-100,Ge=0,$e=0,nt=me=>1-(1-$e)*Math.exp(-Math.max(0,me-Ge)*2.8),ke=document.getElementById("labCharge"),_e=document.getElementById("labChargePanel"),Ft=document.getElementById("labChargeMeter"),Mt=document.getElementById("labChargeValue"),an=document.getElementById("labChargeStatus"),xt=-1,je=(me=!1)=>{if(ke.classList.remove("is-hot"),!!we&&(me||(W=nt(performance.now()/1e3)),we=!1,!(me||W<.22))){if(Pe=De,m.release(De),Pp?.(W),ae){let Be=Ee();P.visits=Math.max(Be.visits,P.visits),P.charges=Math.max(Be.charges,P.charges),P.keystoneAt=Be.keystoneAt||P.keystoneAt}if(P.charges||(P.keystoneAt=Date.now()),Z=null,Y=ne.develop(W),new URLSearchParams(location.search).has("print")){let Be=new URL(location.href);Be.searchParams.delete("print"),history.replaceState(history.state,"",Be)}m.remember(!0,De),m.develop(Y),P.specimen=ti(Y),P.charges++,J(),de(),Fe(pi()),an.textContent=ae?"Signal released. Your fragment is saved.":"Signal released. A fragment for this visit.",Rn()}},ln=()=>{!gn||vt||!le||we||(Ge=performance.now()/1e3,$e=W,we=!0,ke.classList.add("is-hot"),an.textContent="",Rn())};d(ke,"pointerdown",me=>{me.button!==0||ke.disabled||(me.preventDefault(),ke.setPointerCapture(me.pointerId),ln())}),d(ke,"pointerup",()=>je()),d(ke,"pointercancel",()=>je(!0)),d(ke,"lostpointercapture",()=>je(!0)),d(ke,"keydown",me=>{(me.code==="Space"||me.code==="Enter")&&(me.preventDefault(),me.repeat||ln())}),d(ke,"keyup",me=>{(me.code==="Space"||me.code==="Enter")&&(me.preventDefault(),je())}),d(ke,"blur",()=>je(!0)),d(window,"blur",()=>{G(!0),je(!0)}),d(window,"lab:motion",()=>{G(!0),je(!0),ke.disabled=vt,N.disabled=vt,ke.querySelector("[data-charge-label]").textContent=vt?"Resume to charge":"Hold to charge",te(vt?0:At)}),d(window,"lab:chapter",me=>{G(!0),Sp(bp[me.detail]),me.detail!==3&&je(!0)});let dt=document.hidden,At=0,En=16.7,jt=performance.now()/1e3,wn=1/(s?45:60),St=jt,cn=jt+2.5,yt={position:new R,target:new R,fov:45};Hu(0,t/n,yt);let Ct=yt.position.clone(),Pn=yt.target.clone();d(window,"storage",me=>{if(me.key!==ce&&me.key!==null)return;let Be=Y&&ti(Y);P=Ee(),Y=Vu(P),!Z&&Be!==(Y&&ti(Y))&&(m.develop(Y),m.remember(!!Y)),de(),Fe(pi()),Rn()}),d(document,"visibilitychange",()=>{dt=document.hidden,dt&&(G(!0),je(!0)),Rn()}),d(window,"resize",()=>{G(!0),t=innerWidth,n=innerHeight,j.aspect=t/n,j.updateProjectionMatrix(),te(vt?0:At),Rn()}),d(Rr,"webglcontextlost",me=>{me.preventDefault(),go("The 3D connection was interrupted. The still edition is ready below.")}),d(window,"pagehide",me=>{G(!0),je(!0),ae&&(P=Ee()),P.lastISO=new Date().toISOString(),J(),me.persisted||hl?.()}),window.__labQ=()=>({rendered:gn,frames:Ke,paused:vt,time:+De.toFixed(3),chapter:ll,progress:+pi().toFixed(3),sceneProgress:+Ye.toFixed(3),cameraSettled:He,qIdx:At,dpr:i,buffer:[o.drawingBufferWidth,o.drawingBufferHeight],disp:0,rip:ue,echo:U,stoneRip:fe,chime:Cp,charge:+W.toFixed(3),charges:P.charges,chargeArmed:le,pocket:s,ruin:2,keystone:m.diagnostics().keystone,visits:P.visits,memoryPersists:ae,tx:Ju?.textContent,bootLines:wp,emaMs:Math.round(En),camera:j.position.toArray(),drawCalls:r.info.render.calls,triangles:r.info.render.triangles,landscape:v.diagnostics(),exhibits:m.diagnostics(j),inspection:ge.diagnostics(),journey:"frozen-exhibits",atmosphere:g?{enabled:g.enabled,steps:g.fog.defines.AIR_STEPS}:null,pointer:{kind:ct,down:Te,gripping:Je,holdingSource:ot},polar:{night:+pe.toFixed(4),requested:he,signal:+$().toFixed(4)},print:M()?{token:ti(M()),shared:!!Z}:null,resonance:{strikes:Ht,arm:Ht?(Ae+5)%6:null,age:+(De-si).toFixed(3)},arrivalTime:+xe.toFixed(3),entranceReady:dl}),r.setAnimationLoop(me=>{let Be=me/1e3,et=Math.max(0,Be-jt);if(dt||w||Ku||Ze?.open||vt&&!al){jt=St=Be;return}if(!al&&Be+.001<St)return;St=Math.min(Be,St)+wn,St<=Be&&(St=Be+wn),jt=Be,al=!1;let kt=vt?0:Math.min(.25,et),Vt=Math.min(.08,kt),Lt=pi(),Li=he?1:0;if(pe=vt?Li:Ve.damp(pe,Li,2.3,kt),Math.abs(pe-Li)<.001&&(pe=Li),Fe(Lt),(Je&&Lt>.14||ot&&(Lt<2.98||Lt>3.38))&&G(!0),!vt){if(De+=kt,En+=(Math.min(100,et*1e3)-En)*.05,gn&&Be>=cn){let Gt=At;En>32?Gt=Math.min(c.length-1,At+1):En<(s?26:19)&&(Gt=Math.max(0,At-1)),cn=Be+(Gt>At?2.5:6),Gt!==At&&(At=Gt,te(At))}for(let Gt=vn.length-1;Gt>=0;Gt--){let Ni=vn[Gt];Ni.at>De||(Ni.index<0?v.strike(Ni.point,De):m.strike(Ni.index,De),cl?.(Ni.point.x-j.position.x,Ni.point.y,Ni.point.z,Ni.octave),vn.splice(Gt,1),U++)}}let Di=Lt>2.98&&Lt<3.38;Di!==le&&(le=Di,_e.hidden=!Di,Di||je(!0)),we&&le?W=nt(Be):W*=Math.exp(-Vt*7);let os=Math.round(W*100);os!==xt&&(Mt.textContent=`${os}%`,Ft.value=W,xt=os),ie===null&&dl&&(ie=De),xe=ie===null?0:Math.max(0,De-ie),Hu(Lt,t/n,yt);let Is=(1-Ve.smootherstep(xe,0,qa))*(1-Ve.smoothstep(Lt,.04,.38));yt.position.sub(yt.target).multiplyScalar(1+Is*.09).add(yt.target),yt.position.x+=Is*.95,yt.position.y+=Is*.42,Ce&&Le==="mouse"&&(yt.position.x+=It.x*.42,yt.position.y+=It.y*.18);let vo=ge.prepare(Lt,Vt,vt);if(ge.frameCamera(yt,t/n),vt||!Ke)Ct.copy(yt.position),Pn.copy(yt.target);else{let Gt=1-Math.exp(-Vt*8);Ct.lerp(yt.position,Gt),Pn.lerp(yt.target,Gt)}He=Ct.distanceToSquared(yt.position)<9e-4&&Pn.distanceToSquared(yt.target)<9e-4,j.position.copy(Ct),j.lookAt(Pn),j.fov=yt.fov-W*1.3,j.updateProjectionMatrix(),j.updateMatrixWorld();let xo=1-Ve.smoothstep(Lt,.39,1);ve.intensity=Ve.lerp(.67,.86,Ve.smoothstep(Lt,.8,1.1))*(1-.79*pe*xo);let Ls=Ce&&!vt?It:null;v.update({cp:Lt,time:De,arrivalTime:xe,charge:W,camera:j,dpr:i,pointer:Je?null:Ls,paused:vt,night:pe,signal:$()});let mi=m.update({cp:Lt,time:De,dt:Vt,charge:W,camera:j,pointer:Ls,paused:vt,inspection:vo});if(Ls){let Gt=Lt<.7&&!v.snowContact&&!Je?v.pick(It,j):null;ct=Je||Gt?"ice":v.snowContact?"snow":mi===0?"quartz":mi===1?"stone":mi===2?"source":mi===3?"crystal":null,mi!==3&&(Bn=-1),ze&&!Je&&!ot&&C(!1,Gt||(mi>=0?m.pick(It,j):null)),ze&&ct==="snow"&&qe>.16&&ne.touch(0,It.x,It.y),ze=!1,Le==="mouse"&&ct?x?.update({x:mt.x,y:mt.y,kind:ct,strength:Math.min(1,(Te?.8:.25)+qe*.42),speed:qe,down:Te,dt:Vt}):x?.hide(),qe*=Math.exp(-Vt*9)}ge.drawLeader(j,t,n),g?.update(Lt);let yo=Math.exp(-Math.max(0,De-Pe)*3.5),nh=Ve.smoothstep(Lt,.72,1.12);Me.strength=.38-nh*.2+W*.13+yo*.32,Me.threshold=1.12-nh*.08,Qu&&Rp&&(Qu.frequency.value=230-Math.min(Lt,3)*20+W*260),r.info.reset();try{f.render()}catch(Gt){console.warn("[labfx] Rendering stopped:",Gt),go();return}Ye=Lt,Ke++,gn||(x=op({fine:matchMedia("(any-pointer: fine)").matches}),_=ap({listen:d,onNightChange(Gt){he=!!Gt;try{localStorage.setItem("lab-exterior",he?"night":"day")}catch{}Fe(pi()),Rn()},...fp(M)}),gn=!0,document.body.classList.remove("lab-no3d"),document.body.classList.add("fx-on","lab-crystalline","lab-transmission","lab-exhibits"),s&&document.body.classList.add("lab-pocket"),ni?.resize(),fl(),th(),Sp(bp[Math.min(Ps,Math.round(pi()))]),Fe(pi()),qu("FROZEN WORLD READY"),Tp(),Z&&_.openPrint())}),window.__labPoster=()=>{try{return te(0),r.info.reset(),f.render(),Rr.toDataURL("image/webp",.96)}finally{te(vt?0:At),Rn()}}}
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2023 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
