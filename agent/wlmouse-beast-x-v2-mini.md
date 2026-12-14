Generated: 2026-11-13T07:48:11.240427+00:00

# WLMOUSE Beast X V2 Mini

- Slug: `wlmouse-beast-x-v2-mini`; brand: **WLMOUSE**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=wlmouse-beast-x-v2-mini); original file `wlmouse-beast-x-v2-mini.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `91be1b1ce9aa76f08d79fac18d5060a55d2cbb4577a3345de9cbe2071fbe9072`. 411,873 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (115.332,58.106,34.987) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(1.046460,-0.173193,-0.019309)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 114,501 triangles and the lower shell has 138,040. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-wlmouse-beast-x-v2-mini.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 42 geometric islands | (-29.05,-57.67,0.00) | (29.05,57.67,34.99) | (-1.04,3.30,11.36) | 411873 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-29.05,-57.67,0.00) | (29.05,57.67,34.99) | (-1.04,3.30,11.36) | 411873 | not closed/oriented |

### Geometric bodies and role candidates

42 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](wlmouse-beast-x-v2-mini/parts-1.md). Machine-readable: [parts-1.json](wlmouse-beast-x-v2-mini/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c35 shell 0 | bottom shell candidate | (-29.05,-57.67,0.15) | (29.05,57.28,34.99) | (-0.12,-0.02,9.88) | 252920 | not closed/oriented |
| n0:m0:p0:i0:c36 shell 1 | top shell candidate | (-28.38,-35.02,8.75) | (28.38,57.67,34.85) | (-0.00,17.35,22.75) | 33091 | not closed/oriented |
| n0:m0:p0:i0:c29 pcb_assembly 19 | pcb_assembly | (-10.83,20.64,5.43) | (12.00,43.19,27.98) | (0.45,31.92,16.70) | 15086 | 608.130 |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | wheel candidate | (-2.80,20.43,5.22) | (2.80,43.40,28.18) | (-0.00,31.92,16.70) | 17100 | not closed/oriented |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-19.21,-51.15,1.15) | (19.21,12.91,11.15) | (-0.00,-19.43,8.34) | 5484 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-19.50,-11.89,5.90) | (19.50,47.61,10.15) | (0.28,14.03,6.57) | 4900 | 1704.647 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-10.00,-49.39,1.15) | (10.85,-7.38,8.15) | (0.05,-34.23,3.68) | 1510 | 3026.614 |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-28.19,-12.30,3.70) | (-21.31,24.61,25.21) | (-23.98,5.90,14.28) | 13092 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-7.50,-46.88,6.15) | (7.50,-21.88,8.15) | (-0.00,-34.38,7.15) | 12 | 749.405 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-5.46,-4.40,4.10) | (5.45,11.80,9.11) | (-0.00,3.48,7.59) | 9210 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-4.13,-5.18,0.96) | (4.12,11.13,10.16) | (0.00,2.69,4.50) | 9280 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (-12.64,26.32,3.90) | (-7.59,37.51,20.50) | (-9.59,31.91,12.48) | 8607 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-18.21,-7.67,7.60) | (-14.81,22.13,23.65) | (-17.79,7.39,18.82) | 994 | 177.274 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-4.50,40.62,2.70) | (4.50,48.42,6.95) | (0.00,44.68,4.34) | 15505 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (13.60,28.51,3.20) | (19.40,41.31,14.15) | (16.50,34.93,9.92) | 376 | 490.427 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-19.40,28.51,3.20) | (-13.60,41.31,14.15) | (-16.50,34.93,9.92) | 376 | 490.430 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-12.50,41.66,4.70) | (12.50,45.66,10.50) | (1.01,44.25,9.45) | 444 | 48.477 |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-3.56,12.22,0.00) | (4.05,23.42,5.90) | (0.41,17.75,2.96) | 4541 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (6.90,28.82,3.50) | (13.10,35.02,15.20) | (10.00,31.92,10.03) | 480 | 249.442 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-21.81,8.73,15.25) | (-17.61,19.73,19.75) | (-19.74,14.22,17.49) | 324 | 125.850 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-21.81,-5.27,18.65) | (-17.61,5.73,23.15) | (-19.74,0.22,20.88) | 324 | 125.755 |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (-3.92,-29.77,24.75) | (3.92,-20.78,25.15) | (-0.00,-24.17,24.95) | 1222 | 17.028 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-3.17,14.32,4.55) | (2.25,22.81,6.45) | (-0.70,18.57,5.30) | 728 | 30.441 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (15.25,-8.13,4.30) | (18.75,-4.64,8.30) | (17.00,-6.38,7.21) | 1843 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-18.01,4.71,14.65) | (-14.51,8.20,18.65) | (-16.26,6.46,15.74) | 1662 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-18.75,-8.13,4.30) | (-15.25,-4.64,8.30) | (-17.00,-6.38,7.21) | 1845 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-12.75,38.67,3.20) | (-9.25,42.16,7.20) | (-11.00,40.42,6.11) | 1665 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (9.25,38.67,3.20) | (12.75,42.16,7.20) | (11.00,40.42,6.11) | 1664 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (5.23,-20.76,23.15) | (8.23,-17.76,27.65) | (6.73,-19.27,24.66) | 1695 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-8.23,-20.76,23.15) | (-5.23,-17.76,27.65) | (-6.73,-19.27,24.66) | 1692 | not closed/oriented |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (-16.50,-42.09,6.45) | (-13.50,-39.08,10.95) | (-15.00,-40.58,7.96) | 1842 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (13.50,-42.09,6.45) | (16.50,-39.08,10.95) | (15.00,-40.58,7.96) | 1847 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (14.50,35.41,14.15) | (18.50,38.41,14.75) | (16.50,36.91,14.45) | 204 | 7.129 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-18.50,35.41,14.15) | (-14.50,38.41,14.75) | (-16.50,36.91,14.45) | 204 | 7.129 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (15.25,32.62,15.25) | (17.75,36.62,15.85) | (16.50,34.62,15.55) | 12 | 6.050 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-17.75,32.62,15.25) | (-15.25,36.62,15.85) | (-16.50,34.62,15.55) | 12 | 6.050 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (7.20,30.17,18.20) | (8.70,33.67,18.80) | (7.95,31.92,18.50) | 12 | 3.176 |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (27.62,32.96,8.65) | (28.25,35.16,11.41) | (27.91,33.62,10.18) | 42 | not closed/oriented |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (-18.27,-40.30,16.12) | (-18.11,-40.24,16.22) | (-18.19,-40.27,16.17) | 1 | not closed/oriented |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (-20.40,-9.31,29.10) | (-20.32,-9.22,29.17) | (-20.36,-9.26,29.13) | 23 | not closed/oriented |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (26.72,-12.78,4.12) | (26.74,-12.70,4.48) | (26.73,-12.73,4.36) | 1 | not closed/oriented |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (27.43,32.57,7.57) | (27.46,32.65,7.79) | (27.45,32.62,7.71) | 1 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c29`, source role `pcb_assembly`. Outline bounding size (x × y) **(22.837,22.548) mm**; bbox `((-10.834,20.637,5.428),(12.003,43.185,27.976))` mm.
- Substrate thickness: **unresolved mm**; method: unresolved; populated assembly height is not substrate thickness. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 1, bottom 7. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| unresolved | — | — | No closed opening loop resolved; not proof of no holes. |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c33 wheel candidate | bottom | (-2.802,20.433) | (2.802,43.396) | 22.964 |
| n0:m0:p0:i0:c2 unknown | bottom | (-12.503,41.665) | (12.503,45.663) | 5.801 |
| n0:m0:p0:i0:c8 unknown | bottom | (-4.498,40.616) | (4.498,48.416) | 4.245 |
| n0:m0:p0:i0:c30 unknown | bottom | (-12.636,26.318) | (-7.589,37.511) | 16.600 |
| n0:m0:p0:i0:c21 unknown | bottom | (6.899,28.817) | (13.101,35.019) | 11.700 |
| n0:m0:p0:i0:c24 unknown | bottom | (9.250,38.666) | (12.749,42.164) | 3.999 |
| n0:m0:p0:i0:c22 unknown | bottom | (-12.749,38.666) | (-9.250,42.164) | 3.999 |
| n0:m0:p0:i0:c0 unknown | top | (7.202,30.169) | (8.701,33.668) | 0.605 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](wlmouse-beast-x-v2-mini/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](wlmouse-beast-x-v2-mini/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](wlmouse-beast-x-v2-mini/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](wlmouse-beast-x-v2-mini/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
