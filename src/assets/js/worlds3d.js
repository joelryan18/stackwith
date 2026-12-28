/* The Impossible Atlas. Blender-authored architecture, deterministic planting,
   and a perspective journey. The static poster is rendered from this scene. */
import * as THREE from "three";
import { GLTFLoader } from "three/examples/jsm/loaders/GLTFLoader.js";
import { DRACOLoader } from "three/examples/jsm/loaders/DRACOLoader.js";
import { EffectComposer } from "three/examples/jsm/postprocessing/EffectComposer.js";
import { RenderPass } from "three/examples/jsm/postprocessing/RenderPass.js";
import { SSAOPass } from "three/examples/jsm/postprocessing/SSAOPass.js";
import { OutputPass } from "three/examples/jsm/postprocessing/OutputPass.js";
import { ShaderPass } from "three/examples/jsm/postprocessing/ShaderPass.js";
import { FXAAShader } from "three/examples/jsm/shaders/FXAAShader.js";
import { UnrealBloomPass } from "three/examples/jsm/postprocessing/UnrealBloomPass.js";
import { addAtlasDetails, stoneSurface, brushedSurface, mineralSurface } from "./atlas-details.js";
import { addAtlasAtmosphere } from "./atlas-atmosphere.js";
import { addAtlasMechanism } from "./atlas-mechanism.js";
import { addAtlasOptics, createAtlasStudio, createAtlasOpticalPass } from "./atlas-optics.js";

const clamp = THREE.MathUtils.clamp;
const mix = THREE.MathUtils.lerp;
const smooth = (a, b, value) => {
  const t = clamp((value - a) / (b - a), 0, 1);
  return t * t * (3 - 2 * t);
};
const settle = (start, end, value) => 1 - Math.pow(1 - clamp((value - start) / (end - start), 0, 1), 3);
const backgrounds = ["#070c0e", "#0b1410", "#071218", "#170e09", "#0c1415"].map(c => new THREE.Color(c));
const atmospheres = ["#e77b3b", "#b9c384", "#6cc6da", "#f58a41", "#9bced1"].map(c => new THREE.Color(c));

export async function createWorlds(canvas, { signal } = {}) {
  const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true, stencil: false, powerPreference: "high-performance" });
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.03;
  renderer.shadowMap.enabled = true;
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.shadowMap.autoUpdate = false;
  renderer.info.autoReset = false;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, .1, 150);
  const root = new THREE.Group();
  scene.add(root);
  const geometries = new Set();
  const materials = new Set();
  const textures = new Set();
  const draco = new DRACOLoader().setDecoderPath("/assets/3d/draco/").setWorkerLimit(2);
  let environmentTarget;
  let isDisposed = false;
  let aspect = 1;
  let lastProgress = -1;
  let lastTurn = -1;
  let lastShadowTime = -1;
  let lastStage = -1;
  let lastShadowExtent = -1;
  let lastNight = -1;
  let lastDetail = -1;
  let separation = 2.8;
  let opened = [0, 0, 0, 0];
  let activeWorld = -1;
  let authoredMeshes = 0;
  let authoredTriangles = 0;
  let hoveredWorld = -1;
  let viewportWidth = 0;
  let viewportHeight = 0;
  let pixelRatio = 1;
  let post;
  let postFailed = false;
  let postEnabled = false;
  let mobile = false;
  let offsetX = Infinity;
  let offsetY = Infinity;
  const raycaster = new THREE.Raycaster();
  const hitPoint = new THREE.Vector2();
  const projected = new THREE.Vector3();
  const cameraRight = new THREE.Vector3();
  const color = new THREE.Color();
  const atmosphereColor = new THREE.Color();
  const target = new THREE.Vector3();
  const look = new THREE.Vector3();

  function dispose() {
    if (isDisposed) return;
    isDisposed = true;
    disposePost();
    geometries.forEach(g => g.dispose());
    materials.forEach(m => m.dispose());
    textures.forEach(t => t.dispose());
    environmentTarget?.dispose();
    scene.traverse(object => { if (object.isLight) object.shadow?.dispose(); });
    draco.dispose();
    renderer.dispose();
  }
  function disposePost() {
    if (!post) return;
    post.passes.forEach(pass => pass.dispose());
    // r160's SSAOPass.dispose omits its noise texture and AO shader material.
    post.ao?.noiseTexture?.dispose();
    post.ao?.ssaoMaterial?.dispose();
    post.composer.dispose();
    post = null;
  }
  function preparePost() {
    if (post || postFailed) return;
    const composer = new EffectComposer(renderer);
    post = { composer, passes: [] };
    try {
      // r160 SSAOPass only renders normals/depth, then multiplies its AO into
      // the preceding color buffer. It needs a real RenderPass as its input.
      const beauty = new RenderPass(scene, camera);
      const ao = new SSAOPass(scene, camera, 1, 1, 12);
      ao.kernelRadius = .52;
      ao.minDistance = .0008;
      ao.maxDistance = .035;
      // Glass engravings and light veils must not become solid occluders when
      // SSAO substitutes its normal material. Keep its own restoration cache.
      const overrideVisibility = ao.overrideVisibility.bind(ao);
      ao.overrideVisibility = () => {
        overrideVisibility();
        scene.traverse(object => {
          if (object.isMesh && object.material?.depthWrite === false) object.visible = false;
        });
      };
      post.ao = ao;
      const bloom = new UnrealBloomPass(new THREE.Vector2(1, 1), .38, .4, 1.25);
      post.bloom = bloom;
      const optical = createAtlasOpticalPass();
      post.optical = optical;
      post.passes.push(beauty, ao, bloom, optical, new OutputPass());
      const fxaa = new ShaderPass(FXAAShader);
      post.fxaa = fxaa;
      post.passes.push(fxaa);
      post.passes.forEach(pass => composer.addPass(pass));
    } catch (error) {
      disposePost();
      postFailed = true;
      console.warn("[atlas] Contact shading unavailable:", error.message);
    }
  }
  function geo(g) { geometries.add(g); return g; }
  function mat(options, physical = false) {
    const material = physical ? new THREE.MeshPhysicalMaterial(options) : new THREE.MeshStandardMaterial(options);
    materials.add(material);
    return material;
  }
  function mesh(parent, geometry, material, position = [0, 0, 0]) {
    const object = new THREE.Mesh(geometry, material);
    object.position.set(...position);
    object.castShadow = object.receiveShadow = true;
    parent.add(object);
    return object;
  }
  // Seeded random keeps every tree, stone and poster identical between loads.
  let seed = 71;
  function random() { seed = (1664525 * seed + 1013904223) >>> 0; return seed / 4294967296; }
  try {
    const response = await fetch("/assets/3d/worlds-atlas.glb", { signal });
    if (!response.ok) throw new Error("Atlas asset: " + response.status);
    const buffer = await response.arrayBuffer();
    signal?.throwIfAborted();
    const gltf = await new GLTFLoader().setDRACOLoader(draco).parseAsync(buffer, "/assets/3d/");
    gltf.scene.traverse(object => {
      if (!object.isMesh) return;
      geometries.add(object.geometry);
      (Array.isArray(object.material) ? object.material : [object.material]).forEach(m => materials.add(m));
    });
    signal?.throwIfAborted();
    const worlds = [0, 1, 2, 3].map(i => gltf.scene.getObjectByName("world_" + i));
    if (worlds.some(w => !w)) throw new Error("Atlas is missing a world");
    root.add(gltf.scene);

    const nightState = { value: 0 };
    const finishes = {
      Porcelain: stoneSurface(mat({ color: "#d8d9c8", roughness: .48, metalness: .04, envMapIntensity: .55 })),
      Chalk: stoneSurface(mat({ color: "#ede7d6", roughness: .78, envMapIntensity: .32 }), .16),
      Basalt: stoneSurface(mat({ color: "#37483f", roughness: .79, envMapIntensity: .5 }), .26),
      Vermilion: stoneSurface(mat({ color: "#bf5837", roughness: .42, metalness: .16, envMapIntensity: .72 }), .1),
      Chrome: brushedSurface(mat({ color: "#bacac4", roughness: .21, metalness: 1, envMapIntensity: 1.3 })),
      Copper: brushedSurface(mat({ color: "#b37b4b", roughness: .29, metalness: .88, envMapIntensity: 1.15 }), .18),
      Glass: mat({ color: "#294e57", roughness: .17, metalness: .4, clearcoat: .9,
        clearcoatRoughness: .1, envMapIntensity: 1.2 }, true),
      Seating: stoneSurface(mat({ color: "#d48d69", roughness: .39, metalness: .02, clearcoat: .25,
        clearcoatRoughness: .28, envMapIntensity: .5 }, true), .04),
      Lantern: mat({ color: "#ead2a4", emissive: "#ffb05e", emissiveIntensity: .85, roughness: .18,
        clearcoat: .8, envMapIntensity: .4 }, true),
      CrystalCore: mineralSurface(mat({ color: "#3d7f91", roughness: .17, metalness: .18, clearcoat: 1,
        clearcoatRoughness: .08, envMapIntensity: 1 }, true), nightState),
      Moss: stoneSurface(mat({ color: "#4a6241", roughness: .97, envMapIntensity: .2 }), .25),
      Crystal: mineralSurface(mat({ color: "#a7d0d6", roughness: .09, metalness: .035, clearcoat: 1,
        clearcoatRoughness: .07, iridescence: .22, iridescenceIOR: 1.35,
        iridescenceThicknessRange: [120, 340], transmission: .5, thickness: .7,
        attenuationColor: "#6daeb8", attenuationDistance: 1.8, ior: 1.5, envMapIntensity: 1.25 }, true), nightState),
    };
    gltf.scene.traverse(object => {
      if (!object.isMesh) return;
      const finish = finishes[object.material.name];
      if (finish) object.material = finish;
      object.castShadow = object.receiveShadow = true;
      authoredMeshes++;
      authoredTriangles += (object.geometry.index?.count || object.geometry.attributes.position.count) / 3;
    });

    environmentTarget = createAtlasStudio(renderer);
    scene.environment = environmentTarget.texture;

    const key = new THREE.DirectionalLight(0xffe1b5, 2.45);
    key.position.set(-5, 10, 7);
    key.castShadow = true;
    key.shadow.mapSize.set(2048, 2048);
    Object.assign(key.shadow.camera, { left: -7, right: 7, top: 9, bottom: -9, near: .5, far: 45 });
    key.shadow.bias = -.00025;
    key.shadow.normalBias = .009;
    scene.add(key, key.target);
    const edge = new THREE.DirectionalLight(0x9ed8ee, 2.25);
    edge.position.set(5, 7, -7);
    const fill = new THREE.DirectionalLight(0xcddfba, .38);
    fill.position.set(6, 1, 8);
    const bounce = new THREE.DirectionalLight(0xb0c5b3, .62);
    bounce.position.set(-3, -7, 8);
    const skyFill = new THREE.HemisphereLight(0xe5eee6, 0x28382a, .45);
    const practical = new THREE.PointLight(0xffbd77, 0, 8, 2);
    scene.add(edge, edge.target, fill, fill.target, bounce, bounce.target, skyFill, practical);
    const keyDay = new THREE.Color("#ffe1b5"), keyNight = new THREE.Color("#8cbed2");
    const edgeDay = new THREE.Color("#9ed8ee"), edgeNight = new THREE.Color("#a6cdea");
    const midnight = new THREE.Color("#6fa2c7");
    const practicalColors = ["#ffd298", "#ffb16b", "#8fe3ec", "#ffb97d", "#f1c799"].map(c => new THREE.Color(c));

    // Fine, individual leaves and branching trunks make the garden read as a
    // living landscape. Instancing keeps the planting to four draw calls.
    const leafGeometry = geo(new THREE.BufferGeometry());
    const leafVertices = [], leafUvs = [], leafIndices = [];
    const leafRows = 8, leafColumns = 2;
    for (let row = 0; row <= leafRows; row++) {
      const v = row / leafRows;
      for (let column = 0; column <= leafColumns; column++) {
        const u = column / leafColumns * 2 - 1;
        const width = Math.sin(v * Math.PI) * .42;
        leafVertices.push(u * width, (v - .5) * 1.9, Math.sin(v * Math.PI) * .18 * (1 - u * u) + u * u * .065);
        leafUvs.push(column / leafColumns, v);
      }
    }
    for (let row = 0; row < leafRows; row++) for (let column = 0; column < leafColumns; column++) {
      const a = row * (leafColumns + 1) + column, b = a + leafColumns + 1;
      leafIndices.push(a, b, a + 1, b, b + 1, a + 1);
    }
    leafGeometry.setAttribute("position", new THREE.Float32BufferAttribute(leafVertices, 3));
    leafGeometry.setAttribute("uv", new THREE.Float32BufferAttribute(leafUvs, 2));
    leafGeometry.setIndex(leafIndices);
    leafGeometry.computeVertexNormals();
    const trunkGeometry = geo(new THREE.CylinderGeometry(.65, 1, 1, 14, 5));
    const leafMaterial = mat({ color: "#a2b382", roughness: .78, side: THREE.DoubleSide,
      clearcoat: .15, clearcoatRoughness: .7, envMapIntensity: .4 }, true);
    const foliageClock = { value: 0 };
    leafMaterial.onBeforeCompile = shader => {
      shader.uniforms.uFoliageTime = foliageClock;
      shader.vertexShader = "uniform float uFoliageTime;\n" + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace("#include <begin_vertex>", /* glsl */ `
        #include <begin_vertex>
        #ifdef USE_INSTANCING
          transformed.z += sin(uFoliageTime * 1.15 + instanceMatrix[3].x * 4. + instanceMatrix[3].z * 3.) * uv.y * uv.y * .085;
        #endif
      `);
    };
    leafMaterial.customProgramCacheKey = () => "atlas-curved-foliage";
    const trunkMaterial = mat({ color: "#6b6950", roughness: .92 });
    const dummy = new THREE.Object3D();
    const up = new THREE.Vector3(0, 1, 0);
    const direction = new THREE.Vector3();
    let foliageLeaves = 0;
    function plant(parent, specs) {
      const leaves = [], branches = [];
      specs.forEach(([x, z, height, radius]) => {
        branches.push([new THREE.Vector3(x, .055, z), new THREE.Vector3(x + .05, height * .77, z), height * .036]);
        for (let branch = 0; branch < 11; branch++) {
          const angle = branch * 2.399;
          const start = new THREE.Vector3(x, height * (.35 + branch * .037), z);
          const end = new THREE.Vector3(x + Math.cos(angle) * radius * .62, height * (.62 + random() * .27), z + Math.sin(angle) * radius * .62);
          branches.push([start, end, height * .015]);
          for (let twig = 0; twig < 3; twig++) {
            const spread = angle + (twig - 1) * .75;
            branches.push([end, new THREE.Vector3(end.x + Math.cos(spread) * radius * .32,
              end.y + height * (.06 + random() * .11), end.z + Math.sin(spread) * radius * .32), height * .0045]);
          }
        }
        for (let i = 0; i < Math.round(1750 * radius / .62); i++) {
          const angle = random() * Math.PI * 2;
          const y = random() * 2 - 1;
          const r = Math.cbrt(random()) * radius;
          const width = Math.sqrt(1 - y * y);
          leaves.push([x + Math.cos(angle) * r * width, height * .87 + y * r * .66, z + Math.sin(angle) * r * width]);
        }
      });
      const foliage = new THREE.InstancedMesh(leafGeometry, leafMaterial, leaves.length);
      foliageLeaves += leaves.length;
      leaves.forEach((position, i) => {
        dummy.position.set(...position);
        dummy.rotation.set(random() * 3, random() * 6, random() * 3);
        const size = .03 + random() * .028;
        dummy.scale.set(size, size, size);
        dummy.updateMatrix();
        foliage.setMatrixAt(i, dummy.matrix);
        foliage.setColorAt(i, color.setHSL(.215 + random() * .05, .25 + random() * .2, .28 + random() * .22));
      });
      foliage.castShadow = foliage.receiveShadow = true;
      parent.add(foliage);
      const wood = new THREE.InstancedMesh(trunkGeometry, trunkMaterial, branches.length);
      branches.forEach(([start, end, width], i) => {
        direction.subVectors(end, start);
        dummy.position.copy(start).add(end).multiplyScalar(.5);
        dummy.quaternion.setFromUnitVectors(up, direction.clone().normalize());
        dummy.scale.set(width, direction.length(), width);
        dummy.updateMatrix();
        wood.setMatrixAt(i, dummy.matrix);
      });
      wood.castShadow = wood.receiveShadow = true;
      parent.add(wood);
    }
    plant(worlds[0], [[-1.1, -.8, 1.45, .62], [1.45, -.65, 1.14, .48], [-.4, -1.7, .83, .38], [1.7, .3, 1.05, .4]]);
    plant(worlds[3], [[-1.32, -1.1, .52, .28], [-.7, -1.5, .61, .3], [-1.7, -.4, .45, .25]]);

    const pebbleGeometry = geo(new THREE.IcosahedronGeometry(1, 0));
    const pebbles = new THREE.InstancedMesh(pebbleGeometry, finishes.Moss, 100);
    for (let i = 0; i < 100; i++) {
      const a = random() * Math.PI * 2, r = 1.2 + random() * 1.1;
      dummy.position.set(Math.cos(a) * r, .065, Math.sin(a) * r);
      dummy.rotation.set(random(), random() * 6, 0);
      const size = .035 + random() * .07;
      dummy.scale.set(size * 1.7, size * .5, size);
      dummy.updateMatrix();
      pebbles.setMatrixAt(i, dummy.matrix);
    }
    pebbles.receiveShadow = true;
    worlds[0].add(pebbles);

    const instrument = new THREE.Group();
    instrument.position.set(.12, 1.06, .08);
    instrument.rotation.set(.3, .25, -.34);
    worlds[1].add(instrument);
    const orbit = mesh(instrument, geo(new THREE.TorusGeometry(1.88, .027, 16, 240)), finishes.Chrome);
    orbit.rotation.x = .36;
    const orbit2 = mesh(instrument, geo(new THREE.TorusGeometry(1.67, .019, 12, 200)), finishes.Copper);
    orbit2.rotation.set(.75, -.55, .1);
    mesh(instrument, geo(new THREE.SphereGeometry(.125, 20, 12)), finishes.Chrome, [1.85, .35, 0]);

    const sculpture = mesh(worlds[2], geo(new THREE.TorusKnotGeometry(.39, .105, 224, 32, 2, 3)), finishes.Chrome, [0, .84, 0]);
    sculpture.rotation.set(.1, .3, -.2);
    const details = addAtlasDetails({ worlds, geo, mat, mesh, finishes, materials, random });
    const atmosphere = addAtlasAtmosphere({ scene, root, geo, mat, materials });
    const optics = addAtlasOptics({ root, worlds, geo, mat, materials, colors: atmospheres.slice(1) });
    const pickGeometry = geo(new THREE.CylinderGeometry(2.8, 2.8, 2.15, 16));
    const pickMaterial = new THREE.MeshBasicMaterial();
    materials.add(pickMaterial);
    const pickVolumes = worlds.map((world, index) => {
      const volume = new THREE.Mesh(pickGeometry, pickMaterial);
      volume.position.y = .55;
      volume.visible = false;
      volume.userData.world = index;
      world.add(volume);
      return volume;
    });
    // The four places share one instrument. Selection lifts a place out of its
    // orbit, while every resource still belongs to this scene's lifetime.
    const orbitPositions = [[-2.8, 2.55, .15], [2.65, 2.2, -.65], [2.8, -2.2, .15], [-2.75, -2.55, .6]];
    const focusWeights = [0, 0, 0, 0];
    const presentationWeights = [0, 0, 0, 0];
    let assemblyProgress = 1;
    let travelAmount = 0;
    let lastTime = 0;
    const seatGeometry = geo(new THREE.TorusGeometry(2.87, .016, 5, 96));
    const seats = worlds.map((world, i) => {
      const finish = mat({ color: atmospheres[i + 1], emissive: atmospheres[i + 1], emissiveIntensity: .7,
        roughness: .32, metalness: .45, transparent: true, opacity: .2, depthWrite: false });
      const seat = mesh(world, seatGeometry, finish, [0, -.05, 0]);
      seat.rotation.x = Math.PI / 2;
      seat.castShadow = seat.receiveShadow = false;
      return seat;
    });
    const mechanism = addAtlasMechanism({ root, geo, mat, mesh, materials, textures, colors: atmospheres.slice(1),
      destinations: orbitPositions, isDisposed: () => isDisposed });
    const environmentLevels = [...materials].filter(material => material.isMeshStandardMaterial)
      .map(material => ({ material, intensity: material.envMapIntensity }));
    const worldRotations = [Math.PI + .25, -.2, .52, Math.PI + .3];
    const worldTilts = worlds.map(world => [world.rotation.x, world.rotation.z]);
    const azimuths = [.14, .2, .8, -.27, .5];
    const elevations = [.32, .59, .48, .69, .54];
    const distances = [22.8, 8.9, 9.4, 8.8, 9];
    const offsets = [[-.65, .2], [.95, -.3], [-.65, .6], [.75, .1]];
    const worldElement = canvas.closest(".worlds");
    const annotationPoints = [
      [[0, 1.46, 2.45], [-.28, .16, -1.15]],
      [[.1, 1.9, .08], [1.1, 1.6, .12]],
      [[-1.85, .45, -.8], [0, .9, 0]],
      [[.95, 1.52, 1.87], [-1.32, .52, -1.1]],
    ].map(points => points.map(point => new THREE.Vector3(...point)));

    return {
      resize(width, height, ratio) {
        width = Math.max(1, Math.round(width));
        height = Math.max(1, Math.round(height));
        if (width === viewportWidth && height === viewportHeight && ratio === pixelRatio) return;
        viewportWidth = width;
        viewportHeight = height;
        pixelRatio = ratio;
        mobile = width <= 700;
        offsetX = offsetY = Infinity;
        aspect = width / Math.max(height, 1);
        renderer.setPixelRatio(ratio);
        renderer.setSize(width, height, false);
        camera.aspect = aspect;
        camera.updateProjectionMatrix();
        // Keep fine silhouettes on phones; desktop adds contact shading and
        // antialiasing at a bounded resolution, without a second animation loop.
        postEnabled = width >= 580 && height >= 430 && renderer.capabilities.isWebGL2;
        if (postEnabled) preparePost();
        if (post && postEnabled) {
          const postRatio = Math.min(ratio, 1.2);
          post.composer.setPixelRatio(postRatio);
          post.composer.setSize(width, height);
          post.ao.setSize(Math.round(width * postRatio * .5), Math.round(height * postRatio * .5));
          post.fxaa.material.uniforms.resolution.value.set(1 / (width * postRatio), 1 / (height * postRatio));
          post.optical.uniforms.uResolution.value.set(width * postRatio, height * postRatio);
        }
        renderer.shadowMap.needsUpdate = true;
      },
      render({ progress = 0, turn = 0, time = 0, pointer = [0, 0], after = 0, poster = false, inspection = 0, inspectionStage = 1, night = 0, detail = 0 }) {
        if (isDisposed) return;
        const delta = clamp(time - lastTime, 0, .08);
        lastTime = time;
        const response = delta > 0 ? 1 - Math.exp(-delta * 9) : 1;
        const arrival = poster ? 1 : 1 - Math.exp(-time * 2.6);
        // The camera keeps its established approach. The instrument seats in
        // its own short sequence, driven by the same pausable scene clock.
        assemblyProgress = poster ? 1 : clamp(time / 2.4, 0, 1);
        const scrollStage = clamp(progress * 4, 0, 4) * (1 - smooth(0, .38, after));
        const stage = mix(scrollStage, clamp(inspectionStage, 1, 4), inspection);
        // Refraction is visible in the mineral close-up. Elsewhere its extra
        // scene pass buys little; clearcoat/environment reflections suffice.
        const transmission = viewportWidth >= 580 && Math.abs(stage - 2) < .45 ? .5 : 0;
        if (finishes.Crystal.transmission !== transmission) {
          finishes.Crystal.transmission = transmission;
          finishes.Crystal.needsUpdate = true;
        }
        const from = Math.min(3, Math.floor(stage));
        const to = from + 1;
        const t = smooth(0, 1, stage - from);
        const unfold = smooth(0, .8, stage);
        // Pull clear first, hold enough air around both specimens to travel,
        // then settle. The stage stops, look targets and scroll map are intact.
        travelAmount = from > 0 ? smooth(0, .28, t) * (1 - smooth(.62, 1, t)) : 0;
        const opening = viewportWidth > 1050 && !poster
          ? (1 - unfold) * (1 - inspection) * (1 - smooth(0, .18, after)) : 0;
        // Keep adjacent worlds outside each close-up, including tall viewports
        // where the camera backs away to preserve the sculpture's width.
        const aspectFit = Math.max(1, mix(.86, .96, unfold) / aspect);
        separation = mix(2.8, 14 * aspectFit, unfold);
        root.position.x = 0;
        root.position.y = Math.sin(time * .4) * .055 * (1 - unfold);
        root.rotation.set(0, turn + Math.sin(time * .13) * .035 * (1 - unfold), (-.08 - (1 - arrival) * .16) * (1 - unfold));
        worlds.forEach((world, i) => {
          focusWeights[i] += ((hoveredWorld === i ? 1 : 0) - focusWeights[i]) * response;
          const chapterFocus = 1 - smooth(.1, .66, Math.abs(stage - i - 1));
          presentationWeights[i] = Math.max(focusWeights[i] * (1 - unfold), chapterFocus);
          const orbit = orbitPositions[i];
          const breath = Math.sin(time * .38 + i * 1.6) * .065;
          const unseated = (1 - settle(.06 + i * .065, .8 + i * .065, assemblyProgress)) * (1 - unfold);
          world.position.set(orbit[0] * (1 - unfold) * (1 + unseated * .07),
            mix(orbit[1] + breath + focusWeights[i] * .28, (1.5 - i) * separation, unfold) + unseated * .22,
            mix(orbit[2], offsets[i][1], unfold) + unseated * (.62 + i * .08));
          world.rotation.x = worldTilts[i][0] + unseated * (i % 2 ? -.075 : .075);
          world.rotation.y = worldRotations[i] + (i % 2 ? -.1 : .1) * unfold;
          world.rotation.z = worldTilts[i][1] + unseated * (i < 2 ? -.035 : .035);
          world.scale.setScalar(mix(.7 + focusWeights[i] * .075, 1, unfold) * mix(.92, 1, arrival));
          seats[i].material.opacity = (.16 + focusWeights[i] * .5) * (1 - unfold) + inspection * (.17 + chapterFocus * .25);
          seats[i].material.emissiveIntensity = .7 + chapterFocus * .4 + night * .28;
          seats[i].visible = unfold < .98 || inspection > .01;
        });
        mechanism.update({ time, unfold, arrival: settle(.12, .9, assemblyProgress), focus: focusWeights, night });
        optics.update({ time, unfold, arrival, assembly: assemblyProgress, focus: presentationWeights, night, mobile, ratio: pixelRatio });
        const detailAmount = detail * inspection;
        const focusY = i => i === 0 ? .38 : worlds[i - 1].position.y + .55 + detailAmount * [0, .28, .37, .04, .31][i];
        const focusX = i => i === 0 ? 0 : worlds[i - 1].position.x;
        // Follow the rising garden as the stack first opens. A linear blend
        // toward its moving position would leave the camera in the gap below it.
        const focusBlend = from === 0 ? smooth(0, .5, stage) : t;
        target.set(mix(focusX(from), focusX(to), focusBlend), mix(focusY(from), focusY(to), focusBlend), 0);
        const azimuth = mix(azimuths[from], azimuths[to], t) + pointer[0] * mix(.085, .035, unfold) + .2 * opening;
        const elevation = mix(elevations[from], elevations[to], t) - pointer[1] * mix(.04, .018, unfold) - detailAmount * .08 + .04 * opening;
        // Pull away between destinations so the architecture separates before
        // the camera descends. No scroll interception or independent timeline.
        const travel = travelAmount * 15;
        // Short phones reserve space for the chapter strip and its readable
        // copy. Keep the complete sculpture between those two HTML regions.
        const shortPhone = mobile ? clamp((800 - viewportHeight) / 100, 0, 1) : 0;
        const compactPhone = mobile && !poster ? clamp((380 - viewportWidth) / 60, 0, 1) : 0;
        const distance = (mix(distances[from], distances[to], t) + travel + (1 - arrival) * 2.4 * (1 - unfold)) * aspectFit
          * mix(1, mobile ? .97 : 1.06, inspection)
          * (1 - detailAmount * (mobile ? .14 : .23))
          * (1 + shortPhone * .12 * unfold + compactPhone * mix(.18, .1, unfold) + (1-inspection) * unfold * (shortPhone * .18 + compactPhone * .17))
          * mix(1, .89, opening) + Math.exp(-time * 1.6) * 3 * opening;
        camera.position.set(
          target.x + Math.sin(azimuth) * Math.cos(elevation) * distance,
          target.y + Math.sin(elevation) * distance,
          target.z + Math.cos(azimuth) * Math.cos(elevation) * distance,
        );
        look.copy(target);
        look.x += pointer[0] * .025;
        camera.lookAt(look);
        const nextX = poster || mobile ? 0 : -viewportWidth * (mix(mix(.055, .151, unfold), .171, inspection) + .145 * opening);
        const nextY = poster ? 0 : mobile
          ? viewportHeight * mix(.185 + shortPhone * .018 + compactPhone * mix(.035, .028, unfold), .225, inspection)
          : viewportHeight * (.07 * (1 - unfold) + .02 * opening);
        if (nextX !== offsetX || nextY !== offsetY) {
          camera.setViewOffset(viewportWidth, viewportHeight, nextX, nextY, viewportWidth, viewportHeight);
          offsetX = nextX;
          offsetY = nextY;
          if (post) {
            post.ao.ssaoMaterial.uniforms.cameraProjectionMatrix.value.copy(camera.projectionMatrix);
            post.ao.ssaoMaterial.uniforms.cameraInverseProjectionMatrix.value.copy(camera.projectionMatrixInverse);
          }
        }
        const lightingChanged = Math.abs(night - lastNight) > .002;
        const chapterLight = Math.max(...presentationWeights) * unfold;
        nightState.value = night;
        key.color.copy(keyDay).lerp(keyNight, night);
        key.intensity = mix(2.65, .56, night) * (1 - travelAmount * .12);
        key.position.set(mix(-5, -7, night), target.y + mix(10, 7, night), mix(7, 4, night));
        key.target.position.copy(target);
        edge.color.copy(edgeDay).lerp(edgeNight, night);
        edge.intensity = mix(1.65, 2.3, night) * (1 + chapterLight * .13 - travelAmount * .1);
        edge.target.position.copy(target);
        fill.intensity = mix(.28, .13, night);
        fill.position.y = target.y + 1;
        fill.target.position.copy(target);
        bounce.intensity = mix(.43, .24, night);
        skyFill.intensity = mix(.43, .18, night);
        practical.color.copy(practicalColors[from]).lerp(practicalColors[to], t);
        practical.position.set(target.x + .5, target.y + .18, 1.1);
        practical.intensity = (1.2 + unfold * 1.6) * night + chapterLight * .78 * (1 - night);
        finishes.Lantern.emissiveIntensity = .65 + night * 3.35;
        if (lightingChanged) {
          environmentLevels.forEach(({ material, intensity }) => { material.envMapIntensity = intensity * mix(1, .5, night); });
          if (post) post.bloom.strength = mix(.26, .44, night);
          lastNight = night;
        }
        if (post) {
          post.optical.uniforms.uNight.value = night;
          post.optical.uniforms.uTravel.value = from > 0 ? travelAmount : Math.sin(unfold * Math.PI);
          post.optical.uniforms.uFocus.value.set(mix(.57, .69, unfold), mix(.58, .52, unfold));
        }
        const shadowExtent = mix(8.2, 4.2, unfold);
        if (Math.abs(lastShadowExtent - shadowExtent) > .025) {
          Object.assign(key.shadow.camera, { left: -shadowExtent, right: shadowExtent, top: shadowExtent, bottom: -shadowExtent });
          key.shadow.camera.updateProjectionMatrix();
          renderer.shadowMap.needsUpdate = true;
          lastShadowExtent = shadowExtent;
        }
        edge.position.y = target.y + 7;
        bounce.position.y = target.y - 7;
        bounce.target.position.y = target.y;
        color.copy(backgrounds[from]).lerp(backgrounds[to], t);
        atmosphereColor.copy(atmospheres[from]).lerp(atmospheres[to], t);
        focusWeights.forEach((weight, i) => atmosphereColor.lerp(atmospheres[i + 1], weight * .68 * (1 - unfold)));
        atmosphereColor.lerp(midnight, night * .72);
        renderer.setClearColor(color, 1);
        worldElement?.style.setProperty("--worlds-bg", "#" + color.getHexString());
        instrument.rotation.y = .25 + time * .045;
        sculpture.rotation.y = .3 + time * .1;
        foliageClock.value = time;
        details.update(time, hoveredWorld, presentationWeights, night);
        atmosphere.update({ time, unfold, target, camera, after, arrival, assembly: assemblyProgress, color: atmosphereColor, night });
        opened = worlds.map((_, i) => +(1 - smooth(.08, .72, Math.abs(stage - i - 1))).toFixed(3));
        activeWorld = stage < .55 ? -1 : clamp(Math.round(stage) - 1, 0, 3);
        if (lightingChanged || Math.abs(detail - lastDetail) > .0004 || Math.abs(stage - lastStage) > .0004 || Math.abs(progress - lastProgress) > .0004 || Math.abs(turn - lastTurn) > .0004 || time - lastShadowTime > .6) {
          renderer.shadowMap.needsUpdate = true;
          lastProgress = progress;
          lastTurn = turn;
          lastShadowTime = time;
          lastStage = stage;
          lastDetail = detail;
        }
        renderer.info.reset();
        if (post && postEnabled) post.composer.render();
        else renderer.render(scene, camera);
        if (!renderer.info.render.triangles) throw new Error("Atlas frame contains no geometry");
      },
      hover(index) { hoveredWorld = index; },
      pick(x, y) {
        if (lastProgress > .1) return -1;
        hitPoint.set(x, y);
        raycaster.setFromCamera(hitPoint, camera);
        return raycaster.intersectObjects(pickVolumes, false)[0]?.object.userData.world ?? -1;
      },
      landmarks() {
        cameraRight.setFromMatrixColumn(camera.matrixWorld, 0);
        return worlds.map((world, index) => {
          projected.set(0, .2, 0).applyMatrix4(world.matrixWorld).project(camera);
          return { x: (projected.x * .5 + .5) * viewportWidth, y: (-projected.y * .5 + .5) * viewportHeight,
            left: index === 0 || index === 3 };
        });
      },
      annotations(index) {
        if (index < 0 || index >= worlds.length) return [];
        return annotationPoints[index].map(point => {
          projected.copy(point).applyMatrix4(worlds[index].matrixWorld).project(camera);
          return { x: (projected.x * .5 + .5) * viewportWidth, y: (-projected.y * .5 + .5) * viewportHeight,
            visible: projected.z > -1 && projected.z < 1 };
        });
      },
      stats() {
        const hitTargets = worlds.map(world => {
          projected.set(0, .6, 0).applyMatrix4(world.matrixWorld).project(camera);
          return { x: +(projected.x * .5 * viewportWidth + viewportWidth * .5).toFixed(1),
            y: +(-projected.y * .5 * viewportHeight + viewportHeight * .5).toFixed(1) };
        });
        return { worlds: worlds.length, authoredMeshes, authoredTriangles, foliageLeaves, opened, activeWorld, separation: +separation.toFixed(2),
          contactShadows: !!post && postEnabled, bloom: !!post && postEnabled, windows: details.windows, hoveredWorld,
          ...atmosphere.stats, ...mechanism.stats(), ...optics.stats(), hitTargets, immersive: true, orbital: true,
          opticalGrading: !!post && postEnabled, studioReflections: true,
          choreography: { assembly: +assemblyProgress.toFixed(3), travel: +travelAmount.toFixed(3),
            emphasis: presentationWeights.map(weight => +weight.toFixed(3)) },
          crystalRefraction: finishes.Crystal.transmission > 0,
          lighting: lastNight > .5 ? "night" : "day", detailZoom: +Math.max(0, lastDetail).toFixed(3),
          resolution: [Math.round(viewportWidth * pixelRatio), Math.round(viewportHeight * pixelRatio)],
          drawCalls: renderer.info.render.calls, triangles: renderer.info.render.triangles,
          camera: camera.position.toArray().map(v => +v.toFixed(2)) };
      },
      ready: mechanism.ready,
      dispose,
    };
  } catch (error) {
    dispose();
    throw error;
  } finally {
    draco.dispose();
  }
}
