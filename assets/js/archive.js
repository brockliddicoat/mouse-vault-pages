import './site.js?v=mv45';
import { productName } from './plain.js?v=mv45';
import { fetchJSON, h, $, url, foldWords, matchWords, fmt } from './data.js';

const query = $('#q'), list = $('#archived'), more = $('#more');
query.value = new URLSearchParams(location.search).get('q') || '';
const collator = new Intl.Collator('en', { numeric: true, sensitivity: 'base' });
let matches = [];

function showMore(count = 40) {
  const start = list.childElementCount;
  for (const m of matches.slice(start, start + count)) {
    const link = url('mouse.html?id=' + encodeURIComponent(m.id));
    list.append(h('li', h('span', h('a', {href: link}, productName(m.name)),
      h('span.row-sub', productName(m.source) + ', ' + fmt.one(m.lengthMm) + ' mm')),
      h('span.row-end', 'STL')));
  }
  more.hidden = list.childElementCount >= matches.length;
}
more.addEventListener('click', () => {
  const first = list.childElementCount;
  showMore();
  history.replaceState({shown:list.childElementCount}, '', location.href);
  list.children[first]?.querySelector('a')?.focus({preventScroll:true});
});

fetchJSON('archive.json').then(({models}) => {
  models.sort((a,b) => collator.compare(a.name,b.name));
  for (const m of models) m.words = foldWords([m.name, m.id, ...(m.aliases || [])].join(' '));
  function search(restore = false) {
    const typed = foldWords(query.value);
    matches = models.filter(m => matchWords(m.words, typed));
    $('#count').textContent = fmt.int(matches.length) + (matches.length === 1 ? ' Entry' : ' Entries');
    const current = new URL(location.href);
    if (query.value) current.searchParams.set('q', query.value);
    else current.searchParams.delete('q');
    const count = restore && Number.isInteger(history.state?.shown) ? history.state.shown : 40;
    list.replaceChildren();
    showMore(count);
    history.replaceState({shown:Math.max(40,list.childElementCount)}, '', current);
  }
  query.addEventListener('input', () => search());
  search(true);
}).catch(() => { $('#count').textContent = 'Unable to load the scan archive. Please reload the page.'; });
