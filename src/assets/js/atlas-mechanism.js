/* One browser, four places. The frames and their routes belong to the same
   scene as the architecture; the caller owns resources and the animation clock. */
import * as THREE from "three";
import { brushedSurface } from "./atlas-details.js";

function roundedFrame(width, height, radius) {
  const path = new THREE.Shape();
  const x = width / 2, y = height / 2;
  path.moveTo(-x + radius, -y);
  path.lineTo(x - radius, -y);
  path.quadraticCurveTo(x, -y, x, -y + radius);
  path.lineTo(x, y - radius);
  path.quadraticCurveTo(x, y, x - radius, y);
  path.lineTo(-x + radius, y);
  path.quadraticCurveTo(-x, y, -x, y - radius);
  path.lineTo(-x, -y + radius);
  path.quadraticCurveTo(-x, -y, -x + radius, -y);
  return path;
}

export function addAtlasMechanism({ root, geo, mat, mesh, materials, textures, colors, destinations, isDisposed }) {
  const metal = brushedSurface(mat({ color: "#a3b3ad", roughness: .26, metalness: .94, envMapIntensity: 1.25 }));
  const copper = brushedSurface(mat({ color: "#b9714c", roughness: .3, metalness: .84, envMapIntensity: 1.1 }), .24);
  const light = mat({ color: "#e6edda", emissive: "#dfd7b9", emissiveIntensity: .85, roughness: .35, metalness: .55 });
  const core = new THREE.Group();
  root.add(core);
  const profile = roundedFrame(1.7, 1.26, .16);
  profile.holes.push(new THREE.Path(roundedFrame(1.49, 1.05, .08).getPoints(8).reverse()));
  const frameGeometry = geo(new THREE.ExtrudeGeometry(profile, {
    depth: .075, steps: 1, bevelEnabled: true, bevelSegments: 4,
    bevelSize: .023, bevelThickness: .023, curveSegments: 16,
  }));
  frameGeometry.translate(0, 0, -.04);
  const barGeometry = geo(new THREE.BoxGeometry(1.5, .018, .024));
  const dotGeometry = geo(new THREE.SphereGeometry(.023, 20, 12));
  const screenGeometry = geo(new THREE.PlaneGeometry(1.42, .85));
  const screwGeometry = geo(new THREE.CylinderGeometry(.02, .02, .028, 6));
  screwGeometry.rotateX(Math.PI / 2);
  const textureLoader = new THREE.TextureLoader();
  const images = ["anime", "lab", "arena", "axon"];
  const screenLoads = [];
  let loadedScreens = 0;
  const mounting = new THREE.Object3D();
  const frames = destinations.map((_, i) => {
    const group = new THREE.Group();
    core.add(group);
    mesh(group, frameGeometry, i === 1 ? copper : metal);
    mesh(group, barGeometry, i === 1 ? copper : metal, [0, .29, .025]);
    for (let dot = 0; dot < 3; dot++) mesh(group, dotGeometry, light, [-.55 + dot * .105, .415, .027]);
    let settle;
    screenLoads.push(new Promise(resolve => { settle = resolve; }));
    const texture = textureLoader.load(`/assets/images/project-${images[i]}.webp`, loaded => {
      if (isDisposed()) loaded.dispose();
      else loadedScreens++;
      settle();
    }, undefined, () => settle());
    texture.colorSpace = THREE.SRGBColorSpace;
    texture.repeat.set(1, .9);
    texture.offset.y = .05;
    texture.anisotropy = 4;
    textures.add(texture);
    const screenFinish = mat({ color: "#d9e5e0", map: texture, emissive: "#ffffff", emissiveMap: texture,
      emissiveIntensity: .28, roughness: .23, metalness: .05, clearcoat: .6,
      clearcoatRoughness: .2, envMapIntensity: .25, side: THREE.DoubleSide }, true);
    const screen = mesh(group, screenGeometry, screenFinish, [0, -.13, .035]);
    screen.castShadow = false;
    const screws = new THREE.InstancedMesh(screwGeometry, copper, 4);
    [[-.77, -.53], [.77, -.53], [-.77, .53], [.77, .53]].forEach(([x, y], n) => {
      mounting.position.set(x, y, .057);
      mounting.updateMatrix();
      screws.setMatrixAt(n, mounting.matrix);
    });
    group.add(screws);
    return group;
  });
  const meridian = mesh(core, geo(new THREE.TorusGeometry(1.3, .024, 12, 240)), copper);
  meridian.rotation.set(.8, .3, -.5);
  const graduations = new THREE.InstancedMesh(geo(new THREE.BoxGeometry(.017, .07, .024)), metal, 64);
  for (let i = 0; i < graduations.count; i++) {
    const angle = i / graduations.count * Math.PI * 2;
    mounting.position.set(Math.cos(angle) * 1.31, Math.sin(angle) * 1.31, .02);
    mounting.rotation.z = angle - Math.PI / 2;
    mounting.scale.y = i % 8 === 0 ? 1.7 : 1;
    mounting.updateMatrix();
    graduations.setMatrixAt(i, mounting.matrix);
  }
  meridian.add(graduations);

  const routes = destinations.map((position, i) => {
    const curve = new THREE.CubicBezierCurve3(new THREE.Vector3(),
      new THREE.Vector3(position[0] * .15, position[1] * .85, -1.2),
      new THREE.Vector3(position[0] * 1.15, position[1] * .35, -1.1), new THREE.Vector3(...position));
    const material = mat({ color: colors[i], metalness: .65, roughness: .32, emissive: colors[i],
      emissiveIntensity: .18, transparent: true, opacity: .4, depthWrite: false });
    const clock = { value: 0 }, selection = { value: 0 };
    material.onBeforeCompile = shader => {
      shader.uniforms.uRouteTime = clock;
      shader.uniforms.uRouteSelection = selection;
      shader.vertexShader = "varying vec2 vRoute;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvRoute = uv;");
      shader.fragmentShader = "varying vec2 vRoute;\nuniform float uRouteTime;\nuniform float uRouteSelection;\n" + shader.fragmentShader;
      shader.fragmentShader = shader.fragmentShader.replace("#include <emissivemap_fragment>", /* glsl */ `
        #include <emissivemap_fragment>
        float routeHead = fract(vRoute.x - uRouteTime * .12 + ${(.19 * i).toFixed(2)});
        float routeTail = exp(-routeHead * 31.);
        totalEmissiveRadiance += diffuse * routeTail * (1.8 + uRouteSelection * 2.4);
      `);
    };
    material.customProgramCacheKey = () => "atlas-route-current-" + i;
    const line = new THREE.Mesh(geo(new THREE.TubeGeometry(curve, 72, .012, 6, false)), material);
    root.add(line);
    return { curve, line, clock, selection };
  });
  const travelers = new THREE.InstancedMesh(geo(new THREE.SphereGeometry(1, 8, 6)), light, 12);
  const dummy = new THREE.Object3D();
  for (let i = 0; i < travelers.count; i++) travelers.setColorAt(i, colors[Math.floor(i / 3)]);
  travelers.frustumCulled = false;
  root.add(travelers);

  return {
    ready: Promise.all(screenLoads),
    update({ time, unfold, arrival, focus, night = 0 }) {
      light.emissiveIntensity = .65 + night * 1.6;
      const visibility = 1 - THREE.MathUtils.smoothstep(unfold, .05, .85);
      core.visible = travelers.visible = visibility > .01;
      core.scale.setScalar(visibility * (.85 + arrival * .15));
      core.rotation.set(.2 + Math.sin(time * .12) * .08, -.38 + Math.sin(time * .09) * .16, -.16);
      frames.forEach((frame, i) => {
        const fan = (i - 1.5) * (.17 + (1 - arrival) * .2);
        frame.position.set(fan * .78, fan * .32 + focus[i] * .11, fan * 1.3 + focus[i] * .72);
        frame.rotation.set(fan * .26, fan * .65 * (1 - focus[i]), fan * -.34 * (1 - focus[i]));
        frame.scale.setScalar(1 + focus[i] * .12);
      });
      meridian.rotation.z = -.5 + time * .06;
      routes.forEach(({ curve, line, clock, selection }, i) => {
        clock.value = time;
        selection.value = focus[i];
        line.visible = visibility > .01;
        line.material.opacity = (.38 + focus[i] * .38) * visibility;
        line.material.emissiveIntensity = .12 + night * .65 + focus[i] * .35;
        for (let n = 0; n < 3; n++) {
          curve.getPoint((time * .1 + n / 3 + i * .19) % 1, dummy.position);
          dummy.scale.setScalar((.022 + focus[i] * .022) * visibility);
          dummy.updateMatrix();
          travelers.setMatrixAt(i * 3 + n, dummy.matrix);
        }
      });
      travelers.instanceMatrix.needsUpdate = true;
    },
    stats() { return { coreFrames: frames.length, coreScreens: loadedScreens, coreFasteners: 16,
      coreGraduations: graduations.count, routeLights: travelers.count }; },
  };
}
