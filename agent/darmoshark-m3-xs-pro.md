Generated: 2026-11-13T08:06:52.675990+00:00

# Darmoshark M3 XS Pro

- Slug: `darmoshark-m3-xs-pro`; brand: **Darmoshark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=darmoshark-m3-xs-pro); original file `darmoshark-m3-xs.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `45fdb0dfea9ef3ba9643aeb0e1fcf5ed5f1bef67898845c37c837ea8bf9ec50b`. 52,121 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (115.794,60.502,35.820) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.001869,1.299983,-3.642400)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 11,377 triangles and the lower shell has 16,769. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-darmoshark-m3-xs-pro.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 12 geometric islands | (-30.25,-57.90,0.00) | (30.25,57.90,35.82) | (0.78,-4.17,13.39) | 52121 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.25,-57.90,0.00) | (30.25,57.90,35.82) | (0.78,-4.17,13.39) | 52121 | not closed/oriented |

### Geometric bodies and role candidates

12 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](darmoshark-m3-xs-pro/parts-1.md). Machine-readable: [parts-1.json](darmoshark-m3-xs-pro/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c6 shell 0 | bottom shell candidate | (-30.25,-57.56,0.00) | (30.25,57.90,35.82) | (0.17,1.59,11.37) | 28146 | not closed/oriented |
| n0:m0:p0:i0:c4 shell 9 | shell | (-27.31,-57.90,9.62) | (-0.23,21.04,35.01) | (-12.86,-21.99,24.58) | 2974 | 2040.652 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (0.23,-57.90,9.65) | (27.31,21.04,35.01) | (12.88,-21.99,24.58) | 2964 | 2041.770 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-12.74,-43.60,5.82) | (11.26,-20.32,29.13) | (-0.64,-31.96,17.48) | 4136 | 1001.070 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (21.15,-22.55,5.70) | (28.92,17.45,27.32) | (25.41,-2.68,16.58) | 1823 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-9.42,-14.75,1.41) | (9.43,6.60,10.61) | (-0.01,-3.98,4.21) | 5742 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-3.29,-44.50,5.20) | (3.10,-19.70,29.95) | (-0.10,-32.10,17.58) | 3284 | 641.376 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-10.03,14.64,0.00) | (9.97,29.64,2.60) | (-0.03,22.10,0.55) | 303 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (10.60,-12.33,0.00) | (18.30,4.37,6.20) | (14.05,-3.98,3.65) | 436 | 203.036 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-4.47,-51.13,3.09) | (4.50,-43.29,7.35) | (0.01,-47.13,4.75) | 1125 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-16.55,-1.97,0.00) | (-10.55,10.56,4.50) | (-13.55,2.79,1.97) | 594 | 74.404 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-16.55,-18.51,0.00) | (-10.55,-5.99,4.50) | (-13.55,-10.75,1.97) | 594 | 74.472 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](darmoshark-m3-xs-pro/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](darmoshark-m3-xs-pro/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](darmoshark-m3-xs-pro/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
