// Three views of the same sky. Only the valley loads the ridge texture.
import {
  DataTexture, TextureLoader, Mesh, OrthographicCamera, PlaneGeometry, Scene, ShaderMaterial, WebGLRenderer
} from "three";
import { skyNoise, skyShader, makeMeteor } from "./atlas-eclipse.js";

function mount(canvas) {
  const header = canvas.closest("header");
  const toggle = header.querySelector(".sky-motion");
  const views = {
    projects: { tilt:.43, radius:.338, shade:.06, aperture:.24 },
    notes: { tilt:-.45, radius:.49, shade:.94, aperture:.31 },
    contact: { tilt:.31, radius:.218, shade:.09, aperture:.26 }
  };
  const view = views[canvas.dataset.sky];
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  const renderer = new WebGLRenderer({canvas, powerPreference:"low-power"});
  const scene = new Scene();
  const camera = new OrthographicCamera(-1,1,1,-1,.1,2);
  const empty = new DataTexture(new Uint8Array(4),1,1);
  empty.needsUpdate = true;
  const contact = canvas.dataset.sky === "contact";
  const ridges = contact ? new TextureLoader().load("/assets/images/joel-ridges.webp", texture=>{
    texture.flipY=false;
    uniforms.mountains.value=texture;
    uniforms.shore.value=.025;
    uniforms.approach.value=0;
    sync();
  }) : null;
  const uniforms = {
    portrait:{value:0}, wish:{value:[-1,-1,-10]}, clock:{value:0}, aspect:{value:1}, px:{value:1}, globe:{value:[0,0,1]},
    field:{value:skyNoise()}, mountains:{value:empty}, eclipse:{value:view.shade},
    look:{value:[0,0]}, approach:{value:0}, voyage:{value:0}, shore:{value:-1},
    opening:{value:view.aperture}, incline:{value:view.tilt}, rotation:{value:0}
  };
  const geometry = new PlaneGeometry(2,2);
  const material = new ShaderMaterial({
    uniforms, depthTest:false, depthWrite:false, fragmentShader:skyShader,
    vertexShader:`varying vec2 coord;
      void main(){coord=uv; gl_Position=vec4(position.xy,0.,1.);}`
  });
  const plane = new Mesh(geometry,material);
  plane.frustumCulled = false;
  const meteor = makeMeteor(uniforms,true);
  scene.add(plane,meteor);
  let frame=0, last=0, h=0, w=0, visible=false, paused=false, lost=false;
  let targetX=0, targetY=0, x=0, y=0, time=0;
  function paint() {
    if (!w || !h || lost || reduced.matches) return;
    const aspect = w/h, tall = w <= 800;
    const travel = Math.min(1,Math.max(0,-header.getBoundingClientRect().top/h));
    const center = uniforms.globe.value;
    center[0] = (tall ? .64 : .765) + x*.029;
    uniforms.portrait.value=Number(tall);
    center[1] = (tall ? (contact ? .259 : .213) : contact ? .57 : .49) + y*.04 - travel*.27;
    center[2] = (tall ? Math.min(contact ? .142 : .18,aspect*.275) : Math.min(view.radius,aspect*.186))*(1+.32*travel);
    uniforms.aspect.value=aspect;
    uniforms.px.value=1/canvas.height;
    uniforms.look.value[0]=x;
    uniforms.look.value[1]=y;
    uniforms.incline.value=view.tilt+x*.14+.23*travel;
    uniforms.opening.value=view.aperture+y*.09+.047*Math.sin(time*.35);
    uniforms.rotation.value=x*.34+travel;
    uniforms.clock.value=time;
    uniforms.voyage.value=travel*1.7;
    renderer.render(scene,camera);
    if (!lost) {
      canvas.classList.add("is-painted");
      toggle.hidden=false;
    }
  }
  function tick(now) {
    frame=requestAnimationFrame(tick);
    if (last && now-last < 31) return;
    const dt=last ? Math.min((now-last)/1000,.06) : 0;
    last=now;
    time+=dt;
    x+=(targetX-x)*(1-Math.exp(-4.8*dt));
    y+=(targetY-y)*(1-Math.exp(-4.8*dt));
    paint();
  }
  function sync() {
    cancelAnimationFrame(frame);
    last=0;
    if (reduced.matches || lost) {
      canvas.classList.remove("is-painted");
      toggle.hidden=true;
      return;
    }
    if (!visible || document.hidden) return;
    if (paused) paint();
    else frame=requestAnimationFrame(tick);
  }
  renderer.debug.onShaderError=()=>{ lost=true; sync(); };
  const bounds = new ResizeObserver(()=>{
    w=canvas.clientWidth; h=canvas.clientHeight;
    if (!w || !h) return;
    const dpr=Math.min(devicePixelRatio || 1,1.65,Math.sqrt(1150000/(w*h)));
    renderer.setSize(Math.round(w*dpr),Math.round(h*dpr),false);
    sync();
  });
  const visibility = new IntersectionObserver(([entry])=>{
    visible=entry.isIntersecting;
    sync();
  });
  bounds.observe(canvas);
  visibility.observe(canvas);
  const listeners = new AbortController();
  const options = {signal:listeners.signal};
  toggle.addEventListener("click",()=>{
    paused=!paused;
    toggle.setAttribute("aria-pressed",String(paused));
    toggle.setAttribute("aria-label",paused ? "Resume motion" : "Pause motion");
    sync();
  },options);
  header.addEventListener("click",event=>{
    if (paused || event.target.closest("a,button") || !w || !h) return;
    const box=canvas.getBoundingClientRect();
    uniforms.wish.value=[(event.clientX-box.left)/w,1-(event.clientY-box.top)/h,time];
  },options);
  header.addEventListener("pointermove",event=>{
    if (paused || event.pointerType==="touch") return;
    const box=header.getBoundingClientRect();
    targetX=(event.clientX-box.left)/w*2-1;
    targetY=1-(event.clientY-box.top)/h*2;
  },options);
  header.addEventListener("pointerleave",()=>{targetX=targetY=0;},options);
  document.addEventListener("visibilitychange",sync,options);
  reduced.addEventListener("change",sync,options);
  canvas.addEventListener("webglcontextlost",()=>{lost=true;sync();},options);
  canvas.addEventListener("webglcontextrestored",()=>{lost=false;sync();},options);
  window.addEventListener("pageshow",sync,options);
  window.addEventListener("pagehide",event=>{
    cancelAnimationFrame(frame);
    if (event.persisted) return;
    visibility.disconnect();
    bounds.disconnect();
    listeners.abort();
    geometry.dispose();
    material.dispose();
    meteor.geometry.dispose();
    meteor.material.dispose();
    empty.dispose();
    ridges?.dispose();
    uniforms.field.value.dispose();
    renderer.dispose();
  },options);
}
const canvas=document.querySelector("canvas[data-sky]");
if (canvas && window.WebGL2RenderingContext && !navigator.connection?.saveData) mount(canvas);
