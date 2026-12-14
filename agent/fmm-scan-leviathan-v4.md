Generated: 2026-12-13T04:51:37.995646+00:00

# RAWM Leviathan V4

- Slug: `fmm-scan-leviathan-v4`; brand: **RAWM**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/rawm-leviathan-v4); original file `leviathan-v4_color.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `bfc28a725f04b9e629bc5fcb3cae7cb7e3d727ee0dd77be8b2472009fb1874bb`. 202,704 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (126.608,63.957,40.393) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 RAWM Leviathan V4 primitive0 | source mesh; contains 7 geometric islands | (-31.98,-63.30,0.00) | (31.98,63.30,40.39) | (-0.04,1.05,15.26) | 202704 | not closed/oriented |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-leviathan-v4/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-leviathan-v4/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 RAWM Leviathan V4 / island 0 | exterior scan surface | (-31.98,-63.30,0.00) | (31.98,63.30,40.39) | (-0.04,1.05,15.26) | 202668 | not closed/oriented |
| n0:m0:p0:i0:c3 RAWM Leviathan V4 / island 3 | exterior scan surface | (-0.45,23.96,34.44) | (-0.31,24.15,34.56) | (-0.40,24.06,34.50) | 21 | not closed/oriented |
| n0:m0:p0:i0:c4 RAWM Leviathan V4 / island 4 | exterior scan surface | (-0.40,25.36,34.16) | (-0.34,25.37,34.25) | (-0.36,25.37,34.21) | 5 | not closed/oriented |
| n0:m0:p0:i0:c2 RAWM Leviathan V4 / island 2 | exterior scan surface | (0.49,50.61,23.24) | (0.52,50.63,23.29) | (0.50,50.62,23.26) | 1 | not closed/oriented |
| n0:m0:p0:i0:c5 RAWM Leviathan V4 / island 5 | exterior scan surface | (-0.31,25.43,34.21) | (-0.28,25.54,34.22) | (-0.29,25.49,34.22) | 3 | not closed/oriented |
| n0:m0:p0:i0:c6 RAWM Leviathan V4 / island 6 | exterior scan surface | (-0.35,27.71,33.55) | (-0.34,27.77,33.58) | (-0.34,27.74,33.57) | 1 | not closed/oriented |
| n0:m0:p0:i0:c1 RAWM Leviathan V4 / island 1 | exterior scan surface | (0.59,61.60,16.49) | (0.59,61.60,16.49) | (0.00,0.00,0.00) | 5 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-leviathan-v4/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-leviathan-v4/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-leviathan-v4/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-leviathan-v4/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-leviathan-v4/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
