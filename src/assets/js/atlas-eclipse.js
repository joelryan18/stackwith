import {
  AdditiveBlending, DataTexture, IcosahedronGeometry, InstancedBufferAttribute,
  InstancedBufferGeometry, LinearFilter, Mesh, PlaneGeometry, RepeatWrapping, ShaderMaterial
} from "three";

export function randomSequence(seed) {
  return () => {
    seed = (Math.imul(1664525, seed) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

export function skyNoise() {
  // A stable shared noise tile for clouds, ring bands and capillary waves.
  const random = randomSequence(30645);
  const size = 256;
  const data = Uint8Array.from({ length: size*size*4 }, () => random()*256);
  const texture = new DataTexture(data, size, size);
  texture.wrapS = texture.wrapT = RepeatWrapping;
  texture.minFilter = texture.magFilter = LinearFilter;
  texture.needsUpdate = true;
  return texture;
}

// The ray/sphere surface, tilted annulus and horizon use display space.
// The local terrain texture stores depth, illumination, snow and coverage.
export const skyShader = `
varying vec2 coord;
uniform sampler2D field, mountains;
uniform float clock, eclipse, aspect, px, shore, rotation, incline, opening, approach, voyage;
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
  vec2 k=p+look*.018+vec2(.034,.11)*voyage;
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
  // Silicate dust in the upper atmosphere, with a cooler emission band.
  vec2 path=k*mat2(.91,.415,-.415,.91);
  float milky=fb(path*vec2(5.,16.)+ns*2.5+vec2(.003*clock,0.));
  float cloud=exp(-abs(path.y-.20-.077*ns-.108*voyage)*6.);
  float dust=smoothstep(.21,.74,milky)*cloud;
  sky+=mix(vec3(.37,.205,.136),vec3(.052,.322,.436),e)*dust*(.63+neb);
  sky+=spark*dust*vec3(.9,.88,.9);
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
`;

// A brief streak in the gap above the inner moons. Keep all of the tail
// shading on a small plane and clip it completely between passes.
export function makeMeteor(uniforms, interactive=false) {
  const meteor = new Mesh(new PlaneGeometry(2,2), new ShaderMaterial({
    defines: interactive ? { INTERACTIVE_METEOR: 1 } : {},
    uniforms, transparent: true, depthWrite: false, blending: AdditiveBlending,
    vertexShader: `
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
      }`,
    fragmentShader: `
      varying vec2 offset;
      varying float strength;
      varying float trail;
      void main(){
        float d=length(offset), width=max(.001,fwidth(offset.y)*.74);
        float tail=(1.-smoothstep(.0,trail,offset.x))*smoothstep(-.005,.009,offset.x);
        float light=exp(-d*72.)*.62+1.4*exp(-d*210.);
        light+=tail*(.67*exp(-abs(offset.y)/width)+.10*exp(-abs(offset.y)*90.));
        gl_FragColor=vec4(mix(vec3(1.,.9,.72),vec3(.52,.68,1.),smoothstep(.01,.42,d)),strength*light);
      }`
  }));
  meteor.frustumCulled=false;
  return meteor;
}

// Individual icy fragments share one draw call. Their semimajor axis sets
// both angular velocity and the delay before a drag wave travels through them.
export function ringFragments(uniforms, compact) {
  const random = randomSequence(74903);
  const count = compact ? 540 : 1450;
  const base = new IcosahedronGeometry(1,0);
  const geometry = new InstancedBufferGeometry();
  geometry.setAttribute("position", base.getAttribute("position"));
  const orbits = new Float32Array(4*count);
  for (let i=0; i<count; i++) {
    const edge = random() < .45;
    orbits.set([
      edge ? 1.98 + .16*random() : 1.24 + .79*random(),
      random()*Math.PI*2,
      (random()-.5)*(edge ? .20 : .095),
      .0014 + .012*random()**6
    ],4*i);
  }
  geometry.setAttribute("orbit",new InstancedBufferAttribute(orbits,4));
  geometry.instanceCount=count;
  const material = new ShaderMaterial({
    uniforms,
    vertexShader: `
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
      }`,
    fragmentShader: `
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
      }`
  });
  const mesh = new Mesh(geometry,material);
  mesh.frustumCulled=false;
  return mesh;
}
