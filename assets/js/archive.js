// Extra name matches live in Browse so older sources do not need a second search.
import { productName } from './plain.js?v=mv47';
import { fetchJSON, h, $, url, foldWords, matchWords, fmt } from './data.js';

const host = $('#other-models'), list = $('#archived'), more = $('#more');
let records, results = [], request = 0;

function append(start, count) {
  for (const m of results.slice(start, start + count)) {
    const link = url('mouse.html?id=' + encodeURIComponent(m.id));
    list.append(h('li', h('span', h('a', {href:link},productName(m.name)),
      h('span.row-sub', productName(m.source) + ', ' + fmt.one(m.lengthMm) + ' mm')),
      h('span.row-end', 'STL')));
  }
  more.hidden = list.childElementCount >= results.length;
}
more.addEventListener('click', () => {
  const first = list.childElementCount;
  append(first, 30);
  list.children[first]?.querySelector('a')?.focus({preventScroll:true});
});
host.addEventListener('toggle', () => {
  if (host.open && !list.childElementCount) append(0, 15);
});

export async function matchEarlier({q,brand,show,sort}, primaryCount, fromBookmark) {
  const current = ++request;
  host.hidden = true;
  list.replaceChildren();
  if ((show && show !== 'shape') || (!q.trim() && !brand && !show && !fromBookmark)) return;
  try {
    records ||= fetchJSON('archive.json').then(({models}) => models.map(m => ({
      ...m, words:foldWords([m.name,m.id,m.source,...(m.aliases || [])].join(' ')),
    })));
    const all = await records;
    if (request !== current) return;
    const terms = foldWords(q);
    results = all.filter(m => (!brand || brand.toLowerCase() === m.brand.toLowerCase()) && matchWords(m.words,terms));
    if (!results.length) return;
    const collator = new Intl.Collator('en',{numeric:true,sensitivity:'base'});
    results.sort((a,b) => {
      const size = sort === 'longest' ? b.lengthMm-a.lengthMm : sort === 'shortest' ? a.lengthMm-b.lengthMm :
        sort === 'widest' ? b.widthMm-a.widthMm : 0;
      return size || collator.compare(a.name,b.name);
    });
    $('#other-count').textContent = fmt.int(results.length)+(results.length === 1 ? ' Earlier Scan' : ' Earlier Scans');
    host.hidden = false;
    host.open = !primaryCount || fromBookmark;
    if (host.open) append(0,15);
    if (!primaryCount) {
      $('#results').replaceChildren();
      $('#count').textContent = fmt.int(results.length)+(results.length === 1 ? ' Scan' : ' Scans');
    }
    if (fromBookmark) host.scrollIntoView({block:'start'});
  } catch {
    records = null;
    if (request !== current) return;
    host.hidden = false;
    host.open = false;
    more.hidden = true;
    $('#other-count').textContent = 'Earlier Scans Unavailable';
  }
}
