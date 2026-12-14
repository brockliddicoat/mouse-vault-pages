Generated: 2026-12-13T04:51:37.995646+00:00

# Pulsar BUZZ-X Medium

- Slug: `fmm-scan-buzz-x-medium`; brand: **Pulsar**; category: **exterior scan**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/pulsar-buzz-x-medium); original file `buzz-x-medium.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `728f43ada1d02df213e8a85e223a3a3e62cbca66558bfd839895762b15bd174b`. 150,000 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (124.394,65.245,40.881) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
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
| node0:  / mesh0 Pulsar BUZZ-X Medium primitive0 | source mesh; contains 7 geometric islands | (-32.62,-62.20,0.00) | (32.62,62.20,40.88) | (-0.01,-0.51,16.79) | 150000 | 201563.340 |

### Geometric bodies and role candidates

7 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-buzz-x-medium/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-buzz-x-medium/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 Pulsar BUZZ-X Medium / island 0 | exterior scan surface | (-32.62,-62.20,0.00) | (32.62,62.20,40.88) | (-0.01,-0.50,16.79) | 149046 | 201568.574 |
| n0:m0:p0:i0:c4 Pulsar BUZZ-X Medium / island 4 | exterior scan surface | (21.73,49.48,11.48) | (24.19,55.82,13.67) | (22.82,52.86,12.79) | 914 | 5.225 |
| n0:m0:p0:i0:c5 Pulsar BUZZ-X Medium / island 5 | exterior scan surface | (25.01,53.28,13.49) | (25.38,53.74,13.75) | (25.14,53.49,13.61) | 24 | 0.009 |
| n0:m0:p0:i0:c2 Pulsar BUZZ-X Medium / island 2 | exterior scan surface | (-6.84,61.14,14.54) | (-6.74,61.20,14.64) | (-6.81,61.16,14.59) | 4 | 0.000 |
| n0:m0:p0:i0:c6 Pulsar BUZZ-X Medium / island 6 | exterior scan surface | (25.84,52.89,13.71) | (26.00,52.95,13.78) | (25.94,52.92,13.74) | 4 | 0.000 |
| n0:m0:p0:i0:c3 Pulsar BUZZ-X Medium / island 3 | exterior scan surface | (-6.63,61.16,14.67) | (-6.55,61.20,14.72) | (-6.59,61.18,14.70) | 4 | 0.000 |
| n0:m0:p0:i0:c1 Pulsar BUZZ-X Medium / island 1 | exterior scan surface | (-30.03,18.10,18.11) | (-29.97,18.21,18.23) | (-30.01,18.15,18.15) | 4 | 0.000 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-buzz-x-medium/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-buzz-x-medium/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-buzz-x-medium/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](fmm-scan-buzz-x-medium/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](fmm-scan-buzz-x-medium/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
