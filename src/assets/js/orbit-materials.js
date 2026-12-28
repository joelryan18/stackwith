import * as THREE from 'three';

export const noiseGLSL = `
  float oHash(vec3 p){p=fract(p*.1031);p+=dot(p,p.yzx+33.33);return fract((p.x+p.y)*p.z);}
  float oNoise(vec3 p){vec3 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);
    return mix(mix(mix(oHash(i),oHash(i+vec3(1,0,0)),f.x),mix(oHash(i+vec3(0,1,0)),oHash(i+vec3(1,1,0)),f.x),f.y),
      mix(mix(oHash(i+vec3(0,0,1)),oHash(i+vec3(1,0,1)),f.x),mix(oHash(i+vec3(0,1,1)),oHash(i+vec3(1,1,1)),f.x),f.y),f.z);}
  float oFbm(vec3 p){return .57*oNoise(p)+.28*oNoise(p*2.03+7.1)+.15*oNoise(p*4.17+13.7);}
`;

const bumpGLSL = (height, strength) => `
  vec3 oq0=dFdx(-vViewPosition),oq1=dFdy(-vViewPosition);
  vec3 os=cross(oq1,normal),ot=cross(normal,oq0);float od=dot(oq0,os);
  vec3 og=(dFdx(${height})*os+dFdy(${height})*ot)*sign(od);
  normal=normalize(max(abs(od),.00000001)*normal-${strength}*og);
`;

export function fabricMaterial(options = {}) {
  const pressureSuit = Boolean(options.map);
  const material = new THREE.MeshPhysicalMaterial({ color: 0xe7e8e3, roughness: .87, metalness: .015,
    sheen: .31, sheenColor: new THREE.Color(0xc0cfdb), sheenRoughness: .86, envMapIntensity: .3, ...options });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vFabric;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vFabric=transformed;`);
    shader.fragmentShader = `varying vec3 vFabric;\n${noiseGLSL}\n` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 weaveP=vFabric*780.;
      float weave=sin(weaveP.x+weaveP.z*.6)*sin(weaveP.y);
      float weaveAA=1.-smoothstep(.6,2.2,max(length(dFdx(weaveP)),length(dFdy(weaveP))));
      float threads=weave*weaveAA;
      float clothGrain=oNoise(vFabric*115.);
      float clothHeight=clothGrain*.6+threads*.16;
      float seamWear=oNoise(vFabric*vec3(31.,11.,29.));
      diffuseColor.rgb*=.92+clothGrain*.11+threads*.023;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.83,.83,.79),
        smoothstep(.4,.9,-vFabric.y)*seamWear*.16);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${bumpGLSL('clothHeight', '.00065')}`);
  };
  material.customProgramCacheKey = () => `orbit-pressure-fabric-v3-${pressureSuit ? 1 : 0}`;
  return material;
}

export function rockMaterial(options = {}) {
  const material = new THREE.MeshStandardMaterial({ color: 0x737c82, roughness: .94, metalness: .035,
    envMapIntensity: .12, ...options });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vStrata;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 strataPosition=vec4(position,1.);
      #ifdef USE_INSTANCING
        strataPosition=instanceMatrix*strataPosition;
      #endif
      vStrata=strataPosition.xyz;`);
    shader.fragmentShader = `varying vec3 vStrata;\n${noiseGLSL}\n` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <color_fragment>', `#include <color_fragment>
      vec3 q=vStrata;
      float rockSlope=1.-abs(normalize(cross(dFdx(q),dFdy(q))).y);
      float mineral=oFbm(q*vec3(3.7,1.2,4.1));
      float warp=oNoise(q*vec3(.5,1.6,.45));
      vec3 laminaP=vec3((q.z+q.x*.48)*18.+warp*3.4,q.y*1.6,q.x*.64);
      float laminaAA=1.-smoothstep(.7,2.2,max(length(dFdx(laminaP)),length(dFdy(laminaP))));
      float beds=oNoise(laminaP);
      float fineBeds=oNoise(laminaP*vec3(3.7,.65,.7)+7.)*laminaAA;
      float fractures=pow(1.-abs(oNoise(q*vec3(1.7,.48,2.6)+warp*.7)*2.-1.),12.);
      vec3 gritP=q*86.;
      float gritAA=1.-smoothstep(.8,3.,max(length(dFdx(gritP)),length(dFdy(gritP))));
      float grit=mix(.5,oNoise(gritP),gritAA);
      float rockHeight=mineral*.28+(beds*.27+fineBeds*.11)*(.18+rockSlope*.82)+grit*.065-fractures*.12;
      // ORBIT_REGOLITH_RELIEF
      diffuseColor.rgb*=.59+mineral*.38+beds*.11+grit*.1;
      diffuseColor.rgb=mix(diffuseColor.rgb,diffuseColor.rgb*vec3(.54,.59,.62),fractures*.33);
      float mineralSeam=smoothstep(.76,.88,beds)*rockSlope;
      diffuseColor.rgb+=vec3(.024,.03,.033)*mineralSeam;`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${bumpGLSL('rockHeight', 'mix(.033,.11,rockSlope)')}`);
  };
  material.customProgramCacheKey = () => 'orbit-eroded-basalt-v3';
  return material;
}

// Regolith keeps the rock's large strata but adds shallow impact bowls and
// raised rims at the scale of the explorer's boots. Derivatives filter the
// detail as it recedes, so the fine ground does not sparkle in motion.
export function regolithMaterial(options = {}) {
  const material = rockMaterial({ roughness: .97, ...options });
  const rockShader = material.onBeforeCompile;
  material.onBeforeCompile = shader => {
    rockShader(shader);
    shader.fragmentShader = shader.fragmentShader.replace('#include <common>', `#include <common>
      float regolithCraters(vec2 p){
        vec2 cell=floor(p),local=fract(p);float relief=0.;
        for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){
          vec2 neighbor=vec2(float(x),float(y));
          float seed=oHash(vec3(cell+neighbor,19.));
          vec2 center=neighbor+vec2(oHash(vec3(cell+neighbor,7.)),oHash(vec3(cell+neighbor,31.)));
          float radius=.11+seed*.23;
          float r=length(local-center)/radius;
          float rimDistance=(r-.94)*8.;
          float rim=exp(-rimDistance*rimDistance)*.24;
          float bowl=exp(-r*r*3.9)*.33;
          relief+=(rim-bowl)*smoothstep(.24,.57,seed);
        }
        return relief;
      }`);
    shader.fragmentShader = shader.fragmentShader.replace(
      '// ORBIT_REGOLITH_RELIEF',
      `
        vec2 regolithP=q.xz*2.6;
        float regolithAA=1.-smoothstep(.15,.75,max(length(dFdx(regolithP)),length(dFdy(regolithP))));
        float craters=regolithCraters(regolithP)*regolithAA*(1.-smoothstep(.15,.55,rockSlope));
        float dustLanes=oNoise(vec3(q.x*.7+q.z*.18,2.,q.z*9.));
        rockHeight+=craters*.72+dustLanes*.035;
        diffuseColor.rgb*=1.+craters*.28;`);
  };
  material.customProgramCacheKey = () => 'orbit-regolith-impact-bowls-v2';
  return material;
}

export function machinedMaterial(options = {}) {
  const material = new THREE.MeshStandardMaterial({ color: 0x737c87, metalness: .87, roughness: .33,
    envMapIntensity: .72, ...options });
  material.onBeforeCompile = shader => {
    shader.vertexShader = 'varying vec3 vMetal;\n' + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>
      vec4 metalPosition=vec4(position,1.);
      #ifdef USE_INSTANCING
        metalPosition=instanceMatrix*metalPosition;
      #endif
      vMetal=metalPosition.xyz;`);
    shader.fragmentShader = `varying vec3 vMetal;\n${noiseGLSL}\n` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace('#include <roughnessmap_fragment>', `#include <roughnessmap_fragment>
      vec3 brushP=vMetal*vec3(310.,4.,180.);
      float brushAA=1.-smoothstep(.5,2.1,max(length(dFdx(brushP)),length(dFdy(brushP))));
      float brushed=mix(.5,oNoise(brushP),brushAA);
      float machining=oFbm(vMetal*vec3(7.,15.,4.));
      float machiningHeight=brushed*.15+machining*.045;
      roughnessFactor=clamp(roughnessFactor+(brushed-.5)*.14+(machining-.5)*.1,.17,1.);`);
    shader.fragmentShader = shader.fragmentShader.replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
      ${bumpGLSL('machiningHeight', '.0008')}`);
  };
  material.customProgramCacheKey = () => 'orbit-machined-alloy-v3';
  return material;
}

// A small original reflection world puts an actual blue planet and a solar
// source in the helmet instead of indoor studio-window reflections.
export function makeReflectionWorld(day, clouds) {
  const scene = new THREE.Scene(); scene.background = new THREE.Color(0x060b12);
  const planet = new THREE.Mesh(new THREE.SphereGeometry(8.4, 64, 48), new THREE.ShaderMaterial({
    uniforms: { dayMap: { value: day }, cloudMap: { value: clouds } },
    vertexShader: `varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vUv=uv;vNormal=mat3(modelMatrix)*normal;vWorld=(modelMatrix*vec4(position,1.)).xyz;
        gl_Position=projectionMatrix*viewMatrix*vec4(vWorld,1.);}`,
    fragmentShader: `uniform sampler2D dayMap;uniform sampler2D cloudMap;varying vec2 vUv;varying vec3 vNormal;varying vec3 vWorld;
      void main(){vec3 n=normalize(vNormal);float light=smoothstep(-.28,.72,dot(n,normalize(vec3(-.5,.7,.55))));
        vec3 surface=texture2D(dayMap,vUv).rgb;vec4 cloud=texture2D(cloudMap,vUv);
        vec3 color=mix(surface*vec3(.68,.86,1.1),vec3(.95,1.02,1.14),cloud.a*.88)*(.12+light*1.2);
        float edge=pow(1.-abs(dot(n,normalize(-vWorld))),4.);
        color=mix(color,vec3(.16,.4,.67),edge*.63);gl_FragColor=vec4(color,1.);}`,
  }));
  planet.position.set(-3.7, -6.8, 11.6); planet.rotation.y = 2.15; scene.add(planet);
  const solar = new THREE.Mesh(new THREE.SphereGeometry(.92, 40, 24), new THREE.MeshBasicMaterial({
    color: new THREE.Color(9, 8.5, 7.3), toneMapped: false }));
  solar.position.set(-4.8, 8.8, 9); scene.add(solar);
  // A curved orbital limb gives the shadow side a cool edge. No rectangular
  // studio softboxes or synthetic window marks appear on the gold dome.
  const limb = new THREE.Mesh(new THREE.TorusGeometry(9.8, .14, 12, 96, Math.PI * 1.14), new THREE.MeshBasicMaterial({
    color: new THREE.Color(.48, .8, 1.26), toneMapped: false }));
  limb.position.set(0, -8.1, -5.5); limb.rotation.set(.23, -.54, -.1); scene.add(limb);
  return { scene, dispose() { scene.traverse(object => { object.geometry?.dispose(); object.material?.dispose(); }); scene.clear(); } };
}
