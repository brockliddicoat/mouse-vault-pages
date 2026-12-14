// Snapshot only the source scene. The viewer adds movable child meshes later.
// Visibility, clipping, zoom and per-part transforms never enter this export.
import { Vector3, Box3 } from '../../vendor/three.module.js';

export function originalMeshes(root) {
  root.updateMatrixWorld(true);
  const sources = [];
  root.traverse(mesh => {
    if (mesh.isMesh) sources.push({ geometry: mesh.geometry, matrix: mesh.matrixWorld.clone() });
  });
  return sources;
}

export async function wholeSTL(model, sources, progress = () => {}) {
  if (!sources?.length) {
    const { loadGLB } = await import('./model-file.js');
    sources = originalMeshes((await loadGLB(model)).scene);
  }
  const bounds = new Box3(), point = new Vector3();
  let count = 0;
  for (const { geometry, matrix } of sources) {
    const p = geometry.getAttribute('position');
    for (let i = 0; i < p.count; ++i) bounds.expandByPoint(point.fromBufferAttribute(p, i).applyMatrix4(matrix));
    count += (geometry.index?.count ?? p.count) / 3;
  }
  if (!count || count !== model.triangles) throw new Error('Incomplete model. Reload before downloading.');
  const sign = model.up === '-y' ? -1 : 1;
  const heightAxis = model.zUp ? 'z' : 'y';
  const lengthAxis = model.zUp ? 'y' : 'z';
  const floor = sign < 0 ? bounds.max[heightAxis] : bounds.min[heightAxis];
  const scale = model.lengthMm / (bounds.max[lengthAxis] - bounds.min[lengthAxis]);
  if (!(scale > 0 && Number.isFinite(scale))) throw new Error('Invalid model dimensions.');
  const header = new Uint8Array(84);
  header.set(new TextEncoder().encode('Mouse Vault | mm | Z up | ' + model.id).subarray(0, 80));
  new DataView(header.buffer).setUint32(80, count, true);
  const chunks = [header];
  const a = new Vector3(), b = new Vector3(), c = new Vector3();
  const normal = new Vector3(), edge = new Vector3();
  let written = 0, start = performance.now();
  for (const { geometry, matrix } of sources) {
    const p = geometry.getAttribute('position'), idx = geometry.index;
    const flip = matrix.determinant() < 0;
    const read = (v, i) => {
      v.fromBufferAttribute(p, idx ? idx.getX(i) : i).applyMatrix4(matrix);
      const y = model.zUp ? v.y : -v.z;
      v.set(v.x, y * sign, (v[heightAxis] - floor) * sign).multiplyScalar(scale);
    };
    const total = (idx?.count ?? p.count) / 3;
    for (let first = 0; first < total; first += 16384) {
      const last = Math.min(total, first + 16384);
      const view = new DataView(new ArrayBuffer(50 * (last - first)));
      let offset = 0;
      const write = v => {
        view.setFloat32(offset, v.x, true);
        view.setFloat32(offset + 4, v.y, true);
        view.setFloat32(offset + 8, v.z, true);
        offset += 12;
      };
      for (let f = first; f < last; f++) {
        read(a, 3*f); read(b, 3*f + (flip ? 2 : 1)); read(c, 3*f + (flip ? 1 : 2));
        normal.subVectors(b, a).cross(edge.subVectors(c, a)).normalize();
        if (!Number.isFinite(normal.lengthSq())) throw new Error('Invalid vertex in this file.');
        write(normal); write(a); write(b); write(c);
        offset += 2; // zero attribute bytes
      }
      chunks.push(new Blob([view.buffer]));
      written += last - first;
      if (performance.now() - start > 30) {
        progress(written / count);
        await new Promise(resolve => setTimeout(resolve, 0));
        start = performance.now();
      }
    }
  }
  return new Blob(chunks, { type: 'model/stl' });
}
