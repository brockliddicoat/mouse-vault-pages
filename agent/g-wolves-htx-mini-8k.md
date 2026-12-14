Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HTX Mini 8K

- Slug: `g-wolves-htx-mini-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=g-wolves-htx-mini-8k); original file `g-wolves-htx-mini-8k.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `e04dc3220793bef2d4b1a7f8a35bd2257186898d5cf6f8277b0185dad78358c6`. 137,249 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (107.646,60.495,34.942) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(1.279582,0.000837,5.013744)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 59,170 triangles and the lower shell has 13,664. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-g-wolves-htx-mini-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 39 geometric islands | (-30.25,-53.82,0.00) | (30.25,53.82,34.94) | (-1.09,4.59,13.29) | 137249 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-30.25,-53.82,0.00) | (30.25,53.82,34.94) | (-1.09,4.59,13.29) | 137249 | not closed/oriented |

### Geometric bodies and role candidates

39 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](g-wolves-htx-mini-8k/parts-1.md). Machine-readable: [parts-1.json](g-wolves-htx-mini-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c38 Top shell | top shell candidate | (-30.25,-53.82,0.60) | (30.25,50.04,34.94) | (-0.02,-5.38,17.39) | 59170 | not closed/oriented |
| n0:m0:p0:i0:c37 Bottom shell | bottom shell candidate | (-30.02,-53.81,0.60) | (30.02,49.14,8.77) | (-0.08,-1.71,2.16) | 13664 | not closed/oriented |
| n0:m0:p0:i0:c29 shell 2 | left button candidate | (-27.24,-19.45,4.90) | (-0.30,53.82,34.58) | (-13.10,19.14,21.32) | 14068 | not closed/oriented |
| n0:m0:p0:i0:c30 shell 26 | right button candidate | (0.30,-19.45,4.90) | (27.24,53.82,34.58) | (13.10,19.20,21.30) | 14080 | not closed/oriented |
| n0:m0:p0:i0:c28 pcb_assembly 3 | pcb_assembly | (-26.40,-12.47,5.65) | (26.40,48.53,6.45) | (-0.32,14.20,6.05) | 1212 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | wheel candidate | (-8.00,20.56,1.01) | (9.30,42.51,22.89) | (0.13,31.54,11.95) | 6644 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | skate candidate | (-22.50,-48.75,0.00) | (22.50,-32.74,0.60) | (0.00,-41.80,0.30) | 296 | 180.803 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | bottom shell candidate | (-29.37,-52.79,0.00) | (29.73,49.06,34.86) | (0.03,39.15,1.13) | 826 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | right main switch candidate | (13.10,29.43,5.85) | (17.90,40.64,9.95) | (15.50,35.05,7.93) | 536 | 128.409 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | left main switch candidate | (-17.90,29.43,5.85) | (-13.10,40.64,9.95) | (-15.50,35.05,7.93) | 536 | 128.409 |
| n0:m0:p0:i0:c31 Screw 1 | screw | (-19.85,-20.02,16.10) | (-15.35,-15.52,21.10) | (-17.59,-17.76,17.43) | 2342 | not closed/oriented |
| n0:m0:p0:i0:c35 source mesh 0 / island 35 | unknown | (-29.50,-17.97,4.60) | (-21.20,16.53,23.55) | (-25.05,-1.08,15.65) | 2351 | not closed/oriented |
| n0:m0:p0:i0:c27 source mesh 0 / island 27 | unknown | (-5.70,8.09,4.85) | (10.50,18.99,9.86) | (2.21,13.53,8.44) | 7207 | not closed/oriented |
| n0:m0:p0:i0:c34 source mesh 0 / island 34 | unknown | (-20.00,-17.46,13.10) | (-17.00,16.53,23.60) | (-19.16,-0.46,18.04) | 72 | 365.369 |
| n0:m0:p0:i0:c26 source mesh 0 / island 26 | unknown | (-6.48,9.41,1.71) | (9.83,17.66,10.91) | (1.37,13.53,5.24) | 6849 | not closed/oriented |
| n0:m0:p0:i0:c25 source mesh 0 / island 25 | unknown | (-4.47,42.46,2.53) | (4.47,50.04,6.89) | (0.00,46.08,4.21) | 5894 | not closed/oriented |
| n0:m0:p0:i0:c32 source mesh 0 / island 32 | unknown | (-23.60,5.29,13.02) | (-16.70,9.79,21.77) | (-21.50,7.54,17.41) | 128 | 125.273 |
| n0:m0:p0:i0:c33 source mesh 0 / island 33 | unknown | (-23.60,-10.71,14.53) | (-16.70,-6.21,23.27) | (-21.50,-8.46,18.91) | 128 | 125.186 |
| n0:m0:p0:i0:c36 source mesh 0 / island 36 | unknown | (4.08,3.16,2.25) | (11.93,6.91,6.15) | (8.00,4.55,4.84) | 444 | 28.631 |
| n0:m0:p0:i0:c21 source mesh 0 / island 21 | unknown | (-2.20,43.70,3.38) | (-1.38,44.51,3.74) | (-1.79,44.11,3.53) | 204 | 0.109 |
| n0:m0:p0:i0:c22 source mesh 0 / island 22 | unknown | (1.38,43.70,3.38) | (2.20,44.51,3.74) | (1.79,44.10,3.56) | 302 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (0.66,46.92,3.90) | (0.84,47.42,4.30) | (0.75,47.17,4.10) | 12 | 0.036 |
| n0:m0:p0:i0:c15 source mesh 0 / island 15 | unknown | (1.16,46.92,3.90) | (1.34,47.42,4.30) | (1.25,47.17,4.10) | 12 | 0.036 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (0.16,46.92,3.90) | (0.34,47.42,4.30) | (0.25,47.17,4.10) | 12 | 0.035 |
| n0:m0:p0:i0:c24 source mesh 0 / island 24 | unknown | (-0.84,46.92,3.90) | (-0.66,47.42,4.30) | (-0.75,47.17,4.10) | 12 | 0.035 |
| n0:m0:p0:i0:c17 source mesh 0 / island 17 | unknown | (-0.34,46.92,3.90) | (-0.16,47.42,4.30) | (-0.25,47.17,4.10) | 12 | 0.035 |
| n0:m0:p0:i0:c18 source mesh 0 / island 18 | unknown | (-2.84,46.92,3.90) | (-2.66,47.42,4.30) | (-2.75,47.18,4.10) | 44 | 0.036 |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-1.34,47.32,3.90) | (-1.16,47.82,4.30) | (-1.25,47.57,4.10) | 28 | 0.035 |
| n0:m0:p0:i0:c16 source mesh 0 / island 16 | unknown | (2.66,46.92,3.90) | (2.84,47.42,4.30) | (2.75,47.18,4.10) | 44 | 0.034 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (0.66,48.05,3.90) | (0.84,48.55,4.28) | (0.75,48.30,4.08) | 12 | 0.033 |
| n0:m0:p0:i0:c8 source mesh 0 / island 8 | unknown | (0.16,48.05,3.90) | (0.34,48.55,4.28) | (0.25,48.30,4.08) | 12 | 0.032 |
| n0:m0:p0:i0:c23 source mesh 0 / island 23 | unknown | (-0.84,48.05,3.90) | (-0.66,48.55,4.28) | (-0.75,48.30,4.08) | 12 | 0.032 |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | unknown | (-0.34,48.05,3.90) | (-0.16,48.55,4.28) | (-0.25,48.30,4.08) | 12 | 0.032 |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-2.84,48.45,3.90) | (-2.66,48.95,4.25) | (-2.75,48.70,4.07) | 12 | 0.031 |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (1.16,48.45,3.90) | (1.34,48.95,4.25) | (1.25,48.70,4.07) | 12 | 0.031 |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-1.34,48.45,3.90) | (-1.16,48.95,4.25) | (-1.25,48.70,4.07) | 12 | 0.030 |
| n0:m0:p0:i0:c5 source mesh 0 / island 5 | unknown | (2.66,48.45,3.90) | (2.84,48.95,4.25) | (2.75,48.70,4.07) | 12 | 0.030 |
| n0:m0:p0:i0:c20 source mesh 0 / island 20 | unknown | (-2.47,46.88,4.18) | (-1.53,46.92,4.30) | (-2.00,46.90,4.24) | 12 | 0.004 |
| n0:m0:p0:i0:c19 source mesh 0 / island 19 | unknown | (1.53,46.88,4.18) | (2.47,46.92,4.30) | (2.00,46.90,4.24) | 12 | 0.004 |

## SCREWS

Position is the recorded source origin. Verified review axes point into the receiving feature; name-only legacy candidates have unverified function and direction. Length is the recorded source screw length; engagement/thread/preload are unverified.

| Source screw / status | Position mm | Axis (unit vector) | Head Ø mm | Length mm | Joined parts from source review |
|---|---|---|---:|---:|---|
| review:screw-31; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c29` / shell 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-14.498,-19.446,24.600),(-7.599,-10.444,26.801))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c38`; bbox ((-25.201,-18.263,23.135),(-10.700,-10.838,24.600)) mm; projected patch area 6.742 mm²; height spread 1.465 mm; rear-reference separation 1.101 mm.
  - `n0:m0:p0:i0:c35`; bbox ((-25.707,-15.963,22.701),(-21.200,-11.975,23.496)) mm; projected patch area 6.709 mm²; height spread 0.795 mm; rear-reference separation 2.351 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.997 | 0.618 |
| 1 | 1.880 | 3.993 |
| 2 | unresolved | 4.885 |
| 3 | unresolved | 5.000 |
| 4 | 1.919 | 5.000 |
| 5 | 0.999 | 5.000 |
| 6 | 0.999 | 5.000 |
| 7 | 1.997 | 14.025 |
| 8 | 0.999 | 15.578 |
| 9 | 1.997 | 15.999 |
| 10 | 1.997 | 15.999 |
| 11 | 1.997 | 15.999 |
| 12 | 1.997 | 15.999 |
| 13 | 1.997 | 15.999 |
| 14 | 0.999 | 15.999 |
| 15 | 1.997 | 15.999 |
| 16 | unresolved | 15.999 |
| 17 | unresolved | 15.999 |
| 18 | 1.997 | 15.999 |
| 19 | unresolved | 15.999 |
| 20 | unresolved | 19.699 |
| 21 | 3.236 | 19.699 |
| 22 | 1.343 | 19.699 |
| 23 | 1.300 | 19.699 |
| 24 | 0.999 | 20.915 |
| 25 | 0.917 | 23.063 |
| 26 | 1.192 | 24.180 |
| 27 | 0.746 | 24.841 |
| 28 | 1.096 | 25.279 |
| 29 | 1.183 | 25.581 |
| 30 | 0.880 | 25.775 |
| 31 | 0.966 | 25.893 |
| 32 | 1.028 | 25.997 |
| 33 | 0.803 | 26.097 |
| 34 | 1.307 | 26.193 |
| 35 | 0.914 | 26.287 |
| 36 | 0.887 | 26.367 |
| 37 | 0.852 | 26.454 |
| 38 | 0.884 | 26.523 |
| 39 | 0.980 | 26.579 |
| 40 | 1.336 | 26.635 |
| 41 | 0.865 | 26.691 |
| 42 | 1.002 | 26.740 |
| 43 | 0.984 | 26.775 |
| 44 | 1.072 | 26.826 |
| 45 | 1.249 | 24.472 |
| 46 | 1.063 | 23.013 |
| 47 | 0.935 | 22.701 |
| 48 | 0.760 | 22.704 |
| 49 | 0.872 | 22.716 |
| 50 | 0.939 | 22.728 |
| 51 | 1.389 | 22.742 |
| 52 | 0.892 | 22.740 |
| 53 | 0.891 | 22.727 |
| 54 | 1.332 | 22.718 |
| 55 | 0.940 | 22.708 |
| 56 | 1.118 | 22.693 |
| 57 | 1.306 | 22.679 |
| 58 | 0.913 | 22.665 |
| 59 | 1.234 | 22.614 |
| 60 | 1.017 | 22.480 |
| 61 | 0.899 | 22.214 |
| 62 | 1.255 | 21.835 |
| 63 | 0.874 | 21.352 |
| 64 | 0.863 | 20.738 |
| 65 | 0.817 | 19.949 |
| 66 | 0.844 | 18.984 |
| 67 | 0.993 | 17.823 |
| 68 | 1.398 | 16.320 |
| 69 | 1.378 | 14.396 |
| 70 | 1.484 | 11.942 |
| 71 | 1.909 | 8.934 |
| 72 | 2.062 | 5.675 |
| 73 | 1.379 | 1.410 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord unresolved mm. Polyline in [button-details.json](g-wolves-htx-mini-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c30` / shell 26. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.504,-19.446,24.600),(15.503,-10.444,26.801))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c38`; bbox ((10.700,-18.263,24.600),(13.302,-15.668,24.600)) mm; projected patch area 3.926 mm²; height spread 0.000 mm; rear-reference separation 1.101 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 1.997 | 0.618 |
| 1 | 1.880 | 3.993 |
| 2 | unresolved | 4.879 |
| 3 | unresolved | 5.000 |
| 4 | 1.919 | 5.000 |
| 5 | 0.999 | 5.000 |
| 6 | 0.999 | 5.000 |
| 7 | 1.997 | 14.022 |
| 8 | 0.999 | 15.582 |
| 9 | 1.997 | 16.006 |
| 10 | 1.997 | 16.006 |
| 11 | 1.997 | 16.006 |
| 12 | 1.997 | 16.006 |
| 13 | 1.997 | 16.006 |
| 14 | 0.999 | 16.006 |
| 15 | 1.997 | 16.006 |
| 16 | unresolved | 16.006 |
| 17 | unresolved | 16.006 |
| 18 | 1.997 | 16.006 |
| 19 | unresolved | 16.006 |
| 20 | unresolved | 19.705 |
| 21 | 3.233 | 19.705 |
| 22 | 1.344 | 19.705 |
| 23 | 1.305 | 19.705 |
| 24 | 0.998 | 20.915 |
| 25 | 0.917 | 23.069 |
| 26 | 1.191 | 24.180 |
| 27 | 0.740 | 24.845 |
| 28 | 1.092 | 25.279 |
| 29 | 1.156 | 25.581 |
| 30 | 0.849 | 25.775 |
| 31 | 0.967 | 25.887 |
| 32 | 1.040 | 25.999 |
| 33 | 0.791 | 26.104 |
| 34 | 1.300 | 26.199 |
| 35 | 0.909 | 26.294 |
| 36 | 0.906 | 26.379 |
| 37 | 0.855 | 26.464 |
| 38 | 0.886 | 26.528 |
| 39 | 0.979 | 26.583 |
| 40 | 1.335 | 26.637 |
| 41 | 0.865 | 26.692 |
| 42 | 1.013 | 26.740 |
| 43 | 0.989 | 26.777 |
| 44 | 1.073 | 26.827 |
| 45 | 1.282 | 24.472 |
| 46 | 1.071 | 23.004 |
| 47 | 0.938 | 22.704 |
| 48 | 0.855 | 22.704 |
| 49 | 0.877 | 22.716 |
| 50 | 0.934 | 22.728 |
| 51 | 1.389 | 22.738 |
| 52 | 0.927 | 22.733 |
| 53 | 0.900 | 22.721 |
| 54 | 1.335 | 22.711 |
| 55 | 0.936 | 22.701 |
| 56 | 1.118 | 22.687 |
| 57 | 1.305 | 22.673 |
| 58 | 0.921 | 22.659 |
| 59 | 1.235 | 22.608 |
| 60 | 0.981 | 22.474 |
| 61 | 0.900 | 22.215 |
| 62 | 1.259 | 21.840 |
| 63 | 0.876 | 21.352 |
| 64 | 0.877 | 20.731 |
| 65 | 0.814 | 19.936 |
| 66 | 0.816 | 18.978 |
| 67 | 0.995 | 17.823 |
| 68 | 1.399 | 16.320 |
| 69 | 1.379 | 14.394 |
| 70 | 1.486 | 11.935 |
| 71 | 1.906 | 8.931 |
| 72 | 2.087 | 5.678 |
| 73 | 1.383 | 1.411 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord unresolved mm. Polyline in [button-details.json](g-wolves-htx-mini-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c28`, source role `pcb_assembly`. Outline bounding size (x × y) **(52.801,61.001) mm**; bbox `((-26.397,-12.468,5.651),(26.404,48.534,6.452))` mm.
- Substrate thickness: **0.800 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 4, bottom 23. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (15.002,-10.265,6.050) | 3.003 | 2.970 | round candidate |
| (-14.998,-10.265,6.050) | 2.996 | 2.970 | round candidate |
| (19.003,7.535,6.050) | 1.597 | 1.597 | round candidate |
| (16.456,25.536,6.050) | 2.996 | 2.970 | round candidate |
| (0.003,31.535,6.050) | 10.000 | 21.000 | round candidate |
| (-6.999,23.035,6.050) | 3.003 | 2.970 | round candidate |
| (-8.225,39.785,6.050) | 3.003 | 2.970 | round candidate |
| (8.229,39.785,6.050) | 2.996 | 2.970 | round candidate |
| (1.682,13.535,6.050) | 17.997 | 8.601 | opening/slot |
| (-18.998,7.535,6.050) | 1.603 | 1.597 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c2 wheel candidate | top | (-8.000,20.556) | (9.301,42.515) | 21.873 |
| n0:m0:p0:i0:c27 unknown | top | (-5.700,8.085) | (10.503,18.986) | 5.013 |
| n0:m0:p0:i0:c26 unknown | bottom | (-6.482,9.412) | (9.833,17.658) | 9.199 |
| n0:m0:p0:i0:c25 unknown | bottom | (-4.471,42.456) | (4.471,50.038) | 4.363 |
| n0:m0:p0:i0:c3 right main switch candidate | top | (13.098,29.433) | (17.902,40.636) | 4.100 |
| n0:m0:p0:i0:c4 left main switch candidate | top | (-17.902,29.433) | (-13.098,40.636) | 4.100 |
| n0:m0:p0:i0:c36 unknown | bottom | (4.077,3.164) | (11.929,6.909) | 3.903 |
| n0:m0:p0:i0:c22 unknown | bottom | (1.383,43.698) | (2.204,44.512) | 0.361 |
| n0:m0:p0:i0:c21 unknown | bottom | (-2.198,43.698) | (-1.377,44.512) | 0.361 |
| n0:m0:p0:i0:c7 unknown | bottom | (0.660,48.054) | (0.844,48.553) | 0.375 |
| n0:m0:p0:i0:c13 unknown | bottom | (0.660,46.924) | (0.844,47.423) | 0.394 |
| n0:m0:p0:i0:c12 unknown | bottom | (-2.842,48.455) | (-2.658,48.954) | 0.348 |
| n0:m0:p0:i0:c18 unknown | bottom | (-2.842,46.924) | (-2.658,47.423) | 0.394 |
| n0:m0:p0:i0:c6 unknown | bottom | (1.160,48.455) | (1.344,48.954) | 0.348 |
| n0:m0:p0:i0:c15 unknown | bottom | (1.160,46.924) | (1.344,47.423) | 0.394 |
| n0:m0:p0:i0:c8 unknown | bottom | (0.161,48.054) | (0.338,48.553) | 0.375 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](g-wolves-htx-mini-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](g-wolves-htx-mini-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](g-wolves-htx-mini-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](g-wolves-htx-mini-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
