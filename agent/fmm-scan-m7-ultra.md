Generated: 2026-12-13T04:51:37.995646+00:00

# MCHOSE M7 Ultra

- Slug: `fmm-scan-m7-ultra`; brand: **MCHOSE**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/mchose-m7-ultra); original file `m7-ultra.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `683cbd6d54503fc4b46356a5ea1d9cf1186ecd08b704edd97e621f971870d1db`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (123.775,65.253,39.824) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 MCHOSE M7 Ultra primitive0 | source mesh; contains 6 geometric islands | (-32.63,-61.89,0.00) | (32.63,61.89,39.82) | (-0.02,2.96,15.50) | 150000 | not closed/oriented |

### Geometric bodies and role candidates

6 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-m7-ultra/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-m7-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 MCHOSE M7 Ultra / island 0 | exterior scan surface | (-32.63,-61.89,0.00) | (32.63,61.89,39.82) | (-0.02,2.97,15.50) | 149638 | not closed/oriented |
| n0:m0:p0:i0:c5 MCHOSE M7 Ultra / island 5 | exterior scan surface | (18.69,-37.19,1.44) | (19.82,-35.51,2.25) | (19.24,-36.51,1.89) | 214 | 0.358 |
| n0:m0:p0:i0:c1 MCHOSE M7 Ultra / island 1 | exterior scan surface | (-18.89,31.37,1.57) | (-17.13,32.00,2.04) | (-18.07,31.63,1.79) | 136 | 0.142 |
| n0:m0:p0:i0:c4 MCHOSE M7 Ultra / island 4 | exterior scan surface | (19.72,-35.32,1.57) | (19.76,-35.24,1.67) | (19.73,-35.28,1.61) | 4 | 0.000 |
| n0:m0:p0:i0:c3 MCHOSE M7 Ultra / island 3 | exterior scan surface | (19.73,-34.97,1.46) | (19.79,-34.89,1.52) | (19.76,-34.93,1.49) | 4 | 0.000 |
| n0:m0:p0:i0:c2 MCHOSE M7 Ultra / island 2 | exterior scan surface | (-2.25,-2.05,2.31) | (-2.22,-1.87,2.34) | (-2.24,-1.95,2.32) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-m7-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-m7-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-m7-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-m7-ultra/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-m7-ultra/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
