/* The Atlas's optical bench. Etched glass, light paths and airborne motes are
   all scene geometry. The host owns resources, the clock and reduced motion. */
import * as THREE from "three";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";

const TAU = Math.PI * 2;
const smooth = THREE.MathUtils.smoothstep;
const settle = (value, start, end) => 1 - Math.pow(1 - THREE.MathUtils.clamp((value - start) / (end - start), 0, 1), 3);

// An authored reflection environment: long softboxes draw clean highlights
// along the metal and glass. Built locally once; no HDR download or cube loop.
export function createAtlasStudio(renderer) {
  const studio = new THREE.Scene();
  studio.background = new THREE.Color("#242e32");
  const geometry = new THREE.PlaneGeometry(1, 1);
  const finishes = [];
  const panels = [
    { at: [-5, 8, 5], size: [5, 8], color: "#fff0d1", power: 4.1 },
    { at: [6, 3, -4], size: [2, 10], color: "#c7edf7", power: 3.6 },
    { at: [1, -5, 4], size: [8, 2], color: "#7dada4", power: .85 },
    { at: [-7, 0, -3], size: [1.2, 7], color: "#e4a178", power: 2.2 },
    { at: [0, 10, -1], size: [8, 5], color: "#eef5ed", power: 1.5 },
  ];
  panels.forEach(({ at, size, color, power }) => {
    const material = new THREE.MeshBasicMaterial({ color: new THREE.Color(color).multiplyScalar(power), side: THREE.DoubleSide });
    finishes.push(material);
    const panel = new THREE.Mesh(geometry, material);
    panel.position.set(...at);
    panel.scale.set(...size, 1);
    panel.lookAt(0, 0, 0);
    studio.add(panel);
  });
  const pmrem = new THREE.PMREMGenerator(renderer);
  try { return pmrem.fromScene(studio, .035); }
  finally {
    geometry.dispose();
    finishes.forEach(material => material.dispose());
    pmrem.dispose();
  }
}

// A single restrained optical finish. HTML stays outside the renderer and is
// never blurred or distorted. The pass uses the host's real uniform references.
export function createAtlasOpticalPass() {
  return new ShaderPass(new THREE.ShaderMaterial({
    depthTest: false, depthWrite: false,
    uniforms: {
      tDiffuse: { value: null },
      uResolution: { value: new THREE.Vector2(1, 1) },
      uFocus: { value: new THREE.Vector2(.56, .57) },
      uTravel: { value: 0 },
      uNight: { value: 0 },
    },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform sampler2D tDiffuse;
      uniform vec2 uResolution;
      uniform vec2 uFocus;
      uniform float uTravel;
      uniform float uNight;
      varying vec2 vUv;
      void main() {
        vec2 p = vUv - uFocus;
        float edge = smoothstep(.23, .8, length(p));
        // Less than a pixel of dispersion only at the periphery while moving.
        vec2 shift = p / uResolution * edge * uTravel * .65;
        vec3 color = texture2D(tDiffuse, vUv).rgb;
        color.r = texture2D(tDiffuse, vUv + shift).r;
        color.b = texture2D(tDiffuse, vUv - shift).b;
        float luma = dot(color, vec3(.2126, .7152, .0722));
        vec3 shadows = mix(vec3(.91, .98, 1.035), vec3(.86, .98, 1.08), uNight);
        vec3 highlights = vec3(1.035, 1.008, .965);
        color *= mix(shadows, highlights, smoothstep(.04, .8, luma));
        color *= 1. - edge * .13;
        gl_FragColor = vec4(color, 1.);
      }
    `,
  }));
}

export function addAtlasOptics({ root, worlds, geo, mat, materials, colors }) {
  const time = { value: 0 };
  const night = { value: 0 };
  const focus = { value: new THREE.Vector4() };
  const tint = { value: new THREE.Color("#d4a272") };
  const dayTint = new THREE.Color("#d4a272"), nightTint = new THREE.Color("#8ac8d3");
  const visibility = { value: 1 };
  const assembly = { value: 1 };
  const pixelRatio = { value: 1 };
  const register = material => { materials.add(material); return material; };

  const optics = new THREE.Group();
  optics.position.z = -1.45;
  optics.rotation.set(.12, -.15, -.08);
  root.add(optics);

  // The glass carries fine, derivative-filtered engravings rather than a
  // screen overlay. Their perspective and occlusion follow the actual lens.
  const etching = register(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.DoubleSide,
    extensions: { derivatives: true },
    blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, uTint: tint, uVisibility: visibility, uFocus: focus, uNight: night, uAssembly: assembly },
    vertexShader: /* glsl */ `
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec2 vUv;
      uniform float uTime;
      uniform float uVisibility;
      uniform float uNight;
      uniform float uAssembly;
      uniform vec3 uTint;
      uniform vec4 uFocus;
      float fineLine(float value, float width) {
        float footprint = max(fwidth(value), .0005);
        return 1. - smoothstep(width, width + footprint * 1.3, abs(value));
      }
      void main() {
        vec2 p = (vUv - .5) * 2.;
        float r = length(p);
        float a = atan(p.y, p.x);
        float rim = fineLine(r - .965, .0011) + fineLine(r - .93, .0006) * .5;
        float band = smoothstep(.57, .67, r) * (1. - smoothstep(.9, .92, r));
        float phase = a + sin(a * 3. - uTime * .07) * .11;
        float wave = r * 40. + sin(phase * 4. + r * 4.) * .68;
        // Differentiate before fract: differentiating its seam creates wide
        // flashes and broken lines as the etching moves across pixel centers.
        float ringFootprint = max(fwidth(wave), .001);
        float rings = (1. - smoothstep(.012, .012 + ringFootprint * .72, abs(fract(wave) - .5))) * band;
        rings *= 1. - smoothstep(.48, 1., ringFootprint);
        float ribs = fineLine(sin(a * 96.), .035) * smoothstep(.937, .945, r) * (1. - smoothstep(.956, .963, r));
        float beam = pow(max(0., cos(a - uTime * .08)), 36.);
        float selected = pow(max(0., dot(normalize(p + .0001), normalize(vec2(-2.8, 2.55)))), 12.) * uFocus.x;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(2.65, 2.2)))), 12.) * uFocus.y;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(2.8, -2.2)))), 12.) * uFocus.z;
        selected += pow(max(0., dot(normalize(p + .0001), normalize(vec2(-2.75, -2.55)))), 12.) * uFocus.w;
        float inner = fineLine(r - .25 - sin(a * 6. + uTime * .12) * .006, .001);
        // One calibration sweep follows the physical lens seating. Its light
        // stays on the engraved lines; it never washes over the architecture.
        float calibrated = smoothstep(r - .1, r + .05, uAssembly * 1.18);
        float reading = exp(-pow((r - uAssembly * 1.22) * 24., 2.)) * (1. - smoothstep(.86, 1., uAssembly));
        float alpha = (rim * .24 + rings * (.025 + calibrated * .022 + beam * .1 + selected * .18 + reading * .28)
          + ribs * (.12 + calibrated * .16) + inner * .16) * uVisibility;
        alpha *= 1. + uNight * .22;
        vec3 color = mix(uTint, vec3(.35, .76, .8), smoothstep(-.5, .7, p.x));
        gl_FragColor = vec4(color * 1.1, alpha);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }));
  const glass = new THREE.Mesh(geo(new THREE.CircleGeometry(5.95, 192)), etching);
  optics.add(glass);

  const titanium = mat({ color: "#91aaa9", roughness: .25, metalness: .94, envMapIntensity: 1.15 });
  const copper = mat({ color: "#c58f66", roughness: .27, metalness: .88, envMapIntensity: 1.2 });
  const barrelProfile = [
    [1.24, -.22], [1.34, -.22], [1.38, -.16], [1.38, -.07], [1.31, -.04],
    [1.31, .09], [1.27, .12], [1.24, .12],
  ].map(([radius, height]) => new THREE.Vector2(radius, height));
  const barrel = new THREE.Mesh(geo(new THREE.LatheGeometry(barrelProfile, 128)), titanium);
  barrel.rotation.x = Math.PI / 2;
  barrel.position.z = 1.12;
  barrel.castShadow = barrel.receiveShadow = true;
  optics.add(barrel);

  const gimbal = new THREE.Group();
  gimbal.position.z = 1.02;
  optics.add(gimbal);
  const orbitA = new THREE.Mesh(geo(new THREE.TorusGeometry(1.61, .026, 12, 192)), copper);
  orbitA.rotation.set(.44, .8, -.3);
  const orbitB = new THREE.Mesh(geo(new THREE.TorusGeometry(1.78, .018, 10, 192)), titanium);
  orbitB.rotation.set(-.72, -.22, .28);
  gimbal.add(orbitA, orbitB);
  const marks = new THREE.InstancedMesh(geo(new THREE.BoxGeometry(.015, .055, .025)), copper, 96);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < marks.count; i++) {
    const a = i / marks.count * TAU;
    dummy.position.set(Math.cos(a) * 1.38, Math.sin(a) * 1.38, 1.31);
    dummy.rotation.z = a - Math.PI / 2;
    dummy.scale.set(1, i % 8 ? 1 : 1.8, 1);
    dummy.updateMatrix();
    marks.setMatrixAt(i, dummy.matrix);
  }
  optics.add(marks);

  const coating = register(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, side: THREE.FrontSide,
    uniforms: { uTime: time, uNight: night, uVisibility: visibility, uTint: tint },
    vertexShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;
      void main() {
        vec4 view = modelViewMatrix * vec4(position, 1.);
        vNormal = normalize(normalMatrix * normal);
        vView = -view.xyz;
        vLocal = position;
        gl_Position = projectionMatrix * view;
      }
    `,
    fragmentShader: /* glsl */ `
      varying vec3 vNormal;
      varying vec3 vView;
      varying vec3 vLocal;
      uniform float uTime;
      uniform float uNight;
      uniform float uVisibility;
      uniform vec3 uTint;
      void main() {
        float fresnel = pow(1. - max(0., dot(normalize(vNormal), normalize(vView))), 3.);
        float reflection = pow(max(0., dot(normalize(vNormal), normalize(vec3(-.5, .8, .4)))), 46.);
        float film = .5 + .5 * sin(fresnel * 12. + vLocal.y * 2.);
        vec3 color = mix(vec3(.22, .55, .6), uTint, film);
        color += reflection * vec3(.85, .94, .92);
        float alpha = fresnel * (.24 + uNight * .08) + reflection * .35 + .014;
        gl_FragColor = vec4(color, alpha * uVisibility);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }
    `,
  }));
  const lens = new THREE.Mesh(geo(new THREE.SphereGeometry(1.24, 64, 32)), coating);
  lens.scale.z = .5;
  lens.position.z = 1.64;
  optics.add(lens);

  // A thin toroidal current has actual spatial depth. Animate each point on
  // the GPU; no per-frame array upload, one draw call at either quality level.
  const count = 960;
  let activeMotes = count;
  const data = new Float32Array(count * 4);
  const vertices = new Float32Array(count * 3);
  let seed = 9031;
  const random = () => ((seed = (1664525 * seed + 1013904223) >>> 0) / 4294967296);
  for (let i = 0; i < count; i++) data.set([random() * TAU, random(), random(), random()], i * 4);
  const currentGeometry = geo(new THREE.BufferGeometry());
  currentGeometry.setAttribute("position", new THREE.BufferAttribute(vertices, 3));
  currentGeometry.setAttribute("aOrbit", new THREE.BufferAttribute(data, 4));
  const current = new THREE.Points(currentGeometry, register(new THREE.ShaderMaterial({
    transparent: true, depthWrite: false, blending: THREE.AdditiveBlending,
    uniforms: { uTime: time, uVisibility: visibility, uTint: tint, uPixelRatio: pixelRatio, uNight: night },
    vertexShader: /* glsl */ `
      attribute vec4 aOrbit;
      uniform float uTime;
      uniform float uPixelRatio;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float a = aOrbit.x + uTime * (.018 + aOrbit.y * .012);
        float radius = 4.85 + aOrbit.y * 1.36;
        vec3 p = vec3(cos(a) * radius, sin(a) * radius, sin(a * 2. + aOrbit.z * 6.28) * .42 - .2);
        vec4 view = modelViewMatrix * vec4(p, 1.);
        gl_Position = projectionMatrix * view;
        gl_PointSize = clamp((.35 + aOrbit.w * .8) * 44. * uPixelRatio / max(1., -view.z), .65, 3.5 * uPixelRatio);
        vAlpha = (.15 + aOrbit.w * .35) * (.45 + .55 * pow(.5 + .5 * cos(a + .8), 3.));
        vMix = .5 + .5 * cos(a);
      }
    `,
    fragmentShader: /* glsl */ `
      uniform vec3 uTint;
      uniform float uVisibility;
      uniform float uNight;
      varying float vAlpha;
      varying float vMix;
      void main() {
        float d = length(gl_PointCoord - .5) * 2.;
        float alpha = (1. - smoothstep(.05, 1., d)) * vAlpha * uVisibility * (1. + uNight * .5);
        gl_FragColor = vec4(mix(uTint, vec3(.4, .8, .85), vMix) * 1.7, alpha);
      }
    `,
  })));
  current.frustumCulled = false;
  optics.add(current);

  // Each plinth has a soft pool of suspended light and a narrow orbit. Its
  // shape is world-specific, and selection reveals the finer contour lines.
  const halos = worlds.map((world, index) => {
    const strength = { value: .25 };
    const material = register(new THREE.ShaderMaterial({
      transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending,
      uniforms: { uTime: time, uTint: { value: colors[index] }, uStrength: strength, uNight: night },
      vertexShader: /* glsl */ `
        varying vec2 vUv;
        void main() {
          vUv = uv;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.);
        }
      `,
      fragmentShader: /* glsl */ `
        varying vec2 vUv;
        uniform float uTime;
        uniform vec3 uTint;
        uniform float uStrength;
        uniform float uNight;
        void main() {
          vec2 p = (vUv - .5) * 2.;
          float r = length(p);
          float a = atan(p.y, p.x);
          float ring = exp(-pow((r - .8) * 140., 2.));
          float pool = exp(-r * r * 5.) * .15;
          float arcs = exp(-pow((r - .87) * 170., 2.)) * pow(.5 + .5 * sin(a * 3. + uTime * .16), 8.);
          float alpha = (pool + ring * .5 + arcs * .4) * uStrength * (1. + uNight * .35);
          gl_FragColor = vec4(uTint, alpha);
        }
      `,
    }));
    const halo = new THREE.Mesh(geo(new THREE.PlaneGeometry(7.3, 7.3)), material);
    halo.position.y = -.44;
    halo.rotation.x = -Math.PI / 2;
    world.add(halo);
    return { halo, strength };
  });

  return {
    update({ time: clock, unfold, arrival, assembly: progress = 1, focus: weights, night: darkness, mobile, ratio }) {
      time.value = clock;
      night.value = darkness;
      focus.value.set(...weights);
      visibility.value = (1 - smooth(unfold, .12, .86)) * (.45 + arrival * .55);
      assembly.value = settle(progress, .2, 1);
      optics.visible = visibility.value > .005;
      optics.scale.setScalar(1 + unfold * .7);
      tint.value.copy(dayTint).lerp(nightTint, darkness * .65);
      weights.forEach((weight, i) => tint.value.lerp(colors[i], weight * .55));
      const barrelSeat = 1 - settle(progress, .04, .65);
      const gimbalSeat = 1 - settle(progress, .15, .83);
      const lensSeat = 1 - settle(progress, .32, 1);
      barrel.position.z = 1.12 + barrelSeat * .82;
      marks.position.z = barrelSeat * .82;
      glass.rotation.z = -barrelSeat * .14;
      gimbal.position.z = 1.02 + gimbalSeat * .48;
      gimbal.rotation.z = clock * .035 + gimbalSeat * .42;
      orbitA.rotation.y = .8 + Math.sin(clock * .11) * .22 + gimbalSeat * .55;
      orbitB.rotation.x = -.72 + Math.sin(clock * .09) * .13 - gimbalSeat * .7;
      lens.position.z = 1.64 + lensSeat * 1.35;
      lens.scale.z = .5 + lensSeat * .06;
      pixelRatio.value = ratio;
      activeMotes = mobile ? 420 : count;
      currentGeometry.setDrawRange(0, activeMotes);
      halos.forEach(({ strength, halo }, i) => {
        strength.value = .14 + weights[i] * .68 + unfold * .07;
        halo.scale.setScalar(1 + weights[i] * .045);
      });
    },
    stats() { return { opticalEtchings: true, opticalMotes: activeMotes, opticalGraduations: marks.count, worldHalos: halos.length }; },
  };
}
