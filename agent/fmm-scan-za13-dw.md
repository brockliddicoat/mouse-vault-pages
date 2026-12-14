Generated: 2026-12-13T04:51:37.995646+00:00

# Zowie ZA13-DW

- Slug: `fmm-scan-za13-dw`; brand: **Zowie**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/zowie-za13-dw); original file `za13-dw.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `894777c82898fa022e9b87349788752d39bc30b6b1d82d67128f2ca1800a9531`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (121.274,62.407,40.797) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Zowie ZA13-DW primitive0 | source mesh; contains 7 geometric islands | (-31.20,-60.64,0.00) | (31.20,60.64,40.80) | (-0.01,-1.43,15.57) | 150000 | 170845.533 |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-za13-dw/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-za13-dw/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Zowie ZA13-DW / island 0 | exterior scan surface | (-31.20,-60.64,0.00) | (31.20,60.64,40.80) | (-0.01,-1.43,15.57) | 149670 | 170845.864 |
| n0:m0:p0:i0:c2 Zowie ZA13-DW / island 2 | exterior scan surface | (-1.63,47.56,17.37) | (1.56,48.13,18.00) | (-0.29,47.92,17.59) | 154 | 0.138 |
| n0:m0:p0:i0:c1 Zowie ZA13-DW / island 1 | exterior scan surface | (-4.71,45.79,18.93) | (-4.07,46.61,19.75) | (-4.42,46.13,19.31) | 110 | 0.129 |
| n0:m0:p0:i0:c3 Zowie ZA13-DW / island 3 | exterior scan surface | (-4.06,38.29,23.45) | (-3.54,38.81,24.08) | (-3.80,38.55,23.76) | 54 | 0.064 |
| n0:m0:p0:i0:c6 Zowie ZA13-DW / island 6 | exterior scan surface | (1.98,-1.01,5.49) | (2.05,-0.91,5.53) | (2.01,-0.96,5.51) | 4 | 0.000 |
| n0:m0:p0:i0:c4 Zowie ZA13-DW / island 4 | exterior scan surface | (-2.81,2.11,6.73) | (-2.73,2.18,6.74) | (-2.77,2.15,6.74) | 4 | 0.000 |
| n0:m0:p0:i0:c5 Zowie ZA13-DW / island 5 | exterior scan surface | (-1.71,0.42,4.37) | (-1.71,0.42,4.37) | (-1.71,0.42,4.37) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-za13-dw/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-za13-dw/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-za13-dw/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-za13-dw/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-za13-dw/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
