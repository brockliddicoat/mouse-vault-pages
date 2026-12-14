Generated: 2026-11-13T08:06:52.675990+00:00

# Pulsar X2F CrazyLight

- Slug: `pulsar-x2f-crazylight`; brand: **Pulsar**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=pulsar-x2f-crazylight); original file `pulsar-x2f-crazylight.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `0033222dba6a54a8cff2cc00c2f78fca0c4f2a89beb7799d1a119893c626c338`. 89,074 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (87.530,61.393,31.746) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.000024,-0.008392,0.000106)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 7 geometric islands | (-30.70,-43.76,0.00) | (30.70,43.76,31.75) | (0.12,0.86,12.03) | 89074 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.70,-43.76,0.00) | (30.70,43.76,31.75) | (0.12,0.86,12.03) | 89074 | not closed/oriented |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](pulsar-x2f-crazylight/parts-1.md). Machine-readable: [parts-1.json](pulsar-x2f-crazylight/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c5 shell 0 | bottom shell candidate | (-30.70,-43.76,0.40) | (30.70,43.76,31.75) | (0.14,2.36,12.04) | 49068 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-7.01,-5.61,0.00) | (6.97,12.37,0.61) | (-0.02,3.38,0.31) | 1440 | 77.388 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-22.63,-31.68,0.00) | (-15.95,-25.00,0.40) | (-19.29,-28.34,0.20) | 1532 | 13.851 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | skate candidate | (19.83,32.22,0.00) | (26.51,38.90,0.40) | (23.17,35.56,0.20) | 1532 | 13.850 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (15.91,-31.68,0.00) | (22.59,-25.00,0.40) | (19.25,-28.34,0.20) | 1532 | 13.849 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-26.56,32.22,0.00) | (-19.88,38.90,0.40) | (-23.22,35.56,0.20) | 1532 | 13.849 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-4.02,-30.34,4.22) | (3.98,-6.35,28.21) | (-0.02,-18.34,16.22) | 32438 | 3146.412 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](pulsar-x2f-crazylight/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](pulsar-x2f-crazylight/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](pulsar-x2f-crazylight/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
