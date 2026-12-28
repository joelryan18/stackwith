// Reuse the rig and fittings of Joel's Orbit explorer. A tiny, independent
// foreground scene keeps its lighting and depth separate from the ice belt.
import * as THREE from "three";
import { GLTFLoader } from "three/addons/loaders/GLTFLoader.js";
import { createAstronaut } from "./orbit-astronaut.js";
import { createAtlasStudio } from "./atlas-optics.js";

export function createTraveler(renderer, signal, onLoad) {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(39, 1, .01, 740);
  const light = (tint, strength, x, y, z) => {
    const source = new THREE.DirectionalLight(tint, strength);
    source.position.set(x, y, z);
    scene.add(source);
    return source;
  };
  const sun = light(0xffd3a1, 3.8, 4, 2, -3);
  const glow = light(0xa5daff, 1.1, -4, 2, 1);
  scene.add(new THREE.HemisphereLight(0xd4e7ff, 0x614230, .46));
  const mix = THREE.MathUtils.lerp;
  const rig = new THREE.Group();
  scene.add(rig);
  let explorer, studio, started = false, arrival = 0;
  const spare = new THREE.Vector3();
  // A three-dimensional umbilical. Its first point stays on the life-support
  // pack as the suit rolls. The rest of the line lags behind that motion.
  const tether = new THREE.BufferGeometry();
  const positions = new THREE.BufferAttribute(new Float32Array(3 * 81), 3);
  tether.setAttribute("position", positions);
  const cord = new THREE.Line(tether, new THREE.LineBasicMaterial({color: 0xffba7e, transparent:true, opacity:.79}));
  cord.frustumCulled = false;
  scene.add(cord);
  const path = new THREE.CubicBezierCurve3();
  const release = root => root.traverse(child => {
    child.geometry?.dispose();
    child.skeleton?.dispose();
    child.material?.map?.dispose();
    child.material?.dispose();
  });
  async function load() {
    try {
      const file = await fetch("/assets/3d/orbit-astronaut.glb", {signal, priority:"low"});
      if (!file.ok) return;
      const model = await new GLTFLoader().parseAsync(await file.arrayBuffer(), "/assets/3d/");
      if (signal.aborted) { release(model.scene); return; }
      // The two-subdivision suit is enough at the projected size on this page.
      explorer = createAstronaut(model, true);
      rig.add(explorer.group);
      const source = model.scene.getObjectByProperty("isMesh", true);
      source.geometry.dispose();
      source.material.dispose();
      studio = createAtlasStudio(renderer);
      scene.environment = studio.texture;
      onLoad();
    } catch (error) {
      if (!signal.aborted) console.warn("Orbit explorer unavailable", error.message);
    }
  }
  return {
    get ready() { return !!explorer; },
    draw({aspect, time, drag, pitch, focus, night, phase, journey, paused}) {
      if (!started) { started = true; void load(); }
      if (!explorer || (phase > .95 && phase < 4.78) || phase > 6.6) return;
      if (!arrival) arrival = phase > 4 ? time - 1.2 : time;
      const tall = aspect < .95;
      const landing = THREE.MathUtils.smoothstep(phase, 4.80, 5.93);
      const approach = THREE.MathUtils.smoothstep(journey, 0, .73);
      const intoView = paused ? 1 : THREE.MathUtils.smoothstep(time-arrival, 0, 1.2);
      const drift = Math.sin(time * .34);
      const x = mix(tall ? .25 : .224, .735, landing)
        + Math.cos(time * .27) * .012 + drag * .021 + approach * .14 - (1-intoView)*.18;
      const y = mix(tall ? .508 : .452, tall ? .32 : .52, landing)
        + drift * .017 + pitch*.022 - approach * .21 + .24*focus;
      const size = mix(tall ? .084 : .124, tall ? .207 : .333, landing)
        * (1 - approach*.82) * (phase > 4 ? landing*(1-THREE.MathUtils.smoothstep(phase,6,6.6)) : 1) * (1-focus*.88) * (.02+.98*intoView);
      if (size < .004) return;
      const distance = 1/(size*Math.tan(camera.fov*Math.PI/360));
      camera.aspect=aspect;
      camera.updateProjectionMatrix();
      rig.position.set((x-.5)*2*aspect/size,(.5-y)*2/size,-distance);
      rig.rotation.set(-.34 + pitch * .18 + .08*drift,
        mix(2.52,-.81,landing) + drag*.48 + Math.sin(time*.31)*.15 + approach*.8,
        mix(-.74,.48,landing) + Math.sin(time*.37)*.11);
      explorer.update(time,2.5,drag,pitch);
      sun.color.set(night>.5 ? 0x8feaff : 0xffc28d);
      sun.position.x = 4 - landing * 8;
      glow.intensity = mix(.64,1.35,landing);
      rig.updateMatrixWorld();
      path.v0.set(-.13,-.1,-.43).applyMatrix4(rig.matrixWorld);
      path.v1.copy(path.v0).add(spare.set(-2.2,-2.85,.3));
      path.v2.copy(path.v0).add(spare.set(-3.1+drift,1.12+drift*.65,-1));
      path.v3.copy(path.v0).add(spare.set(mix(-16,15,landing),-2.95+landing*12,2.3));
      for(let i=0;i<=80;i++) {
        path.getPoint(i/80,spare);
        positions.setXYZ(i,spare.x,spare.y,spare.z);
      }
      positions.needsUpdate = true;
      cord.visible = size > .04;
      renderer.autoClear = false;
      renderer.clearDepth();
      try { renderer.render(scene,camera); }
      finally { renderer.autoClear = true; }
    },
    dispose() {
      release(scene);
      studio?.dispose();
    }
  };
}
