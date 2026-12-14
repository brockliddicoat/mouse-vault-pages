// Downloads page. The list itself is plain HTML written by tools/build_static_pages.py, so every
// link works with no JavaScript; this module only adds the search box, the brand menu and the
// three "what is in the file" filters, and keeps them in the address so a view can be shared.

import './site.js';
import { foldWords, matchWords, fmt, $, $$ } from './data.js';

const KINDS = ['board', 'parts', 'shape'];
// the previous site used ?category=almost|partial|scan
const OLD_CATEGORY = { full: 'board', almost: 'board', partial: 'parts', scan: 'shape' };

const rows = $$('#list > li').map((element) => ({
  element, brand: element.dataset.brand, kind: element.dataset.kind, hay: (element.dataset.hay || '').split(' '),
}));
const els = { tools: $('#tools'), q: $('#q'), brand: $('#brand'), chips: $$('#chips .chip'), count: $('#count'), clear: $('#clear'), none: $('#none') };

const params = new URLSearchParams(location.search);
const state = {
  q: params.get('q') || '',
  brand: [...els.brand.options].some((option) => option.value === params.get('brand')) ? params.get('brand') : '',
  show: KINDS.includes(params.get('show')) ? params.get('show') : OLD_CATEGORY[params.get('category')] || '',
};

function apply(push = true) {
  const typed = foldWords(state.q);
  let shown = 0;
  for (const row of rows) {
    const keep = (!state.brand || row.brand === state.brand) && (!state.show || row.kind === state.show) && matchWords(row.hay, typed);
    row.element.hidden = !keep;
    if (keep) shown += 1;
  }
  const filtered = !!(state.q || state.brand || state.show);
  els.count.textContent = filtered ? `${fmt.int(shown)} of ${fmt.int(rows.length)} models` : `${fmt.int(rows.length)} models`;
  els.clear.hidden = !filtered;
  els.none.hidden = shown > 0;
  for (const chip of els.chips) chip.setAttribute('aria-pressed', String(chip.dataset.show === state.show));
  if (push) {
    const next = new URLSearchParams();
    if (state.q) next.set('q', state.q);
    if (state.brand) next.set('brand', state.brand);
    if (state.show) next.set('show', state.show);
    const query = next.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}${location.hash}`);
  }
}

els.q.value = state.q;
els.brand.value = state.brand;
els.q.addEventListener('input', () => { state.q = els.q.value; apply(); });
els.brand.addEventListener('change', () => { state.brand = els.brand.value; apply(); });
for (const chip of els.chips) chip.addEventListener('click', () => { state.show = chip.dataset.show; apply(); });
els.clear.addEventListener('click', () => {
  Object.assign(state, { q: '', brand: '', show: '' });
  els.q.value = '';
  els.brand.value = '';
  apply();
  els.q.focus();
});
els.tools.hidden = false;
apply(false);
