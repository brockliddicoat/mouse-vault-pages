// Recorded surfaces use millimetres, with the nose along +Y and height along +Z.
// A single parent transform takes this coordinate system into the viewer.
import { THREE } from './stage.js?v=mv45';
import { url, loadCatalog } from './data.js';
import { loadGLB } from './model-file.js';

async function reader(base, spec, signal) {
  const res = await fetch(url(base + spec.file), {signal});
  if (!res.ok) throw new Error('Could not open the recorded motion.');
  let bytes = await res.arrayBuffer();
  if (new DataView(bytes).getUint16(0) === 0x1f8b) {
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    bytes = await new Response(stream).arrayBuffer();
  }
  if (bytes.byteLength !== spec.bytes) throw new Error('The recording is incomplete. Reload to retry.');
  let offset = 0;
  return (Type, length) => {
    const start = offset;
    offset += length * Type.BYTES_PER_ELEMENT;
    return start % Type.BYTES_PER_ELEMENT ?
      new Type(bytes.slice(start, offset)) : new Type(bytes, start, length);
  };
}

const colour = s => new THREE.Color(s).toArray();
const parts = ['#45474b','#292a2d','#4e5055','#246d53','#f2f2f3','#313236','#151618','#585c61','#eceae1','#85878d'].map(colour);
const fracture = colour('#e1894e');
const stops = ['#14305c','#007aff','#4fc3ff','#f4cf42','#ff832b','#ff3636'].map(colour);
const heat = Array.from({length:101}, (_, i) => {
  const j = Math.min(4, Math.floor(i/20));
  return stops[j].map((v, k) => v + (stops[j+1][k]-v)*(i/20-j));
});
const excluded = colour('#77797e');
const stress = (v, factor) => v === 255 ? excluded : heat[Math.min(100, Math.round(factor*v))];
const finish = id => id & 128 ? fracture : parts[id] || parts[5];

function surface(rest, index, normals) {
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(rest.slice(), 3).setUsage(THREE.DynamicDrawUsage));
  geom.setAttribute('color', new THREE.BufferAttribute(new Float32Array(rest.length), 3));
  if (normals) geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geom.setIndex(new THREE.BufferAttribute(index, 1));
  geom.computeBoundingBox();
  const mesh = new THREE.Mesh(geom, new THREE.MeshStandardMaterial({
    vertexColors:true, side:THREE.DoubleSide, roughness:0.53, metalness:0.04,
  }));
  mesh.frustumCulled = false;
  return {
    mesh, rest, point:geom.attributes.position.array, colors:geom.attributes.color.array,
    update() {
      geom.attributes.position.needsUpdate = geom.attributes.color.needsUpdate = true;
      if (!normals) geom.computeVertexNormals();
    },
  };
}

async function detailed(run, base, signal) {
  const model = (await loadCatalog()).byId.get(run.id);
  if (!model || model.geometryId !== run.geometry) throw new Error('Recorded model does not match.');
  const {vertices:n, scale:s, offset:o, data} = run.surface;
  const [gltf, read] = await Promise.all([loadGLB(model), reader(base, data, signal)]);
  const geom = gltf.scene.getObjectByProperty('isMesh', true).geometry;
  const {position:p, normal:m} = geom.attributes;
  if (p.count !== n) throw new Error('The model has changed since this study.');
  const xyz = new Float32Array(n*3), normal = m && new Float32Array(n*3);
  for (let i=0, j=0; i<n; i++, j+=3) {
    xyz[j] = p.getX(i)*s[0]+o[0];
    xyz[j+1] = p.getZ(i)*s[1]+o[1];
    xyz[j+2] = p.getY(i)*s[2]+o[2];
    if (m) {
      normal[j] = m.getX(i)*Math.sign(s[0]);
      normal[j+1] = m.getZ(i)*Math.sign(s[1]);
      normal[j+2] = m.getY(i)*Math.sign(s[2]);
    }
  }
  const index = geom.index.array;
  if (s[0]*s[1] > 0) {
    for (let i=0; i<index.length; i+=3) [index[i], index[i+1]] = [index[i+1], index[i]];
  }
  const map = read(Uint16Array,n), roles = read(Uint8Array,n);
  const product = surface(xyz, index, normal);
  for (let i=0; i<n; i++) product.colors.set(finish(roles[i]), 3*i);
  return {...product, map};
}

export async function loadPress(run, base, signal) {
  const {vertices:n, triangles:t} = run;
  const [read, product] = await Promise.all([
    reader(base, run.data, signal),
    detailed(run, base, signal).catch(() => null), // the solved mesh also works independently
  ]);
  const rest = Float32Array.from(read(Int16Array,n*3), v => v/400);
  const index = read(Uint16Array,t*3), role = read(Uint8Array,t);
  const fields = new Map(run.cases.map(c => [c.key, {d:read(Int16Array,n*3), fi:read(Uint8Array,n)}]));
  const solver = surface(rest, index);
  const group = new THREE.Group();
  group.add(solver.mesh);
  if (product) group.add(product.mesh);
  return {
    group, bounds:(product || solver).mesh.geometry.boundingBox, detailed:!!product,
    draw(test, fraction, scale, heatmap) {
      const {d, fi} = fields.get(test.key);
      const factor = test.step*fraction*scale;
      const target = heatmap || !product ? solver : product;
      solver.mesh.visible = target === solver;
      if (product) product.mesh.visible = target === product;
      const {point, rest, colors, map} = target;
      for (let i=0, j=0; j<point.length; i++, j+=3) {
        const k = map ? 3*map[i] : j;
        if (k < d.length) {
          point[j] = rest[j]+factor*d[k];
          point[j+1] = rest[j+1]+factor*d[k+1];
          point[j+2] = rest[j+2]+factor*d[k+2];
        }
        if (heatmap) colors.set(stress(fi[i], fraction/2), j);
      }
      if (!map && !heatmap) {
        for (let i=0; i<index.length; i++) colors.set(finish(role[Math.floor(i/3)]), index[i]*3);
      }
      target.update();
    },
  };
}

export async function loadCrush(test, base, signal) {
  const {vertices:n, triangles:t, frames, split, coarse} = test;
  const read = await reader(base, test.data, signal);
  signal.throwIfAborted();
  const rest = Float32Array.from(read(Int16Array,n*3), x => x/400);
  const faces = read(Uint32Array,t*3);
  const born = read(Uint16Array,t), gone = read(Uint16Array,t), role = read(Uint8Array,t);
  const count = frames.length*n;
  const lo = read(Uint8Array,count*3), hi = read(Uint8Array,count*3), fi = read(Uint8Array,count);
  // Restore absolute displacements in place for random seeks. At the change in
  // spatial precision, displacement starts over but the failure field continues.
  for (let i=0; i<lo.length; i++) {
    const v = lo[i] | (hi[i]<<8), prev = i-3*n;
    const last = prev < 0 || (i >= 3*n*split && prev < 3*n*split) ? 0 : lo[prev] | (hi[prev]<<8);
    const value = last + ((v>>>1) ^ -(v&1));
    lo[i] = value;
    hi[i] = value>>8;
  }
  for (let i=n; i<count; i++) fi[i] += fi[i-n];
  const index = new Uint32Array(faces.length);
  const model = surface(rest, index);
  const {mesh, point, colors} = model;
  return {
    group:mesh,
    draw(test, frame, scale, heatmap) {
      const step = frame < split ? 0.001 : coarse;
      for (let i=0, j=frame*n*3; i<point.length; i++, j++) {
        const q = ((lo[j] | hi[j]<<8)<<16)>>16;
        point[i] = rest[i]+q*step;
      }
      let end = 0;
      for (let i=0; i<t; i++) {
        if (born[i] > frame || gone[i] <= frame) continue;
        for (let k=3*i; k<3*i+3; k++) {
          const vertex = faces[k];
          index[end++] = vertex;
          colors.set(heatmap ? stress(fi[frame*n+vertex], 5) : finish(role[i]), vertex*3);
        }
      }
      // Zero unused faces so normal generation ignores old fracture surfaces.
      index.fill(0,end);
      mesh.geometry.index.needsUpdate = true;
      mesh.geometry.setDrawRange(0,end);
      model.update();
    },
  };
}
