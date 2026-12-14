Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark R1

- Slug: `attack-shark-r1`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-r1); original file `attack-shark-r1.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `cbf2ba325701fa0da17d1e027ce28e7b186e04f954582bed828d1baf28b24532`. 495,355 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (122.965,65.112,40.996) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.320167,-0.056054,-1.529990)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 123,764 triangles and the lower shell has 39,694. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-r1.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 14 geometric islands | (-32.56,-61.48,0.00) | (32.56,61.48,41.00) | (1.53,-3.53,15.59) | 495355 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.56,-61.48,0.00) | (32.56,61.48,41.00) | (1.53,-3.53,15.59) | 495355 | not closed/oriented |

### Geometric bodies and role candidates

14 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-r1/parts-1.md). Machine-readable: [parts-1.json](attack-shark-r1/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c12 shell 0 | bottom shell candidate | (-32.56,-61.48,0.20) | (32.56,61.48,41.00) | (0.79,-1.97,16.19) | 221532 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-24.25,31.24,0.00) | (27.18,56.51,0.50) | (2.18,45.52,0.25) | 1276 | 232.524 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | skate candidate | (-8.43,-15.72,0.10) | (4.97,4.08,0.60) | (-1.73,-5.82,0.35) | 848 | 62.984 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-24.22,-46.23,0.00) | (-7.43,-33.10,0.50) | (-15.96,-39.88,0.25) | 464 | 58.945 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (7.21,-45.30,0.00) | (22.00,-33.34,0.50) | (14.67,-39.43,0.25) | 420 | 50.867 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-12.22,-46.77,7.30) | (11.83,-20.77,33.30) | (0.19,-33.77,20.30) | 216598 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (20.63,-26.30,3.90) | (29.28,17.18,32.07) | (24.83,-4.96,21.90) | 6066 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-9.72,-23.32,1.20) | (6.28,7.18,12.70) | (-1.72,-6.86,4.69) | 6458 | 1107.304 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-11.15,-18.18,1.56) | (7.70,3.17,10.76) | (-1.74,-7.41,4.37) | 26123 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-3.22,-21.47,31.16) | (3.78,15.93,40.28) | (0.29,-5.40,33.92) | 3680 | 415.827 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-7.13,32.18,0.55) | (12.88,44.23,3.60) | (2.88,38.12,1.22) | 720 | 245.658 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-4.19,-47.87,3.14) | (4.75,-39.39,7.20) | (0.27,-43.13,4.74) | 3866 | 99.995 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (12.88,-21.02,0.36) | (20.37,-6.52,6.30) | (16.58,-13.77,3.67) | 3630 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-22.37,-18.30,0.36) | (-16.67,4.20,4.70) | (-19.52,-9.82,2.35) | 3674 | 114.790 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-r1/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-r1/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-r1/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
