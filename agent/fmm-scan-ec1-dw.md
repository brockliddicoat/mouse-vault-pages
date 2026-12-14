Generated: 2026-12-13T04:51:37.995646+00:00

# Zowie EC1-DW

- Slug: `fmm-scan-ec1-dw`; brand: **Zowie**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/zowie-ec1-dw); original file `ec1-dw.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `2f4367b9d99b768afb53dd9fe539fba80de4609fb070427f1835365c42057ee7`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (129.019,70.061,43.026) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000000,0.000000,0.000008)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Zowie EC1-DW primitive0 | source mesh; contains 11 geometric islands | (-35.03,-64.51,0.00) | (35.03,64.51,43.03) | (-1.54,2.40,15.50) | 150000 | not closed/oriented |

### Geometric bodies and role candidates

11 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-ec1-dw/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-ec1-dw/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Zowie EC1-DW / island 0 | exterior scan surface | (-35.03,-64.51,0.00) | (35.03,64.51,43.03) | (-1.54,2.40,15.50) | 149662 | not closed/oriented |
| n0:m0:p0:i0:c2 Zowie EC1-DW / island 2 | exterior scan surface | (4.78,32.02,30.95) | (5.21,37.73,33.01) | (5.03,34.01,32.37) | 170 | 0.036 |
| n0:m0:p0:i0:c1 Zowie EC1-DW / island 1 | exterior scan surface | (-4.44,58.76,6.37) | (-0.29,58.90,6.62) | (-1.91,58.83,6.51) | 104 | 0.018 |
| n0:m0:p0:i0:c3 Zowie EC1-DW / island 3 | exterior scan surface | (-8.59,39.79,30.64) | (-8.51,41.02,31.43) | (-8.56,40.84,30.77) | 32 | 0.000 |
| n0:m0:p0:i0:c5 Zowie EC1-DW / island 5 | exterior scan surface | (-1.65,22.89,37.44) | (-1.54,22.96,37.56) | (-1.59,22.94,37.50) | 6 | 0.000 |
| n0:m0:p0:i0:c6 Zowie EC1-DW / island 6 | exterior scan surface | (-19.49,-29.39,0.85) | (-19.32,-29.35,0.89) | (-19.44,-29.37,0.87) | 6 | 0.000 |
| n0:m0:p0:i0:c4 Zowie EC1-DW / island 4 | exterior scan surface | (5.11,29.70,33.98) | (5.11,29.72,33.99) | (5.11,29.71,33.99) | 4 | 0.000 |
| n0:m0:p0:i0:c7 Zowie EC1-DW / island 7 | exterior scan surface | (-32.43,17.71,26.31) | (-32.43,17.71,26.31) | (-32.43,17.71,26.31) | 4 | 0.000 |
| n0:m0:p0:i0:c10 Zowie EC1-DW / island 10 | exterior scan surface | (2.00,51.97,23.44) | (2.00,51.97,23.44) | (2.00,51.97,23.44) | 4 | 0.000 |
| n0:m0:p0:i0:c8 Zowie EC1-DW / island 8 | exterior scan surface | (-9.06,49.21,25.44) | (-9.05,49.21,25.44) | (-9.10,49.43,25.56) | 4 | 0.000 |
| n0:m0:p0:i0:c9 Zowie EC1-DW / island 9 | exterior scan surface | (1.02,46.37,27.88) | (1.02,46.37,27.88) | (1.02,46.37,27.88) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-ec1-dw/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-ec1-dw/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-ec1-dw/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-ec1-dw/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-ec1-dw/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
