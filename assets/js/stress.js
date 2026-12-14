// The Stress tab: load a solved stress result, colour the model with it, and answer the
// question people actually have: "how hard can I press before it breaks, and where?"
//
// Data contract (provisional, schema 0): see mouse-dev/research/vault-ui-notes.md.
//   sim/<catalogue id>/manifest.json + little-endian binary arrays next to it.
// The arithmetic lives in stress-math.js; this file is loading, drawing and wording.

import { THREE, tokenColor, threeQuarter } from './stage.js?v=mv50';
import { url, fetchJSON, fetchOptional, fmt, h } from './data.js';
import { labelText, readMaterialLibrary, simPartName, materialGroupWord, clean } from './plain.js?v=mv49';
import { niceCeil, peaksByPart, peakMagnitude, evaluate, atForce, totalMass, exaggeration, ramp } from './stress-math.js';

const G = 9.81; // N per kg, for "about 14 kg of push"

// ---------- loading ----------
/** Look for a stress result for a catalogue entry: by its own id first, then by the shared file's id. */
export async function findSimulation(model) {
  const forced = new URLSearchParams(location.search).get('sim');
  let slugs = [...new Set([model.id, model.geometryId].filter(Boolean))];
  if (forced && /^[\w.-]+$/.test(forced)) slugs = [forced];
  else {
    // sim/index.json (written by tools/build_sim_index.py) lists what exists, so a model without
    // a stress test costs no failed requests. Without the index, the folders are simply tried.
    const index = await fetchOptional('sim/index.json?v=mv49');
    const entry = index?.models?.[model.geometryId];
    if (entry?.type === 'replay') return entry.id === model.id ? {replay:model.geometryId} : null;
    if (index?.models) slugs = slugs.filter((slug) => Object.hasOwn(index.models, slug));
  }
  for (const slug of slugs) {
    const base = `sim/${encodeURIComponent(slug)}/`;
    const manifest = await fetchOptional(`${base}manifest.json`);
    if (manifest && Array.isArray(manifest.cases) && manifest.mesh) return { base, manifest, slug };
  }
  return null;
}

export async function loadSimulation(base) {
  const manifest = await fetchJSON(`${base}manifest.json`);
  return { base, manifest };
}

async function fetchArray(base, name, Type) {
  const response = await fetch(url(base + name));
  if (!response.ok) throw new Error(`${name} is missing (${response.status})`);
  let buffer = await response.arrayBuffer();
  if (name.endsWith('.gz')) {
    if (typeof DecompressionStream === 'undefined') throw new Error('This browser cannot unpack the stress files.');
    buffer = await new Response(new Blob([buffer]).stream().pipeThrough(new DecompressionStream('gzip'))).arrayBuffer();
  }
  if (buffer.byteLength % Type.BYTES_PER_ELEMENT) throw new Error(`${name} has the wrong size`);
  return new Type(buffer);
}

/** The simulation material library (richer), topped up with the vault's own list. */
export async function loadMaterialLibrary(manifest) {
  const [sim, vault] = await Promise.all([fetchOptional('sim/materials.json'), fetchOptional('materials.json')]);
  const library = readMaterialLibrary(vault);
  for (const [id, material] of readMaterialLibrary(sim)) library.set(id, material);
  for (const [id, material] of readMaterialLibrary(manifest?.materials)) library.set(id, material);
  return library;
}

// ---------- the coloured model ----------
class StressView {
  constructor(stage) {
    this.stage = stage;
    this.group = new THREE.Group();
    this.group.name = 'stress result';
    this.group.visible = false;
    stage.scene.add(this.group);
    this.material = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true, side: THREE.DoubleSide });
    this.mesh = null;
    this.bounds = new THREE.Box3();
    this.lut = new Float32Array(256 * 3);
    this.readColours();
  }

  /** Stress ramp from the design tokens: mixed in sRGB like the CSS legend, stored linear for WebGL. */
  readColours() {
    const stops = ['--stress-0', '--stress-1', '--stress-2', '--stress-3'].map((name) => {
      const colour = tokenColor(name);
      const srgb = colour.clone().convertLinearToSRGB();
      return [srgb.r, srgb.g, srgb.b];
    });
    const colour = new THREE.Color();
    for (let i = 0; i < 256; i++) {
      const [r, g, b] = ramp(stops, i / 255);
      colour.setRGB(r, g, b, THREE.SRGBColorSpace);
      this.lut[3 * i] = colour.r; this.lut[3 * i + 1] = colour.g; this.lut[3 * i + 2] = colour.b;
    }
  }

  setMesh(positions, indices, up = 'z') {
    this.base = positions;
    const geometry = new THREE.BufferGeometry();
    this.position = new THREE.BufferAttribute(new Float32Array(positions), 3);
    this.colour = new THREE.BufferAttribute(new Float32Array(positions.length), 3);
    geometry.setAttribute('position', this.position);
    geometry.setAttribute('color', this.colour);
    geometry.setIndex(new THREE.BufferAttribute(indices, 1));
    geometry.computeBoundingBox();
    geometry.computeBoundingSphere();
    this.mesh = new THREE.Mesh(geometry, this.material);
    this.mesh.frustumCulled = false; // it is the only thing on stage, and it moves when deformed
    this.group.add(this.mesh);
    // simulation data is in the mouse frame (+Z up, +Y forward); the stage is +Y up, front towards -Z
    if (up === 'z') this.group.rotation.x = -Math.PI / 2;
    this.group.updateMatrixWorld(true);
    this.bounds.copy(geometry.boundingBox).applyMatrix4(this.group.matrixWorld);
    this.size = this.bounds.getSize(new THREE.Vector3()).length();
  }

  setField(vm, u) { this.vm = vm; this.u = u; }

  /** Recolour for stress = vm × factor on a 0..scaleMax legend; move vertices by u × move. */
  update({ factor, scaleMax, move }) {
    if (!this.mesh || !this.vm) return;
    const { lut, vm } = this;
    const colours = this.colour.array;
    const k = (factor / scaleMax) * 255;
    for (let i = 0, n = vm.length; i < n; i++) {
      let t = vm[i] * k;
      t = t >= 255 ? 255 : t > 0 ? t | 0 : 0;
      colours[3 * i] = lut[3 * t]; colours[3 * i + 1] = lut[3 * t + 1]; colours[3 * i + 2] = lut[3 * t + 2];
    }
    this.colour.needsUpdate = true;
    const out = this.position.array;
    if (this.u && move) {
      const { base, u } = this;
      for (let i = 0, n = out.length; i < n; i++) out[i] = base[i] + u[i] * move;
    } else if (this.moved) out.set(this.base);
    this.moved = !!(this.u && move);
    this.position.needsUpdate = true;
    this.stage.invalidate();
  }

  /** World position of a vertex as currently drawn. */
  vertexWorld(index, target = new THREE.Vector3()) {
    return target.fromBufferAttribute(this.position, index).applyMatrix4(this.group.matrixWorld);
  }

  /** Outward direction at some vertices (world space), from the triangles around them. */
  normalsAt(vertices) {
    const wanted = new Map(vertices.map((v, i) => [v, i]));
    const sums = vertices.map(() => new THREE.Vector3());
    const index = this.mesh.geometry.index.array;
    const a = new THREE.Vector3(), b = new THREE.Vector3(), c = new THREE.Vector3();
    for (let f = 0; f + 2 < index.length; f += 3) {
      const ia = index[f], ib = index[f + 1], ic = index[f + 2];
      if (!wanted.has(ia) && !wanted.has(ib) && !wanted.has(ic)) continue;
      a.fromArray(this.base, 3 * ia); b.fromArray(this.base, 3 * ib); c.fromArray(this.base, 3 * ic);
      const normal = b.sub(a).cross(c.sub(a));
      for (const v of [ia, ib, ic]) if (wanted.has(v)) sums[wanted.get(v)].add(normal);
    }
    const rotation = new THREE.Matrix3().setFromMatrix4(this.group.matrixWorld);
    return sums.map((sum) => sum.applyMatrix3(rotation).normalize());
  }

  /** Index of the vertex nearest to a point given in the data's own frame. */
  nearest(point) {
    const base = this.base;
    let best = 0, bestDistance = Infinity;
    for (let i = 0; i + 2 < base.length; i += 3) {
      const dx = base[i] - point[0], dy = base[i + 1] - point[1], dz = base[i + 2] - point[2];
      const d = dx * dx + dy * dy + dz * dz;
      if (d < bestDistance) { bestDistance = d; best = i / 3; }
    }
    return best;
  }

  setVisible(visible) {
    this.group.visible = visible;
    this.stage.invalidate();
  }

  dispose() {
    this.stage.scene.remove(this.group);
    this.mesh?.geometry.dispose();
    this.material.dispose();
  }
}

// ---------- wording ----------
const newtons = (value) => `${fmt.about(value)} N`;
const forceText = (value) => (value >= 20 ? fmt.int(value) : fmt.one(value));
/** A slider step that lands on round numbers: at most about 250 stops across the range. */
const niceStep = (max) => [0.01, 0.02, 0.05, 0.1, 0.2, 0.5, 1, 2, 5, 10, 20, 50, 100].find((step) => max / step <= 250) || max / 250;
const kilos = (value) => {
  const kg = value / G;
  return kg >= 1 ? `${fmt.about(kg)} kg` : `${fmt.about(kg * 1000)} g`;
};
const times = (value) => (value >= 10 ? fmt.about(value) : String(Number(value.toPrecision(2))));
const lower = (text) => text.replace(/^[A-Z](?=[a-z])/, (c) => c.toLowerCase());

/** Render a string, list or object from the manifest (quality, repairs) as plain rows. */
function describe(value) {
  if (value === null || value === undefined || value === '') return null;
  if (typeof value !== 'object') return h('p', clean(String(value)));
  if (Array.isArray(value)) {
    if (!value.length) return null;
    return h('ul', value.map((item) => h('li', typeof item === 'object' && item !== null ? flat(item) : clean(String(item)))));
  }
  return h('dl.facts', Object.entries(value).map(([key, item]) => h('div', h('dt', key.replaceAll('_', ' ')), h('dd', typeof item === 'object' && item !== null ? flat(item) : clean(String(item))))));
}
function flat(object) {
  if (Array.isArray(object)) return object.map((item) => (typeof item === 'object' && item !== null ? flat(item) : String(item))).join(', ');
  const main = object.what || object.note || object.text || object.title;
  const rest = Object.entries(object).filter(([key]) => !['what', 'note', 'text', 'title'].includes(key))
    .map(([key, item]) => `${key.replaceAll('_', ' ')}: ${typeof item === 'object' && item !== null ? flat(item) : item}`);
  return clean([main, ...rest].filter(Boolean).join(', '));
}

// ---------- the panel ----------
export class StressPanel {
  /**
   * @param {object} options
   * @param {import('./stage.js').Stage} options.stage
   * @param {HTMLElement} options.host        where the controls go (the tab panel)
   * @param {HTMLElement} options.overlay     element over the canvas for callout dots
   * @param {HTMLElement} options.legendHost  element inside the stage for the colour legend
   */
  constructor({ stage, host, overlay, legendHost }) {
    this.stage = stage;
    this.host = host;
    this.overlay = overlay;
    this.legendHost = legendHost;
    this.view = new StressView(stage);
    this.cache = new Map();   // case id → dataset promise
    this.solves = new Map();  // case id + materials → solver result
    this.chosen = {};
    this.showMove = true;
    this.selected = -1;
    this.visible = false;
    this.token = 0;
    this._frame = () => this.placeCallouts();
    this._theme = () => { this.view.readColours(); this.redraw(); };
    document.addEventListener('themechange', this._theme);
  }

  /** Load a result. Throws with a plain-words message when the files do not fit together. */
  async open({ base, manifest }) {
    this.base = base;
    this.manifest = manifest;
    const mesh = manifest.mesh || {};
    if (!mesh.positions || !mesh.indices) throw new Error('The stress result has no model in it.');
    const [positions, indices, library] = await Promise.all([
      fetchArray(base, mesh.positions, Float32Array),
      fetchArray(base, mesh.indices, Uint32Array),
      loadMaterialLibrary(manifest),
    ]);
    if (positions.length % 3 || indices.length % 3) throw new Error('The stress model is cut short.');
    this.vertexCount = positions.length / 3;
    for (let i = 0; i < indices.length; i++) if (indices[i] >= this.vertexCount) throw new Error('The stress model points at corners that do not exist.');
    this.parts = (manifest.parts || []).map((part, index) => ({ ...part, id: String(part.id ?? index), label: labelText(simPartName(part, index)) }));
    if (!this.parts.length) this.parts = [{ id: 'all', label: 'Whole Model', material: null }];
    this.partOfVertex = mesh.part_of_vertex ? await fetchArray(base, mesh.part_of_vertex, Uint16Array) : new Uint16Array(this.vertexCount);
    if (this.partOfVertex.length !== this.vertexCount) throw new Error('The list of which part each corner belongs to does not match the model.');
    this.library = library;
    this.cases = (manifest.cases || []).filter((entry) => entry && entry.fields?.vm && Number(entry.force_N) > 0);
    if (!this.cases.length) throw new Error('The stress result has no load in it.');
    this.view.setMesh(positions, indices, manifest.frame?.up || mesh.up || 'z');
    this.chosen = Object.fromEntries(this.parts.map((part) => [part.id, part.material]));
    this.build();
    await this.chooseCase(this.cases[0].id);
    return this;
  }

  // ----- data for one load case -----
  dataset(caseId) {
    if (!this.cache.has(caseId)) {
      const entry = this.cases.find((item) => item.id === caseId);
      const promise = (async () => {
        const vm = await fetchArray(this.base, entry.fields.vm, Float32Array);
        if (vm.length !== this.vertexCount) throw new Error('The stress numbers do not match the model.');
        let u = entry.fields.u ? await fetchArray(this.base, entry.fields.u, Float32Array).catch(() => null) : null;
        let peakMove = Number.isFinite(entry.peak_u_mm) ? entry.peak_u_mm : null;
        if (u && u.length === this.vertexCount) { // sizes only, no directions: can be reported, cannot be drawn
          if (peakMove === null) peakMove = u.reduce((best, value) => Math.max(best, Math.abs(value)), 0);
          u = null;
        } else if (u && u.length !== this.vertexCount * 3) u = null;
        if (u && peakMove === null) peakMove = peakMagnitude(u);
        return this.prepare({ entry, vm, u, peakMove, weak: entry.weak || [], parts: this.parts, solverBreak: Number.isFinite(entry.break_load_N) ? entry.break_load_N : null, force: Number(entry.force_N) });
      })();
      promise.catch(() => this.cache.delete(caseId));
      this.cache.set(caseId, promise);
    }
    return this.cache.get(caseId);
  }

  /** Normalise a dataset: weak points get a part index and their nearest vertex; per-part peaks. */
  prepare(data) {
    const partIndex = (ref) => (typeof ref === 'number' ? ref : this.parts.findIndex((part) => part.id === String(ref)));
    const weak = (data.weak || [])
      .filter((point) => Array.isArray(point.p) && point.p.length === 3)
      .map((point) => ({ ...point, part: partIndex(point.part), vertex: this.view.nearest(point.p), note: clean(point.note || '') }));
    const normals = weak.length ? this.view.normalsAt(weak.map((point) => point.vertex)) : [];
    weak.forEach((point, i) => { point.normal = normals[i]; });
    const peaks = peaksByPart(data.vm, this.partOfVertex, this.parts.length);
    for (const point of weak) if (point.part >= 0 && point.vm > peaks[point.part]) peaks[point.part] = point.vm;
    return { ...data, weak, peaks };
  }

  async chooseCase(caseId) {
    const token = ++this.token;
    this.caseId = caseId;
    this.selected = -1;
    this.setBusy('Loading This Load…');
    for (const chip of this.caseChips) chip.setAttribute('aria-checked', String(chip.dataset.id === caseId));
    try {
      const data = await this.dataset(caseId);
      if (token !== this.token) return;
      this.original = data;
      this.force = data.force;
      this.setBusy('');
      await this.materialsChanged(true);
    } catch (error) {
      if (token !== this.token) return;
      this.setBusy('');
      this.fail(error);
    }
  }

  // ----- materials -----
  async materialsChanged(resetForce = false) {
    const token = this.token;
    let data = this.original;
    let result = evaluate({ parts: data.parts, chosen: this.chosen, library: this.library, peaks: data.peaks, referenceForce: data.force, peakMove: data.peakMove, weak: data.weak, solverBreakLoad: data.solverBreak });
    this.solverNote = null;
    if (result.state === 'resolve') {
      const solver = window.MouseSolver;
      if (solver && typeof solver.resolve === 'function') {
        const key = `${this.caseId}|${JSON.stringify(this.chosen)}`;
        try {
          if (!this.solves.has(key)) {
            this.setBusy('Solving Again for These Materials…');
            this.solves.set(key, Promise.resolve(solver.resolve(this.manifest, { ...this.chosen }, { caseId: this.caseId })));
          }
          const solved = await this.solves.get(key);
          if (token !== this.token) return;
          const fresh = this.fromSolver(solved);
          if (fresh) {
            data = fresh;
            result = evaluate({ parts: data.parts, chosen: this.chosen, library: this.library, peaks: data.peaks, referenceForce: data.force, peakMove: data.peakMove, weak: data.weak, solverBreakLoad: data.solverBreak });
            this.solverNote = 'solved';
          } else this.solverNote = 'failed';
        } catch (error) {
          this.solves.delete(key);
          this.solverNote = 'failed';
          console.warn('MouseSolver.resolve failed', error);
        }
        this.setBusy('');
      } else this.solverNote = 'missing';
    }
    this.data = data;
    this.result = result;
    // while a new solve is needed, everything on screen stays on the original materials
    this.shown = result.usable ? result : evaluate({ parts: this.original.parts, chosen: Object.fromEntries(this.original.parts.map((part) => [part.id, part.material])), library: this.library, peaks: this.original.peaks, referenceForce: this.original.force, peakMove: this.original.peakMove, weak: this.original.weak, solverBreakLoad: this.original.solverBreak });
    this.view.setField(data.vm, data.u);
    this.setScale(resetForce);
    this.renderAll();
  }

  /** Accept a solver answer: { cases: [{ id, vm, u, weak, peak_u_mm, break_load_N, force_N }] } or one such case. */
  fromSolver(answer) {
    const entry = Array.isArray(answer?.cases) ? answer.cases.find((item) => item.id === this.caseId) : answer;
    const vm = entry?.vm || entry?.fields?.vm;
    if (!(vm instanceof Float32Array) || vm.length !== this.vertexCount) return null;
    let u = entry.u || entry.fields?.u || null;
    if (!(u instanceof Float32Array) || u.length !== this.vertexCount * 3) u = null;
    const parts = this.parts.map((part) => ({ ...part, material: this.chosen[part.id] ?? part.material }));
    return this.prepare({
      entry: this.original.entry, vm, u, parts,
      peakMove: Number.isFinite(entry.peak_u_mm) ? entry.peak_u_mm : (u ? peakMagnitude(u) : null),
      weak: entry.weak || [],
      solverBreak: Number.isFinite(entry.break_load_N) ? entry.break_load_N : null,
      force: Number(entry.force_N) > 0 ? Number(entry.force_N) : this.original.force,
    });
  }

  resetMaterials() {
    this.chosen = Object.fromEntries(this.parts.map((part) => [part.id, part.material]));
    for (const [id, select] of this.selects) select.value = this.chosen[id] ?? '';
    this.materialsChanged();
  }

  // ----- scales -----
  setScale(resetForce) {
    const { shown, data } = this;
    const reference = shown === this.result ? data.force : this.original.force;
    this.reference = reference;
    const breakLoad = shown.breakLoad;
    this.forceMax = niceCeil(breakLoad ? Math.max(breakLoad * 1.5, reference * 1.2) : reference * 3);
    const stressAtBreak = breakLoad ? shown.peakStress * (breakLoad / reference) : shown.peakStress * 2;
    this.scaleMax = niceCeil(stressAtBreak || 1);
    if (resetForce || !(this.force > 0)) this.force = reference;
    this.force = Math.min(this.force, this.forceMax);
    const moveAtBreak = (shown.peakMove ?? 0) * ((breakLoad || reference * 2) / reference);
    this.exaggeration = exaggeration(moveAtBreak, this.view.size, 0.06);
  }

  // ----- building the controls (once) -----
  build() {
    const { manifest } = this;
    this.host.replaceChildren();
    this.selects = new Map();

    if (manifest.demo && !document.querySelector('.stage-badge .is-attention')) {
      this.host.append(h('div.banner', { role: 'note' }, 'Sample data for a test piece. These values are fictional.'));
    }

    // 1. load
    const demoLabels = manifest.demo ? { press_top: 'Top Press', push_side: 'Side Push', twist: 'Twist' } : {};
    this.caseChips = this.cases.map((entry) => h('button.chip.is-choice', { type: 'button', role: 'radio', 'aria-checked': 'false', dataset: { id: entry.id }, onclick: () => this.chooseCase(entry.id) }, demoLabels[entry.id] || labelText(clean(entry.title || entry.id))));
    this.caseText = h('p.panel-lede');
    this.busy = h('p.small.muted', { 'aria-live': 'polite', hidden: true });
    this.host.append(h('section.block', h('h2', { id: 'stress-load' }, 'Load Case'), h('div.chips', { role: 'radiogroup', 'aria-labelledby': 'stress-load' }, this.caseChips), this.caseText, this.busy));

    // 2. verdict and force
    this.verdict = h('p.verdict', { 'aria-live': 'polite' });
    this.verdictSub = h('p.verdict-sub');
    this.forceValue = h('span.value');
    this.slider = h('input', { type: 'range', min: '0', max: '100', step: '1', id: 'stress-force', 'aria-describedby': 'stress-force-scale' });
    this.slider.addEventListener('input', () => { this.force = Number(this.slider.value); this.renderForce(); });
    this.forceScale = h('div.force-scale', { id: 'stress-force-scale' });
    this.metrics = h('div.metrics.is-3');
    this.host.append(h('section.block',
      this.verdict, this.verdictSub,
      h('div.force', h('div.control-head', h('label.label', { for: 'stress-force' }, 'Force'), this.forceValue), this.slider, this.forceScale),
      this.metrics,
    ));

    // 3. movement toggle
    this.moveToggle = h('input', { type: 'checkbox', id: 'stress-move' });
    this.moveToggle.checked = this.showMove;
    this.moveToggle.addEventListener('change', () => { this.showMove = this.moveToggle.checked; this.renderForce(); });
    this.moveText = h('span.small.muted');
    this.host.append(h('section.block', h('label.control-row', { for: 'stress-move' }, this.moveToggle, h('span', 'Show Deformation'), this.moveText)));

    // 4. weak points
    this.weakList = h('ol.weak');
    this.weakEmpty = h('p.panel-lede', { hidden: true }, 'This result does not list its weak points.');
    this.host.append(h('section.block', h('h2', 'Failure Points'), this.weakList, this.weakEmpty));

    // 5. materials
    this.materialNote = h('div');
    this.materialRows = h('div.mats');
    this.massLine = h('p.small.muted');
    this.resetButton = h('button.btn.btn-quiet', { type: 'button', hidden: true, onclick: () => this.resetMaterials() }, 'Reset Materials');
    for (const part of this.parts) {
      const select = h('select.select', { 'aria-label': `Material for ${part.label}` });
      this.fillMaterials(select, part.material);
      select.addEventListener('change', () => { this.chosen[part.id] = select.value || part.material; this.materialsChanged(); });
      this.selects.set(part.id, select);
      const out = h('div.mat-out');
      const name = h('div.mat-name', part.label, h('small'));
      const row = h('div.mat-row', name, select, out);
      row._out = out; row._small = name.querySelector('small'); row.dataset.id = part.id;
      this.materialRows.append(row);
    }
    this.host.append(h('section.block',
      h('h2', 'Materials'),
      h('p.panel-lede', 'Change a material to see how it affects the estimated failure load. Some changes require a new simulation.'),
      this.materialNote, this.materialRows, this.massLine, this.resetButton,
    ));

    // 6. method
    this.method = h('div.disc-body');
    this.host.append(h('section.block', h('details.disc', h('summary', 'Method and Limitations'), this.method)));

    // on the stage: legend and callouts
    this.legend = h('div.legend', { hidden: true },
      h('span.legend-title', 'Stress, MPa'),
      h('div.legend-bar'),
      h('div.legend-ticks.num', h('span'), h('span'), h('span')),
    );
    this.legendHost.append(this.legend);
    this.calloutLayer = h('div.callouts');
    this.leaderSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    this.leaderSvg.setAttribute('class', 'leaders');
    this.leaderSvg.setAttribute('aria-hidden', 'true');
    this.labelLayer = h('div.leader-labels');
    this.overlayRoot = h('div', { hidden: true }, this.leaderSvg, this.calloutLayer, this.labelLayer);
    this.overlay.append(this.overlayRoot);
  }

  fillMaterials(select, solvedId) {
    const groups = new Map();
    for (const material of this.library.values()) {
      const usable = Number.isFinite(material.E) && Number.isFinite(material.strength);
      if (!usable && material.id !== solvedId) continue; // a material with no numbers cannot be tried
      const group = materialGroupWord(material.group);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(material);
    }
    if (solvedId && !this.library.has(solvedId)) select.append(h('option', { value: solvedId }, `${solvedId} (no numbers on file)`));
    if (!solvedId) select.append(h('option', { value: '' }, 'Not Set'));
    for (const [group, materials] of groups) {
      select.append(h('optgroup', { label: group }, materials.map((material) => h('option', { value: material.id }, material.name))));
    }
    select.value = solvedId ?? '';
  }

  setBusy(text) {
    if (!this.busy) return;
    this.busy.textContent = text;
    this.busy.hidden = !text;
  }

  fail(error) {
    this.host.replaceChildren(h('div.note.is-bad', h('p', h('strong', 'The stress result could not be shown.')), h('p', error?.message || String(error))));
    this.hide();
  }

  // ----- drawing -----
  renderAll() {
    const { data, result, shown } = this;
    const entry = data.entry;
    this.caseText.textContent = clean(entry.desc || '');
    const usingOriginal = shown !== result;

    // materials note
    this.materialNote.replaceChildren();
    const factor = result.stiffness;
    const stiffer = factor >= 1 ? `${times(factor)}× stiffer` : `${times(1 / factor)}× softer`;
    if (this.solverNote === 'solved') {
      this.materialNote.append(h('div.note', h('p', h('strong', 'Solved again for these materials.')), h('p', 'The picture and every number are a fresh result, not a scaled one.')));
    } else if (result.state === 'exact') {
      this.materialNote.append(h('div.note', h('p', h('strong', 'Updated exactly.')), h('p', Math.abs(factor - 1) < 1e-9
        ? 'Stiffness is unchanged, so the stress and the movement are the same. Only the strength, and so the breaking force, is different.'
        : `Every part is ${stiffer}, by the same amount, so the stress is the same and it simply moves ${factor >= 1 ? 'less' : 'more'}. The breaking force follows the new strength.`)));
    } else if (result.state === 'estimate') {
      this.materialNote.append(h('div.note.is-attention', h('p', h('strong', 'Close, not exact.')), h('p', `${result.reasons.join(' ')} Treat these numbers as a good estimate; a new solve would settle them.`)));
    } else if (result.state === 'resolve') {
      this.materialNote.append(h('div.note.is-attention',
        h('p', h('strong', 'This mix needs a new solve.')),
        h('p', result.reasons.join(' ')),
        h('p', this.solverNote === 'failed'
          ? 'The solver was asked and could not answer. The picture and the numbers below still show the original materials.'
          : 'This page cannot run a new solve here. The picture and the numbers below still show the original materials.'),
      ));
    }
    this.resetButton.hidden = !result.changed.length;

    // material rows
    const perPart = shown.perPart;
    for (const row of this.materialRows.children) {
      const index = this.parts.findIndex((part) => part.id === row.dataset.id);
      const part = this.parts[index];
      const material = this.library.get(usingOriginal ? this.original.parts[index].material : (this.chosen[part.id] ?? part.material));
      const entryPart = perPart[index];
      const bits = [];
      if (material) {
        bits.push(Number.isFinite(material.strength) ? `Strength ${fmt.short(material.strength)} MPa` : 'Strength Not Known');
        bits.push(Number.isFinite(material.E) ? `Stiffness ${fmt.int(material.E)} MPa` : 'Stiffness Not Known');
      } else bits.push('No Numbers on File for This Material');
      if (entryPart?.breakLoad) bits.push(`Reaches Its Strength at ${entryPart.approximate ? 'Roughly ' : ''}${newtons(entryPart.breakLoad)}`);
      row._out.textContent = bits.join(', ') + (usingOriginal && this.chosen[part.id] !== part.material ? ' (Original Material)' : '');
      const first = index === shown.first;
      row.classList.toggle('is-first', first);
      const mass = Number.isFinite(part.mass_g) ? `${fmt.short(part.mass_g)} g as Tested` : '';
      row._small.replaceChildren(...[first ? h('span.flag.is-bad', 'Goes First') : null, mass ? h('span', mass) : null].filter(Boolean));
    }
    const mass = totalMass(this.parts, this.chosen, this.library);
    const before = totalMass(this.parts, Object.fromEntries(this.parts.map((part) => [part.id, part.material])), this.library);
    if (mass.total === null) this.massLine.textContent = '';
    else {
      const changed = Math.abs(mass.total - before.total) > 0.005;
      this.massLine.textContent = `${mass.complete ? 'These parts weigh' : 'The parts with a known weight come to'} ${fmt.short(mass.total)} g${changed ? ` with these materials (${fmt.short(before.total)} g as Tested)` : ''}.${mass.guessed ? ' A density is missing for one material, so its part is counted at its tested weight.' : ''}`;
    }

    // slider range and ticks
    this.slider.max = String(this.forceMax);
    this.slider.step = String(niceStep(this.forceMax));
    this.slider.value = String(this.force);
    const ticks = [h('span.tick.at-start', { style: 'left:0' }, '0')];
    const pct = (value) => `${(100 * value) / this.forceMax}%`;
    const breakLoad = shown.breakLoad;
    const near = breakLoad && Math.abs(breakLoad - this.reference) / this.forceMax < 0.2;
    ticks.push(h('span.tick', { style: `left:${pct(this.reference)}` }, near ? '' : `tested at ${newtons(this.reference)}`));
    if (breakLoad && breakLoad <= this.forceMax) ticks.push(h('span.tick.is-break', { style: `left:${pct(breakLoad)}` }, `breaks ${newtons(breakLoad)}`));
    this.forceScale.replaceChildren(...ticks);

    // legend
    const spans = this.legend.querySelectorAll('.legend-ticks span');
    spans[0].textContent = '0';
    spans[1].textContent = fmt.short(this.scaleMax / 2);
    spans[2].textContent = `${fmt.short(this.scaleMax)}+`;

    this.renderWeak();
    this.renderMethod();
    this.renderForce();
  }

  renderWeak() {
    const { data, shown } = this;
    const source = shown === this.result ? data : this.original;
    const reference = this.reference;
    const calibrated = shown.calibration || 1;
    // each weak point breaks when its own part's safety is used up; scale the solver's safety by the part's change
    this.points = source.weak.map((point) => {
      const part = shown.perPart[point.part];
      const solvedPart = point.part >= 0 ? this.original.parts[point.part] : null;
      let safety = Number.isFinite(point.safety) ? point.safety : null;
      if (safety !== null && part && solvedPart && shown === this.result && this.solverNote !== 'solved') {
        const from = this.library.get(solvedPart.material), to = this.library.get(this.chosen[solvedPart.id] ?? solvedPart.material);
        if (from && to && from !== to && from.strength > 0 && to.strength > 0) {
          const inPlane = to.strength / from.strength;
          const across = (to.strengthZ > 0 ? to.strengthZ : to.strength) / (from.strengthZ > 0 ? from.strengthZ : from.strength);
          safety *= Math.min(inPlane, across);
        }
      }
      return { ...point, breakLoad: safety === null ? null : reference * safety * calibrated };
    }).sort((a, b) => (a.breakLoad ?? Infinity) - (b.breakLoad ?? Infinity));

    this.weakList.replaceChildren(...this.points.map((point, i) => {
      const partName = point.part >= 0 ? this.parts[point.part].label : 'Unknown Part';
      const button = h('button', { type: 'button', 'aria-pressed': 'false', onclick: () => this.select(this.selected === i ? -1 : i) },
        h('span.dot', String(i + 1)),
        h('span.weak-what', partName, h('small', point.note || 'No Note for This Spot')),
        h('span.weak-num.num', point.breakLoad === null ? 'unknown' : newtons(point.breakLoad), h('small')),
      );
      const item = h('li', button);
      item._small = button.querySelector('.weak-num small');
      item._button = button;
      return item;
    }));
    this.weakEmpty.hidden = this.points.length > 0;
    this.weakList.hidden = !this.points.length;

    // dots on the model
    this.calloutLayer.replaceChildren(...this.points.map((point, i) => {
      const dot = h('button.callout', { type: 'button', 'aria-label': `Weak point ${i + 1}: ${point.part >= 0 ? this.parts[point.part].label : ''}. ${point.note}`, onclick: () => this.select(this.selected === i ? -1 : i) }, h('span.dot', String(i + 1)));
      point.dot = dot;
      return dot;
    }));
    this.labelLayer.replaceChildren(...this.points.map((point, i) => {
      const label = h('div.leader-label', h('b', point.part >= 0 ? this.parts[point.part].label : `Point ${i + 1}`), point.note ? ` ${lower(point.note)}` : '');
      point.label = label;
      return label;
    }));
    this.leaderSvg.replaceChildren(...this.points.map((point) => {
      const line = document.createElementNS('http://www.w3.org/2000/svg', 'line');
      point.line = line;
      return line;
    }));
    this.select(-1);
  }

  select(index) {
    this.selected = index;
    this.points.forEach((point, i) => {
      const on = i === index;
      point.dot.querySelector('.dot').classList.toggle('is-selected', on);
      const item = this.weakList.children[i];
      item.classList.toggle('is-selected', on);
      item._button.setAttribute('aria-pressed', String(on));
    });
    this.stage.invalidate();
  }

  renderForce() {
    const { shown } = this;
    const reference = this.reference;
    const now = atForce(shown, reference, this.force);
    const breakLoad = shown.breakLoad;
    this.forceValue.replaceChildren(h('span.num', forceText(this.force)), ' N');
    this.slider.setAttribute('aria-valuetext', `${forceText(this.force)} newtons`);

    // verdict
    const firstPart = shown.first >= 0 ? this.parts[shown.first].label : null;
    const firstPoint = this.points?.[0];
    const where = firstPoint && firstPoint.part === shown.first && firstPoint.note ? ` The weakest point is ${lower(firstPoint.note)}.` : '';
    this.verdict.classList.toggle('is-bad', now.broken);
    if (!breakLoad) {
      this.verdict.textContent = 'No Breaking Force Yet';
      const missing = shown.unknownStrength.map((id) => this.parts.find((part) => part.id === id)?.label).filter(Boolean);
      this.verdictSub.textContent = missing.length
        ? `The strength of ${missing.join(', ').toLowerCase()} is not known, so the page cannot say when it breaks. The stress map still shows where the load goes.`
        : 'This result carries no strength to compare the stress with.';
    } else if (now.broken) {
      this.verdict.replaceChildren('Broken at This Force');
      this.verdictSub.textContent = `${firstPart} gives way at about ${newtons(breakLoad)}, and you are past that.${where}`;
    } else {
      this.verdict.replaceChildren('Estimated Failure Load, ', h('span.num', fmt.about(breakLoad)), ' N');
      this.verdictSub.textContent = `${firstPart} goes first.${where} That is about ${kilos(breakLoad)} of push, ${times(breakLoad / reference)} times the tested force.`;
    }

    // numbers at this force
    const used = now.used;
    this.metrics.replaceChildren(
      metricOf('Highest Stress', fmt.sig3(now.peakStress), 'MPa'),
      metricOf('Most Movement', now.peakMove === null ? null : fmt.sig3(now.peakMove), 'mm'),
      metricOf('Strength Used', used === null ? null : (used >= 10 ? 'over 1,000' : fmt.int(used * 100)), '%', used !== null && used >= 1),
    );

    // weak list state at this force
    this.points?.forEach((point, i) => {
      const item = this.weakList.children[i];
      const over = point.breakLoad !== null && this.force >= point.breakLoad;
      item.classList.toggle('is-over', over);
      item._small.textContent = over ? 'Broken at This Force' : (Number.isFinite(point.vm) ? `${fmt.sig3(point.vm * now.factor)} MPa Now` : 'To Break');
    });

    // the picture
    const canMove = !!this.data.u && shown.peakMove !== null;
    this.moveToggle.disabled = !canMove;
    const stiffness = shown === this.result ? (this.result.stiffness || 1) : 1;
    const move = canMove && this.showMove ? (now.factor * this.exaggeration) / stiffness : 0;
    this.moveText.textContent = !canMove ? 'This result has no movement in it.' : (this.showMove ? (this.exaggeration > 1 ? `drawn ${fmt.int(this.exaggeration)}× larger than real, so you can see it` : 'Drawn at Its Real Size') : '');
    this.view.update({ factor: now.factor, scaleMax: this.scaleMax, move });
  }

  renderMethod() {
    const { manifest } = this;
    const used = new Set(Object.values(this.chosen).concat(this.parts.map((part) => part.material)).filter(Boolean));
    const materials = [...used].map((id) => this.library.get(id)).filter(Boolean);
    const blocks = [
      h('p', 'A computer model of these parts was pushed with the tested force and the stress was read off its surface. In this kind of test stress and movement grow in step with the force, which is why the slider can scale one result.'),
      h('p', 'The breaking force is where the first part reaches the strength listed for its material. Real parts can give way sooner: at sharp inside corners, at weld lines, after many thousands of presses, or when hot. Treat the number as a comparison between designs, not a promise.'),
      h('p', 'The colours show von Mises stress, one number that combines pulling, pushing and shearing.'),
    ];
    const caveats = describe(manifest.caveats);
    if (caveats) blocks.push(h('h3.label', 'Not Covered or Not Verified'), caveats);
    const repairs = describe(manifest.repairs);
    if (repairs) blocks.push(h('h3.label', 'What Was Repaired in the Model Before Testing'), repairs);
    const quality = describe(manifest.quality);
    if (quality) blocks.push(h('h3.label', 'Quality of This Result'), quality);
    if (materials.length) {
      blocks.push(h('h3.label', 'Material Numbers Used'), h('dl.facts', materials.map((material) => h('div',
        h('dt', material.fullName || material.name),
        h('dd',
          [Number.isFinite(material.E) ? `Stiffness ${fmt.int(material.E)} MPa` : null, Number.isFinite(material.strength) ? `strength ${fmt.sig3(material.strength)} MPa` : null, Number.isFinite(material.density) ? `${fmt.two(material.density)} g/cm³` : null, material.confidence ? `confidence: ${material.confidence}` : null].filter(Boolean).join(', '),
          material.source ? h('span.row-sub', material.source) : null,
        ),
      ))));
    }
    if (!this.result.consistent) blocks.push(h('div.note.is-attention', h('p', "The breaking force written in this result does not agree with its own weak-point list. The weak-point list is used here.")));
    this.method.replaceChildren(...blocks);
  }

  redraw() { if (this.shown) this.renderForce(); }

  // ----- callouts follow the model -----
  placeCallouts() {
    if (!this.visible || !this.points?.length) return;
    const rect = this.stage.host.getBoundingClientRect();
    const wide = rect.width >= 720;
    const camera = this.stage.camera;
    const world = new THREE.Vector3();
    const toCamera = new THREE.Vector3();
    const placed = [];
    for (const point of this.points) {
      this.view.vertexWorld(point.vertex, world);
      const screen = this.stage.project(world);
      const facing = point.normal ? point.normal.dot(toCamera.copy(camera.position).sub(world)) > 0 : true;
      point.dot.style.transform = `translate(${screen.x.toFixed(1)}px, ${screen.y.toFixed(1)}px) translate(-50%, -50%)`;
      point.dot.classList.toggle('is-behind', !facing);
      point.dot.hidden = !screen.front;
      placed.push({ point, x: screen.x, y: screen.y, visible: screen.front });
    }
    this.labelLayer.hidden = !wide;
    this.leaderSvg.style.display = wide ? '' : 'none';
    if (!wide) return;
    // labels in the right margin, in the same top-to-bottom order as their dots, never overlapping
    const order = placed.filter((entry) => entry.visible).sort((a, b) => a.y - b.y);
    let floor = 56;
    for (const entry of order) {
      const height = entry.point.label.offsetHeight || 24;
      const top = Math.min(Math.max(entry.y - height / 2, floor), rect.height - height - 64);
      floor = top + height + 8;
      entry.point.label.style.top = `${top.toFixed(1)}px`;
      entry.point.label.hidden = false;
      const labelLeft = rect.width - 12 - entry.point.label.offsetWidth;
      const line = entry.point.line;
      line.setAttribute('x1', entry.x.toFixed(1)); line.setAttribute('y1', entry.y.toFixed(1));
      line.setAttribute('x2', labelLeft.toFixed(1)); line.setAttribute('y2', (top + height / 2).toFixed(1));
      line.style.display = '';
    }
    for (const entry of placed) if (!entry.visible) { entry.point.label.hidden = true; entry.point.line.style.display = 'none'; }
  }

  // ----- taking and giving back the stage -----
  show() {
    if (!this.view.mesh) return;
    this.visible = true;
    this.view.setVisible(true);
    this.legend.hidden = false;
    this.overlayRoot.hidden = false;
    this.stage.setLight('even');
    this.stage.setBounds(this.view.bounds);
    this.stage.frame(threeQuarter('-z'), 1.25); // simulation data always has the buttons towards -Z here
    this.stage.onFrame.add(this._frame);
    this.stage.invalidate();
  }

  hide() {
    this.visible = false;
    this.view.setVisible(false);
    if (this.legend) this.legend.hidden = true;
    if (this.overlayRoot) this.overlayRoot.hidden = true;
    this.stage.setLight('studio');
    this.stage.onFrame.delete(this._frame);
    this.stage.invalidate();
  }
}

function metricOf(label, value, unit, bad = false) {
  const known = value !== null && value !== undefined;
  return h(`div.metric${bad ? '.is-bad' : ''}`,
    h('span.label', label),
    known ? h('span.metric-v', h('span.num', String(value)), h('span.unit', unit)) : h('span.metric-v.is-unknown', 'unknown'),
  );
}
