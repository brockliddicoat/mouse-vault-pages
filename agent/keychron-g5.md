Generated: 2026-11-13T07:48:11.240427+00:00

# Keychron G5

- Slug: `keychron-g5`; brand: **Keychron**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=keychron-g5); original file `keychron-g5.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `60f5a4d92a828c2960c15faf1190d6329463b3ddf1217369b4c6de1f0dc376da`. 203,880 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.319,62.528,38.637) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(0.994674,-0.006916,7.839632)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 89,092 triangles and the lower shell has 40,646. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-keychron-g5.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 32 geometric islands | (-31.26,-60.16,0.00) | (31.26,60.16,38.64) | (1.12,-5.23,13.21) | 203880 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.26,-60.16,0.00) | (31.26,60.16,38.64) | (1.12,-5.23,13.21) | 203880 | not closed/oriented |

### Geometric bodies and role candidates

32 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](keychron-g5/parts-1.md). Machine-readable: [parts-1.json](keychron-g5/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c28 shell 0 | bottom shell candidate | (-31.26,-58.93,0.70) | (31.26,60.16,38.64) | (0.12,1.42,12.26) | 129768 | not closed/oriented |
| n0:m0:p0:i0:c30 shell 2 | shell | (0.40,-60.16,10.22) | (28.13,17.72,37.66) | (13.53,-23.39,25.49) | 8435 | not closed/oriented |
| n0:m0:p0:i0:c29 shell 23 | shell | (-28.13,-60.16,10.22) | (-0.40,17.72,37.66) | (-13.15,-24.92,25.40) | 8155 | not closed/oriented |
| n0:m0:p0:i0:c27 pcb_assembly 5 | pcb_assembly | (-22.87,-49.47,5.11) | (23.95,10.46,8.21) | (1.18,-17.54,6.90) | 2716 | 1284.772 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | skate candidate | (-17.56,9.62,0.85) | (17.56,46.62,1.00) | (-0.00,29.07,0.93) | 168 | 139.278 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | skate candidate | (4.44,18.31,0.00) | (26.65,54.31,0.70) | (18.41,37.99,0.36) | 694 | 185.646 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | skate candidate | (-26.66,18.31,0.00) | (-4.44,54.31,0.70) | (-18.41,38.00,0.36) | 674 | 185.685 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | skate candidate | (-23.18,-46.44,0.00) | (-6.09,-22.48,0.70) | (-16.76,-36.04,0.36) | 528 | 132.637 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | skate candidate | (6.09,-46.44,0.00) | (23.16,-22.48,0.70) | (16.75,-36.05,0.36) | 522 | 132.436 |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (23.14,-21.02,5.99) | (30.33,17.30,27.25) | (25.94,-3.78,17.87) | 7946 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-11.50,-45.83,7.46) | (11.00,-24.41,28.96) | (-0.15,-35.12,18.21) | 2279 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-2.95,-46.12,7.21) | (2.95,-24.12,29.21) | (-0.01,-35.12,18.21) | 4464 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (6.75,-41.11,3.60) | (13.55,-29.14,22.29) | (10.44,-35.12,14.33) | 2380 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-4.12,-11.42,1.66) | (4.12,4.89,10.86) | (-0.00,-2.98,5.20) | 6330 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-22.75,29.78,5.15) | (22.75,35.26,9.10) | (-0.00,32.52,7.70) | 3198 | 154.965 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (14.00,-44.63,3.21) | (19.80,-31.83,14.56) | (16.90,-38.24,10.66) | 604 | 429.061 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-13.00,-39.63,5.21) | (-7.20,-26.82,16.56) | (-10.10,-33.24,12.65) | 604 | 428.982 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-19.80,-44.63,3.21) | (-14.00,-31.83,14.56) | (-16.90,-38.24,10.66) | 604 | 429.010 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-4.48,-50.17,3.35) | (4.48,-42.54,7.62) | (-0.00,-45.84,4.99) | 1604 | 116.428 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-5.10,-23.59,0.56) | (4.80,-18.29,6.71) | (-0.15,-20.94,3.57) | 1730 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-12.95,-39.57,7.26) | (-7.25,-26.88,9.21) | (-10.10,-33.22,8.24) | 336 | 136.298 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (17.90,-0.25,17.25) | (23.14,8.35,24.10) | (20.99,4.06,21.54) | 720 | 135.851 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (17.90,-17.25,17.25) | (23.14,-8.65,24.10) | (20.99,-12.94,21.54) | 720 | 135.828 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (22.31,20.19,18.00) | (25.98,23.89,22.60) | (24.15,22.04,19.29) | 2077 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-21.83,30.67,3.15) | (-18.16,34.37,7.75) | (-20.00,32.52,6.39) | 2078 | 11.911 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (14.48,-26.82,18.00) | (18.15,-23.12,22.60) | (16.32,-24.97,19.36) | 2078 | 11.920 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (10.65,2.07,27.90) | (14.35,5.75,32.50) | (12.50,3.91,29.26) | 2078 | 11.925 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (18.16,30.67,3.15) | (21.83,34.37,7.75) | (20.00,32.52,6.39) | 2078 | 11.911 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-14.35,2.07,27.90) | (-10.65,5.75,32.50) | (-12.50,3.91,29.26) | 2078 | 11.921 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (8.42,-27.66,3.21) | (12.10,-23.97,7.81) | (10.26,-25.81,6.44) | 2078 | 11.865 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-21.83,4.40,3.21) | (-18.16,8.10,7.81) | (-20.00,6.25,6.44) | 2078 | 11.863 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (18.16,4.40,3.21) | (21.83,8.10,7.81) | (20.00,6.25,6.44) | 2078 | 11.861 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c27`, source role `pcb_assembly`. Outline bounding size (x × y) **(46.819,59.935) mm**; bbox `((-22.870,-49.474,5.112),(23.949,10.462,8.211))` mm.
- Substrate thickness: **0.600 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 7, bottom 6. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (16.899,-38.225,6.900) | 1.102 | 1.094 | round candidate |
| (16.899,-43.305,6.900) | 1.102 | 1.087 | round candidate |
| (10.945,-39.792,6.900) | 2.299 | 2.284 | round candidate |
| (16.899,-33.145,6.900) | 1.102 | 1.094 | round candidate |
| (10.259,-25.815,6.900) | 3.400 | 3.371 | round candidate |
| (10.945,-30.557,6.900) | 2.299 | 2.284 | round candidate |
| (0.000,-35.175,6.900) | 13.396 | 12.999 | round candidate |
| (-16.901,-38.225,6.900) | 1.102 | 1.094 | round candidate |
| (-16.901,-43.305,6.900) | 1.102 | 1.087 | round candidate |
| (-16.901,-33.145,6.900) | 1.102 | 1.094 | round candidate |
| (-10.101,-28.144,6.900) | 1.102 | 1.094 | round candidate |
| (-10.101,-31.321,6.900) | 1.102 | 1.094 | round candidate |
| (-10.101,-33.224,6.900) | 1.102 | 1.094 | round candidate |
| (-10.101,-36.421,6.900) | 1.102 | 1.094 | round candidate |
| (-10.101,-38.304,6.900) | 1.102 | 1.087 | round candidate |
| (-20.001,6.249,6.900) | 3.400 | 3.378 | round candidate |
| (19.999,6.249,6.900) | 3.400 | 3.378 | round candidate |
| (0.004,-3.459,6.900) | 8.600 | 17.927 | opening/slot |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c21 unknown | top | (-11.501,-45.831) | (11.002,-24.408) | 21.496 |
| n0:m0:p0:i0:c22 unknown | bottom | (-4.120,-11.424) | (4.120,4.895) | 9.202 |
| n0:m0:p0:i0:c20 unknown | top | (-2.952,-46.125) | (2.952,-24.122) | 21.996 |
| n0:m0:p0:i0:c24 unknown | top | (6.749,-41.109) | (13.550,-29.138) | 18.691 |
| n0:m0:p0:i0:c26 unknown | top | (13.998,-44.627) | (19.800,-31.826) | 11.354 |
| n0:m0:p0:i0:c19 unknown | top | (-12.999,-39.625) | (-7.197,-26.824) | 11.354 |
| n0:m0:p0:i0:c25 unknown | top | (-19.800,-44.627) | (-13.998,-31.826) | 11.354 |
| n0:m0:p0:i0:c18 unknown | top | (-12.948,-39.574) | (-7.249,-26.876) | 1.946 |
| n0:m0:p0:i0:c23 unknown | bottom | (-4.480,-50.171) | (4.480,-42.541) | 4.267 |
| n0:m0:p0:i0:c17 unknown | bottom | (-5.104,-23.586) | (4.803,-18.291) | 6.154 |
| n0:m0:p0:i0:c1 unknown | bottom | (18.162,4.395) | (21.834,8.097) | 4.597 |
| n0:m0:p0:i0:c2 unknown | bottom | (-21.834,4.395) | (-18.162,8.097) | 4.597 |
| n0:m0:p0:i0:c0 unknown | bottom | (8.424,-27.662) | (12.096,-23.968) | 4.597 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](keychron-g5/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](keychron-g5/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](keychron-g5/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](keychron-g5/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
