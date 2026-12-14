Generated: 2026-11-13T07:48:11.240427+00:00

# G-Wolves HSK Pro V2 8K

- Slug: `g-wolves-hsk-pro-v2-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-hsk-pro-v2-8k); original file `g-wolves-hsk-pro-4k.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `852b0006415296c780d5f94edacb28dbf94880c94bb62858c7f4d27c8eecfc0f`. 75,767 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (73.751,55.929,29.670) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.867447,0.005773,-4.508797)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 18,712 triangles and the lower shell has 13,012. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-hsk-pro-v2-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 24 geometric islands | (-27.96,-36.88,0.00) | (27.96,36.88,29.67) | (-0.99,-1.63,9.44) | 75767 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-27.96,-36.88,0.00) | (27.96,36.88,29.67) | (-0.99,-1.63,9.44) | 75767 | not closed/oriented |

### Geometric bodies and role candidates

24 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-hsk-pro-v2-8k/parts-1.md). Machine-readable: [parts-1.json](g-wolves-hsk-pro-v2-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c19 shell 0 | bottom shell candidate | (-27.96,-36.88,0.40) | (27.96,36.88,29.67) | (-0.59,-5.05,10.09) | 32342 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | bottom shell candidate | (-25.77,-29.00,0.60) | (25.77,27.87,0.70) | (0.01,-3.37,0.65) | 1156 | 179.069 |
| n0:m0:p0:i0:c22 shell 21 | right button candidate | (0.35,-27.11,7.20) | (23.78,36.84,28.52) | (11.36,6.47,19.01) | 4209 | not closed/oriented |
| n0:m0:p0:i0:c21 shell 5 | left button candidate | (-23.78,-27.11,7.20) | (-0.35,36.84,28.52) | (-11.35,6.53,19.00) | 4430 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | spring/lever candidate; tensioner function unverified | (-26.36,-20.51,6.65) | (26.42,20.37,7.45) | (3.11,-4.29,7.05) | 476 | 765.093 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | wheel candidate | (-9.00,6.93,0.48) | (9.00,26.82,20.42) | (0.06,16.87,10.45) | 6589 | not closed/oriented |
| n0:m0:p0:i0:c15 pcb_assembly 8 | pcb_assembly | (-22.40,2.87,4.15) | (21.40,33.68,4.95) | (-2.00,16.91,4.55) | 1004 | 519.782 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | skate candidate | (-19.83,-28.37,0.00) | (19.82,-16.13,0.70) | (-0.00,-21.80,0.35) | 384 | 295.692 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | skate candidate | (-25.85,-34.42,0.00) | (25.85,-16.63,0.70) | (-0.00,-27.92,0.35) | 468 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-8.73,-7.07,0.00) | (8.73,7.83,0.70) | (-0.00,0.37,0.40) | 704 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | skate candidate | (-20.00,24.18,0.00) | (20.00,33.47,0.70) | (-0.00,29.41,0.35) | 428 | 136.304 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | right main switch candidate | (11.60,9.82,1.45) | (17.40,22.62,7.65) | (14.50,16.15,6.24) | 404 | 111.101 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | left main switch candidate | (-17.40,9.82,1.45) | (-11.60,22.62,7.65) | (-14.50,16.15,6.24) | 404 | 111.101 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-15.75,-33.08,1.80) | (15.75,-20.57,10.00) | (0.00,-26.83,5.90) | 12 | 3228.330 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-5.70,-5.08,4.85) | (10.50,5.83,9.86) | (2.21,0.38,8.44) | 7212 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-27.28,-22.63,4.20) | (-21.80,5.37,22.62) | (-24.34,-8.61,14.31) | 2242 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-22.60,-18.88,7.58) | (-15.70,0.62,22.58) | (-19.34,-10.93,16.02) | 216 | 323.198 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-6.48,-3.75,1.71) | (9.83,4.49,10.91) | (1.37,0.37,5.24) | 6921 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-5.77,27.17,2.59) | (5.77,34.37,5.77) | (-0.00,30.79,4.10) | 5010 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (11.60,9.82,5.86) | (17.40,22.62,12.40) | (14.50,16.21,9.25) | 200 | 316.834 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-17.40,9.82,5.86) | (-11.60,22.62,12.40) | (-14.50,16.21,9.25) | 200 | 316.833 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-22.60,-5.88,10.83) | (-15.70,-1.38,19.57) | (-20.50,-3.63,15.21) | 128 | 125.040 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-3.93,-13.70,3.05) | (3.93,-9.95,6.95) | (0.00,-12.31,5.64) | 444 | 28.672 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-11.05,15.57,9.65) | (-5.80,18.18,12.25) | (-8.43,16.88,10.95) | 184 | 13.707 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c21` / shell 5. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-12.501,-27.107,21.698),(-7.500,-18.324,23.701))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c19`; bbox ((-11.299,-25.914,21.802),(-8.702,-23.339,21.802)) mm; projected patch area 2.588 mm²; height spread 0.000 mm; rear-reference separation 0.898 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.003 | 0.618 |
| 1 | 2.003 | 3.986 |
| 2 | unresolved | 4.886 |
| 3 | unresolved | 5.001 |
| 4 | 2.003 | 5.001 |
| 5 | 0.999 | 5.001 |
| 6 | 0.999 | 5.001 |
| 7 | 0.999 | 5.001 |
| 8 | 2.003 | 12.699 |
| 9 | 0.999 | 12.699 |
| 10 | 0.999 | 12.699 |
| 11 | 0.999 | 14.000 |
| 12 | 1.501 | 14.000 |
| 13 | 2.003 | 14.000 |
| 14 | 1.373 | 14.000 |
| 15 | 1.353 | 14.000 |
| 16 | unresolved | 14.000 |
| 17 | 0.999 | 17.948 |
| 18 | 2.880 | 17.948 |
| 19 | 1.248 | 17.948 |
| 20 | 1.261 | 18.988 |
| 21 | 1.275 | 21.334 |
| 22 | 2.577 | 22.434 |
| 23 | 1.290 | 23.012 |
| 24 | 1.295 | 23.319 |
| 25 | 1.887 | 23.423 |
| 26 | 1.531 | 23.412 |
| 27 | 1.538 | 23.389 |
| 28 | unresolved | 23.367 |
| 29 | 1.532 | 23.347 |
| 30 | 1.328 | 23.327 |
| 31 | 1.438 | 23.305 |
| 32 | 1.328 | 23.283 |
| 33 | unresolved | 23.262 |
| 34 | 1.429 | 23.239 |
| 35 | 1.323 | 23.218 |
| 36 | 1.319 | 23.197 |
| 37 | 1.323 | 23.177 |
| 38 | 1.325 | 23.157 |
| 39 | 1.324 | 20.731 |
| 40 | 1.338 | 19.577 |
| 41 | 1.334 | 19.221 |
| 42 | 1.334 | 19.166 |
| 43 | 1.347 | 19.129 |
| 44 | 1.338 | 19.091 |
| 45 | 1.333 | 19.049 |
| 46 | 1.299 | 19.002 |
| 47 | 1.348 | 18.956 |
| 48 | 1.330 | 18.910 |
| 49 | 1.332 | 18.864 |
| 50 | 1.331 | 18.817 |
| 51 | 1.331 | 18.766 |
| 52 | 1.330 | 18.710 |
| 53 | 1.329 | 18.654 |
| 54 | 1.319 | 18.598 |
| 55 | 1.322 | 18.543 |
| 56 | 1.325 | 18.477 |
| 57 | 1.324 | 18.307 |
| 58 | 1.327 | 17.793 |
| 59 | 1.324 | 16.909 |
| 60 | 1.326 | 15.634 |
| 61 | 1.341 | 13.727 |
| 62 | 1.701 | 10.771 |
| 63 | 1.714 | 6.373 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.565 mm. Polyline in [button-details.json](g-wolves-hsk-pro-v2-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c22` / shell 21. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((7.500,-27.107,21.698),(12.501,-18.324,23.701))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c19`; bbox ((8.697,-25.914,21.802),(11.299,-23.339,21.802)) mm; projected patch area 2.594 mm²; height spread 0.000 mm; rear-reference separation 0.898 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.003 | 0.618 |
| 1 | 2.003 | 3.987 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.001 |
| 4 | 2.003 | 5.001 |
| 5 | 0.999 | 5.001 |
| 6 | 0.999 | 5.001 |
| 7 | 0.999 | 5.001 |
| 8 | 2.003 | 14.000 |
| 9 | 0.999 | 14.000 |
| 10 | 0.999 | 14.000 |
| 11 | 0.999 | 14.000 |
| 12 | 1.501 | 14.000 |
| 13 | 2.003 | 14.000 |
| 14 | 1.373 | 14.000 |
| 15 | 1.353 | 14.000 |
| 16 | unresolved | 14.000 |
| 17 | 0.999 | 17.948 |
| 18 | 2.880 | 17.948 |
| 19 | 1.244 | 17.948 |
| 20 | 1.271 | 18.998 |
| 21 | 1.267 | 21.338 |
| 22 | 2.576 | 22.430 |
| 23 | 1.288 | 23.009 |
| 24 | 1.295 | 23.319 |
| 25 | 1.888 | 23.422 |
| 26 | 1.533 | 23.412 |
| 27 | 1.539 | 23.389 |
| 28 | unresolved | 23.367 |
| 29 | 1.536 | 23.345 |
| 30 | 1.325 | 23.322 |
| 31 | 1.437 | 23.302 |
| 32 | 1.326 | 23.283 |
| 33 | unresolved | 23.262 |
| 34 | 1.431 | 23.237 |
| 35 | 1.331 | 23.215 |
| 36 | 1.332 | 23.194 |
| 37 | 1.324 | 23.175 |
| 38 | 1.325 | 23.156 |
| 39 | 1.319 | 20.716 |
| 40 | 1.327 | 19.576 |
| 41 | 1.319 | 19.220 |
| 42 | 1.310 | 19.165 |
| 43 | 1.333 | 19.128 |
| 44 | 1.332 | 19.090 |
| 45 | 1.332 | 19.048 |
| 46 | 1.331 | 19.001 |
| 47 | 1.336 | 18.954 |
| 48 | 1.329 | 18.907 |
| 49 | 1.329 | 18.860 |
| 50 | 1.329 | 18.813 |
| 51 | 1.328 | 18.761 |
| 52 | 1.328 | 18.706 |
| 53 | 1.328 | 18.651 |
| 54 | 1.314 | 18.596 |
| 55 | 1.325 | 18.540 |
| 56 | 1.326 | 18.473 |
| 57 | 1.327 | 18.306 |
| 58 | 1.326 | 17.793 |
| 59 | 1.324 | 16.906 |
| 60 | 1.330 | 15.630 |
| 61 | 1.334 | 13.727 |
| 62 | 1.701 | 10.764 |
| 63 | 1.714 | 6.379 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.531 mm. Polyline in [button-details.json](g-wolves-hsk-pro-v2-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: `n0:m0:p0:i0:c8` spring/lever candidate; tensioner function unverified

## PCB

- Body `n0:m0:p0:i0:c15`, source role `pcb_assembly`. Outline bounding size (x × y) **(43.801,30.805) mm**; bbox `((-22.400,2.874,4.151),(21.401,33.679,4.952))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 5, bottom 1. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (7.999,26.374,4.550) | 2.701 | 2.701 | round candidate |
| (5.598,32.275,4.550) | 0.599 | 1.594 | round candidate |
| (5.598,28.275,4.550) | 0.599 | 1.193 | round candidate |
| (8.499,8.724,4.550) | 2.701 | 2.697 | round candidate |
| (-0.002,16.874,4.550) | 8.999 | 17.998 | opening/slot |
| (-5.602,32.275,4.550) | 0.599 | 1.594 | round candidate |
| (-5.602,28.275,4.550) | 0.599 | 1.193 | round candidate |
| (-8.501,8.724,4.550) | 2.701 | 2.697 | round candidate |
| (-8.001,26.374,4.550) | 2.701 | 2.701 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c14 wheel candidate | top | (-8.999,6.930) | (8.999,26.819) | 19.938 |
| n0:m0:p0:i0:c5 unknown | bottom | (-5.771,27.174) | (5.771,34.372) | 3.183 |
| n0:m0:p0:i0:c10 right main switch candidate | top | (11.601,9.825) | (17.399,22.623) | 6.199 |
| n0:m0:p0:i0:c11 unknown | top | (11.601,9.825) | (17.399,22.623) | 6.541 |
| n0:m0:p0:i0:c12 left main switch candidate | top | (-17.399,9.825) | (-11.601,22.623) | 6.199 |
| n0:m0:p0:i0:c13 unknown | top | (-17.399,9.825) | (-11.601,22.623) | 6.541 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-hsk-pro-v2-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-hsk-pro-v2-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-hsk-pro-v2-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-hsk-pro-v2-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
