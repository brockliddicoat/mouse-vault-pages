Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark X6

- Slug: `attack-shark-x6`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-x6); original file `attack-shark-x6.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `4368a35da4769321f65b36e7488a284dc6452b3b228b2be7142eb05e5fd96fd0`. 583,452 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (118.351,62.155,37.753) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.368386,-0.021581,0.747803)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 130,019 triangles and the lower shell has 111,437. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-x6.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 18 geometric islands | (-31.08,-59.18,0.00) | (31.08,59.18,37.75) | (-0.51,2.32,13.85) | 583452 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.08,-59.18,0.00) | (31.08,59.18,37.75) | (-0.51,2.32,13.85) | 583452 | not closed/oriented |

### Geometric bodies and role candidates

18 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-x6/parts-1.md). Machine-readable: [parts-1.json](attack-shark-x6/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c2 shell 0 | bottom shell candidate | (-31.08,-59.18,0.00) | (31.08,59.02,37.75) | (0.05,-3.22,13.14) | 249160 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | right button candidate | (0.35,-19.02,10.98) | (27.94,59.18,34.52) | (14.85,25.45,22.44) | 14481 | not closed/oriented |
| n0:m0:p0:i0:c10 shell 2 | left button candidate | (-27.94,-19.02,10.98) | (-0.35,59.18,34.52) | (-14.88,26.51,22.48) | 14484 | 1900.788 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | wheel candidate | (-9.50,18.99,3.30) | (12.50,44.98,29.31) | (0.15,31.98,16.30) | 228207 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-22.77,43.98,0.01) | (22.77,54.00,0.51) | (0.00,48.11,0.26) | 608 | 171.575 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (-31.00,-18.01,7.10) | (-24.06,24.38,24.69) | (-27.46,2.80,15.68) | 9682 | 586.018 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (-8.00,-12.24,1.28) | (8.00,17.76,12.80) | (0.00,1.48,4.46) | 6313 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (-9.43,-7.96,1.56) | (9.43,13.40,10.76) | (0.01,2.62,4.37) | 24287 | not closed/oriented |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-8.00,-11.52,2.30) | (8.00,9.48,12.80) | (0.00,-2.08,5.07) | 10972 | 828.731 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (-4.20,-11.02,25.98) | (4.20,25.71,37.66) | (0.00,9.91,32.30) | 8864 | 305.681 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-7.25,-46.76,1.70) | (7.25,-40.26,20.00) | (0.00,-43.52,9.65) | 3350 | 1231.118 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-4.47,44.68,3.05) | (4.47,52.49,7.30) | (0.00,48.00,4.66) | 2220 | 99.504 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | unknown | (15.50,-18.22,0.51) | (25.00,-5.21,6.26) | (19.57,-11.71,3.08) | 2576 | 150.916 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-7.00,-20.92,1.50) | (7.00,-14.67,6.30) | (-0.00,-17.77,3.47) | 2204 | 114.573 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-25.55,-15.96,0.51) | (-15.25,-7.47,3.80) | (-19.68,-11.72,2.40) | 2356 | 96.219 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-1.90,-7.52,30.20) | (1.90,-3.62,37.46) | (0.00,-5.75,33.68) | 1132 | 51.622 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-5.40,-25.92,2.80) | (-1.60,-22.12,8.50) | (-3.50,-24.02,4.05) | 1278 | 9.778 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (1.60,-25.92,2.80) | (5.40,-22.12,8.50) | (3.50,-24.02,4.05) | 1278 | 9.778 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c10` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-18.002,-19.017,23.998),(-9.998,-9.929,25.501))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c2`; bbox ((-23.745,-20.123,22.004),(-0.368,-14.517,23.500)) mm; projected patch area 9.662 mm²; height spread 1.495 mm; rear-reference separation 1.250 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.503 | 5.002 |
| 1 | 1.216 | 7.822 |
| 2 | 1.196 | 8.004 |
| 3 | 1.196 | 8.004 |
| 4 | 1.196 | 8.004 |
| 5 | 1.214 | 8.004 |
| 6 | 0.896 | 8.004 |
| 7 | 0.896 | 8.004 |
| 8 | 0.896 | 8.004 |
| 9 | 0.896 | 8.004 |
| 10 | 0.896 | 8.993 |
| 11 | 1.495 | 11.002 |
| 12 | 0.896 | 12.636 |
| 13 | 0.896 | 13.003 |
| 14 | 0.896 | 13.003 |
| 15 | 1.259 | 13.003 |
| 16 | 0.896 | 13.003 |
| 17 | 1.495 | 13.003 |
| 18 | unresolved | 13.003 |
| 19 | unresolved | 13.003 |
| 20 | unresolved | 13.003 |
| 21 | 1.495 | 13.003 |
| 22 | unresolved | 13.003 |
| 23 | unresolved | 13.003 |
| 24 | 0.997 | 13.003 |
| 25 | 0.997 | 13.003 |
| 26 | 2.048 | 22.463 |
| 27 | 1.152 | 22.904 |
| 28 | 1.151 | 22.952 |
| 29 | 1.152 | 22.998 |
| 30 | 1.154 | 23.038 |
| 31 | 1.150 | 23.081 |
| 32 | 1.149 | 23.113 |
| 33 | 1.147 | 23.149 |
| 34 | 1.145 | 23.180 |
| 35 | 1.145 | 23.210 |
| 36 | 1.144 | 23.232 |
| 37 | 1.138 | 23.257 |
| 38 | 1.140 | 23.277 |
| 39 | 1.140 | 23.293 |
| 40 | 1.157 | 23.309 |
| 41 | 1.141 | 23.319 |
| 42 | 1.154 | 23.326 |
| 43 | 1.137 | 23.334 |
| 44 | 1.133 | 23.334 |
| 45 | 1.133 | 23.334 |
| 46 | 1.134 | 23.330 |
| 47 | 1.134 | 23.321 |
| 48 | 1.135 | 23.315 |
| 49 | 1.134 | 23.299 |
| 50 | 1.134 | 23.286 |
| 51 | 1.131 | 23.269 |
| 52 | 1.133 | 23.248 |
| 53 | 1.134 | 23.223 |
| 54 | 1.130 | 23.194 |
| 55 | 1.129 | 23.164 |
| 56 | 1.152 | 23.130 |
| 57 | 1.148 | 23.095 |
| 58 | 1.146 | 23.056 |
| 59 | 1.140 | 23.013 |
| 60 | 1.140 | 22.968 |
| 61 | 1.140 | 22.916 |
| 62 | 1.144 | 22.864 |
| 63 | 1.140 | 22.859 |
| 64 | 1.951 | 23.440 |
| 65 | 1.150 | 26.943 |
| 66 | 1.155 | 26.881 |
| 67 | 1.156 | 26.813 |
| 68 | 1.154 | 26.740 |
| 69 | 1.158 | 26.202 |
| 70 | 1.168 | 25.370 |
| 71 | 1.164 | 24.348 |
| 72 | 1.174 | 23.030 |
| 73 | 1.171 | 21.304 |
| 74 | 1.180 | 18.859 |
| 75 | 1.180 | 15.869 |
| 76 | 1.181 | 12.644 |
| 77 | 2.261 | 8.984 |
| 78 | 1.802 | 3.326 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.611 mm. Polyline in [button-details.json](attack-shark-x6/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c9` / source mesh 0 / island 9. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.998,-19.017,23.998),(18.002,-9.929,25.501))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c2`; bbox ((0.368,-20.123,22.004),(14.954,-14.907,23.500)) mm; projected patch area 7.425 mm²; height spread 1.495 mm; rear-reference separation 1.250 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.503 | 5.002 |
| 1 | 1.216 | 7.823 |
| 2 | 1.196 | 8.004 |
| 3 | 1.196 | 8.004 |
| 4 | 1.196 | 8.004 |
| 5 | 1.214 | 8.004 |
| 6 | 0.896 | 8.004 |
| 7 | 0.896 | 8.004 |
| 8 | 0.896 | 8.004 |
| 9 | 0.896 | 8.004 |
| 10 | 0.896 | 8.993 |
| 11 | 1.495 | 11.002 |
| 12 | 0.896 | 12.636 |
| 13 | 0.896 | 13.003 |
| 14 | 0.896 | 13.003 |
| 15 | 1.256 | 13.003 |
| 16 | 0.896 | 13.003 |
| 17 | 1.495 | 13.003 |
| 18 | unresolved | 13.003 |
| 19 | unresolved | 13.003 |
| 20 | unresolved | 13.003 |
| 21 | 1.495 | 13.003 |
| 22 | unresolved | 13.003 |
| 23 | unresolved | 13.003 |
| 24 | 0.997 | 13.003 |
| 25 | 0.997 | 13.003 |
| 26 | 2.049 | 22.463 |
| 27 | 1.150 | 22.908 |
| 28 | 1.151 | 22.955 |
| 29 | 1.153 | 23.002 |
| 30 | 1.153 | 23.045 |
| 31 | 1.152 | 23.082 |
| 32 | 1.150 | 23.119 |
| 33 | 1.147 | 23.153 |
| 34 | 1.147 | 23.182 |
| 35 | 1.145 | 23.210 |
| 36 | 1.142 | 23.236 |
| 37 | 1.137 | 23.261 |
| 38 | 1.140 | 23.277 |
| 39 | 1.140 | 23.297 |
| 40 | 1.157 | 23.310 |
| 41 | 1.140 | 23.319 |
| 42 | 1.154 | 23.328 |
| 43 | 1.137 | 23.334 |
| 44 | 1.132 | 23.334 |
| 45 | 1.131 | 23.334 |
| 46 | 1.133 | 23.330 |
| 47 | 1.134 | 23.326 |
| 48 | 1.135 | 23.318 |
| 49 | 1.134 | 23.304 |
| 50 | 1.135 | 23.288 |
| 51 | 1.132 | 23.269 |
| 52 | 1.134 | 23.248 |
| 53 | 1.135 | 23.224 |
| 54 | 1.130 | 23.198 |
| 55 | 1.129 | 23.167 |
| 56 | 1.152 | 23.133 |
| 57 | 1.147 | 23.098 |
| 58 | 1.145 | 23.058 |
| 59 | 1.140 | 23.014 |
| 60 | 1.140 | 22.968 |
| 61 | 1.140 | 22.920 |
| 62 | 1.144 | 22.867 |
| 63 | 1.140 | 22.864 |
| 64 | 1.952 | 23.439 |
| 65 | 1.150 | 26.941 |
| 66 | 1.155 | 26.874 |
| 67 | 1.157 | 26.806 |
| 68 | 1.155 | 26.736 |
| 69 | 1.159 | 26.197 |
| 70 | 1.168 | 25.368 |
| 71 | 1.165 | 24.340 |
| 72 | 1.174 | 23.023 |
| 73 | 1.170 | 21.301 |
| 74 | 1.180 | 18.851 |
| 75 | 1.180 | 15.869 |
| 76 | 1.182 | 12.640 |
| 77 | 2.260 | 8.976 |
| 78 | 1.801 | 3.321 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.588 mm. Polyline in [button-details.json](attack-shark-x6/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-x6/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-x6/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-x6/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
