// Progressive full-triangle paths for WebGL 2. No readbacks or CPU pixel copies.
// A threaded BVH is uploaded once per pose. Orbiting only resets accumulation.
import { THREE } from './stage.js?v=mv48';
import { blueGLSL, blueTile } from './sampling.js?v=mv48';
import { finishGLSL } from './finishes.js?v=mv48';

const vertexShader=`
  varying vec2 screen;
  void main(){ screen=uv; gl_Position=vec4(position.xy,0.,1.); }
`;
const fragmentShader=`
  precision highp float;
  precision highp int;
  uniform highp sampler2D nodesTex, facesTex, verticesTex, historyTex;
  uniform int count;
  uniform vec2 size;
  uniform mat4 pose;
  uniform float tanFov, aspect;
  uniform bool dark;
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
    for(int it=0;it<4096;it++) {
      if(cursor>=count)break;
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
    vec4 jitter=sample4(ivec2(0));
    vec2 projected=((gl_FragCoord.xy+jitter.xy-.5)/size*2.-1.)*vec2(aspect,1.)*tanFov;
    vec3 o=pose[3].xyz;
    vec3 d=normalize(mat3(pose)*vec3(projected,-1.));
    vec3 radiance=vec3(0.),weight=vec3(1.);
    for(int bounce=0;bounce<2;bounce++){
      Hit hit;
      if(!trace(o,d,5000.,false,hit)){
        vec3 sky=bounce==0 ? vec3(dark ? .012+.012*(d.y+1.) : .81+.085*d.y) :
          vec3(.25+.4*max(0.,d.y))+ribbon(vec3(d.x,-d.z,d.y),.31)*1.35;
        radiance+=weight*sky;
        break;
      }
      vec4 material=atHit(hit,1),tint=atHit(hit,2);
      float m=material.w,r=atHit(hit,0).w;
      vec3 n=normalize(material.xyz+vec3(1.e-10)),albedo=tint.rgb;
      if(dot(n,d)>0.) n=-n;
      o+=hit.t*d+n*.012;
      if(bounce==0){
        vec3 slope=coat(atHit(hit,3).xyz,int(floor(tint.w+.5)),albedo,r,m);
        n=normalize(n+vec3(slope.x,slope.z,-slope.y));
      }
      vec4 uv=sample4(bounce==0 ? ivec2(27,6) : ivec2(13,41));
      vec3 light=vec3(-140.,235.,-145.)+vec3(145.*(uv.x-.5),0.,154.*(uv.y-.5));
      vec3 delta=light-o,l=normalize(delta);
      float cosine=max(0.,dot(l,n));
      float facing=clamp(-dot(d,n),0.,1.);
      vec3 refl=reflect(d,n);
      vec3 value=albedo*(.115+.155*max(0.,dot(n,vec3(.78,.59,.21))));
      Hit tmp;
      if(cosine>0. && !trace(o,l,length(delta),true,tmp)) {
        float h=max(0.,dot(n,normalize(l-d)));
        float spec=pow(h,min(135.,7./(r*r)));
        value+=albedo*cosine*(1.04-.68*m)+spec*(.082+.34*m);
      }
      value+=ribbon(vec3(refl.x,-refl.z,refl.y),r)*(.054+.16*m)+.038*pow(1.-facing,4.);
      radiance+=weight*value;
      if(bounce>0)break;
      float z=2.*uv.z-1.,angle=6.2831853*uv.w;
      vec3 scatter=vec3(sqrt(1.-z*z)*vec2(cos(angle),sin(angle)),z);
      bool specular=m>.26;
      d=normalize((specular ? refl : n)+(specular ? r*r : 1.)*scatter);
      weight*=specular ? vec3(.16+.45*m) : albedo*.72;
    }
    return radiance;
  }
  void main(){
    vec3 sampleColor=path();
    vec3 previous=texelFetch(historyTex,ivec2(gl_FragCoord.xy),0).rgb;
    gl_FragColor=vec4(mix(previous,sampleColor,1./(passIndex+1.)),1.);
  }
`;

const display=`
  varying vec2 screen;
  uniform sampler2D light;
  uniform vec2 px;
  uniform float strength;
  void main(){
    vec3 c=texture2D(light,screen).rgb;
    vec3 sum=c;
    float total=1.;
    for(int i=-1;i<=1;i++) for(int j=-1;j<=1;j++) {
      if(i==0 && j==0)continue;
      vec3 other=texture2D(light,screen+vec2(i,j)*px).rgb;
      vec3 delta=other-c;
      float w=strength/(1.+dot(delta,delta)*270.);
      sum+=w*other;total+=w;
    }
    c=sum/total;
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
    const {tree,faces,vertices,nodes}=data;
    if(Math.ceil(vertices.length/4096)>this.renderer.capabilities.maxTextureSize)throw Error('Mesh exceeds graphics limits');
    this.maps=[texture(tree),texture(faces),texture(vertices),blueTile(THREE)];
    this.uniforms={
      nodesTex:{value:this.maps[0]},facesTex:{value:this.maps[1]},verticesTex:{value:this.maps[2]},
      ranks:{value:this.maps[3]},count:{value:nodes},historyTex:{value:null},passIndex:{value:0},
      size:{value:new THREE.Vector2()},tileOffset:{value:new THREE.Vector2()},pose:{value:new THREE.Matrix4()},
      tanFov:{value:0},aspect:{value:1},dark:{value:false},
    };
    const options={vertexShader,depthWrite:false,depthTest:false,toneMapped:false};
    this.path=new THREE.ShaderMaterial({...options,uniforms:this.uniforms,fragmentShader});
    this.show=new THREE.ShaderMaterial({...options,fragmentShader:display,
      uniforms:{light:{value:null},px:{value:new THREE.Vector2()},strength:{value:1}}});
    this.camera=new THREE.OrthographicCamera(-1,1,1,-1,0,1);
    this.screen=new THREE.Mesh(new THREE.PlaneGeometry(2,2),this.path);
    this.screen.frustumCulled=false;
    this.buffers=[0,1].map(()=>new THREE.WebGLRenderTarget(1,1,{
      type:THREE.HalfFloatType,depthBuffer:false,stencilBuffer:false,
    }));
  }
  reset({rect,fov,aspect,dark,seed,width}) {
    this.cancel();
    const u=this.uniforms;
    u.tileOffset.value.set(seed&63,(seed>>>6)&63);
    u.pose.value.fromArray(rect);
    u.tanFov.value=Math.tan(fov*Math.PI/360);
    u.aspect.value=aspect;
    u.dark.value=dark;
    this.width=width;
    this.resize(Math.min(width,600));
    this.budget=49152;
    this.preview=true;
  }
  resize(w){
    const h=Math.max(1,Math.round(w/this.uniforms.aspect.value));
    for(const target of this.buffers)target.setSize(w,h);
    this.uniforms.size.value.set(w,h);
    this.show.uniforms.px.value.set(1/w,1/h);
    this.sample=0;
    this.row=0;
  }
  draw(){
    const renderer=this.renderer;
    const gl=renderer.getContext();
    if(this.sync){
      const result=gl.clientWaitSync(this.sync,0,0);
      if(result===gl.TIMEOUT_EXPIRED)return false;
      gl.deleteSync(this.sync);this.sync=null;
      const elapsed=performance.now()-this.submitted;
      if(result===gl.WAIT_FAILED || elapsed>450 && !document.hidden)throw Error('Slow graphics driver');
      if(elapsed>48)this.budget=Math.max(16384,this.budget>>1);
      else if(elapsed<23)this.budget=Math.min(1048576,this.budget*2);
    }
    if(this.preview && this.sample){
      this.preview=false;
      this.resize(this.width);
    }
    const [previous,next]=this.buffers;
    this.uniforms.historyTex.value=previous.texture;
    this.uniforms.passIndex.value=this.sample;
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
      this.show.uniforms.strength.value=1.6/this.sample;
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
