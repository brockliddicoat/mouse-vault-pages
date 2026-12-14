// The stress view on its own, fed with the made-up dataset in sim/_demo/.
// Nothing on this page describes a real mouse; the page says so in three places.

import './site.js?v=mv45';
import { $, h, fetchOptional } from './data.js';

fetchOptional('sim/index.json?v=mv45').then(index => {
  if (Object.keys(index?.models || {}).length) $('#tested-models').hidden = false;
});

const text = $('#stage-text');
try {
  const [{ Stage }, { StressPanel, loadSimulation }] = await Promise.all([import('./stage.js?v=mv45'), import('./stress.js?v=mv45')]);
  const stage = new Stage($('#stage'));
  $('#reset-view').addEventListener('click', () => stage.frame());
  const panel = new StressPanel({ stage, host: $('#panel-stress'), overlay: $('#stage-overlay'), legendHost: $('#stage-legend') });
  await panel.open(await loadSimulation('sim/_demo/'));
  panel.show();
  $('#stage-load').classList.add('is-done');
} catch (error) {
  console.error(error);
  text.textContent = 'The demo could not start in this browser.';
  $('#panel-stress').replaceChildren(h('div.note.is-bad', h('p', h('strong', 'The demo could not be shown.')), h('p', error?.message || String(error))));
}
