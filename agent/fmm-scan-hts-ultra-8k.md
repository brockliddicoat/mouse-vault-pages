Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HTS Ultra 8K

- Slug: `fmm-scan-hts-ultra-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-hts-ultra-8k); original file `hts-ultra-8k.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `31759da4c4bcc66662f19ea4d45096d03d917486eccaced2da7f841b8da39444`. 205,003 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (112.253,61.601,40.477) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000002,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 75,645 triangles and the lower shell has 16,720. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/fmm-scan-hts-ultra-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 G-Wolves HTS Ultra 8K primitive0 | source mesh; contains 58 geometric islands | (-30.80,-56.13,0.00) | (30.80,56.13,40.48) | (-0.87,4.84,13.60) | 205003 | not closed/oriented |

### Geometric bodies and role candidates

58 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-hts-ultra-8k/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-hts-ultra-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c57 Top shell | top shell candidate | (-30.34,-56.13,0.76) | (30.80,48.36,40.48) | (0.29,-1.40,19.55) | 75645 | not closed/oriented |
| n0:m0:p0:i0:c56 Bottom shell | bottom shell candidate | (-29.59,-55.58,0.60) | (29.97,47.61,11.14) | (-0.10,-0.89,2.86) | 16720 | not closed/oriented |
| n0:m0:p0:i0:c55 G-Wolves HTS Ultra 8K / island 55 | bottom shell candidate | (-25.34,-50.76,0.50) | (25.71,46.49,0.76) | (-0.17,-2.18,0.63) | 584 | not closed/oriented |
| n0:m0:p0:i0:c16 Circuit board | pcb | (-26.20,-15.94,6.71) | (26.60,44.18,7.60) | (0.07,12.72,7.15) | 1388 | 1813.900 |
| n0:m0:p0:i0:c6 G-Wolves HTS Ultra 8K / island 6 | right button candidate | (0.51,-22.11,11.10) | (28.48,56.12,40.12) | (13.80,21.01,26.83) | 15115 | not closed/oriented |
| n0:m0:p0:i0:c5 G-Wolves HTS Ultra 8K / island 5 | left button candidate | (-28.00,-22.09,11.10) | (-0.08,56.13,40.12) | (-13.30,21.43,26.73) | 15034 | not closed/oriented |
| n0:m0:p0:i0:c48 G-Wolves HTS Ultra 8K / island 48 | wheel candidate | (-10.70,16.63,7.15) | (12.25,41.48,32.01) | (0.43,29.06,19.58) | 28071 | not closed/oriented |
| n0:m0:p0:i0:c10 G-Wolves HTS Ultra 8K / island 10 | spring/lever candidate; tensioner function unverified | (-26.49,-15.93,16.86) | (-12.28,24.37,17.72) | (-19.38,4.55,17.29) | 296 | 256.210 |
| n0:m0:p0:i0:c49 G-Wolves HTS Ultra 8K / island 49 | skate candidate | (-21.82,-51.10,0.00) | (22.18,-36.78,0.62) | (0.18,-44.83,0.31) | 396 | 171.390 |
| n0:m0:p0:i0:c45 G-Wolves HTS Ultra 8K / island 45 | wheel candidate | (-12.75,23.31,8.65) | (-6.64,34.84,23.68) | (-9.76,29.07,17.03) | 2566 | not closed/oriented |
| n0:m0:p0:i0:c50 G-Wolves HTS Ultra 8K / island 50 | skate candidate | (-21.77,36.94,0.14) | (22.23,47.89,0.76) | (0.24,42.86,0.45) | 216 | 159.660 |
| n0:m0:p0:i0:c17 G-Wolves HTS Ultra 8K / island 17 | right main switch candidate | (13.08,27.66,4.39) | (18.99,40.47,14.89) | (16.02,34.11,10.39) | 5306 | not closed/oriented |
| n0:m0:p0:i0:c19 G-Wolves HTS Ultra 8K / island 19 | left main switch candidate | (-18.82,27.68,4.39) | (-12.91,40.49,14.89) | (-15.88,34.13,10.39) | 5306 | not closed/oriented |
| n0:m0:p0:i0:c9 Screw 1 | screw | (-13.05,-12.71,30.66) | (-8.55,-8.21,35.67) | (-10.80,-10.46,32.00) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c13 Screw 2 | screw | (-18.55,-15.18,15.66) | (-14.05,-10.68,20.66) | (-16.30,-12.93,16.99) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c52 Screw 4 | screw | (12.95,-15.99,3.51) | (17.45,-11.49,8.51) | (15.19,-13.73,7.18) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c14 Screw 3 | screw | (-17.53,19.12,15.71) | (-13.03,23.62,20.72) | (-15.27,21.37,17.05) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c53 Screw 5 | screw | (16.21,2.57,3.54) | (19.21,5.56,8.54) | (17.70,4.06,6.98) | 2396 | not closed/oriented |
| n0:m0:p0:i0:c0 G-Wolves HTS Ultra 8K / island 0 | top shell candidate | (-30.14,-54.06,0.71) | (30.57,47.28,40.30) | (5.84,-21.68,24.00) | 340 | not closed/oriented |
| n0:m0:p0:i0:c51 G-Wolves HTS Ultra 8K / island 51 | unknown | (-14.82,-45.93,1.81) | (15.19,-25.91,6.84) | (0.18,-35.92,4.32) | 12 | 3000.001 |
| n0:m0:p0:i0:c3 G-Wolves HTS Ultra 8K / island 3 | unknown | (-30.80,-13.91,6.66) | (-21.79,22.09,26.83) | (-26.13,4.16,16.23) | 2737 | not closed/oriented |
| n0:m0:p0:i0:c21 G-Wolves HTS Ultra 8K / island 21 | unknown | (-5.49,4.62,4.94) | (10.72,15.53,9.96) | (2.43,10.07,8.54) | 7344 | not closed/oriented |
| n0:m0:p0:i0:c22 G-Wolves HTS Ultra 8K / island 22 | unknown | (-6.27,5.95,1.80) | (10.05,14.20,11.01) | (1.58,10.07,5.34) | 6977 | not closed/oriented |
| n0:m0:p0:i0:c24 G-Wolves HTS Ultra 8K / island 24 | unknown | (-4.24,37.59,3.63) | (4.71,45.18,8.00) | (0.24,41.22,5.32) | 5926 | not closed/oriented |
| n0:m0:p0:i0:c47 G-Wolves HTS Ultra 8K / island 47 | unknown | (6.63,25.95,7.27) | (12.83,32.17,17.88) | (9.73,29.06,13.89) | 204 | 256.664 |
| n0:m0:p0:i0:c4 G-Wolves HTS Ultra 8K / island 4 | unknown | (-24.14,-1.24,14.63) | (-19.04,7.47,22.54) | (-21.98,3.11,19.70) | 440 | not closed/oriented |
| n0:m0:p0:i0:c11 G-Wolves HTS Ultra 8K / island 11 | unknown | (-24.45,-10.18,14.62) | (-19.34,-1.48,22.53) | (-22.30,-5.82,19.97) | 432 | 138.958 |
| n0:m0:p0:i0:c12 G-Wolves HTS Ultra 8K / island 12 | unknown | (-24.43,7.72,14.65) | (-19.33,16.42,22.56) | (-22.29,12.08,20.00) | 432 | 138.958 |
| n0:m0:p0:i0:c54 G-Wolves HTS Ultra 8K / island 54 | unknown | (-23.19,1.36,15.69) | (-22.39,7.26,22.54) | (-22.79,4.31,19.38) | 36 | 29.164 |
| n0:m0:p0:i0:c23 G-Wolves HTS Ultra 8K / island 23 | unknown | (12.29,12.19,3.35) | (20.14,15.94,7.25) | (16.22,13.58,5.94) | 444 | 28.669 |
| n0:m0:p0:i0:c46 G-Wolves HTS Ultra 8K / island 46 | unknown | (-12.70,27.76,18.28) | (-7.45,30.36,20.88) | (-10.07,29.06,19.58) | 184 | 13.676 |
| n0:m0:p0:i0:c7 G-Wolves HTS Ultra 8K / island 7 | unknown | (3.71,-3.98,29.11) | (19.81,16.63,32.40) | (12.39,2.80,32.26) | 127 | not closed/oriented |
| n0:m0:p0:i0:c8 G-Wolves HTS Ultra 8K / island 8 | unknown | (7.69,42.51,14.05) | (10.19,45.01,14.55) | (8.94,43.76,14.30) | 12 | 3.125 |
| n0:m0:p0:i0:c15 G-Wolves HTS Ultra 8K / island 15 | unknown | (-1.28,-53.54,6.03) | (1.62,-53.32,6.39) | (0.17,-53.39,6.26) | 40 | 0.083 |
| n0:m0:p0:i0:c28 G-Wolves HTS Ultra 8K / island 28 | unknown | (-1.97,38.84,4.48) | (-1.15,39.66,4.84) | (-1.56,39.25,4.64) | 204 | 0.108 |
| n0:m0:p0:i0:c27 G-Wolves HTS Ultra 8K / island 27 | unknown | (1.61,38.84,4.48) | (2.43,39.66,4.84) | (2.02,39.25,4.67) | 323 | not closed/oriented |
| n0:m0:p0:i0:c2 G-Wolves HTS Ultra 8K / island 2 | unknown | (25.23,3.15,4.69) | (26.29,4.45,4.73) | (25.76,3.81,4.71) | 6 | not closed/oriented |
| n0:m0:p0:i0:c25 G-Wolves HTS Ultra 8K / island 25 | unknown | (-0.60,42.07,5.01) | (-0.42,42.57,5.41) | (-0.51,42.32,5.21) | 12 | 0.036 |
| n0:m0:p0:i0:c36 G-Wolves HTS Ultra 8K / island 36 | unknown | (0.90,42.07,5.01) | (1.08,42.57,5.41) | (0.99,42.32,5.21) | 12 | 0.036 |
| n0:m0:p0:i0:c32 G-Wolves HTS Ultra 8K / island 32 | unknown | (-0.10,42.07,5.01) | (0.08,42.57,5.41) | (-0.01,42.32,5.21) | 12 | 0.036 |
| n0:m0:p0:i0:c34 G-Wolves HTS Ultra 8K / island 34 | unknown | (1.40,42.07,5.01) | (1.58,42.57,5.41) | (1.49,42.32,5.21) | 12 | 0.036 |
| n0:m0:p0:i0:c35 G-Wolves HTS Ultra 8K / island 35 | unknown | (0.40,42.07,5.01) | (0.58,42.57,5.41) | (0.49,42.32,5.21) | 12 | 0.036 |
| n0:m0:p0:i0:c39 G-Wolves HTS Ultra 8K / island 39 | unknown | (-1.10,42.47,5.01) | (-0.92,42.97,5.41) | (-1.01,42.72,5.21) | 28 | 0.036 |
| n0:m0:p0:i0:c33 G-Wolves HTS Ultra 8K / island 33 | unknown | (2.90,42.07,5.01) | (3.08,42.57,5.41) | (2.99,42.32,5.21) | 44 | 0.035 |
| n0:m0:p0:i0:c31 G-Wolves HTS Ultra 8K / island 31 | unknown | (-2.60,42.07,5.01) | (-2.42,42.57,5.41) | (-2.51,42.32,5.21) | 44 | 0.035 |
| n0:m0:p0:i0:c40 G-Wolves HTS Ultra 8K / island 40 | unknown | (-0.10,43.20,5.01) | (0.08,43.70,5.39) | (-0.01,43.45,5.19) | 12 | 0.033 |
| n0:m0:p0:i0:c26 G-Wolves HTS Ultra 8K / island 26 | unknown | (-0.60,43.20,5.01) | (-0.42,43.70,5.39) | (-0.51,43.45,5.19) | 12 | 0.033 |
| n0:m0:p0:i0:c42 G-Wolves HTS Ultra 8K / island 42 | unknown | (0.90,43.20,5.01) | (1.08,43.70,5.39) | (0.99,43.44,5.19) | 12 | 0.033 |
| n0:m0:p0:i0:c41 G-Wolves HTS Ultra 8K / island 41 | unknown | (0.40,43.20,5.01) | (0.58,43.70,5.39) | (0.49,43.45,5.19) | 12 | 0.033 |
| n0:m0:p0:i0:c44 G-Wolves HTS Ultra 8K / island 44 | unknown | (2.90,43.60,5.01) | (3.08,44.10,5.36) | (2.99,43.84,5.18) | 12 | 0.031 |
| n0:m0:p0:i0:c37 G-Wolves HTS Ultra 8K / island 37 | unknown | (-2.60,43.60,5.01) | (-2.42,44.10,5.36) | (-2.51,43.85,5.18) | 12 | 0.031 |
| n0:m0:p0:i0:c38 G-Wolves HTS Ultra 8K / island 38 | unknown | (-1.10,43.60,5.01) | (-0.92,44.10,5.36) | (-1.01,43.85,5.18) | 12 | 0.031 |
| n0:m0:p0:i0:c43 G-Wolves HTS Ultra 8K / island 43 | unknown | (1.40,43.60,5.01) | (1.58,44.10,5.36) | (1.49,43.84,5.18) | 12 | 0.031 |
| n0:m0:p0:i0:c30 G-Wolves HTS Ultra 8K / island 30 | unknown | (1.77,42.02,5.29) | (2.71,42.07,5.41) | (2.24,42.04,5.35) | 12 | 0.005 |
| n0:m0:p0:i0:c29 G-Wolves HTS Ultra 8K / island 29 | unknown | (-2.23,42.02,5.29) | (-1.29,42.07,5.41) | (-1.76,42.04,5.35) | 12 | 0.005 |
| n0:m0:p0:i0:c1 G-Wolves HTS Ultra 8K / island 1 | unknown | (26.24,3.53,24.69) | (26.42,4.03,24.69) | (26.33,3.78,24.69) | 8 | not closed/oriented |
| n0:m0:p0:i0:c18 G-Wolves HTS Ultra 8K / island 18 | unknown | (17.19,31.51,10.06) | (17.24,31.51,10.08) | (17.22,31.51,10.07) | 14 | not closed/oriented |
| n0:m0:p0:i0:c20 G-Wolves HTS Ultra 8K / island 20 | unknown | (-14.71,31.53,10.06) | (-14.66,31.53,10.08) | (-14.68,31.53,10.08) | 14 | not closed/oriented |

## SCREWS

Position is the recorded source origin. Verified review axes point into the receiving feature; name-only legacy candidates have unverified function and direction. Length is the recorded source screw length; engagement/thread/preload are unverified.

| Source screw / status | Position mm | Axis (unit vector) | Head Ø mm | Length mm | Joined parts from source review |
|---|---|---|---:|---:|---|
| review:screw-9; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-13; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-14; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-52; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-53; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c5` / G-Wolves HTS Ultra 8K / island 5. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-13.306,-22.092,31.647),(-8.301,-12.455,33.662))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c57`; bbox ((-11.806,-20.606,31.599),(-9.806,-18.606,31.602)) mm; projected patch area 1.988 mm²; height spread 0.003 mm; rear-reference separation 1.054 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.062 | 0.031 |
| 1 | 1.924 | 3.983 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 2.000 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 1.000 | 5.000 |
| 8 | 1.000 | 5.000 |
| 9 | 2.000 | 5.000 |
| 10 | 2.000 | 10.302 |
| 11 | 0.400 | 13.777 |
| 12 | 0.400 | 14.000 |
| 13 | 1.200 | 14.000 |
| 14 | 2.000 | 14.000 |
| 15 | 2.000 | 14.000 |
| 16 | 0.700 | 14.000 |
| 17 | 1.000 | 14.000 |
| 18 | 2.000 | 14.000 |
| 19 | 1.500 | 14.000 |
| 20 | 1.500 | 14.000 |
| 21 | 1.000 | 14.000 |
| 22 | 2.000 | 14.000 |
| 23 | unresolved | 14.000 |
| 24 | 2.366 | 17.700 |
| 25 | 1.252 | 17.700 |
| 26 | 1.253 | 17.700 |
| 27 | 1.294 | 19.062 |
| 28 | 1.291 | 21.298 |
| 29 | 0.988 | 23.293 |
| 30 | 1.322 | 24.840 |
| 31 | 1.253 | 25.526 |
| 32 | 1.048 | 25.855 |
| 33 | 1.585 | 26.015 |
| 34 | 1.609 | 26.143 |
| 35 | 1.098 | 26.271 |
| 36 | 0.921 | 26.399 |
| 37 | 0.903 | 26.528 |
| 38 | 1.311 | 26.641 |
| 39 | 2.027 | 26.735 |
| 40 | 1.244 | 26.829 |
| 41 | 0.981 | 26.922 |
| 42 | 1.258 | 27.015 |
| 43 | 0.938 | 27.097 |
| 44 | 1.148 | 27.185 |
| 45 | 1.275 | 27.276 |
| 46 | 1.059 | 27.346 |
| 47 | 1.205 | 24.093 |
| 48 | 1.041 | 23.315 |
| 49 | 0.900 | 22.947 |
| 50 | 1.368 | 22.859 |
| 51 | 0.892 | 22.908 |
| 52 | 0.949 | 22.961 |
| 53 | 1.382 | 23.013 |
| 54 | 0.979 | 23.043 |
| 55 | 1.023 | 23.066 |
| 56 | 1.269 | 23.089 |
| 57 | 0.826 | 23.112 |
| 58 | 1.124 | 23.133 |
| 59 | 1.235 | 23.155 |
| 60 | 0.816 | 23.174 |
| 61 | 1.195 | 23.186 |
| 62 | 1.039 | 23.198 |
| 63 | 0.885 | 23.204 |
| 64 | 1.356 | 23.222 |
| 65 | 0.927 | 23.240 |
| 66 | 0.923 | 23.202 |
| 67 | 1.231 | 23.111 |
| 68 | 0.929 | 22.470 |
| 69 | 2.099 | 21.534 |
| 70 | 1.330 | 20.292 |
| 71 | 0.992 | 18.658 |
| 72 | 1.268 | 16.708 |
| 73 | 1.412 | 14.520 |
| 74 | 1.441 | 12.135 |
| 75 | 1.471 | 9.574 |
| 76 | 2.953 | 6.853 |
| 77 | 3.233 | 4.012 |
| 78 | 2.060 | 1.109 |

Rear cutout / gap seen from above: candidate gap centreline. curved or branched; maximum deviation from endpoint chord 2.759 mm. Polyline in [button-details.json](fmm-scan-hts-ultra-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c6` / G-Wolves HTS Ultra 8K / island 6. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((8.694,-22.107,31.646),(13.699,-12.470,33.662))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c57`; bbox ((10.194,-21.844,31.598),(21.410,-18.621,32.144)) mm; projected patch area 2.014 mm²; height spread 0.546 mm; rear-reference separation 1.054 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.061 | 0.031 |
| 1 | 1.924 | 3.983 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 2.000 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 1.000 | 5.000 |
| 8 | 1.000 | 5.000 |
| 9 | 2.000 | 5.000 |
| 10 | 2.000 | 12.259 |
| 11 | 0.400 | 13.769 |
| 12 | 0.400 | 14.000 |
| 13 | 1.200 | 14.000 |
| 14 | 2.000 | 14.000 |
| 15 | 2.000 | 14.000 |
| 16 | 0.700 | 14.000 |
| 17 | 1.000 | 14.000 |
| 18 | 2.000 | 14.000 |
| 19 | 1.500 | 14.000 |
| 20 | 1.500 | 14.000 |
| 21 | 1.000 | 14.000 |
| 22 | 2.000 | 14.000 |
| 23 | unresolved | 14.000 |
| 24 | 2.361 | 17.700 |
| 25 | 1.261 | 17.700 |
| 26 | 1.267 | 17.700 |
| 27 | 1.296 | 19.089 |
| 28 | 1.354 | 21.325 |
| 29 | 0.992 | 23.326 |
| 30 | 1.321 | 24.852 |
| 31 | 1.228 | 25.528 |
| 32 | 1.051 | 25.860 |
| 33 | 1.588 | 26.017 |
| 34 | 1.611 | 26.145 |
| 35 | 1.109 | 26.273 |
| 36 | 0.918 | 26.402 |
| 37 | 0.903 | 26.530 |
| 38 | 1.312 | 26.642 |
| 39 | 2.027 | 26.733 |
| 40 | 1.093 | 26.830 |
| 41 | 0.983 | 26.923 |
| 42 | 1.269 | 27.016 |
| 43 | 0.939 | 27.104 |
| 44 | 1.145 | 27.192 |
| 45 | 1.269 | 27.279 |
| 46 | 1.062 | 27.347 |
| 47 | 1.203 | 24.106 |
| 48 | 1.027 | 23.320 |
| 49 | 0.898 | 22.950 |
| 50 | 1.379 | 22.861 |
| 51 | 0.891 | 22.911 |
| 52 | 0.951 | 22.963 |
| 53 | 1.383 | 23.015 |
| 54 | 0.974 | 23.039 |
| 55 | 1.027 | 23.057 |
| 56 | 1.274 | 23.084 |
| 57 | 0.825 | 23.112 |
| 58 | 1.151 | 23.134 |
| 59 | 1.244 | 23.155 |
| 60 | 0.815 | 23.174 |
| 61 | 1.196 | 23.187 |
| 62 | 1.034 | 23.200 |
| 63 | 0.896 | 23.213 |
| 64 | 1.366 | 23.227 |
| 65 | 0.931 | 23.240 |
| 66 | 0.930 | 23.200 |
| 67 | 1.236 | 23.107 |
| 68 | 0.935 | 22.450 |
| 69 | 2.099 | 21.510 |
| 70 | 1.343 | 20.265 |
| 71 | 1.001 | 18.626 |
| 72 | 1.278 | 16.680 |
| 73 | 1.399 | 14.496 |
| 74 | 1.440 | 12.119 |
| 75 | 1.469 | 9.565 |
| 76 | 2.956 | 6.850 |
| 77 | 3.241 | 4.020 |
| 78 | 2.175 | 1.131 |

Rear cutout / gap seen from above: candidate gap centreline. curved or branched; maximum deviation from endpoint chord 1.992 mm. Polyline in [button-details.json](fmm-scan-hts-ultra-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: `n0:m0:p0:i0:c10` spring/lever candidate; tensioner function unverified

## PCB

- Body `n0:m0:p0:i0:c16`, source role `pcb`. Outline bounding size (x × y) **(52.802,60.119) mm**; bbox `((-26.197,-15.939,6.706),(26.605,44.180,7.602))` mm.
- Substrate thickness: **0.896 mm**; method: bare substrate vertical extent. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 8, bottom 24. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (2.194,10.074,7.154) | 17.406 | 8.612 | opening/slot |
| (16.723,23.064,7.154) | 3.000 | 2.971 | round candidate |
| (8.734,38.570,7.154) | 3.000 | 2.971 | round candidate |
| (-8.266,38.581,7.154) | 3.000 | 2.971 | round candidate |
| (-6.279,20.080,7.154) | 3.000 | 2.971 | round candidate |
| (-14.802,-13.715,7.154) | 3.000 | 2.971 | round candidate |
| (15.198,-13.735,7.154) | 3.000 | 2.971 | round candidate |
| (-17.290,4.087,7.154) | 1.600 | 1.600 | round candidate |
| (17.710,4.063,7.154) | 1.600 | 1.600 | round candidate |
| (21.234,39.061,7.154) | 1.300 | 1.281 | round candidate |
| (-20.766,39.090,7.154) | 1.300 | 1.281 | round candidate |
| (0.227,29.075,7.154) | 10.004 | 12.003 | round candidate |
| (20.460,4.061,7.154) | 1.300 | 1.280 | round candidate |
| (-20.040,4.089,7.154) | 1.300 | 1.280 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c48 wheel candidate | top | (-10.698,16.626) | (12.253,41.485) | 24.858 |
| n0:m0:p0:i0:c21 unknown | top | (-5.489,4.616) | (10.720,15.533) | 5.025 |
| n0:m0:p0:i0:c22 unknown | bottom | (-6.269,5.951) | (10.050,14.202) | 9.209 |
| n0:m0:p0:i0:c17 right main switch candidate | top | (13.076,27.658) | (18.985,40.466) | 10.497 |
| n0:m0:p0:i0:c19 left main switch candidate | top | (-18.824,27.680) | (-12.915,40.487) | 10.497 |
| n0:m0:p0:i0:c45 wheel candidate | top | (-12.751,23.310) | (-6.644,34.844) | 15.026 |
| n0:m0:p0:i0:c24 unknown | bottom | (-4.237,37.593) | (4.708,45.183) | 4.368 |
| n0:m0:p0:i0:c47 unknown | top | (6.625,25.951) | (12.830,32.165) | 10.607 |
| n0:m0:p0:i0:c23 unknown | bottom | (12.291,12.187) | (20.143,15.942) | 3.901 |
| n0:m0:p0:i0:c2 unknown | bottom | (25.231,3.154) | (26.285,4.455) | 0.047 |
| n0:m0:p0:i0:c28 unknown | bottom | (-1.966,38.840) | (-1.146,39.661) | 0.361 |
| n0:m0:p0:i0:c27 unknown | bottom | (1.614,38.838) | (2.434,39.658) | 0.361 |
| n0:m0:p0:i0:c34 unknown | bottom | (1.396,42.067) | (1.576,42.568) | 0.401 |
| n0:m0:p0:i0:c36 unknown | bottom | (0.896,42.068) | (1.076,42.568) | 0.401 |
| n0:m0:p0:i0:c33 unknown | bottom | (2.896,42.066) | (3.076,42.567) | 0.401 |
| n0:m0:p0:i0:c32 unknown | bottom | (-0.104,42.068) | (0.076,42.569) | 0.401 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](fmm-scan-hts-ultra-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-hts-ultra-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-hts-ultra-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-hts-ultra-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
