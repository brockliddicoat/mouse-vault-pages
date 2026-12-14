Generated: 2026-12-13T04:51:37.995646+00:00

# Waizowl OGM CLOUD

- Slug: `fmm-scan-ogm-cloud`; brand: **Waizowl**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/waizowl-ogm-cloud); original file `ogm-cloud.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `fac4d813b6f034607e1ec35c416609b7c29e2ac5b95ba0510010a3e5ea8a6d4a`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (126.187,68.622,38.764) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Waizowl OGM CLOUD primitive0 | source mesh; contains 9 geometric islands | (-34.31,-63.09,0.00) | (34.31,63.09,38.76) | (-0.01,0.43,14.83) | 150000 | 189260.318 |

### Geometric bodies and role candidates

9 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-ogm-cloud/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-ogm-cloud/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Waizowl OGM CLOUD / island 0 | exterior scan surface | (-34.31,-63.09,0.00) | (34.31,63.09,38.76) | (-0.00,0.43,14.83) | 146312 | 189288.919 |
| n0:m0:p0:i0:c5 Waizowl OGM CLOUD / island 5 | exterior scan surface | (24.88,43.43,7.91) | (28.22,51.56,12.96) | (26.81,47.77,10.45) | 1522 | 19.031 |
| n0:m0:p0:i0:c6 Waizowl OGM CLOUD / island 6 | exterior scan surface | (27.48,33.59,13.53) | (28.80,42.09,17.38) | (28.18,37.88,15.50) | 1152 | 5.205 |
| n0:m0:p0:i0:c8 Waizowl OGM CLOUD / island 8 | exterior scan surface | (27.24,25.82,17.64) | (28.46,32.76,20.42) | (27.88,29.47,19.10) | 982 | 4.362 |
| n0:m0:p0:i0:c7 Waizowl OGM CLOUD / island 7 | exterior scan surface | (28.18,42.43,13.05) | (28.48,42.81,13.40) | (28.32,42.67,13.22) | 10 | 0.003 |
| n0:m0:p0:i0:c1 Waizowl OGM CLOUD / island 1 | exterior scan surface | (-30.65,0.98,20.00) | (-30.57,1.24,20.17) | (-30.62,1.09,20.09) | 6 | 0.000 |
| n0:m0:p0:i0:c4 Waizowl OGM CLOUD / island 4 | exterior scan surface | (15.65,52.12,0.58) | (15.95,52.30,0.69) | (15.79,52.23,0.63) | 8 | 0.000 |
| n0:m0:p0:i0:c3 Waizowl OGM CLOUD / island 3 | exterior scan surface | (-12.86,60.66,11.92) | (-12.69,60.74,12.01) | (-12.78,60.70,11.96) | 4 | 0.000 |
| n0:m0:p0:i0:c2 Waizowl OGM CLOUD / island 2 | exterior scan surface | (-30.48,0.77,20.15) | (-30.47,0.78,20.18) | (-30.47,0.78,20.16) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-ogm-cloud/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-ogm-cloud/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-ogm-cloud/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-ogm-cloud/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-ogm-cloud/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
