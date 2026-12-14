// The model on the stage: load a GLB, shade the separate surfaces, split it into parts,
// cut through it, pull it apart, pick a part.
// Keep the source for export. The viewer and parts use the cleaned geometry.

import { bareBoard } from './bare-board.js?v=mv49';
import { materialFor, partFinish } from './finishes.js?v=mv51';
import { THREE, threeQuarter, tokenColor } from './stage.js?v=mv51';
import { loadGLB } from './model-file.js';
import { originalMeshes } from './stl.js';
import { planExplosion } from './explode.js';
import { indexMeshes } from '../../parts-core.js?v=mv49';
import { weldByPosition, splitIslands, indexByGroup } from './islands.js';
import { roleWord, candidateRole, evidenceWords, partMaterial } from './plain.js?v=mv49';

const AXES = { x: 0, y: 1, z: 2 };
const MAX_PIECES = 40;          // unidentified pieces listed one by one; the rest are lumped together
const SMALL_PIECE_MM = 3.5;     // pieces smaller than this (largest side) are "small bits"

function selectorsOf(component) {
  if (Array.isArray(component.selectors)) return component.selectors;
  return component.selector ? [component.selector] : [];
}
function rangesOf(selector) {
  const value = selector?.faceRanges;
  if (!Array.isArray(value) || !value.length) return [];
  if (Array.isArray(value[0])) return value.map((range) => [Number(range[0]), Number(range[1])]);
  const out = [];
  for (let i = 0; i + 1 < value.length; i += 2) out.push([Number(value[i]), Number(value[i + 1])]);
  return out;
}
function matches(record, selector) {
  for (const key of ['nodeIndex', 'meshIndex', 'primitiveIndex', 'instanceIndex']) {
    if (selector[key] != null && record[key] !== Number(selector[key])) return false;
  }
  return true;
}
const yieldToBrowser = () => new Promise((resolve) => setTimeout(resolve, 0));

export class ModelView {
  /** @param {import('./stage.js').Stage} stage */
  constructor(stage) {
    this.stage = stage;
    this.group = new THREE.Group();
    this.group.name = 'model';
    stage.scene.add(this.group);
    this.root = null;
    this.records = [];
    this.parts = [];
    this.bounds = new THREE.Box3();
    this.section = { on: false, axis: 'x', t: 0.5, flip: false };
    this.plane = new THREE.Plane(new THREE.Vector3(1, 0, 0), 0);
    this.explode = 0;
    this.selectedId = null;
    this.model = null;
    this.scaleToMm = 1;
    this.finishes = new Map();
    this.baseMaterial = this.finish(11);
    this.selectedMaterial = new THREE.MeshLambertMaterial({ color: tokenColor('--accent'), side: THREE.DoubleSide });
    this.ghostMaterial = new THREE.MeshBasicMaterial({ visible: false });
    this.onSelect = null; // (partId | null) => void, set by the page
    this.#bindPicking();
  }

  finish(id) {
    if (!this.finishes.has(id)) this.finishes.set(id,materialFor(THREE,id));
    return this.finishes.get(id);
  }

  /** Load the GLB for a catalogue entry. Resolves when the model is on the stage. */
  async load(model, onProgress = () => {}) {
    this.model = model;
    const gltf = await loadGLB(model, onProgress);
    this.stlSources = originalMeshes(gltf.scene);
    await bareBoard(gltf,model);
    this.boardSources = gltf.footprints ? originalMeshes(gltf.scene) : null;
    const root = gltf.scene;
    if (model.zUp) root.rotateX(-Math.PI / 2);
    this.associations = gltf.parser?.associations || new Map();
    // Keep finish coordinates separate from the vertices used by STL export.
    const disposable = new Set();
    root.traverse((object) => {
      if (!object.isMesh) return;
      for (const material of Array.isArray(object.material) ? object.material : [object.material]) if (material) disposable.add(material);
      object.material = this.baseMaterial;
      if (!object.geometry.getAttribute('normal')) object.geometry.computeVertexNormals();
    });
    for (const material of disposable) {
      for (const value of Object.values(material)) if (value?.isTexture) value.dispose();
      material.dispose();
    }

    // Millimetres. The catalogue's size was measured on (or calibrated for) this same file,
    // so the longest side tells us the unit; without it, fall back to "under 2 units = metres".
    const box = new THREE.Box3().setFromObject(root);
    const size = box.getSize(new THREE.Vector3());
    const longest = Math.max(size.x, size.y, size.z);
    const listed = Math.max(model.lengthMm || 0, model.widthMm || 0, model.heightMm || 0);
    this.scaleToMm = listed > 0 && longest > 0 ? listed / longest : longest < 2 ? 1000 : 1;
    root.scale.multiplyScalar(this.scaleToMm);
    box.setFromObject(root);
    root.position.sub(box.getCenter(new THREE.Vector3()));
    this.root = root;
    this.group.add(root);
    // A few files are stored upside down (thumbs/index.json records which way is up for each file).
    // Those are turned the right way up for viewing; the file itself is not changed, and
    // toFileCoordinates() undoes the turn for exports.
    this.group.rotation.set(0, 0, model.up === '-y' ? Math.PI : 0);
    this.group.updateMatrixWorld(true);
    this.bounds.setFromObject(root);
    // The records are taken once, before any part meshes are added below them.
    this.records = indexMeshes(THREE, root, this.associations);
    for (const {mesh} of this.records) {
      const g=mesh.geometry;
      const rest=g.attributes.position.clone().applyMatrix4(mesh.matrixWorld);
      for(let i=0;i<rest.count;i++) rest.setXYZ(i,rest.getX(i),-rest.getZ(i),rest.getY(i));
      g.setAttribute('restPoint',rest);
    }
    for (const record of this.records) record.toMm=1;
    this.parts = [this.#wholePart()];
    // if another view has borrowed the stage while this file was loading, leave its camera alone
    if (this.group.visible) {
      this.stage.setBounds(this.bounds);
      this.frame();
    }
    this.applySection();
    onProgress(1);
    return this;
  }

  #wholePart() {
    return {
      id: 'whole', role: 'whole', name: 'Whole model', sub: '', material: null, meshes: this.records.map((r) => r.mesh),
      box: this.bounds.clone(), centre: this.bounds.getCenter(new THREE.Vector3()), triangles: this.triangleCount(), visible: true, kind: 'whole',
    };
  }

  triangleCount() {
    let total = 0;
    for (const { mesh } of this.records) total += Math.floor((mesh.geometry.index ? mesh.geometry.index.count : mesh.geometry.getAttribute('position').count) / 3);
    return total;
  }

  /**
   * Split the model into parts.
   *   detail     assemblies/<geometryId>.json.gz (or null): named components with exact face ranges
   *   shell      per-model record from shell-materials.json.gz (or null)
   *   candidates part guesses from agent/<id>/parts-N.json (or []): matched to pieces by triangle count and size
   * Everything no component claims is split into its separate pieces.
   */
  async buildParts(detail, shell, candidates = []) {
    if (!this.root) return this.parts;
    const components = (detail?.components || []).filter(component => component.role!=='boss' &&
      !(this.boardSources && component.role?.startsWith('pcb')));
    const sized = components
      .map((component) => ({ component, faces: selectorsOf(component).reduce((sum, s) => sum + rangesOf(s).reduce((n, r) => n + r[1], 0), 0) }))
      .sort((a, b) => b.faces - a.faces);
    const drafts = new Map(); // key → { meshes: [], triangles, box }
    const draft = (key, seed) => {
      if (!drafts.has(key)) drafts.set(key, { key, meshes: [], triangles: 0, box: new THREE.Box3(), ...seed });
      return drafts.get(key);
    };
    let pieceSerial = 0;

    for (const record of this.records) {
      const geometry = record.mesh.geometry;
      const position = geometry.getAttribute('position');
      let index = geometry.index ? geometry.index.array : null;
      if (!index) {
        index = new Uint32Array(Math.floor(position.count / 3) * 3);
        for (let i = 0; i < index.length; i++) index[i] = i;
      }
      const faceCount = Math.floor(index.length / 3);
      if (!faceCount) continue;
      const {board,substrate}=geometry.userData;
      const originalCount=board?.total ?? faceCount;
      const originalOwners = new Int32Array(originalCount).fill(-1);
      const groupKeys = [];
      if(!substrate)sized.forEach(({ component }, order) => {
        let used = false;
        for (const selector of selectorsOf(component)) {
          if (!matches(record, selector)) continue;
          const ranges = rangesOf(selector);
          if (!ranges.length) { originalOwners.fill(order); used = true; continue; }
          for (const [start, count] of ranges) {
            const from = Math.max(0, start), to = Math.min(originalCount, start + count);
            if (to > from) { originalOwners.fill(order, from, to); used = true; }
          }
        }
        if (used) groupKeys[order] = `c:${component.id}`;
      });

      const owner=board ? new Int32Array(faceCount) : originalOwners;
      groupKeys[sized.length]='c:substrate';
      if(substrate)owner.fill(sized.length);
      if(board)for(let j=0;j<faceCount;j++) {
        owner[j]=board.pcb[j] ? sized.length : originalOwners[board.sourceFaces[j]];
      }
      // free faces → separate pieces
      let free = 0;
      for (let f = 0; f < faceCount; f++) if (owner[f] === -1) free++;
      const group = new Int32Array(faceCount);
      const keys = [];
      const keyIndex = new Map();
      const groupFor = (key) => {
        let g = keyIndex.get(key);
        if (g === undefined) { g = keys.length; keys.push(key); keyIndex.set(key, g); }
        return g;
      };
      let label = null;
      if (free) {
        await yieldToBrowser();
        const canon = weldByPosition(position);
        ({ label } = splitIslands(index, owner, canon));
        await yieldToBrowser();
      }
      const pieceKey = new Map();
      for (let f = 0; f < faceCount; f++) {
        if (owner[f] >= 0) group[f] = groupFor(groupKeys[owner[f]]);
        else {
          const island = label[f];
          let key = pieceKey.get(island);
          if (!key) { key = `p:${pieceSerial++}`; pieceKey.set(island, key); }
          group[f] = groupFor(key);
        }
      }
      const indices = indexByGroup(index, group, keys.length);
      const local = new THREE.Box3();
      const point = new THREE.Vector3();
      keys.forEach((key, g) => {
        const array = indices[g];
        if (!array.length) return;
        const partGeometry = new THREE.BufferGeometry();
        partGeometry.setAttribute('position', position);
        partGeometry.setAttribute('restPoint', geometry.attributes.restPoint);
        const normal = geometry.getAttribute('normal');
        if (normal) partGeometry.setAttribute('normal', normal);
        partGeometry.setIndex(new THREE.BufferAttribute(array, 1));
        local.makeEmpty();
        for (let i = 0; i < array.length; i++) local.expandByPoint(point.fromBufferAttribute(position, array[i]));
        partGeometry.boundingBox = local.clone();
        partGeometry.boundingSphere = local.getBoundingSphere(new THREE.Sphere());
        const mesh = new THREE.Mesh(partGeometry, this.baseMaterial);
        mesh.name = key;
        record.mesh.add(mesh);
        const entry = draft(key);
        entry.meshes.push(mesh);
        entry.triangles += array.length / 3;
        entry.box.union(local.clone().applyMatrix4(record.mesh.matrixWorld));
      });
      record.mesh.material = this.ghostMaterial; // the original stays in the scene as an invisible holder
      await yieldToBrowser();
    }

    // describe the parts
    const parts = [];
    const byComponent = new Map(components.map((component) => [`c:${component.id}`, component]));
    byComponent.set('c:substrate',{role:'pcb',displayName:'PCB Footprint',
      evidence:{kind:'geometry_inference',note:'Bare board with the original mounting holes and cutouts.'}});
    const pieces = [];
    for (const entry of drafts.values()) {
      const size = entry.box.getSize(new THREE.Vector3());
      const base = { id: entry.key, meshes: entry.meshes, triangles: entry.triangles, box: entry.box, centre: entry.box.getCenter(new THREE.Vector3()), size, visible: true };
      const component = byComponent.get(entry.key);
      if (component) {
        const role = component.role || 'unknown';
        parts.push({ ...base, kind: 'component', role, component, name: component.displayName || roleWord(role), sub: evidenceWords(component.evidence?.kind), detail: component.evidence?.note || '', material: partMaterial(component, role, shell) });
      } else pieces.push(base);
    }
    // name pieces from the vault's own guesses where a guess matches exactly
    const unused = candidates.slice();
    const sorted3 = (v) => [v.x, v.y, v.z].sort((a, b) => a - b);
    for (const piece of pieces) {
      const extents = sorted3(piece.size);
      const at = unused.findIndex((candidate) => {
        if (candidate.triangles !== piece.triangles || !candidate.min || !candidate.max) return false;
        const other = [0, 1, 2].map((i) => candidate.max[i] - candidate.min[i]).sort((a, b) => a - b);
        return other.every((value, i) => Math.abs(value - extents[i]) <= Math.max(0.08, 0.01 * extents[i]));
      });
      if (at >= 0) {
        const guess = candidateRole(unused[at].role);
        unused.splice(at, 1);
        if (guess && !(this.boardSources && guess.role?.startsWith('pcb'))) piece.guess = guess;
      }
    }
    pieces.sort((a, b) => Math.max(b.size.x, b.size.y, b.size.z) - Math.max(a.size.x, a.size.y, a.size.z));
    const bits = { id: 'bits', kind: 'bits', role: 'piece', name: 'Small bits', sub: '', material: { text: 'Material not known', how: '', known: false }, meshes: [], triangles: 0, box: new THREE.Box3(), visible: true, count: 0 };
    let listed = 0;
    for (const piece of pieces) {
      const largest = Math.max(piece.size.x, piece.size.y, piece.size.z);
      if (!piece.guess && (largest < SMALL_PIECE_MM || listed >= MAX_PIECES)) {
        bits.meshes.push(...piece.meshes);
        bits.triangles += piece.triangles;
        bits.box.union(piece.box);
        bits.count++;
        continue;
      }
      listed++;
      const role = piece.guess?.role || 'piece';
      parts.push({
        ...piece, kind: 'piece', role,
        name: piece.guess ? piece.guess.name : 'Unidentified piece',
        sub: piece.guess ? 'A guess from its shape and position' : '',
        material: partMaterial(null, role, role === 'shell' ? shell : null),
        guessed: !!piece.guess,
      });
    }
    if (bits.count) {
      bits.centre = bits.box.getCenter(new THREE.Vector3());
      bits.size = bits.box.getSize(new THREE.Vector3());
      bits.name = bits.count === 1 ? '1 small bit' : `${bits.count} small bits`;
      parts.push(bits);
    }

    // shells: call the highest one the top, the lowest one the bottom
    const shells = parts.filter((part) => part.role === 'shell' && !part.guessed);
    if (shells.some(p => p.component?.displayName)) {
      for (const part of parts) {
        if (part.role === 'shell' && !part.component?.displayName) part.name = 'Shell piece';
      }
    } else if (shells.length >= 2) {
      const ordered = shells.slice().sort((a, b) => b.centre.y - a.centre.y);
      ordered[0].name = 'Top shell';
      ordered[ordered.length - 1].name = 'Bottom shell';
      for (const middle of ordered.slice(1, -1)) middle.name = 'Shell piece';
    }
    // number repeated names: "Screw 1", "Screw 2" …
    const counts = new Map();
    for (const part of parts) counts.set(part.name, (counts.get(part.name) || 0) + 1);
    const serial = new Map();
    for (const part of parts) {
      if (counts.get(part.name) > 1 && part.kind !== 'bits') {
        const n = (serial.get(part.name) || 0) + 1;
        serial.set(part.name, n);
        part.groupName = part.name;
        part.name = `${part.name} ${n}`;
      }
    }
    if (parts.length) this.parts = parts;
    for (const part of parts) {
      const id=partFinish(part);
      for(const mesh of part.meshes) {
        mesh.material=mesh.userData.finish=this.finish(id);
        if(id===6) {
          const old=mesh.geometry.attributes.restPoint;
          const rest=old.clone();
          for(let i=0;i<rest.count;i++) rest.setXYZ(i,old.getX(i)-part.centre.x,old.getY(i)+part.centre.z,old.getZ(i)-part.centre.y);
          mesh.geometry.setAttribute('restPoint',rest);
        }
      }
    }
    this.applySection();
    this.setExplode(this.explode);
    this.stage.invalidate();
    return this.parts;
  }

  part(id) { return this.parts.find((part) => part.id === id) || null; }

  setPartVisible(id, visible) {
    const part = this.part(id);
    if (!part) return;
    part.visible = visible;
    for (const mesh of part.meshes) {
      if (part.kind === 'whole') mesh.visible = visible;
      else mesh.visible = visible;
    }
    this.stage.invalidate();
  }

  select(id) {
    this.selectedId = id && this.part(id) ? id : null;
    for (const part of this.parts) {
      if (part.kind === 'whole') continue;
      for (const mesh of part.meshes) mesh.material = part.id===this.selectedId ? this.selectedMaterial : mesh.userData.finish || this.baseMaterial;
    }
    this.stage.invalidate();
  }

  /** Cut through the model. t runs 0..1 across the model along the axis. */
  setSection(next) {
    Object.assign(this.section, next);
    this.applySection();
  }

  applySection() {
    const { on, axis, t, flip } = this.section;
    const i = AXES[axis] ?? 0;
    const normal = new THREE.Vector3(i === 0 ? 1 : 0, i === 1 ? 1 : 0, i === 2 ? 1 : 0);
    if (flip) normal.negate();
    const at = THREE.MathUtils.lerp(this.bounds.min.getComponent(i), this.bounds.max.getComponent(i), t);
    this.plane.set(normal, -normal.getComponent(i) * at);
    const planes = on ? [this.plane] : [];
    const side = !on && this.model?.cullBackfacesInWholeView ? THREE.FrontSide : THREE.DoubleSide;
    for (const material of [...this.finishes.values(), this.selectedMaterial]) {
      material.clippingPlanes = planes;
      material.side = side;
      material.needsUpdate = true;
    }
    this.stage.invalidate();
    return at; // millimetres from the model centre along the axis
  }

  /** Pull the parts apart. amount 0 (assembled) .. 1 (fully apart). */
  setExplode(amount, rearrange = false) {
    this.explode = THREE.MathUtils.clamp(amount, 0, 1);
    if (this.parts.length < 2) return;
    if (!this.explode) this.offsets = null;
    else if (!this.offsets || rearrange) {
      this.offsets = planExplosion(this.parts, this.stage.camera, this.stage.controls.target);
    }
    const world = new THREE.Vector3();
    const inverse = new THREE.Matrix3();
    const expanded = this.bounds.clone();
    for (const part of this.parts) {
      if (part.kind === 'whole') continue;
      if (this.offsets) world.copy(this.offsets.get(part)).multiplyScalar(this.explode);
      else world.set(0, 0, 0);
      for (const mesh of part.meshes) {
        // Convert a world displacement to the parent frame. Do not transform
        // positions as points or accumulate the previous slider displacement.
        inverse.setFromMatrix4(mesh.parent.matrixWorld).invert();
        mesh.position.copy(world).applyMatrix3(inverse);
      }
      if (part.visible) expanded.union(part.box.clone().translate(world));
    }
    this.stage.bounds.copy(expanded);
    this.stage.shadow.visible = this.explode === 0;
    this.stage.invalidate();
  }

  fitParts() {
    this.setExplode(this.explode, true);
    this.stage.fit();
  }

  setVisible(visible) {
    this.group.visible = visible;
    this.stage.invalidate();
  }

  /** Restore the stage to look at this model (after another view borrowed the stage). */
  takeStage() {
    this.stage.setBounds(this.bounds);
    this.setExplode(this.explode);
    this.frame();
  }

  /**
   * Put the model back in the coordinates of its file (millimetres, not centred, not turned), for exports.
   * Returns a function that puts the view back as it was.
   */
  toFileCoordinates() {
    const { root, group } = this;
    const position = root.position.clone();
    const turn = group.rotation.z;
    root.position.set(0, 0, 0);
    group.rotation.z = 0;
    group.updateMatrixWorld(true);
    return () => {
      root.position.copy(position);
      group.rotation.z = turn;
      group.updateMatrixWorld(true);
      this.stage.invalidate();
    };
  }

  /** Put the camera on the standard three-quarter view of this model, buttons towards the viewer. */
  frame() {
    this.stage.frame(threeQuarter(this.model?.front || '-z'));
  }

  #bindPicking() {
    const canvas = this.stage.canvas;
    let down = null;
    canvas.addEventListener('pointerdown', (event) => { down = { x: event.clientX, y: event.clientY, time: performance.now() }; });
    canvas.addEventListener('pointerup', (event) => {
      if (!down || !this.root || !this.group.visible) return;
      const moved = Math.hypot(event.clientX - down.x, event.clientY - down.y);
      const quick = performance.now() - down.time < 600;
      down = null;
      if (moved > 6 || !quick) return;
      const hit = this.pick(event);
      this.onSelect?.(hit ? hit.id : null);
    });
  }

  /** Which part is under the pointer? */
  pick(event) {
    if (this.parts.length < 2 && this.parts[0]?.kind === 'whole') return null;
    const rect = this.stage.canvas.getBoundingClientRect();
    const pointer = new THREE.Vector2(((event.clientX - rect.left) / rect.width) * 2 - 1, -(((event.clientY - rect.top) / rect.height) * 2 - 1));
    const raycaster = new THREE.Raycaster();
    raycaster.setFromCamera(pointer, this.stage.camera);
    const owner = new Map();
    const targets = [];
    for (const part of this.parts) {
      if (!part.visible || part.kind === 'whole') continue;
      for (const mesh of part.meshes) { owner.set(mesh, part); targets.push(mesh); }
    }
    for (const hit of raycaster.intersectObjects(targets, false)) {
      if (this.section.on && this.plane.distanceToPoint(hit.point) < 0) continue; // that bit is cut away
      return owner.get(hit.object) || null;
    }
    return null;
  }
}

/** Collect the part guesses from the vault's text reports: agent/<id>/parts-N.json. */
export function candidatesFrom(files) {
  const out = [];
  for (const file of files) for (const part of file?.parts || []) {
    if (part && Number.isFinite(part.triangles)) out.push({ role: part.role, triangles: part.triangles, min: part.min, max: part.max });
  }
  return out;
}
