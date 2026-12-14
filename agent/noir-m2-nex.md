Generated: 2026-11-13T08:06:52.675990+00:00

# Noir M2 Nex

- Slug: `noir-m2-nex`; brand: **Noir**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=noir-m2-nex); original file `noir-m2-nex.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `89fc97892acec5bb23aedb9f566942672d7993d41676be44ea054debd1f18deb`. 172,093 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (121.100,62.039,38.275) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.171898,-0.483915,4.204262)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 25,101 triangles and the lower shell has 14,693. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-noir-m2-nex.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 16 geometric islands | (-31.02,-60.55,0.00) | (31.02,60.55,38.27) | (1.10,-3.97,13.89) | 172093 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.02,-60.55,0.00) | (31.02,60.55,38.27) | (1.10,-3.97,13.89) | 172093 | not closed/oriented |

### Geometric bodies and role candidates

16 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](noir-m2-nex/parts-1.md). Machine-readable: [parts-1.json](noir-m2-nex/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c12 shell 1 | bottom shell candidate | (-31.02,-58.88,0.30) | (30.54,60.55,38.27) | (0.03,1.83,12.65) | 39794 | not closed/oriented |
| n0:m0:p0:i0:c8 shell 3 | shell | (0.16,-60.55,12.09) | (28.48,15.42,37.51) | (13.79,-24.62,25.48) | 18125 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-23.58,33.87,0.00) | (23.10,51.41,0.80) | (-0.24,41.26,0.40) | 1200 | 495.092 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-24.80,-49.45,0.00) | (24.33,-34.11,0.80) | (-0.24,-40.73,0.40) | 2701 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-7.28,-13.62,0.20) | (6.81,6.07,1.00) | (-0.24,-3.77,0.60) | 2212 | 91.390 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-28.96,-60.55,12.09) | (-0.64,15.42,37.51) | (-14.38,-25.46,25.66) | 2530 | 2874.590 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-12.16,-44.70,6.05) | (10.24,-20.21,30.54) | (-0.54,-32.46,18.30) | 4948 | 1828.303 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-0.31,-55.82,6.57) | (28.96,13.92,36.74) | (16.74,-25.51,22.75) | 89 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-24.54,31.49,0.30) | (24.07,52.36,4.40) | (-0.24,40.90,1.46) | 9541 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (22.16,-25.46,4.50) | (31.02,17.14,23.65) | (26.20,-4.15,15.38) | 7168 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-9.66,-15.98,1.56) | (9.18,5.36,10.76) | (-0.25,-5.22,4.36) | 19331 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-3.24,-45.49,5.31) | (2.76,-19.42,31.39) | (-0.24,-32.46,18.35) | 53943 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-8.24,-10.84,2.30) | (7.76,10.75,11.90) | (-0.24,0.03,4.99) | 546 | 768.025 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-4.70,-52.30,3.30) | (4.23,-44.90,7.06) | (-0.16,-48.52,4.95) | 8075 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-3.24,-6.36,29.00) | (2.76,-3.16,37.94) | (-0.24,-4.74,33.28) | 1042 | 75.873 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-19.93,-7.87,0.40) | (-13.54,0.33,2.90) | (-16.74,-3.77,1.83) | 848 | 59.917 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](noir-m2-nex/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](noir-m2-nex/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](noir-m2-nex/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
