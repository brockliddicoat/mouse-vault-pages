Generated: 2026-12-13T04:51:37.995646+00:00

# ASUS ROG Harpe II Ace

- Slug: `fmm-scan-rog-harpe-ii-ace`; brand: **ASUS**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/asus-rog-harpe-ii-ace); original file `rog-harpe-ii-ace.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `b16460043e8538afda03c12091488499348862694b70f9f329a2e63f343f2d90`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.228,63.798,40.141) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000000,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 ASUS ROG Harpe II Ace primitive0 | source mesh; contains 6 geometric islands | (-31.90,-62.61,0.00) | (31.90,62.61,40.14) | (0.03,0.68,15.64) | 150000 | 185981.062 |

### Geometric bodies and role candidates

6 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-rog-harpe-ii-ace/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-rog-harpe-ii-ace/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 ASUS ROG Harpe II Ace / island 0 | exterior scan surface | (-31.90,-62.61,0.00) | (31.90,62.61,40.14) | (0.03,0.68,15.64) | 149872 | 185981.114 |
| n0:m0:p0:i0:c1 ASUS ROG Harpe II Ace / island 1 | exterior scan surface | (-27.60,39.86,18.49) | (-27.20,41.37,19.27) | (-27.37,40.45,18.85) | 102 | 0.050 |
| n0:m0:p0:i0:c4 ASUS ROG Harpe II Ace / island 4 | exterior scan surface | (-4.24,59.15,12.62) | (-3.93,59.45,12.88) | (-4.10,59.29,12.78) | 14 | 0.003 |
| n0:m0:p0:i0:c5 ASUS ROG Harpe II Ace / island 5 | exterior scan surface | (-3.96,59.86,12.35) | (-3.89,60.04,12.53) | (-3.94,59.93,12.44) | 4 | 0.000 |
| n0:m0:p0:i0:c3 ASUS ROG Harpe II Ace / island 3 | exterior scan surface | (-4.19,51.83,19.31) | (-4.00,51.90,19.41) | (-4.10,51.87,19.36) | 4 | 0.000 |
| n0:m0:p0:i0:c2 ASUS ROG Harpe II Ace / island 2 | exterior scan surface | (-27.46,41.61,18.53) | (-27.44,41.62,18.55) | (-27.45,41.62,18.54) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-rog-harpe-ii-ace/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-rog-harpe-ii-ace/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-rog-harpe-ii-ace/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-rog-harpe-ii-ace/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-rog-harpe-ii-ace/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
