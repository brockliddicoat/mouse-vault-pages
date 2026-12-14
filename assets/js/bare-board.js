import * as THREE from '../../vendor/three.module.js';
import { fetchJSON } from './data.js';
import { boards } from './board-index.js?v=mv49';

let source;
// Preserve the source vertex and face identities used for motion and for
// matching the original part selectors. The original download stays intact.
function filter(mesh,total,drop,keep) {
  const original=mesh.geometry;
  const count=(original.index?.count ?? original.attributes.position.count)/3;
  if(count!==total)throw Error('The board data does not match the mesh.');
  const tags=new Uint8Array(count);
  for(const [runs,id] of [[drop,1],[keep,2]]) {
    for(let i=0;i<runs.length;i+=2) tags.fill(id,runs[i],runs[i]+runs[i+1]);
  }
  const kept=count-drop.reduce((n,v,i)=>i%2 ? n+v : n,0);
  const index=new Uint32Array(3*kept),sourceFaces=new Uint32Array(kept),pcb=new Uint8Array(kept);
  let at=0;
  for(let i=0;i<count;i++) {
    if(tags[i]===1)continue;
    sourceFaces[at]=i;
    pcb[at]=tags[i]===2;
    for(let k=0;k<3;k++)index[at*3+k]=original.index ? original.index.getX(i*3+k) : i*3+k;
    at++;
  }
  if(at!==kept)throw Error('The board face ranges overlap.');
  const geometry=new THREE.BufferGeometry();
  for(const [name,attr] of Object.entries(original.attributes))geometry.setAttribute(name,attr);
  geometry.setIndex(new THREE.BufferAttribute(index,1));
  geometry.userData.board={total,sourceFaces,pcb};
  mesh.geometry=geometry;
}

function substrate([lo,hi,points,faces],box) {
  const centre=box.getCenter(new THREE.Vector3());
  const position=new Float32Array(faces.length*3);
  for(let j=0;j<faces.length;j++) {
    const k=faces[j],i=k&~1;
    position[3*j]=centre.x+points[i]*box.unit;
    position[3*j+1]=box.min.y+((k&1) ? hi : lo)*box.unit;
    position[3*j+2]=centre.z-points[i+1]*box.unit;
  }
  const geometry=new THREE.BufferGeometry();
  geometry.setAttribute('position',new THREE.BufferAttribute(position,3));
  geometry.computeVertexNormals();
  geometry.userData.substrate=true;
  const mesh=new THREE.Mesh(geometry,new THREE.MeshStandardMaterial());
  mesh.name='Bare PCB';
  return mesh;
}

export async function bareBoard(gltf,model,layouts) {
  const config=boards[model.geometryId];
  if(!config || gltf.footprints)return;
  if(!layouts){
    source ??= fetchJSON('assets/boards.json.gz?v=mv49').catch(error=>{source=null; throw error;});
    layouts=await source;
  }
  const [masks,solids]=layouts[model.geometryId];
  const root=gltf.scene,meshes=[];
  root.traverse(m=>{if(m.isMesh)meshes.push(m);});
  const triangles=()=>meshes.reduce((n,m)=>n+(m.geometry.index?.count ?? m.geometry.attributes.position.count)/3,0);
  if(config[0]!==triangles())throw Error('Model revision mismatch.');
  const bounds=new THREE.Box3().setFromObject(root);
  bounds.unit=(bounds.max.z-bounds.min.z)/model.lengthMm;
  for(const [ordinal,count,drop,keep] of masks)filter(meshes[ordinal],count,drop,keep);
  const footprints=solids.map(s=>substrate(s,bounds));
  for(const mesh of footprints) {
    root.add(mesh);
    meshes.push(mesh);
  }
  if(config[1]!==triangles())throw Error('Incomplete bare board mesh.');
  gltf.footprints=footprints;
}
