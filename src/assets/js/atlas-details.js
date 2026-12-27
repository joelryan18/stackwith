/* Close-up details for the Atlas. All geometry is local, seeded and instanced;
   the parent renderer owns every resource and the single animation clock. */
import * as THREE from "three";

// The authored architecture has no UVs. Object-space grain gives stone a real
// surface at every camera distance instead of sampling one texel everywhere.
export function stoneSurface(material, strength = .12) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = "varying vec3 vAtlasSurface;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvAtlasSurface = position;");
    shader.fragmentShader = /* glsl */ `
      varying vec3 vAtlasSurface;
      float atlasHash(vec3 p) {
        p = fract(p * .3183099 + vec3(.1, .2, .3));
        p *= 17.;
        return fract(p.x * p.y * p.z * (p.x + p.y + p.z));
      }
      float atlasNoise(vec3 p) {
        vec3 i = floor(p), f = fract(p);
        f = f * f * (3. - 2. * f);
        return mix(mix(mix(atlasHash(i), atlasHash(i + vec3(1,0,0)), f.x),
          mix(atlasHash(i + vec3(0,1,0)), atlasHash(i + vec3(1,1,0)), f.x), f.y),
          mix(mix(atlasHash(i + vec3(0,0,1)), atlasHash(i + vec3(1,0,1)), f.x),
          mix(atlasHash(i + vec3(0,1,1)), atlasHash(i + vec3(1,1,1)), f.x), f.y), f.z);
      }
    ` + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      float atlasFootprint = length(fwidth(vAtlasSurface)) * 56.;
      float atlasGrain = mix(.5, atlasNoise(vAtlasSurface * 56.), 1. - smoothstep(.65, 1.8, atlasFootprint));
      float atlasVein = atlasNoise(vAtlasSurface * 3.2);
      float atlasStratum = sin(vAtlasSurface.y * 52. + atlasVein * 3.) * .5 + .5;
      diffuseColor.rgb *= 1. - ${strength.toFixed(3)} * (.55 * atlasGrain + .3 * atlasVein + .15 * atlasStratum);
    `).replace("#include <roughnessmap_fragment>", /* glsl */ `
      #include <roughnessmap_fragment>
      roughnessFactor = clamp(roughnessFactor + (atlasGrain - .5) * .12, .08, 1.);
    `).replace("#include <normal_fragment_maps>", /* glsl */ `
      #include <normal_fragment_maps>
      // Surface-gradient bump mapping keeps the grain attached to the stone
      // when the camera moves, instead of perturbing a screen-space axis.
      vec3 atlasDx = dFdx(-vViewPosition), atlasDy = dFdy(-vViewPosition);
      vec3 atlasRx = cross(atlasDy, normal), atlasRy = cross(normal, atlasDx);
      float atlasDet = dot(atlasDx, atlasRx);
      float atlasHeight = atlasGrain * .0035 + atlasVein * .007;
      vec3 atlasGradient = sign(atlasDet) * (dFdx(atlasHeight) * atlasRx + dFdy(atlasHeight) * atlasRy);
      normal = normalize(max(abs(atlasDet), .000001) * normal - atlasGradient);
    `);
  };
  material.customProgramCacheKey = () => "atlas-stone-surface-2-" + strength;
  return material;
}

// Geometry-space brushing also works on the authored meshes without UVs.
// Derivative filtering prevents the fine machining lines from shimmering afar.
export function brushedSurface(material, patina = 0) {
  material.onBeforeCompile = shader => {
    shader.vertexShader = "varying vec3 vAtlasMetal;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvAtlasMetal = position;");
    shader.fragmentShader = "varying vec3 vAtlasMetal;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      float atlasTarnish = smoothstep(.3, .78, sin(vAtlasMetal.x * 5. + sin(vAtlasMetal.z * 7.))
        * cos(vAtlasMetal.y * 8. - vAtlasMetal.z * 3.) * .5 + .5);
      diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(.63, .82, .76), atlasTarnish * ${patina.toFixed(3)});
    `).replace("#include <roughnessmap_fragment>", /* glsl */ `
      #include <roughnessmap_fragment>
      float machining = vAtlasMetal.y * 285. + sin(vAtlasMetal.x * 3.) * .7;
      float detail = 1. - smoothstep(.4, 1.5, fwidth(machining));
      float groove = sin(machining) * .5 + .5;
      roughnessFactor = clamp(roughnessFactor + (groove - .5) * .1 * detail + atlasTarnish * ${patina.toFixed(3)} * .2, .08, .7);
    `);
  };
  material.customProgramCacheKey = () => "atlas-brushed-metal-2-" + patina;
  return material;
}

// Filtered growth lines sit inside the physical mineral material, so its
// reflection/refraction remains intact. Night reveals a quiet internal glow.
export function mineralSurface(material, night) {
  material.onBeforeCompile = shader => {
    shader.uniforms.uAtlasNight = night;
    shader.vertexShader = "varying vec3 vAtlasMineral;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvAtlasMineral = position;");
    shader.fragmentShader = "varying vec3 vAtlasMineral;\nuniform float uAtlasNight;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      float mineralWave = vAtlasMineral.y * 45. + sin(vAtlasMineral.x * 12. + vAtlasMineral.z * 9.) * .8;
      float mineralFootprint = fwidth(mineralWave);
      float mineralLine = pow(.5 + .5 * sin(mineralWave), 18.) * (1. - smoothstep(.6, 2., mineralFootprint));
      float mineralCloud = sin(vAtlasMineral.x * 7. - vAtlasMineral.y * 4.)
        * sin(vAtlasMineral.z * 8. + vAtlasMineral.y * 5.) * .5 + .5;
      diffuseColor.rgb *= .91 + mineralCloud * .09;
    `).replace("#include <emissivemap_fragment>", /* glsl */ `
      #include <emissivemap_fragment>
      totalEmissiveRadiance += vec3(.045, .22, .29) * (mineralLine * .8 + mineralCloud * .12) * uAtlasNight;
    `);
  };
  material.customProgramCacheKey = () => "atlas-mineral-growth-1";
  return material;
}

export function addAtlasDetails({ worlds, geo, mat, mesh, finishes, materials, random }) {
  const clock = { value: 0 };
  const dummy = new THREE.Object3D();
  const tint = new THREE.Color();
  const rings = [];
  const circle = geo(new THREE.CircleGeometry(1, 80));
  const block = geo(new THREE.BoxGeometry(1, 1, 1));
  const basalt = stoneSurface(mat({ color: "#3f4b41", roughness: .88, envMapIntensity: .32 }), .24);
  const warmMetal = brushedSurface(mat({ color: "#a79773", roughness: .3, metalness: .82, envMapIntensity: .85 }), .14);
  const warmLight = mat({ color: "#e9c291", emissive: "#f6b96e", emissiveIntensity: .65, roughness: .35 });

  // Columnar basalt under the cut plinths gives each floating island weight.
  const rock = geo(new THREE.CylinderGeometry(.82, .4, 1, 5, 1));
  worlds.forEach((world, worldIndex) => {
    const count = 58;
    const foundation = new THREE.InstancedMesh(rock, basalt, count);
    for (let i = 0; i < count; i++) {
      const angle = i / count * Math.PI * 2;
      const radius = 1.86 + random() * .34;
      const length = .28 + random() * .46;
      dummy.position.set(Math.cos(angle) * radius, -.23 - length * .32, Math.sin(angle) * radius);
      dummy.rotation.set((random() - .5) * .2, angle, (random() - .5) * .16);
      dummy.scale.set(.19 + random() * .17, length, .25 + random() * .16);
      dummy.updateMatrix();
      foundation.setMatrixAt(i, dummy.matrix);
      foundation.setColorAt(i, tint.setHSL(.25 + random() * .1, .09, .46 + random() * .2));
    }
    foundation.castShadow = foundation.receiveShadow = true;
    world.add(foundation);

    const radius = [2.64, 2.52, 2.71, 2.58][worldIndex];
    const trim = mesh(world, geo(new THREE.TorusGeometry(radius, .014, 6, 160)), warmMetal, [0, -.145, 0]);
    trim.rotation.x = Math.PI / 2;
    trim.castShadow = false;

    const focusMaterial = mat({ color: "#e3c59b", emissive: "#d8ac72", emissiveIntensity: .6, transparent: true, opacity: 0, depthWrite: false });
    const focusRing = mesh(world, geo(new THREE.TorusGeometry(radius + .055, .018, 6, 144)), focusMaterial, [0, -.1, 0]);
    focusRing.rotation.x = Math.PI / 2;
    focusRing.castShadow = false;
    rings.push(focusRing);
  });

  // A shallow reflecting pool with small ripples in its physical surface.
  const water = mat({ color: "#497f79", metalness: .48, roughness: .14, clearcoat: 1,
    clearcoatRoughness: .13, envMapIntensity: 1.3 }, true);
  water.onBeforeCompile = shader => {
    shader.uniforms.uAtlasTime = clock;
    shader.vertexShader = "varying vec3 vPoolPosition;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", "#include <begin_vertex>\nvPoolPosition = position;");
    shader.fragmentShader = "uniform float uAtlasTime;\nvarying vec3 vPoolPosition;\n" + shader.fragmentShader;
    shader.fragmentShader = shader.fragmentShader.replace("#include <color_fragment>", /* glsl */ `
      #include <color_fragment>
      vec2 poolUv = vPoolPosition.xy * 9.;
      float poolWave = sin(poolUv.x + sin(poolUv.y * 1.2 + uAtlasTime * .22))
        * sin(poolUv.y - sin(poolUv.x * .8 - uAtlasTime * .17));
      float caustic = pow(1. - abs(poolWave), 16.);
      diffuseColor.rgb += vec3(.13, .21, .12) * caustic;
    `).replace("#include <normal_fragment_maps>", /* glsl */ `
      #include <normal_fragment_maps>
      float ripple = length(vPoolPosition.xy + vec2(.25, -.2)) * 48. - uAtlasTime * 1.6;
      float waterHeight = sin(ripple) * .002 + poolWave * .004;
      vec3 waterDx = dFdx(-vViewPosition), waterDy = dFdy(-vViewPosition);
      vec3 waterRx = cross(waterDy, normal), waterRy = cross(normal, waterDx);
      float waterDet = dot(waterDx, waterRx);
      vec3 waterGradient = sign(waterDet) * (dFdx(waterHeight) * waterRx + dFdy(waterHeight) * waterRy);
      normal = normalize(max(abs(waterDet), .000001) * normal - waterGradient);
    `);
  };
  water.customProgramCacheKey = () => "atlas-pool-caustic";
  const pool = mesh(worlds[0], circle, water, [-.28, .072, -1.15]);
  pool.rotation.x = -Math.PI / 2;
  pool.scale.set(.45, .36, 1);
  pool.castShadow = false;
  const poolRim = mesh(worlds[0], geo(new THREE.TorusGeometry(.46, .035, 10, 80)), finishes.Chalk, [-.28, .069, -1.15]);
  poolRim.rotation.x = Math.PI / 2;
  poolRim.scale.y = .8;

  // Fine planting stays in the open part of the garden, clear of the stairs.
  const blade = geo(new THREE.PlaneGeometry(.014, .075, 1, 3));
  blade.translate(0, .0375, 0);
  const grassMaterial = mat({ color: "#809660", roughness: .92, side: THREE.DoubleSide });
  grassMaterial.onBeforeCompile = shader => {
    shader.uniforms.uAtlasTime = clock;
    shader.vertexShader = "uniform float uAtlasTime;\n" + shader.vertexShader;
    shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", /* glsl */ `
      #include <begin_vertex>
      #ifdef USE_INSTANCING
        transformed.x += sin(uAtlasTime * .85 + instanceMatrix[3].x * 3. + instanceMatrix[3].z * 2.) * position.y * .2;
      #endif
    `);
  };
  grassMaterial.customProgramCacheKey = () => "atlas-grass";
  const grass = new THREE.InstancedMesh(blade, grassMaterial, 760);
  const path = Array.from({ length: 9 }, (_, i) => [.53 + Math.sin(i) * .16, -.85 - i * .13]);
  for (let i = 0; i < grass.count; i++) {
    const angle = Math.PI + random() * Math.PI;
    const radius = 1.15 + random() * 1.12;
    const x = Math.cos(angle) * radius, z = Math.sin(angle) * radius;
    // Keep the pool and the authored approach to the gate readable.
    const nearPool = Math.hypot((x + .28) / .55, (z + 1.15) / .45) < 1;
    const nearStair = Math.abs(x + 1.12) < .38;
    const nearPath = path.some(([px, pz]) => Math.abs(x - px) < .24 && Math.abs(z - pz) < .2);
    dummy.position.set(x, .045, z);
    dummy.rotation.set(0, random() * Math.PI, (random() - .5) * .18);
    const size = nearPool || nearStair || nearPath ? 0 : .65 + random() * .85;
    dummy.scale.set(size, size, size);
    dummy.updateMatrix();
    grass.setMatrixAt(i, dummy.matrix);
    grass.setColorAt(i, tint.setHSL(.21 + random() * .05, .23, .43 + random() * .2));
  }
  grass.receiveShadow = true;
  worlds[0].add(grass);

  // Thin mineral facet edges catch light without a fullscreen bloom wash.
  const facets = [];
  worlds[1].traverse(object => { if (object.isMesh && object.material === finishes.Crystal) facets.push(object); });
  const edgeMaterial = new THREE.LineBasicMaterial({ color: "#c1e4df", transparent: true, opacity: .24, depthWrite: false });
  // Register the non-standard material with the parent resource owner.
  materials.add(edgeMaterial);
  facets.forEach(object => {
    const edges = new THREE.LineSegments(geo(new THREE.EdgesGeometry(object.geometry, 28)), edgeMaterial);
    object.add(edges);
  });

  const lens = mesh(worlds[1], geo(new THREE.IcosahedronGeometry(.27, 1)), finishes.Crystal, [1.1, 1.6, .12]);
  const lensRing = mesh(worlds[1], geo(new THREE.TorusGeometry(.47, .012, 6, 64)), warmMetal, [1.1, 1.6, .12]);
  lensRing.rotation.set(.5, .2, .25);

  // Inset lights belong to the stadium's architecture, below the silver rail.
  const lights = new THREE.InstancedMesh(block, warmLight, 44);
  for (let i = 0; i < lights.count; i++) {
    const angle = i / lights.count * Math.PI * 2;
    dummy.position.set(Math.cos(angle) * 2.61, .61, Math.sin(angle) * 2.61);
    dummy.rotation.set(0, -angle, 0);
    dummy.scale.set(.015, .045, .12);
    dummy.updateMatrix();
    lights.setMatrixAt(i, dummy.matrix);
  }
  worlds[2].add(lights);
  const innerRail = mesh(worlds[2], geo(new THREE.TorusGeometry(1.44, .012, 6, 120)), warmMetal, [0, .086, 0]);
  innerRail.rotation.x = Math.PI / 2;
  innerRail.castShadow = false;

  // Sample the authored roofs before staging to keep every lit window inside
  // its actual tower. No hard-coded guesses about the random Blender heights.
  worlds[3].updateWorldMatrix(true, true);
  const roofRay = new THREE.Raycaster();
  const down = new THREE.Vector3(0, -1, 0);
  const windows = [];
  const architecture = worlds[3].children.filter(object => object.isMesh && object.material === finishes.Porcelain);
  for (let ix = -3; ix <= 3; ix++) for (let iz = -3; iz <= 3; iz++) {
    if (ix * ix + iz * iz > 11 || (ix < 0 && iz < 0)) continue;
    const x = ix * .49, z = iz * .49;
    roofRay.set(new THREE.Vector3(x, 4, z), down);
    const roof = roofRay.intersectObjects(architecture, false)[0]?.point.y || 0;
    for (let y = .21; y < roof - .07; y += .13) {
      for (const face of [-1, 1]) {
        if (random() > .45) windows.push([x + face * .165, y, z - .075, .008, .035, .065]);
        if (random() > .45) windows.push([x + .07, y, z + face * .175, .06, .035, .008]);
      }
    }
  }
  const glazing = new THREE.InstancedMesh(block, warmLight, windows.length);
  windows.forEach(([x, y, z, sx, sy, sz], i) => {
    dummy.position.set(x, y, z);
    dummy.rotation.set(0, 0, 0);
    dummy.scale.set(sx, sy, sz);
    dummy.updateMatrix();
    glazing.setMatrixAt(i, dummy.matrix);
  });
  worlds[3].add(glazing);

  // Close-up life is specific to each place. These small motions share the
  // parent clock and are instanced where possible, including the garden flock.
  const petalGeometry = geo(new THREE.BufferGeometry());
  petalGeometry.setAttribute("position", new THREE.Float32BufferAttribute([
    0, .085, 0, -.038, 0, .022, 0, -.085, 0,
    0, .085, 0, 0, -.085, 0, .038, 0, .022,
  ], 3));
  petalGeometry.computeVertexNormals();
  const petalMaterial = mat({ color: "#e1b49a", roughness: .68, side: THREE.DoubleSide });
  const petals = new THREE.InstancedMesh(petalGeometry, petalMaterial, 28);
  petals.frustumCulled = false;
  worlds[0].add(petals);
  const petalPhases = Array.from({ length: petals.count }, () => random() * Math.PI * 2);

  const satellites = new THREE.Group();
  satellites.position.set(1.1, 1.6, .12);
  worlds[1].add(satellites);
  const satelliteGeometry = geo(new THREE.OctahedronGeometry(.13, 0));
  for (let i = 0; i < 3; i++) {
    const angle = i / 3 * Math.PI * 2;
    const shard = mesh(satellites, satelliteGeometry, finishes.Crystal, [Math.cos(angle) * .58, Math.sin(angle) * .36, Math.sin(angle) * .34]);
    shard.rotation.set(.3, angle, -.35);
    shard.scale.set(.58, 1.45, .58);
  }
  const runners = new THREE.InstancedMesh(block, warmLight, 8);
  runners.frustumCulled = false;
  worlds[2].add(runners);

  const circuit = new THREE.CurvePath();
  const circuitPoints = [[-1.64, .12, -.2], [-1.64, .12, 1.12], [1.12, .12, 1.12],
    [1.12, .12, -1.22], [-.88, .12, -1.22], [-.88, .12, -.2], [-1.64, .12, -.2]].map(p => new THREE.Vector3(...p));
  for (let i = 1; i < circuitPoints.length; i++) circuit.add(new THREE.LineCurve3(circuitPoints[i - 1], circuitPoints[i]));
  const circuitMaterial = new THREE.LineBasicMaterial({ color: "#bca889", transparent: true, opacity: .36 });
  materials.add(circuitMaterial);
  const conduit = new THREE.Line(geo(new THREE.BufferGeometry().setFromPoints(circuit.getPoints(96))), circuitMaterial);
  worlds[3].add(conduit);
  const signals = new THREE.InstancedMesh(block, warmLight, 14);
  signals.frustumCulled = false;
  worlds[3].add(signals);
  const tangent = new THREE.Vector3();

  return {
    windows: windows.length,
    update(time, hovered, focus = [0, 0, 0, 0], night = 0) {
      clock.value = time;
      warmLight.emissiveIntensity = .5 + night * 3.1;
      edgeMaterial.opacity = .18 + night * .18;
      lens.position.y = 1.6 + Math.sin(time * .55) * .06;
      lens.rotation.set(time * .06, time * .11, .2);
      lensRing.rotation.z = .25 + time * .035;
      satellites.rotation.set(.1, time * .14, -.12 + Math.sin(time * .22) * .12);
      satellites.scale.setScalar(1 + focus[1] * .2);
      for (let i = 0; i < petals.count; i++) {
        const phase = petalPhases[i];
        const angle = phase + time * .13;
        const radius = .72 + (i % 7) * .21;
        dummy.position.set(Math.cos(angle) * radius, .45 + (i % 5) * .21 + Math.sin(angle * 1.4 + phase) * .18, Math.sin(angle) * radius);
        dummy.rotation.set(angle * .7, phase + time * .27, Math.sin(time * .8 + phase) * .65);
        dummy.scale.setScalar(.34 + focus[0] * .38 + (i % 3) * .08);
        dummy.updateMatrix();
        petals.setMatrixAt(i, dummy.matrix);
      }
      petals.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < runners.count; i++) {
        const angle = time * .24 + i / runners.count * Math.PI * 2;
        dummy.position.set(Math.cos(angle) * 1.41, .12, Math.sin(angle) * 1.41);
        dummy.rotation.set(0, -angle, 0);
        dummy.scale.set(.026, .022 + focus[2] * .018, .1);
        dummy.updateMatrix();
        runners.setMatrixAt(i, dummy.matrix);
      }
      runners.instanceMatrix.needsUpdate = true;
      for (let i = 0; i < signals.count; i++) {
        const position = (time * .035 + i / signals.count) % 1;
        circuit.getPoint(position, dummy.position);
        circuit.getTangent(position, tangent);
        dummy.rotation.set(0, Math.atan2(tangent.x, tangent.z), 0);
        dummy.scale.set(.025, .02 + focus[3] * .015, .08);
        dummy.updateMatrix();
        signals.setMatrixAt(i, dummy.matrix);
      }
      signals.instanceMatrix.needsUpdate = true;
      rings.forEach((ring, i) => {
        ring.material.opacity = i === hovered ? .8 : 0;
        ring.visible = i === hovered;
      });
    },
  };
}
