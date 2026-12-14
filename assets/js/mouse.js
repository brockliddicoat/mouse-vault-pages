// One mouse: the 3D view and the five tabs (View, Stress, Files, About, For AI).
// URL: mouse.html?id=<catalogue id>#<tab>

import { loadCatalog, findModel, fetchOptional, url, fmt, h, $, $$, metric } from './data.js';
import { kindOf, displayName, sourceLine, boardWords, screwWords, roleWord, ROLE_ORDER, clean, words, shellEvidenceLine } from './plain.js';
import { copyText, saveBlob, toast } from './site.js';

const TABS = ['view', 'stress', 'files', 'about', 'ai'];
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
    $('.back').href = url('archive.html');
    $('.back').textContent = 'Back to the scan archive';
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

  side.then(() => { renderFacts(); renderFiles(); renderAbout(); renderAI(); });
  renderFiles(); renderAbout(); renderAI();

  const first = TABS.includes(location.hash.slice(1)) ? location.hash.slice(1) : 'view';
  showTab(first, false);
  await startStage(model, side);
}

// ---------- header ----------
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
        const { wholeSTL } = await import('./stl.js');
        blob = await wholeSTL(model, model === state.model ? state.view?.stlSources : null, fraction => {
          label.textContent = 'Making STL ' + Math.floor(fraction * 100) + '%';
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
  return model.source?.replace(/ official.*/, ' official') || 'Source file';
}

function showSources(current, options) {
  const host = $('#source-options');
  if (!options.length) {
    host.textContent = 'Other sources could not load. Reload to try again.';
    return;
  }
  const stats = m => fmt.int(m.triangles) + ' triangles · ' + fmt.one(m.lengthMm) + ' mm long';
  const row = m => {
    const name = sourceName(m);
    const variant = m.findMyMouse?.configuration || m.name.split(' · ')[1];
    const label = variant && !variant.startsWith('official') ? name + ' · ' + variant : name;
    const button = bindDownload(h('a.btn', {
      'aria-label': 'Download ' + m.download.format + ' from ' + label + ' for ' + m.name,
    }, 'Download ' + m.download.format), m.download, m);
    return h('div.source-choice',
      h('div', h('a', { href: url('mouse.html?id=' + encodeURIComponent(m.id)), title: 'View ' + m.name }, label),
        h('span.num', stats(m))),
      button);
  };
  const sorted = options.sort((a, b) =>
    Number(a.source === current.source) - Number(b.source === current.source) || b.triangles - a.triangles);
  host.replaceChildren(h('span.num.current-stats', stats(current)),
    h('h2.label', 'Other sources and versions'), ...sorted.slice(0, 2).map(row));
  if (sorted.length > 2) {
    host.append(h('details', h('summary', 'Show ' + (sorted.length - 2) + ' more files'), ...sorted.slice(2).map(row)));
  }
}

function fillHeader(model) {
  const { name, qualifier } = displayName(model);
  const kind = kindOf(model);
  document.title = `${model.brand} ${name} · Mouse Vault`;
  $('meta[name="description"]')?.setAttribute('content', `${model.brand} ${name}: turn it around in 3D, cut through it, see its parts, materials and files. ${kind.label}.`);
  $('#m-brand').textContent = model.brand;
  $('#m-name').textContent = name;
  if (model.archived) {
    $('#m-brand').textContent += ' · Archive';
  }
  if (model.source) {
    const source = sourceName(model);
    $('#m-brand').textContent += ' · ' + (source.toLowerCase() === model.brand.toLowerCase() + ' official' ? 'Official' : source);
  }
  const file = model.download;
  const button = $('#model-download');
  bindDownload(button, file);
  const label = 'Download ' + file.format;
  const detail = file.container ? 'ZIP' : 'mm';
  $('#download-label').textContent = label;
  $('#download-size').textContent = detail + ' · ' + fmt.megabytes(file.bytes);
  button.setAttribute('aria-label', label + ' for ' + model.name + ', ' + detail + ', ' + fmt.megabytes(file.bytes));
  button.title = file.container ? 'Original STEP assembly with the Keychron licence' : 'Whole model in millimetres';
  button.hidden = false;
  const contents = model.identifiedScrews
    ? `Includes the housing, circuit board and ${model.identifiedScrews} identified screw${model.identifiedScrews === 1 ? '' : 's'}. Other small parts may be missing.`
    : kind.sentence;
  $('#m-lede').textContent = `${qualifier ? `${qualifier.replace(/^./, (c) => c.toUpperCase())}. ` : ''}${contents}`;
  if (model.sourceGeometryType === 'solid_shape_model') $('#m-lede').textContent = 'Manufacturer shape tester. Only the exterior is represented.';
  if (model.originalUrl) $('#m-lede').textContent = 'Printable exterior by Scout339 · CC BY-SA 4.0. ' + (model.shapeReference ? 'Sora V1 shape reference.' : '');
  $('#m-metrics').replaceChildren(
    metric('Length', fmt.one(model.lengthMm), 'mm'),
    metric('Width', fmt.one(model.widthMm), 'mm'),
    metric('Height', fmt.one(model.heightMm), 'mm'),
    metric('Listed weight', model.weightG === null ? null : fmt.sig3(model.weightG), 'g', 'not listed'),
  );
}

function problem(title, text) {
  document.title = 'Not found · Mouse Vault';
  $('#m-brand').textContent = '';
  $('#m-name').textContent = title;
  $('#m-lede').textContent = text;
  $('#stage').hidden = true;
  $('#details').replaceChildren(h('p', h('a.btn', { href: url('index.html') }, 'Go to the library')));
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
  text.textContent = `Getting the model · ${fmt.megabytes(model.bytes)}`;
  let modules;
  try {
    modules = await Promise.all([import('./stage.js'), import('./viewer.js')]);
    const [{ Stage, THREE, tokenColor }, { ModelView }] = modules;
    state.three = THREE;
    state.stage = new Stage(host);
    state.view = new ModelView(state.stage);
    document.addEventListener('themechange', () => {
      state.view.selectedMaterial.color.copy(tokenColor('--blue'));
      state.stage.invalidate();
    });
  } catch (error) {
    console.error(error);
    text.textContent = 'This browser could not start the 3D view. The facts and files below still work.';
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
    text.textContent = 'The 3D file could not be loaded. Check the connection and reload, or use the Files tab to download it.';
    bar.parentElement.hidden = true;
    return;
  }
  load.classList.add('is-done');
  state.view.onSelect = (id) => selectPart(id);
  bindViewControls();
  await side.catch(() => {});
  if (model.triangles <= AUTO_SPLIT_LIMIT) await splitParts();
  else renderParts(true);
}

async function splitParts() {
  const lede = $('#parts-lede');
  lede.textContent = 'Sorting the model into its parts…';
  try {
    const { candidatesFrom } = await import('./viewer.js');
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
    const tab = location.hash.slice(1);
    if (TABS.includes(tab) && tab !== state.tab) showTab(tab, false);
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
    if (!on) { caption.textContent = 'See inside: pick a direction, then slide.'; return; }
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
    apartValue.textContent = amount === 0 ? 'together' : amount >= 0.99 ? 'fully apart' : `${apart.value}%`;
  });
  $('#show-all').addEventListener('click', () => {
    for (const part of state.parts) view.setPartVisible(part.id, true);
    for (const box of $$('#parts input[type="checkbox"]')) { box.checked = true; box.indeterminate = false; }
    for (const rowElement of $$('#parts .part')) rowElement.classList.remove('is-hidden');
  });
}

function materialTag(material) {
  if (!material) return null;
  return h(`span.tag${material.known || material.text !== 'Material not known' ? '' : '.is-unknown'}`, material.text, material.how ? h('span.q', material.how) : null);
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
  const extra = h('small.part-extra', { hidden: true }, [size ? `${size} mm` : '', `${fmt.int(part.triangles)} triangles`, clean(part.detail || '')].filter(Boolean).join(' · '));
  const main = h('button.part-main', { type: 'button', 'aria-pressed': 'false', onclick: () => selectPart(state.view.selectedId === part.id ? null : part.id) },
    h('span.part-name', part.name, part.sub ? h('small', part.sub) : null),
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
  if (!state.view) { lede.textContent = 'The part list needs the 3D view, which did not start in this browser.'; return; }
  if (askFirst) {
    lede.textContent = `This is a large model (${fmt.int(state.model.triangles)} triangles). Listing its parts takes a few seconds and some memory.`;
    host.replaceChildren(h('p', h('button.btn', { type: 'button', onclick: (event) => { event.currentTarget.disabled = true; splitParts(); } }, 'List the parts')));
    return;
  }
  const parts = state.parts.filter((part) => part.kind !== 'whole');
  if (!parts.length) {
    lede.textContent = 'This file is one piece: there are no separate parts to list.';
    host.replaceChildren();
    $('#show-all').hidden = true;
    return;
  }
  const named = parts.filter((part) => part.kind === 'component').length;
  const guessed = parts.filter((part) => part.guessed).length;
  lede.textContent = `${parts.length} ${parts.length === 1 ? 'entry' : 'entries'}. ${named} identified${guessed ? `, ${guessed} named by a guess from shape` : ''}${parts.length - named - guessed ? `, ${parts.length - named - guessed} not identified` : ''}. Untick to hide; tap a name to pick it out in blue.`;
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
      h('summary', h('label.part-show', all), h('span', `${label} · ${members.length}`), h('span.more', h('span.more-closed', 'show each'), h('span.more-open', 'hide list'))),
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
    fact('Circuit board', boardWords(model.pcbStatus)),
    fact('Screws', `${screwWords(model.screwStatus)}${entry?.fastenerCount ? ` (${entry.fastenerCount} in the file)` : ''}`),
    fact('Battery', entry ? (entry.batteryCount ? `${entry.batteryCount} possible ${entry.batteryCount === 1 ? 'battery' : 'batteries'} found, not confirmed` : 'None identified in the file') : 'Not checked', !entry),
    fact('Shell material', shell ? [shell.what, shell.how ? h('span.row-sub', shell.how) : null] : 'Not looked up', !shell),
    fact('Size', model.unitCalibration ? 'The file did not say its units clearly. It was scaled to match the listed length, so treat the sizes as close, not exact.' : 'Measured on this 3D file, in millimetres.'),
    fact('Detail', `${fmt.int(model.triangles)} triangles`),
  ];
  if (others.length) rows.push(fact('Same 3D file as', others.map((other, i) => [i ? ', ' : '', h('a', { href: url(`mouse.html?id=${encodeURIComponent(other.id)}`) }, other.name)])));
  $('#facts').replaceChildren(...rows);

  const open = [];
  const evidence = model.assemblyEvidence || {};
  if (model.category === 'scan') open.push('Everything inside. This is a scan of the outside only.');
  if (evidence.allRequiredPartsVerified === false && model.category !== 'scan') open.push('Whether every part of the real mouse is in the file.');
  if (evidence.allScrewsVerified === false && model.category !== 'scan') open.push('The screws: how many there are, and where each one goes.');
  if (!state.shell || state.shell.status !== 'manufacturer_verified') open.push('What the shell is made of. The material shown is a listing or an assumption, not a confirmed grade.');
  else open.push('The exact grade of the shell material. The maker names the type only.');
  open.push('Materials marked “assumed” are placeholders for study, not facts about this mouse.');
  open.push('Part names marked as a guess come from shape and position alone.');
  if (model.weightG !== null) open.push('The weight is the listed product weight. It was not measured from this model.');
  $('#unverified').replaceChildren(...open.map((line) => h('li', line)));

  const limits = state.detail?.auditLimits || [];
  const note = clean(model.note || '');
  const detailHost = $('#view-details');
  detailHost.replaceChildren();
  if (note || limits.length) {
    detailHost.append(h('details.disc', h('summary', "Reviewer's notes"), h('div.disc-body', note ? h('p', note) : null, limits.length ? h('ul.prose', limits.map((line) => h('li', clean(line)))) : null)));
  }
}

// ---------- Stress tab ----------
async function openStress() {
  const host = $('#panel-stress');
  if (state.stressStatus === 'idle') {
    state.stressStatus = 'loading';
    host.replaceChildren(h('p.panel-lede', 'Looking for a stress test of this model…'));
    try {
      const { findSimulation, StressPanel } = await import('./stress.js');
      const found = await findSimulation(state.model);
      await stageReady;
      if (!found || !state.stage) {
        state.stressStatus = 'none';
        renderNoStress(host, !!found);
      } else {
        const panel = new StressPanel({ stage: state.stage, host, overlay: $('#stage-overlay'), legendHost: $('#stage-legend') });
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
    $('#stage-badge').hidden = false;
    $('#stage-badge').replaceChildren(h('span.flag', 'Stress test'));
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
  const why = model.category === 'scan'
    ? 'This entry is a scan of the outside only. It has no wall thickness and nothing inside, so there is nothing to press on until it is rebuilt as a real shell.'
    : 'A stress test needs the model cleaned up into solid parts first, and that has not been done for this one.';
  host.replaceChildren(
    h('section.block',
      h('h2', foundButNo3D ? 'The stress test needs the 3D view' : 'No stress test yet'),
      h('p.panel-lede', foundButNo3D ? 'There is a stress test for this model, but the 3D view did not start in this browser.' : 'This model has not been through a stress test, so there is nothing honest to show here.'),
      foundButNo3D ? null : h('p.panel-lede', why),
    ),
    h('section.block',
      h('h2', 'What this tab will show'),
      h('ul.prose',
        h('li', 'Where the mouse bends and where the stress gathers when you press, squeeze or twist it.'),
        h('li', 'Where it would break first, and at about what force.'),
        h('li', 'What changes if a part is made from a different material.'),
      ),
      h('p', h('a.btn', { href: url('stress-demo.html') }, 'Try it on a demo test piece')),
    ),
  );
}

// ---------- Files tab ----------
function renderFiles() {
  const model = state.model;
  const host = $('#panel-files');
  const fileName = model.url.split('/').pop();
  const status = h('p.small.muted', { 'aria-live': 'polite' });
  const zipButton = h('button.btn', { type: 'button', onclick: () => makeZip(zipButton, status) }, 'Make the ZIP of parts');
  const rows = [
    h('li', h('span', h('a', { href: url(model.agentReport || `agent/${model.id}.md`) }, 'Text report'), h('span.row-sub', 'Sizes, part list and notes as plain text.')), h('span.row-end', state.agentFiles?.report ? fmt.megabytes(state.agentFiles.report) : '')),
  ];
  if (state.indexEntry?.detailUrl) {
    rows.unshift(h('li', h('span', h('a', { href: url(state.indexEntry.detailUrl), download: '' }, 'Parts and screws record'), h('span.row-sub', 'What was worked out about parts, screws and batteries. Compressed JSON.')), h('span.row-end', '.json.gz')));
  }
  const extra = [model.meshDownload, ...(model.scaleDownloads || []).filter(file => file.format !== model.download.format)].filter(Boolean);
  for (const file of extra) {
    rows.unshift(h('li', bindDownload(h('a', {}, 'Download ' + file.format + ' (mm)'), file), h('span.row-end', fmt.megabytes(file.bytes))));
  }
  rows.unshift(h('li', bindDownload(h('a', {}, 'Viewer GLB'), { url: model.url, format: 'GLB', fileName: fileName.replace(/\.gz$/, ''), generated: model.url.endsWith('.gz') }), h('span.row-end', fmt.megabytes(model.bytes))));
  host.replaceChildren(
    h('section.block',
      h('h2', 'Whole mouse'),
      h('p', bindDownload(h('a.btn.btn-primary', {}, 'Download ' + model.download.format, h('span.num', fmt.megabytes(model.download.bytes))), model.download)),
      h('p.panel-lede', model.download.container
        ? 'One original STEP assembly and the Keychron licence in a ZIP.'
        : 'One STL in millimetres. Changes to the view, hidden parts and cuts have no effect on the file.'),
    ),
    h('section.block',
      h('h2', 'As separate parts'),
      h('p.panel-lede', 'Every separate surface as its own STL file, in millimetres, packed into one ZIP. Made here in your browser from the model on screen; nothing is repaired or invented.'),
      h('p', zipButton), status,
    ),
    h('section.block', h('h2', 'More files'), h('ul.rows', rows)),
    h('section.block',
      h('h2', 'Check your copy'),
      h('p.panel-lede', 'The fingerprint (SHA-256) of the GLB file. If yours matches, it is the same file.'),
      h('pre.codeblock.num', model.assetRevision || 'not recorded'),
      model.assetRevision ? h('p', h('button.btn.btn-quiet', { type: 'button', onclick: () => copyText(model.assetRevision, 'Fingerprint copied') }, 'Copy the fingerprint')) : null,
    ),
  );
}

async function makeZip(button, status) {
  if (!state.view?.root) { status.textContent = 'The 3D model has to finish loading first.'; return; }
  button.disabled = true;
  // export in the file's own coordinates: undo the centring (and any turn) that the viewer applies
  const restore = state.view.toFileCoordinates();
  try {
    const core = await import('../../parts-core.js');
    status.textContent = 'Separating the parts…';
    const parts = await core.separateParts(state.view.records, state.detail, { progress: (text) => { status.textContent = text; } });
    const notices = await fetch(url('MODEL-NOTICES.txt')).then((response) => (response.ok ? response.text() : '')).catch(() => '');
    const blob = await core.partsZip(state.three, state.model, parts, (text) => { status.textContent = text; }, notices);
    saveBlob(blob, `${state.model.id}-parts.zip`);
    status.textContent = `Done: ${fmt.int(parts.length)} STL files, ${fmt.megabytes(blob.size)}.`;
  } catch (error) {
    console.error(error);
    status.textContent = `That did not work: ${error?.message || error}`;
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
  const sourceLink = model.sourceUrl ? h('a', { href: model.sourceUrl, rel: 'noopener' }, clean(model.source || 'Source page')) : clean(model.source || 'Not recorded');
  const blocks = [
    h('section.block',
      h('h2', 'Where it came from'),
      h('dl.facts',
        fact('Source', sourceLink),
        fact('In plain words', sourceLine(model)),
        model.permissionBasis ? fact('Permission', clean(typeof model.permissionBasis === 'string' ? model.permissionBasis : JSON.stringify(model.permissionBasis))) : null,
        fact('Rights', ['The 3D model belongs to its maker. It is shown here for study. ', h('a', { href: url('MODEL-NOTICES.txt') }, 'Model notices'), ' · ', h('a', { href: url('sources.html') }, 'Sources and licences')]),
      ),
    ),
  ];
  if (shell) {
    blocks.push(h('section.block',
      h('h2', 'What the shell is made of'),
      h('p.panel-lede', `${shell.what}. ${shell.how}`),
      shellRecord.unresolvedGradeOrLayup ? h('p.panel-lede', clean(shellRecord.unresolvedGradeOrLayup)) : null,
      shellRecord.sources?.length ? h('ul.rows', shellRecord.sources.map((source) => h('li', h('span', source.url ? h('a', { href: source.url, rel: 'noopener' }, hostOf(source.url)) : 'Source', source.note ? h('span.row-sub', clean(source.note)) : null)))) : null,
      h('p', h('a', { href: url('materials.html') }, 'How shell materials are checked')),
    ));
  }
  const note = clean(model.note || '');
  if (note) blocks.push(h('section.block', h('h2', "Reviewer's notes"), h('p.panel-lede', note)));
  const jargon = [];
  if (model.unitCalibration) jargon.push(h('p', `Size calibration: ${clean(typeof model.unitCalibration === 'string' ? model.unitCalibration : flatten(model.unitCalibration))}`));
  if (model.restoration) jargon.push(h('p', `Restoration: ${clean(typeof model.restoration === 'string' ? model.restoration : flatten(model.restoration))}`));
  if (state.detail?.structuralBoundary) jargon.push(h('p', clean(state.detail.structuralBoundary)));
  jargon.push(h('p', `Catalogue id: ${model.id} · 3D file id: ${model.geometryId} · category in the data: ${model.category}`));
  blocks.push(h('section.block', h('details.disc', h('summary', 'Details in the vault’s own terms'), h('div.disc-body', jargon))));
  host.replaceChildren(...blocks);
}

const hostOf = (address) => { try { return new URL(address).hostname.replace(/^www\./, ''); } catch { return address; } };
const flatten = (object) => Object.entries(object).map(([key, value]) => `${words(key)}: ${typeof value === 'object' && value !== null ? JSON.stringify(value) : value}`).join(' · ');

// ---------- For AI tab ----------
const AI_NAMES = [
  [/^parts-(\d+)\.json$/, (m) => `Part list ${m[1]}, as data`],
  [/^parts-(\d+)\.md$/, (m) => `Part list ${m[1]}, as text`],
  [/^pcb\.json$/, () => 'Circuit board outline and holes'],
  [/^views\.json$/, () => 'Index of the drawings below'],
  [/^view-above-(\d+)\.json$/, (m) => `Drawing from above, ${m[1]}`],
  [/^view-left_side-(\d+)\.json$/, (m) => `Drawing from the left side, ${m[1]}`],
  [/^view-top_shell_underneath-(\d+)\.json$/, (m) => `Drawing of the top shell from underneath, ${m[1]}`],
  [/^view-lengthwise_sections-(\d+)-(\d+)\.json$/, (m) => `Lengthwise slices, ${m[1]}.${m[2]}`],
  [/^depth-underside\.json$/, () => 'Height map of the underside'],
  [/^depth-pcb-top\.json$/, () => 'Height map of the circuit board top'],
  [/^depth-exterior-top\.json$/, () => 'Height map of the outside top'],
  [/^button-details\.json$/, () => 'Button details'],
];
function aiName(file) {
  file = file.replace(/\.gz$/, '');
  for (const [pattern, name] of AI_NAMES) {
    const match = file.match(pattern);
    if (match) return name(match);
  }
  return words(file.replace(/\.(json|md)$/, '').replaceAll('-', ' '));
}

function renderAI() {
  const model = state.model;
  const host = $('#panel-ai');
  const report = url(model.agentReport || `agent/${model.id}.md`);
  const files = state.agentFiles?.files || [];
  host.replaceChildren(
    h('section.block',
      h('h2', 'For AI tools'),
      h('p.panel-lede', 'Everything about this model as plain text and data files. An AI tool can read them with an ordinary web request: no sign-in, no scripts to run.'),
      h('pre.codeblock', report),
      h('div.btn-row',
        h('button.btn', { type: 'button', onclick: () => copyText(report, 'Address copied') }, 'Copy the address'),
        h('a.btn', { href: report }, 'Open the report'),
      ),
    ),
    files.length ? h('section.block',
      h('h2', 'Files for this model'),
      h('ul.rows', files.map(([name, bytes]) => h('li', h('span', h('a', { href: url(`agent/${model.id}/${name}`) }, aiName(name)), h('span.row-sub.num', name)), h('span.row-end.num', fmt.megabytes(bytes))))),
    ) : null,
    h('section.block',
      h('h2', 'The whole library'),
      h('ul.rows',
        h('li', h('span', h('a', { href: url('llms.txt') }, 'llms.txt'), h('span.row-sub', 'Start here: what the vault is and where everything lives.'))),
        h('li', h('span', h('a', { href: url('agent/index.md') }, 'Index of all reports'), h('span.row-sub', 'One line per model, with links.'))),
        h('li', h('span', h('a', { href: url('catalog.json') }, 'catalog.json'), h('span.row-sub', 'Every model with sizes, sources and file addresses.'))),
      ),
    ),
  );
}
