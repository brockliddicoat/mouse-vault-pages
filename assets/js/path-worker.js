// Progressive two-bounce CPU path tracer for a paused test. A bounding volume
// hierarchy over the current triangles handles both reflection and shadow rays.
'use strict';
let pos, normal, tint, metal, rough, indices, order, boxes, nodes;
const random = Math.random, PI = Math.PI;
const stack = new Int32Array(128);
const hit = {face:-1,t:0,u:0,v:0};

function prepare(meshes) {
  const size = meshes.reduce((s,m) => s+m.p.length,0);
  const count = meshes.reduce((s,m) => s+(m.index ? m.index.length : m.p.length/3),0);
  pos = new Float32Array(size);
  normal = new Float32Array(size);
  tint = new Float32Array(size);
  metal = new Float32Array(size/3);
  rough = new Float32Array(size/3);
  indices = new Uint32Array(count);
  let vertex=0, offset=0;
  for (const {p,n,c,index,base,metal:m,rough:r} of meshes) {
    pos.set(p,vertex*3);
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
  function build(start,end,depth) {
    const id = nodes++*8;
    let x0=Infinity,y0=Infinity,z0=Infinity,x1=-Infinity,y1=-Infinity,z1=-Infinity;
    for (let i=start;i<end;i++) {
      const f=order[i];
      for(let j=f;j<f+3;j++){
        const k=indices[j], x=pos[k], y=pos[k+1], z=pos[k+2];
        x0=Math.min(x0,x); y0=Math.min(y0,y); z0=Math.min(z0,z);
        x1=Math.max(x1,x); y1=Math.max(y1,y); z1=Math.max(z1,z);
      }
    }
    boxes[id]=x0; boxes[id+1]=y0; boxes[id+2]=z0;
    boxes[id+3]=x1; boxes[id+4]=y1; boxes[id+5]=z1;
    if (end-start<=6 || depth>=48) {
      boxes[id+6]=-start-1; boxes[id+7]=end;
      return id;
    }
    const axis = x1-x0>y1-y0 ? (x1-x0>z1-z0 ? 0 : 2) : (y1-y0>z1-z0 ? 1 : 2);
    const pivot = (boxes[id+axis]+boxes[id+3+axis])*.5;
    let mid=start;
    for(let j=start;j<end;j++) {
      const f=order[j];
      if(centres[f+axis] < pivot) { order[j]=order[mid]; order[mid++]=f; }
    }
    if (mid===start || mid===end) mid=(start+end)>>1;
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
      stack[depth++]=left; stack[depth++]=right;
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

// Filter only across neighbouring samples with similar orientation, depth
// and albedo. This reduces grain without averaging across the shell seams.
function denoise(source, guide, w, h, radius) {
  const tmp = new Float32Array(source.length);
  const out = new Float32Array(source.length);
  for (const horizontal of [true,false]) {
    const input = horizontal ? source : tmp, output = horizontal ? tmp : out;
    const step = horizontal ? 1 : w, size = horizontal ? w : h;
    for (let i=0; i<w*h; i++) {
      const line = horizontal ? i%w : Math.floor(i/w), g=i*5;
      let red=0, green=0, blue=0, total=0;
      for (let j=Math.max(-line,-radius); j<=Math.min(radius,size-1-line); j++) {
        const p = i+j*step, q=p*5;
        if (Math.abs(guide[g+4]-guide[q+4])>.025) continue;
        const nx=guide[g]-guide[q],ny=guide[g+1]-guide[q+1],nz=guide[g+2]-guide[q+2];
        const depth=guide[g+3]-guide[q+3];
        const weight = 1/(1+9*(nx*nx+ny*ny+nz*nz)+.15*depth*depth+2*j*j/(radius*radius));
        red+=input[3*p]*weight; green+=input[3*p+1]*weight; blue+=input[3*p+2]*weight;
        total+=weight;
      }
      output[3*i]=red/total; output[3*i+1]=green/total; output[3*i+2]=blue/total;
    }
  }
  return out;
}

function sampleRay(x,y,z,dx,dy,dz,dark,acc,k,guide) {
  let red=1,green=1,blue=1;
  for (let bounce=0;bounce<2;bounce++) {
    if(!intersect(x,y,z,dx,dy,dz,5000,false)) {
      const sky = bounce ? (.25+.38*Math.max(0,dy) + (dx<-.55 && dy>.08 && Math.abs(dz)<.43 ? 2.6 : 0)) :
        (dark ? .011+.014*(dy+1) : .82+.09*dy);
      acc[k]+=red*sky; acc[k+1]+=green*sky; acc[k+2]+=blue*sky;
      return;
    }
    const {face,t,u,v}=hit, w=1-u-v;
    const a=indices[face], b=indices[face+1], c=indices[face+2];
    let nx=w*normal[a]+u*normal[b]+v*normal[c];
    let ny=w*normal[a+1]+u*normal[b+1]+v*normal[c+1];
    let nz=w*normal[a+2]+u*normal[b+2]+v*normal[c+2];
    const inv=(nx*dx+ny*dy+nz*dz>0 ? -1 : 1)/(Math.sqrt(nx*nx+ny*ny+nz*nz)||1);
    nx*=inv; ny*=inv; nz*=inv;
    x+=dx*t+nx*.009; y+=dy*t+ny*.009; z+=dz*t+nz*.009;
    const m=metal[a/3], r=rough[a/3];
    const cr=w*tint[a]+u*tint[b]+v*tint[c];
    const cg=w*tint[a+1]+u*tint[b+1]+v*tint[c+1];
    const cb=w*tint[a+2]+u*tint[b+2]+v*tint[c+2];
    if (!bounce && guide) {
      const g=k/3*5;
      guide[g]=nx; guide[g+1]=ny; guide[g+2]=nz; guide[g+3]=t; guide[g+4]=cr+cg+cb;
    }
    // Sample a large rectangular softbox above the front left and a rim light.
    const key=random()<.69;
    let lx=(key ? -140 : 174)+160*(random()-.5)-x;
    let ly=(key ? 235 : 154)-y;
    let lz=(key ? -150 : 86)+175*(random()-.5)-z;
    const dist=Math.sqrt(lx*lx+ly*ly+lz*lz);
    lx/=dist; ly/=dist; lz/=dist;
    const cosine=nx*lx+ny*ly+nz*lz;
    const facing=-(nx*dx+ny*dy+nz*dz);
    let diffuse=.13, highlight=0;
    if(cosine>0 && !intersect(x,y,z,lx,ly,lz,dist,true)) {
      diffuse+=cosine*1.28;
      const hx=lx-dx,hy=ly-dy,hz=lz-dz;
      const h=Math.max(0,(nx*hx+ny*hy+nz*hz)/Math.sqrt(hx*hx+hy*hy+hz*hz));
      highlight=Math.pow(h,Math.min(125,7/(r*r)))*(.14+.68*m);
    }
    diffuse*=1-m*.72;
    acc[k]+=red*(cr*diffuse+highlight);
    acc[k+1]+=green*(cg*diffuse+highlight);
    acc[k+2]+=blue*(cb*diffuse+highlight);
    if(bounce) return;
    // Random unit vector plus the normal samples a cosine-weighted hemisphere.
    const az=2*PI*random(), s=2*random()-1, length=Math.sqrt(1-s*s);
    const bx=length*Math.cos(az), by=s, bz=length*Math.sin(az);
    const spec=m*.83+.046+.5*Math.pow(1-facing,5);
    if(random()<spec) {
      dx+=2*facing*nx+r*r*bx; dy+=2*facing*ny+r*r*by; dz+=2*facing*nz+r*r*bz;
      red=.76; green=.76; blue=.76;
    } else {
      dx=nx+bx; dy=ny+by; dz=nz+bz;
      red*=cr*.86; green*=cg*.86; blue*=cb*.86;
    }
    const norm=1/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
    dx*=norm; dy*=norm; dz*=norm;
  }
}

self.onmessage = ({data}) => {
  prepare(data.meshes);
  data.meshes=null;
  const {rect:m,focus,aspect,width,dark,fov}=data;
  const tan=Math.tan(fov*PI/360);
  for(const preview of [true,false]) {
    const w=preview ? Math.min(320,width) : width;
    const h=Math.max(1,Math.round(w/aspect));
    const acc=new Float32Array(w*h*3), guide=new Float32Array(w*h*5);
    const passes=preview ? 1 : 24;
    for(let sample=1;sample<=passes;sample++) {
      for(let y=0,k=0;y<h;y++) for(let x=0;x<w;x++,k+=3) {
        const px=((x+random())/w*2-1)*tan*aspect;
        const py=(1-2*(y+random())/h)*tan;
        const angle=random()*PI*2, rad=Math.sqrt(random())*.84;
        const a=rad*Math.cos(angle),b=rad*Math.sin(angle);
        const ox=m[0]*a+m[4]*b,oy=m[1]*a+m[5]*b,oz=m[2]*a+m[6]*b;
        const dx=px*m[0]+py*m[4]-m[8]-ox/focus;
        const dy=px*m[1]+py*m[5]-m[9]-oy/focus;
        const dz=px*m[2]+py*m[6]-m[10]-oz/focus;
        const inv=1/Math.sqrt(dx*dx+dy*dy+dz*dz);
        sampleRay(m[12]+ox,m[13]+oy,m[14]+oz,dx*inv,dy*inv,dz*inv,dark,acc,k,sample===1 ? guide : null);
      }
      if(sample>4 && sample%2) continue;
      const filtered=denoise(acc,guide,w,h,sample<4 ? 4 : sample<12 ? 3 : 2);
      const pixels=new Uint8ClampedArray(w*h*4);
      for(let i=0,k=0;i<acc.length;i+=3,k+=4) {
        for(let j=0;j<3;j++) {
          const linear=filtered[i+j]/sample;
          pixels[k+j]=255*Math.pow(linear/(1+.26*linear),1/2.2);
        }
        pixels[k+3]=255;
      }
      self.postMessage({pixels,w,h,sample,done:!preview && sample===passes},[pixels.buffer]);
    }
  }
};
