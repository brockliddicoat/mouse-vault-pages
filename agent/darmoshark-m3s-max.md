Generated: 2026-11-13T08:06:52.675990+00:00

# Darmoshark M3S MAX

- Slug: `darmoshark-m3s-max`; brand: **Darmoshark**; category: **partial**.
- Source / credit: [EloShapes](https://www.eloshapes.com/mouse/compare?p=darmoshark-m3s-max); original file `darmoshark-m3s.glb`. Geometry rights remain with the original author; conversions are not an endorsement.
- Delivered SHA-256: `6fd0da69ebb634730cd88d11b060987415080ff1e0ae9ad9318a900aa4bbbe32`. 76,086 delivered triangles. No source geometry is modified by this report.
- Measured overall size **length × width × height = (122.700,62.395,38.181) mm**. These are delivered mesh bounds, not a calibrated manufacturing measurement.
- Axes: **+x right, +y nose/front, +z up**; origin is the width/length centre on the lowest geometric height plane. Longest extent defines length; shortest defines height. Front inferred from the high shell region; not manufacturer-verified. Orientation confidence: **inferred**.
- Calibrated native-axis origin in mm: `(-0.005888,-0.371494,-3.591082)`. Canonical rows [right; nose; up] = `((1,0,0),(-0,-0,-1),(0,1,0))`. Canonical point = rows × (1.000000000 × delivered world-coordinate point − origin).
- Nominal unit calibration: none; delivered world units interpreted by the preserved source unit transform. A nominal fit is not certified dimensional metrology.
- Unknown is never zero: unverified fixing locations, screw joins, bare-board thickness and unavailable surfaces are explicitly marked. Candidate roles are geometry interpretations, not certified BOM labels.

## Shell separation

The viewer and parts ZIP trace continuous surfaces at the contact between the housing and base. The upper shell has 11,598 triangles and the lower shell has 23,033. Both keep their original positions. Point-connected inventories can count touching pieces as one body. The [assembly record](../assemblies/elo-darmoshark-m3s-max.json.gz) gives the exact selections.

## PARTS — every delivered mesh / node

Parent rows aggregate descendants; do not add parent and child counts. Centroid is surface-area weighted for open surfaces and signed-volume weighted for closed consistently oriented surfaces. Closed volume is omitted for open/nonmanifold/inconsistently wound surfaces and parent aggregates. Mesh primitives are listed separately; connected islands can be separate geometric bodies within one source mesh.

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| node0:  / mesh0 source mesh 0 primitive0 | source mesh; contains 15 geometric islands | (-31.20,-61.35,0.00) | (31.20,61.35,38.18) | (-0.61,3.15,13.22) | 76086 | not closed/oriented |
| node1: display axis and unit conversion | parent aggregate (do not sum) | (-31.20,-61.35,0.00) | (31.20,61.35,38.18) | (-0.61,3.15,13.22) | 76086 | not closed/oriented |

### Geometric bodies and role candidates

15 exact-position connected bodies. These are not automatically manufacturing parts. Complete inventories: [parts-1.md](darmoshark-m3s-max/parts-1.md). Machine-readable: [parts-1.json](darmoshark-m3s-max/parts-1.json).

| Name / ID | Role (candidate unless reviewed) | Min (x,y,z) mm | Max (x,y,z) mm | Centroid mm | Triangles | Closed volume mm³ |
|---|---|---|---|---|---:|---:|
| n0:m0:p0:i0:c5 shell 0 | bottom shell candidate | (-31.20,-61.35,0.37) | (31.20,59.45,38.18) | (-0.01,-2.10,12.93) | 34633 | not closed/oriented |
| n0:m0:p0:i0:c9 source mesh 0 / island 9 | left button candidate | (-28.68,-14.86,9.54) | (-0.30,61.35,36.55) | (-14.28,24.60,24.61) | 2725 | not closed/oriented |
| n0:m0:p0:i0:c8 shell 13 | right button candidate | (0.30,-14.86,9.54) | (28.70,61.35,36.54) | (14.29,24.60,24.61) | 2787 | not closed/oriented |
| n0:m0:p0:i0:c1 source mesh 0 / island 1 | wheel candidate | (-11.23,21.24,5.64) | (12.74,44.50,28.92) | (0.65,32.87,17.28) | 4136 | 996.486 |
| n0:m0:p0:i0:c3 source mesh 0 / island 3 | skate candidate | (-25.95,-55.33,0.01) | (25.95,-33.50,0.61) | (0.00,-44.08,0.31) | 328 | 401.899 |
| n0:m0:p0:i0:c4 source mesh 0 / island 4 | skate candidate | (-24.79,32.32,0.00) | (24.80,50.58,0.61) | (0.00,41.35,0.31) | 260 | 374.740 |
| n0:m0:p0:i0:c0 source mesh 0 / island 0 | wheel candidate | (-3.20,20.50,5.06) | (3.21,45.48,29.99) | (0.01,32.99,17.52) | 3284 | 655.443 |
| n0:m0:p0:i0:c7 source mesh 0 / island 7 | unknown | (-9.41,-9.47,1.63) | (9.42,11.85,10.81) | (0.01,1.54,6.15) | 11522 | not closed/oriented |
| n0:m0:p0:i0:c11 source mesh 0 / island 11 | unknown | (-9.41,-10.47,1.63) | (9.42,10.86,10.81) | (-0.00,-0.16,6.15) | 11525 | not closed/oriented |
| n0:m0:p0:i0:c6 source mesh 0 / island 6 | unknown | (-30.01,-13.90,4.19) | (-22.96,20.27,28.13) | (-25.87,3.40,17.18) | 1491 | not closed/oriented |
| n0:m0:p0:i0:c10 source mesh 0 / island 10 | unknown | (-11.38,-36.04,0.37) | (11.39,-16.17,3.86) | (0.00,-26.01,0.93) | 747 | not closed/oriented |
| n0:m0:p0:i0:c2 source mesh 0 / island 2 | unknown | (-4.46,44.73,3.31) | (4.47,52.53,7.56) | (0.01,48.56,4.97) | 1100 | not closed/oriented |
| n0:m0:p0:i0:c12 source mesh 0 / island 12 | unknown | (-6.74,13.73,0.37) | (6.74,19.23,6.56) | (0.00,16.48,4.13) | 364 | 154.386 |
| n0:m0:p0:i0:c14 source mesh 0 / island 14 | unknown | (11.49,2.90,0.37) | (21.48,19.48,4.87) | (16.48,11.69,2.48) | 592 | 100.920 |
| n0:m0:p0:i0:c13 source mesh 0 / island 13 | unknown | (-21.46,2.90,0.37) | (-11.48,19.48,4.87) | (-16.47,11.69,2.48) | 592 | 100.899 |

## SCREWS

No individually reviewed source screws. Screw absence is **not established**. Cylindrical/fastener-like names in the geometric inventory remain candidates; a nearby hole does not prove a screw or a joint.

## BUTTONS AND TENSIONERS

### Left main button candidate

- Body `n0:m0:p0:i0:c9` / source mesh 0 / island 9. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((-19.469,-14.863,28.333),(-6.482,6.684,30.332))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c5`; bbox ((-26.464,-13.313,27.748),(-11.575,-7.261,28.333)) mm; projected patch area 9.941 mm²; height spread 0.584 mm; rear-reference separation 1.000 mm.
  - `n0:m0:p0:i0:c6`; bbox ((-27.692,-12.691,26.633),(-24.457,-7.890,28.130)) mm; projected patch area 14.892 mm²; height spread 1.498 mm; rear-reference separation 1.852 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.000 | 4.988 |
| 1 | 1.749 | 6.589 |
| 2 | 1.004 | 8.191 |
| 3 | 1.004 | 9.792 |
| 4 | 1.004 | 11.393 |
| 5 | 1.004 | 12.987 |
| 6 | 1.004 | 12.987 |
| 7 | 1.004 | 12.987 |
| 8 | 1.655 | 12.987 |
| 9 | 2.000 | 12.987 |
| 10 | 1.733 | 12.987 |
| 11 | 2.000 | 12.987 |
| 12 | 1.004 | 12.987 |
| 13 | 1.732 | 12.987 |
| 14 | unresolved | 12.987 |
| 15 | unresolved | 12.987 |
| 16 | unresolved | 12.987 |
| 17 | 1.871 | 12.987 |
| 18 | 1.004 | 12.987 |
| 19 | 1.004 | 12.987 |
| 20 | 4.725 | 19.558 |
| 21 | 1.030 | 24.595 |
| 22 | 1.015 | 24.917 |
| 23 | 1.015 | 25.076 |
| 24 | 1.019 | 25.197 |
| 25 | 1.076 | 25.319 |
| 26 | 1.091 | 25.440 |
| 27 | 1.069 | 25.561 |
| 28 | 1.045 | 25.677 |
| 29 | 1.023 | 25.784 |
| 30 | 1.069 | 25.887 |
| 31 | 1.116 | 25.990 |
| 32 | 1.123 | 26.093 |
| 33 | 1.097 | 26.194 |
| 34 | 1.086 | 26.287 |
| 35 | 1.098 | 26.380 |
| 36 | 1.130 | 26.473 |
| 37 | 1.120 | 26.566 |
| 38 | 1.105 | 26.654 |
| 39 | 1.112 | 26.741 |
| 40 | 1.117 | 26.828 |
| 41 | 1.126 | 24.202 |
| 42 | 1.138 | 23.214 |
| 43 | 1.131 | 22.910 |
| 44 | 1.117 | 22.895 |
| 45 | 1.116 | 22.964 |
| 46 | 1.123 | 23.046 |
| 47 | 1.131 | 23.124 |
| 48 | 1.137 | 23.198 |
| 49 | 1.139 | 23.271 |
| 50 | 1.123 | 23.344 |
| 51 | 1.120 | 23.415 |
| 52 | 1.130 | 23.478 |
| 53 | 1.131 | 23.537 |
| 54 | 1.139 | 23.596 |
| 55 | 1.132 | 23.654 |
| 56 | 1.142 | 23.710 |
| 57 | 1.147 | 23.765 |
| 58 | 1.159 | 23.820 |
| 59 | 1.157 | 23.876 |
| 60 | 1.146 | 23.924 |
| 61 | 1.153 | 23.972 |
| 62 | 1.152 | 24.020 |
| 63 | 1.150 | 24.066 |
| 64 | 1.137 | 23.978 |
| 65 | 1.133 | 23.247 |
| 66 | 1.135 | 22.036 |
| 67 | 1.145 | 20.587 |
| 68 | 1.155 | 18.957 |
| 69 | 1.156 | 17.234 |
| 70 | 1.169 | 15.379 |
| 71 | 1.203 | 13.397 |
| 72 | 1.227 | 11.287 |
| 73 | 1.244 | 9.029 |
| 74 | 1.427 | 6.625 |
| 75 | 1.913 | 4.085 |
| 76 | 0.634 | 1.010 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.528 mm. Polyline in [button-details.json](darmoshark-m3s-max/button-details.json). A button boundary is not silently substituted for a verified shell gap.
### Right main button candidate

- Body `n0:m0:p0:i0:c8` / shell 13. Both main buttons share the **same source mesh instance**, but are distinct disconnected geometric bodies/primitives. This does not alone establish the manufacturing joint.
- Fixing to shell: **unverified**. Rear 5 mm geometric-region bounding box: `((6.497,-14.863,28.333),(19.476,6.684,30.332))` mm. This is a sampling reference, **not a claimed fixing location**.
- Verified fixing screws: **unknown**. Nearby audited source screws projected within 12 mm of the rear: none. Nearby does not mean joined. Screw spacing is unresolved.
- Support surface: flat near-horizontal patch candidates (|normal·up| > 0.985), contact and rib identity unverified:
  - `n0:m0:p0:i0:c5`; bbox ((11.590,-13.313,28.333),(14.384,-10.519,28.333)) mm; projected patch area 4.952 mm²; height spread 0.000 mm; rear-reference separation 1.000 mm.

Distance is sampled every 1 mm from the **geometric rear boundary**, because a fixing is not verified. Width is the full plane-section x span. Thickness is an **apparent vertical surface-pair separation** (median over nine central x rays, nearest upper pair between 0.05 and 6 mm), not certified wall-normal thickness. It can be unresolved on open, vertical or single-sheet geometry. It must not be treated as a material specification.

| Distance from rear mm | Apparent surface-pair thickness mm | Section width mm |
|---:|---:|---:|
| 0 | 2.000 | 4.996 |
| 1 | 1.749 | 6.594 |
| 2 | 1.004 | 8.192 |
| 3 | 1.004 | 9.790 |
| 4 | 1.004 | 11.388 |
| 5 | 1.004 | 12.979 |
| 6 | 1.004 | 12.979 |
| 7 | 1.004 | 12.979 |
| 8 | 1.659 | 12.979 |
| 9 | 2.000 | 12.979 |
| 10 | 1.743 | 12.979 |
| 11 | 2.000 | 12.979 |
| 12 | 1.004 | 12.979 |
| 13 | 1.732 | 12.979 |
| 14 | unresolved | 12.979 |
| 15 | unresolved | 12.979 |
| 16 | unresolved | 12.979 |
| 17 | 1.872 | 12.979 |
| 18 | 1.004 | 12.979 |
| 19 | 1.004 | 12.979 |
| 20 | 4.724 | 19.559 |
| 21 | 1.034 | 24.602 |
| 22 | 1.028 | 24.937 |
| 23 | 1.022 | 25.085 |
| 24 | 1.018 | 25.210 |
| 25 | 1.073 | 25.330 |
| 26 | 1.081 | 25.445 |
| 27 | 1.059 | 25.561 |
| 28 | 1.041 | 25.676 |
| 29 | 1.031 | 25.787 |
| 30 | 1.065 | 25.891 |
| 31 | 1.103 | 25.990 |
| 32 | 1.108 | 26.087 |
| 33 | 1.099 | 26.185 |
| 34 | 1.083 | 26.285 |
| 35 | 1.097 | 26.385 |
| 36 | 1.119 | 26.475 |
| 37 | 1.106 | 26.563 |
| 38 | 1.103 | 26.651 |
| 39 | 1.107 | 26.739 |
| 40 | 1.121 | 26.827 |
| 41 | 1.114 | 24.203 |
| 42 | 1.103 | 23.217 |
| 43 | 1.112 | 22.906 |
| 44 | 1.113 | 22.881 |
| 45 | 1.109 | 22.959 |
| 46 | 1.110 | 23.041 |
| 47 | 1.123 | 23.123 |
| 48 | 1.134 | 23.197 |
| 49 | 1.130 | 23.271 |
| 50 | 1.122 | 23.343 |
| 51 | 1.118 | 23.414 |
| 52 | 1.115 | 23.475 |
| 53 | 1.121 | 23.536 |
| 54 | 1.139 | 23.595 |
| 55 | 1.131 | 23.652 |
| 56 | 1.140 | 23.709 |
| 57 | 1.149 | 23.765 |
| 58 | 1.160 | 23.816 |
| 59 | 1.150 | 23.868 |
| 60 | 1.143 | 23.918 |
| 61 | 1.154 | 23.968 |
| 62 | 1.152 | 24.019 |
| 63 | 1.141 | 24.066 |
| 64 | 1.137 | 23.970 |
| 65 | 1.130 | 23.240 |
| 66 | 1.132 | 22.039 |
| 67 | 1.147 | 20.580 |
| 68 | 1.153 | 18.955 |
| 69 | 1.159 | 17.234 |
| 70 | 1.180 | 15.379 |
| 71 | 1.207 | 13.393 |
| 72 | 1.216 | 11.283 |
| 73 | 1.230 | 9.025 |
| 74 | 1.435 | 6.623 |
| 75 | 1.920 | 4.078 |
| 76 | 0.659 | 1.040 |

Rear cutout / gap seen from above: button rear boundary only; adjacent shell gap not identified. curved or branched; maximum deviation from endpoint chord 2.528 mm. Polyline in [button-details.json](darmoshark-m3s-max/button-details.json). A button boundary is not silently substituted for a verified shell gap.

Tensioner / hinge candidates: No independently verified tensioner body or hinge. Their existence is not ruled out.

## PCB

No independently identified PCB surface in the source audit. Bare-board outline, thickness, holes and component-face counts are unresolved.

## NUMERIC VIEWS AND HEIGHTS

- [views.json.gz](darmoshark-m3s-max/views.json.gz): above, top-shell underside, left side, lengthwise main-switch sections and cross-section at candidate support screws. Coordinates rounded to 0.05 mm; ≤300 points per closed polyline. Projection sampling is 0.25 mm, which is distinct from coordinate rounding. Some views have continuation files to preserve all emitted paths under the response limit.
- [depth-underside.json.gz](darmoshark-m3s-max/depth-underside.json.gz): 96 × 64 first top-shell hits looking upward.
- [depth-pcb-top.json.gz](darmoshark-m3s-max/depth-pcb-top.json.gz): 96 × 64 top substrate-slab hits, or explicitly marked assembly-surface proxy.
- Heights are integers in 0.1 mm; -1 means no hit or an unverified surface; it is a missing-data sentinel, never zero-filled. Origin and steps use the shared canonical millimetre frame.

No FEA, material grade, preload, joint certification or strength result is implied. Bounds and geometric candidates describe this delivered mesh only. Source holes, seams, missing parts and unresolved connections are not repaired or invented. [Generation methods](METHODS.md) · [Index](index.md).
