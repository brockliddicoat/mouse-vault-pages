// The library: every mouse as a calm grid (or list), with search, a brand filter,
// three plain-words filters for what a file contains, and sorting by name, size or weight.
// The page state lives in the address (?q=&brand=&show=&sort=&view=) so a view can be shared.

import './site.js';
import { loadCatalog, fetchOptional, url, fmt, h, $, foldWords, matchWords } from './data.js';
import { KINDS, KIND_ORDER, kindOf, kindLine, displayName } from './plain.js';

const SORTS = {
  name: { label: 'Name, A to Z' },
  longest: { label: 'Longest first', key: (m) => -m.lengthMm },
  shortest: { label: 'Shortest first', key: (m) => m.lengthMm },
  widest: { label: 'Widest first', key: (m) => -m.widthMm },
  lightest: { label: 'Lightest first', key: (m) => m.weightG, weight: true },
  heaviest: { label: 'Heaviest first', key: (m) => (m.weightG === null ? null : -m.weightG), weight: true },
};

const params = new URLSearchParams(location.search);
const state = {
  q: params.get('q') || '',
  brand: params.get('brand') || '',
  show: KIND_ORDER.includes(params.get('show')) || params.get('show') === 'tested' ? params.get('show') : '',
  sort: params.get('sort') in SORTS ? params.get('sort') : 'name',
  view: params.get('view') === 'list' ? 'list' : 'grid',
};

const els = {
  q: $('#q'), brand: $('#brand'), sort: $('#sort'), chips: $('#chips'), count: $('#count'), clear: $('#clear'),
  results: $('#results'), viewButtons: [...document.querySelectorAll('#view button')], lede: $('#lede'),
};

let models = [];
let tested = new Set();
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

start().catch((error) => {
  console.error(error);
  els.results.replaceChildren(h('div.empty', h('h2', 'The library could not be loaded'), h('p', 'Check your connection and reload this page.'), h('p', h('a.btn', { href: url('catalog.json') }, 'Open the model index'))));
  els.count.textContent = '';
});

async function start() {
  const [catalog, sims] = await Promise.all([loadCatalog(), fetchOptional('sim/index.json', { models: {} })]);
  models = catalog.models.map((model) => {
    const { name, qualifier } = displayName(model);
    return { ...model, short: name, qualifier, kind: kindOf(model).key, hay: foldWords(`${model.source} ${(model.otherSources || []).join(' ')} ${model.otherSources?.some(id => !id.startsWith('official-') && !id.startsWith('fmm-scan-')) ? 'EloShapes' : ''} ${kindOf(model).key === 'board' ? 'PCB circuit board assembly' : ''} ${model.screwStatus === 'present_geometry' ? 'screw screws' : ''} ${model.brand} ${model.name} ${model.id} ${[...(model.catalogAliases || []), ...(model.aliases || [])].join(" ")}`) };
  });
  tested = new Set(models.filter((model) => model.id in (sims.models || {}) || model.geometryId in (sims.models || {})).map((model) => model.id));
  els.lede.textContent = fmt.int(models.length) + ' models. Choose a mouse to explore its shape or download its STL or STEP file.';

  // brand menu, with counts
  const brands = new Map();
  for (const model of models) brands.set(model.brand, (brands.get(model.brand) || 0) + 1);
  els.brand.replaceChildren(
    h('option', { value: '' }, `All brands (${brands.size})`),
    ...[...brands].sort((a, b) => collator.compare(a[0], b[0])).map(([brand, count]) => h('option', { value: brand }, `${brand} (${count})`)),
  );
  if (state.brand && !brands.has(state.brand)) state.brand = '';
  els.sort.replaceChildren(...Object.entries(SORTS).map(([key, sort]) => h('option', { value: key }, sort.label)));

  // the plain-words filters
  const counts = Object.fromEntries(KIND_ORDER.map((key) => [key, models.filter((model) => model.kind === key).length]));
  const chip = (key, label, count, title) => h('button.chip', { type: 'button', 'aria-pressed': 'false', dataset: { show: key }, title, onclick: () => { state.show = key; apply(); } }, label, h('span.num', String(count)));
  els.chips.replaceChildren(...[
    chip('', 'All', models.length, 'Every model in the library'),
    ...KIND_ORDER.map((key) => chip(key, KINDS[key].label, counts[key], KINDS[key].sentence)),
    tested.size ? chip('tested', 'Stress-tested', tested.size, 'Models with a stress test you can explore') : null,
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
  const noun = list.length === 1 ? 'mouse' : 'mice';
  els.count.textContent = `${fmt.int(list.length)} ${noun}${filtered ? ` of ${fmt.int(models.length)}` : ''}${sort.weight && unknown ? ` · ${unknown} with no listed weight are at the end` : ''}`;

  if (push) {
    const next = new URLSearchParams();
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
    els.results.replaceChildren(h('div.empty', h('h2', 'Nothing matches'), h('p', 'Try fewer words or another brand, or clear the filters.'), h('p', h('button.btn', { type: 'button', onclick: () => els.clear.click() }, 'Clear filters'))));
    return;
  }
  els.results.className = state.view === 'list' ? 'list' : 'grid';
  els.results.replaceChildren(...(state.view === 'list' ? [listHead(), ...list.map(row)] : list.map(card)));
}

const link = (model) => url(`mouse.html?id=${encodeURIComponent(model.id)}`);
const thumb = (model) => (model.thumb
  ? h('img', { src: url(model.thumb), alt: '', loading: 'lazy', decoding: 'async', width: '480', height: '360' })
  : h('span.no-thumb', 'No picture yet'));
const whatLine = (model) => `${model.findMyMouse ? 'FMM · ' : ''}${kindLine(model)}${tested.has(model.id) ? ' · stress-tested' : ''}`;

function card(model) {
  return h('a.card', { href: link(model) },
    h('span.card-thumb', thumb(model)),
    h('span.card-brand', model.brand),
    h('span.card-name', model.short),
    h('span.card-line', model.qualifier ? `${whatLine(model)} · ${model.qualifier}` : whatLine(model)),
    h('span.card-nums.num',
      h('span', `${fmt.int(model.lengthMm)} × ${fmt.int(model.widthMm)} × ${fmt.int(model.heightMm)}`, h('span.u', ' mm')),
      model.weightG === null ? null : h('span', fmt.short(model.weightG), h('span.u', ' g')),
    ),
  );
}

function listHead() {
  return h('div.list-head.label', { 'aria-hidden': 'true' },
    h('span.c-thumb'), h('span.c-name', 'Mouse'), h('span.c-what', 'In the file'),
    h('span.c-num', 'Length mm'), h('span.c-num', 'Width mm'), h('span.c-num', 'Height mm'), h('span.c-num', 'Weight g'));
}

// One row. On a phone it reads as three short lines beside the picture; on a wide screen the
// numbers sit in columns (see .list in site.css), so the same markup serves both.
function row(model) {
  return h('a.list-row', { href: link(model) },
    h('span.c-thumb', thumb(model)),
    h('span.c-name', h('strong', `${model.brand} ${model.short}`), model.qualifier ? h('span', model.qualifier) : null),
    h('span.c-what', whatLine(model)),
    h('span.c-num.num', fmt.one(model.lengthMm)),
    h('span.c-num.num', fmt.one(model.widthMm)),
    h('span.c-num.num', fmt.one(model.heightMm)),
    model.weightG === null ? h('span.c-num.is-unknown', 'not listed') : h('span.c-num.num', fmt.short(model.weightG)),
    h('span.c-size.num',
      h('span', `${fmt.int(model.lengthMm)} × ${fmt.int(model.widthMm)} × ${fmt.int(model.heightMm)}`, h('span.u', ' mm')),
      model.weightG === null ? null : h('span', fmt.short(model.weightG), h('span.u', ' g'))),
  );
}
