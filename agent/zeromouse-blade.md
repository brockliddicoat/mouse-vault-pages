Generated: 2026-11-13T08:06:52.675990+00:00

# zeromouse Blade

- Slug: `zeromouse-blade`; brand: **zeromouse**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=zeromouse-blade); original file `zeromouse-blade.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `93ecbd9383ee4044d195d1d49cd8480ec8a9de7a6fad9ca68b0cf44f970e6293`. 1,013,506 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (81.207,62.738,27.520) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(1.037880,-1.379049,2.384996)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 5 geometric islands | (-31.37,-40.60,0.00) | (31.37,40.60,27.52) | (0.75,-3.26,10.09) | 1013506 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.37,-40.60,0.00) | (31.37,40.60,27.52) | (0.75,-3.26,10.09) | 1013506 | not closed/oriented |

### Geometric bodies and role candidates

5 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](zeromouse-blade/parts-1.md). Machine-readable: [parts-1.json](zeromouse-blade/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-31.37,-40.60,0.00) | (31.37,40.60,27.52) | (0.75,-3.26,10.09) | 1013402 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (12.43,-21.53,15.03) | (12.78,-20.77,15.69) | (12.62,-21.19,15.39) | 70 | 0.035 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (12.38,-21.31,14.54) | (12.56,-21.16,14.89) | (12.49,-21.25,14.69) | 14 | 0.000 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (20.93,6.72,12.33) | (21.01,6.72,12.37) | (20.97,6.72,12.35) | 16 | 0.000 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (1.59,-34.48,14.62) | (1.63,-34.47,14.64) | (1.61,-34.48,14.63) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](zeromouse-blade/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](zeromouse-blade/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](zeromouse-blade/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
