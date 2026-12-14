Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HT-S2 8K

- Slug: `fmm-scan-ht-s2-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-ht-s2-8k); original file `ht-s2-8k.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `85153c0ca3d89c73609e156474242016a92e314a9561c6da4b55fd92c5a2e15a`. 160,996 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (110.582,60.945,37.353) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 29,484 triangles and the lower shell has 12,407. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/fmm-scan-ht-s2-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 G-Wolves HT-S2 8K primitive0 | source mesh; contains 61 geometric islands | (-30.47,-55.29,0.00) | (30.47,55.29,37.35) | (-0.95,4.75,13.01) | 160996 | not closed/oriented |

### Geometric bodies and role candidates

61 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-ht-s2-8k/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-ht-s2-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c60 Top shell | top shell candidate | (-30.32,-55.29,1.47) | (30.47,49.48,37.35) | (-0.05,-4.23,18.10) | 29484 | not closed/oriented |
| n0:m0:p0:i0:c59 Bottom shell | bottom shell candidate | (-30.17,-54.80,0.60) | (29.90,49.48,8.37) | (-0.32,1.31,1.99) | 12407 | not closed/oriented |
| n0:m0:p0:i0:c0 G-Wolves HT-S2 8K / island 0 | bottom shell candidate | (-29.89,-51.29,0.41) | (28.49,42.86,35.52) | (1.26,2.50,0.54) | 960 | not closed/oriented |
| n0:m0:p0:i0:c1 G-Wolves HT-S2 8K / island 1 | left button candidate | (-28.50,-24.73,7.90) | (-0.20,55.29,37.35) | (-13.69,18.21,24.40) | 11126 | not closed/oriented |
| n0:m0:p0:i0:c2 G-Wolves HT-S2 8K / island 2 | right button candidate | (0.38,-24.74,7.90) | (28.72,55.28,37.35) | (13.88,18.19,24.40) | 11160 | not closed/oriented |
| n0:m0:p0:i0:c12 Circuit board | pcb | (-26.86,-18.85,6.68) | (27.08,48.77,7.53) | (1.06,11.55,7.10) | 1108 | 1924.152 |
| n0:m0:p0:i0:c45 G-Wolves HT-S2 8K / island 45 | wheel candidate | (-10.82,17.38,4.13) | (12.13,42.14,28.90) | (0.20,29.76,16.51) | 29842 | not closed/oriented |
| n0:m0:p0:i0:c43 G-Wolves HT-S2 8K / island 43 | wheel candidate | (-13.00,24.01,5.59) | (-6.89,35.54,20.61) | (-10.01,29.77,13.96) | 2566 | not closed/oriented |
| n0:m0:p0:i0:c49 G-Wolves HT-S2 8K / island 49 | skate candidate | (-23.94,-41.24,0.01) | (24.06,-35.22,0.61) | (0.06,-38.23,0.31) | 132 | 168.056 |
| n0:m0:p0:i0:c48 G-Wolves HT-S2 8K / island 48 | skate candidate | (-21.89,38.73,0.07) | (22.11,49.32,0.68) | (0.11,44.36,0.38) | 304 | not closed/oriented |
| n0:m0:p0:i0:c20 G-Wolves HT-S2 8K / island 20 | wheel candidate | (7.15,25.31,4.33) | (13.06,38.11,14.71) | (10.11,31.66,10.31) | 5310 | not closed/oriented |
| n0:m0:p0:i0:c13 G-Wolves HT-S2 8K / island 13 | right main switch candidate | (13.35,28.35,4.33) | (19.26,41.16,14.72) | (16.30,34.80,10.32) | 5310 | not closed/oriented |
| n0:m0:p0:i0:c15 G-Wolves HT-S2 8K / island 15 | left main switch candidate | (-19.05,28.37,4.33) | (-13.14,41.18,14.72) | (-16.10,34.82,10.31) | 5310 | not closed/oriented |
| n0:m0:p0:i0:c47 G-Wolves HT-S2 8K / island 47 | skate candidate | (-5.96,1.63,0.24) | (6.14,16.31,0.65) | (0.09,8.97,0.45) | 352 | 40.481 |
| n0:m0:p0:i0:c4 Screw 1 | screw | (-14.17,-16.49,25.13) | (-9.67,-11.99,30.13) | (-11.92,-14.24,26.46) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c56 Screw 6 | screw | (8.86,40.51,3.53) | (13.36,45.01,8.53) | (11.11,42.76,7.19) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c5 Screw 2 | screw | (9.83,-16.51,25.13) | (14.33,-12.01,30.13) | (12.08,-14.26,26.46) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c53 Screw 3 | screw | (13.83,-15.49,3.48) | (18.33,-10.99,8.48) | (16.07,-13.24,7.15) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c57 Screw 7 | screw | (-19.14,41.53,1.67) | (-14.64,46.03,6.68) | (-16.88,43.78,3.01) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c54 Screw 4 | screw | (-18.17,-15.47,3.48) | (-13.67,-10.97,8.48) | (-15.93,-13.22,7.15) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c55 Screw 5 | screw | (-13.14,40.52,3.52) | (-8.64,45.02,8.53) | (-10.89,42.77,7.19) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c58 Screw 8 | screw | (-2.20,-53.98,1.60) | (2.30,-49.48,6.60) | (0.06,-51.73,2.93) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c50 G-Wolves HT-S2 8K / island 50 | skate candidate | (2.56,-51.23,0.00) | (7.56,-46.24,0.60) | (5.06,-48.73,0.30) | 180 | 11.745 |
| n0:m0:p0:i0:c51 G-Wolves HT-S2 8K / island 51 | skate candidate | (-7.44,-51.22,0.00) | (-2.44,-46.23,0.60) | (-4.94,-48.73,0.30) | 180 | 11.745 |
| n0:m0:p0:i0:c52 G-Wolves HT-S2 8K / island 52 | unknown | (-14.94,-47.24,1.90) | (15.07,-27.22,6.92) | (0.06,-37.23,4.41) | 12 | 3000.001 |
| n0:m0:p0:i0:c3 G-Wolves HT-S2 8K / island 3 | unknown | (-30.47,-14.22,4.63) | (-21.90,22.78,25.63) | (-26.11,5.00,15.16) | 2393 | not closed/oriented |
| n0:m0:p0:i0:c6 G-Wolves HT-S2 8K / island 6 | unknown | (-23.91,-23.04,14.80) | (-13.10,21.66,22.70) | (-19.76,3.32,19.36) | 732 | 494.761 |
| n0:m0:p0:i0:c17 G-Wolves HT-S2 8K / island 17 | unknown | (-5.36,2.56,4.90) | (5.55,18.77,9.92) | (0.09,10.48,8.49) | 7344 | not closed/oriented |
| n0:m0:p0:i0:c18 G-Wolves HT-S2 8K / island 18 | unknown | (-4.03,1.78,1.76) | (4.22,18.10,10.96) | (0.09,9.64,5.29) | 6977 | not closed/oriented |
| n0:m0:p0:i0:c22 G-Wolves HT-S2 8K / island 22 | unknown | (-4.36,41.18,3.48) | (4.59,48.77,7.84) | (0.11,44.81,5.16) | 5926 | not closed/oriented |
| n0:m0:p0:i0:c7 G-Wolves HT-S2 8K / island 7 | unknown | (-23.92,-6.58,14.79) | (-18.81,2.12,22.69) | (-21.77,-2.24,17.34) | 432 | 138.958 |
| n0:m0:p0:i0:c8 G-Wolves HT-S2 8K / island 8 | unknown | (-23.91,7.41,17.60) | (-18.81,16.12,25.50) | (-21.76,11.78,22.95) | 432 | 138.958 |
| n0:m0:p0:i0:c9 G-Wolves HT-S2 8K / island 9 | unknown | (-23.92,-9.09,17.58) | (-18.82,-0.38,25.49) | (-21.77,-4.72,22.94) | 432 | 138.958 |
| n0:m0:p0:i0:c19 G-Wolves HT-S2 8K / island 19 | unknown | (-13.29,-10.15,3.09) | (-9.54,-2.30,6.99) | (-10.93,-6.22,5.67) | 444 | 28.669 |
| n0:m0:p0:i0:c44 G-Wolves HT-S2 8K / island 44 | unknown | (-12.95,28.46,15.21) | (-7.70,31.07,17.81) | (-10.32,29.77,16.51) | 184 | 13.676 |
| n0:m0:p0:i0:c46 G-Wolves HT-S2 8K / island 46 | unknown | (12.41,-8.84,3.99) | (15.76,-3.64,6.49) | (14.08,-6.24,5.38) | 244 | 31.179 |
| n0:m0:p0:i0:c11 G-Wolves HT-S2 8K / island 11 | unknown | (-10.29,43.42,10.98) | (-7.79,45.92,11.48) | (-9.04,44.67,11.23) | 12 | 3.125 |
| n0:m0:p0:i0:c10 G-Wolves HT-S2 8K / island 10 | unknown | (8.01,43.41,10.98) | (10.51,45.91,11.48) | (9.26,44.66,11.23) | 12 | 3.125 |
| n0:m0:p0:i0:c26 G-Wolves HT-S2 8K / island 26 | unknown | (-2.09,42.43,4.33) | (-1.27,43.25,4.69) | (-1.68,42.84,4.48) | 204 | 0.108 |
| n0:m0:p0:i0:c25 G-Wolves HT-S2 8K / island 25 | unknown | (1.49,42.43,4.33) | (2.31,43.25,4.69) | (1.90,42.84,4.52) | 323 | not closed/oriented |
| n0:m0:p0:i0:c30 G-Wolves HT-S2 8K / island 30 | unknown | (-0.23,45.66,4.85) | (-0.05,46.16,5.25) | (-0.14,45.91,5.05) | 12 | 0.036 |
| n0:m0:p0:i0:c33 G-Wolves HT-S2 8K / island 33 | unknown | (0.27,45.66,4.85) | (0.45,46.16,5.25) | (0.36,45.91,5.05) | 12 | 0.036 |
| n0:m0:p0:i0:c34 G-Wolves HT-S2 8K / island 34 | unknown | (0.77,45.66,4.85) | (0.95,46.16,5.25) | (0.86,45.91,5.05) | 12 | 0.036 |
| n0:m0:p0:i0:c32 G-Wolves HT-S2 8K / island 32 | unknown | (1.27,45.66,4.85) | (1.45,46.16,5.25) | (1.36,45.91,5.05) | 12 | 0.036 |
| n0:m0:p0:i0:c23 G-Wolves HT-S2 8K / island 23 | unknown | (-0.73,45.66,4.85) | (-0.55,46.16,5.25) | (-0.64,45.91,5.05) | 12 | 0.036 |
| n0:m0:p0:i0:c37 G-Wolves HT-S2 8K / island 37 | unknown | (-1.23,46.06,4.85) | (-1.05,46.56,5.25) | (-1.14,46.31,5.05) | 28 | 0.036 |
| n0:m0:p0:i0:c31 G-Wolves HT-S2 8K / island 31 | unknown | (2.77,45.66,4.85) | (2.95,46.16,5.25) | (2.86,45.91,5.06) | 44 | 0.035 |
| n0:m0:p0:i0:c29 G-Wolves HT-S2 8K / island 29 | unknown | (-2.73,45.66,4.85) | (-2.55,46.16,5.25) | (-2.64,45.91,5.06) | 44 | 0.035 |
| n0:m0:p0:i0:c39 G-Wolves HT-S2 8K / island 39 | unknown | (0.27,46.79,4.85) | (0.45,47.29,5.23) | (0.36,47.03,5.03) | 12 | 0.033 |
| n0:m0:p0:i0:c24 G-Wolves HT-S2 8K / island 24 | unknown | (-0.73,46.79,4.85) | (-0.55,47.29,5.23) | (-0.64,47.04,5.03) | 12 | 0.033 |
| n0:m0:p0:i0:c40 G-Wolves HT-S2 8K / island 40 | unknown | (0.77,46.79,4.85) | (0.95,47.29,5.23) | (0.86,47.03,5.03) | 12 | 0.033 |
| n0:m0:p0:i0:c38 G-Wolves HT-S2 8K / island 38 | unknown | (-0.23,46.79,4.85) | (-0.05,47.29,5.23) | (-0.14,47.04,5.03) | 12 | 0.033 |
| n0:m0:p0:i0:c36 G-Wolves HT-S2 8K / island 36 | unknown | (-1.23,47.19,4.85) | (-1.05,47.69,5.21) | (-1.14,47.44,5.02) | 12 | 0.031 |
| n0:m0:p0:i0:c35 G-Wolves HT-S2 8K / island 35 | unknown | (-2.73,47.19,4.85) | (-2.55,47.69,5.21) | (-2.64,47.44,5.02) | 12 | 0.031 |
| n0:m0:p0:i0:c41 G-Wolves HT-S2 8K / island 41 | unknown | (1.27,47.19,4.85) | (1.45,47.69,5.21) | (1.36,47.43,5.02) | 12 | 0.031 |
| n0:m0:p0:i0:c42 G-Wolves HT-S2 8K / island 42 | unknown | (2.77,47.19,4.85) | (2.95,47.69,5.21) | (2.86,47.43,5.02) | 12 | 0.031 |
| n0:m0:p0:i0:c28 G-Wolves HT-S2 8K / island 28 | unknown | (1.64,45.61,5.13) | (2.58,45.66,5.25) | (2.11,45.63,5.19) | 12 | 0.005 |
| n0:m0:p0:i0:c27 G-Wolves HT-S2 8K / island 27 | unknown | (-2.36,45.61,5.13) | (-1.42,45.66,5.25) | (-1.89,45.63,5.19) | 12 | 0.005 |
| n0:m0:p0:i0:c16 G-Wolves HT-S2 8K / island 16 | unknown | (-14.93,32.22,10.00) | (-14.88,32.22,10.02) | (-14.90,32.22,10.01) | 14 | not closed/oriented |
| n0:m0:p0:i0:c21 G-Wolves HT-S2 8K / island 21 | unknown | (8.89,34.26,10.00) | (8.94,34.26,10.02) | (8.91,34.26,10.01) | 14 | not closed/oriented |
| n0:m0:p0:i0:c14 G-Wolves HT-S2 8K / island 14 | unknown | (17.47,32.20,10.00) | (17.52,32.20,10.02) | (17.50,32.20,10.01) | 14 | not closed/oriented |

## SCREWS

Position is the recorded source origin. Verified review axes point into the receiving feature; name-only legacy candidates have unverified function and direction. Length is the recorded source screw length; engagement/thread/preload are unverified.

| Source screw / status | Position mm | Axis (unit vector) | Head Ø mm | Length mm | Joined parts from source review |
|---|---|---|---:|---:|---|
| review:screw-4; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-5; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-53; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-54; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-55; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-56; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-57; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-58; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c1` / G-Wolves HT-S2 8K / island 1. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-14.428,-24.726,26.121),(-9.426,-16.297,28.126))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c60`; bbox ((-12.924,-23.242,26.072),(-10.932,-18.942,26.076)) mm; projected patch area 0.989 mm²; height spread 0.003 mm; rear-reference separation 1.051 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.092 | 0.047 |
| 1 | 1.963 | 3.984 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 2.000 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 2.000 | 14.027 |
| 8 | 2.000 | 15.576 |
| 9 | 1.686 | 16.000 |
| 10 | 1.750 | 16.000 |
| 11 | 1.750 | 16.000 |
| 12 | 1.851 | 16.000 |
| 13 | 1.500 | 16.000 |
| 14 | 1.000 | 16.000 |
| 15 | 2.000 | 16.000 |
| 16 | 2.000 | 16.000 |
| 17 | 1.500 | 16.000 |
| 18 | 1.500 | 16.000 |
| 19 | 1.917 | 16.000 |
| 20 | unresolved | 16.000 |
| 21 | unresolved | 19.700 |
| 22 | 1.221 | 19.700 |
| 23 | 1.244 | 19.700 |
| 24 | 1.213 | 19.700 |
| 25 | 1.221 | 20.128 |
| 26 | 1.180 | 22.180 |
| 27 | 1.260 | 23.900 |
| 28 | 1.291 | 24.896 |
| 29 | 0.889 | 25.432 |
| 30 | 0.867 | 25.749 |
| 31 | 0.877 | 25.944 |
| 32 | 0.871 | 26.082 |
| 33 | 0.970 | 26.238 |
| 34 | 1.025 | 26.385 |
| 35 | 1.273 | 26.519 |
| 36 | 1.243 | 26.653 |
| 37 | 0.938 | 26.784 |
| 38 | 1.090 | 26.896 |
| 39 | 0.947 | 27.009 |
| 40 | 0.965 | 27.141 |
| 41 | 1.074 | 27.242 |
| 42 | 0.932 | 27.327 |
| 43 | 0.923 | 27.412 |
| 44 | 0.929 | 27.497 |
| 45 | 0.924 | 27.582 |
| 46 | 0.942 | 27.666 |
| 47 | 0.968 | 27.745 |
| 48 | 0.994 | 27.799 |
| 49 | 1.000 | 25.591 |
| 50 | 0.947 | 24.327 |
| 51 | 0.947 | 23.801 |
| 52 | 0.972 | 23.608 |
| 53 | 1.008 | 23.619 |
| 54 | 1.019 | 23.652 |
| 55 | 1.339 | 23.681 |
| 56 | 1.037 | 23.710 |
| 57 | 1.004 | 23.739 |
| 58 | 1.015 | 23.768 |
| 59 | 1.015 | 23.797 |
| 60 | 1.013 | 23.816 |
| 61 | 1.015 | 23.823 |
| 62 | 1.020 | 23.829 |
| 63 | 1.399 | 23.836 |
| 64 | 1.002 | 23.843 |
| 65 | 1.006 | 23.850 |
| 66 | 1.026 | 23.849 |
| 67 | 1.001 | 23.765 |
| 68 | 1.005 | 23.495 |
| 69 | 1.014 | 23.033 |
| 70 | 0.998 | 22.427 |
| 71 | 1.016 | 21.645 |
| 72 | 1.212 | 20.636 |
| 73 | 1.027 | 19.293 |
| 74 | 1.034 | 17.530 |
| 75 | 1.448 | 15.426 |
| 76 | 1.470 | 13.123 |
| 77 | 1.493 | 10.613 |
| 78 | 2.616 | 7.890 |
| 79 | 3.154 | 5.030 |
| 80 | 0.238 | 0.240 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.080 mm. Polyline in [button-details.json](fmm-scan-ht-s2-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c2` / G-Wolves HT-S2 8K / island 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.572,-24.741,26.122),(14.574,-16.312,28.127))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c60`; bbox ((11.076,-23.256,26.073),(13.068,-18.956,26.076)) mm; projected patch area 0.989 mm²; height spread 0.003 mm; rear-reference separation 1.051 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.094 | 0.047 |
| 1 | 1.963 | 3.984 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 2.000 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 2.000 | 14.027 |
| 8 | 2.000 | 15.576 |
| 9 | 1.686 | 16.000 |
| 10 | 1.750 | 16.000 |
| 11 | 1.750 | 16.000 |
| 12 | 1.851 | 16.000 |
| 13 | 1.500 | 16.000 |
| 14 | 1.000 | 16.000 |
| 15 | 2.000 | 16.000 |
| 16 | 2.000 | 16.000 |
| 17 | 1.500 | 16.000 |
| 18 | 1.500 | 16.000 |
| 19 | 1.917 | 16.000 |
| 20 | unresolved | 16.000 |
| 21 | unresolved | 19.700 |
| 22 | 1.219 | 19.700 |
| 23 | 1.241 | 19.700 |
| 24 | 1.220 | 19.700 |
| 25 | 1.240 | 20.150 |
| 26 | 1.193 | 22.205 |
| 27 | 1.269 | 23.921 |
| 28 | 1.288 | 24.908 |
| 29 | 0.896 | 25.440 |
| 30 | 0.877 | 25.753 |
| 31 | 0.881 | 25.947 |
| 32 | 0.900 | 26.086 |
| 33 | 0.947 | 26.242 |
| 34 | 1.011 | 26.388 |
| 35 | 1.297 | 26.522 |
| 36 | 1.254 | 26.656 |
| 37 | 0.936 | 26.786 |
| 38 | 1.081 | 26.899 |
| 39 | 0.945 | 27.012 |
| 40 | 0.967 | 27.145 |
| 41 | 1.071 | 27.244 |
| 42 | 0.934 | 27.329 |
| 43 | 0.902 | 27.414 |
| 44 | 0.911 | 27.499 |
| 45 | 0.910 | 27.584 |
| 46 | 0.931 | 27.669 |
| 47 | 0.963 | 27.747 |
| 48 | 0.998 | 27.801 |
| 49 | 1.000 | 25.623 |
| 50 | 0.947 | 24.336 |
| 51 | 0.947 | 23.788 |
| 52 | 0.972 | 23.589 |
| 53 | 1.008 | 23.620 |
| 54 | 1.019 | 23.654 |
| 55 | 1.357 | 23.682 |
| 56 | 1.037 | 23.711 |
| 57 | 1.004 | 23.740 |
| 58 | 1.015 | 23.769 |
| 59 | 1.015 | 23.798 |
| 60 | 1.013 | 23.816 |
| 61 | 1.015 | 23.824 |
| 62 | 1.020 | 23.831 |
| 63 | 1.399 | 23.838 |
| 64 | 1.002 | 23.845 |
| 65 | 1.006 | 23.852 |
| 66 | 1.026 | 23.848 |
| 67 | 1.002 | 23.762 |
| 68 | 1.005 | 23.488 |
| 69 | 1.014 | 23.023 |
| 70 | 0.998 | 22.415 |
| 71 | 1.017 | 21.631 |
| 72 | 1.212 | 20.619 |
| 73 | 1.043 | 19.255 |
| 74 | 1.034 | 17.509 |
| 75 | 1.451 | 15.406 |
| 76 | 1.461 | 13.111 |
| 77 | 1.496 | 10.603 |
| 78 | 2.580 | 7.887 |
| 79 | 3.165 | 5.039 |
| 80 | 0.333 | 0.320 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.024 mm. Polyline in [button-details.json](fmm-scan-ht-s2-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c12`, source role `pcb`. Outline bounding size (x × y) **(53.944,67.617) mm**; bbox `((-26.862,-18.848,6.675),(27.082,48.770,7.530))` mm.
- Substrate thickness: **0.855 mm**; method: bare substrate vertical extent. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 9, bottom 24. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (11.112,42.759,7.103) | 3.200 | 3.184 | round candidate |
| (0.092,9.966,7.103) | 8.611 | 18.005 | opening/slot |
| (16.078,-13.243,7.103) | 3.200 | 3.169 | round candidate |
| (-15.922,-13.224,7.103) | 3.200 | 3.169 | round candidate |
| (-16.911,4.777,7.103) | 1.300 | 1.281 | round candidate |
| (18.089,4.755,7.103) | 1.300 | 1.281 | round candidate |
| (0.104,29.766,7.103) | 10.010 | 19.500 | round candidate |
| (-10.888,42.773,7.103) | 3.200 | 3.184 | round candidate |
| (-20.890,39.779,7.103) | 1.300 | 1.281 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c45 wheel candidate | top | (-10.822,17.378) | (12.129,42.140) | 24.761 |
| n0:m0:p0:i0:c17 unknown | top | (-5.363,2.562) | (5.546,18.771) | 5.021 |
| n0:m0:p0:i0:c18 unknown | bottom | (-4.033,1.783) | (4.217,18.103) | 9.209 |
| n0:m0:p0:i0:c20 wheel candidate | top | (7.151,25.306) | (13.059,38.111) | 10.389 |
| n0:m0:p0:i0:c13 right main switch candidate | top | (13.353,28.352) | (19.261,41.158) | 10.392 |
| n0:m0:p0:i0:c15 left main switch candidate | top | (-19.047,28.372) | (-13.139,41.177) | 10.392 |
| n0:m0:p0:i0:c43 wheel candidate | top | (-12.999,24.006) | (-6.893,35.539) | 15.022 |
| n0:m0:p0:i0:c22 unknown | bottom | (-4.359,41.184) | (4.585,48.771) | 4.364 |
| n0:m0:p0:i0:c19 unknown | bottom | (-13.294,-10.152) | (-9.541,-2.301) | 3.902 |
| n0:m0:p0:i0:c46 unknown | bottom | (12.406,-8.843) | (15.758,-3.641) | 2.503 |
| n0:m0:p0:i0:c26 unknown | bottom | (-2.088,42.429) | (-1.268,43.249) | 0.361 |
| n0:m0:p0:i0:c25 unknown | bottom | (1.492,42.427) | (2.312,43.247) | 0.361 |
| n0:m0:p0:i0:c30 unknown | bottom | (-0.226,45.658) | (-0.046,46.158) | 0.400 |
| n0:m0:p0:i0:c33 unknown | bottom | (0.274,45.658) | (0.454,46.158) | 0.400 |
| n0:m0:p0:i0:c31 unknown | bottom | (2.774,45.656) | (2.954,46.156) | 0.400 |
| n0:m0:p0:i0:c37 unknown | bottom | (-1.226,46.058) | (-1.046,46.559) | 0.400 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](fmm-scan-ht-s2-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-ht-s2-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-ht-s2-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-ht-s2-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
