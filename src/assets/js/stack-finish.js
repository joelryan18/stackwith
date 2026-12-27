// One set of photographic lights for the whole instrument. The brushed faces
// reflect broader strips than the polished bevels. Everything is in display space.
import { CanvasTexture, DoubleSide, ShaderMaterial } from "three";

const TAU = Math.PI * 2;

// The bezel is printed in its own plane, so every tick and letter turns with it.
export function engrave(compact) {
  const plate = document.createElement("canvas");
  plate.width = plate.height = compact ? 1024 : 2048;
  const ctx = plate.getContext("2d");
  ctx.scale(plate.width / 2, plate.width / 2);
  ctx.translate(1, 1);
  ctx.fillStyle = "#171815";
  function arc(str, at, radius, size, gap, bottom = false) {
    ctx.save();
    ctx.font = "bold 90px Arial, sans-serif";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    const sign = bottom ? -1 : 1;
    const steps = Array.from(str, c => (ctx.measureText(c).width * size / 90 + gap) / radius);
    ctx.rotate(at - sign * steps.reduce((a, b) => a+b, 0) / 2);
    for (let i = 0; i < steps.length; ++i) {
      ctx.rotate(sign * steps[i] / 2);
      ctx.save();
      ctx.translate(0, -radius);
      ctx.rotate(bottom ? Math.PI : 0);
      ctx.scale(size / 90, size / 90);
      ctx.fillText(str[i], 0, 0);
      ctx.restore();
      ctx.rotate(sign * steps[i] / 2);
    }
    ctx.restore();
  }
  for (let i=0; i<200; i++) {
    ctx.rotate(TAU / 200);
    ctx.fillRect(-.0025, -.939, i%10 ? .004 : .007, i%10 ? (i%5 ? .028 : .049) : .075);
  }
  for (let i=0; i<4; i++) {
    ctx.rotate(TAU / 4);
    ctx.fillStyle = i===3 ? "#ff4900" : "#151518";
    ctx.beginPath();
    ctx.moveTo(0,-.594);ctx.lineTo(.027,-.64);ctx.lineTo(-.027,-.64);
    ctx.closePath();
    ctx.fill();
  }
  ctx.fillStyle = "#101113";
  arc("STACKWITH.ME", -.06, .75, .092, .009);
  arc("J R    /    0 1", Math.PI, .755, .064, .002, true);
  arc("ROTATE", Math.PI / 2, .754, .042, .008);
  ctx.save();
  ctx.translate(-.75,0);
  ctx.rotate(-.28);
  for(let i=-1;i<=1;i++) ctx.fillRect(i*.05-.016,-.078,.032,.156);
  ctx.restore();
  const label = new CanvasTexture(plate);
  label.anisotropy = 4;
  return label;
}

export function finish(label) {
  return new ShaderMaterial({
    side: DoubleSide,
    uniforms: { label: {value:label}, opened: {value:0}, focus:{value:0}, over:{value:0} },
    vertexShader: `
      attribute vec3 finish;
      varying vec3 N, point, surface;
      varying vec2 st;
      void main() {
        N=normalMatrix*normal;
        point=position;
        surface=finish;
        st=uv;
        gl_Position=projectionMatrix*modelViewMatrix*vec4(point,1.);
      }`,
    fragmentShader: `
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
      }`
  });
}
