Generated: 2026-11-13T08:06:52.675990+00:00

# Attack Shark X11 Pro V2

- Slug: `attack-shark-x11-pro-v2`; brand: **Attack Shark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=attack-shark-x11-pro-v2); original file `attack-shark-mega-b2.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `a1699441c21c1ab1cc090359feed96a2367036981413a0f1f60c03ab62fc639c`. 547,392 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (128.246,64.048,40.079) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.015124,0.017212,0.434860)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 214,401 triangles and the lower shell has 93,149. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-attack-shark-mega-b2.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 15 geometric islands | (-32.02,-64.12,0.00) | (32.02,64.12,40.08) | (-1.01,4.00,14.45) | 547392 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.02,-64.12,0.00) | (32.02,64.12,40.08) | (-1.01,4.00,14.45) | 547392 | not closed/oriented |

### Geometric bodies and role candidates

15 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](attack-shark-x11-pro-v2/parts-1.md). Machine-readable: [parts-1.json](attack-shark-x11-pro-v2/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c13 shell 0 | bottom shell candidate | (-32.02,-64.12,0.30) | (32.02,61.74,40.08) | (-0.03,-1.55,12.81) | 308533 | not closed/oriented |
| n0:m0:p0:i0:c14 shell 12 | right button candidate | (0.31,-22.13,11.02) | (29.35,64.12,39.41) | (14.85,24.63,27.25) | 27866 | 2588.918 |
| n0:m0:p0:i0:c8 shell 2 | left button candidate | (-29.35,-22.13,11.02) | (-0.31,64.12,39.41) | (-14.85,24.63,27.25) | 28076 | 2589.002 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | wheel candidate | (-10.50,20.72,6.36) | (11.00,47.41,33.05) | (0.22,34.07,19.67) | 136917 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-24.98,32.72,0.00) | (24.98,50.06,0.60) | (0.00,40.57,0.30) | 664 | 463.463 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-27.10,-59.16,0.00) | (27.10,-25.25,0.60) | (0.00,-44.49,0.30) | 1360 | 412.584 |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-7.45,-5.71,0.10) | (7.45,14.24,0.70) | (0.00,4.26,0.40) | 928 | 84.747 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-31.70,-20.93,4.11) | (-22.85,24.93,27.16) | (-26.53,2.30,18.52) | 5964 | 1182.540 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-9.42,-6.14,1.51) | (9.42,15.21,10.71) | (0.01,4.44,4.31) | 24188 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-7.98,-8.36,1.39) | (7.98,12.54,12.06) | (-0.02,1.08,4.85) | 5982 | 851.452 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-3.13,-3.67,21.15) | (3.13,8.22,38.50) | (-0.00,0.67,30.75) | 3086 | 286.141 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (10.50,-1.17,0.30) | (19.50,29.19,6.55) | (15.00,11.79,2.24) | 1790 | 193.442 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | unknown | (-19.20,-3.33,0.30) | (-10.80,10.77,6.60) | (-15.08,3.63,2.58) | 1150 | 191.456 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-2.23,-2.02,33.40) | (2.83,0.05,39.84) | (0.07,-0.99,36.41) | 432 | 49.909 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | unknown | (13.53,11.30,0.40) | (16.47,14.24,4.80) | (15.00,12.77,3.02) | 456 | 22.441 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c8` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-17.723,-22.134,30.099),(-9.722,-14.517,31.594))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((-14.967,-20.137,30.099),(-12.470,-17.632,30.099)) mm; projected patch area 3.769 mm²; height spread 0.000 mm; rear-reference separation 0.748 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 4.005 |
| 1 | 1.346 | 7.466 |
| 2 | 1.495 | 8.000 |
| 3 | 1.495 | 8.000 |
| 4 | 1.495 | 8.000 |
| 5 | 1.467 | 8.000 |
| 6 | 1.495 | 8.000 |
| 7 | 1.495 | 8.000 |
| 8 | 1.495 | 8.831 |
| 9 | 1.495 | 10.833 |
| 10 | 1.495 | 12.836 |
| 11 | 1.495 | 14.349 |
| 12 | 1.495 | 14.349 |
| 13 | 1.495 | 14.349 |
| 14 | 1.495 | 14.349 |
| 15 | 1.495 | 14.349 |
| 16 | 1.495 | 14.349 |
| 17 | 1.095 | 14.349 |
| 18 | 1.166 | 14.349 |
| 19 | 1.147 | 14.349 |
| 20 | 1.147 | 14.349 |
| 21 | 1.180 | 14.349 |
| 22 | 1.495 | 14.349 |
| 23 | unresolved | 14.349 |
| 24 | 1.495 | 14.349 |
| 25 | 5.294 | 16.308 |
| 26 | unresolved | 24.728 |
| 27 | 1.159 | 25.716 |
| 28 | 1.153 | 26.284 |
| 29 | 1.155 | 26.557 |
| 30 | 1.161 | 26.665 |
| 31 | 1.162 | 26.766 |
| 32 | 1.170 | 26.859 |
| 33 | 1.172 | 26.960 |
| 34 | 1.184 | 27.058 |
| 35 | 1.191 | 27.154 |
| 36 | 1.216 | 27.247 |
| 37 | 1.206 | 27.334 |
| 38 | 1.213 | 27.427 |
| 39 | 1.214 | 27.511 |
| 40 | 1.207 | 27.596 |
| 41 | 1.209 | 27.680 |
| 42 | 1.215 | 27.766 |
| 43 | 1.219 | 27.843 |
| 44 | 1.230 | 27.920 |
| 45 | 1.234 | 27.996 |
| 46 | 1.239 | 28.072 |
| 47 | 1.248 | 28.141 |
| 48 | 1.253 | 28.209 |
| 49 | 1.256 | 28.277 |
| 50 | 1.274 | 24.696 |
| 51 | 1.277 | 23.953 |
| 52 | 1.269 | 23.974 |
| 53 | 1.272 | 24.030 |
| 54 | 1.278 | 24.089 |
| 55 | 1.280 | 24.141 |
| 56 | 1.279 | 24.192 |
| 57 | 1.283 | 24.244 |
| 58 | 1.285 | 24.295 |
| 59 | 1.294 | 24.339 |
| 60 | 1.302 | 24.383 |
| 61 | 1.305 | 24.420 |
| 62 | 1.312 | 24.461 |
| 63 | 1.302 | 24.488 |
| 64 | 1.306 | 24.516 |
| 65 | 1.302 | 24.533 |
| 66 | 1.307 | 24.563 |
| 67 | 1.307 | 24.564 |
| 68 | 1.308 | 24.551 |
| 69 | 1.294 | 24.533 |
| 70 | 1.310 | 24.498 |
| 71 | 1.296 | 24.451 |
| 72 | 1.300 | 24.390 |
| 73 | 1.280 | 24.313 |
| 74 | 1.315 | 24.221 |
| 75 | 1.313 | 24.108 |
| 76 | 1.311 | 23.985 |
| 77 | 1.304 | 23.749 |
| 78 | 1.322 | 21.651 |
| 79 | 1.339 | 19.364 |
| 80 | 1.382 | 16.850 |
| 81 | 1.384 | 14.189 |
| 82 | 1.394 | 11.602 |
| 83 | 1.404 | 9.163 |
| 84 | 2.038 | 6.787 |
| 85 | 1.849 | 4.388 |
| 86 | 0.746 | 1.588 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.103 mm. Polyline in [button-details.json](attack-shark-x11-pro-v2/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c14` / shell 12. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.722,-22.134,30.099),(17.723,-14.517,31.594))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c13`; bbox ((12.470,-20.137,30.099),(14.967,-17.632,30.099)) mm; projected patch area 3.768 mm²; height spread 0.000 mm; rear-reference separation 0.748 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 4.005 |
| 1 | 1.346 | 7.466 |
| 2 | 1.495 | 8.000 |
| 3 | 1.495 | 8.000 |
| 4 | 1.495 | 8.000 |
| 5 | 1.467 | 8.000 |
| 6 | 1.495 | 8.000 |
| 7 | 1.495 | 8.000 |
| 8 | 1.495 | 8.831 |
| 9 | 1.495 | 10.833 |
| 10 | 1.495 | 12.836 |
| 11 | 1.495 | 14.349 |
| 12 | 1.495 | 14.349 |
| 13 | 1.495 | 14.349 |
| 14 | 1.495 | 14.349 |
| 15 | 1.495 | 14.349 |
| 16 | 1.495 | 14.349 |
| 17 | 1.095 | 14.349 |
| 18 | 1.167 | 14.349 |
| 19 | 1.147 | 14.349 |
| 20 | 1.147 | 14.349 |
| 21 | 1.180 | 14.349 |
| 22 | 1.495 | 14.349 |
| 23 | unresolved | 14.349 |
| 24 | 1.495 | 14.349 |
| 25 | 5.293 | 16.308 |
| 26 | unresolved | 24.728 |
| 27 | 1.160 | 25.716 |
| 28 | 1.153 | 26.281 |
| 29 | 1.155 | 26.557 |
| 30 | 1.161 | 26.665 |
| 31 | 1.162 | 26.766 |
| 32 | 1.170 | 26.859 |
| 33 | 1.172 | 26.960 |
| 34 | 1.184 | 27.058 |
| 35 | 1.191 | 27.154 |
| 36 | 1.216 | 27.247 |
| 37 | 1.204 | 27.334 |
| 38 | 1.213 | 27.427 |
| 39 | 1.218 | 27.511 |
| 40 | 1.207 | 27.596 |
| 41 | 1.209 | 27.680 |
| 42 | 1.215 | 27.766 |
| 43 | 1.219 | 27.843 |
| 44 | 1.229 | 27.920 |
| 45 | 1.235 | 27.996 |
| 46 | 1.239 | 28.072 |
| 47 | 1.248 | 28.141 |
| 48 | 1.252 | 28.209 |
| 49 | 1.256 | 28.277 |
| 50 | 1.273 | 24.696 |
| 51 | 1.277 | 23.953 |
| 52 | 1.269 | 23.974 |
| 53 | 1.272 | 24.030 |
| 54 | 1.281 | 24.089 |
| 55 | 1.281 | 24.141 |
| 56 | 1.279 | 24.192 |
| 57 | 1.283 | 24.244 |
| 58 | 1.285 | 24.295 |
| 59 | 1.295 | 24.339 |
| 60 | 1.302 | 24.383 |
| 61 | 1.303 | 24.418 |
| 62 | 1.312 | 24.461 |
| 63 | 1.303 | 24.488 |
| 64 | 1.307 | 24.516 |
| 65 | 1.302 | 24.533 |
| 66 | 1.308 | 24.558 |
| 67 | 1.307 | 24.564 |
| 68 | 1.308 | 24.551 |
| 69 | 1.294 | 24.533 |
| 70 | 1.310 | 24.498 |
| 71 | 1.295 | 24.451 |
| 72 | 1.300 | 24.390 |
| 73 | 1.280 | 24.313 |
| 74 | 1.315 | 24.217 |
| 75 | 1.313 | 24.108 |
| 76 | 1.311 | 23.985 |
| 77 | 1.304 | 23.749 |
| 78 | 1.323 | 21.651 |
| 79 | 1.339 | 19.364 |
| 80 | 1.378 | 16.850 |
| 81 | 1.386 | 14.189 |
| 82 | 1.394 | 11.602 |
| 83 | 1.404 | 9.163 |
| 84 | 2.035 | 6.787 |
| 85 | 1.848 | 4.388 |
| 86 | 0.746 | 1.588 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 3.103 mm. Polyline in [button-details.json](attack-shark-x11-pro-v2/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](attack-shark-x11-pro-v2/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](attack-shark-x11-pro-v2/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](attack-shark-x11-pro-v2/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
