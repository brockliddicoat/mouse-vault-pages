// Geometry-only separation. Each source triangle belongs to exactly one output.
// No tolerance welding, shape repair, centering of individual parts, or inferred geometry.
const encoder=new TextEncoder();
export const slug=value=>String(value||'part').normalize('NFKD').replace(/[^a-zA-Z0-9_-]+/g,'-').replace(/^-+|-+$/g,'').slice(0,100)||'part';
const tick=()=>new Promise(resolve=>setTimeout(resolve,0));
export async function splitMesh(record,{progress=()=>{},yieldWork=tick}={}){
 const {mesh}=record,g=mesh.geometry,p=g.getAttribute('position'),idx=g.index;
 if(!p||p.itemSize!==3)throw Error('A source mesh has no 3D positions.');
 const faceCount=Math.floor((idx?idx.count:p.count)/3);if(!faceCount)return [];
 const parent=new Int32Array(faceCount),rank=new Uint8Array(faceCount),firstFace=new Int32Array(p.count).fill(-1),canonical=new Int32Array(p.count),positions=new Map();
 for(let i=0;i<p.count;i++){
  const key=`${p.getX(i)},${p.getY(i)},${p.getZ(i)}`;let id=positions.get(key);if(id===undefined){id=i;positions.set(key,id)}canonical[i]=id;
  if(i&&i%100000===0){progress('Indexing source vertices');await yieldWork()}
 }
 positions.clear();
 for(let f=0;f<faceCount;f++)parent[f]=f;
 const find=i=>{let r=i;while(parent[r]!==r)r=parent[r];while(parent[i]!==i){const n=parent[i];parent[i]=r;i=n}return r};
 const union=(a,b)=>{a=find(a);b=find(b);if(a===b)return;if(rank[a]<rank[b])parent[a]=b;else{parent[b]=a;if(rank[a]===rank[b])rank[a]++}};
 for(let f=0;f<faceCount;f++){
  for(let c=0;c<3;c++){const v=canonical[idx?idx.getX(f*3+c):f*3+c],prior=firstFace[v];if(prior<0)firstFace[v]=f;else union(f,prior)}
  if(f&&f%100000===0){progress(`Separating ${f.toLocaleString()} / ${faceCount.toLocaleString()} faces`);await yieldWork()}
 }
 // The group number of each face is kept in its own array. (Until December 2026 it was written back into
 // `parent` while find() was still reading `parent`, which could send a face to the wrong group: that group's
 // list overflowed, the face was dropped, and another list kept an empty slot that came out as face 0 again.)
 const byRoot=new Map(),groups=[],groupOf=new Int32Array(faceCount);
 for(let f=0;f<faceCount;f++){const root=find(f);let n=byRoot.get(root);if(n===undefined){n=groups.length;byRoot.set(root,n);groups.push({count:0})}groupOf[f]=n;groups[n].count++}
 for(const group of groups){group.faces=new Uint32Array(group.count);group.cursor=0}
 for(let f=0;f<faceCount;f++){const group=groups[groupOf[f]];group.faces[group.cursor++]=f}
 if(groups.some(group=>group.cursor!==group.count))throw Error('Part separation lost track of a triangle.');
 return groups.map(group=>({record,faces:group.faces,faceCount:group.count}));
}
export function indexMeshes(THREE,root,associations=new Map()){
 const records=[],instances=new Map();
 const ancestor=(o,key)=>{for(let n=o;n;n=n.parent)if(n.userData?.[key]!=null)return Number(n.userData[key])};
 root.updateMatrixWorld(true);
 root.traverse(mesh=>{
  if(!mesh.isMesh)return;
  let node=mesh;while(node&&associations.get(node)?.nodes==null)node=node.parent;
  if(node&&!instances.has(node))instances.set(node,instances.size);
  const a=associations.get(mesh)||{},na=associations.get(node)||{};
  records.push({mesh,nodeIndex:na.nodes??a.nodes??ancestor(mesh,'sourceNodeIndex'),meshIndex:a.meshes??ancestor(mesh,'sourceMeshIndex')??records.length,primitiveIndex:a.primitives??ancestor(mesh,'sourcePrimitiveIndex')??0,instanceIndex:node?instances.get(node):records.length,meshOrdinal:records.length,name:mesh.name||node?.name||'source-mesh'});
 });
 const box=new THREE.Box3().setFromObject(root),size=box.getSize(new THREE.Vector3());
 // Match the existing viewer's global unit policy, never center individual parts.
 const toMm=Math.max(size.x,size.y,size.z)<2?1000:1;
 for(const record of records)record.toMm=toMm;
 return records;
}
function matches(record,s){return ['nodeIndex','meshIndex','primitiveIndex','instanceIndex'].every(k=>s[k]==null||record[k]===Number(s[k]))}
function ranges(s){const a=s.faceRanges||[];if(!a.length)return null;return Array.isArray(a[0])?a:Array.from({length:a.length/2},(_,i)=>[a[i*2],a[i*2+1]])}
export function labelPart(part,detail){
 const {board,substrate}=part.record.mesh.geometry.userData || {};
 if(substrate || (board && part.faces.every(f=>board.pcb[f])))return {label:'PCB Footprint',role:'pcb',evidence:'geometry'};
 let best=null,bestCount=0;
 for(const c of detail?.components||[]){
  let count=0;
  for(const s of c.selectors||(c.selector?[c.selector]:[])){
   if(!matches(part.record,s))continue;const rs=ranges(s);
   if(!rs){count=part.faceCount;break}
   for(const face of part.faces){
    const f=board ? board.sourceFaces[face] : face;
    if(rs.some(([start,n])=>f>=start&&f<start+n))count++;
   }
  }
  if(count>bestCount){bestCount=count;best=c}
 }
 if(best&&bestCount/part.faceCount>=.5)return {label:best.label||best.id,role:best.role||'unknown',evidence:best.evidence||null};
 return {label:part.record.name||'unidentified surface',role:'unknown',evidence:null};
}
export async function separateParts(records,detail,options={}){
 const parts=[];
 for(let i=0;i<records.length;i++){
  options.progress?.(`Mesh ${i+1} of ${records.length}`);
  const record = records[i];
  const islands = await splitMesh(record, options);
  const {board,substrate} = record.mesh.geometry.userData || {};
  const contacts = substrate ? [] : (detail?.components || []).filter(c => c.separateAtContact && matches(record, c.selector));
  const groups = [];
  if (!contacts.length) groups.push(...islands);
  else {
    // A point-connected island can contain both halves of a housing. Respect
    // the same reviewed boundaries in the ZIP as in the exploded view.
    const owner = new Int32Array(board?.total ?? islands.reduce((n, p) => n + p.faceCount, 0)).fill(-1);
    contacts.forEach((c, id) => {
      for (const [start,count] of ranges(c.selector)) owner.fill(id, start, start + count);
    });
    for (const island of islands) {
      const pieces = new Map();
      for (const face of island.faces) {
        const key = owner[board ? board.sourceFaces[face] : face];
        if (!pieces.has(key)) pieces.set(key, []);
        pieces.get(key).push(face);
      }
      for (const faces of pieces.values()) groups.push({ record, faces: Uint32Array.from(faces), faceCount: faces.length });
    }
  }
  for(const group of groups){const n=parts.length+1,labeled=labelPart(group,detail);parts.push({...group,...labeled,id:`part-${String(n).padStart(4,'0')}`,fileName:`${String(n).padStart(4,'0')}-${slug(labeled.label)}.stl`})}
 }
 const sourceFaces=records.reduce((sum,r)=>sum+Math.floor((r.mesh.geometry.index?.count??r.mesh.geometry.attributes.position.count)/3),0);
 if(sourceFaces!==parts.reduce((sum,p)=>sum+p.faceCount,0))throw Error('Part export would omit source triangles.');
 return parts;
}
export function binarySTL(THREE,part){
 const {mesh,toMm=1}=part.record,g=mesh.geometry,pos=g.getAttribute('position'),index=g.index;
 const bytes=new Uint8Array(84+part.faceCount*50),view=new DataView(bytes.buffer);
 bytes.set(encoder.encode('Mouse Vault | geometric part | coordinates in mm').subarray(0,80));view.setUint32(80,part.faceCount,true);
 const a=new THREE.Vector3(),b=new THREE.Vector3(),c=new THREE.Vector3(),n=new THREE.Vector3(),edge=new THREE.Vector3();let offset=84;
 const read=(v,i)=>v.fromBufferAttribute(pos,index?index.getX(i):i).applyMatrix4(mesh.matrixWorld).multiplyScalar(toMm);
 const write=v=>{view.setFloat32(offset,v.x,true);view.setFloat32(offset+4,v.y,true);view.setFloat32(offset+8,v.z,true);offset+=12};
 for(const f of part.faces){read(a,f*3);read(b,f*3+1);read(c,f*3+2);n.subVectors(b,a).cross(edge.subVectors(c,a)).normalize();write(n);write(a);write(b);write(c);view.setUint16(offset,0,true);offset+=2}
 return bytes;
}
export function partManifest(model,parts){
 return {schemaVersion:1,kind:'separated_geometric_parts',modelId:model.id,geometryId:model.geometryId,sourceUrl:model.url,sourceSha256:model.assetRevision,assemblyCategory:model.category,units:'mm',coordinates:'Common assembly coordinates; original world transforms retained; global meter-to-mm conversion when needed. No individual centering.',separation:'Source mesh boundaries, exact position connectivity and reviewed contact separations. This is not a manufacturing BOM; one physical part may have multiple surfaces.',allDeliveredTrianglesIncludedOnce:true,sourceTriangles:parts.reduce((s,p)=>s+p.faceCount,0),generatedParts:parts.some(p=>p.record.mesh.geometry.userData?.substrate),...(model.boardVariant ? {variant:'Electronics removed. Fused board outlines are reconstructed from substrate sections.',batteryRemoved:model.boardVariant[3]} : {}),license:'Model rights remain with the original authors. See the source page and bundled notices.',parts:parts.map(p=>({id:p.id,fileName:p.fileName,label:p.label,role:p.role,triangles:p.faceCount,meshIndex:p.record.meshIndex,primitiveIndex:p.record.primitiveIndex,nodeIndex:p.record.nodeIndex,evidence:p.evidence}))};
}
const crcTable=Uint32Array.from({length:256},(_,n)=>{for(let i=0;i<8;i++)n=(n&1)?0xedb88320^(n>>>1):n>>>1;return n>>>0});
export function crc32(bytes){let crc=0xffffffff;for(const b of bytes)crc=crcTable[(crc^b)&255]^(crc>>>8);return (crc^0xffffffff)>>>0}
// Stored ZIP keeps memory bounded by using Blob chunks, not a combined STL buffer.
// Classic ZIP suffices: even the largest current model is well under 4 GiB.
export function createZipStore(){
 const chunks=[],central=[];let offset=0,centralSize=0,count=0;
 return {add(entry){
  if(++count>65535)throw Error('Too many parts for this ZIP format. Download individual files.');
  const name=encoder.encode(entry.name),data=entry.bytes;
  if(!(data instanceof Uint8Array))throw Error('ZIP expects byte arrays.');
  const crc=crc32(data),local=new Uint8Array(30+name.length),l=new DataView(local.buffer);
  l.setUint32(0,0x04034b50,true);l.setUint16(4,20,true);l.setUint16(6,0x800,true);l.setUint16(12,33,true);l.setUint32(14,crc,true);l.setUint32(18,data.length,true);l.setUint32(22,data.length,true);l.setUint16(26,name.length,true);local.set(name,30);
  chunks.push(local,new Blob([data]));
  const header=new Uint8Array(46+name.length),h=new DataView(header.buffer);h.setUint32(0,0x02014b50,true);h.setUint16(4,20,true);h.setUint16(6,20,true);h.setUint16(8,0x800,true);h.setUint16(14,33,true);h.setUint32(16,crc,true);h.setUint32(20,data.length,true);h.setUint32(24,data.length,true);h.setUint16(28,name.length,true);h.setUint32(42,offset,true);header.set(name,46);central.push(header);centralSize+=header.length;offset+=local.length+data.length;
  if(offset>0xffffffff)throw Error('ZIP exceeds 4 GiB. Download individual parts.');
 },finish(){
 const end=new Uint8Array(22),e=new DataView(end.buffer);e.setUint32(0,0x06054b50,true);e.setUint16(8,count,true);e.setUint16(10,count,true);e.setUint32(12,centralSize,true);e.setUint32(16,offset,true);
 return new Blob([...chunks,...central,end],{type:'application/zip'});
 }};
}
export function zipStore(entries){const zip=createZipStore();for(const entry of entries)zip.add(entry);return zip.finish()}
export async function partsZip(THREE,model,parts,progress=()=>{},notices=''){
 const zip=createZipStore();for(const entry of [{name:'manifest.json',bytes:encoder.encode(JSON.stringify(partManifest(model,parts),null,2)+'\n')},{name:'README.txt',bytes:encoder.encode('Separated geometric surfaces from Mouse Vault. Binary STL, millimeters, shared assembly coordinates. Every delivered triangle is included once. '+(model.boardVariant ? 'Electronics removed. Fused boards use their midsection outline. '+(model.boardVariant[3] ? 'Battery omitted. ' : '') : '')+'Geometric surfaces are not a manufacturing BOM. Model rights remain with their original authors.\nSource page: '+model.sourceUrl+'\n\n'+notices)}])zip.add(entry);
 // Yield between parts to keep controls and status updates responsive.
 for(let i=0;i<parts.length;i++){zip.add({name:'parts/'+parts[i].fileName,bytes:binarySTL(THREE,parts[i])});if(i%10===0){progress(`Packing part ${i+1} of ${parts.length}`);await tick()}}
 return zip.finish();
}
