// The arithmetic behind the Stress tab. No DOM, no three.js: plain numbers in, plain numbers out,
// so it can be checked on its own (tools/selfcheck.html runs these functions against known answers).
//
// The simulation is linear: double the force and every stress and every movement doubles.
// That is what lets a force slider scale one solved result.
//
// Changing materials without solving again:
//   * A material's strength never changes the stress pattern, only how close each part is to
//     breaking. Safety scales with strength.
//   * If every part gets stiffer or softer by the same factor, and nothing else about its elastic
//     behaviour changes, the stress pattern is unchanged and all movement divides by that factor.
//     This is exact.
//   * Same factor everywhere but a slightly different Poisson's ratio: close, not exact.
//   * Different factors on different parts, or a change between a uniform material and a layered
//     one: the load is shared differently, so the solved stress map no longer applies.
//     That needs a new solve.

const EXACT_NU = 0.005;      // Poisson's ratio difference still treated as "the same"
const NEAR_NU = 0.05;        // up to here the scaled result is called an estimate
const EXACT_RATIO = 1.002;   // spread of stiffness factors between parts still treated as uniform
const NEAR_RATIO = 1.05;     // up to here the scaled result is called an estimate

const finite = (value) => typeof value === 'number' && Number.isFinite(value);
const positive = (value) => finite(value) && value > 0;

/** Round up to a tidy number for a legend: 1, 1.5, 2, 2.5, 3, 4, 5, 6, 8 × 10^n. */
export function niceCeil(value) {
  if (!positive(value)) return 1;
  const power = 10 ** Math.floor(Math.log10(value));
  const scaled = value / power;
  for (const step of [1, 1.5, 2, 2.5, 3, 4, 5, 6, 8, 10]) if (scaled <= step * (1 + 1e-9)) return step * power;
  return 10 * power;
}

/** Highest value per part. `partOfVertex` holds a part index for every vertex. */
export function peaksByPart(values, partOfVertex, partCount) {
  const peaks = new Float64Array(partCount);
  const length = Math.min(values.length, partOfVertex.length);
  for (let i = 0; i < length; i++) {
    const part = partOfVertex[i];
    const value = values[i];
    if (part < partCount && value > peaks[part]) peaks[part] = value;
  }
  return peaks;
}

/** Largest vector length in a flat xyz array. */
export function peakMagnitude(vectors) {
  let best = 0;
  for (let i = 0; i + 2 < vectors.length; i += 3) {
    const m = vectors[i] * vectors[i] + vectors[i + 1] * vectors[i + 1] + vectors[i + 2] * vectors[i + 2];
    if (m > best) best = m;
  }
  return Math.sqrt(best);
}

/** Is this material layered (stiffer in one plane than across it)? */
export function isLayered(material) {
  return !!material && positive(material.E) && positive(material.Ez) && Math.abs(material.Ez / material.E - 1) > 0.01;
}

/** Is strength judged by one number (true) or direction by direction (false)? */
export function simpleStrength(material) {
  if (!material) return false;
  if (material.criterion && material.criterion !== 'von_mises') return false;
  return !positive(material.strengthZ) || Math.abs(material.strengthZ / material.strength - 1) < 0.01;
}

/**
 * How two materials compare as far as the stress pattern goes.
 * Returns { ratio, match } where ratio = stiffness factor (b / a) and match is
 * 'exact' (pattern unchanged), 'near' (close), 'different' (pattern changes) or 'unknown'.
 */
export function elasticMatch(a, b) {
  if (!a || !b || !positive(a.E) || !positive(b.E)) return { ratio: null, match: 'unknown' };
  const ratio = b.E / a.E;
  const layeredA = isLayered(a), layeredB = isLayered(b);
  if (layeredA !== layeredB) return { ratio, match: 'different' };
  // an unknown Poisson's ratio is never called "exact"
  let worst = finite(a.nu) && finite(b.nu) ? Math.abs(a.nu - b.nu) : NEAR_NU;
  if (layeredA) {
    // layered: the ratios between the directions must match as well
    const rel = (x, y) => (positive(x) && positive(y) ? Math.abs(x / y - 1) : 1);
    const shape = Math.max(rel(a.Ez / a.E, b.Ez / b.E), rel(a.Gxz / a.E, b.Gxz / b.E));
    const nuz = finite(a.nuxz) && finite(b.nuxz) ? Math.abs(a.nuxz - b.nuxz) : NEAR_NU;
    worst = Math.max(worst, nuz);
    if (shape > 0.10) return { ratio, match: 'different' };
    if (shape > 0.01) worst = Math.max(worst, NEAR_NU);
  }
  if (worst <= EXACT_NU) return { ratio, match: 'exact' };
  if (worst <= NEAR_NU) return { ratio, match: 'near' };
  return { ratio, match: 'different' };
}

/**
 * How much stronger (or weaker) material b is than material a, for scaling a safety factor.
 * For layered materials the weakest direction decides, so the smaller of the in-plane and
 * across-layer ratios is used. Returns { ratio, exact } or null when a strength is missing.
 */
export function strengthRatio(a, b) {
  if (!a || !b || !positive(a.strength) || !positive(b.strength)) return null;
  const inPlane = b.strength / a.strength;
  const across = (positive(b.strengthZ) ? b.strengthZ : b.strength) / (positive(a.strengthZ) ? a.strengthZ : a.strength);
  return { ratio: Math.min(inPlane, across), exact: simpleStrength(a) && simpleStrength(b) };
}

/**
 * Compare the chosen materials with the ones the result was solved for.
 * @param {{id:string, material:string}[]} parts          manifest parts (material = the solved material id)
 * @param {Record<string,string>} chosen                  part id → material id now selected
 * @param {Map<string,object>} library                    material id → { name, E, nu, Ez, Gxz, nuxz, strength, … }
 * @returns {{state:'same'|'exact'|'estimate'|'resolve', stiffness:number, reasons:string[], changed:string[]}}
 *   stiffness = the common stiffness factor (new / solved); movement divides by it.
 */
export function compareMaterials(parts, chosen, library) {
  const reasons = [];
  const changed = [];
  const ratios = [];
  let near = false;
  let different = false;
  for (const part of parts) {
    const solvedId = part.material;
    const nowId = chosen[part.id] ?? solvedId;
    if (nowId === solvedId) { ratios.push(1); continue; }
    changed.push(part.id);
    const solved = library.get(solvedId);
    const now = library.get(nowId);
    const { ratio, match } = elasticMatch(solved, now);
    if (match === 'unknown') {
      different = true;
      const missing = !solved || !positive(solved.E) ? (solved?.name || solvedId || 'the original material') : (now?.name || nowId);
      reasons.push(`There is no stiffness number for ${missing}.`);
      continue;
    }
    ratios.push(ratio);
    if (match === 'different') {
      different = true;
      reasons.push(isLayered(solved) !== isLayered(now)
        ? `${now.name} and ${solved.name} are different kinds of material (one is layered, one is uniform), so the stress pattern inside the part changes.`
        : `${now.name} squeezes sideways differently from ${solved.name}, so the stress pattern changes.`);
    } else if (match === 'near') near = true;
  }
  if (!changed.length) return { state: 'same', stiffness: 1, reasons, changed };
  if (different) return { state: 'resolve', stiffness: 1, reasons, changed };
  const low = Math.min(...ratios), high = Math.max(...ratios);
  const spread = high / low;
  if (spread > NEAR_RATIO) {
    reasons.push('The parts changed stiffness by different amounts, so the load is shared between them differently.');
    return { state: 'resolve', stiffness: 1, reasons, changed };
  }
  const stiffness = Math.sqrt(low * high);
  if (spread > EXACT_RATIO) {
    near = true;
    reasons.push('The parts changed stiffness by slightly different amounts (within 5%).');
  }
  if (near) {
    if (!reasons.length) reasons.push("The new material squeezes sideways slightly differently (Poisson's ratio), which shifts stresses a little.");
    return { state: 'estimate', stiffness, reasons, changed };
  }
  return { state: 'exact', stiffness, reasons, changed };
}

/**
 * Safety of every part at the reference force, for the chosen materials.
 * Safety = how many times the reference force the part can take before it reaches its strength.
 *
 * Where the solver gave a weak point inside a part, its safety is trusted (the solver may judge a
 * layered material direction by direction) and scaled by the strength ratio when the material
 * changes. Otherwise safety is strength ÷ highest surface stress in the part.
 *
 * @param {object} input
 * @param {{id:string, material:string}[]} input.parts
 * @param {Record<string,string>} input.chosen
 * @param {Map<string,object>} input.library
 * @param {ArrayLike<number>} input.peaks                 highest surface stress per part (MPa) at the reference force
 * @param {{part:number, safety:number}[]} [input.weak]   solver weak points (part = index into parts)
 * @returns {{id:string, safety:number|null, basis:'solver'|'surface'|null, approximate:boolean, strength:number|null, peak:number}[]}
 */
export function partSafeties({ parts, chosen, library, peaks, weak = [] }) {
  return parts.map((part, index) => {
    const nowId = chosen[part.id] ?? part.material;
    const solved = library.get(part.material) || null;
    const now = library.get(nowId) || null;
    const peak = peaks[index] || 0;
    const strength = now && positive(now.strength) ? now.strength : null;
    let solverSafety = null;
    for (const point of weak) if (point.part === index && positive(point.safety) && (solverSafety === null || point.safety < solverSafety)) solverSafety = point.safety;
    if (solverSafety !== null) {
      if (nowId === part.material) return { id: part.id, safety: solverSafety, basis: 'solver', approximate: false, strength, peak };
      const scale = strengthRatio(solved, now);
      if (scale) return { id: part.id, safety: solverSafety * scale.ratio, basis: 'solver', approximate: !scale.exact, strength, peak };
    }
    if (strength !== null && peak > 0) {
      const governing = positive(now.strengthZ) ? Math.min(now.strength, now.strengthZ) : now.strength;
      return { id: part.id, safety: governing / peak, basis: 'surface', approximate: !simpleStrength(now), strength, peak };
    }
    return { id: part.id, safety: null, basis: null, approximate: false, strength, peak };
  });
}

/**
 * Everything the Stress tab shows for one load case and one choice of materials.
 * @param {object} input
 * @param {{id:string,name?:string,material:string,mass_g?:number}[]} input.parts
 * @param {Record<string,string>} input.chosen
 * @param {Map<string,object>} input.library
 * @param {ArrayLike<number>} input.peaks        per-part peak surface stress at the reference force
 * @param {number} input.referenceForce          N, the force the case was solved at
 * @param {number} input.peakMove                mm, largest movement at the reference force, solved materials
 * @param {{part:number, safety:number}[]} [input.weak]
 * @param {number|null} [input.solverBreakLoad]  N, the solver's own breaking force for the solved materials
 */
export function evaluate({ parts, chosen, library, peaks, referenceForce, peakMove, weak = [], solverBreakLoad = null }) {
  const solvedChoice = Object.fromEntries(parts.map((part) => [part.id, part.material]));
  const compare = compareMaterials(parts, chosen, library);
  const pick = (list) => {
    let first = -1;
    list.forEach((entry, index) => { if (entry.safety !== null && (first < 0 || entry.safety < list[first].safety)) first = index; });
    return first;
  };
  const solved = partSafeties({ parts, chosen: solvedChoice, library, peaks, weak });
  const now = partSafeties({ parts, chosen, library, peaks, weak });
  const solvedFirst = pick(solved);
  const first = pick(now);
  // Keep the solver's own headline number when it gives one. If it disagrees with the other
  // numbers in the same file by more than a quarter, the file is inconsistent: nothing is rescaled.
  let calibration = 1;
  let consistent = true;
  if (positive(solverBreakLoad) && solvedFirst >= 0 && positive(referenceForce)) {
    const factor = solverBreakLoad / (referenceForce * solved[solvedFirst].safety);
    if (factor > 0.8 && factor < 1.25) calibration = factor;
    else consistent = false;
  }
  const breakOf = (entry) => (entry.safety === null || !positive(referenceForce) ? null : referenceForce * entry.safety * calibration);
  let peakStress = 0;
  for (let i = 0; i < peaks.length; i++) if (peaks[i] > peakStress) peakStress = peaks[i];
  return {
    state: compare.state,                        // same | exact | estimate | resolve
    reasons: compare.reasons,
    changed: compare.changed,
    stiffness: compare.stiffness,
    usable: compare.state !== 'resolve',        // false: the solved picture does not apply to these materials
    first,                                       // index of the part that reaches its strength first, or -1
    breakLoad: first >= 0 ? breakOf(now[first]) : null,
    approximate: first >= 0 && now[first].approximate, // the breaking force leans on a simplified strength check
    perPart: now.map((entry) => ({ ...entry, breakLoad: breakOf(entry) })),
    solvedBreakLoad: solvedFirst >= 0 ? breakOf(solved[solvedFirst]) : null,
    calibration,
    consistent,
    unknownStrength: now.filter((entry) => entry.safety === null).map((entry) => entry.id),
    peakStress,                                  // MPa at the reference force
    peakMove: positive(compare.stiffness) && finite(peakMove) ? peakMove / compare.stiffness : null, // mm at the reference force
  };
}

/** Values at a given force (linear scaling from the reference force). */
export function atForce(result, referenceForce, force) {
  const factor = positive(referenceForce) ? force / referenceForce : 0;
  return {
    factor,
    peakStress: result.peakStress * factor,
    peakMove: result.peakMove === null ? null : result.peakMove * factor,
    used: positive(result.breakLoad) ? force / result.breakLoad : null, // share of strength used at the weakest point; 1 = breaks
    broken: positive(result.breakLoad) ? force >= result.breakLoad : false,
  };
}

/** Weight of the parts with the chosen materials (g): each part's mass scales with density. */
export function totalMass(parts, chosen, library) {
  let total = 0;
  let known = 0;
  let guessed = false;
  for (const part of parts) {
    if (!positive(part.mass_g)) continue;
    const solved = library.get(part.material);
    const now = library.get(chosen[part.id] ?? part.material);
    let mass = part.mass_g;
    if (now && solved && now !== solved) {
      if (positive(now.density) && positive(solved.density)) mass *= now.density / solved.density;
      else guessed = true; // a density is missing: the solved mass is kept
    }
    total += mass;
    known++;
  }
  return { total: known ? total : null, complete: known === parts.length, guessed };
}

/**
 * A good exaggeration factor: the largest movement at `force` is drawn as `share` of the model size.
 * Rounded to 1, 2 or 5 × 10^n so the caption reads cleanly ("drawn 50× larger").
 */
export function exaggeration(peakMoveAtForce, modelSize, share = 0.05) {
  if (!positive(peakMoveAtForce) || !positive(modelSize)) return 1;
  const raw = (modelSize * share) / peakMoveAtForce;
  if (raw <= 1) return 1;
  const power = 10 ** Math.floor(Math.log10(raw));
  const scaled = raw / power;
  const step = scaled < 1.5 ? 1 : scaled < 3.5 ? 2 : scaled < 7.5 ? 5 : 10;
  return step * power;
}

/** Stress colour ramp: 4 stops (grey, blue, yellow, red) → [r,g,b] at t in 0..1. */
export function ramp(stops, t) {
  const x = Math.min(1, Math.max(0, t)) * 3;
  const i = Math.min(2, Math.floor(x));
  const f = x - i;
  const a = stops[i], b = stops[i + 1];
  return [a[0] + (b[0] - a[0]) * f, a[1] + (b[1] - a[1]) * f, a[2] + (b[2] - a[2]) * f];
}
