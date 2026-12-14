// Fixtures in millimetres. Origins are the measured contact surfaces, so
// changing trim, hardware or framing does not change the test dimensions.
import { THREE } from './stage.js?v=mv51';
import { glassRadius } from './optics.js?v=mv51';
import { materialFor,finishGLSL } from './finishes.js?v=mv51';

export function disposeTree(group) {
  group?.removeFromParent();
  group?.traverse(child=>{
    child.geometry?.dispose();
    child.material?.dispose();
  });
}

export function toolFrame(test,progress) {
  if(!test.frames)return null;
  const i=Math.floor(progress), f=progress-i, row=test.frames[i];
  return f ? row.map((v,j)=>j===2 ? v : v+f*(test.frames[i+1][j]-v)) : row;
}

// A filleted rectangular solid with exact outside dimensions. The six flat
// faces stay flat. Extra rings are confined to the bevel and corner radii.
export function billet(w,d,h,r,segments=3) {
  const count=segments*2+1, g=new THREE.BoxGeometry(count,count,count,count,count,count);
  const p=g.attributes.position,n=g.attributes.normal;
  const v=new THREE.Vector3(),s=v.clone(),m=v.clone();
  r=Math.min(r,w/2,d/2,h/2);
  for(let i=0;i<p.count;i++){
    v.fromBufferAttribute(p,i);
    s.set(Math.sign(v.x),Math.sign(v.y),Math.sign(v.z));
    m.copy(v).addScaledVector(s,-.5).normalize();
    n.setXYZ(i,m.x,m.y,m.z);
    p.setXYZ(i,s.x*(w*.5-r)+m.x*r,s.y*(d*.5-r)+m.y*r,s.z*(h*.5-r)+m.z*r);
  }
  g.clearGroups();
  return g;
}

// Turn a section around local Z. Repeated rings give the machined shoulders,
// recesses, seals and chamfers separate normals instead of a soft sphere.
function turned(profile,sides=48) {
  const p=[],n=[],index=[];
  for(let i=1;i<profile.length;i++){
    const [r0,z0]=profile[i-1],[r1,z1]=profile[i];
    const len=Math.hypot(r1-r0,z1-z0);
    if(!len)continue;
    const k=p.length/3;
    for(let j=0;j<sides;j++){
      const a=2*Math.PI*j/sides, nx=(z1-z0)/len, nz=(r0-r1)/len;
      const x=Math.cos(a),y=Math.sin(a);
      p.push(x*r0,y*r0,z0,x*r1,y*r1,z1);
      const mid=sides>12 ? a : a+Math.PI/sides;
      for(let q=0;q<2;q++)n.push(nx*Math.cos(mid),nx*Math.sin(mid),nz);
      const s=k+j*2,t=k+((j+1)%sides)*2;
      if(r0>0)index.push(s,t,s+1);
      if(r1>0)index.push(s+1,t,t+1);
    }
  }
  const g=new THREE.BufferGeometry();
  g.setAttribute('position',new THREE.Float32BufferAttribute(p,3));
  g.setAttribute('normal',new THREE.Float32BufferAttribute(n,3));
  g.setIndex(index);
  return g;
}

const steel=['#aeb3bb',.54,.32,12], chrome=['#d5d8dc',.69,.18,16];
const bed=['#9b9fa6',.46,.44,14], iron=['#4d5159',.42,.4,12];
const black=['#1c1e22',.09,.6,15],rubber=['#35363a',.03,.73,15];
const enamel=['#24496c',.16,.39,13],brass=['#b48c55',.56,.31,12];
const red=['#cf4433',.06,.43,5], white=['#eae9df',0,.68,5];
const zero=['#0b0b0d',.02,.83,5];
const group=(parent,x,y,z)=>{
  const result=new THREE.Group();result.position.set(x,y,z);parent.add(result);return result;
};
function add(parent,g,[color,metalness,roughness,id],x,y,z) {
  const material=materialFor(THREE,id);
  material.color.set(color);
  material.metalness=metalness;
  material.roughness=roughness;
  g.setAttribute('restPoint',g.attributes.position);
  const mesh=new THREE.Mesh(g,material);
  mesh.position.set(x,y,z);
  parent.add(mesh);
  return mesh;
}
const block=(parent,mat,x,y,z,w,d,h,r=1)=>add(parent,billet(w,d,h,r),mat,x,y,z);
const lathe=(parent,mat,x,y,z,profile,sides)=>add(parent,turned(profile,sides),mat,x,y,z);
function drum(parent,mat,x,y,z,r,h,b=.22,sides=48) {
  b=Math.min(r*.3,h*.4,b);
  return lathe(parent,mat,x,y,z,[[0,0],[r-b,0],[r,b],[r,h-b],[r-b,h],[0,h]],sides);
}
function cap(parent,x,y,z,r=2.4){
  drum(parent,steel,x,y,z,r*1.3,.46,.12,24);
  lathe(parent,iron,x,y,z+.46,[[0,0],[r,0],[r,r*.63],[r*.85,r*.78],[0,r*.78]],24);
  drum(parent,zero,x,y,z+.465+r*.78,r*.52,.04,.01,6);
}
function tube(parent,mat,points,r,sides=10,steps=32){
  const path=new THREE.CatmullRomCurve3(points.map(q=>new THREE.Vector3(...q)));
  return add(parent,new THREE.TubeGeometry(path,steps,r,sides,false),mat,0,0,0);
}
function union(parent,x,y,z,rot=0) {
  const part=group(parent,x,y,z);
  part.rotation.x=rot;
  drum(part,iron,0,0,0,4.4,1);
  drum(part,brass,0,0,1,4.1,4,.32,6);
  drum(part,steel,0,0,5,2.8,3);
  drum(part,brass,0,0,8,3.4,4,.28,6);
  drum(part,chrome,0,0,12,3.08,6);
  for(const k of [13,14.6,16.2])drum(part,iron,0,0,k,3.11,.3,.07,24);
}

function gauge(parent,x,y,z){
  const dial=group(parent,x,y,z);
  dial.rotation.order='ZXY';
  dial.rotation.z=.49;
  dial.rotation.x=-Math.PI*.41;
  lathe(dial,black,0,0,0,[[0,-6],[11,-6],[12,-5],[12,.9],[11.5,1.6],[0,1.6]],56);
  lathe(dial,chrome,0,0,0,[[11.8,.8],[12.2,1.3],[12.2,2.2],[11.7,2.7],[10.7,2.7],[10.25,2.25],[10.25,.9]],64);
  drum(dial,white,0,0,1.6,10.4,.25,.05,56);
  const tick=(angle,r,length,width,mat)=>{
    const part=add(dial,new THREE.BoxGeometry(length,width,.08),mat,r*Math.cos(angle),r*Math.sin(angle),1.93);
    part.rotation.z=angle;
  };
  for(let i=0;i<=40;i++){
    const major=i%5===0;
    tick((1.25-i*.0375)*Math.PI,major ? 8.1 : 8.6,major ? 2.55 : 1.3,major ? .38 : .17,i>=35 ? red : iron);
  }
  const needle=group(dial,0,0,2.16);
  add(needle,new THREE.BoxGeometry(10,.43,.17),red,2.7,0,0);
  drum(dial,black,0,0,2.26,1.05,.25,.1,24);
  drum(dial,steel,0,0,2.51,.53,.12,.04,24);
  return fraction=>needle.rotation.z=(1.25-1.5*Math.min(1,Math.max(0,fraction)))*Math.PI;
}

function base(root){
  for(const x of [-82,82])for(const y of [-62,62]){
    drum(root,black,x,y,-21,9.5,5,1);
    drum(root,iron,x,y,-17,8,2.5);
  }
  block(root,enamel,0,0,-10.5,212,176,13,3.1);
  block(root,iron,0,0,-4.9,206,170,2.2,.65);
  block(root,bed,0,0,-2,204,168,4,.88);
  for(const s of [-1,1]){
    for(const y of [-1,1])cap(root,s*60,y*72,0,3.3);
    // Machined channels flank the working area.
    for(const x of [68,92]){
      const gap=x===68 ? 1.18 : .62;
      block(root,iron,s*x,0,.015,gap,158,.07,.035);
    }
  }
}
function columns(root) {
  for(const s of [-1,1]){
    const x=s*85,y=-19;
    drum(root,iron,x,y,0,15,3.8,.65);
    drum(root,steel,x,y,3.8,13.5,2.5,.58);
    drum(root,iron,x,y,6.3,12,7.5,.82,6);
    drum(root,chrome,x,y,13.8,8.3,114,.32,64);
    const helix=[];
    for(let j=0;j<=90;j++)helix.push([x+8.32*Math.cos(j*Math.PI/9),y+8.32*Math.sin(j*Math.PI/9),14.2+j/15]);
    tube(root,steel,helix,.36,6,120);
    drum(root,iron,x,y,105,11,4,.45);
    drum(root,steel,x,y,109,13.6,3,.5);
    drum(root,steel,x,y,128,14,2,.5);
    drum(root,iron,x,y,130,12,9,1,6);
    drum(root,chrome,x,y,139,8,2.8,.52);
  }
  block(root,enamel,0,-10,120,205,65,16,2.5);
  for(const x of [-61,61])for(const y of [-31,11])cap(root,x,y,128,3.2);
}

function vertical(root,test) {
  columns(root);
  const [x,y]=test.tools?.[0]?.start || [0,0];
  const housing=group(root,x,y,0);
  drum(housing,steel,0,0,106,28,6,.85,64);
  drum(housing,enamel,0,0,77,23.75,29,1.3,64);
  lathe(housing,iron,0,0,63,[[13,0],[19,0],[20.5,1.5],[20.5,5],[21.4,6],[21.4,10],[23.75,11.6],[23.75,14],[0,14]],64);
  drum(housing,steel,0,0,70,21.6,1.15,.15,64);
  drum(housing,black,0,0,62.4,14,.62,.18);
  drum(housing,chrome,0,0,63,12,2,.4);
  drum(housing,iron,0,0,128,19,5,.9);
  union(housing,0,0,133);
  tube(housing,black,[[0,0,151],[0,0,157],[8,-7,167],[26,-33,163],[49,-56,133],[57,-63,86],[57,-64,18]],2.42,14,48);
  union(housing,57,-64,0);
  const stem=group(housing,-6,20,89);
  stem.rotation.x=-Math.PI/2;
  drum(stem,brass,0,0,0,3.2,10,.25,6);
  const dial=gauge(housing,-7,34,89);
  const tool=group(root,0,0,0), glass=test.key==='press', pad=test.key==='hump_pad';
  let height=8;
  if(pad){
    const radius=test.tools[0].width/2;
    drum(tool,rubber,0,0,0,radius,9.6,.6,72);
    drum(tool,steel,0,0,9.6,radius+1,5.4,.62,72);
    height=15;
  }else if(glass){
    const part=block(tool,['#b6ddeb',.04,.12,17],0,0,4,80,140,8,glassRadius);
    part.userData.cutaway=true;
    part.material.transparent=true;
    part.material.opacity=.14;
    part.material.depthWrite=false;
    part.material.side=THREE.FrontSide;
    part.material.onBeforeCompile=shader=>{
      shader.fragmentShader=finishGLSL+shader.fragmentShader.replace('#include <opaque_fragment>',`
        vec3 eye=normalize(vViewPosition);
        float cosine=clamp(dot(eye,normal),0.,1.);
        float fresnel=.041+.959*pow(1.-cosine,5.);
        vec3 ref=transpose(mat3(viewMatrix))*reflect(-eye,normal);
        outgoingLight=vec3(.099,.185,.218)+vec3(.14*max(0.,ref.y))+
          ribbon(vec3(ref.x,-ref.z,ref.y),.18)*1.45;
        diffuseColor.a=clamp(.035+2.*fresnel/(1.+fresnel),.085,.94);
        #include <opaque_fragment>
      `);
    };
    drum(tool,black,0,0,8,18.7,.6,.22);
    height=8.6;
  } else block(tool,bed,0,0,4,70,70,8,1.05);
  drum(tool,steel,0,0,height,18.8,2.8,.52,64);
  lathe(tool,iron,0,0,height+2.8,[[0,0],[16.5,0],[16.5,2.1],[12.2,5.4],[0,5.4]],64);
  drum(tool,chrome,0,0,height+8.2,11.8,29,.4,64);
  return {tools:[tool],dial};
}
function lateral(root,test) {
  const tools=[];
  for(const sign of [-1,1]) {
    const i=tools.length;
    const spec=test.tools?.[i], [,y,z]=spec?.start || [0,...test.station];
    const tool=group(root,0,0,0);
    tool.rotation.y=sign*Math.PI/2;
    const r=(spec?.width || 6)*.5;
    drum(tool,rubber,0,0,0,r,3,.26);
    lathe(tool,steel,0,0,3,[[0,0],[r,0],[r*1.46,2.8],[r*1.46,4.15],[0,4.15]]);
    drum(tool,chrome,0,0,7.15,4.2,27,.18);
    tools.push(tool);
    const h=group(root,sign*48,y,z);
    h.rotation.y=tool.rotation.y;
    // Shallow grip tests place the piston axis just above the bed.
    // Keep the seal and barrel clear without moving the contact point.
    const radius=Math.min(z-.3,13);
    drum(h,black,0,0,0,Math.min(radius,6),.74);
    drum(h,steel,0,0,.74,radius*.7,3,.48);
    drum(h,iron,0,0,3.74,radius*.9,7,.7,8);
    drum(h,enamel,0,0,10.74,radius,35,1);
    drum(h,steel,0,0,45.74,radius,2,.42);
    drum(h,iron,0,0,47.74,radius*.9,4,.55);
    block(root,iron,sign*76,y,1.8,43,48,3.6,1);
    for(const side of [-1,1])for(const a of [-1,1])cap(root,sign*(76+14*a),y+side*19,3.6,2.2);
    for(const k of [69,86]) {
      block(root,enamel,sign*k,y,z*.5,6,29,z,1);
      drum(h,iron,0,0,k-48-3,Math.min(z-.08,radius+1),6,.55);
    }
    const port=y-Math.min(10,radius*.8);
    union(root,sign*76,port,z,Math.PI/2);
    tube(root,black,[[sign*76,port-18,z],[sign*75,-50,z],[sign*67,-62,22],[sign*47,-64,18]],2.25);
    union(root,sign*47,-64,0);
  }
  block(root,enamel,0,-66,9,42,18,18,2.5);
  drum(root,brass,0,-65,18,3.3,7,.3,6);
  const dial=gauge(root,0,-65,35);
  return {tools,dial};
}

export function makeRig(test) {
  const root=new THREE.Group();
  base(root);
  const side=test.key.startsWith('grip') || test.key==='pistons';
  const {tools,dial}=side ? lateral(root,test) : vertical(root,test);
  const maxLoad=test.loads ? Math.max(...test.loads) : test.limit || 0;
  const fullScale=Math.max(10,Math.ceil(maxLoad/10)*10);
  return {
    root,
    move(progress,scale,load){
      const row=toolFrame(test,progress);
      tools.forEach((tool,i)=>{
        if(row){
          if(side)tool.position.set(row[3+i],...test.station);
          else tool.position.set(0,0,row[3]);
        }else{
          const {start,delta}=test.tools[i];
          tool.position.set(...start.map((v,j)=>v+delta[j]*progress*scale));
        }
      });
      dial((load ?? 0)/fullScale);
    },
  };
}
