import{$ as Ge,Da as He,Ea as Ke,Pa as Pe,Ra as De,S as je,U as ie,Ua as Ze,aa as We,ca as qe,d as _e,da as K,eb as Ue,f as Le,ga as J,ia as me,ja as Oe,kb as Re,ma as Ae,na as Xe,oa as Ee,ob as $e,q as Ne,ta as Ve,va as Ie,w as Ye}from"./atlas-core.DTRZNC3M.js";var Je=Math.PI*2;function Qe(r){let f=document.createElement("canvas");f.width=f.height=r?1024:2048;let t=f.getContext("2d");t.scale(f.width/2,f.width/2),t.translate(1,1),t.fillStyle="#171815";function c(l,S,p,m,y,z=!1){t.save(),t.font="bold 90px Arial, sans-serif",t.textAlign="center",t.textBaseline="middle";let w=z?-1:1,d=Array.from(l,u=>(t.measureText(u).width*m/90+y)/p);t.rotate(S-w*d.reduce((u,o)=>u+o,0)/2);for(let u=0;u<d.length;++u)t.rotate(w*d[u]/2),t.save(),t.translate(0,-p),t.rotate(z?Math.PI:0),t.scale(m/90,m/90),t.fillText(l[u],0,0),t.restore(),t.rotate(w*d[u]/2);t.restore()}for(let l=0;l<200;l++)t.rotate(Je/200),t.fillRect(-.0025,-.939,l%10?.004:.007,l%10?l%5?.028:.049:.075);for(let l=0;l<4;l++)t.rotate(Je/4),t.fillStyle=l===3?"#ff4900":"#151518",t.beginPath(),t.moveTo(0,-.594),t.lineTo(.027,-.64),t.lineTo(-.027,-.64),t.closePath(),t.fill();t.fillStyle="#101113",c("STACKWITH.ME",-.06,.75,.092,.009),c("J R    /    0 1",Math.PI,.755,.064,.002,!0),c("ROTATE",Math.PI/2,.754,.042,.008),t.save(),t.translate(-.75,0),t.rotate(-.28);for(let l=-1;l<=1;l++)t.fillRect(l*.05-.016,-.078,.032,.156);t.restore();let a=new He(f);return a.anisotropy=4,a}function et(r){return new J({side:_e,uniforms:{label:{value:r},opened:{value:0},focus:{value:0},over:{value:0}},vertexShader:`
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
      }`})}var Me=Math.PI*2,fe=0,oe=1,U=2,tt=3,ke=4,pt=5,rt=6,ut=7,dt=8;function ht(r,f=!1){let t=[],c=[],a=[],l=[],S=[];function p(d,u,{teeth:o=0,depth:i=0,sides:s=o?o*4:r?128:224,x:b=0,y:v=0,rot:n=0,ao:X=1,grain:W=u===oe?.03:.82}={}){let E=d.length,B=t.length/3;for(let k=0;k<=s;k++){let D=Me*k/s+n,q=Math.cos(D),L=Math.sin(D),Q=o?.5+.5*Math.cos(o*D):0;for(let N=0;N<E;N++){let[M,x,I=X,F=u,O=W]=d[N],A=M-i*Q,j=d[Math.max(0,N-1)],G=d[Math.min(E-1,N+1)],Y=G[1]-j[1],P=G[0]-j[0],ee=-.5*i*o*Math.sin(o*D)/A,R=Math.hypot(Y,P,Y*ee)||1;if(t.push(b+q*A,v+L*A,x),c.push(Y*(q-L*ee)/R,Y*(L+q*ee)/R,-P/R),l.push(F,I,O),a.push(k/s,N/E),N&&k){let _=B+k*E+N;S.push(_-E-1,_-1,_,_,_-E,_-E-1)}}}}function m(d,u,o,i,s,b,v={}){let n=s;p([[d-n,o],[d-.29*n,o+.29*n],[d,o+n],[d,i-n],[d-.29*n,i-.29*n],[d-n,i],[u+n,i],[u+.29*n,i-.29*n],[u,i-n,.56],[u,o+n,.49],[u+n,o,.55],[d-n,o,.77]],b,v)}function y(d,u,o,i){let s=u*Math.cos(d),b=u*Math.sin(d);m(i*1.3,.001,o,o+.003,.001,U,{x:s,y:b,sides:24,ao:.42}),m(i,.001,o+.002,o+.009,.003,oe,{x:s,y:b,sides:24}),m(i*.52,1e-4,o+.008,o+.012,8e-4,rt,{x:s,y:b,sides:6,rot:d,ao:.31})}function z(d,u,o){let i=new Ke(d.map(v=>new ie(...v))),s=new Ze(i,f?40:r?85:148,u,f?6:r?10:18,!1),b=t.length/3;t.push(...s.attributes.position.array),c.push(...s.attributes.normal.array),a.push(...s.attributes.uv.array);for(let v=0;v<s.attributes.position.count;v++){let n=s.attributes.position.getZ(v);l.push(o,.76+.24*Math.min(1,Math.max(0,n+.7)),.63)}for(let v of s.index.array)S.push(v+b);s.dispose()}function w(){let d=new qe;for(let[u,o,i]of[["position",t,3],["normal",c,3],["finish",l,3],["uv",a,2]])d.setAttribute(u,new We(new Float32Array(o),i));return d.setIndex(S),d}return{revolve:p,washer:m,fastener:y,cable:z,build:w}}function ot(r,f,t=!1){let{revolve:c,washer:a,fastener:l,cable:S,build:p}=ht(f,t);if(t){let y=[1.012,1.018,.986,.982][r];return a(y,.48,-.16,.17,.013,fe,{sides:48}),r!==0||m(S),p()}if(r===0){let y=function(z,w){for(let[d,u,o]of[[.17,.082,U],[.184,.075,oe],[.201,.078,fe],[.23,.058,U],[.261,.052,U]])a(u,.024,d,d+.033,.005,o,{x:z,y:w,sides:o===fe?6:32})};a(.936,.49,-.16,.115,.027,U),a(1.005,.505,-.09,.156,.032,fe),a(.969,.539,.149,.165,.007,oe),c([[.957,.161],[.951,.17],[.944,.172],[.586,.172],[.574,.171],[.558,.164]],ut),a(.961,.952,.165,.17,.0015,U,{ao:.59}),a(.571,.556,.164,.173,.002,U),a(.55,.528,.153,.17,.006,oe),a(.527,.501,.125,.161,.004,ke),a(1.008,.964,-.068,-.045,.005,oe),a(1.012,.986,-.033,.083,.008,fe,{teeth:f?108:178,depth:.009}),a(1.007,.991,.086,.093,.002,U,{ao:.5});for(let z=0;z<4;z++)l((z+.5)*Me/4,.753,.172,.037);m(S,y)}function m(y,z){for(let w of[-1,1]){let d=-.61+w*.057,u=-.423-w*.081,o=-.193+w*.093,i=-.723-w*.025;z&&(z(d,u),z(o,i));let s=w*.076;y([[d,u,.272],[d-.028,u-.029,.465],[d-.224,u-.129,.521],[-1.146+s,-.741-s,.274],[-1.05+s,-1.123-s,.005],[-.695+s,-1.263-s,-.046],[o-.046,i-.412-s,.163],[o+.028,i-.172,.411],[o,i-.036,.42],[o,i,.273]],.038,w===1?pt:U)}}if(r===1){a(.94,.5,-.135,.138,.023,U),a(1.012,.47,-.119,.11,.02,ke),a(1.017,.96,-.112,.09,.009,ke,{teeth:f?64:104,depth:.014}),a(1.018,.9,.09,.127,.005,ke),a(.592,.477,.106,.129,.005,oe),a(.892,.86,.107,.128,.005,U),a(.829,.754,.11,.13,.007,fe);for(let y=0;y<8;y++)l(y*Me/8,.676,.11,.033)}if(r===2){a(.93,.465,-.161,.157,.027,U),a(.932,.492,.102,.145,.013,fe),a(.603,.476,.148,.166,.004,ke),a(.97,.923,-.148,.131,.01,tt,{teeth:f?80:128,depth:.054}),a(.975,.94,.135,.158,.008,oe),a(.973,.95,-.156,-.14,.004,oe);for(let y=0;y<12;y++)l(y*Me/12,.77,.157,.023)}if(r===3){a(.96,.476,-.106,.131,.025,U),a(.973,.52,-.11,.049,.029,fe),a(.982,.965,-.082,-.053,.005,oe),a(.981,.965,-.046,-.036,.002,rt),a(.958,.891,.055,.097,.006,oe),a(.842,.566,.126,.149,.008,fe),a(.745,.709,.142,.153,.003,dt),a(.847,.458,-.165,-.102,.018,tt);for(let y=0;y<6;y++)l(y*Me/6,.888,.13,.029)}return p()}function at(r,f,t){let c=new Ae;r.add(c);let a=Qe(f),l=Array.from({length:4},(o,i)=>{let s=new K(ot(i,f),et(a));return s.userData.index=i,c.add(s),s}),S=l.map((o,i)=>{let s=new K(ot(i,!0,!0),o.material);return s.userData.index=i,s.matrixWorld=o.matrixWorld,s}),p=new $e,m=new ie;function y(){let o=0,i=0,s=0,b=0;for(let W of S){let E=W.geometry.attributes.position;for(let B=0;B<E.count;B+=5)m.fromBufferAttribute(E,B).applyMatrix4(W.matrixWorld),o=Math.min(o,m.x),i=Math.max(i,m.x),b=Math.min(b,m.y),s=Math.max(s,m.y)}let v=Math.min(1,1.85/(i-o),1.65/(s-b)),n=Math.max(-.91-o*v,Math.min(0,.94-i*v)),X=Math.max(-.8-b*v,Math.min(0,.85-s*v));v===1&&!n&&!X||(c.scale.multiplyScalar(v),c.position.x=c.position.x*v+n,c.position.y=c.position.y*v+X,c.updateMatrixWorld())}let z=new ie(.5,.5,1),w=-1;function d({clock:o,angle:i,pan:s,tilt:b,spread:v,travel:n,emphasis:X,kick:W}){let E=Math.max(v*v*(3-2*v),Math.max(...X)*.72),B=Math.sin(.68*o),k=.653*(1-.231*E+.19*n);c.scale.setScalar(k),c.position.set(.069+.04*s,.032+.014*B-.1*n,0),c.rotation.set(-.81-.19*E+b*2.2+.052*Math.sin(.63*o)+.11*Math.sin(i),.075+s*.17,-.49-.4*E+.038*Math.sin(.49*o)+.1*n,"ZXY");for(let D=0;D<4;D++){let q=l[D],L=X[D],Q=1.5-D;q.position.set(-.16*L,.125*L,Q*(.361+.46*E)+L*.12),q.rotation.z=.115+i*(D%2?-1.23:1)+.103*Math.sin(.44*o+D*.27)+E*(D%2?-.53:.5)+L*.34+.083*W,q.material.uniforms.opened.value=E,q.material.uniforms.focus.value=L,q.material.uniforms.over.value=+(D===w)}c.updateMatrixWorld(),y()}function u(o,i,s){p.setFromCamera({x:o,y:i},s);let b=p.intersectObjects(S,!1)[0];return b?b.object.userData.index:null}return queueMicrotask(t),{globe:z,pose:d,pick:u,highlight(o){w=o},dispose(){a.dispose(),S.forEach(o=>o.geometry.dispose())}}}var mt=`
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
`;function st(r){let f=new je(1,1),t=new Ee,c=new K(new me(2,2),new J({uniforms:{...r,exposure:{value:f.texture}},vertexShader:"varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:mt,depthWrite:!1,depthTest:!1}));return c.frustumCulled=!1,t.add(c),{draw(a,l,S){f.setSize(a.domElement.width,a.domElement.height),a.setRenderTarget(f),a.render(l,S);let p=a.info.render.triangles;return a.setRenderTarget(null),a.render(t,S),p},dispose(){c.geometry.dispose(),c.material.dispose(),f.dispose()}}}var vt=`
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
  }`,gt=`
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
  }`;function it(r,f,t){let c=f?1260:3250,a=new Pe(1,1),l=new Re;l.setAttribute("position",a.getAttribute("position"));let S=new Float32Array(4*c);for(let m=0;m<c;m++){let y=t()<.75;S.set([(t()-.5)*(y?35:18),(t()-.5)*(y?1.2:7.4),t()*38,.012+.038*t()+.19*t()**10],m*4)}l.instanceCount=c,l.setAttribute("track",new Ie(S,4));let p=new K(l,new J({uniforms:r,vertexShader:vt,fragmentShader:gt}));return p.frustumCulled=!1,p}function Fe(r){return()=>(r=Math.imul(1664525,r)+1013904223>>>0,r/4294967296)}function nt(){let r=Fe(30645),f=256,t=Uint8Array.from({length:f*f*4},()=>r()*256),c=new Ve(t,f,f);return c.wrapS=c.wrapT=Ne,c.minFilter=c.magFilter=Ye,c.needsUpdate=!0,c}var ct=`
varying vec2 coord;
uniform sampler2D field, mountains;
uniform float clock, eclipse, aspect, px, shore, rotation, incline, opening, approach;
uniform vec2 look;
uniform vec3 globe;
float n(vec2 v){return texture2D(field,v*.00390625).r;}
float fb(vec2 v){
  float t=0.,a=.52;
  for(int i=0;i<6;i++){
    t+=n(v)*a;
    v=mat2(1.37,1.52,-1.52,1.37)*v+37.6; a*=.47;
  }
  return t;
}
float hash(vec2 p){
  vec3 c=fract(vec3(p.xyx)*vec3(.1031,.1030,.0973));
  c+=dot(c,c.yzx+33.33);
  return fract((c.x+c.y)*c.z);
}
float stars(vec2 pt, float scale){
  vec2 cell=floor(pt*scale);
  vec2 uv=fract(pt*scale)-.5;
  float a=hash(cell+34.3);
  vec2 off=vec2(hash(cell),hash(cell+9.))-0.5;
  float r=length(uv-.7*off)/scale;
  float z=hash(cell+163.);
  float size=max(px*.63,.00029+.00075*z*z);
  return (.85+.15*sin(1.42*clock+45.*a))*(.18+.82*z*z)*step(.959,a)*(exp(-r*r/(size*size))+.075*exp(-r/(3.*size)));
}
float bands(float r){
  float b=.30+.7*n(vec2(r*29.,31.));
  b*=.47+.62*n(vec2(262.*r,7.));
  b+=.18*smoothstep(1.36,1.52,r);
  b*=1.-.97*(1.-smoothstep(.017,.025,abs(r-1.82)));
  b*=1.-.92*(1.-smoothstep(.004,.009,abs(r-1.965)));
  b*=1.-.77*(1.-smoothstep(.009,.015,abs(r-1.588)));
  return b*smoothstep(1.15,1.42,r)*(1.-smoothstep(2.037,2.06,r));
}
vec3 disk(vec3 sky, vec2 pos, float rad,float turn){
  float tilt=incline;
  vec2 p=mat2(cos(tilt),-sin(tilt),sin(tilt),cos(tilt))*pos/rad;
  float d=length(p);
  float minor=opening;
  vec3 sun=normalize(vec3(-.83,-.31,-.45-eclipse*3.8));
  vec3 amber=mix(vec3(1.,.555,.284),vec3(.408,.789,1.),eclipse);
  if(d>2.7) return sky;
  float hit=sqrt(max(0.,1.-dot(p,p)));
  vec3 normal=vec3(p,hit);
  float angle=dot(normal,sun);
  float lat=dot(vec3(0.,sqrt(1.-minor*minor),minor),normal);
  float r=length(vec2(p.x,p.y/minor));
  vec3 ringpos=vec3(p,-p.y/minor*sqrt(1.-minor*minor));
  float proj=dot(ringpos,sun);
  float s=length(ringpos-proj*sun);
  float occult=proj<0.?smoothstep(.86,1.015,s):1.;
  float light=clamp(-p.x*.28+.53,.04,1.);
  float bright=pow(max(0.,1.-abs(p.y)*1.1),4.)*(1.-smoothstep(.05,.52,abs(p.x+1.6)));
  float v=bands(r);
  vec3 ice=mix(vec3(.31,.41,.56),vec3(1.,.765,.555),light);
  ice=mix(ice,vec3(.34,.71,1.),eclipse);
  vec3 dust=ice*(occult*(.48+.91*light)+.155)+bright*amber*.42;
  float alpha=clamp(v*1.21,0.,1.);
  vec3 col=sky;
  col+=amber*(.32+.28*eclipse)*exp(-abs(d-1.)*26.)*max(.06,-p.x+.32);
  col+=amber*.19*exp(-abs(d-1.)*4.)*max(0.,.1-p.x);
  if(p.y>=0.)col=mix(col,dust,alpha);
  if(d<1.02){
    float lon=atan(p.x,hit+.0001)+turn;
    vec2 m=vec2(lon*.64+.036*clock,lat);
    vec2 swirl=vec2(fb(m*vec2(8.,18.)),fb(m*vec2(7.,12.)+54.));
    m+=.086*(swirl-.5);
    float ridges=fb(m*vec2(5.,114.));
    float whorls=fb(m*vec2(26.,155.));
    float pattern=.50*ridges+.31*whorls+.19*n(vec2(m.y*20.,25.));
    vec3 rock=mix(vec3(.42,.15,.075),vec3(1.,.84,.63),smoothstep(.19,.79,pattern));
    rock=mix(rock,vec3(.44,.69,.82),eclipse);
    float diff=smoothstep(-.083,.36,angle);
    vec3 body=mix(vec3(.044,.091,.163),vec3(.126,.178,.262),pattern);
    body+=.07*pattern+.05*swirl.y;
    body*=.85+.34*lat;
    body*=1.-.55*eclipse;
    body+=rock*diff*(.35+.83*max(0.,angle))*(1.-eclipse*.80);
    body+=amber*pow(1.-hit,2.45)*(.09+.88*max(0.,angle+.44));
    body+=vec3(.045,.12,.18)*pow(1.-hit,3.);
    body+=amber*exp(-abs(d-1.)*144.)*(.27+1.04*max(0.,angle));
    body+=mix(vec3(.27,.123,.09),vec3(.01,.041,.097),eclipse)*pow(max(0.,-pos.y/rad),2.);
    col=mix(col,body,1.-smoothstep(1.-px/rad,1.+px/rad,d));
  }
  if(p.y<0.)col=mix(col,dust,alpha);
  float edge=abs(d-1.);
  col+=amber*eclipse*(.9*exp(-edge*95.)+.13*exp(-edge*9.));
  vec2 gl=vec2(-.932,-.362);
  float flare=length(p-gl);
  col+=amber*(.24+.5*eclipse)*(.65*exp(-flare*5.)+1.7*exp(-flare*55.));
  return col;
}
void main(){
  float e=eclipse;
  float ar=min(1.,aspect*.99);
  vec2 uv=coord;
  vec2 p=(uv-.5)*vec2(aspect,1.);
  vec2 k=p+look*.009;
  // Sun, ridges and their reflected image share one moving shoreline.
  float h=uv.y-shore;
  vec2 sunpos=vec2(-.087*ar,shore-.452);
  float sun=length((p-sunpos)*vec2(.71,1.))+.52*approach;
  float low=exp(-max(0.,h)*5.6);
  vec3 top=mix(vec3(.016,.037,.086),vec3(.006,.019,.057),e);
  vec3 horizon=mix(vec3(.338,.443,.585),vec3(.07,.248,.368),e);
  vec3 sky=mix(top,horizon,low)+vec3(.038,.074,.105)*exp(-pow(abs(h-.27)*4.,2.));
  vec3 gold=mix(vec3(1.,.48,.182),vec3(.245,.656,.81),e);
  sky+=gold*exp(-sun*4.1)*.75;
  sky+=gold*exp(-sun*12.)*.43;
  float ns=fb(vec2(k.x,k.y-.34*k.x)*vec2(3.,6.));
  float neb=fb(k*vec2(6.,12.)+ns*2.);
  sky+=vec3(.108,.154,.213)*smoothstep(.22,.86,ns*neb*1.8);
  float spark=stars(k,83.)*.57+stars(k+31.,180.)*.29+stars(k-22.,39.)*1.16;
  sky+=spark*vec3(.86,.93,1.)*smoothstep(.06,.51,h);
  float aurora=fb(vec2(k.x*3.+.048*clock,k.y*1.8));
  float auroraY=k.y-.021-.38*aurora;
  sky+=e*vec3(.034,.68,.515)*(.28+.76*n(vec2(k.x*198.+sin(clock*.23),81.)))*exp(-abs(auroraY)*10.)*smoothstep(-.05,.04,auroraY);
  float rad=globe.z;
  vec2 pos=(coord-globe.xy)*vec2(aspect,1.);
  vec3 scene=disk(sky,pos,rad,rotation);
  float drift=.006*clock;
  float cirrus=fb((p+vec2(drift,.0))*vec2(3.,47.)+ns*1.5);
  float clouds=smoothstep(.43,.79,cirrus)*exp(-abs(h-.194)*9.);
  scene=mix(scene,sky*.73+gold*(.18+.61*exp(-sun*3.)),clouds*.8);
  float haze=exp(-max(.0,h)*9.);
  scene=mix(scene,horizon+gold*vec3(1.25,.915,.99)*exp(-sun*2.38),haze);
  float scale=max(mix(.72,1.,ar),aspect/3.35);
  vec2 mount=vec2(.5+(p.x/scale+look.x*.006)/3.5, 1.-max(0.,h)*1.45);
  vec4 mask=texture2D(mountains,clamp(mount,vec2(.0001),vec2(.9999)));
  float depth=mask.r;
  float light=mask.g;
  float snow=mask.b;
  float fog=1.02*pow(depth,2.1)*(.6+.40*exp(-abs(h-.094)*5.7));
  vec3 stone=mix(vec3(.013,.026,.049),vec3(.071,.124,.20),depth)+snow*vec3(.39,.43,.491);
  stone*=1.-e*.48;
  stone+=gold*light*(.69-.43*e);
  vec3 air=horizon*.73+gold*(.15+1.04*exp(-sun*3.4));
  stone=mix(stone,air,fog);
  stone+=gold*.95*exp(-sun*10.)*(.08+depth);
  scene=mix(scene,stone,mask.a);
  scene+=gold*.68*exp(-sun*16.);
  scene+=vec3(1.,.815,.67)*.83*exp(-sun*47.)*(1.-.47*e);
  scene+=gold*.14*exp(-abs(p.y-sunpos.y)*161.)*exp(-abs(p.x-sunpos.x)*3.);
  gl_FragColor=vec4(scene,1.);
}
`;function Be(r,f=!1){let t=new K(new me(2,2),new J({defines:f?{INTERACTIVE_METEOR:1}:{},uniforms:r,transparent:!0,depthWrite:!1,blending:Le,vertexShader:`
      varying vec2 offset;
      varying float strength;
      varying float trail;
      uniform float clock, aspect, portrait, approach;
      uniform vec3 wish;
      void main() {
        #ifdef INTERACTIVE_METEOR
        float t=(clock-wish.z)/1.18;
        #else
        float cycle=(clock+13.34)/14.;
        float t=fract(cycle)*11.;
        #endif
        if(t<0. || t>=1.){
          gl_Position=vec4(2.,2.,2.,1.);
          return;
        }
        #ifdef INTERACTIVE_METEOR
        // Start at the tap. Travel inward so shots near the edge stay visible.
        vec2 dir=normalize(vec2(wish.x>.5 ? 1. : -1.,.62));
        vec2 start=wish.xy;
        strength=1.65*(1.-smoothstep(.22,1.,t))*(1.-approach);
        #else
        float k=fract(.618*floor(cycle));
        strength=smoothstep(0.,.22,t)*(1.-smoothstep(.54,1.,t))*(1.-approach);
        float slope=.48+.38*k;
        vec2 dir=normalize(vec2(-1.,slope));
        vec2 start=mix(vec2(.11+.06*k,.89),vec2(.09,.88),portrait);
        #endif
        float size=min(.37,aspect*.39);
        offset=position.xy*vec2(.295,.06)+vec2(.235,0.);
        trail=.52;
        #ifdef INTERACTIVE_METEOR
        // Keep the head round as the trail unfurls from the point of contact.
        trail=min(.52,.026+t);
        #endif
        vec2 path=dir*(offset.x-t)+vec2(-dir.y,dir.x)*offset.y;
        vec2 point=start+size*path/vec2(aspect,1.);
        gl_Position=vec4(2.*point-1.,.992,1.);
      }`,fragmentShader:`
      varying vec2 offset;
      varying float strength;
      varying float trail;
      void main(){
        float d=length(offset), width=max(.001,fwidth(offset.y)*.74);
        float tail=(1.-smoothstep(.0,trail,offset.x))*smoothstep(-.005,.009,offset.x);
        float light=exp(-d*72.)*.62+1.4*exp(-d*210.);
        light+=tail*(.67*exp(-abs(offset.y)/width)+.10*exp(-abs(offset.y)*90.));
        gl_FragColor=vec4(mix(vec3(1.,.9,.72),vec3(.52,.68,1.),smoothstep(.01,.42,d)),strength*light);
      }`}));return t.frustumCulled=!1,t}function lt(r,f){let t=Fe(74903),c=f?540:1450,a=new Pe(1,0),l=new Re;l.setAttribute("position",a.getAttribute("position"));let S=new Float32Array(4*c);for(let y=0;y<c;y++){let z=t()<.45;S.set([z?1.98+.16*t():1.24+.79*t(),t()*Math.PI*2,(t()-.5)*(z?.2:.095),.0014+.012*t()**6],4*y)}l.setAttribute("orbit",new Ie(S,4)),l.instanceCount=c;let p=new J({uniforms:r,vertexShader:`
      attribute vec4 orbit;
      uniform float phase, clock, kick, approach, eclipse;
      varying vec3 surface;
      varying float sparkle;
      mat2 turn(float t){return mat2(cos(t),sin(t),-sin(t),cos(t));}
      void main(){
        float r=orbit.x;
        float speed=.17*pow(r,-1.5);
        float angle=orbit.y+speed*clock-phase*5.5;
        float seed=orbit.y*85.;
        float wake=sin(r*11.-clock*4.+angle)*kick;
        float h=orbit.z*(1.+1.1*approach+3.5*kick+.8*eclipse)+wake*.061;
        vec3 offset=vec3(cos(angle)*r,h,sin(angle)*r);
        vec3 rock=position*vec3(.74,1.,.57);
        rock*=.94+.28*sin(seed+dot(position,vec3(5.,7.,1.)));
        rock.xy=turn(seed+clock*.24)*rock.xy;
        rock.yz=turn(seed*1.51-clock*.37)*rock.yz;
        float size=orbit.w*(.57+approach*1.95+1.25*kick);
        surface=normalMatrix*rock;
        sparkle=pow(max(0.,cos(seed+2.*clock)),16.);
        gl_Position=projectionMatrix*modelViewMatrix*vec4(offset+rock*size,1.);
      }`,fragmentShader:`
      varying vec3 surface;
      varying float sparkle;
      uniform vec3 sunlight;
      uniform float eclipse;
      void main(){
        vec3 n=normalize(cross(dFdx(surface),dFdy(surface)));
        float side=max(0.,dot(n,sunlight));
        float spec=pow(max(0.,dot(n,normalize(sunlight+vec3(0.,0.,1.)))),9.);
        vec3 tint=mix(vec3(.21,.21,.29),vec3(.065,.09,.18),eclipse);
        tint+=side*vec3(1.23,.83,.51)+(.15+.76*sparkle)*spec;
        gl_FragColor=vec4(tint,1.);
      }`}),m=new K(l,p);return m.frustumCulled=!1,m}var xt=`
  varying vec2 coord;
  void main() {
    coord=uv;
    gl_Position=vec4(position.xy, .9999, 1.);
  }`,yt=`
  varying vec3 local, facing;
  varying float screenY;
  void main(){
    local=position;
    facing=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    screenY=gl_Position.y*.5+.5;
  }`,bt=`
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
`,wt=`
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
  }`,kt=`
  ${bt}
  ${wt}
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
  }`,Mt=[[1,.39,.36],[.3,.78,1],[1,.57,.2],[.67,.52,1]],zt=[[-1.55,.4,.48,.06],[1.29,-.36,.21,.083],[-1.24,.95,-.36,.029],[1.73,-.27,-.45,.036]].map(([r,f,t,c])=>{let a=r*r+t*t,l=.19,S=Math.sqrt((1+f*f/a)*(1-l*l/a)),p=f*l/a;return{u:r,v:f,w:t,r:c,dx:t*S-r*p,dy:l,dz:-r*S-t*p}});function ft(r,f,t,c,a){let l=2,S=()=>{--l||t()},p=new Ue,m=p.load("/assets/images/joel-ridges.webp",S,void 0,c);m.flipY=!1;let y=p.load("/assets/images/atlas-storms.webp",S,void 0,c),z=new Ae,w=new ie,d=new ie,u=nt(),o=[0,0],i=Array.from({length:4},()=>new ie(0,0,-5)),s=0;function b(M,x,I,F){let O=i[(s+3)%4];!F&&(I-O.z<.24||Math.hypot(O.x-M,O.y-x)<.045)||(i[s].set(M,x,I),s=(s+1)%4)}let v=new ie(0,0,-10),n={wish:{value:v},wakes:{value:i},px:{value:1},shore:{value:.288},eclipse:{value:0},kick:{value:0},field:{value:u},sunlight:{value:d},aspect:{value:1},rotation:{value:0},approach:{value:0},travel:{value:0},portrait:{value:0},clock:{value:0},phase:{value:0},drift:{value:o},look:{value:o},incline:{value:.365},opening:{value:.205},globe:{value:w},storms:{value:y},mountains:{value:m}},X=st(n),W=new K(new me(2,2),new J({uniforms:n,vertexShader:xt,fragmentShader:ct,depthWrite:!1}));W.frustumCulled=!1,W.renderOrder=-1;let E=new K(new De(1,96,64),new Ge({colorWrite:!1})),B=lt(n,f);z.add(E,B);let k=new ie,D=it(n,f,Fe(907));r.add(D,W,Be(n),Be(n,!0),z);let q=[],L=Mt.map((M,x)=>{let I={value:0},F=p.load(a[x],()=>{I.value=1});q.push(F);let O=new K(new De(1,48,32),new J({uniforms:{...n,tint:{value:M},focus:{value:0},phase:{value:x*.23},miniature:{value:F},loaded:I},vertexShader:yt,fragmentShader:kt}));return O.rotation.z=x*.98-.36,r.add(O),O});function Q({aspect:M,angle:x,tilt:I,spread:F,emphasis:O,travel:A,clock:j,height:G,pan:Y,eclipse:P=0,kick:ee=0}){let R=M<=.95,_=Math.min(1,M*.99),ge=Math.min(.224,.299*M);n.kick.value=ee;let ue=P*P*(3-2*P);n.eclipse.value=ue;let T=F*F*(3-2*F);D.visible=T>.13;let ne=ge*(1+T*1.94+A*.17),$=.5+(.066*_-Y*.018)/M+T*(R?.12:.2),xe=.627+I*.305+T*.318-A*.036;n.shore.value=.288-.78*T-.066*A,n.rotation.value=x,w.set($,xe,ne),o[0]=Y,o[1]=-I*16.95,n.approach.value=T,n.travel.value=A,n.aspect.value=M,n.portrait.value=Number(R),n.clock.value=j,n.phase.value=-x/6.283-j*.0028,n.px.value=1/G,z.scale.setScalar(ne*2),z.position.set(($*2-1)*M,2*xe-1,0);let ye=.365+.02*o[1]+.021*Math.sin(j*.127)+.088*Math.sin(x*.77)-T*.7-A*.16,re=.205+.04*o[1]-.032*Math.sin(j*.089)+.081*Math.sin(x)+T*.31;n.incline.value=ye,n.opening.value=re,z.rotation.set(Math.asin(re),0,ye,"ZXY"),d.set(-.83,-.31,-.45-ue*3.8).normalize(),L.forEach((V,H)=>{let{u:pe,v:ze,w:Se,r:Z,dx:be,dy:Ce,dz:Te}=zt[H],ae=O[H],we=x*(.26+.09*H)+j*(.013+H*.003),de=Math.cos(we),e=Math.sin(we),h=pe*de+be*e,g=Se*de+Te*e,C=ze*de+Ce*e;V.position.set(h*ne*2,C*ne*2,g*ne*2).add(z.position);let te=ae*(1-ae),ce=R?-.49:-.556;V.position.lerp(k.set(ce*M,R?.14:.22,3.2),ae),V.position.y+=.48*te;let le=R?Math.min(.224,.41*M):Math.min(.292,.238*M);V.scale.setScalar(2*ne*Z*(1-ae)+ae*le),V.material.uniforms.focus.value=ae,V.material.uniforms.phase.value=.21*H+n.phase.value-.09*ae})}function N(M,x){let I=x/2;return L.map((F,O)=>{let A=M/2+F.position.x*I,j=x/2-F.position.y*I,G=F.scale.x*I,Y=A-M*w.x,P=j-x*(1-w.y),R=F.position.z*I>=Math.sqrt(Math.max(0,(w.z*x)**2-Y*Y-P*P))||Y*Y+P*P>(w.z*x)**2;return{index:O,x:A,y:j,radius:G,visible:R&&A>=0&&A<=M&&j>=0&&j<=x}})}return{castStar(M,x,I){v.set(M,x,I)},lastStar:()=>v.z,pose:Q,globe:w,targets:N,touchWater:b,draw:X.draw,iceCount:D.geometry.instanceCount,fragments:B.geometry.instanceCount,dispose(){X.dispose(),q.forEach(M=>M.dispose()),y.dispose(),m.dispose(),u.dispose()}}}var ve=(r,f,t)=>Math.min(t,Math.max(f,r));function Ot(r,{onReady:f,onUnavailable:t,onAim:c,onActivate:a,onToggle:l,previews:S}={}){let p=r.dataset.view!=="eclipse",m;try{m=new Xe({canvas:r,alpha:p,antialias:!0,powerPreference:"low-power"})}catch(e){return t?.(e),null}let y=matchMedia("(max-width: 700px)").matches,z=new Ee,w=new Oe(-1,1,1,-1,.1,20);w.position.z=8;let d=new AbortController,u={signal:d.signal},o=!1,i=!1,s=!0,b=!1,v=!1,n=0,X=0,W=0,E=0,B=0,k=null,D=0,q=0,L=0,Q=0,N=0,M=0,x=0,I=-1,F=0,O=0,A=0,j=0,G=0,Y=!1,P=[0,0,0,0],ee=!1,R=0,_=0,ge=1,ue=!1,T=(p?at:ft)(z,y,()=>{ee=!0,$(),re()},()=>{o||t?.(new Error("Horizon textures unavailable"))},S),ne=!1;m.debug.onShaderError=(e,h,g,C)=>{console.error("Atlas horizon",e.getProgramInfoLog(h),e.getShaderInfoLog(g),e.getShaderInfoLog(C)),ne=!0};function $(){if(!(o||i||!ee||!R||!_)){if(T.pose({aspect:R/_,angle:N,tilt:M,pan:L,spread:x,travel:F,emphasis:P,clock:B,pixelRatio:ge,height:r.height,eclipse:A,kick:G,cameraMode:Y}),T.draw?n=T.draw(m,z,w):(m.render(z,w),n=m.info.render.triangles),ue=!1,ne){t?.(new Error("Horizon shader failed"));return}pe&&!k&&!b&&(p?v:H>=0)&&Z(be(pe)),X++,X===1&&m.info.render.triangles>0&&f?.()}}function xe(){if(o||i)return;let e=r.getBoundingClientRect(),h=Math.round(e.width),g=Math.round(e.height);if(!h||!g)return;let C=Math.min(p?Math.max(1.45,devicePixelRatio):devicePixelRatio||1,2,Math.sqrt((h<=700?115e4:212e4)/(h*g)));R===h&&_===g&&C===ge||(Z(null),R=h,_=g,ge=C,w.right=h/g,w.left=-w.right,w.updateProjectionMatrix(),m.setPixelRatio(C),m.setSize(h,g,!1),$())}function ye(e){if(W=0,o||i||b||!s||document.hidden)return;let h=k||G>.025||Math.abs(x-Number(v))>.001||A!==Number(j)||P.some((g,C)=>Math.abs(g-+(C===I))>.01);if(e-E>=1e3/(h?60:40)-1){let g=ve((e-E)/1e3,0,.085);E=e,B+=g;let C=1-Math.exp(-g*6.5);L+=(D-L)*C;let te=Q+L*.1-N;N+=te*C;let ce=Math.min(1,Math.max(0,Math.abs(te)-.031)*2.8);G+=(ce-G)*(1-Math.exp(-g*(ce>G?14:3.2))),A+=ve(j-A,-g/2.3,g/2.3),M+=(q*(p?.097:.059)-M)*C;let le=Number(v)-x;x+=p?le*(1-Math.exp(-g*4.6)):ve(le,-g/3.1,g/3.8),F+=(O-F)*C,P.forEach((se,he)=>{P[he]+=((he===I?1:0)-se)*C}),$()}o||(W=requestAnimationFrame(ye))}function re(){cancelAnimationFrame(W),W=0,E=performance.now(),ee&&s&&!document.hidden&&!b&&!i&&!o&&(W=requestAnimationFrame(ye))}function V(){!b||i||o||(A=Number(j),G=0,N=Q,x=v?1:0,M=0,P.forEach((e,h)=>{P[h]=h===I?1:0}),s?$():ue=!0)}let H=-1,pe,ze,Se;function Z(e){if(!e&&H===-1||p&&e&&e.index===H&&e.x===ze&&e.y===Se)return;ze=e?.x,Se=e?.y;let h=H;H=e?.index??-1,T.highlight?.(H),p&&b&&h!==H&&s&&$(),r.toggleAttribute("data-pointing",H>=0),c(e)}function be(e){let h=r.getBoundingClientRect(),g=e.clientX-h.left,C=e.clientY-h.top;if(Y)return null;if(p){if(!v)return null;let se=T.pick(g/R*2-1,1-C/_*2,w);return se==null?null:{index:se,x:g,y:C,radius:0}}let te=e.pointerType==="touch"?23:16,ce=1/0,le;for(let se of T.targets(R,_)){if(!se.visible)continue;let he=Math.hypot(se.x-g,se.y-C);he<Math.max(te,se.radius+5)&&he<ce&&(ce=he,le=se)}return le}function Ce(e){let h=r.getBoundingClientRect();if(p){let ce=e.clientX-h.left,le=e.clientY-h.top;return Math.hypot(ce-R/2,le-_/2)<Math.min(R,_)*.4}let{x:g,y:C,z:te}=T.globe;return Math.hypot(e.clientX-h.left-R*g,e.clientY-h.top-_*(1-C))<=te*_}function Te(e){if(!k||e.pointerId!==k.id)return;let h=!k.engaged&&e.type==="pointerup"&&Math.hypot(e.clientX-k.x,e.clientY-k.y)<=7;pe=null;let g=k.target;if(r.hasPointerCapture(k.id)&&r.releasePointerCapture(k.id),k=null,delete r.dataset.turning,h&&g)Z(null),a(g,e);else if(h&&!Y&&Ce(e))l();else if(h&&!p&&!b&&!Y&&!v&&x<.05){let C=r.getBoundingClientRect(),te=1-(e.clientY-C.top)/C.height;te>.4?T.castStar((e.clientX-C.left)/C.width,te,B):V()}else V()}function ae(e,h){if(p||b||x>.08)return;let g=r.getBoundingClientRect(),C=1-(e.clientY-g.top)/g.height;C<.29&&T.touchWater((e.clientX-g.left)/g.width,C,B,h)}r.addEventListener("pointerdown",e=>{!e.isPrimary||e.button!==0||i||!ee||(ae(e,!0),k={id:e.pointerId,x:e.clientX,y:e.clientY,start:Q,engaged:!1,target:be(e)})},u),r.addEventListener("pointermove",e=>{if(e.isPrimary){if(ae(e,!1),k&&e.pointerId===k.id){let h=e.clientX-k.x,g=e.clientY-k.y;!k.engaged&&Math.abs(h)>5&&Math.abs(h)>Math.abs(g)&&(k.engaged=!0,Z(null),r.setPointerCapture(k.id),r.dataset.turning=""),k.engaged&&(Q=k.start+h/Math.max(220,R*.56)*4,V())}else if(e.pointerType==="mouse"){pe=e,(!p||b)&&Z(be(e)),p||r.toggleAttribute("data-planet",Ce(e));let h=r.getBoundingClientRect();D=ve((e.clientX-h.left)/R*2-1,-1,1),q=ve((e.clientY-h.top)/_*2-1,-1,1)}}},u),r.addEventListener("pointerleave",e=>{pe=null,delete r.dataset.planet,D=q=0,Z(null),k&&!k.engaged&&Te(e)},u);for(let e of["pointerup","pointercancel","lostpointercapture"])r.addEventListener(e,Te,u);r.addEventListener("webglcontextlost",e=>{e.preventDefault(),i=!0,re(),t?.(new Error("The horizon's graphics context was lost."))},u),document.addEventListener("visibilitychange",re,u);let we=new ResizeObserver(xe);we.observe(r);let de=new IntersectionObserver(e=>{s=e[e.length-1].isIntersecting,s&&ue&&b&&$(),re()});return de.observe(r),xe(),re(),{setPaused(e){e&&Z(null),b=!!e,re()},setCameraMode(e){Y=e,Z(null),b&&$()},capture(){return $(),r},setEclipse(e,h=!1){j=e,h&&(A=Number(e)),V()},setExpanded(e){Z(null),v=!!e,V()},setTravel(e){Number.isFinite(e)&&(O=ve(e,0,1))},setPreview(e){Z(null),!(!Number.isInteger(e)||e<-1||e>=P.length||I===e)&&(I=e,V())},skyEffect(e){p||b||Y||v||x>.05||(e==="s"&&T.castStar(.18,.853,B),e==="w"&&T.touchWater(.45,.175,B,!0))},turn(e){Q+=Math.sign(e)*Math.PI/9,V()},renderStill(){let e=[N,M,x,F,B,L,A,G],h=P.slice();return N=M=x=F=B=L=A=G=0,P.fill(0),$(),[N,M,x,F,B,L,A,G]=e,P.splice(0,P.length,...h),r},stats:()=>({frames:X,angle:N,spread:x,travel:F,eclipse:A,kick:G,meteor:B-T.lastStar?.()<1.18,fragments:T.fragments,iceCount:T.iceCount,selectedPart:I,expanded:v,paused:b,visible:s,width:r.width,height:r.height,triangles:n,parts:p?4:0,moons:p?0:4,targets:T.targets?.(R,_)||[],focus:Math.max(...P),center:[T.globe.x,1-T.globe.y]}),dispose(){o||(Z(null),o=!0,re(),d.abort(),we.disconnect(),de.disconnect(),z.traverse(e=>{e.geometry?.dispose(),e.material?.dispose()}),T.dispose(),m.dispose(),i||m.forceContextLoss())}}}export{Ot as mountAtlasRelief};
