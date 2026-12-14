// Use the same geometry, camera, controls and cut plane on devices without WebGL 2.
// Rasterize only on demand. Limit pixel and texture memory independently of mesh detail.
import { Matrix3, Matrix4, Plane, FrontSide } from '../../vendor/three.module.js';

import { caustic } from './optics.js?v=mv51';
import { coat } from './finishes.js?v=mv51';
const stride = 8;
const finish={};

export class CanvasView {
  constructor(canvas) {
    this.canvas = canvas;
    this.context = canvas.getContext('2d');
    this.textures = new WeakMap();
    this.vertices = new Float32Array(0);
  }

  setSize(w, h) {
    const scale = Math.min(window.devicePixelRatio || 1, 2);
    const width = Math.max(1, Math.round(w * scale)), height = Math.max(1, Math.round(h * scale));
    if (this.frame && width === this.canvas.width && height === this.canvas.height) return;
    this.canvas.width = width;
    this.canvas.height = height;
    this.frame = this.context.createImageData(width, height);
    this.depth = new Float32Array(width * height);
  }

  texture(map) {
    if (!map?.image) return null;
    if (!this.textures.has(map)) {
      const image = map.image, canvas = document.createElement('canvas');
      const scale = Math.min(1, 2048 / Math.max(image.width, image.height));
      canvas.width = Math.max(1, Math.round(image.width * scale));
      canvas.height = Math.max(1, Math.round(image.height * scale));
      const ctx = canvas.getContext('2d');
      ctx.drawImage(image, 0, 0, canvas.width, canvas.height);
      this.textures.set(map, ctx.getImageData(0, 0, canvas.width, canvas.height));
    }
    return this.textures.get(map);
  }

  render(scene, camera) {
    scene.updateMatrixWorld();
    camera.updateMatrixWorld();
    this.depth.fill(0);
    this.frame.data.fill(0);
    // Draw the glass once, after all opaque parts. The ram and gauge
    // must occlude it even when seen through the back of the machine.
    let glass=null;
    const opaque=[];
    scene.traverseVisible(mesh => {
      if (!mesh.isMesh || mesh.userData.groundShadow) return;
      if(mesh.userData.cutaway)glass=mesh;
      else opaque.push(mesh);
    });
    this.glassBottom=glass ? glass.matrixWorld.elements[13]-4 : -Infinity;
    if(glass)opaque.push(glass);
    for(const mesh of opaque) {
      this.glass=mesh===glass;
      this.world=mesh.matrixWorld.elements;
      const geometry = mesh.geometry;
      if (!geometry.attributes.position?.count) continue;
      const materials = Array.isArray(mesh.material) ? mesh.material : [mesh.material];
      this.project(mesh, camera, materials[0]?.clippingPlanes?.[0]);
      if (Array.isArray(mesh.material)) {
        for (const group of geometry.groups) this.draw(geometry, materials[group.materialIndex], group.start, group.count);
      } else {
        const {start, count} = geometry.drawRange;
        const available = (geometry.index?.count ?? geometry.attributes.position.count) - start;
        this.draw(geometry, mesh.material, start, Math.min(count, available));
      }
    }
    this.context.putImageData(this.frame, 0, 0);
  }

  project(mesh, camera, section) {
    const {position, normal, uv, restPoint} = mesh.geometry.attributes;
    if (this.vertices.length < position.count * stride) this.vertices = new Float32Array(position.count * stride);
    const vertices = this.vertices, {width, height} = this.frame;
    const modelView = new Matrix4().multiplyMatrices(camera.matrixWorldInverse, mesh.matrixWorld);
    const m = new Matrix4().multiplyMatrices(camera.projectionMatrix, modelView).elements;
    const n = new Matrix3().getNormalMatrix(modelView).elements;
    const clip = section && new Plane().copy(section).applyMatrix4(mesh.matrixWorld.clone().invert());
    for (let i = 0, k = 0; i < position.count; i++, k += stride) {
      const x = position.getX(i), y = position.getY(i), z = position.getZ(i);
      const w = m[3]*x + m[7]*y + m[11]*z + m[15];
      const q = w >= camera.near && w <= camera.far ? 1 / w : 0;
      vertices[k] = (1 + (m[0]*x + m[4]*y + m[8]*z + m[12])*q) * width / 2;
      vertices[k+1] = (1 - (m[1]*x + m[5]*y + m[9]*z + m[13])*q) * height / 2;
      vertices[k+2] = q;
      let shade = 1;
      vertices[k+7]=0;
      if (normal) {
        const a = normal.getX(i), b = normal.getY(i), c = normal.getZ(i);
        const nx = n[0]*a+n[3]*b+n[6]*c, ny = n[1]*a+n[4]*b+n[7]*c, nz = n[2]*a+n[5]*b+n[8]*c;
        const inv = (nz < 0 ? -1 : 1) / (Math.sqrt(nx*nx + ny*ny + nz*nz) || 1);
        const diffuse = Math.max(0, (-.38*nx + .71*ny + .59*nz)*inv);
        shade = .39 + .56*diffuse + .078*nz*inv;
        if(this.glass)vertices[k+7]=q*Math.max(0,nz*inv);
        else if(restPoint){
          const half=Math.max(0,(-.212*nx+.398*ny+.892*nz)*inv);
          const edge=Math.max(0,1-nz*inv);
          const strip=Math.max(0,1-Math.abs(Math.abs(nx*inv)-.54)*8)*Math.max(0,ny*inv+.4);
          vertices[k+7]=q*(32*Math.pow(half,48)+52*edge**3+23*strip);
        }
      }
      // Store attributes divided by camera depth for perspective-correct interpolation.
      vertices[k+3] = shade * q;
      vertices[k+4] = clip ? (clip.normal.x*x + clip.normal.y*y + clip.normal.z*z + clip.constant)*q : 0;
      vertices[k+5] = uv ? uv.getX(i)*q : 0;
      vertices[k+6] = uv ? uv.getY(i)*q : 0;
    }
  }

  draw(geometry, material, start, count) {
    if (!material?.visible) return;
    const {width, height, data} = this.frame, depth = this.depth, v = this.vertices;
    const index = geometry.index?.array, tex = this.texture(material.map);
    const rest=geometry.attributes.restPoint?.array,ids=geometry.attributes.finishId?.array;
    const positions=geometry.attributes.position.array, world=this.world;
    const receives=Number.isFinite(this.glassBottom) && (ids || material.userData.finish===14);
    const colors = material.vertexColors && geometry.attributes.color?.array;
    const color = material.color.getHex(), r = color >> 16, g = color >> 8 & 255, b = color & 255;
    for (let i = start; i + 2 < start + count; i += 3) {
      const a0 = (index ? index[i] : i)*stride, a1 = (index ? index[i+1] : i+1)*stride, a2 = (index ? index[i+2] : i+2)*stride;
      if (!v[a0+2] || !v[a1+2] || !v[a2+2]) continue;
      if (v[a0+4] < 0 && v[a1+4] < 0 && v[a2+4] < 0) continue;
      const x0 = v[a0], x1 = v[a1], x2 = v[a2], y0 = v[a0+1], y1 = v[a1+1], y2 = v[a2+1];
      const area = (x1-x0)*(y2-y0) - (y1-y0)*(x2-x0);
      if (!area || (material.side === FrontSide && area > 0)) continue;
      const left = Math.max(0, Math.ceil(Math.min(x0,x1,x2)-.5));
      const right = Math.min(width-1, Math.floor(Math.max(x0,x1,x2)-.5));
      const top = Math.max(0, Math.ceil(Math.min(y0,y1,y2)-.5));
      const bottom = Math.min(height-1, Math.floor(Math.max(y0,y1,y2)-.5));
      if (right < left || bottom < top) continue;
      const dx1 = (y2-y0)/area, dy1 = (x0-x2)/area, dx2 = (y0-y1)/area, dy2 = (x1-x0)/area;
      for (let y = top; y <= bottom; y++) {
        let l1 = (left+.5-x0)*dx1 + (y+.5-y0)*dy1, l2 = (left+.5-x0)*dx2 + (y+.5-y0)*dy2;
        for (let x = left; x <= right; x++, l1 += dx1, l2 += dx2) {
          const l0 = 1-l1-l2;
          if (l0 < -1e-7 || l1 < -1e-7 || l2 < -1e-7) continue;
          const p = y*width+x, q = l0*v[a0+2] + l1*v[a1+2] + l2*v[a2+2];
          if (q <= depth[p] || l0*v[a0+4]+l1*v[a1+4]+l2*v[a2+4] < 0) continue;
          if (material.depthWrite !== false) depth[p] = q;
          let shade = (l0*v[a0+3] + l1*v[a1+3] + l2*v[a2+3])/q;
          let red = r, green = g, blue = b, opacity=material.opacity;
          if(this.glass){
            const cosine=(l0*v[a0+7]+l1*v[a1+7]+l2*v[a2+7])/q;
            const f=.041+.959*(1-cosine)**5;
            opacity=Math.min(.94,.035+2*f/(1+f));
          }else if(receives){
            const i=3*a0/stride,j=3*a1/stride,k=3*a2/stride;
            const a=l0*v[a0+2]/q,b=l1*v[a1+2]/q,c=l2*v[a2+2]/q;
            const px=a*positions[i]+b*positions[j]+c*positions[k];
            const py=a*positions[i+1]+b*positions[j+1]+c*positions[k+1];
            const pz=a*positions[i+2]+b*positions[j+2]+c*positions[k+2];
            const u=world[0]*px+world[4]*py+world[8]*pz+world[12];
            const h=world[1]*px+world[5]*py+world[9]*pz+world[13];
            const w=world[2]*px+world[6]*py+world[10]*pz+world[14];
            shade*=Math.sqrt(.35+.65*caustic(u,w,this.glassBottom-h));
          }
          if (colors) {
            const u = 3*a0/stride, v1 = 3*a1/stride, w = 3*a2/stride;
            red *= Math.sqrt(l0*colors[u]+l1*colors[v1]+l2*colors[w]);
            green *= Math.sqrt(l0*colors[u+1]+l1*colors[v1+1]+l2*colors[w+1]);
            blue *= Math.sqrt(l0*colors[u+2]+l1*colors[v1+2]+l2*colors[w+2]);
          }
          if (rest && !this.glass && material.userData.finish!==undefined) {
            const i=a0/stride, j=a1/stride, k=a2/stride;
            const id=ids ? Math.round(l0*ids[i]+l1*ids[j]+l2*ids[k]) : material.userData.finish;
            if (id>=0) {
              const a=l0*v[a0+2]/q,b0=l1*v[a1+2]/q,c=l2*v[a2+2]/q;
              finish.r=(red/255)**2;finish.g=(green/255)**2;finish.b=(blue/255)**2;
              finish.rough=material.roughness;finish.metal=material.metalness;
              coat(finish,id,rest[i*3]*a+rest[j*3]*b0+rest[k*3]*c,
                rest[i*3+1]*a+rest[j*3+1]*b0+rest[k*3+1]*c,
                rest[i*3+2]*a+rest[j*3+2]*b0+rest[k*3+2]*c);
              const spec=(l0*v[a0+7]+l1*v[a1+7]+l2*v[a2+7])/q*(1.5-finish.rough+finish.metal);
              red=255*Math.sqrt(finish.r)+spec;
              green=255*Math.sqrt(finish.g)+spec;
              blue=255*Math.sqrt(finish.b)+spec;
            }
          }
          if (tex) {
            const u = (l0*v[a0+5]+l1*v[a1+5]+l2*v[a2+5])/q;
            const t = (l0*v[a0+6]+l1*v[a1+6]+l2*v[a2+6])/q;
            const pixel = 4*(Math.floor((t-Math.floor(t))*tex.height)*tex.width + Math.floor((u-Math.floor(u))*tex.width));
            red = tex.data[pixel];
            green = tex.data[pixel+1];
            blue = tex.data[pixel+2];
          }
          if (material.transparent && opacity < 1 && data[4*p+3]) {
            data[4*p] += (red*shade-data[4*p])*opacity;
            data[4*p+1] += (green*shade-data[4*p+1])*opacity;
            data[4*p+2] += (blue*shade-data[4*p+2])*opacity;
            continue;
          }
          data[4*p] = red*shade;
          data[4*p+1] = green*shade;
          data[4*p+2] = blue*shade;
          data[4*p+3] = material.transparent ? opacity*255 : 255;
        }
      }
    }
  }
}
