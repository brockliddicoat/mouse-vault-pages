Generated: 2026-11-13T08:06:52.675990+00:00

# Tecware EX2

- Slug: `tecware-ex2`; brand: **Tecware**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=tecware-ex2); original file `tecware-ex2.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `b5dbdac413ad9307a83ef67410a9da669c0822ddc7630a1f76c50ea4e165460c`. 80,964 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.012,62.991,37.865) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.535297,-0.018288,1.947074)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 14,965 triangles and the lower shell has 10,543. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-tecware-ex2.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 14 geometric islands | (-31.50,-60.01,0.00) | (31.50,60.01,37.86) | (-0.94,3.63,13.30) | 80964 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.50,-60.01,0.00) | (31.50,60.01,37.86) | (-0.94,3.63,13.30) | 80964 | not closed/oriented |

### Geometric bodies and role candidates

14 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](tecware-ex2/parts-1.md). Machine-readable: [parts-1.json](tecware-ex2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c13 shell 0 | bottom shell candidate | (-31.50,-60.01,0.40) | (31.50,59.45,37.86) | (-0.20,-5.86,12.28) | 25526 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | right button candidate | (0.40,-16.87,8.42) | (30.01,60.01,35.87) | (14.84,25.93,22.75) | 4913 | not closed/oriented |
| n0:m0:p0:i0:c12 shell 2 | left button candidate | (-30.01,-16.87,8.42) | (-0.40,60.01,35.87) | (-14.84,25.93,22.75) | 4925 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | wheel candidate | (-11.35,20.73,3.90) | (12.55,45.73,28.90) | (0.31,33.23,16.40) | 4992 | 1034.979 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-24.55,37.10,0.00) | (24.54,53.30,0.60) | (-0.00,44.21,0.30) | 886 | 392.125 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | wheel candidate | (-3.00,20.19,3.36) | (3.00,46.26,29.44) | (0.00,33.23,16.40) | 18243 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-25.96,-54.86,0.00) | (25.96,-31.94,0.60) | (-0.00,-44.86,0.30) | 1392 | 290.906 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-7.20,-10.97,0.00) | (7.20,8.43,0.60) | (-0.00,-1.27,0.31) | 1180 | 64.018 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-20.50,-24.07,0.80) | (20.50,53.23,8.20) | (-0.39,11.62,6.50) | 3344 | 3994.968 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-30.90,-19.72,4.10) | (-15.00,24.07,26.49) | (-25.37,2.13,16.06) | 3388 | 1017.293 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-8.00,-14.08,1.43) | (8.00,15.91,12.45) | (-0.00,0.20,4.59) | 1284 | not closed/oriented |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-7.50,-11.27,14.75) | (7.50,21.20,35.24) | (-0.00,7.44,27.90) | 2104 | 672.326 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-4.47,46.83,2.60) | (4.46,54.23,6.36) | (-0.08,50.45,4.26) | 7799 | not closed/oriented |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (8.70,18.38,0.80) | (20.80,24.07,5.70) | (14.75,21.22,2.84) | 988 | 119.648 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c12` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-20.500,-16.874,26.599),(-5.505,3.630,28.598))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((-28.060,-14.867,26.027),(-6.999,-10.772,26.599)) mm; projected patch area 13.605 mm²; height spread 0.571 mm; rear-reference separation 1.000 mm.
  - `n0:m0:p0:i0:c10`; bbox ((-28.858,-14.596,24.855),(-24.302,-9.182,26.489)) mm; projected patch area 33.624 mm²; height spread 1.634 mm; rear-reference separation 1.955 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.000 | 10.602 |
| 1 | 2.000 | 14.257 |
| 2 | 2.000 | 14.953 |
| 3 | 2.000 | 14.995 |
| 4 | 2.000 | 14.995 |
| 5 | 2.000 | 14.995 |
| 6 | 2.000 | 14.995 |
| 7 | 1.497 | 14.995 |
| 8 | 2.000 | 14.995 |
| 9 | 2.000 | 14.995 |
| 10 | 2.000 | 14.995 |
| 11 | 2.000 | 14.995 |
| 12 | 2.000 | 14.995 |
| 13 | 2.000 | 14.995 |
| 14 | 2.000 | 14.995 |
| 15 | 2.000 | 14.995 |
| 16 | 2.000 | 14.995 |
| 17 | 2.000 | 14.995 |
| 18 | unresolved | 14.995 |
| 19 | 1.502 | 14.995 |
| 20 | 1.502 | 14.995 |
| 21 | 4.635 | 25.031 |
| 22 | 1.602 | 25.910 |
| 23 | 1.174 | 26.215 |
| 24 | 1.181 | 26.310 |
| 25 | 1.174 | 26.390 |
| 26 | 1.196 | 26.471 |
| 27 | 1.243 | 25.813 |
| 28 | 1.205 | 24.900 |
| 29 | 1.201 | 24.720 |
| 30 | 1.197 | 24.785 |
| 31 | 1.193 | 24.863 |
| 32 | 1.186 | 24.928 |
| 33 | 1.188 | 24.989 |
| 34 | 1.182 | 25.050 |
| 35 | 1.197 | 25.112 |
| 36 | 1.201 | 25.356 |
| 37 | 1.592 | 26.157 |
| 38 | 1.582 | 27.257 |
| 39 | 1.216 | 27.306 |
| 40 | 1.212 | 27.408 |
| 41 | 1.229 | 28.312 |
| 42 | 1.210 | 29.473 |
| 43 | 1.257 | 29.516 |
| 44 | 1.201 | 26.036 |
| 45 | 1.234 | 25.540 |
| 46 | 1.209 | 25.477 |
| 47 | 1.183 | 25.498 |
| 48 | 1.184 | 25.502 |
| 49 | 1.197 | 25.504 |
| 50 | 1.566 | 25.506 |
| 51 | 1.180 | 25.494 |
| 52 | 1.248 | 25.460 |
| 53 | 1.201 | 25.426 |
| 54 | 1.196 | 25.392 |
| 55 | 1.189 | 25.358 |
| 56 | 1.193 | 25.284 |
| 57 | 1.195 | 25.187 |
| 58 | 1.206 | 25.089 |
| 59 | 1.240 | 24.990 |
| 60 | 1.240 | 24.809 |
| 61 | 1.622 | 24.628 |
| 62 | 1.244 | 24.570 |
| 63 | 1.212 | 24.913 |
| 64 | 1.224 | 27.953 |
| 65 | 1.240 | 27.540 |
| 66 | 1.628 | 27.092 |
| 67 | 1.629 | 26.514 |
| 68 | 1.653 | 25.785 |
| 69 | 1.668 | 24.965 |
| 70 | 1.690 | 23.919 |
| 71 | 1.681 | 22.661 |
| 72 | 1.669 | 21.195 |
| 73 | 1.686 | 19.332 |
| 74 | 1.697 | 16.965 |
| 75 | 1.710 | 13.835 |
| 76 | 2.562 | 9.273 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.325 mm. Polyline in [button-details.json](tecware-ex2/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c11` / source mesh 0 / island 11. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((5.498,-16.874,26.599),(20.500,3.630,28.598))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((6.999,-14.867,26.599),(18.998,-12.384,26.599)) mm; projected patch area 7.471 mm²; height spread 0.000 mm; rear-reference separation 1.000 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.000 | 10.602 |
| 1 | 2.000 | 14.253 |
| 2 | 2.000 | 14.955 |
| 3 | 2.000 | 15.002 |
| 4 | 2.000 | 15.002 |
| 5 | 2.000 | 15.002 |
| 6 | 2.000 | 15.002 |
| 7 | 2.000 | 15.002 |
| 8 | 2.000 | 15.002 |
| 9 | 2.000 | 15.002 |
| 10 | 2.000 | 15.002 |
| 11 | 2.000 | 15.002 |
| 12 | 2.000 | 15.002 |
| 13 | 2.000 | 15.002 |
| 14 | 2.000 | 15.002 |
| 15 | 2.000 | 15.002 |
| 16 | 2.000 | 15.002 |
| 17 | 2.000 | 15.002 |
| 18 | unresolved | 15.002 |
| 19 | 1.742 | 15.002 |
| 20 | 1.502 | 15.002 |
| 21 | 4.635 | 25.029 |
| 22 | 1.615 | 25.902 |
| 23 | 1.175 | 26.211 |
| 24 | 1.182 | 26.308 |
| 25 | 1.175 | 26.386 |
| 26 | 1.196 | 26.464 |
| 27 | 1.242 | 25.810 |
| 28 | 1.205 | 24.895 |
| 29 | 1.202 | 24.716 |
| 30 | 1.197 | 24.783 |
| 31 | 1.193 | 24.863 |
| 32 | 1.187 | 24.926 |
| 33 | 1.188 | 24.986 |
| 34 | 1.183 | 25.045 |
| 35 | 1.198 | 25.105 |
| 36 | 1.201 | 25.352 |
| 37 | 1.591 | 26.153 |
| 38 | 1.582 | 27.254 |
| 39 | 1.218 | 27.302 |
| 40 | 1.214 | 27.403 |
| 41 | 1.230 | 28.310 |
| 42 | 1.211 | 29.468 |
| 43 | 1.258 | 29.510 |
| 44 | 1.202 | 26.033 |
| 45 | 1.232 | 25.541 |
| 46 | 1.208 | 25.475 |
| 47 | 1.182 | 25.497 |
| 48 | 1.183 | 25.502 |
| 49 | 1.197 | 25.504 |
| 50 | 1.565 | 25.506 |
| 51 | 1.181 | 25.494 |
| 52 | 1.247 | 25.458 |
| 53 | 1.200 | 25.423 |
| 54 | 1.196 | 25.387 |
| 55 | 1.189 | 25.352 |
| 56 | 1.193 | 25.277 |
| 57 | 1.195 | 25.179 |
| 58 | 1.206 | 25.082 |
| 59 | 1.239 | 24.983 |
| 60 | 1.241 | 24.805 |
| 61 | 1.622 | 24.627 |
| 62 | 1.240 | 24.571 |
| 63 | 1.212 | 24.915 |
| 64 | 1.224 | 27.945 |
| 65 | 1.240 | 27.532 |
| 66 | 1.628 | 27.085 |
| 67 | 1.628 | 26.507 |
| 68 | 1.654 | 25.781 |
| 69 | 1.669 | 24.965 |
| 70 | 1.691 | 23.919 |
| 71 | 1.682 | 22.657 |
| 72 | 1.669 | 21.189 |
| 73 | 1.686 | 19.332 |
| 74 | 1.696 | 16.963 |
| 75 | 1.709 | 13.828 |
| 76 | 2.563 | 9.273 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.302 mm. Polyline in [button-details.json](tecware-ex2/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](tecware-ex2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](tecware-ex2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](tecware-ex2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
