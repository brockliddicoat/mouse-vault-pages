Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark V3

- Slug: `attack-shark-v3`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-v3); original file `attack-shark-v3.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `d3f1ae9be0b5c8b67d53128a73ceb3c6fc6d1db091a67455d8ac8a228fbc77e3`. 418,407 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (127.312,72.519,42.702) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(1.707286,-15.631537,5.075491)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 109,231 triangles and the lower shell has 52,795. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-v3.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 20 geometric islands | (-36.26,-63.66,0.00) | (36.26,63.66,42.70) | (1.72,-7.25,14.08) | 418407 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-36.26,-63.66,0.00) | (36.26,63.66,42.70) | (1.72,-7.25,14.08) | 418407 | not closed/oriented |

### Geometric bodies and role candidates

20 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-v3/parts-1.md). Machine-readable: [parts-1.json](attack-shark-v3/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c5 shell 0 | bottom shell candidate | (-36.26,-62.67,0.29) | (36.26,63.66,42.70) | (2.35,-1.57,13.57) | 171012 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-26.90,-51.65,0.00) | (29.72,-32.59,0.60) | (0.56,-40.82,0.30) | 596 | 533.555 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-31.45,14.68,0.00) | (-15.06,53.55,0.60) | (-22.38,33.09,0.30) | 484 | 248.645 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (14.05,18.74,0.00) | (29.05,56.18,0.60) | (21.12,37.66,0.30) | 528 | 231.964 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | skate candidate | (-6.96,-13.26,0.20) | (5.94,4.69,0.80) | (-0.50,-4.28,0.50) | 856 | 53.047 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (0.71,-63.66,17.31) | (35.73,-5.31,42.29) | (15.65,-33.33,29.93) | 26616 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-32.94,-63.62,13.29) | (0.12,-5.00,41.59) | (-14.34,-32.63,27.39) | 26834 | 2112.252 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-10.58,-50.63,9.05) | (10.92,-23.94,35.75) | (0.35,-37.28,22.40) | 139560 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-8.45,-19.66,2.35) | (7.44,10.74,12.80) | (-0.50,-3.12,4.79) | 3716 | 1066.725 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-8.56,-19.98,1.37) | (7.55,10.12,12.35) | (-0.50,-3.20,4.76) | 5234 | 1156.417 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-9.93,-15.22,1.51) | (8.92,6.14,10.71) | (-0.52,-4.45,4.31) | 24147 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-7.50,-60.98,4.94) | (8.33,-48.87,21.24) | (0.40,-54.81,12.60) | 2804 | 413.604 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-10.66,35.62,0.50) | (9.66,55.41,3.50) | (-0.59,45.72,1.09) | 3998 | 380.954 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-4.05,-53.28,3.34) | (4.89,-45.50,7.51) | (0.42,-49.36,4.95) | 7046 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (11.00,-9.28,0.60) | (18.00,16.07,6.55) | (14.50,1.82,2.62) | 1488 | 155.094 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-19.20,-10.88,0.60) | (-11.80,2.12,6.60) | (-15.28,-4.22,3.08) | 1266 | 162.107 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-1.59,-56.48,11.03) | (2.42,-52.95,24.14) | (0.42,-54.59,17.04) | 1230 | 115.717 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (13.02,-14.25,0.50) | (15.96,-11.32,4.90) | (14.50,-12.78,3.13) | 456 | 22.466 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (1.80,-47.74,4.20) | (2.62,-46.93,4.60) | (2.21,-47.33,4.42) | 268 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-1.78,-47.74,4.20) | (-0.96,-46.93,4.60) | (-1.37,-47.33,4.42) | 268 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-v3/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-v3/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-v3/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
