import {caustic, glassRadius,useOptics} from './optics.js?v=mv51';
// Shared triangle hierarchy for both paths. Only the fallback traces on the CPU.
import { blue, scramble } from './sampling.js?v=mv51';
import { coat } from './finishes.js?v=mv51';
let pos, normal, tint, metal, rough, indices, order, boxes, nodes;
let reference, surface, plate;
const PI = Math.PI, finish={};
let pixel, dimension;
const offset=new Uint8Array(12);
// The two lighting streams are shifted on the same torus as the GLSL sampler.
const streams=[0,27+6*64,13+41*64];
function random(){
  const k=dimension++;
  const shift=streams[k>>2];
  const rank=((pixel+shift)&63)|(((pixel&4032)+(shift&4032))&4032);
  return ((blue[4*rank+(k&3)]^offset[k])+.5)/256;
}
const stack = new Int32Array(128);
const hit = {face:-1,t:0,u:0,v:0};

function prepare(meshes) {
  const size = meshes.reduce((s,m) => s+m.p.length,0);
  const count = meshes.reduce((s,m) => s+(m.index ? m.index.length : m.p.length/3),0);
  pos = new Float32Array(size);
  normal = new Float32Array(size);
  surface = new Float32Array(size/3);
  reference = new Float32Array(size);
  tint = new Float32Array(size);
  metal = new Float32Array(size/3);
  rough = new Float32Array(size/3);
  indices = new Uint32Array(count);
  let vertex=0, offset=0;
  for (const {p,n,c,index,base,metal:m,rough:r,restPoint,ids,finish:id} of meshes) {
    pos.set(p,vertex*3);
    reference.set(restPoint || p,vertex*3);
    if (ids) surface.set(ids,vertex);
    else surface.fill(id ?? (m<.25 ? 5 : 12),vertex,vertex+p.length/3);
    if (n) normal.set(n,vertex*3);
    for (let i=0;i<p.length;i++) tint[3*vertex+i] = c ? c[i] : base[i%3];
    metal.fill(m || 0, vertex, vertex+p.length/3);
    rough.fill(r || .45, vertex, vertex+p.length/3);
    const length = index ? index.length : p.length/3;
    for (let i=0;i<length;i++) indices[offset++] = 3*(vertex+(index ? index[i] : i));
    vertex += p.length/3;
  }

  const triangles = count/3;
  order = Uint32Array.from({length:triangles},(_,i)=>i*3);
  const centres = new Float32Array(count);
  for (let i=0;i<count;i+=3) {
    for (let k=0;k<3;k++) centres[i+k] = (pos[indices[i]+k]+pos[indices[i+1]+k]+pos[indices[i+2]+k])/3;
  }
  // Store [minimum xyz, maximum xyz, left, right] or a leaf's negative offset and end.
  boxes = new Float32Array((2*triangles+1)*8);
  nodes=0;
  // Bin the centroids and minimize the summed child box area times the
  // number of faces. This keeps the broad rig plates and thin shell details
  // from forcing most secondary rays through both halves of the tree.
  const bins=8, cell=new Float64Array(bins*6), counts=new Uint32Array(bins);
  const rightCost=new Float64Array(bins);
  const bounds=new Float32Array(count*2);
  for(let i=0;i<count;i+=3)for(let k=0;k<3;k++){
    const a=pos[indices[i]+k],b=pos[indices[i+1]+k],c=pos[indices[i+2]+k];
    bounds[2*i+k]=Math.min(a,b,c);
    bounds[2*i+k+3]=Math.max(a,b,c);
  }
  function split(start,end,id) {
    let best=Infinity,bestAxis=0,bestPivot;
    for(let axis=0;axis<3;axis++) {
      const origin=boxes[id+axis], span=boxes[id+3+axis]-origin;
      if(span<1e-6)continue;
      const scale=bins/span;
      counts.fill(0);
      for(let i=0;i<cell.length;i+=6){
        cell[i]=cell[i+1]=cell[i+2]=Infinity;
        cell[i+3]=cell[i+4]=cell[i+5]=-Infinity;
      }
      for(let i=start;i<end;i++){
        const f=order[i],t=f*2;
        const bin=Math.max(0,Math.min(bins-1,((centres[f+axis]-origin)*scale)|0));
        const k=6*bin;
        counts[bin]++;
        for(let j=0;j<3;j++) {
          cell[k+j]=Math.min(cell[k+j],bounds[t+j]);
          cell[k+j+3]=Math.max(cell[k+j+3],bounds[t+j+3]);
        }
      }
      for(const step of [-1,1]) {
        let x=Infinity,y=Infinity,z=Infinity,u=-Infinity,v=-Infinity,w=-Infinity,n=0;
        for(let b=step<0?bins-1:0;b>=0&&b<bins;b+=step){
          const k=6*b;
          n+=counts[b];
          x=Math.min(x,cell[k]); y=Math.min(y,cell[k+1]); z=Math.min(z,cell[k+2]);
          u=Math.max(u,cell[k+3]);v=Math.max(v,cell[k+4]);w=Math.max(w,cell[k+5]);
          const area=(u-x)*(v-y)+(w-z)*(u-x+v-y);
          if(step<0)rightCost[b]=n ? n*area : Infinity;
          else if(n && b+1<bins && n*area+rightCost[b+1]<best) {
            best=n*area+rightCost[b+1];
            bestAxis=axis;
            bestPivot=origin+(b+1)/scale;
          }
        }
      }
    }
    let mid=start;
    for(let j=start;j<end;j++){
      const f=order[j];
      if(centres[f+bestAxis]<bestPivot){order[j]=order[mid];order[mid++]=f;}
    }
    return mid===start||mid===end ? (start+end)>>1 : mid;
  }
  function build(start,end,depth) {
    const id = nodes++*8;
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
    for (let i=start;i<end;i++) {
      const k=order[i]*2;
      x0=Math.min(x0,bounds[k]); y0=Math.min(y0,bounds[k+1]); z0=Math.min(z0,bounds[k+2]);
      x1=Math.max(x1,bounds[k+3]); y1=Math.max(y1,bounds[k+4]); z1=Math.max(z1,bounds[k+5]);
    }
    boxes[id]=x0; boxes[id+1]=y0; boxes[id+2]=z0;
    boxes[id+3]=x1; boxes[id+4]=y1; boxes[id+5]=z1;
    if (end-start<=6 || depth>=48) {
      boxes[id+6]=-start-1; boxes[id+7]=end;
      return id;
    }
    const mid=split(start,end,id);
    boxes[id+6]=build(start,mid,depth+1);
    boxes[id+7]=build(mid,end,depth+1);
    return id;
  }
  build(0,triangles,0);
}

function intersect(x,y,z,dx,dy,dz,limit,shadow) {
  const ix=1/(dx || 1e-16), iy=1/(dy || 1e-16), iz=1/(dz || 1e-16);
  let depth=1, found=false;
  stack[0]=0;
  while(depth) {
    const b=stack[--depth];
    const x0=(boxes[b]-x)*ix,x1=(boxes[b+3]-x)*ix;
    const y0=(boxes[b+1]-y)*iy,y1=(boxes[b+4]-y)*iy;
    const z0=(boxes[b+2]-z)*iz,z1=(boxes[b+5]-z)*iz;
    if(Math.max(0,Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1)) >
      Math.min(limit,Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1))) continue;
    const left=boxes[b+6], right=boxes[b+7];
    if(left>=0) {
      // Visit the nearer child first so the hit distance prunes the other one.
      const near=(boxes[left]+boxes[left+3]-boxes[right]-boxes[right+3])*dx+
        (boxes[left+1]+boxes[left+4]-boxes[right+1]-boxes[right+4])*dy+
        (boxes[left+2]+boxes[left+5]-boxes[right+2]-boxes[right+5])*dz;
      stack[depth++]=near<0 ? right : left; stack[depth++]=near<0 ? left : right;
      continue;
    }
    for(let i=-left-1;i<right;i++) {
      const f=order[i], a=indices[f], u=indices[f+1], v=indices[f+2];
      const ax=pos[a],ay=pos[a+1],az=pos[a+2];
      const ex=pos[u]-ax,ey=pos[u+1]-ay,ez=pos[u+2]-az;
      const fx=pos[v]-ax,fy=pos[v+1]-ay,fz=pos[v+2]-az;
      const px=dy*fz-dz*fy,py=dz*fx-dx*fz,pz=dx*fy-dy*fx;
      const det=ex*px+ey*py+ez*pz;
      if(Math.abs(det)<1e-10) continue;
      const rx=x-ax,ry=y-ay,rz=z-az;
      const alpha=(rx*px+ry*py+rz*pz)/det;
      if(alpha<0 || alpha>1) continue;
      const qx=ry*ez-rz*ey,qy=rz*ex-rx*ez,qz=rx*ey-ry*ex;
      const beta=(dx*qx+dy*qy+dz*qz)/det;
      if(beta<0 || beta+alpha>1) continue;
      const distance=(fx*qx+fy*qy+fz*qz)/det;
      if(distance<=.001 || distance>=limit) continue;
      if(shadow) return true;
      limit=distance;
      hit.face=f; hit.t=distance; hit.u=alpha; hit.v=beta;
      found=true;
    }
  }
  return found;
}

function smooth(lo,hi,value) {
  const t=Math.min(1,Math.max(0,(value-lo)/(hi-lo)));
  return t*t*(3-2*t);
}

const transmission=new Float64Array(3);
function throughPlate(x,y,z,dx,dy,dz,limit,acc,k) {
  const a=plate.min,b=plate.max;
  const x0=(a[0]-x)/(dx||1e-16),x1=(b[0]-x)/(dx||1e-16);
  const y0=(a[1]-y)/(dy||1e-16),y1=(b[1]-y)/(dy||1e-16);
  const z0=(a[2]-z)/(dz||1e-16),z1=(b[2]-z)/(dz||1e-16);
  let t=Math.max(Math.min(x0,x1),Math.min(y0,y1),Math.min(z0,z1));
  const leave=Math.min(Math.max(x0,x1),Math.max(y0,y1),Math.max(z0,z1));
  if(t<=0 || t>=Math.min(limit,leave))return false;
  const r=glassRadius;
  let nx,ny,nz,cos;
  for(let j=0;j<3;j++){
    const px=x+t*dx,py=y+t*dy,pz=z+t*dz;
    nx=px-Math.max(a[0]+r,Math.min(b[0]-r,px));
    ny=py-Math.max(a[1]+r,Math.min(b[1]-r,py));
    nz=pz-Math.max(a[2]+r,Math.min(b[2]-r,pz));
    const len=Math.sqrt(nx*nx+ny*ny+nz*nz);
    if(len===0)return false;
    nx/=len;ny/=len;nz/=len;
    cos=-(nx*dx+ny*dy+nz*dz);
    t+=Math.max(0,len-r)/Math.max(.08,cos);
  }
  if(t>=Math.min(limit,leave) || cos<=0)return false;
  const rx=dx+2*cos*nx,ry=dy+2*cos*ny,rz=dz+2*cos*nz;
  const f=.041+.959*(1-Math.min(1,cos))**5,spec=2*f/(1+f);
  const warm=(1-smooth(.025,.0922,Math.abs(Math.abs(rx)-.84)))*smooth(-.3,.3,ry);
  const cool=(1-smooth(.05,.1172,Math.abs(ry-.59)))*smooth(.17,.8,rz);
  const sky=.14*Math.max(0,ry),len=Math.min(40,leave-t);
  acc[k]+=spec*(.099+sky+1.45*(warm+.77*cool));
  acc[k+1]+=spec*(.185+sky+1.45*(.96*warm+.87*cool));
  acc[k+2]+=spec*(.218+sky+1.45*(.91*warm+cool));
  transmission[0]=(1-spec)*Math.exp(-.006*len);
  transmission[1]=(1-spec)*Math.exp(-.0016*len);
  transmission[2]=(1-spec)*Math.exp(-.002*len);
  return true;
}

function sampleRay(x,y,z,dx,dy,dz,backdrop,acc,k) {
  let red=1,green=1,blue=1;
  for (let bounce=0;bounce<2;bounce++) {
    const found=intersect(x,y,z,dx,dy,dz,5000,false);
    if(!bounce && plate && throughPlate(x,y,z,dx,dy,dz,found ? hit.t : 5000,acc,k)){
      red=transmission[0];green=transmission[1];blue=transmission[2];
    }
    if(!found) {
      if(!bounce){
        acc[k]+=red*backdrop[0]; acc[k+1]+=green*backdrop[1]; acc[k+2]+=blue*backdrop[2];
        return;
      }
      const sky=.25+.4*Math.max(0,dy);
      const a=(1-smooth(.025,.1299,Math.abs(Math.abs(dx)-.84)))*smooth(-.3,.3,dy);
      const b=(1-smooth(.05,.1549,Math.abs(dy-.59)))*smooth(.17,.8,dz);
      acc[k]+=red*(sky+1.35*(a+.77*b));
      acc[k+1]+=green*(sky+1.35*(.96*a+.87*b));
      acc[k+2]+=blue*(sky+1.35*(.91*a+b));
      return;
    }
    const {face,t,u,v}=hit, w=1-u-v;
    const a=indices[face], b=indices[face+1], c=indices[face+2];
    let nx=w*normal[a]+u*normal[b]+v*normal[c];
    let ny=w*normal[a+1]+u*normal[b+1]+v*normal[c+1];
    let nz=w*normal[a+2]+u*normal[b+2]+v*normal[c+2];
    const inv=(nx*dx+ny*dy+nz*dz>0 ? -1 : 1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
    nx*=inv; ny*=inv; nz*=inv;
    const ex=pos[b]-pos[a],ey=pos[b+1]-pos[a+1],ez=pos[b+2]-pos[a+2];
    const fx=pos[c]-pos[a],fy=pos[c+1]-pos[a+1],fz=pos[c+2]-pos[a+2];
    let gx=ey*fz-ez*fy,gy=ez*fx-ex*fz,gz=ex*fy-ey*fx;
    const side=(gx*dx+gy*dy+gz*dz>0 ? -1 : 1)/Math.sqrt(gx*gx+gy*gy+gz*gz);
    gx*=side;gy*=side;gz*=side;
    if(nx*gx+ny*gy+nz*gz<.05){nx=gx;ny=gy;nz=gz;}
    x+=dx*t+gx*.003; y+=dy*t+gy*.003; z+=dz*t+gz*.003;
    finish.metal=metal[a/3]; finish.rough=rough[a/3];
    finish.r=w*tint[a]+u*tint[b]+v*tint[c];
    finish.g=w*tint[a+1]+u*tint[b+1]+v*tint[c+1];
    finish.b=w*tint[a+2]+u*tint[b+2]+v*tint[c+2];
    if (!bounce) {
      coat(finish,Math.round(w*surface[a/3]+u*surface[b/3]+v*surface[c/3]),
        w*reference[a]+u*reference[b]+v*reference[c],
        w*reference[a+1]+u*reference[b+1]+v*reference[c+1],
        w*reference[a+2]+u*reference[b+2]+v*reference[c+2]);
      nx+=finish.nx;ny+=finish.nz;nz-=finish.ny;
      const scale=1/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
      nx*=scale; ny*=scale; nz*=scale;
    }
    const {r:cr,g:cg,b:cb,rough:r,metal:m}=finish;
    // Sample the large key. Evaluate the studio rim separately to keep
    // the highlights stable in the first few passes.
    let lx=-140+145*(random()-.5)-x;
    let ly=235-y;
    let lz=-145+154*(random()-.5)-z;
    const dist=Math.sqrt(lx*lx+ly*ly+lz*lz);
    lx/=dist; ly/=dist; lz/=dist;
    const cosine=nx*lx+ny*ly+nz*lz;
    const facing=Math.max(0,Math.min(1,-(nx*dx+ny*dy+nz*dz)));
    let diffuse=.115+.155*Math.max(0,nx*.78+ny*.59+nz*.21), highlight=0;
    if(cosine>0 && gx*lx+gy*ly+gz*lz>0 && !intersect(x,y,z,lx,ly,lz,dist,true)) {
      const light=plate ? caustic(x,z,plate.min[1]-y) : 1;
      diffuse+=light*cosine*(1.04-.68*m);
      const hx=lx-dx,hy=ly-dy,hz=lz-dz;
      const h=Math.max(0,(nx*hx+ny*hy+nz*hz)/Math.sqrt(hx*hx+hy*hy+hz*hz));
      highlight=light*Math.pow(h,Math.min(135,7/(r*r)))*(.082+.34*m);
    }
    const rx=dx+2*facing*nx,ry=dy+2*facing*ny,rz=dz+2*facing*nz;
    const width=.015+r*.29;
    const strip=(1-smooth(.025,width+.025,Math.abs(Math.abs(rx)-.84)))*smooth(-.3,.3,ry);
    const rim=(1-smooth(.05,width+.05,Math.abs(ry-.59)))*smooth(.17,.8,rz);
    const power=.054+.16*m;
    highlight+=.038*Math.pow(1-facing,4);
    acc[k]+=red*(cr*diffuse+highlight+(strip+.77*rim)*power);
    acc[k+1]+=green*(cg*diffuse+highlight+(.96*strip+.87*rim)*power);
    acc[k+2]+=blue*(cb*diffuse+highlight+(.91*strip+rim)*power);
    if(bounce) return;
    // Random unit vector plus the normal samples a cosine-weighted hemisphere.
    const s=2*random()-1, az=2*PI*random(), length=Math.sqrt(1-s*s);
    const bx=length*Math.cos(az), by=length*Math.sin(az), bz=s;
    if(m>.26) {
      dx+=2*facing*nx+r*r*bx; dy+=2*facing*ny+r*r*by; dz+=2*facing*nz+r*r*bz;
      const factor=.16+.45*m;
      red*=factor;green*=factor;blue*=factor;
    } else {
      dx=nx+bx; dy=ny+by; dz=nz+bz;
      red*=cr*.72; green*=cg*.72; blue*=cb*.72;
    }
    const below=dx*gx+dy*gy+dz*gz;
    if(below<0){dx-=2*below*gx;dy-=2*below*gy;dz-=2*below*gz;}
    const norm=1/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
    dx*=norm; dy*=norm; dz*=norm;
  }
}

// Each internal node points past its subtree. The GPU can walk the hierarchy
// stacklessly, including on devices with limited shader registers.
function upload() {
  const tree=new Float32Array(nodes*8);
  const faces=new Float32Array(order.length*4);
  const vertices=new Float32Array(pos.length/3*16);
  function visit(b){
    tree.set(boxes.subarray(b,b+3),b);
    tree.set(boxes.subarray(b+3,b+6),b+4);
    const left=boxes[b+6],right=boxes[b+7];
    if(left<0){
      tree[b+3]=right+left+1;
      tree[b+7]=left;
      return (b>>3)+1;
    }
    visit(left);
    return tree[b+3]=visit(right);
  }
  visit(0);
  for(let j=0;j<order.length;j++){
    const f=order[j];
    for(let k=0;k<3;k++)faces[j*4+k]=indices[f+k]/3;
  }
  for(let i=0,v=0;i<pos.length;i+=3,v+=16) {
    for(let j=0;j<3;j++){
      vertices[v+j]=pos[i+j]; vertices[v+4+j]=normal[i+j];
      vertices[v+8+j]=tint[i+j]; vertices[v+12+j]=reference[i+j];
    }
    vertices[v+3]=rough[i/3]; vertices[v+7]=metal[i/3]; vertices[v+11]=surface[i/3];
  }
  self.postMessage({tree,faces,vertices,nodes,plate},[tree.buffer,faces.buffer,vertices.buffer]);
}

// Distribute alternating scanlines across workers. Each pixel has its own
// linear radiance sum. A new camera or replay revision starts with empty sums.
let revision, view;
self.onmessage=({data})=>{
  if (data.revision!==revision) view=null;
  revision=data.revision;
  if (data.meshes) {
    plate=data.plate;
    if(plate)useOptics(plate.profile);
    prepare(data.meshes);
    if (data.gpu) upload();
    return;
  }
  if (data.rect) {
    const {width,height,lane,lanes}=data;
    const rows=Math.ceil((height-lane)/lanes);
    view={...data,rows,acc:new Float32Array(width*rows*3),sample:0};
  }
  if(view && (data.rect || data.next))refine(view);
};

// Convert only the current pixel to the same sRGB curve used by WebGL.
function display(linear) {
  const v=linear/(1+.22*linear);
  return 255*(v<=.0031308 ? v*12.92 : 1.055*Math.pow(v,1/2.4)-.055);
}

async function refine(job) {
  const {rect:m,aspect,width:w,height:h,backdrop,fov,rows,lane,lanes,acc}=job;
  const dx0=job.seed&63, dy0=(job.seed>>>6)&63;
  const tan=Math.tan(fov*PI/360);
  let tick=performance.now();
  const target=Math.min(job.limit,job.sample+(job.sample<4 ? 1 : 4));
  for(;job.sample<target;job.sample++){
    const sample=job.sample;
    scramble(sample,offset);
    for(let y=lane,k=0;y<h;y+=lanes){
      if(performance.now()-tick>24){
        await new Promise(resolve=>setTimeout(resolve,0));
        if(view!==job)return;
        tick=performance.now();
      }
      const row=64*((h-1-y+dy0)&63);
      for(let x=0;x<w;x++,k+=3) {
        pixel=((x+dx0)&63)+row;
        dimension=0;
        // Pinhole camera. Only sample positions inside this pixel vary.
        const px=((x+(sample ? random() : .5))/w*2-1)*tan*aspect;
        const py=(1-(y+(sample ? 1-random() : .5))/h*2)*tan;
        dimension=4;
        const dx=px*m[0]+py*m[4]-m[8];
        const dy=px*m[1]+py*m[5]-m[9];
        const dz=px*m[2]+py*m[6]-m[10];
        const inv=1/Math.sqrt(dx*dx+dy*dy+dz*dz);
        sampleRay(m[12],m[13],m[14],dx*inv,dy*inv,dz*inv,backdrop,acc,k);
      }
    }
  }
  const pixels=new Uint8ClampedArray(w*rows*4);
  for(let j=0,k=0;j<acc.length;j+=3,k+=4) {
    pixels[k]=display(acc[j]/target);
    pixels[k+1]=display(acc[j+1]/target);
    pixels[k+2]=display(acc[j+2]/target);
    pixels[k+3]=255;
  }
  self.postMessage({revision:job.revision,pixels,lane,sample:target},[pixels.buffer]);
}
