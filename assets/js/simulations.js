import './site.js?v=mv49';
import { $, h, fetchJSON, loadCatalog } from './data.js';
import { displayName } from './plain.js?v=mv49';

const choice = $('#run-model'), host = $('#panel-stress'), loading = $('#stage-load');
const params = new URL(location.href).searchParams;
let panel;

function report(error) {
  loading.classList.add('is-done');
  host.replaceChildren(h('p.note.is-bad',{role:'alert'},'Couldn’t open this simulation.'),
    h('button.btn',{type:'button',onclick:()=>location.reload()},'Try Again'));
  console.error(error);
}

async function init() {
  const [{Stage}, {ReplayPanel}, index, catalog] = await Promise.all([
    import('./stage.js?v=mv49'),import('./replay.js?v=mv49'),
    fetchJSON('sim/index.json?v=mv49'),loadCatalog()
  ]);
  const stage = new Stage($('#stage'));
  $('#reset-view').addEventListener('click', () => stage.frame());
  document.addEventListener('themechange',() => stage.invalidate());
  const models = Object.values(index.models).filter(item=>item.type === 'replay')
    .map(item=>catalog.byId.get(item.id)).filter(Boolean);
  if (!models.length) throw new Error('No recorded tests found.');
  choice.replaceChildren(...models.map(m => h('option',{value:m.id},m.brand+' '+displayName(m).name)));
  const model = models.find(m=>m.id===params.get('model')) ||
    models.find(m=>m.id==='g-wolves-hts-plus-8k') || models[0];
  choice.value = model.id;
  choice.disabled = false;

  async function select(test,auto = false) {
    panel?.dispose();
    const selected = catalog.byId.get(choice.value);
    const onTest = (key, render) => {
      const link = new URL(location.href);
      link.searchParams.set('model',selected.id);
      link.searchParams.set('test',key);
      if (render) link.searchParams.set('render',render);
      else link.searchParams.delete('render');
      history.replaceState(null,'',link);
    };
    const next = panel = new ReplayPanel({stage,host,onTest});
    loading.classList.remove('is-done');
    host.replaceChildren(h('p.panel-lede','Loading Tests…'));
    try {
      await next.open({replay:selected.geometryId,test,render:new URL(location.href).searchParams.get('render')});
      if (panel !== next) return;
      next.show();
      loading.classList.add('is-done');
      if (auto && !document.hidden && next.current && !matchMedia('(prefers-reduced-motion: reduce)').matches) next.play();
    } catch (error) {
      if (panel === next) report(error);
    }
  }

  choice.addEventListener('change', () => select());
  await select(params.get('test'),params.get('play') !== '0');
}
init().catch(report);
