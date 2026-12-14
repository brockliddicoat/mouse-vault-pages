Generated: 2026-11-13T07:48:11.240427+00:00

# Press Play Nova Ergo V2

- Slug: `press-play-nova-ergo-v2`; brand: **Press Play**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=press-play-nova-ergo-v2); original file `press-play-nova-ergo-v2.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `73fde30867421fa021e2d82ee0c0177b18b7a66d96959521e31dac47462dae6e`. 136,797 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (125.000,74.292,40.919) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(-5.429450,-0.298672,1.882446)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 24,405 triangles and the lower shell has 23,879. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-press-play-nova-ergo-v2.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 62 geometric islands | (-37.15,-62.50,0.00) | (37.15,62.50,40.92) | (-2.27,-4.16,14.22) | 136797 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-37.15,-62.50,0.00) | (37.15,62.50,40.92) | (-2.27,-4.16,14.22) | 136797 | not closed/oriented |

### Geometric bodies and role candidates

62 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](press-play-nova-ergo-v2/parts-1.md). Machine-readable: [parts-1.json](press-play-nova-ergo-v2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-37.15,-61.04,0.30) | (37.15,62.50,40.92) | (-2.49,-1.33,13.64) | 52935 | not closed/oriented |
| n0:m0:p0:i0:c55 shell 45 | shell | (-32.11,-62.31,9.65) | (-5.83,19.03,40.49) | (-19.95,-23.01,26.86) | 12822 | not closed/oriented |
| n0:m0:p0:i0:c58 pcb_assembly 11 | pcb_assembly | (-26.33,-47.68,5.87) | (15.48,29.48,15.63) | (-5.91,-6.18,7.02) | 1620 | 1620.209 |
| n0:m0:p0:i0:c56 shell 5 | shell | (-5.03,-62.50,16.81) | (20.80,19.03,40.64) | (8.87,-25.56,31.04) | 7506 | 2288.250 |
| n0:m0:p0:i0:c16 pcb_assembly 7 | pcb_assembly | (-24.85,-41.21,10.55) | (18.77,-14.33,14.93) | (-4.46,-28.34,11.20) | 1652 | 602.984 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | skate candidate | (-26.19,-46.32,0.00) | (21.12,-31.85,0.60) | (-3.52,-38.18,0.30) | 754 | 327.960 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | skate candidate | (23.09,-11.40,0.00) | (33.99,27.83,0.60) | (28.22,8.35,0.30) | 856 | 211.649 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (9.15,23.15,0.00) | (24.63,46.88,0.60) | (15.37,33.56,0.30) | 450 | 157.283 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-32.38,23.15,0.00) | (-20.02,46.11,0.60) | (-25.19,32.75,0.30) | 484 | 126.838 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-11.95,-12.14,0.10) | (1.09,5.38,0.69) | (-5.43,-3.38,0.40) | 1144 | 54.423 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (17.62,-23.49,4.28) | (25.06,21.71,30.41) | (20.42,-1.24,19.09) | 3918 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-17.38,22.01,9.56) | (7.51,51.88,18.52) | (-4.93,36.94,14.04) | 316 | 6601.590 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-17.93,-43.70,11.85) | (5.87,-18.80,36.74) | (-5.73,-31.25,24.31) | 8984 | 1022.160 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-13.39,-21.02,1.43) | (2.54,8.85,12.39) | (-5.43,-5.37,4.58) | 1091 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-14.69,33.71,2.78) | (3.73,48.15,8.76) | (-7.63,40.93,5.49) | 534 | 857.185 |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-14.81,-15.73,1.66) | (3.96,5.53,10.81) | (-5.45,-5.00,4.45) | 4934 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (1.54,-24.78,21.40) | (20.51,25.00,22.20) | (11.43,0.16,21.80) | 500 | 429.372 |
| n0:m0:p0:i0:c57 source mesh 0 / island 57 | unknown | (-8.42,-44.23,11.32) | (-2.45,-18.27,37.27) | (-5.43,-31.26,24.29) | 21606 | not closed/oriented |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-13.39,-12.63,2.39) | (2.54,8.87,11.95) | (-5.43,-1.81,5.06) | 326 | 759.395 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-15.64,32.32,1.30) | (4.77,50.24,4.38) | (-5.35,40.90,1.93) | 476 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (2.16,-36.87,7.76) | (7.89,-25.63,28.08) | (5.06,-31.25,20.24) | 1680 | 481.185 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (8.11,-41.11,8.08) | (13.88,-28.36,18.62) | (10.99,-34.70,14.84) | 472 | 437.270 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-24.74,-41.11,8.08) | (-18.97,-28.36,18.62) | (-21.86,-34.70,14.84) | 472 | 436.697 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (8.46,4.19,20.11) | (17.62,16.93,27.98) | (13.59,10.59,24.98) | 380 | 487.020 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (8.46,-14.23,20.11) | (17.62,-1.48,27.98) | (13.59,-7.83,24.98) | 380 | 487.022 |
| n0:m0:p0:i0:c61 source mesh 0 / island 61 | unknown | (-9.88,-48.48,3.39) | (-0.98,-41.11,7.13) | (-5.35,-44.72,5.04) | 3676 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (8.51,-9.70,0.30) | (15.48,2.95,6.47) | (11.99,-3.38,3.28) | 753 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-18.47,-34.34,9.36) | (-12.30,-28.17,22.60) | (-15.38,-31.25,15.79) | 444 | 296.387 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-30.52,-8.35,0.30) | (-19.37,7.57,4.08) | (-24.14,-2.11,1.73) | 1442 | 104.268 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-7.92,-52.79,8.76) | (-2.94,-45.92,23.83) | (-5.40,-49.24,15.68) | 1124 | 167.969 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-7.95,6.44,4.35) | (-2.61,17.87,13.05) | (-5.43,12.53,9.84) | 532 | not closed/oriented |
| n0:m0:p0:i0:c59 source mesh 0 / island 59 | unknown | (-25.84,-6.36,4.08) | (-19.86,-0.39,6.57) | (-22.85,-3.37,5.50) | 310 | 75.737 |
| n0:m0:p0:i0:c60 source mesh 0 / island 60 | unknown | (8.36,-8.80,5.18) | (13.54,2.05,7.57) | (11.11,-3.38,5.91) | 352 | 39.247 |
| n0:m0:p0:i0:c54 source mesh 0 / island 54 | unknown | (-10.91,21.28,3.08) | (-6.92,25.13,8.06) | (-8.91,23.21,4.87) | 68 | 42.763 |
| n0:m0:p0:i0:c53 source mesh 0 / island 53 | unknown | (-3.93,21.28,3.08) | (0.05,25.13,8.06) | (-1.94,23.21,4.87) | 68 | 42.751 |
| n0:m0:p0:i0:c45 source mesh 0 / island 45 | unknown | (-1.30,-7.84,4.33) | (0.97,-6.94,9.46) | (0.55,-7.39,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c47 source mesh 0 / island 47 | unknown | (-1.30,-5.85,4.33) | (0.97,-4.95,9.46) | (0.55,-5.40,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c50 source mesh 0 / island 50 | unknown | (-11.82,-12.81,4.33) | (-9.56,-11.91,9.46) | (-11.40,-12.37,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c52 source mesh 0 / island 52 | unknown | (-1.30,-11.81,4.33) | (0.97,-10.92,9.46) | (0.55,-11.37,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c46 source mesh 0 / island 46 | unknown | (-1.30,-9.82,4.33) | (0.97,-8.93,9.46) | (0.55,-9.38,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c49 source mesh 0 / island 49 | unknown | (-11.82,-10.82,4.33) | (-9.56,-9.92,9.46) | (-11.40,-10.38,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c48 source mesh 0 / island 48 | unknown | (-11.82,-8.83,4.33) | (-9.56,-7.93,9.46) | (-11.40,-8.38,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c51 source mesh 0 / island 51 | unknown | (-11.82,-6.84,4.33) | (-9.56,-5.94,9.46) | (-11.40,-6.39,7.60) | 66 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-6.54,39.18,1.30) | (-4.31,41.77,1.50) | (-5.43,40.48,1.33) | 38 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (-7.46,-9.96,6.75) | (-3.40,-5.76,6.76) | (-5.42,-7.87,6.76) | 50 | not closed/oriented |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (-7.10,-8.71,9.21) | (-7.04,-7.61,9.24) | (-7.07,-8.16,9.22) | 6 | not closed/oriented |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (-6.99,-11.40,9.46) | (-6.70,-11.10,9.46) | (-6.85,-11.25,9.46) | 107 | not closed/oriented |
| n0:m0:p0:i0:c42 source mesh 0 / island 42 | unknown | (-3.38,-11.40,9.46) | (-3.08,-11.10,9.46) | (-3.23,-11.25,9.46) | 106 | not closed/oriented |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (-7.87,-9.56,9.46) | (-7.57,-9.26,9.46) | (-7.72,-9.41,9.46) | 109 | not closed/oriented |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-3.38,-10.40,9.46) | (-3.08,-10.11,9.46) | (-3.23,-10.26,9.46) | 106 | not closed/oriented |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (-7.87,-10.47,9.46) | (-7.57,-10.17,9.46) | (-7.72,-10.32,9.46) | 108 | not closed/oriented |
| n0:m0:p0:i0:c43 source mesh 0 / island 43 | unknown | (-3.38,-9.38,9.46) | (-3.08,-9.08,9.46) | (-3.23,-9.23,9.46) | 107 | not closed/oriented |
| n0:m0:p0:i0:c44 source mesh 0 / island 44 | unknown | (-5.58,-7.94,9.46) | (-5.28,-7.63,9.46) | (-5.43,-7.79,9.46) | 117 | not closed/oriented |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (-3.75,-6.88,9.46) | (-3.44,-6.58,9.46) | (-3.60,-6.73,9.46) | 104 | not closed/oriented |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-5.58,-10.31,9.46) | (-5.28,-10.01,9.46) | (-5.43,-10.17,9.46) | 117 | not closed/oriented |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (-6.83,-7.06,9.46) | (-6.53,-6.76,9.46) | (-6.68,-6.91,9.46) | 101 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (-3.82,-10.55,9.21) | (-3.76,-9.98,9.24) | (-3.79,-10.26,9.22) | 6 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (-3.44,-10.38,9.21) | (-3.24,-10.17,9.24) | (-3.34,-10.28,9.22) | 20 | not closed/oriented |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-5.54,-1.82,7.87) | (-5.33,-1.81,7.87) | (-5.43,-1.82,7.87) | 3 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (-3.49,-6.83,9.46) | (-3.48,-6.82,9.46) | (-3.49,-6.83,9.46) | 1 | not closed/oriented |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (-3.33,-10.37,9.46) | (-3.32,-10.37,9.46) | (-3.33,-10.37,9.46) | 1 | not closed/oriented |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (-7.84,-9.50,9.46) | (-7.83,-9.50,9.46) | (-7.84,-9.50,9.46) | 1 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c58`, source role `pcb_assembly`. Outline bounding size (x × y) **(41.812,77.153) mm**; bbox `((-26.334,-47.675,5.875),(15.477,29.478,15.634))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 31, bottom 10. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (5.521,10.065,6.950) | 2.884 | 2.892 | round candidate |
| (-8.915,23.207,6.950) | 1.099 | 1.099 | round candidate |
| (-1.945,23.206,6.950) | 1.091 | 1.099 | round candidate |
| (-16.381,10.064,6.950) | 2.892 | 2.892 | round candidate |
| (-5.429,-23.287,6.950) | 2.884 | 2.892 | round candidate |
| (-13.394,-40.212,6.950) | 1.099 | 1.099 | round candidate |
| (-5.429,-32.476,6.950) | 14.939 | 14.237 | round candidate |
| (2.536,-40.212,6.950) | 1.099 | 1.099 | round candidate |
| (-5.432,-3.376,6.950) | 8.462 | 21.898 | opening/slot |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c26 unknown | bottom | (-13.394,-21.016) | (2.537,8.847) | 10.964 |
| n0:m0:p0:i0:c24 unknown | bottom | (-14.813,-15.729) | (3.956,5.528) | 9.156 |
| n0:m0:p0:i0:c25 unknown | bottom | (-13.394,-12.631) | (2.537,8.870) | 9.560 |
| n0:m0:p0:i0:c22 unknown | bottom | (8.511,-9.701) | (15.477,2.949) | 6.173 |
| n0:m0:p0:i0:c15 unknown | top | (8.107,-41.106) | (13.883,-28.364) | 10.537 |
| n0:m0:p0:i0:c14 unknown | top | (-24.740,-41.106) | (-18.972,-28.364) | 10.537 |
| n0:m0:p0:i0:c61 unknown | bottom | (-9.877,-48.476) | (-0.980,-41.106) | 3.739 |
| n0:m0:p0:i0:c13 unknown | top | (2.163,-36.871) | (7.885,-25.633) | 20.318 |
| n0:m0:p0:i0:c27 unknown | top | (-7.946,6.436) | (-2.613,17.865) | 8.706 |
| n0:m0:p0:i0:c60 unknown | bottom | (8.359,-8.801) | (13.539,2.049) | 2.388 |
| n0:m0:p0:i0:c12 unknown | top | (-18.468,-34.338) | (-12.296,-28.166) | 13.238 |
| n0:m0:p0:i0:c59 unknown | bottom | (-25.839,-6.359) | (-19.864,-0.385) | 2.487 |
| n0:m0:p0:i0:c17 unknown | top | (-7.916,-52.787) | (-2.941,-45.920) | 15.069 |
| n0:m0:p0:i0:c28 unknown | bottom | (-7.458,-9.961) | (-3.399,-5.757) | 0.008 |
| n0:m0:p0:i0:c54 unknown | bottom | (-10.907,21.283) | (-6.924,25.129) | 4.982 |
| n0:m0:p0:i0:c53 unknown | bottom | (-3.933,21.283) | (0.050,25.129) | 4.982 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](press-play-nova-ergo-v2/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](press-play-nova-ergo-v2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](press-play-nova-ergo-v2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](press-play-nova-ergo-v2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
