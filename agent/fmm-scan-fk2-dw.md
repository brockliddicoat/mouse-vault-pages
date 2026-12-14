Generated: 2026-12-13T04:51:37.995646+00:00

# Zowie FK2-DW

- Slug: `fmm-scan-fk2-dw`; brand: **Zowie**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/zowie-fk2-dw); original file `fk2-dw.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `76dbef737ebae164b2f11294aeb452fa5ae1394cb6de3bd6ac3371c9a344ecf3`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.225,64.792,36.770) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000000,0.000000,-0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Zowie FK2-DW primitive0 | source mesh; contains 8 geometric islands | (-32.40,-62.61,0.00) | (32.40,62.61,36.77) | (0.00,1.15,14.39) | 150000 | 167250.425 |

### Geometric bodies and role candidates

8 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-fk2-dw/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-fk2-dw/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Zowie FK2-DW / island 0 | exterior scan surface | (-32.40,-62.61,0.00) | (32.40,62.61,36.77) | (0.00,1.15,14.39) | 149824 | 167250.518 |
| n0:m0:p0:i0:c3 Zowie FK2-DW / island 3 | exterior scan surface | (-6.42,52.99,15.82) | (-6.01,55.11,16.82) | (-6.24,54.15,16.28) | 94 | 0.023 |
| n0:m0:p0:i0:c6 Zowie FK2-DW / island 6 | exterior scan surface | (-6.56,26.15,29.65) | (-6.00,27.13,30.35) | (-6.24,26.54,30.03) | 40 | 0.048 |
| n0:m0:p0:i0:c7 Zowie FK2-DW / island 7 | exterior scan surface | (-6.31,25.62,30.07) | (-5.89,26.23,30.46) | (-6.08,25.94,30.27) | 22 | 0.022 |
| n0:m0:p0:i0:c4 Zowie FK2-DW / island 4 | exterior scan surface | (-6.32,52.00,17.27) | (-6.04,52.38,17.43) | (-6.20,52.18,17.35) | 8 | 0.001 |
| n0:m0:p0:i0:c1 Zowie FK2-DW / island 1 | exterior scan surface | (-6.58,55.83,15.29) | (-6.27,56.09,15.49) | (-6.41,55.98,15.38) | 4 | 0.000 |
| n0:m0:p0:i0:c5 Zowie FK2-DW / island 5 | exterior scan surface | (-6.30,51.68,17.57) | (-6.03,51.90,17.74) | (-6.15,51.81,17.66) | 4 | 0.000 |
| n0:m0:p0:i0:c2 Zowie FK2-DW / island 2 | exterior scan surface | (-6.24,55.25,15.58) | (-6.13,55.37,15.64) | (-6.18,55.32,15.60) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-fk2-dw/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-fk2-dw/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-fk2-dw/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-fk2-dw/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-fk2-dw/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
