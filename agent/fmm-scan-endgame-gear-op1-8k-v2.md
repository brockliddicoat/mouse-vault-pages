Generated: 2026-12-13T04:51:37.995646+00:00

# Endgame Gear OP1 8k V2

- Slug: `fmm-scan-endgame-gear-op1-8k-v2`; brand: **Endgame Gear**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/endgame-gear-op1-8k-v2); original file `endgame-gear-op1-8k-v2.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `438f46c03c00948d696c0e9992ab8c1f62f8221ae389178a4704dc17db169b57`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (117.992,60.536,37.326) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Endgame Gear OP1 8k V2 primitive0 | source mesh; contains 4 geometric islands | (-30.27,-59.00,0.00) | (30.27,59.00,37.33) | (-0.01,-1.30,14.69) | 150000 | 152399.259 |

### Geometric bodies and role candidates

4 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-endgame-gear-op1-8k-v2/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-endgame-gear-op1-8k-v2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Endgame Gear OP1 8k V2 / island 0 | exterior scan surface | (-30.27,-59.00,0.00) | (30.27,59.00,37.33) | (-0.01,-1.30,14.69) | 149986 | 152399.260 |
| n0:m0:p0:i0:c1 Endgame Gear OP1 8k V2 / island 1 | exterior scan surface | (-21.40,40.77,1.63) | (-21.16,40.86,1.68) | (-21.27,40.81,1.66) | 6 | 0.000 |
| n0:m0:p0:i0:c3 Endgame Gear OP1 8k V2 / island 3 | exterior scan surface | (-27.20,-13.81,21.48) | (-27.16,-13.72,21.54) | (-27.17,-13.76,21.51) | 4 | 0.000 |
| n0:m0:p0:i0:c2 Endgame Gear OP1 8k V2 / island 2 | exterior scan surface | (0.10,24.99,28.08) | (0.13,25.05,28.11) | (0.12,25.02,28.09) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-endgame-gear-op1-8k-v2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-endgame-gear-op1-8k-v2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-endgame-gear-op1-8k-v2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-endgame-gear-op1-8k-v2/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-endgame-gear-op1-8k-v2/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
