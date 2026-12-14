Generated: 2026-11-13T07:48:11.240427+00:00

# Keychron G5 · official STEP assembly

- Slug: `official-keychron-g5-step-assembly`; brand: **Keychron**; category: **almost complete**.
- Source / credit: [Keychron official hardware design](https://github.com/Keychron/Keychron-Keyboards-Hardware-Design/tree/main/Mice/G5); original file `G5-20260729.stp`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `0adb565f5d06e3de920e82c051420241fbd41c8a76064c5162e41dd52786abec`. 1,689,787 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.324,62.573,38.637) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.000002,-19.318584,0.000004)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 541,668 triangles and the lower shell has 249,461. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/official-keychron-g5-step-assembly.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 official-keychron-g5-step-assembly primitive0 | source mesh; contains 33 geometric islands | (-31.29,-60.16,0.00) | (31.29,60.16,38.64) | (1.31,-4.18,13.05) | 1689787 | not closed/oriented |

### Geometric bodies and role candidates

33 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-keychron-g5-step-assembly/parts-1.md). Machine-readable: [parts-1.json](official-keychron-g5-step-assembly/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c29 shell 0 | bottom shell candidate | (-31.29,-58.93,0.70) | (31.29,60.16,38.64) | (0.12,1.42,12.26) | 791133 | not closed/oriented |
| n0:m0:p0:i0:c31 shell 2 | shell | (0.40,-60.16,10.22) | (28.13,17.72,37.66) | (13.53,-23.39,25.50) | 161734 | not closed/oriented |
| n0:m0:p0:i0:c30 shell 24 | shell | (-28.13,-60.16,10.22) | (-0.40,17.72,37.66) | (-13.23,-24.68,25.46) | 159064 | not closed/oriented |
| n0:m0:p0:i0:c10 official-keychron-g5-step-assembly / island 10 | skate candidate | (-17.56,9.62,0.85) | (17.56,46.62,1.00) | (0.00,29.08,0.93) | 1024 | 142.431 |
| n0:m0:p0:i0:c13 official-keychron-g5-step-assembly / island 13 | skate candidate | (4.44,18.31,0.00) | (26.67,54.32,0.70) | (18.41,38.00,0.36) | 9264 | 188.427 |
| n0:m0:p0:i0:c14 official-keychron-g5-step-assembly / island 14 | skate candidate | (-26.67,18.31,0.00) | (-4.44,54.32,0.70) | (-18.41,38.00,0.36) | 9254 | 188.418 |
| n0:m0:p0:i0:c12 official-keychron-g5-step-assembly / island 12 | skate candidate | (6.07,-46.44,0.00) | (23.17,-22.47,0.70) | (16.75,-36.05,0.36) | 8154 | 134.612 |
| n0:m0:p0:i0:c11 official-keychron-g5-step-assembly / island 11 | skate candidate | (-23.17,-46.44,0.00) | (-6.07,-22.47,0.70) | (-16.75,-36.05,0.36) | 7966 | 134.609 |
| n0:m0:p0:i0:c28 official-keychron-g5-step-assembly / island 28 | unknown | (-22.87,-49.48,5.11) | (23.95,10.46,8.21) | (1.17,-17.54,6.90) | 11640 | 1279.938 |
| n0:m0:p0:i0:c32 official-keychron-g5-step-assembly / island 32 | unknown | (23.15,-21.02,5.98) | (30.34,17.30,27.26) | (25.95,-3.78,17.87) | 107406 | not closed/oriented |
| n0:m0:p0:i0:c17 official-keychron-g5-step-assembly / island 17 | unknown | (-10.00,15.32,2.40) | (10.00,47.32,8.40) | (0.00,31.32,5.40) | 12 | 3840.000 |
| n0:m0:p0:i0:c21 official-keychron-g5-step-assembly / island 21 | unknown | (-11.50,-45.87,7.46) | (11.00,-24.37,28.96) | (-0.34,-35.12,18.21) | 20730 | 713.947 |
| n0:m0:p0:i0:c9 official-keychron-g5-step-assembly / island 9 | unknown | (13.55,-27.75,17.25) | (26.65,24.75,24.10) | (20.05,0.12,20.22) | 23332 | 581.474 |
| n0:m0:p0:i0:c20 official-keychron-g5-step-assembly / island 20 | unknown | (-2.95,-46.12,7.21) | (2.95,-24.12,29.21) | (0.01,-35.12,18.21) | 41978 | 444.749 |
| n0:m0:p0:i0:c25 official-keychron-g5-step-assembly / island 25 | unknown | (6.75,-41.11,3.60) | (13.55,-29.13,22.31) | (10.44,-35.12,14.33) | 9128 | not closed/oriented |
| n0:m0:p0:i0:c22 official-keychron-g5-step-assembly / island 22 | unknown | (-4.12,-11.42,1.66) | (4.12,4.89,10.86) | (-0.00,-2.98,5.20) | 55966 | not closed/oriented |
| n0:m0:p0:i0:c15 official-keychron-g5-step-assembly / island 15 | unknown | (-22.75,29.77,5.15) | (22.75,35.27,9.10) | (0.00,32.52,7.70) | 31776 | 155.466 |
| n0:m0:p0:i0:c19 official-keychron-g5-step-assembly / island 19 | unknown | (-13.00,-39.63,5.21) | (-7.20,-26.83,16.56) | (-10.10,-33.24,12.66) | 2604 | 428.755 |
| n0:m0:p0:i0:c26 official-keychron-g5-step-assembly / island 26 | unknown | (-19.80,-44.63,3.21) | (-14.00,-31.83,14.56) | (-16.90,-38.24,10.66) | 2604 | 428.755 |
| n0:m0:p0:i0:c27 official-keychron-g5-step-assembly / island 27 | unknown | (14.00,-44.63,3.21) | (19.80,-31.83,14.56) | (16.90,-38.24,10.66) | 2604 | 428.755 |
| n0:m0:p0:i0:c24 official-keychron-g5-step-assembly / island 24 | unknown | (-4.48,-50.18,3.35) | (4.48,-42.54,7.61) | (-0.00,-45.84,4.99) | 7016 | 116.225 |
| n0:m0:p0:i0:c23 official-keychron-g5-step-assembly / island 23 | unknown | (-5.45,-11.22,4.80) | (5.45,3.87,9.31) | (0.06,-3.80,8.82) | 6668 | 33.668 |
| n0:m0:p0:i0:c16 official-keychron-g5-step-assembly / island 16 | unknown | (-5.10,-23.59,0.55) | (4.80,-18.29,6.71) | (-0.15,-20.94,3.37) | 25296 | 110.244 |
| n0:m0:p0:i0:c18 official-keychron-g5-step-assembly / island 18 | unknown | (-12.95,-39.58,7.26) | (-7.25,-26.88,9.21) | (-10.10,-33.23,8.24) | 1536 | 136.568 |
| n0:m0:p0:i0:c8 official-keychron-g5-step-assembly / island 8 | unknown | (-14.35,2.06,27.90) | (-10.65,5.76,32.50) | (-12.50,3.91,29.26) | 21322 | 12.012 |
| n0:m0:p0:i0:c7 official-keychron-g5-step-assembly / island 7 | unknown | (10.65,2.06,27.90) | (14.35,5.76,32.50) | (12.50,3.91,29.26) | 21322 | 12.012 |
| n0:m0:p0:i0:c6 official-keychron-g5-step-assembly / island 6 | unknown | (14.47,-26.82,18.00) | (18.17,-23.12,22.60) | (16.32,-24.97,19.36) | 21322 | 12.012 |
| n0:m0:p0:i0:c4 official-keychron-g5-step-assembly / island 4 | unknown | (-21.85,30.67,3.15) | (-18.15,34.37,7.75) | (-20.00,32.52,6.39) | 21322 | 12.012 |
| n0:m0:p0:i0:c5 official-keychron-g5-step-assembly / island 5 | unknown | (22.30,20.19,18.00) | (25.99,23.89,22.60) | (24.15,22.04,19.36) | 21322 | 12.012 |
| n0:m0:p0:i0:c3 official-keychron-g5-step-assembly / island 3 | unknown | (18.15,30.67,3.15) | (21.85,34.37,7.75) | (20.00,32.52,6.39) | 21322 | 12.012 |
| n0:m0:p0:i0:c2 official-keychron-g5-step-assembly / island 2 | unknown | (-21.85,4.40,3.21) | (-18.15,8.10,7.81) | (-20.00,6.25,6.45) | 21322 | 12.012 |
| n0:m0:p0:i0:c0 official-keychron-g5-step-assembly / island 0 | unknown | (8.41,-27.67,3.21) | (12.11,-23.97,7.81) | (10.26,-25.82,6.45) | 21322 | 12.012 |
| n0:m0:p0:i0:c1 official-keychron-g5-step-assembly / island 1 | unknown | (18.15,4.40,3.21) | (21.85,8.10,7.81) | (20.00,6.25,6.45) | 21322 | 12.012 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-keychron-g5-step-assembly/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-keychron-g5-step-assembly/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-keychron-g5-step-assembly/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
