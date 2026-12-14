Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark RS3 Ultra

- Slug: `attack-shark-rs3-ultra`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-rs3-ultra); original file `attack-shark-rs3-ultra.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `6c2695f8e6ef60a49998a8c3a5ef75a69a0c8778fa77034badc82cff5f9aad27`. 409,901 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.460,63.408,40.204) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.000343,-0.600000,0.253579)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 145,226 triangles and the lower shell has 81,551. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-rs3-ultra.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 18 geometric islands | (-31.70,-62.73,0.00) | (31.70,62.73,40.20) | (1.02,-6.27,14.05) | 409901 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.70,-62.73,0.00) | (31.70,62.73,40.20) | (1.02,-6.27,14.05) | 409901 | not closed/oriented |

### Geometric bodies and role candidates

18 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-rs3-ultra/parts-1.md). Machine-readable: [parts-1.json](attack-shark-rs3-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c6 shell 0 | bottom shell candidate | (-31.70,-62.61,0.30) | (31.70,62.73,40.20) | (0.15,-0.93,13.54) | 228679 | not closed/oriented |
| n0:m0:p0:i0:c16 shell 2 | shell | (0.30,-62.73,11.90) | (29.15,22.97,39.61) | (14.68,-25.17,27.01) | 19436 | 2410.446 |
| n0:m0:p0:i0:c17 shell 14 | shell | (-29.15,-62.73,11.90) | (-0.30,22.97,39.61) | (-14.68,-25.17,27.01) | 19446 | 2410.268 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-26.24,21.75,0.00) | (26.24,56.67,0.60) | (-0.00,37.00,0.30) | 792 | 908.263 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-26.24,-51.42,0.00) | (26.24,-28.06,0.60) | (-0.00,-38.68,0.30) | 696 | 644.397 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-6.95,-13.23,0.20) | (6.95,5.72,0.80) | (-0.00,-3.75,0.50) | 872 | 68.579 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-11.00,-47.60,7.05) | (10.20,-20.91,33.75) | (-0.05,-34.25,20.40) | 110611 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (23.25,-26.06,3.32) | (31.39,17.55,26.43) | (26.55,-5.31,15.65) | 10042 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-7.95,-19.13,2.35) | (7.95,11.27,12.80) | (-0.00,-2.59,4.79) | 3716 | 1064.808 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-8.05,-19.45,1.37) | (8.05,10.65,12.34) | (-0.00,-2.67,4.77) | 5234 | 1154.886 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-7.70,-56.97,7.70) | (7.70,-46.25,18.65) | (-0.00,-51.75,12.73) | 727 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-19.00,-9.30,0.60) | (-11.00,16.55,6.55) | (-15.00,1.67,2.53) | 1568 | 174.558 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-4.47,-51.25,3.35) | (4.47,-43.47,7.50) | (-0.00,-47.30,4.95) | 5746 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (10.80,-9.25,0.60) | (19.20,2.84,6.60) | (15.15,-3.12,2.90) | 1056 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-2.35,-56.12,8.50) | (2.35,-47.12,18.67) | (-0.00,-52.17,12.92) | 288 | 146.661 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-16.47,-13.72,0.60) | (-13.53,-10.79,5.00) | (-15.00,-12.25,3.23) | 456 | 22.449 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (1.38,-45.71,4.20) | (2.20,-44.89,4.60) | (1.79,-45.30,4.40) | 268 | 0.156 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-2.20,-45.71,4.20) | (-1.38,-44.89,4.60) | (-1.79,-45.30,4.40) | 268 | 0.155 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-rs3-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-rs3-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-rs3-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
