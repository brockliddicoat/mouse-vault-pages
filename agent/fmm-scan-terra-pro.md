Generated: 2026-12-13T04:51:37.995646+00:00

# Teevolution Terra Pro

- Slug: `fmm-scan-terra-pro`; brand: **Teevolution**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/teevolution-terra-pro); original file `terra-pro_color.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `89e405d796d3a3db1bb4c2aeeaff1272fead3451d724072dc939bf563aa4334b`. 150,820 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.357,66.070,43.284) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,-0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Teevolution Terra Pro primitive0 | source mesh; contains 9 geometric islands | (-33.04,-62.68,0.00) | (33.04,62.68,43.28) | (-0.41,-0.95,17.03) | 150820 | 200109.175 |

### Geometric bodies and role candidates

9 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-terra-pro/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-terra-pro/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Teevolution Terra Pro / island 0 | exterior scan surface | (-33.04,-62.68,0.00) | (33.04,62.68,43.28) | (-0.41,-0.97,17.04) | 149804 | 200057.330 |
| n0:m0:p0:i0:c1 Teevolution Terra Pro / island 1 | exterior scan surface | (-7.56,51.02,2.70) | (6.86,52.22,7.82) | (-0.35,51.62,5.11) | 390 | 39.927 |
| n0:m0:p0:i0:c3 Teevolution Terra Pro / island 3 | exterior scan surface | (-4.67,50.81,4.00) | (3.99,51.14,6.91) | (-0.34,50.98,5.46) | 114 | 4.423 |
| n0:m0:p0:i0:c2 Teevolution Terra Pro / island 2 | exterior scan surface | (-4.96,51.07,3.73) | (4.25,52.09,7.18) | (-0.35,51.58,5.46) | 368 | 4.888 |
| n0:m0:p0:i0:c4 Teevolution Terra Pro / island 4 | exterior scan surface | (-3.55,50.95,5.09) | (2.86,51.64,5.82) | (-0.35,51.30,5.46) | 82 | 2.608 |
| n0:m0:p0:i0:c8 Teevolution Terra Pro / island 8 | exterior scan surface | (-31.33,37.54,25.54) | (-31.25,38.35,25.89) | (-31.28,37.87,25.75) | 42 | 0.000 |
| n0:m0:p0:i0:c6 Teevolution Terra Pro / island 6 | exterior scan surface | (-31.40,38.71,25.21) | (-31.36,39.08,25.38) | (-31.38,38.92,25.28) | 12 | 0.000 |
| n0:m0:p0:i0:c5 Teevolution Terra Pro / island 5 | exterior scan surface | (-31.40,39.14,25.17) | (-31.40,39.17,25.18) | (-31.36,39.10,25.14) | 4 | 0.000 |
| n0:m0:p0:i0:c7 Teevolution Terra Pro / island 7 | exterior scan surface | (-31.33,38.35,25.53) | (-31.33,38.37,25.54) | (-31.19,38.19,25.42) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-terra-pro/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-terra-pro/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-terra-pro/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-terra-pro/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-terra-pro/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
