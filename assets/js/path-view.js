import { viewSeed } from './sampling.js?v=mv49';
import { GpuTrace } from './gpu-trace.js?v=mv49';
import { THREE } from './stage.js?v=mv49';

// Snapshot just the visible triangles. Transfer copies so playback and the
// original download buffers remain usable while the worker refines this view.
function snapshot(root) {
  const meshes = [], buffers = [];
  root.updateMatrixWorld(true);
  root.traverseVisible(obj => {
    if (!obj.isMesh || !obj.material.visible || obj.material.transparent) return;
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
  return [{meshes},buffers];
}

export class PathView {
  constructor(stage, root) {
    this.stage = stage;
    this.root = root;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'path-view';
    this.canvas.setAttribute('aria-hidden','true');
    this.revision=0;
    this.queue = () => {
      const view = [stage.canvas.width,stage.canvas.height,...stage.camera.matrixWorld.elements].join(',');
      if (this.view === view) {
        this.gpu?.present();
        return;
      }
      this.cancel();
      this.view=view;
      this.status.textContent='Live Path Tracing';
      this.timer=setTimeout(()=>this.render(),150);
    };
  }
  start() {
    this.stop();
    this.stage.onFrame.add(this.queue);
  }
  stop() {
    this.stage.onFrame.delete(this.queue);
    this.view=null;
    this.cancel();
    this.worker?.terminate();
    this.worker=null;
    this.gpu?.dispose();
    this.gpu=null;
  }
  cancel() {
    clearTimeout(this.timer);
    cancelAnimationFrame(this.animation);
    this.gpu?.cancel();
    this.pending=null;
    this.revision++;
    this.worker?.postMessage({revision:this.revision});
    this.canvas.remove();
    this.stage.host.removeAttribute('data-refine');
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
        if(gpu.draw()) {
          this.status.textContent=gpu.sample===32 ? 'Path Traced, 32 Samples' : 'Refining on GPU…';
        }
      } catch { failed=true; }
      finally { debug.onShaderError=error; }
      if(failed){ this.fallback();return; }
      if(gpu.sample<32) this.animation=requestAnimationFrame(tick);
    };
    this.animation=requestAnimationFrame(tick);
  }
  fallback(){
    this.gpu?.dispose();
    this.gpu=null;
    this.fast=false;
    this.slowDriver=true;
    this.stage.invalidate();
    if(this.pending)this.cpu();
  }
  cpu(){
    this.stage.host.dataset.refine='worker';
    this.status.textContent='Refining Lighting…';
    this.worker.postMessage({...this.pending,width:Math.min(this.pending.width,880)});
  }
  render(){
    const {stage,canvas}=this, camera=stage.camera;
    const style=getComputedStyle(stage.host);
    const rect=camera.matrixWorld.toArray();
    this.pending={rect,focus:camera.position.distanceTo(stage.controls.target),aspect:camera.aspect,
      fov:camera.fov,seed:viewSeed(rect),revision:++this.revision,
      width:Math.min(1350,stage.canvas.width,Math.round(Math.sqrt(1000000*camera.aspect))),
      dark:style.colorScheme==='dark' || style.backgroundColor.match(/\d+/)?.[0]<100};
    if(!this.worker) {
      const failed=()=>{
        this.stop();
        this.status.textContent='Live Path Tracing, Refinement Unavailable';
      };
      try {
        const worker=this.worker=new Worker(new URL('./path-worker.js?v=mv49', import.meta.url),{type:'module'});
        worker.onerror=()=>{if(this.worker===worker) failed();};
        worker.onmessage=({data})=>{
          if(this.worker!==worker)return;
          if(data.tree){
            try { this.gpu=new GpuTrace(stage,data);this.refine(); }
            catch { this.fallback(); }
            return;
          }
          if(data.revision!==this.revision)return;
          const {pixels,w,h,sample,done}=data;
          if(canvas.width!==w || canvas.height!==h){canvas.width=w;canvas.height=h;}
          canvas.getContext('2d').putImageData(new ImageData(pixels,w,h),0,0);
          if(!canvas.isConnected)stage.host.append(canvas);
          this.status.textContent=done ? 'Path Traced, '+sample+' Samples' : 'Refining Lighting…';
        };
        this.fast=!this.slowDriver && stage.host.dataset.trace==='webgl' && !!stage.renderer.getContext().getExtension('EXT_color_buffer_float');
        const [{meshes},buffers]=snapshot(this.root);
        worker.postMessage({meshes,gpu:this.fast,revision:this.revision},buffers);
      } catch { failed();return; }
    }
    if(this.fast)this.refine();
    else this.cpu();
  }
}
