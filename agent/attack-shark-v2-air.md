Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark V2 Air

- Slug: `attack-shark-v2-air`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-v2-air); original file `attack-shark-v2-air.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `5f5e06a064b1ada613e43371ad81017f2c38a8c2901d2ef384b29031ae250364`. 480,639 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.094,68.362,39.659) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.104725,-0.014168,10.011582)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 150,678 triangles and the lower shell has 87,464. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-v2-air.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 19 geometric islands | (-34.18,-62.55,0.00) | (34.18,62.55,39.66) | (0.71,-8.64,12.55) | 480639 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-34.18,-62.55,0.00) | (34.18,62.55,39.66) | (0.71,-8.64,12.55) | 480639 | not closed/oriented |

### Geometric bodies and role candidates

19 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-v2-air/parts-1.md). Machine-readable: [parts-1.json](attack-shark-v2-air/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c16 shell 0 | bottom shell candidate | (-34.18,-62.55,0.30) | (34.18,62.55,39.66) | (0.14,-2.94,11.93) | 240530 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-26.51,-57.60,0.01) | (26.22,-34.75,0.61) | (-0.16,-45.37,0.31) | 1088 | 658.424 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-29.07,24.35,0.00) | (29.07,57.50,0.60) | (0.03,42.24,0.30) | 1364 | 631.213 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | skate candidate | (-6.53,-17.18,0.21) | (6.38,0.78,0.81) | (-0.07,-8.23,0.51) | 856 | 53.204 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-28.85,-61.49,10.27) | (-0.32,-0.35,38.61) | (-14.91,-34.34,24.97) | 18764 | 2340.356 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (0.12,-61.52,10.27) | (28.54,-0.40,38.61) | (14.68,-34.40,24.98) | 18730 | 2331.306 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-11.14,-50.05,5.06) | (10.37,-23.35,31.76) | (-0.21,-36.70,18.41) | 138543 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (22.50,-28.16,5.16) | (30.17,10.82,27.80) | (26.05,-8.22,18.96) | 14853 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-8.06,-23.60,2.35) | (7.91,6.84,12.80) | (-0.07,-7.04,4.80) | 3716 | 1066.208 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-8.16,-23.92,1.37) | (8.01,6.21,12.35) | (-0.07,-7.11,4.77) | 5234 | 1155.654 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-9.51,-19.15,1.51) | (9.36,2.22,10.71) | (-0.09,-8.37,4.32) | 24387 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-4.65,-58.21,3.35) | (4.30,-50.41,7.51) | (-0.18,-54.28,4.96) | 7044 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-21.58,-13.22,0.60) | (-14.57,12.14,6.55) | (-18.06,-2.12,2.63) | 1488 | 155.131 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (14.21,-16.70,0.60) | (21.63,-3.68,6.60) | (18.14,-10.03,3.09) | 1266 | 162.057 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-4.49,-56.65,7.71) | (4.13,-51.95,15.48) | (-0.18,-54.43,11.74) | 1052 | 115.198 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-3.50,-55.80,7.41) | (3.15,-53.40,18.77) | (-0.18,-54.77,12.11) | 732 | 67.886 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-19.57,-18.18,0.50) | (-16.63,-15.25,4.91) | (-18.10,-16.72,3.13) | 456 | 22.441 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-2.37,-52.65,4.21) | (-1.55,-51.83,4.61) | (-1.96,-52.24,4.44) | 268 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (1.21,-52.66,4.21) | (2.03,-51.84,4.61) | (1.62,-52.25,4.44) | 268 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-v2-air/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-v2-air/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-v2-air/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
