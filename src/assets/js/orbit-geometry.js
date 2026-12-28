import * as THREE from 'three';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

export const TAU = Math.PI * 2;
export const random = (seed = 91) => () => {
  seed = (seed * 1664525 + 1013904223) >>> 0;
  return seed / 4294967296;
};

const hash = (x, y) => {
  let n = Math.imul(x, 374761393) + Math.imul(y, 668265263);
  n = Math.imul(n ^ (n >>> 13), 1274126177);
  return ((n ^ (n >>> 16)) >>> 0) / 4294967295;
};
export function noise2(x, y) {
  const i = Math.floor(x), j = Math.floor(y);
  let u = x - i, v = y - j;
  u = u * u * u * (u * (u * 6 - 15) + 10);
  v = v * v * v * (v * (v * 6 - 15) + 10);
  return THREE.MathUtils.lerp(THREE.MathUtils.lerp(hash(i, j), hash(i + 1, j), u),
    THREE.MathUtils.lerp(hash(i, j + 1), hash(i + 1, j + 1), u), v) * 2 - 1;
}
export function fbm(x, z, octaves = 4) {
  let value = 0, amplitude = .5;
  for (let i = 0; i < octaves; i++) {
    value += noise2(x, z) * amplitude;
    const previous = x;
    x = x * 1.86 + z * .57 + 17.1;
    z = z * 1.89 - previous * .56 + 8.7;
    amplitude *= .49;
  }
  return value;
}

// Parts are authored individually, then baked into one draw per material and
// moving joint. Source geometries belong to the caller; transformed copies are
// consumed here, so reused bolts and ribs never retain thousands of buffers.
export function batchParts(parent) {
  const batches = new Map(), transform = new THREE.Object3D();
  return {
    add(geometry, material, position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1]) {
      transform.position.set(...position); transform.rotation.set(...rotation); transform.scale.set(...scale); transform.updateMatrix();
      const g = geometry.index ? geometry.toNonIndexed() : geometry.clone();
      for (const name of Object.keys(g.attributes)) if (!['position', 'normal', 'uv'].includes(name)) g.deleteAttribute(name);
      if (!g.attributes.normal) g.computeVertexNormals();
      if (!g.attributes.uv) g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(g.attributes.position.count * 2), 2));
      g.applyMatrix4(transform.matrix);
      if (!batches.has(material)) batches.set(material, []);
      batches.get(material).push(g);
    },
    finish() {
      for (const [material, parts] of batches) {
        const merged = mergeGeometries(parts);
        parts.forEach(g => g.dispose());
        if (!merged) throw new Error('Orbit equipment could not be assembled.');
        merged.computeBoundingSphere();
        const mesh = new THREE.Mesh(merged, material);
        mesh.castShadow = true; mesh.receiveShadow = true; parent.add(mesh);
      }
      batches.clear();
    },
  };
}

// Repeated architecture retains a single indexed shape on the GPU. An optional
// assembly matrix places a part inside a bulkhead without copying its vertices.
export function instanceParts(parent) {
  const batches = new Map(), transform = new THREE.Object3D();
  return {
    add(geometry, material, position = [0, 0, 0], rotation = [0, 0, 0], scale = [1, 1, 1], assembly) {
      transform.position.set(...position); transform.rotation.set(...rotation); transform.scale.set(...scale); transform.updateMatrix();
      const matrix = transform.matrix.clone();
      if (assembly) matrix.premultiply(assembly);
      const key = `${geometry.id}:${material.id}`;
      if (!batches.has(key)) batches.set(key, { geometry, material, matrices: [] });
      batches.get(key).matrices.push(matrix);
    },
    finish() {
      const meshes = [];
      for (const { geometry, material, matrices } of batches.values()) {
        const mesh = new THREE.InstancedMesh(geometry, material, matrices.length);
        matrices.forEach((matrix, i) => mesh.setMatrixAt(i, matrix));
        mesh.castShadow = !material.isMeshBasicMaterial;
        mesh.receiveShadow = !material.isMeshBasicMaterial;
        mesh.computeBoundingSphere(); parent.add(mesh); meshes.push(mesh);
      }
      batches.clear(); return meshes;
    },
  };
}

export function bellowsGeometry(radius, length, ribs = 6, segments = 32) {
  const points = [];
  for (let i = 0; i <= ribs * 8; i++) {
    const t = i / (ribs * 8);
    const envelope = Math.sin(Math.PI * t) ** .4;
    const r = radius * (1 + envelope * (.055 + .065 * Math.cos(t * ribs * TAU)));
    points.push(new THREE.Vector2(r, (t - .5) * length));
  }
  return new THREE.LatheGeometry(points, segments);
}

// Loop subdivision welds geometric seams while retaining independent UVs on
// every triangle. This rounds the pressure suit without smearing the source
// patches across the texture atlas or introducing cracks at a UV boundary.
export function softenSuit(source, iterations = 2) {
  const input = source.index ? source.toNonIndexed() : source.clone();
  const p = input.attributes.position, uv = input.attributes.uv;
  const welded = new Map();
  let vertices = [], faces = [];
  const indexAt = i => {
    const position = [p.getX(i), p.getY(i), p.getZ(i)];
    const key = position.map(v => Math.round(v * 100000)).join(',');
    if (!welded.has(key)) { welded.set(key, vertices.length); vertices.push(position); }
    return welded.get(key);
  };
  for (let i = 0; i < p.count; i += 3) {
    const ids = [indexAt(i), indexAt(i + 1), indexAt(i + 2)];
    if (new Set(ids).size < 3) continue;
    faces.push({ ids, uv: [0, 1, 2].map(j => uv ? [uv.getX(i + j), uv.getY(i + j)] : [0, 0]) });
  }
  input.dispose();
  for (let pass = 0; pass < iterations; pass++) {
    const edges = new Map(), neighbors = vertices.map(() => new Set()), boundaries = vertices.map(() => []);
    const edgeKey = (a, b) => a < b ? `${a}:${b}` : `${b}:${a}`;
    for (const { ids } of faces) for (let j = 0; j < 3; j++) {
      const a = ids[j], b = ids[(j + 1) % 3], c = ids[(j + 2) % 3], key = edgeKey(a, b);
      if (!edges.has(key)) edges.set(key, { a, b, opposite: [] });
      edges.get(key).opposite.push(c); neighbors[a].add(b); neighbors[b].add(a);
    }
    for (const edge of edges.values()) if (edge.opposite.length === 1) {
      boundaries[edge.a].push(edge.b); boundaries[edge.b].push(edge.a);
    }
    const next = vertices.map((v, i) => {
      const n = neighbors[i].size, boundary = boundaries[i];
      if (boundary.length === 2) return v.map((x, k) => x * .75 + (vertices[boundary[0]][k] + vertices[boundary[1]][k]) * .125);
      if (boundary.length || n < 3) return [...v];
      const beta = n === 3 ? 3 / 16 : 3 / (8 * n);
      return v.map((x, k) => x * (1 - beta * n) + [...neighbors[i]].reduce((sum, j) => sum + vertices[j][k] * beta, 0));
    });
    for (const edge of edges.values()) {
      edge.index = next.length;
      next.push(vertices[edge.a].map((a, k) => edge.opposite.length === 2
        ? (a + vertices[edge.b][k]) * .375 + (vertices[edge.opposite[0]][k] + vertices[edge.opposite[1]][k]) * .125
        : (a + vertices[edge.b][k]) * .5));
    }
    const nextFaces = [];
    for (const face of faces) {
      const [a, b, c] = face.ids, [u, v, w] = face.uv;
      const ab = edges.get(edgeKey(a, b)).index, bc = edges.get(edgeKey(b, c)).index, ca = edges.get(edgeKey(c, a)).index;
      const midpoint = (a, b) => a.map((n, k) => (n + b[k]) / 2);
      const uvAB = midpoint(u, v), uvBC = midpoint(v, w), uvCA = midpoint(w, u);
      nextFaces.push({ ids: [a, ab, ca], uv: [u, uvAB, uvCA] }, { ids: [ab, b, bc], uv: [uvAB, v, uvBC] },
        { ids: [ca, bc, c], uv: [uvCA, uvBC, w] }, { ids: [ab, bc, ca], uv: [uvAB, uvBC, uvCA] });
    }
    vertices = next; faces = nextFaces;
  }
  const normalField = () => {
    const field = vertices.map(() => new THREE.Vector3());
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (const { ids } of faces) {
      a.fromArray(vertices[ids[0]]); b.fromArray(vertices[ids[1]]); c.fromArray(vertices[ids[2]]);
      b.sub(a).cross(c.sub(a));
      for (const id of ids) field[id].add(b);
    }
    return field.map(n => n.normalize());
  };
  const restNormals = normalField(), smooth = THREE.MathUtils.smoothstep;
  const gather = (y, center, spread) => Math.exp(-(((y - center) / spread) ** 2));
  // Pressure cloth gathers at real joints. Sculpt the welded surface before
  // splitting its UVs, then rebuild its normals: silhouette, shading and cast
  // shadows all agree, including where the original atlas has a seam.
  vertices = vertices.map((v, i) => {
    const [x, originalY, z] = v, y = originalY - 1.005, ax = Math.abs(x);
    const leg = (1 - smooth(ax, .27, .35)) * (1 - smooth(y, -.2, -.08)) * smooth(y, -.94, -.84);
    const arm = smooth(ax, .29, .39) * smooth(y, -.27, -.15) * (1 - smooth(y, .31, .43));
    const waist = (1 - smooth(ax, .22, .32)) * gather(y, -.065, .105) * smooth(z, -.25, -.15);
    const limbX = x - Math.sign(x) * (arm > .5 ? .4 : .185);
    const angle = Math.atan2(z, limbX);
    const phase = y * 92 + angle * 2.3 + noise2(y * 19, ax * 15 + z * 8) * 1.7;
    const knee = gather(y, -.55, .13), ankle = gather(y, -.82, .07), hip = gather(y, -.25, .11);
    const elbow = gather(y, .025, .105), cuff = gather(y, -.16, .048);
    const envelope = leg * (knee * .011 + ankle * .008 + hip * .006)
      + arm * (elbow * .01 + cuff * .007) + waist * .006;
    const fold = Math.sin(phase) + Math.sin(phase * 1.96 + .8) * .28;
    const brokenFold = .65 + .35 * Math.sin(angle * 2.1 + y * 8) ** 2;
    const relief = fold * envelope * brokenFold;
    const n = restNormals[i];
    return [x + n.x * relief, originalY + n.y * relief, z + n.z * relief];
  });
  const normals = normalField();
  const positions = [], normal = [], uvs = [];
  for (const face of faces) face.ids.forEach((id, i) => {
    positions.push(...vertices[id]); normal.push(...normals[id].toArray()); uvs.push(...face.uv[i]);
  });
  const result = new THREE.BufferGeometry();
  result.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
  result.setAttribute('normal', new THREE.Float32BufferAttribute(normal, 3));
  result.setAttribute('uv', new THREE.Float32BufferAttribute(uvs, 2));
  return result;
}
