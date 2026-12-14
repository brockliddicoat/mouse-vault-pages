Generated: 2026-11-13T07:48:11.240427+00:00

# Noir E1

- Slug: `noir-e1`; brand: **Noir**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=noir-e1); original file `noir-e1.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `c16ef7c163933d551e486ecd89e984d00c182bc8c4187c662b8e20afbd1dbb31`. 171,685 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (121.700,65.348,42.156) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(1.461468,-0.157880,5.840818)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 25,386 triangles and the lower shell has 23,903. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-noir-e1.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 31 geometric islands | (-32.67,-60.85,0.00) | (32.67,60.85,42.16) | (1.54,-6.13,15.05) | 171685 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.67,-60.85,0.00) | (32.67,60.85,42.16) | (1.54,-6.13,15.05) | 171685 | not closed/oriented |

### Geometric bodies and role candidates

31 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](noir-e1/parts-1.md). Machine-readable: [parts-1.json](noir-e1/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c25 shell 0 | bottom shell candidate | (-32.67,-59.56,0.30) | (32.67,60.85,42.16) | (0.70,0.59,13.83) | 49292 | not closed/oriented |
| n0:m0:p0:i0:c20 pcb_assembly 8 | pcb_assembly | (-20.22,-49.48,4.09) | (19.70,23.77,7.38) | (-0.35,-14.65,6.85) | 2828 | 1761.556 |
| n0:m0:p0:i0:c28 shell 2 | shell | (0.14,-60.85,13.62) | (26.73,14.53,41.52) | (13.76,-26.26,29.25) | 6322 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (-23.14,-49.82,0.00) | (22.62,-34.49,0.60) | (-0.26,-41.24,0.30) | 1182 | 346.546 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | skate candidate | (-23.47,33.15,0.00) | (22.94,53.57,0.60) | (-0.27,44.58,0.30) | 1642 | 228.349 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | skate candidate | (-6.65,-13.76,0.00) | (6.12,3.50,0.60) | (-0.26,-5.13,0.31) | 1312 | 56.091 |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (-27.74,-60.85,12.90) | (-0.66,14.53,39.62) | (-14.40,-25.41,25.95) | 6212 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (20.69,-32.82,4.04) | (29.15,14.59,33.15) | (24.13,-6.87,19.92) | 4670 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-12.79,-46.27,7.91) | (11.06,-21.33,32.86) | (-0.57,-33.80,20.39) | 6922 | 1007.298 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-8.25,-22.53,1.43) | (7.72,7.41,12.42) | (-0.26,-6.84,4.58) | 1360 | not closed/oriented |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-7.50,33.54,2.50) | (6.97,39.53,20.96) | (-0.26,36.26,9.56) | 4212 | 864.479 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-3.26,-25.33,22.00) | (20.69,20.08,22.80) | (12.44,-4.95,22.40) | 520 | 499.033 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-3.26,-46.82,7.37) | (2.73,-20.78,33.41) | (-0.27,-33.80,20.39) | 53948 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (7.15,-39.46,3.75) | (12.88,-28.18,24.13) | (9.92,-33.82,14.51) | 4070 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-6.85,-29.70,26.99) | (6.33,-5.37,41.44) | (-0.25,-17.99,36.51) | 3368 | 359.610 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-6.67,-15.31,4.34) | (6.15,-5.43,10.48) | (-0.27,-10.37,8.39) | 4386 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-12.94,-38.11,4.11) | (-7.15,-25.33,18.66) | (-10.04,-32.08,11.60) | 820 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-10.74,30.45,1.50) | (10.22,43.22,4.89) | (-0.26,36.62,2.14) | 1820 | 232.485 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (13.06,-40.70,4.11) | (18.85,-27.93,14.67) | (15.96,-34.44,10.30) | 804 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-19.37,-40.70,4.11) | (-13.58,-27.93,14.67) | (-16.48,-34.44,10.30) | 804 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (12.16,-2.28,20.70) | (21.39,10.49,28.58) | (17.36,4.13,25.60) | 508 | 488.214 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (12.16,-21.24,20.70) | (21.39,-8.47,28.58) | (17.36,-14.83,25.60) | 508 | 487.983 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-4.72,-50.48,3.39) | (4.20,-43.10,7.15) | (-0.18,-46.71,5.05) | 8022 | not closed/oriented |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-21.07,-7.97,0.20) | (-14.39,4.21,6.49) | (-17.73,-1.88,2.58) | 544 | 137.025 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-3.84,-21.91,33.11) | (3.28,-3.42,40.11) | (-0.28,-12.56,36.60) | 28 | 145.055 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (11.86,-33.42,0.50) | (18.55,-17.50,4.09) | (15.21,-23.62,1.85) | 872 | 75.716 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-19.07,-33.42,0.50) | (-12.39,-17.50,4.09) | (-15.73,-23.62,1.85) | 872 | 75.736 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-2.78,5.07,4.36) | (2.61,16.44,13.10) | (-0.26,11.14,9.86) | 2525 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-16.28,-7.32,5.19) | (-11.09,3.55,7.58) | (-13.53,-1.88,5.92) | 816 | 39.775 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-5.75,19.53,3.09) | (-1.76,23.51,8.08) | (-3.75,21.52,5.08) | 248 | 48.224 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (1.24,19.53,3.09) | (5.22,23.51,8.08) | (3.23,21.52,5.08) | 248 | 48.173 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c20`, source role `pcb_assembly`. Outline bounding size (x × y) **(39.920,73.252) mm**; bbox `((-20.224,-49.485,4.093),(19.696,23.767,7.384))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 8, bottom 8. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (9.716,-42.300,7.000) | 2.890 | 2.897 | round candidate |
| (-16.479,-39.307,7.000) | 1.196 | 1.196 | round candidate |
| (-16.479,-34.316,7.000) | 1.196 | 1.203 | round candidate |
| (-10.043,-26.731,7.000) | 1.196 | 1.203 | round candidate |
| (15.953,-34.316,7.000) | 1.196 | 1.203 | round candidate |
| (15.953,-39.307,7.000) | 1.196 | 1.196 | round candidate |
| (12.861,9.096,7.000) | 2.897 | 2.897 | round candidate |
| (3.231,21.520,7.000) | 2.095 | 2.095 | round candidate |
| (-3.755,21.520,7.000) | 2.095 | 2.095 | round candidate |
| (-13.386,9.096,7.000) | 2.890 | 2.897 | round candidate |
| (-18.226,-14.857,7.000) | 1.293 | 1.300 | round candidate |
| (17.702,-14.857,7.000) | 1.300 | 1.300 | round candidate |
| (15.953,-29.326,7.000) | 1.196 | 1.196 | round candidate |
| (8.420,-31.622,7.000) | 0.995 | 1.003 | round candidate |
| (8.420,-33.817,7.000) | 0.995 | 0.995 | round candidate |
| (8.419,-36.013,7.000) | 0.995 | 1.003 | round candidate |
| (10.589,-38.457,7.000) | 2.496 | 1.493 | round candidate |
| (10.589,-29.175,7.000) | 2.496 | 1.501 | round candidate |
| (-0.264,-6.622,7.000) | 8.780 | 25.450 | opening/slot |
| (-0.263,-33.818,7.000) | 12.970 | 13.965 | round candidate |
| (-10.043,-31.722,7.000) | 1.196 | 1.196 | round candidate |
| (-16.479,-29.326,7.000) | 1.196 | 1.196 | round candidate |
| (-10.043,-36.711,7.000) | 1.196 | 1.196 | round candidate |
| (-10.242,-42.300,7.000) | 2.897 | 2.897 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c1 unknown | top | (-12.788,-46.268) | (11.065,-21.331) | 24.952 |
| n0:m0:p0:i0:c5 unknown | bottom | (-8.249,-22.527) | (7.722,7.410) | 10.994 |
| n0:m0:p0:i0:c0 unknown | top | (-3.257,-46.818) | (2.730,-20.781) | 26.037 |
| n0:m0:p0:i0:c18 unknown | top | (-6.674,-15.306) | (6.147,-5.426) | 6.143 |
| n0:m0:p0:i0:c21 unknown | bottom | (11.859,-33.417) | (18.553,-17.498) | 3.595 |
| n0:m0:p0:i0:c22 unknown | bottom | (-19.073,-33.417) | (-12.387,-17.498) | 3.595 |
| n0:m0:p0:i0:c23 unknown | bottom | (-21.071,-7.967) | (-14.385,4.208) | 6.284 |
| n0:m0:p0:i0:c16 unknown | top | (-19.370,-40.704) | (-13.583,-27.927) | 10.563 |
| n0:m0:p0:i0:c17 unknown | top | (13.063,-40.704) | (18.850,-27.927) | 10.563 |
| n0:m0:p0:i0:c15 unknown | top | (-12.937,-38.112) | (-7.150,-25.335) | 14.552 |
| n0:m0:p0:i0:c27 unknown | bottom | (-4.721,-50.480) | (4.201,-43.096) | 3.751 |
| n0:m0:p0:i0:c9 unknown | top | (7.150,-39.456) | (12.885,-28.180) | 20.376 |
| n0:m0:p0:i0:c14 unknown | top | (-2.782,5.070) | (2.611,16.443) | 8.743 |
| n0:m0:p0:i0:c4 unknown | bottom | (-16.279,-7.321) | (-11.087,3.555) | 2.392 |
| n0:m0:p0:i0:c13 unknown | bottom | (-5.753,19.526) | (-1.764,23.515) | 4.992 |
| n0:m0:p0:i0:c12 unknown | bottom | (1.237,19.526) | (5.218,23.515) | 4.992 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](noir-e1/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](noir-e1/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](noir-e1/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](noir-e1/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
