// The library: every mouse as a calm grid (or list), with search, a brand filter,
// three plain-words filters for what a file contains, and sorting by name, size or weight.
// The page state lives in the address (?q=&brand=&show=&sort=&view=) so a view can be shared.

import './site.js?v=mv45';
import { loadCatalog, fetchOptional, url, fmt, h, $, foldWords, matchWords } from './data.js';
import { KINDS, KIND_ORDER, kindOf, kindLine, displayName, productName, labelText } from './plain.js?v=mv45';

const SORTS = {
  name: { label: 'Name A–Z' },
  longest: { label: 'Longest First', key: (m) => -m.lengthMm },
  shortest: { label: 'Shortest First', key: (m) => m.lengthMm },
  widest: { label: 'Widest First', key: (m) => -m.widthMm },
  lightest: { label: 'Lightest First', key: (m) => m.weightG, weight: true },
  heaviest: { label: 'Heaviest First', key: (m) => (m.weightG === null ? null : -m.weightG), weight: true },
};

const params = new URLSearchParams(location.search);
const state = {
  q: params.get('q') || '',
  brand: params.get('brand') || '',
  show: KIND_ORDER.includes(params.get('show')) || params.get('show') === 'tested' ? params.get('show') : '',
  sort: Object.hasOwn(SORTS, params.get('sort')) ? params.get('sort') : 'name',
  view: params.get('view') === 'list' ? 'list' : 'grid',
};

const els = {
  q: $('#q'), brand: $('#brand'), sort: $('#sort'), chips: $('#chips'), count: $('#count'), clear: $('#clear'),
  results: $('#results'), viewButtons: [...document.querySelectorAll('#view button')],
};

let models = [];
let tested = new Set();
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

start().catch((error) => {
  console.error(error);
  els.results.replaceChildren(h('div.empty', h('h2', 'The Models Could Not Be Loaded'), h('p', 'Check your connection and reload this page.'), h('p', h('a.btn', { href: url('catalog.json') }, 'Open the Model Index'))));
  els.count.textContent = 'Models';
});

async function start() {
  const [catalog, sims] = await Promise.all([loadCatalog(), fetchOptional('sim/index.json?v=mv45', { models: {} })]);
  models = catalog.models.map((model) => {
    const { name, qualifier } = displayName(model);
    return { ...model, short: name, qualifier, kind: kindOf(model).key, hay: foldWords(`${model.source} ${(model.otherSources || []).join(' ')} ${model.otherSources?.some(id => !id.startsWith('official-') && !id.startsWith('fmm-scan-')) ? 'EloShapes' : ''} ${kindOf(model).key === 'board' ? 'PCB circuit board assembly' : ''} ${model.screwStatus === 'present_geometry' ? 'screw screws' : ''} ${model.brand} ${model.name} ${model.id} ${[...(model.catalogAliases || []), ...(model.aliases || [])].join(" ")}`) };
  });
  tested = new Set(models.filter(model => {
    const test = sims.models?.[model.id] || sims.models?.[model.geometryId];
    return test && (test.type !== 'replay' || test.id === model.id);
  }).map((model) => model.id));

  // brand menu, with counts
  // Collapse spelling variants such as UNIUS and Unius into one menu option.
  const brands = new Map();
  const canonical = new Map();
  for (const model of models) {
    const key = model.brand.toLowerCase();
    if (!canonical.has(key)) canonical.set(key, model.brand);
    model.brand = canonical.get(key);
  }
  state.brand = canonical.get(state.brand.toLowerCase()) || '';
  for (const model of models) brands.set(model.brand, (brands.get(model.brand) || 0) + 1);
  els.brand.replaceChildren(
    h('option', { value: '' }, 'All Brands'),
    ...[...brands].sort((a, b) => collator.compare(a[0], b[0])).map(([brand, count]) => h('option', { value: brand }, `${productName(brand)} (${count})`)),
  );
  els.sort.replaceChildren(...Object.entries(SORTS).map(([key, sort]) => h('option', { value: key }, sort.label)));

  const chip = (key, label, title) => h('button', {
    type: 'button', 'aria-pressed': 'false', dataset: { show: key }, title,
    onclick: () => { state.show = key; apply(); },
  }, ['board','parts','shape'].includes(key) ?
    [h('span.filter-full',label), h('span.filter-brief',({board:'PCB',parts:'Parts',shape:'Exterior'})[key])] : label);
  els.chips.replaceChildren(...[
    chip('', 'All', 'All Models'),
    ...KIND_ORDER.map((key) => chip(key, KINDS[key].label, KINDS[key].sentence)),
    tested.size ? chip('tested', 'Simulated', 'Models with Simulation Results') : null,
  ].filter(Boolean));
  if (state.show === 'tested' && !tested.size) state.show = '';

  els.q.value = state.q;
  els.brand.value = state.brand;
  els.sort.value = state.sort;
  els.q.addEventListener('input', () => { state.q = els.q.value; apply(); });
  els.brand.addEventListener('change', () => { state.brand = els.brand.value; apply(); });
  els.sort.addEventListener('change', () => { state.sort = els.sort.value; apply(); });
  els.clear.addEventListener('click', () => { Object.assign(state, { q: '', brand: '', show: '' }); els.q.value = ''; els.brand.value = ''; apply(); els.q.focus(); });
  for (const button of els.viewButtons) button.addEventListener('click', () => { state.view = button.dataset.view; apply(); });
  document.addEventListener('keydown', (event) => {
    if (event.key === '/' && !/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName || '')) { event.preventDefault(); els.q.focus(); }
  });
  apply(false);
}

function apply(push = true) {
  const typed = foldWords(state.q);
  $('#archive-search').href = url('archive.html?q=' + encodeURIComponent(state.q));
  let list = models.filter((model) =>
    (!state.brand || model.brand === state.brand) &&
    (!state.show || (state.show === 'tested' ? tested.has(model.id) : model.kind === state.show)) &&
    matchWords(model.hay, typed));

  const sort = SORTS[state.sort];
  const byName = (a, b) => collator.compare(a.brand, b.brand) || collator.compare(a.short, b.short) || collator.compare(a.id, b.id);
  let unknown = 0;
  if (sort.key) {
    // a mouse with no number for this sort goes to the end, whichever way the sort runs
    const known = list.filter((model) => sort.key(model) !== null && Number.isFinite(sort.key(model)));
    const rest = list.filter((model) => !known.includes(model));
    unknown = rest.length;
    list = known.sort((a, b) => sort.key(a) - sort.key(b) || byName(a, b)).concat(rest.sort(byName));
  } else list.sort(byName);

  // controls reflect the state
  for (const chipButton of els.chips.children) chipButton.setAttribute('aria-pressed', String(chipButton.dataset.show === state.show));
  for (const button of els.viewButtons) button.setAttribute('aria-pressed', String(button.dataset.view === state.view));
  const filtered = !!(state.q || state.brand || state.show);
  els.clear.hidden = !filtered;
  els.count.textContent = fmt.int(list.length) + (list.length === 1 ? ' Model' : ' Models');
  $('#archive-search').hidden = !state.q.trim();
  const note = $('#sort-note');
  note.hidden = !sort.weight || !unknown;
  note.textContent = unknown === 1 ? 'One mouse with no listed weight appears last.' : unknown + ' mice with no listed weight appear last.';

  if (push) {
    const next = new URLSearchParams();
    if (params.has('v')) next.set('v',params.get('v'));
    if (params.has('mark')) {
      next.set('mark', params.get('mark'));
      const mode = document.documentElement.dataset.theme;
      if (mode) next.set('theme', mode);
    }
    if (state.q) next.set('q', state.q);
    if (state.brand) next.set('brand', state.brand);
    if (state.show) next.set('show', state.show);
    if (state.sort !== 'name') next.set('sort', state.sort);
    if (state.view !== 'grid') next.set('view', state.view);
    const query = next.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}`);
  }

  if (!list.length) {
    els.results.className = '';
    els.results.replaceChildren(h('div.empty', h('h2', 'No Matching Mice'), h('p', 'Try a shorter name or remove a filter.')));
    return;
  }
  els.results.className = state.view === 'list' ? 'list' : 'grid';
  els.results.replaceChildren(...(state.view === 'list' ? [listHead(), ...list.map(row)] : list.map(card)));
}

const link = (model) => url('mouse.html?id=' + encodeURIComponent(model.id) + (state.show === 'tested' ? '#stress' : ''));
const thumb = (model) => (model.thumb
  ? h('img', { src: url(model.thumb), alt: '', loading: 'lazy', decoding: 'async', width: '480', height: '360' })
  : h('span.no-thumb', 'No Picture Yet'));
const modelDetails = (model) => {
  const source = model.findMyMouse ? 'FindMyMouse' : model.source === 'EloShapes' ? 'EloShapes' : model.download?.format;
  return [kindLine(model), source, tested.has(model.id) && 'Stress Test'].filter(Boolean);
};

function detailLabels(details) {
  return details.map((text, index) => h('span', index ? h('span.divider', ', ') : null, text));
}

function card(model) {
  const details = modelDetails(model);
  if (model.qualifier) details.push(labelText(model.qualifier));
  return h('a.card', { href: link(model) },
    h('span.card-thumb', thumb(model)),
    h('span.card-name', productName(model.brand) + ' ' + model.short),
    h('span.card-line', detailLabels(details)),
    h('span.card-nums.num',
      h('span', `${fmt.int(model.lengthMm)} × ${fmt.int(model.widthMm)} × ${fmt.int(model.heightMm)}`, h('span.u', ' mm')),
      model.weightG === null ? null : h('span', fmt.short(model.weightG), h('span.u', ' g')),
    ),
  );
}

function listHead() {
  return h('div.list-head.label', { 'aria-hidden': 'true' },
    h('span.c-thumb'), h('span.c-name', 'Mouse'), h('span.c-what', 'Model Type'),
    h('span.c-num', 'Length (mm)'), h('span.c-num', 'Width (mm)'), h('span.c-num', 'Height (mm)'), h('span.c-num', 'Weight (g)'));
}

// One row. On a phone it reads as three short lines beside the picture; on a wide screen the
// numbers sit in columns (see .list in site.css), so the same markup serves both.
function row(model) {
  return h('a.list-row', { href: link(model) },
    h('span.c-thumb', thumb(model)),
    h('span.c-name', h('strong', `${productName(model.brand)} ${model.short}`), model.qualifier ? h('span', labelText(model.qualifier)) : null),
    h('span.c-what', detailLabels(modelDetails(model))),
    h('span.c-num.num', fmt.one(model.lengthMm)),
    h('span.c-num.num', fmt.one(model.widthMm)),
    h('span.c-num.num', fmt.one(model.heightMm)),
    model.weightG === null ? h('span.c-num.is-unknown', 'Not Listed') : h('span.c-num.num', fmt.short(model.weightG)),
    h('span.c-size.num',
      h('span', `${fmt.int(model.lengthMm)} × ${fmt.int(model.widthMm)} × ${fmt.int(model.heightMm)}`, h('span.u', ' mm')),
      model.weightG === null ? null : h('span', fmt.short(model.weightG), h('span.u', ' g'))),
  );
}
