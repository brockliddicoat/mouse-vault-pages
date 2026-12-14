// Rasterize the primary hit at the current camera resolution. Trace secondary
// paths through a 1 mm volume of the current mesh, including newly exposed faces.
// Unlike a screen-space probe this also sees the underside and hidden parts.
// Once motion stops the worker can refine the same view against the triangles.
import { blue, blueGLSL, blueTile, viewSeed } from './sampling.js?v=mv49';
import { finishGLSL } from './finishes.js?v=mv49';
import { THREE } from './stage.js?v=mv49';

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
  ${finishGLSL}
  vec3 sky(vec3 d) {
    float a = clamp(d.z*.55+.48,0.,1.);
    vec3 studio = mix(vec3(.14,.155,.19),vec3(.96,.98,1.),a);
    float strip = smoothstep(.86,.94,abs(d.x)) * smoothstep(-.35,.1,d.z);
    return studio + vec3(1.4)*strip;
  }

  // Steps are in physical millimetres. Test the bed analytically so it stays
  // continuous under thin pieces and rays which leave the volume.
  float castRay(vec3 p,vec3 d) {
    vec3 q = p + vec3(64.,80.,1.);
    vec3 lo = min(-q/(d+1e-7),(dimensions-q)/(d+1e-7));
    float start = max(0.,max(lo.x,max(lo.y,lo.z)));
    q += d*start;
    vec3 stepSide=step(vec3(0.),d), inv=1./(d+1e-8);
    for (int i=0;i<34;i++) {
      if (any(lessThan(q,vec3(0.))) || any(greaterThanEqual(q,dimensions))) break;
      // Jump to the next block boundary across empty 4 mm cells.
      ivec3 cell=ivec3(q)>>ivec3(2);
      if(texelFetch(blocks,cell,0).r==0.){
        vec3 dist=((vec3(cell)+stepSide)*4.-q)*inv;
        q+=d*(max(0.,min(dist.x,min(dist.y,dist.z)))+.015);
        continue;
      }
      float r = texelFetch(volume,ivec3(q),0).r;
      if (r>0.) return r;
      q += d*.91;
    }
    if (hasBed && d.z<-.0001 && p.z>0.) {
      vec2 onBed = abs(p.xy-d.xy*p.z/d.z);
      if (onBed.x<102. && onBed.y<84.) return .42;
    }
    return 0.;
  }

  void main(){
    vec3 n = normalize(shadingNormal);
    vec3 eye = vec3(cameraPosition.x,-cameraPosition.z,cameraPosition.y);
    vec3 v = normalize(eye-hit);
    if(dot(v,n)<0.) n=-n;
    vec4 lens=sample4(ivec2(0));
    vec3 baseColor=reflectance;
    float gloss=roughness, m=metal;
    vec3 grain=coat(coord,int(floor(kind+.5)),baseColor,gloss,m);
    n=normalize(n+grain);
    vec3 origin=hit+n*1.32;
    vec3 light=normalize(vec3(-110.+(lens.x-.5)*54.,145.+(lens.y-.5)*72.,214.)-hit);
    float lambert=max(0.,dot(n,light));
    float visibility=(lambert<=0. || castRay(origin,light)>0.) ? .24 : 1.;
    float shine = pow(max(0.,dot(n,normalize(light+v))),mix(92.,9.,gloss));
    vec3 direct=(baseColor*lambert*1.12+vec3(shine*(.085+.52*m)))*visibility;
    float a=6.2831853*lens.z, z=2.*lens.w-1.;
    vec3 u=vec3(sqrt(max(0.,1.-z*z))*vec2(cos(a),sin(a)),z);
    // Cosine-weighted diffuse bounce or a rough specular bounce for steel.
    vec3 bounce=normalize(n+u);
    vec3 mirror=reflect(-v,n);
    if (m>.25) bounce=normalize(mirror+gloss*gloss*u);
    float albedo=castRay(origin,bounce);
    vec3 incoming=albedo>0. ? vec3(albedo*.65) : sky(bounce);
    incoming=mix(sky(mirror)*.65,incoming,.56);
    vec3 indirect=baseColor*incoming;
    vec3 rim=vec3(pow(1.-max(0.,dot(n,v)),4.)*.085);
    vec3 shaded=baseColor*.20+direct+indirect*.26+rim;
    shaded=mix(shaded, incoming*(.50+m*.17)+direct*.32+rim,m);
    shaded+=ribbon(mirror,gloss)*(.052+.18*m);
    gl_FragColor=vec4(shaded,1.);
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
  const row=test.frames?.[frame];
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
    const uv=4*(((seed+Math.floor(p[i]*6))&63)+64*(((seed>>>6)+Math.floor((p[i+1]+p[i+2])*6))&63));
    const angle=(blue[uv]+.5)*.0245436926;
    const h=(blue[uv+1]+.5)/128-1, r=Math.sqrt(1-h*h);
    const dx=n[i]+r*Math.cos(angle),dy=n[i+1]+r*Math.sin(angle),dz=n[i+2]+h;
    const length=Math.sqrt(dx*dx+dy*dy+dz*dz)||1;
    let multiplier=1.08+dz/length*.18;
    let x=p[i]+64+n[i]*1.4, y=p[i+1]+80+n[i+1]*1.4, z=p[i+2]+1+n[i+2]*1.4;
    for(let j=0;j<26;j++) {
      x+=dx/length; y+=dy/length; z+=dz/length;
      if (x<0 || x>=NX || y<0 || y>=NY || z<0 || z>=NZ) break;
      const albedo=grid[(x|0)+(y|0)*NX+(z|0)*PLANE];
      if (albedo) {multiplier=.68+albedo/640;break;}
    }
    for(let c=i;c<i+3;c++) color.array[c]=original[c]*multiplier;
  }
  color.needsUpdate=true;
}

export class LiveLight {
  constructor(stage) {
    const gl=stage.renderer.getContext?.();
    const info=gl?.getExtension('WEBGL_debug_renderer_info');
    // A software WebGL driver running the fragment shader for every sample
    // is much slower than tracing at the vertices directly in JavaScript.
    const emulated=info && /swiftshader|llvmpipe|softpipe|software rasterizer/i.test(gl.getParameter(info.UNMASKED_RENDERER_WEBGL));
    this.gpu=!!stage.renderer.isWebGLRenderer && !emulated;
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
      stage.camera.updateMatrixWorld();
      const key=viewSeed(stage.camera.matrixWorld.elements,this.value);
      if (this.key===key) return;
      this.key=key;
      this.offset.value.set(key&63,(key>>>6)&63);
      if(this.softwareMesh)software(this.softwareMesh,this.grid,key);
    };
    this.hasBed={value:true};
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
        finishKind:{value:mat.metalness<.25 ? 5 : 12},base:{value:mat.color},volume:{value:this.texture},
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
    this.grid.fill(0);
    raster(this.grid,mesh.geometry);
    if (rig.visible) contact(this.grid,test,value,scale);
    this.stage.beforePlayback=this.beforeDraw;
    this.value=value;
    this.key=null;
    this.hasBed.value=rig.visible;
    if (this.gpu) {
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
      root.traverseVisible(o=>{if (o.isMesh) this.shade(o);});
    } else {
      this.restoreSoftware();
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
      this.texture.dispose();
      this.blocks.dispose();
      this.tile.dispose();
      this.tile.needsUpdate=true;
    }
  }
}
