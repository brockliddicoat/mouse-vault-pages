Generated: 2026-11-13T08:06:52.675990+00:00

# Fantech Aria II Pro

- Slug: `fantech-aria-ii-pro`; brand: **Fantech**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=fantech-aria-ii-pro); original file `fantech-aria-e.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `188dc80c4b032e3862efb4b376cc04b50e783de1f24ae49c613387d2ba7d09c1`. 61,758 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (113.476,64.478,38.663) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.369917,-0.599999,-0.091190)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 13,260 triangles and the lower shell has 10,737. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-fantech-aria-e.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 13 geometric islands | (-32.24,-56.74,0.00) | (32.24,56.74,38.66) | (-0.54,3.85,15.60) | 61758 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-32.24,-56.74,0.00) | (32.24,56.74,38.66) | (-0.54,3.85,15.60) | 61758 | not closed/oriented |

### Geometric bodies and role candidates

13 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fantech-aria-ii-pro/parts-1.md). Machine-readable: [parts-1.json](fantech-aria-ii-pro/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c9 shell 0 | bottom shell candidate | (-32.24,-56.74,0.30) | (32.24,54.36,38.66) | (-0.88,-0.72,14.29) | 25599 | not closed/oriented |
| n0:m0:p0:i0:c7 shell 11 | right button candidate | (0.77,-19.09,10.69) | (29.53,56.74,37.83) | (14.61,20.32,26.58) | 2748 | not closed/oriented |
| n0:m0:p0:i0:c8 shell 1 | left button candidate | (-28.79,-19.09,10.69) | (-0.03,56.74,37.83) | (-13.87,20.32,26.58) | 2794 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | wheel candidate | (-10.91,17.91,9.40) | (12.79,39.91,31.40) | (0.55,28.91,20.40) | 2558 | 1359.643 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | wheel candidate | (-2.68,17.16,8.65) | (3.42,40.66,32.15) | (0.36,28.91,20.40) | 16910 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-19.00,-47.37,0.00) | (19.73,-31.84,0.60) | (0.37,-38.46,0.31) | 463 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-21.30,31.29,0.00) | (22.06,41.99,0.90) | (0.37,35.82,0.46) | 332 | 329.777 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | wheel candidate | (-2.23,39.65,8.94) | (2.97,48.96,18.49) | (0.37,45.21,12.89) | 490 | 137.861 |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | skate candidate | (-6.12,-7.71,0.30) | (6.88,11.29,0.90) | (0.38,1.79,0.61) | 776 | 68.743 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (-9.06,-7.13,1.66) | (9.80,14.22,10.86) | (0.37,3.44,4.47) | 5107 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-6.58,-22.39,0.60) | (7.32,-15.79,4.95) | (0.37,-19.09,2.85) | 568 | 164.778 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (10.07,-22.39,0.60) | (20.67,-15.79,3.10) | (15.37,-19.09,1.76) | 1707 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-19.93,-22.39,0.60) | (-9.33,-15.79,3.10) | (-14.63,-19.09,1.76) | 1706 | not closed/oriented |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c8` / shell 1. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-20.028,-19.093,28.585),(-5.032,4.907,30.587))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c9`; bbox ((-18.130,-17.174,28.786),(-6.930,-14.992,28.786)) mm; projected patch area 5.204 mm²; height spread 0.000 mm; rear-reference separation 0.800 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.002 | 10.606 |
| 1 | 2.002 | 14.260 |
| 2 | 1.004 | 14.963 |
| 3 | 1.004 | 14.996 |
| 4 | 1.004 | 14.996 |
| 5 | 2.001 | 14.996 |
| 6 | 1.004 | 14.996 |
| 7 | 2.002 | 14.996 |
| 8 | 2.002 | 14.996 |
| 9 | 1.004 | 14.996 |
| 10 | 1.004 | 14.996 |
| 11 | 1.004 | 14.996 |
| 12 | 1.004 | 14.996 |
| 13 | 2.002 | 14.996 |
| 14 | 2.002 | 14.996 |
| 15 | 2.002 | 14.996 |
| 16 | 1.757 | 14.996 |
| 17 | 1.603 | 14.996 |
| 18 | 1.422 | 14.996 |
| 19 | 1.358 | 14.996 |
| 20 | 1.754 | 14.996 |
| 21 | 2.002 | 14.996 |
| 22 | unresolved | 14.996 |
| 23 | 1.205 | 14.996 |
| 24 | 1.205 | 14.996 |
| 25 | 4.840 | 27.416 |
| 26 | 1.045 | 28.183 |
| 27 | 1.045 | 28.574 |
| 28 | 1.044 | 28.741 |
| 29 | 1.036 | 28.754 |
| 30 | 1.080 | 28.746 |
| 31 | 1.085 | 28.739 |
| 32 | 1.060 | 28.731 |
| 33 | 1.580 | 28.707 |
| 34 | 1.046 | 28.679 |
| 35 | 1.095 | 28.645 |
| 36 | 1.076 | 28.592 |
| 37 | 1.053 | 28.536 |
| 38 | 1.052 | 28.481 |
| 39 | 1.079 | 28.424 |
| 40 | 1.107 | 28.347 |
| 41 | 1.079 | 28.262 |
| 42 | 1.077 | 28.115 |
| 43 | 1.093 | 24.462 |
| 44 | 1.133 | 23.910 |
| 45 | 1.156 | 23.670 |
| 46 | 1.152 | 23.553 |
| 47 | 1.178 | 23.437 |
| 48 | 1.192 | 23.307 |
| 49 | 1.159 | 23.168 |
| 50 | 1.148 | 23.027 |
| 51 | 1.166 | 22.868 |
| 52 | 1.159 | 22.705 |
| 53 | 1.155 | 22.537 |
| 54 | 1.165 | 22.360 |
| 55 | 1.187 | 22.179 |
| 56 | 1.188 | 21.982 |
| 57 | 1.202 | 21.784 |
| 58 | 1.209 | 21.580 |
| 59 | 1.209 | 21.367 |
| 60 | 1.211 | 21.137 |
| 61 | 1.226 | 20.906 |
| 62 | 1.236 | 20.676 |
| 63 | 1.820 | 20.429 |
| 64 | 1.233 | 20.174 |
| 65 | 1.247 | 19.904 |
| 66 | 1.252 | 19.634 |
| 67 | 1.253 | 19.364 |
| 68 | 1.267 | 19.077 |
| 69 | 1.277 | 17.337 |
| 70 | 1.278 | 14.840 |
| 71 | 1.287 | 12.369 |
| 72 | 1.924 | 9.960 |
| 73 | 3.174 | 7.585 |
| 74 | 2.461 | 5.227 |
| 75 | 1.477 | 2.702 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.325 mm. Polyline in [button-details.json](fantech-aria-ii-pro/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c7` / shell 11. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((5.773,-19.093,28.585),(20.769,16.606,30.587))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c9`; bbox ((7.671,-17.188,28.786),(18.871,-15.006,28.786)) mm; projected patch area 5.197 mm²; height spread 0.000 mm; rear-reference separation 0.800 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.002 | 10.606 |
| 1 | 2.002 | 14.262 |
| 2 | 1.004 | 14.961 |
| 3 | 1.004 | 14.996 |
| 4 | 1.004 | 14.996 |
| 5 | 2.001 | 14.996 |
| 6 | 1.004 | 14.996 |
| 7 | 2.002 | 14.996 |
| 8 | 2.002 | 14.996 |
| 9 | 1.004 | 14.996 |
| 10 | 1.004 | 14.996 |
| 11 | 1.004 | 14.996 |
| 12 | 1.004 | 14.996 |
| 13 | 2.002 | 14.996 |
| 14 | 2.002 | 14.996 |
| 15 | 2.002 | 14.996 |
| 16 | 1.757 | 14.996 |
| 17 | 1.603 | 14.996 |
| 18 | 1.424 | 14.996 |
| 19 | 1.357 | 14.996 |
| 20 | 1.754 | 14.996 |
| 21 | 2.002 | 14.996 |
| 22 | unresolved | 14.996 |
| 23 | 1.205 | 14.996 |
| 24 | 1.205 | 14.996 |
| 25 | 4.839 | 27.417 |
| 26 | 1.044 | 28.164 |
| 27 | 1.043 | 28.567 |
| 28 | 1.039 | 28.731 |
| 29 | 1.032 | 28.750 |
| 30 | 1.077 | 28.737 |
| 31 | 1.078 | 28.724 |
| 32 | 1.059 | 28.711 |
| 33 | 1.559 | 28.698 |
| 34 | 1.045 | 28.681 |
| 35 | 1.092 | 28.635 |
| 36 | 1.086 | 28.583 |
| 37 | 1.072 | 28.530 |
| 38 | 1.057 | 28.478 |
| 39 | 1.083 | 28.422 |
| 40 | 1.108 | 28.341 |
| 41 | 1.096 | 28.260 |
| 42 | 1.085 | 28.118 |
| 43 | 1.098 | 24.509 |
| 44 | 1.135 | 23.911 |
| 45 | 1.157 | 23.675 |
| 46 | 1.131 | 23.561 |
| 47 | 1.149 | 23.429 |
| 48 | 1.172 | 23.297 |
| 49 | 1.151 | 23.165 |
| 50 | 1.134 | 23.022 |
| 51 | 1.167 | 22.857 |
| 52 | 1.160 | 22.692 |
| 53 | 1.138 | 22.527 |
| 54 | 1.140 | 22.362 |
| 55 | 1.159 | 22.172 |
| 56 | 1.192 | 21.981 |
| 57 | 1.205 | 21.787 |
| 58 | 1.208 | 21.577 |
| 59 | 1.215 | 21.366 |
| 60 | 1.214 | 21.143 |
| 61 | 1.241 | 20.904 |
| 62 | 1.240 | 20.666 |
| 63 | 1.825 | 20.428 |
| 64 | 1.224 | 20.167 |
| 65 | 1.222 | 19.898 |
| 66 | 1.244 | 19.629 |
| 67 | 1.253 | 19.360 |
| 68 | 1.274 | 19.071 |
| 69 | 1.285 | 17.371 |
| 70 | 1.281 | 14.818 |
| 71 | 1.294 | 12.362 |
| 72 | 1.932 | 9.960 |
| 73 | 3.173 | 7.592 |
| 74 | 2.473 | 5.213 |
| 75 | 1.488 | 2.710 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 4.403 mm. Polyline in [button-details.json](fantech-aria-ii-pro/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fantech-aria-ii-pro/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fantech-aria-ii-pro/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fantech-aria-ii-pro/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
