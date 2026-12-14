import {toolFrame} from './press-rig.js?v=mv51';
// Recorded surfaces use millimetres, with the nose along +Y and height along +Z.
// A single parent transform takes this coordinate system into the viewer.
import { THREE } from './stage.js?v=mv51';
import { url, loadCatalog } from './data.js';
import { materialFor, palette } from './finishes.js?v=mv51';
import { bareBoard } from './bare-board.js?v=mv49';
import { loadGLB } from './model-file.js';

async function reader(base, spec, signal) {
  const res = await fetch(url(base + spec.file+'?v=mv51'), {signal});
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
    group, product, bounds:(product || solver).mesh.geometry.boundingBox, detailed:!!product,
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

// Sample the CAD surface at the simulation nodes. The two meshes are in
// the same physical frame but have different topology. Only transfer normals,
// never move a contact vertex or bridge a split with a cosmetic triangle.
function scanNormals(source,rest,faces,role,base) {
  const geometry=source.mesh.geometry;
  const normals=geometry.attributes.normal?.array;
  if(!normals)return;
  const tris=geometry.index.array, original=source.rest;
  const bin=x=>Math.floor(x*.625);
  const cell=(x,y,z)=>x+128*y+16384*z;
  const grid=new Map(),r=.38;
  const a=new THREE.Vector3(), b=a.clone(),c=a.clone();
  for(let i=0;i<tris.length;i+=3) {
    if(source.ids[tris[i]]>4)continue;
    a.fromArray(original,tris[i]*3);
    b.fromArray(original,tris[i+1]*3);
    c.fromArray(original,tris[i+2]*3);
    for(let z=bin(Math.min(a.z,b.z,c.z)-r);z<=bin(Math.max(a.z,b.z,c.z)+r);z++)
    for(let y=bin(Math.min(a.y,b.y,c.y)-r);y<=bin(Math.max(a.y,b.y,c.y)+r);y++)
    for(let x=bin(Math.min(a.x,b.x,c.x)-r);x<=bin(Math.max(a.x,b.x,c.x)+r);x++) {
      const id=cell(x,y,z),bucket=grid.get(id);
      if(bucket)bucket.push(i);else grid.set(id,[i]);
    }
  }
  const group=new Uint8Array(rest.length/3).fill(255);
  for(let i=0;i<role.length;i++)if(role[i]<128) {
    group[faces[i*3]]=group[faces[i*3+1]]=group[faces[i*3+2]]=role[i];
  }
  const tri=new THREE.Triangle(a,b,c),p=a.clone(),q=a.clone(),w=a.clone(),n=a.clone(),g=a.clone();
  const matched=new Float32Array(rest.length);
  for(let i=0;i<rest.length;i+=3){
    p.fromArray(rest,i);g.fromArray(base,i);
    const list=grid.get(cell(bin(p.x),bin(p.y),bin(p.z)));
    if(!list)continue;
    let best=r*r;
    for(const j of list) {
      const x=tris[j],y=tris[j+1],z=tris[j+2];
      if(source.ids[x]!==group[i/3])continue;
      a.fromArray(original,3*x);b.fromArray(original,3*y);c.fromArray(original,3*z);
      tri.closestPointToPoint(p,q);
      let distance=p.distanceToSquared(q);
      if(distance>=best || !tri.getBarycoord(q,w))continue;
      n.set(w.x*normals[x*3]+w.y*normals[y*3]+w.z*normals[z*3],
        w.x*normals[x*3+1]+w.y*normals[y*3+1]+w.z*normals[z*3+1],
        w.x*normals[x*3+2]+w.y*normals[y*3+2]+w.z*normals[z*3+2]).normalize();
      const align=g.dot(n);
      if(Math.abs(align)<.64)continue;
      // Prefer the matching side of a thin shell or a button crease.
      distance+=.018*(1-Math.abs(align));
      if(distance>=best)continue;
      best=distance;
      if(align<0)n.negate();
      n.toArray(matched,i);
    }
  }
  return function orient(current) {
    for(let i=0;i<rest.length;i+=3) {
      n.fromArray(matched,i);
      if(n.lengthSq()<.5)continue;
      g.fromArray(base,i);
      q.fromArray(current,i);
      // Transport the reference normal by the shortest rotation from the
      // rest plane to the displaced one. At a torn edge use the fresh face.
      const dot=g.dot(q);
      if(dot<.75)continue;
      a.crossVectors(g,q);b.crossVectors(a,n);c.crossVectors(a,b);
      n.add(b).addScaledVector(c,1/(1+dot));
      q.lerp(n,Math.min(1,(dot-.75)*5)).normalize().toArray(current,i);
    }
  };
}

// Bind the intact scan to nearby solver nodes on the same part. Sharing
// weights at identical coordinates keeps the two sides of a CAD seam together.
// A part that loses a face switches to its exact changing solver topology.
function detailBinding(source,rest,faces,role,gone) {
  const ids=[],indices=Array.from({length:5},()=>[]),damage=indices.map(()=>Infinity);
  const grid=new Map(),used=new Set(),bin=x=>Math.floor(x*.5);
  const key=(x,y,z,id)=>x+128*y+16384*z+2097152*id;
  for(let i=0;i<role.length;i++) {
    const id=role[i];
    if(id>4)continue;
    damage[id]=Math.min(damage[id],gone[i]);
    for(let j=i*3;j<i*3+3;j++){
      const v=3*faces[j];
      if(used.has(v))continue;
      used.add(v);
      const k=key(bin(rest[v]),bin(rest[v+1]),bin(rest[v+2]),id);
      const points=grid.get(k);
      if(points)points.push(v);else grid.set(k,[v]);
    }
  }
  const seen=new Map(),near=[],weights=[];
  if(source) {
    const tris=source.mesh.geometry.index.array;
    const closest=new Int32Array(4),distances=new Float64Array(4);
    for(let i=0;i<tris.length;i+=3){
      const id=source.ids[tris[i]];
      if(id>4)continue;
      for(let j=i;j<i+3;j++){
        const v=tris[j],u=3*v;
        if(!seen.has(v)){
          const x=source.rest[u],y=source.rest[u+1],z=source.rest[u+2];
          seen.set(v,ids.length);ids.push(v);
          const k=key(bin(x),bin(y),bin(z),id);
          closest.fill(0); distances.fill(4);
          for(let dz=-1;dz<=1;dz++)for(let dy=-1;dy<=1;dy++)for(let dx=-1;dx<=1;dx++){
            const points=grid.get(k+dx+128*dy+16384*dz);
            if(!points)continue;
            for(const r of points){
              const d=(x-rest[r])**2+(y-rest[r+1])**2+(z-rest[r+2])**2;
              if(d>=distances[3] || (id===2 && x*rest[r]<0))continue;
              let s=3;
              while(s>0 && d<distances[s-1]){distances[s]=distances[s-1];closest[s]=closest[s-1];s--;}
              distances[s]=d;closest[s]=r;
            }
          }
          let sum=0;
          for(let k=0;k<4;k++)sum+=distances[k]<4 ? 1/(distances[k]+.035) : 0;
          for(let k=0;k<4;k++){
            near.push(closest[k]);weights.push(distances[k]<4 ? 1/(distances[k]+.035)/sum : 0);
          }
        }
        indices[id].push(seen.get(v));
      }
    }
  }
  return {ids,indices,damage,near:new Uint32Array(near),weights:new Float32Array(weights)};
}

// The original solve omitted the scroll wheel. Its visual deformation is
// constrained against the recorded surfaces by tools/fit_wheel.cpp. Transfer
// that motion to every tread and axle vertex with trilinear interpolation.
function wheelCage(xyz,start,end,field) {
  const addresses=new Int32Array((end-start)*8),factors=new Float32Array(addresses.length);
  for(let i=start;i<end;i++){
    const x=(xyz[3*i]+12)/4,y=(xyz[3*i+1]-18)/4,z=(xyz[3*i+2]-6)/4;
    for(let dz=0;dz<2;dz++)for(let dy=0;dy<2;dy++)for(let dx=0;dx<2;dx++){
      const a=Math.floor(x)+dx,b=Math.floor(y)+dy,c=Math.floor(z)+dz;
      const k=(i-start)*8+dx+2*dy+4*dz;
      addresses[k]=3*(a+b*8+c*64);
      factors[k]=(1-Math.abs(x-a))*(1-Math.abs(y-b))*(1-Math.abs(z-c))*.001;
    }
  }
  return (p,pose)=>{
    if(!field)return;
    const begin=Math.floor(pose)*1536,f=pose-Math.floor(pose);
    for(let i=start;i<end;i++){
      const k=i*3;
      let x=xyz[k],y=xyz[k+1],z=xyz[k+2];
      for(let j=(i-start)*8;j<(i-start+1)*8;j++){
        const q=begin+addresses[j],w=factors[j];
        x+=(1-f)*w*field[q];y+=(1-f)*w*field[q+1];z+=(1-f)*w*field[q+2];
        if(f){x+=f*w*field[q+1536];y+=f*w*field[q+1537];z+=f*w*field[q+1538];}
      }
      p[k]=x;p[k+1]=y;p[k+2]=z;
    }
  };
}

// A solver represents structural parts only. Keep every original wheel
// triangle, including the axle and tread, on its own deformation field.
// Fracture faces get distinct vertices so their normals and highlights never
// leak into the unbroken face sharing the same physical node.
function crushSurface(source,rest,faces,role,born,gone,field) {
  const binding=detailBinding(source,rest,faces,role,gone);
  const n=rest.length/3;
  const split=faces.slice();
  const cut=[];
  for(let i=0;i<role.length;i++)if(role[i]&128){
    for(let j=i*3;j<i*3+3;j++){
      split[j]=n+cut.length;
      cut.push(faces[j]);
    }
  }
  const extra=[],wheel=[],start=n+cut.length;

  if(source){
    const map=new Map(),tris=source.mesh.geometry.index.array;
    for(let i=0;i<tris.length;i+=3){
      if(source.ids[tris[i]]!==6)continue;
      for(let j=i;j<i+3;j++){
        const id=tris[j];
        if(!map.has(id)){
          map.set(id,start+wheel.length);
          wheel.push(id);

        }
        extra.push(map.get(id));
      }
    }
  }
  const first=start+wheel.length;
  const extended=new Float32Array(3*(first+binding.ids.length));
  extended.set(rest);
  for(let j=0;j<cut.length;j++)extended.set(rest.subarray(3*cut[j],3*cut[j]+3),3*(n+j));
  for(let j=0;j<wheel.length;j++)extended.set(source.rest.subarray(3*wheel[j],3*wheel[j]+3),3*(start+j));
  for(let j=0;j<binding.ids.length;j++){
    const v=binding.ids[j]*3;
    extended.set(source.rest.subarray(v,v+3),3*(first+j));
  }
  const byRole=binding.indices.map(a=>Uint32Array.from(a,x=>x+first));
  const index=new Uint32Array(faces.length+extra.length+byRole.reduce((s,q)=>s+q.length,0));
  const model=surface(extended,index);
  const geom=model.mesh.geometry,point=new Float32Array(rest.length);
  let size=0;
  for(let i=0;i<role.length;i++)if(!born[i])for(let j=i*3;j<i*3+3;j++)index[size++]=split[j];
  geom.setDrawRange(0,size);
  updateNormals(geom);
  const normals=geom.attributes.normal.array;
  const orient=source && scanNormals(source,rest,faces,role,normals.slice(0,rest.length));
  const detail=source?.mesh.geometry.attributes, wheelNormals=new Float32Array(wheel.length*3);
  for(let i=0;i<wheel.length;i++){
    const k=wheel[i]*3;
    geom.attributes.restPoint.array.set(detail.restPoint.array.subarray(k,k+3),3*(start+i));
    if(detail.normal)wheelNormals.set(detail.normal.array.subarray(k,k+3),3*i);
  }
  const deformWheel=wheelCage(extended,start,first,field);
  const wheelIndex=new Uint32Array(extra);
  const originalNormals=new Float32Array(binding.ids.length*3);
  for(let j=0;j<binding.ids.length;j++){
    const v=binding.ids[j],k=first+j;
    model.ids[k]=source.ids[v];
    model.colors.set(parts[source.ids[v]],3*k);
    if(detail.normal)originalNormals.set(detail.normal.array.subarray(3*v,3*v+3),3*j);
  }
  const intact=new Uint8Array(5);
  function beginFrame(frame,heatmap,onset) {
    for(let i=0;i<5;i++)intact[i]=!heatmap && frame<binding.damage[i] && (frame<onset || i===2) && byRole[i].length>0;
  }
  function finishFrame(end,test,pose,heatmap,initial) {
    const p=model.point;
    p.set(point);
    for(let j=0;j<cut.length;j++){
      const k=3*(n+j),v=3*cut[j];
      p[k]=p[v];p[k+1]=p[v+1];p[k+2]=p[v+2];
    }
    const {ids,near,weights}=binding;
    if(!heatmap && ids.length){
      const height=test.key==='press' ? toolFrame(test,pose)[3] : Infinity;
      for(let i=0;i<ids.length;i++){
        if(!intact[model.ids[first+i]])continue;
        const k=(first+i)*3;
        let x=extended[k],y=extended[k+1],z=extended[k+2];
        for(let c=4*i;c<4*i+4;c++){
          const j=near[c],w=weights[c];
          x+=w*(point[j]-initial[j]);
          y+=w*(point[j+1]-initial[j+1]);
          z+=w*(point[j+2]-initial[j+2]);
        }
        p[k]=x;p[k+1]=y;p[k+2]=Math.max(.001,Math.min(z,height-.002));
      }
      for(let i=0;i<5;i++)if(intact[i]) {
        index.set(byRole[i],end);
        end+=byRole[i].length;
      }
    }
    if(wheel.length){
      deformWheel(p,pose);
      for(let j=start;j<first;j++){
        const k=j*3;
        model.colors.set(heatmap ? excluded : parts[6],k);
        model.ids[j]=heatmap ? -1 : 6;
      }
      index.set(wheelIndex,end);
      end+=wheelIndex.length;
    }
    geom.index.needsUpdate=true;
    geom.setDrawRange(0,end);
    model.update();
    orient?.(normals);
    if(detail?.normal){
      normals.set(wheelNormals,start*3);
      // Vertex splits, button edges and the tiny wheel grooves are present
      // on the scan, but absent from the volume used to calculate stress.
      if(!heatmap)normals.set(originalNormals,first*3);
    }
  }
  return {model,point,index,split,finishFrame,beginFrame,intact};
}

export async function loadCrush(test, base, signal, source) {
  const {vertices:n, triangles:t, frames, split, coarse} = test;
  const [read,wheel] = await Promise.all([
    reader(base,test.data,signal),
    source && test.wheel ? reader(base,test.wheel,signal) : null,
  ]);
  const field=wheel?.(Int16Array,1536*frames.length);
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
  const {model,point,index,split:visual,finishFrame,beginFrame,intact}=crushSurface(source,rest,faces,role,born,gone,field);
  const {mesh, colors} = model;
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
  const active = new Uint8Array(model.ids.length);
  let blend;
  function restore(frame,out) {
    const step = frame < split ? 0.001 : coarse;
    for (let i=0, j=frame*n*3; i<out.length; i++, j++) {
      const q = ((lo[j] | hi[j]<<8)<<16)>>16;
      out[i] = rest[i]+q*step;
    }
    for(let j=offsets[frame]+1;j<offsets[frame+1];j+=2) {
      out[corrections[j]]+=corrections[j+1]*.0001;
    }
  }
  const initial=new Float32Array(point.length);
  restore(0,initial);
  return {
    group:mesh, cracks, pieces, point, tracks,
    draw(test, pose, scale, heatmap, highlight) {
      const frame=Math.floor(pose), f=pose-frame;
      restore(frame,point);
      if(f){
        blend ||= new Float32Array(point.length);
        restore(frame+1,blend);
        for(let i=0;i<point.length;i++)point[i]+=f*(blend[i]-point[i]);
      }
      beginFrame(frame,heatmap,test.onset);
      let end = 0;
      cracks.length = pieces.length = 0;
      active.fill(0);
      for (let i=0; i<t; i++) {
        if (born[i] > frame || gone[i] <= frame || intact[role[i]]) continue;
        const moving = detached[faces[3*i]] <= frame;
        const interior = (role[i]&128) !== 0;
        const selection = moving ? pieces : interior ? cracks : null;
        if (highlight && selection) selection.push(faces[3*i],faces[3*i+1],faces[3*i+2]);
        const tint = highlight && moving ? loose : finish(highlight ? role[i] : role[i]&127);
        for (let k=3*i; k<3*i+3; k++) {
          const vertex = faces[k];
          const ref=visual[k];
          index[end++] = ref;
          const rank = moving ? 3 : interior ? 2 : 1;
          if (active[ref] >= rank) continue;
          active[ref] = rank;
          model.ids[ref]=heatmap || (highlight && selection) ? -1 : role[i]&127;
          colors.set(heatmap ? stress(f && fi[frame*n+vertex]!==255 ? (1-f)*fi[frame*n+vertex]+f*fi[(frame+1)*n+vertex] : fi[frame*n+vertex], 5) : tint, ref*3);
        }
      }
      for (const piece of tracks) {
        piece.visible = frame>=piece.first && piece.vertices.some(i=>active[i]);
      }
      finishFrame(end,test,pose,heatmap,initial);
    },
  };
}
