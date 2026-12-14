Generated: 2026-12-14T07:54:07.079556+00:00

# G-Wolves HTX Mini 8K

- Slug: `fmm-scan-htx-mini-8k`; brand: **G-Wolves**; category: **almost complete**.
- Source / credit: [FindMyMouse](https://findmymouse.com/mouse/g-wolves-htx-mini-8k); original file `htx-mini-8k.ply`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `06914ab592d61d78810c5ecfb5f5c0216b7e0c20e13fc3eb55b43f79823a36c9`. 157,465 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (107.653,60.498,35.025) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. FindMyMouse scan alignment sets GLB +Y up and -Z toward the front. Orientation confidence: **source_orientation**.
- Calibrated native-axis origin in mm: `(0.000004,0.000000,0.000004)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 59,358 triangles and the lower shell has 13,688. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/fmm-scan-htx-mini-8k.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 G-Wolves HTX Mini 8K primitive0 | source mesh; contains 52 geometric islands | (-30.25,-53.83,0.00) | (30.25,53.83,35.03) | (-1.10,5.18,13.27) | 157465 | not closed/oriented |

### Geometric bodies and role candidates

52 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](fmm-scan-htx-mini-8k/parts-1.md). Machine-readable: [parts-1.json](fmm-scan-htx-mini-8k/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c51 Top shell | top shell candidate | (-30.25,-53.83,0.80) | (30.25,50.05,35.03) | (0.01,-5.41,17.48) | 59358 | not closed/oriented |
| n0:m0:p0:i0:c50 Bottom shell | bottom shell candidate | (-30.02,-53.81,0.60) | (30.02,49.15,8.76) | (-0.05,-1.71,2.26) | 13688 | not closed/oriented |
| n0:m0:p0:i0:c9 G-Wolves HTX Mini 8K / island 9 | left button candidate | (-27.16,-19.48,5.11) | (-0.23,53.83,34.68) | (-13.04,19.11,21.46) | 14137 | not closed/oriented |
| n0:m0:p0:i0:c8 G-Wolves HTX Mini 8K / island 8 | right button candidate | (0.34,-19.51,5.11) | (27.33,53.81,34.68) | (13.17,19.14,21.44) | 14138 | not closed/oriented |
| n0:m0:p0:i0:c10 Circuit board | pcb | (-26.38,-12.50,5.72) | (26.43,48.53,6.65) | (-0.32,13.99,6.18) | 1216 | 1642.745 |
| n0:m0:p0:i0:c40 G-Wolves HTX Mini 8K / island 40 | wheel candidate | (-7.92,20.53,1.18) | (9.39,42.50,23.06) | (0.21,31.52,12.12) | 6645 | not closed/oriented |
| n0:m0:p0:i0:c41 G-Wolves HTX Mini 8K / island 41 | skate candidate | (-22.51,-48.75,0.00) | (22.49,-32.71,0.63) | (-0.02,-41.80,0.31) | 296 | 181.405 |
| n0:m0:p0:i0:c42 G-Wolves HTX Mini 8K / island 42 | skate candidate | (-22.91,33.52,0.17) | (23.09,46.54,0.80) | (0.10,40.70,0.48) | 228 | 172.292 |
| n0:m0:p0:i0:c35 G-Wolves HTX Mini 8K / island 35 | wheel candidate | (-11.22,25.78,1.19) | (-5.11,37.32,16.22) | (-8.23,31.54,9.56) | 2566 | not closed/oriented |
| n0:m0:p0:i0:c37 G-Wolves HTX Mini 8K / island 37 | left main switch candidate | (-17.82,29.45,6.02) | (-13.01,40.65,10.12) | (-15.41,35.06,8.10) | 536 | 128.463 |
| n0:m0:p0:i0:c38 G-Wolves HTX Mini 8K / island 38 | right main switch candidate | (13.18,29.40,6.02) | (17.99,40.61,10.12) | (15.59,35.02,8.10) | 536 | 128.463 |
| n0:m0:p0:i0:c48 Screw 7 | screw | (-10.38,37.54,2.63) | (-5.88,42.04,7.63) | (-8.14,39.79,6.30) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c43 Screw 2 | screw | (12.77,-12.54,2.53) | (17.27,-8.04,7.53) | (15.02,-10.29,6.20) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c44 Screw 3 | screw | (6.07,37.52,2.63) | (10.57,42.02,7.63) | (8.32,39.77,6.30) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c46 Screw 5 | screw | (-17.23,-12.50,2.53) | (-12.73,-8.00,7.53) | (-14.98,-10.25,6.20) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c4 Screw 1 | screw | (-19.84,-20.02,16.16) | (-15.34,-15.52,21.16) | (-17.58,-17.77,17.50) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c45 Screw 4 | screw | (14.28,23.25,2.60) | (18.78,27.76,7.61) | (16.53,25.51,6.27) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c47 Screw 6 | screw | (-9.18,20.79,2.60) | (-4.68,25.29,7.60) | (-6.93,23.04,6.27) | 2353 | not closed/oriented |
| n0:m0:p0:i0:c49 Screw 8 | screw | (-15.40,41.36,1.79) | (-12.40,44.36,6.79) | (-13.90,42.86,3.35) | 2396 | not closed/oriented |
| n0:m0:p0:i0:c7 G-Wolves HTX Mini 8K / island 7 | top shell candidate | (-29.37,-52.79,1.19) | (29.73,49.07,34.94) | (0.72,-4.77,25.75) | 632 | not closed/oriented |
| n0:m0:p0:i0:c0 G-Wolves HTX Mini 8K / island 0 | unknown | (-29.44,-17.93,4.66) | (-21.14,16.57,23.64) | (-25.01,-1.07,15.75) | 2360 | not closed/oriented |
| n0:m0:p0:i0:c11 G-Wolves HTX Mini 8K / island 11 | unknown | (-5.65,8.06,4.97) | (10.57,18.99,10.00) | (2.27,13.52,8.57) | 7344 | not closed/oriented |
| n0:m0:p0:i0:c1 G-Wolves HTX Mini 8K / island 1 | unknown | (-19.99,-17.48,13.18) | (-16.96,16.54,23.69) | (-19.12,-0.47,18.14) | 72 | 365.925 |
| n0:m0:p0:i0:c12 G-Wolves HTX Mini 8K / island 12 | unknown | (-6.43,9.40,1.83) | (9.90,17.66,11.05) | (1.43,13.53,5.37) | 6977 | not closed/oriented |
| n0:m0:p0:i0:c14 G-Wolves HTX Mini 8K / island 14 | unknown | (-4.37,42.45,2.72) | (4.58,50.04,7.09) | (0.10,46.07,4.41) | 5926 | not closed/oriented |
| n0:m0:p0:i0:c39 G-Wolves HTX Mini 8K / island 39 | unknown | (5.98,28.41,3.31) | (12.19,34.62,10.92) | (9.08,31.51,8.35) | 212 | 135.066 |
| n0:m0:p0:i0:c3 G-Wolves HTX Mini 8K / island 3 | unknown | (-23.55,5.28,13.14) | (-16.65,9.80,21.90) | (-21.45,7.54,17.52) | 128 | 125.170 |
| n0:m0:p0:i0:c2 G-Wolves HTX Mini 8K / island 2 | unknown | (-23.58,-10.73,14.60) | (-16.68,-6.20,23.36) | (-21.48,-8.46,18.99) | 128 | 125.170 |
| n0:m0:p0:i0:c13 G-Wolves HTX Mini 8K / island 13 | unknown | (4.12,3.14,2.36) | (11.97,6.90,6.26) | (8.05,4.54,4.95) | 444 | 28.669 |
| n0:m0:p0:i0:c36 G-Wolves HTX Mini 8K / island 36 | unknown | (-11.17,30.23,10.82) | (-5.91,32.83,13.42) | (-8.54,31.53,12.12) | 184 | 13.676 |
| n0:m0:p0:i0:c6 G-Wolves HTX Mini 8K / island 6 | unknown | (6.04,38.46,9.38) | (8.55,40.97,9.88) | (7.30,39.71,9.63) | 12 | 3.125 |
| n0:m0:p0:i0:c5 G-Wolves HTX Mini 8K / island 5 | unknown | (-8.36,38.48,9.38) | (-5.85,40.99,9.88) | (-7.10,39.73,9.63) | 12 | 3.125 |
| n0:m0:p0:i0:c18 G-Wolves HTX Mini 8K / island 18 | unknown | (-2.10,43.70,3.57) | (-1.28,44.52,3.93) | (-1.69,44.11,3.72) | 204 | 0.108 |
| n0:m0:p0:i0:c17 G-Wolves HTX Mini 8K / island 17 | unknown | (1.48,43.69,3.57) | (2.30,44.51,3.93) | (1.89,44.10,3.76) | 323 | not closed/oriented |
| n0:m0:p0:i0:c22 G-Wolves HTX Mini 8K / island 22 | unknown | (-0.23,46.92,4.10) | (-0.05,47.43,4.50) | (-0.14,47.17,4.30) | 12 | 0.036 |
| n0:m0:p0:i0:c24 G-Wolves HTX Mini 8K / island 24 | unknown | (1.27,46.92,4.10) | (1.45,47.42,4.50) | (1.36,47.17,4.30) | 12 | 0.036 |
| n0:m0:p0:i0:c15 G-Wolves HTX Mini 8K / island 15 | unknown | (-0.73,46.92,4.10) | (-0.55,47.43,4.50) | (-0.64,47.18,4.30) | 12 | 0.036 |
| n0:m0:p0:i0:c25 G-Wolves HTX Mini 8K / island 25 | unknown | (0.27,46.92,4.10) | (0.45,47.42,4.50) | (0.36,47.17,4.30) | 12 | 0.036 |
| n0:m0:p0:i0:c26 G-Wolves HTX Mini 8K / island 26 | unknown | (0.77,46.92,4.10) | (0.95,47.42,4.50) | (0.86,47.17,4.30) | 12 | 0.036 |
| n0:m0:p0:i0:c29 G-Wolves HTX Mini 8K / island 29 | unknown | (-1.23,47.33,4.10) | (-1.05,47.83,4.50) | (-1.14,47.57,4.30) | 28 | 0.036 |
| n0:m0:p0:i0:c23 G-Wolves HTX Mini 8K / island 23 | unknown | (2.77,46.92,4.10) | (2.95,47.42,4.50) | (2.86,47.17,4.30) | 44 | 0.035 |
| n0:m0:p0:i0:c21 G-Wolves HTX Mini 8K / island 21 | unknown | (-2.73,46.93,4.10) | (-2.55,47.43,4.50) | (-2.64,47.18,4.30) | 44 | 0.035 |
| n0:m0:p0:i0:c31 G-Wolves HTX Mini 8K / island 31 | unknown | (0.27,48.05,4.10) | (0.45,48.55,4.47) | (0.36,48.30,4.28) | 12 | 0.033 |
| n0:m0:p0:i0:c32 G-Wolves HTX Mini 8K / island 32 | unknown | (0.77,48.05,4.10) | (0.95,48.55,4.47) | (0.86,48.30,4.28) | 12 | 0.033 |
| n0:m0:p0:i0:c30 G-Wolves HTX Mini 8K / island 30 | unknown | (-0.23,48.05,4.10) | (-0.05,48.56,4.47) | (-0.14,48.30,4.28) | 12 | 0.033 |
| n0:m0:p0:i0:c16 G-Wolves HTX Mini 8K / island 16 | unknown | (-0.73,48.05,4.10) | (-0.55,48.56,4.47) | (-0.64,48.30,4.28) | 12 | 0.033 |
| n0:m0:p0:i0:c28 G-Wolves HTX Mini 8K / island 28 | unknown | (-1.23,48.46,4.10) | (-1.05,48.96,4.45) | (-1.14,48.70,4.27) | 12 | 0.031 |
| n0:m0:p0:i0:c33 G-Wolves HTX Mini 8K / island 33 | unknown | (1.27,48.45,4.10) | (1.45,48.95,4.45) | (1.36,48.70,4.27) | 12 | 0.031 |
| n0:m0:p0:i0:c34 G-Wolves HTX Mini 8K / island 34 | unknown | (2.77,48.45,4.10) | (2.95,48.95,4.45) | (2.86,48.70,4.27) | 12 | 0.031 |
| n0:m0:p0:i0:c27 G-Wolves HTX Mini 8K / island 27 | unknown | (-2.73,48.46,4.10) | (-2.55,48.96,4.45) | (-2.64,48.71,4.27) | 12 | 0.031 |
| n0:m0:p0:i0:c20 G-Wolves HTX Mini 8K / island 20 | unknown | (1.64,46.87,4.38) | (2.58,46.92,4.50) | (2.11,46.90,4.43) | 12 | 0.005 |
| n0:m0:p0:i0:c19 G-Wolves HTX Mini 8K / island 19 | unknown | (-2.36,46.88,4.38) | (-1.42,46.93,4.50) | (-1.89,46.90,4.43) | 12 | 0.005 |

## SCREWS

Position is the recorded source origin. Verified review axes point into the receiving feature; name-only legacy candidates have unverified function and direction. Length is the recorded source screw length; engagement/thread/preload are unverified.

| Source screw / status | Position mm | Axis (unit vector) | Head Ø mm | Length mm | Joined parts from source review |
|---|---|---|---:|---:|---|
| review:screw-4; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-43; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-44; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-45; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-46; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-47; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-48; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |
| review:screw-49; present_geometry | unresolved | unresolved | unresolved | unresolved | unresolved → unresolved |

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c9` / G-Wolves HTX Mini 8K / island 9. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-14.486,-19.477,24.661),(-7.577,-10.472,26.879))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c51`; bbox ((-25.179,-18.290,23.169),(-10.686,-10.842,24.668)) mm; projected patch area 6.927 mm²; height spread 1.499 mm; rear-reference separation 1.104 mm.
  - `n0:m0:p0:i0:c0`; bbox ((-25.693,-15.974,22.769),(-21.182,-11.978,23.565)) mm; projected patch area 6.719 mm²; height spread 0.796 mm; rear-reference separation 2.350 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.055 | 0.045 |
| 1 | 1.884 | 3.984 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 1.918 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 2.000 | 14.026 |
| 8 | 1.000 | 15.577 |
| 9 | 2.000 | 16.000 |
| 10 | 2.000 | 16.000 |
| 11 | 2.000 | 16.000 |
| 12 | 2.000 | 16.000 |
| 13 | 2.000 | 16.000 |
| 14 | 1.000 | 16.000 |
| 15 | 2.000 | 16.000 |
| 16 | unresolved | 16.000 |
| 17 | unresolved | 16.000 |
| 18 | 2.000 | 16.000 |
| 19 | unresolved | 16.000 |
| 20 | unresolved | 19.700 |
| 21 | 3.238 | 19.700 |
| 22 | 1.340 | 19.700 |
| 23 | 1.298 | 19.700 |
| 24 | 0.989 | 20.877 |
| 25 | 0.920 | 23.030 |
| 26 | 1.197 | 24.159 |
| 27 | 0.744 | 24.826 |
| 28 | 1.094 | 25.270 |
| 29 | 1.175 | 25.574 |
| 30 | 0.878 | 25.766 |
| 31 | 0.962 | 25.889 |
| 32 | 1.014 | 25.995 |
| 33 | 0.796 | 26.096 |
| 34 | 1.308 | 26.192 |
| 35 | 0.923 | 26.286 |
| 36 | 0.888 | 26.365 |
| 37 | 0.856 | 26.453 |
| 38 | 0.888 | 26.523 |
| 39 | 0.977 | 26.579 |
| 40 | 1.335 | 26.635 |
| 41 | 0.862 | 26.690 |
| 42 | 1.004 | 26.740 |
| 43 | 0.981 | 26.774 |
| 44 | 1.066 | 26.823 |
| 45 | 1.235 | 24.445 |
| 46 | 1.074 | 23.009 |
| 47 | 0.941 | 22.701 |
| 48 | 0.755 | 22.704 |
| 49 | 0.866 | 22.716 |
| 50 | 0.934 | 22.729 |
| 51 | 1.388 | 22.741 |
| 52 | 0.880 | 22.740 |
| 53 | 0.894 | 22.727 |
| 54 | 1.324 | 22.716 |
| 55 | 0.945 | 22.707 |
| 56 | 1.096 | 22.692 |
| 57 | 1.360 | 22.677 |
| 58 | 1.066 | 22.662 |
| 59 | 1.212 | 22.614 |
| 60 | 1.060 | 22.487 |
| 61 | 0.892 | 22.235 |
| 62 | 1.263 | 21.855 |
| 63 | 0.896 | 21.382 |
| 64 | 0.846 | 20.773 |
| 65 | 0.816 | 19.995 |
| 66 | 0.832 | 19.045 |
| 67 | 0.969 | 17.899 |
| 68 | 1.394 | 16.405 |
| 69 | 1.372 | 14.515 |
| 70 | 1.476 | 12.076 |
| 71 | 1.920 | 9.085 |
| 72 | 2.071 | 5.824 |
| 73 | 1.480 | 1.575 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.024 mm. Polyline in [button-details.json](fmm-scan-htx-mini-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c8` / G-Wolves HTX Mini 8K / island 8. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((9.514,-19.512,24.660),(15.522,-10.507,26.879))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c51`; bbox ((10.714,-18.325,24.662),(13.314,-15.725,24.668)) mm; projected patch area 3.929 mm²; height spread 0.005 mm; rear-reference separation 1.104 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 0.055 | 0.045 |
| 1 | 1.884 | 3.984 |
| 2 | unresolved | 4.882 |
| 3 | unresolved | 5.000 |
| 4 | 1.918 | 5.000 |
| 5 | 1.000 | 5.000 |
| 6 | 1.000 | 5.000 |
| 7 | 2.000 | 14.027 |
| 8 | 1.000 | 15.577 |
| 9 | 2.000 | 16.000 |
| 10 | 2.000 | 16.000 |
| 11 | 2.000 | 16.000 |
| 12 | 2.000 | 16.000 |
| 13 | 2.000 | 16.000 |
| 14 | 1.000 | 16.000 |
| 15 | 2.000 | 16.000 |
| 16 | unresolved | 16.000 |
| 17 | unresolved | 16.000 |
| 18 | 2.000 | 16.000 |
| 19 | unresolved | 16.000 |
| 20 | unresolved | 19.700 |
| 21 | 3.234 | 19.700 |
| 22 | 1.342 | 19.700 |
| 23 | 1.302 | 19.700 |
| 24 | 0.999 | 20.945 |
| 25 | 0.923 | 23.089 |
| 26 | 1.184 | 24.190 |
| 27 | 0.739 | 24.847 |
| 28 | 1.096 | 25.283 |
| 29 | 1.160 | 25.580 |
| 30 | 0.846 | 25.774 |
| 31 | 0.969 | 25.883 |
| 32 | 1.042 | 25.996 |
| 33 | 0.790 | 26.100 |
| 34 | 1.299 | 26.195 |
| 35 | 0.905 | 26.290 |
| 36 | 0.907 | 26.375 |
| 37 | 0.852 | 26.460 |
| 38 | 0.887 | 26.525 |
| 39 | 0.972 | 26.581 |
| 40 | 1.333 | 26.637 |
| 41 | 0.866 | 26.692 |
| 42 | 1.018 | 26.741 |
| 43 | 0.986 | 26.775 |
| 44 | 1.071 | 26.825 |
| 45 | 1.278 | 24.510 |
| 46 | 1.072 | 23.020 |
| 47 | 0.936 | 22.706 |
| 48 | 0.852 | 22.705 |
| 49 | 0.874 | 22.717 |
| 50 | 0.926 | 22.729 |
| 51 | 1.390 | 22.742 |
| 52 | 0.924 | 22.739 |
| 53 | 0.906 | 22.726 |
| 54 | 1.324 | 22.716 |
| 55 | 0.936 | 22.706 |
| 56 | 1.108 | 22.691 |
| 57 | 1.364 | 22.676 |
| 58 | 1.076 | 22.661 |
| 59 | 1.221 | 22.611 |
| 60 | 1.018 | 22.479 |
| 61 | 0.894 | 22.219 |
| 62 | 1.272 | 21.846 |
| 63 | 0.899 | 21.363 |
| 64 | 0.878 | 20.747 |
| 65 | 0.810 | 19.956 |
| 66 | 0.803 | 19.007 |
| 67 | 0.964 | 17.862 |
| 68 | 1.394 | 16.367 |
| 69 | 1.371 | 14.470 |
| 70 | 1.477 | 12.040 |
| 71 | 1.921 | 9.070 |
| 72 | 2.098 | 5.852 |
| 73 | 1.499 | 1.640 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.024 mm. Polyline in [button-details.json](fmm-scan-htx-mini-8k/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n0:m0:p0:i0:c10`, source role `pcb`. Outline bounding size (x × y) **(52.806,61.034) mm**; bbox `((-26.378,-12.499,5.724),(26.428,48.535,6.650))` mm.
- Substrate thickness: **0.926 mm**; method: bare substrate vertical extent. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 0, bottom 0. Geometric nearby-body candidates: top 8, bottom 23. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (1.737,13.528,6.187) | 18.012 | 8.626 | opening/slot |
| (16.529,25.507,6.187) | 3.000 | 2.971 | round candidate |
| (8.323,39.768,6.187) | 3.000 | 2.971 | round candidate |
| (-8.132,39.792,6.187) | 3.000 | 2.971 | round candidate |
| (-6.929,23.040,6.187) | 3.000 | 2.971 | round candidate |
| (-14.977,-10.248,6.187) | 3.000 | 2.971 | round candidate |
| (15.023,-10.291,6.187) | 3.000 | 2.971 | round candidate |
| (-18.951,7.558,6.187) | 1.600 | 1.600 | round candidate |
| (19.049,7.503,6.187) | 1.600 | 1.600 | round candidate |
| (0.083,31.530,6.187) | 10.022 | 21.006 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n0:m0:p0:i0:c40 wheel candidate | top | (-7.917,20.535) | (9.385,42.500) | 21.880 |
| n0:m0:p0:i0:c11 unknown | top | (-5.650,8.062) | (10.567,18.990) | 5.030 |
| n0:m0:p0:i0:c12 unknown | bottom | (-6.427,9.398) | (9.896,17.661) | 9.212 |
| n0:m0:p0:i0:c35 wheel candidate | top | (-11.224,25.782) | (-5.109,37.317) | 15.029 |
| n0:m0:p0:i0:c14 unknown | bottom | (-4.370,42.446) | (4.580,50.043) | 4.370 |
| n0:m0:p0:i0:c38 right main switch candidate | top | (13.182,29.404) | (17.995,40.608) | 4.103 |
| n0:m0:p0:i0:c37 left main switch candidate | top | (-17.818,29.449) | (-13.005,40.653) | 4.103 |
| n0:m0:p0:i0:c39 unknown | top | (5.979,28.405) | (12.188,34.621) | 7.609 |
| n0:m0:p0:i0:c13 unknown | bottom | (4.117,3.139) | (11.971,6.899) | 3.901 |
| n0:m0:p0:i0:c5 unknown | top | (-8.357,38.481) | (-5.853,40.986) | 0.505 |
| n0:m0:p0:i0:c6 unknown | top | (6.043,38.461) | (8.547,40.965) | 0.505 |
| n0:m0:p0:i0:c18 unknown | bottom | (-2.098,43.698) | (-1.278,44.518) | 0.361 |
| n0:m0:p0:i0:c17 unknown | bottom | (1.482,43.693) | (2.302,44.513) | 0.361 |
| n0:m0:p0:i0:c15 unknown | bottom | (-0.734,46.925) | (-0.554,47.426) | 0.401 |
| n0:m0:p0:i0:c24 unknown | bottom | (1.266,46.922) | (1.446,47.423) | 0.401 |
| n0:m0:p0:i0:c26 unknown | bottom | (0.766,46.923) | (0.946,47.424) | 0.401 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](fmm-scan-htx-mini-8k/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](fmm-scan-htx-mini-8k/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](fmm-scan-htx-mini-8k/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](fmm-scan-htx-mini-8k/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
