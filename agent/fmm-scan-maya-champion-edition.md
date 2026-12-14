Generated: 2026-12-13T04:51:37.995646+00:00

# Lamzu Maya · Champion Edition

- Slug: `fmm-scan-maya-champion-edition`; brand: **Lamzu**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/lamzu-maya); original file `maya-champion-edition.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `da45f65ff79e7f19a528483d686ed6d2ce7ef543110ae2dbf750bfe7ad63104f`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (118.127,62.117,38.475) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(-0.000002,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Lamzu Maya · Champion Edition primitive0 | source mesh; contains 7 geometric islands | (-31.06,-59.06,0.00) | (31.06,59.06,38.47) | (-0.08,0.52,17.11) | 150000 | 142424.547 |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-maya-champion-edition/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-maya-champion-edition/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Lamzu Maya · Champion Edition / island 0 | exterior scan surface | (-31.06,-59.06,0.00) | (31.06,59.06,38.47) | (-0.08,0.52,17.11) | 149846 | 142424.490 |
| n0:m0:p0:i0:c4 Lamzu Maya · Champion Edition / island 4 | exterior scan surface | (-8.14,33.46,5.21) | (-7.39,34.01,6.34) | (-7.81,33.74,5.67) | 60 | 0.123 |
| n0:m0:p0:i0:c5 Lamzu Maya · Champion Edition / island 5 | exterior scan surface | (-9.61,48.55,16.78) | (-8.75,49.30,17.43) | (-9.23,48.91,17.12) | 20 | 0.120 |
| n0:m0:p0:i0:c6 Lamzu Maya · Champion Edition / island 6 | exterior scan surface | (10.06,28.20,5.16) | (10.66,28.94,6.14) | (10.43,28.69,5.69) | 54 | 0.065 |
| n0:m0:p0:i0:c3 Lamzu Maya · Champion Edition / island 3 | exterior scan surface | (-19.61,7.37,2.14) | (-18.98,7.75,2.38) | (-19.31,7.60,2.26) | 12 | 0.010 |
| n0:m0:p0:i0:c1 Lamzu Maya · Champion Edition / island 1 | exterior scan surface | (-0.10,6.31,37.08) | (0.13,6.54,37.28) | (0.01,6.40,37.20) | 4 | 0.001 |
| n0:m0:p0:i0:c2 Lamzu Maya · Champion Edition / island 2 | exterior scan surface | (-0.10,6.56,37.09) | (0.04,6.77,37.20) | (-0.02,6.69,37.14) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-maya-champion-edition/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-maya-champion-edition/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-maya-champion-edition/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-maya-champion-edition/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-maya-champion-edition/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
