// Sources and licences page: counts the models per source from catalog.json, and shows the
// model notices in full so they can be read without leaving the page. Everything this fills in
// has a plain link beside it, so the page still does its job if this script does not run.

import './site.js';
import { loadCatalog, url, fmt, h, $ } from './data.js';

const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });

loadCatalog().then((catalog) => {
  // one row per source name, with the site it points at and how many models came from it
  const groups = new Map();
  for (const model of catalog.models) {
    const name = String(model.source || 'Source not recorded').trim();
    if (!groups.has(name)) groups.set(name, { name, count: 0, brands: new Set(), sites: new Map() });
    const group = groups.get(name);
    group.count += 1;
    group.brands.add(model.brand);
    try {
      // "www.example.com" and "example.com" count as one site; the address linked is one that the data uses
      const site = new URL(model.sourceUrl);
      const key = site.hostname.replace(/^www\./, '');
      if (!group.sites.has(key)) group.sites.set(key, site.origin);
    } catch { /* a bad address is simply not linked */ }
  }
  // Link the source's own site when there is exactly one and it is not a general file host;
  // the exact page for each model is on its mouse page and in the downloads list.
  const SHARED_HOSTS = /(^|\.)(github\.com|githubusercontent\.com)$/;
  for (const group of groups.values()) {
    const [[host, origin] = []] = group.sites;
    group.origin = group.sites.size === 1 && !SHARED_HOSTS.test(host) ? origin : null;
  }
  const rows = [...groups.values()].sort((a, b) => b.count - a.count || collator.compare(a.name, b.name));
  $('#source-list').replaceChildren(...rows.map((group) => {
    const maker = /official/i.test(group.name);
    const title = maker ? `${group.name.replace(/\s+official.*$/i, '')}, from the maker` : group.name;
    const brands = [...group.brands].sort(collator.compare);
    const sub = maker
      ? 'The brand’s own 3D files.'
      : `Covers ${brands.length} ${brands.length === 1 ? 'brand' : 'brands'} in this library.`;
    return h('li',
      h('span', group.origin ? h('a', { href: group.origin, rel: 'noreferrer' }, title) : title, h('span.row-sub', sub)),
      h('span.row-end.num', `${fmt.int(group.count)} ${group.count === 1 ? 'model' : 'models'}`));
  }));
}).catch(() => {
  $('#source-list').replaceChildren(h('li', h('span', 'The list could not be loaded. ', h('a', { href: url('catalog.json') }, 'catalog.json'), ' names the source of every model.')));
});

fetch(url('MODEL-NOTICES.txt'))
  .then((response) => (response.ok ? response.text() : Promise.reject(new Error(String(response.status)))))
  .then((text) => { $('#notice-text').textContent = text.trim(); })
  .catch(() => { /* the fallback sentence and the link above it stay */ });
