import {
  BufferAttribute, BufferGeometry, CatmullRomCurve3, Group, Mesh,
  Raycaster, TubeGeometry, Vector3
} from "three";
import { engrave, finish } from "./stack-finish.js";

const TAU = Math.PI * 2;
const STEEL=0, CHROME=1, BLACK=2, RUBBER=3, PAINT=4, BRAID=5, SEAL=6, PRINT=7, LIGHT=8;

// Every cartridge is a single indexed mesh. Revolve a tool profile in the xy
// plane, optionally repeating a cut around its circumference for the grip.
function mill(compact, proxy = false) {
  const pos=[], normal=[], uv=[], material=[], index=[];
  function revolve(points, kind, { teeth=0, depth=0, sides=teeth ? teeth*4 : compact ? 128 : 224,
    x=0,y=0,rot=0, ao=1, grain=kind===CHROME?.03:.82 }={}) {
    const count=points.length;
    const start=pos.length/3;
    for(let i=0;i<=sides;i++){
      const a=TAU*i/sides+rot, c=Math.cos(a),s=Math.sin(a);
      const cut=teeth ? .5+.5*Math.cos(teeth*a) : 0;
      for(let j=0;j<count;j++){
        const [radius,z,shade=ao,mat=kind,finish=grain]=points[j];
        const r=radius-depth*cut;
        const before=points[Math.max(0,j-1)],after=points[Math.min(count-1,j+1)];
        const dz=after[1]-before[1], dr=after[0]-before[0];
        const tangential=-.5*depth*teeth*Math.sin(teeth*a)/r;
        const length=Math.hypot(dz,dr,dz*tangential)||1;
        pos.push(x+c*r,y+s*r,z);
        normal.push(dz*(c-s*tangential)/length,dz*(s+c*tangential)/length,-dr/length);
        material.push(mat,shade,finish);
        uv.push(i/sides,j/count);
        if(j && i){
          const k=start+i*count+j;
          index.push(k-count-1,k-1,k,k,k-count,k-count-1);
        }
      }
    }
  }
  function washer(outer,inner,lo,hi,bevel,kind,opts={}){
    const b=bevel;
    revolve([[outer-b,lo],[outer-.29*b,lo+.29*b],[outer,lo+b],[outer,hi-b],
      [outer-.29*b,hi-.29*b],[outer-b,hi],[inner+b,hi],[inner+.29*b,hi-.29*b],
      [inner,hi-b,.56],[inner,lo+b,.49],[inner+b,lo,.55],[outer-b,lo,.77]],kind,opts);
  }
  function fastener(a,r,z,size){
    const x=r*Math.cos(a),y=r*Math.sin(a);
    washer(size*1.3,.001,z,z+.003,.001,BLACK,{x,y,sides:24,ao:.42});
    washer(size,.001,z+.002,z+.009,.003,CHROME,{x,y,sides:24});
    washer(size*.52,.0001,z+.008,z+.012,.0008,SEAL,{x,y,sides:6,rot:a,ao:.31});
  }
  function cable(anchors,radius,kind){
    const curve=new CatmullRomCurve3(anchors.map(p=>new Vector3(...p)));
    const tube=new TubeGeometry(curve,proxy?40:compact?85:148,radius,proxy?6:compact?10:18,false);
    const start=pos.length/3;
    pos.push(...tube.attributes.position.array);
    normal.push(...tube.attributes.normal.array);
    uv.push(...tube.attributes.uv.array);
    for(let i=0;i<tube.attributes.position.count;i++){
      const z=tube.attributes.position.getZ(i);
      material.push(kind,.76+.24*Math.min(1,Math.max(0,z+.7)),.63);
    }
    for(const i of tube.index.array) index.push(i+start);
    tube.dispose();
  }
  function build(){
    const mesh=new BufferGeometry();
    for(const [key,data,size] of [["position",pos,3],["normal",normal,3],["finish",material,3],["uv",uv,2]])
      mesh.setAttribute(key,new BufferAttribute(new Float32Array(data),size));
    mesh.setIndex(index);
    return mesh;
  }
  return {revolve,washer,fastener,cable,build};
}

function cartridge(slot,compact,proxy=false){
  const {revolve,washer,fastener,cable,build}=mill(compact,proxy);
  // Invisible pick surfaces keep the bore open and the wires selectable.
  // Skip the threads, bevels and fasteners when testing a pointer.
  if(proxy) {
    const radius=[1.012,1.018,.986,.982][slot];
    washer(radius,.48,-.16,.17,.013,STEEL,{sides:48});
    if(slot!==0) return build();
    leads(cable);
    return build();
  }
  // Front facing collar, recessed sockets and the engraved index.
  if(slot===0){
    washer(.936,.49,-.16,.115,.027,BLACK);
    washer(1.005,.505,-.09,.156,.032,STEEL);
    washer(.969,.539,.149,.165,.007,CHROME);
    revolve([[.957,.161],[.951,.17],[.944,.172],[.586,.172],[.574,.171],[.558,.164]],PRINT);
    washer(.961,.952,.165,.17,.0015,BLACK,{ao:.59});
    washer(.571,.556,.164,.173,.002,BLACK);
    washer(.55,.528,.153,.17,.006,CHROME);
    washer(.527,.501,.125,.161,.004,PAINT);
    washer(1.008,.964,-.068,-.045,.005,CHROME);
    washer(1.012,.986,-.033,.083,.008,STEEL,{teeth:compact?108:178,depth:.009});
    washer(1.007,.991,.086,.093,.002,BLACK,{ao:.5});
    for(let j=0;j<4;j++) fastener((j+.5)*TAU/4,.753,.172,.037);
    // Each end enters its own compression fitting, normal to the dial.
    // The leads form two offset service loops outside the case.
    function port(x,y){
      for(const [z,r,m] of [[.17,.082,BLACK],[.184,.075,CHROME],[.201,.078,STEEL],[.23,.058,BLACK],[.261,.052,BLACK]]){
        washer(r,.024,z,z+.033,.005,m,{x,y,sides:m===STEEL?6:32});
      }
    }
    leads(cable,port);
  }
  function leads(cable,port){
    for(const side of [-1,1]){
      const x=-.61+side*.057,y=-.423-side*.081;
      const u=-.193+side*.093,v=-.723-side*.025;
      if(port){port(x,y);port(u,v);}
      const d=side*.076;
      cable([[x,y,.272],[x-.028,y-.029,.465],[x-.224,y-.129,.521],
        [-1.146+d,-.741-d,.274],[-1.05+d,-1.123-d,.005],
        [-.695+d,-1.263-d,-.046],[u-.046,v-.412-d,.163],
        [u+.028,v-.172,.411],[u,v-.036,.42],[u,v,.273]],.038,side===1?BRAID:BLACK);
    }
  }
  if(slot===1){
    washer(.94,.50,-.135,.138,.023,BLACK);
    washer(1.012,.47,-.119,.11,.02,PAINT);
    washer(1.017,.96,-.112,.09,.009,PAINT,{teeth:compact?64:104,depth:.014});
    washer(1.018,.90,.09,.127,.005,PAINT);
    washer(.592,.477,.106,.129,.005,CHROME);
    washer(.892,.86,.107,.128,.005,BLACK);
    washer(.829,.754,.11,.13,.007,STEEL);
    for(let j=0;j<8;j++) fastener(j*TAU/8,.676,.11,.033);
  }
  if(slot===2){
    washer(.93,.465,-.161,.157,.027,BLACK);
    washer(.932,.492,.102,.145,.013,STEEL);
    washer(.603,.476,.148,.166,.004,PAINT);
    washer(.97,.923,-.148,.131,.01,RUBBER,{teeth:compact?80:128,depth:.054});
    washer(.975,.94,.135,.158,.008,CHROME);
    washer(.973,.95,-.156,-.14,.004,CHROME);
    for(let j=0;j<12;j++) fastener(j*TAU/12,.77,.157,.023);
  }
  if(slot===3){
    washer(.96,.476,-.106,.131,.025,BLACK);
    washer(.973,.52,-.11,.049,.029,STEEL);
    washer(.982,.965,-.082,-.053,.005,CHROME);
    washer(.981,.965,-.046,-.036,.002,SEAL);
    washer(.958,.891,.055,.097,.006,CHROME);
    washer(.842,.566,.126,.149,.008,STEEL);
    washer(.745,.709,.142,.153,.003,LIGHT);
    washer(.847,.458,-.165,-.102,.018,RUBBER);
    for(let j=0;j<6;j++) fastener(j*TAU/6,.888,.13,.029);
  }
  return build();
}

export function makeInstrument(scene,compact,ready){
  const engine=new Group();
  scene.add(engine);
  const label=engrave(compact);
  const parts=Array.from({length:4},(_,i)=>{
    const part=new Mesh(cartridge(i,compact),finish(label));
    part.userData.index=i;
    engine.add(part);
    return part;
  });
  const targets=parts.map((part,i)=>{
    const target=new Mesh(cartridge(i,true,true),part.material);
    target.userData.index=i;
    target.matrixWorld=part.matrixWorld;
    return target;
  });
  const ray=new Raycaster();
  const point=new Vector3();
  // Follow the outside of the two leads when the dial turns. Solve the
  // smallest framing correction that keeps the silhouette clear of the UI.
  function frame(){
    let left=0,right=0,top=0,bottom=0;
    for(const part of targets){
      const vertices=part.geometry.attributes.position;
      for(let j=0;j<vertices.count;j+=5){
        point.fromBufferAttribute(vertices,j).applyMatrix4(part.matrixWorld);
        left=Math.min(left,point.x);
        right=Math.max(right,point.x);
        bottom=Math.min(bottom,point.y);
        top=Math.max(top,point.y);
      }
    }
    const fit=Math.min(1,1.85/(right-left),1.65/(top-bottom));
    const dx=Math.max(-.91-left*fit,Math.min(0,.94-right*fit));
    const dy=Math.max(-.80-bottom*fit,Math.min(0,.85-top*fit));
    if(fit===1 && !dx && !dy) return;
    engine.scale.multiplyScalar(fit);
    engine.position.x=engine.position.x*fit+dx;
    engine.position.y=engine.position.y*fit+dy;
    engine.updateMatrixWorld();
  }
  const center=new Vector3(.5,.5,1);
  let pointed=-1;
  function pose({clock,angle,pan,tilt,spread,travel,emphasis,kick}){
    const opened=Math.max(spread*spread*(3-2*spread),Math.max(...emphasis)*.72);
    const breathe=Math.sin(.68*clock);
    const scale=.653*(1-.231*opened+.19*travel);
    engine.scale.setScalar(scale);
    engine.position.set(.069+.04*pan, .032+.014*breathe-.1*travel,0);
    engine.rotation.set(-.81-.19*opened+tilt*2.2+.052*Math.sin(.63*clock)+.11*Math.sin(angle),.075+pan*.17,
      -.49-.40*opened+.038*Math.sin(.49*clock)+.10*travel,"ZXY");
    for(let i=0;i<4;i++){
      const p=parts[i], e=emphasis[i];
      const w=(1.5-i);
      p.position.set(-.16*e,.125*e,w*(.361+.46*opened)+e*.12);
      p.rotation.z=.115+angle*(i%2 ? -1.23 : 1)+.103*Math.sin(.44*clock+i*.27)
        +opened*(i%2?-.53:.5)+e*.34+.083*kick;
      p.material.uniforms.opened.value=opened;
      p.material.uniforms.focus.value=e;
      p.material.uniforms.over.value=+(i===pointed);
    }
    engine.updateMatrixWorld();
    frame();
  }
  function pick(x,y,camera){
    ray.setFromCamera({x,y},camera);
    const hit=ray.intersectObjects(targets,false)[0];
    return hit ? hit.object.userData.index : null;
  }
  queueMicrotask(ready);
  return {
    globe:center, pose,pick,
    highlight(index){pointed=index;},
    dispose(){label.dispose();targets.forEach(part=>part.geometry.dispose());}
  };
}
