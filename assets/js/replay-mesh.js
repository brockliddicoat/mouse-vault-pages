// Recorded surfaces use millimetres, with the nose along +Y and height along +Z.
// A single parent transform takes this coordinate system into the viewer.
import { THREE } from './stage.js?v=mv49';
import { url, loadCatalog } from './data.js';
import { materialFor, palette } from './finishes.js?v=mv49';
import { bareBoard } from './bare-board.js?v=mv49';
import { loadGLB } from './model-file.js';

async function reader(base, spec, signal) {
  const res = await fetch(url(base + spec.file+'?v=mv49'), {signal});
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
const parts = palette.map(colour);
const fracture = colour('#ff6829');
const loose = colour('#ffca49');
const stops = ['#14305c','#007aff','#4fc3ff','#f4cf42','#ff832b','#ff3636'].map(colour);
const heat = Array.from({length:101}, (_, i) => {
  const j = Math.min(4, Math.floor(i/20));
  return stops[j].map((v, k) => v + (stops[j+1][k]-v)*(i/20-j));
});
const excluded = colour('#77797e');
const stress = (v, factor) => v === 255 ? excluded : heat[Math.min(100, Math.round(factor*v))];
const finish = id => id & 128 ? fracture : parts[id] || parts[5];

// Dynamic fracture faces have a different live index range on every frame.
// Accumulate only active faces and normalize once per node.
function updateNormals(geometry) {
  const p=geometry.attributes.position.array, index=geometry.index.array;
  if (!geometry.attributes.normal) {
    geometry.setAttribute('normal',new THREE.BufferAttribute(new Float32Array(p.length),3)
      .setUsage(THREE.DynamicDrawUsage));
  }
  const normals=geometry.attributes.normal.array;
  normals.fill(0);
  const end=Math.min(index.length,geometry.drawRange.count);
  for(let i=0;i<end;i+=3) {
    const a=3*index[i],b=3*index[i+1],c=3*index[i+2];
    const x=p[b]-p[a],y=p[b+1]-p[a+1],z=p[b+2]-p[a+2];
    const u=p[c]-p[a],v=p[c+1]-p[a+1],w=p[c+2]-p[a+2];
    const nx=y*w-z*v,ny=z*u-x*w,nz=x*v-y*u;
    normals[a]+=nx; normals[a+1]+=ny; normals[a+2]+=nz;
    normals[b]+=nx; normals[b+1]+=ny; normals[b+2]+=nz;
    normals[c]+=nx; normals[c+1]+=ny; normals[c+2]+=nz;
  }
  for(let i=0;i<normals.length;i+=3) {
    const x=normals[i], y=normals[i+1], z=normals[i+2];
    const inv=1/(Math.sqrt(x*x+y*y+z*z)||1);
    normals[i]*=inv; normals[i+1]*=inv; normals[i+2]*=inv;
  }
  geometry.attributes.normal.needsUpdate = true;
}

function surface(rest, index, normals) {
  const geom = new THREE.BufferGeometry();
  geom.setAttribute('position', new THREE.BufferAttribute(rest.slice(), 3).setUsage(THREE.DynamicDrawUsage));
  geom.setAttribute('color', new THREE.BufferAttribute(new Float32Array(rest.length), 3));
  if (normals) geom.setAttribute('normal', new THREE.BufferAttribute(normals, 3));
  geom.setIndex(new THREE.BufferAttribute(index, 1));
  geom.computeBoundingBox();
  const ids = new Float32Array(rest.length/3);
  geom.setAttribute('restPoint', new THREE.BufferAttribute(rest.slice(),3));
  geom.setAttribute('finishId', new THREE.BufferAttribute(ids,1));
  const mesh = new THREE.Mesh(geom, materialFor(THREE));
  mesh.frustumCulled = false;
  return {
    mesh, rest, ids, point:geom.attributes.position.array, colors:geom.attributes.color.array,
    update() {
      geom.attributes.finishId.needsUpdate = geom.attributes.position.needsUpdate = geom.attributes.color.needsUpdate = true;
      if (!normals) updateNormals(geom);
    },
  };
}

async function detailed(run, base, signal) {
  const model = (await loadCatalog()).byId.get(run.id);
  if (!model || model.geometryId !== run.geometry) throw new Error('Recorded model does not match.');
  const {vertices:n, scale:s, offset:o, data} = run.surface;
  const [gltf, read] = await Promise.all([loadGLB(model), reader(base, data, signal)]);
  await bareBoard(gltf,model);
  const main=gltf.scene.getObjectByProperty('isMesh',true);
  const geom=main.geometry;
  const plates=gltf.footprints || [];
  const added=plates.reduce((count,p)=>count+p.geometry.attributes.position.count,0);
  const {position:p, normal:m} = geom.attributes;
  if (p.count !== n) throw new Error('The model has changed since this study.');
  const xyz=new Float32Array((n+added)*3), normal=m && new Float32Array(xyz.length);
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
  const original=geom.index.array;
  const index=new Uint32Array(original.length+added);
  index.set(original);
  if (s[0]*s[1]>0) {
    for (let i=0; i<original.length; i+=3) [index[i], index[i+1]] = [index[i+1], index[i]];
  }
  const map=new Uint16Array(n+added).fill(65535);
  const roles=new Uint8Array(n+added).fill(3);
  map.set(read(Uint16Array,n));
  roles.set(read(Uint8Array,n));
  const board=geom.userData.board;
  if(board)for(let i=0;i<original.length;i++)if(board.pcb[Math.floor(i/3)])roles[original[i]]=3;
  if(added){
    // Convert the section back to this study's coordinate system. Reuse
    // displacement bindings from nearby board vertices. No new load data.
    const transform=new THREE.Matrix4().set(s[0],0,0,o[0], 0,0,s[1],o[1], 0,s[2],0,o[2], 0,0,0,1)
      .multiply(main.matrixWorld.clone().invert());
    const toNormal=new THREE.Matrix3().getNormalMatrix(transform);
    const flip=transform.determinant()<0;
    const near=[];
    for(let i=0;i<n;i++)if(roles[i]===3 && map[i]!==65535)near.push(i);
    let v=n,k=original.length;
    const position=new THREE.Vector3(),bindings=new Map();
    for(const {geometry} of plates) {
      const attr=geometry.attributes;
      for(let i=0;i<attr.position.count;i++,v++,k++){
        position.fromBufferAttribute(attr.position,i).applyMatrix4(transform).toArray(xyz,3*v);
        const {x,y,z}=position;
        const key=x+','+y+','+z;
        if(!bindings.has(key)){
          let best=3.5**2,match=65535;
          for(const j of near){
            const d=(x-xyz[3*j])**2+(y-xyz[3*j+1])**2+(z-xyz[3*j+2])**2;
            if(d<best){best=d;match=map[j];}
          }
          bindings.set(key,match);
        }
        map[v]=bindings.get(key);
        if(normal)position.fromBufferAttribute(attr.normal,i).applyNormalMatrix(toNormal).toArray(normal,3*v);
        index[k]=v+(flip ? [1,-1,0][i%3] : 0);
      }
    }
  }
  const product = surface(xyz, index, normal);
  product.ids.set(roles);
  const wheel = new THREE.Box3(), pt = new THREE.Vector3();
  for (let i=0; i<n+added; i++) {
    product.colors.set(finish(roles[i]), 3*i);
    if (roles[i]===6) wheel.expandByPoint(pt.fromArray(xyz,3*i));
  }
  const origin = wheel.getCenter(new THREE.Vector3());
  for (let i=0; i<n; i++) if (roles[i]===6) {
    pt.fromArray(xyz,3*i).sub(origin).toArray(product.mesh.geometry.attributes.restPoint.array,3*i);
  }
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
        if (heatmap) { colors.set(stress(fi[i], fraction/2), j); target.ids[i]=-1; }
      }
      if (!map && !heatmap) {
        for (let i=0; i<index.length; i++) {
          const id=role[Math.floor(i/3)];
          colors.set(finish(id), index[i]*3);
          target.ids[index[i]]=id;
        }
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
  // The fine corrections are in 0.0001 mm units, indexed by coordinate.
  // A single table gives deterministic random seeks and backward playback.
  const corrections = read(Int32Array,test.contacts || 0);
  const offsets = new Uint32Array(frames.length+1);
  if (test.contacts) {
    let cursor=0;
    for(let i=0;i<frames.length;i++) {
      offsets[i]=cursor;
      cursor+=1+corrections[cursor];
    }
    if (cursor!==corrections.length) throw new Error('Incomplete contact data.');
    offsets[frames.length]=cursor;
  }
  const index = new Uint32Array(faces.length);
  const model = surface(rest, index);
  const {mesh, point, colors} = model;
  const cracks = [], pieces = [];
  const detached = new Uint16Array(n).fill(65535);
  const tracks = (test.pieces || []).map(piece => {
    const {first,vertices} = piece;
    const path = [];
    // Compute the centroid from the same constrained nodes as the mesh. Seeking backwards
    // must reproduce exactly the same trail as stepping through from the start.
    const member=new Set(vertices);
    for (const vertex of vertices) detached[vertex] = first;
    for(let frame=first;frame<frames.length;frame++) {
      const centre = [0,0,0];
      for (const i of vertices) for(let axis=0;axis<3;axis++) {
        const j = 3*(frame*n+i)+axis;
        centre[axis] += rest[3*i+axis] + (((lo[j]|hi[j]<<8)<<16)>>16)*coarse;
      }
      for(let j=offsets[frame]+1;j<offsets[frame+1];j+=2) {
        const i=corrections[j];
        if(member.has(Math.floor(i/3))) centre[i%3]+=corrections[j+1]*.0001;
      }
      path[frame] = centre.map(v=>v/vertices.length);
    }
    return {first,path,vertices};
  });
  const active = new Uint8Array(n);
  return {
    group:mesh, cracks, pieces, point, tracks,
    draw(test, frame, scale, heatmap, highlight) {
      const step = frame < split ? 0.001 : coarse;
      for (let i=0, j=frame*n*3; i<point.length; i++, j++) {
        const q = ((lo[j] | hi[j]<<8)<<16)>>16;
        point[i] = rest[i]+q*step;
      }
      for(let j=offsets[frame]+1;j<offsets[frame+1];j+=2) {
        point[corrections[j]]+=corrections[j+1]*.0001;
      }
      let end = 0;
      cracks.length = pieces.length = 0;
      active.fill(0);
      for (let i=0; i<t; i++) {
        if (born[i] > frame || gone[i] <= frame) continue;
        const moving = detached[faces[3*i]] <= frame;
        const interior = (role[i]&128) !== 0;
        const selection = moving ? pieces : interior ? cracks : null;
        if (highlight && selection) selection.push(faces[3*i],faces[3*i+1],faces[3*i+2]);
        const tint = highlight && moving ? loose : finish(highlight ? role[i] : role[i]&127);
        for (let k=3*i; k<3*i+3; k++) {
          const vertex = faces[k];
          index[end++] = vertex;
          const rank = moving ? 3 : interior ? 2 : 1;
          if (active[vertex] >= rank) continue;
          active[vertex] = rank;
          model.ids[vertex]=heatmap || (highlight && selection) ? -1 : role[i]&127;
          colors.set(heatmap ? stress(fi[frame*n+vertex], 5) : tint, vertex*3);
        }
      }
      for (const piece of tracks) {
        piece.visible = frame>=piece.first && piece.vertices.some(i=>active[i]);
      }
      mesh.geometry.index.needsUpdate = true;
      mesh.geometry.setDrawRange(0,end);
      model.update();
    },
  };
}
