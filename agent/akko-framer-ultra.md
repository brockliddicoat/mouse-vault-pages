Generated: 2026-11-13T08:06:52.675990+00:00

# Akko Framer Ultra

- Slug: `akko-framer-ultra`; brand: **Akko**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=akko-framer-ultra); original file `akko-framer-max.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `26a06a84dd7272c465030fa5faa51921d1cd921431968b0e23ea3d47763d0c61`. 91,477 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (122.872,65.752,42.240) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.853932,-18.600000,0.807709)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 8 geometric islands | (-32.88,-61.44,0.00) | (32.88,61.44,42.24) | (1.27,-5.10,15.55) | 91477 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.88,-61.44,0.00) | (32.88,61.44,42.24) | (1.27,-5.10,15.55) | 91477 | not closed/oriented |

### Geometric bodies and role candidates

8 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](akko-framer-ultra/parts-1.md). Machine-readable: [parts-1.json](akko-framer-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c6 shell 0 | bottom shell candidate | (-32.88,-61.44,0.00) | (32.88,61.44,42.24) | (1.60,-4.61,15.94) | 71438 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-12.85,-48.75,9.29) | (10.85,-21.64,36.40) | (-1.28,-35.56,23.98) | 15784 | 2129.789 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-17.85,9.21,0.50) | (16.14,43.20,4.45) | (-0.86,26.19,1.65) | 2107 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-5.62,-53.14,3.49) | (4.34,-42.88,7.55) | (-0.74,-48.55,5.96) | 528 | 135.878 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-14.85,-10.81,0.35) | (-9.06,3.19,6.45) | (-12.10,-3.81,2.53) | 880 | 131.461 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-24.74,30.29,0.80) | (-20.97,34.09,12.80) | (-22.85,32.19,4.31) | 308 | 74.066 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (22.26,29.29,0.80) | (26.03,33.09,12.80) | (24.15,31.19,4.31) | 308 | 73.987 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-3.85,-52.84,4.67) | (2.15,-49.58,5.47) | (-0.85,-51.21,5.07) | 124 | 15.450 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](akko-framer-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](akko-framer-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](akko-framer-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
