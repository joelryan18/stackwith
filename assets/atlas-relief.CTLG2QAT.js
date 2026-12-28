import{a as Pt,b as At,f as Ct}from"./atlas-core.NRKSZT7O.js";import{a as Ft,b as It,c as Bt,d as et,e as _t}from"./atlas-core.Y3A77Y6L.js";import{Aa as wt,Fa as Oe,Ga as Fe,Ha as Mt,K as nt,La as Et,N as ce,Na as Je,O as st,Ra as Tt,S as it,T as ct,Ta as ze,U as V,Ua as $e,Wa as Ie,Y as lt,Ya as Be,Z as ft,Za as _e,_ as Ve,aa as Ce,ba as Ye,ca as ut,d as at,da as Se,ea as ke,fa as ie,ga as dt,gb as St,hb as Rt,ia as ve,ja as pt,ka as He,kb as kt,la as ht,mb as Ht,oa as Ee,pa as mt,qa as Re,qb as zt,ta as vt,ua as gt,wa as xt,xa as bt,za as yt}from"./atlas-core.JLHB7GI5.js";var Gt=Math.PI*2;function Nt(i){let u=document.createElement("canvas");u.width=u.height=i?1024:2048;let e=u.getContext("2d");e.scale(u.width/2,u.width/2),e.translate(1,1),e.fillStyle="#171815";function l(c,m,g,s,R,z=!1){e.save(),e.font="bold 90px Arial, sans-serif",e.textAlign="center",e.textBaseline="middle";let w=z?-1:1,x=Array.from(c,T=>(e.measureText(T).width*s/90+R)/g);e.rotate(m-w*x.reduce((T,t)=>T+t,0)/2);for(let T=0;T<x.length;++T)e.rotate(w*x[T]/2),e.save(),e.translate(0,-g),e.rotate(z?Math.PI:0),e.scale(s/90,s/90),e.fillText(c[T],0,0),e.restore(),e.rotate(w*x[T]/2);e.restore()}for(let c=0;c<200;c++)e.rotate(Gt/200),e.fillRect(-.0025,-.939,c%10?.004:.007,c%10?c%5?.028:.049:.075);for(let c=0;c<4;c++)e.rotate(Gt/4),e.fillStyle=c===3?"#ff4900":"#151518",e.beginPath(),e.moveTo(0,-.594),e.lineTo(.027,-.64),e.lineTo(-.027,-.64),e.closePath(),e.fill();e.fillStyle="#101113",l("STACKWITH.ME",-.06,.75,.092,.009),l("J R    /    0 1",Math.PI,.755,.064,.002,!0),l("ROTATE",Math.PI/2,.754,.042,.008),e.save(),e.translate(-.75,0),e.rotate(-.28);for(let c=-1;c<=1;c++)e.fillRect(c*.05-.016,-.078,.032,.156);e.restore();let n=new Oe(u);return n.anisotropy=4,n}function Lt(i){return new ve({side:at,uniforms:{label:{value:i},opened:{value:0},focus:{value:0},over:{value:0}},vertexShader:`
      attribute vec3 finish;
      varying vec3 N, point, surface;
      varying vec2 st;
      void main() {
        N=normalMatrix*normal;
        point=position;
        surface=finish;
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,fragmentShader:`
      varying vec3 N,point,surface;
      varying vec2 st;
      uniform sampler2D label;
      uniform float opened,focus,over;
      float hash(vec2 v){
        vec3 p=fract(vec3(v.xyx)*vec3(.1031,.1030,.0973));
        p+=dot(p,p.yzx+33.33);
        return fract((p.x+p.y)*p.z);
      }
      float band(float x,float width,float blur) {
        return 1.-smoothstep(width,width+blur,abs(x));
      }
      vec3 studio(vec3 r, float rough){
        // Overhead silk, two black flags, a narrow rim strip and warm bounce.
        float y=r.y+.18*r.x;
        vec3 c=mix(vec3(.07,.071,.08),vec3(.49,.493,.50),smoothstep(-.83,.85,y));
        c+=vec3(1.21,1.22,1.26)*smoothstep(.24-rough,.61+rough,y);
        c*=1.-.83*band(r.x+.48*r.y-.60,.17,.05+rough);
        c+=vec3(.78,.77,.74)*band(y+.73,.1,.17+rough);
        c+=vec3(1.3,1.32,1.38)*band(r.x-.27*r.y+.86,.022,.02+rough);
        c+=vec3(.99,.96,.92)*band(r.x+.37*r.y-.45,.014,.028+rough);
        c*=1.-.79*band(y+.15*r.z,.064,.053+rough);
        c+=vec3(.91,.87,.81)*band(y-.18,.037,.018+rough);
        return c;
      }
      void main(){
        float id=surface.x;
        float ao=mix(surface.y,1.,opened*.56);
        float brushed=surface.z;
        bool black=id>1.5 && id<3.5;
        bool orange=id>3.5 && id<5.5;
        bool rubber=id>4.5 && id<6.5;
        bool face=id>6.5 && id<7.5;
        vec3 n=normalize(N);
        float radial=length(point.xy);
        float distanceToEye=abs(n.z);
        float grain=hash(floor(gl_FragCoord.xy))-.5;
        float fine=hash(floor(vec2(radial*1050.,(point.z+.31)*650.)))-.5;
        float sweep=dot(normalize(point.xy+vec2(.00001)),vec2(.54,.842));
        float a=atan(point.y,point.x);
        float sheen=pow(abs(sweep),8.);
        float fresnel=pow(1.-distanceToEye,3.);
        vec3 sun=normalize(vec3(-.46,.82,.40));
        float key=dot(n,sun);
        float fill=dot(n,normalize(vec3(.8,.38,-.30)));
        vec3 r=reflect(vec3(0.,0.,-1.),n);
        vec3 env=studio(r, .024+.29*brushed);
        float light=.32+.61*smoothstep(-.66,.88,key)+.17*max(0.,fill);
        vec3 colour;
        if(orange){
          colour=vec3(1.,.258,.001)*(.28+.77*smoothstep(-.55,.58,key)+.14*fill);
          colour.g*=.39+.95*light;
          colour+=env*(rubber?.052:.092)*(.42+.58*light);
          colour+=vec3(.99,.3,.045)*.32*fresnel;
          if(rubber){
            float twist=st.x*136.;
            float braid=sin(6.283*(twist+st.y*17.))*sin(6.283*(twist-st.y*17.));
            colour*=1.+.108*braid;
          }
        } else if(black || rubber) {
          colour=vec3(.039,.043,.047)+vec3(.071,.074,.083)*light;
          colour+=env*(id<2.5?.135:.071)*(.56+.44*light);
          colour+=fresnel*.16;
        } else {
          vec3 base=vec3(.64,.631,.605)*light;
          vec3 chrome=vec3(.035)+env*.82;
          colour=mix(chrome,base,brushed*.69);
          colour+=brushed*(.21*sheen-.074+.102*sweep+.04*fine);
          colour+=fresnel*.26;
          if(face){
            // A spun aluminium plate reflects a band of light along the
            // local grain. Rotating the plate carries the highlights with it.
            float theta=a+dot(n,vec3(.64,.22,.31))+.025*sin(13.*radial);
            float shine=.19*sin(2.*theta-.4)+.07*sin(5.*theta)+.047*cos(11.*theta);
            shine+=.31*pow(abs(cos(theta*2.+.98)),19.);
            float wear=hash(vec2(floor(radial*1200.),2.))-.5;
            colour=vec3(.70,.689,.664)+.11*point.y+vec3(shine+wear*.078);
            colour+=vec3(.035,.052,.09)*sin(theta+2.);
            // Ambient occlusion around each of the four recessed screws.
            float screw=length(abs(point.xy)-vec2(.53245));
            colour*=1.-.64*exp(-63.*max(0.,screw-.04));
            for(int i=0;i<2;i++){
              float k=float(i)*2.-1.;
              float dist=min(length(point.xy-vec2(-.61+k*.057,-.423-k*.081)),
                             length(point.xy-vec2(-.193+k*.093,-.723-k*.025)));
              colour*=1.-.73*exp(-26.*max(0.,dist-.067));
            }
            colour*=.63+.37*smoothstep(.57,.65,radial);
            vec4 ink=texture2D(label,point.xy*.5+.5);
            colour=mix(colour,ink.rgb*light,ink.a);

          }
        }
        if(id>7.5) colour=vec3(1.,.25,.015)*(1.+.6*over);
        // Warm light picked up from the orange anodised spacers.
        if(!orange && id<7.5) colour+=vec3(.155,.035,.002)*(1.-ao)*(1.-smoothstep(-.8,.45,key));
        float rimShadow=(1.-smoothstep(.90,1.025,radial))*(1.-opened);
        if(!face && id<4.5) ao*=1.-.38*rimShadow;
        colour*=ao;
        colour=mix(colour,colour*vec3(1.12,.98,.84)+vec3(.09,.028,.0),max(focus,.6*over));
        colour+=grain*(.026+.063*brushed);
        gl_FragColor=vec4(colour,1.);
      }`})}var Ne=Math.PI*2,be=0,me=1,le=2,Dt=3,Ge=4,eo=5,jt=6,to=7,oo=8;function ro(i,u=!1){let e=[],l=[],n=[],c=[],m=[];function g(x,T,{teeth:t=0,depth:b=0,sides:p=t?t*4:i?128:224,x:d=0,y:h=0,rot:f=0,ao:I=1,grain:C=T===me?.03:.82}={}){let E=x.length,M=e.length/3;for(let v=0;v<=p;v++){let y=Ne*v/p+f,S=Math.cos(y),H=Math.sin(y),Y=t?.5+.5*Math.cos(t*y):0;for(let q=0;q<E;q++){let[k,r,B=I,L=T,X=C]=x[q],U=k-b*Y,K=x[Math.max(0,q-1)],_=x[Math.min(E-1,q+1)],Z=_[1]-K[1],D=_[0]-K[0],te=-.5*b*t*Math.sin(t*y)/U,J=Math.hypot(Z,D,Z*te)||1;if(e.push(d+S*U,h+H*U,r),l.push(Z*(S-H*te)/J,Z*(H+S*te)/J,-D/J),c.push(L,B,X),n.push(v/p,q/E),q&&v){let W=M+v*E+q;m.push(W-E-1,W-1,W,W,W-E,W-E-1)}}}}function s(x,T,t,b,p,d,h={}){let f=p;g([[x-f,t],[x-.29*f,t+.29*f],[x,t+f],[x,b-f],[x-.29*f,b-.29*f],[x-f,b],[T+f,b],[T+.29*f,b-.29*f],[T,b-f,.56],[T,t+f,.49],[T+f,t,.55],[x-f,t,.77]],d,h)}function R(x,T,t,b){let p=T*Math.cos(x),d=T*Math.sin(x);s(b*1.3,.001,t,t+.003,.001,le,{x:p,y:d,sides:24,ao:.42}),s(b,.001,t+.002,t+.009,.003,me,{x:p,y:d,sides:24}),s(b*.52,1e-4,t+.008,t+.012,8e-4,jt,{x:p,y:d,sides:6,rot:x,ao:.31})}function z(x,T,t){let b=new Fe(x.map(h=>new V(...h))),p=new Ie(b,u?40:i?85:148,T,u?6:i?10:18,!1),d=e.length/3;e.push(...p.attributes.position.array),l.push(...p.attributes.normal.array),n.push(...p.attributes.uv.array);for(let h=0;h<p.attributes.position.count;h++){let f=p.attributes.position.getZ(h);c.push(t,.76+.24*Math.min(1,Math.max(0,f+.7)),.63)}for(let h of p.index.array)m.push(h+d);p.dispose()}function w(){let x=new ke;for(let[T,t,b]of[["position",e,3],["normal",l,3],["finish",c,3],["uv",n,2]])x.setAttribute(T,new Ye(new Float32Array(t),b));return x.setIndex(m),x}return{revolve:g,washer:s,fastener:R,cable:z,build:w}}function qt(i,u,e=!1){let{revolve:l,washer:n,fastener:c,cable:m,build:g}=ro(u,e);if(e){let R=[1.012,1.018,.986,.982][i];return n(R,.48,-.16,.17,.013,be,{sides:48}),i!==0||s(m),g()}if(i===0){let R=function(z,w){for(let[x,T,t]of[[.17,.082,le],[.184,.075,me],[.201,.078,be],[.23,.058,le],[.261,.052,le]])n(T,.024,x,x+.033,.005,t,{x:z,y:w,sides:t===be?6:32})};n(.936,.49,-.16,.115,.027,le),n(1.005,.505,-.09,.156,.032,be),n(.969,.539,.149,.165,.007,me),l([[.957,.161],[.951,.17],[.944,.172],[.586,.172],[.574,.171],[.558,.164]],to),n(.961,.952,.165,.17,.0015,le,{ao:.59}),n(.571,.556,.164,.173,.002,le),n(.55,.528,.153,.17,.006,me),n(.527,.501,.125,.161,.004,Ge),n(1.008,.964,-.068,-.045,.005,me),n(1.012,.986,-.033,.083,.008,be,{teeth:u?108:178,depth:.009}),n(1.007,.991,.086,.093,.002,le,{ao:.5});for(let z=0;z<4;z++)c((z+.5)*Ne/4,.753,.172,.037);s(m,R)}function s(R,z){for(let w of[-1,1]){let x=-.61+w*.057,T=-.423-w*.081,t=-.193+w*.093,b=-.723-w*.025;z&&(z(x,T),z(t,b));let p=w*.076;R([[x,T,.272],[x-.028,T-.029,.465],[x-.224,T-.129,.521],[-1.146+p,-.741-p,.274],[-1.05+p,-1.123-p,.005],[-.695+p,-1.263-p,-.046],[t-.046,b-.412-p,.163],[t+.028,b-.172,.411],[t,b-.036,.42],[t,b,.273]],.038,w===1?eo:le)}}if(i===1){n(.94,.5,-.135,.138,.023,le),n(1.012,.47,-.119,.11,.02,Ge),n(1.017,.96,-.112,.09,.009,Ge,{teeth:u?64:104,depth:.014}),n(1.018,.9,.09,.127,.005,Ge),n(.592,.477,.106,.129,.005,me),n(.892,.86,.107,.128,.005,le),n(.829,.754,.11,.13,.007,be);for(let R=0;R<8;R++)c(R*Ne/8,.676,.11,.033)}if(i===2){n(.93,.465,-.161,.157,.027,le),n(.932,.492,.102,.145,.013,be),n(.603,.476,.148,.166,.004,Ge),n(.97,.923,-.148,.131,.01,Dt,{teeth:u?80:128,depth:.054}),n(.975,.94,.135,.158,.008,me),n(.973,.95,-.156,-.14,.004,me);for(let R=0;R<12;R++)c(R*Ne/12,.77,.157,.023)}if(i===3){n(.96,.476,-.106,.131,.025,le),n(.973,.52,-.11,.049,.029,be),n(.982,.965,-.082,-.053,.005,me),n(.981,.965,-.046,-.036,.002,jt),n(.958,.891,.055,.097,.006,me),n(.842,.566,.126,.149,.008,be),n(.745,.709,.142,.153,.003,oo),n(.847,.458,-.165,-.102,.018,Dt);for(let R=0;R<6;R++)c(R*Ne/6,.888,.13,.029)}return g()}function Wt(i,u,e){let l=new Ee;i.add(l);let n=Nt(u),c=Array.from({length:4},(t,b)=>{let p=new ie(qt(b,u),Lt(n));return p.userData.index=b,l.add(p),p}),m=c.map((t,b)=>{let p=new ie(qt(b,!0,!0),t.material);return p.userData.index=b,p.matrixWorld=t.matrixWorld,p}),g=new zt,s=new V;function R(){let t=0,b=0,p=0,d=0;for(let C of m){let E=C.geometry.attributes.position;for(let M=0;M<E.count;M+=5)s.fromBufferAttribute(E,M).applyMatrix4(C.matrixWorld),t=Math.min(t,s.x),b=Math.max(b,s.x),d=Math.min(d,s.y),p=Math.max(p,s.y)}let h=Math.min(1,1.85/(b-t),1.65/(p-d)),f=Math.max(-.91-t*h,Math.min(0,.94-b*h)),I=Math.max(-.8-d*h,Math.min(0,.85-p*h));h===1&&!f&&!I||(l.scale.multiplyScalar(h),l.position.x=l.position.x*h+f,l.position.y=l.position.y*h+I,l.updateMatrixWorld())}let z=new V(.5,.5,1),w=-1;function x({clock:t,angle:b,pan:p,tilt:d,spread:h,travel:f,emphasis:I,kick:C}){let E=Math.max(h*h*(3-2*h),Math.max(...I)*.72),M=Math.sin(.68*t),v=.653*(1-.231*E+.19*f);l.scale.setScalar(v),l.position.set(.069+.04*p,.032+.014*M-.1*f,0),l.rotation.set(-.81-.19*E+d*2.2+.052*Math.sin(.63*t)+.11*Math.sin(b),.075+p*.17,-.49-.4*E+.038*Math.sin(.49*t)+.1*f,"ZXY");for(let y=0;y<4;y++){let S=c[y],H=I[y],Y=1.5-y;S.position.set(-.16*H,.125*H,Y*(.361+.46*E)+H*.12),S.rotation.z=.115+b*(y%2?-1.23:1)+.103*Math.sin(.44*t+y*.27)+E*(y%2?-.53:.5)+H*.34+.083*C,S.material.uniforms.opened.value=E,S.material.uniforms.focus.value=H,S.material.uniforms.over.value=+(y===w)}l.updateMatrixWorld(),R()}function T(t,b,p){g.setFromCamera({x:t,y:b},p);let d=g.intersectObjects(m,!1)[0];return d?d.object.userData.index:null}return queueMicrotask(e),{globe:z,pose:x,pick:T,highlight(t){w=t},dispose(){n.dispose(),m.forEach(t=>t.geometry.dispose())}}}var Le=new V;function pe(i,u,e,l,n,c){let m=2*Math.PI*n/4,g=Math.max(c-2*n,0),s=Math.PI/4;Le.copy(u),Le[l]=0,Le.normalize();let R=.5*m/(m+g),z=1-Le.angleTo(i)/s;return Math.sign(Le[e])===1?z*R:g/(m+g)+R+R*(1-z)}var Xe=class extends dt{constructor(u=1,e=1,l=1,n=2,c=.1){if(n=n*2+1,c=Math.min(u/2,e/2,l/2,c),super(1,1,1,n,n,n),n===1)return;let m=this.toNonIndexed();this.index=null,this.attributes.position=m.attributes.position,this.attributes.normal=m.attributes.normal,this.attributes.uv=m.attributes.uv;let g=new V,s=new V,R=new V(u,e,l).divideScalar(2).subScalar(c),z=this.attributes.position.array,w=this.attributes.normal.array,x=this.attributes.uv.array,T=z.length/6,t=new V,b=.5/n;for(let p=0,d=0;p<z.length;p+=3,d+=2)switch(g.fromArray(z,p),s.copy(g),s.x-=Math.sign(s.x)*b,s.y-=Math.sign(s.y)*b,s.z-=Math.sign(s.z)*b,s.normalize(),z[p+0]=R.x*Math.sign(g.x)+s.x*c,z[p+1]=R.y*Math.sign(g.y)+s.y*c,z[p+2]=R.z*Math.sign(g.z)+s.z*c,w[p+0]=s.x,w[p+1]=s.y,w[p+2]=s.z,Math.floor(p/T)){case 0:t.set(1,0,0),x[d+0]=pe(t,s,"z","y",c,l),x[d+1]=1-pe(t,s,"y","z",c,e);break;case 1:t.set(-1,0,0),x[d+0]=1-pe(t,s,"z","y",c,l),x[d+1]=1-pe(t,s,"y","z",c,e);break;case 2:t.set(0,1,0),x[d+0]=1-pe(t,s,"x","z",c,u),x[d+1]=pe(t,s,"z","x",c,l);break;case 3:t.set(0,-1,0),x[d+0]=1-pe(t,s,"x","z",c,u),x[d+1]=1-pe(t,s,"z","x",c,l);break;case 4:t.set(0,0,1),x[d+0]=1-pe(t,s,"x","y",c,u),x[d+1]=1-pe(t,s,"y","x",c,e);break;case 5:t.set(0,0,-1),x[d+0]=pe(t,s,"x","y",c,u),x[d+1]=1-pe(t,s,"y","x",c,e);break}}};var ot=Math.PI*2;var Ke=(i,u)=>{let e=Math.imul(i,374761393)+Math.imul(u,668265263);return e=Math.imul(e^e>>>13,1274126177),((e^e>>>16)>>>0)/4294967295};function ao(i,u){let e=Math.floor(i),l=Math.floor(u),n=i-e,c=u-l;return n=n*n*n*(n*(n*6-15)+10),c=c*c*c*(c*(c*6-15)+10),ce.lerp(ce.lerp(Ke(e,l),Ke(e+1,l),n),ce.lerp(Ke(e,l+1),Ke(e+1,l+1),n),c)*2-1}function Ut(i){let u=new Map,e=new ft;return{add(l,n,c=[0,0,0],m=[0,0,0],g=[1,1,1]){e.position.set(...c),e.rotation.set(...m),e.scale.set(...g),e.updateMatrix();let s=l.index?l.toNonIndexed():l.clone();for(let R of Object.keys(s.attributes))["position","normal","uv"].includes(R)||s.deleteAttribute(R);s.attributes.normal||s.computeVertexNormals(),s.attributes.uv||s.setAttribute("uv",new Se(new Float32Array(s.attributes.position.count*2),2)),s.applyMatrix4(e.matrix),u.has(n)||u.set(n,[]),u.get(n).push(s)},finish(){for(let[l,n]of u){let c=Pt(n);if(n.forEach(g=>g.dispose()),!c)throw new Error("Orbit equipment could not be assembled.");c.computeBoundingSphere();let m=new ie(c,l);m.castShadow=!0,m.receiveShadow=!0,i.add(m)}u.clear()}}}function Ze(i,u,e=6,l=32){let n=[];for(let c=0;c<=e*8;c++){let m=c/(e*8),g=Math.sin(Math.PI*m)**.4,s=i*(1+g*(.055+.065*Math.cos(m*e*ot)));n.push(new st(s,(m-.5)*u))}return new Et(n,l)}function Vt(i,u=2){let e=i.index?i.toNonIndexed():i.clone(),l=e.attributes.position,n=e.attributes.uv,c=new Map,m=[],g=[],s=h=>{let f=[l.getX(h),l.getY(h),l.getZ(h)],I=f.map(C=>Math.round(C*1e5)).join(",");return c.has(I)||(c.set(I,m.length),m.push(f)),c.get(I)};for(let h=0;h<l.count;h+=3){let f=[s(h),s(h+1),s(h+2)];new Set(f).size<3||g.push({ids:f,uv:[0,1,2].map(I=>n?[n.getX(h+I),n.getY(h+I)]:[0,0])})}e.dispose();for(let h=0;h<u;h++){let f=new Map,I=m.map(()=>new Set),C=m.map(()=>[]),E=(y,S)=>y<S?`${y}:${S}`:`${S}:${y}`;for(let{ids:y}of g)for(let S=0;S<3;S++){let H=y[S],Y=y[(S+1)%3],q=y[(S+2)%3],k=E(H,Y);f.has(k)||f.set(k,{a:H,b:Y,opposite:[]}),f.get(k).opposite.push(q),I[H].add(Y),I[Y].add(H)}for(let y of f.values())y.opposite.length===1&&(C[y.a].push(y.b),C[y.b].push(y.a));let M=m.map((y,S)=>{let H=I[S].size,Y=C[S];if(Y.length===2)return y.map((k,r)=>k*.75+(m[Y[0]][r]+m[Y[1]][r])*.125);if(Y.length||H<3)return[...y];let q=H===3?3/16:3/(8*H);return y.map((k,r)=>k*(1-q*H)+[...I[S]].reduce((B,L)=>B+m[L][r]*q,0))});for(let y of f.values())y.index=M.length,M.push(m[y.a].map((S,H)=>y.opposite.length===2?(S+m[y.b][H])*.375+(m[y.opposite[0]][H]+m[y.opposite[1]][H])*.125:(S+m[y.b][H])*.5));let v=[];for(let y of g){let[S,H,Y]=y.ids,[q,k,r]=y.uv,B=f.get(E(S,H)).index,L=f.get(E(H,Y)).index,X=f.get(E(Y,S)).index,U=(D,te)=>D.map((J,W)=>(J+te[W])/2),K=U(q,k),_=U(k,r),Z=U(r,q);v.push({ids:[S,B,X],uv:[q,K,Z]},{ids:[B,H,L],uv:[K,k,_]},{ids:[X,L,Y],uv:[Z,_,r]},{ids:[B,L,X],uv:[K,_,Z]})}m=M,g=v}let R=()=>{let h=m.map(()=>new V),f=new V,I=new V,C=new V;for(let{ids:E}of g){f.fromArray(m[E[0]]),I.fromArray(m[E[1]]),C.fromArray(m[E[2]]),I.sub(f).cross(C.sub(f));for(let M of E)h[M].add(I)}return h.map(E=>E.normalize())},z=R(),w=ce.smoothstep,x=(h,f,I)=>Math.exp(-(((h-f)/I)**2));m=m.map((h,f)=>{let[I,C,E]=h,M=C-1.005,v=Math.abs(I),y=(1-w(v,.27,.35))*(1-w(M,-.2,-.08))*w(M,-.94,-.84),S=w(v,.29,.39)*w(M,-.27,-.15)*(1-w(M,.31,.43)),H=(1-w(v,.22,.32))*x(M,-.065,.105)*w(E,-.25,-.15),Y=I-Math.sign(I)*(S>.5?.4:.185),q=Math.atan2(E,Y),k=M*92+q*2.3+ao(M*19,v*15+E*8)*1.7,r=x(M,-.55,.13),B=x(M,-.82,.07),L=x(M,-.25,.11),X=x(M,.025,.105),U=x(M,-.16,.048),K=y*(r*.011+B*.008+L*.006)+S*(X*.01+U*.007)+H*.006,_=Math.sin(k)+Math.sin(k*1.96+.8)*.28,Z=.65+.35*Math.sin(q*2.1+M*8)**2,D=_*K*Z,te=z[f];return[I+te.x*D,C+te.y*D,E+te.z*D]});let T=R(),t=[],b=[],p=[];for(let h of g)h.ids.forEach((f,I)=>{t.push(...m[f]),b.push(...T[f].toArray()),p.push(...h.uv[I])});let d=new ke;return d.setAttribute("position",new Se(t,3)),d.setAttribute("normal",new Se(b,3)),d.setAttribute("uv",new Se(p,2)),d}var Yt=`
  float oHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float oNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(oHash(i),oHash(i+vec3(1,0,0)),f.x),mix(oHash(i+vec3(0,1,0)),oHash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(oHash(i+vec3(0,0,1)),oHash(i+vec3(1,0,1)),f.x),mix(oHash(i+vec3(0,1,1)),oHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float oFbm(vec3 p){return .57*oNoise(p)+.28*oNoise(p*2.03+7.1)+.15*oNoise(p*4.17+13.7);}
`,Ot=(i,u)=>`
  vec3 oq0=dFdx(-vViewPosition),oq1=dFdy(-vViewPosition);
  vec3 os=cross(oq1,normal),ot=cross(normal,oq0);float od=dot(oq0,os);
  vec3 og=(dFdx(${i})*os+dFdy(${i})*ot)*sign(od);
  normal=normalize(max(abs(od),.00000001)*normal-${u}*og);
`;function Qe(i={}){let u=!!i.map,e=new _e({color:15198435,roughness:.87,metalness:.015,sheen:.31,sheenColor:new Ve(12636123),sheenRoughness:.86,envMapIntensity:.3,...i});return e.onBeforeCompile=l=>{l.vertexShader=`varying vec3 vFabric;
`+l.vertexShader,l.vertexShader=l.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vFabric=transformed;`),l.fragmentShader=`varying vec3 vFabric;
${Yt}
`+l.fragmentShader,l.fragmentShader=l.fragmentShader.replace("#include <color_fragment>",`#include <color_fragment>
      vec3 weaveP=vFabric*780.;
      float weave=sin(weaveP.x+weaveP.z*.6)*sin(weaveP.y);
      float weaveAA=1.-smoothstep(.6,2.2,max(length(dFdx(weaveP)),length(dFdy(weaveP))));
      float threads=weave*weaveAA;
      float clothGrain=oNoise(vFabric*115.);
      float clothHeight=clothGrain*.6+threads*.16;
      float seamWear=oNoise(vFabric*vec3(31.,11.,29.));
      diffuseColor.rgb*=.92+clothGrain*.11+threads*.023;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.83,.83,.79),
        smoothstep(.4,.9,-vFabric.y)*seamWear*.16);`),l.fragmentShader=l.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${Ot("clothHeight",".00065")}`)},e.customProgramCacheKey=()=>`orbit-pressure-fabric-v3-${u?1:0}`,e}function rt(i={}){let u=new Be({color:7568519,metalness:.87,roughness:.33,envMapIntensity:.72,...i});return u.onBeforeCompile=e=>{e.vertexShader=`varying vec3 vMetal;
`+e.vertexShader,e.vertexShader=e.vertexShader.replace("#include <begin_vertex>",`#include <begin_vertex>
      vec4 metalPosition=vec4(position,1.);
      #ifdef USE_INSTANCING
        metalPosition=instanceMatrix*metalPosition;
      #endif
      vMetal=metalPosition.xyz;`),e.fragmentShader=`varying vec3 vMetal;
${Yt}
`+e.fragmentShader,e.fragmentShader=e.fragmentShader.replace("#include <roughnessmap_fragment>",`#include <roughnessmap_fragment>
      vec3 brushP=vMetal*vec3(310.,4.,180.);
      float brushAA=1.-smoothstep(.5,2.1,max(length(dFdx(brushP)),length(dFdy(brushP))));
      float brushed=mix(.5,oNoise(brushP),brushAA);
      float machining=oFbm(vMetal*vec3(7.,15.,4.));
      float machiningHeight=brushed*.15+machining*.045;
      roughnessFactor=clamp(roughnessFactor+(brushed-.5)*.14+(machining-.5)*.1,.17,1.);`),e.fragmentShader=e.fragmentShader.replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
      ${Ot("machiningHeight",".0008")}`)},u.customProgramCacheKey=()=>"orbit-machined-alloy-v3",u}function $t(i,u=!1){let e=i.scene.getObjectByProperty("isMesh",!0);if(!e)throw new Error("The astronaut model contains no mesh.");let l=new Ee;l.name="Orbit explorer";let n=Vt(e.geometry,u?2:3);n.translate(0,-1.005,0);let c=Qe({map:e.material.map,color:16185072}),m=new Uint16Array(n.attributes.position.count*4),g=new Float32Array(m.length),s=[],R=[],z=(a,F,N=-1)=>{let P=new gt;P.name=a;let O=new V(...F);return P.position.copy(O),N>=0&&(P.position.sub(R[N]),s[N].add(P)),R.push(O),s.push(P),s.length-1};z("torso",[0,0,0]),z("head",[0,.52,0],0);for(let a of[-1,1]){let F=z(`shoulder${a}`,[a*.28,.33,0],0);z(`elbow${a}`,[a*.43,.04,0],F);let N=z(`hip${a}`,[a*.18,-.1,0],0);z(`knee${a}`,[a*.19,-.53,.02],N)}let w=(a,F,N)=>ce.smoothstep(N,a,F),x=n.attributes.position;for(let a=0;a<x.count;a++){let F=x.getX(a),N=x.getY(a),P=Math.abs(F),O,j,oe=w(.49,.65,N),$=w(.245,.37,P)*(1-w(.4,.57,N))*w(-.34,-.14,N),ae=(1-w(-.18,-.01,N))*(1-w(.26,.39,P)),ne=F<0?2:6;if(oe>0)O=[0,1,0,0],j=[1-oe,oe,0,0];else if($>.005){let re=1-w(-.04,.12,N);O=[0,ne,ne+1,0],j=[1-$,$*(1-re),$*re,0]}else{let re=1-w(-.62,-.44,N);O=[0,ne+2,ne+3,0],j=[1-ae,ae*(1-re),ae*re,0]}m.set(O,a*4),g.set(j,a*4)}n.setAttribute("skinIndex",new ut(m,4)),n.setAttribute("skinWeight",new Se(g,4));let T=new vt(n,c);T.add(s[0]),T.bind(new xt(s)),T.frustumCulled=!1,T.castShadow=!0,T.receiveShadow=!0,l.add(T);let t=rt({color:12897232,roughness:.29}),b=Qe({color:12371144}),p=Qe({color:15264226}),d=new Be({color:1317666,roughness:.64,metalness:.2}),h=new _e({color:13752279,roughness:.43,metalness:.22,clearcoat:.18}),f=rt({color:11965541,roughness:.4}),I=new _e({color:14139804,metalness:1,roughness:.09,clearcoat:1,clearcoatRoughness:.055,envMapIntensity:1.45}),C=new Ce({color:new Ve(2.5,3.2,3.7),toneMapped:!1}),E=s.map(a=>Ut(a)),M=new Set,v=(a,F,N,P=.01)=>{let O=new Xe(a,F,N,3,P);return M.add(O),O},y=new ze(1,u?32:56,u?24:40);M.add(y);let S=new $e(1,.045,8,64);M.add(S);let H=new Je(.006,.006,.007,6);M.add(H);let Y=Ze(.073,.088,5,u?24:40);M.add(Y);let q=Ze(.078,.061,4,u?24:40);M.add(q);let k=Ze(.062,.043,4,u?24:32);M.add(k);let r=(a,F,N,P,O,j)=>E[a].add(F,N,P,O,j);r(1,y,d,[0,.202,.285],[0,0,0],[.258,.228,.127]),r(1,y,f,[0,.207,.304],[0,0,0],[.245,.216,.123]),r(1,y,d,[0,.208,.321],[0,0,0],[.237,.207,.115]),r(1,y,I,[0,.21,.332],[0,0,0],[.23,.199,.109]),r(1,S,f,[0,.21,.335],[0,0,0],[.232,.201,.034]),r(0,S,t,[0,.505,.016],[Math.PI/2,0,0],[.206,.206,.21]),r(0,S,d,[0,.478,.016],[Math.PI/2,0,0],[.205,.205,.36]),r(0,S,t,[0,.466,.016],[Math.PI/2,0,0],[.21,.21,.16]);for(let a of[-1,1]){r(1,v(.063,.117,.18,.019),h,[a*.251,.192,.12],[0,a*.12,0]),r(1,v(.033,.025,.07,.007),d,[a*.257,.252,.211]),r(1,y,C,[a*.255,.25,.248],[0,0,0],[.011,.009,.005]);for(let F=0;F<6;F++){let N=F*ot/6;r(1,H,t,[a*.251,.192+Math.sin(N)*.038,.218+Math.cos(N)*.035],[Math.PI/2,0,0])}}r(0,v(.47,.65,.28,.045),b,[0,.045,-.315]),r(0,v(.4,.55,.031),h,[0,.045,-.472]),r(0,v(.294,.29,.024),d,[0,.105,-.495]);let B=v(.27,.009,.017,.003);for(let a=0;a<15;a++)r(0,B,t,[0,-.024+a*.018,-.511]);let L=v(.046,.01,.245,.004);for(let a of[-1,1]){r(0,v(.036,.59,.044),t,[a*.207,.043,-.474]);for(let F=0;F<24;F++)r(0,L,p,[a*.239,-.213+F*.022,-.326]);r(0,v(.07,.092,.042),d,[a*.159,-.152,-.498]),r(0,S,f,[a*.155,-.148,-.525],[0,0,0],[.026,.026,.4]),r(0,v(.033,.3,.025),t,[a*.14,.091,.213],[0,0,a*-.12])}r(0,v(.038,.084,.043),d,[.171,.365,-.332]),r(0,v(.009,.24,.009,.003),t,[.171,.509,-.332],[0,0,-.07]),r(0,y,d,[.18,.632,-.332],[0,0,0],[.012,.016,.012]);let X=v(.042,.42,.014,.005);for(let a of[-1,1]){r(0,X,d,[a*.179,.19,.209],[0,0,-a*.16]),r(0,v(.058,.049,.02,.006),t,[a*.16,.09,.224],[0,0,-a*.16]);for(let F of[-1,1]){let N=new Fe([new V(a*.149+F*.014,-.006,.222),new V(a*.18+F*.014,.19,.223),new V(a*.21+F*.014,.39,.225)]),P=new Ie(N,18,.0012,4,!1);M.add(P),r(0,P,b)}}r(0,v(.306,.204,.065,.018),d,[0,.25,.277],[-.05,0,0]),r(0,v(.285,.182,.028),h,[0,.254,.319],[-.05,0,0]),r(0,v(.11,.066,.009,.004),d,[-.058,.272,.339]);let U=v(.048,.003,.003,.001);for(let a=0;a<3;a++)r(0,U,a===0?C:t,[-.058,.289-a*.015,.345]);for(let a=0;a<3;a++)r(0,y,a===0?f:t,[.044+a*.029,.269,.346],[0,0,0],[.011,.011,.007]),r(0,v(.013,.022,.009,.003),d,[.042+a*.03,.231,.344]);for(let a of[-.122,.122])for(let F of[.184,.326])r(0,H,t,[a,F,.34],[Math.PI/2,0,0]);let K=document.createElement("canvas");K.width=512,K.height=128;let _=K.getContext("2d");_.fillStyle="#cbd4d8",_.fillRect(0,0,512,128),_.fillStyle="#1b2a33",_.font="600 48px sans-serif",_.fillText("ORBIT",22,55),_.font="19px sans-serif",_.fillText("EXPLORER  /  LIFE SUPPORT",24,97);for(let a=0;a<18;a++)_.fillRect(310+a*8,18,a%3===0?4:2,45);let Z=new Oe(K);Z.colorSpace=nt;let D=new Be({map:Z,roughness:.75}),te=new He(.18,.045);M.add(te),r(0,te,D,[0,.382,.25],[-.13,0,0]);let J=new Je(.031,.035,.039,16);M.add(J);let W=new $e(.018,.004,6,12);M.add(W);let ye=new ct,Te=new V(0,0,1),ee=new lt;for(let a of[-1,1]){let F=new Fe([new V(a*.159,.015,.277),new V(a*.295,-.074,.331),new V(a*.295,-.272,.285),new V(a*.181,-.3,.162)]),N=new Ie(F,56,.018,10,!1);M.add(N),r(0,N,d);for(let $=0;$<(u?26:44);$++){let ae=$/(u?25:43),ne=F.getPoint(ae),re=F.getTangent(ae);ye.setFromUnitVectors(Te,re),ee.setFromQuaternion(ye),r(0,W,b,ne.toArray(),[ee.x,ee.y,ee.z])}r(0,J,f,[a*.16,.019,.28],[Math.PI/2,0,0]),r(0,S,t,[a*.16,.019,.305],[0,0,0],[.032,.032,.15]),r(0,v(.072,.026,.019,.004),t,[a*.192,-.195,.191]);let P=a<0?2:6,O=P+1,j=P+3,oe=[Math.PI/2,0,-a*.29];r(P,Y,b,[a*.071,-.206,.005],[0,0,-a*.28]),r(O,k,d,[a*.068,-.177,.013],[0,0,-a*.28]),r(O,S,d,[a*.066,-.177,.013],oe,[.067,.067,.45]),r(O,S,t,[a*.071,-.194,.014],oe,[.071,.071,.18]),r(O,v(.072,.075,.026,.007),d,[a*.045,-.115,.081],[0,0,-a*.23]),r(O,v(.052,.04,.006,.003),t,[a*.045,-.114,.098],[0,0,-a*.23]),r(O,U,C,[a*.045,-.111,.103],[0,0,-a*.23],[.64,1,1]),r(j,q,p,[0,-.084,.011]),r(j,v(.135,.042,.23,.014),d,[0,-.41,.097],[.03,0,0]);for(let $=0;$<7;$++)r(j,v(.12,.009,.018,.003),b,[0,-.434,.005+$*.031])}return E.forEach(a=>a.finish()),M.forEach(a=>a.dispose()),l.userData.detail={subdivision:u?2:3,suitTriangles:n.attributes.position.count/3,equipment:"Sculpted pressure-cloth folds with welded normals, woven fabric, recessed joint seals, stitched webbing, orbital visor reflections, life-support louvres, chest console, ribbed hoses and boot treads"},{group:l,update(a,F,N=0,P=0){let O=Math.sin(a*.56),j=w(1.95,2.38,F)*(1-w(2.78,3,F)),oe=w(2.84,3,F)*(1-w(3.16,3.7,F)),$=1-oe*.76;s[1].rotation.set(.018*O-oe*.18+P*.018,.055*Math.sin(a*.31)+N*.055,-.025),s[2].rotation.set(-.09+.035*O*$-j*.18,.03,-.12+j*.055),s[3].rotation.x=-.18+.04*Math.sin(a*.45+1)*$-j*.22,s[6].rotation.set(-.11-.025*O*$-j*.13,-.03,.12-j*.055),s[7].rotation.x=-.22+.045*Math.sin(a*.4+2)*$-j*.19,s[4].rotation.x=-.13+.028*O*$-j*.16,s[5].rotation.x=.24+.04*Math.sin(a*.48)*$+j*.21,s[8].rotation.x=-.05-.04*O*$-j*.09,s[9].rotation.x=.14-.04*Math.sin(a*.5)*$+j*.16,s[0].rotation.y=.025*Math.sin(a*.28)*$}}}function Xt(i,u,e){let l=new Re,n=new pt(39,1,.01,740),c=(C,E,M,v,y)=>{let S=new kt(C,E);return S.position.set(M,v,y),l.add(S),S},m=c(16765857,3.8,4,2,-3),g=c(10869503,1.1,-4,2,1);l.add(new Rt(13953023,6373936,.46));let s=ce.lerp,R=new Ee;l.add(R);let z,w,x=!1,T=0,t=new V,b=new ke,p=new Ye(new Float32Array(3*81),3);b.setAttribute("position",p);let d=new wt(b,new yt({color:16759422,transparent:!0,opacity:.79}));d.frustumCulled=!1,l.add(d);let h=new Mt,f=C=>C.traverse(E=>{E.geometry?.dispose(),E.skeleton?.dispose(),E.material?.map?.dispose(),E.material?.dispose()});async function I(){try{let C=await fetch("/assets/3d/orbit-astronaut.glb",{signal:u,priority:"low"});if(!C.ok)return;let E=await new At().parseAsync(await C.arrayBuffer(),"/assets/3d/");if(u.aborted){f(E.scene);return}z=$t(E,!0),R.add(z.group);let M=E.scene.getObjectByProperty("isMesh",!0);M.geometry.dispose(),M.material.dispose(),w=Ct(i),l.environment=w.texture,e()}catch(C){u.aborted||console.warn("Orbit explorer unavailable",C.message)}}return{get ready(){return!!z},draw({aspect:C,time:E,drag:M,pitch:v,focus:y,night:S,phase:H,journey:Y,paused:q}){if(x||(x=!0,I()),!z||H>.95&&H<4.78||H>6.6)return;T||(T=H>4?E-1.2:E);let k=C<.95,r=ce.smoothstep(H,4.8,5.93),B=ce.smoothstep(Y,0,.73),L=q?1:ce.smoothstep(E-T,0,1.2),X=Math.sin(E*.34),U=s(k?.25:.224,.735,r)+Math.cos(E*.27)*.012+M*.021+B*.14-(1-L)*.18,K=s(k?.508:.452,k?.32:.52,r)+X*.017+v*.022-B*.21+.24*y,_=s(k?.084:.124,k?.207:.333,r)*(1-B*.82)*(H>4?r*(1-ce.smoothstep(H,6,6.6)):1)*(1-y*.88)*(.02+.98*L);if(_<.004)return;let Z=1/(_*Math.tan(n.fov*Math.PI/360));n.aspect=C,n.updateProjectionMatrix(),R.position.set((U-.5)*2*C/_,(.5-K)*2/_,-Z),R.rotation.set(-.34+v*.18+.08*X,s(2.52,-.81,r)+M*.48+Math.sin(E*.31)*.15+B*.8,s(-.74,.48,r)+Math.sin(E*.37)*.11),z.update(E,2.5,M,v),m.color.set(S>.5?9431807:16761485),m.position.x=4-r*8,g.intensity=s(.64,1.35,r),R.updateMatrixWorld(),h.v0.set(-.13,-.1,-.43).applyMatrix4(R.matrixWorld),h.v1.copy(h.v0).add(t.set(-2.2,-2.85,.3)),h.v2.copy(h.v0).add(t.set(-3.1+X,1.12+X*.65,-1)),h.v3.copy(h.v0).add(t.set(s(-16,15,r),-2.95+r*12,2.3));for(let D=0;D<=80;D++)h.getPoint(D/80,t),p.setXYZ(D,t.x,t.y,t.z);p.needsUpdate=!0,d.visible=_>.04,i.autoClear=!1,i.clearDepth();try{i.render(l,n)}finally{i.autoClear=!0}},dispose(){f(l),w?.dispose()}}}var no=`
  uniform sampler2D exposure, field;
  uniform float clock, travel, portrait, aspect, eclipse, shore, px;
  uniform vec3 wakes[4];
  varying vec2 coord;
  vec2 cropScale(){
    float scale=min(1.,1.77778/aspect);
    if (portrait>.5) scale=mix(1.55,1.19,smoothstep(.44,.95,aspect));
    return vec2(aspect/1.77778,1.)*scale*(.979-.07*travel);
  }

  vec3 water(vec2 map, vec3 base){
    float depth=clamp((.238-map.y)*6.5,0.,1.);
    float t=clock*.028;
    vec2 wave=texture2D(field,vec2(map.x*3.-t,map.y*37.+t)).rg-.5;
    vec2 swell=texture2D(field,vec2(1.6*map.x+t,map.y*15.-t*.7)).rg-.5;
    vec2 slope=vec2(.013*wave.y+.034*swell.x,.17*wave.x+.12*swell.x+.02*swell.y)*(.24+depth);
    // Elliptical fronts compress toward the far bank. Displace the actual
    // reflection so each crest picks up the corresponding piece of sky.
    float crest=0.;
    for(int i=0; i<4; i++){
      float age=clock-wakes[i].z;
      if(age>=0. && age<1.85){
        vec2 delta=(coord-wakes[i].xy)*vec2(aspect,3.8);
        float d=length(delta);
        float v=d-age*.14;
        float ripple=sin(v*272.)*exp(-v*v*590.)*smoothstep(0.,.15,age)*(1.-smoothstep(.21,1.85,age));
        slope+=delta/max(d,.001)*vec2(.014,.043)*ripple;
        crest+=ripple;
      }
    }
    vec2 reflected=coord+(vec2(0.,2.*(.288-map.y))+slope)/cropScale();
    vec2 blur=vec2(.003,.008)*depth/cropScale();
    vec3 image=texture2D(exposure,reflected).rgb*.50;
    image+=texture2D(exposure,reflected+blur).rgb*.25;
    image+=texture2D(exposure,reflected-blur).rgb*.25;
    float silver=pow(max(0.,.5+wave.y),8.)*depth;
    // Crest highlights borrow their colour from the live sky reflection.
    // A long horizontal grain keeps the distant ripples foreshortened.
    float glimmer=texture2D(field,vec2(map.x*4.7+t,map.y*63.-t*1.6)).g;
    float glint=smoothstep(.71,.99,glimmer)*(.12+.88*depth);
    vec3 path=image*image*(.18+.83*glint);
    vec3 tint=mix(vec3(.94,.72,.65),vec3(.52,.87,1.),eclipse);
    return mix(base,image*tint*(.52+.32*depth+silver*.26),.64)
      +path+.018*slope.y+vec3(.14,.13,.16)*crest;
  }

  void main(){
    vec3 col=texture2D(exposure,coord).rgb;
    float h=shore;
    if(coord.y<h+px){
      vec2 map=vec2(.46+(coord.x-.5)*cropScale().x,.288+(coord.y-h)*cropScale().y);
      vec3 base=mix(vec3(.029,.066,.119),vec3(.023,.12,.16),eclipse);
      vec3 lakeLight=water(map,base);
      float dist=clamp((h-coord.y)*3.7,.0,1.);
      lakeLight=mix(col*.53,lakeLight,smoothstep(.0,.02,dist));
      lakeLight+=.035*(1.-dist)*vec3(.55,.67,1.);
      col=mix(lakeLight,col,smoothstep(h-px,h+px,coord.y));
    }
    col*=.69+.31*smoothstep(0.,.145,coord.y);
    col*=max(.68,1.058-.97*dot(coord-.5,coord-.5));
    vec3 d=col;
    d=pow(max(vec3(0.),d),vec3(1.026,.987,.997));
    float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
    gl_FragColor=vec4(d+(grain-.5)*.020,1.);
  }
`;function Kt(i){let u=new it(1,1),e=new Re,l=new ie(new He(2,2),new ve({uniforms:{...i,exposure:{value:u.texture}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:no,depthWrite:!1,depthTest:!1}));return l.frustumCulled=!1,e.add(l),{draw(n,c,m){u.setSize(n.domElement.width,n.domElement.height),n.setRenderTarget(u),n.render(c,m);let g=n.info.render.triangles;return n.setRenderTarget(null),n.render(e,m),g},dispose(){l.geometry.dispose(),l.material.dispose(),u.dispose()}}}var so=`
  attribute vec4 track;
  uniform float approach, clock, phase, aspect, portrait, kick;
  uniform vec2 drift;
  varying vec3 surface, stone;
  varying float depth, seed;
  mat2 spin(float a){return mat2(cos(a),sin(a),-sin(a),cos(a));}
  void main(){
    seed=track.z+track.x*8.16;
    float u=smoothstep(.13,.95,approach);
    // The last metres of the approach decelerate to a slow orbital drift.
    float distanceFlown=42.*approach+clock*.17-3.*phase;
    depth=mod(track.z-distanceFlown,38.);
    float fade=smoothstep(0.,.26,depth)*(1.-smoothstep(29.,38.,depth));
    float size=track.w*fade*smoothstep(.13,.55,approach);
    float t=clock*(.075+.035*sin(seed))+seed-phase*.46;
    vec3 p=position;
    p*=.98+.15*sin(seed+dot(p,vec3(3.,6.,2.)))+.12*cos(seed*.71+dot(p,vec3(8.,1.,6.)));
    stone=p;
    p*=vec3(1.,.72+.22*sin(seed),.76);
    p.xz=spin(t)*p.xz;
    p.yz=spin(-1.41*t)*p.yz;
    p.xy=spin(.85*t)*p.xy;
    surface=p;
    // Clear a path around the lens and bank into the equatorial plane.
    vec2 lane=track.xy;
    lane.x+=.32*sin(t)+drift.x*.46;
    lane.y+=.13*cos(t*2.)+kick*.34*cos(seed)+drift.y*.56;
    lane*=max(1.,(.52+size*3.7)/max(.001,length(lane)));
    float bank=.32-.65*u+.063*sin(phase*6.)+.11*drift.y;
    vec2 offset=spin(bank)*lane;
    float z=depth-p.z*size;
    vec2 centre=mix(vec2(.33,.23),vec2(.28,-.055),u);
    centre=mix(centre,vec2(0.,.45-.10*u),portrait);
    vec2 projected=1.29*(offset+p.xy*size)/vec2(aspect,1.);
    // Clip the near plane, reserving the front part of the shared depth
    // buffer for the belt, ahead of the distant orthographic sky.
    gl_Position=vec4(projected+centre*z,-.72*z-.028,z);
  }`,io=`
  uniform sampler2D field;
  uniform float eclipse;
  uniform vec3 sunlight;
  varying vec3 surface, stone;
  varying float depth, seed;
  void main(){
    vec3 facet=normalize(cross(dFdx(surface),dFdy(surface)));
    vec3 n=normalize(facet+.64*surface);
    vec2 st=stone.xy+stone.z*vec2(.38,.62)+seed*.31;
    vec3 ice=texture2D(field,st*.86).rgb;
    float grit=texture2D(field,st*4.6).g;
    n=normalize(n+(ice-.5)*.74);
    vec3 key=normalize(vec3(-.62,.53,-.38)+.25*sunlight);
    float diffuse=max(0.,dot(n,key));
    float edge=pow(1.-clamp(dot(normalize(surface),vec3(0.,0.,1.)),0.,1.),2.);
    float glint=pow(max(0.,dot(n,normalize(key+vec3(0.,0.,1.)))),13.);
    float frost=.36+ice.r*.63+grit*.38;
    vec3 shade=vec3(.035,.047,.094)+vec3(.15,.22,.36)*max(n.y,0.);
    vec3 light=mix(vec3(1.26,.86,.55),vec3(.63,.82,1.12),eclipse);
    vec3 rock=(shade+light*diffuse+edge*(.066+.34*diffuse))*frost;
    rock+=light*glint*(.35+ice.b);
    rock=mix(rock,vec3(.22,.24,.32),smoothstep(9.,36.,depth)*.38);
    gl_FragColor=vec4(rock,1.);
  }`;function Zt(i,u,e){let l=u?1260:3250,n=new Tt(1,1),c=new Ht;c.setAttribute("position",n.getAttribute("position"));let m=new Float32Array(4*l);for(let s=0;s<l;s++){let R=e()<.75;m.set([(e()-.5)*(R?35:18),(e()-.5)*(R?1.2:7.4),e()*38,.012+.038*e()+.19*e()**10],s*4)}c.instanceCount=l,c.setAttribute("track",new bt(m,4));let g=new ie(c,new ve({uniforms:i,vertexShader:so,fragmentShader:io}));return g.frustumCulled=!1,g}var co=`
  varying vec2 coord;
  void main() {
    coord=uv;
    gl_Position=vec4(position.xy, .9999, 1.);
  }`,lo=`
  varying vec3 local, facing;
  varying float screenY;
  void main(){
    local=position;
    facing=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    screenY=gl_Position.y*.5+.5;
  }`,fo=`
  uniform float portrait, approach, travel;
  varying float screenY;
  // Ground haze softens the lower limb before it reaches the ridgeline.
  float haze() {
    float level=1.-screenY+.17*portrait-.43*approach-.038*travel;
    return smoothstep(.32,.63,level);
  }
  float grain() {
    return fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.005837))))-.5;
  }
  uniform vec3 sunlight;
  uniform float eclipse;
`,uo=`
  uniform sampler2D storms;
  // Blend across the map join and curl the jets with latitude.
  vec3 weatherAt(vec3 p, float rotation) {
    float lat=asin(clamp(p.y,-1.,1.))/3.141593+.5;
    float x=fract(atan(p.x,p.z)/6.2831853+rotation+.505);
    float u=x*.906+.094;
    vec2 dx=dFdx(vec2(u,lat)), dy=dFdy(vec2(u,lat));
    dx.x=clamp(dx.x,-.03,.03);
    dy.x=clamp(dy.x,-.03,.03);
    vec3 a=textureGrad(storms,vec2(u,lat),dx,dy).rgb;
    vec3 b=textureGrad(storms,vec2(u-.906,lat),dx,dy).rgb;
    return mix(a,b,smoothstep(.91,1.,u));
  }`,po=`
  ${fo}
  ${uo}
  varying vec3 local, facing;
  uniform float phase, focus;
  uniform vec3 tint;
  uniform sampler2D miniature;
  uniform float loaded, clock;
  void main() {
    vec3 n=normalize(facing);
    vec3 storm=weatherAt(normalize(local),phase);
    float v=dot(storm,vec3(.4,.45,.15));
    vec3 base=mix(tint*.37,tint*1.28,smoothstep(.12,.61,v));
    base=mix(base,vec3(1.),smoothstep(.48,.88,v)*.84);
    vec3 key=normalize(mix(sunlight,vec3(.65,.43,.43),focus));
    vec3 colour=base*(.18+.07*focus+.92*smoothstep(-.16,.78,dot(n,key)));
    float rim=1.-max(0.,n.z);
    colour+=.65*pow(rim,3.)*tint;
    colour+=(.12+.76*pow(rim,1.25))*tint*eclipse*(1.-focus);
    colour+=vec3(.052,.051,.093)+grain()*.041;
    colour=mix(colour,vec3(.97,.62,.49),haze()*.45*(1.-focus));
    if(focus>.15 && loaded>.5){
      // The image sits behind a curved glass shell. Refraction pulls its
      // edges around the silhouette while keeping the centre undistorted.
      vec2 lens=n.xy*(.96+.22*rim);
      vec2 uv=.5+lens*vec2(.365,.49);
      uv+=vec2(.016*sin(clock*.46),.012*cos(clock*.37))*(1.-rim);
      vec3 scene=texture2D(miniature,uv).rgb;
      float inside=smoothstep(.15,.91,focus)*(1.-smoothstep(.74,.98,rim));
      float caustic=pow(max(0.,dot(n,normalize(vec3(-.54,.76,.33)))),18.);
      vec3 glass=scene*1.10+tint*(.026+.73*rim*rim)+vec3(.88,.93,1.)*caustic*.36;
      colour=mix(colour,glass,inside);
    }
    gl_FragColor=vec4(colour,1.);
  }`,ho=[[1,.39,.36],[.3,.78,1],[1,.57,.2],[.67,.52,1]],mo=[[-1.55,.4,.48,.06],[1.29,-.36,.21,.083],[-1.24,.95,-.36,.029],[1.73,-.27,-.45,.036]].map(([i,u,e,l])=>{let n=i*i+e*e,c=.19,m=Math.sqrt((1+u*u/n)*(1-c*c/n)),g=u*c/n;return{u:i,v:u,w:e,r:l,dx:e*m-i*g,dy:c,dz:-i*m-e*g}});function Qt(i,u,e,l,n){let c=2,m=()=>{--c||e()},g=new St,s=g.load("/assets/images/joel-ridges.webp",m,void 0,l);s.flipY=!1;let R=g.load("/assets/images/atlas-storms.webp",m,void 0,l),z=new Ee,w=new V,x=new V,T=It(),t=[0,0],b=Array.from({length:4},()=>new V(0,0,-5)),p=0;function d(k,r,B,L){let X=b[(p+3)%4];!L&&(B-X.z<.24||Math.hypot(X.x-k,X.y-r)<.045)||(b[p].set(k,r,B),p=(p+1)%4)}let h=new V(0,0,-10),f={voyage:{value:0},wish:{value:h},wakes:{value:b},px:{value:1},shore:{value:.288},eclipse:{value:0},kick:{value:0},field:{value:T},sunlight:{value:x},aspect:{value:1},rotation:{value:0},approach:{value:0},travel:{value:0},portrait:{value:0},clock:{value:0},phase:{value:0},drift:{value:t},look:{value:t},incline:{value:.365},opening:{value:.205},globe:{value:w},storms:{value:R},mountains:{value:s}},I=Kt(f),C=new ie(new He(2,2),new ve({uniforms:f,vertexShader:co,fragmentShader:Bt,depthWrite:!1}));C.frustumCulled=!1,C.renderOrder=-1;let E=new ie(new ze(1,96,64),new Ce({colorWrite:!1})),M=_t(f,u);z.add(E,M);let v=new V,y=Zt(f,u,Ft(907));i.add(y,C,et(f),et(f,!0),z);let S=[],H=ho.map((k,r)=>{let B={value:0},L=g.load(n[r],()=>{B.value=1});S.push(L);let X=new ie(new ze(1,48,32),new ve({uniforms:{...f,tint:{value:k},focus:{value:0},phase:{value:r*.23},miniature:{value:L},loaded:B},vertexShader:lo,fragmentShader:po}));return X.rotation.z=r*.98-.36,i.add(X),X});function Y({route:k=0,aspect:r,angle:B,tilt:L,spread:X,emphasis:U,travel:K,clock:_,height:Z,pan:D,eclipse:te=0,kick:J=0}){let W=r<=.95,ye=Math.min(1,r*.99),Te=Math.min(.241,.304*r),ee=fe=>{let ue=Math.max(0,Math.min(1,fe));return ue*ue*(3-2*ue)},a=ee((k-4)/.44),F=ee((k-4.9)/1.1),N=ee(k-6),P=ee(k-7),O=a-P;f.voyage.value=k,f.kick.value=J;let j=te*te*(3-2*te)*(1-O)+O*(.25+.68*F-.84*N);f.eclipse.value=j;let oe=X*X*(3-2*X);y.visible=oe>.13;let $=Te*(1+oe*1.76+K*.17+a*2.12-F*.66+N*1.37-P*2.83),ae=.5+(.066*ye-D*.027)/r+oe*(W?.12:.2)+(W?.15:.34)*a-.19*F+.37*N-(W?.33:.27)*P,ne=.627+L*.38+oe*.318-K*.036+.15*a-.28*F-.45*N+.61*P;f.shore.value=.288-.78*oe-.066*K-.98*O-.12*P,f.rotation.value=B+k*.78,w.set(ae,ne,$),t[0]=D,t[1]=-L*16.95,f.approach.value=oe,f.travel.value=K,f.aspect.value=r,f.portrait.value=Number(W),f.clock.value=_,f.phase.value=-B/6.283-_*.0028,f.px.value=1/Z,z.scale.setScalar($*2),z.position.set((ae*2-1)*r,2*ne-1,0);let re=.365+.02*t[1]+.021*Math.sin(_*.127)+.088*Math.sin(B*.77)-oe*.7-K*.16-.83*a+1.12*F-1.18*N+1.14*P,we=.205+.04*t[1]-.032*Math.sin(_*.089)+.081*Math.sin(B)+oe*.31;f.incline.value=re,f.opening.value=we,z.rotation.set(Math.asin(we),0,re,"ZXY"),x.set(-.83,-.31,-.45-j*3.8).normalize(),H.forEach((fe,ue)=>{fe.visible=k<1;let{u:se,v:Ae,w:De,r:qe,dx:je,dy:We,dz:Ue}=mo[ue],o=U[ue],A=B*(.26+.09*ue)+_*(.013+ue*.003),G=Math.cos(A),Q=Math.sin(A),he=se*G+je*Q,ge=De*G+Ue*Q,xe=Ae*G+We*Q;fe.position.set(he*$*2,xe*$*2,ge*$*2).add(z.position);let de=o*(1-o),Me=W?-.49:-.556;fe.position.lerp(v.set(Me*r,W?.14:.22,3.2),o),fe.position.y+=.48*de;let Jt=W?Math.min(.224,.41*r):Math.min(.292,.238*r);fe.scale.setScalar(2*$*qe*(1-o)+o*Jt),fe.material.uniforms.focus.value=o,fe.material.uniforms.phase.value=.21*ue+f.phase.value-.09*o})}function q(k,r){let B=r/2;return H.map((L,X)=>{let U=k/2+L.position.x*B,K=r/2-L.position.y*B,_=L.scale.x*B,Z=U-k*w.x,D=K-r*(1-w.y),J=L.position.z*B>=Math.sqrt(Math.max(0,(w.z*r)**2-Z*Z-D*D))||Z*Z+D*D>(w.z*r)**2;return{index:X,x:U,y:K,radius:_,visible:J&&U>=0&&U<=k&&K>=0&&K<=r}})}return{castStar(k,r,B){h.set(k,r,B)},lastStar:()=>h.z,pose:Y,globe:w,targets:q,touchWater:d,draw:I.draw,iceCount:y.geometry.instanceCount,fragments:M.geometry.instanceCount,dispose(){I.dispose(),S.forEach(k=>k.dispose()),R.dispose(),s.dispose(),T.dispose()}}}var Pe=(i,u,e)=>Math.min(e,Math.max(u,i));function $o(i,{onReady:u,onUnavailable:e,onAim:l,onActivate:n,onToggle:c,previews:m}={}){let g=i.dataset.view!=="eclipse",s;try{s=new mt({canvas:i,alpha:g,antialias:!0,powerPreference:"low-power"})}catch(o){return e?.(o),null}let R=matchMedia("(max-width: 700px)").matches,z=new Re,w=new ht(-1,1,1,-1,.1,20);w.position.z=8;let x=new AbortController,T={signal:x.signal},t=!1,b=!1,p=!0,d=!1,h=!1,f=0,I=0,C=0,E=0,M=0,v=null,y=0,S=0,H=0,Y=0,q=0,k=0,r=0,B=-1,L=0,X=0,U=0,K=0,_=0,Z=!1,D=[0,0,0,0],te=!1,J=0,W=0,ye=1,Te=!1,ee=0,a=0,F=0,N=g?null:Xt(s,x.signal,()=>{d&&p&&!t&&!b&&(ee===0||ee>=4)&&j()});window.addEventListener("pointermove",o=>{ee<4||o.pointerType!=="mouse"||d||(a=(o.clientX/innerWidth-.5)*2,F=(o.clientY/innerHeight-.5)*2)},T);let P=(g?Wt:Qt)(z,R,()=>{te=!0,j(),ae()},()=>{t||e?.(new Error("Horizon textures unavailable"))},m),O=!1;s.debug.onShaderError=(o,A,G,Q)=>{console.error("Atlas horizon",o.getProgramInfoLog(A),o.getShaderInfoLog(G),o.getShaderInfoLog(Q)),O=!0};function j(){if(t||b||!te||!J||!W)return;let o=ee>4?0:Math.max(r,Math.min(1,L*1.47));if(P.pose({route:ee,aspect:J/W,angle:q,tilt:k,pan:H,spread:o,travel:ee>4?0:L,emphasis:D,clock:M,pixelRatio:ye,height:i.height,eclipse:U,kick:_,cameraMode:Z}),P.draw?f=P.draw(s,z,w):(s.render(z,w),f=s.info.render.triangles),N&&!Z&&N.draw({aspect:J/W,time:M,drag:H,pitch:k*16,focus:Math.max(...D),night:U,phase:ee,journey:o,paused:d}),Te=!1,O){e?.(new Error("Horizon shader failed"));return}we&&!v&&!d&&(g?h:re>=0)&&se(Ae(we)),I++,I===1&&s.info.render.triangles>0&&u?.()}function oe(){if(t||b)return;let o=i.getBoundingClientRect(),A=Math.round(o.width),G=Math.round(o.height);if(!A||!G)return;let Q=Math.min(g?Math.max(1.45,devicePixelRatio):devicePixelRatio||1,2,Math.sqrt((A<=700?115e4:212e4)/(A*G)));J===A&&W===G&&Q===ye||(se(null),J=A,W=G,ye=Q,w.right=A/G,w.left=-w.right,w.updateProjectionMatrix(),s.setPixelRatio(Q),s.setSize(A,G,!1),j())}function $(o){if(C=0,t||b||d||!p||document.hidden)return;let A=v||_>.025||Math.abs(r-Number(h))>.001||U!==Number(K)||D.some((G,Q)=>Math.abs(G-+(Q===B))>.01);if(o-E>=1e3/(A?60:40)-1){let G=Pe((o-E)/1e3,0,.085);E=o,M+=G;let Q=1-Math.exp(-G*6.5);H+=((ee>4?a:y)-H)*Q;let he=Y+H*.1-q;q+=he*Q;let ge=Math.min(1,Math.max(0,Math.abs(he)-.031)*2.8);_+=(ge-_)*(1-Math.exp(-G*(ge>_?14:3.2))),U+=Pe(K-U,-G/2.3,G/2.3),k+=((ee>4?F:S)*(g?.097:.059)-k)*Q;let xe=Number(h)-r;r+=g?xe*(1-Math.exp(-G*4.6)):Pe(xe,-G/3.1,G/3.8),L+=(X-L)*(1-Math.exp(-G*18)),D.forEach((de,Me)=>{D[Me]+=((Me===B?1:0)-de)*Q}),j()}t||(C=requestAnimationFrame($))}function ae(){cancelAnimationFrame(C),C=0,E=performance.now(),te&&p&&!document.hidden&&!d&&!b&&!t&&(C=requestAnimationFrame($))}function ne(){!d||b||t||(U=Number(K),_=0,q=Y,r=h?1:0,k=0,D.forEach((o,A)=>{D[A]=A===B?1:0}),p?j():Te=!0)}let re=-1,we,fe,ue;function se(o){if(!o&&re===-1||g&&o&&o.index===re&&o.x===fe&&o.y===ue)return;fe=o?.x,ue=o?.y;let A=re;re=o?.index??-1,P.highlight?.(re),g&&d&&A!==re&&p&&j(),i.toggleAttribute("data-pointing",re>=0),l(o)}function Ae(o){let A=i.getBoundingClientRect(),G=o.clientX-A.left,Q=o.clientY-A.top;if(Z)return null;if(g){if(!h)return null;let de=P.pick(G/J*2-1,1-Q/W*2,w);return de==null?null:{index:de,x:G,y:Q,radius:0}}let he=o.pointerType==="touch"?23:16,ge=1/0,xe;for(let de of P.targets(J,W)){if(!de.visible)continue;let Me=Math.hypot(de.x-G,de.y-Q);Me<Math.max(he,de.radius+5)&&Me<ge&&(ge=Me,xe=de)}return xe}function De(o){let A=i.getBoundingClientRect();if(g){let ge=o.clientX-A.left,xe=o.clientY-A.top;return Math.hypot(ge-J/2,xe-W/2)<Math.min(J,W)*.4}let{x:G,y:Q,z:he}=P.globe;return Math.hypot(o.clientX-A.left-J*G,o.clientY-A.top-W*(1-Q))<=he*W}function qe(o){if(!v||o.pointerId!==v.id)return;let A=!v.engaged&&o.type==="pointerup"&&Math.hypot(o.clientX-v.x,o.clientY-v.y)<=7;we=null;let G=v.target;if(i.hasPointerCapture(v.id)&&i.releasePointerCapture(v.id),v=null,delete i.dataset.turning,A&&G)se(null),n(G,o);else if(A&&!Z&&De(o))c();else if(A&&!g&&!d&&!Z&&!h&&r<.05){let Q=i.getBoundingClientRect(),he=1-(o.clientY-Q.top)/Q.height;he>.4?P.castStar((o.clientX-Q.left)/Q.width,he,M):ne()}else ne()}function je(o,A){if(g||d||r>.08)return;let G=i.getBoundingClientRect(),Q=1-(o.clientY-G.top)/G.height;Q<.29&&P.touchWater((o.clientX-G.left)/G.width,Q,M,A)}i.addEventListener("pointerdown",o=>{!o.isPrimary||o.button!==0||b||!te||(je(o,!0),v={id:o.pointerId,x:o.clientX,y:o.clientY,start:Y,engaged:!1,target:Ae(o)})},T),i.addEventListener("pointermove",o=>{if(o.isPrimary){if(je(o,!1),v&&o.pointerId===v.id){let A=o.clientX-v.x,G=o.clientY-v.y;!v.engaged&&Math.abs(A)>5&&Math.abs(A)>Math.abs(G)&&(v.engaged=!0,se(null),i.setPointerCapture(v.id),i.dataset.turning=""),v.engaged&&(Y=v.start+A/Math.max(220,J*.56)*4,ne())}else if(o.pointerType==="mouse"){we=o,(!g||d)&&se(Ae(o)),g||i.toggleAttribute("data-planet",De(o));let A=i.getBoundingClientRect();y=Pe((o.clientX-A.left)/J*2-1,-1,1),S=Pe((o.clientY-A.top)/W*2-1,-1,1)}}},T),i.addEventListener("pointerleave",o=>{we=null,delete i.dataset.planet,y=S=0,se(null),v&&!v.engaged&&qe(o)},T);for(let o of["pointerup","pointercancel","lostpointercapture"])i.addEventListener(o,qe,T);i.addEventListener("webglcontextlost",o=>{o.preventDefault(),b=!0,ae(),e?.(new Error("The horizon's graphics context was lost."))},T),document.addEventListener("visibilitychange",ae,T);let We=new ResizeObserver(oe);We.observe(i);let Ue=new IntersectionObserver(o=>{p=o[o.length-1].isIntersecting,p&&Te&&d&&j(),ae()});return Ue.observe(i),oe(),ae(),{setPaused(o){o&&se(null),d=!!o,ae()},setCameraMode(o){Z=o,se(null),d&&j()},capture(){return j(),i},setEclipse(o,A=!1){K=o,A&&(U=Number(o)),ne()},setExpanded(o){se(null),h=!!o,ne()},setTravel(o,A=0){Number.isFinite(o)&&((Math.abs(A-ee)>.7||d)&&(L=o),X=Pe(o,0,1),ee=A,ee>.33&&se(null),d&&p&&j())},setPreview(o){se(null),!(!Number.isInteger(o)||o<-1||o>=D.length||B===o)&&(B=o,ne())},skyEffect(o){g||d||Z||h||r>.05||(o==="s"&&P.castStar(.18,.853,M),o==="w"&&P.touchWater(.45,.175,M,!0))},turn(o){Y+=Math.sign(o)*Math.PI/9,ne()},renderStill(){let o=[q,k,r,L,M,H,U,_],A=D.slice();return q=k=r=L=M=H=U=_=0,D.fill(0),j(),[q,k,r,L,M,H,U,_]=o,D.splice(0,D.length,...A),i},stats:()=>({frames:I,angle:q,spread:r,travel:L,route:ee,explorer:!!N?.ready,eclipse:U,kick:_,meteor:M-P.lastStar?.()<1.18,fragments:P.fragments,iceCount:P.iceCount,selectedPart:B,expanded:h,paused:d,visible:p,width:i.width,height:i.height,triangles:f,parts:g?4:0,moons:g?0:4,targets:P.targets?.(J,W)||[],focus:Math.max(...D),center:[P.globe.x,1-P.globe.y]}),dispose(){t||(se(null),t=!0,ae(),x.abort(),We.disconnect(),Ue.disconnect(),z.traverse(o=>{o.geometry?.dispose(),o.material?.dispose()}),N?.dispose(),P.dispose(),s.dispose(),b||s.forceContextLoss())}}}export{$o as mountAtlasRelief};
