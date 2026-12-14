import { viewSeed } from './sampling.js?v=mv50';
import { GpuTrace } from './gpu-trace.js?v=mv50';
import { THREE } from './stage.js?v=mv50';

// Snapshot just the visible triangles. Transfer copies so playback and the
// original download buffers remain usable while the worker refines this view.
function snapshot(root) {
  const meshes = [], buffers = [];
  let plate=null;
  root.updateMatrixWorld(true);
  root.traverseVisible(obj => {
    if (!obj.isMesh || !obj.material.visible) return;
    if (obj.userData.cutaway) {
      // This press plate is always axis-aligned. Only a primary ray that
      // reaches the plate before the shell should see its transparent tint.
      const bounds=new THREE.Box3().setFromObject(obj);
      plate={min:bounds.min.toArray(),max:bounds.max.toArray(),
        color:obj.material.color.clone().multiplyScalar(.28).toArray(),opacity:obj.material.opacity};
      return;
    }
    if (obj.material.transparent) return;
    const g = obj.geometry, mat = obj.userData.originalMaterial || obj.material;
    const {position,normal,color} = g.attributes;
    const p = position.clone().applyMatrix4(obj.matrixWorld).array;
    const n = normal?.clone().applyNormalMatrix(new THREE.Matrix3().getNormalMatrix(obj.matrixWorld)).array;
    const c = mat.vertexColors ? (obj.userData.unlit || color.array).slice() : null;
    const {start,count} = g.drawRange;
    const index = g.index?.array.slice(start,start+count);
    const restPoint=g.attributes.restPoint?.array.slice() || position.array.slice();
    const ids=g.attributes.finishId?.array.slice();
    meshes.push({p,n,c,index,restPoint,ids,base:mat.color.toArray(),metal:mat.metalness,rough:mat.roughness});
    for (const a of [p,n,c,index,restPoint,ids]) if (a) buffers.push(a.buffer);
  });
  return [{meshes,plate},buffers];
}

const gpuSamples=64, cpuSamples=32;

export class PathView {
  constructor(stage, root) {
    this.stage=stage;
    this.root=root;
    this.canvas=document.createElement('canvas');
    this.canvas.className='path-view';
    this.canvas.setAttribute('aria-hidden','true');
    this.workers=[];
    this.revision=0;
    this.queue=()=>{
      if(document.hidden || stage.contextLost)return;
      const rect=stage.camera.matrixWorld.toArray();
      const {width,height}=stage.canvas;
      const background=getComputedStyle(stage.host).backgroundColor;
      const key=[width,height,stage.camera.aspect,stage.camera.fov,...rect,background].join(',');
      if(this.view===key){
        this.gpu?.present();
        return;
      }
      this.cancel();
      this.view=key;
      this.status.textContent='Live Path Tracing';
      // Leave the interactive image alone until a complete native pass exists.
      this.timer=setTimeout(()=>this.render(rect,width,height,background),110);
    };
    this.suspend=()=>{this.cancel();if(!document.hidden)stage.invalidate();};
  }
  start() {
    this.stop();
    this.stage.onFrame.add(this.queue);
    document.addEventListener('visibilitychange',this.suspend);
    this.stage.canvas.addEventListener('webglcontextlost',this.suspend);
  }
  stop() {
    this.stage.onFrame.delete(this.queue);
    document.removeEventListener('visibilitychange',this.suspend);
    this.stage.canvas.removeEventListener('webglcontextlost',this.suspend);
    this.cancel();
    for(const worker of this.workers)worker.terminate();
    this.workers=[];
    this.gpu?.dispose();
    this.gpu=null;
  }
  cancel() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.animation);
    this.gpu?.cancel();
    this.view=null;
    this.pending=null;
    this.frame=null;
    this.status?.removeAttribute('title');
    this.revision++;
    for(const worker of this.workers)worker.postMessage({revision:this.revision});
    this.canvas.remove();
    this.stage.host.removeAttribute('data-refine');
    this.stage.host.removeAttribute('data-samples');
  }
  progress(sample,limit) {
    const name=sample===limit ? 'Path Traced' : 'Refining';
    this.stage.host.dataset.samples=String(sample);
    this.status.textContent=name+', '+sample+(sample===1 ? ' Sample' : ' Samples');
    this.status.title=this.pending.width+' × '+this.pending.height+' pixels';
  }
  refine() {
    if(!this.pending || !this.gpu)return;
    const view=this.pending;
    const {stage,gpu}=this;
    gpu.reset(view);
    stage.host.dataset.refine='gpu';
    this.status.textContent='Refining on GPU…';
    const tick=()=>{
      if(this.pending!==view || this.gpu!==gpu)return;
      let failed=false;
      const debug=stage.renderer.debug, error=debug.onShaderError;
      debug.onShaderError=(gl,program,vertex,fragment)=>{
        failed=true;
        console.warn('GPU path compiler',gl.getShaderInfoLog(vertex),gl.getShaderInfoLog(fragment));
      };
      try {
        if(gpu.draw())this.progress(gpu.sample,gpuSamples);
      } catch { failed=true; }
      finally { debug.onShaderError=error; }
      if(failed){ this.fallback();return; }
      if(gpu.sample<gpuSamples)this.animation=requestAnimationFrame(tick);
    };
    this.animation=requestAnimationFrame(tick);
  }
  fallback(){
    this.gpu?.dispose();
    this.gpu=null;
    this.fast=false;
    this.slowDriver=true;
    this.stage.host.removeAttribute('data-samples');
    this.stage.invalidate();
    if(this.pending)this.cpu();
  }
  fail(){
    this.stop();
    this.stage.invalidate();
    this.status.textContent='Live Path Tracing, Refinement Unavailable';
  }
  makeWorker(){
    const worker=new Worker(new URL('./path-worker.js?v=mv50',import.meta.url),{type:'module'});
    this.workers.push(worker);
    worker.onerror=()=>{if(this.workers.includes(worker))this.fail();};
    worker.onmessage=({data})=>{
      if(!this.workers.includes(worker))return;
      if(data.tree){
        // Camera changes never invalidate the acceleration data. A change
        // of geometry disposes the entire worker and its scene instead.
        try{this.gpu=new GpuTrace(this.stage,data);this.refine();}
        catch{this.fallback();}
      } else if(this.pending && data.revision===this.pending.revision){
        this.receive(data);
      }
    };
    return worker;
  }
  cpu(){
    this.stage.host.dataset.refine='worker';
    this.status.textContent='Refining Lighting…';
    const {width,height}=this.pending;
    this.frame=new ImageData(width,height);
    this.received=0;
    const lanes=Math.min(height,this.workers.length);
    for(let lane=0;lane<lanes;lane++){
      this.workers[lane].postMessage({...this.pending,lane,lanes,limit:cpuSamples});
    }
  }
  receive({lane,pixels,sample}){
    const {canvas,frame,workers}=this;
    const stride=4*frame.width;
    const lanes=Math.min(frame.height,workers.length);
    for(let i=0,y=lane;i<pixels.length;i+=stride,y+=lanes){
      frame.data.set(pixels.subarray(i,i+stride),y*stride);
    }
    // All scanlines must belong to the same view and sample count.
    if(++this.received<lanes)return;
    this.received=0;
    if(canvas.width!==frame.width)canvas.width=frame.width;
    if(canvas.height!==frame.height)canvas.height=frame.height;
    canvas.getContext('2d').putImageData(frame,0,0);
    if(!canvas.isConnected)this.stage.host.append(canvas);
    this.progress(sample,cpuSamples);
    if(sample===cpuSamples){this.frame=null;return;}
    for(const worker of workers)worker.postMessage({revision:this.revision,next:true});
  }
  render(rect,width,height,background){
    const {stage}=this,camera=stage.camera;
    // Convert the stage colour back through the display curve. Background
    // rays must match the surrounding CSS even when switching themes.
    const backdrop=new THREE.Color(background).toArray().map(c=>c/(1-.22*c));
    this.pending={rect,width,height,backdrop,aspect:camera.aspect,
      fov:camera.fov,seed:viewSeed(rect),revision:++this.revision};
    try {
      if(!this.workers.length) {
        this.fast=!this.slowDriver && stage.host.dataset.trace==='webgl' && !!stage.renderer.getContext().getExtension('EXT_color_buffer_float');
        const [snapshotData,buffers]=snapshot(this.root);
        const scene={...snapshotData,gpu:this.fast,revision:this.revision};
        // Keep a single hierarchy on the GPU path. Bound the copies used by
        // the CPU fallback on phones and leave capacity for interaction.
        const cores=navigator.hardwareConcurrency || 2;
        const count=this.fast ? 1 : Math.min(cores<=2 ? 1 : cores-1,(navigator.deviceMemory||4)<4 ? 2 : 4);
        for(let i=1;i<count;i++)this.makeWorker().postMessage(scene);
        this.makeWorker().postMessage(scene,buffers);
      }
      if(this.fast)this.refine();
      else this.cpu();
    }catch{this.fail();}
  }
}
