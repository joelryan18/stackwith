// Inside the rings, the distant disc stays in the same sky pass. Give the
// near ice a perspective projection, so it moves past us as we cross the belt.
import { IcosahedronGeometry, InstancedBufferAttribute, InstancedBufferGeometry,
  Mesh, ShaderMaterial } from "three";

const vertex = `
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
  }`;

const fragment = `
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
  }`;

export function iceBelt(uniforms,compact,random) {
  const count=compact ? 1260 : 3250;
  const base=new IcosahedronGeometry(1,1);
  const geometry=new InstancedBufferGeometry();
  geometry.setAttribute("position",base.getAttribute("position"));
  const tracks=new Float32Array(4*count);
  for(let i=0;i<count;i++){
    const band=random()<.75;
    tracks.set([
      (random()-.5)* (band ? 35 : 18),
      (random()-.5)* (band ? 1.2 : 7.4),
      random()*38,
      .012+.038*random()+.19*random()**10
    ],i*4);
  }
  geometry.instanceCount=count;
  geometry.setAttribute("track",new InstancedBufferAttribute(tracks,4));
  const mesh=new Mesh(geometry,new ShaderMaterial({ uniforms,vertexShader:vertex,fragmentShader:fragment }));
  mesh.frustumCulled=false;
  return mesh;
}
