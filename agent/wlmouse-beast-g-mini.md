Generated: 2026-11-13T08:06:52.675990+00:00

# WLMOUSE Beast G Mini

- Slug: `wlmouse-beast-g-mini`; brand: **WLMOUSE**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=wlmouse-beast-g-mini); original file `wlmouse-beast-g-mini.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `aa0df2c6697ae2d24f11914efafb92d868f6151d10ec68b741832644910f0c03`. 207,051 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (115.947,58.119,35.188) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.033538,-0.234287,7.369600)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 3 geometric islands | (-29.06,-57.97,0.00) | (29.06,57.97,35.19) | (-1.14,5.42,13.45) | 207051 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-29.06,-57.97,0.00) | (29.06,57.97,35.19) | (-1.14,5.42,13.45) | 207051 | not closed/oriented |

### Geometric bodies and role candidates

3 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](wlmouse-beast-g-mini/parts-1.md). Machine-readable: [parts-1.json](wlmouse-beast-g-mini/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-29.06,-57.97,0.00) | (29.06,57.97,35.19) | (-1.14,5.42,13.45) | 206651 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (1.64,44.62,5.67) | (2.59,45.32,5.95) | (2.12,44.97,5.84) | 210 | 0.070 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-2.15,44.62,5.68) | (-1.20,45.31,5.95) | (-1.68,44.97,5.84) | 190 | 0.069 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](wlmouse-beast-g-mini/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](wlmouse-beast-g-mini/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](wlmouse-beast-g-mini/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
