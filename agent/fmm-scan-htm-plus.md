Generated: 2026-12-13T04:51:37.995646+00:00

# G-Wolves HTM Plus 8K · Original scan

- Slug: `fmm-scan-htm-plus`; brand: **G-Wolves**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-htm-plus-8k); original file `htm-plus.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `36d176a629bd52584360742c8135eb8d042dbae4b8b4ef54a234c340d708f5de`. 179,216 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (127.079,63.859,38.722) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 G-Wolves HTM Plus 8K · Original scan primitive0 | source mesh; contains 7 geometric islands | (-31.93,-63.54,0.00) | (31.93,63.54,38.72) | (0.00,2.09,14.96) | 179216 | not closed/oriented |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-htm-plus/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-htm-plus/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 G-Wolves HTM Plus 8K · Original scan / island 0 | exterior scan surface | (-31.93,-63.54,0.00) | (31.93,63.54,38.72) | (0.03,1.74,15.05) | 176641 | not closed/oriented |
| n0:m0:p0:i0:c3 G-Wolves HTM Plus 8K · Original scan / island 3 | exterior scan surface | (-3.98,25.76,4.15) | (4.10,44.95,9.65) | (0.13,35.03,5.91) | 1477 | not closed/oriented |
| n0:m0:p0:i0:c5 G-Wolves HTM Plus 8K · Original scan / island 5 | exterior scan surface | (-23.77,57.24,9.06) | (-5.25,62.79,9.83) | (-14.90,60.38,9.48) | 905 | not closed/oriented |
| n0:m0:p0:i0:c1 G-Wolves HTM Plus 8K · Original scan / island 1 | exterior scan surface | (-16.35,-44.84,2.65) | (-15.46,-43.56,3.26) | (-15.94,-44.35,2.96) | 86 | 0.133 |
| n0:m0:p0:i0:c2 G-Wolves HTM Plus 8K · Original scan / island 2 | exterior scan surface | (-15.61,-43.52,2.91) | (-15.01,-42.63,3.35) | (-15.34,-42.99,3.14) | 62 | 0.061 |
| n0:m0:p0:i0:c4 G-Wolves HTM Plus 8K · Original scan / island 4 | exterior scan surface | (24.42,55.94,9.94) | (25.25,56.47,10.30) | (24.91,56.18,10.12) | 36 | 0.037 |
| n0:m0:p0:i0:c6 G-Wolves HTM Plus 8K · Original scan / island 6 | exterior scan surface | (-4.65,30.76,26.52) | (-4.34,31.28,27.06) | (-4.50,31.02,26.79) | 9 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-htm-plus/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-htm-plus/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-htm-plus/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-htm-plus/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-htm-plus/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
