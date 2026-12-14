// One mouse: the 3D view and the tabs (View, Simulation, Files, About).
// URL: mouse.html?id=<catalogue id>#<tab>

import { boards } from './board-index.js?v=mv49';
import { loadCatalog, findModel, fetchOptional, url, fmt, h, $, $$, metric } from './data.js';
import { kindOf, displayName, productName, labelText, boardWords, screwWords, roleWord, ROLE_ORDER, clean, words, shellEvidenceLine } from './plain.js?v=mv49';
import { copyText, saveBlob, toast } from './site.js?v=mv49';

const TABS = ['view', 'stress', 'files', 'about'];
function requestedTab() {
  const tab = location.hash.slice(1);
  if (tab === 'ai' || tab === 'data') return 'files';
  return TABS.includes(tab) ? tab : 'view';
}
const AUTO_SPLIT_LIMIT = 900_000; // triangles; larger models are split into parts only when asked

const params = new URLSearchParams(location.search);
const wanted = params.get('id') || params.get('model') || '';

let stageTried;
const stageReady = new Promise((resolve) => { stageTried = resolve; });

const state = {
  model: null, catalog: null, stage: null, view: null, detail: null, shell: null, indexEntry: null,
  agentFiles: null, parts: [], stress: null, stressStatus: 'idle', tab: 'view', three: null,
};

init().catch((error) => {
  console.error(error);
  problem('Something went wrong while opening this page.', error?.message || String(error));
});

async function init() {
  bindTabs();
  if (!wanted) { location.replace(url('index.html')); return; }
  const catalog = state.catalog = await loadCatalog();
  // An archive ID can also be a manufacturer's or FindMyMouse alias.
  // Resolve exact IDs in both collections before considering any alias.
  let archive;
  const archived = () => archive ||= fetchOptional('archive.json', { models: [] })
    .then(data => new Map(data.models.map(m => [m.id, { weightG: null, front: '-z', up: '+y', ...m }])));
  const exact = async id => catalog.byId.get(id) || (await archived()).get(id);
  const model = await exact(wanted) || findModel(catalog, wanted);
  if (model?.archived) {
    $('.back').href = url('index.html?q='+encodeURIComponent(model.name)+'#other-models');
    $('.back').textContent = 'Browse';
  }
  state.model = model;
  if (!model) {
    problem('That mouse is not in the library.', `Nothing is listed under “${wanted}”. It may have been renamed.`);
    return;
  }
  fillHeader(model);
  if (model.otherSources?.length) {
    Promise.all(model.otherSources.map(exact)).then(options => {
      showSources(model, options.filter(Boolean));
    });
  }

  // side data, none of it blocks the 3D view
  const side = Promise.all([
    fetchOptional('assembly-index.json', { models: {} }),
    fetchOptional('shell-materials.json.gz', { byModel: {} }),
    fetchOptional('agent-files.json', { models: {} }),
  ]).then(async ([index, shells, agent]) => {
    state.indexEntry = index.models?.[model.geometryId] || null;
    state.shell = shells.byModel?.[model.id] || null;
    state.agentFiles = agent.models?.[model.id] || {};
    state.detail = state.indexEntry?.detailUrl ? await fetchOptional(state.indexEntry.detailUrl) : null;
  });

  side.then(() => { renderFacts(); renderFiles(); renderAbout(); });
  renderFiles(); renderAbout();

  showTab(requestedTab(), false);
  await startStage(model, side);
}

// ---------- header ----------
function cleanDownload(model) {
  const layout=boards[model.geometryId];
  if(!layout)return model.download;
  return {format:'STL',generated:true,clean:true,bytes:84+50*layout[1],
    fileName:model.id+(layout[2]?'-bare-pcb':'-clean')+'-mm.stl'};
}

function bindDownload(link, file, model = state.model) {
  if (!file.generated) {
    link.href = url(file.url);
    link.download = file.url.split('/').pop();
    return link;
  }
  link.tabIndex = 0;
  link.setAttribute('role', 'button');
  link.dataset.format = file.format;
  link.style.cursor = 'pointer';
  link.addEventListener('keydown', event => {
    if (event.key === 'Enter' || event.key === ' ') { event.preventDefault(); link.click(); }
  });
  link.addEventListener('click', async event => {
    event.preventDefault();
    if (state.saving) return;
    state.saving = true;
    link.setAttribute('aria-busy', 'true');
    const label = link.querySelector('#download-label') || link;
    const nodes = [...label.childNodes];
    label.textContent = 'Preparing ' + file.format + '…';
    try {
      let blob;
      if (file.format === 'GLB') {
        const { modelBytes } = await import('./model-file.js');
        blob = new Blob([await modelBytes(model)], { type: 'model/gltf-binary' });
      } else {
        const { wholeSTL, originalMeshes } = await import('./stl.js');
        let sources=model===state.model ? state.view?.[file.clean ? 'boardSources':'stlSources'] : null;
        if(file.clean && !sources){
          const [{loadGLB},{bareBoard}]=await Promise.all([
            import('./model-file.js'),import('./bare-board.js?v=mv49'),
          ]);
          const gltf=await loadGLB(model);
          await bareBoard(gltf,model);
          sources=originalMeshes(gltf.scene);
        }
        const exportModel=file.clean ? {...model,triangles:boards[model.geometryId][1]} : model;
        blob = await wholeSTL(exportModel, sources, fraction => {
          label.textContent = 'Preparing STL, ' + Math.floor(fraction * 100) + '%';
        });
        if (blob.size !== file.bytes) throw new Error('Incomplete STL');
      }
      saveBlob(blob, file.fileName);
    } catch (error) {
      console.error(error);
      toast('Could not save ' + file.format + '. ' + error.message);
    } finally {
      state.saving = false;
      link.removeAttribute('aria-busy');
      label.replaceChildren(...nodes);
    }
  });
  return link;
}

function sourceName(model) {
  return productName(model.source?.replace(/ official.*/, ' Official') || 'Source File');
}

function showSources(current, options) {
  const host = $('#source-options');
  if (!options.length) {
    host.textContent = 'Other sources could not load. Reload to try again.';
    return;
  }
  const stats = m => fmt.int(boards[m.geometryId]?.[1] ?? m.triangles) + ' Triangles, ' + fmt.one(m.lengthMm) + ' mm';
  const row = m => {
    const name = sourceName(m);
    const variant = m.findMyMouse?.configuration || displayName(m).qualifier;
    const label = variant && !variant.startsWith('official') ? name + ', ' + labelText(productName(variant)) : name;
    const file=cleanDownload(m);
    const button = bindDownload(h('a.btn', {
      'aria-label': 'Download ' + file.format + ' from ' + label + ' for ' + m.name,
    }, 'Download ' + file.format), file, m);
    return h('div.source-choice',
      h('div', h('a', { href: url('mouse.html?id=' + encodeURIComponent(m.id)), title: 'View ' + m.name }, label),
        h('span.num', stats(m))),
      button);
  };
  const sorted = options.sort((a, b) =>
    Number(a.source === current.source) - Number(b.source === current.source) || b.triangles - a.triangles);
  host.replaceChildren(h('span.num.current-stats', stats(current)),
    h('h2.label', 'Other Versions'), ...sorted.slice(0, 2).map(row));
  if (sorted.length > 2) {
    host.append(h('details', h('summary', 'Show ' + (sorted.length - 2) + ' More Files'), ...sorted.slice(2).map(row)));
  }
}

function fillHeader(model) {
  const { name, qualifier } = displayName(model);
  const kind = kindOf(model);
  const title = [productName(model.brand || ''), name].filter(Boolean).join(' ');
  document.title = title + ', Mouse Vault';
  $('meta[name="description"]')?.setAttribute('content', title + ' 3D model. ' + kind.sentence);
  $('#m-name').textContent = title;
  $('#m-brand').textContent = model.source ? sourceName(model) : '';
  const file=cleanDownload(model);
  const button = $('#model-download');
  bindDownload(button, file);
  const label = 'Download ' + file.format;
  const detail = file.clean && boards[model.geometryId][2] ? 'Bare PCB, mm' : file.container ? 'ZIP' : 'mm';
  $('#download-label').textContent = label;
  $('#download-size').textContent = detail + ', ' + fmt.megabytes(file.bytes);
  button.setAttribute('aria-label', label + ' for ' + model.name + ', ' + detail + ', ' + fmt.megabytes(file.bytes));
  button.title = file.container ? 'Original STEP Assembly with the Keychron Licence' : 'Whole Model in Millimetres';
  button.hidden = false;
  if(file.clean && model.download.format==='STEP'){
    button.after(bindDownload(h('a.btn.btn-quiet','Download Original STEP'),model.download));
  }
  const layout=boards[model.geometryId];
  const contents = layout?.[2]
    ? (layout[3] ? 'The model shows the shell and bare circuit board without the battery.' : 'The model shows the shell and bare circuit board.') + ' The original assembly is under Files.'
    : layout?.[3] ? 'The battery is omitted from the viewer and STL. The original assembly is under Files.'
    : model.identifiedScrews
    ? `Shell, circuit board and ${model.identifiedScrews} screw${model.identifiedScrews === 1 ? '' : 's'}. Small parts may be missing.`
    : kind.sentence;
  $('#m-lede').textContent = `${qualifier ? `${qualifier.replace(/^./, (c) => c.toUpperCase())}. ` : ''}${contents}`;
  if (model.sourceGeometryType === 'solid_shape_model') $('#m-lede').textContent = 'Exterior shape supplied by the manufacturer.';
  if (model.originalUrl) $('#m-lede').textContent = 'Printable exterior by Scout339, CC BY-SA 4.0. ' + (model.shapeReference ? 'Sora V1 shape reference.' : '');
  $('#m-metrics').replaceChildren(
    metric('Length', fmt.one(model.lengthMm), 'mm'),
    metric('Width', fmt.one(model.widthMm), 'mm'),
    metric('Height', fmt.one(model.heightMm), 'mm'),
    metric('Listed Weight', model.weightG === null ? null : fmt.sig3(model.weightG), 'g', 'Not Listed'),
  );
}

function problem(title, text) {
  document.title = 'Not Found, Mouse Vault';
  $('#m-brand').textContent = '';
  $('#m-name').textContent = title;
  $('#m-lede').textContent = text;
  $('#stage').hidden = true;
  $('#details').replaceChildren(h('p', h('a.btn', { href: url('index.html') }, 'Browse Models')));
}

// ---------- 3D ----------
async function startStage(model, side) {
  const host = $('#stage');
  const load = $('#stage-load');
  const text = $('#stage-text');
  const bar = $('#stage-bar');
  if (model.thumb) {
    const image = $('#stage-thumb');
    image.src = url(model.thumb);
    image.hidden = false;
  }
  text.textContent = `Loading Model, ${fmt.megabytes(model.bytes)}`;
  let modules;
  try {
    modules = await Promise.all([import('./stage.js?v=mv50'), import('./viewer.js?v=mv50')]);
    const [{ Stage, THREE, tokenColor }, { ModelView }] = modules;
    state.three = THREE;
    state.stage = new Stage(host);
    state.view = new ModelView(state.stage);
    document.addEventListener('themechange', () => {
      state.view.selectedMaterial.color.copy(tokenColor('--accent'));
      state.stage.invalidate();
    });
  } catch (error) {
    console.error(error);
    text.textContent = '3D view unavailable. You can still download the model.';
    bar.parentElement.hidden = true;
    renderParts();
    stageTried();
    return;
  }
  stageTried();
  $('#reset-view').addEventListener('click', () => { state.stage.frame(); });
  try {
    await state.view.load(model, (progress) => { bar.style.width = `${Math.round(progress * 100)}%`; });
  } catch (error) {
    console.error(error);
    text.textContent = 'Couldn’t load the model. Reload the page or try the Files tab.';
    bar.parentElement.hidden = true;
    return;
  }
  load.classList.add('is-done');
  if (state.tab === 'stress' && state.stressStatus === 'ready') state.stress.show();
  state.view.onSelect = (id) => selectPart(id);
  bindViewControls();
  await side.catch(() => {});
  if (model.triangles <= AUTO_SPLIT_LIMIT || state.view.boardSources) await splitParts();
  else renderParts(true);
}

async function splitParts() {
  const lede = $('#parts-lede');
  lede.textContent = 'Loading Parts…';
  try {
    const { candidatesFrom } = await import('./viewer.js?v=mv50');
    const names = (state.agentFiles?.files || []).map(([name]) => name).filter((name) => /^parts-\d+\.json(?:\.gz)?$/.test(name)).slice(0, 4);
    const files = await Promise.all(names.map((name) => fetchOptional(`agent/${state.model.id}/${name}`)));
    state.parts = await state.view.buildParts(state.detail, state.shell, candidatesFrom(files));
  } catch (error) {
    console.error(error);
    state.parts = state.view.parts;
  }
  renderParts();
  $('#apart-block').hidden = state.parts.length < 2;
}

// ---------- tabs ----------
function bindTabs() {
  const buttons = $$('.tabs [role="tab"]');
  for (const button of buttons) {
    button.addEventListener('click', () => showTab(button.dataset.tab));
    button.addEventListener('keydown', (event) => {
      const at = buttons.indexOf(button);
      const next = event.key === 'ArrowRight' ? at + 1 : event.key === 'ArrowLeft' ? at - 1 : event.key === 'Home' ? 0 : event.key === 'End' ? buttons.length - 1 : null;
      if (next === null) return;
      event.preventDefault();
      const target = buttons[(next + buttons.length) % buttons.length];
      target.focus();
      showTab(target.dataset.tab);
    });
  }
  window.addEventListener('hashchange', () => {
    const tab = requestedTab();
    if (tab !== state.tab) showTab(tab, false);
  });
}

function showTab(tab, push = true) {
  const leaving = state.tab;
  state.tab = tab;
  for (const button of $$('.tabs [role="tab"]')) {
    const on = button.dataset.tab === tab;
    button.setAttribute('aria-selected', String(on));
    button.tabIndex = on ? 0 : -1;
  }
  for (const panel of $$('[role="tabpanel"]')) panel.hidden = panel.id !== `panel-${tab}`;
  if (push && leaving !== tab) {
    const panel = $('#panel-' + tab);
    const tabs = $('.tabs');
    if (panel.getBoundingClientRect().top < tabs.getBoundingClientRect().bottom - 1) {
      panel.scrollIntoView({ block: 'start' });
    }
  }
  if (push) history.replaceState(null, '', `${location.pathname}${location.search}#${tab}`);
  if (leaving === 'view' && tab !== 'view' && state.view?.selectedId) selectPart(null);
  if (tab === 'stress') openStress();
  else if (leaving === 'stress') closeStress();
}

// ---------- View tab ----------
function bindViewControls() {
  const view = state.view;
  const model = state.model;
  const axisButtons = $$('#cut-axis button');
  const row = $('#cut-row');
  const slider = $('#cut-at');
  const caption = $('#cut-caption');
  const describe = () => {
    const { on, axis, t } = view.section;
    caption.hidden = !on;
    if (!on) return;
    const size = axis === 'x' ? model.widthMm : axis === 'y' ? model.heightMm : model.lengthMm;
    const frontAtLow = (model.front || '-z') === '-z';
    const from = axis === 'y' ? 'up from the bottom' : axis === 'x' ? `in from the ${frontAtLow ? 'left' : 'right'} side` : `back from the ${frontAtLow ? 'front' : 'rear'}`;
    caption.textContent = `Cut ${fmt.one(t * size)} mm ${from}.`;
  };
  for (const button of axisButtons) {
    button.addEventListener('click', () => {
      const axis = button.dataset.axis;
      for (const other of axisButtons) other.setAttribute('aria-checked', String(other === button));
      row.hidden = !axis;
      view.setSection(axis ? { on: true, axis } : { on: false });
      describe();
    });
  }
  slider.addEventListener('input', () => { view.setSection({ t: Number(slider.value) / 1000 }); describe(); });
  $('#cut-flip').addEventListener('click', (event) => {
    const flip = !view.section.flip;
    event.currentTarget.setAttribute('aria-pressed', String(flip));
    view.setSection({ flip });
  });
  describe();

  const apart = $('#apart');
  $('#fit-parts').addEventListener('click', () => view.fitParts());
  const apartValue = $('#apart-value');
  apart.addEventListener('input', () => {
    const amount = Number(apart.value) / 100;
    view.setExplode(amount);
    apartValue.textContent = amount === 0 ? 'Assembled' : `${apart.value}%`;
  });
  $('#show-all').addEventListener('click', () => {
    for (const part of state.parts) view.setPartVisible(part.id, true);
    for (const box of $$('#parts input[type="checkbox"]')) { box.checked = true; box.indeterminate = false; }
    for (const rowElement of $$('#parts .part')) rowElement.classList.remove('is-hidden');
  });
}

function materialTag(material) {
  if (!material) return null;
  return h(`span.tag${material.known || material.text !== 'Material not known' ? '' : '.is-unknown'}`, labelText(material.text), material.how ? h('span.q', labelText(material.how)) : null);
}

function partRow(part) {
  const box = h('input', { type: 'checkbox', 'aria-label': `Show ${part.name}` });
  box.checked = part.visible;
  const row = h('div.part', { dataset: { id: part.id } });
  box.addEventListener('change', () => {
    state.view.setPartVisible(part.id, box.checked);
    row.classList.toggle('is-hidden', !box.checked);
  });
  const size = part.size ? [part.size.x, part.size.y, part.size.z].sort((a, b) => b - a).map((value) => fmt.one(value)).join(' × ') : '';
  const extra = h('small.part-extra', { hidden: true }, [size ? `${size} mm` : '', `${fmt.int(part.triangles)} Triangles`, clean(part.detail || '')].filter(Boolean).join(', '));
  const main = h('button.part-main', { type: 'button', 'aria-pressed': 'false', onclick: () => selectPart(state.view.selectedId === part.id ? null : part.id) },
    h('span.part-name', labelText(part.name), part.sub ? h('small', labelText(part.sub)) : null),
    materialTag(part.material),
    extra,
  );
  row.append(h('label.part-show', box), main);
  row._main = main; row._extra = extra;
  return row;
}

function renderParts(askFirst = false) {
  const host = $('#parts');
  const lede = $('#parts-lede');
  if (!state.view) { lede.textContent = 'The parts list requires a working 3D view.'; return; }
  if (askFirst) {
    lede.textContent = `Large mesh (${fmt.int(state.model.triangles)} triangles). Loading the parts may take a moment.`;
    host.replaceChildren(h('p', h('button.btn', { type: 'button', onclick: (event) => { event.currentTarget.disabled = true; splitParts(); } }, 'Load Parts')));
    return;
  }
  const parts = state.parts.filter((part) => part.kind !== 'whole');
  if (!parts.length) {
    lede.textContent = 'This model has no separate parts.';
    host.replaceChildren();
    $('#show-all').hidden = true;
    return;
  }
  const guessed = parts.filter((part) => part.guessed).length;
  lede.textContent = 'Select a part to highlight it. Uncheck it to hide it.' +
    (guessed ? ' Some part names are estimates based on shape.' : '') +
    (parts.some(p=>p.role==='pcb') ? ' The board is shown without mounted components.' : '');
  $('#show-all').hidden = false;

  const order = (role) => { const at = ROLE_ORDER.indexOf(role); return at < 0 ? ROLE_ORDER.length : at; };
  const sorted = parts.slice().sort((a, b) => order(a.role) - order(b.role) || (a.kind === 'bits') - (b.kind === 'bits') || b.triangles - a.triangles);
  // repeated names ("Screw 1" … "Screw 12") fold into one line
  const groups = new Map();
  const rows = [];
  for (const part of sorted) {
    if (part.groupName) {
      if (!groups.has(part.groupName)) { groups.set(part.groupName, []); rows.push({ group: part.groupName }); }
      groups.get(part.groupName).push(part);
    } else rows.push({ part });
  }
  host.replaceChildren(...rows.map((entry) => {
    if (entry.part) return partRow(entry.part);
    const members = groups.get(entry.group);
    if (members.length <= 3) return members.map(partRow);
    const all = h('input', { type: 'checkbox', 'aria-label': `Show all ${members.length}` });
    all.checked = true;
    const children = members.map(partRow);
    all.addEventListener('click', (event) => event.stopPropagation());
    all.addEventListener('change', () => {
      for (const [i, member] of members.entries()) {
        state.view.setPartVisible(member.id, all.checked);
        children[i].querySelector('input').checked = all.checked;
        children[i].classList.toggle('is-hidden', !all.checked);
      }
    });
    const role = members[0].role;
    const label = members[0].kind === 'component' ? roleWord(role, members.length) : `${entry.group}s`;
    return h('details.part-group',
      h('summary', h('label.part-show', all), h('span', `${labelText(label)}, ${members.length}`), h('span.more', h('span.more-closed', 'Show Each'), h('span.more-open', 'Hide List'))),
      children,
    );
  }).flat());
}

function selectPart(id) {
  if (!state.view) return;
  state.view.select(state.tab === 'view' ? id : null);
  for (const row of $$('#parts .part')) {
    const on = row.dataset.id === state.view.selectedId;
    row.classList.toggle('is-selected', on);
    row._main?.setAttribute('aria-pressed', String(on));
    if (row._extra) row._extra.hidden = !on;
    if (on) {
      const group = row.closest('details');
      if (group) group.open = true;
      if (state.tab === 'view') row.scrollIntoView({ block: 'nearest', behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    }
  }
}

function renderFacts() {
  const model = state.model;
  const entry = state.indexEntry;
  const shell = shellEvidenceLine(state.shell);
  const others = (state.catalog.byGeometry.get(model.geometryId) || []).filter((other) => other.id !== model.id);
  const fact = (term, value, unknown = false) => h('div', h('dt', term), h(`dd${unknown ? '.is-unknown' : ''}`, value));
  const rows = [
    fact('Circuit Board', boards[model.geometryId]?.[2] ? 'Bare PCB' : labelText(boardWords(model.pcbStatus))),
    fact('Screws', `${screwWords(model.screwStatus)}${entry?.fastenerCount ? ` (${entry.fastenerCount} in the File)` : ''}`),
    fact('Battery', boards[model.geometryId]?.[3] ? 'Original File Only' : entry ? 'None Identified' : 'Not Checked', !entry && !boards[model.geometryId]?.[3]),
    fact('Shell Material', shell ? [labelText(shell.what), shell.how ? h('span.row-sub', shell.how) : null] : 'Unknown', !shell),
    fact('Size', model.unitCalibration ? 'Approximate. The model was scaled to the published length because its units were unclear.' : 'Measured from the model in millimetres.'),
    fact('Detail', `${fmt.int(boards[model.geometryId]?.[1] ?? model.triangles)} Triangles`),
  ];
  if (others.length) rows.push(fact('Shared Geometry', others.map((other, i) => [i ? ', ' : '', h('a', { href: url(`mouse.html?id=${encodeURIComponent(other.id)}`) }, productName(other.name))])));
  $('#facts').replaceChildren(...rows);

  const open = [];
  const evidence = model.assemblyEvidence || {};
  if (model.category === 'scan') open.push('Internal parts and wall thickness.');
  if (evidence.allRequiredPartsVerified === false && model.category !== 'scan') open.push('Whether the assembly includes every part.');
  if (evidence.allScrewsVerified === false && model.category !== 'scan') open.push('The number and placement of screws.');
  if (!state.shell || state.shell.status !== 'manufacturer_verified') open.push('The manufacturer hasn’t confirmed the shell material or grade.');
  else open.push('The exact grade of the shell material. The maker names the type only.');
  open.push('Assumed materials are estimates.');
  open.push('Estimated part names come from shape and position.');
  if (model.weightG !== null) open.push('The weight comes from the product listing.');
  $('#unverified').replaceChildren(...open.map((line) => h('li', line)));

  const limits = state.detail?.auditLimits || [];
  const note = clean(model.note || '');
  const detailHost = $('#view-details');
  detailHost.replaceChildren();
  if (note || limits.length) {
    detailHost.append(h('details.disc', h('summary', "Reviewer's Notes"), h('div.disc-body', note ? h('p', note) : null, limits.length ? h('ul.prose', limits.map((line) => h('li', clean(line)))) : null)));
  }
}

// ---------- Stress tab ----------
async function openStress() {
  // The initial tab is replayed after the catalogue entry arrives.
  if (!state.model) return;
  const host = $('#panel-stress');
  if (state.stressStatus === 'idle') {
    state.stressStatus = 'loading';
    host.replaceChildren(h('p.panel-lede', 'Looking for a Stress Test of This Model…'));
    try {
      const { findSimulation, StressPanel } = await import('./stress.js?v=mv50');
      const found = await findSimulation(state.model);
      // Trial notes and demo links do not depend on decoding a large mesh.
      if (found) await stageReady;
      if (!found || !state.stage) {
        state.stressStatus = 'none';
        renderNoStress(host, !!found);
      } else {
        const Panel = found.replay ? (await import('./replay.js?v=mv50')).ReplayPanel : StressPanel;
        const panel = new Panel({ stage: state.stage, host, overlay: $('#stage-overlay'), legendHost: $('#stage-legend') });
        await panel.open(found);
        state.stress = panel;
        state.stressStatus = 'ready';
      }
    } catch (error) {
      console.error(error);
      state.stressStatus = 'failed';
      host.replaceChildren(h('div.note.is-bad', h('p', h('strong', 'The stress test for this model could not be shown.')), h('p', error?.message || String(error))));
    }
  }
  if (state.stressStatus === 'ready' && state.tab === 'stress') {
    state.view?.select(null);
    state.view?.setVisible(false);
    state.stress.show();
    if (!$('#stage-load').classList.contains('is-done')) $('#stage-load').classList.add('is-done');
    $('#stage-badge').hidden = true;
    if (location.hash === '#stress' && window.matchMedia('(max-width: 63.99rem)').matches) {
      $('#stage').scrollIntoView({block:'start'});
    }
  }
}

function closeStress() {
  if (state.stressStatus !== 'ready') return;
  state.stress.hide();
  $('#stage-badge').hidden = true;
  state.view?.setVisible(true);
  state.view?.takeStage();
}

function renderNoStress(host, foundButNo3D) {
  const model = state.model;
  const g2 = model.id === 'official-keychron-g2-step-assembly';
  const why = g2
    ? 'The G2 shell mesh failed validation before the solver ran. There is no strength estimate.'
    : model.category === 'scan'
      ? 'An exterior scan alone cannot tell us how thick the shell is.'
      : 'No structural simulation results have been published for this model.';
  host.replaceChildren(h('section.block',
    h('h2', foundButNo3D ? '3D View Unavailable' : 'No Simulation Results Yet'),
    h('p.panel-lede', foundButNo3D ? 'The results for this model require a working 3D view.' : why),
    h('div.btn-row',
      g2 && !foundButNo3D ? h('a.btn.btn-primary', { href: url('trial.html') }, 'Keychron G2 Trial') : null,
      h('a.btn', { href: url('simulations.html') }, 'All Simulations'),
      h('a.btn.btn-quiet', { href: url('priorities.html') }, 'Testing Shortlist')),
  ));
}

// ---------- Files tab ----------
function renderFiles() {
  const model = state.model;
  const host = $('#panel-files');
  const report = url(model.agentReport || `agent/${model.id}.md`);
  const files = state.agentFiles?.files || [];
  const fileName = model.url.split('/').pop();
  const status = h('p.small.muted', { 'aria-live': 'polite' });
  const zipButton = h('button.btn', { type: 'button', onclick: () => makeZip(zipButton, status) }, 'Download Parts (ZIP)');
  const rows = [];
  if (state.indexEntry?.detailUrl) {
    rows.unshift(h('li', h('span', h('a', { href: url(state.indexEntry.detailUrl), download: '' }, 'Parts and Screws Record'), h('span.row-sub', 'Part, fastener and battery data.')), h('span.row-end', '.json.gz')));
  }
  const clean=cleanDownload(model);
  const extra = [model.meshDownload, ...(model.scaleDownloads || []).filter(file => file.format !== model.download.format)].filter(Boolean);
  for (const file of extra) {
    rows.unshift(h('li', bindDownload(h('a', {}, 'Download ' + file.format + ' (mm)'), file), h('span.row-end', fmt.megabytes(file.bytes))));
  }
  rows.unshift(h('li', bindDownload(h('a', {}, clean.clean ? 'Original GLB' : 'Viewer GLB'), { url: model.url, format: 'GLB', fileName: fileName.replace(/\.gz$/, ''), generated: model.url.endsWith('.gz') }), h('span.row-end', fmt.megabytes(model.bytes))));
  host.replaceChildren(
    ...(clean.clean ? [h('section.block',
      h('h2', boards[model.geometryId][2] ? 'Model with Bare PCB' : 'Cleaned Model'),
      h('p',bindDownload(h('a.btn.btn-primary',{},'Download STL',h('span.num',fmt.megabytes(clean.bytes))),clean)),
      h('p.panel-lede','The STL matches the assembled view in millimetres.' +
        (boards[model.geometryId][3] ? ' The battery is omitted.' : '') +
        (boards[model.geometryId][2] ? ' Where components were fused to the board, its outline was rebuilt from a cross section.' : '')),
    )] : []),
    h('section.block',
      h('h2', clean.clean ? 'Original Model' : 'Full Model'),
      h('p', bindDownload(h('a.btn.btn-primary', {}, 'Download ' + model.download.format, h('span.num', fmt.megabytes(model.download.bytes))), model.download)),
      h('p.panel-lede', model.download.container
        ? 'ZIP with the original STEP assembly and Keychron licence.'
        : 'STL in millimetres. Includes hidden parts and ignores section cuts.'),
    ),
    h('section.block',
      h('h2', 'Separate Parts'),
      h('p.panel-lede', 'One STL per disconnected surface, in millimetres. Fused surfaces stay together.'),
      h('p', zipButton), status,
    ),
    h('section.block', h('h2', 'More Files'), h('ul.rows', rows)),
    h('section.block.model-data',
      h('h2', 'Model Data'),
      h('div.btn-row',h('a.btn', {href:report}, 'Open Report'),
        h('button.btn', {type:'button',onclick:() => copyText(report, 'Address Copied')}, 'Copy Report Link')),
      files.length ? h('details.disc', {open:['#ai','#data'].includes(location.hash)},
        h('summary','Drawings and Part Data'),h('ul.rows',files.map(([name,bytes]) =>
          h('li',h('span',h('a',{href:url('agent/'+model.id+'/'+name)},labelText(dataName(name))),
            h('span.row-sub.num',name)),h('span.row-end.num',fmt.megabytes(bytes)))))) : null,
      h('div.simulation-links',h('a',{href:url('llms.txt')},'Data Guide'),
        h('a',{href:url('agent/index.md')},'All Reports'),h('a',{href:url('catalog.json')},'Catalog JSON'))),

    h('section.block',
      h('h2', 'File Integrity'),
      h('p.panel-lede', clean.clean ? 'SHA-256 checksum of the original GLB.' : 'SHA-256 checksum of the viewer GLB.'),
      h('pre.codeblock.num', model.assetRevision || 'Not Recorded'),
      model.assetRevision ? h('p', h('button.btn.btn-quiet', { type: 'button', onclick: () => copyText(model.assetRevision, 'Checksum Copied') }, 'Copy Checksum')) : null,
    ),
  );
}

async function makeZip(button, status) {
  if (!state.view?.root) { status.textContent = 'The 3D model has to finish loading first.'; return; }
  button.disabled = true;
  // export in the file's own coordinates: undo the centring (and any turn) that the viewer applies
  const restore = state.view.toFileCoordinates();
  try {
    const core = await import('../../parts-core.js?v=mv49');
    status.textContent = 'Separating the Parts…';
    const parts = await core.separateParts(state.view.records, state.detail, { progress: (text) => { status.textContent = text; } });
    const notices = await fetch(url('MODEL-NOTICES.txt')).then((response) => (response.ok ? response.text() : '')).catch(() => '');
    const blob = await core.partsZip(state.three, state.view.boardSources ? {...state.model,boardVariant:boards[state.model.geometryId],triangles:boards[state.model.geometryId][1]} : state.model, parts, (text) => { status.textContent = text; }, notices);
    saveBlob(blob, `${state.model.id}-parts.zip`);
    status.textContent = `Saved ${fmt.int(parts.length)} STL files, ${fmt.megabytes(blob.size)}.`;
  } catch (error) {
    console.error(error);
    status.textContent = `Export failed. ${error?.message || error}`;
  } finally {
    restore();
    button.disabled = false;
  }
}

// ---------- About tab ----------
function renderAbout() {
  const model = state.model;
  const host = $('#panel-about');
  const shellRecord = state.shell;
  const shell = shellEvidenceLine(shellRecord);
  const fact = (term, value) => h('div', h('dt', term), h('dd', value));
  const sourceLink = model.sourceUrl ? h('a', { href: model.sourceUrl, rel: 'noopener' }, labelText(productName(clean(model.source || 'Source Page')))) : labelText(productName(clean(model.source || 'Not Recorded')));
  const blocks = [
    h('section.block',
      h('h2', 'Source and Licence'),
      h('dl.facts',
        fact('Source', sourceLink),
        model.permissionBasis ? fact('Permission', clean(typeof model.permissionBasis === 'string' ? model.permissionBasis : JSON.stringify(model.permissionBasis))) : null,
        fact('Rights', ['The 3D model belongs to its maker. It is shown here for study. ', h('a', { href: url('MODEL-NOTICES.txt') }, 'Model Notices'), ', ', h('a', { href: url('about.html#sources') }, 'Sources and Licences')]),
      ),
    ),
  ];
  if (shell) {
    blocks.push(h('section.block',
      h('h2', 'Shell Material'),
      h('p.panel-lede', `${shell.what}. ${shell.how}`),
      shellRecord.unresolvedGradeOrLayup ? h('p.panel-lede', clean(shellRecord.unresolvedGradeOrLayup)) : null,
      shellRecord.sources?.length ? h('ul.rows', shellRecord.sources.map((source) => h('li', h('span', source.url ? h('a', { href: source.url, rel: 'noopener' }, hostOf(source.url)) : 'Source', source.note ? h('span.row-sub', clean(source.note)) : null)))) : null,
      h('p', h('a', { href: url('materials.html') }, 'How Shell Materials Are Checked')),
    ));
  }
  const note = clean(model.note || '');
  if (note) blocks.push(h('section.block', h('h2', "Reviewer's Notes"), h('p.panel-lede', note)));
  const jargon = [];
  if (model.unitCalibration) jargon.push(h('p', `Size calibration: ${clean(typeof model.unitCalibration === 'string' ? model.unitCalibration : flatten(model.unitCalibration))}`));
  if (model.restoration) jargon.push(h('p', `Restoration: ${clean(typeof model.restoration === 'string' ? model.restoration : flatten(model.restoration))}`));
  if (state.detail?.structuralBoundary) jargon.push(h('p', clean(state.detail.structuralBoundary)));
  jargon.push(h('p', `Catalogue ID ${model.id}, 3D File ID ${model.geometryId}, Category ${model.category}`));
  blocks.push(h('section.block', h('details.disc', h('summary', 'Technical Details'), h('div.disc-body', jargon))));
  host.replaceChildren(...blocks);
}

const hostOf = (address) => { try { return new URL(address).hostname.replace(/^www\./, ''); } catch { return address; } };
const flatten = (object) => Object.entries(object).map(([key, value]) => `${words(key)}: ${typeof value === 'object' && value !== null ? JSON.stringify(value) : value}`).join(', ');

// ---------- File labels ----------
const DATA_NAMES = [
  [/^parts-(\d+)\.json$/, (m) => `Part list ${m[1]}, as data`],
  [/^parts-(\d+)\.md$/, (m) => `Part list ${m[1]}, as text`],
  [/^pcb\.json$/, () => 'Circuit board outline and holes'],
  [/^views\.json$/, () => 'Index of the drawings below'],
  [/^view-above-(\d+)\.json$/, (m) => `Drawing from above, ${m[1]}`],
  [/^view-left_side-(\d+)\.json$/, (m) => `Drawing from the left side, ${m[1]}`],
  [/^view-top_shell_underneath-(\d+)\.json$/, (m) => `Drawing of the top shell from underneath, ${m[1]}`],
  [/^view-lengthwise_sections-(\d+)-(\d+)\.json$/, (m) => `Lengthwise Slices, ${m[1]} to ${m[2]}`],
  [/^depth-underside\.json$/, () => 'Height map of the underside'],
  [/^depth-pcb-top\.json$/, () => 'Height map of the circuit board top'],
  [/^depth-exterior-top\.json$/, () => 'Height map of the outside top'],
  [/^button-details\.json$/, () => 'Button details'],
];
function dataName(file) {
  file = file.replace(/\.gz$/, '');
  for (const [pattern, name] of DATA_NAMES) {
    const match = file.match(pattern);
    if (match) return name(match);
  }
  return words(file.replace(/\.(json|md)$/, '').replaceAll('-', ' '));
}
