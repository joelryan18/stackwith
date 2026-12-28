import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { batchParts, bellowsGeometry, softenSuit, TAU } from './orbit-geometry.js';
import { fabricMaterial, machinedMaterial } from './orbit-materials.js';

// Poly's CC BY 2.0 astronaut, with an original soft pose rig and equipment.
// The source stays intact on disk; all coordinates here are in meters.
export function createAstronaut(gltf, mobile = false) {
  const source = gltf.scene.getObjectByProperty('isMesh', true);
  if (!source) throw new Error('The astronaut model contains no mesh.');
  const group = new THREE.Group();
  group.name = 'Orbit explorer';
  const geometry = softenSuit(source.geometry, mobile ? 2 : 3);
  geometry.translate(0, -1.005, 0);
  const suit = fabricMaterial({ map: source.material.map, color: 0xf6f6f0 });
  const skinIndex = new Uint16Array(geometry.attributes.position.count * 4);
  const skinWeight = new Float32Array(skinIndex.length);
  const bones = [];
  const rest = [];
  const addBone = (name, position, parent = -1) => {
    const b = new THREE.Bone(); b.name = name;
    const p = new THREE.Vector3(...position);
    b.position.copy(p);
    if (parent >= 0) { b.position.sub(rest[parent]); bones[parent].add(b); }
    rest.push(p); bones.push(b); return bones.length - 1;
  };
  addBone('torso', [0, 0, 0]);
  addBone('head', [0, .52, 0], 0);
  for (const sign of [-1, 1]) {
    const shoulder = addBone(`shoulder${sign}`, [sign * .28, .33, 0], 0);
    addBone(`elbow${sign}`, [sign * .43, .04, 0], shoulder);
    const thigh = addBone(`hip${sign}`, [sign * .18, -.1, 0], 0);
    addBone(`knee${sign}`, [sign * .19, -.53, .02], thigh);
  }
  const smooth = (a, b, v) => THREE.MathUtils.smoothstep(v, a, b);
  const p = geometry.attributes.position;
  for (let i = 0; i < p.count; i++) {
    const x = p.getX(i), y = p.getY(i), ax = Math.abs(x);
    let ids, weights;
    const head = smooth(.49, .65, y);
    const arm = smooth(.245, .37, ax) * (1 - smooth(.4, .57, y)) * smooth(-.34, -.14, y);
    const leg = (1 - smooth(-.18, -.01, y)) * (1 - smooth(.26, .39, ax));
    const offset = x < 0 ? 2 : 6;
    if (head > 0) { ids = [0, 1, 0, 0]; weights = [1 - head, head, 0, 0]; }
    else if (arm > .005) {
      const elbow = 1 - smooth(-.04, .12, y);
      ids = [0, offset, offset + 1, 0]; weights = [1 - arm, arm * (1 - elbow), arm * elbow, 0];
    } else {
      const knee = 1 - smooth(-.62, -.44, y);
      ids = [0, offset + 2, offset + 3, 0]; weights = [1 - leg, leg * (1 - knee), leg * knee, 0];
    }
    skinIndex.set(ids, i * 4); skinWeight.set(weights, i * 4);
  }
  geometry.setAttribute('skinIndex', new THREE.Uint16BufferAttribute(skinIndex, 4));
  geometry.setAttribute('skinWeight', new THREE.Float32BufferAttribute(skinWeight, 4));
  const mesh = new THREE.SkinnedMesh(geometry, suit);
  mesh.add(bones[0]); mesh.bind(new THREE.Skeleton(bones));
  mesh.frustumCulled = false; mesh.castShadow = true; mesh.receiveShadow = true;
  group.add(mesh);

  const silver = machinedMaterial({ color: 0xc4cbd0, roughness: .29 });
  const fabric = fabricMaterial({ color: 0xbcc4c8 });
  const ivory = fabricMaterial({ color: 0xe8e9e2 });
  const dark = new THREE.MeshStandardMaterial({ color: 0x141b22, roughness: .64, metalness: .2 });
  const ceramic = new THREE.MeshPhysicalMaterial({ color: 0xd1d7d7, roughness: .43, metalness: .22, clearcoat: .18 });
  const copper = machinedMaterial({ color: 0xb69465, roughness: .4 });
  const gold = new THREE.MeshPhysicalMaterial({ color: 0xd7c19c, metalness: 1, roughness: .09,
    clearcoat: 1, clearcoatRoughness: .055, envMapIntensity: 1.45 });
  const lens = new THREE.MeshBasicMaterial({ color: new THREE.Color(2.5, 3.2, 3.7), toneMapped: false });
  const batches = bones.map(bone => batchParts(bone));
  const resources = new Set();
  const box = (x, y, z, bevel = .01) => {
    const g = new RoundedBoxGeometry(x, y, z, 3, bevel); resources.add(g); return g;
  };
  const sphere = new THREE.SphereGeometry(1, mobile ? 32 : 56, mobile ? 24 : 40); resources.add(sphere);
  const ring = new THREE.TorusGeometry(1, .045, 8, 64); resources.add(ring);
  const bolt = new THREE.CylinderGeometry(.006, .006, .007, 6); resources.add(bolt);
  const upperBellows = bellowsGeometry(.073, .088, 5, mobile ? 24 : 40); resources.add(upperBellows);
  const kneeBellows = bellowsGeometry(.078, .061, 4, mobile ? 24 : 40); resources.add(kneeBellows);
  const wristSeal = bellowsGeometry(.062, .043, 4, mobile ? 24 : 32); resources.add(wristSeal);
  const part = (bone, g, m, p, r, s) => batches[bone].add(g, m, p, r, s);

  // Nested seals hold the optical dome. Its reflection is provided by the
  // orbital environment, with Earth below and one distant solar source above.
  part(1, sphere, dark, [0, .202, .285], [0, 0, 0], [.258, .228, .127]);
  part(1, sphere, copper, [0, .207, .304], [0, 0, 0], [.245, .216, .123]);
  part(1, sphere, dark, [0, .208, .321], [0, 0, 0], [.237, .207, .115]);
  part(1, sphere, gold, [0, .21, .332], [0, 0, 0], [.23, .199, .109]);
  part(1, ring, copper, [0, .21, .335], [0, 0, 0], [.232, .201, .034]);
  part(0, ring, silver, [0, .505, .016], [Math.PI / 2, 0, 0], [.206, .206, .21]);
  part(0, ring, dark, [0, .478, .016], [Math.PI / 2, 0, 0], [.205, .205, .36]);
  part(0, ring, silver, [0, .466, .016], [Math.PI / 2, 0, 0], [.21, .21, .16]);
  for (const sign of [-1, 1]) {
    part(1, box(.063, .117, .18, .019), ceramic, [sign * .251, .192, .12], [0, sign * .12, 0]);
    part(1, box(.033, .025, .07, .007), dark, [sign * .257, .252, .211]);
    part(1, sphere, lens, [sign * .255, .25, .248], [0, 0, 0], [.011, .009, .005]);
    for (let j = 0; j < 6; j++) {
      const angle = j * TAU / 6;
      part(1, bolt, silver, [sign * .251, .192 + Math.sin(angle) * .038, .218 + Math.cos(angle) * .035], [Math.PI / 2, 0, 0]);
    }
  }

  // Life-support pack: corner rails, thermal louvres, fabric bellows, service
  // ports, guarded fittings, and an antenna with a real two-part mounting foot.
  part(0, box(.47, .65, .28, .045), fabric, [0, .045, -.315]);
  part(0, box(.4, .55, .031), ceramic, [0, .045, -.472]);
  part(0, box(.294, .29, .024), dark, [0, .105, -.495]);
  const louvre = box(.27, .009, .017, .003);
  for (let i = 0; i < 15; i++) part(0, louvre, silver, [0, -.024 + i * .018, -.511]);
  const bellows = box(.046, .01, .245, .004);
  for (const sign of [-1, 1]) {
    part(0, box(.036, .59, .044), silver, [sign * .207, .043, -.474]);
    for (let i = 0; i < 24; i++) part(0, bellows, ivory, [sign * .239, -.213 + i * .022, -.326]);
    part(0, box(.07, .092, .042), dark, [sign * .159, -.152, -.498]);
    part(0, ring, copper, [sign * .155, -.148, -.525], [0, 0, 0], [.026, .026, .4]);
    part(0, box(.033, .3, .025), silver, [sign * .14, .091, .213], [0, 0, sign * -.12]);
  }
  part(0, box(.038, .084, .043), dark, [.171, .365, -.332]);
  part(0, box(.009, .24, .009, .003), silver, [.171, .509, -.332], [0, 0, -.07]);
  part(0, sphere, dark, [.18, .632, -.332], [0, 0, 0], [.012, .016, .012]);

  // Webbing has a physical edge and stitched runs. The straps sit beneath the
  // console and attach to the life-support assembly rather than floating on it.
  const strap = box(.042, .42, .014, .005);
  for (const sign of [-1, 1]) {
    part(0, strap, dark, [sign * .179, .19, .209], [0, 0, -sign * .16]);
    part(0, box(.058, .049, .02, .006), silver, [sign * .16, .09, .224], [0, 0, -sign * .16]);
    for (const edge of [-1, 1]) {
      const stitchPath = new THREE.CatmullRomCurve3([
        new THREE.Vector3(sign * .149 + edge * .014, -.006, .222),
        new THREE.Vector3(sign * .18 + edge * .014, .19, .223),
        new THREE.Vector3(sign * .21 + edge * .014, .39, .225),
      ]);
      const stitch = new THREE.TubeGeometry(stitchPath, 18, .0012, 4, false); resources.add(stitch);
      part(0, stitch, fabric);
    }
  }

  // A raised chest console remains crisp after the underlying suit is
  // subdivided. Etched type is a tiny, original canvas texture on the object.
  part(0, box(.306, .204, .065, .018), dark, [0, .25, .277], [-.05, 0, 0]);
  part(0, box(.285, .182, .028), ceramic, [0, .254, .319], [-.05, 0, 0]);
  part(0, box(.11, .066, .009, .004), dark, [-.058, .272, .339]);
  const indicator = box(.048, .003, .003, .001);
  for (let j = 0; j < 3; j++) part(0, indicator, j === 0 ? lens : silver, [-.058, .289 - j * .015, .345]);
  for (let i = 0; i < 3; i++) {
    part(0, sphere, i === 0 ? copper : silver, [.044 + i * .029, .269, .346], [0, 0, 0], [.011, .011, .007]);
    part(0, box(.013, .022, .009, .003), dark, [.042 + i * .03, .231, .344]);
  }
  for (const x of [-.122, .122]) for (const y of [.184, .326]) part(0, bolt, silver, [x, y, .34], [Math.PI / 2, 0, 0]);
  const tag = document.createElement('canvas'); tag.width = 512; tag.height = 128;
  const ctx = tag.getContext('2d');
  ctx.fillStyle = '#cbd4d8'; ctx.fillRect(0, 0, 512, 128);
  ctx.fillStyle = '#1b2a33'; ctx.font = '600 48px sans-serif'; ctx.fillText('ORBIT', 22, 55);
  ctx.font = '19px sans-serif'; ctx.fillText('EXPLORER  /  LIFE SUPPORT', 24, 97);
  for (let i = 0; i < 18; i++) ctx.fillRect(310 + i * 8, 18, i % 3 === 0 ? 4 : 2, 45);
  const label = new THREE.CanvasTexture(tag); label.colorSpace = THREE.SRGBColorSpace;
  const labelMaterial = new THREE.MeshStandardMaterial({ map: label, roughness: .75 });
  const labelGeometry = new THREE.PlaneGeometry(.18, .045); resources.add(labelGeometry);
  part(0, labelGeometry, labelMaterial, [0, .382, .25], [-.13, 0, 0]);

  const port = new THREE.CylinderGeometry(.031, .035, .039, 16); resources.add(port);
  const rib = new THREE.TorusGeometry(.018, .004, 6, 12); resources.add(rib);
  const orientation = new THREE.Quaternion(), normal = new THREE.Vector3(0, 0, 1);
  const rotation = new THREE.Euler();
  for (const sign of [-1, 1]) {
    const line = new THREE.CatmullRomCurve3([
      new THREE.Vector3(sign * .159, .015, .277), new THREE.Vector3(sign * .295, -.074, .331),
      new THREE.Vector3(sign * .295, -.272, .285), new THREE.Vector3(sign * .181, -.3, .162),
    ]);
    const hose = new THREE.TubeGeometry(line, 56, .018, 10, false); resources.add(hose);
    part(0, hose, dark);
    for (let j = 0; j < (mobile ? 26 : 44); j++) {
      const t = j / (mobile ? 25 : 43), point = line.getPoint(t), tangent = line.getTangent(t);
      orientation.setFromUnitVectors(normal, tangent); rotation.setFromQuaternion(orientation);
      part(0, rib, fabric, point.toArray(), [rotation.x, rotation.y, rotation.z]);
    }
    part(0, port, copper, [sign * .16, .019, .28], [Math.PI / 2, 0, 0]);
    part(0, ring, silver, [sign * .16, .019, .305], [0, 0, 0], [.032, .032, .15]);
    part(0, box(.072, .026, .019, .004), silver, [sign * .192, -.195, .191]);
    const shoulder = sign < 0 ? 2 : 6, elbow = shoulder + 1, knee = shoulder + 3;
    const axis = [Math.PI / 2, 0, -sign * .29];
    part(shoulder, upperBellows, fabric, [sign * .071, -.206, .005], [0, 0, -sign * .28]);
    part(elbow, wristSeal, dark, [sign * .068, -.177, .013], [0, 0, -sign * .28]);
    part(elbow, ring, dark, [sign * .066, -.177, .013], axis, [.067, .067, .45]);
    part(elbow, ring, silver, [sign * .071, -.194, .014], axis, [.071, .071, .18]);
    part(elbow, box(.072, .075, .026, .007), dark, [sign * .045, -.115, .081], [0, 0, -sign * .23]);
    part(elbow, box(.052, .04, .006, .003), silver, [sign * .045, -.114, .098], [0, 0, -sign * .23]);
    part(elbow, indicator, lens, [sign * .045, -.111, .103], [0, 0, -sign * .23], [.64, 1, 1]);
    part(knee, kneeBellows, ivory, [0, -.084, .011]);
    part(knee, box(.135, .042, .23, .014), dark, [0, -.41, .097], [.03, 0, 0]);
    for (let i = 0; i < 7; i++) part(knee, box(.12, .009, .018, .003), fabric, [0, -.434, .005 + i * .031]);
  }
  batches.forEach(batch => batch.finish());
  resources.forEach(resource => resource.dispose());
  group.userData.detail = { subdivision: mobile ? 2 : 3, suitTriangles: geometry.attributes.position.count / 3,
    equipment: 'Sculpted pressure-cloth folds with welded normals, woven fabric, recessed joint seals, stitched webbing, orbital visor reflections, life-support louvres, chest console, ribbed hoses and boot treads' };

  return {
    group,
    update(time, progress, pointerX = 0, pointerY = 0) {
      const drift = Math.sin(time * .56);
      const flight = smooth(1.95, 2.38, progress) * (1 - smooth(2.78, 3, progress));
      const quiet = smooth(2.84, 3, progress) * (1 - smooth(3.16, 3.7, progress));
      const breath = 1 - quiet * .76;
      bones[1].rotation.set(.018 * drift - quiet * .18 + pointerY * .018,
        .055 * Math.sin(time * .31) + pointerX * .055, -.025);
      bones[2].rotation.set(-.09 + .035 * drift * breath - flight * .18, .03, -.12 + flight * .055);
      bones[3].rotation.x = -.18 + .04 * Math.sin(time * .45 + 1) * breath - flight * .22;
      bones[6].rotation.set(-.11 - .025 * drift * breath - flight * .13, -.03, .12 - flight * .055);
      bones[7].rotation.x = -.22 + .045 * Math.sin(time * .4 + 2) * breath - flight * .19;
      bones[4].rotation.x = -.13 + .028 * drift * breath - flight * .16;
      bones[5].rotation.x = .24 + .04 * Math.sin(time * .48) * breath + flight * .21;
      bones[8].rotation.x = -.05 - .04 * drift * breath - flight * .09;
      bones[9].rotation.x = .14 - .04 * Math.sin(time * .5) * breath + flight * .16;
      // The basin is the quietest beat; the body never cycles through a walk.
      bones[0].rotation.y = .025 * Math.sin(time * .28) * breath;
    },
  };
}
