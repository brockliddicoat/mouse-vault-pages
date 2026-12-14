Generated: 2026-12-13T04:51:37.995646+00:00

# Vaxee NP-01S V3

- Slug: `fmm-scan-np-01s-v3`; brand: **Vaxee**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/vaxee-np-01s-v3); original file `np-01s-v3.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `43520ad4a826c3a7719f653a1e6c397ce08e64659422d97afad31dcc3ccd41f4`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.087,63.901,37.566) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000002,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Vaxee NP-01S V3 primitive0 | source mesh; contains 5 geometric islands | (-31.95,-60.04,0.00) | (31.95,60.04,37.57) | (-0.53,-0.86,15.08) | 150000 | 168496.592 |

### Geometric bodies and role candidates

5 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-np-01s-v3/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-np-01s-v3/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Vaxee NP-01S V3 / island 0 | exterior scan surface | (-31.95,-60.04,0.00) | (31.95,60.04,37.57) | (-0.53,-0.86,15.08) | 149546 | 168497.330 |
| n0:m0:p0:i0:c1 Vaxee NP-01S V3 / island 1 | exterior scan surface | (-7.00,29.90,25.58) | (-6.35,35.14,28.01) | (-6.67,31.89,26.88) | 358 | 0.617 |
| n0:m0:p0:i0:c3 Vaxee NP-01S V3 / island 3 | exterior scan surface | (-1.20,56.01,16.09) | (-0.59,56.67,16.66) | (-0.90,56.34,16.40) | 48 | 0.095 |
| n0:m0:p0:i0:c2 Vaxee NP-01S V3 / island 2 | exterior scan surface | (-6.82,35.49,25.05) | (-6.45,36.60,25.40) | (-6.65,36.09,25.20) | 44 | 0.026 |
| n0:m0:p0:i0:c4 Vaxee NP-01S V3 / island 4 | exterior scan surface | (-28.30,-3.24,20.29) | (-28.28,-3.23,20.30) | (-28.29,-3.23,20.29) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-np-01s-v3/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-np-01s-v3/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-np-01s-v3/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-np-01s-v3/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-np-01s-v3/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
