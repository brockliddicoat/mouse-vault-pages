// Pure geometry helpers: split a triangle mesh into its separate pieces.
// "Piece" = triangles joined through vertices at exactly the same position — the same
// rule the vault's own inventories use ("exact-position connected bodies"). Nothing is
// welded by tolerance, repaired or invented.

/**
 * Canonical vertex per position: canon[i] is the lowest-index vertex with exactly the same xyz.
 * @param {{count:number, getX:Function, getY:Function, getZ:Function, array?:ArrayLike<number>, itemSize?:number, isInterleavedBufferAttribute?:boolean}} position
 * @returns {Int32Array}
 */
export function weldByPosition(position) {
  const count = position.count;
  // Compare bit patterns of float32 values: exact and fast. Integer (quantised) positions convert exactly.
  const floats = new Float32Array(count * 3);
  if (!position.isInterleavedBufferAttribute && position.itemSize === 3 && position.array && position.array.length >= count * 3) {
    floats.set(position.array.length === count * 3 ? position.array : position.array.subarray(0, count * 3));
  } else {
    for (let i = 0; i < count; i++) {
      floats[3 * i] = position.getX(i);
      floats[3 * i + 1] = position.getY(i);
      floats[3 * i + 2] = position.getZ(i);
    }
  }
  const bits = new Uint32Array(floats.buffer);
  for (let i = 0; i < bits.length; i++) if (bits[i] === 0x80000000) bits[i] = 0; // -0 equals +0

  let size = 1024;
  while (size < count * 2) size *= 2;
  const mask = size - 1;
  const table = new Int32Array(size).fill(-1);
  const canon = new Int32Array(count);
  for (let i = 0; i < count; i++) {
    const x = bits[3 * i], y = bits[3 * i + 1], z = bits[3 * i + 2];
    let slot = (Math.imul(x, 0x9e3779b1) ^ Math.imul(y, 0x85ebca77) ^ Math.imul(z, 0xc2b2ae3d)) >>> 0;
    slot = (slot ^ (slot >>> 15)) & mask;
    for (;;) {
      const other = table[slot];
      if (other < 0) { table[slot] = i; canon[i] = i; break; }
      if (bits[3 * other] === x && bits[3 * other + 1] === y && bits[3 * other + 2] === z) { canon[i] = other; break; }
      slot = (slot + 1) & mask;
    }
  }
  return canon;
}

/**
 * Label the connected pieces among the faces that nobody owns yet.
 * @param {ArrayLike<number>} index  triangle corner indices (3 per face)
 * @param {Int32Array} owner         owner[f] >= 0 means the face already belongs to a named part; -1 = free
 * @param {Int32Array} canon         from weldByPosition
 * @returns {{label:Int32Array, sizes:number[]}} label[f] = piece number for free faces, -1 otherwise
 */
export function splitIslands(index, owner, canon) {
  const faceCount = owner.length;
  const parent = new Int32Array(faceCount);
  for (let f = 0; f < faceCount; f++) parent[f] = f;
  const find = (x) => {
    while (parent[x] !== x) { parent[x] = parent[parent[x]]; x = parent[x]; }
    return x;
  };
  const first = new Int32Array(canon.length).fill(-1);
  for (let f = 0; f < faceCount; f++) {
    if (owner[f] !== -1) continue;
    for (let corner = 0; corner < 3; corner++) {
      const vertex = canon[index[3 * f + corner]];
      const other = first[vertex];
      if (other < 0) first[vertex] = f;
      else {
        const a = find(f), b = find(other);
        if (a !== b) parent[b] = a;
      }
    }
  }
  const label = new Int32Array(faceCount).fill(-1);
  const labelOfRoot = new Int32Array(faceCount).fill(-1);
  const sizes = [];
  for (let f = 0; f < faceCount; f++) {
    if (owner[f] !== -1) continue;
    const root = find(f);
    let id = labelOfRoot[root];
    if (id < 0) { id = sizes.length; labelOfRoot[root] = id; sizes.push(0); }
    label[f] = id;
    sizes[id]++;
  }
  return { label, sizes };
}

/**
 * Split an index buffer into one Uint32Array per group.
 * @param {ArrayLike<number>} index
 * @param {Int32Array} group  group[f] in 0..groupCount-1, or -1 to drop the face
 * @param {number} groupCount
 * @returns {Uint32Array[]}
 */
export function indexByGroup(index, group, groupCount) {
  const counts = new Uint32Array(groupCount);
  for (let f = 0; f < group.length; f++) if (group[f] >= 0) counts[group[f]]++;
  const out = Array.from(counts, (count) => new Uint32Array(count * 3));
  const cursor = new Uint32Array(groupCount);
  for (let f = 0; f < group.length; f++) {
    const g = group[f];
    if (g < 0) continue;
    const target = out[g];
    let at = cursor[g];
    target[at++] = index[3 * f];
    target[at++] = index[3 * f + 1];
    target[at++] = index[3 * f + 2];
    cursor[g] = at;
  }
  return out;
}
