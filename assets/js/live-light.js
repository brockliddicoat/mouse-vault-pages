import {causticGLSL, opticalTexture} from './optics.js?v=mv51';
import { toolFrame } from './press-rig.js?v=mv51';
// Rasterize the primary hit at the current camera resolution. Trace secondary
// paths through a 1 mm volume of the current mesh, including newly exposed faces.
// Unlike a screen-space probe this also sees the underside and hidden parts.
// Once motion stops the worker can refine the same view against the triangles.
import { blue, blueGLSL, blueTile, viewSeed } from './sampling.js?v=mv51';
import { finishGLSL } from './finishes.js?v=mv51';
import { THREE } from './stage.js?v=mv51';

const NX = 128, NY = 160, NZ = 64, PLANE = NX*NY;
const vertex = `
  varying vec3 hit, shadingNormal, reflectance, coord;
  varying float kind;
  uniform vec3 base;
  uniform float finishKind;
  attribute float finishId;
  attribute vec3 restPoint;
  void main() {
    vec4 world = modelMatrix * vec4(position,1.0);
    hit = vec3(world.x,-world.z,world.y);
    vec3 n = transpose(mat3(viewMatrix))*normalMatrix*normal;
    shadingNormal = vec3(n.x,-n.z,n.y);
    reflectance = base;
    #ifdef USE_COLOR
      reflectance *= color;
      coord=restPoint;
      kind=finishId;
    #else
      coord=position;
      kind=finishKind;
    #endif
    gl_Position = projectionMatrix * viewMatrix * world;
  }
`;

const fragment = `
  precision highp sampler3D;
  uniform sampler3D volume;
  uniform vec3 dimensions;
  uniform float metal, roughness;
  uniform sampler3D blocks;
  uniform bool hasBed;
  varying vec3 hit, shadingNormal, reflectance, coord;
  varying float kind;

  ${blueGLSL}
  ${causticGLSL}
  ${finishGLSL}
  // Cosine convolution of the same studio sky used by the full tracer.
  // The three rows give sky, warm strip, and cool strip irradiance in
  // second-order spherical harmonics. Unobstructed matte surfaces no longer
  // flash the full brightness of a strip when a single ray happens to hit it.
  vec3 diffuseSky(vec3 n) {
    float sky=.334375+.133333*n.z+.046875*n.z*n.z;
    float warm=.067817+.068682*n.z+.110221*n.x*n.x;
    float cool=.050320-.053673*n.y+.046124*n.z-.022979*n.x*n.x
      -.009928*n.z*n.z-.058675*n.y*n.z;
    return vec3(sky)+warm*vec3(1.,.96,.91)+cool*vec3(.77,.87,1.);
  }
  vec3 glossySky(vec3 d,float gloss) {
    return vec3(.25+.4*max(0.,d.z))+ribbon(d,.31+.7*gloss*gloss)*1.35;
  }

  // Integrate the key over its rectangular emitter so that sampling
  // visibility stochastically does not move the entire highlight.
  vec2 key(vec3 p,vec3 n,vec3 v,vec3 face,float power) {
    vec3 l=normalize(p);
    float d=dot(n,l);
    if(d<=0. || dot(face,l)<=0.)return vec2(0.);
    float s=clamp(dot(n,normalize(l+v)),0.,1.);
    return vec2(d,pow(s,power));
  }

  uniform highp sampler2D lightDepth;
  uniform mat4 lightSpace;
  uniform float pitch;

  // Work in lamp-space millimetres. Reconstruct each occluder's actual
  // position and compare it to the receiving triangle, including at grazing
  // angles. Sampling here integrates the light source, never the screen.
  float blocker(vec3 p,vec3 normal,vec2 offset) {
    ivec2 at=ivec2(floor((p.xy+offset+155.)/pitch));
    vec2 delta=(vec2(at)+.5)*pitch-155.-p.xy;
    if(any(lessThan(at,ivec2(0))) || any(greaterThanEqual(at,textureSize(lightDepth,0))))return 0.;
    float dz=-texelFetch(lightDepth,at,0).r*640.-p.z;
    return dz>.0 && dot(vec3(delta,dz),normal)>.075 ? dz : 0.;
  }
  float visibility(vec3 p,vec3 normal,float rand) {
    vec3 q=(lightSpace*vec4(p,1.)).xyz;
    vec3 n=mat3(lightSpace)*normal;
    if(n.z<=.0 || max(abs(q.x),abs(q.y))>154.)return 1.;
    float angle=rand*6.2831853;
    vec2 dir=vec2(cos(angle),sin(angle));
    const mat2 turn=mat2(-.73736888,.67549029,-.67549029,-.73736888);
    float dz=blocker(q,n,vec2(0.)), mass=step(.001,dz);
    // Discover nearby blockers before estimating the apparent emitter size.
    for(int i=0;i<10;i++){
      float r=(float(i)+.5)*.1;
      float d=blocker(q,n,dir*(.23+10.*r*r));
      dz+=d;
      mass+=step(.001,d);
      dir=turn*dir;
    }
    if(mass==0.)return 1.;
    float radius=clamp(.235*dz/mass,pitch,13.);
    float visible=0.;
    for(int i=0;i<16;i++){
      float d=blocker(q,n,dir*sqrt((float(i)+.5)/16.)*radius);
      visible+=d==0. ? .0625 : 0.;
      dir=turn*dir;
    }
    return visible;
  }

  // Refuse only cells that straddle the emitting surface. The support of a
  // 1 mm cell along a unit vector is half its L1 norm. This works even on
  // sloping faces, where a fixed origin offset can land in the same shell.
  // Use the triangle plane, never the perturbed finish, to make this test.
  float castRay(vec3 p,vec3 face,vec3 d) {
    vec3 q0=p+vec3(64.,80.,1.);
    vec3 inv=mix(vec3(-1.),vec3(1.),step(vec3(0.),d))/max(abs(d),vec3(1.e-7));
    vec3 a=-q0*inv, b=(dimensions-q0)*inv;
    vec3 lo=min(a,b), hi=max(a,b);
    float t=max(.0,max(lo.x,max(lo.y,lo.z)))+.012;
    float end=min(hi.x,min(hi.y,hi.z));
    bool bed=false;
    if (hasBed && d.z<-.0001 && p.z>.002) {
      float toBed=-p.z/d.z;
      vec2 onBed=abs(p.xy+d.xy*toBed);
      bed=onBed.x<102. && onBed.y<84.;
      if(bed)end=min(end,toBed);
    }
    vec3 stepSide=step(vec3(0.),d);
    float support=dot(abs(face),vec3(.5))+.045;
    for(int i=0;i<48 && t<end;i++) {
      vec3 q=q0+d*t;
      ivec3 cell=ivec3(floor(q));
      ivec3 block=cell>>ivec3(2);
      vec3 boundary=(vec3(block)+stepSide)*4.;
      if(texelFetch(blocks,block,0).r>0.){
        vec3 center=vec3(cell)+.5;
        if(dot(center-q0,face)>support) {
          float r=texelFetch(volume,cell,0).r;
          if(r>0.)return r;
        }
        boundary=vec3(cell)+stepSide;
      }
      vec3 dist=(boundary-q0)*inv;
      t=max(t,min(dist.x,min(dist.y,dist.z)))+.002;
    }
    return bed ? .42 : 0.;
  }

  void main(){
    vec3 geom=cross(dFdx(hit),dFdy(hit));
    vec3 eye = vec3(cameraPosition.x,-cameraPosition.z,cameraPosition.y);
    vec3 v = normalize(eye-hit);
    vec3 face=dot(geom,geom)>1.e-16 ? normalize(geom) : v;
    if(dot(face,v)<0.)face=-face;
    vec3 n=dot(shadingNormal,shadingNormal)>1.e-10 ? normalize(shadingNormal) : face;
    if(dot(n,face)<0.)n=-n;
    n=normalize(mix(face,n,smoothstep(.05,.45,dot(n,face))));
    vec4 lens=sample4(ivec2(27,6));
    vec3 baseColor=reflectance;
    float gloss=roughness, m=metal;
    vec3 grain=coat(coord,int(floor(kind+.5)),baseColor,gloss,m);
    n+=grain;
    n-=v*min(0.,dot(n,v));
    n=dot(n,n)>1.e-9 ? normalize(n) : face;
    vec3 toKey=vec3(-140.,145.,235.)-hit;
    const vec3 u1=vec3(41.8579,44.456,0.),u2=vec3(-41.8579,44.456,0.);
    float power=min(135.,7./(gloss*gloss));
    vec2 value=.25*(key(toKey+u1,n,v,face,power)+key(toKey-u1,n,v,face,power)
                   +key(toKey+u2,n,v,face,power)+key(toKey-u2,n,v,face,power));
    vec3 direct=baseColor*(.115+.155*max(0.,dot(n,vec3(.78,-.21,.59))));
    if(value.x>0.) direct+=visibility(hit,face,lens.x)*caustic(vec3(hit.x,hit.z,-hit.y))*
      (baseColor*value.x*(1.04-.68*m)+vec3(value.y*(.082+.34*m)));
    float a=6.2831853*lens.w,z=2.*lens.z-1.;
    float r=sqrt(max(0.,1.-z*z));
    vec3 u=vec3(r*cos(a),-z,r*sin(a));
    vec3 mirror=reflect(-v,n);
    // The two cosine samples n+u and n-u are orthogonal. A single ray
    // grazing a button seam no longer blacks out its entire indirect term.
    // Both reads are from the hit point, with no image-space filtering.
    vec3 axis=m>.26 ? mirror : n;
    vec3 jitter=m>.26 ? gloss*gloss*u : u;
    vec3 sky=m>.26 ? glossySky(mirror,gloss) : diffuseSky(n);
    vec3 incoming=vec3(0.);
    for(int i=0;i<2;i++){
      vec3 ray=axis+jitter;
      vec3 bounce=dot(ray,ray)<1.e-8 ? face : normalize(ray);
      if(dot(bounce,face)<0.)bounce=reflect(bounce,face);
      float albedo=castRay(hit,face,bounce);
      incoming+=.5*(albedo>0. ? vec3(albedo*.65) : sky);
      jitter=-jitter;
    }
    vec3 indirect=(m>.26 ? vec3(.16+.45*m) : baseColor*.72)*incoming;
    vec3 shaded=direct+indirect+ribbon(mirror,gloss)*(.054+.16*m);
    shaded+=vec3(.038*pow(1.-clamp(dot(n,v),0.,1.),4.));
    gl_FragColor=vec4(shaded/(1.+.22*shaded),1.);
    #include <colorspace_fragment>
  }
`;

// Occupancy and scalar secondary reflectance. Primary colours remain full RGB.
function raster(grid, geometry) {
  const p=geometry.attributes.position.array, c=geometry.attributes.color.array;
  const index=geometry.index.array, end=Math.min(index.length,geometry.drawRange.count);
  function store(x,y,z,value) {
    if (x>=0 && x<NX && y>=0 && y<NY && z>=0 && z<NZ)
      grid[(x|0)+(y|0)*NX+(z|0)*PLANE]=value;
  }
  for (let face=0;face<end;face+=3) {
    const i=index[face]*3, j=index[face+1]*3, k=index[face+2]*3;
    const x=p[i]+64,y=p[i+1]+80,z=p[i+2]+1;
    const shade=Math.max(4,Math.min(255,64*c[i]+152*c[i+1]+39*c[i+2]));
    store(x,y,z,shade);
    const ux=p[j]-p[i],uy=p[j+1]-p[i+1],uz=p[j+2]-p[i+2];
    const vx=p[k]-p[i],vy=p[k+1]-p[i+1],vz=p[k+2]-p[i+2];
    const reach=Math.max(Math.abs(ux),Math.abs(uy),Math.abs(uz),Math.abs(vx),Math.abs(vy),Math.abs(vz));
    if (reach<.78) continue;
    const steps=Math.min(24,Math.ceil(reach*1.3));
    for(let u=0;u<=steps;u++) for(let v=0;u+v<=steps;v++)
      store(x+(ux*u+vx*v)/steps,y+(uy*u+vy*v)/steps,z+(uz*u+vz*v)/steps,shade);
  }
}

// The contact tools are rigid and can be filled directly from their dimensions.
function contact(grid,test,frame,scale) {
  const row=toolFrame(test,frame);
  const side=test.key==='pistons' || test.tools?.length===2;
  const centre=i => row ? (side ? [row[3+i],...test.station] : [0,0,row[3]]) :
    test.tools[i].start.map((v,j)=>v+test.tools[i].delta[j]*frame*scale);
  if(side) {
    for(let i=0;i<2;i++){
      const [a,b,c]=centre(i);
      for(let z=Math.floor(c)-5;z<c+5;z++) for(let y=Math.floor(b)-5;y<b+5;y++) {
        if ((z-c)**2+(y-b)**2>16) continue;
        const offset=(z+1)*PLANE+(y+80)*NX;
        const tip=offset+Math.round(a+64);
        grid.fill(103,i ? tip : offset,i ? offset+NX : tip);
      }
    }
  } else {
    const [cx,cy,cz]=centre(0), cylinder=test.key==='hump_pad';
    const x=cylinder ? 20 : row ? 40 : 35, y=cylinder ? 20 : row ? 70 : 35;
    if (test.key==='press') return; // The wide plate is drawn as a transparent cutaway.
    const start=Math.round(cz)+1;
    for(let z=start;z<Math.min(NZ,start+(cylinder ? 15 : 8));z++){
      for(let dy=-y;dy<=y;dy++){
        const r=cylinder ? Math.round(Math.sqrt(y*y-dy*dy)) : x;
        const line=z*PLANE+(80+Math.round(cy)+dy)*NX+64+Math.round(cx);
        grid.fill(cylinder ? 28 : 120,line-r,line+r);
      }
    }
  }
}

// Canvas-only browsers sample the same volume at vertices. This avoids
// requiring a WebGL context just to see indirect lighting during playback.
function software(mesh,grid,seed) {
  const {position,normal,color}=mesh.geometry.attributes;
  const p=position.array, n=normal.array;
  const original=mesh.userData.unlit;
  if (!original) return;
  for(let i=0;i<p.length;i+=3) {
    const nx=n[i],ny=n[i+1],nz=n[i+2];
    if(nx*nx+ny*ny+nz*nz<1e-8)continue;
    const uv=4*(((seed+Math.floor(p[i]*6))&63)+64*(((seed>>>6)+Math.floor((p[i+1]+p[i+2])*6))&63));
    const angle=(blue[uv]+.5)*.0245436926;
    const h=(blue[uv+1]+.5)/128-1, r=Math.sqrt(1-h*h);
    const dx=nx+r*Math.cos(angle),dy=ny+r*Math.sin(angle),dz=nz+h;
    const step=1/(Math.sqrt(dx*dx+dy*dy+dz*dz)||1);
    const support=.5*(Math.abs(nx)+Math.abs(ny)+Math.abs(nz))+.045;
    // Keep sky irradiance stable as the view changes. Only indirect
    // visibility varies with the new ray, as in the live WebGL path.
    const sky=.4525+.2479*nz+.037*nz*nz+.0872*nx*nx-.0537*ny-.0587*ny*nz;
    let multiplier=.84+.48*sky;
    const x0=p[i]+64,y0=p[i+1]+80,z0=p[i+2]+1;
    let x=x0,y=y0,z=z0;
    for(let j=0;j<26;j++) {
      x+=dx*step; y+=dy*step; z+=dz*step;
      if (x<0 || x>=NX || y<0 || y>=NY || z<0 || z>=NZ) break;
      const albedo=grid[(x|0)+(y|0)*NX+(z|0)*PLANE];
      if(albedo && ((x|0)+.5-x0)*nx+((y|0)+.5-y0)*ny+((z|0)+.5-z0)*nz>support){
        multiplier=.84+albedo*.0012;
        break;
      }
    }
    for(let c=i;c<i+3;c++) color.array[c]=original[c]*multiplier;
  }
  color.needsUpdate=true;
}


// Project only geometry into the lamp's depth buffer. It is independent of
// the eye, so a complete orbit of a stationary frame uses a single draw.
class KeyLight {
  constructor(stage) {
    const size=Math.min(stage.renderer.capabilities.maxTextureSize,1536);
    const depthTexture=new THREE.DepthTexture(size,size,THREE.UnsignedIntType);
    this.depth=new THREE.WebGLRenderTarget(size,size,{depthTexture});
    this.override=new THREE.MeshBasicMaterial({colorWrite:false,side:THREE.DoubleSide});
    this.camera=new THREE.OrthographicCamera(-155,155,155,-155,0,640);
    const center=new THREE.Vector3(0,24,0);
    this.camera.position.set(-140,211,-145).setLength(320).add(center);
    this.camera.lookAt(center);
    this.camera.updateMatrixWorld();
    const worldToLamp=this.camera.matrixWorldInverse;
    const localToWorld=new THREE.Matrix4().makeRotationX(-Math.PI/2);
    this.uniforms={
      lightDepth:{value:depthTexture},
      lightSpace:{value:new THREE.Matrix4().multiplyMatrices(worldToLamp,localToWorld)},
      pitch:{value:310/size},
    };
  }
  draw({renderer,scene,shadow}) {
    const previous=renderer.getRenderTarget(),old=scene.overrideMaterial;
    const hide=[shadow,this.plate].filter(o=>o?.visible);
    for(const obj of hide)obj.visible=false;
    try{
      scene.overrideMaterial=this.override;
      renderer.setRenderTarget(this.depth);
      renderer.render(scene,this.camera);
    }finally{
      renderer.setRenderTarget(previous);
      scene.overrideMaterial=old;
      for(const obj of hide)obj.visible=true;
    }
  }
  dispose(){
    this.depth.dispose();
    this.override.dispose();
  }
}

export class LiveLight {
  constructor(stage) {
    const gl=stage.renderer.getContext?.();
    const info=gl?.getExtension('WEBGL_debug_renderer_info');
    // A software WebGL driver running the fragment shader for every sample
    // is much slower than tracing at the vertices directly in JavaScript.
    const emulated=info && /swiftshader|llvmpipe|softpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    this.gpu=!!stage.renderer.isWebGLRenderer && !emulated;
    if(this.gpu)this.keyLight=new KeyLight(stage);
    this.grid=new Uint8Array(PLANE*NZ);
    this.materials=new Map();
    this.tile=blueTile(THREE);
    this.offset={value:new THREE.Vector2()};
    this.stage=stage;
    this.cells=new Uint8Array(this.grid.length/64);
    this.blocks=new THREE.Data3DTexture(this.cells,NX/4,NY/4,NZ/4);
    this.blocks.format=THREE.RedFormat;
    this.blocks.minFilter=this.blocks.magFilter=THREE.NearestFilter;
    this.blocks.unpackAlignment=1;
    this.beforeDraw=()=>{
      if(this.lightDirty){
        this.keyLight.draw(stage);
        this.lightDirty=false;
      }
      stage.camera.updateMatrixWorld();
      const key=viewSeed(stage.camera.matrixWorld.elements,this.value);
      if (this.key===key) return;
      this.key=key;
      this.offset.value.set(key&63,(key>>>6)&63);
      if(this.softwareMesh)software(this.softwareMesh,this.grid,key);
    };
    this.hasBed={value:true};
    this.glassBottom={value:-1e5};
    this.fluxTable={value:null};
    this.texture=new THREE.Data3DTexture(this.grid,NX,NY,NZ);
    this.texture.format=THREE.RedFormat;
    this.texture.minFilter=this.texture.magFilter=THREE.NearestFilter;
    this.texture.unpackAlignment=1;
  }
  shade(mesh) {
    if (this.materials.has(mesh) || mesh.material.transparent) return;
    const mat=mesh.material;
    const shader=new THREE.ShaderMaterial({
      vertexShader:vertex,fragmentShader:fragment, vertexColors:mat.vertexColors,side:mat.side,
      uniforms:{
        ...this.keyLight.uniforms,
        filmShift:{value:new THREE.Vector4(0,0,0,0)},keyShift:{value:new THREE.Vector4(0,0,0,0)},
        returnShift:{value:new THREE.Vector4(0,0,0,0)},
        glassBottom:this.glassBottom,fluxTable:this.fluxTable,
        finishKind:{value:mat.userData.finish ?? (mat.metalness<.25 ? 5 : 12)},base:{value:mat.color},volume:{value:this.texture},
        dimensions:{value:new THREE.Vector3(NX,NY,NZ)},
        blocks:{value:this.blocks},ranks:{value:this.tile},tileOffset:this.offset,passIndex:{value:0},
        hasBed:this.hasBed,metal:{value:mat.metalness},roughness:{value:mat.roughness},
      },
    });
    mesh.userData.originalMaterial=mat;
    this.materials.set(mesh,shader);
    mesh.material=shader;
  }
  update(root,model,rig,test,value,scale) {
    const mesh=model.isMesh ? model : model.children.find(m=>m.visible);
    this.restoreSoftware();
    this.grid.fill(0);
    raster(this.grid,mesh.geometry);
    if (rig.visible) contact(this.grid,test,value,scale);
    this.stage.beforePlayback=this.beforeDraw;
    this.value=value;
    this.key=null;
    this.hasBed.value=rig.visible;
    const glass=rig.visible && test.key==='press';
    this.glassBottom.value=glass ? toolFrame(test,value)[3] : -1e5;
    if (this.gpu) {
      if(glass && !this.fluxTable.value)this.fluxTable.value=opticalTexture(THREE);
      const cells=this.cells,grid=this.grid;
      cells.fill(0);
      for(let z=0,k=0;z<NZ;z++)for(let y=0;y<NY;y++){
        const offset=(z>>2)*(PLANE>>4)+(y>>2)*(NX>>2);
        for(let x=0;x<NX;x+=4,k+=4) {
          if(grid[k]|grid[k+1]|grid[k+2]|grid[k+3])cells[offset+(x>>2)]=255;
        }
      }
      this.uploaded=true;
      this.blocks.needsUpdate=this.texture.needsUpdate=true;
      this.lightDirty=true;
      this.keyLight.plate=null;
      root.traverseVisible(o=>{
        if(o.userData.cutaway)this.keyLight.plate=o;
        if(o.isMesh)this.shade(o);
      });
    } else {
      this.softwareMesh=mesh;
      const attr=mesh.geometry.attributes.color;
      if (!this.buffer || this.buffer.length!==attr.array.length) this.buffer=new Float32Array(attr.array.length);
      this.buffer.set(attr.array);
      mesh.userData.unlit=this.buffer;
    }
  }
  restoreSoftware(){
    if (!this.softwareMesh) return;
    const m=this.softwareMesh;
    m.geometry.attributes.color.array.set(m.userData.unlit);
    m.geometry.attributes.color.needsUpdate=true;
    delete m.userData.unlit;
    this.softwareMesh=null;
  }
  clear() {
    this.restoreSoftware();
    for(const [mesh,material] of this.materials) {
      mesh.material=mesh.userData.originalMaterial;
      delete mesh.userData.originalMaterial;
      material.dispose();
    }
    this.materials.clear();
    if(this.stage.beforePlayback===this.beforeDraw)this.stage.beforePlayback=null;
    if(this.texture.version>0 && this.uploaded) {
      this.uploaded=false;
      this.fluxTable.value?.dispose();
      this.fluxTable.value=null;
      this.keyLight.dispose();
      this.texture.dispose();
      this.blocks.dispose();
      this.tile.dispose();
      this.tile.needsUpdate=true;
    }
  }
}
