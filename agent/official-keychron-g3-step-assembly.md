Generated: 2026-11-13T07:48:11.240427+00:00

# Keychron G3 · official STEP assembly

- Slug: `official-keychron-g3-step-assembly`; brand: **Keychron**; category: **almost complete**.
- Source / credit: [Keychron official hardware design](https://github.com/Keychron/Keychron-Keyboards-Hardware-Design/tree/main/Mice/G3); original file `G3-20260320.stp`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `9fec3bdbb36084918ba9c1e560152d6731aea4bc9916e2dced379a86bb0f0d48`. 1,449,319 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.058,63.193,38.357) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.000004,19.178297,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(0,0,1),(-0,-1,-0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 342,040 triangles and the lower shell has 284,862. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/official-keychron-g3-step-assembly.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 official-keychron-g3-step-assembly primitive0 | source mesh; contains 47 geometric islands | (-31.60,-60.03,0.00) | (31.60,60.03,38.36) | (1.36,-5.68,13.12) | 1449261 | not closed/oriented |
| node0:  / mesh0 official-keychron-g3-step-assembly primitive1 | source mesh; contains 3 geometric islands | (15.66,-33.16,0.50) | (19.69,-29.20,0.50) | (0.00,0.00,0.00) | 58 | not closed/oriented |

### Geometric bodies and role candidates

50 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-keychron-g3-step-assembly/parts-1.md). Machine-readable: [parts-1.json](official-keychron-g3-step-assembly/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c43 shell 0 | bottom shell candidate | (-31.60,-59.30,0.70) | (31.60,60.03,38.36) | (1.37,0.92,12.88) | 664344 | not closed/oriented |
| n0:m0:p0:i0:c41 shell 27 | shell | (0.40,-60.03,8.42) | (28.96,16.40,35.05) | (14.59,-26.67,23.71) | 93580 | 2004.628 |
| n0:m0:p0:i0:c42 shell 1 | shell | (-28.97,-60.03,8.42) | (-0.40,16.40,35.05) | (-14.28,-28.06,23.52) | 91846 | 1954.918 |
| n0:m0:p0:i0:c37 official-keychron-g3-step-assembly / island 37 | skate candidate | (3.90,15.60,0.00) | (26.83,52.81,0.70) | (18.05,35.73,0.36) | 26248 | 227.853 |
| n0:m0:p0:i0:c38 official-keychron-g3-step-assembly / island 38 | skate candidate | (-26.84,15.60,0.00) | (-3.90,52.81,0.70) | (-18.05,35.73,0.36) | 26428 | 227.850 |
| n0:m0:p0:i0:c36 official-keychron-g3-step-assembly / island 36 | skate candidate | (-12.82,-41.56,0.75) | (12.82,-27.14,0.90) | (-0.00,-34.01,0.83) | 608 | 52.298 |
| n0:m0:p0:i0:c39 official-keychron-g3-step-assembly / island 39 | skate candidate | (5.76,-51.46,0.00) | (23.75,-29.20,0.70) | (16.50,-41.76,0.37) | 16954 | not closed/oriented |
| n0:m0:p0:i0:c40 official-keychron-g3-step-assembly / island 40 | skate candidate | (-23.76,-51.46,0.00) | (-5.76,-29.20,0.70) | (-16.50,-41.76,0.37) | 16904 | not closed/oriented |
| n0:m0:p0:i0:c35 official-keychron-g3-step-assembly / island 35 | unknown | (-23.05,-49.44,4.10) | (22.86,8.48,7.20) | (-0.24,-18.60,6.73) | 9944 | 1322.262 |
| n0:m0:p0:i0:c21 official-keychron-g3-step-assembly / island 21 | unknown | (-10.10,15.65,1.90) | (10.10,42.65,10.10) | (-0.00,29.15,6.31) | 28 | 4071.480 |
| n0:m0:p0:i0:c26 official-keychron-g3-step-assembly / island 26 | unknown | (-11.50,-45.89,6.45) | (11.00,-24.39,27.95) | (-0.34,-35.14,17.20) | 20892 | 713.947 |
| n0:m0:p0:i0:c25 official-keychron-g3-step-assembly / island 25 | unknown | (-2.95,-46.14,6.20) | (2.95,-24.14,28.20) | (0.01,-35.14,17.20) | 43462 | 444.741 |
| n0:m0:p0:i0:c31 official-keychron-g3-step-assembly / island 31 | unknown | (6.74,-41.13,2.59) | (13.54,-29.15,21.30) | (10.43,-35.14,13.32) | 9128 | not closed/oriented |
| n0:m0:p0:i0:c20 official-keychron-g3-step-assembly / island 20 | unknown | (15.90,-30.92,17.70) | (29.00,21.58,19.50) | (21.56,1.11,18.27) | 17532 | 303.647 |
| n0:m0:p0:i0:c27 official-keychron-g3-step-assembly / island 27 | unknown | (-4.15,-11.06,1.66) | (4.15,5.24,10.86) | (-0.00,-2.59,5.11) | 36483 | not closed/oriented |
| n0:m0:p0:i0:c14 official-keychron-g3-step-assembly / island 14 | unknown | (-22.75,27.18,5.15) | (22.75,32.68,9.10) | (-0.00,29.93,7.70) | 38192 | 155.467 |
| n0:m0:p0:i0:c32 official-keychron-g3-step-assembly / island 32 | unknown | (-13.00,-39.59,4.20) | (-7.20,-26.79,14.55) | (-10.10,-33.21,10.68) | 2604 | 426.401 |
| n0:m0:p0:i0:c33 official-keychron-g3-step-assembly / island 33 | unknown | (-19.80,-44.59,4.20) | (-14.00,-31.79,14.55) | (-16.90,-38.21,10.68) | 2604 | 426.401 |
| n0:m0:p0:i0:c34 official-keychron-g3-step-assembly / island 34 | unknown | (14.00,-44.59,4.20) | (19.80,-31.79,14.55) | (16.90,-38.21,10.68) | 2604 | 426.401 |
| n0:m0:p0:i0:c30 official-keychron-g3-step-assembly / island 30 | unknown | (-4.48,-50.14,3.34) | (4.47,-42.51,7.60) | (-0.01,-45.81,4.98) | 7016 | 116.225 |
| n0:m0:p0:i0:c28 official-keychron-g3-step-assembly / island 28 | unknown | (-5.45,-11.19,4.80) | (5.45,3.90,9.31) | (0.06,-3.77,8.82) | 6668 | 33.668 |
| n0:m0:p0:i0:c29 official-keychron-g3-step-assembly / island 29 | unknown | (-5.45,-11.19,4.80) | (5.45,3.90,9.31) | (0.06,-3.77,8.82) | 6668 | 33.668 |
| n0:m0:p0:i0:c22 official-keychron-g3-step-assembly / island 22 | unknown | (-5.95,-23.64,0.74) | (5.95,-18.34,6.50) | (-0.00,-20.99,3.36) | 13826 | 108.065 |
| n0:m0:p0:i0:c19 official-keychron-g3-step-assembly / island 19 | unknown | (20.25,-20.42,16.45) | (25.50,-11.82,23.30) | (23.34,-16.11,20.74) | 3128 | 136.018 |
| n0:m0:p0:i0:c18 official-keychron-g3-step-assembly / island 18 | unknown | (20.25,-3.42,16.45) | (25.50,5.18,23.30) | (23.34,0.89,20.74) | 3128 | 136.018 |
| n0:m0:p0:i0:c16 official-keychron-g3-step-assembly / island 16 | unknown | (-21.85,4.43,3.20) | (-18.15,8.13,7.70) | (-20.01,6.28,5.87) | 19462 | 14.515 |
| n0:m0:p0:i0:c17 official-keychron-g3-step-assembly / island 17 | unknown | (18.15,4.43,3.20) | (21.85,8.13,7.70) | (19.99,6.28,5.87) | 19462 | 14.515 |
| n0:m0:p0:i0:c15 official-keychron-g3-step-assembly / island 15 | unknown | (8.41,-27.63,3.20) | (12.11,-23.93,7.70) | (10.25,-25.78,5.87) | 19462 | 14.515 |
| n0:m0:p0:i0:c6 official-keychron-g3-step-assembly / island 6 | unknown | (-17.85,-49.48,2.20) | (-14.15,-45.78,6.70) | (-16.00,-47.63,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c7 official-keychron-g3-step-assembly / island 7 | unknown | (14.15,-49.48,2.20) | (17.85,-45.78,6.70) | (16.00,-47.63,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c9 official-keychron-g3-step-assembly / island 9 | unknown | (11.65,0.74,27.70) | (15.35,4.44,32.20) | (13.50,2.59,29.53) | 19462 | 14.515 |
| n0:m0:p0:i0:c8 official-keychron-g3-step-assembly / island 8 | unknown | (-15.35,0.74,27.70) | (-11.65,4.44,32.20) | (-13.50,2.59,29.53) | 19462 | 14.515 |
| n0:m0:p0:i0:c12 official-keychron-g3-step-assembly / island 12 | unknown | (-21.85,28.08,3.15) | (-18.15,31.78,7.65) | (-20.00,29.93,5.81) | 19462 | 14.515 |
| n0:m0:p0:i0:c13 official-keychron-g3-step-assembly / island 13 | unknown | (18.15,28.08,3.15) | (21.85,31.78,7.65) | (20.00,29.93,5.81) | 19462 | 14.515 |
| n0:m0:p0:i0:c2 official-keychron-g3-step-assembly / island 2 | unknown | (-25.35,22.14,2.20) | (-21.65,25.84,6.70) | (-23.50,23.99,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c5 official-keychron-g3-step-assembly / island 5 | unknown | (21.65,22.14,2.20) | (25.35,25.84,6.70) | (23.50,23.99,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c3 official-keychron-g3-step-assembly / island 3 | unknown | (-9.85,47.78,2.20) | (-6.15,51.48,6.70) | (-8.00,49.63,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c4 official-keychron-g3-step-assembly / island 4 | unknown | (6.15,47.78,2.20) | (9.85,51.48,6.70) | (8.00,49.63,4.03) | 19462 | 14.515 |
| n0:m0:p0:i0:c10 official-keychron-g3-step-assembly / island 10 | unknown | (16.82,-29.99,17.20) | (20.52,-26.29,20.70) | (18.67,-28.14,18.57) | 17334 | 11.926 |
| n0:m0:p0:i0:c11 official-keychron-g3-step-assembly / island 11 | unknown | (24.65,17.02,17.20) | (28.35,20.72,20.70) | (26.50,18.87,18.57) | 17334 | 11.927 |
| n0:m0:p0:i0:c1 official-keychron-g3-step-assembly / island 1 | unknown | (-18.70,-42.03,14.65) | (-15.10,-38.43,15.45) | (-16.90,-40.23,15.05) | 12 | 10.368 |
| n0:m0:p0:i0:c0 official-keychron-g3-step-assembly / island 0 | unknown | (15.10,-42.03,14.65) | (18.70,-38.43,15.45) | (16.90,-40.23,15.05) | 12 | 10.368 |
| n0:m0:p0:i0:c46 official-keychron-g3-step-assembly / island 46 | unknown | (-9.17,28.36,33.85) | (-6.35,32.29,35.18) | (-7.88,30.45,34.48) | 474 | 0.159 |
| n0:m0:p0:i0:c44 official-keychron-g3-step-assembly / island 44 | unknown | (2.92,23.28,36.48) | (6.26,26.01,37.19) | (4.51,24.49,36.85) | 56 | 0.154 |
| n0:m0:p0:i0:c23 official-keychron-g3-step-assembly / island 23 | unknown | (-0.65,-23.85,5.42) | (0.65,-22.45,6.60) | (-0.00,-23.15,6.01) | 12 | 2.148 |
| n0:m0:p0:i0:c24 official-keychron-g3-step-assembly / island 24 | unknown | (-1.99,-23.85,5.42) | (-0.69,-22.45,6.52) | (-1.34,-23.13,5.96) | 24 | 1.944 |
| n0:m0:p0:i0:c45 official-keychron-g3-step-assembly / island 45 | unknown | (1.40,20.03,37.20) | (3.89,23.05,37.84) | (2.89,21.29,37.58) | 178 | 0.029 |
| n0:m0:p1:i1:c0 official-keychron-g3-step-assembly / island 0 | unknown | (17.80,-29.65,0.50) | (19.69,-29.20,0.50) | (0.00,0.00,0.00) | 18 | not closed/oriented |
| n0:m0:p1:i1:c1 official-keychron-g3-step-assembly / island 1 | unknown | (16.14,-31.27,0.50) | (17.80,-29.65,0.50) | (0.00,0.00,0.00) | 22 | not closed/oriented |
| n0:m0:p1:i1:c2 official-keychron-g3-step-assembly / island 2 | unknown | (15.66,-33.16,0.50) | (16.14,-31.27,0.50) | (0.00,0.00,0.00) | 18 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-keychron-g3-step-assembly/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-keychron-g3-step-assembly/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-keychron-g3-step-assembly/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
