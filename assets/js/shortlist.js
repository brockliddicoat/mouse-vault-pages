// Shortlist: choose the mice to be finished and tested next, and put them in order.
//
// Data read:   priority-catalog.json (every mouse we know of, with or without a model),
//              catalog.json (what the library actually holds), sim/index.json (which have a stress test).
// Data kept:   the list lives in this browser under localStorage "mouse-vault-priorities-v1",
//              in the same shape the previous version of this page wrote, so an existing list
//              and exported files keep working:
//              { schemaVersion: 1, updatedAt, items: [{ id, modelId, viewerId, name, brand, note, focus, addedAt, updatedAt, rank }] }

import { productName } from './plain.js?v=mv49';
import { toast, saveBlob } from './site.js?v=mv49';
import { fetchJSON, fetchOptional, url, fmt, h, $, foldWords, matchWords } from './data.js';

const KEY = 'mouse-vault-priorities-v1';
const STEP = 100; // rows drawn at a time
const HAVE = {
  board: 'With PCB',
  parts: 'Shell and Parts',
  shape: 'Exterior Only',
  none: 'No Model Yet',
};
const FROM_CATEGORY = { full: 'board', almost: 'board', partial: 'parts', scan: 'shape', assembly: 'board', research: 'none' };
// the previous page used ?availability=almost|partial|scan|research
const OLD_HAVE = { full: 'board', almost: 'board', partial: 'parts', scan: 'shape', research: 'none' };
const BLOCKERS = {
  au: 'Not Every Part Has Been Checked',
  ig: 'Parts Are Missing from the File',
  hs: 'Only an Old Outside Scan Exists',
};
const FOCUS = [['hump', 'Press on the Hump'], ['grip', 'Squeeze the Sides']];

const params = new URLSearchParams(location.search);
const state = {
  q: params.get('q') || '',
  brand: params.get('brand') || '',
  have: params.get('have') in HAVE ? params.get('have') : OLD_HAVE[params.get('availability')] || '',
  major: params.get('scope') !== 'all',
  limit: STEP,
};
const els = {
  q: $('#q'), brand: $('#brand'), have: $('#have'), count: $('#count'), models: $('#models'), more: $('#more'),
  scope: [...document.querySelectorAll('#scope button')], pickList: $('#pick-list'), pickEmpty: $('#pick-empty'),
  pickCount: $('#pick-count'), exportButton: $('#export'), importButton: $('#import'), importFile: $('#import-file'),
  saveState: $('#save-state'), jump: $('#jump'), jumpCount: $('#jump-count'), simState: $('#sim-state'),
};
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
// "Logitech G203 / official parts" is shown as "Logitech G203"
const tidy = (name) => String(name || '').replace(/\s*[·•]\s*(official.*|detailed.*)$/i, '').trim();
const now = () => new Date().toISOString();

let catalog = [];
let definitions = {};
let queue = [];
let openNote = null; // id of the shortlist row whose note is open, kept across redraws

// ---------- the saved list ----------
try {
  const stored = JSON.parse(localStorage.getItem(KEY) || '{}');
  if (Array.isArray(stored.items)) queue = stored.items.filter((item) => item && typeof item.id === 'string' && typeof item.name === 'string').slice(0, 500);
} catch {
  storageTrouble();
}

function storageTrouble() {
  els.saveState.textContent = 'This browser will not keep the list. Save it as a file before you leave the page.';
  els.saveState.classList.remove('muted');
}

function save() {
  const payload = { schemaVersion: 1, updatedAt: now(), items: queue.map((item, index) => ({ ...item, rank: index + 1 })) };
  try {
    localStorage.setItem(KEY, JSON.stringify(payload));
    els.saveState.textContent = 'Kept in this browser. Save it as a file to share it or to keep a copy.';
    els.saveState.classList.add('muted');
  } catch {
    storageTrouble();
  }
  return payload;
}

const find = (id) => catalog.find((model) => model.id === id || model.viewerId === id || model.catalogId === id);
const chosen = (id) => queue.some((item) => item.id === id);

function add(model, note = '', focus = ['hump', 'grip']) {
  if (chosen(model.id)) return;
  queue.push({
    id: model.id, modelId: model.id, viewerId: model.viewerId || model.catalogId || null, name: tidy(model.name), brand: model.brand,
    note: String(note).slice(0, 1200), focus, addedAt: now(), updatedAt: now(),
  });
  save();
  draw();
  toast(`${tidy(model.name)} Added`);
}

function remove(id) {
  const item = queue.find((entry) => entry.id === id);
  queue = queue.filter((entry) => entry.id !== id);
  if (openNote === id) openNote = null;
  save();
  draw();
  if (item) toast(`${item.name} Removed`);
}

function move(index, direction) {
  const target = index + direction;
  if (target < 0 || target >= queue.length) return;
  [queue[index], queue[target]] = [queue[target], queue[index]];
  save();
  drawQueue();
  // keep the keyboard on the row that moved
  els.pickList.children[target]?.querySelector(direction < 0 ? '[data-move="-1"]:not(:disabled)' : '[data-move="1"]:not(:disabled)')?.focus();
}

// ---------- drawing ----------
function haveOf(model) {
  return FROM_CATEGORY[model.assemblyCategory] || FROM_CATEGORY[model.geometryStatus] || 'none';
}

function subline(model) {
  const parts = [productName(model.brand), HAVE[haveOf(model)]];
  for (const code of model.blockers || []) {
    const words = BLOCKERS[code] || String(definitions[code] || code).replaceAll('_', ' ');
    // "No model yet" already says what an old scan would add
    if (!(haveOf(model) === 'none' && code === 'hs')) parts.push(words);
  }
  return parts.join(', ');
}

function drawModels() {
  const typed = foldWords(state.q);
  const list = catalog.filter((model) =>
    (!state.major || model.majorBrand) &&
    (!state.brand || model.brand === state.brand) &&
    (!state.have || haveOf(model) === state.have) &&
    matchWords(model.hay, typed));
  const shown = list.slice(0, state.limit);
  els.count.textContent = `${fmt.int(list.length)} ${list.length === 1 ? 'Mouse' : 'Mice'}${list.length > shown.length ? `, Showing the First ${fmt.int(shown.length)}` : ''}`;
  els.more.hidden = list.length <= shown.length;
  els.more.textContent = `Show ${fmt.int(Math.min(STEP, list.length - shown.length))} More`;
  if (!list.length) {
    els.models.replaceChildren(h('li.is-empty', 'Nothing matches. Try another name, or switch to all brands.'));
    return;
  }
  els.models.replaceChildren(...shown.map((model) => {
    const on = chosen(model.id);
    const name = productName(tidy(model.name));
    const page = model.inLibrary ? url(`mouse.html?id=${encodeURIComponent(model.viewerId || model.id)}`) : null;
    return h('li', { dataset: { id: model.id } },
      h('div.a-name', page ? h('a', { href: page }, name) : h('strong', name), h('span', subline(model))),
      h('button.btn', {
        type: 'button', 'aria-pressed': String(on), 'aria-label': `${on ? 'Remove' : 'Add'} ${name}`,
        onclick: (event) => {
          if (chosen(model.id)) remove(model.id); else add(model);
          // the list was redrawn: put the keyboard back on the same button
          if (event.detail === 0) els.models.querySelector(`[data-id="${CSS.escape(model.id)}"] button`)?.focus();
        },
      }, on ? 'Added' : 'Add'));
  }));
}

function drawQueue() {
  els.pickCount.textContent = queue.length ? String(queue.length) : '';
  els.jumpCount.textContent = String(queue.length);
  els.jump.hidden = !queue.length;
  els.pickEmpty.hidden = !!queue.length;
  els.exportButton.disabled = !queue.length;
  els.pickList.replaceChildren(...queue.map((item, index) => {
    const model = find(item.id);
    const note = h('textarea.input', { rows: '3', maxlength: '1200', placeholder: 'The side wall flexes near my thumb.', 'aria-label': `What to focus on for ${item.name}` });
    note.value = item.note || '';
    note.addEventListener('input', () => { item.note = note.value.slice(0, 1200); item.updatedAt = now(); save(); summary.textContent = summaryText(item); });
    const checks = FOCUS.map(([key, words]) => {
      const box = h('input', { type: 'checkbox' });
      box.checked = !Array.isArray(item.focus) || item.focus.includes(key);
      box.addEventListener('change', () => {
        const current = new Set(Array.isArray(item.focus) ? item.focus : ['hump', 'grip']);
        if (box.checked) current.add(key); else current.delete(key);
        item.focus = FOCUS.map(([name]) => name).filter((name) => current.has(name));
        item.updatedAt = now();
        save();
        summary.textContent = summaryText(item);
      });
      return h('label', box, words);
    });
    const summary = h('span', summaryText(item));
    const details = h('details.disc', { ontoggle: (event) => { if (event.target.open) openNote = item.id; else if (openNote === item.id) openNote = null; } },
      h('summary', 'Note and Tests'),
      h('div.disc-body', h('label.field', h('span.label', 'Test Notes'), note), h('div.checks', checks)));
    details.open = openNote === item.id;
    const page = model?.inLibrary ? url(`mouse.html?id=${encodeURIComponent(model.viewerId || model.id)}`) : null;
    return h('li',
      h('span.p-rank.num', String(index + 1).padStart(2, '0')),
      h('div.p-name', page ? h('a', { href: page }, productName(item.name)) : h('strong', productName(item.name)), summary),
      h('div.p-tools',
        h('button.btn', { type: 'button', dataset: { move: '-1' }, disabled: index === 0, 'aria-label': `Move ${item.name} up`, onclick: () => move(index, -1) }, 'Up'),
        h('button.btn', { type: 'button', dataset: { move: '1' }, disabled: index === queue.length - 1, 'aria-label': `Move ${item.name} down`, onclick: () => move(index, 1) }, 'Down'),
        h('button.btn.btn-quiet', { type: 'button', 'aria-label': `Remove ${item.name} from the shortlist`, onclick: () => remove(item.id) }, 'Remove')),
      details);
  }));
}

function summaryText(item) {
  const tests = FOCUS.filter(([key]) => !Array.isArray(item.focus) || item.focus.includes(key)).map(([, words]) => words);
  const lead = `${productName(item.brand)}, ${tests.length ? `Tests Include ${tests.join(', ')}` : 'No Test Chosen'}`;
  return item.note ? `${lead}, “${item.note.length > 80 ? `${item.note.slice(0, 80)}…` : item.note}”` : lead;
}

function draw() {
  drawModels();
  drawQueue();
}

function drawBrands() {
  const brands = [...new Set(catalog.filter((model) => !state.major || model.majorBrand).map((model) => model.brand))].sort(collator.compare);
  els.brand.replaceChildren(h('option', { value: '' }, state.major ? `All Major Brands (${brands.length})` : `All Brands (${brands.length})`), ...brands.map((brand) => h('option', { value: brand }, productName(brand))));
  if (!brands.includes(state.brand)) state.brand = '';
  els.brand.value = state.brand;
  for (const button of els.scope) button.setAttribute('aria-pressed', String((button.dataset.scope === 'major') === state.major));
}

// ---------- controls ----------
els.q.value = state.q;
els.have.value = state.have;
els.q.addEventListener('input', () => { state.q = els.q.value; state.limit = STEP; drawModels(); });
els.brand.addEventListener('change', () => { state.brand = els.brand.value; state.limit = STEP; drawModels(); });
els.have.addEventListener('change', () => { state.have = els.have.value; state.limit = STEP; drawModels(); });
els.more.addEventListener('click', () => { state.limit += STEP; drawModels(); });
for (const button of els.scope) {
  button.addEventListener('click', () => { state.major = button.dataset.scope === 'major'; state.limit = STEP; drawBrands(); drawModels(); });
}

els.exportButton.addEventListener('click', () => {
  const data = { ...save(), kind: 'mouse_vault_priorities', liveSite: location.origin, simulationStatus: 'preparation_requested_not_solver_ready' };
  saveBlob(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }), `mouse-vault-priorities-${now().slice(0, 10)}.json`);
  toast('List Saved as a File');
});
els.importButton.addEventListener('click', () => els.importFile.click());
els.importFile.addEventListener('change', async () => {
  const file = els.importFile.files[0];
  if (!file) return;
  try {
    if (file.size > 1_000_000) throw new Error('too large');
    const data = JSON.parse(await file.text());
    if (!Array.isArray(data.items) || data.items.length > 500) throw new Error('not a list');
    let added = 0;
    for (const item of data.items) {
      const model = find(item.id || item.modelId || item.viewerId);
      if (!model || chosen(model.id)) continue;
      queue.push({
        id: model.id, modelId: model.id, viewerId: model.viewerId || null, name: tidy(model.name), brand: model.brand,
        note: String(item.note || '').slice(0, 1200),
        focus: Array.isArray(item.focus) ? item.focus.filter((key) => ['hump', 'grip'].includes(key)) : ['hump', 'grip'],
        addedAt: now(), updatedAt: now(),
      });
      added += 1;
    }
    save();
    draw();
    toast(added === 1 ? '1 Mouse Added from the File' : `${added} Mice Added from the File`);
  } catch {
    toast('That file could not be read. Choose a list saved from this page.');
  } finally {
    els.importFile.value = '';
  }
});

// another tab changed the list
window.addEventListener('storage', (event) => {
  if (event.key !== KEY) return;
  try {
    const data = JSON.parse(event.newValue || '{}');
    if (Array.isArray(data.items)) { queue = data.items; draw(); }
  } catch { /* keep what we have */ }
});

// ---------- start ----------
drawQueue();
start();

async function start() {
  try {
    const [data, library, sims] = await Promise.all([
      fetchJSON('priority-catalog.json'),
      fetchJSON('catalog.json'),
      fetchOptional('sim/index.json?v=mv49', { models: {} }),
    ]);
    const byId = new Map(library.models.map((model) => [model.id, model]));
    definitions = data.blockerDefinitions || {};
    catalog = (Array.isArray(data) ? data : data.models || data.entries || []).map((row) => {
      const match = byId.get(row.viewerId || row.catalogId || row.id);
      return { ...row, assemblyCategory: match?.category, inLibrary: !!match, hay: foldWords(`${row.brand} ${row.name}`) };
    });
    if (!catalog.length) throw new Error('empty list');
    catalog.sort((a, b) => collator.compare(a.brand, b.brand) || collator.compare(a.name, b.name));

    const tested = Object.keys(sims.models || {}).length;
    els.simState.textContent = tested
      ? `${fmt.int(tested)} ${tested === 1 ? 'mouse has' : 'mice have'} a stress test so far.`
      : 'No mouse has a stress test yet.';

    // a link from elsewhere can point at one mouse: ?model=<id>
    const wanted = params.get('model') && find(params.get('model'));
    if (wanted) {
      state.q = tidy(wanted.name);
      els.q.value = state.q;
      if (!wanted.majorBrand) state.major = false;
    }
    drawBrands();
    draw();
    if (wanted) $('#add').scrollIntoView();
  } catch (error) {
    console.error(error);
    els.count.textContent = 'The list of mice could not be loaded.';
    els.models.replaceChildren(h('li.is-empty', 'Reload the page to try again. Your saved shortlist is still in this browser.'));
  }
}
