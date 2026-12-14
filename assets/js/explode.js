// Lay out the original part bounds in the current view. Offsets are translations
// in the camera plane, so every vertex retains its depth as the slider moves.
import { Vector3 } from '../../vendor/three.module.js';

const GAP = 2.4; // mm in the plane through the orbit target
const radius = (size, axis) =>
  .5 * (size.x * Math.abs(axis.x) + size.y * Math.abs(axis.y) + size.z * Math.abs(axis.z));

// Bound both perspective projection and the parallel projection approached when
// zooming out. These monotonic functions also tell us how far to move a part
// until its near/far silhouettes both clear a neighbour.
function interval(r, near, far) {
  return {
    min: x => (x - r) * (x < r ? near : far),
    max: x => (x + r) * (x > -r ? near : far),
    after: edge => edge / (edge < 0 ? near : far) + r,
    before: edge => edge / (edge > 0 ? near : far) - r,
  };
}

function place(item, placed, aspect) {
  const { u, v, goalX, goalY } = item;
  const xs = [goalX];
  for (const p of placed) xs.push(u.after(p.right + GAP), u.before(p.left - GAP));
  let best = Infinity, point;
  const consider = (x, y) => {
    const cost = ((x - goalX) / aspect) ** 2 + (y - goalY) ** 2;
    if (cost < best) { best = cost; point = { x, y }; }
  };
  for (const x of xs) {
    if (((x - goalX) / aspect) ** 2 >= best) continue;
    const left = u.min(x) - GAP + 1e-7, right = u.max(x) + GAP - 1e-7;
    let above = goalY, below = goalY;
    // Rectangles are sorted by their lower edge. Sweep forbidden intervals
    // of centre heights once, then consider either side of the nearest gap.
    let low = Infinity, high = -Infinity;
    for (const p of placed) {
      if (left >= p.right || right <= p.left) continue;
      const from = v.before(p.bottom - GAP), to = v.after(p.top + GAP);
      if (from > high) {
        if (low <= goalY && high >= goalY) break;
        low = from;
      }
      high = Math.max(high, to);
    }
    if (low <= goalY && high >= goalY) { above = high; below = low; }
    consider(x, above);
    consider(x, below);
  }
  const { x, y } = point;
  placed.push({ left: u.min(x), right: u.max(x), bottom: v.min(y), top: v.max(y) });
  placed.sort((a, b) => a.bottom - b.bottom);
  return point;
}

export function planExplosion(parts, camera, target) {
  const axis = camera.position.clone().sub(target);
  const distance = Math.max(axis.length(), 1);
  axis.normalize();
  const right = new Vector3().crossVectors(camera.up, axis).normalize();
  const up = new Vector3().crossVectors(axis, right);
  const aspect = Math.min(1.65, Math.max(.65, camera.aspect || 1));
  const placed = [];
  const offsets = new Map();
  const items = parts.map(part => {
    const size = part.box.getSize(new Vector3());
    const centre = part.box.getCenter(new Vector3()).sub(target);
    const x = centre.dot(right), y = centre.dot(up), depth = centre.dot(axis);
    const extent = radius(size, axis);
    const near = distance / Math.max(distance * .35, Math.min(distance, distance - depth - extent));
    const far = distance / Math.max(distance, distance - depth + extent);
    const w = radius(size, right), h = radius(size, up);
    const board = part.role === 'pcb' || part.role === 'pcb_assembly';
    const level = part.name === 'Top shell' ? 1 : part.name === 'Bottom shell' ? -1 : 0;
    return { part, x, y, u: interval(w, near, far), v: interval(h, near, far),
      area: w * h, board, goalX: board ? 0 : x * 1.65, goalY: board ? 0 : level ? level * h : y * 1.8 };
  });
  // Anchor the board, then reserve space for the largest housings. Screws and
  // smaller components fill gaps near their original positions.
  items.sort((a,b) => Number(b.board) - Number(a.board) || b.area - a.area);
  for (const item of items) {
    const { x, y } = place(item, placed, aspect);
    offsets.set(item.part, right.clone().multiplyScalar(x - item.x).addScaledVector(up, y - item.y));
  }
  return offsets;
}
