Generated: 2026-12-13T04:51:37.995646+00:00

# Pulsar X2 Crazylight Medium

- Slug: `fmm-scan-x2-crazylight-medium`; brand: **Pulsar**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/pulsar-x2-crazylight-medium); original file `x2-crazylight-medium.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `48a5cd8a88f1257f330dd2269c008fd49448acbfdd76c4e0a1bc94426f365f03`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.688,63.370,38.659) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Pulsar X2 Crazylight Medium primitive0 | source mesh; contains 6 geometric islands | (-31.69,-60.34,0.00) | (31.69,60.34,38.66) | (-0.83,-1.63,16.37) | 150000 | 138770.524 |

### Geometric bodies and role candidates

6 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-x2-crazylight-medium/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-x2-crazylight-medium/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Pulsar X2 Crazylight Medium / island 0 | exterior scan surface | (-31.69,-60.34,0.00) | (31.69,60.34,38.66) | (-0.83,-1.63,16.37) | 148888 | 138787.145 |
| n0:m0:p0:i0:c5 Pulsar X2 Crazylight Medium / island 5 | exterior scan surface | (-23.22,46.68,7.84) | (-19.88,54.26,14.14) | (-21.62,50.64,11.36) | 1096 | 16.619 |
| n0:m0:p0:i0:c4 Pulsar X2 Crazylight Medium / island 4 | exterior scan surface | (-0.56,35.49,21.50) | (-0.41,35.72,21.75) | (-0.47,35.57,21.62) | 4 | 0.001 |
| n0:m0:p0:i0:c3 Pulsar X2 Crazylight Medium / island 3 | exterior scan surface | (6.55,53.75,11.86) | (6.63,53.95,12.07) | (6.58,53.88,11.99) | 4 | 0.000 |
| n0:m0:p0:i0:c2 Pulsar X2 Crazylight Medium / island 2 | exterior scan surface | (-19.04,13.46,6.96) | (-18.92,13.52,7.07) | (-18.98,13.49,7.02) | 4 | 0.000 |
| n0:m0:p0:i0:c1 Pulsar X2 Crazylight Medium / island 1 | exterior scan surface | (28.68,2.44,17.50) | (28.70,2.47,17.52) | (28.69,2.46,17.51) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-x2-crazylight-medium/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-x2-crazylight-medium/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-x2-crazylight-medium/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-x2-crazylight-medium/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-x2-crazylight-medium/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
