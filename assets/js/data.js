// Shared data access for every page.
// All URLs are resolved against the site root (two folders above this module), so the site
// works from any sub-path such as https://example.github.io/mouse-vault/ and from pages
// that live in sub-folders.

export const ROOT = new URL('../../', import.meta.url);
export const url = (path) => new URL(path, ROOT).href;

/** Fetch JSON. Also accepts raw gzip bytes (GitHub Pages serves .json.gz as a plain file). */
export async function fetchJSON(path, options) {
  const response = await fetch(url(path), options);
  if (!response.ok) {
    const error = new Error(`${path}: ${response.status}`);
    error.status = response.status;
    throw error;
  }
  const bytes = new Uint8Array(await response.arrayBuffer());
  if (bytes[0] === 0x1f && bytes[1] === 0x8b) {
    if (typeof DecompressionStream === 'undefined') throw new Error('This browser cannot unpack gzip data.');
    const stream = new Blob([bytes]).stream().pipeThrough(new DecompressionStream('gzip'));
    return new Response(stream).json();
  }
  return JSON.parse(new TextDecoder().decode(bytes));
}

/** Like fetchJSON but resolves to `fallback` when the file is missing or unreadable. */
export async function fetchOptional(path, fallback = null, options) {
  try {
    return await fetchJSON(path, options);
  } catch {
    return fallback;
  }
}

export async function fetchBinary(path) {
  const response = await fetch(url(path));
  if (!response.ok) {
    const error = new Error(`${path}: ${response.status}`);
    error.status = response.status;
    throw error;
  }
  return response.arrayBuffer();
}

const EXCLUDED_BRANDS = new Set(['eweadn', 'flickshot', 'orbital', 'crociris', 'tenten', 'the g-lab', 'wraith', 'xtro', 'inphic', 'hator']);

/** The same eligibility rule the previous viewer used; today every catalogue entry passes it. */
function eligible(model) {
  if (model.folder === 'minor brands' || model.minorBrand) return false;
  if (EXCLUDED_BRANDS.has(String(model.brand).toLowerCase())) return false;
  if (model.geometryType === 'solid_shape_model') return false;
  if (['full', 'almost', 'partial'].includes(model.category)) return true;
  return model.category === 'scan' && model.restoredScan === true && model.geometryType === 'exterior_scan';
}

let catalogPromise = null;

/**
 * Load catalog.json once, plus the two small optional side files:
 *   library-specs.json  listed weights (not every mouse has one)
 *   thumbs/index.json   thumbnail per GLB and which way each model faces
 * Returns { models, byId, byGeometry, updatedAt, defaultId, raw }.
 */
export function loadCatalog() {
  if (!catalogPromise) {
    catalogPromise = (async () => {
      const [raw, specs, thumbs] = await Promise.all([
        fetchJSON('catalog.json'),
        fetchOptional('library-specs.json', { models: {} }),
        fetchOptional('thumbs/index.json', { models: {} }),
      ]);
      if (!Array.isArray(raw.models) || !raw.models.length) throw new Error('catalog.json has no models');
      const models = raw.models.filter(eligible).map((model) => {
        const spec = specs.models?.[model.id] || {};
        const thumb = thumbs.models?.[model.geometryId] || null;
        return {
          ...model,
          weightG: Number.isFinite(spec.weightG) ? spec.weightG : null,
          thumb: thumb ? thumb.file : null,
          front: thumb?.front || '-z',
          up: model.up || thumb?.up || '+y',
        };
      });
      const byId = new Map(models.map((model) => [model.id, model]));
      const byGeometry = new Map();
      for (const model of models) {
        if (!byGeometry.has(model.geometryId)) byGeometry.set(model.geometryId, []);
        byGeometry.get(model.geometryId).push(model);
      }
      return { models, byId, byGeometry, updatedAt: raw.updatedAt || '', defaultId: raw.defaultId || null, specs, raw };
    })();
    catalogPromise.catch(() => { catalogPromise = null; });
  }
  return catalogPromise;
}

/** Find a model by id, old alias or geometry id. */
export function findModel(catalog, wanted) {
  if (!wanted) return null;
  const direct = catalog.byId.get(wanted);
  if (direct) return direct;
  const lower = wanted.toLowerCase();
  return (
    catalog.models.find((m) => m.id.toLowerCase() === lower) ||
    catalog.models.find((m) => m.geometryId === wanted) ||
    catalog.models.find((m) => (m.catalogAliases || []).includes(wanted)) ||
    catalog.models.find((m) => (m.aliases || []).some((a) => a.toLowerCase() === lower && !['fmm','findmymouse','eloshapes'].includes(lower))) ||
    null
  );
}

// ---------- search ----------
/** Lower-case, accents removed, letters and digits only, as a list of words. */
export const foldWords = (text) => String(text).toLowerCase().normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
  .replace(/[^a-z0-9]+/g, ' ').trim().split(' ').filter(Boolean);
/**
 * True when every typed word starts one of the hay words ("g3 pro", "akko fr");
 * from three letters on it may also sit inside one ("light" finds Superlight).
 */
export const matchWords = (hay, typed) => typed.every((word) => hay.some((part) => part.startsWith(word) || (word.length >= 3 && part.includes(word))));

// ---------- formatting ----------
const nf0 = new Intl.NumberFormat('en-GB', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 1, maximumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('en-GB', { minimumFractionDigits: 2, maximumFractionDigits: 2 });

export const fmt = {
  int: (value) => nf0.format(value),
  one: (value) => nf1.format(value),
  two: (value) => nf2.format(value),
  /** 2 significant figures for "about" numbers: 86, 120, 1,400. */
  about(value) {
    if (!Number.isFinite(value)) return 'unknown';
    if (value === 0) return '0';
    const magnitude = Math.floor(Math.log10(Math.abs(value)));
    const step = 10 ** (magnitude - 1);
    const rounded = Math.round(value / step) * step;
    return magnitude >= 1 ? nf0.format(rounded) : String(Number(rounded.toPrecision(2)));
  },
  /** 3 significant figures, for values next to a unit. */
  sig3(value) {
    if (!Number.isFinite(value)) return 'unknown';
    if (value === 0) return '0';
    const abs = Math.abs(value);
    if (abs >= 100) return nf0.format(value);
    if (abs >= 10) return nf1.format(value);
    if (abs >= 1) return nf2.format(value);
    return abs >= 1e-4 ? value.toPrecision(2) : value.toExponential(1);
  },
  /** Up to 3 significant figures with no padding zeros: 40, 2,200, 1.04, 0.35. For constants and scales. */
  short(value) {
    if (!Number.isFinite(value)) return 'unknown';
    const rounded = Number(value.toPrecision(3));
    return Math.abs(rounded) >= 1000 ? nf0.format(rounded) : String(rounded);
  },
  megabytes(bytes) {
    if (!Number.isFinite(bytes)) return 'size unknown';
    if (bytes < 1e5) return `${nf0.format(bytes / 1e3)} KB`;
    return `${bytes < 1e7 ? nf1.format(bytes / 1e6) : nf0.format(bytes / 1e6)} MB`;
  },
  date(iso) {
    const date = new Date(iso);
    return Number.isNaN(date.getTime()) ? '' : date.toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric' });
  },
};

// ---------- tiny DOM helpers ----------
/** h('a.card', {href}, child, 'text') → element. Strings become text nodes (never HTML). */
export function h(spec, attrs, ...children) {
  const [tag, ...classes] = spec.split('.');
  const element = document.createElement(tag || 'div');
  if (classes.length) element.className = classes.join(' ');
  if (attrs && (typeof attrs !== 'object' || attrs instanceof Node || Array.isArray(attrs))) {
    children.unshift(attrs);
    attrs = null;
  }
  for (const [key, value] of Object.entries(attrs || {})) {
    if (value === null || value === undefined || value === false) continue;
    if (key === 'text') element.textContent = value;
    else if (key === 'dataset') Object.assign(element.dataset, value);
    else if (key.startsWith('on') && typeof value === 'function') element.addEventListener(key.slice(2), value);
    else if (value === true) element.setAttribute(key, '');
    else element.setAttribute(key, String(value));
  }
  for (const child of children.flat(Infinity)) {
    if (child === null || child === undefined || child === false) continue;
    element.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return element;
}

export const $ = (selector, root = document) => root.querySelector(selector);
export const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];

/** A "metric": small caps label under a large mono value with a small unit. */
export function metric(label, value, unit, note) {
  const known = value !== null && value !== undefined && value !== '';
  return h('div.metric',
    h('span.label', label),
    known
      ? h('span.metric-v', h('span.num', String(value)), unit ? h('span.unit', unit) : null)
      : h('span.metric-v.is-unknown', note || 'unknown'),
  );
}
