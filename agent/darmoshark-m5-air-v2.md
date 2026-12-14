Generated: 2026-11-13T08:06:52.675990+00:00

# Darmoshark M5 Air V2

- Slug: `darmoshark-m5-air-v2`; brand: **Darmoshark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=darmoshark-m5-air-v2); original file `darmoshark-m5.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `a637cf846822cddfb470aae8dd38e5ea8594cfad0ff014271e1399c91ec98f12`. 70,715 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (91.703,57.519,35.768) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(1.178847,-10.457542,-0.236807)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 17,218 triangles and the lower shell has 13,513. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-darmoshark-m5-v2.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 20 geometric islands | (-28.76,-45.85,0.00) | (28.76,45.85,35.77) | (-1.18,1.98,12.21) | 70715 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-28.76,-45.85,0.00) | (28.76,45.85,35.77) | (-1.18,1.98,12.21) | 70715 | not closed/oriented |

### Geometric bodies and role candidates

20 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](darmoshark-m5-air-v2/parts-1.md). Machine-readable: [parts-1.json](darmoshark-m5-air-v2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c5 shell 1 | bottom shell candidate | (-28.32,-45.85,0.00) | (28.76,45.85,35.77) | (-0.30,-1.56,10.69) | 32436 | not closed/oriented |
| n0:m0:p0:i0:c7 shell 17 | right button candidate | (0.42,-27.49,9.60) | (25.53,45.37,34.60) | (13.41,15.93,22.20) | 2184 | 1447.154 |
| n0:m0:p0:i0:c6 shell 2 | left button candidate | (-25.09,-27.49,9.61) | (0.02,45.37,34.60) | (-12.95,15.94,22.20) | 2186 | 1446.090 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | wheel candidate | (-3.38,10.09,5.10) | (3.72,32.08,27.10) | (0.20,21.09,16.10) | 5528 | 392.087 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | left main switch candidate | (-17.68,14.66,2.15) | (-11.88,27.46,14.45) | (-14.79,20.89,10.23) | 4566 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | right main switch candidate | (12.32,14.66,2.15) | (18.12,27.46,14.45) | (15.21,20.88,10.24) | 4570 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-19.28,-40.42,2.20) | (19.72,-18.92,8.20) | (0.22,-29.73,6.66) | 584 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (5.82,12.66,2.15) | (11.62,29.52,14.45) | (8.72,21.09,10.24) | 9134 | not closed/oriented |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-10.03,-39.91,1.20) | (10.47,-19.41,7.20) | (0.22,-29.66,4.20) | 12 | 2521.141 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-28.76,-13.41,5.10) | (-21.18,12.11,26.11) | (-25.63,-0.64,15.57) | 1142 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | unknown | (-5.78,-8.91,1.93) | (6.22,6.09,10.70) | (0.22,-0.98,6.03) | 1542 | 663.459 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-22.98,-8.91,6.00) | (-20.18,9.09,23.50) | (-20.96,-0.03,13.29) | 60 | 313.390 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (-10.83,15.28,1.45) | (-5.93,26.89,19.69) | (-9.17,21.09,10.94) | 1073 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-4.25,32.47,3.44) | (4.69,40.29,7.70) | (0.22,36.30,5.10) | 1108 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-10.83,16.18,1.45) | (-5.53,25.99,20.20) | (-8.00,21.09,14.68) | 444 | 259.148 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-9.53,18.59,13.60) | (11.22,23.58,18.60) | (1.57,21.09,16.10) | 602 | 130.706 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-24.48,-7.34,15.40) | (-20.38,-2.49,24.10) | (-22.53,-4.91,19.78) | 1223 | not closed/oriented |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-24.48,2.66,12.40) | (-20.38,7.51,21.10) | (-22.53,5.09,16.78) | 1223 | not closed/oriented |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (-23.43,-5.78,0.00) | (-12.03,2.99,4.60) | (-16.98,-2.06,1.85) | 966 | 66.084 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-17.38,-5.64,5.00) | (-12.18,-0.44,6.70) | (-14.78,-3.05,6.12) | 132 | 27.265 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c6` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-14.783,-27.486,28.401),(-9.779,-11.343,29.700))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c5`; bbox ((-13.210,-25.936,27.802),(-11.352,-24.033,27.802)) mm; projected patch area 1.651 mm²; height spread 0.000 mm; rear-reference separation 1.248 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.299 | 0.998 |
| 1 | 1.265 | 4.442 |
| 2 | unresolved | 5.003 |
| 3 | unresolved | 5.004 |
| 4 | 1.276 | 5.004 |
| 5 | 0.498 | 5.004 |
| 6 | 0.498 | 5.004 |
| 7 | 0.498 | 5.004 |
| 8 | 1.240 | 5.004 |
| 9 | 1.269 | 7.061 |
| 10 | 1.299 | 9.302 |
| 11 | 0.498 | 11.544 |
| 12 | 0.901 | 12.997 |
| 13 | 0.901 | 12.997 |
| 14 | 1.299 | 12.997 |
| 15 | unresolved | 12.997 |
| 16 | unresolved | 12.997 |
| 17 | 1.236 | 12.997 |
| 18 | 1.299 | 12.997 |
| 19 | unresolved | 12.997 |
| 20 | unresolved | 12.997 |
| 21 | 0.901 | 18.745 |
| 22 | 3.241 | 18.802 |
| 23 | 1.165 | 22.858 |
| 24 | 1.179 | 23.783 |
| 25 | 1.175 | 24.171 |
| 26 | 1.182 | 24.247 |
| 27 | 1.184 | 24.291 |
| 28 | 1.181 | 24.335 |
| 29 | 1.198 | 24.377 |
| 30 | 1.202 | 24.420 |
| 31 | 1.217 | 24.458 |
| 32 | 1.220 | 24.497 |
| 33 | 1.211 | 24.535 |
| 34 | 1.214 | 24.572 |
| 35 | 1.214 | 24.607 |
| 36 | 0.737 | 24.641 |
| 37 | 0.807 | 24.674 |
| 38 | 1.224 | 24.705 |
| 39 | 1.221 | 24.735 |
| 40 | 1.219 | 24.765 |
| 41 | 1.228 | 23.291 |
| 42 | 1.249 | 21.867 |
| 43 | 1.252 | 21.297 |
| 44 | 1.247 | 21.097 |
| 45 | 1.242 | 21.092 |
| 46 | 1.238 | 21.112 |
| 47 | 1.240 | 21.131 |
| 48 | 1.248 | 21.150 |
| 49 | 1.248 | 21.168 |
| 50 | 1.249 | 21.187 |
| 51 | 1.247 | 21.205 |
| 52 | 1.250 | 21.222 |
| 53 | 1.255 | 21.235 |
| 54 | 1.254 | 21.247 |
| 55 | 1.256 | 21.259 |
| 56 | 1.257 | 21.269 |
| 57 | 1.257 | 21.280 |
| 58 | 1.258 | 21.288 |
| 59 | 1.262 | 21.295 |
| 60 | 1.264 | 21.300 |
| 61 | 1.263 | 21.304 |
| 62 | 1.262 | 21.307 |
| 63 | 1.267 | 21.309 |
| 64 | 1.259 | 20.740 |
| 65 | 1.270 | 19.360 |
| 66 | 1.278 | 17.804 |
| 67 | 1.279 | 16.049 |
| 68 | 1.283 | 14.081 |
| 69 | 1.286 | 11.868 |
| 70 | 1.291 | 9.381 |
| 71 | 1.301 | 6.605 |
| 72 | 1.727 | 3.461 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.789 mm. Polyline in [button-details.json](darmoshark-m5-air-v2/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c7` / shell 17. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((10.221,-27.486,28.401),(15.219,-11.343,29.700))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c5`; bbox ((11.771,-25.936,27.802),(13.669,-24.033,27.802)) mm; projected patch area 1.665 mm²; height spread 0.000 mm; rear-reference separation 1.248 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.299 | 1.004 |
| 1 | 1.265 | 4.448 |
| 2 | unresolved | 4.998 |
| 3 | unresolved | 4.999 |
| 4 | 1.276 | 4.999 |
| 5 | 0.498 | 4.999 |
| 6 | 0.498 | 4.999 |
| 7 | 0.498 | 4.999 |
| 8 | 1.241 | 4.999 |
| 9 | 1.269 | 7.058 |
| 10 | 1.299 | 9.303 |
| 11 | 0.498 | 11.548 |
| 12 | 0.901 | 13.003 |
| 13 | 0.901 | 13.003 |
| 14 | 1.299 | 13.003 |
| 15 | unresolved | 13.003 |
| 16 | unresolved | 13.003 |
| 17 | 1.237 | 13.003 |
| 18 | 1.299 | 13.003 |
| 19 | unresolved | 13.003 |
| 20 | unresolved | 13.003 |
| 21 | 0.901 | 18.747 |
| 22 | 3.238 | 18.802 |
| 23 | 1.168 | 22.853 |
| 24 | 1.169 | 23.797 |
| 25 | 1.172 | 24.169 |
| 26 | 1.181 | 24.247 |
| 27 | 1.184 | 24.291 |
| 28 | 1.180 | 24.334 |
| 29 | 1.197 | 24.375 |
| 30 | 1.202 | 24.416 |
| 31 | 1.217 | 24.454 |
| 32 | 1.217 | 24.493 |
| 33 | 1.210 | 24.533 |
| 34 | 1.213 | 24.569 |
| 35 | 1.214 | 24.601 |
| 36 | 0.750 | 24.634 |
| 37 | 0.821 | 24.667 |
| 38 | 1.224 | 24.700 |
| 39 | 1.220 | 24.731 |
| 40 | 1.216 | 24.759 |
| 41 | 1.229 | 23.282 |
| 42 | 1.248 | 21.879 |
| 43 | 1.255 | 21.301 |
| 44 | 1.251 | 21.086 |
| 45 | 1.247 | 21.085 |
| 46 | 1.241 | 21.109 |
| 47 | 1.239 | 21.130 |
| 48 | 1.246 | 21.151 |
| 49 | 1.248 | 21.170 |
| 50 | 1.248 | 21.185 |
| 51 | 1.246 | 21.200 |
| 52 | 1.244 | 21.214 |
| 53 | 1.249 | 21.229 |
| 54 | 1.253 | 21.244 |
| 55 | 1.254 | 21.258 |
| 56 | 1.255 | 21.266 |
| 57 | 1.256 | 21.274 |
| 58 | 1.257 | 21.282 |
| 59 | 1.259 | 21.290 |
| 60 | 1.263 | 21.297 |
| 61 | 1.257 | 21.302 |
| 62 | 1.256 | 21.304 |
| 63 | 1.275 | 21.307 |
| 64 | 1.253 | 20.733 |
| 65 | 1.263 | 19.360 |
| 66 | 1.276 | 17.804 |
| 67 | 1.280 | 16.049 |
| 68 | 1.280 | 14.079 |
| 69 | 1.286 | 11.864 |
| 70 | 1.291 | 9.379 |
| 71 | 1.300 | 6.599 |
| 72 | 1.721 | 3.460 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 1.789 mm. Polyline in [button-details.json](darmoshark-m5-air-v2/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](darmoshark-m5-air-v2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](darmoshark-m5-air-v2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](darmoshark-m5-air-v2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
