/* The Atlas is an environment, not a model on a flat backdrop.
   The parent owns every GPU resource and the only animation clock. */
import * as THREE from "three";
import { brushedSurface } from "./atlas-details.js";

const settle = (value, start, end) => 1 - Math.pow(1 - THREE.MathUtils.clamp((value - start) / (end - start), 0, 1), 3);

export function addAtlasAtmosphere({ scene, root, geo, mat, materials }) {
  const clock = { value: 0 };
  const nightfall = { value: 0 };
  const intensity = { value: 1 };
  const tint = { value: new THREE.Color("#d97743") };
  const fogTint = { value: new THREE.Color("#245354") };
  const dayFog = new THREE.Color("#245354"), nightFog = new THREE.Color("#254c73");
  const dayLight = new THREE.Color("#efac73"), nightLight = new THREE.Color("#92cbdc");
  let seed = 381;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  const register = material => { materials.add(material); return material; };

  // A machined, broken aperture. Separate outer ribs and inner light guides
  // give it thickness, reflections and a recognizable silhouette.
  const aperture = new THREE.Group();
  aperture.rotation.set(.16, -.34, -.22);
  root.add(aperture);
  const titanium = brushedSurface(mat({ color: "#768589", metalness: .96, roughness: .28, envMapIntensity: 1.5 }), .08);
  const graphite = mat({ color: "#24383c", metalness: .82, roughness: .33, envMapIntensity: 1.3 });
  const copper = brushedSurface(mat({ color: "#c26838", metalness: .8, roughness: .3, envMapIntensity: 1.2 }), .24);
  const light = mat({ color: "#f1d7b1", emissive: "#efac73", emissiveIntensity: 1.75, roughness: .3 });
  const ringParts = [];
  const blades = [];
  const add = (geometry, material, parent = aperture) => {
    const object = new THREE.Mesh(geo(geometry), material);
    parent.add(object);
    return object;
  };
  // Swept, beveled leaves make the aperture a physical shutter. All twelve
  // share one profile; their hinge is at the outer rim rather than the origin.
  const leafProfile = new THREE.Shape();
  leafProfile.moveTo(6.15, 0);
  leafProfile.absarc(0, 0, 6.15, 0, .4, false);
  leafProfile.lineTo(Math.cos(.53) * 5.49, Math.sin(.53) * 5.49);
  leafProfile.absarc(0, 0, 5.49, .53, .12, true);
  leafProfile.closePath();
  for (const angle of [.17, .26, .35]) {
    const slot = new THREE.Path();
    slot.absellipse(Math.cos(angle) * 5.87, Math.sin(angle) * 5.87,
      .027, .105, 0, Math.PI * 2, true, angle);
    leafProfile.holes.push(slot);
  }
  const leafGeometry = geo(new THREE.ExtrudeGeometry(leafProfile, {
    depth: .14, steps: 1, bevelEnabled: true, bevelSegments: 4,
    bevelSize: .015, bevelThickness: .018, curveSegments: 24,
  }));
  leafGeometry.translate(-5.83, 0, -.14);
  for (let i = 0; i < 12; i++) {
    const angle = i * Math.PI / 6;
    const section = new THREE.Group();
    section.rotation.z = angle;
    aperture.add(section);
    const blade = new THREE.Mesh(leafGeometry, i % 4 === 1 ? copper : titanium);
    blade.position.set(5.83, 0, -.11);
    blade.castShadow = blade.receiveShadow = true;
    section.add(blade);
    blades.push(blade);
    add(new THREE.TorusGeometry(6.12, .16, 24, 64, Math.PI / 6 * .77), titanium, section);
    add(new THREE.TorusGeometry(5.84, .065, 16, 64, Math.PI / 6 * .82), graphite, section);
    const guide = add(new THREE.TorusGeometry(5.93, .026, 12, 64, Math.PI / 6 * .7), light, section);
    guide.position.z = .09;
    const rib = add(new THREE.BoxGeometry(.15, .51, .5), i % 3 ? titanium : copper, section);
    rib.position.set(6.01, -.16, 0);
    ringParts.push(section);
  }
  const inner = new THREE.Group();
  aperture.add(inner);
  const innerBand = add(new THREE.TorusGeometry(5.55, .025, 6, 150, Math.PI * 1.6), copper, inner);
  innerBand.rotation.set(.4, .22, .45);
  const outer = add(new THREE.TorusGeometry(6.6, .012, 5, 180, Math.PI * 1.8), titanium);
  outer.rotation.set(.2, -.18, 1.6);

  // Fine calibrations belong to the instrument, in the same physical plane as
  // its ribs. One instanced draw keeps this detail inexpensive on phones.
  const ticks = new THREE.InstancedMesh(geo(new THREE.BoxGeometry(.025, 1, .035)), copper, 96);
  const tick = new THREE.Object3D();
  for (let i = 0; i < ticks.count; i++) {
    const angle = i / ticks.count * Math.PI * 2;
    tick.position.set(Math.cos(angle) * 6.37, Math.sin(angle) * 6.37, .11);
    tick.rotation.z = angle - Math.PI / 2;
    tick.scale.set(1, i % 8 === 0 ? .27 : .105, 1);
    tick.updateMatrix();
    ticks.setMatrixAt(i, tick.matrix);
  }
  aperture.add(ticks);

  const boltGeometry = geo(new THREE.CylinderGeometry(.031, .031, .035, 6));
  boltGeometry.rotateX(Math.PI / 2);
  const fasteners = new THREE.InstancedMesh(boltGeometry, titanium, 96);
  const washers = new THREE.InstancedMesh(geo(new THREE.TorusGeometry(.038, .009, 6, 16)), graphite, 96);
  for (let i = 0; i < fasteners.count; i++) {
    const section = Math.floor(i / 8);
    const angle = section * Math.PI / 6 + .04 + (i % 8) * .047;
    tick.position.set(Math.cos(angle) * 6.14, Math.sin(angle) * 6.14, .165);
    tick.rotation.set(0, 0, angle);
    tick.scale.setScalar(1);
    tick.updateMatrix();
    fasteners.setMatrixAt(i, tick.matrix);
    washers.setMatrixAt(i, tick.matrix);
  }
  aperture.add(fasteners, washers);

  const shardGeometry = geo(new THREE.BoxGeometry(1, 1, 1));
  const debris = new THREE.InstancedMesh(shardGeometry, graphite, 72);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < debris.count; i++) {
    const a = random() * Math.PI * 2;
    const r = 6.8 + random() * 2.8;
    dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, (random() - .5) * 5);
    dummy.rotation.set(random() * 3, random() * 3, random() * 3);
    const size = .04 + random() * .19;
    dummy.scale.set(size, size * (1 + random() * 3), size * .4);
    dummy.updateMatrix();
    debris.setMatrixAt(i, dummy.matrix);
  }
  aperture.add(debris);

  // World-space atmospheric light. This follows the camera's region, while
  // the sculpture keeps its own depth, so close-ups never fall into a blank sky.
  const environment = new THREE.Group();
  scene.add(environment);
  const sky = new THREE.Mesh(geo(new THREE.SphereGeometry(78, 24, 16)), register(new THREE.ShaderMaterial({
    side: THREE.BackSide, depthWrite: false,
    uniforms: { uTime: clock, uWarm: tint, uCold: fogTint, uNight: nightfall },
    vertexShader: `
      varying vec3 vDirection;
      void main() {
        vDirection = mat3(viewMatrix) * position;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec3 vDirection;
      uniform float uTime;
      uniform float uNight;
      uniform vec3 uWarm;
      uniform vec3 uCold;
      float fleck(vec2 p){
        vec3 q=fract(p.xyx*vec3(.1031,.1030,.0973));
        q+=dot(q,q.yzx+33.33);
        return fract((q.x+q.y)*q.z);
      }
      float grain(vec2 v){
        vec2 i=floor(v), f=fract(v);
        f=f*f*(3.-2.*f);
        return mix(mix(fleck(i),fleck(i+vec2(1.,0.)),f.x),
          mix(fleck(i+vec2(0.,1.)),fleck(i+1.),f.x),f.y);
      }
      float cloud(vec2 q){
        float v=0.,a=.52;
        for(int i=0;i<5;i++){
          v+=a*grain(q);
          q=mat2(1.24,1.62,-1.62,1.24)*q+13.8;
          a*=.49;
        }
        return v;
      }
      float stars(vec2 p){
        vec2 i=floor(p);
        vec2 point=vec2(fleck(i+11.),fleck(i+19.))*.72+.14;
        vec2 d=fract(p)-point;
        float light=fleck(i);
        float w=max(.025,fwidth(p.x)*.62);
        return smoothstep(.903,1.,light)*(.78+.22*sin(uTime+light*175.))*exp(-dot(d,d)/(w*w));
      }
      void main() {
        vec2 p=vDirection.xy/max(.05,-vDirection.z);
        vec2 q=mat2(.94,-.34,.34,.94)*p+vec2(uTime*.0017,0.);
        float v=cloud(q*vec2(6.,13.)+31.);
        float gas=cloud(q*vec2(12.,28.)+v*3.4);
        float band=exp(-abs(q.y+.16*v-.083)*9.);
        float dust=band*smoothstep(.23,.9,.68*gas+.32*v);
        vec3 accent=mix(uWarm,vec3(.078,.44,.79),uNight*.76);
        vec3 color=vec3(.003,.006,.015)+vec3(.017,.041,.083)*v*v;
        color+=dust*dust*(vec3(.035,.05,.16)+accent*.48+uCold*.32);
        color+=vec3(.6,.78,1.)*(stars(q*66.)*.69+stars(q*144.+3.)*.25)*(.52+dust);
        // A sliver of the sunlit limb behind each rotating model.
        float rim=abs(length(p-vec2(.42,-1.36))-1.18);
        color+=(vec3(.08,.18,.39)+accent*.48)*
          (.24*exp(-rim*340.)+.108*exp(-rim*45.)+.032*exp(-rim*10.));
        gl_FragColor = vec4(color, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  })));
  sky.frustumCulled = false;
  sky.renderOrder = -10;
  environment.add(sky);

  const haze = new THREE.Mesh(geo(new THREE.PlaneGeometry(30, 30)), register(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: clock, uTint: tint, uCold: fogTint, uIntensity: intensity },
    vertexShader: `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }`,
    fragmentShader: `
      varying vec2 vUv;
      uniform float uTime;
      uniform vec3 uTint;
      uniform vec3 uCold;
      uniform float uIntensity;
      float hash(vec2 p) {
        vec3 q = fract(vec3(p.xyx) * .1031);
        q += dot(q, q.yzx + 33.33);
        return fract((q.x + q.y) * q.z);
      }
      float noise(vec2 p) {
        vec2 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(hash(i), hash(i + vec2(1., 0.)), f.x),
          mix(hash(i + vec2(0., 1.)), hash(i + 1.), f.x), f.y);
      }
      float vapor(vec2 p) {
        mat2 spin = mat2(.8, -.6, .6, .8);
        float value = noise(p) * .57;
        p = spin * p * 2.07;
        value += noise(p) * .28;
        p = spin * p * 2.11;
        return value + noise(p) * .15;
      }
      void main() {
        vec2 p = vUv * 2. - 1.;
        float r = length(p);
        float flow = vapor(p * 3. + vec2(uTime * .009, -uTime * .007));
        float wisps = vapor(p * 7. + flow * 2.7 + vec2(0., uTime * .012));
        float cloud = smoothstep(.23, .78, wisps) * exp(-r * r * 3.8);
        // Diagonal, uneven shafts give the space depth without hiding objects.
        float beamX = p.x + p.y * .6 + .07;
        float shafts = exp(-pow(beamX * 8., 2.)) * (.45 + wisps * .55);
        float filament = exp(-pow((r - .42 - flow * .08) * 33., 2.));
        float edge = 1. - smoothstep(.48, .96, r);
        float alpha = (cloud * .058 + shafts * .018 + filament * .023) * edge * uIntensity;
        vec3 color = mix(uTint, uCold * 2., smoothstep(-.1, .45, p.x + p.y * .3));
        gl_FragColor = vec4(color, alpha);
      }`,
  })));
  environment.add(haze);

  const positions = new Float32Array(1100 * 3);
  const sizes = new Float32Array(1100);
  const phases = new Float32Array(1100);
  for (let i = 0; i < sizes.length; i++) {
    const a = random() * Math.PI * 2;
    const r = 5 + random() * 17;
    positions[i * 3] = Math.cos(a) * r;
    positions[i * 3 + 1] = (random() - .5) * 26;
    positions[i * 3 + 2] = Math.sin(a) * r - 6;
    sizes[i] = .5 + random() * 2;
    phases[i] = random() * Math.PI * 2;
  }
  const dustGeometry = geo(new THREE.BufferGeometry());
  dustGeometry.setAttribute("position", new THREE.BufferAttribute(positions, 3));
  dustGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
  dustGeometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
  const dust = new THREE.Points(dustGeometry, register(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: clock, uTint: tint, uNight: nightfall },
    vertexShader: `
      uniform float uTime;
      uniform float uNight;
      attribute float aSize;
      attribute float aPhase;
      varying float vAlpha;
      void main() {
        vec3 p = position;
        p.x += sin(uTime * .035 + aPhase) * .7;
        p.y += sin(uTime * .05 + aPhase * 2.) * .9;
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp(aSize * 38. / max(1., -view.z), .7, 5.);
        vAlpha = (.17 + uNight * .17 + .12 * sin(aPhase + uTime * .25)) * smoothstep(1., 4., -view.z);
      }`,
    fragmentShader: `
      uniform vec3 uTint;
      varying float vAlpha;
      void main() {
        float falloff = max(0., 1. - length(gl_PointCoord - .5) * 2.);
        gl_FragColor = vec4(mix(uTint, vec3(.75, .9, 1.), .45) * 1.6, falloff * falloff * vAlpha);
      }`,
  })));
  environment.add(dust);

  const cameraDirection = new THREE.Vector3();
  return {
    update({ time, unfold, target, camera, after = 0, arrival = 1, assembly = 1, color, night = 0 }) {
      clock.value = time;
      nightfall.value = night;
      fogTint.value.copy(dayFog).lerp(nightFog, night);
      light.emissive.copy(dayLight).lerp(nightLight, night * .75);
      light.emissiveIntensity = (.75 + settle(assembly, .2, .94) * .6) + night * .65;
      tint.value.copy(color);
      environment.position.copy(target);
      sky.position.copy(camera.position).sub(target);
      camera.getWorldDirection(cameraDirection);
      haze.position.copy(cameraDirection).multiplyScalar(11);
      haze.quaternion.copy(camera.quaternion);
      intensity.value = .64 + (1 - unfold) * .25 + night * .18;
      aperture.visible = unfold < .95 || after > .05;
      const expansion = (1 + unfold * 2.5) * (1.08 - arrival * .08);
      aperture.scale.setScalar(expansion);
      aperture.rotation.z = -.22 + time * .022 + (1 - arrival) * .32;
      inner.rotation.z = -time * .035;
      debris.rotation.z = time * .012;
      ringParts.forEach((part, i) => {
        // Each carrier seats before its hinged leaf closes. The top segment
        // leads a single sweep around the existing twelve-piece mechanism.
        const order = (i + 9) % 12;
        const carrier = (1 - settle(assembly, .05 + order * .018, .64 + order * .025)) * (1 - unfold);
        const leaf = (1 - settle(assembly, .16 + order * .015, .81 + order * .015)) * (1 - unfold);
        const angle = i * Math.PI / 6;
        part.position.x = Math.cos(angle) * carrier * .12;
        part.position.y = Math.sin(angle) * carrier * .12;
        part.position.z = Math.sin(time * .3 + i * .7) * .035 * (1 - unfold) + carrier * (.6 + i % 3 * .12);
        part.rotation.y = unfold * (i % 2 ? .32 : -.32);
        blades[i].rotation.y = .14 + leaf * .72 + unfold * .4;
        blades[i].rotation.z = leaf * -.08;
      });
    },
    stats: { particles: sizes.length, apertureSegments: ringParts.length, apertureLeaves: blades.length, apertureFasteners: fasteners.count },
  };
}
