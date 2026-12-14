Generated: 2026-11-13T07:48:11.240427+00:00

# Press Play IRIS V2 NearLink

- Slug: `press-play-iris-v2-nearlink`; brand: **Press Play**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=press-play-iris-v2-nearlink); original file `press-play-iris-v2-nearlink.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `681f6bf18c9138ac7c9c96926c78df5265db4b7c98d586f7b1ad61c89a4b4f67`. 208,559 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (119.000,64.094,41.446) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(1.524919,-14.559087,2.929718)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 27,794 triangles and the lower shell has 24,126. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-press-play-iris-v2-nearlink.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 65 geometric islands | (-32.05,-59.50,0.00) | (32.05,59.50,41.45) | (1.81,-5.55,14.04) | 208559 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.05,-59.50,0.00) | (32.05,59.50,41.45) | (1.81,-5.55,14.04) | 208559 | not closed/oriented |

### Geometric bodies and role candidates

65 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](press-play-iris-v2-nearlink/parts-1.md). Machine-readable: [parts-1.json](press-play-iris-v2-nearlink/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c46 shell 0 | bottom shell candidate | (-32.05,-59.36,0.30) | (32.05,59.50,41.45) | (0.78,-0.17,13.20) | 54726 | not closed/oriented |
| n0:m0:p0:i0:c4 pcb_assembly 10 | pcb_assembly | (-20.13,-49.82,5.87) | (19.63,20.86,8.35) | (-0.29,-16.04,6.95) | 1548 | not closed/oriented |
| n0:m0:p0:i0:c47 shell 2 | shell | (-0.01,-59.50,13.60) | (26.35,13.91,40.72) | (13.19,-25.11,29.69) | 8102 | 1700.030 |
| n0:m0:p0:i0:c62 source mesh 0 / island 62 | skate candidate | (-22.62,-48.99,0.00) | (22.12,-34.06,0.60) | (-0.25,-40.64,0.30) | 1882 | 326.363 |
| n0:m0:p0:i0:c61 source mesh 0 / island 61 | skate candidate | (10.83,29.46,0.00) | (23.74,47.73,0.60) | (16.18,37.16,0.30) | 932 | 103.725 |
| n0:m0:p0:i0:c60 source mesh 0 / island 60 | skate candidate | (-24.25,29.46,0.00) | (-11.34,47.73,0.60) | (-16.69,37.16,0.30) | 932 | 103.717 |
| n0:m0:p0:i0:c63 source mesh 0 / island 63 | skate candidate | (-6.68,-13.90,0.00) | (6.17,3.93,0.60) | (-0.25,-4.98,0.31) | 2300 | 54.367 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-27.27,-59.44,12.64) | (-0.50,13.91,40.02) | (-13.61,-25.08,26.38) | 1350 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (20.62,-32.77,3.84) | (28.65,14.85,32.48) | (23.75,-7.05,19.20) | 1282 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-12.19,-45.05,8.55) | (9.44,-21.58,32.01) | (-0.58,-33.32,20.28) | 12324 | 951.674 |
| n0:m0:p0:i0:c64 source mesh 0 / island 64 | unknown | (-15.17,26.83,9.05) | (14.66,46.72,16.01) | (-0.25,36.77,12.53) | 1720 | 4021.229 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-8.21,-22.07,1.42) | (7.70,7.75,12.37) | (-0.25,-6.44,4.59) | 619 | not closed/oriented |
| n0:m0:p0:i0:c59 source mesh 0 / island 59 | unknown | (-9.40,30.16,1.34) | (8.99,44.57,7.31) | (-2.35,37.37,4.04) | 572 | 852.573 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-9.62,-17.32,1.65) | (9.12,3.90,10.79) | (-0.27,-6.61,4.44) | 5037 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-3.24,-45.64,8.16) | (2.73,-20.99,32.81) | (-0.26,-33.32,20.48) | 98829 | not closed/oriented |
| n0:m0:p0:i0:c55 source mesh 0 / island 55 | unknown | (6.54,-27.85,21.64) | (20.62,21.06,22.43) | (15.33,-4.44,22.03) | 412 | 398.835 |
| n0:m0:p0:i0:c42 source mesh 0 / island 42 | unknown | (8.00,-38.89,3.78) | (13.26,-27.75,23.76) | (10.56,-33.31,14.38) | 863 | not closed/oriented |
| n0:m0:p0:i0:c57 source mesh 0 / island 57 | unknown | (-10.20,28.42,0.30) | (9.69,45.92,3.08) | (-0.20,37.40,0.92) | 654 | not closed/oriented |
| n0:m0:p0:i0:c41 source mesh 0 / island 41 | unknown | (-12.58,-41.77,4.09) | (-6.81,-29.04,18.59) | (-9.70,-35.09,10.98) | 328 | not closed/oriented |
| n0:m0:p0:i0:c54 source mesh 0 / island 54 | unknown | (11.93,-20.29,20.35) | (21.12,-7.57,28.20) | (17.11,-13.90,25.22) | 412 | 483.028 |
| n0:m0:p0:i0:c53 source mesh 0 / island 53 | unknown | (11.93,-2.40,20.35) | (21.12,10.33,28.20) | (17.11,3.99,25.22) | 412 | 483.031 |
| n0:m0:p0:i0:c44 source mesh 0 / island 44 | unknown | (-19.74,-40.18,4.09) | (-13.98,-27.45,14.61) | (-16.86,-33.94,10.31) | 312 | not closed/oriented |
| n0:m0:p0:i0:c45 source mesh 0 / island 45 | unknown | (13.47,-40.18,4.09) | (19.23,-27.45,14.61) | (16.35,-33.94,10.31) | 312 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-4.70,-50.81,3.38) | (4.19,-43.45,7.12) | (-0.18,-47.06,5.03) | 3898 | not closed/oriented |
| n0:m0:p0:i0:c48 source mesh 0 / island 48 | unknown | (11.83,-25.96,0.49) | (19.48,-13.83,6.46) | (15.65,-19.90,2.95) | 604 | 159.723 |
| n0:m0:p0:i0:c49 source mesh 0 / island 49 | unknown | (-23.96,-27.60,0.49) | (-13.92,-12.19,5.07) | (-18.01,-19.90,2.04) | 2766 | 108.031 |
| n0:m0:p0:i0:c52 source mesh 0 / island 52 | unknown | (16.05,-19.05,19.40) | (21.12,-10.40,27.25) | (18.99,-14.73,24.73) | 240 | 136.216 |
| n0:m0:p0:i0:c51 source mesh 0 / island 51 | unknown | (16.05,-1.16,19.40) | (21.12,7.49,27.25) | (18.99,3.16,24.73) | 240 | 136.215 |
| n0:m0:p0:i0:c50 source mesh 0 / island 50 | unknown | (-2.39,-53.59,9.21) | (1.88,-47.83,19.06) | (-0.25,-50.77,13.15) | 1376 | 74.594 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (14.31,-25.31,5.17) | (19.48,-14.48,7.55) | (16.72,-19.90,5.93) | 158 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-19.64,-27.85,5.07) | (-14.67,-20.89,6.56) | (-17.16,-24.37,6.02) | 423 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-19.64,-18.90,5.07) | (-14.67,-11.95,6.56) | (-17.16,-15.42,6.02) | 419 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-5.72,16.14,2.38) | (-1.74,20.12,8.55) | (-3.73,18.13,4.85) | 296 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (1.23,16.14,2.38) | (5.22,20.12,8.55) | (3.23,18.13,4.85) | 297 | not closed/oriented |
| n0:m0:p0:i0:c43 source mesh 0 / island 43 | unknown | (8.59,-34.16,19.31) | (13.17,-32.47,21.25) | (10.88,-33.32,20.28) | 12 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-10.29,-41.52,18.65) | (-9.10,-40.32,23.75) | (-9.69,-40.92,21.72) | 296 | 2.865 |
| n0:m0:p0:i0:c58 source mesh 0 / island 58 | unknown | (-1.95,35.77,0.30) | (1.44,39.45,0.45) | (-0.25,37.62,0.31) | 38 | not closed/oriented |
| n0:m0:p0:i0:c40 source mesh 0 / island 40 | unknown | (3.87,-12.89,4.32) | (6.13,-11.99,9.44) | (5.69,-12.44,7.51) | 58 | not closed/oriented |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (-6.64,-9.90,4.32) | (-4.38,-9.01,9.44) | (-6.20,-9.46,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (3.87,-8.91,4.32) | (6.13,-8.02,9.44) | (5.69,-8.46,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c39 source mesh 0 / island 39 | unknown | (-6.64,-7.91,4.32) | (-4.38,-7.02,9.44) | (-6.20,-7.47,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (3.87,-10.90,4.32) | (6.13,-10.01,9.44) | (5.69,-10.45,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (-6.64,-11.89,4.32) | (-4.38,-10.99,9.44) | (-6.20,-11.45,7.51) | 58 | not closed/oriented |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (-6.64,-13.88,4.32) | (-4.38,-12.98,9.44) | (-6.20,-13.43,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (3.87,-6.92,4.32) | (6.13,-6.03,9.44) | (5.69,-6.47,7.50) | 58 | not closed/oriented |
| n0:m0:p0:i0:c56 source mesh 0 / island 56 | unknown | (-2.54,33.69,0.30) | (2.03,35.47,0.45) | (-0.25,34.58,0.31) | 22 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (0.74,15.26,4.34) | (1.24,15.76,10.43) | (0.99,15.73,7.48) | 4 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-1.78,15.26,4.34) | (-1.29,15.76,10.43) | (-1.53,15.73,7.48) | 4 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (0.74,15.26,4.34) | (1.24,15.26,9.93) | (0.99,15.26,7.14) | 2 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-1.78,15.26,4.34) | (-1.29,15.26,9.93) | (-1.53,15.26,7.14) | 2 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-1.92,-9.78,9.20) | (-1.86,-8.68,9.22) | (-1.89,-9.23,9.21) | 6 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-2.35,-11.03,6.74) | (1.84,-6.83,6.75) | (-0.25,-8.93,6.74) | 8 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (1.79,-11.47,9.44) | (2.09,-11.18,9.44) | (1.94,-11.32,9.44) | 110 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | unknown | (-1.66,-8.13,9.44) | (-1.36,-7.83,9.44) | (-1.51,-7.99,9.44) | 111 | not closed/oriented |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (1.79,-12.46,9.44) | (2.09,-12.16,9.44) | (1.94,-12.31,9.44) | 104 | not closed/oriented |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | unknown | (-1.82,-12.47,9.44) | (-1.52,-12.17,9.44) | (-1.67,-12.32,9.44) | 103 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (1.42,-7.96,9.44) | (1.72,-7.66,9.44) | (1.57,-7.81,9.44) | 116 | not closed/oriented |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-2.69,-11.55,9.44) | (-2.39,-11.25,9.44) | (-2.54,-11.40,9.44) | 107 | not closed/oriented |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-0.41,-9.01,9.44) | (-0.11,-8.71,9.44) | (-0.26,-8.86,9.44) | 113 | not closed/oriented |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-0.41,-11.39,9.44) | (-0.11,-11.09,9.44) | (-0.26,-11.24,9.44) | 118 | not closed/oriented |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | unknown | (1.79,-10.45,9.44) | (2.09,-10.15,9.44) | (1.94,-10.30,9.44) | 105 | not closed/oriented |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-2.69,-10.63,9.44) | (-2.39,-10.33,9.44) | (-2.54,-10.48,9.44) | 109 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (1.36,-11.62,9.20) | (1.42,-11.04,9.22) | (1.39,-11.33,9.21) | 6 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (1.74,-11.45,9.20) | (1.93,-11.25,9.22) | (1.83,-11.35,9.21) | 20 | not closed/oriented |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-2.65,-11.30,9.44) | (-2.64,-11.28,9.44) | (-2.64,-11.29,9.44) | 2 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

Main button bodies cannot be independently separated/identified with adequate confidence. Whether buttons share a molded body, their fixing regions, fastener counts, dimensions and rear cutout are **unresolved**. Source mesh inventory and numeric drawings remain available; no invented profile is supplied.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c4`, source role `pcb_assembly`. Outline bounding size (x × y) **(39.761,70.683) mm**; bbox `((-20.135,-49.818,5.869),(19.626,20.865,8.353))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 33, bottom 10. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-3.736,18.131,6.950) | 1.591 | 1.591 | round candidate |
| (3.223,18.131,6.950) | 1.591 | 1.591 | round candidate |
| (9.089,-31.131,6.950) | 0.995 | 0.995 | round candidate |
| (9.089,-35.503,6.950) | 0.995 | 0.995 | round candidate |
| (9.089,-33.317,6.950) | 0.995 | 0.995 | round candidate |
| (-9.697,-40.375,6.950) | 1.191 | 1.191 | round candidate |
| (-9.697,-30.431,6.950) | 1.191 | 1.191 | round candidate |
| (-9.697,-35.407,6.950) | 1.191 | 1.191 | round candidate |
| (16.350,-33.816,6.950) | 1.191 | 1.191 | round candidate |
| (16.350,-28.843,6.950) | 1.191 | 1.198 | round candidate |
| (16.350,-38.784,6.950) | 1.191 | 1.191 | round candidate |
| (-16.859,-33.816,6.950) | 1.191 | 1.191 | round candidate |
| (-16.859,-28.843,6.950) | 1.191 | 1.198 | round candidate |
| (-16.859,-38.784,6.950) | 1.191 | 1.191 | round candidate |
| (15.452,5.953,6.950) | 1.140 | 1.148 | round candidate |
| (-15.963,5.953,6.950) | 1.140 | 1.148 | round candidate |
| (10.184,-21.884,6.950) | 1.148 | 1.140 | round candidate |
| (-11.191,-18.405,6.950) | 1.140 | 1.140 | round candidate |
| (-10.196,-42.762,6.950) | 1.140 | 1.140 | round candidate |
| (9.687,-42.762,6.950) | 1.140 | 1.140 | round candidate |
| (-12.983,5.955,6.950) | 1.591 | 1.591 | round candidate |
| (-11.191,-21.385,6.950) | 1.591 | 1.591 | round candidate |
| (12.469,5.955,6.950) | 1.591 | 1.591 | round candidate |
| (10.186,-24.865,6.950) | 1.591 | 1.591 | round candidate |
| (-0.254,-33.315,6.950) | 12.929 | 13.917 | round candidate |
| (11.251,-37.938,6.950) | 2.484 | 1.489 | round candidate |
| (11.251,-28.695,6.950) | 2.484 | 1.496 | round candidate |
| (-0.254,-6.229,6.950) | 8.745 | 25.350 | opening/slot |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c1 unknown | top | (-12.188,-45.046) | (9.435,-21.584) | 23.462 |
| n0:m0:p0:i0:c17 unknown | bottom | (-8.208,-22.071) | (7.699,7.754) | 10.946 |
| n0:m0:p0:i0:c2 unknown | bottom | (-9.624,-17.320) | (9.116,3.904) | 9.145 |
| n0:m0:p0:i0:c0 unknown | top | (-3.240,-45.641) | (2.731,-20.988) | 24.653 |
| n0:m0:p0:i0:c48 unknown | bottom | (11.825,-25.957) | (19.481,-13.834) | 5.971 |
| n0:m0:p0:i0:c41 unknown | top | (-12.581,-41.770) | (-6.813,-29.044) | 14.498 |
| n0:m0:p0:i0:c44 unknown | top | (-19.743,-40.179) | (-13.975,-27.453) | 10.525 |
| n0:m0:p0:i0:c45 unknown | top | (13.467,-40.179) | (19.234,-27.453) | 10.525 |
| n0:m0:p0:i0:c3 unknown | bottom | (-4.700,-50.813) | (4.191,-43.455) | 3.741 |
| n0:m0:p0:i0:c42 unknown | top | (7.997,-38.886) | (13.263,-27.751) | 19.982 |
| n0:m0:p0:i0:c12 unknown | bottom | (14.309,-25.310) | (19.481,-14.480) | 2.382 |
| n0:m0:p0:i0:c11 unknown | bottom | (-19.641,-27.852) | (-14.673,-20.887) | 1.489 |
| n0:m0:p0:i0:c10 unknown | bottom | (-19.641,-18.904) | (-14.673,-11.945) | 1.489 |
| n0:m0:p0:i0:c50 unknown | top | (-2.390,-53.595) | (1.881,-47.835) | 9.850 |
| n0:m0:p0:i0:c18 unknown | bottom | (-2.353,-11.030) | (1.845,-6.831) | 0.007 |
| n0:m0:p0:i0:c8 unknown | bottom | (1.235,16.143) | (5.215,20.117) | 6.167 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](press-play-iris-v2-nearlink/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](press-play-iris-v2-nearlink/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](press-play-iris-v2-nearlink/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](press-play-iris-v2-nearlink/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
