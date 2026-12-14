Generated: 2026-11-13T08:06:52.675990+00:00

# Keychron G9 HE

- Slug: `keychron-g9-he`; brand: **Keychron**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=keychron-g9-he); original file `aim1-vela.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `c3db99910139671ae134a180790607989cf5ffdce3acbbfd22bd563905d492ff`. 181,618 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (117.916,61.560,39.039) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.000532,-0.010013,2.187796)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 30,527 triangles and the lower shell has 41,568. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-aim1-vela.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 12 geometric islands | (-30.78,-58.96,0.00) | (30.78,58.96,39.04) | (1.42,-5.26,14.81) | 181618 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.78,-58.96,0.00) | (30.78,58.96,39.04) | (1.42,-5.26,14.81) | 181618 | not closed/oriented |

### Geometric bodies and role candidates

12 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](keychron-g9-he/parts-1.md). Machine-readable: [parts-1.json](keychron-g9-he/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c1 shell 0 | bottom shell candidate | (-30.78,-57.73,0.30) | (30.78,58.96,39.04) | (0.21,0.19,13.03) | 73927 | not closed/oriented |
| n0:m0:p0:i0:c9 shell 10 | shell | (-28.18,-58.96,11.98) | (-0.30,14.83,38.46) | (-14.01,-26.54,26.61) | 11825 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-24.78,35.75,0.00) | (24.78,54.69,0.60) | (0.00,43.76,0.30) | 923 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-24.70,-47.43,0.00) | (24.71,-33.43,0.60) | (0.00,-39.27,0.30) | 936 | 320.345 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-6.80,-12.94,0.10) | (6.80,6.56,0.70) | (0.00,-3.19,0.41) | 1784 | 65.908 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (0.30,-58.96,11.98) | (28.19,14.83,38.45) | (14.01,-26.54,26.61) | 11766 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-12.10,-45.94,8.65) | (10.28,-22.44,32.15) | (-0.13,-34.19,20.40) | 64555 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (21.90,-25.14,6.40) | (30.56,14.61,26.50) | (25.26,-5.66,17.47) | 4986 | 693.747 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (19.20,-30.04,16.20) | (28.60,14.41,24.40) | (22.18,-12.07,18.57) | 1700 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (7.35,-11.40,0.80) | (17.30,5.03,6.65) | (12.24,-3.19,2.84) | 4366 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-17.50,-9.69,0.80) | (-11.50,3.31,5.00) | (-14.44,-3.19,3.10) | 2871 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (21.55,-29.14,17.10) | (29.94,-24.64,19.90) | (25.16,-26.89,18.50) | 1979 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](keychron-g9-he/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](keychron-g9-he/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](keychron-g9-he/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
