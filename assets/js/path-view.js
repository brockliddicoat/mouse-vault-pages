import { THREE } from './stage.js?v=mv47';

// Snapshot just the visible triangles. Transfer copies so playback and the
// original download buffers remain usable while the worker refines this view.
function snapshot(root, camera, target) {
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
    meshes.push({p,n,c,index,base:mat.color.toArray(),metal:mat.metalness,rough:mat.roughness});
    for (const a of [p,n,c,index]) if (a) buffers.push(a.buffer);
  });
  const rect = camera.matrixWorld.toArray();
  return [{meshes, rect, focus:camera.position.distanceTo(target), fov:camera.fov, aspect:camera.aspect},buffers];
}

export class PathView {
  constructor(stage, root) {
    this.stage = stage;
    this.root = root;
    this.canvas = document.createElement('canvas');
    this.canvas.className = 'path-view';
    this.canvas.setAttribute('aria-hidden','true');
    this.queue = () => {
      const view = [stage.canvas.width,stage.canvas.height,...stage.camera.matrixWorld.elements].join(',');
      if (this.view === view) return;
      this.cancel();
      this.view = view;
      this.status.textContent = 'Live Path Tracing';
      this.timer = setTimeout(() => this.render(),250);
    };
  }
  start() {
    this.view = null;
    this.stage.onFrame.add(this.queue);
  }
  stop() {
    this.view = null;
    this.stage.onFrame.delete(this.queue);
    this.cancel();
  }
  cancel() {
    clearTimeout(this.timer);
    this.worker?.terminate();
    this.worker = null;
    this.canvas.remove();
  }
  render() {
    const {stage,canvas} = this;
    let worker;
    const failed = () => {
      if (this.worker !== worker) return;
      this.stop();
      this.status.textContent = 'Live Path Tracing, Refinement Unavailable';
    };
    try {
      worker = this.worker = new Worker(new URL('./path-worker.js?v=mv47', import.meta.url));
      worker.onmessage = ({data}) => {
        if (this.worker !== worker) return;
        const {pixels,w,h,sample,done} = data;
        if (canvas.width !== w || canvas.height !== h) { canvas.width = w; canvas.height = h; }
        canvas.getContext('2d').putImageData(new ImageData(pixels,w,h),0,0);
        if (!canvas.isConnected) stage.host.append(canvas);
        this.status.textContent = done ? 'Path Traced, '+sample+' Samples' : 'Refining Lighting…';
        if (done) worker.terminate();
      };
      worker.onerror = failed;
      const [data, buffers] = snapshot(this.root,stage.camera,stage.controls.target);
      data.width = Math.min(980, stage.canvas.width, Math.round(Math.sqrt(720000*data.aspect)));
      data.dark = getComputedStyle(stage.host).colorScheme === 'dark' ||
        getComputedStyle(stage.host).backgroundColor.match(/\d+/)?.[0] < 100;
      worker.postMessage(data,buffers);
    } catch { failed(); }
  }
}
