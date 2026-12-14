Generated: 2026-12-13T04:51:37.995646+00:00

# Logitech G303

- Slug: `fmm-scan-g303`; brand: **Logitech**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/logitech-g303); original file `g303.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `aaa9015afd84f83756491ab27673acdb16dac274a64ea3785f1695e9796fe3c6`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (114.434,65.172,38.612) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN

FindMyMouse exterior scan for shape, profile and size comparisons. The scan supports silhouette, outer height and centre section comparisons. Internal construction and wall thickness are unavailable.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 Logitech G303 primitive0 | source mesh; contains 6 geometric islands | (-32.59,-57.22,0.00) | (32.59,57.22,38.61) | (0.15,0.17,16.08) | 150000 | not closed/oriented |

### Geometric bodies and role candidates

6 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-g303/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-g303/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Logitech G303 / island 0 | exterior scan surface | (-32.59,-57.22,0.00) | (32.59,57.22,38.61) | (0.15,0.17,16.08) | 149968 | not closed/oriented |
| n0:m0:p0:i0:c3 Logitech G303 / island 3 | exterior scan surface | (-26.89,23.76,22.74) | (-26.70,24.09,22.94) | (-26.81,23.90,22.86) | 16 | 0.002 |
| n0:m0:p0:i0:c5 Logitech G303 / island 5 | exterior scan surface | (-23.55,42.63,15.67) | (-23.43,42.76,15.82) | (-23.52,42.70,15.73) | 4 | 0.000 |
| n0:m0:p0:i0:c2 Logitech G303 / island 2 | exterior scan surface | (2.37,-0.18,0.72) | (2.41,-0.08,0.79) | (2.39,-0.13,0.75) | 4 | 0.000 |
| n0:m0:p0:i0:c4 Logitech G303 / island 4 | exterior scan surface | (-26.51,28.13,21.50) | (-26.45,28.19,21.58) | (-26.49,28.16,21.54) | 4 | 0.000 |
| n0:m0:p0:i0:c1 Logitech G303 / island 1 | exterior scan surface | (2.43,-2.16,1.02) | (2.48,-2.10,1.07) | (2.46,-2.12,1.04) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-g303/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-g303/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-g303/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-g303/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-g303/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
