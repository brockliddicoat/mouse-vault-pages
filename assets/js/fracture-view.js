import { THREE } from './stage.js?v=mv50';

// Project the solver's exposed faces, including ones behind a button or tool.
// The overlay and trails use world coordinates from this frame, at real scale.
export class FractureView {
  constructor(stage) {
    this.stage=stage;
    this.canvas=document.createElement('canvas');
    this.canvas.className='fracture-layer';
    this.canvas.setAttribute('aria-hidden','true');
    this.context=this.canvas.getContext('2d');
    this.matrix=new THREE.Matrix4();
    this.screen=new Float32Array(0);
    this.projected=new Uint8Array(0);
  }

  hide() { this.canvas.remove(); }

  draw(model,frame) {
    const {camera,host} = this.stage;
    const {point,cracks,pieces,tracks} = model;
    if (!point || !cracks.length && !pieces.length) { this.hide(); return; }
    const canvas=this.canvas, ctx=this.context;
    const ratio=Math.min(1.5,devicePixelRatio || 1);
    const width=host.clientWidth,height=host.clientHeight;
    if (canvas.width!==Math.round(width*ratio) || canvas.height!==Math.round(height*ratio)) {
      canvas.width=Math.round(width*ratio); canvas.height=Math.round(height*ratio);
    }
    if (!canvas.isConnected) host.append(canvas);
    ctx.setTransform(ratio,0,0,ratio,0,0);
    ctx.clearRect(0,0,width,height);
    const m=this.matrix.copy(camera.projectionMatrix).multiply(camera.matrixWorldInverse).multiply(model.group.matrixWorld).elements;
    if (this.screen.length<point.length/3*2) {
      this.screen=new Float32Array(point.length/3*2);
      this.projected=new Uint8Array(point.length/3);
    }
    const xy=this.screen, ready=this.projected;
    ready.fill(0);
    function project(i) {
      if (ready[i]) return ready[i]===1;
      const x=point[3*i],y=point[3*i+1],z=point[3*i+2];
      const w=m[3]*x+m[7]*y+m[11]*z+m[15];
      if (w<=camera.near || w>camera.far) {ready[i]=2;return false;}
      xy[2*i]=(1+(m[0]*x+m[4]*y+m[8]*z+m[12])/w)*width/2;
      xy[2*i+1]=(1-(m[1]*x+m[5]*y+m[9]*z+m[13])/w)*height/2;
      ready[i]=1;
      return true;
    }
    function silhouette(indices,colour) {
      ctx.beginPath();
      for(let j=0;j<indices.length;j+=3) {
        const a=indices[j],b=indices[j+1],c=indices[j+2];
        if (!project(a) || !project(b) || !project(c)) continue;
        const x=xy[a*2],y=xy[a*2+1];
        const u=xy[b*2],v=xy[b*2+1],s=xy[c*2],t=xy[c*2+1];
        ctx.moveTo(x,y);
        if ((u-x)*(t-y)>(s-x)*(v-y)) {ctx.lineTo(u,v);ctx.lineTo(s,t);}
        else {ctx.lineTo(s,t);ctx.lineTo(u,v);}
        ctx.closePath();
      }
      ctx.fillStyle=colour;
      ctx.fill();
    }
    silhouette(cracks,'rgba(255,86,34,.56)');
    silhouette(pieces,'rgba(255,187,20,.48)');
    // Show only recorded centroids and stop a trace when its faces disappear.
    const coord=new THREE.Vector3();
    for (const piece of tracks) {
      if (!piece.visible) continue;
      ctx.beginPath();
      let pen=false;
      for (let j=Math.max(piece.first,frame-14);j<=frame;j++) {
        coord.fromArray(piece.path[j]).applyMatrix4(this.matrix);
        if (coord.z < -1 || coord.z > 1) {pen=false;continue;}
        const x=(coord.x+1)*width/2,y=(1-coord.y)*height/2;
        if (!pen) ctx.moveTo(x,y);else ctx.lineTo(x,y);
        pen=true;
      }
      ctx.lineCap='round';
      ctx.lineWidth=3.75; ctx.strokeStyle='rgba(0,0,0,.36)';ctx.stroke();
      ctx.lineWidth=1.8; ctx.strokeStyle='#ffcf54';ctx.stroke();
    }
  }
}
