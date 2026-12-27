// Render the sky, moons and ice once. Mirror that same frame into the lake.
import { Mesh, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderTarget } from "three";

const optics = `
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
`;

export function lakePass(uniforms){
  const target=new WebGLRenderTarget(1,1);
  const output=new Scene();
  const lens=new Mesh(new PlaneGeometry(2,2),new ShaderMaterial({
    uniforms:{...uniforms,exposure:{value:target.texture}},
    vertexShader:`varying vec2 coord; void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}`,
    fragmentShader:optics,depthWrite:false,depthTest:false
  }));
  lens.frustumCulled=false;
  output.add(lens);
  return {
    draw(renderer,scene,camera){
      target.setSize(renderer.domElement.width,renderer.domElement.height);
      renderer.setRenderTarget(target);
      renderer.render(scene,camera);
      const count=renderer.info.render.triangles;
      renderer.setRenderTarget(null);
      renderer.render(output,camera);
      return count;
    },
    dispose(){
      lens.geometry.dispose();
      lens.material.dispose();
      target.dispose();
    }
  };
}
