/* All scene distances are in planet radii. The ring, moon paths and surface
   share a tilted equatorial frame. The camera sees the positive Z hemisphere.
   These shaders work in display space to match the colours in the valley. */
import {
  Group, Mesh, MeshBasicMaterial, PlaneGeometry,
  ShaderMaterial, SphereGeometry, TextureLoader, Vector3
} from "three";
import { lakePass } from "./atlas-lake.js";
import { iceBelt } from "./atlas-passage.js";
import { randomSequence, makeMeteor, ringFragments, skyNoise, skyShader } from "./atlas-eclipse.js";

const planeVertex = `
  varying vec2 coord;
  void main() {
    coord=uv;
    gl_Position=vec4(position.xy, .9999, 1.);
  }`;
const surfaceVertex = `
  varying vec3 local, facing;
  varying float screenY;
  void main(){
    local=position;
    facing=normalMatrix*normal;
    gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);
    screenY=gl_Position.y*.5+.5;
  }`;
const atmosphere = `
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
`;

const weather = `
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
  }`;

const moonShader = `
  ${atmosphere}
  ${weather}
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
  }`;

// The four colour families also identify each destination on the cover.
const moonColours=[[1.,.39,.36],[.30,.78,1.],[1.,.57,.20],[.67,.52,1.]];
const satellites=[
  [-1.55,.40,.48,.060], [1.29,-.36,.21,.083],
  [-1.24,.95,-.36,.029], [1.73,-.27,-.45,.036]
].map(([u,v,w,r]) => {
  // An orthogonal tangent with the same length keeps each orbit circular.
  // Limit its rise so the moons clear the navigation on their near pass.
  const h2=u*u+w*w, rise=.19;
  const speed=Math.sqrt((1+v*v/h2)*(1-rise*rise/h2));
  const slope=v*rise/h2;
  return { u,v,w,r, dx:w*speed-u*slope, dy:rise, dz:-u*speed-w*slope };
});

export function makeHorizon(scene, compact, ready, failed, previews) {
  let pending=2;
  const loaded=() => { if (!--pending) ready(); };
  const loader=new TextureLoader();
  const mountains=loader.load("/assets/images/joel-ridges.webp",loaded,undefined,failed);
  mountains.flipY=false;
  const storms=loader.load("/assets/images/atlas-storms.webp",loaded,undefined,failed);
  const equator=new Group();
  const globe=new Vector3();
  const sunlight=new Vector3();
  const field=skyNoise();
  const drift=[0,0];
  const wakes=Array.from({length:4},()=>new Vector3(0,0,-5));
  let nextWake=0;
  function touchWater(x,y,now,press) {
    const last=wakes[(nextWake+3)%4];
    if(!press && (now-last.z<.24 || Math.hypot(last.x-x,last.y-y)<.045)) return;
    wakes[nextWake].set(x,y,now);
    nextWake=(nextWake+1)%4;
  }
  const wish=new Vector3(0,0,-10);
  const uniforms={
    voyage:{value:0}, wish:{value:wish},
    wakes:{value:wakes}, px:{value:1}, shore:{value:.288},
    eclipse:{value:0}, kick:{value:0}, field:{value:field}, sunlight:{value:sunlight},
    aspect:{value:1}, rotation:{value:0}, approach:{value:0}, travel:{value:0},
    portrait:{value:0}, clock:{value:0}, phase:{value:0}, drift:{value:drift}, look:{value:drift},
    incline:{value:.365}, opening:{value:.205}, globe:{value:globe},
    storms:{value:storms}, mountains:{value:mountains}
  };
  const lens=lakePass(uniforms);
  const sky=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms,vertexShader:planeVertex,fragmentShader:skyShader,depthWrite:false
  }));
  sky.frustumCulled=false;
  sky.renderOrder=-1;
  // A colourless sphere writes the depth of the analytic planet. Satellites
  // and individual ice fragments can then pass behind it without a halo.
  const sphere=new Mesh(new SphereGeometry(1,96,64),new MeshBasicMaterial({colorWrite:false}));
  const fragments=ringFragments(uniforms,compact);
  equator.add(sphere,fragments);
  const focusTarget=new Vector3();
  const ice=iceBelt(uniforms,compact,randomSequence(907));
  scene.add(ice,sky,makeMeteor(uniforms),makeMeteor(uniforms,true),equator);
  const miniatures=[];
  const moons=moonColours.map((tint,i)=>{
    const loaded={value:0};
    const miniature=loader.load(previews[i],()=>{loaded.value=1;});
    miniatures.push(miniature);
    const moon=new Mesh(new SphereGeometry(1,48,32),new ShaderMaterial({
      uniforms:{...uniforms,tint:{value:tint},focus:{value:0},phase:{value:i*.23},
        miniature:{value:miniature},loaded},
      vertexShader:surfaceVertex,fragmentShader:moonShader
    }));
    moon.rotation.z=i*.98-.36;
    scene.add(moon);
    return moon;
  });
  function pose({route=0,aspect,angle,tilt,spread,emphasis,travel,clock,height,pan,eclipse=0,kick=0}){
    const portrait=aspect<=.95;
    const ar=Math.min(1,aspect*.99);
    const size=Math.min(.241,.304*aspect);
    const smooth=v=>{const u=Math.max(0,Math.min(1,v));return u*u*(3-2*u);};
    const orbit=smooth((route-4)/.44);
    const profile=smooth((route-4.9)/1.1);
    const journal=smooth(route-6);
    const home=smooth(route-7);
    const space=orbit-home;
    uniforms.voyage.value=route;
    uniforms.kick.value=kick;
    const transit=eclipse*eclipse*(3-2*eclipse)*(1-space)+space*(.25+.68*profile-.84*journal);
    uniforms.eclipse.value=transit;
    const zoom=spread*spread*(3-2*spread);
    ice.visible=zoom>.13;
    const radius=size*(1+zoom*1.76+travel*.17 + orbit*2.12 - profile*.66 + journal*1.37 - home*2.83);
    const x=.5+(.066*ar-pan*.027)/aspect+zoom*(portrait?.12:.20)
      + (portrait?.15:.34)*orbit - (portrait?.19:.19)*profile + .37*journal - (portrait?.33:.27)*home;
    const y=.627+tilt*.38+zoom*.318-travel*.036+.15*orbit-.28*profile-.45*journal+.61*home;
    uniforms.shore.value=.288-.78*zoom-.066*travel-.98*space-.12*home;
    uniforms.rotation.value=angle+route*.78;
    globe.set(x,y,radius);
    drift[0]=pan;
    drift[1]=-tilt*16.95;
    uniforms.approach.value=zoom;
    uniforms.travel.value=travel;
    uniforms.aspect.value=aspect;
    uniforms.portrait.value=Number(portrait);
    uniforms.clock.value=clock;
    uniforms.phase.value=-angle/6.283-clock*.0028;
    uniforms.px.value=1/height;
    equator.scale.setScalar(radius*2);
    equator.position.set((x*2-1)*aspect,2*y-1,0);
    const incline=.365+.02*drift[1]+.021*Math.sin(clock*.127)+.088*Math.sin(angle*.77)-zoom*.70-travel*.16 - .83*orbit+1.12*profile-1.18*journal+1.14*home;
    const opening=.205+.04*drift[1]-.032*Math.sin(clock*.089)+.081*Math.sin(angle)+zoom*.31;
    uniforms.incline.value=incline;
    uniforms.opening.value=opening;
    equator.rotation.set(Math.asin(opening),0,incline,"ZXY");
    sunlight.set(-.83,-.31,-.45-transit*3.8).normalize();
    moons.forEach((moon,i)=>{
      moon.visible=route<1;
      const {u,v,w,r,dx,dy,dz}=satellites[i];
      const focus=emphasis[i];
      const a=angle*(.26+.09*i)+clock*(.013+i*.003);
      // Rotate each starting vector in its own inclined orbital plane.
      const c=Math.cos(a), s=Math.sin(a);
      const mx=u*c+dx*s;
      const mz=w*c+dz*s;
      const my=v*c+dy*s;
      moon.position.set(mx*radius*2,my*radius*2,mz*radius*2).add(equator.position);
      // A selected moon leaves its orbit for a foreground pass.
      const arc=focus*(1.-focus);
      const fx=portrait ? -.49 : -.556;
      moon.position.lerp(focusTarget.set(fx*aspect,portrait ? .14 : .22,3.2),focus);
      moon.position.y+=.48*arc;
      const diameter=portrait ? Math.min(.224,.41*aspect) : Math.min(.292,.238*aspect);
      moon.scale.setScalar(2*radius*r*(1-focus)+focus*diameter);
      moon.material.uniforms.focus.value=focus;
      moon.material.uniforms.phase.value=.21*i+uniforms.phase.value-.09*focus;
    });
  }
  // Project the sphere centres into the canvas and reject moons on the
  // far side of the planet. Hit testing uses CSS pixels, independently of DPR.
  function targets(width,height) {
    const unit=height/2;
    return moons.map((moon,index)=>{
      const x=width/2+moon.position.x*unit;
      const y=height/2-moon.position.y*unit;
      const radius=moon.scale.x*unit;
      const dx=x-width*globe.x, dy=y-height*(1-globe.y);
      const facing=moon.position.z*unit;
      const visible=facing>=Math.sqrt(Math.max(0,(globe.z*height)**2-dx*dx-dy*dy)) || dx*dx+dy*dy>(globe.z*height)**2;
      return {index, x, y, radius, visible:visible && x>=0 && x<=width && y>=0 && y<=height};
    });
  }
  return {
    castStar(x,y,now){wish.set(x,y,now);},
    lastStar:()=>wish.z,
    pose, globe, targets, touchWater, draw:lens.draw, iceCount: ice.geometry.instanceCount, fragments: fragments.geometry.instanceCount,
    dispose() {
      lens.dispose();
      miniatures.forEach(texture=>texture.dispose());
      storms.dispose();
      mountains.dispose();
      field.dispose();
    }
  };
}
