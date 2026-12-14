// Shell materials: one row per mouse saying what its shell is made of and how we know.
// Reads catalog.json (the mice) and shell-materials.json.gz (the materials record).
// State lives in the address: ?q=&brand=&evidence=

import './site.js?v=26d14';
import { loadCatalog, fetchJSON, url, fmt, h, $, foldWords, matchWords } from './data.js';
import { productName, labelText, displayName, familyWord, provenanceWord, clean, words } from './plain.js?v=26d14';

const STATUSES = ['manufacturer_verified', 'manufacturer_partial', 'secondary_only', 'unresolved'];
const HOW = {
  manufacturer_verified: 'The maker confirms this.',
  manufacturer_partial: 'The maker confirms part of this. Some regions are not covered.',
  secondary_only: 'From a product listing. The maker has not confirmed it.',
  unresolved: 'No reliable source was found.',
};

const params = new URLSearchParams(location.search);
// the previous page used ?status=
const wanted = params.get('evidence') || params.get('status') || '';
const state = { q: params.get('q') || '', brand: params.get('brand') || '', evidence: STATUSES.includes(wanted) ? wanted : '' };
const els = { q: $('#q'), brand: $('#brand'), evidence: $('#evidence'), count: $('#count'), clear: $('#clear'), list: $('#list'), stats: $('#stats'), updated: $('#updated') };
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
const sentence = (text) => clean(text).replace(/^./, (c) => c.toUpperCase());

let rows = [];

start().catch((error) => {
  console.error(error);
  els.count.textContent = '';
  els.list.replaceChildren(h('li', h('div.empty', h('h2', 'The Materials Record Could Not Be Loaded'), h('p', 'Check the connection and reload the page.'))));
});

async function start() {
  const [catalog, record] = await Promise.all([loadCatalog(), fetchJSON('shell-materials.json.gz')]);
  const ledger = record.byModel || {};
  rows = catalog.models.map((model) => {
    const entry = ledger[model.id] || null;
    const status = STATUSES.includes(entry?.status) ? entry.status : 'unresolved';
    const { name, qualifier } = displayName(model);
    const family = entry ? familyWord(entry.materialFamily) : null;
    const specific = clean(entry?.specificMaterial || '');
    return {
      model, entry, status, family, specific, short: name, qualifier,
      hay: foldWords(`${model.brand} ${model.name} ${entry?.materialFamily || ''} ${specific} ${family || ''}`),
    };
  }).sort((a, b) => collator.compare(a.model.brand, b.model.brand) || collator.compare(a.short, b.short) || collator.compare(a.model.id, b.model.id));

  // the four totals
  const totals = Object.fromEntries(STATUSES.map((status) => [status, rows.filter((row) => row.status === status).length]));
  [...els.stats.querySelectorAll('.metric')].forEach((metric, index) => {
    metric.querySelector('.metric-v').replaceWith(h('span.metric-v', h('span.num', fmt.int(totals[STATUSES[index]])), h('span.unit', `of ${fmt.int(rows.length)}`)));
  });

  const brands = new Map();
  for (const row of rows) brands.set(row.model.brand, (brands.get(row.model.brand) || 0) + 1);
  els.brand.replaceChildren(
    h('option', { value: '' }, `All Brands (${brands.size})`),
    ...[...brands].sort((a, b) => collator.compare(a[0], b[0])).map(([brand, count]) => h('option', { value: brand }, `${productName(brand)} (${count})`)),
  );
  if (!brands.has(state.brand)) state.brand = '';
  const date = fmt.date(record.updatedAt);
  if (date) els.updated.textContent = `It was last updated on ${date}.`;

  els.q.value = state.q;
  els.brand.value = state.brand;
  els.evidence.value = state.evidence;
  els.q.addEventListener('input', () => { state.q = els.q.value; apply(); });
  els.brand.addEventListener('change', () => { state.brand = els.brand.value; apply(); });
  els.evidence.addEventListener('change', () => { state.evidence = els.evidence.value; apply(); });
  els.clear.addEventListener('click', () => {
    Object.assign(state, { q: '', brand: '', evidence: '' });
    els.q.value = ''; els.brand.value = ''; els.evidence.value = '';
    apply();
    els.q.focus();
  });
  apply(false);
}

function apply(push = true) {
  const typed = foldWords(state.q);
  const shown = rows.filter((row) =>
    (!state.brand || row.model.brand === state.brand) &&
    (!state.evidence || row.status === state.evidence) &&
    matchWords(row.hay, typed));
  const filtered = !!(state.q || state.brand || state.evidence);
  els.count.textContent = filtered ? `${fmt.int(shown.length)} of ${fmt.int(rows.length)} Mice` : `${fmt.int(rows.length)} Mice`;
  els.clear.hidden = !filtered;
  els.list.replaceChildren(...(shown.length
    ? shown.map(line)
    : [h('li', h('div.empty', h('h2', 'Nothing Matches'), h('p', 'Try fewer words or another brand, or clear the filters.')))]));
  if (push) {
    const next = new URLSearchParams();
    if (state.q) next.set('q', state.q);
    if (state.brand) next.set('brand', state.brand);
    if (state.evidence) next.set('evidence', state.evidence);
    const query = next.toString();
    history.replaceState(null, '', `${location.pathname}${query ? `?${query}` : ''}`);
  }
}

/** "rog.asus.com" for a source link, so the words say where it leads. */
function host(address) {
  try { return new URL(address).hostname.replace(/^www\./, ''); } catch { return null; }
}

function line(row) {
  const { model, entry, status, family, specific } = row;
  const known = !!family && status !== 'unresolved';
  // the material as a tag, the same way a part shows it on a mouse page
  const tag = known
    ? h('span.tag', labelText(family), h('span.q', labelText(provenanceWord(status))))
    : h('span.tag.is-unknown', 'Material Not Known');
  const exact = specific && specific.toLowerCase() !== String(entry?.materialFamily || '').toLowerCase().replaceAll('_', ' ') && specific.toLowerCase() !== (family || '').toLowerCase()
    ? sentence(specific)
    : null;
  const regions = (entry?.regions || []).filter((region) => region.scope || region.partScope).map((region) => {
    const what = familyWord(region.materialFamily) || 'Not Known';
    const how = region.status ? ` (${provenanceWord(region.status)})` : '';
    return h('li', `${sentence(words(region.scope || region.partScope))}: ${what.toLowerCase()}${how}`);
  });
  const links = (entry?.sources || []).filter((source) => /^https?:\/\//.test(source.url || '') && host(source.url))
    .map((source) => h('a', { href: source.url, rel: 'noreferrer' }, host(source.url)));
  const notes = (entry?.sources || []).map((source) => clean(source.note || '')).filter(Boolean);
  const scope = entry?.partScope && !/unresolved/i.test(entry.partScope) ? sentence(words(entry.partScope)) : null;

  const details = entry
    ? h('details.disc',
        h('summary', 'Details'),
        h('div.disc-body',
          h('p', HOW[status]),
          notes.map((note) => h('p', note)),
          scope ? h('p', `Applies to: ${scope.replace(/^./, (c) => c.toLowerCase())}.`) : null,
          entry.unresolvedGradeOrLayup ? h('p', `Still open: ${clean(entry.unresolvedGradeOrLayup)}`) : null,
          entry.checkedAt ? h('p.muted', `Checked on ${fmt.date(entry.checkedAt)}.`) : null))
    : h('p.l-how', 'This mouse is not in the materials record yet.');

  return h('li',
    h('div.l-name',
      h('a', { href: url(`mouse.html?id=${encodeURIComponent(model.id)}`) }, `${productName(model.brand)} ${row.short}`),
      row.qualifier ? h('span.l-sub', labelText(row.qualifier)) : null),
    h('div.l-what', tag, exact ? h('p.l-how', labelText(exact)) : null, regions.length ? h('ul.l-regions', regions) : null),
    h('div.l-links', links.length ? [h('span.label', links.length === 1 ? 'Source' : 'Sources'), links] : h('span.muted', 'No Source Found')),
    details);
}
