Generated: 2026-11-13T07:48:11.240427+00:00

# G-Wolves HSK Plus Lite

- Slug: `g-wolves-hsk-plus-lite`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-hsk-plus-lite); original file `g-wolves-hsk-plus.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `5545ecb03db2c3d2da8c4ecbdaa9fd78926ad504ac5c0b39f6ab1739eb835993`. 67,132 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (89.017,59.230,35.975) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.302795,-0.010086,-2.646840)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 20,041 triangles and the lower shell has 9,395. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-hsk-plus-4k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 14 geometric islands | (-29.62,-44.51,0.00) | (29.62,44.51,35.98) | (-0.64,-0.26,12.22) | 67132 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-29.62,-44.51,0.00) | (29.62,44.51,35.98) | (-0.64,-0.26,12.22) | 67132 | not closed/oriented |

### Geometric bodies and role candidates

14 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-hsk-plus-lite/parts-1.md). Machine-readable: [parts-1.json](g-wolves-hsk-plus-lite/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 1 | bottom shell candidate | (-29.23,-44.51,0.00) | (29.62,44.23,35.98) | (-0.52,-2.98,11.04) | 31064 | not closed/oriented |
| n0:m0:p0:i0:c12 shell 2 | top shell candidate | (-27.20,-26.62,8.65) | (27.59,44.51,35.09) | (0.20,9.18,23.28) | 10338 | not closed/oriented |
| n0:m0:p0:i0:c10 pcb_assembly 3 | pcb_assembly | (-26.24,-26.12,6.65) | (26.19,35.68,7.45) | (2.18,4.42,7.05) | 826 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | wheel candidate | (-7.81,8.95,4.48) | (9.50,30.83,26.42) | (0.26,19.88,15.45) | 6548 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-7.96,-10.98,0.00) | (8.34,7.85,0.70) | (0.19,-1.57,0.40) | 752 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-21.80,-38.38,0.00) | (-7.05,-22.71,0.70) | (-14.16,-30.84,0.35) | 200 | 91.960 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (7.44,-38.38,0.00) | (22.19,-22.71,0.70) | (14.55,-30.84,0.35) | 200 | 91.943 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-9.23,-11.51,1.71) | (9.62,9.85,10.91) | (0.20,-0.93,4.52) | 8972 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-17.31,-27.62,7.45) | (17.69,-13.61,11.95) | (0.19,-20.61,9.70) | 124 | 2135.107 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-29.62,-8.61,4.30) | (-23.56,19.88,24.31) | (-26.10,4.74,13.64) | 1936 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-4.78,29.84,4.00) | (5.17,35.68,6.65) | (0.18,32.85,5.28) | 4997 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-3.40,-25.44,3.00) | (3.80,-19.24,7.15) | (0.20,-22.44,5.78) | 532 | 42.752 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-2.06,-25.21,4.15) | (2.44,-22.01,6.65) | (0.19,-23.61,5.57) | 188 | 30.111 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-3.76,6.28,10.77) | (-2.77,7.04,10.95) | (-3.17,6.55,10.86) | 455 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c10`, source role `pcb_assembly`. Outline bounding size (x × y) **(52.433,61.800) mm**; bbox `((-26.241,-26.116,6.651),(26.192,35.684,7.449))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 2, bottom 4. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (8.695,31.885,7.050) | 1.103 | 1.087 | round candidate |
| (-9.305,-7.614,7.050) | 1.098 | 1.087 | round candidate |
| (9.694,-10.614,7.050) | 2.999 | 2.967 | round candidate |
| (-9.306,-10.614,7.050) | 2.999 | 2.967 | round candidate |
| (0.193,-0.715,7.050) | 8.302 | 17.800 | opening/slot |
| (-8.306,28.385,7.050) | 2.999 | 2.972 | round candidate |
| (8.694,28.385,7.050) | 2.999 | 2.972 | round candidate |
| (0.193,19.887,7.050) | 10.997 | 18.001 | round candidate |
| (-8.305,31.885,7.050) | 1.098 | 1.087 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c1 unknown | top | (-17.308,-27.616) | (17.694,-13.614) | 4.499 |
| n0:m0:p0:i0:c7 unknown | bottom | (-9.234,-11.505) | (9.620,9.848) | 9.199 |
| n0:m0:p0:i0:c8 wheel candidate | top | (-7.805,8.946) | (9.495,30.827) | 21.946 |
| n0:m0:p0:i0:c9 unknown | bottom | (-4.779,29.838) | (5.170,35.684) | 2.652 |
| n0:m0:p0:i0:c13 unknown | bottom | (-3.404,-25.442) | (3.795,-19.237) | 4.151 |
| n0:m0:p0:i0:c5 unknown | bottom | (-2.057,-25.214) | (2.442,-22.014) | 2.499 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-hsk-plus-lite/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-hsk-plus-lite/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-hsk-plus-lite/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-hsk-plus-lite/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
