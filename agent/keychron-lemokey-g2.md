Generated: 2026-11-13T07:48:11.240427+00:00

# Keychron Lemokey G2

- Slug: `keychron-lemokey-g2`; brand: **Keychron**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=keychron-lemokey-g2); original file `keychron-lemokey-g2.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `d37a195e3a893b49eeed251e66bfa12e783467089a728003174c4607bc8fd752`. 185,271 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (117.973,62.569,38.201) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(-0.000644,-0.107703,-0.373760)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 19,932 triangles and the lower shell has 29,111. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-keychron-lemokey-g2.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 31 geometric islands | (-31.28,-58.99,0.00) | (31.28,58.99,38.20) | (-1.30,3.49,13.07) | 185271 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.28,-58.99,0.00) | (31.28,58.99,38.20) | (-1.30,3.49,13.07) | 185271 | not closed/oriented |

### Geometric bodies and role candidates

31 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](keychron-lemokey-g2/parts-1.md). Machine-readable: [parts-1.json](keychron-lemokey-g2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c0 shell 0 | bottom shell candidate | (-31.28,-58.99,0.30) | (31.28,58.45,38.20) | (-0.41,-0.92,13.48) | 52048 | not closed/oriented |
| n0:m0:p0:i0:c25 pcb_assembly 6 | pcb_assembly | (-25.60,-23.66,5.60) | (23.20,51.34,7.40) | (1.37,10.44,7.00) | 832 | 2113.548 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | left button candidate | (-26.97,-16.16,10.47) | (-0.40,58.99,35.47) | (-13.42,25.00,24.11) | 5108 | not closed/oriented |
| n0:m0:p0:i0:c1 shell 27 | right button candidate | (0.40,-16.16,10.46) | (26.98,58.99,35.47) | (13.42,25.00,24.11) | 5122 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | spring/lever candidate; tensioner function unverified | (-25.80,-22.97,16.99) | (25.85,28.23,17.79) | (-9.37,5.78,17.39) | 534 | 682.133 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | wheel candidate | (-10.08,23.94,5.40) | (12.10,45.94,27.40) | (0.19,34.94,16.40) | 5222 | 1355.519 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | wheel candidate | (-3.05,23.19,4.65) | (3.05,46.69,28.15) | (0.00,34.94,16.40) | 43775 | not closed/oriented |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | skate candidate | (-23.39,40.34,0.00) | (23.39,52.72,0.60) | (-0.00,45.91,0.30) | 512 | 291.674 |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | wheel candidate | (6.80,26.39,3.90) | (12.60,39.19,14.75) | (9.70,32.79,10.89) | 540 | 428.806 |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | right main switch candidate | (12.90,30.39,3.90) | (18.70,43.19,14.75) | (15.80,36.79,10.89) | 540 | 428.470 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | left main switch candidate | (-18.70,30.39,3.90) | (-12.90,43.19,14.75) | (-15.80,36.79,10.89) | 540 | 428.473 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | skate candidate | (-27.35,-48.87,0.00) | (-10.70,-25.00,0.60) | (-17.82,-35.07,0.30) | 442 | 180.060 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | skate candidate | (10.70,-48.87,0.00) | (27.35,-25.00,0.60) | (17.82,-35.09,0.31) | 443 | not closed/oriented |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | skate candidate | (-6.80,-9.06,0.10) | (6.80,10.44,0.70) | (-0.00,0.69,0.41) | 1782 | 65.881 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-8.00,-13.44,1.43) | (8.00,16.56,12.44) | (-0.00,-0.57,4.58) | 5351 | not closed/oriented |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-16.00,-43.46,8.30) | (16.00,-23.46,18.30) | (0.00,-33.46,13.30) | 12 | 6398.275 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-7.25,-47.60,1.60) | (7.25,-29.10,7.60) | (0.00,-38.89,4.70) | 2888 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-29.99,-14.51,7.90) | (-22.31,27.23,26.12) | (-25.57,6.15,18.06) | 3280 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-9.42,-7.70,1.66) | (9.43,13.65,10.86) | (0.01,2.88,4.47) | 18480 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-5.45,-4.01,4.80) | (5.45,12.19,9.81) | (-0.00,3.90,8.39) | 10588 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-8.70,-51.80,0.60) | (8.70,-27.05,3.70) | (0.00,-39.44,1.18) | 1700 | 389.853 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-22.30,-9.90,14.99) | (-12.66,2.90,23.58) | (-18.31,-3.48,20.54) | 966 | 453.465 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-22.30,7.50,14.99) | (-12.66,20.30,23.58) | (-18.31,13.92,20.54) | 970 | 452.958 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-6.43,-0.62,4.45) | (6.43,9.27,10.60) | (0.00,4.32,8.50) | 4811 | not closed/oriented |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-12.86,29.20,4.05) | (-7.72,40.69,20.25) | (-9.80,34.94,12.99) | 9053 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-4.48,44.07,3.43) | (4.48,52.28,7.70) | (0.00,48.61,5.14) | 1610 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-18.95,-6.26,0.70) | (-11.95,7.64,4.95) | (-15.48,0.69,2.93) | 1580 | 139.144 |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | unknown | (-26.97,27.69,1.80) | (-19.29,33.69,6.60) | (-22.24,30.69,4.06) | 798 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-2.88,-22.54,4.27) | (2.52,-11.14,13.04) | (-0.01,-17.23,9.78) | 4028 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-18.70,-4.31,4.00) | (-12.20,5.69,7.60) | (-15.46,0.68,5.82) | 1144 | 59.001 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-3.00,14.44,17.79) | (3.00,20.44,21.29) | (0.00,17.44,19.21) | 572 | 101.655 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c3` / source mesh 0 / island 3. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-18.503,-16.163,28.127),(-5.498,7.442,29.927))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c0`; bbox ((-16.602,-13.858,28.127),(-7.399,-11.669,28.127)) mm; projected patch area 5.290 mm²; height spread 0.000 mm; rear-reference separation 0.900 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.800 | 9.003 |
| 1 | 1.800 | 12.439 |
| 2 | 1.500 | 13.004 |
| 3 | unresolved | 13.005 |
| 4 | unresolved | 13.005 |
| 5 | 1.800 | 13.005 |
| 6 | 1.001 | 13.005 |
| 7 | 1.001 | 13.005 |
| 8 | 1.800 | 13.005 |
| 9 | 1.001 | 13.005 |
| 10 | 1.800 | 13.005 |
| 11 | 1.001 | 13.005 |
| 12 | 1.001 | 13.005 |
| 13 | 1.001 | 13.005 |
| 14 | 1.800 | 13.005 |
| 15 | 1.554 | 13.005 |
| 16 | 1.492 | 13.005 |
| 17 | 1.308 | 13.005 |
| 18 | 1.251 | 13.005 |
| 19 | 1.747 | 13.005 |
| 20 | 1.800 | 13.005 |
| 21 | unresolved | 13.005 |
| 22 | 1.203 | 13.005 |
| 23 | 1.203 | 13.005 |
| 24 | 4.622 | 23.828 |
| 25 | 1.061 | 24.961 |
| 26 | 1.082 | 25.505 |
| 27 | 1.085 | 25.734 |
| 28 | 1.093 | 25.790 |
| 29 | 1.090 | 25.811 |
| 30 | 1.076 | 24.413 |
| 31 | 1.081 | 24.315 |
| 32 | 1.091 | 24.356 |
| 33 | 1.089 | 24.397 |
| 34 | 1.098 | 24.429 |
| 35 | 1.113 | 24.460 |
| 36 | 1.109 | 24.490 |
| 37 | 1.099 | 24.520 |
| 38 | 1.101 | 24.610 |
| 39 | 1.106 | 25.553 |
| 40 | 1.109 | 26.210 |
| 41 | 1.097 | 26.241 |
| 42 | 1.109 | 26.271 |
| 43 | 1.118 | 26.302 |
| 44 | 1.118 | 26.331 |
| 45 | 1.119 | 22.919 |
| 46 | 1.114 | 22.338 |
| 47 | 1.118 | 22.246 |
| 48 | 1.122 | 22.222 |
| 49 | 1.125 | 22.239 |
| 50 | 1.122 | 22.255 |
| 51 | 1.120 | 22.272 |
| 52 | 1.119 | 22.288 |
| 53 | 1.666 | 22.304 |
| 54 | 1.108 | 22.321 |
| 55 | 1.118 | 22.333 |
| 56 | 1.121 | 22.341 |
| 57 | 1.128 | 22.348 |
| 58 | 1.123 | 22.356 |
| 59 | 1.123 | 22.362 |
| 60 | 1.130 | 22.368 |
| 61 | 1.129 | 22.378 |
| 62 | 1.129 | 22.525 |
| 63 | 1.132 | 23.249 |
| 64 | 1.130 | 26.566 |
| 65 | 1.132 | 26.372 |
| 66 | 1.135 | 25.812 |
| 67 | 1.143 | 25.010 |
| 68 | 1.144 | 24.082 |
| 69 | 1.139 | 22.940 |
| 70 | 1.145 | 21.491 |
| 71 | 1.148 | 19.745 |
| 72 | 1.149 | 17.602 |
| 73 | 1.142 | 14.796 |
| 74 | 1.698 | 10.792 |
| 75 | 1.089 | 3.394 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.224 mm. Polyline in [button-details.json](keychron-lemokey-g2/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c1` / shell 27. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((5.498,-16.163,28.127),(18.503,7.442,29.927))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c0`; bbox ((7.399,-13.858,28.127),(16.602,-11.669,28.127)) mm; projected patch area 5.286 mm²; height spread 0.000 mm; rear-reference separation 0.900 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.800 | 9.003 |
| 1 | 1.800 | 12.439 |
| 2 | 1.500 | 13.004 |
| 3 | unresolved | 13.005 |
| 4 | unresolved | 13.005 |
| 5 | 1.800 | 13.005 |
| 6 | 1.001 | 13.005 |
| 7 | 1.001 | 13.005 |
| 8 | 1.800 | 13.005 |
| 9 | 1.001 | 13.005 |
| 10 | 1.800 | 13.005 |
| 11 | 1.001 | 13.005 |
| 12 | 1.001 | 13.005 |
| 13 | 1.001 | 13.005 |
| 14 | 1.800 | 13.005 |
| 15 | 1.554 | 13.005 |
| 16 | 1.492 | 13.005 |
| 17 | 1.308 | 13.005 |
| 18 | 1.251 | 13.005 |
| 19 | 1.747 | 13.005 |
| 20 | 1.800 | 13.005 |
| 21 | unresolved | 13.005 |
| 22 | 1.203 | 13.005 |
| 23 | 1.203 | 13.005 |
| 24 | 4.646 | 23.838 |
| 25 | 1.035 | 24.965 |
| 26 | 1.050 | 25.506 |
| 27 | 1.089 | 25.734 |
| 28 | 1.100 | 25.791 |
| 29 | 1.100 | 25.810 |
| 30 | 1.077 | 24.415 |
| 31 | 1.082 | 24.321 |
| 32 | 1.090 | 24.359 |
| 33 | 1.089 | 24.397 |
| 34 | 1.098 | 24.435 |
| 35 | 1.111 | 24.472 |
| 36 | 1.105 | 24.507 |
| 37 | 1.107 | 24.537 |
| 38 | 1.112 | 24.622 |
| 39 | 1.114 | 25.571 |
| 40 | 1.119 | 26.223 |
| 41 | 1.110 | 26.252 |
| 42 | 1.114 | 26.281 |
| 43 | 1.117 | 26.311 |
| 44 | 1.109 | 26.340 |
| 45 | 1.115 | 22.918 |
| 46 | 1.119 | 22.326 |
| 47 | 1.125 | 22.234 |
| 48 | 1.129 | 22.219 |
| 49 | 1.125 | 22.238 |
| 50 | 1.122 | 22.258 |
| 51 | 1.122 | 22.277 |
| 52 | 1.121 | 22.296 |
| 53 | 1.674 | 22.309 |
| 54 | 1.113 | 22.320 |
| 55 | 1.121 | 22.330 |
| 56 | 1.122 | 22.341 |
| 57 | 1.128 | 22.351 |
| 58 | 1.124 | 22.362 |
| 59 | 1.126 | 22.368 |
| 60 | 1.130 | 22.371 |
| 61 | 1.129 | 22.377 |
| 62 | 1.129 | 22.528 |
| 63 | 1.130 | 23.257 |
| 64 | 1.130 | 26.571 |
| 65 | 1.132 | 26.373 |
| 66 | 1.135 | 25.819 |
| 67 | 1.144 | 25.023 |
| 68 | 1.145 | 24.072 |
| 69 | 1.140 | 22.894 |
| 70 | 1.140 | 21.527 |
| 71 | 1.142 | 19.780 |
| 72 | 1.145 | 17.603 |
| 73 | 1.146 | 14.822 |
| 74 | 1.700 | 10.881 |
| 75 | 1.070 | 3.370 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.218 mm. Polyline in [button-details.json](keychron-lemokey-g2/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: `n0:m0:p0:i0:c5` spring/lever candidate; tensioner function unverified

## PCB

- Body `n0:m0:p0:i0:c25`, source role `pcb_assembly`. Outline bounding size (x × y) **(48.794,74.998) mm**; bbox `((-25.596,-23.659,5.602),(23.198,51.339,7.403))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 9, bottom 6. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-5.500,19.787,7.000) | 2.902 | 2.880 | round candidate |
| (-0.000,34.590,7.000) | 14.006 | 18.305 | round candidate |
| (13.850,-12.314,7.000) | 2.895 | 2.873 | round candidate |
| (-0.000,3.849,7.000) | 8.605 | 18.722 | opening/slot |
| (-13.847,-12.314,7.000) | 2.902 | 2.873 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c8 wheel candidate | top | (-10.085,23.940) | (12.101,45.938) | 21.999 |
| n0:m0:p0:i0:c21 unknown | bottom | (-8.004,-13.441) | (7.997,16.559) | 11.010 |
| n0:m0:p0:i0:c20 unknown | bottom | (-9.422,-7.701) | (9.430,13.649) | 9.196 |
| n0:m0:p0:i0:c19 unknown | top | (-5.455,-4.007) | (5.448,12.195) | 5.005 |
| n0:m0:p0:i0:c9 wheel candidate | top | (-3.050,23.191) | (3.050,46.687) | 23.497 |
| n0:m0:p0:i0:c18 unknown | top | (-6.427,-0.623) | (6.427,9.271) | 6.150 |
| n0:m0:p0:i0:c13 unknown | bottom | (-18.949,-6.261) | (-11.950,7.644) | 4.249 |
| n0:m0:p0:i0:c28 wheel candidate | top | (6.801,26.388) | (12.598,39.191) | 10.845 |
| n0:m0:p0:i0:c29 right main switch candidate | top | (12.900,30.392) | (18.697,43.188) | 10.845 |
| n0:m0:p0:i0:c27 left main switch candidate | top | (-18.697,30.392) | (-12.900,43.188) | 10.845 |
| n0:m0:p0:i0:c24 unknown | bottom | (-4.475,44.073) | (4.483,52.275) | 4.263 |
| n0:m0:p0:i0:c12 unknown | bottom | (-18.697,-4.310) | (-12.202,5.692) | 3.600 |
| n0:m0:p0:i0:c22 unknown | top | (-2.884,-22.543) | (2.524,-11.143) | 8.771 |
| n0:m0:p0:i0:c26 unknown | top | (-12.864,29.196) | (-7.716,40.689) | 16.202 |
| n0:m0:p0:i0:c30 unknown | bottom | (-26.971,27.691) | (-19.295,33.690) | 4.803 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](keychron-lemokey-g2/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](keychron-lemokey-g2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](keychron-lemokey-g2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](keychron-lemokey-g2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
