Generated: 2026-12-14T07:54:07.079556+00:00

# WALLHACK M-001 · official assembly

- Slug: `official-wallhack-m-001-mouse-only`; brand: **WALLHACK**; category: **almost complete**.
- Source / credit: [WALLHACK official](https://wallhack.com/en-int/pages/faqs/m-001); original file `M-001-w-Receiver_compressed_20_.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `aa2cc1d180daaff26247793fd848f9f483f1ca3c1befd9506038bfed3f14d9cd`. 68,882 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (120.000,62.884,38.640) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(0.000000,0.000000,0.000000)`. Canonical rows [right; nose; up] = `((-1,0,0),(0,0,1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: {'method': 'uniform fit of reviewed authored long Z axis to official nominal body length', 'nominal_length_mm': 120.0, 'authored_long_axis_extent': 120.81053107976912, 'scale': 0.99329089051654, 'source': 'https://wallhack.com/en-int/pages/faqs/m-001', 'metric_status': 'nominally calibrated; not a certified dimensional measurement', 'authoredUnits': 'mm'}. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0: Plane_1 / mesh0 source mesh 1 primitive0 | source mesh; contains 18 geometric islands | (-31.44,-60.00,0.00) | (31.44,60.00,38.64) | (-0.10,-1.58,17.44) | 41662 | not closed/oriented |
| node1: Plane_2 / mesh1 source mesh 2 primitive0 | source mesh; contains 63 geometric islands | (-28.70,-56.62,1.19) | (28.70,48.85,31.56) | (-3.44,-1.69,11.83) | 27220 | not closed/oriented |
| node2: display axis and unit conversion | parent aggregate (do not sum) | (-31.44,-60.00,0.00) | (31.44,60.00,38.64) | (-1.46,-1.62,15.16) | 68882 | not closed/oriented |

### Geometric bodies and role candidates

81 geometric bodies after reviewed contact separation. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](official-wallhack-m-001-mouse-only/parts-1.md). Machine-readable: [parts-1.json](official-wallhack-m-001-mouse-only/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c11 Top shell | top shell candidate | (-31.43,-60.00,4.34) | (31.43,43.41,38.64) | (0.73,-17.78,21.31) | 7290 | 3699.745 |
| n0:m0:p0:i0:c0 Bottom shell | bottom shell candidate | (-31.44,-59.99,0.39) | (31.44,58.91,12.17) | (-0.00,-4.26,3.15) | 18944 | 2493.396 |
| n1:m1:p0:i1:c0 Circuit board assembly | pcb_assembly | (-23.74,-4.78,1.19) | (23.67,46.83,7.27) | (-0.02,19.84,5.31) | 2831 | not closed/oriented |
| n0:m0:p0:i0:c14 Main button 1 | right button candidate | (0.30,3.50,11.73) | (28.79,60.00,37.61) | (14.19,30.91,24.88) | 1876 | 1361.784 |
| n0:m0:p0:i0:c15 Main button 2 | left button candidate | (-28.79,3.50,11.73) | (-0.30,60.00,37.61) | (-14.19,30.91,24.88) | 1876 | 1361.789 |
| n0:m0:p0:i0:c17 Scroll wheel | wheel | (-3.52,19.73,7.68) | (3.45,44.59,32.52) | (-0.03,32.16,20.10) | 6600 | 823.197 |
| n1:m1:p0:i1:c36 source mesh 2 / island 36 | wheel candidate | (-11.42,27.31,11.19) | (-6.75,36.95,23.46) | (-9.42,32.13,18.37) | 582 | 258.691 |
| n1:m1:p0:i1:c3 source mesh 2 / island 3 | right main switch candidate | (13.87,21.83,7.11) | (19.61,34.57,13.60) | (16.74,28.20,11.10) | 66 | not closed/oriented |
| n1:m1:p0:i1:c5 source mesh 2 / island 5 | left main switch candidate | (-19.63,21.83,7.11) | (-13.90,34.57,13.60) | (-16.76,28.20,11.10) | 66 | not closed/oriented |
| n1:m1:p0:i1:c37 source mesh 2 / island 37 | wheel candidate | (-12.61,27.32,7.15) | (-6.56,36.94,15.33) | (-9.15,32.13,13.13) | 92 | 118.971 |
| n1:m1:p0:i1:c59 source mesh 2 / island 59 | wheel candidate | (5.54,27.98,18.05) | (6.38,36.44,27.15) | (5.96,31.61,22.21) | 80 | 35.125 |
| n1:m1:p0:i1:c62 source mesh 2 / island 62 | wheel candidate | (-6.38,27.98,18.05) | (-5.54,36.44,27.15) | (-5.96,31.61,22.21) | 80 | 35.125 |
| n0:m0:p0:i0:c2 source mesh 1 / island 2 | skate candidate | (-24.71,-9.05,0.00) | (-17.12,4.78,0.78) | (-20.92,-2.14,0.15) | 544 | not closed/oriented |
| n0:m0:p0:i0:c5 source mesh 1 / island 5 | skate candidate | (17.12,-9.05,0.00) | (24.71,4.78,0.78) | (20.92,-2.14,0.15) | 544 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 1 / island 1 | skate candidate | (-23.99,31.84,0.00) | (-13.03,44.38,0.78) | (-18.51,38.11,0.15) | 544 | not closed/oriented |
| n0:m0:p0:i0:c4 source mesh 1 / island 4 | skate candidate | (13.03,31.84,0.00) | (23.99,44.38,0.78) | (18.51,38.11,0.15) | 544 | not closed/oriented |
| n0:m0:p0:i0:c3 source mesh 1 / island 3 | skate candidate | (-23.72,-49.43,0.00) | (-12.80,-36.86,0.78) | (-18.26,-43.15,0.15) | 544 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 1 / island 6 | skate candidate | (12.80,-49.43,0.00) | (23.72,-36.86,0.78) | (18.26,-43.15,0.15) | 544 | not closed/oriented |
| n1:m1:p0:i1:c47 source mesh 2 / island 47 | unknown | (-14.06,-49.75,1.89) | (13.99,-5.77,21.48) | (-0.03,-29.89,11.28) | 1841 | not closed/oriented |
| n1:m1:p0:i1:c50 source mesh 2 / island 50 | unknown | (-12.81,-45.80,1.34) | (12.74,-16.79,18.31) | (-0.03,-29.82,9.16) | 5056 | not closed/oriented |
| n1:m1:p0:i1:c56 source mesh 2 / island 56 | unknown | (-28.70,19.19,12.68) | (28.70,48.85,31.56) | (-0.00,32.08,22.48) | 6342 | not closed/oriented |
| n0:m0:p0:i0:c16 source mesh 1 / island 16 | unknown | (-14.37,-26.98,29.17) | (14.37,6.00,37.17) | (0.00,-6.93,30.73) | 396 | 738.741 |
| n1:m1:p0:i1:c51 source mesh 2 / island 51 | unknown | (-18.34,-47.44,3.24) | (-12.14,-19.55,23.23) | (-14.90,-32.51,12.81) | 980 | 1431.423 |
| n1:m1:p0:i1:c29 source mesh 2 / island 29 | unknown | (-18.71,-17.12,13.26) | (-17.81,26.57,26.27) | (-18.26,5.28,20.95) | 60 | 278.133 |
| n1:m1:p0:i1:c55 source mesh 2 / island 55 | unknown | (3.32,-16.71,3.64) | (23.62,7.92,12.25) | (15.40,-3.12,8.75) | 965 | not closed/oriented |
| n1:m1:p0:i1:c54 source mesh 2 / island 54 | unknown | (-23.69,-16.71,3.64) | (-3.39,7.92,12.25) | (-15.47,-3.12,8.75) | 965 | not closed/oriented |
| n1:m1:p0:i1:c8 source mesh 2 / island 8 | unknown | (-4.11,-2.86,2.20) | (4.01,13.09,9.68) | (-0.05,5.24,6.34) | 88 | 847.162 |
| n1:m1:p0:i1:c53 source mesh 2 / island 53 | unknown | (-22.92,-43.76,8.62) | (-3.53,-20.78,16.42) | (-15.75,-34.28,12.60) | 687 | not closed/oriented |
| n1:m1:p0:i1:c52 source mesh 2 / island 52 | unknown | (3.46,-43.76,8.62) | (22.85,-20.78,16.42) | (15.68,-34.28,12.60) | 687 | not closed/oriented |
| n1:m1:p0:i1:c48 source mesh 2 / island 48 | unknown | (-8.28,-55.73,10.66) | (9.02,-48.43,16.16) | (0.37,-52.22,13.37) | 1496 | 203.027 |
| n1:m1:p0:i1:c13 source mesh 2 / island 13 | unknown | (-25.85,-11.95,5.92) | (-24.07,-0.03,22.08) | (-25.28,-6.00,15.21) | 76 | 164.633 |
| n1:m1:p0:i1:c12 source mesh 2 / island 12 | unknown | (-28.05,-18.36,5.92) | (-24.47,22.52,8.77) | (-25.86,1.69,7.33) | 108 | 185.519 |
| n1:m1:p0:i1:c49 source mesh 2 / island 49 | unknown | (-5.37,-56.62,9.49) | (6.21,-47.50,15.67) | (0.42,-53.48,12.64) | 654 | 113.613 |
| n1:m1:p0:i1:c34 source mesh 2 / island 34 | unknown | (-7.00,29.26,17.10) | (11.79,35.06,23.10) | (1.89,32.16,20.10) | 648 | not closed/oriented |
| n0:m0:p0:i0:c13 source mesh 1 / island 13 | unknown | (-30.40,4.54,16.21) | (-26.83,20.96,24.25) | (-28.60,12.77,20.33) | 516 | 176.689 |
| n0:m0:p0:i0:c12 source mesh 1 / island 12 | unknown | (-29.05,-14.44,20.60) | (-25.18,2.39,25.91) | (-27.19,-6.03,23.36) | 516 | 174.451 |
| n1:m1:p0:i1:c7 source mesh 2 / island 7 | unknown | (6.25,29.03,7.12) | (12.42,35.18,15.33) | (9.33,32.11,11.81) | 66 | not closed/oriented |
| n1:m1:p0:i1:c2 source mesh 2 / island 2 | unknown | (-19.36,1.91,4.59) | (-7.59,19.48,5.03) | (-13.38,10.84,4.61) | 126 | not closed/oriented |
| n1:m1:p0:i1:c16 source mesh 2 / island 16 | unknown | (-25.85,-13.59,21.43) | (-24.07,1.65,25.17) | (-25.15,-5.97,23.38) | 160 | 60.077 |
| n1:m1:p0:i1:c24 source mesh 2 / island 24 | unknown | (-27.38,5.30,17.10) | (-25.61,20.10,23.54) | (-26.69,12.73,20.43) | 160 | 59.993 |
| n0:m0:p0:i0:c7 source mesh 1 / island 7 | unknown | (16.94,-43.62,1.03) | (22.59,-37.98,9.17) | (19.76,-40.80,5.70) | 96 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 1 / island 9 | unknown | (-22.59,-43.62,1.03) | (-16.94,-37.98,9.17) | (-19.76,-40.80,5.70) | 96 | not closed/oriented |
| n1:m1:p0:i1:c31 source mesh 2 / island 31 | unknown | (-21.79,-11.36,20.93) | (-18.51,-2.82,25.70) | (-20.15,-7.09,23.31) | 12 | 133.459 |
| n1:m1:p0:i1:c61 source mesh 2 / island 61 | unknown | (-20.12,36.43,7.20) | (-16.70,39.84,19.51) | (-18.40,38.10,12.94) | 34 | not closed/oriented |
| n1:m1:p0:i1:c58 source mesh 2 / island 58 | unknown | (16.70,36.43,7.20) | (20.12,39.84,19.51) | (18.40,38.10,12.94) | 34 | not closed/oriented |
| n1:m1:p0:i1:c28 source mesh 2 / island 28 | unknown | (-27.07,9.22,18.76) | (-22.28,15.97,22.11) | (-24.57,12.64,20.34) | 71 | not closed/oriented |
| n1:m1:p0:i1:c30 source mesh 2 / island 30 | unknown | (-20.79,8.79,13.23) | (-18.31,14.75,16.41) | (-19.55,11.77,14.82) | 12 | 47.054 |
| n1:m1:p0:i1:c41 source mesh 2 / island 41 | unknown | (-11.01,28.54,16.78) | (-8.46,35.71,23.95) | (-9.83,32.13,20.37) | 240 | not closed/oriented |
| n1:m1:p0:i1:c27 source mesh 2 / island 27 | unknown | (-26.17,7.29,16.61) | (-25.15,16.50,20.50) | (-25.66,11.18,18.03) | 12 | 24.786 |
| n1:m1:p0:i1:c23 source mesh 2 / island 23 | unknown | (-26.54,5.92,8.55) | (-25.56,7.96,20.77) | (-26.05,6.93,14.55) | 8 | not closed/oriented |
| n1:m1:p0:i1:c43 source mesh 2 / island 43 | unknown | (-8.24,28.90,6.21) | (-8.05,35.36,12.35) | (-8.14,32.13,9.88) | 164 | 5.066 |
| n1:m1:p0:i1:c19 source mesh 2 / island 19 | unknown | (-24.91,-9.44,21.88) | (-22.38,-2.49,25.05) | (-23.53,-5.96,23.23) | 64 | not closed/oriented |
| n1:m1:p0:i1:c22 source mesh 2 / island 22 | unknown | (-26.54,15.81,8.55) | (-25.56,17.84,17.82) | (-26.05,16.81,13.09) | 8 | not closed/oriented |
| n1:m1:p0:i1:c40 source mesh 2 / island 40 | unknown | (-8.42,27.76,21.47) | (-7.40,36.50,23.97) | (-7.91,32.13,22.44) | 52 | 15.035 |
| n0:m0:p0:i0:c8 source mesh 1 / island 8 | unknown | (19.09,-0.04,1.03) | (22.09,2.95,5.24) | (20.59,1.45,3.45) | 96 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 1 / island 10 | unknown | (-22.09,-0.04,1.03) | (-19.09,2.95,5.24) | (-20.59,1.45,3.45) | 96 | not closed/oriented |
| n1:m1:p0:i1:c1 source mesh 2 / island 1 | unknown | (7.77,30.60,15.10) | (10.83,33.67,18.11) | (9.30,32.14,16.87) | 112 | not closed/oriented |
| n1:m1:p0:i1:c10 source mesh 2 / island 10 | unknown | (-2.03,-0.68,1.48) | (1.95,2.54,4.96) | (-0.04,0.91,2.80) | 14 | not closed/oriented |
| n1:m1:p0:i1:c11 source mesh 2 / island 11 | unknown | (-0.81,17.92,2.41) | (2.76,21.49,3.96) | (0.97,19.71,2.95) | 498 | not closed/oriented |
| n1:m1:p0:i1:c35 source mesh 2 / island 35 | unknown | (-10.49,31.30,19.10) | (-6.49,33.02,21.09) | (-8.59,32.16,20.10) | 28 | not closed/oriented |
| n1:m1:p0:i1:c42 source mesh 2 / island 42 | unknown | (-11.96,30.20,18.12) | (-11.42,34.05,21.97) | (-11.86,32.13,20.04) | 168 | not closed/oriented |
| n1:m1:p0:i1:c33 source mesh 2 / island 33 | unknown | (-19.80,-12.65,22.47) | (-18.51,-11.36,24.71) | (-19.16,-12.14,23.55) | 28 | 2.719 |
| n1:m1:p0:i1:c32 source mesh 2 / island 32 | unknown | (-19.80,-2.82,22.47) | (-18.51,-1.53,24.71) | (-19.16,-2.04,23.55) | 28 | 2.716 |
| n1:m1:p0:i1:c20 source mesh 2 / island 20 | unknown | (-26.54,5.92,23.08) | (-25.56,7.96,25.14) | (-26.05,6.94,24.25) | 10 | not closed/oriented |
| n1:m1:p0:i1:c14 source mesh 2 / island 14 | unknown | (-24.97,-11.94,24.96) | (-24.09,-9.98,26.80) | (-24.53,-10.96,25.88) | 12 | 3.109 |
| n1:m1:p0:i1:c21 source mesh 2 / island 21 | unknown | (-26.54,15.81,20.45) | (-25.56,17.84,22.90) | (-26.05,16.81,21.81) | 10 | not closed/oriented |
| n1:m1:p0:i1:c15 source mesh 2 / island 15 | unknown | (-24.97,-1.99,24.64) | (-24.09,-0.03,26.48) | (-24.53,-1.03,25.52) | 12 | 2.965 |
| n1:m1:p0:i1:c6 source mesh 2 / island 6 | unknown | (-18.22,29.56,13.57) | (-15.34,30.76,14.51) | (-16.78,30.16,14.11) | 34 | not closed/oriented |
| n1:m1:p0:i1:c4 source mesh 2 / island 4 | unknown | (15.32,29.56,13.57) | (18.20,30.76,14.51) | (16.76,30.16,14.11) | 34 | not closed/oriented |
| n1:m1:p0:i1:c26 source mesh 2 / island 26 | unknown | (-28.48,16.09,18.32) | (-27.44,17.85,20.09) | (-28.05,16.97,19.20) | 80 | not closed/oriented |

Remaining bodies are preserved in the inventory pages above.

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c15` / Main button 2. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-25.947,3.499,27.571),(-0.330,11.391,37.606))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c16`; bbox ((-14.372,0.255,30.365),(-2.430,3.988,30.365)) mm; projected patch area 26.529 mm²; height spread 0.000 mm; rear-reference separation 2.223 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 0.002 |
| 1 | 0.941 | 24.063 |
| 2 | 0.941 | 24.739 |
| 3 | 0.951 | 25.074 |
| 4 | 0.950 | 25.219 |
| 5 | 0.962 | 25.343 |
| 6 | 0.962 | 25.469 |
| 7 | 0.962 | 25.596 |
| 8 | 0.972 | 25.720 |
| 9 | 0.971 | 25.845 |
| 10 | 0.971 | 25.969 |
| 11 | 0.981 | 26.089 |
| 12 | 0.981 | 26.208 |
| 13 | 0.984 | 26.326 |
| 14 | 0.990 | 26.440 |
| 15 | 0.989 | 26.554 |
| 16 | 0.997 | 26.662 |
| 17 | 0.996 | 26.768 |
| 18 | 0.999 | 26.872 |
| 19 | 1.001 | 26.975 |
| 20 | 1.001 | 27.078 |
| 21 | 1.005 | 27.168 |
| 22 | 1.004 | 23.560 |
| 23 | 1.006 | 23.628 |
| 24 | 1.010 | 23.724 |
| 25 | 1.006 | 23.818 |
| 26 | 1.011 | 23.898 |
| 27 | 1.010 | 23.977 |
| 28 | 1.009 | 24.054 |
| 29 | 1.012 | 24.130 |
| 30 | 1.007 | 24.204 |
| 31 | 1.012 | 24.274 |
| 32 | 1.010 | 24.337 |
| 33 | 1.010 | 24.393 |
| 34 | 1.012 | 24.450 |
| 35 | 1.015 | 24.507 |
| 36 | 1.015 | 24.563 |
| 37 | 1.016 | 24.617 |
| 38 | 1.015 | 24.669 |
| 39 | 1.017 | 24.721 |
| 40 | 1.019 | 24.749 |
| 41 | 1.019 | 24.477 |
| 42 | 1.021 | 27.636 |
| 43 | 1.022 | 27.025 |
| 44 | 1.023 | 26.364 |
| 45 | 1.023 | 25.582 |
| 46 | 1.020 | 24.722 |
| 47 | 1.025 | 23.771 |
| 48 | 1.028 | 22.663 |
| 49 | 1.025 | 21.390 |
| 50 | 1.026 | 19.967 |
| 51 | 1.031 | 18.367 |
| 52 | 1.030 | 16.546 |
| 53 | 1.031 | 14.503 |
| 54 | 1.038 | 12.141 |
| 55 | 1.108 | 9.262 |
| 56 | 1.854 | 5.088 |

Rear cutout / gap seen from above: candidate gap centreline. curved or branched; maximum deviation from endpoint chord 0.849 mm. Polyline in [button-details.json](official-wallhack-m-001-mouse-only/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c14` / Main button 1. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((0.330,3.499,27.571),(25.947,11.391,37.606))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c16`; bbox ((2.430,0.255,30.365),(14.372,3.988,30.365)) mm; projected patch area 27.341 mm²; height spread 0.000 mm; rear-reference separation 2.223 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | unresolved | 0.002 |
| 1 | 0.941 | 24.063 |
| 2 | 0.941 | 24.739 |
| 3 | 0.951 | 25.074 |
| 4 | 0.950 | 25.219 |
| 5 | 0.962 | 25.343 |
| 6 | 0.962 | 25.469 |
| 7 | 0.962 | 25.596 |
| 8 | 0.972 | 25.720 |
| 9 | 0.971 | 25.845 |
| 10 | 0.971 | 25.969 |
| 11 | 0.981 | 26.089 |
| 12 | 0.981 | 26.208 |
| 13 | 0.984 | 26.326 |
| 14 | 0.990 | 26.440 |
| 15 | 0.989 | 26.554 |
| 16 | 0.997 | 26.662 |
| 17 | 0.996 | 26.768 |
| 18 | 0.999 | 26.872 |
| 19 | 1.001 | 26.975 |
| 20 | 1.001 | 27.078 |
| 21 | 1.005 | 27.168 |
| 22 | 1.004 | 23.560 |
| 23 | 1.006 | 23.628 |
| 24 | 1.010 | 23.724 |
| 25 | 1.006 | 23.818 |
| 26 | 1.011 | 23.898 |
| 27 | 1.010 | 23.977 |
| 28 | 1.009 | 24.054 |
| 29 | 1.012 | 24.130 |
| 30 | 1.007 | 24.204 |
| 31 | 1.012 | 24.274 |
| 32 | 1.010 | 24.337 |
| 33 | 1.010 | 24.393 |
| 34 | 1.012 | 24.450 |
| 35 | 1.015 | 24.507 |
| 36 | 1.015 | 24.563 |
| 37 | 1.016 | 24.617 |
| 38 | 1.015 | 24.669 |
| 39 | 1.017 | 24.721 |
| 40 | 1.019 | 24.749 |
| 41 | 1.019 | 24.477 |
| 42 | 1.021 | 27.636 |
| 43 | 1.022 | 27.025 |
| 44 | 1.023 | 26.364 |
| 45 | 1.023 | 25.582 |
| 46 | 1.020 | 24.722 |
| 47 | 1.025 | 23.771 |
| 48 | 1.028 | 22.663 |
| 49 | 1.025 | 21.390 |
| 50 | 1.026 | 19.967 |
| 51 | 1.031 | 18.367 |
| 52 | 1.030 | 16.546 |
| 53 | 1.031 | 14.503 |
| 54 | 1.038 | 12.141 |
| 55 | 1.108 | 9.262 |
| 56 | 1.854 | 5.088 |

Rear cutout / gap seen from above: candidate gap centreline. curved or branched; maximum deviation from endpoint chord 0.847 mm. Polyline in [button-details.json](official-wallhack-m-001-mouse-only/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

- Body `n1:m1:p0:i1:c0`, source role `pcb_assembly`. Outline bounding size (x × y) **(47.411,51.609) mm**; bbox `((-23.740,-4.781,1.193),(23.671,46.828,7.269))` mm.
- Substrate thickness: **2.350 mm**; method: dominant parallel plane separation; geometry estimate. Populated assembly height is not used as bare-board thickness.
- Fixing direction supported by audited PCB joins: unresolved. 0 reviewed PCB-linked screws; source joins can still have unresolved contacts.
- Individually authored source meshes on each face: top 1, bottom 1. Geometric nearby-body candidates: top 14, bottom 6. These are **not** a certified count of electrical components; connected/fused packages and leads make the true count unresolved.

### Holes / enclosed openings

Positions are closed mid-substrate plane-intersection loops. Circularity only labels a shape candidate, not screw function. Open paths are not closed artificially.

| Centre (x,y,z) mm | x size mm | y size mm | Type |
|---|---:|---:|---|
| (-0.034,5.149,6.075) | 10.664 | 17.052 | round candidate |
| (-0.035,32.160,6.075) | 11.177 | 12.209 | round candidate |

### Larger nearby component footprints

Footprints are axis-aligned geometric candidate bounds, not standardized electrical package dimensions.

| Body | Face candidate | XY min mm | XY max mm | Height mm |
|---|---|---|---|---:|
| n1:m1:p0:i1:c54 unknown | top | (-23.689,-16.715) | (-3.388,7.920) | 8.601 |
| n1:m1:p0:i1:c55 unknown | top | (3.320,-16.715) | (23.620,7.920) | 8.601 |
| n1:m1:p0:i1:c2 unknown | bottom | (-19.359,1.909) | (-7.592,19.477) | 0.443 |
| n0:m0:p0:i0:c17 wheel | top | (-3.518,19.734) | (3.450,44.586) | 24.837 |
| n1:m1:p0:i1:c8 unknown | top | (-4.107,-2.856) | (4.007,13.090) | 7.479 |
| n1:m1:p0:i1:c3 right main switch candidate | top | (13.875,21.827) | (19.606,34.569) | 6.491 |
| n1:m1:p0:i1:c5 left main switch candidate | top | (-19.628,21.827) | (-13.897,34.569) | 6.491 |
| n1:m1:p0:i1:c37 wheel candidate | top | (-12.614,27.315) | (-6.555,36.941) | 8.181 |
| n1:m1:p0:i1:c7 unknown | top | (6.248,29.028) | (12.417,35.184) | 8.210 |
| n1:m1:p0:i1:c10 unknown | bottom | (-2.026,-0.679) | (1.946,2.537) | 3.480 |
| n1:m1:p0:i1:c11 unknown | bottom | (-0.811,17.924) | (2.759,21.494) | 1.551 |
| n1:m1:p0:i1:c58 unknown | top | (16.702,36.426) | (20.119,39.844) | 12.307 |
| n1:m1:p0:i1:c61 unknown | top | (-20.119,36.426) | (-16.702,39.844) | 12.307 |
| n0:m0:p0:i0:c8 unknown | bottom | (19.095,-0.042) | (22.087,2.946) | 4.204 |
| n0:m0:p0:i0:c10 unknown | bottom | (-22.087,-0.042) | (-19.095,2.946) | 4.204 |
| n1:m1:p0:i1:c9 unknown | bottom | (-1.500,4.795) | (1.399,7.238) | 0.473 |

All openings, candidate footprints and source-linked fasteners: [pcb.json](official-wallhack-m-001-mouse-only/pcb.json).

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](official-wallhack-m-001-mouse-only/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](official-wallhack-m-001-mouse-only/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](official-wallhack-m-001-mouse-only/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
