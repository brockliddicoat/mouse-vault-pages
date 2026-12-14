// The stress view on its own, fed with the made-up dataset in sim/_demo/.
// Nothing on this page describes a real mouse; the page says so in three places.

import './site.js?v=26d14';
import { $, h } from './data.js';

const text = $('#stage-text');
try {
  const [{ Stage }, { StressPanel, loadSimulation }] = await Promise.all([import('./stage.js?v=26d14'), import('./stress.js?v=26d14')]);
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
