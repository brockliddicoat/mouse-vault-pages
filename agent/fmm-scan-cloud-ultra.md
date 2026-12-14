Generated: 2026-12-13T04:51:37.995646+00:00

# Waizowl Cloud Ultra

- Slug: `fmm-scan-cloud-ultra`; brand: **Waizowl**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/waizowl-cloud-ultra); original file `cloud-ultra_color.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `9bc7a0fa40be3ea72596488c9b0ea7757e166d69cb30dbe3ecebbee4d9350ffb`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (126.049,68.602,38.883) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Waizowl Cloud Ultra primitive0 | source mesh; contains 5 geometric islands | (-34.30,-63.02,0.00) | (34.30,63.02,38.88) | (-0.15,1.06,13.51) | 150000 | not closed/oriented |

### Geometric bodies and role candidates

5 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-cloud-ultra/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-cloud-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Waizowl Cloud Ultra / island 0 | exterior scan surface | (-34.30,-63.02,0.00) | (34.30,63.02,38.88) | (-0.14,1.06,13.51) | 149590 | not closed/oriented |
| n0:m0:p0:i0:c3 Waizowl Cloud Ultra / island 3 | exterior scan surface | (-30.29,1.52,24.73) | (-29.61,4.83,25.67) | (-29.98,3.55,25.13) | 292 | 0.221 |
| n0:m0:p0:i0:c4 Waizowl Cloud Ultra / island 4 | exterior scan surface | (-30.08,0.11,25.48) | (-29.54,1.32,25.90) | (-29.86,0.70,25.68) | 110 | 0.092 |
| n0:m0:p0:i0:c2 Waizowl Cloud Ultra / island 2 | exterior scan surface | (-2.02,61.28,5.09) | (-1.88,61.35,5.15) | (-1.93,61.31,5.13) | 4 | 0.000 |
| n0:m0:p0:i0:c1 Waizowl Cloud Ultra / island 1 | exterior scan surface | (-2.13,61.36,5.17) | (-2.04,61.41,5.30) | (-2.07,61.38,5.26) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-cloud-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-cloud-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-cloud-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-cloud-ultra/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-cloud-ultra/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
