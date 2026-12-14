import {causticGLSL, opticalTexture, glassRadius} from './optics.js?v=mv51';
// Progressive full-triangle paths for WebGL 2. No readbacks or CPU pixel copies.
// A threaded BVH is uploaded once per pose. Orbiting only resets accumulation.
import { THREE } from './stage.js?v=mv51';
import { blueGLSL, blueTile, scramble } from './sampling.js?v=mv51';
import { finishGLSL } from './finishes.js?v=mv51';

const vertexShader=`
  void main(){ gl_Position=vec4(position.xy,0.,1.); }
`;
const fragmentShader=`
  precision highp float;
  precision highp int;
  uniform highp sampler2D nodesTex, facesTex, verticesTex, historyTex;
  uniform int count;
  uniform vec2 size;
  uniform mat4 pose;
  uniform float tanFov, aspect;
  uniform vec3 backdrop,plateMin,plateMax;
  ${causticGLSL}
  ${blueGLSL}
  ${finishGLSL}
  vec4 fetch4(highp sampler2D t,int i) {
    return texelFetch(t,ivec2(i&1023,i>>10),0);
  }
  struct Hit { ivec3 ids; vec3 weights; float t; };
  bool trace(vec3 o,vec3 d,float limit,bool shadow,out Hit h) {
    vec3 inverseDir=1./(d+vec3(1.e-12));
    int cursor=0;
    h.t=limit;
    while(cursor<count) {
      vec4 a=fetch4(nodesTex,2*cursor);
      vec4 b=fetch4(nodesTex,2*cursor+1);
      vec3 lo=(a.xyz-o)*inverseDir,hi=(b.xyz-o)*inverseDir;
      vec3 nearT=min(lo,hi),farT=max(lo,hi);
      float enter=max(nearT.x,max(nearT.y,nearT.z));
      float leave=min(farT.x,min(farT.y,farT.z));
      if(max(.001,enter)>min(h.t,leave)) {
        cursor=b.w<0. ? cursor+1 : int(a.w);
        continue;
      }
      cursor++;
      if(b.w>=0.)continue;
      int start=int(-b.w)-1;
      for(int j=0;j<int(a.w);j++) {
        ivec3 ids=ivec3(fetch4(facesTex,start+j).xyz)*4;
        vec3 p=fetch4(verticesTex,ids.x).xyz;
        vec3 e=fetch4(verticesTex,ids.y).xyz-p;
        vec3 f=fetch4(verticesTex,ids.z).xyz-p;
        vec3 r=cross(d,f);
        float det=dot(r,e);
        if(abs(det)<1.e-9)continue;
        vec3 rel=o-p;
        float u=dot(rel,r)/det;
        if(u<0. || u>1.)continue;
        vec3 v=cross(rel,e);
        float w=dot(d,v)/det;
        if(w<0. || u+w>1.)continue;
        float dist=dot(f,v)/det;
        if(dist<=.001 || dist>=h.t)continue;
        if(shadow)return true;
        h=Hit(ids,vec3(1.-u-w,u,w),dist);
      }
    }
    return h.t<limit;
  }
  vec4 atHit(Hit h,int slot){
    return h.weights.x*fetch4(verticesTex,h.ids.x+slot)+
      h.weights.y*fetch4(verticesTex,h.ids.y+slot)+h.weights.z*fetch4(verticesTex,h.ids.z+slot);
  }
  vec3 path() {
    vec2 jitter=passIndex==0. ? vec2(0.) : sample4(ivec2(0)).xy-.5;
    vec2 projected=((gl_FragCoord.xy+jitter)/size*2.-1.)*vec2(aspect,1.)*tanFov;
    vec3 o=pose[3].xyz;
    vec3 d=normalize(mat3(pose)*vec3(projected,-1.));
    vec3 radiance=vec3(0.),weight=vec3(1.);
    for(int bounce=0;bounce<2;bounce++){
      Hit hit;
      bool found=trace(o,d,5000.,false,hit);
      if(bounce==0 && glassBottom> -1.e4) {
        vec3 x=(plateMin-o)/(d+vec3(1.e-12)), y=(plateMax-o)/(d+vec3(1.e-12));
        vec3 lo=min(x,y),hi=max(x,y);
        float entry=max(lo.x,max(lo.y,lo.z));
        float leave=min(hi.x,min(hi.y,hi.z));
        if(entry>0. && entry<min(hit.t,leave)){
          const float radius=${glassRadius};
          vec3 n=vec3(0.);
          for(int i=0;i<3;i++){
            vec3 p=o+entry*d;
            vec3 edge=p-clamp(p,plateMin+radius,plateMax-radius);
            n=normalize(edge);
            entry+=max(0.,length(edge)-radius)/max(.08,-dot(d,n));
          }
          if(entry<min(hit.t,leave) && dot(d,n)<0.){
            float f=.041+.959*pow(1.-clamp(-dot(n,d),0.,1.),5.);
            float spec=2.*f/(1.+f);
            vec3 r=reflect(d,n);
            vec3 env=vec3(.099,.185,.218)+.14*max(0.,r.y)+ribbon(vec3(r.x,-r.z,r.y),.18)*1.45;
            radiance=spec*env;
            weight=(1.-spec)*exp(-vec3(.006,.0016,.002)*min(40.,leave-entry));
          }
        }
      }
      if(!found){
        vec3 sky=bounce==0 ? backdrop :
          vec3(.25+.4*max(0.,d.y))+ribbon(vec3(d.x,-d.z,d.y),.31)*1.35;
        radiance+=weight*sky;
        break;
      }
      vec4 material=atHit(hit,1),tint=atHit(hit,2);
      float m=material.w,r=atHit(hit,0).w;
      vec3 n=normalize(material.xyz+vec3(1.e-10)),albedo=tint.rgb;
      if(dot(n,d)>0.) n=-n;
      // Offset away from the actual triangle, including along sharp seams.
      vec3 a=fetch4(verticesTex,hit.ids.x).xyz;
      vec3 face=normalize(cross(fetch4(verticesTex,hit.ids.y).xyz-a,fetch4(verticesTex,hit.ids.z).xyz-a));
      if(dot(face,d)>0.)face=-face;
      if(dot(material.xyz,material.xyz)<1.e-12 || dot(face,n)<.05)n=face;
      o+=hit.t*d+face*.003;
      if(bounce==0){
        vec3 slope=coat(atHit(hit,3).xyz,int(floor(tint.w+.5)),albedo,r,m);
        n=normalize(n+vec3(slope.x,slope.z,-slope.y));
      }
      vec4 uv=sample4(bounce==0 ? ivec2(27,6) : ivec2(13,41));
      vec3 light=vec3(-140.,235.,-145.)+vec3(145.*(uv.x-.5),0.,154.*(uv.y-.5));
      vec3 delta=light-o,l=normalize(delta);
      float cosine=dot(l,face)>0. ? max(0.,dot(l,n)) : 0.;
      float facing=clamp(-dot(d,n),0.,1.);
      vec3 refl=reflect(d,n);
      vec3 value=albedo*(.115+.155*max(0.,dot(n,vec3(.78,.59,.21))));
      Hit tmp;
      if(cosine>0. && !trace(o,l,length(delta),true,tmp)) {
        float h=max(0.,dot(n,normalize(l-d)));
        float spec=pow(h,min(135.,7./(r*r)));
        value+=caustic(o)*(albedo*cosine*(1.04-.68*m)+spec*(.082+.34*m));
      }
      value+=ribbon(vec3(refl.x,-refl.z,refl.y),r)*(.054+.16*m)+.038*pow(1.-facing,4.);
      radiance+=weight*value;
      if(bounce>0)break;
      float z=2.*uv.z-1.,angle=6.2831853*uv.w;
      vec3 scatter=vec3(sqrt(1.-z*z)*vec2(cos(angle),sin(angle)),z);
      bool specular=m>.26;
      d=normalize((specular ? refl : n)+(specular ? r*r : 1.)*scatter);
      if(dot(d,face)<0.) d=reflect(d,face);
      weight*=specular ? vec3(.16+.45*m) : albedo*.72;
    }
    return radiance;
  }
  void main(){
    vec3 sampleColor=path();
    if(passIndex>0.) {
      vec3 previous=texelFetch(historyTex,ivec2(gl_FragCoord.xy),0).rgb;
      sampleColor=previous+(sampleColor-previous)/(passIndex+1.);
    }
    gl_FragColor=vec4(sampleColor,1.);
  }
`;

// Exactly one source texel per screen pixel. The only averaging takes
// place between independent paths through this pixel of the same view.
const display=`
  uniform highp sampler2D light;
  void main(){
    vec3 c=texelFetch(light,ivec2(gl_FragCoord.xy),0).rgb;
    gl_FragColor=vec4(c/(1.+.22*c),1.);
    #include <colorspace_fragment>
  }
`;

function texture(data) {
  const height=Math.ceil(data.length/4096);
  const padded=new Float32Array(height*4096);
  padded.set(data);
  const tex=new THREE.DataTexture(padded,1024,height,THREE.RGBAFormat,THREE.FloatType);
  tex.magFilter=tex.minFilter=THREE.NearestFilter;
  tex.needsUpdate=true;
  return tex;
}

export class GpuTrace {
  constructor(stage,data) {
    this.renderer=stage.renderer;
    const {tree,faces,vertices,nodes,plate}=data;
    if(Math.ceil(vertices.length/4096)>this.renderer.capabilities.maxTextureSize)throw Error('Mesh exceeds graphics limits');
    this.maps=[texture(tree),texture(faces),texture(vertices),blueTile(THREE)];
    if(plate)this.maps.push(opticalTexture(THREE));
    this.shifts=new Uint8Array(12);
    this.uniforms={
      filmShift:{value:new THREE.Vector4()},keyShift:{value:new THREE.Vector4()},returnShift:{value:new THREE.Vector4()},
      nodesTex:{value:this.maps[0]},facesTex:{value:this.maps[1]},verticesTex:{value:this.maps[2]},
      plateMin:{value:new THREE.Vector3(...(plate?.min || []))},
      plateMax:{value:new THREE.Vector3(...(plate?.max || []))},
      glassBottom:{value:plate?.min[1] ?? -1e5},fluxTable:{value:this.maps[4] || null},
      ranks:{value:this.maps[3]},count:{value:nodes},historyTex:{value:null},passIndex:{value:0},
      size:{value:new THREE.Vector2()},tileOffset:{value:new THREE.Vector2()},pose:{value:new THREE.Matrix4()},
      tanFov:{value:0},aspect:{value:1},backdrop:{value:new THREE.Vector3()},
    };
    const options={vertexShader,depthWrite:false,depthTest:false,toneMapped:false};
    this.path=new THREE.ShaderMaterial({...options,uniforms:this.uniforms,fragmentShader});
    this.show=new THREE.ShaderMaterial({...options,fragmentShader:display,
      uniforms:{light:{value:null}}});
    this.camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.screen=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.path);
    this.screen.frustumCulled=false;
    this.buffers=[0,1].map(()=>new THREE.WebGLRenderTarget(1,1,{
      type:THREE.HalfFloatType,depthBuffer:false,stencilBuffer:false,
      minFilter:THREE.NearestFilter,magFilter:THREE.NearestFilter,generateMipmaps:false,
    }));
  }
  reset({rect,fov,aspect,backdrop,seed,width,height}) {
    this.cancel();
    const u=this.uniforms;
    u.tileOffset.value.set(seed&63,(seed>>>6)&63);
    u.pose.value.fromArray(rect);
    u.tanFov.value=Math.tan(fov*Math.PI/360);
    u.aspect.value=aspect;
    u.backdrop.value.fromArray(backdrop);
    for(const target of this.buffers)target.setSize(width,height);
    u.size.value.set(width,height);
    this.budget=49152;
    this.row=0;
    this.slowFrames=0;
  }
  draw(){
    const renderer=this.renderer;
    const gl=renderer.getContext();
    if(this.sync){
      const result=gl.clientWaitSync(this.sync,0,0);
      if(result===gl.TIMEOUT_EXPIRED)return false;
      gl.deleteSync(this.sync);this.sync=null;
      const elapsed=performance.now()-this.submitted;
      // A shader compile or a suspended tab can cause one long interval.
      this.slowFrames=elapsed>450 && !document.hidden ? this.slowFrames+1 : 0;
      if(result===gl.WAIT_FAILED || this.slowFrames>=2)throw Error('Slow graphics driver');
      if(elapsed>48)this.budget=Math.max(4096,this.budget>>1);
      else if(elapsed<23)this.budget=Math.min(1048576,this.budget*2);
    }
    const [previous,next]=this.buffers;
    this.uniforms.historyTex.value=previous.texture;
    this.uniforms.passIndex.value=this.sample;
    if(this.row===0){
      const ranks=scramble(this.sample,this.shifts);
      this.uniforms.filmShift.value.fromArray(ranks);
      this.uniforms.keyShift.value.fromArray(ranks,4);
      this.uniforms.returnShift.value.fromArray(ranks,8);
    }
    this.screen.material=this.path;
    // Limit the amount of GPU time submitted before the next camera update.
    const rows=Math.min(next.height-this.row,Math.max(1,Math.floor(this.budget/next.width)));
    next.scissorTest=true;
    next.scissor.set(0,this.row,next.width,rows);
    renderer.setRenderTarget(next);
    try { renderer.render(this.screen,this.camera); }
    finally { renderer.setRenderTarget(null); }
    this.row+=rows;
    const complete=this.row>=next.height;
    if(complete){
      this.row=0;
      this.sample++;
      this.buffers.reverse();
      this.show.uniforms.light.value=next.texture;
      this.present();
    }
    // Let busy GPUs catch up between passes. An orbit should never wait
    // behind a queue of outstanding full resolution frames.
    this.sync=gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE,0);
    this.submitted=performance.now();
    return complete;
  }
  present(){
    if (!this.sample)return;
    this.screen.material=this.show;
    this.renderer.render(this.screen,this.camera);
  }
  cancel(){
    this.sample=0;
    if(this.sync)this.renderer.getContext().deleteSync(this.sync);
    this.sync=null;
  }
  dispose(){
    this.cancel();
    for(const x of [...this.maps,...this.buffers,this.path,this.show,this.screen.geometry])x.dispose();
  }
}
