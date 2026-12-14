// Plain words. The data files use pipeline terms (pcb_assembly, almost, not_identified …);
// this module is the one place they are turned into the words shown to people.
// Rule (mouse-dev/site/DESIGN.md): write it the way you would say it at a bench,
// and show "not known" as not known, never as a number.

// ---------- what a model contains ----------
export const KINDS = {
  board: {
    key: 'board',
    label: 'With PCB',
    sentence: 'Includes the shell and circuit board. Some screws and smaller parts may be missing.',
  },
  parts: {
    key: 'parts',
    label: 'Shell and Parts',
    sentence: 'Includes the shell and some internal parts. No circuit board identified.',
  },
  shape: {
    key: 'shape',
    label: 'Exterior Only',
    sentence: 'Exterior scan with no separate internal parts.',
  },
};
export const KIND_ORDER = ['board', 'parts', 'shape'];

export function kindOf(model) {
  if (model.category === 'full' || model.category === 'almost') return KINDS.board;
  if (model.category === 'scan') return KINDS.shape;
  return KINDS.parts;
}

/** One short line for cards and lists. */
export function kindLine(model) {
  if (model.category === 'full') return 'Complete Assembly';
  if (model.identifiedScrews) return `PCB, ${model.identifiedScrews} Screw${model.identifiedScrews === 1 ? '' : 's'}`;
  return kindOf(model).key === 'board' ? 'Assembly with PCB' : kindOf(model).label;
}

// Normalize separators only for display. Source names can still use the original
// delimiter to mark a variant, and downloads retain their original filenames.
const separate = value => String(value ?? '').replace(/\s+[·•⋅\/]\s+/g, ', ');

// Labels from the assembly or material records can contain model codes, SI
// symbols and mixed-case names. Leave their spelling and complete sentences alone.
const SMALL_WORDS = new Set('a an and as at by for from in into nor of on or over per the to via with'.split(' '));
const UNITS = new Set('mm mm² mm³ cm kg g mg m s kPa MPa GPa Hz mAh'.split(' '));
export function labelText(value) {
  const text = separate(value).trim();
  if (/[.!?](?:\s|$)/.test(text) || text.includes('://')) return text;
  return text.replace(/\b[a-zA-Z][\w’']*/g, (word, offset) => {
    if (UNITS.has(word)) return word;
    if (offset && SMALL_WORDS.has(word) && offset + word.length !== text.length &&
        !text.slice(0, offset).trimEnd().endsWith(',')) return word;
    return word[0].toUpperCase() + word.slice(1);
  });
}

// ---------- names ----------
// Only change known words in display labels. Preserve model codes, filenames,
// source records and the original spelling used by searches and bookmarked URLs.
const PRODUCT_WORDS = new Set((
  'AIM1 ASUS AULA CRDRAKO MAMBASNAKE MCHOSE RAWM SOLAKAKA UNIUS WALLHACK WLMOUSE ZOWIE ' +
  'AKITSU CARPE GHERO GHOST INZONE LAMZU OUTSET OYREIN PALMLAB REJECT SVEN VARO VAXEE ZYGEN ' +
  'ARIA BLITZ BUZZ CLOUD DEX HELIOS HELIX HERO HUANO IGNIX IRIS LIGHTSPEED LUMI LYCAN MAX ' +
  'ONE PRO SABRE SERIES SUPERLIGHT SUPERSTRIKE ULTIMATE ULTRALIGHT VANTA VERSION WIRELESS YARI ZENITH ZERO'
).split(' '));
const SPELLING = { WLMOUSE: 'WLmouse', MCHOSE: 'Mchose', GHERO: 'Ghero', Deathadder: 'DeathAdder' };
export function productName(value) {
  return separate(value).replace(/\b(?:[A-Z][A-Z0-9]+|Deathadder)\b/g, word =>
    SPELLING[word] || (PRODUCT_WORDS.has(word) ? word[0] + word.slice(1).toLowerCase() : word));
}
/** "Attack Shark R5 Turbo" → { name: "R5 Turbo", qualifier: "" }; "Logitech G203 · official parts" → { name: "G203", qualifier: "official parts" } */
export function displayName(model) {
  const [first, ...rest] = String(model.name || model.id).split(/\s+·\s+/);
  let name = first.trim();
  const brand = String(model.brand || '').trim();
  if (brand && name.toLowerCase().startsWith(brand.toLowerCase() + ' ') && name.length > brand.length + 1) {
    name = name.slice(brand.length + 1).trim();
  }
  return { name: productName(name), qualifier: productName(rest.join(', ').trim()) };
}

// ---------- circuit board and screws ----------
const BOARD = {
  positively_identified: 'In the File, Checked by a Person',
  present_geometric_representation: 'In the File',
  not_identified: 'Not Found in the File',
  not_observed: 'Not Seen in the File',
  not_verified: 'Not Confirmed',
  not_confirmed: 'Not Confirmed',
  not_separately_modeled: 'Not Modelled (Outside Scan)',
  not_present_in_supplied_file: 'Not in the Supplied File',
};
export const boardWords = (status) => BOARD[status] || words(status) || 'Not Known';

const SCREWS = {
  present_geometry: 'In the File',
  missing_supported_mounts: 'Missing. The mounting holes and posts show where the screws go.',
  unresolved: 'Not confirmed. Screws may be missing from the file.',
  no_pcb: 'Not Verified in This File',
};
export const screwWords = (status) => SCREWS[status] || words(status) || 'Not Known';

// ---------- part roles ----------
const ROLES = {
  shell: ['Shell', 'Shell pieces'],
  pcb: ['Circuit board', 'Circuit boards'],
  pcb_assembly: ['Circuit board with its components', 'Circuit boards with components'],
  screw: ['Screw', 'Screws'],
  battery: ['Battery', 'Batteries'],
  wheel: ['Scroll wheel', 'Scroll wheels'],
  foot: ['Skate', 'Skates'],
  skate: ['Skate', 'Skates'],
  lens: ['Sensor lens', 'Sensor lenses'],
  switch: ['Switch', 'Switches'],
  button: ['Button', 'Buttons'],
  encoder: ['Wheel encoder', 'Wheel encoders'],
  electronics: ['Electronic part', 'Electronic parts'],
  connector: ['Connector', 'Connectors'],
  spring: ['Spring or lever', 'Springs or levers'],
  boss: ['Screw post', 'Screw posts'],
  other: ['Other part', 'Other parts'],
  piece: ['Piece', 'Pieces'],
  unknown: ['Unidentified piece', 'Unidentified pieces'],
  unresolved: ['Unidentified piece', 'Unidentified pieces'],
};
export const roleWord = (role, count = 1) => (ROLES[role] || ROLES.unknown)[count === 1 ? 0 : 1];
export const ROLE_ORDER = ['shell', 'button', 'pcb', 'pcb_assembly', 'battery', 'wheel', 'encoder', 'switch', 'connector', 'lens', 'electronics', 'spring', 'foot', 'skate', 'screw', 'other', 'piece', 'unknown', 'unresolved'];

/** The vault's text reports call their guesses "skate candidate", "top shell candidate" … */
export function candidateRole(text) {
  const value = String(text || '').toLowerCase();
  if (!value || value === 'unknown') return null;
  if (value.includes('skate')) return { role: 'skate', name: 'Skate' };
  if (value.includes('top shell')) return { role: 'shell', name: 'Top shell' };
  if (value.includes('bottom shell')) return { role: 'shell', name: 'Bottom shell' };
  if (value.includes('left button')) return { role: 'button', name: 'Left button' };
  if (value.includes('right button')) return { role: 'button', name: 'Right button' };
  if (value.includes('left main switch')) return { role: 'switch', name: 'Left main switch' };
  if (value.includes('right main switch')) return { role: 'switch', name: 'Right main switch' };
  if (value.includes('wheel')) return { role: 'wheel', name: 'Scroll wheel' };
  if (value.includes('encoder')) return { role: 'encoder', name: 'Wheel encoder' };
  if (value.includes('spring') || value.includes('lever')) return { role: 'spring', name: 'Spring or lever' };
  if (value.includes('pcb')) return { role: 'pcb_assembly', name: 'Circuit board' };
  return null;
}

/** Name for a part in a stress result: its own name if it has one, else its role in plain words. */
const SIM_ROLES = {
  'top shell': 'Top shell', 'bottom shell': 'Bottom shell', 'main button': 'Main button', 'side button': 'Side button',
  pcb: 'Circuit board', 'pcb assembly': 'Circuit board', cable: 'Cable', magnet: 'Magnet', sensor: 'Sensor',
  shell: 'Shell', screw: 'Screw', battery: 'Battery', wheel: 'Scroll wheel', skate: 'Skate', foot: 'Skate',
  lens: 'Sensor lens', switch: 'Switch', encoder: 'Wheel encoder', button: 'Button', unknown: 'Unidentified piece',
};
export function simPartName(part, index = 0) {
  const role = String(part?.role || '').toLowerCase().replaceAll('_', ' ').trim();
  const own = clean(part?.name || '').trim();
  if (own && own.toLowerCase() !== role) return own;
  if (SIM_ROLES[role]) return SIM_ROLES[role];
  if (role) return role.replace(/^./, (c) => c.toUpperCase());
  return `Part ${index + 1}`;
}

const EVIDENCE = {
  geometry_inference: 'Worked out from its shape',
  review: 'Checked by a person',
  manufacturer: "Named in the maker's file",
  user_override: 'Set by you',
  unresolved: 'Not identified',
  candidate: 'A guess from its shape and position',
};
export const evidenceWords = (kind) => EVIDENCE[kind] || 'Not identified';

// ---------- materials ----------
const MATERIAL_WORDS = {
  abs_default: 'ABS plastic',
  fr4_default: 'FR-4 board laminate',
  steel_default: 'Steel',
  'pc-makrolon-2405-candidate': 'Polycarbonate (PC)',
  'pom-delrin-500cpe-candidate': 'Acetal (POM)',
  'pbt-celanex-2002-candidate': 'PBT plastic',
  'copper-cuetp-r220-candidate': 'Copper',
  'solder-sac305-candidate': 'Solder (SAC305)',
  'ptfe-skate-geometry-only': 'PTFE',
  'carbon-composite-unresolved': 'Carbon-fibre composite',
  'magnesium-alloy-unresolved': 'Magnesium alloy',
  'battery-unresolved': 'Battery cell',
  'nylon-unresolved': 'Nylon',
  'plastic-unresolved': 'Plastic',
  'microcrystalline-composite-unresolved': 'Microcrystalline composite',
  'abs-pc-unresolved': 'ABS and PC blend',
  unknown: null,
};
const FAMILY_WORDS = {
  plastic: 'Plastic',
  ABS: 'ABS plastic',
  carbon_fiber_composite: 'Carbon-fibre composite',
  mixed: 'Mixed materials',
  magnesium_alloy: 'Magnesium alloy',
  microcrystalline_composite: 'Microcrystalline composite',
  nylon: 'Nylon',
  metal: 'Metal',
  unknown: null,
};
const PROVENANCE = {
  assumed_default: 'assumed',
  candidate_grade: 'typical grade',
  manufacturer_verified: 'maker confirms',
  manufacturer_partial: 'partly confirmed',
  secondary_only: 'listed, not confirmed',
  unresolved: 'type not known',
  user_override: 'your choice',
};

/**
 * Fix the double-encoded punctuation that older data files carry (UTF-8 read as Windows-1252):
 * em dash, en dash, multiplication sign, middle dot and apostrophe. Written as escapes so the
 * exact code points are unambiguous.
 */
const MOJIBAKE = [
  ['\u00e2\u20ac\u201d', '\u2014'], // em dash
  ['\u00e2\u20ac\u201c', '\u2013'], // en dash
  ['\u00c3\u2014', '\u00d7'], // multiplication sign
  ['\u00c2\u00b7', '\u00b7'], // middle dot
  ['\u00e2\u20ac\u2122', '\u2019'], // apostrophe
];
export function clean(value) {
  let text = String(value ?? '');
  for (const [bad, good] of MOJIBAKE) text = text.replaceAll(bad, good);
  return separate(text);
}
export const words = (value) => clean(value).replaceAll('_', ' ').trim();

export function materialWord(id, library) {
  if (id in MATERIAL_WORDS) return MATERIAL_WORDS[id];
  const entry = library?.[id];
  if (entry?.name) return clean(entry.name);
  if (entry?.label) return clean(entry.label).split(/\s+[—–-]\s+/)[0];
  return id ? words(id) : null;
}

/**
 * The material tag for one part: { text, how, known }.
 * `component` is an assembly component (may be null for unidentified pieces);
 * `shell` is the per-model record from shell-materials.json.gz (may be null).
 */
export function partMaterial(component, role, shell) {
  if (role === 'shell' && shell) {
    const bound = component && shell.componentMaterials?.[component.id];
    const status = bound?.status || shell.status;
    const family = FAMILY_WORDS[shell.materialFamily] ?? (shell.materialFamily ? words(shell.materialFamily) : null);
    if (family && status && status !== 'unresolved') {
      return { text: family, how: PROVENANCE[status] || words(status), known: status === 'manufacturer_verified' };
    }
  }
  const id = component?.material?.id || component?.materialId || null;
  const provenance = component?.material?.provenance || null;
  const text = id ? materialWord(id) : null;
  if (!text) return { text: 'Material not known', how: '', known: false };
  return { text, how: PROVENANCE[provenance] || (provenance ? words(provenance) : ''), known: provenance === 'manufacturer_verified' };
}

/** "maker confirms", "listed, not confirmed" … for a status code from the materials record. */
export const provenanceWord = (status) => PROVENANCE[status] || (status ? words(status) : '');
/** "Carbon-fibre composite" for carbon_fiber_composite; null when the family is not known. */
export const familyWord = (family) => (family in FAMILY_WORDS ? FAMILY_WORDS[family] : (family ? words(family).replace(/^./, (c) => c.toUpperCase()) : null));

export function shellEvidenceLine(shell) {
  if (!shell) return null;
  const family = FAMILY_WORDS[shell.materialFamily] ?? words(shell.materialFamily || '');
  const specific = clean(shell.specificMaterial || '');
  const what = specific && specific.toLowerCase() !== String(shell.materialFamily || '').toLowerCase().replaceAll('_', ' ') && specific.toLowerCase() !== (family || '').toLowerCase()
    ? `${family || 'Material'} (${specific})`
    : family || 'Not Known';
  const how = {
    manufacturer_verified: 'The maker confirms this.',
    manufacturer_partial: 'The maker confirms the material for some regions only.',
    secondary_only: 'From a product listing, not confirmed by the maker.',
    unresolved: 'No reliable source found.',
  }[shell.status] || '';
  return { what, how, status: shell.status };
}

// ---------- simulation materials ----------
/**
 * Read the numbers a stress result needs from either materials format:
 *   vault materials.json  { properties: { elasticModulusMpa: { value }, yieldReferenceMpa: { value }, … } }
 *   simulation materials  { E_MPa | E, nu, strength_MPa | yield_MPa | sigma_y, density_g_cm3 | rho, name }
 * Returns { id, name, E, nu, strength, strengthKind, density, source, note } with null for what is not known.
 */
export function readMaterial(id, entry) {
  const pick = (...values) => {
    for (const value of values) {
      const number = typeof value === 'object' && value !== null ? (Array.isArray(value.range) ? Math.min(...value.range) : value.value) : value;
      if (Number.isFinite(number)) return number;
    }
    return null;
  };
  const p = entry.properties || {};
  const s = entry.strengths || {};
  const E = pick(entry.E_MPa, entry.E, entry.youngs_MPa, entry.modulus_MPa, p.elasticModulusMpa, p.flexuralModulusCrossMpa);
  const nu = pick(entry.nu, entry.poisson, entry.poissons_ratio, p.poissonRatio, p.poissonCross);
  let strengthKind = null;
  let strength = null;
  const candidates = [
    ['strength', entry.strength_MPa], ['yield', entry.yield_MPa], ['yield', entry.sigma_y], ['yield', entry.yield_strength_MPa],
    ['yield', s.yield], ['tensile', s.tensile_xy], ['tensile', s.tensile],
    ['ultimate', entry.ultimate_MPa], ['ultimate', entry.uts_MPa], ['flexural', entry.flexural_strength_MPa],
    ['yield', p.yieldStrengthMpa], ['yield', p.yieldReferenceMpa], ['tensile', p.tensileStrengthMpa], ['tensile', p.tensileStrengthCrossMpa],
  ];
  for (const [kind, value] of candidates) {
    const number = pick(value);
    if (number !== null) { strength = number; strengthKind = kind; break; }
  }
  // density: g/cm³ in the simulation library, kg/m³ in the vault's own file
  let density = pick(entry.density_g_cm3, entry.rho_g_cm3);
  if (density === null) {
    const raw = pick(entry.density, entry.density_kg_m3, entry.rho, p.densityKgM3);
    if (raw !== null) density = raw > 50 ? raw / 1000 : raw;
  }
  const full = entry.name ? clean(entry.name) : (materialWord(id, { [id]: entry }) || words(id));
  // a short name for menus: "PPA-CF, FDM printed (Bambu Lab …), dry, annealed" → "PPA-CF, FDM printed"
  const name = full.split(' (')[0].split(', ').slice(0, 2).join(', ');
  return {
    id, name, fullName: full, E, nu, strength, strengthKind, density,
    Ez: pick(entry.E_z), Gxz: pick(entry.G_xz), nuxz: pick(entry.nu_xz), strengthZ: pick(s.tensile_z),
    criterion: entry.criterion || null,
    confidence: entry.confidence || null,
    source: clean(entry.source || entry.reference || '') || null,
    note: clean(entry.note || entry.warning || entry.fatigue_note || '') || null,
    group: entry.class || entry.group || entry.family || entry.role || null,
  };
}

const MATERIAL_GROUPS = {
  polymer: 'Moulded plastics', printed: '3D-printed', laminate: 'Board and laminate', metal: 'Metals',
  elastomer: 'Soft', battery: 'Battery',
};
export const materialGroupWord = (group) => MATERIAL_GROUPS[group] || (group ? words(group).replace(/^./, (c) => c.toUpperCase()) : 'Other');

/** Turn a materials file (either format, object or array) into a Map of usable materials. */
export function readMaterialLibrary(file) {
  const out = new Map();
  if (!file) return out;
  const source = file.materials || file.definitions || file;
  const entries = Array.isArray(source) ? source.map((entry) => [entry.id, entry]) : Object.entries(source);
  for (const [key, entry] of entries) {
    if (!entry || typeof entry !== 'object') continue;
    const id = entry.id || key;
    if (!id) continue;
    out.set(id, readMaterial(id, entry));
  }
  return out;
}
