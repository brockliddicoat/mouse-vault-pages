import { url } from './data.js';
import { GLTFLoader } from '../../vendor/GLTFLoader.js';
import { DRACOLoader } from '../../vendor/DRACOLoader.js';

// The Pages build stores some binaries in gzip files. Check the magic bytes
// because hosts may also apply Content-Encoding before fetch returns.
export async function modelBytes(model, progress = () => {}) {
  const source = new URL(url(model.url));
  if (model.assetRevision) source.searchParams.set('v', model.assetRevision.slice(0, 16));
  const res = await fetch(source);
  if (!res.ok) throw new Error('Model unavailable (' + res.status + ')');
  const total = Number(res.headers.get('content-length')) || model.storageBytes || model.bytes;
  let body = res.body;
  if (body && total) {
    let read = 0;
    body = body.pipeThrough(new TransformStream({
      transform(chunk, controller) {
        read += chunk.length;
        progress(Math.min(.85, .85 * read / total));
        controller.enqueue(chunk);
      },
    }));
  }
  let data = await (body ? new Response(body) : res).arrayBuffer();
  const bytes = new Uint8Array(data);
  if (bytes[0] === 31 && bytes[1] === 139) {
    const stream = new Blob([data]).stream().pipeThrough(new DecompressionStream('gzip'));
    data = await new Response(stream).arrayBuffer();
  }
  if (model.assetRevision && globalThis.crypto?.subtle) {
    const digest = new Uint8Array(await crypto.subtle.digest('SHA-256', data));
    const hash = Array.from(digest, n => n.toString(16).padStart(2, '0')).join('');
    if (hash !== model.assetRevision) throw new Error('Model version mismatch. Reload the page.');
  }
  return data;
}

export async function loadGLB(model, progress) {
  const draco = new DRACOLoader();
  draco.setDecoderPath(url('vendor/draco/'));
  draco.setDecoderConfig({ type: 'wasm' });
  draco.setWorkerLimit(1);
  try {
    return await new GLTFLoader().setDRACOLoader(draco).parseAsync(await modelBytes(model, progress), url('.'));
  } finally {
    draco.dispose();
  }
}
