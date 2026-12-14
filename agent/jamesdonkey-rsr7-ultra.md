Generated: 2026-11-13T07:48:11.240427+00:00

# JamesDonkey RSR7 Ultra

- Slug: `jamesdonkey-rsr7-ultra`; brand: **JamesDonkey**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=jamesdonkey-rsr7-ultra); original file `jamesdonkey-rsr7.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `fb7a409949b3976db42fc4a47b5937b41c370ce351fa18239d10030708ce1fa8`. 155,495 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.057,63.161,38.356) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Native world-mm origin: `(-0.002352,-0.030008,0.853937)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (native world-mm point − origin).
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 32,043 triangles and the lower shell has 46,423. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-keychron-g3-he.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 39 geometric islands | (-31.58,-60.03,0.00) | (31.58,60.03,38.36) | (-1.16,6.60,13.27) | 155495 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.58,-60.03,0.00) | (31.58,60.03,38.36) | (-1.16,6.60,13.27) | 155495 | not closed/oriented |

### Geometric bodies and role candidates

39 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](jamesdonkey-rsr7-ultra/parts-1.md). Machine-readable: [parts-1.json](jamesdonkey-rsr7-ultra/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c34 shell 0 | bottom shell candidate | (-31.58,-60.03,0.70) | (31.58,59.30,38.36) | (-1.37,-0.92,12.88) | 82742 | not closed/oriented |
| n0:m0:p0:i0:c32 shell 1 | left button candidate | (-28.96,-16.40,8.42) | (-0.40,60.03,35.05) | (-14.44,25.62,23.72) | 6583 | not closed/oriented |
| n0:m0:p0:i0:c33 shell 27 | right button candidate | (0.40,-16.40,8.42) | (28.96,60.03,35.05) | (14.19,26.65,23.58) | 6203 | not closed/oriented |
| n0:m0:p0:i0:c26 pcb_assembly 8 | pcb_assembly | (-22.85,-8.48,4.10) | (23.05,49.45,7.20) | (0.24,18.65,6.73) | 2272 | 1312.663 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | wheel candidate | (-11.00,24.40,6.46) | (11.50,45.89,27.94) | (0.16,35.14,17.20) | 2351 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | wheel candidate | (-2.95,24.14,6.21) | (2.95,46.14,28.20) | (0.01,35.14,17.20) | 4540 | not closed/oriented |
| n0:m0:p0:i0:c29 source mesh 0 / island 29 | skate candidate | (3.90,-52.79,0.00) | (26.83,-15.61,0.70) | (18.05,-35.73,0.36) | 1118 | 227.113 |
| n0:m0:p0:i0:c28 source mesh 0 / island 28 | skate candidate | (-26.82,-52.79,0.00) | (-3.90,-15.61,0.70) | (-18.05,-35.73,0.36) | 1116 | 227.148 |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | skate candidate | (-12.82,27.14,0.75) | (12.83,41.56,0.90) | (0.00,34.00,0.82) | 166 | not closed/oriented |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | right main switch candidate | (14.00,31.79,4.20) | (19.80,44.60,14.55) | (16.90,38.21,10.68) | 604 | 426.567 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | wheel candidate | (7.20,26.80,4.20) | (13.00,39.59,14.55) | (10.10,33.21,10.68) | 604 | 426.510 |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | left main switch candidate | (-19.80,31.79,4.20) | (-14.00,44.60,14.55) | (-16.90,38.21,10.68) | 604 | 426.259 |
| n0:m0:p0:i0:c30 source mesh 0 / island 30 | skate candidate | (-23.75,29.22,0.00) | (-5.76,51.45,0.70) | (-16.50,41.76,0.37) | 938 | not closed/oriented |
| n0:m0:p0:i0:c31 source mesh 0 / island 31 | skate candidate | (5.76,29.22,0.00) | (23.76,51.45,0.70) | (16.50,41.76,0.37) | 926 | not closed/oriented |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (-13.55,29.16,2.59) | (-6.75,41.13,21.28) | (-10.43,35.14,13.32) | 2380 | not closed/oriented |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-4.15,-5.24,1.66) | (4.15,11.06,10.86) | (0.00,2.59,5.11) | 3287 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-22.75,-32.67,5.15) | (22.75,-27.18,9.10) | (-0.00,-29.93,7.84) | 3255 | not closed/oriented |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-4.47,42.51,3.34) | (4.48,50.14,7.61) | (0.00,46.46,5.04) | 1601 | not closed/oriented |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-5.95,18.33,0.75) | (5.95,23.64,6.50) | (0.00,20.98,3.55) | 1142 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-25.50,11.82,16.45) | (-20.24,20.42,23.30) | (-23.35,16.11,20.74) | 720 | 136.047 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-25.50,-5.18,16.45) | (-20.24,3.42,23.30) | (-23.35,-0.89,20.74) | 720 | 136.040 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-12.11,23.93,3.20) | (-8.41,27.63,7.70) | (-10.25,25.78,5.87) | 2154 | 14.444 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (18.15,-8.13,3.20) | (21.85,-4.43,7.70) | (20.00,-6.28,5.87) | 2152 | 14.446 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-21.85,-8.13,3.20) | (-18.15,-4.43,7.70) | (-19.99,-6.28,5.87) | 2156 | 14.450 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (-9.85,-51.48,2.20) | (-6.14,-47.78,6.70) | (-8.00,-49.63,4.04) | 2150 | 14.404 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (14.15,45.78,2.20) | (17.86,49.48,6.70) | (16.00,47.63,3.76) | 2149 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-17.85,45.78,2.20) | (-14.15,49.48,6.70) | (-16.00,47.63,3.76) | 2149 | not closed/oriented |
| n0:m0:p0:i0:c38 source mesh 0 / island 38 | unknown | (21.65,-25.84,2.20) | (25.35,-22.13,6.70) | (23.50,-23.98,3.75) | 2151 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-25.34,-25.84,2.20) | (-21.65,-22.13,6.70) | (-23.50,-23.98,3.76) | 2152 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (18.16,-31.78,3.15) | (21.85,-28.08,7.65) | (20.00,-29.93,6.09) | 2148 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-21.85,-31.78,3.15) | (-18.15,-28.08,7.65) | (-20.00,-29.93,6.09) | 2149 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-15.35,-4.44,27.70) | (-11.65,-0.74,32.20) | (-13.50,-2.59,29.54) | 2156 | 14.400 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (11.66,-4.44,27.70) | (15.35,-0.74,32.20) | (13.50,-2.59,29.54) | 2156 | 14.397 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (6.15,-51.48,2.20) | (9.85,-47.78,6.70) | (8.00,-49.63,3.75) | 2149 | not closed/oriented |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-28.35,-20.71,17.20) | (-24.65,-17.02,20.70) | (-26.50,-18.87,18.58) | 1752 | 11.808 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-20.52,26.29,17.20) | (-16.82,29.99,20.70) | (-18.67,28.14,18.58) | 1756 | 11.826 |
| n0:m0:p0:i0:c37 source mesh 0 / island 37 | unknown | (6.35,-32.28,33.85) | (9.16,-28.36,35.18) | (7.87,-30.47,34.47) | 100 | 0.144 |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (-6.25,-26.01,36.47) | (-2.92,-23.29,37.19) | (-4.52,-24.51,36.83) | 12 | 0.170 |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (-3.89,-23.05,37.21) | (-1.40,-20.03,37.84) | (-2.89,-21.32,37.57) | 32 | 0.030 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c32` / shell 1. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-17.349,-16.397,28.103),(-9.640,-5.434,29.701))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c34`; bbox ((-14.799,-15.188,28.199),(-12.198,-12.608,28.199)) mm; projected patch area 4.316 mm²; height spread 0.000 mm; rear-reference separation 0.704 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.598 | 5.298 |
| 1 | 1.496 | 7.305 |
| 2 | unresolved | 7.709 |
| 3 | unresolved | 7.709 |
| 4 | 1.501 | 7.709 |
| 5 | unresolved | 7.709 |
| 6 | unresolved | 7.709 |
| 7 | 1.598 | 15.507 |
| 8 | 1.598 | 15.514 |
| 9 | 1.598 | 15.762 |
| 10 | 0.601 | 16.633 |
| 11 | 1.598 | 14.630 |
| 12 | 0.601 | 15.632 |
| 13 | 0.991 | 16.634 |
| 14 | unresolved | 17.299 |
| 15 | 1.598 | 17.309 |
| 16 | 1.598 | 17.309 |
| 17 | 1.598 | 17.309 |
| 18 | 1.598 | 17.309 |
| 19 | 1.598 | 17.309 |
| 20 | 1.598 | 17.309 |
| 21 | 1.598 | 17.309 |
| 22 | unresolved | 17.309 |
| 23 | unresolved | 17.309 |
| 24 | 1.116 | 21.752 |
| 25 | 1.059 | 25.354 |
| 26 | 1.066 | 26.705 |
| 27 | 1.078 | 27.426 |
| 28 | 1.081 | 27.826 |
| 29 | 1.079 | 28.051 |
| 30 | 1.069 | 28.164 |
| 31 | 1.078 | 28.198 |
| 32 | 1.095 | 28.231 |
| 33 | 1.093 | 28.264 |
| 34 | 1.087 | 28.294 |
| 35 | 1.077 | 28.322 |
| 36 | 1.077 | 28.349 |
| 37 | 1.080 | 28.375 |
| 38 | 1.090 | 28.402 |
| 39 | 1.104 | 28.419 |
| 40 | 1.103 | 28.437 |
| 41 | 1.099 | 28.455 |
| 42 | 1.125 | 28.473 |
| 43 | 1.114 | 28.491 |
| 44 | 1.117 | 27.023 |
| 45 | 1.100 | 24.953 |
| 46 | 1.091 | 24.507 |
| 47 | 1.096 | 24.410 |
| 48 | 1.078 | 24.410 |
| 49 | 1.073 | 24.410 |
| 50 | 1.071 | 24.410 |
| 51 | 1.073 | 24.401 |
| 52 | 1.087 | 24.386 |
| 53 | 1.092 | 24.367 |
| 54 | 1.092 | 24.343 |
| 55 | 1.092 | 24.310 |
| 56 | 1.101 | 24.273 |
| 57 | 1.100 | 24.229 |
| 58 | 1.096 | 24.173 |
| 59 | 1.099 | 24.113 |
| 60 | 1.108 | 24.051 |
| 61 | 1.121 | 23.979 |
| 62 | 1.134 | 23.917 |
| 63 | 1.142 | 24.097 |
| 64 | 1.127 | 26.708 |
| 65 | 1.137 | 26.486 |
| 66 | 1.146 | 26.178 |
| 67 | 1.143 | 25.777 |
| 68 | 1.144 | 25.258 |
| 69 | 1.151 | 24.579 |
| 70 | 1.144 | 23.688 |
| 71 | 1.168 | 22.585 |
| 72 | 1.164 | 21.178 |
| 73 | 1.166 | 19.168 |
| 74 | 1.187 | 16.332 |
| 75 | 1.690 | 12.434 |
| 76 | 1.324 | 6.088 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.303 mm. Polyline in [button-details.json](jamesdonkey-rsr7-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c33` / shell 27. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.648,-16.397,28.103),(17.357,-5.434,29.701))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c34`; bbox ((12.205,-15.188,28.199),(14.799,-12.608,28.199)) mm; projected patch area 4.314 mm²; height spread 0.000 mm; rear-reference separation 0.704 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.598 | 5.291 |
| 1 | 1.496 | 7.303 |
| 2 | unresolved | 7.709 |
| 3 | unresolved | 7.709 |
| 4 | 1.501 | 7.709 |
| 5 | unresolved | 7.709 |
| 6 | unresolved | 7.709 |
| 7 | 0.601 | 7.709 |
| 8 | 0.601 | 7.709 |
| 9 | 0.601 | 8.213 |
| 10 | 0.601 | 9.961 |
| 11 | 1.598 | 11.961 |
| 12 | 0.601 | 13.961 |
| 13 | 1.099 | 15.961 |
| 14 | unresolved | 17.289 |
| 15 | 1.598 | 17.309 |
| 16 | 1.598 | 17.309 |
| 17 | 1.598 | 17.309 |
| 18 | 1.448 | 17.309 |
| 19 | 1.448 | 17.309 |
| 20 | 1.448 | 17.309 |
| 21 | 1.598 | 17.309 |
| 22 | unresolved | 17.309 |
| 23 | unresolved | 17.309 |
| 24 | 1.119 | 21.760 |
| 25 | 1.066 | 25.361 |
| 26 | 1.074 | 26.712 |
| 27 | 1.086 | 27.433 |
| 28 | 1.079 | 27.831 |
| 29 | 1.067 | 28.060 |
| 30 | 1.056 | 28.170 |
| 31 | 1.055 | 28.200 |
| 32 | 1.066 | 28.236 |
| 33 | 1.077 | 28.269 |
| 34 | 1.089 | 28.301 |
| 35 | 1.086 | 28.329 |
| 36 | 1.077 | 28.355 |
| 37 | 1.083 | 28.379 |
| 38 | 1.094 | 28.402 |
| 39 | 1.103 | 28.426 |
| 40 | 1.096 | 28.444 |
| 41 | 1.087 | 28.462 |
| 42 | 1.104 | 28.480 |
| 43 | 1.115 | 28.498 |
| 44 | 1.099 | 27.019 |
| 45 | 1.105 | 24.956 |
| 46 | 1.097 | 24.507 |
| 47 | 1.101 | 24.410 |
| 48 | 1.092 | 24.410 |
| 49 | 1.110 | 24.410 |
| 50 | 1.108 | 24.410 |
| 51 | 1.107 | 24.401 |
| 52 | 1.100 | 24.386 |
| 53 | 1.109 | 24.367 |
| 54 | 1.112 | 24.338 |
| 55 | 1.114 | 24.304 |
| 56 | 1.119 | 24.267 |
| 57 | 1.110 | 24.225 |
| 58 | 1.125 | 24.172 |
| 59 | 1.144 | 24.112 |
| 60 | 1.122 | 24.051 |
| 61 | 1.123 | 23.978 |
| 62 | 1.134 | 23.906 |
| 63 | 1.136 | 24.101 |
| 64 | 1.139 | 26.703 |
| 65 | 1.131 | 26.480 |
| 66 | 1.132 | 26.177 |
| 67 | 1.137 | 25.771 |
| 68 | 1.149 | 25.252 |
| 69 | 1.164 | 24.575 |
| 70 | 1.157 | 23.688 |
| 71 | 1.192 | 22.577 |
| 72 | 1.156 | 21.172 |
| 73 | 1.168 | 19.175 |
| 74 | 1.184 | 16.322 |
| 75 | 1.685 | 12.471 |
| 76 | 1.381 | 6.245 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.423 mm. Polyline in [button-details.json](jamesdonkey-rsr7-ultra/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c26`, source role `pcb_assembly`. Outline bounding size (x × y) **(45.904,57.929) mm**; bbox `((-22.853,-8.482,4.096),(23.051,49.447,7.204))` mm.
- Substrate thickness: **0.600 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source mesh/node instances on each face: top 0, bottom 0. Geometric nearby-body candidates: top 6, bottom 8. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (16.902,38.194,6.900) | 0.997 | 0.989 | round candidate |
| (16.902,43.243,6.900) | 0.997 | 0.989 | round candidate |
| (16.902,33.143,6.900) | 0.997 | 0.989 | round candidate |
| (10.102,28.144,6.900) | 0.997 | 0.997 | round candidate |
| (10.102,33.193,6.900) | 0.997 | 0.997 | round candidate |
| (10.102,38.242,6.900) | 0.997 | 0.997 | round candidate |
| (-10.257,25.784,6.900) | 3.400 | 3.371 | round candidate |
| (-16.898,33.144,6.900) | 1.004 | 0.989 | round candidate |
| (-16.898,38.194,6.900) | 1.004 | 0.989 | round candidate |
| (-16.898,43.243,6.900) | 1.004 | 0.989 | round candidate |
| (-19.998,-6.276,6.900) | 3.400 | 3.386 | round candidate |
| (0.004,35.142,6.900) | 13.396 | 13.000 | round candidate |
| (20.002,-6.276,6.900) | 3.400 | 3.386 | round candidate |
| (0.004,3.430,6.900) | 9.600 | 17.917 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c19 wheel candidate | top | (-10.996,24.399) | (11.502,45.893) | 21.479 |
| n0:m0:p0:i0:c20 unknown | bottom | (-4.151,-5.243) | (4.151,11.062) | 9.204 |
| n0:m0:p0:i0:c18 wheel candidate | top | (-2.950,24.143) | (2.950,46.142) | 21.992 |
| n0:m0:p0:i0:c22 unknown | top | (-13.546,29.155) | (-6.746,41.129) | 18.694 |
| n0:m0:p0:i0:c24 right main switch candidate | top | (14.000,31.793) | (19.804,44.596) | 10.347 |
| n0:m0:p0:i0:c23 wheel candidate | top | (7.200,26.795) | (13.004,39.590) | 10.347 |
| n0:m0:p0:i0:c25 left main switch candidate | top | (-19.797,31.793) | (-14.000,44.596) | 10.347 |
| n0:m0:p0:i0:c21 unknown | bottom | (-4.474,42.507) | (4.481,50.143) | 4.265 |
| n0:m0:p0:i0:c17 unknown | bottom | (-5.947,18.331) | (5.954,23.637) | 5.753 |
| n0:m0:p0:i0:c13 unknown | bottom | (18.148,-8.131) | (21.849,-4.430) | 4.499 |
| n0:m0:p0:i0:c14 unknown | bottom | (-21.849,-8.131) | (-18.148,-4.430) | 4.499 |
| n0:m0:p0:i0:c12 unknown | bottom | (-12.110,23.930) | (-8.409,27.631) | 4.499 |
| n0:m0:p0:i0:c3 unknown | bottom | (14.154,45.783) | (17.855,49.483) | 4.499 |
| n0:m0:p0:i0:c4 unknown | bottom | (-17.848,45.783) | (-14.147,49.483) | 4.499 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](jamesdonkey-rsr7-ultra/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](jamesdonkey-rsr7-ultra/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](jamesdonkey-rsr7-ultra/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](jamesdonkey-rsr7-ultra/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
