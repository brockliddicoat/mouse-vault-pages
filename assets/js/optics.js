// Glass platen in millimetres. The two long, straight edge profiles are
// separable except at the 1.1 mm corner radii. Trace a bundle of rays in
// each section once and tabulate the incident flux vs. receiver height.
// No camera-space pixels or neighbouring image samples enter this table.
export const glassRadius=1.1;
const thickness=8,ior=1.51,width=1024,rows=61,scale=4,origin=480;
let field;

// Intersect the four planar spans and four tangent arcs of a rounded
// rectangle. Section coordinates are transverse distance and depth below top.
function boundary(x,y,u,v,w) {
  const r=glassRadius,h=thickness;
  let t=Infinity,nx=0,ny=0;
  const accept=(d,a,b)=>{if(d>1e-5 && d<t){t=d;nx=a;ny=b;}};
  for(const j of [-1,1]){
    const z=j<0 ? 0 : h;
    const d=(z-y)/v;
    if(Math.abs(x+d*u)<=w-r)accept(d,0,j);
    const s=(j*w-x)/u, yy=y+s*v;
    if(yy>=r && yy<=h-r)accept(s,j,0);
    for(const k of [-1,1]){
      const a=x-k*(w-r),b=y-(z-j*r),q=a*u+b*v;
      const det=q*q-a*a-b*b+r*r;
      if(det<=0)continue;
      const root=Math.sqrt(det);
      for(const dist of [-q-root,-q+root]){
        const px=a+dist*u,py=b+dist*v;
        if(px*k>=0 && py*j>=0)accept(dist,px/r,py/r);
      }
    }
  }
  return t===Infinity ? null : {x:x+t*u,y:y+t*v,nx,ny};
}

function glassRay(x,slope,w){
  let v=1/Math.hypot(1,slope),u=slope*v;
  let e=boundary(x-slope,-1,u,v,w);
  if(!e)return;
  let energy=1;
  for(let i=0;i<5;i++){
    const nx=i ? -e.nx : e.nx,ny=i ? -e.ny : e.ny;
    const ratio=i ? ior : 1/ior;
    const cosine=-(nx*u+ny*v),k=1-ratio*ratio*(1-cosine*cosine);
    if(k<0){ // internal reflection
      u+=2*cosine*nx;v+=2*cosine*ny;
    }else{
      const bend=ratio*cosine-Math.sqrt(k);
      u=ratio*u+nx*bend;v=ratio*v+ny*bend;
      energy*=1-(.04+.96*(1-cosine)**5);
      if(i)return v>1e-5 ? [e.x+(thickness-e.y)*u/v,u/v,energy] : null;
    }
    e=boundary(e.x,e.y,u,v,w);
    if(!e)break;
  }
  return null;
}

export function optics() {
  if(field)return field;
  const sum=new Float32Array(width*rows*2).fill(1);
  function deposit(channel,start,slope,flux){
    let pos=origin+scale*start;
    for(let row=0;row<rows;row++,pos+=scale*slope) {
      if(pos<0 || pos>=width-1)continue;
      const a=Math.floor(pos),f=pos-a,i=2*(row*width+a)+channel;
      sum[i]+=(1-f)*flux;sum[i+2]+=f*flux;
    }
  }
  // Broad key plus a narrower strip. Integrate both across the bevel.
  for(let channel=0;channel<2;channel++){
    const w=channel ? 70 : 40;
    for(const [slope,spread,power] of [[.72,.36,.52],[.72,.009,.48]]) {
      const angles=8,steps=7;
      for(let j=0;j<angles;j++) {
        const u=slope+spread*((j+.5)*2/angles-1);
        const weight=power/(steps*angles);
        for(let i=-steps*scale*(w+10);i<=steps*scale*w;i++){
          const x=(i+(j+.5)/angles)/(scale*steps);
          const ray=glassRay(x,u,w);
          if(ray===undefined)continue;
          deposit(channel,x+thickness*u,u,-weight);
          if(ray)deposit(channel,ray[0],ray[1],weight*Math.sqrt(ray[2]));
        }
      }
    }
  }
  field=Uint8Array.from(sum,x=>Math.min(255,Math.max(0,Math.round(x*64))));
  return field;
}

export function useOptics(table){ field=table; }

export function opticalTexture(THREE) {
  const tex=new THREE.DataTexture(optics(),width,rows,THREE.RGFormat);
  tex.minFilter=tex.magFilter=THREE.LinearFilter;
  tex.needsUpdate=true;
  return tex;
}

function flux(x,d,c){
  const a=x*scale+origin,i=a|0,k=d|0;
  if(a<0 || i+1>=width)return 1;
  const f=a-i,j=2*(k*width+i)+c,h=j+2*width;
  return ((1-d+k)*((1-f)*field[j]+f*field[j+2])+(d-k)*((1-f)*field[h]+f*field[h+2]))/64;
}
const saturate=x=>Math.max(0,Math.min(1,x));
export function caustic(x,z,d){
  if(d<0 || d>=rows-1)return 1;
  if(!field)optics();
  const a=flux(x,d,0),b=flux(z,d,1);
  const coverX=saturate((42+.76*d-Math.abs(x))/3);
  const coverZ=saturate((72+.76*d-Math.abs(z))/3);
  return 1+(a*b-1)*(a*b<1 ? .48 : 1)*coverX*coverZ;
}

export const causticGLSL=`
  uniform highp sampler2D fluxTable;
  uniform float glassBottom;
  float caustic(vec3 p) {
    float d=glassBottom-p.y;
    if(d<0. || d>=60.)return 1.;
    vec2 u=(p.xz*4.+480.5)/1024.;
    float v=(d+.5)/61.;
    float a=texture(fluxTable,vec2(u.x,v)).r*(255./64.);
    float b=texture(fluxTable,vec2(u.y,v)).g*(255./64.);
    vec2 mask=clamp((vec2(42.,72.)+.76*d-abs(p.xz))/3.,0.,1.);
    return 1.+(a*b-1.)*(a*b<1. ? .48 : 1.)*mask.x*mask.y;
  }
`;
