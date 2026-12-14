Generated: 2026-12-13T04:51:37.995646+00:00

# G-Wolves Fenrir Asym 8K

- Slug: `fmm-scan-fenrir-asym-8k`; brand: **G-Wolves**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-fenrir-asym-8k); original file `fenrir-asym-8k.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `bc70d754118f902a7e295f36ddb74b0d70451ba674250100d63a232ec79ebfb8`. 146,341 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (76.182,61.893,27.412) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 G-Wolves Fenrir Asym 8K primitive0 | source mesh; contains 7 geometric islands | (-30.95,-38.09,0.00) | (30.95,38.09,27.41) | (1.94,0.10,10.46) | 146341 | not closed/oriented |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-fenrir-asym-8k/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-fenrir-asym-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 G-Wolves Fenrir Asym 8K / island 0 | exterior scan surface | (-30.95,-38.09,0.00) | (30.95,38.09,27.41) | (1.93,-0.13,10.56) | 144409 | not closed/oriented |
| n0:m0:p0:i0:c3 G-Wolves Fenrir Asym 8K / island 3 | exterior scan surface | (-1.16,8.44,1.26) | (7.17,25.91,7.03) | (3.02,16.40,3.16) | 1901 | not closed/oriented |
| n0:m0:p0:i0:c4 G-Wolves Fenrir Asym 8K / island 4 | exterior scan surface | (-28.07,-11.42,2.02) | (-26.62,-9.94,2.40) | (-27.53,-10.85,2.31) | 18 | not closed/oriented |
| n0:m0:p0:i0:c5 G-Wolves Fenrir Asym 8K / island 5 | exterior scan surface | (-9.08,-34.92,1.78) | (-8.27,-34.69,2.67) | (-8.71,-34.82,2.26) | 5 | not closed/oriented |
| n0:m0:p0:i0:c6 G-Wolves Fenrir Asym 8K / island 6 | exterior scan surface | (4.15,-36.36,2.66) | (4.45,-36.19,2.85) | (4.33,-36.29,2.74) | 5 | not closed/oriented |
| n0:m0:p0:i0:c1 G-Wolves Fenrir Asym 8K / island 1 | exterior scan surface | (24.96,27.17,9.87) | (25.01,27.35,10.12) | (24.99,27.25,10.03) | 2 | not closed/oriented |
| n0:m0:p0:i0:c2 G-Wolves Fenrir Asym 8K / island 2 | exterior scan surface | (-0.39,17.91,19.79) | (-0.32,17.92,19.88) | (-0.36,17.92,19.82) | 1 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-fenrir-asym-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-fenrir-asym-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-fenrir-asym-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-fenrir-asym-8k/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-fenrir-asym-8k/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
