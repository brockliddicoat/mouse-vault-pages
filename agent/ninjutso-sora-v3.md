Generated: 2026-11-13T22:18:18.110196+00:00

# Ninjutso Sora V3 · exterior scan

- Slug: `ninjutso-sora-v3`; brand: **Ninjutso**; category: **exterior scan**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=ninjutso-sora-v3); original file `ninjutso-sora-v3.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `bd5823373a409c905b40a9f679c7466de587795a90e54c3b29b5e77199d0766a`. 402,089 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (119.392,62.738,37.881) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.146236,-0.648241,-0.776325)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## EXTERIOR SCAN — read this first

Restored Ninjutso Sora V3 scan. This asset represents the outer shape, not an internally modeled assembly. It supports envelope, silhouette, outer-height and geometric centre-section comparisons. It cannot establish button hinge thickness, fixing screws, tensioners, PCB layout, wall thickness or shell ribbing. No Sora V2 scan is supplied under this name.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 node-0 primitive0 | source mesh; contains 2 geometric islands | (-31.37,-59.70,0.00) | (31.37,59.70,37.88) | (-0.05,1.58,13.93) | 402089 | not closed/oriented |

### Geometric bodies and role candidates

2 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](ninjutso-sora-v3/parts-1.md). Machine-readable: [parts-1.json](ninjutso-sora-v3/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 node-0 / island 0 | exterior scan surface | (-31.37,-59.70,0.00) | (31.37,59.70,37.88) | (-0.05,1.58,13.93) | 402085 | not closed/oriented |
| n0:m0:p0:i0:c1 node-0 / island 1 | exterior scan surface | (2.77,53.68,1.99) | (3.12,53.73,2.11) | (2.91,53.69,2.05) | 4 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](ninjutso-sora-v3/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](ninjutso-sora-v3/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](ninjutso-sora-v3/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).

## EXTERIOR SHAPE FOR TEXT-ONLY AGENTS

- [depth-exterior-top.json.gz](ninjutso-sora-v3/depth-exterior-top.json.gz): measured 96 × 64 outer-top height grid; integer tenths of a millimetre, -1 for no hit.
- [views.json.gz](ninjutso-sora-v3/views.json.gz): above and left silhouettes plus geometric centre lengthwise/crosswise sections. Read any listed continuation files.
- Underside-of-top-shell and PCB grids intentionally contain missing-data sentinels: those interior surfaces are not provided by this scan. Switch-centre and tensioner-screw sections are unavailable.
